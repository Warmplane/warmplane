# Rust Integrators Guide

Client integrations may use either a spawned stdio facade or the daemon's Streamable HTTP `/mcp` endpoint; the latter requires `mcpHttpServer` to be enabled in the daemon configuration.
This guide explains two approaches to integrating Warmplane in Rust:
1. **Embedded Rust Engine (Direct in-process)**: Directly spawn `EmbeddedWarmplane` on your own `tokio` runtime without HTTP overhead or daemon management.
2. **HTTP REST Client (`WarmplaneClient`)**: Drive a running Warmplane daemon over its HTTP REST API.


---
## 1. In-Process Integration (`EmbeddedWarmplane`)

For lowest latency, zero network hops, and single-binary deployment, import `warmplane` directly as a library crate.

### Cargo Dependency

```toml
[dependencies]
warmplane = "0.23.0"
tokio = { version = "1", features = ["full"] }
serde_json = "1.0"
```

### In-Process Quickstart

```rust
use warmplane::{
    config::load_config,
    engine::{ExecutionOptions, ReadResourceOptions, GetPromptOptions},
    EmbeddedWarmplane,
};
use serde_json::json;

#[tokio::main]
async fn main() -> anyhow::Result<()> {
    // 1. Boot embedded engine from config file on caller's runtime
    let (cp, shutdown_token) = EmbeddedWarmplane::start_from_path("mcp_servers.json").await?;

    // 2. Discover capabilities
    let list = cp.list_capabilities(None).await?;
    for cap in &list.capabilities {
        println!("Capability: {} (Server: {})", cap.id, cap.server);
    }

    // 3. Execute tool directly with full typed Envelope<Value> return
    let env = cp.call_capability(
        "filesystem.read_file",
        json!({ "path": "/tmp/test.txt" }),
        ExecutionOptions::default().with_request_id("req-101"),
    ).await;

    if env.ok {
        println!("Result: {:?}", env.data);
    } else {
        eprintln!("Error: {:?}", env.error);
    }

    // 4. Clean graceful shutdown
    cp.shutdown().await;
    assert!(shutdown_token.is_cancelled());
    Ok(())
}
```

---

### OpenAPI capability sources

Use `EmbeddedWarmplane::start_from_path` when a source uses a spec path relative to the configuration file. `ControlPlaneHandle::reload_from_disk` reconciles those sources from the same file. Use the existing discovery and `call_capability` methods for OpenAPI capability IDs. The described schema groups path and query arguments under `path` and `query`. Successful JSON results arrive under `structuredContent`.

Typed `ServerConfig` initializers include `open_api` and `test_only`. Ordinary MCP sources use `None` and `false`. When matching `ServerMsg::CallTool`, use `..` to ignore the dispatch claim and authorization context. The [OpenAPI source configuration](USER-GUIDE.md#openapi-http-sources) lists operator settings.

### Delayable Emissions

Embedded `call_capability` calls and `batch_call` steps honor delayable alias contracts. Required HITL approval resolves before the hold timer starts; operator-modified arguments are the payload that will be dispatched. For an asynchronous receipt, set `ExecutionOptions::with_async_task(true)`. The returned envelope data contains a `TaskResponse` with `phase`, `releaseAtMs`, `cancellable`, and `requestId`. Cancel through `ControlPlaneHandle::cancel_task`; a `false`/error outcome means dispatch has already been claimed or the task is not cancellable. A dropped call future does not cancel an accepted hold. Pending holds resume after daemon restart following current policy, profile, capability, and server checks. A recovered `dispatching` task fails with `EMISSION_OUTCOME_UNKNOWN` and is never automatically resent.

The duration precedence is profile policy, alias `holdWindowSecs`, global policy, then 30 seconds. Synchronous calls wait only when the hold is shorter than `toolTimeoutMs`; otherwise they return the receipt. Batch steps await their result and count hold time against the 60-second batch budget.

If the embedded host uses an in-memory `TaskRegistry` without task persistence, held emissions work while that process is running but are lost on process exit. Configure persistent task state when restart recovery is required.

---

### Reversible and Compensable Calls

The embedded API uses the same alias reversibility contracts as the daemon. Configure a detailed entry in `capabilityAliases` with `reversibility.class: "reversible"` or `"compensable"`, an optional policy-allowed `preSnapshot`, and an `inverse` template. On a successful forward call or batch step, Warmplane captures configured pre-state and persists an `Armed` inverse in the state directory. Compensable calls require `dailyLimit`; exceeding it enters the existing approval flow. Persistent state must remain enabled for these contracts, since the engine fails closed if the undo ledger or snapshot store is unavailable. See the [user guide reversibility example](USER-GUIDE.md#evaluation-rules) and [configuration schema reference](../.skills/warmplane/references/configuration_schema.md).

An optional `preUndoCheck` stores a hash of the expected post-execution state. Both operator and automatic rollback paths reread that state immediately before inverse dispatch; mismatch or read failure prevents dispatch, and a drifted entry remains armed for review. The Control Deck emits only action-list invalidations over SSE; clients retrieve safe entries through the tenant-scoped undo API.

Internal snapshot and drift-check reads must be allowed without approval under the effective policy. An approval-gated pre-snapshot blocks the forward call. A blocked post-state capture reports inverse registration failure after the forward effect. A blocked drift check leaves the entry armed. Equal creation timestamps are ordered by reverse persisted registration order, including after restart. Automatic rollback checks expiry separately for each claim.

For contract verification, set `testTarget.server` to a dedicated MCP test server exposing the contract tool names and provide fixed `testTarget.args`. `preSnapshot` is required. `warmplane undo test <alias>` and the **Playground** or **Aliases** **Test saved contract** action execute the full forward/inverse cycle only against that test server, then compare the resulting snapshot value with the original. The result excludes state and tool output values.

No special `ControlPlaneHandle` method is required for forward calls: call `call_capability` or `batch_call` as usual. HTTP batch requests can set `autoRollbackOnFailure: true` to stop on the first failed step and attempt eligible inverses in reverse order. The `ControlPlaneHandle` also exposes `list_undo_entries`, `get_undo_entry`, `execute_undo`, and `rollback_work_item` for authorized operator workflows. Listing returns safe summaries with `total`, `offset`, and `limit` (default 50, maximum 200). Execution returns per-entry outcomes and audit receipts; force-expired execution requires a separate role permission and reason. See the Operator Undo guidance in the [user guide](USER-GUIDE.md).

---

## 2. HTTP REST Client Integration (`WarmplaneClient`)

If you run Warmplane as a standalone daemon process, use this thin typed wrapper over `reqwest`.


A thin typed wrapper over `reqwest`. No framework, no macros — just enough structure to avoid repeating URL construction and envelope parsing.

```rust
use anyhow::{bail, Context, Result};
use reqwest::{header, Client, Response, StatusCode};
use serde::{Deserialize, Serialize};
use serde_json::Value;

/// Minimal Warmplane HTTP API client.
///
/// Wraps a `reqwest::Client` with a base URL pointing at a running daemon.
/// All methods return parsed response envelopes or structured errors.
pub struct WarmplaneClient {
    client: Client,
    base_url: String,
    /// Cached catalog ETag for conditional revalidation.
    cached_etag: std::sync::Mutex<Option<String>>,
}

/// Standard Warmplane response envelope.
#[derive(Debug, Deserialize)]
pub struct Envelope {
    pub ok: bool,
    pub request_id: Option<String>,
    pub trace_id: Option<String>,
    pub data: Option<Value>,
    pub error: Option<EnvelopeError>,
    pub retry: Option<RetryInfo>,
}

/// Error details within a response envelope.
#[derive(Debug, Deserialize)]
pub struct EnvelopeError {
    pub code: String,
    pub message: String,
    pub retryable: bool,
}

/// Retry classification metadata.
#[derive(Debug, Deserialize)]
pub struct RetryInfo {
    pub classification: Option<String>,
    pub upstream_execution_state: Option<String>,
}

/// Compact capability entry from the catalog index.
#[derive(Debug, Deserialize)]
pub struct CapabilityEntry {
    pub id: String,
    pub summary: String,
    pub server: String,
    #[serde(default)]
    pub tags: Vec<String>,
    #[serde(default)]
    pub mode: Option<String>,
}

/// Search engine runtime info and feature status.
#[derive(Debug, Deserialize)]
pub struct SearchEngineInfo {
    pub semantic_enabled: bool,
    pub vector_backend: Option<String>,
    pub rrf_k: f64,
}

/// Catalog listing response body.
#[derive(Debug, Deserialize)]
pub struct CatalogResponse {
    pub version: String,
    pub catalog_version: String,
    pub capabilities: Vec<CapabilityEntry>,
    pub ttl_ms: Option<u64>,
    pub cache_scope: Option<String>,
    pub search_engine: Option<SearchEngineInfo>,
}

/// Search result entry with relevance score.
#[derive(Debug, Deserialize)]
pub struct SearchResult {
    pub id: String,
    pub summary: String,
    pub server: String,
    #[serde(default)]
    pub tags: Vec<String>,
    pub score: f64,
    #[serde(default)]
    pub match_types: Vec<String>,
}

/// Search response body.
#[derive(Debug, Deserialize)]
pub struct SearchResponse {
    pub version: String,
    pub catalog_version: String,
    pub capabilities: Vec<SearchResult>,
}

impl WarmplaneClient {
    /// Creates a new client pointing at the given daemon base URL.
    ///
    /// # Example
    /// ```
    /// let client = WarmplaneClient::new("http://127.0.0.1:9090");
    /// ```
    pub fn new(base_url: impl Into<String>) -> Self {
        Self {
            client: Client::new(),
            base_url: base_url.into().trim_end_matches('/').to_string(),
            cached_etag: std::sync::Mutex::new(None),
        }
    }

    // ------------------------------------------------------------------
    // Catalog discovery
    // ------------------------------------------------------------------

    /// Lists all capabilities from the compact catalog index.
    ///
    /// Performs conditional revalidation using `If-None-Match` when a
    /// cached ETag is available. Returns `Ok(None)` on 304 Not Modified.
    pub async fn list_capabilities(&self) -> Result<Option<CatalogResponse>> {
        let url = format!("{}/v1/capabilities", self.base_url);
        let mut req = self.client.get(&url);

        if let Some(etag) = self.cached_etag.lock().unwrap().as_ref() {
            req = req.header(header::IF_NONE_MATCH, etag.as_str());
        }

        let res = req.send().await.context("GET /v1/capabilities")?;

        if res.status() == StatusCode::NOT_MODIFIED {
            return Ok(None);
        }

        // Capture ETag for future revalidation
        if let Some(etag) = res.headers().get(header::ETAG) {
            if let Ok(val) = etag.to_str() {
                *self.cached_etag.lock().unwrap() = Some(val.to_string());
            }
        }

        let catalog: CatalogResponse = res.json().await?;
        Ok(Some(catalog))
    }

    /// Fetches the full JSON Schema for a single capability.
    pub async fn describe_capability(&self, id: &str) -> Result<Value> {
        let url = format!("{}/v1/capabilities/{}", self.base_url, id);
        let res: Value = self.client.get(&url).send().await?.json().await?;
        Ok(res)
    }

    // ------------------------------------------------------------------
    // Tool execution
    // ------------------------------------------------------------------

    /// Calls a capability tool and returns the response envelope.
    ///
    /// Optionally pass an `idempotency_key` for safe retries of mutating
    /// operations.
    pub async fn call_tool(
        &self,
        capability_id: &str,
        args: Value,
        idempotency_key: Option<&str>,
    ) -> Result<Envelope> {
        let url = format!("{}/v1/tools/call", self.base_url);

        let mut body = serde_json::json!({
            "capability_id": capability_id,
            "args": args,
        });

        let mut req = self.client.post(&url).json(&body);

        if let Some(key) = idempotency_key {
            req = req.header("Idempotency-Key", key);
        }

        let envelope: Envelope = req.send().await?.json().await?;

        if !envelope.ok {
            if let Some(ref err) = envelope.error {
                bail!("[{}] {}", err.code, err.message);
            }
        }

        Ok(envelope)
    }

    /// Calls a capability with context distillation modifiers.
    ///
    /// Use `jsonpath` to select specific fields, `limit_lines` to cap
    /// output length, and `truncate_bytes` for a hard byte budget.
    pub async fn call_tool_distilled(
        &self,
        capability_id: &str,
        mut args: Value,
        jsonpath: Option<&str>,
        limit_lines: Option<usize>,
        truncate_bytes: Option<usize>,
    ) -> Result<Envelope> {
        if let Some(jp) = jsonpath {
            args["_jsonpath"] = Value::String(jp.to_string());
        }
        if let Some(ll) = limit_lines {
            args["_limit_lines"] = Value::Number(ll.into());
        }
        if let Some(tb) = truncate_bytes {
            args["_truncate_bytes"] = Value::Number(tb.into());
        }
        self.call_tool(capability_id, args, None).await
    }

    /// Executes a chained batch of tool steps in a single round-trip.
    ///
    /// Steps can reference outputs from earlier steps using `$step_id.field`
    /// variable interpolation syntax.
    pub async fn batch_call(&self, steps: Vec<Value>) -> Result<Value> {
        let url = format!("{}/v1/tools/batch_call", self.base_url);
        let body = serde_json::json!({ "steps": steps });
        let res: Value = self.client.post(&url).json(&body).send().await?.json().await?;
        Ok(res)
    }

    // ------------------------------------------------------------------
    // Search
    // ------------------------------------------------------------------

    /// Searches capabilities using hybrid lexical + semantic ranking.
    pub async fn search_capabilities(
        &self,
        query: &str,
        limit: usize,
        server_ids: &[&str],
        tags: &[&str],
    ) -> Result<SearchResponse> {
        let url = format!("{}/v1/capabilities/search", self.base_url);
        let body = serde_json::json!({
            "query": query,
            "limit": limit,
            "server_ids": server_ids,
            "tags": tags,
        });
        let res: SearchResponse = self.client.post(&url).json(&body).send().await?.json().await?;
        Ok(res)
    }

    // ------------------------------------------------------------------
    // Resources & Prompts
    // ------------------------------------------------------------------

    /// Lists all registered resources.
    pub async fn list_resources(&self) -> Result<Value> {
        let url = format!("{}/v1/resources", self.base_url);
        Ok(self.client.get(&url).send().await?.json().await?)
    }

    /// Reads an upstream resource by ID.
    pub async fn read_resource(&self, resource_id: &str) -> Result<Value> {
        let url = format!("{}/v1/resources/read", self.base_url);
        let body = serde_json::json!({ "resource_id": resource_id });
        Ok(self.client.post(&url).json(&body).send().await?.json().await?)
    }

    /// Lists all registered prompt templates.
    pub async fn list_prompts(&self) -> Result<Value> {
        let url = format!("{}/v1/prompts", self.base_url);
        Ok(self.client.get(&url).send().await?.json().await?)
    }

    /// Renders a prompt template with arguments.
    pub async fn get_prompt(&self, prompt_id: &str, arguments: Value) -> Result<Value> {
        let url = format!("{}/v1/prompts/get", self.base_url);
        let body = serde_json::json!({
            "prompt_id": prompt_id,
            "arguments": arguments,
        });
        Ok(self.client.post(&url).json(&body).send().await?.json().await?)
    }
}
```

---

## Usage Examples

### 1. Discover and list capabilities

```rust
#[tokio::main]
async fn main() -> anyhow::Result<()> {
    let wp = WarmplaneClient::new("http://127.0.0.1:9090");

    // First call fetches the full catalog
    let catalog = wp.list_capabilities().await?
        .expect("should return catalog on first call");

    println!("Catalog version: {}", catalog.catalog_version);
    for cap in &catalog.capabilities {
        println!("  {} — {}", cap.id, cap.summary);
    }

    // Second call uses ETag — returns None on 304
    if wp.list_capabilities().await?.is_none() {
        println!("Catalog unchanged (304 Not Modified)");
    }

    Ok(())
}
```

### 2. Describe a capability and call it

```rust
#[tokio::main]
async fn main() -> anyhow::Result<()> {
    let wp = WarmplaneClient::new("http://127.0.0.1:9090");

    // Fetch full schema to understand required arguments
    let schema = wp.describe_capability("filesystem.read_file").await?;
    println!("Schema:\n{}", serde_json::to_string_pretty(&schema)?);

    // Execute the tool
    let result = wp.call_tool(
        "filesystem.read_file",
        serde_json::json!({ "path": "/tmp/example.txt" }),
        None,
    ).await?;

    println!("Result: {}", serde_json::to_string_pretty(&result.data)?);
    Ok(())
}
```

### 3. Context distillation — limit large outputs

```rust
#[tokio::main]
async fn main() -> anyhow::Result<()> {
    let wp = WarmplaneClient::new("http://127.0.0.1:9090");

    let result = wp.call_tool_distilled(
        "sqlite.read_query",
        serde_json::json!({ "query": "SELECT * FROM users" }),
        Some("$.records[*].email"),  // JSONPath filter
        Some(10),                     // Max 10 lines
        None,
    ).await?;

    println!("{}", serde_json::to_string_pretty(&result.data)?);
    Ok(())
}
```

### 4. Multi-step chained batch call

```rust
#[tokio::main]
async fn main() -> anyhow::Result<()> {
    let wp = WarmplaneClient::new("http://127.0.0.1:9090");

    let result = wp.batch_call(vec![
        serde_json::json!({
            "id": "step1",
            "capability_id": "db.get_customer",
            "args": { "customer_id": "cust_123" }
        }),
        serde_json::json!({
            "id": "step2",
            "capability_id": "stripe.get_invoice",
            "args": { "invoice_id": "$step1.latest_invoice_id" },
            "continue_on_error": false
        }),
    ]).await?;

    println!("{}", serde_json::to_string_pretty(&result)?);
    Ok(())
}
```

### 5. Search capabilities with hybrid ranking

```rust
#[tokio::main]
async fn main() -> anyhow::Result<()> {
    let wp = WarmplaneClient::new("http://127.0.0.1:9090");

    let results = wp.search_capabilities(
        "find production error logs",
        5,
        &[],     // all servers
        &[],     // all tags
    ).await?;

    for cap in &results.capabilities {
        println!("[{:.2}] {} — {}", cap.score, cap.id, cap.summary);
    }
    Ok(())
}
```

### 6. Idempotent tool call with retry safety

```rust
#[tokio::main]
async fn main() -> anyhow::Result<()> {
    let wp = WarmplaneClient::new("http://127.0.0.1:9090");
    let key = "payment-charge-ord-42";

    // First call executes upstream
    let r1 = wp.call_tool(
        "payments.charge",
        serde_json::json!({ "amount": 100, "currency": "USD" }),
        Some(key),
    ).await?;
    println!("First:  {:?}", r1.retry);

    // Second call with same key returns cached result — no re-execution
    let r2 = wp.call_tool(
        "payments.charge",
        serde_json::json!({ "amount": 100, "currency": "USD" }),
        Some(key),
    ).await?;
    println!("Second: {:?}", r2.retry);

    Ok(())
}
```

---

## Response Envelope

All tool execution and resource read responses follow the standard envelope:

```json
{
  "ok": true,
  "request_id": "req-994812",
  "trace_id": "8f2a1b3c4d5e6f7a",
  "data": { "result": "..." },
  "error": null,
  "retry": {
    "classification": "safe",
    "upstream_execution_state": "completed"
  }
}
```

When `ok` is `false`, inspect `error.code` against the [standard error codes](USER-GUIDE.md#67-standard-error-codes) for programmatic handling:

| Code | HTTP | Meaning |
|:---|:---:|:---|
| `TOOL_NOT_FOUND` | 404 | Capability ID does not exist or is policy-blocked |
| `INVALID_ARGS` | 400 | Arguments failed JSON schema validation |
| `POLICY_DENIED` | 403 | Blocked by deny rule |
| `APPROVAL_PENDING` | 202 | Intercepted by HITL — awaiting operator decision |
| `CIRCUIT_OPEN` | 503 | Upstream circuit breaker tripped |
| `UPSTREAM_TIMEOUT` | 504 | Upstream exceeded `toolTimeoutMs` |

See the [User Guide](USER-GUIDE.md) for the complete error code table and the [Whitepaper](WHITEPAPER.md) for architectural context.

---

## Next Steps

- **ETag caching**: The `WarmplaneClient` above caches one ETag for the capabilities list. Extend this pattern to resources and prompts endpoints.
- **SSE streaming**: Connect to `GET /v1/resources/updates` for real-time catalog mutation events using `reqwest`'s streaming API.
- **HITL integration**: Poll `GET /v1/approvals` to build operator approval workflows into your application.
- **Audit queries**: Use `GET /v1/audit/events` to pull execution history for compliance reporting.

### Direct idempotency store use

Use `ControlPlaneHandle::call_capability` and the handle's task methods for policy-aware delivery. When the daemon or embedded engine enforces `policy.resultSanitization`, results can return `RESULT_WITHHELD` with `retry.upstream_execution_state == "completed"`. Reuse the original idempotency key when checking that execution. Raw registry and storage APIs are intended for trusted in-process operators.

Embedded hosts configure their own logging. Filter the `rmcp` tracing target in the host subscriber to keep protocol payloads out of logs before Warmplane inspects them. The standalone daemon filters that target in its telemetry setup.

Use `list_tasks_for_profile` and `get_task_for_profile` to inspect tasks created in an embedded profile under result sanitization. With `requireToolPins` set on an upstream, catalog methods omit quarantined tools. `TOOL_DEFINITION_UNAPPROVED` means the tool needs a current review or the prepared revision no longer matches.

Send approval decisions through `ControlPlaneHandle::update_task`, `update_task_for_profile` for a profiled task, or the authenticated REST resolver. The task registry's raw input API alone cannot approve an invocation. Under RBAC, use an authenticated REST operator with `resolveApprovals` to decide a ticket. Approval summaries expose task linkage, the decision receipt, and delivery status.

`IdempotencyStore::check_or_start` and `check_or_start_with_meta` return
`DeduplicateResult::New(claim)` when the caller owns the execution. Pass that
claim and the key to `complete` when publishing a result or to `remove` when
abandoning the execution. A superseded claim has no effect on the current
execution. The embedded control plane manages these claims for its callers.

When constructing an `EmissionRecord` directly without an originating store
claim, set `idempotency_claim` to `None`. The field is scoped to the current process.

`TaskRegistry::complete_task` returns the resulting task record, or `None` if
the task is missing. Check the returned status when publishing a result.
A task that expires before completion returns a failed record with
`TASK_EXPIRED`. Embedded tool calls use that outcome for idempotent replay.

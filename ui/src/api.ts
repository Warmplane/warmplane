export interface CompletionRequest {
  ref_type: 'prompt' | 'resource' | string;
  ref_name: string;
  argument_name: string;
  argument_value?: string;
}

export interface CompletionResponse {
  ok: boolean;
  trace_id: string;
  data: {
    ref_type: string;
    ref_name: string;
    argument_name: string;
    argument_value: string;
    values: string[];
    total: number;
    has_more: boolean;
  };
  error?: {
    code: string;
    message: string;
  };
}

export interface ResourceItem {
  id: string;
  server: string;
  uri: string;
  name: string;
  description?: string;
  mime_type?: string;
  tags?: string[];
}

export interface ListResourcesResponse {
  version: string;
  catalog_version: string;
  resources: ResourceItem[];
  total_unfiltered?: number;
  hidden_by_policy?: number;
}

export interface ReadResourceRequest {
  resource_id: string;
  request_id?: string;
  context?: {
    operation_id?: string;
    actor_id?: string;
    grant_id?: string;
  };
  input_responses?: Record<string, any>;
  request_state?: string;
}

export interface PromptArgument {
  name: string;
  description?: string;
  required?: boolean;
}

export interface PromptItem {
  id: string;
  server: string;
  name: string;
  title?: string;
  description?: string;
  arguments?: PromptArgument[];
  tags?: string[];
}

export interface ListPromptsResponse {
  version: string;
  catalog_version: string;
  prompts: PromptItem[];
  total_unfiltered?: number;
  hidden_by_policy?: number;
}

export interface GetPromptRequest {
  prompt_id: string;
  arguments?: Record<string, any>;
  request_id?: string;
  context?: {
    operation_id?: string;
    actor_id?: string;
    grant_id?: string;
  };
}

export interface CatalogEventItem {
  id?: string;
  cursor?: string;
  timestamp?: number | string;
  event_type?: string;
  type?: string;
  server?: string;
  server_id?: string;
  capability_id?: string;
  resource_id?: string;
  prompt_id?: string;
  details?: Record<string, any>;
}

export interface CatalogEventsResponse {
  catalog_version: string;
  cursor?: string;
  events: CatalogEventItem[];
}

export interface WebhookConfig {
  url: string;
  format?: 'generic' | 'slack' | 'discord' | 'teams';
  secret?: string;
  secretEnv?: string;
  secret_env?: string;
  authHeader?: string;
  auth_header?: string;
  events?: string[];
  callbackUrl?: string;
  callback_url?: string;
  actionRole?: string;
  approvalTenant?: string;
  slackSigningSecret?: string;
  slackSigningSecretEnv?: string;
}

export interface PolicyConfig {
  allow?: string[];
  deny?: string[];
  redactKeys?: string[];
  redact_keys?: string[];
  resultSanitization?: {
    fieldNames?: string[];
    patterns?: string[];
    opaqueExceptions?: { server: string; kind: 'image' | 'audio' | 'blob'; mimeType: string }[];
  };
  requireApproval?: string[];
  require_approval?: string[];
  approvalTimeoutSecs?: number;
  approval_timeout_secs?: number;
  holdWindowSecs?: number;
  webhook?: WebhookConfig | string;
}

export interface ClientAppStatus {
  id: string;
  name: string;
  category: string;
  config_path: string;
  config_exists: boolean;
  app_installed: boolean;
  is_attached: boolean;
  attached_profile?: string | null;
  other_servers_count: number;
  attached_transport?: 'stdio' | 'http' | null;
}

export interface SecretItem {
  server: string;
  key: string;
  uri: string;
  is_vault: boolean;
  exists?: boolean;
  is_unconfigured_requirement?: boolean;
  backend: string;
  display: string;
}

export interface TaskItem {
  taskId: string;
  status: 'working' | 'input_required' | 'completed' | 'cancelled' | 'failed' | string;
  statusMessage?: string;
  progress?: number;
  total?: number;
  result?: any;
  error?: any;
  ttlSeconds?: number;
  ttlMs?: number;
  pollIntervalMs?: number;
  createdAt?: string;
  lastUpdatedAt?: string;
  createdAtEpochSecs?: number;
  expiresAtEpochSecs?: number;
  inputRequests?: Record<string, any>;
  capabilityId?: string;
  serverId?: string;
  context?: {
    operation_id?: string;
    actor_id?: string;
    grant_id?: string;
  };
  phase?: string;
  releaseAtMs?: number;
  cancellable?: boolean;
  requestId?: string;
}

export interface ListTasksResponse {
  ok: boolean;
  total: number;
  tasks: TaskItem[];
  error?: string | { message?: string };
  message?: string;
}

export interface UndoEntrySummary {
  undo_id: string;
  operation_id?: string;
  work_item_id?: string;
  tenant_id: string;
  profile_id?: string;
  actor_id?: string;
  forward_capability: string;
  inverse_capability: string;
  change_preview?: string[];
  snapshot_artifact_hash?: string;
  created_at_ms: number;
  expires_at_ms: number;
  status: string;
}

export interface UpdateTaskRequest {
  inputResponses: Record<string, any>;
}

export interface CancelTaskRequest {
  reason?: string;
}

export interface PendingApproval {
  id: string;
  capability_id: string;
  server_id: string;
  args?: Record<string, any>;
  sanitized_args?: Record<string, any>;
  request_id?: string;
  context?: {
    operation_id?: string;
    actor_id?: string;
    work_item_id?: string;
  };
  created_at: number;
  expires_at: number;
  status: 'pending' | 'approved' | 'rejected' | 'expired' | string;
  operator?: string;
  reason?: string;
  modified_args?: Record<string, any>;
  task_id?: string | null;
  decision_receipt?: {
    decision: 'approve' | 'reject';
    principal: string;
    decided_at: number;
  } | null;
  receipt_delivery?: 'delivered' | 'failed' | null;
  execution_status?: string | null;
  upstream_execution_state?: string | null;
}

export interface AuditEventItem {
  id: string;
  timestamp_ns: number;
  event_type: string;
  trace_id: string;
  request_id?: string;
  actor_id?: string;
  work_item_id?: string;
  client_ip?: string;
  server_id?: string;
  capability_id?: string;
  resource_uri?: string;
  sanitized_args?: Record<string, any>;
  sanitized_response?: Record<string, any>;
  execution_latency_us?: number;
  status: 'success' | 'failed' | 'denied' | 'intercepted' | 'cancelled' | string;
  error_code?: string;
  error_message?: string;
  operator_id?: string;
  approval_ticket_id?: string;
  prev_hash: string;
  hash: string;
}

export interface VerificationReport {
  is_valid: boolean;
  total_records: number;
  first_retained_index?: number;
  corrupted_at_index?: number;
  corrupted_record_id?: string;
  message?: string;
}

export interface AuditStats {
  ok: boolean;
  total_events: number;
  by_status: {
    success: number;
    failed: number;
    denied: number;
    intercepted: number;
  };
}

export interface AuditQueryOptions {
  actor_id?: string;
  server_id?: string;
  capability_id?: string;
  event_type?: string;
  status?: string;
  trace_id?: string;
  request_id?: string;
  search?: string;
  start_time?: number;
  end_time?: number;
  limit?: number;
  offset?: number;
}

export interface ResilienceConfig {
  failureThreshold?: number;
  cooldownMs?: number;
  consecutiveSuccesses?: number;
  autoRestart?: boolean;
  maxRestarts?: number;
  healthCheckIntervalSecs?: number;
}

export type OpenApiAuth = { type: 'none' } | { type: 'bearer'; tokenEnv: string };

export interface OpenApiSourceConfig {
  baseUrl: string;
  operations: string[];
  mutations?: string[];
  auth: OpenApiAuth;
  specPath?: string;
  remoteSpec?: { url: string; auth: OpenApiAuth; privateNetworks?: string[] };
}

export interface ServerStatus {
  transport: string;
  protocol_version?: string;
  status: string;
  error?: string;
  operation_count?: number;
  active_revision?: string;
  last_validated_at_ms?: number;
  serving_previous_revision?: boolean;
  remote_spec?: boolean;
}

export interface ReversibilityDraftRequest {
  forward: string;
  ttlSecs: number;
  preSnapshot: NonNullable<ReversibilityConfig['preSnapshot']>;
  preUndoCheck: NonNullable<ReversibilityConfig['preUndoCheck']>;
  inverse: NonNullable<ReversibilityConfig['inverse']>;
  testTarget: NonNullable<ReversibilityConfig['testTarget']>;
}

export interface ReversibilityDraft {
  forward: string;
  contract: ReversibilityConfig;
  revisions: Record<string, string>;
  dynamicMappings: string[];
  requiresTest: boolean;
}

export interface ReversibilityReply {
  ok: boolean;
  draft?: ReversibilityDraft;
  reviewToken?: string;
  confirmationToken?: string;
  testForward?: string;
  error?: string | { message?: string };
  result?: { error_code?: string };
}

export interface McpServerConfig {
  openApi?: OpenApiSourceConfig;
  testOnly?: boolean;
  command?: string;
  args?: string[];
  env?: Record<string, string>;
  url?: string;
  protocolVersion?: string;
  allowStateless?: boolean;
  requireToolPins?: boolean;
  resilience?: ResilienceConfig;
}

export interface CircuitBreakerSnapshot {
  server_id: string;
  state: 'closed' | 'open' | 'half_open';
  consecutive_failures: number;
  consecutive_successes: number;
  open_until_epoch_ms?: number;
}

export interface RolePolicyConfig {
  description?: string;
  allow?: string[];
  deny?: string[];
  requireApproval?: string[];
  require_approval?: string[];
  redactKeys?: string[];
  redact_keys?: string[];
  manageTrustControls?: boolean;
}

export interface ToolPinDefinition {
  digest: string;
  value: unknown;
}

export interface ToolPinReview {
  server: string;
  tool: string | null;
  status: 'missing' | 'matching' | 'changed' | 'unavailable';
  current: ToolPinDefinition | null;
  approved: ToolPinDefinition | null;
}

export interface TokenAssignment {
  role: string;
  tenantId?: string;
  actorId?: string;
  description?: string;
}

export interface RbacConfig {
  enabled: boolean;
  defaultRole?: string;
  tokens?: Record<string, TokenAssignment>;
  roles?: Record<string, RolePolicyConfig>;
}

export interface ProfileConfig {
  servers: string[];
  description?: string;
  policy?: PolicyConfig;
}

export type ReversibilityClass = 'delayable' | 'reversible' | 'compensable' | 'irreversible';

export interface UndoReadConfig {
  capability: string;
  args: Record<string, unknown>;
  captureJsonPath?: string;
}

export interface UndoInverseConfig {
  capability: string;
  args: Record<string, unknown>;
}

export interface UndoTestTargetConfig {
  server: string;
  args: Record<string, unknown>;
}

export interface ReversibilityConfig {
  class: ReversibilityClass;
  holdWindowSecs?: number;
  ttlSecs?: number;
  dailyLimit?: number;
  preSnapshot?: UndoReadConfig;
  preUndoCheck?: UndoReadConfig;
  testTarget?: UndoTestTargetConfig;
  inverse?: UndoInverseConfig;
}

export type AliasTargetType = string | {
  target: string;
  summary?: string;
  description?: string;
  passthrough?: boolean;
  reversibility?: ReversibilityConfig;
};

export interface McpConfig {
  mcpServers?: Record<string, McpServerConfig>;
  capabilityAliases?: Record<string, AliasTargetType>;
  resourceAliases?: Record<string, AliasTargetType>;
  promptAliases?: Record<string, AliasTargetType>;
  policy?: PolicyConfig;
  rbac?: RbacConfig;
  profiles?: Record<string, ProfileConfig>;
  resilience?: ResilienceConfig;
  audit?: Record<string, any>;
  toolTimeoutMs?: number;
  mcpHttpServer?: { port?: number; bind?: string; profile?: string };
}

export interface GetConfigResponse {
  ok: boolean;
  config_path: string;
  config: McpConfig;
  server_statuses?: Record<string, ServerStatus>;
  circuit_breakers?: CircuitBreakerSnapshot[];
  metrics?: {
    total_catalog_requests: number;
    total_etag_hits: number;
    total_tool_calls: number;
    total_tool_duration_us: number;
  };
  error?: string;
}

export interface CapabilityItem {
  id: string;
  server: string;
  summary: string;
  description: string;
  signature?: string;
  mode?: string;
  tags?: string[];
  input_schema?: Record<string, any>;
}

export interface ListCapabilitiesResponse {
  ok: boolean;
  version: string;
  catalog_version: string;
  capabilities: CapabilityItem[];
  total_unfiltered?: number;
  hidden_by_policy?: number;
}

export interface CallCapabilityRequest {
  capability_id: string;
  args: Record<string, any>;
  request_id?: string;
  async_task?: boolean;
  context?: {
    operation_id?: string;
    actor_id?: string;
    grant_id?: string;
  };
  input_responses?: Record<string, any>;
  request_state?: string;
}

export interface EcosystemSource {
  name: string;
  path: string;
  server_count: number;
  servers: string[];
}

export class WarmplaneClient {
  private baseUrl: string;
  private approvalToken = '';
  private trustToken = '';

  constructor(baseUrl: string = '') {
    this.baseUrl = baseUrl;
  }

  setApprovalToken(token: string) {
    this.approvalToken = token;
  }

  setTrustToken(token: string) {
    this.trustToken = token;
  }

  hasTrustToken(): boolean {
    return !!this.trustToken;
  }

  hasApprovalToken(): boolean {
    return !!this.approvalToken;
  }

  private headers(token: string, jsonBody = false, profile?: string): Headers {
    const headers = new Headers();
    if (token) headers.set('Authorization', `Bearer ${token}`);
    if (jsonBody) headers.set('Content-Type', 'application/json');
    if (profile) headers.set('X-Warmplane-Profile', profile);
    return headers;
  }

  private approvalHeaders(jsonBody = false, profile?: string): Headers {
    return this.headers(this.approvalToken || this.trustToken, jsonBody, profile);
  }

  async listToolPins(token = this.trustToken): Promise<{ pins?: ToolPinReview[]; error?: string }> {
    return this.requestToolPins(token);
  }

  async approveToolPin(approval: { server: string; tool: string; digest: string }): Promise<{ error?: string }> {
    return this.requestToolPins(this.trustToken, approval);
  }

  private async requestToolPins(token: string, approval?: { server: string; tool: string; digest: string }): Promise<{ pins?: ToolPinReview[]; error?: string }> {
    const response = await fetch(`${this.baseUrl}/v1/config/tool-pins${approval ? '/approve' : ''}`, {
      method: approval ? 'POST' : 'GET',
      headers: this.headers(token, !!approval),
      body: approval ? JSON.stringify(approval) : undefined,
    });
    const payload = await response.json();
    if (response.ok && payload.ok) return { pins: payload.pins };
    return { error: apiError(payload, 'Could not load or approve tool definitions.') };
  }

  async getConfig(): Promise<GetConfigResponse> {
    const res = await fetch(`${this.baseUrl}/v1/config`, { headers: this.headers(this.trustToken || this.approvalToken) });
    return res.json();
  }

  async listCapabilities(profile?: string): Promise<ListCapabilitiesResponse> {
    const headers = this.approvalHeaders(false, profile);
    const res = await fetch(`${this.baseUrl}/v1/capabilities`, { headers });
    return res.json();
  }

  async listResources(profile?: string): Promise<ListResourcesResponse> {
    const headers = this.approvalHeaders(false, profile);
    const res = await fetch(`${this.baseUrl}/v1/resources`, { headers });
    return res.json();
  }

  async readResource(req: ReadResourceRequest, profile?: string): Promise<{ status: number; durationMs: number; data: any }> {
    return this.timedPost('/v1/resources/read', req, profile);
  }

  private async timedPost(path: string, body: unknown, profile?: string): Promise<{ status: number; durationMs: number; data: any }> {
    const start = performance.now();
    const headers = this.approvalHeaders(true, profile);
    const res = await fetch(`${this.baseUrl}${path}`, {
      method: 'POST',
      headers,
      body: JSON.stringify(body)
    });
    const durationMs = performance.now() - start;
    const data = await res.json();
    return { status: res.status, durationMs, data };
  }

  async listPrompts(profile?: string): Promise<ListPromptsResponse> {
    const headers = this.approvalHeaders(false, profile);
    const res = await fetch(`${this.baseUrl}/v1/prompts`, { headers });
    return res.json();
  }

  async getPrompt(req: GetPromptRequest, profile?: string): Promise<{ status: number; durationMs: number; data: any }> {
    return this.timedPost('/v1/prompts/get', req, profile);
  }

  async getCatalogEvents(after?: string): Promise<CatalogEventsResponse> {
    const q = after ? `?after=${encodeURIComponent(after)}` : '';
    const res = await fetch(`${this.baseUrl}/v1/catalog/events${q}`, { headers: this.approvalHeaders() });
    return res.json();
  }

  async callCapability(req: CallCapabilityRequest, profile?: string): Promise<{ status: number; durationMs: number; data: any }> {
    return this.timedPost('/v1/tools/call', req, profile);
  }

  async batchCallCapabilities(steps: Array<{ id: string; capability_id: string; args: Record<string, any>; continue_on_error?: boolean }>, profile?: string): Promise<{ status: number; durationMs: number; data: any }> {
    return this.timedPost('/v1/tools/batch_call', { steps }, profile);
  }

  async cancelOperation(id: string): Promise<{ ok: boolean; request_id: string; cancelled: boolean; error?: any }> {
    const res = await fetch(`${this.baseUrl}/v1/operations/${encodeURIComponent(id)}/cancel`, {
      method: 'POST'
    });
    return res.json();
  }

  async completeArgument(req: CompletionRequest): Promise<CompletionResponse> {
    const res = await fetch(`${this.baseUrl}/v1/completion/complete`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(req)
    });
    return res.json();
  }

  async upsertServer(name: string, server: McpServerConfig, preserveUnedited = false): Promise<{ ok: boolean; error?: string }> {
    const res = await fetch(`${this.baseUrl}/v1/config/servers`, {
      method: 'POST',
      headers: this.headers(this.trustToken, true),
      body: JSON.stringify({ name, server, preserve_unedited: preserveUnedited })
    });
    return res.json();
  }

  async deleteServer(name: string): Promise<{ ok: boolean; error?: string }> {
    const res = await fetch(`${this.baseUrl}/v1/config/servers/${encodeURIComponent(name)}`, {
      method: 'DELETE', headers: this.headers(this.trustToken)
    });
    return res.json();
  }

  async restartServer(name: string): Promise<{ ok: boolean; message?: string; error?: string; status?: any }> {
    const res = await fetch(`${this.baseUrl}/v1/config/servers/${encodeURIComponent(name)}/restart`, {
      method: 'POST', headers: this.headers(this.trustToken)
    });
    return res.json();
  }

  async upsertProfile(name: string, servers: string[], description?: string, policy?: PolicyConfig): Promise<{ ok: boolean; error?: string }> {
    const res = await fetch(`${this.baseUrl}/v1/config/profiles`, {
      method: 'POST',
      headers: this.headers(this.trustToken, true),
      body: JSON.stringify({ name, servers, description, policy })
    });
    return res.json();
  }

  async deleteProfile(name: string): Promise<{ ok: boolean; error?: string }> {
    const res = await fetch(`${this.baseUrl}/v1/config/profiles/${encodeURIComponent(name)}`, {
      method: 'DELETE', headers: this.headers(this.trustToken)
    });
    return res.json();
  }

  async getEcosystemSources(): Promise<{ ok: boolean; sources: EcosystemSource[] }> {
    const res = await fetch(`${this.baseUrl}/v1/config/ecosystem`, { headers: this.headers(this.trustToken) });
    return res.json();
  }

  async importConfig(sourcePath?: string, overwrite: boolean = false): Promise<{ ok: boolean; imported_count: number; skipped_servers: string[] }> {
    const res = await fetch(`${this.baseUrl}/v1/config/import`, {
      method: 'POST',
      headers: this.headers(this.trustToken, true),
      body: JSON.stringify({ source_path: sourcePath, overwrite })
    });
    return res.json();
  }

  async savePolicy(policy: PolicyConfig): Promise<{ ok: boolean; error?: string }> {
    const payload = {
      allow: policy.allow || [],
      deny: policy.deny || [],
      redactKeys: policy.redact_keys || policy.redactKeys || [],
      resultSanitization: policy.resultSanitization,
      requireApproval: policy.require_approval || policy.requireApproval || [],
      approvalTimeoutSecs: policy.approvalTimeoutSecs || policy.approval_timeout_secs || 300,
      holdWindowSecs: policy.holdWindowSecs,
      webhook: policy.webhook
    };
    const res = await fetch(`${this.baseUrl}/v1/config/policy`, {
      method: 'POST',
      headers: this.headers(this.trustToken, true),
      body: JSON.stringify(payload)
    });
    return res.json();
  }

  async listTasks(profile?: string): Promise<ListTasksResponse> {
    const res = await fetch(`${this.baseUrl}/v1/tasks`, { headers: this.approvalHeaders(false, profile) });
    return res.json();
  }

  async listUndo(offset = 0, limit = 50): Promise<{ ok: boolean; result?: { entries: UndoEntrySummary[]; total: number; offset: number; limit: number }; error?: any }> {
    const res = await fetch(`${this.baseUrl}/v1/undo?offset=${offset}&limit=${limit}`);
    return res.json();
  }

  async reversibility(action: 'draft' | 'record' | 'activate', payload: unknown, profile?: string): Promise<ReversibilityReply> {
    const response = await fetch(`${this.baseUrl}/v1/config/reversibility/${action}`, {
      method: 'POST',
      headers: this.headers(this.trustToken, true, profile),
      body: JSON.stringify(payload),
    });
    return response.json();
  }

  async testUndoContract(alias: string): Promise<{ ok: boolean; result?: any; error?: any }> {
    const res = await fetch(`${this.baseUrl}/v1/undo/test`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ alias })
    });
    return res.json();
  }

  async executeUndo(id: string): Promise<{ ok: boolean; result?: any; error?: any }> {
    const res = await fetch(`${this.baseUrl}/v1/undo/${encodeURIComponent(id)}/execute`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}'
    });
    return res.json();
  }

  async rollbackWorkItem(id: string): Promise<{ ok: boolean; results?: any[]; error?: any }> {
    const res = await fetch(`${this.baseUrl}/v1/undo/work-items/${encodeURIComponent(id)}/rollback`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}'
    });
    return res.json();
  }

  async getTask(id: string, profile?: string): Promise<{ ok: boolean; resultType?: string; task?: TaskItem; error?: any }> {
    const res = await fetch(`${this.baseUrl}/v1/tasks/${encodeURIComponent(id)}`, { headers: this.approvalHeaders(false, profile) });
    return res.json();
  }

  async updateTask(id: string, inputResponses: Record<string, any>, profile?: string): Promise<{ ok: boolean; resultType?: string; message?: string; error?: any }> {
    const res = await fetch(`${this.baseUrl}/v1/tasks/${encodeURIComponent(id)}/update`, {
      method: 'POST',
      headers: this.approvalHeaders(true, profile),
      body: JSON.stringify({ inputResponses })
    });
    return res.json();
  }

  async cancelTask(id: string, reason?: string, profile?: string): Promise<{ ok: boolean; resultType?: string; cancelled?: boolean; message?: string; error?: any }> {
    const res = await fetch(`${this.baseUrl}/v1/tasks/${encodeURIComponent(id)}/cancel`, {
      method: 'POST',
      headers: this.approvalHeaders(true, profile),
      body: JSON.stringify({ reason })
    });
    return res.json();
  }

  async listApprovals(): Promise<{ ok: boolean; approvals: PendingApproval[]; total: number; error?: { message?: string } }> {
    const res = await fetch(`${this.baseUrl}/v1/approvals`, { headers: this.approvalHeaders() });
    return res.json();
  }

  async approveTicket(id: string, modifiedArgs?: Record<string, any>): Promise<{ ok: boolean; error?: { message?: string } }> {
    const res = await fetch(`${this.baseUrl}/v1/approvals/${encodeURIComponent(id)}/approve`, {
      method: 'POST',
      headers: this.approvalHeaders(true),
      body: JSON.stringify({ modified_args: modifiedArgs })
    });
    return res.json();
  }

  async rejectTicket(id: string, reason?: string): Promise<{ ok: boolean; error?: { message?: string } }> {
    const res = await fetch(`${this.baseUrl}/v1/approvals/${encodeURIComponent(id)}/reject`, {
      method: 'POST',
      headers: this.approvalHeaders(true),
      body: JSON.stringify({ reason })
    });
    return res.json();
  }

  async updateAlias(
    kind: string,
    alias: string,
    target?: string,
    summary?: string,
    description?: string,
    passthrough?: boolean,
    reversibility?: ReversibilityConfig | null,
  ): Promise<{ ok: boolean; error?: string }> {
    const res = await fetch(`${this.baseUrl}/v1/config/alias`, {
      method: 'POST',
      headers: this.headers(this.trustToken, true),
      body: JSON.stringify({ kind, alias, target, summary, description, passthrough, reversibility })
    });
    return res.json();
  }

  async reloadConfig(): Promise<{ ok: boolean; mounted?: string[]; unmounted?: string[]; warnings?: string[]; error?: string }> {
    const res = await fetch(`${this.baseUrl}/v1/config/reload`, {
      method: 'POST', headers: this.headers(this.trustToken)
    });
    return res.json();
  }

  async listAuditEvents(params?: AuditQueryOptions): Promise<{ ok: boolean; events: AuditEventItem[]; total: number; limit: number; offset: number }> {
    const q = new URLSearchParams();
    if (params?.actor_id) q.set('actor_id', params.actor_id);
    if (params?.server_id && params.server_id !== 'all') q.set('server_id', params.server_id);
    if (params?.capability_id) q.set('capability_id', params.capability_id);
    if (params?.event_type && params.event_type !== 'all') q.set('event_type', params.event_type);
    if (params?.status && params.status !== 'all') q.set('status', params.status);
    if (params?.trace_id) q.set('trace_id', params.trace_id);
    if (params?.request_id) q.set('request_id', params.request_id);
    if (params?.search) q.set('search', params.search);
    if (params?.limit) q.set('limit', String(params.limit));
    if (params?.offset !== undefined) q.set('offset', String(params.offset));
    const qs = q.toString();
    const res = await fetch(`${this.baseUrl}/v1/audit/events${qs ? `?${qs}` : ''}`);
    return res.json();
  }

  getAuditExportUrl(params?: AuditQueryOptions, format: 'csv' | 'jsonl' = 'csv'): string {
    const q = new URLSearchParams();
    q.set('format', format);
    if (params?.actor_id) q.set('actor_id', params.actor_id);
    if (params?.server_id && params.server_id !== 'all') q.set('server_id', params.server_id);
    if (params?.capability_id) q.set('capability_id', params.capability_id);
    if (params?.event_type && params.event_type !== 'all') q.set('event_type', params.event_type);
    if (params?.status && params.status !== 'all') q.set('status', params.status);
    if (params?.trace_id) q.set('trace_id', params.trace_id);
    if (params?.request_id) q.set('request_id', params.request_id);
    if (params?.search) q.set('search', params.search);
    return `${this.baseUrl}/v1/audit/export?${q.toString()}`;
  }

  async verifyAuditChain(): Promise<{ ok: boolean; report: VerificationReport }> {
    const res = await fetch(`${this.baseUrl}/v1/audit/verify`);
    return res.json();
  }

  async getAuditStats(): Promise<{ ok: boolean; total_events: number; by_status: { success: number; failed: number; denied: number; intercepted: number } }> {
    const res = await fetch(`${this.baseUrl}/v1/audit/stats`);
    return res.json();
  }

  async getClients(): Promise<{ ok: boolean; clients: ClientAppStatus[] }> {
    const res = await fetch(`${this.baseUrl}/v1/clients`);
    return res.json();
  }

  async attachClient(clientId: string, profile?: string, transport: 'stdio' | 'http' = 'stdio', httpUrl?: string): Promise<{ ok: boolean; message: string; backup_path?: string; transport?: 'stdio' | 'http'; http_url?: string; error?: string }> {
    const res = await fetch(`${this.baseUrl}/v1/clients/${encodeURIComponent(clientId)}/attach`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ profile: profile || undefined, transport, http_url: httpUrl || undefined }),
    });
    return res.json();
  }

  async detachClient(clientId: string): Promise<{ ok: boolean; message: string; was_attached?: boolean; error?: string }> {
    const res = await fetch(`${this.baseUrl}/v1/clients/${encodeURIComponent(clientId)}/detach`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    });
    return res.json();
  }

  async testWebhook(url?: string, format?: string): Promise<{ ok: boolean; message?: string; error?: string; status_code?: number }> {
    const res = await fetch(`${this.baseUrl}/v1/webhooks/test`, {
      method: 'POST',
      headers: this.headers(this.trustToken, true),
      body: JSON.stringify({ url: url || undefined, format: format || undefined }),
    });
    return res.json();
  }

  async getSecrets(): Promise<{ ok: boolean; secrets: SecretItem[]; keychain_service: string; error?: string }> {
    const res = await fetch(`${this.baseUrl}/v1/secrets`);
    return res.json();
  }

  async saveSecret(key: string, value: string, service?: string): Promise<{ ok: boolean; uri?: string; message?: string; error?: string }> {
    const res = await fetch(`${this.baseUrl}/v1/secrets`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ key, value, service }),
    });
    return res.json();
  }

  async deleteSecret(key: string): Promise<{ ok: boolean; message?: string; error?: string }> {
    const res = await fetch(`${this.baseUrl}/v1/secrets/${encodeURIComponent(key)}`, {
      method: 'DELETE',
    });
    return res.json();
  }
}

export function apiError(response: { error?: string | { message?: string }; message?: string }, fallback: string): string {
  return response.message || (typeof response.error === 'string' ? response.error : response.error?.message) || fallback;
}

export const api = new WarmplaneClient();

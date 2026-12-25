class ve{baseUrl;approvalToken="";trustToken="";constructor(e=""){this.baseUrl=e}setApprovalToken(e){this.approvalToken=e}setTrustToken(e){this.trustToken=e}hasTrustToken(){return!!this.trustToken}hasApprovalToken(){return!!this.approvalToken}headers(e,t=!1,r){let s=new Headers;if(e)s.set("Authorization",`Bearer ${e}`);if(t)s.set("Content-Type","application/json");if(r)s.set("X-Warmplane-Profile",r);return s}approvalHeaders(e=!1,t){return this.headers(this.approvalToken||this.trustToken,e,t)}async listToolPins(e=this.trustToken){return this.requestToolPins(e)}async approveToolPin(e){return this.requestToolPins(this.trustToken,e)}async requestToolPins(e,t){let r=await fetch(`${this.baseUrl}/v1/config/tool-pins${t?"/approve":""}`,{method:t?"POST":"GET",headers:this.headers(e,!!t),body:t?JSON.stringify(t):void 0}),s=await r.json();if(r.ok&&s.ok)return{pins:s.pins};return{error:q(s,"Could not load or approve tool definitions.")}}async getConfig(){return(await fetch(`${this.baseUrl}/v1/config`,{headers:this.headers(this.trustToken||this.approvalToken)})).json()}async listCapabilities(e){let t=this.approvalHeaders(!1,e);return(await fetch(`${this.baseUrl}/v1/capabilities`,{headers:t})).json()}async listResources(e){let t=this.approvalHeaders(!1,e);return(await fetch(`${this.baseUrl}/v1/resources`,{headers:t})).json()}async readResource(e,t){return this.timedPost("/v1/resources/read",e,t)}async timedPost(e,t,r){let s=performance.now(),a=this.approvalHeaders(!0,r),i=await fetch(`${this.baseUrl}${e}`,{method:"POST",headers:a,body:JSON.stringify(t)}),o=performance.now()-s,l=await i.json();return{status:i.status,durationMs:o,data:l}}async listPrompts(e){let t=this.approvalHeaders(!1,e);return(await fetch(`${this.baseUrl}/v1/prompts`,{headers:t})).json()}async getPrompt(e,t){return this.timedPost("/v1/prompts/get",e,t)}async getCatalogEvents(e){let t=e?`?after=${encodeURIComponent(e)}`:"";return(await fetch(`${this.baseUrl}/v1/catalog/events${t}`,{headers:this.approvalHeaders()})).json()}async callCapability(e,t){return this.timedPost("/v1/tools/call",e,t)}async batchCallCapabilities(e,t){return this.timedPost("/v1/tools/batch_call",{steps:e},t)}async cancelOperation(e){return(await fetch(`${this.baseUrl}/v1/operations/${encodeURIComponent(e)}/cancel`,{method:"POST"})).json()}async completeArgument(e){return(await fetch(`${this.baseUrl}/v1/completion/complete`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)})).json()}async upsertServer(e,t,r=!1){return(await fetch(`${this.baseUrl}/v1/config/servers`,{method:"POST",headers:this.headers(this.trustToken,!0),body:JSON.stringify({name:e,server:t,preserve_unedited:r})})).json()}async deleteServer(e){return(await fetch(`${this.baseUrl}/v1/config/servers/${encodeURIComponent(e)}`,{method:"DELETE",headers:this.headers(this.trustToken)})).json()}async restartServer(e){return(await fetch(`${this.baseUrl}/v1/config/servers/${encodeURIComponent(e)}/restart`,{method:"POST",headers:this.headers(this.trustToken)})).json()}async upsertProfile(e,t,r,s){return(await fetch(`${this.baseUrl}/v1/config/profiles`,{method:"POST",headers:this.headers(this.trustToken,!0),body:JSON.stringify({name:e,servers:t,description:r,policy:s})})).json()}async deleteProfile(e){return(await fetch(`${this.baseUrl}/v1/config/profiles/${encodeURIComponent(e)}`,{method:"DELETE",headers:this.headers(this.trustToken)})).json()}async getEcosystemSources(){return(await fetch(`${this.baseUrl}/v1/config/ecosystem`,{headers:this.headers(this.trustToken)})).json()}async importConfig(e,t=!1){return(await fetch(`${this.baseUrl}/v1/config/import`,{method:"POST",headers:this.headers(this.trustToken,!0),body:JSON.stringify({source_path:e,overwrite:t})})).json()}async savePolicy(e){let t={allow:e.allow||[],deny:e.deny||[],redactKeys:e.redact_keys||e.redactKeys||[],resultSanitization:e.resultSanitization,requireApproval:e.require_approval||e.requireApproval||[],approvalTimeoutSecs:e.approvalTimeoutSecs||e.approval_timeout_secs||300,holdWindowSecs:e.holdWindowSecs,webhook:e.webhook};return(await fetch(`${this.baseUrl}/v1/config/policy`,{method:"POST",headers:this.headers(this.trustToken,!0),body:JSON.stringify(t)})).json()}async listTasks(e){return(await fetch(`${this.baseUrl}/v1/tasks`,{headers:this.approvalHeaders(!1,e)})).json()}async listUndo(e=0,t=50){return(await fetch(`${this.baseUrl}/v1/undo?offset=${e}&limit=${t}`)).json()}async reversibility(e,t,r){return(await fetch(`${this.baseUrl}/v1/config/reversibility/${e}`,{method:"POST",headers:this.headers(this.trustToken,!0,r),body:JSON.stringify(t)})).json()}async testUndoContract(e){return(await fetch(`${this.baseUrl}/v1/undo/test`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({alias:e})})).json()}async executeUndo(e){return(await fetch(`${this.baseUrl}/v1/undo/${encodeURIComponent(e)}/execute`,{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"})).json()}async rollbackWorkItem(e){return(await fetch(`${this.baseUrl}/v1/undo/work-items/${encodeURIComponent(e)}/rollback`,{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"})).json()}async getTask(e,t){return(await fetch(`${this.baseUrl}/v1/tasks/${encodeURIComponent(e)}`,{headers:this.approvalHeaders(!1,t)})).json()}async updateTask(e,t,r){return(await fetch(`${this.baseUrl}/v1/tasks/${encodeURIComponent(e)}/update`,{method:"POST",headers:this.approvalHeaders(!0,r),body:JSON.stringify({inputResponses:t})})).json()}async cancelTask(e,t,r){return(await fetch(`${this.baseUrl}/v1/tasks/${encodeURIComponent(e)}/cancel`,{method:"POST",headers:this.approvalHeaders(!0,r),body:JSON.stringify({reason:t})})).json()}async listApprovals(){return(await fetch(`${this.baseUrl}/v1/approvals`,{headers:this.approvalHeaders()})).json()}async approveTicket(e,t){return(await fetch(`${this.baseUrl}/v1/approvals/${encodeURIComponent(e)}/approve`,{method:"POST",headers:this.approvalHeaders(!0),body:JSON.stringify({modified_args:t})})).json()}async rejectTicket(e,t){return(await fetch(`${this.baseUrl}/v1/approvals/${encodeURIComponent(e)}/reject`,{method:"POST",headers:this.approvalHeaders(!0),body:JSON.stringify({reason:t})})).json()}async updateAlias(e,t,r,s,a,i,o){return(await fetch(`${this.baseUrl}/v1/config/alias`,{method:"POST",headers:this.headers(this.trustToken,!0),body:JSON.stringify({kind:e,alias:t,target:r,summary:s,description:a,passthrough:i,reversibility:o})})).json()}async reloadConfig(){return(await fetch(`${this.baseUrl}/v1/config/reload`,{method:"POST",headers:this.headers(this.trustToken)})).json()}async listAuditEvents(e){let t=new URLSearchParams;if(e?.actor_id)t.set("actor_id",e.actor_id);if(e?.server_id&&e.server_id!=="all")t.set("server_id",e.server_id);if(e?.capability_id)t.set("capability_id",e.capability_id);if(e?.event_type&&e.event_type!=="all")t.set("event_type",e.event_type);if(e?.status&&e.status!=="all")t.set("status",e.status);if(e?.trace_id)t.set("trace_id",e.trace_id);if(e?.request_id)t.set("request_id",e.request_id);if(e?.search)t.set("search",e.search);if(e?.limit)t.set("limit",String(e.limit));if(e?.offset!==void 0)t.set("offset",String(e.offset));let r=t.toString();return(await fetch(`${this.baseUrl}/v1/audit/events${r?`?${r}`:""}`)).json()}getAuditExportUrl(e,t="csv"){let r=new URLSearchParams;if(r.set("format",t),e?.actor_id)r.set("actor_id",e.actor_id);if(e?.server_id&&e.server_id!=="all")r.set("server_id",e.server_id);if(e?.capability_id)r.set("capability_id",e.capability_id);if(e?.event_type&&e.event_type!=="all")r.set("event_type",e.event_type);if(e?.status&&e.status!=="all")r.set("status",e.status);if(e?.trace_id)r.set("trace_id",e.trace_id);if(e?.request_id)r.set("request_id",e.request_id);if(e?.search)r.set("search",e.search);return`${this.baseUrl}/v1/audit/export?${r.toString()}`}async verifyAuditChain(){return(await fetch(`${this.baseUrl}/v1/audit/verify`)).json()}async getAuditStats(){return(await fetch(`${this.baseUrl}/v1/audit/stats`)).json()}async getClients(){return(await fetch(`${this.baseUrl}/v1/clients`)).json()}async attachClient(e,t,r="stdio",s){return(await fetch(`${this.baseUrl}/v1/clients/${encodeURIComponent(e)}/attach`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({profile:t||void 0,transport:r,http_url:s||void 0})})).json()}async detachClient(e){return(await fetch(`${this.baseUrl}/v1/clients/${encodeURIComponent(e)}/detach`,{method:"POST",headers:{"Content-Type":"application/json"}})).json()}async testWebhook(e,t){return(await fetch(`${this.baseUrl}/v1/webhooks/test`,{method:"POST",headers:this.headers(this.trustToken,!0),body:JSON.stringify({url:e||void 0,format:t||void 0})})).json()}async getSecrets(){return(await fetch(`${this.baseUrl}/v1/secrets`)).json()}async saveSecret(e,t,r){return(await fetch(`${this.baseUrl}/v1/secrets`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({key:e,value:t,service:r})})).json()}async deleteSecret(e){return(await fetch(`${this.baseUrl}/v1/secrets/${encodeURIComponent(e)}`,{method:"DELETE"})).json()}}function q(e,t){return e.message||(typeof e.error==="string"?e.error:e.error?.message)||t}var b=new ve;function G(e){return e===void 0?{status:"loading"}:{status:"loading",data:e}}function ee(e){return{status:"ready",data:e}}function Q(e,t){return t===void 0?{status:"error",error:e}:{status:"error",error:e,data:t}}function fe(e){return e.status==="ready"}class M{epoch=0;next(){return++this.epoch}invalidate(){this.epoch++}current(){return this.epoch}isCurrent(e){return e===this.epoch}}class ye{state={configPath:"mcp_servers.json",config:{mcpServers:{}},configState:G(),auth:{trustAdmin:!1,approvalOperator:!1},sseStatus:"connecting",serverStatuses:{},circuitBreakers:[],clients:[],clientFilterCategory:"all",clientSearchQuery:"",secrets:[],clientsCollapsed:!1,capabilities:[],capabilitiesHiddenByPolicy:0,resources:[],resourcesHiddenByPolicy:0,prompts:[],promptsHiddenByPolicy:0,catalogEvents:[],tasks:[],taskError:null,undoEntries:[],undoError:null,undoOffset:0,undoTotal:0,undoLoading:!1,taskFilterStatus:"all",approvals:[],approvalError:null,auditEvents:[],auditTotal:0,auditFilters:{search:"",status:"all",eventType:"all",serverId:"all",limit:25,offset:0},auditStats:null,auditVerification:null,selectedCapabilityId:null,selectedResourceId:null,selectedPromptId:null,playgroundMode:"tools",playgroundArgs:{},isExecuting:!1,playgroundAsyncTask:!1,activeRequestId:null,activeModal:{kind:"none"},batchSteps:[{id:"step_1",capability_id:"",argsJson:"{}",continue_on_error:!1},{id:"step_2",capability_id:"",argsJson:"{}",continue_on_error:!0}],activeTab:"overview",activeProfile:null,eventLogs:[],executionResult:null,resourceReadResult:null,promptGetResult:null,metrics:{totalCatalogRequests:0,totalEtagHits:0,totalToolCalls:0,totalToolDurationUs:0}};listeners=[];batchDepth=0;batchDirty=!1;getState(){return this.state}setState(e){if(this.state={...this.state,...e},this.batchDepth>0){this.batchDirty=!0;return}this.notify()}batch(e){this.batchDepth++;try{e()}finally{if(this.batchDepth--,this.batchDepth===0&&this.batchDirty)this.batchDirty=!1,this.notify()}}notify(){this.listeners.forEach((e)=>e(this.state))}subscribe(e){return this.listeners.push(e),()=>{this.listeners=this.listeners.filter((t)=>t!==e)}}addEventLog(e,t,r,s){let i=[{time:new Date().toLocaleTimeString(),method:e,target:t,status:r,latency:s},...this.state.eventLogs].slice(0,50);this.setState({eventLogs:i})}}var p=new ye;function he(){return`<section data-reversibility-recorder data-reversibility-class="reversible" hidden style="padding-top:12px;margin-top:12px;border-top:1px solid var(--border);">
    <h4 style="font-size:12px;margin:0 0 8px;">Test and activate a draft</h4>
    <div style="display:flex;gap:8px;flex-wrap:wrap;">
      <button type="button" class="btn btn-ghost" data-recorder="generate">Generate draft</button>
      <button type="button" class="btn btn-ghost" data-recorder="export" disabled>Export JSON</button>
      <button type="button" class="btn btn-ghost" data-recorder="record" disabled>Run isolated test</button>
      <button type="button" class="btn btn-primary" data-recorder="activate" disabled>Activate tested contract</button>
    </div>
    <div data-recorder="preview" hidden style="margin-top:10px;">
      <p data-recorder="target" class="text-dim" style="font-size:11px;margin:0 0 8px;"></p>
      <label style="display:flex;gap:8px;font-size:12px;align-items:flex-start;">
        <input type="checkbox" data-recorder="confirm">
        Confirm one forward call and cleanup on this test target.
      </label>
    </div>
    <p data-recorder="status" role="status" class="text-dim" style="font-size:11px;margin:8px 0 0;"></p>
  </section>`}function Xe(e,t){let{contract:r,errors:s}=t(),a=(i)=>e.querySelector(`#${i}`)?.value.trim()||"";if(s.size)throw Error(s.values().next().value);if(r?.class!=="reversible"||!r.ttlSecs||!r.preSnapshot||!r.preUndoCheck||!r.inverse||!r.testTarget)throw Error("Set an undo window, snapshot, drift check, inverse, and isolated test target.");return{alias:a("alias-name"),profile:p.getState().activeProfile||void 0,request:{forward:a("alias-target"),ttlSecs:r.ttlSecs,preSnapshot:r.preSnapshot,inverse:r.inverse,preUndoCheck:r.preUndoCheck,testTarget:r.testTarget}}}function xe(e,t,r){let s=e.querySelector("[data-reversibility-recorder]");if(s)new we(s,()=>Xe(e,t),r).attach(e)}function be(e){return e.phase==="generating"||e.phase==="recording"||e.phase==="activating"}function N(e){return e.phase!=="idle"&&e.phase!=="generating"}function et(e,t){let r=e.request.testTarget,s=Object.keys(r.args).map((a)=>`${a}: [REDACTED]`).join(", ");return`Target: ${r.server} · Forward: ${t} · Arguments: ${s||"none"}`}class we{container;candidate;onSaved;state={phase:"idle",status:""};gate=new M;constructor(e,t,r){this.container=e;this.candidate=t;this.onSaved=r}attach(e){for(let t of["generate","record","activate"])this.control(t).addEventListener("click",()=>void this.run(t));this.control("export").addEventListener("click",()=>this.exportCurrent()),this.confirmation.addEventListener("change",()=>{if(this.state.phase==="draft_ready"||this.state.phase==="test_passed")this.transition({...this.state,confirmed:this.confirmation.checked})}),e.addEventListener("input",(t)=>{if(t.target===this.confirmation)return;if(this.state.phase!=="idle")this.gate.invalidate(),this.transition({phase:"idle",status:"Inputs changed. Generate a fresh draft."})}),e.addEventListener("alias-form-reset",()=>{this.gate.invalidate(),this.transition({phase:"idle",status:""})}),this.render()}transition(e){this.state=e,this.render()}exportCurrent(){if(!N(this.state))return;try{let e=this.candidate();if(JSON.stringify(e)!==this.state.fingerprint){this.transition({phase:"idle",status:"Inputs changed. Generate a fresh draft."});return}st(this.state.draft.contract)}catch{this.transition({phase:"idle",status:"Inputs changed. Generate a fresh draft."})}}control(e){return this.container.querySelector(`[data-recorder="${e}"]`)}get confirmation(){return this.control("confirm")}render(){let e=be(this.state),t=N(this.state),r=this.state.phase==="draft_ready"||this.state.phase==="test_passed"?this.state.confirmed:!1;this.control("generate").disabled=e,this.control("export").disabled=e||!t,this.control("record").disabled=e||!t||!r,this.control("activate").disabled=e||this.state.phase!=="test_passed",this.control("preview").hidden=!t,this.confirmation.checked=r,this.confirmation.disabled=e,this.control("target").textContent=N(this.state)?this.state.targetSummary:"",this.control("status").textContent=this.state.status}async run(e){if(be(this.state))return;let t;try{t=this.candidate()}catch(i){this.transition({...this.state,status:i instanceof Error?i.message:"The recorder request failed."});return}let r=JSON.stringify(t);if(e!=="generate"){if(!N(this.state)||this.state.fingerprint!==r){this.transition({phase:"idle",status:"Inputs changed. Generate a fresh draft."});return}}let s=this.gate.next(),a=this.state;if(e==="generate")this.transition({phase:"generating",fingerprint:r,status:"Validating draft…"});else if(e==="record"){if(a.phase!=="draft_ready"&&a.phase!=="test_passed"||!a.confirmed){this.transition({...a,status:"Confirm the isolated test first."});return}this.transition({phase:"recording",fingerprint:a.fingerprint,draft:a.draft,confirmationToken:a.confirmationToken,testForward:a.testForward,targetSummary:a.targetSummary,status:"Running isolated test…"})}else{if(a.phase!=="test_passed"){this.transition({...a,status:"Pass the isolated test before activating."});return}this.transition({phase:"activating",fingerprint:a.fingerprint,draft:a.draft,confirmationToken:a.confirmationToken,testForward:a.testForward,targetSummary:a.targetSummary,reviewToken:a.reviewToken,status:"Activating tested contract…"})}try{let i=await tt(t,e,a);if(!this.gate.isCurrent(s))return;if(!i.ok)throw Error(rt(i));if(e==="activate"){if(await this.onSaved(),this.gate.isCurrent(s))this.transition({phase:"idle",status:"Tested contract saved."});return}if(JSON.stringify(this.candidate())!==r){this.transition({phase:"idle",status:"Inputs changed. Generate a fresh draft."});return}if(!i.draft)throw Error("The daemon did not return a draft.");let o=i.confirmationToken??(N(a)?a.confirmationToken:""),l=i.testForward??(N(a)?a.testForward:""),c={fingerprint:r,draft:i.draft,confirmationToken:o,testForward:l,targetSummary:et(t,l)};if(i.reviewToken)this.transition({phase:"test_passed",...c,reviewToken:i.reviewToken,confirmed:!1,status:"Test passed. Cleanup restored the starting state. Activate the reviewed contract when ready."});else this.transition({phase:"draft_ready",...c,confirmed:!1,status:"Draft validated. Review the target and confirm before starting the test."})}catch(i){if(!this.gate.isCurrent(s))return;let o=i instanceof Error?i.message:"The recorder request failed.";if(e==="record")this.transition({phase:"idle",status:o});else if(e==="activate"&&a.phase==="test_passed")this.transition({...a,status:o});else this.transition({...a,status:o})}}}function tt(e,t,r){if(t==="generate")return b.reversibility("draft",e.request,e.profile);if(!N(r))throw Error("Generate a draft first.");let s={draft:e.request,revisions:r.draft.revisions};if(t==="record")return b.reversibility("record",{...s,confirmationToken:r.confirmationToken,confirmed:!0},e.profile);if(r.phase!=="test_passed")throw Error("Pass the isolated test before activating.");return b.reversibility("activate",{...s,reviewToken:r.reviewToken,alias:e.alias},e.profile)}function rt(e){let t=typeof e.error==="string"?e.error:e.error?.message,r=e.result?.error_code;if(r==="UNDO_TEST_FORWARD_OUTCOME_UNKNOWN")return"The test action may have taken effect. Check and reset the test fixture before another run.";return t||(r?`Test failed (${r}). Check the test fixture state.`:"The recorder request failed.")}function st(e){let t=URL.createObjectURL(new Blob([JSON.stringify(e,null,2)],{type:"application/json"})),r=document.createElement("a");r.href=t,r.download="reversibility-draft.json",r.click(),setTimeout(()=>URL.revokeObjectURL(t),0)}function n(e){if(e===null||e===void 0)return"";return String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;")}var Z="approval.requested",te="tool_pin.quarantined";function ke(e){return`
    <form id="result-sanitization-form" data-policy-key="${n(JSON.stringify(e??null))}" class="bento-card col-12 trust-settings" onsubmit="window.app.saveResultSanitization(event)">
      <h2 class="stat-label">Result sanitization</h2>
      <label class="trust-checkbox"><input name="enabled" type="checkbox" ${e?"checked":""}> Inspect upstream results before delivery</label>
      <div class="trust-fields">
        <div class="form-group">
          <label class="form-label" for="result-fields">Structured field names · one per line</label>
          <textarea class="form-textarea" id="result-fields" name="fields" rows="3">${n((e?.fieldNames??[]).join(`
`))}</textarea>
        </div>
        <div class="form-group">
          <label class="form-label" for="result-patterns">Regular expressions · JSON array</label>
          <textarea class="form-textarea" id="result-patterns" name="patterns" rows="3">${n(JSON.stringify(e?.patterns??[],null,2))}</textarea>
        </div>
      </div>
      <div class="form-group">
        <label class="form-label" for="result-exceptions">Opaque content exceptions · JSON array</label>
        <textarea class="form-textarea" id="result-exceptions" name="exceptions" rows="3" spellcheck="false"
          placeholder='[{"server":"reports","kind":"image","mimeType":"image/png"}]'>${n(JSON.stringify(e?.opaqueExceptions??[],null,2))}</textarea>
        <span class="tool-pin-feedback">Opaque content is withheld unless its server, kind, and MIME type match an exception.</span>
      </div>
      <div class="trust-actions">
        <p class="tool-pin-feedback" role="status"></p>
        <button type="submit" class="btn btn-primary">Save result policy</button>
      </div>
    </form>
  `}function F(e,t,r,s="text"){return`
    <div class="form-group">
      <label class="form-label" for="webhook-${e}">${t}</label>
      <input class="form-input" id="webhook-${e}" name="${e}" type="${s}" value="${n(r??"")}" ${s==="password"?'autocomplete="new-password"':""}>
    </div>
  `}function Se(e,t){let r=typeof e==="string"?{url:e}:e,s=[["generic","Generic JSON"],["slack","Slack"],["teams","Microsoft Teams"],["discord","Discord"]];return`
    <form id="chatops-settings-form" data-policy-key="${n(JSON.stringify([e??null,t]))}" class="bento-card col-12 trust-settings" onsubmit="window.app.saveWebhookConfig(event)">
      <h2 class="stat-label">ChatOps and outbound webhooks</h2>
      <div class="trust-fields">
        ${F("url","Destination URL",r?.url,"url")}
        <div class="form-group">
          <label class="form-label" for="webhook-format">Format</label>
          <select class="form-input" id="webhook-format" name="format">
            ${s.map(([a,i])=>`<option value="${a}" ${(r?.format??"generic")===a?"selected":""}>${i}</option>`).join("")}
          </select>
        </div>
        ${F("secret","Webhook signing secret",r?.secret,"password")}
        ${F("secretEnv","Webhook signing secret environment variable",r?.secretEnv??r?.secret_env)}
      </div>
      <fieldset>
        <legend>Signed actions</legend>
        <label class="trust-checkbox"><input name="approvals" type="checkbox" ${r?.events?.includes(Z)?"checked":""}> Send signed approval cards</label>
        <label class="trust-checkbox"><input name="quarantine" type="checkbox" ${r?.events?.includes(te)?"checked":""}> Send tool quarantine notifications</label>
        <div class="trust-fields">
          ${F("callbackUrl","Callback URL ending in /v1/webhooks/actions",r?.callbackUrl??r?.callback_url,"url")}
          ${F("actionRole","Delegated action role",r?.actionRole)}
          ${F("approvalTenant",t?"Approval tenant · required with RBAC":"Approval tenant",r?.approvalTenant)}
          ${F("slackSigningSecret","Slack app signing secret",r?.slackSigningSecret,"password")}
          ${F("slackSigningSecretEnv","Slack signing secret environment variable",r?.slackSigningSecretEnv)}
        </div>
      </fieldset>
      <div class="trust-actions">
        <p class="tool-pin-feedback" role="status"></p>
        <button type="button" class="btn btn-ghost" onclick="window.app.testWebhook()" ${r?.url?"":"disabled"}>Test saved destination</button>
        <button type="submit" class="btn btn-primary">Save webhook settings</button>
      </div>
    </form>
  `}function Y(e,t){return String(e.get(t)??"").trim()}function $e(e){if(!e.has("enabled"))return;let t=Y(e,"fields").split(`
`).map((a)=>a.trim()).filter(Boolean),r=JSON.parse(Y(e,"patterns")||"[]");if(!Array.isArray(r)||!r.every((a)=>typeof a==="string"))throw Error("Enter regular expressions as a JSON array of strings.");let s=JSON.parse(Y(e,"exceptions")||"[]");if(!Array.isArray(s))throw Error("Enter opaque content exceptions as a JSON array.");return{fieldNames:t,patterns:r,opaqueExceptions:s}}function Te(e,t,r){let s=Y(e,"url");if(!s){if(e.has("approvals")||e.has("quarantine"))throw Error("Enter a destination URL for the enabled notifications.");return}let a=typeof t==="object"?t:void 0,i=(a?.events??[]).filter((c)=>c!==Z&&c!==te);if(e.has("approvals"))i.push(Z);if(e.has("quarantine"))i.push(te);let o=(c)=>Y(e,c)||void 0,l={...a,url:s,events:i,format:o("format")??"generic",callbackUrl:o("callbackUrl"),actionRole:o("actionRole"),approvalTenant:o("approvalTenant"),secret:o("secret"),secretEnv:o("secretEnv"),slackSigningSecret:o("slackSigningSecret"),slackSigningSecretEnv:o("slackSigningSecretEnv"),callback_url:void 0,secret_env:void 0};return at(l,r),l}function at(e,t){if(e.events?.includes(Z)){if(!e.callbackUrl||new URL(e.callbackUrl).pathname!=="/v1/webhooks/actions")throw Error("Use a callback URL ending in /v1/webhooks/actions.");if(!e.actionRole)throw Error("Enter the delegated action role for signed approvals.");if(t&&!e.approvalTenant)throw Error("Enter the approval tenant for signed approvals under RBAC.");if(e.format==="slack"&&!e.slackSigningSecret&&!e.slackSigningSecretEnv)throw Error("Enter the Slack app signing secret or its environment variable.")}if(e.events?.some((s)=>s===Z||s===te)&&!e.secret&&!e.secretEnv)throw Error("Enter the webhook signing secret or its environment variable.")}function Ee(){let e=p.getState(),t=e.config.mcpServers||{},r=Object.keys(t),s=r.length,a="";if(r.length===0)a=`
      <div style="grid-column: 1 / -1; padding: 32px; text-align: center; color: var(--text-dim); background: var(--surface-card); border-radius: var(--radius-md); border: 1px dashed var(--border);">
        <div style="font-size: 14px; color: var(--text-main); font-weight: 600; margin-bottom: 6px;">No Upstream MCP Servers Connected</div>
        <div style="font-size: 12px; margin-bottom: 16px;">Initialize connections by adding a server or syncing existing IDE configurations.</div>
        <div style="display: flex; gap: 8px; justify-content: center;">
          <button class="btn btn-primary" onclick="window.app.openTemplateCatalog()">Browse Templates</button>
          <button class="btn btn-ghost" onclick="window.app.openAddServerModal()">+ Add Custom</button>
          <button class="btn btn-ghost" onclick="window.app.openImportModal()">Sync from IDEs</button>
        </div>
      </div>
    `;else a=r.map((k)=>{let P=t[k],J=P.command?"stdio":"http / sse",B=P.command?`${P.command} ${(P.args||[]).join(" ")}`:P.url,z=e.serverStatuses[k]||{status:"connected",protocol_version:"2026-07-28"},K=z.status==="degraded",ie=z.status==="error"||z.status==="disconnected",X=K?"var(--amber-400)":ie?"var(--red-400)":"var(--green-400)";return`
        <div class="bento-card col-4" style="background: var(--surface); border: 1px solid var(--border);">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
            <span style="font-weight: 700; color: var(--text-main); display: flex; align-items: center; gap: 6px;">
              <span style="width: 8px; height: 8px; border-radius: 50%; background: ${X}; display: inline-block;"></span>
              ${n(k)}
            </span>
            <span class="brand-badge">${J}</span>
          </div>
          <div style="font-family: var(--ff-mono); font-size: 11.5px; color: var(--text-dim); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; margin-bottom: 12px;" title="${n(B||"")}">
            ${n(B||"")}
          </div>
          <div style="display: flex; justify-content: space-between; font-size: 11px; color: var(--text-muted); border-top: 1px solid var(--border); padding-top: 8px;">
            <span>Status: <strong style="color: ${X};">${n(z.status)}</strong></span>
            <span>Protocol: ${z.protocol_version}</span>
          </div>
        </div>
      `}).join("");let i=e.eventLogs.length===0?`
    <div style="padding: 14px; color: var(--text-dim); text-align: center;">No events recorded yet.</div>
  `:e.eventLogs.map((k)=>`
    <div class="feed-row" style="grid-template-columns: 80px 100px 1fr 100px 80px;">
      <span style="color: var(--text-dim);">${n(k.time)}</span>
      <span style="color: var(--cyan-400); font-weight: 600;">${n(k.method)}</span>
      <span style="color: var(--text-main); font-family: var(--ff-mono);">${n(k.target)}</span>
      <span style="color: var(--green-400);">${n(k.status)}</span>
      <span style="color: var(--amber-300); text-align: right;">${n(k.latency)}</span>
    </div>
  `).join(""),o=e.metrics,{totalCatalogRequests:l,totalEtagHits:c}=o,g=l>0?`${(c/l*100).toFixed(1)}%`:"0.0%",u=l>0?`${c} of ${l} requests served via HTTP 304`:"Waiting for client requests",v=o.totalToolCalls,h=v>0?`${(o.totalToolDurationUs/v/1e3).toFixed(1)}ms`:"0.0ms",d=v>0?`${v} tool executions processed`:"Local worker task queues warm",m=Object.keys(e.config.capabilityAliases||{}).length+Object.keys(e.config.resourceAliases||{}).length+Object.keys(e.config.promptAliases||{}).length,y=m>0?`${m*18}B / call`:"0B",f=m>0?`${m} active facade aliases pruning prompt size`:"Configure aliases in Studio to reduce prompt size",w=e.tasks||[],S=w.filter((k)=>k.status==="input_required").length,A=w.filter((k)=>k.status==="working"||k.status==="input_required").length,E=e.clients||[],x=E.filter((k)=>k.is_attached).length,T=E.filter((k)=>k.config_exists&&!k.is_attached).length,C=e.clientsCollapsed,_=x>0?`<span class="brand-badge" style="color: var(--green-400); border-color: rgba(52, 211, 153, 0.3); background: rgba(52, 211, 153, 0.1);">${x} Connected</span>`:T>0?`<span class="brand-badge" style="color: var(--amber-300); border-color: rgba(251, 191, 36, 0.3); background: rgba(251, 191, 36, 0.1);">${T} Ready to Connect</span>`:'<span class="brand-badge" style="color: var(--text-dim);">No Apps Detected</span>',I=Object.keys(e.config.profiles||{}),H=e.activeProfile,L=e.clientFilterCategory||"all",j=(e.clientSearchQuery||"").toLowerCase().trim(),U=E.filter((k)=>{if(j){let P=k.name.toLowerCase().includes(j),J=k.id.toLowerCase().includes(j),B=k.category.toLowerCase().includes(j);if(!P&&!J&&!B)return!1}if(L==="connected")return k.is_attached;if(L==="ready")return k.config_exists||k.app_installed;if(L==="ides")return k.category.toLowerCase().includes("ide")||k.category.toLowerCase().includes("extension");if(L==="agents")return k.category.toLowerCase().includes("agent")||k.category.toLowerCase().includes("cli")||k.category.toLowerCase().includes("platform");return!0}),ae=U.length===0?'<div style="padding: 16px; text-align: center; color: var(--text-dim); font-size: 11.5px; grid-column: 1 / -1;">No AI clients match current filter.</div>':U.map((k)=>{let{is_attached:P,config_exists:J,app_installed:B}=k,z="rgba(255, 255, 255, 0.2)",K="Not Found";if(P){z="var(--green-400)";let D=k.attached_transport==="http"?"HTTP":"stdio";K=k.attached_profile?`Connected · ${D} (${k.attached_profile})`:`Connected · ${D} (All Tools)`}else if(J)z="var(--amber-300)",K="Ready to Attach";else if(B)z="var(--cyan-400)",K="Installed";let ie=I.map((D)=>`
      <option value="${n(D)}" ${H===D||k.attached_profile===D?"selected":""}>${n(D)}</option>
    `).join(""),X=P?`<button class="btn btn-ghost" style="padding: 2px 7px; font-size: 10px; color: var(--red-400);" onclick="event.stopPropagation(); window.app.detachClient('${n(k.id)}')">Detach</button>`:J||B?`
        <div style="display: flex; align-items: center; gap: 4px;" onclick="event.stopPropagation();">
          ${I.length>0?`
            <select id="overview-client-prof-${n(k.id)}" class="form-input" style="font-size: 10px; padding: 1px 4px; height: 22px; width: 85px;" title="Select profile">
              <option value="" ${!H?"selected":""}>All Tools</option>
              ${ie}
            </select>
          `:""}
          <button class="btn btn-primary" style="padding: 2px 7px; font-size: 10px;" onclick="window.app.attachClient('${n(k.id)}')">Connect</button>
        </div>
      `:"";return`
      <div style="background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 8px 12px; display: flex; align-items: center; justify-content: space-between; gap: 8px;">
        <div style="display: flex; align-items: center; gap: 8px; overflow: hidden;">
          <span style="width: 7px; height: 7px; border-radius: 50%; background: ${z}; flex-shrink: 0;"></span>
          <div style="overflow: hidden;">
            <div style="font-weight: 600; font-size: 12px; color: var(--text-main); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${n(k.name)}</div>
            <div style="font-size: 10px; color: var(--text-dim);">${n(K)}</div>
          </div>
        </div>
        ${X}
      </div>
    `}).join(""),me=[{id:"all",label:"All"},{id:"ready",label:"Ready / Installed"},{id:"connected",label:"Connected"},{id:"ides",label:"IDEs"},{id:"agents",label:"Agents & CLIs"}].map((k)=>`<button class="btn btn-ghost" style="padding: 2px 8px; font-size: 10.5px; border-radius: 100px; ${L===k.id?"background: var(--amber-400); color: #000; font-weight: 700;":"background: var(--surface); color: var(--text-muted);"}" onclick="event.stopPropagation(); window.app.setClientCategoryFilter('${k.id}')">${k.label}</button>`).join(""),R=`
    <div class="bento-card" style="margin-top: 18px; padding: 12px 16px;">
      <div style="display: flex; justify-content: space-between; align-items: center; cursor: pointer; user-select: none;" onclick="window.app.toggleClientsCollapse()">
        <div style="display: flex; align-items: center; gap: 10px;">
          <span style="font-size: 13.5px; font-weight: 700; color: var(--text-main);">AI Client Integrations</span>
          ${_}
        </div>
        <div style="display: flex; align-items: center; gap: 8px;">
          <button class="btn btn-ghost" style="padding: 2px 8px; font-size: 11px;" onclick="event.stopPropagation(); window.app.refreshClients()">Scan</button>
          <span style="font-size: 12px; color: var(--text-dim);">${C?"Show":"Hide"}</span>
        </div>
      </div>

      ${!C?`
        <div style="margin-top: 10px; padding-top: 8px; border-top: 1px solid var(--border-subtle);">
          <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 8px;">
            <div style="display: flex; gap: 4px; flex-wrap: wrap;">
              ${me}
            </div>
            <input type="text" class="form-input" style="font-size: 10.5px; padding: 2px 8px; width: 140px; height: 22px; border-radius: 100px;" placeholder="Search..." value="${n(e.clientSearchQuery||"")}" onclick="event.stopPropagation();" oninput="window.app.setClientSearchQuery(this.value)">
          </div>
          <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(270px, 1fr)); gap: 8px;">
            ${ae}
          </div>
        </div>
      `:""}
    </div>
  `;return`
    <div class="bento-grid">
      <div class="bento-card col-3">
        <div class="stat-label">Token Savings Rate</div>
        <div class="stat-value" style="color: var(--amber-300);">${y}</div>
        <div class="stat-sub">${f}</div>
      </div>
      <div class="bento-card col-3">
        <div class="stat-label">ETag Cache Hit Rate</div>
        <div class="stat-value" style="color: var(--cyan-400);">${g}</div>
        <div class="stat-sub">${u}</div>
      </div>
      <div class="bento-card col-3">
        <div class="stat-label">Tasks &amp; Approvals</div>
        <div class="stat-value" style="color: ${S>0?"var(--amber-400)":"var(--green-400)"};">${S>0?`${S} Pending`:`${A} Active`}</div>
        <div class="stat-sub">${S>0?"Awaiting operator approval":`${w.length} total registered tasks`}</div>
      </div>
      <div class="bento-card col-3">
        <div class="stat-label">Connected Upstreams</div>
        <div class="stat-value" style="color: var(--green-400);">${s}</div>
        <div class="stat-sub">${s>0?"Configured upstream servers":"No active upstream servers"}</div>
      </div>
    </div>

    ${R}

    <div style="display: flex; justify-content: space-between; align-items: center; margin: 24px 0 12px;">
      <div style="font-size: 15px; font-weight: 700; color: var(--text-main);">Connected Upstream Servers</div>
      <button class="btn btn-ghost" onclick="window.app.switchTab('servers')">Manage All (${s})</button>
    </div>

    <div class="bento-grid" style="margin-bottom: 24px;">
      ${a}
    </div>

    <div style="font-size: 15px; font-weight: 700; color: var(--text-main); margin-bottom: 12px;">
      Recent Events
    </div>
    <div style="background: var(--surface-card); border: 1px solid var(--border); border-radius: var(--radius-md); overflow: hidden; font-family: var(--ff-mono); font-size: 11.5px;">
      <div style="display: grid; grid-template-columns: 80px 100px 1fr 100px 80px; padding: 8px 14px; background: var(--surface-hover); border-bottom: 1px solid var(--border); color: var(--text-muted); font-weight: 600;">
        <span>TIME</span>
        <span>METHOD</span>
        <span>EVENT / TARGET</span>
        <span>STATUS</span>
        <span style="text-align: right;">LATENCY</span>
      </div>
      <div id="overview-event-rows">
        ${i}
      </div>
    </div>
  `}var V=[{id:"github",name:"GitHub",category:"devtools",description:"Explore repositories, issues, pull requests, branches, and commit histories.",badge:"Official / Stdio",command:"npx",defaultArgs:["-y","@modelcontextprotocol/server-github"],envFields:[{key:"GITHUB_PERSONAL_ACCESS_TOKEN",label:"GitHub Personal Access Token",placeholder:"ghp_...",required:!0,description:"Classic or fine-grained token with repo scope."}]},{id:"git",name:"Git (Local)",category:"devtools",description:"Read local Git repository status, diffs, log histories, and commit changes.",badge:"Official / uvx",command:"uvx",defaultArgs:["--with","mcp<2","mcp-server-git","--repository","."],argsPlaceholder:"--with mcp<2 mcp-server-git --repository /path/to/repo",envFields:[]},{id:"filesystem",name:"Filesystem",category:"devtools",description:"Secure, sandboxed access to local files and directories for AI workflows.",badge:"Official / Stdio",command:"npx",defaultArgs:["-y","@modelcontextprotocol/server-filesystem","."],argsPlaceholder:"-y @modelcontextprotocol/server-filesystem /allowed/dir1 /allowed/dir2",envFields:[]},{id:"memory",name:"Memory Graph",category:"devtools",description:"Persistent knowledge-graph based memory for multi-turn agent learning.",badge:"Official / Stdio",command:"npx",defaultArgs:["-y","@modelcontextprotocol/server-memory"],envFields:[]},{id:"chrome-devtools",name:"Chrome DevTools",category:"devtools",description:"Inspect live DOM, execute scripts, read console logs, and capture network traces in Chrome.",badge:"Official / Stdio",command:"npx",defaultArgs:["-y","@modelcontextprotocol/server-puppeteer"],envFields:[]},{id:"sentry",name:"Sentry",category:"devtools",description:"Query production error events, stack traces, and issue frequencies directly from Sentry.",badge:"uvx / Telemetry",command:"uvx",defaultArgs:["--with","mcp<2","--with","httpx","mcp-server-sentry","--auth-token","sntrys_token"],argsPlaceholder:"--with mcp<2 --with httpx mcp-server-sentry --auth-token YOUR_SENTRY_TOKEN",envFields:[{key:"SENTRY_AUTH_TOKEN",label:"Sentry Auth Token",placeholder:"sntrys_...",required:!0}]},{id:"playwright",name:"Playwright Browser",category:"browser",description:"Headless / headed browser automation for scraping, form filling, and UI interaction.",badge:"Popular #1 / npx",command:"npx",defaultArgs:["-y","@executeautomation/playwright-mcp-server"],envFields:[]},{id:"puppeteer",name:"Puppeteer",category:"browser",description:"Official browser automation server for web page scraping and screenshot capture.",badge:"Official / Stdio",command:"npx",defaultArgs:["-y","@modelcontextprotocol/server-puppeteer"],envFields:[]},{id:"brave-search",name:"Brave Search",category:"browser",description:"Real-time privacy-preserving web search and local point-of-interest query engine.",badge:"Official / Search",command:"npx",defaultArgs:["-y","@modelcontextprotocol/server-brave-search"],envFields:[{key:"BRAVE_API_KEY",label:"Brave Search API Key",placeholder:"BSA...",required:!0}]},{id:"tavily",name:"Tavily Search",category:"browser",description:"AI-optimized web search engine structured specifically for LLM context injection.",badge:"Community / Stdio",command:"npx",defaultArgs:["-y","tavily-mcp"],envFields:[{key:"TAVILY_API_KEY",label:"Tavily API Key",placeholder:"tvly-...",required:!0}]},{id:"fetch",name:"Fetch / Web Markdown",category:"browser",description:"Download web pages, strip clutter, and convert raw HTML to clean markdown text.",badge:"Official / uvx",command:"uvx",defaultArgs:["mcp-server-fetch"],envFields:[]},{id:"postgres",name:"PostgreSQL",category:"database",description:"Read schemas, inspect tables, and execute SQL queries against PostgreSQL databases.",badge:"Official / Database",command:"npx",defaultArgs:["-y","@modelcontextprotocol/server-postgres","postgresql://user:pass@localhost:5432/mydb"],argsPlaceholder:"-y @modelcontextprotocol/server-postgres postgresql://user:pass@localhost:5432/dbname",envFields:[]},{id:"sqlite",name:"SQLite",category:"database",description:"Local embedded SQLite query runner and schema inspector.",badge:"Official / uvx",command:"uvx",defaultArgs:["--with","mcp<2","mcp-server-sqlite","--db-path","./app.db"],argsPlaceholder:"--with mcp<2 mcp-server-sqlite --db-path /path/to/database.sqlite",envFields:[]},{id:"supabase",name:"Supabase",category:"database",description:"Query database tables, manage auth policies, and inspect storage in Supabase.",badge:"Official / Stdio",command:"npx",defaultArgs:["-y","@supabase/mcp-server-supabase@latest"],envFields:[{key:"SUPABASE_ACCESS_TOKEN",label:"Supabase Personal Access Token",placeholder:"sbp_...",required:!0},{key:"SUPABASE_PROJECT_REF",label:"Supabase Project Reference ID",placeholder:"abcdefghijklmnop",required:!1}]},{id:"redis",name:"Redis",category:"database",description:"Inspect cached keys, hash sets, lists, TTLs, and pub/sub channels in Redis.",badge:"Official / Key-Value",command:"npx",defaultArgs:["-y","@modelcontextprotocol/server-redis","redis://localhost:6379"],argsPlaceholder:"-y @modelcontextprotocol/server-redis redis://localhost:6379",envFields:[]},{id:"s3",name:"AWS S3 / Cloud Storage",category:"database",description:"Browse S3 buckets, fetch object metadata, and download files from cloud storage.",badge:"Community / Stdio",command:"npx",defaultArgs:["-y","@geunoh/s3-mcp-server"],argsPlaceholder:"-y @geunoh/s3-mcp-server",envFields:[{key:"AWS_ACCESS_KEY_ID",label:"AWS Access Key ID",placeholder:"AKIA...",required:!0},{key:"AWS_SECRET_ACCESS_KEY",label:"AWS Secret Access Key",placeholder:"...",required:!0},{key:"AWS_REGION",label:"AWS Region",placeholder:"us-east-1",required:!1}]},{id:"linear",name:"Linear",category:"productivity",description:"Search, create, and triage Linear issues, cycles, teams, and project roadmaps.",badge:"Productivity / Stdio",command:"npx",defaultArgs:["-y","mcp-linear"],envFields:[{key:"LINEAR_API_KEY",label:"Linear API Key",placeholder:"lin_api_...",required:!0}]},{id:"slack",name:"Slack",category:"productivity",description:"Read channels, post messages, inspect threads, and search team discussions.",badge:"Official / Stdio",command:"npx",defaultArgs:["-y","@modelcontextprotocol/server-slack"],envFields:[{key:"SLACK_BOT_TOKEN",label:"Slack Bot User Token",placeholder:"xoxb-...",required:!0},{key:"SLACK_TEAM_ID",label:"Slack Team ID",placeholder:"T01234567",required:!0}]},{id:"notion",name:"Notion",category:"productivity",description:"Search Notion workspace pages, read nested blocks, and query database entries.",badge:"Official / Stdio",command:"npx",defaultArgs:["-y","@notionhq/notion-mcp-server"],envFields:[{key:"NOTION_TOKEN",label:"Notion Internal Integration Token",placeholder:"secret_...",required:!0}]},{id:"jira",name:"Jira / Atlassian",category:"productivity",description:"Manage Jira issues, search JQL, read sprint statuses, and inspect boards.",badge:"uvx / Atlassian",command:"uvx",defaultArgs:["--with","mcp<2","mcp-server-jira","--jira-base-url","https://your-domain.atlassian.net"],argsPlaceholder:"--with mcp<2 mcp-server-jira --jira-base-url https://org.atlassian.net",envFields:[{key:"JIRA_TOKEN",label:"Atlassian API Token",placeholder:"ATATT3...",required:!0}]},{id:"google-drive",name:"Google Drive",category:"productivity",description:"Search, list, and read documents, spreadsheets, and drive files.",badge:"Community / Stdio",command:"npx",defaultArgs:["-y","@piotr-agier/google-drive-mcp"],envFields:[{key:"GOOGLE_APPLICATION_CREDENTIALS",label:"Google Credentials JSON Path",placeholder:"/path/to/credentials.json",required:!0}]},{id:"docker",name:"Docker",category:"cloud",description:"Inspect running containers, tail container logs, list images, and manage compose services.",badge:"uvx / DevOps",command:"uvx",defaultArgs:["mcp-server-docker"],envFields:[]},{id:"kubernetes",name:"Kubernetes (K8s)",category:"cloud",description:"Query cluster pods, services, deployment status, and inspect Kubernetes logs.",badge:"Popular / Stdio",command:"npx",defaultArgs:["-y","@strowk/mcp-k8s"],envFields:[{key:"KUBECONFIG",label:"Kubeconfig File Path (Optional)",placeholder:"~/.kube/config",required:!1}]},{id:"cloudflare",name:"Cloudflare",category:"cloud",description:"Manage Cloudflare Workers, KV namespaces, D1 databases, Vectorize indexes, and DNS.",badge:"Official / Cloudflare",command:"npx",defaultArgs:["-y","@cloudflare/mcp-server-cloudflare","run","dummy_account_id"],argsPlaceholder:"-y @cloudflare/mcp-server-cloudflare run YOUR_ACCOUNT_ID",envFields:[{key:"CLOUDFLARE_API_TOKEN",label:"Cloudflare API Token",placeholder:"...",required:!0},{key:"CLOUDFLARE_ACCOUNT_ID",label:"Cloudflare Account ID",placeholder:"...",required:!0}]},{id:"terraform",name:"Terraform",category:"cloud",description:"Inspect Terraform state files, resource dependency graphs, and plan previews.",badge:"Community / IaC",command:"npx",defaultArgs:["-y","@mseep/terraform-mcp-server"],envFields:[]}];function W(e,t,r){let s=V.find((i)=>i.id.toLowerCase()===e.toLowerCase());if(s)return s;let a=`${t||""} ${(r||[]).join(" ")}`.toLowerCase();return V.find((i)=>{let o=`${i.command} ${i.defaultArgs.join(" ")}`.toLowerCase();if(a.includes(i.id.toLowerCase()))return!0;if(i.command&&a.includes(i.command.toLowerCase())&&i.defaultArgs.some((l)=>a.includes(l.toLowerCase())))return!0;return!1})}function it(e,t){let r=e?.remote_spec||t?"Remote spec":"Local spec",s=e?.active_revision,a=e?.operation_count,i=[r,a===void 0?void 0:`${a} ${a===1?"operation":"operations"}`,s?`Revision ${s.slice(0,12)}`:void 0,e?.last_validated_at_ms?`Validated ${new Date(e.last_validated_at_ms).toLocaleString()}`:void 0];return`${n(i.filter(Boolean).join(" · "))}
    ${e?.serving_previous_revision?'<span style="color: var(--amber-300);"> · Serving previous revision</span>':""}`}function ne(e,t){if(e?.openApi||t?.transport==="openapi")return{transport:"OpenAPI",protocolBadge:'<span class="brand-badge">OpenAPI</span>',cardProtocol:"",address:it(t,Boolean(e?.openApi?.remoteSpec)),diagnosticsLabel:"Specification",reloadLabel:"Reload spec",editable:!1};let r=e?.command,s=r?`${r} ${(e?.args||[]).join(" ")}`:e?.url;return{transport:r?"stdio":"http / sse",protocolBadge:Ae(t?.protocol_version||"2026-07-28"),cardProtocol:t?.protocol_version?Ae(t.protocol_version):"",address:`${r?"Command: ":"URL: "}<code>${n(s||"")}</code>`,diagnosticsLabel:"Process Supervision",reloadLabel:"Restart",editable:!0}}function Ae(e){return`<span class="brand-badge">Protocol: ${n(e)}</span>`}function nt(e,t,r,s){return s&&(t||r.length)?`
        <div style="background: rgba(239, 68, 68, 0.08); border-left: 3px solid var(--amber-400); border-radius: var(--radius-xs); padding: 8px 12px; margin-top: 8px; display: flex; justify-content: space-between; align-items: center; gap: 8px;">
          <div style="font-size: 11px; color: var(--amber-300); font-family: var(--ff-mono); overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
            <span style="font-weight: 700; color: var(--amber-400);">Diagnostics:</span> ${n(t||`Missing required environment variable(s): ${r.join(", ")}`)}
          </div>
          <button class="btn btn-ghost" style="padding: 2px 8px; font-size: 10.5px; color: var(--amber-300); border-color: rgba(251, 191, 36, 0.3);" onclick="window.app.openServerDiagnosticsModal('${n(e)}')">Details</button>
        </div>
      `:""}function Ce(){let e=p.getState(),t=e.config.mcpServers||{},r=Object.keys(t),s=e.activeProfile,a=s?e.config.profiles?.[s]:void 0,i=!!a,o=a?.servers||[],l="";if(r.length===0)l=`
      <div style="padding: 40px; text-align: center; color: var(--text-dim); background: var(--surface-card); border-radius: var(--radius-md); border: 1px dashed var(--border);">
        <div style="font-size: 15px; color: var(--text-main); font-weight: 600; margin-bottom: 8px;">No Servers Configured in ${n(e.configPath)}</div>
        <p style="font-size: 12px; margin-bottom: 20px; max-width: 480px; margin-left: auto; margin-right: auto;">
          Warmplane bridges local tools and remote MCP servers into one unified facade. Add your first server or import existing configs from Claude Desktop or Cursor.
        </p>
        <div style="display: flex; gap: 8px; justify-content: center;">
          <button class="btn btn-primary" onclick="window.app.openTemplateCatalog()">Browse Templates</button>
          <button class="btn btn-ghost" onclick="window.app.openAddServerModal()">+ Add Custom</button>
          <button class="btn btn-ghost" onclick="window.app.openImportModal()">Sync from IDEs</button>
        </div>
      </div>
    `;else l=r.map((g)=>{let u=t[g],v=e.serverStatuses[g],h=ne(u,v),d=!i||o.includes(g),m=W(g,u.command,u.args),y=Object.keys(u.env||{}),f=(m?.envFields||[]).filter((R)=>R.required&&!y.includes(R.key)),w=u.env?Object.entries(u.env).map(([R,k])=>{if(k.startsWith("keychain://"))return`<span class="brand-badge" style="color: var(--cyan-400); border-color: rgba(34, 211, 238, 0.3);">${n(R)} (Keychain)</span>`;if(k.startsWith("op://"))return`<span class="brand-badge" style="color: var(--cyan-400); border-color: rgba(34, 211, 238, 0.3);">${n(R)} (1Password)</span>`;if(k.startsWith("env://"))return`<span class="brand-badge" style="color: var(--amber-300); border-color: rgba(251, 191, 36, 0.3);">${n(R)} (Env)</span>`;return`<span style="color: var(--text-dim);">${n(R)}=***</span>`}):[];for(let R of f)w.push(`<span class="brand-badge" style="color: var(--red-400); border-color: rgba(248, 113, 113, 0.4); background: rgba(248, 113, 113, 0.1);" title="Required environment variable '${n(R.key)}' is missing">Missing ${n(R.key)}</span>`);let S=w.length>0?w.join(" "):"None",A=(e.circuitBreakers||[]).find((R)=>R.server_id===g),E="";if(A){if(A.state==="open")E=`<span class="brand-badge" style="color: var(--red-400); border-color: rgba(248, 113, 113, 0.4); background: rgba(248, 113, 113, 0.1);">Circuit: OPEN (${A.consecutive_failures} failures)</span>`;else if(A.state==="half_open")E=`<span class="brand-badge" style="color: var(--amber-300); border-color: rgba(251, 191, 36, 0.4); background: rgba(251, 191, 36, 0.1);">Circuit: HALF-OPEN (${A.consecutive_successes} probe)</span>`}let x=u.resilience||e.config.resilience,T=x?`FT: ${x.failureThreshold||3} · Cooldown: ${(x.cooldownMs||3e4)/1e3}s · AutoRestart: ${x.autoRestart!==!1?"ON":"OFF"}`:"Default Resilience",C=v?.status||"unavailable",_=f.length>0,I=C==="degraded"||_,H=["error","disconnected","unavailable"].includes(C),L=_?"var(--amber-400)":I?"var(--amber-400)":H?"var(--red-400)":"var(--green-400)",j=_?`Status: ${n(C)} (Missing Keys)`:`Status: ${n(C)}`,U=nt(g,v?.error,f.map((R)=>R.key),I||H),ae=i&&!d?`<span class="brand-badge" style="color: var(--amber-400); border-color: rgba(245, 158, 11, 0.35); background: rgba(245, 158, 11, 0.08); display: inline-flex; align-items: center; gap: 6px;">
          Excluded from ${n(s)}
          <button style="background: none; border: none; color: var(--green-400); font-size: 10px; cursor: pointer; padding: 0 2px; text-decoration: underline; font-weight: 700;" onclick="window.app.toggleServerInProfile('${n(s)}', '${n(g)}', true)">Include</button>
        </span>`:"";return`
        <div class="bento-card" style="${i&&!d?"margin-bottom: 12px; opacity: 0.65; border: 1px dashed rgba(245, 158, 11, 0.4); background: rgba(0, 0, 0, 0.2);":`margin-bottom: 12px; border-color: ${I?"rgba(251, 191, 36, 0.3)":H?"rgba(248, 113, 113, 0.3)":"var(--border)"};`}">
          <div style="display: flex; justify-content: space-between; align-items: center; gap: 16px; flex-wrap: wrap;">
            <div style="flex: 1; min-width: 260px;">
              <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 4px; flex-wrap: wrap;">
                <span style="width: 8px; height: 8px; border-radius: 50%; background: ${L}; display: inline-block;"></span>
                <span style="font-size: 15px; font-weight: 700; color: var(--text-main);">${n(g)}</span>
                <span class="brand-badge">${h.transport}</span>
                ${I||H||_?`<span class="brand-badge" style="color: ${L}; border-color: ${_?"rgba(245, 158, 11, 0.5)":"rgba(248, 113, 113, 0.4)"}; background: rgba(245, 158, 11, 0.08);">${j}</span>`:""}
                ${h.cardProtocol}
                ${E}
                ${ae}
              </div>
              <div style="font-family: var(--ff-mono); font-size: 12px; color: var(--text-muted); margin-top: 4px;">
                ${h.address}
              </div>
              <div style="display: flex; gap: 14px; font-family: var(--ff-mono); font-size: 11px; color: var(--text-dim); margin-top: 4px; align-items: center; flex-wrap: wrap;">
                ${h.editable?`<span>${n(T)}</span>`:"<span>Configure in the local settings file</span>"}
                ${u.env&&Object.keys(u.env).length>0?`<span>Env: ${S}</span>`:""}
              </div>
            </div>
            <div style="display: flex; gap: 8px; align-items: center; flex-shrink: 0;">
              <button class="btn btn-ghost" style="padding: 4px 10px; font-size: 11.5px; color: var(--cyan-400); border-color: rgba(34, 211, 238, 0.3);" onclick="window.app.restartServer('${n(g)}')">${h.reloadLabel}</button>
              <button class="btn btn-ghost" style="padding: 4px 10px; font-size: 11.5px;" onclick="window.app.openServerDiagnosticsModal('${n(g)}')">Diagnostics</button>
              ${h.editable?`<button class="btn btn-ghost" style="padding: 4px 10px; font-size: 11.5px;" onclick="window.app.openEditServerModal('${n(g)}')">Edit</button>`:""}
              ${i&&d?`<button class="btn btn-ghost" style="padding: 4px 10px; font-size: 11.5px;" onclick="window.app.toggleServerInProfile('${n(s)}', '${n(g)}', false)">Exclude</button>`:""}
              <button class="btn btn-danger" style="padding: 4px 10px; font-size: 11.5px;" onclick="window.app.deleteServer('${n(g)}')">${i?"Delete Globally":"Remove"}</button>
            </div>
          </div>
          ${U}
        </div>
      `}).join("");let c=i?`
    <div class="bento-card" style="margin-bottom: 16px; background: rgba(245, 158, 11, 0.05); border: 1px solid rgba(245, 158, 11, 0.3); display: flex; justify-content: space-between; align-items: center; gap: 14px; flex-wrap: wrap;">
      <div style="flex: 1; min-width: 260px;">
        <div style="font-size: 13px; font-weight: 700; color: var(--amber-400); display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
          <span>Active Profile: <code style="font-size: 13px; color: var(--text-main);">${n(s)}</code></span>
          <span class="brand-badge" style="color: var(--text-main);">${o.length} of ${r.length} servers included</span>
        </div>
        <div style="font-size: 11.5px; color: var(--text-muted); margin-top: 2px;">
          Excluded servers are unavailable to clients connected via this profile. Tools from excluded servers are hidden.
        </div>
      </div>
      <div style="display: flex; gap: 8px; flex-shrink: 0;">
        <button class="btn btn-ghost" style="font-size: 11px; padding: 4px 10px;" onclick="window.app.switchTab('profiles')">Manage Profiles</button>
        <button class="btn btn-ghost" style="font-size: 11px; padding: 4px 10px;" onclick="window.app.setActiveProfile(null)">View All Servers</button>
      </div>
    </div>
  `:"";return`
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 18px;">
      <div>
        <div style="font-size: 16px; font-weight: 700; color: var(--text-main);">Configured MCP Upstream Servers</div>
        <div style="font-size: 11px; color: var(--text-dim);">Active configuration file: <code>${n(e.configPath)}</code></div>
      </div>
      <div style="display: flex; gap: 8px;">
        <button class="btn btn-ghost" onclick="window.app.reloadFromDisk()">⟳ Reload Config</button>
      </div>
    </div>

    ${c}

    ${l}

    ${ot()}
  `}function ot(){let e=p.getState(),t=e.clients||[],r=Object.keys(e.config.profiles||{}),s=e.clientsCollapsed,a=e.clientFilterCategory||"all",i=(e.clientSearchQuery||"").toLowerCase().trim();if(t.length===0)return"";let o=t.filter((d)=>d.is_attached).length,l=t.filter((d)=>d.config_exists&&!d.is_attached).length,c=t.filter((d)=>d.category.toLowerCase().includes("ide")||d.category.toLowerCase().includes("extension")).length,g=t.filter((d)=>d.category.toLowerCase().includes("agent")||d.category.toLowerCase().includes("cli")||d.category.toLowerCase().includes("platform")).length,u=t.filter((d)=>{if(i){let m=d.name.toLowerCase().includes(i),y=d.id.toLowerCase().includes(i),f=d.category.toLowerCase().includes(i),w=d.config_path.toLowerCase().includes(i);if(!m&&!y&&!f&&!w)return!1}if(a==="connected")return d.is_attached;if(a==="ready")return d.config_exists||d.app_installed;if(a==="ides")return d.category.toLowerCase().includes("ide")||d.category.toLowerCase().includes("extension");if(a==="agents")return d.category.toLowerCase().includes("agent")||d.category.toLowerCase().includes("cli")||d.category.toLowerCase().includes("platform");return!0}),v=[{id:"all",label:`All Ecosystems (${t.length})`},{id:"ready",label:`Ready / Installed (${l+o})`},{id:"connected",label:`Connected (${o})`},{id:"ides",label:`IDEs & Editors (${c})`},{id:"agents",label:`Agents & CLIs (${g})`}].map((d)=>`
      <button class="btn btn-ghost" style="padding: 3px 10px; font-size: 11px; border-radius: 100px; ${a===d.id?"background: var(--amber-400); color: #000; font-weight: 700; border-color: var(--amber-400);":"background: var(--surface); color: var(--text-muted); border-color: var(--border);"}" onclick="window.app.setClientCategoryFilter('${n(d.id)}')">
        ${n(d.label)}
      </button>
    `).join(""),h=u.length===0?`<div style="padding: 24px; text-align: center; color: var(--text-dim); font-size: 12px;">No AI clients match the filter "${n(i||a)}".</div>`:u.map((d)=>{let{is_attached:m,config_exists:y,app_installed:f}=d,w='<span class="brand-badge" style="color: var(--text-dim); border-color: rgba(255, 255, 255, 0.1);">Not Found</span>';if(m){let x=d.attached_profile?` · ${d.attached_profile}`:"";w=`<span class="brand-badge" style="color: var(--green-400); border-color: rgba(52, 211, 153, 0.3); background: rgba(52, 211, 153, 0.1);">Connected · ${d.attached_transport==="http"?"HTTP":"stdio"}${n(x)}</span>`}else if(y)w='<span class="brand-badge" style="color: var(--amber-300); border-color: rgba(251, 191, 36, 0.3); background: rgba(251, 191, 36, 0.08);">Ready</span>';else if(f)w='<span class="brand-badge" style="color: var(--cyan-400); border-color: rgba(34, 211, 238, 0.25);">Installed</span>';let S=e.activeProfile,A=r.map((x)=>`
          <option value="${n(x)}" ${S===x||d.attached_profile===x?"selected":""}>Profile: ${n(x)}</option>
        `).join(""),E=m?`<button class="btn btn-ghost" style="padding: 3px 10px; font-size: 11px; color: var(--red-400); border-color: rgba(248, 113, 113, 0.3);" onclick="window.app.detachClient('${n(d.id)}')">Disconnect</button>`:`<button class="btn btn-primary" style="padding: 3px 10px; font-size: 11px;" onclick="window.app.attachClient('${n(d.id)}')">Connect</button>`;return`
          <div style="display: grid; grid-template-columns: 200px 130px 1fr 140px 100px; align-items: center; gap: 12px; padding: 8px 12px; background: var(--surface); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); transition: background 0.15s;" onmouseover="this.style.background='var(--surface-hover)'" onmouseout="this.style.background='var(--surface)'">
            <div>
              <div style="font-weight: 700; font-size: 13px; color: var(--text-main); display: flex; align-items: center; gap: 6px;">
                <span>${n(d.name)}</span>
              </div>
              <div style="font-size: 10.5px; color: var(--text-dim);">${n(d.category)}</div>
            </div>

            <div>
              ${w}
            </div>

            <div style="font-family: var(--ff-mono); font-size: 10.5px; color: var(--text-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${n(d.config_path)}">
              ${n(d.config_path)}
            </div>

            <div>
              ${r.length>0&&!m?`
                <select id="client-prof-${n(d.id)}" class="form-input" style="font-size: 10.5px; padding: 2px 6px; height: 26px; width: 100%;">
                  <option value="">All Tools (Default)</option>
                  ${A}
                </select>
              `:`<span style="font-size: 11px; color: var(--text-dim);">${d.other_servers_count>0?`${d.other_servers_count} other tools`:"Single facade"}</span>`}
            </div>

            <div style="text-align: right;">
              ${E}
            </div>
          </div>
        `}).join("");return`
    <div class="bento-card" style="margin-top: 28px; padding: 14px 18px;">
      <div style="display: flex; justify-content: space-between; align-items: center; cursor: pointer; user-select: none;" onclick="window.app.toggleClientsCollapse()">
        <div>
          <div style="font-size: 14px; font-weight: 700; color: var(--text-main); display: flex; align-items: center; gap: 8px;">
            <span>AI Client Integrations</span>
            <span class="brand-badge" style="color: var(--amber-400); border-color: rgba(245, 158, 11, 0.3);">${o>0?`${o} Connected`:`${t.length} Supported`}</span>
          </div>
          <div style="font-size: 11px; color: var(--text-dim); margin-top: 2px;">
            Connect desktop IDEs, CLI assistants, and agents to Warmplane without editing config files manually.
          </div>
        </div>
        <div style="display: flex; align-items: center; gap: 8px;">
          <button class="btn btn-ghost" style="padding: 3px 8px; font-size: 11px;" onclick="event.stopPropagation(); window.app.refreshClients()">Scan</button>
          <span style="font-size: 12px; color: var(--text-dim);">${s?"Show":"Hide"}</span>
        </div>
      </div>

      ${!s?`
        <div style="margin-top: 14px; padding-top: 12px; border-top: 1px solid var(--border-subtle);">
          <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 6px;">
              ${v}
            </div>
            <div style="position: relative;">
              <input type="text" class="form-input" style="font-size: 11px; padding: 4px 10px; width: 180px; height: 26px; border-radius: 100px;" placeholder="Search clients..." value="${n(e.clientSearchQuery||"")}" oninput="window.app.setClientSearchQuery(this.value)">
            </div>
          </div>

          <div style="display: flex; flex-direction: column; gap: 6px;">
            <div style="display: grid; grid-template-columns: 200px 130px 1fr 140px 100px; gap: 12px; padding: 4px 12px; font-family: var(--ff-mono); font-size: 10px; color: var(--text-dim); font-weight: 700; text-transform: uppercase;">
              <span>Application</span>
              <span>Status</span>
              <span>Configuration Path</span>
              <span>Profile Scope</span>
              <span style="text-align: right;">Action</span>
            </div>
            ${h}
          </div>
        </div>
      `:""}
    </div>
  `}function _e(){let e=p.getState(),t=e.playgroundMode||"tools",r=e.capabilities||[],s=e.resources||[],a=e.prompts||[],i=e.capabilitiesHiddenByPolicy||0,o=e.resourcesHiddenByPolicy||0,l=e.promptsHiddenByPolicy||0,c=e.activeProfile,u=!!(c?e.config.profiles?.[c]:void 0),v=`
    <div style="display: flex; gap: 8px; margin-bottom: 12px; align-items: center; justify-content: space-between; flex-wrap: wrap;">
      <div style="display: inline-flex; padding: 3px; background: rgba(0,0,0,0.3); border: 1px solid var(--border); border-radius: var(--radius-sm); align-items: center;">
        <button 
          class="btn ${t==="tools"?"btn-primary":"btn-ghost"}" 
          style="padding: 4px 12px; font-size: 11.5px; height: 28px; display: inline-flex; align-items: center; gap: 6px;"
          onclick="window.app.setPlaygroundMode('tools')"
        >
          <span>Tools (${r.length})</span>
          ${i>0?`<span class="badge" style="background: rgba(245, 158, 11, 0.2); color: var(--amber-300); font-size: 9.5px; padding: 1px 5px;" title="${i} tools hidden by profile or policy">+${i} hidden</span>`:""}
        </button>
        <button 
          class="btn ${t==="resources"?"btn-primary":"btn-ghost"}" 
          style="padding: 4px 12px; font-size: 11.5px; height: 28px; display: inline-flex; align-items: center; gap: 6px;"
          onclick="window.app.setPlaygroundMode('resources')"
        >
          <span>Resources (${s.length})</span>
          ${o>0?`<span class="badge" style="background: rgba(245, 158, 11, 0.2); color: var(--amber-300); font-size: 9.5px; padding: 1px 5px;" title="${o} resources hidden by profile or policy">+${o} hidden</span>`:""}
        </button>
        <button 
          class="btn ${t==="prompts"?"btn-primary":"btn-ghost"}" 
          style="padding: 4px 12px; font-size: 11.5px; height: 28px; display: inline-flex; align-items: center; gap: 6px;"
          onclick="window.app.setPlaygroundMode('prompts')"
        >
          <span>Prompts (${a.length})</span>
          ${l>0?`<span class="badge" style="background: rgba(245, 158, 11, 0.2); color: var(--amber-300); font-size: 9.5px; padding: 1px 5px;" title="${l} prompts hidden by profile or policy">+${l} hidden</span>`:""}
        </button>
      </div>

      <div style="display: flex; align-items: center; gap: 12px;">
        ${t==="tools"&&i>0?`
          <div style="font-size: 11px; color: var(--amber-300); background: rgba(245, 158, 11, 0.1); border: 1px solid rgba(245, 158, 11, 0.25); padding: 3px 8px; border-radius: var(--radius-sm); display: flex; align-items: center; gap: 6px;">
            <span>${i} tool${i>1?"s":""} filtered ${u?`(Profile: ${n(c)})`:"by policy"}</span>
            <a href="javascript:void(0)" onclick="window.app.switchTab('policy')" style="color: var(--amber-400); text-decoration: underline; font-weight: 600;">View Policy</a>
            ${u?`<a href="javascript:void(0)" onclick="window.app.switchTab('servers')" style="color: var(--cyan-400); text-decoration: underline; font-weight: 600; margin-left: 4px;">Servers</a>`:""}
          </div>
        `:t==="resources"&&o>0?`
          <div style="font-size: 11px; color: var(--amber-300); background: rgba(245, 158, 11, 0.1); border: 1px solid rgba(245, 158, 11, 0.25); padding: 3px 8px; border-radius: var(--radius-sm); display: flex; align-items: center; gap: 6px;">
            <span>${o} resource${o>1?"s":""} filtered ${u?`(Profile: ${n(c)})`:"by policy"}</span>
            <a href="javascript:void(0)" onclick="window.app.switchTab('policy')" style="color: var(--amber-400); text-decoration: underline; font-weight: 600;">View Policy</a>
            ${u?`<a href="javascript:void(0)" onclick="window.app.switchTab('servers')" style="color: var(--cyan-400); text-decoration: underline; font-weight: 600; margin-left: 4px;">Servers</a>`:""}
          </div>
        `:t==="prompts"&&l>0?`
          <div style="font-size: 11px; color: var(--amber-300); background: rgba(245, 158, 11, 0.1); border: 1px solid rgba(245, 158, 11, 0.25); padding: 3px 8px; border-radius: var(--radius-sm); display: flex; align-items: center; gap: 6px;">
            <span>${l} prompt${l>1?"s":""} filtered ${u?`(Profile: ${n(c)})`:"by policy"}</span>
            <a href="javascript:void(0)" onclick="window.app.switchTab('policy')" style="color: var(--amber-400); text-decoration: underline; font-weight: 600;">View Policy</a>
            ${u?`<a href="javascript:void(0)" onclick="window.app.switchTab('servers')" style="color: var(--cyan-400); text-decoration: underline; font-weight: 600; margin-left: 4px;">Servers</a>`:""}
          </div>
        `:`
          <div style="font-size: 11.5px; color: var(--text-dim);">
            ${t==="tools"?"Tool Caller & Output Filtering":t==="resources"?"Resource Reader":"Prompt Template Runner"}
          </div>
        `}
      </div>
    </div>
  `;if(t==="resources")return`
      ${v}
      ${dt(e)}
    `;if(t==="prompts")return`
      ${v}
      ${ct(e)}
    `;return`
    ${v}
    ${lt(e)}
    ${e.activeModal.kind==="batch-pipeline"?pt(e):""}
  `}function re(e,t=!1){if(!e||!e.properties)return{};let r=e.properties||{},s=Array.isArray(e.required)?e.required:[],a={};for(let[i,o]of Object.entries(r)){let l=s.includes(i);if(t&&!l)continue;if(o.default!==void 0)a[i]=o.default;else if(Array.isArray(o.enum)&&o.enum.length>0)a[i]=o.enum[0];else if(o.examples&&Array.isArray(o.examples)&&o.examples.length>0)a[i]=o.examples[0];else if(o.example!==void 0)a[i]=o.example;else switch(o.type||"string"){case"string":a[i]=l?`sample_${i}`:"";break;case"number":case"integer":a[i]=0;break;case"boolean":a[i]=!0;break;case"array":a[i]=[];break;case"object":a[i]={};break;default:a[i]=`sample_${i}`}}return a}function lt(e){let t=e.capabilities||[],r=e.selectedCapabilityId||(t.length>0?t[0].id:null),s=t.find((S)=>S.id===r),a=e.config.capabilityAliases?.[r],i=typeof a==="object"&&!!a?.reversibility?.testTarget,o=typeof a==="object"?a?.reversibility?.testTarget?.server:void 0,l=e.isExecuting,c=e.capabilitiesHiddenByPolicy||0,g=e.activeProfile,u=!!(g&&e.config.profiles?.[g]),v="";if(t.length===0)v=`
      <div style="padding: 24px 16px; text-align: center; color: var(--text-dim); font-size: 11.5px;">
        No tools or capabilities discovered from connected servers.
      </div>
    `;else v=t.map((S)=>`
        <div class="cap-item ${S.id===r?"active":""}" onclick="window.app.selectCapability('${n(S.id)}')">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <span style="font-weight: 600; color: var(--text-main); font-family: var(--ff-mono); font-size: 12px;">${n(S.id)}</span>
            <span style="font-size: 10px; color: var(--green-400);">${n(S.mode||"read")}</span>
          </div>
          <div style="font-size: 11px; color: var(--text-dim); margin-top: 2px;">server: ${n(S.server||"local")}</div>
        </div>
      `).join("");let h=s?.input_schema,d=h?.properties||{},m=Array.isArray(h?.required)?h.required:[],y=Object.entries(d),f="";if(y.length>0)f=`
      <div style="display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 8px; align-items: center;">
        <span style="font-size: 10px; font-weight: 700; color: var(--text-dim); text-transform: uppercase;">Fields:</span>
        ${y.map(([S,A])=>{let E=m.includes(S),x=A.type||(A.enum?"enum":"any"),T=E?"rgba(239, 68, 68, 0.15)":"rgba(148, 163, 184, 0.1)",C=E?"var(--red-400)":"var(--text-muted)",_=E?"rgba(239, 68, 68, 0.3)":"var(--border)",I=A.description?` - ${A.description}`:"";return`
            <button 
              type="button" 
              class="btn" 
              style="padding: 2px 7px; font-size: 10.5px; font-family: var(--ff-mono); background: ${T}; color: ${C}; border: 1px solid ${_}; border-radius: var(--radius-sm);"
              title="Click to insert '${n(S)}' (${n(x)}${n(I)})"
              onclick="window.app.insertPlaygroundArgKey('${n(S)}', '${n(x)}', ${n(JSON.stringify(A.default??null))})"
            >
              + ${n(S)} <span style="font-size: 9px; opacity: 0.7;">(${x}${E?" *":""})</span>
            </button>
          `}).join("")}
      </div>
    `;let w="{}";if(r&&e.playgroundArgs&&e.playgroundArgs[r]!==void 0)w=e.playgroundArgs[r];else{let S=re(h,!1);w=JSON.stringify(S,null,2)}return`
    <div style="display: grid; grid-template-columns: 320px 1fr; gap: 16px; height: calc(100vh - 165px);">
      <!-- Left Sidebar: Capabilities Catalog -->
      <div style="background: var(--surface-card); border: 1px solid var(--border); border-radius: var(--radius-md); display: flex; flex-direction: column; overflow: hidden;">
        <div style="padding: 12px; border-bottom: 1px solid var(--border);">
          <input type="text" class="form-input" placeholder="Search ${t.length} capabilities..." oninput="window.app.filterCapabilities(this.value)">
        </div>
        <div style="flex: 1; overflow-y: auto; padding: 8px;" id="pg-cap-list">
          ${v}
        </div>
        ${c>0?`
          <div style="padding: 8px 12px; background: rgba(245, 158, 11, 0.08); border-top: 1px solid rgba(245, 158, 11, 0.2); font-size: 11px; color: var(--amber-300); display: flex; justify-content: space-between; align-items: center;">
            <span>${c} tool${c>1?"s":""} filtered ${u?`(${n(g)})`:""}</span>
            <div style="display: flex; gap: 6px;">
              <a href="javascript:void(0)" onclick="window.app.switchTab('policy')" style="color: var(--amber-400); text-decoration: underline; font-weight: 600; font-size: 10.5px;">Policy</a>
              ${u?`<a href="javascript:void(0)" onclick="window.app.switchTab('servers')" style="color: var(--cyan-400); text-decoration: underline; font-weight: 600; font-size: 10.5px;">Servers</a>`:""}
            </div>
          </div>
        `:""}
      </div>

      <!-- Right Panel: Capability Execution & Envelope Visualizer -->
      <div style="background: var(--surface-card); border: 1px solid var(--border); border-radius: var(--radius-md); display: flex; flex-direction: column; overflow: hidden;">
        <div style="padding: 14px 18px; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center;">
          <div>
            <div style="font-size: 15px; font-weight: 700; color: var(--text-main); font-family: var(--ff-mono);" id="pg-selected-title">
              ${n(s?s.id:"No Capability Selected")}
            </div>
            <div style="font-size: 11.5px; color: var(--text-dim);" id="pg-selected-desc">
              ${n(s?s.summary||s.description:"Connect servers to inspect and execute tools")}
            </div>
          </div>
          
          <div style="display: flex; align-items: center; gap: 10px;">
            ${l?`
              <div style="display: flex; gap: 8px; align-items: center;">
                <span class="badge" style="background: rgba(234, 179, 8, 0.15); color: var(--amber-400); font-family: var(--ff-mono); font-size: 11px; padding: 4px 8px; display: inline-flex; align-items: center; gap: 6px;">
                  <span style="width: 6px; height: 6px; border-radius: 50%; background: var(--amber-400); display: inline-block;"></span>
                  EXECUTING...
                </span>
                <button class="btn btn-danger" style="background: rgba(239, 68, 68, 0.2); color: var(--red-400); border: 1px solid rgba(239, 68, 68, 0.4); padding: 5px 12px; font-size: 11.5px;" onclick="window.app.cancelActiveOperation()">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" stroke="none"><rect x="4" y="4" width="16" height="16" rx="2"></rect></svg>
                  Cancel Operation
                </button>
              </div>
            `:`
              <button class="btn btn-primary" onclick="window.app.executePlaygroundTool()" ${s?"":"disabled"}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
                Execute Capability
              </button>
            `}
            ${i?`<button class="btn btn-ghost" data-playground-action="test-undo" data-undo-alias="${n(r)}" ${l?"disabled":""} title="Runs the configured forward and inverse cycle on ${n(o)}">Test undo contract</button>`:""}
          </div>
        </div>

        <div style="flex: 1; display: grid; grid-template-columns: 1fr 1fr; overflow: hidden;">
          <!-- Request Builder -->
          <div style="padding: 16px; border-right: 1px solid var(--border); overflow-y: auto;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
              <label class="form-label" style="margin: 0;">Arguments JSON</label>
              <div style="display: flex; gap: 6px;">
                <button type="button" class="btn btn-ghost" style="padding: 2px 7px; font-size: 10.5px;" title="Fill sample payload from schema" onclick="window.app.fillPlaygroundSampleArgs(false)">Sample Template</button>
                ${m.length>0?`
                  <button type="button" class="btn btn-ghost" style="padding: 2px 7px; font-size: 10.5px;" title="Fill only required schema fields" onclick="window.app.fillPlaygroundSampleArgs(true)">Required Only</button>
                `:""}
                <button type="button" class="btn btn-ghost" style="padding: 2px 7px; font-size: 10.5px;" title="Format JSON" onclick="window.app.formatPlaygroundArgs()">Format</button>
                <button type="button" class="btn btn-ghost" style="padding: 2px 8px; font-size: 11px;" onclick="window.app.openBatchModal()">Pipeline Builder</button>
              </div>
            </div>

            ${f}

            <textarea class="form-textarea" rows="7" id="pg-args-input" oninput="window.app.updatePlaygroundArgs(this.value)">${n(w)}</textarea>

            <div style="margin-top: 12px; padding: 10px; background: rgba(0,0,0,0.2); border-radius: var(--radius-sm); border: 1px solid var(--border);">
              <div style="font-size: 11px; font-weight: 700; color: var(--cyan-400); margin-bottom: 6px;">
                Output Filters
              </div>
              <div class="form-group" style="margin-bottom: 6px;">
                <label class="form-label" style="font-size: 10.5px;">JSONPath Filter (e.g. $.items[*].name)</label>
                <input type="text" class="form-input" id="pg-jsonpath-input" placeholder="$.result">
              </div>
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px;">
                <div>
                  <label class="form-label" style="font-size: 10.5px;">Max Lines</label>
                  <input type="number" class="form-input" id="pg-limit-lines-input" placeholder="e.g. 50">
                </div>
                <div>
                  <label class="form-label" style="font-size: 10.5px;">Max Bytes</label>
                  <input type="number" class="form-input" id="pg-truncate-bytes-input" placeholder="e.g. 20480">
                </div>
              </div>
            </div>

            <div style="margin-top: 10px; display: flex; align-items: center; justify-content: space-between; padding: 8px 12px; background: rgba(0,0,0,0.25); border-radius: var(--radius-sm); border: 1px solid var(--border);">
              <div>
                <div style="font-size: 11.5px; font-weight: 600; color: var(--amber-300);">
                  Async Task Mode
                </div>
                <div style="font-size: 10.5px; color: var(--text-dim);">Execute tool asynchronously returning HTTP 202 Accepted Task</div>
              </div>
              <label style="position: relative; display: inline-block; width: 36px; height: 20px; margin: 0; cursor: pointer;">
                <input type="checkbox" id="pg-async-task-toggle" ${e.playgroundAsyncTask?"checked":""} onchange="window.app.togglePlaygroundAsyncTask(this.checked)" style="opacity: 0; width: 0; height: 0;">
                <span style="position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0; background-color: ${e.playgroundAsyncTask?"var(--amber-400)":"var(--border)"}; transition: .3s; border-radius: 20px;">
                  <span style="position: absolute; content: ''; height: 14px; width: 14px; left: ${e.playgroundAsyncTask?"19px":"3px"}; bottom: 3px; background-color: white; transition: .3s; border-radius: 50%;"></span>
                </span>
              </label>
            </div>

            <div class="form-group" style="margin-top: 10px;">
              <label class="form-label">Request Context / Operation ID (Optional)</label>
              <input type="text" class="form-input" id="pg-context-input" placeholder="e.g. op-dev-test-1">
            </div>
            ${s&&s.input_schema?`
              <div style="margin-top: 14px;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
                  <label class="form-label" style="margin: 0;">Input JSON Schema</label>
                  <span style="font-size: 10px; color: var(--text-dim); font-family: var(--ff-mono);">${y.length} field${y.length===1?"":"s"} (${m.length} required)</span>
                </div>
                <pre style="background: var(--surface); padding: 10px; border-radius: var(--radius-sm); border: 1px solid var(--border); font-size: 11px; color: var(--text-muted); max-height: 140px; overflow-y: auto;">${n(JSON.stringify(s.input_schema,null,2))}</pre>
              </div>
            `:""}
          </div>

          <!-- Response Inspector -->
          <div style="padding: 16px; background: var(--bg-app); display: flex; flex-direction: column; overflow: hidden;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
              <span style="font-size: 11px; font-weight: 600; color: var(--text-dim);">
                ${e.executionResult&&(e.executionResult.status===202||e.executionResult.data?.resultType==="task")?"ASYNC TASK RESPONSE":"NORMALIZED EXECUTION ENVELOPE"}
              </span>
              <span id="pg-status-badge" style="font-size: 11px; font-weight: 600; color: ${e.executionResult?e.executionResult.status===200?"var(--green-400)":e.executionResult.status===202?"var(--amber-300)":"var(--red-400)":"var(--text-dim)"}; font-family: var(--ff-mono);">
                ${e.executionResult?`HTTP ${e.executionResult.status} · ${e.executionResult.durationMs.toFixed(1)}ms`:"READY"}
              </span>
            </div>

            ${e.executionResult&&(e.executionResult.status===202||e.executionResult.data?.resultType==="task")?`
              <div style="margin-bottom: 12px; padding: 12px 14px; background: rgba(245, 158, 11, 0.1); border: 1px solid rgba(245, 158, 11, 0.35); border-radius: var(--radius-sm); display: flex; justify-content: space-between; align-items: center;">
                <div>
                  <div style="display: flex; align-items: center; gap: 8px;">
                    <span class="brand-badge" style="background: rgba(245, 158, 11, 0.2); color: var(--amber-300); border-color: rgba(245, 158, 11, 0.5);">
                      ${n(e.executionResult.data?.task?.status||e.executionResult.data?.status||"TASK_CREATED").toUpperCase()}
                    </span>
                    <span style="font-family: var(--ff-mono); font-size: 12px; font-weight: 700; color: var(--text-main);">${n(e.executionResult.data?.task?.taskId||e.executionResult.data?.taskId||"")}</span>
                  </div>
                  <div style="font-size: 11px; color: var(--text-dim); margin-top: 4px;">
                    Execution suspended for Human-in-the-Loop approval or async resolution.
                  </div>
                </div>
                <button class="btn btn-primary" style="padding: 4px 10px; font-size: 11px;" onclick="window.app.switchTab('tasks')">
                  Go to Tasks &amp; Approvals →
                </button>
              </div>
            `:""}

            <pre id="pg-response-json" style="flex: 1; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 14px; color: var(--amber-300); font-size: 11.5px; overflow-y: auto; margin: 0; white-space: pre-wrap; word-break: break-word;">${e.executionResult?n(JSON.stringify(e.executionResult.data,null,2)):"// Response envelope output will be formatted here"}</pre>
          </div>
        </div>
      </div>
    </div>
  `}function dt(e){let t=e.resources||[],r=e.resourcesHiddenByPolicy||0,s=e.selectedResourceId||(t.length>0?t[0].id:null),a=t.find((l)=>l.id===s),i=e.resourceReadResult,o=oe(t,s,"No resources exposed by connected MCP servers.");return`
    <div style="display: grid; grid-template-columns: 340px 1fr; gap: 16px; height: calc(100vh - 165px);">
      ${Ie(t.length,r,o,"pg-res-list","filterResources","resource")}

      <!-- Right Panel: Resource Content Reader & Metadata Inspector -->
      <div style="background: var(--surface-card); border: 1px solid var(--border); border-radius: var(--radius-md); display: flex; flex-direction: column; overflow: hidden;">
        <div style="padding: 14px 18px; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center;">
          <div>
            <div style="font-size: 15px; font-weight: 700; color: var(--text-main); font-family: var(--ff-mono);">
              ${n(a?a.name||a.id:"No Resource Selected")}
            </div>
            <div style="font-size: 11.5px; color: var(--cyan-400); font-family: var(--ff-mono);">
              ${n(a?a.uri:"Select a resource from the list to read live content")}
            </div>
          </div>
          <button class="btn btn-primary" onclick="window.app.executeReadResource()" ${a?"":"disabled"}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
            Read Resource Content
          </button>
        </div>

        <div style="flex: 1; display: grid; grid-template-columns: 1fr 1fr; overflow: hidden;">
          <!-- Request / Distillation Parameters -->
          <div style="padding: 16px; border-right: 1px solid var(--border); overflow-y: auto;">
            ${a?`
              <div style="background: rgba(0,0,0,0.25); padding: 12px; border-radius: var(--radius-sm); border: 1px solid var(--border); margin-bottom: 14px;">
                <div style="font-size: 11px; font-weight: 600; color: var(--text-muted); text-transform: uppercase; margin-bottom: 6px;">Resource Metadata</div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; font-size: 11.5px;">
                  <div><span style="color: var(--text-muted);">Server:</span> <strong style="color: var(--text-main);">${n(a.server)}</strong></div>
                  <div><span style="color: var(--text-muted);">MIME Type:</span> <strong style="color: var(--text-main);">${n(a.mime_type||"text/plain")}</strong></div>
                </div>
                ${a.description?`
                  <div style="margin-top: 8px; font-size: 11.5px; color: var(--text-dim); border-top: 1px solid rgba(255,255,255,0.05); padding-top: 6px;">
                    ${n(a.description)}
                  </div>
                `:""}
              </div>
            `:""}

            <div style="padding: 12px; background: rgba(0,0,0,0.2); border-radius: var(--radius-sm); border: 1px solid var(--border);">
              <div style="font-size: 11px; font-weight: 700; color: var(--cyan-400); margin-bottom: 8px;">
                Output Filters
              </div>
              <div class="form-group" style="margin-bottom: 8px;">
                <label class="form-label" style="font-size: 10.5px;">JSONPath Expression</label>
                <input type="text" class="form-input" id="pg-res-jsonpath-input" placeholder="$.items[*].data">
              </div>
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px;">
                <div>
                  <label class="form-label" style="font-size: 10.5px;">Max Lines</label>
                  <input type="number" class="form-input" id="pg-res-lines-input" placeholder="e.g. 100">
                </div>
                <div>
                  <label class="form-label" style="font-size: 10.5px;">Max Bytes</label>
                  <input type="number" class="form-input" id="pg-res-bytes-input" placeholder="e.g. 32768">
                </div>
              </div>
            </div>
          </div>

          ${Pe(i,"RESOURCE CONTENT ENVELOPE","var(--cyan-400)",'// Click "Read Resource Content" to inspect live payload')}
        </div>
      </div>
    </div>
  `}function ct(e){let t=e.prompts||[],r=e.promptsHiddenByPolicy||0,s=e.selectedPromptId||(t.length>0?t[0].id:null),a=t.find((c)=>c.id===s),i=e.promptGetResult,o=le(t,s,"No prompt templates registered by connected MCP servers."),l="";if(a&&a.arguments&&a.arguments.length>0)l=a.arguments.map((c)=>`
      <div class="form-group" style="margin-bottom: 12px;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
          <label class="form-label" style="margin: 0; font-family: var(--ff-mono);">${n(c.name)}</label>
          ${c.required?'<span class="badge" style="background: rgba(239, 68, 68, 0.15); color: var(--red-400); font-size: 9px;">REQUIRED</span>':'<span style="font-size: 10px; color: var(--text-dim);">optional</span>'}
        </div>
        ${c.description?`<div style="font-size: 11px; color: var(--text-dim); margin-bottom: 4px;">${n(c.description)}</div>`:""}
        <input type="text" class="form-input prompt-arg-input" data-arg-name="${n(c.name)}" placeholder="Enter ${n(c.name)}..." />
      </div>
    `).join("");else if(a)l=`
      <div style="padding: 12px; background: rgba(0,0,0,0.2); border-radius: var(--radius-sm); border: 1px solid var(--border); font-size: 11.5px; color: var(--text-dim);">
        This prompt template does not require any input arguments.
      </div>
    `;return`
    <div style="display: grid; grid-template-columns: 340px 1fr; gap: 16px; height: calc(100vh - 165px);">
      ${Ie(t.length,r,o,"pg-prompt-list","filterPrompts","prompt")}

      <!-- Right Panel: Prompt Parameter Binder & Message Envelope Preview -->
      <div style="background: var(--surface-card); border: 1px solid var(--border); border-radius: var(--radius-md); display: flex; flex-direction: column; overflow: hidden;">
        <div style="padding: 14px 18px; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center;">
          <div>
            <div style="font-size: 15px; font-weight: 700; color: var(--text-main); font-family: var(--ff-mono);">
              ${n(a?a.name||a.id:"No Prompt Selected")}
            </div>
            <div style="font-size: 11.5px; color: var(--text-dim);">
              ${n(a?a.description||a.title||"Bind variables and render messages":"Select a prompt from the list to test")}
            </div>
          </div>
          <button class="btn btn-primary" onclick="window.app.executeGetPrompt()" ${a?"":"disabled"}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
            Render Prompt Messages
          </button>
        </div>

        <div style="flex: 1; display: grid; grid-template-columns: 1fr 1fr; overflow: hidden;">
          <!-- Arguments Form Builder -->
          <div style="padding: 16px; border-right: 1px solid var(--border); overflow-y: auto;">
            <div style="font-size: 12px; font-weight: 700; color: var(--text-main); margin-bottom: 12px; text-transform: uppercase;">
              Template Arguments
            </div>
            ${l}
          </div>

          ${Pe(i,"RENDERED PROMPT MESSAGES","#c084fc",'// Click "Render Prompt Messages" to view resolved system/user messages')}
        </div>
      </div>
    </div>
  `}function pt(e){let t=e.capabilities||[],r=e.batchSteps||[];return`
    <div style="position: fixed; inset: 0; background: rgba(0,0,0,0.75); backdrop-filter: blur(4px); display: flex; align-items: center; justify-content: center; z-index: 1000; padding: 24px;" onclick="if(event.target === this) window.app.closeBatchModal()">
      <div style="background: var(--surface-card); border: 1px solid var(--border); border-radius: var(--radius-md); width: 840px; max-width: 95vw; max-height: 90vh; display: flex; flex-direction: column; overflow: hidden; box-shadow: 0 20px 40px rgba(0,0,0,0.5);">
        <div style="padding: 16px 20px; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center;">
          <div>
            <div style="font-size: 16px; font-weight: 700; color: var(--text-main);">
              Batch Pipeline Builder
            </div>
            <div style="font-size: 11.5px; color: var(--text-dim); margin-top: 2px;">
              Execute chained MCP tools with variable reference interpolation and fault tolerance.
            </div>
          </div>
          <button class="btn btn-ghost" style="font-size: 16px; padding: 4px 8px;" onclick="window.app.closeBatchModal()">✕</button>
        </div>

        <div style="flex: 1; overflow-y: auto; padding: 20px;">
          ${r.map((a,i)=>{let o=t.find((d)=>d.id===a.capability_id),l=o?.input_schema,c=l?.properties||{},g=Array.isArray(l?.required)?l.required:[],u=Object.entries(c),v=t.map((d)=>`
      <option value="${n(d.id)}" ${d.id===a.capability_id?"selected":""}>
        ${n(d.id)} (${n(d.server||"local")})
      </option>
    `).join(""),h="";if(u.length>0)h=`
        <div style="display: flex; flex-wrap: wrap; gap: 4px; margin-top: 6px; margin-bottom: 6px; align-items: center;">
          <span style="font-size: 9.5px; font-weight: 700; color: var(--text-dim); text-transform: uppercase;">Parameters:</span>
          ${u.map(([d,m])=>{let y=g.includes(d),f=m.type||(m.enum?"enum":"any");return`
              <span style="font-size: 9.5px; font-family: var(--ff-mono); padding: 1px 5px; background: ${y?"rgba(239, 68, 68, 0.15)":"rgba(148, 163, 184, 0.1)"}; color: ${y?"var(--red-400)":"var(--text-muted)"}; border: 1px solid ${y?"rgba(239, 68, 68, 0.3)":"var(--border)"}; border-radius: 3px;" title="${n(m.description||"")}">
                ${n(d)} (${f}${y?" *":""})
              </span>
            `}).join("")}
        </div>
      `;return`
      <div style="background: rgba(0,0,0,0.3); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 14px; margin-bottom: 12px;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
          <div style="display: flex; align-items: center; gap: 8px;">
            <span class="badge" style="background: rgba(56, 189, 248, 0.15); color: var(--cyan-400); font-family: var(--ff-mono); font-weight: 700;">STEP ${i+1}</span>
            <span style="font-size: 11px; font-family: var(--ff-mono); color: var(--text-dim);">id: ${n(a.id)}</span>
          </div>
          <button class="btn btn-ghost" style="padding: 2px 8px; font-size: 11px; color: var(--red-400);" onclick="window.app.removeBatchStep(${i})">
            ✕ Remove
          </button>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 6px;">
          <div class="form-group" style="margin: 0;">
            <label class="form-label" style="font-size: 11px;">Target Capability</label>
            <select class="form-input" style="font-size: 11.5px;" onchange="window.app.updateBatchStepCapability(${i}, this.value)">
              <option value="">-- Select Capability --</option>
              ${v}
            </select>
          </div>
          <div style="display: flex; align-items: flex-end; padding-bottom: 6px;">
            <label style="display: flex; align-items: center; gap: 6px; font-size: 11.5px; color: var(--text-muted); cursor: pointer;">
              <input type="checkbox" ${a.continue_on_error?"checked":""} onchange="window.app.updateBatchStepContinueOnError(${i}, this.checked)" />
              <span>Continue pipeline on step failure</span>
            </label>
          </div>
        </div>

        ${h}

        <div class="form-group" style="margin: 0;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
            <div style="display: flex; align-items: center; gap: 8px;">
              <label class="form-label" style="margin: 0; font-size: 11px;">Step Arguments JSON</label>
              ${o?`
                <button type="button" class="btn btn-ghost" style="padding: 1px 6px; font-size: 9.5px;" onclick="window.app.fillBatchStepSampleArgs(${i})">Sample Args</button>
              `:""}
            </div>
            <div style="display: flex; gap: 6px; font-size: 10px; color: var(--cyan-400); font-family: var(--ff-mono);">
              <span>Helpers:</span>
              <code style="cursor: pointer; background: rgba(0,0,0,0.3); padding: 1px 4px; border-radius: 2px;" onclick="window.app.appendBatchVariable(${i}, '\${steps[0].result.id}')">\${steps[0].result.id}</code>
              <code style="cursor: pointer; background: rgba(0,0,0,0.3); padding: 1px 4px; border-radius: 2px;" onclick="window.app.appendBatchVariable(${i}, '\${steps[0].result.data}')">\${steps[0].result.data}</code>
            </div>
          </div>
          <textarea 
            id="batch-step-args-${i}"
            class="form-textarea" 
            rows="3" 
            style="font-size: 11px; font-family: var(--ff-mono);" 
            oninput="window.app.updateBatchStepArgs(${i}, this.value)"
          >${n(a.argsJson)}</textarea>
        </div>
      </div>
    `}).join("")}

          <div style="display: flex; gap: 10px; margin-top: 14px;">
            <button class="btn btn-ghost" style="font-size: 11.5px;" onclick="window.app.addBatchStep()">
              + Add Pipeline Step
            </button>
          </div>
        </div>

        <div style="padding: 14px 20px; border-top: 1px solid var(--border); background: var(--bg-app); display: flex; justify-content: space-between; align-items: center;">
          <div style="font-size: 11.5px; color: var(--text-dim);">
            ${r.length} sequential execution steps configured
          </div>
          <div style="display: flex; gap: 10px;">
            <button class="btn btn-ghost" onclick="window.app.closeBatchModal()">Cancel</button>
            <button class="btn btn-primary" onclick="window.app.executeBatchPipeline()">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
              Run Batch Pipeline (${r.length} Steps)
            </button>
          </div>
        </div>
      </div>
    </div>
  `}function Re(e){return`<div style="padding: 24px 16px; text-align: center; color: var(--text-dim); font-size: 11.5px;">${n(e)}</div>`}function Ie(e,t,r,s,a,i){return`<div style="background: var(--surface-card); border: 1px solid var(--border); border-radius: var(--radius-md); display: flex; flex-direction: column; overflow: hidden;">
    <div style="padding: 12px; border-bottom: 1px solid var(--border);">
      <input type="text" class="form-input" placeholder="Search ${e} ${i}s..." oninput="window.app.${a}(this.value)">
    </div>
    <div style="flex: 1; overflow-y: auto; padding: 8px;" id="${s}">${r}</div>
    ${t>0?`<div style="padding: 8px 12px; background: rgba(245, 158, 11, 0.08); border-top: 1px solid rgba(245, 158, 11, 0.2); font-size: 11px; color: var(--amber-300); display: flex; justify-content: space-between; align-items: center;">
      <span>${t} ${i}${t>1?"s":""} hidden by policy</span>
      <a href="javascript:void(0)" onclick="window.app.switchTab('policy')" style="color: var(--amber-400); text-decoration: underline; font-weight: 600; font-size: 10.5px;">Edit Policy</a>
    </div>`:""}
  </div>`}function Pe(e,t,r,s){return`<div style="padding: 16px; background: var(--bg-app); display: flex; flex-direction: column; overflow: hidden;">
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
      <span style="font-size: 11px; font-weight: 600; color: var(--text-dim);">${t}</span>
      <span style="font-size: 11px; font-weight: 600; color: ${e?e.status===200?"var(--green-400)":"var(--red-400)":"var(--text-dim)"}; font-family: var(--ff-mono);">
        ${e?`HTTP ${e.status} · ${e.durationMs.toFixed(1)}ms`:"READY"}
      </span>
    </div>
    <pre style="flex: 1; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 14px; color: ${r}; font-size: 11.5px; overflow-y: auto; margin: 0; white-space: pre-wrap; word-break: break-word;">${e?n(JSON.stringify(e.data,null,2)):s}</pre>
  </div>`}function oe(e,t,r){let s="";if(e.length===0)s=Re(r);else s=e.map((a)=>{let i=a.id===t?"active":"",o=a.uri?a.uri.split(":")[0]:"res";return`
        <div class="cap-item ${i}" onclick="window.app.selectResource('${n(a.id)}')">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <span style="font-weight: 600; color: var(--text-main); font-family: var(--ff-mono); font-size: 12px;">${n(a.name||a.id)}</span>
            <span class="badge" style="font-size: 9.5px; background: rgba(56, 189, 248, 0.15); color: var(--cyan-400);">${n(o)}</span>
          </div>
          <div style="font-size: 11px; color: var(--text-dim); margin-top: 2px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${n(a.uri)}</div>
          <div style="display: flex; justify-content: space-between; font-size: 10px; color: var(--text-muted); margin-top: 4px;">
            <span>server: ${n(a.server||"local")}</span>
            <span>${n(a.mime_type||"text/plain")}</span>
          </div>
        </div>
      `}).join("");return s}function le(e,t,r){let s="";if(e.length===0)s=Re(r);else s=e.map((a)=>{let i=a.id===t?"active":"",o=a.arguments?a.arguments.length:0;return`
        <div class="cap-item ${i}" onclick="window.app.selectPrompt('${n(a.id)}')">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <span style="font-weight: 600; color: var(--text-main); font-family: var(--ff-mono); font-size: 12px;">${n(a.name||a.id)}</span>
            <span class="badge" style="font-size: 9.5px; background: rgba(168, 85, 247, 0.15); color: var(--purple-400);">${o} args</span>
          </div>
          <div style="font-size: 11px; color: var(--text-dim); margin-top: 2px;">${n(a.description||a.title||"Prompt template")}</div>
          <div style="font-size: 10px; color: var(--text-muted); margin-top: 4px;">server: ${n(a.server||"local")}</div>
        </div>
      `}).join("");return s}function ut(e){let t=e.decision_receipt,r=e.status==="pending",s=e.receipt_delivery==="delivered"?"Delivered":e.receipt_delivery==="failed"?"Delivery failed":"No delivery recorded";return`
    <details class="tool-pin-review">
      <summary><code>${n(e.capability_id)}</code>
        <span class="tool-pin-status">${n(e.status)}</span>
      </summary>
      <div class="tool-pin-comparison">
        <div class="tool-pin-definition">
          <strong>Reviewed arguments</strong>
          <pre tabindex="0">${n(JSON.stringify(e.sanitized_args??{},null,2))}</pre>
        </div>
        <dl class="approval-details">
          <dt>Ticket</dt><dd><code>${n(e.id)}</code></dd>
          <dt>Decided by</dt><dd>${n(t?.principal??"Awaiting decision")}</dd>
          <dt>Execution</dt><dd>${n(e.upstream_execution_state??e.execution_status??"No execution status recorded")}</dd>
          <dt>ChatOps receipt</dt><dd>${s}</dd>
        </dl>
      </div>
      ${r?`
        <button type="button" class="btn btn-primary" data-approval-choice="approve" data-approval-target="${n(e.id)}">Approve invocation</button>
        <button type="button" class="btn btn-ghost" data-approval-choice="reject" data-approval-target="${n(e.id)}">Reject</button>
      `:""}
    </details>
  `}function gt(e){return`
    <section class="bento-card" style="margin-bottom: 16px;">
      <h2 class="stat-label">Approval activity</h2>
      <form class="trust-auth-form" id="approval-auth-form">
        <div class="form-group">
          <label class="form-label" for="approval-operator-token">Approval operator token</label>
          <input class="form-input" type="password" autocomplete="off" id="approval-operator-token">
        </div>
        <button class="btn btn-ghost" type="submit">Load approvals</button>
      </form>
      <p class="tool-pin-feedback" role="status">${n(e.approvalError??(e.approvals.length?"":"No approval tickets are visible."))}</p>
      ${e.approvals.map(ut).join("")}
    </section>
    ${e.taskError?`<p class="tool-pin-feedback" role="status">${n(e.taskError)}</p>`:""}
  `}function Me(e){let t=e.tasks||[],r=e.taskFilterStatus||"all",s=t.filter((d)=>d.status==="input_required"),a=t.filter((d)=>d.status==="working"),i=t.filter((d)=>d.status==="completed"),o=t.filter((d)=>d.status==="cancelled"),l=t.filter((d)=>d.status==="failed"),c=r==="all"?t:t.filter((d)=>d.status===r),g=e.config.policy?.require_approval||e.config.policy?.requireApproval||[],u=s.length===0?`
    <div style="padding: 36px 24px; text-align: center; background: var(--surface-card); border-radius: var(--radius-md); border: 1px dashed var(--border);">
      <div style="width: 44px; height: 44px; border-radius: 50%; background: rgba(52, 211, 153, 0.12); border: 1px solid rgba(52, 211, 153, 0.3); display: flex; align-items: center; justify-content: center; margin: 0 auto 12px; color: var(--green-400); font-size: 18px; font-weight: 700;">
        ✓
      </div>
      <div style="font-size: 14.5px; font-weight: 600; color: var(--text-main); margin-bottom: 5px;">No Tasks Awaiting Input or Approval</div>
      <div style="font-size: 11.5px; color: var(--text-dim); max-width: 520px; margin: 0 auto; line-height: 1.6;">
        Tool calls requiring Human-in-the-Loop approval or returning asynchronous <code style="color: var(--amber-300); font-family: var(--ff-mono);">input_required</code> tasks will suspend here for operator inspection, parameter editing, and response submission.
      </div>
    </div>
  `:s.map((d)=>{let m=d.inputRequests||{},y=Object.keys(m),f=y.length>0,w=Math.floor(Date.now()/1e3),S=d.expiresAtEpochSecs?Math.max(0,d.expiresAtEpochSecs-w):d.ttlMs?Math.max(0,Math.floor(d.ttlMs/1e3)):d.ttlSeconds||300,A=d.createdAtEpochSecs?new Date(d.createdAtEpochSecs*1e3).toLocaleTimeString():d.createdAt?new Date(d.createdAt).toLocaleTimeString():"—";return`
      <div class="bento-card" style="border: 1px solid rgba(245, 158, 11, 0.35); background: var(--surface-card); margin-bottom: 14px; padding: 18px;">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px;">
          <div>
            <div style="display: flex; align-items: center; gap: 8px;">
              <span class="brand-badge" style="background: rgba(245, 158, 11, 0.2); color: var(--amber-300); border-color: rgba(245, 158, 11, 0.5);">
                INPUT REQUIRED
              </span>
              <span style="font-family: var(--ff-mono); font-size: 12px; color: var(--text-muted);">${n(d.taskId)}</span>
            </div>
            <div style="margin-top: 6px; display: flex; align-items: center; gap: 8px;">
              <span style="font-size: 14.5px; font-weight: 700; color: var(--text-main); font-family: var(--ff-mono);">
                ${n(d.capabilityId||"Tool Execution")}
              </span>
              ${d.serverId?`<span style="font-size: 11px; color: var(--text-dim);">via <span style="color: var(--cyan-400); font-family: var(--ff-mono);">${n(d.serverId)}</span></span>`:""}
            </div>
          </div>

          <div style="text-align: right; font-family: var(--ff-mono); font-size: 11px; color: var(--text-dim);">
            <div>Created: <span style="color: var(--text-muted);">${A}</span></div>
            <div style="color: var(--amber-400); margin-top: 2px;">TTL Remaining: ${S}s</div>
          </div>
        </div>

        <!-- Caller Context -->
        ${d.context?`
          <div style="background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 8px 12px; font-family: var(--ff-mono); font-size: 11px; display: flex; flex-wrap: wrap; gap: 16px; margin-bottom: 12px; color: var(--text-muted);">
            ${d.context.actor_id?`<div><span style="color: var(--text-dim);">Actor:</span> <span style="color: var(--cyan-400);">${n(d.context.actor_id)}</span></div>`:""}
            ${d.context.operation_id?`<div><span style="color: var(--text-dim);">Operation:</span> <span style="color: var(--text-main);">${n(d.context.operation_id)}</span></div>`:""}
            ${d.context.grant_id?`<div><span style="color: var(--text-dim);">Grant:</span> <span style="color: var(--text-main);">${n(d.context.grant_id)}</span></div>`:""}
          </div>
        `:""}

        <!-- Dynamic Input Requests Form -->
        <div style="margin-bottom: 14px;">
          <div style="font-size: 11px; font-weight: 600; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 8px;">
            ${f?"Required Input Responses":"Input Responses Payload (JSON)"}
          </div>

          ${f?`
            <div style="display: flex; flex-direction: column; gap: 10px;">
              ${y.map((E)=>{let x=m[E]||{},T=typeof x==="string"?x:x.prompt||x.description||x.title||E,C=x.type||"text",_=x.default!==void 0?JSON.stringify(x.default):x.value!==void 0?JSON.stringify(x.value):x.sanitized_args?JSON.stringify(x.sanitized_args,null,2):"";if(C==="approval_review")return`
                    <div style="background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 10px 12px;">
                      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
                        <label style="font-size: 11.5px; font-weight: 600; color: var(--amber-300); font-family: var(--ff-mono);">${n(E)}</label>
                        <span class="brand-badge" style="font-size: 9.5px; padding: 1px 5px;">APPROVAL GATED</span>
                      </div>
                      <div style="font-size: 11px; color: var(--text-dim); margin-bottom: 6px;">${n(T)}</div>
                      <div style="margin-bottom: 8px;">
                        <label style="font-size: 10.5px; color: var(--text-dim); display: block; margin-bottom: 2px;">Decision:</label>
                        <select id="task-input-${n(d.taskId)}-${n(E)}-decision" class="form-input" style="font-size: 11.5px; font-family: var(--ff-mono); padding: 4px 8px;">
                          <option value="" selected>Choose a decision</option>
                          <option value="true">Approve &amp; Execute</option>
                          <option value="false">Reject Execution</option>
                        </select>
                      </div>
                      <div>
                        <div class="tool-pin-definition"><strong>Reviewed arguments</strong><pre tabindex="0">${n(_)}</pre></div>
                        <label class="form-label" for="task-input-${n(d.taskId)}-${n(E)}">Replacement arguments (optional)</label>
                        <textarea id="task-input-${n(d.taskId)}-${n(E)}" class="form-textarea" rows="3"></textarea>
                      </div>
                    </div>
                  `;return`
                  <div style="background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 10px 12px;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
                      <label style="font-size: 11.5px; font-weight: 600; color: var(--amber-300); font-family: var(--ff-mono);">${n(E)}</label>
                      <span class="brand-badge" style="font-size: 9.5px; padding: 1px 5px;">${n(C)}</span>
                    </div>
                    <div style="font-size: 11px; color: var(--text-dim); margin-bottom: 6px;">${n(T)}</div>
                    ${C==="confirmation"||C==="boolean"?`
                      <select id="task-input-${n(d.taskId)}-${n(E)}" class="form-input" style="font-size: 11.5px; font-family: var(--ff-mono); padding: 4px 8px;">
                        <option value="true" selected>true (Approve / Confirm)</option>
                        <option value="false">false (Reject / Deny)</option>
                      </select>
                    `:x.sanitized_args||C==="object"||C==="json"?`
                      <textarea id="task-input-${n(d.taskId)}-${n(E)}" class="form-textarea" rows="3" style="color: var(--green-400); font-family: var(--ff-mono); font-size: 11.5px;">${n(_)}</textarea>
                    `:`
                      <input id="task-input-${n(d.taskId)}-${n(E)}" type="text" class="form-input" value="${n(_)}" placeholder="Enter ${n(E)} response..." style="font-size: 11.5px; font-family: var(--ff-mono);">
                    `}
                  </div>
                `}).join("")}
            </div>
          `:`
            <textarea id="task-raw-input-${n(d.taskId)}" class="form-textarea" rows="3" style="color: var(--green-400); font-family: var(--ff-mono); font-size: 11.5px;">{}</textarea>
          `}
        </div>

        <!-- Action Footer -->
        <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 12px;">
          <div style="display: flex; align-items: center; gap: 8px;">
            <input id="task-operator-${n(d.taskId)}" type="text" class="form-input" placeholder="Operator ID" value="security-operator" style="width: 180px; padding: 5px 10px; font-size: 11px;">
          </div>

          <div style="display: flex; align-items: center; gap: 8px;">
            <button class="btn btn-danger" onclick="window.app.promptCancelTask('${n(d.taskId)}')">
              ✕ Cancel Task
            </button>
            <button class="btn btn-primary" onclick="window.app.submitTaskInputResponses('${n(d.taskId)}')">
              ✓ Submit &amp; Resume
            </button>
          </div>
        </div>
      </div>
    `}).join(""),v=g.length===0?`
    <div style="color: var(--text-dim); font-size: 11.5px; line-height: 1.5; padding: 8px 0;">
      No explicit <code style="color: var(--amber-400);">require_approval</code> rules active. Gated execution rules convert matching tool calls into tasks in real-time.
    </div>
  `:g.map((d)=>`
    <div style="display: flex; justify-content: space-between; align-items: center; background: var(--surface); padding: 8px 10px; border-radius: var(--radius-sm); border: 1px solid var(--border); margin-bottom: 6px;">
      <span style="font-family: var(--ff-mono); font-size: 11.5px; color: var(--amber-300); font-weight: 500;">${n(d)}</span>
      <span class="brand-badge" style="font-size: 9.5px; padding: 1px 5px;">GATED</span>
    </div>
  `).join(""),h=c.length===0?`
    <tr>
      <td colspan="6" style="padding: 24px; text-align: center; color: var(--text-dim); font-size: 12px;">
        No tasks found matching filter "${n(r)}".
      </td>
    </tr>
  `:c.map((d)=>{let m=d.status==="completed"?"background: rgba(52, 211, 153, 0.12); color: var(--green-400); border-color: rgba(52, 211, 153, 0.3);":d.status==="working"?"background: rgba(56, 189, 248, 0.15); color: var(--cyan-400); border-color: rgba(56, 189, 248, 0.4);":d.status==="input_required"?"background: rgba(245, 158, 11, 0.2); color: var(--amber-300); border-color: rgba(245, 158, 11, 0.5);":d.status==="cancelled"?"background: rgba(148, 163, 184, 0.15); color: var(--text-muted); border-color: rgba(148, 163, 184, 0.3);":"background: rgba(248, 113, 113, 0.12); color: var(--red-400); border-color: rgba(248, 113, 113, 0.3);",y=d.progress!==void 0?Math.round(d.progress*100):d.status==="completed"?100:d.status==="working"?50:0,f=d.createdAtEpochSecs?new Date(d.createdAtEpochSecs*1e3).toLocaleTimeString():d.createdAt?new Date(d.createdAt).toLocaleTimeString():"—";return`
      <tr style="border-bottom: 1px solid rgba(255,255,255,0.03); transition: background 0.15s;" onmouseover="this.style.background='var(--surface-hover)'" onmouseout="this.style.background='transparent'">
        <td style="padding: 10px 14px;">
          <span class="brand-badge" style="${m}">
            ${d.status.toUpperCase()}
          </span>
        </td>
        <td style="padding: 10px 14px; font-family: var(--ff-mono); font-weight: 600; color: var(--text-main); font-size: 11.5px;">
          ${n(d.capabilityId||"Tool Execution")}
        </td>
        <td style="padding: 10px 14px; font-family: var(--ff-mono); color: var(--text-dim); font-size: 11px;">
          ${n(d.taskId)}
        </td>
        <td style="padding: 10px 14px; width: 140px;">
          <div style="display: flex; align-items: center; gap: 8px;">
            <div style="flex: 1; height: 6px; background: var(--surface-card); border-radius: 3px; overflow: hidden; border: 1px solid var(--border);">
              <div style="height: 100%; width: ${y}%; background: ${d.status==="completed"?"var(--green-400)":"var(--amber-400)"}; transition: width 0.3s;"></div>
            </div>
            <span style="font-size: 10.5px; font-family: var(--ff-mono); color: var(--text-muted);">${y}%</span>
          </div>
        </td>
        <td style="padding: 10px 14px; color: var(--text-dim); font-size: 11px; text-align: right;">
          ${f}
        </td>
        <td style="padding: 10px 14px; text-align: right;">
          <div style="display: inline-flex; gap: 6px; align-items: center;">
            <button class="btn btn-ghost" style="padding: 2px 8px; font-size: 10.5px;" onclick="window.app.openTaskInspectorModal('${n(d.taskId)}')">Inspect</button>
            ${d.status==="input_required"||d.status==="working"?`
              <button class="btn btn-danger" style="padding: 2px 8px; font-size: 10.5px;" onclick="window.app.promptCancelTask('${n(d.taskId)}')">Cancel</button>
            `:""}
          </div>
        </td>
      </tr>
    `}).join("");return`
    ${gt(e)}
    <!-- Sub-header & Actions -->
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
      <div style="display: flex; align-items: center; gap: 10px;">
        <span class="brand-badge" style="font-size: 11px; padding: 3px 10px; color: ${s.length>0?"var(--amber-300)":"var(--green-400)"}; border-color: ${s.length>0?"rgba(245, 158, 11, 0.4)":"rgba(52, 211, 153, 0.4)"}; background: ${s.length>0?"rgba(245, 158, 11, 0.1)":"rgba(52, 211, 153, 0.1)"};">
          ${s.length} ACTION REQUIRED
        </span>
        <span style="font-size: 12px; color: var(--text-dim);">
          Async task lifecycle (<code style="color: var(--amber-300); font-family: var(--ff-mono);">io.modelcontextprotocol/tasks</code>) and approval execution control.
        </span>
      </div>
      <div style="display: flex; gap: 8px;">
        <button class="btn btn-ghost" onclick="window.app.refreshTasks()" style="font-size: 11.5px;">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/></svg>
          Refresh Tasks
        </button>
      </div>
    </div>

    <!-- Top Bento Metrics (Full 12-column span) -->
    <div class="bento-grid">
      <div class="bento-card col-3">
        <div class="stat-label">Input Required</div>
        <div class="stat-value" style="color: ${s.length>0?"var(--amber-400)":"var(--text-main)"};">${s.length}</div>
        <div class="stat-sub">Awaiting operator decision or response</div>
      </div>
      <div class="bento-card col-3">
        <div class="stat-label">Working / In-Flight</div>
        <div class="stat-value" style="color: var(--cyan-400);">${a.length}</div>
        <div class="stat-sub">Asynchronous active executions</div>
      </div>
      <div class="bento-card col-3">
        <div class="stat-label">Completed Tasks</div>
        <div class="stat-value" style="color: var(--green-400);">${i.length}</div>
        <div class="stat-sub">Finished successfully</div>
      </div>
      <div class="bento-card col-3">
        <div class="stat-label">Cancelled / Failed</div>
        <div class="stat-value" style="color: ${l.length>0?"var(--red-400)":"var(--text-muted)"};">${o.length+l.length}</div>
        <div class="stat-sub">Terminated or errored</div>
      </div>
    </div>

    <!-- Main Content Bento Split (8 cols queue / 4 cols rules) -->
    <div class="bento-grid">
      <!-- Left Column: Input Required Action Queue -->
      <div class="col-8">
        <div style="font-size: 11px; font-weight: 700; color: var(--amber-400); text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 12px;">
          Awaiting Operator Action (${s.length})
        </div>
        <div>
          ${u}
        </div>
      </div>

      <!-- Right Column: Active Governance Rules & Architecture -->
      <div class="col-4">
        <div style="font-size: 11px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 12px; display: flex; justify-content: space-between; align-items: center;">
          <span>Gating Policy Rules</span>
          <button class="btn btn-ghost" style="padding: 2px 8px; font-size: 10.5px;" onclick="window.app.switchTab('policy')">Edit in Policy →</button>
        </div>
        <div class="bento-card" style="margin-bottom: 14px;">
          ${v}
        </div>

        <div class="bento-card">
          <div class="stat-label" style="margin-bottom: 8px;">Task Tools</div>
          <div style="font-size: 11.5px; color: var(--text-dim); line-height: 1.5;">
            Warmplane exposes compliant <code>task_get</code>, <code>task_update</code>, and <code>task_cancel</code> tools directly on the MCP facade, enabling seamless agent delegation with non-blocking lifecycle management.
          </div>
        </div>
      </div>
    </div>

    <!-- Bottom History & Task Registry Table (Full 12 columns) -->
    <div class="bento-card col-12" style="margin-top: 10px;">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
        <div style="font-size: 11px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.5px;">
          \uD83D\uDCDC Task Registry (${c.length})
        </div>
        <div style="display: flex; gap: 6px; align-items: center;">
          <span style="font-size: 11px; color: var(--text-dim);">Filter Status:</span>
          <select class="form-input" style="padding: 3px 8px; font-size: 11px; width: 140px;" onchange="window.app.filterTasksByStatus(this.value)">
            <option value="all" ${r==="all"?"selected":""}>All Statuses</option>
            <option value="input_required" ${r==="input_required"?"selected":""}>input_required</option>
            <option value="working" ${r==="working"?"selected":""}>working</option>
            <option value="completed" ${r==="completed"?"selected":""}>completed</option>
            <option value="cancelled" ${r==="cancelled"?"selected":""}>cancelled</option>
            <option value="failed" ${r==="failed"?"selected":""}>failed</option>
          </select>
        </div>
      </div>

      <div style="overflow-x: auto;">
        <table style="width: 100%; border-collapse: collapse; font-family: var(--ff-mono); font-size: 11.5px; text-align: left;">
          <thead>
            <tr style="border-bottom: 1px solid var(--border); color: var(--text-muted); font-size: 10.5px; text-transform: uppercase;">
              <th style="padding: 10px 14px;">Status</th>
              <th style="padding: 10px 14px;">Capability / Tool</th>
              <th style="padding: 10px 14px;">Task ID</th>
              <th style="padding: 10px 14px;">Progress</th>
              <th style="padding: 10px 14px; text-align: right;">Created</th>
              <th style="padding: 10px 14px; text-align: right;">Actions</th>
            </tr>
          </thead>
          <tbody>
            ${h}
          </tbody>
        </table>
      </div>
    </div>
  `}function Le(e){let t=[...e.undoEntries||[]].sort((a,i)=>i.created_at_ms-a.created_at_ms);if(e.undoError)return`<section class="bento-card"><h2>Action feed unavailable</h2><p>${n(e.undoError)}</p><button class="btn btn-ghost" data-undo-action="refresh" ${e.undoLoading?"disabled":""}>Retry</button></section>`;let r=(e.tasks||[]).filter((a)=>a.phase==="pending_emission");if(t.length===0&&r.length===0&&e.undoTotal===0)return`<section class="bento-card"><h2>Action feed</h2><p>No reversible actions or held sends are currently recorded.</p><p class="text-dim">New armed inverses appear here with actor, profile, capability, and expiry. Snapshot contents and action arguments are never shown.</p><button class="btn btn-ghost" data-undo-action="refresh" ${e.undoLoading?"disabled":""}>Refresh</button></section>`;let s=new Map;for(let a of t){let i=a.work_item_id||"";s.set(i,[...s.get(i)||[],a])}return`<section class="bento-card"><header style="display:flex;justify-content:space-between;align-items:center"><div><h2>Action feed</h2><p class="text-dim">Value-free action records. Upstream state is checked by configured contracts before an inverse runs.</p></div><button class="btn btn-ghost" data-undo-action="refresh" ${e.undoLoading?"disabled":""}>Refresh</button></header>
    ${r.map((a)=>{let i=Math.max(0,Math.ceil(((a.releaseAtMs||0)-Date.now())/1e3)),o=Math.max(1,Math.ceil(((a.releaseAtMs||0)-(a.createdAtEpochSecs||0)*1e3)/1e3));return`<article style="margin-top:12px;padding:14px;border:1px solid var(--border);border-radius:var(--radius-md);background:var(--surface)"><div style="display:flex;justify-content:space-between;gap:12px"><div><span class="brand-badge">HELD SEND</span><strong style="margin-left:8px">${n(a.capabilityId||"Delayed action")}</strong><div class="text-dim" style="margin-top:6px">Actor: ${n(a.context?.actor_id||"Unknown")} · Task: ${n(a.taskId)}</div></div><div class="text-dim">${i}s until release</div></div><progress aria-label="Time until send release" value="${Math.min(i,o)}" max="${o}" style="width:100%;margin-top:10px"></progress>${a.cancellable&&i>0?`<button class="btn btn-danger" style="margin-top:12px" data-undo-action="cancel-task" data-undo-target="${n(a.taskId)}">Cancel now</button>`:""}</article>`}).join("")}
    ${Array.from(s.entries()).map(([a,i])=>`<section style="margin-top:18px"><header style="display:flex;justify-content:space-between;align-items:center"><strong>${a?`Work item ${n(a)}`:"Unassigned work item"}</strong>${a&&i.some((o)=>o.status==="armed"&&o.expires_at_ms>Date.now())?`<button class="btn btn-danger" data-undo-action="rollback" data-undo-target="${n(a)}">Rollback entire work item</button>`:""}</header>
      ${i.map((o)=>{let l=Math.max(0,Math.ceil((o.expires_at_ms-Date.now())/1e3)),c=Math.max(1,Math.ceil((o.expires_at_ms-o.created_at_ms)/1e3)),g=o.status==="armed"&&l>0;return`<article style="margin-top:10px;padding:14px;border:1px solid var(--border);border-radius:var(--radius-md);background:var(--surface)">
          <div style="display:flex;justify-content:space-between;gap:12px"><div><strong>${n(o.forward_capability)}</strong><div class="text-dim" style="margin-top:6px">Actor: ${n(o.actor_id||"Unknown")} · Profile: ${n(o.profile_id||"Default")}</div><div class="text-dim">Inverse: ${n(o.inverse_capability)}</div></div><div style="text-align:right"><span class="brand-badge">${n(o.status)}</span><div class="text-dim" style="margin-top:6px">${l>0?`${l}s remaining`:"Window expired"}</div></div></div>
          <div class="text-dim" style="margin-top:10px;font-size:11px">Undo ID: ${n(o.undo_id)} · Registered ${n(new Date(o.created_at_ms).toLocaleString())}</div>
          <progress aria-label="Undo window remaining" value="${Math.min(l,c)}" max="${c}" style="width:100%;margin-top:8px"></progress>
          <div class="text-dim" style="margin-top:6px;font-size:11px">Configured inverse fields: ${n((o.change_preview||[]).join(", ")||"withheld")}</div>
          ${g?`<button class="btn btn-primary" style="margin-top:12px" data-undo-action="execute" data-undo-target="${n(o.undo_id)}">Undo action</button>`:""}
        </article>`}).join("")}</section>`).join("")}
    <nav aria-label="Undo history pages" style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:16px;">
      <button class="btn btn-ghost" data-undo-action="previous" ${e.undoLoading||e.undoOffset===0?"disabled":""}>Previous</button>
      <span role="status">${e.undoLoading?"Loading…":`${e.undoTotal?e.undoOffset+1:0}–${e.undoOffset+t.length} of ${e.undoTotal}`}</span>
      <button class="btn btn-ghost" data-undo-action="next" ${e.undoLoading||e.undoOffset+50>=e.undoTotal?"disabled":""}>Next</button>
    </nav>
  </section>`}function mt(e){if(!e.is_valid)return e.corrupted_at_index===void 0?"Verification failed":`Verification failed at record #${e.corrupted_at_index}`;if(e.first_retained_index===void 0)return`Chain verified (${e.total_records} events)`;return`Retained records verified (${e.total_records-e.first_retained_index} of ${e.total_records} events)`}function vt(e){if(!e)return`
      <button class="btn btn-ghost" style="padding: 4px 10px; font-size: 11.5px;" onclick="window.app.verifyAuditChain()">
        Verify Hash Chain
      </button>
    `;let t=e.is_valid?"34, 197, 94":"239, 68, 68",r=e.is_valid?"var(--green-400)":"var(--red-400)";return`
    <div style="display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; background: rgba(${t}, 0.1); border: 1px solid rgba(${t}, 0.3); border-radius: var(--radius-sm); font-size: 11.5px; color: ${r};">
      <span style="font-weight: 600;">${mt(e)}</span>
    </div>
  `}function ze(){let e=p.getState(),t=e.auditEvents||[],r=e.auditStats||{total_events:0,by_status:{success:0,failed:0,denied:0,intercepted:0}},{auditVerification:s,auditFilters:a}=e,i=e.auditTotal??t.length,o=e.activeModal.kind==="audit-event"?e.activeModal.event:null,l=Object.keys(e.config?.mcpServers||{}),c=a.limit||25,g=a.offset||0,u=Math.floor(g/c)+1,v=Math.max(1,Math.ceil(i/c)),h=i===0?0:g+1,d=Math.min(g+c,i),m=b.getAuditExportUrl({actor_id:a.search?void 0:void 0,server_id:a.serverId!=="all"?a.serverId:void 0,event_type:a.eventType!=="all"?a.eventType:void 0,status:a.status!=="all"?a.status:void 0,search:a.search.trim()?a.search.trim():void 0},"csv"),y=b.getAuditExportUrl({server_id:a.serverId!=="all"?a.serverId:void 0,event_type:a.eventType!=="all"?a.eventType:void 0,status:a.status!=="all"?a.status:void 0,search:a.search.trim()?a.search.trim():void 0},"jsonl"),f=vt(s),w=l.map((T)=>`<option value="${n(T)}" ${a.serverId===T?"selected":""}>${n(T)}</option>`).join(""),S=`
    <div style="margin-bottom: 16px;">
      <div style="display: grid; grid-template-columns: 2fr 1fr 1.2fr 1.2fr auto auto; gap: 10px; align-items: center;">
        <!-- Full-text search input -->
        <div>
          <input 
            type="text" 
            id="audit-search-input" 
            class="form-input" 
            style="width: 100%; font-size: 12px; height: 32px;"
            placeholder="Search trace, actor, capability, hash, error..." 
            value="${n(a.search)}"
            oninput="window.app.handleAuditSearchInput(this.value)"
          />
        </div>

        <!-- Status Filter -->
        <div>
          <select 
            class="form-input" 
            style="width: 100%; font-size: 12px; height: 32px;"
            onchange="window.app.handleAuditStatusFilter(this.value)"
          >
            <option value="all" ${a.status==="all"?"selected":""}>All Statuses</option>
            <option value="success" ${a.status==="success"?"selected":""}>Success</option>
            <option value="denied" ${a.status==="denied"?"selected":""}>Denied</option>
            <option value="intercepted" ${a.status==="intercepted"?"selected":""}>Approval Intercept</option>
            <option value="failed" ${a.status==="failed"?"selected":""}>Failed</option>
            <option value="cancelled" ${a.status==="cancelled"?"selected":""}>Cancelled</option>
          </select>
        </div>

        <!-- Event Type Filter -->
        <div>
          <select 
            class="form-input" 
            style="width: 100%; font-size: 12px; height: 32px;"
            onchange="window.app.handleAuditEventTypeFilter(this.value)"
          >
            <option value="all" ${a.eventType==="all"?"selected":""}>All Event Types</option>
            <option value="tool_execution" ${a.eventType==="tool_execution"?"selected":""}>Tool Execution</option>
            <option value="tool_intercepted_hitl" ${a.eventType==="tool_intercepted_hitl"?"selected":""}>HITL Intercept</option>
            <option value="approval_granted" ${a.eventType==="approval_granted"?"selected":""}>Approval Granted</option>
            <option value="approval_rejected" ${a.eventType==="approval_rejected"?"selected":""}>Approval Rejected</option>
            <option value="approval_expired" ${a.eventType==="approval_expired"?"selected":""}>Approval Expired</option>
            <option value="policy_violation" ${a.eventType==="policy_violation"?"selected":""}>Policy Violation</option>
            <option value="config_mutation" ${a.eventType==="config_mutation"?"selected":""}>Config Mutation</option>
            <option value="sampling_call" ${a.eventType==="sampling_call"?"selected":""}>Sampling Call</option>
            <option value="resource_access" ${a.eventType==="resource_access"?"selected":""}>Resource Access</option>
          </select>
        </div>

        <!-- Server Filter -->
        <div>
          <select 
            class="form-input" 
            style="width: 100%; font-size: 12px; height: 32px;"
            onchange="window.app.handleAuditServerFilter(this.value)"
          >
            <option value="all" ${a.serverId==="all"?"selected":""}>All MCP Servers</option>
            ${w}
          </select>
        </div>

        <!-- Clear Filters Button -->
        <div>
          <button 
            class="btn btn-ghost" 
            style="padding: 6px 12px; font-size: 11.5px; height: 32px;" 
            onclick="window.app.clearAuditFilters()"
            title="Reset all search queries and filters"
          >
            ✕ Reset
          </button>
        </div>
      </div>
    </div>
  `,A=`
    <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px 16px; background: rgba(18, 24, 38, 0.5); border-radius: var(--radius-md); border: 1px solid var(--border); margin-top: 16px;">
      <div style="font-size: 12px; color: var(--text-dim); display: flex; align-items: center; gap: 8px;">
        <span>Showing <strong style="color: var(--text-main);">${h}–${d}</strong> of <strong style="color: var(--text-main);">${i}</strong> events</span>
        <span style="color: var(--border);">|</span>
        <span>Page Size:</span>
        <select 
          class="form-input" 
          style="font-size: 11.5px; padding: 2px 24px 2px 8px; height: 28px; width: auto;"
          onchange="window.app.handleAuditPageSize(this.value)"
        >
          <option value="10" ${c===10?"selected":""}>10 / page</option>
          <option value="25" ${c===25?"selected":""}>25 / page</option>
          <option value="50" ${c===50?"selected":""}>50 / page</option>
          <option value="100" ${c===100?"selected":""}>100 / page</option>
        </select>
      </div>

      <div style="display: flex; align-items: center; gap: 6px;">
        <button 
          class="btn btn-ghost" 
          style="padding: 4px 8px; font-size: 11px; height: 28px;"
          ${u<=1?'disabled style="opacity: 0.4; cursor: not-allowed;"':""}
          onclick="window.app.auditGoToPage(1)"
          title="First Page"
        >
          ⏮ First
        </button>
        <button 
          class="btn btn-ghost" 
          style="padding: 4px 8px; font-size: 11px; height: 28px;"
          ${u<=1?'disabled style="opacity: 0.4; cursor: not-allowed;"':""}
          onclick="window.app.auditPrevPage()"
        >
          ◀ Prev
        </button>
        <span style="font-size: 12px; font-weight: 600; color: var(--text-main); padding: 0 8px;">
          Page ${u} of ${v}
        </span>
        <button 
          class="btn btn-ghost" 
          style="padding: 4px 8px; font-size: 11px; height: 28px;"
          ${u>=v?'disabled style="opacity: 0.4; cursor: not-allowed;"':""}
          onclick="window.app.auditNextPage()"
        >
          Next ▶
        </button>
        <button 
          class="btn btn-ghost" 
          style="padding: 4px 8px; font-size: 11px; height: 28px;"
          ${u>=v?'disabled style="opacity: 0.4; cursor: not-allowed;"':""}
          onclick="window.app.auditGoToPage(${v})"
          title="Last Page"
        >
          Last ⏭
        </button>
      </div>
    </div>
  `,E="";if(t.length===0)E=`
      <div style="padding: 48px 24px; text-align: center; color: var(--text-dim); background: var(--surface-card); border-radius: var(--radius-md); border: 1px dashed var(--border);">
        <div style="font-size: 14px; font-weight: 600; color: var(--text-main); margin-bottom: 4px;">No Matching Audit Events</div>
        <div style="font-size: 12px; max-width: 420px; margin: 0 auto;">No audit records match your currently selected filters. Try broadening your search or resetting filters.</div>
        <button class="btn btn-ghost" style="margin-top: 14px; font-size: 11.5px;" onclick="window.app.clearAuditFilters()">Reset Filters</button>
      </div>
    `;else E=t.map((T)=>{let C=new Date(Math.floor(T.timestamp_ns/1e6)).toLocaleString(),_='<span class="badge" style="background: rgba(34, 197, 94, 0.15); color: var(--green-400); font-weight: 600;">SUCCESS</span>';if(T.status==="denied")_='<span class="badge" style="background: rgba(239, 68, 68, 0.15); color: var(--red-400); font-weight: 600;">DENIED</span>';else if(T.status==="intercepted")_='<span class="badge" style="background: rgba(234, 179, 8, 0.15); color: var(--amber-300); font-weight: 600;">HITL INTERCEPT</span>';else if(T.status==="failed")_='<span class="badge" style="background: rgba(239, 68, 68, 0.15); color: var(--red-400); font-weight: 600;">FAILED</span>';else if(T.status==="cancelled")_='<span class="badge" style="background: rgba(148, 163, 184, 0.15); color: var(--text-muted); font-weight: 600;">CANCELLED</span>';let I=T.sanitized_args?JSON.stringify(T.sanitized_args):"-",H=T.actor_id||T.operator_id||"anonymous",L=T.server_id||"system",j=T.capability_id||T.event_type,U=T.execution_latency_us?`${(T.execution_latency_us/1e3).toFixed(1)}ms`:"-";return`
        <div class="bento-card" style="margin-bottom: 12px; padding: 16px; border: 1px solid var(--border); transition: border-color 0.15s ease;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
            <div style="display: flex; align-items: center; gap: 8px;">
              <span style="font-family: var(--ff-mono); font-size: 11px; font-weight: 700; color: var(--text-dim);">${n(T.id)}</span>
              ${_}
              <span style="font-size: 12px; font-weight: 600; color: var(--text-main);">${n(j)}</span>
            </div>
            <div style="display: flex; align-items: center; gap: 10px;">
              <div style="font-family: var(--ff-mono); font-size: 11px; color: var(--text-muted);">${n(C)}</div>
              <button 
                class="btn btn-ghost" 
                style="padding: 2px 8px; font-size: 11px; height: 24px;" 
                onclick="window.app.selectAuditEvent('${n(T.id)}')"
                title="Inspect event details & cryptographic payload"
              >
                Inspect
              </button>
            </div>
          </div>
          
          <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; font-size: 11.5px; background: rgba(0,0,0,0.2); padding: 8px 12px; border-radius: var(--radius-sm); margin-bottom: 8px;">
            <div><span style="color: var(--text-muted);">Actor:</span> <strong style="color: var(--text-main);">${n(H)}</strong></div>
            <div><span style="color: var(--text-muted);">Server:</span> <strong style="color: var(--cyan-400);">${n(L)}</strong></div>
            <div><span style="color: var(--text-muted);">Trace:</span> <code style="color: var(--cyan-400); font-size: 10.5px;">${n(T.trace_id)}</code></div>
            <div><span style="color: var(--text-muted);">Latency:</span> <span style="color: var(--amber-300);">${U}</span></div>
          </div>

          <div style="font-family: var(--ff-mono); font-size: 11px; color: var(--text-dim); margin-bottom: 8px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
            <span style="color: var(--text-muted);">Args:</span> ${n(I)}
          </div>

          <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 6px; font-size: 10.5px; font-family: var(--ff-mono); color: var(--text-muted);">
            <div><span style="color: var(--text-dim);">prev_hash:</span> ${n(T.prev_hash.slice(0,16))}...</div>
            <div><span style="color: var(--text-dim);">hash:</span> <span style="color: var(--green-400);">${n(T.hash.slice(0,16))}...</span></div>
          </div>
        </div>
      `}).join("");let x="";if(o){let T=new Date(Math.floor(o.timestamp_ns/1e6)).toISOString();x=`
      <div style="position: fixed; inset: 0; background: rgba(0,0,0,0.7); backdrop-filter: blur(4px); z-index: 9999; display: flex; align-items: center; justify-content: center; padding: 24px;" onclick="if (event.target === this) window.app.selectAuditEvent(null)">
        <div class="bento-card" style="width: 100%; max-width: 720px; max-height: 85vh; display: flex; flex-direction: column; overflow: hidden; background: #0f172a; border: 1px solid var(--border); box-shadow: 0 20px 40px rgba(0,0,0,0.5);">
          <!-- Modal Header -->
          <div style="display: flex; justify-content: space-between; align-items: center; padding: 16px 20px; border-bottom: 1px solid var(--border);">
            <div>
              <h2 style="font-size: 15px; font-weight: 700; color: var(--text-main); margin: 0;">Audit Event Details (${n(o.id)})</h2>
            </div>
            <button class="btn btn-ghost" style="padding: 4px 8px; font-size: 14px;" onclick="window.app.selectAuditEvent(null)">✕</button>
          </div>

          <!-- Modal Body -->
          <div style="padding: 20px; overflow-y: auto; display: flex; flex-direction: column; gap: 14px; font-size: 12px;">
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; background: rgba(0,0,0,0.25); padding: 12px; border-radius: var(--radius-sm);">
              <div><span style="color: var(--text-muted);">Timestamp:</span> <strong style="color: var(--text-main); font-family: var(--ff-mono); font-size: 11px;">${n(T)}</strong></div>
              <div><span style="color: var(--text-muted);">Status:</span> <strong style="color: var(--text-main);">${n(o.status.toUpperCase())}</strong></div>
              <div><span style="color: var(--text-muted);">Event Type:</span> <strong style="color: var(--text-main);">${n(o.event_type)}</strong></div>
              <div><span style="color: var(--text-muted);">Server:</span> <strong style="color: var(--cyan-400);">${n(o.server_id||"system")}</strong></div>
              <div><span style="color: var(--text-muted);">Capability:</span> <strong style="color: var(--text-main);">${n(o.capability_id||"-")}</strong></div>
              <div><span style="color: var(--text-muted);">Actor / Operator:</span> <strong style="color: var(--text-main);">${n(o.actor_id||o.operator_id||"anonymous")}</strong></div>
              <div><span style="color: var(--text-muted);">Trace ID:</span> <code style="color: var(--cyan-400);">${n(o.trace_id)}</code></div>
              <div><span style="color: var(--text-muted);">Request ID:</span> <code style="color: var(--cyan-400);">${n(o.request_id||"-")}</code></div>
              <div><span style="color: var(--text-muted);">Client IP:</span> <span style="color: var(--text-main);">${n(o.client_ip||"-")}</span></div>
              <div><span style="color: var(--text-muted);">Latency:</span> <span style="color: var(--amber-300);">${o.execution_latency_us?`${(o.execution_latency_us/1e3).toFixed(2)} ms`:"-"}</span></div>
            </div>

            ${o.error_message?`
              <div style="background: rgba(239, 68, 68, 0.1); border: 1px solid rgba(239, 68, 68, 0.3); border-radius: var(--radius-sm); padding: 10px 12px; color: var(--red-400);">
                <div style="font-weight: 700; margin-bottom: 2px;">Error (${n(o.error_code||"ERROR")}):</div>
                <div style="font-family: var(--ff-mono); font-size: 11px;">${n(o.error_message)}</div>
              </div>
            `:""}

            <!-- Sanitized Arguments -->
            <div>
              <div style="font-weight: 600; color: var(--text-main); margin-bottom: 4px;">Sanitized Arguments</div>
              <pre style="background: rgba(0,0,0,0.4); padding: 10px; border-radius: var(--radius-sm); border: 1px solid var(--border); font-family: var(--ff-mono); font-size: 11px; max-height: 140px; overflow: auto; margin: 0; color: #cbd5e1;">${n(JSON.stringify(o.sanitized_args||{},null,2))}</pre>
            </div>

            <!-- Sanitized Response -->
            ${o.sanitized_response?`
              <div>
                <div style="font-weight: 600; color: var(--text-main); margin-bottom: 4px;">Sanitized Response</div>
                <pre style="background: rgba(0,0,0,0.4); padding: 10px; border-radius: var(--radius-sm); border: 1px solid var(--border); font-family: var(--ff-mono); font-size: 11px; max-height: 140px; overflow: auto; margin: 0; color: #cbd5e1;">${n(JSON.stringify(o.sanitized_response,null,2))}</pre>
              </div>
            `:""}

            <!-- Cryptographic Hashes -->
            <div style="background: rgba(0,0,0,0.3); padding: 12px; border-radius: var(--radius-sm); border: 1px solid var(--border);">
              <div style="font-weight: 600; color: var(--text-main); margin-bottom: 6px;">Tamper-Evidence Cryptographic Hashes</div>
              <div style="margin-bottom: 6px;">
                <span style="color: var(--text-muted); font-size: 10.5px;">Previous Chain Hash (prev_hash):</span>
                <div style="font-family: var(--ff-mono); font-size: 10.5px; color: var(--text-dim); word-break: break-all;">${n(o.prev_hash)}</div>
              </div>
              <div>
                <span style="color: var(--text-muted); font-size: 10.5px;">Record Hash Signature (hash):</span>
                <div style="font-family: var(--ff-mono); font-size: 10.5px; color: var(--green-400); word-break: break-all;">${n(o.hash)}</div>
              </div>
            </div>
          </div>

          <!-- Modal Footer -->
          <div style="padding: 12px 20px; border-top: 1px solid var(--border); display: flex; justify-content: flex-end;">
            <button class="btn btn-primary" style="font-size: 12px;" onclick="window.app.selectAuditEvent(null)">Close</button>
          </div>
        </div>
      </div>
    `}return`
    <!-- Sub-header & Actions -->
    <div style="margin-bottom: 18px; display: flex; justify-content: space-between; align-items: center;">
      <div style="font-size: 12px; color: var(--text-dim);">
        Cryptographically tamper-evident, append-only execution log for SOC2 & ISO 27001 compliance.
      </div>
      <div style="display: flex; gap: 8px; align-items: center;">
        ${f}
        <a href="${m}" download class="btn btn-ghost" style="font-size: 11.5px; text-decoration: none;" title="Export current filtered view as CSV">\uD83D\uDCE5 Export CSV</a>
        <a href="${y}" download class="btn btn-ghost" style="font-size: 11.5px; text-decoration: none;" title="Export current filtered view as JSONL">\uD83D\uDCE5 Export JSONL</a>
        <button class="btn btn-primary" style="font-size: 11.5px;" onclick="window.app.refreshAuditEvents()">\uD83D\uDD04 Refresh</button>
      </div>
    </div>

    <!-- Stats summary cards -->
    <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 20px;">
      <div class="bento-card" style="padding: 14px; text-align: center;">
        <div style="font-size: 11px; color: var(--text-muted); text-transform: uppercase; font-weight: 600;">Total Events</div>
        <div style="font-size: 22px; font-weight: 800; color: var(--text-main); margin-top: 4px;">${r.total_events}</div>
      </div>
      <div class="bento-card" style="padding: 14px; text-align: center;">
        <div style="font-size: 11px; color: var(--text-muted); text-transform: uppercase; font-weight: 600;">Successful Calls</div>
        <div style="font-size: 22px; font-weight: 800; color: var(--green-400); margin-top: 4px;">${r.by_status.success}</div>
      </div>
      <div class="bento-card" style="padding: 14px; text-align: center;">
        <div style="font-size: 11px; color: var(--text-muted); text-transform: uppercase; font-weight: 600;">HITL Intercepts</div>
        <div style="font-size: 22px; font-weight: 800; color: var(--amber-300); margin-top: 4px;">${r.by_status.intercepted}</div>
      </div>
      <div class="bento-card" style="padding: 14px; text-align: center;">
        <div style="font-size: 11px; color: var(--text-muted); text-transform: uppercase; font-weight: 600;">Policy Denials</div>
        <div style="font-size: 22px; font-weight: 800; color: var(--red-400); margin-top: 4px;">${r.by_status.denied}</div>
      </div>
    </div>

    <!-- Search & Filter Toolbar -->
    ${S}

    <!-- Event Timeline List Header -->
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
      <h2 style="font-size: 14px; font-weight: 600; color: var(--text-main);">Sequential Audit Ledger (SHA-256 Hash Chained)</h2>
      <span style="font-size: 11.5px; color: var(--text-dim);">${t.length} events loaded on this page</span>
    </div>

    <!-- Event Rows -->
    <div>
      ${E}
    </div>

    <!-- Pagination Footer -->
    ${i>0?A:""}

    <!-- Modal Popup for Event Inspection -->
    ${x}
  `}function He(){let e=p.getState();if(e.configState.status!=="ready"){let x=e.configState.status==="error"?e.configState.error:"Loading configuration…";return`
    <section class="bento-card">
      <h2 class="stat-label">Configuration</h2>
      <p class="tool-pin-feedback" role="status">${n(x)}</p>
      <button type="button" class="btn btn-ghost" onclick="window.app.openTrustAccess()">Connect as trust administrator</button>
    </section>
  `}let t=e.activeProfile,r=t?e.config.profiles?.[t]:void 0,s=!!r,a=e.config.policy||{},i=r?.policy,o=s?i||{}:a,l=o.allow||[],c=o.deny||[],g=o.redact_keys||o.redactKeys||[],u=o.require_approval||o.requireApproval||[],v=l.length===0?`
    <div style="color: var(--text-dim); font-size: 12px;">${s?"No profile allow list (inherits global rules)":"No allow list (all non-denied operations permitted)"}</div>
  `:l.map((x,T)=>`
    <div style="display: flex; justify-content: space-between; align-items: center; background: var(--surface); padding: 8px 12px; border-radius: var(--radius-sm); border: 1px solid var(--border);">
      <span style="font-family: var(--ff-mono); font-size: 12px; color: var(--green-400);">✔ ${n(x)}</span>
      <button class="btn btn-ghost" style="padding: 2px 6px; font-size: 11px; color: var(--red-400);" onclick="window.app.removePolicyRule('allow', ${T})">✕</button>
    </div>
  `).join(""),h=c.length===0?`
    <div style="color: var(--text-dim); font-size: 12px;">${s?"No profile deny rules configured":"No deny rules configured"}</div>
  `:c.map((x,T)=>`
    <div style="display: flex; justify-content: space-between; align-items: center; background: var(--surface); padding: 8px 12px; border-radius: var(--radius-sm); border: 1px solid var(--border);">
      <span style="font-family: var(--ff-mono); font-size: 12px; color: var(--red-400);">✖ ${n(x)}</span>
      <button class="btn btn-ghost" style="padding: 2px 6px; font-size: 11px; color: var(--red-400);" onclick="window.app.removePolicyRule('deny', ${T})">✕</button>
    </div>
  `).join(""),d=u.length===0?`
    <div style="color: var(--text-dim); font-size: 12px;">${s?"No profile human-in-the-loop triggers configured":"No human-in-the-loop approval rules configured"}</div>
  `:u.map((x,T)=>`
    <div style="display: flex; justify-content: space-between; align-items: center; background: var(--surface); padding: 8px 12px; border-radius: var(--radius-sm); border: 1px solid var(--border);">
      <span style="font-family: var(--ff-mono); font-size: 12px; color: var(--amber-400);">${n(x)}</span>
      <button class="btn btn-ghost" style="padding: 2px 6px; font-size: 11px; color: var(--red-400);" onclick="window.app.removePolicyRule('requireApproval', ${T})">✕</button>
    </div>
  `).join(""),m=g.length===0?`
    <div style="color: var(--text-dim); font-size: 12px;">${s?"No profile key redaction patterns configured":"No key redaction patterns configured"}</div>
  `:g.map((x,T)=>`
    <span class="brand-badge" style="color: var(--amber-300); padding: 5px 10px; font-size: 11px; display: inline-flex; align-items: center; gap: 6px;">
      ${n(x)}
      <span style="cursor: pointer; color: var(--red-400); font-weight: bold;" onclick="window.app.removePolicyRule('redact', ${T})">✕</span>
    </span>
  `).join(""),y=s?`
    <div class="bento-card" style="margin-bottom: 16px; background: rgba(245, 158, 11, 0.05); border: 1px solid rgba(245, 158, 11, 0.3); display: flex; justify-content: space-between; align-items: center;">
      <div>
        <div style="font-size: 13px; font-weight: 700; color: var(--amber-400);">
          Policy for Profile: <code style="font-size: 13px; color: var(--text-main);">${n(t)}</code>
        </div>
        <div style="font-size: 11.5px; color: var(--text-muted); margin-top: 2px;">
          Rules defined here apply specifically when requests target this profile. Deny and approval rules are strictly additive with global rules.
        </div>
      </div>
      <button class="btn btn-ghost" style="font-size: 11px; padding: 4px 10px;" onclick="window.app.setActiveProfile(null)">Switch to Global Policy</button>
    </div>
  `:`
    <div style="margin-bottom: 16px; font-size: 12px; color: var(--text-dim);">
      Global security policy rules governing wildcard access control, human-in-the-loop triggers, and sensitive key masking. (Select an active profile in the top bar to edit per-profile rules).
    </div>
  `,f=Object.keys(e.config.mcpServers||{}),w=r?.servers||[],S=s?f.filter((x)=>!w.includes(x)):[],A=s?`
    <div class="bento-card" style="margin-bottom: 16px; border: 1px solid rgba(245, 158, 11, 0.2); background: rgba(0, 0, 0, 0.2);">
      <div class="stat-header" style="display: flex; justify-content: space-between; align-items: center;">
        <span class="stat-label" style="color: var(--amber-400);">Server Boundaries (${n(t)})</span>
        <span style="font-size: 11px; color: var(--text-dim);">${w.length} of ${f.length} servers active</span>
      </div>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-top: 10px;">
        <div style="background: var(--surface); padding: 10px; border-radius: var(--radius-sm); border: 1px solid var(--border);">
          <div style="font-size: 11px; font-weight: 600; color: var(--green-400); text-transform: uppercase; margin-bottom: 6px;">
            Included Servers (${w.length})
          </div>
          <div style="display: flex; flex-wrap: wrap; gap: 6px;">
            ${w.length>0?w.map((x)=>`
              <span class="brand-badge" style="color: var(--cyan-400); border-color: rgba(34, 211, 238, 0.25); background: rgba(34, 211, 238, 0.05);">
                ${n(x)}
              </span>
            `).join(""):'<span style="font-size: 11px; color: var(--text-dim);">No servers included</span>'}
          </div>
        </div>

        <div style="background: var(--surface); padding: 10px; border-radius: var(--radius-sm); border: 1px solid var(--border);">
          <div style="font-size: 11px; font-weight: 600; color: var(--amber-400); text-transform: uppercase; margin-bottom: 6px;">
            Excluded Servers (${S.length}) · Denied
          </div>
          <div style="display: flex; flex-wrap: wrap; gap: 6px; align-items: center;">
            ${S.length>0?S.map((x)=>`
              <span class="brand-badge" style="color: var(--text-muted); border-color: rgba(245, 158, 11, 0.2); background: rgba(245, 158, 11, 0.04); display: inline-flex; align-items: center; gap: 4px;">
                ${n(x)}
                <button style="background: none; border: none; color: var(--amber-400); font-size: 10px; cursor: pointer; padding: 0 2px;" title="Include in profile" onclick="window.app.toggleServerInProfile('${n(t)}', '${n(x)}', true)">+</button>
              </span>
            `).join(""):'<span style="font-size: 11px; color: var(--text-dim);">All servers included</span>'}
          </div>
        </div>
      </div>
    </div>
  `:"",E=s&&S.length>0?`
    <div style="border-top: 1px dashed var(--border); padding-top: 8px; margin-top: 8px;">
      <div style="font-size: 10.5px; color: var(--text-dim); text-transform: uppercase; font-weight: 600; margin-bottom: 6px;">
        Implicit Boundary Denials (${S.length})
      </div>
      <div style="display: flex; flex-direction: column; gap: 4px;">
        ${S.map((x)=>`
          <div style="display: flex; justify-content: space-between; align-items: center; background: rgba(245, 158, 11, 0.03); padding: 5px 8px; border-radius: var(--radius-xs); border: 1px dashed rgba(245, 158, 11, 0.2);">
            <span style="font-family: var(--ff-mono); font-size: 11px; color: var(--text-dim);">✖ ${n(x)}.*</span>
            <span style="font-size: 9.5px; color: var(--amber-400); font-family: var(--ff-mono);">server excluded</span>
          </div>
        `).join("")}
      </div>
    </div>
  `:"";return`
    ${y}

    ${A}

    <div class="bento-grid">
      ${!s?'<section id="tool-pins-panel" class="bento-card col-12"></section>':""}
      <!-- Allow Rules -->
      <div class="bento-card col-4">
        <div class="stat-header">
          <span class="stat-label" style="color: var(--green-400);">Allow List Patterns</span>
        </div>
        <div style="display: flex; flex-direction: column; gap: 8px; margin: 12px 0;">
          ${v}
        </div>
        <div style="display: flex; gap: 8px; margin-top: 14px;">
          <input type="text" class="form-input" id="policy-new-allow" placeholder="e.g. github.*, db.read_*" onkeydown="if(event.key==='Enter') window.app.submitPolicyRule('allow')">
          <button class="btn btn-ghost" onclick="window.app.submitPolicyRule('allow')">Add Allow</button>
        </div>
      </div>

      <!-- Deny Rules -->
      <div class="bento-card col-4">
        <div class="stat-header">
          <span class="stat-label" style="color: var(--red-400);">Deny List Patterns (Strict Precedence)</span>
        </div>
        <div style="display: flex; flex-direction: column; gap: 8px; margin: 12px 0;">
          ${h}
          ${E}
        </div>
        <div style="display: flex; gap: 8px; margin-top: 14px;">
          <input type="text" class="form-input" id="policy-new-deny" placeholder="e.g. *.drop_*, filesystem.write_*" onkeydown="if(event.key==='Enter') window.app.submitPolicyRule('deny')">
          <button class="btn btn-ghost" onclick="window.app.submitPolicyRule('deny')">Add Deny</button>
        </div>
      </div>

      <!-- Require Approval Rules -->
      <div class="bento-card col-4">
        <div class="stat-header">
          <span class="stat-label" style="color: var(--amber-400);">Human-in-the-Loop Triggers</span>
        </div>
        <div style="display: flex; flex-direction: column; gap: 8px; margin: 12px 0;">
          ${d}
        </div>
        <div style="display: flex; gap: 8px; margin-top: 14px;">
          <input type="text" class="form-input" id="policy-new-requireApproval" placeholder="e.g. docker.run*, db.write*" onkeydown="if(event.key==='Enter') window.app.submitPolicyRule('requireApproval')">
          <button class="btn btn-ghost" onclick="window.app.submitPolicyRule('requireApproval')">Add Approval</button>
        </div>
      </div>

      <!-- Key Redaction -->
      <div class="bento-card col-12">
        <div class="stat-header">
          <span class="stat-label" style="color: var(--amber-300);">Sensitive Key Redaction Patterns</span>
          <span style="font-size: 11px; color: var(--text-dim); margin-left: 8px;">Keys masked in logs and audit records</span>
        </div>
        <div style="display: flex; gap: 8px; flex-wrap: wrap; margin: 12px 0;">
          ${m}
        </div>
        <div style="display: flex; gap: 8px; margin-top: 14px; max-width: 420px;">
          <input type="text" class="form-input" id="policy-new-redact" placeholder="e.g. token, api_key, password, secret" onkeydown="if(event.key==='Enter') window.app.submitPolicyRule('redact')">
          <button class="btn btn-ghost" onclick="window.app.submitPolicyRule('redact')">Add Key</button>
        </div>
      </div>

      ${!s?ke(a.resultSanitization):""}
      ${!s?Se(a.webhook,e.config.rbac?.enabled===!0):""}

      <!-- Evaluation Sandbox Tester -->
      <div class="bento-card col-12">
        <div class="stat-header">
          <span class="stat-label">Policy Evaluation Sandbox</span>
          <span style="font-size: 11px; color: var(--text-dim); margin-left: 8px;">Live verification of capability access against active rules</span>
        </div>
        <div style="display: flex; gap: 12px; align-items: center; margin-top: 12px;">
          <input type="text" class="form-input" placeholder="Type capability identifier, e.g. github.create_issue or sqlite.drop_table" style="flex: 1;" oninput="window.app.testPolicySandbox(this.value)">
          <div id="policy-test-verdict" style="font-weight: 700; font-family: var(--ff-mono); font-size: 12.5px; padding: 7px 16px; border-radius: var(--radius-sm); background: var(--surface); border: 1px solid var(--border); color: var(--green-400);">
            ALLOWED
          </div>
        </div>
      </div>
    </div>
  `}var ft={missing:"Approval needed",matching:"Approved",changed:"Definition changed",unavailable:"Unavailable"},de="Load definitions for servers with tool pinning enabled.";function qe(e,t){let r=t?JSON.stringify(t.value,null,2):"No definition available";return`
    <div class="tool-pin-definition">
      <strong>${e}</strong>
      ${t?"<code>"+n(t.digest)+"</code>":""}
      <pre tabindex="0">${n(r)}</pre>
    </div>
  `}function yt(e,t,r){let s=e.tool&&e.current&&e.status!=="matching";return`
    <details class="tool-pin-review">
      <summary><code>${n(e.server)}${e.tool?" / "+n(e.tool):""}</code>
        <span class="tool-pin-status" data-status="${n(e.status)}">${ft[e.status]}</span>
      </summary>
      <div class="tool-pin-comparison">
        ${qe("Observed definition",e.current)}
        ${qe("Approved definition",e.approved)}
      </div>
      ${s?`<button type="button" class="btn btn-primary" data-approve-pin="${t}" ${r?"disabled":""}>Approve this definition</button>`:""}
    </details>
  `}function Oe(e){e.innerHTML=`
    <h2 class="stat-label">Tool definition pins</h2>
    <form class="trust-auth-form">
      <button class="btn btn-ghost" type="submit">Load definitions</button>
    </form>
    <p class="tool-pin-feedback" role="status" aria-live="polite">${de}</p>
    <div class="tool-pin-list"></div>
  `;let t=e.querySelector("form"),r=t.querySelector('button[type="submit"]'),s=e.querySelector('[role="status"]'),a=e.querySelector(".tool-pin-list"),i=new M,o={phase:"idle",pins:[],message:de},l=p.getState().auth.trustAdmin;function c(){let d=o.phase==="loading"||o.phase==="approving";if(d)e.setAttribute("aria-busy","true");else e.removeAttribute("aria-busy");r.disabled=d,s.textContent=o.message,a.innerHTML=o.pins.map((m,y)=>yt(m,y,d)).join("")}function g(d){o=d,c()}async function u(d){let m=i.next();g({phase:"loading",pins:d?o.pins:[],message:d?o.message:"Loading definitions…"});try{let y=await b.listToolPins();if(!i.isCurrent(m))return;let f=y.pins??[];if(y.error){g({phase:"error",pins:f,message:y.error});return}let w=d??(f.length?`${f.length} definitions and server statuses loaded.`:"No tool definitions are awaiting review.");g({phase:"ready",pins:f,message:w})}catch{if(!i.isCurrent(m))return;g({phase:"error",pins:[],message:"Could not reach Warmplane. Load definitions again when the daemon is available."})}}async function v(d){if(o.phase==="loading"||o.phase==="approving")return;let m=o.pins[d];if(!m?.tool||!m.current)return;let y=i.next(),f={server:m.server,tool:m.tool,digest:m.current.digest};g({phase:"approving",pins:o.pins,approvingIndex:d,message:"Saving approval…"});try{let w=await b.approveToolPin(f);if(!i.isCurrent(y))return;await u(w.error??"Definition approved.")}catch{if(!i.isCurrent(y))return;g({phase:"error",pins:o.pins,message:"Could not reach Warmplane. Load definitions again when the daemon is available."})}}let h=p.subscribe((d)=>{if(!e.isConnected){h();return}if(d.auth.trustAdmin===l)return;if(l=d.auth.trustAdmin,i.invalidate(),l)u();else g({phase:"idle",pins:[],message:de})});if(t.addEventListener("submit",(d)=>{if(d.preventDefault(),o.phase==="loading"||o.phase==="approving")return;u()}),a.addEventListener("click",(d)=>{if(!(d.target instanceof Element))return;let m=d.target.closest("[data-approve-pin]");if(!m)return;v(Number(m.dataset.approvePin))}),l)u()}function Fe(){return`
    <section id="reversibility-editor" data-alias-form-section="tool" style="margin-top:16px;padding:16px;border:1px solid var(--border);border-radius:var(--radius-md);background:var(--surface-hover);">
      <div style="display:flex;justify-content:space-between;gap:16px;align-items:flex-start;margin-bottom:12px;">
        <div>
          <h3 style="margin:0 0 4px;font-size:14px;">Execution reversibility</h3>
          <p class="text-dim" style="margin:0;font-size:11px;">Define how Warmplane handles this capability after it is called.</p>
        </div>
        <label for="reversibility-class" style="min-width:220px;font-size:11px;color:var(--text-dim);">Contract class
          <select class="form-input" id="reversibility-class" onchange="window.app.updateReversibilityEditor()" style="display:block;margin-top:4px;">
            <option value="">Not configured</option>
            <option value="delayable">Delayable · hold for cancellation</option>
            <option value="reversible">Reversible · restore prior state</option>
            <option value="compensable">Compensable · apply a compensating action</option>
            <option value="irreversible">Irreversible · explicitly no inverse</option>
          </select>
        </label>
      </div>
      <p id="reversibility-class-help" class="text-dim" style="font-size:11px;margin:0 0 12px;">No reversibility contract is currently configured.</p>

      <div data-reversibility-class="delayable" hidden>
        ${ce("hold-window-secs","Hold window (seconds)","Duration the call waits before dispatch; must be positive.")}
      </div>

      <div data-reversibility-class="compensable" hidden>
        ${ce("daily-limit","Daily limit","Maximum compensable calls in the rolling daily window; must be positive.")}
      </div>

      <div data-reversibility-class="reversible compensable" hidden>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin-bottom:14px;">
          ${ce("ttl-secs","Undo window (seconds)","Optional lifetime for the registered inverse; must be positive when set.")}
          ${De("inverse-capability","Inverse capability","Canonical capability used to reverse or compensate for the call.")}
        </div>
        ${pe("inverse-args","Inverse arguments template","JSON object supporting argument, result, and snapshot template references.",`{
  "id": "\${args.id}",
  "value": "\${snapshot}"
}`)}
        ${je("pre-snapshot","Capture pre-call state","Read state before the forward call. Its captured value can be used through ${snapshot} in the inverse arguments.")}
        ${je("pre-undo-check","Check for state drift before undo","Read current state immediately before undo; a mismatch blocks the inverse.")}
        <section style="padding:12px 0 0;border-top:1px solid var(--border);margin-top:12px;">
          <label style="display:flex;gap:8px;align-items:center;font-size:12px;color:var(--text-main);">
            <input type="checkbox" id="test-target-enabled" onchange="window.app.updateReversibilityEditor()">
            Enable isolated undo contract testing
          </label>
          <div data-optional-field="test-target" hidden style="margin-top:10px;">
            ${Be("test-target-server","Dedicated test server","Server used only for the isolated forward/snapshot/inverse test.")}
            ${pe("test-target-args","Fixed test arguments","JSON object sent to the forward call on the dedicated test server.",`{
  "id": "UNDO-TEST-1"
}`)}
          </div>
          <p class="text-dim" style="font-size:10px;margin:8px 0 0;">Contract testing requires a pre-call snapshot and a dedicated non-production server.</p>
        </section>
      </div>
      ${he()}
    </section>
  `}function ce(e,t,r){return`<label for="${e}" style="display:block;font-size:11px;color:var(--text-dim);margin-bottom:12px;">${t}
    <input class="form-input" id="${e}" type="number" min="1" step="1" style="display:block;margin-top:4px;">
    <span class="text-dim" style="display:block;margin-top:3px;font-size:10px;">${r}</span>
  </label>`}function Be(e,t,r){return`<label for="${e}" style="display:block;font-size:11px;color:var(--text-dim);margin-bottom:12px;">${t}
    <input class="form-input" id="${e}" type="text" style="display:block;margin-top:4px;">
    <span class="text-dim" style="display:block;margin-top:3px;font-size:10px;">${r}</span>
  </label>`}function ue(e,t,r=""){return`<div class="capability-autocomplete">
    <input class="form-input" id="${e}" type="text" role="combobox" aria-label="${t}" aria-autocomplete="list" aria-expanded="false" aria-controls="${e}-suggestions" autocomplete="off" placeholder="${r}">
    <div id="${e}-suggestions" role="listbox" aria-label="${t} suggestions" class="capability-suggestions" hidden></div>
  </div>`}function De(e,t,r){return`<div class="form-group">
    <label class="form-label" for="${e}">${t}</label>
    ${ue(e,t)}
    <span class="text-dim" style="font-size:10px;">${r}</span>
  </div>`}function pe(e,t,r,s){return`<label for="${e}" style="display:block;font-size:11px;color:var(--text-dim);margin:0 0 12px;">${t}
    <textarea class="form-input" id="${e}" rows="4" spellcheck="false" placeholder='${s}' style="display:block;margin-top:4px;width:100%;font-family:var(--ff-mono);font-size:11px;resize:vertical;"></textarea>
    <span class="text-dim" style="display:block;margin-top:3px;font-size:10px;">${r} Must be a JSON object.</span>
  </label>`}function je(e,t,r){let s=e;return`<section style="padding:12px 0 0;border-top:1px solid var(--border);margin-top:12px;">
    <label style="display:flex;gap:8px;align-items:center;font-size:12px;color:var(--text-main);">
      <input type="checkbox" id="${e}-enabled" onchange="window.app.updateReversibilityEditor()"> ${t}
    </label>
    <div data-optional-field="${e}" hidden style="margin-top:10px;">
      ${De(`${s}-capability`,"Read capability","Canonical read capability to invoke.")}
      ${pe(`${s}-args`,"Read arguments template",r,`{
  "id": "\${args.id}"
}`)}
      ${Be(`${s}-capture-json-path`,"Captured JSONPath (optional)","Optional JSONPath to select the value to snapshot or hash.")}
    </div>
  </section>`}var Ne=[{kind:"tool",label:"Tool",color:"cyan-400",key:"capabilityAliases"},{kind:"resource",label:"Resource",color:"green-400",key:"resourceAliases"},{kind:"prompt",label:"Prompt",color:"amber-300",key:"promptAliases"}];function se(e,t){let r=Ne.find((a)=>a.kind===e),s=r&&p.getState().config[r.key];return s&&Object.hasOwn(s,t)?s[t]:void 0}function Ue(e){let{config:t,configPath:r}=p.getState(),s=Ne.flatMap(({kind:a,label:i,color:o,key:l})=>Object.entries(t[l]||{}).map(([c,g])=>{let u=typeof g==="object"?g:void 0,v=a==="tool"?u?.reversibility:void 0,h=e.get(c),d=h?.status==="running"||h?.savedAlias===JSON.stringify(g)?h:void 0,m=d?.status==="running",y=d?.status==="failed",f=`data-alias-kind="${a}" data-alias-name="${n(c)}"`;return`
        <div class="feed-row alias-row">
          <span style="color:var(--${o});">${i}</span>
          <div class="alias-row-name">
            <strong>${n(c)}</strong>
            ${v?`<span class="brand-badge">${n(v.class)}</span>`:""}
            ${u?.passthrough?'<span class="brand-badge">Passthrough</span>':""}
          </div>
          <div class="alias-row-target">
            <div>${n(u?.target??g)}</div>
            ${u?.summary?`<div class="text-dim">${n(u.summary)}</div>`:""}
          </div>
          <div class="alias-row-actions">
            <button type="button" class="btn btn-ghost" data-alias-action="edit" ${f}>Edit</button>
            ${v?.testTarget?`<button type="button" class="btn btn-ghost" data-alias-action="test" ${f} aria-disabled="${m}">${m?"Testing…":"Test saved contract"}</button>`:""}
            <button type="button" class="btn btn-ghost" data-alias-action="delete" ${f} aria-label="Delete ${n(c)}">Delete</button>
          </div>
          ${v?.testTarget?`<div role="status" class="alias-test-status${y?" alias-test-failed":""}">${n(d?.message)}</div>`:""}
        </div>`}));if(!s.length)return`<div class="bento-card text-dim">No aliases configured in ${n(r)}. Use the form above to add one.</div>`;return`<div class="alias-list">${s.join("")}</div>`}function Je(){return`
    <!-- Sub-header -->
    <div style="margin-bottom: 16px; font-size: 12px; color: var(--text-dim);">
      Shorten capability IDs and supply custom descriptions to prune prompt tokens. Enable <b>Native Passthrough</b> for tools to expose them directly in <code style="color: var(--amber-300);">tools/list</code> with their native schema.
    </div>

    <!-- Quick Add / Edit Form -->
    <form id="alias-form" class="bento-card" novalidate style="margin-bottom: 20px; overflow: visible;">
      <div class="stat-header" style="margin-bottom: 12px; display: flex; justify-content: space-between; align-items: center;">
        <span class="stat-label" id="alias-form-title">Create New Alias</span>
        <button type="button" id="alias-cancel-btn" class="btn btn-ghost" style="padding: 2px 8px; font-size: 11px; color: var(--text-dim);" onclick="window.app.resetAliasForm()">Cancel</button>
      </div>
      <div class="alias-form-fields">
        <label for="alias-kind">Alias kind
        <select class="form-input" id="alias-kind" onchange="window.app.updateAliasKind(this.value)">
          <option value="tool">Tool / Capability</option>
          <option value="resource">Resource</option>
          <option value="prompt">Prompt</option>
        </select>
        </label>
        <label for="alias-name">Public alias
        <input type="text" class="form-input" id="alias-name" placeholder="e.g. search">
        </label>
        <div>
          <label for="alias-target">Canonical target</label>
          ${ue("alias-target","Canonical target","e.g. semble.search")}
        </div>
      </div>
      <div style="display: grid; grid-template-columns: 1fr auto; gap: 12px; align-items: center;">
        <input type="text" class="form-input" id="alias-summary" aria-label="Alias summary" placeholder="Optional custom description / prompt instruction (e.g. Fast hybrid code search)" style="font-size: 12px;">
        <label id="alias-passthrough-container" style="display: flex; align-items: center; gap: 6px; font-size: 12px; color: var(--text-main); cursor: pointer; user-select: none; white-space: nowrap;">
          <input type="checkbox" id="alias-passthrough" style="accent-color: var(--amber-400); cursor: pointer;">
          <span>Native Passthrough Tool</span>
        </label>
      </div>
      ${Fe()}
      <div id="alias-form-error" role="alert" aria-live="polite" hidden style="margin-top:12px;padding:10px 12px;border:1px solid rgba(248,113,113,.35);border-radius:var(--radius-sm);background:rgba(248,113,113,.1);color:var(--red-400);font-size:12px;"></div>
      <button type="submit" id="alias-save-btn" class="btn btn-primary" style="margin-top:12px;">Save</button>
    </form>
    <div id="alias-list"></div>
  `}function ge(e){return document.getElementById(e.getAttribute("aria-controls")||"")}function O(e){let t=ge(e);if(t)t.hidden=!0;e.setAttribute("aria-expanded","false"),e.removeAttribute("aria-activedescendant")}function Ke(e){O(e);let t=ge(e),r=e.value.trim().toLowerCase();if(!t||r.length<2)return;let s=p.getState().capabilities.filter((a)=>[a.id,a.summary,a.description,a.server].some((i)=>i?.toLowerCase().includes(r))).slice(0,8);if(!s.length)return;t.innerHTML=s.map((a,i)=>`
    <div id="${e.id}-option-${i}" role="option" aria-selected="false"
         data-capability-id="${n(a.id)}" class="capability-option">
      <span><strong>${n(a.id)}</strong>
        <small>${n(a.summary||a.description||"")}</small></span>
      <span class="capability-option-server">${n(a.server||"local")}</span>
    </div>`).join(""),t.hidden=!1,e.setAttribute("aria-expanded","true")}function Ge(e,t){e.value=t.dataset.capabilityId??e.value,O(e),e.dispatchEvent(new Event("change",{bubbles:!0}))}function Ve(e){let t=(r)=>r instanceof HTMLInputElement&&r.getAttribute("role")==="combobox"?r:null;for(let r of["input","focusin","focusout"])e.addEventListener(r,(s)=>{let a=t(s.target);if(!a)return;if(r==="focusout")O(a);else Ke(a)});e.addEventListener("mousedown",(r)=>{if(r.target instanceof Element&&r.target.closest("[data-capability-id]"))r.preventDefault()}),e.addEventListener("click",(r)=>{if(!(r.target instanceof Element))return;let s=r.target.closest("[data-capability-id]"),a=t(s?.parentElement?.previousElementSibling??null);if(s&&a)Ge(a,s)}),e.addEventListener("keydown",(r)=>{let s=t(r.target);if(!s||r.isComposing)return;let a=ge(s);if(!a)return;let i=r.key==="ArrowDown"||r.key==="ArrowUp";if(i&&a.hidden)Ke(s);if(a.hidden)return;let o=s.getAttribute("aria-activedescendant"),l=[...a.querySelectorAll('[role="option"]')],c=l.findIndex((g)=>g.id===o);if(i&&l.length){r.preventDefault();let g=r.key==="ArrowDown"?(c+1)%l.length:c<=0?l.length-1:c-1;l[c]?.setAttribute("aria-selected","false"),l[g].setAttribute("aria-selected","true"),s.setAttribute("aria-activedescendant",l[g].id),l[g].scrollIntoView({block:"nearest"})}else if(r.key==="Enter"){if(r.preventDefault(),c>=0)Ge(s,l[c])}else if(r.key==="Escape")r.preventDefault(),O(s);else if(r.key==="Tab")O(s)})}function We(){let e=p.getState(),t=e.config,r=t.profiles||{},s=Object.entries(r),a=t.mcpServers||{},i=e.activeProfile,o="";if(s.length===0)o=`
      <div style="padding: 40px; text-align: center; color: var(--text-dim); background: var(--surface-card); border-radius: var(--radius-md); border: 1px dashed var(--border);">
        <div style="font-size: 15px; color: var(--text-main); font-weight: 600; margin-bottom: 8px;">No Profiles Configured</div>
        <p style="font-size: 12px; margin-bottom: 20px; max-width: 480px; margin-left: auto; margin-right: auto;">
          Profiles allow Warmplane to serve task-specific server subsets (e.g. <code>coding</code>, <code>support</code>, <code>data</code>) from one running daemon process.
        </p>
        <button class="btn btn-primary" onclick="window.app.openAddProfileModal()">+ Create First Profile</button>
      </div>
    `;else o=s.map(([l,c])=>{let g=i===l,u=c.servers.map((w)=>`<span class="brand-badge" style="${a[w]?"color: var(--cyan-400); border-color: rgba(34, 211, 238, 0.25); background: rgba(34, 211, 238, 0.05);":"color: var(--red-400); border-color: rgba(248, 113, 113, 0.3); background: rgba(248, 113, 113, 0.05);"}">${n(w)}</span>`).join(" "),v=(e.capabilities||[]).filter((w)=>c.servers.includes(w.server)).length,h=!!c.policy,d=c.policy?.allow?.length||0,m=c.policy?.deny?.length||0,y=(c.policy?.require_approval||c.policy?.requireApproval||[]).length,f=(c.policy?.redact_keys||c.policy?.redactKeys||[]).length;return`
        <div class="bento-card" style="margin-bottom: 14px; border-left: ${g?"3px solid var(--amber-400)":"1px solid var(--border)"};">
          <div style="display: flex; justify-content: space-between; align-items: flex-start;">
            <div>
              <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 6px;">
                <span style="font-size: 16px; font-weight: 700; color: var(--text-main); font-family: var(--ff-mono);">${n(l)}</span>
                ${g?'<span class="brand-badge" style="color: var(--amber-400); border-color: rgba(245, 158, 11, 0.4); background: rgba(245, 158, 11, 0.1);">ACTIVE IN UI</span>':""}
                <span class="brand-badge">${c.servers.length} server${c.servers.length===1?"":"s"}</span>
                <span class="brand-badge" style="color: var(--text-dim);">${v} capabilities</span>
                ${h?'<span class="brand-badge" style="color: var(--green-400); border-color: rgba(34, 197, 94, 0.3); background: rgba(34, 197, 94, 0.08);">CUSTOM POLICY</span>':""}
              </div>
              <div style="font-size: 12px; color: var(--text-muted); margin-bottom: 10px;">
                ${n(c.description||"No description provided")}
              </div>
              <div style="display: flex; flex-wrap: wrap; gap: 6px; align-items: center; margin-bottom: ${h?"8px":"0"};">
                <span style="font-size: 11px; color: var(--text-dim); font-weight: 600; text-transform: uppercase;">Servers:</span>
                ${u||'<span style="font-size: 11px; color: var(--text-dim);">None</span>'}
              </div>
              ${h?`
                <div style="display: flex; flex-wrap: wrap; gap: 6px; align-items: center; font-size: 11px;">
                  <span style="color: var(--text-dim); font-weight: 600; text-transform: uppercase;">Policy Overlay:</span>
                  ${d>0?`<span class="brand-badge" style="color: var(--green-400);">Allow: ${d}</span>`:""}
                  ${m>0?`<span class="brand-badge" style="color: var(--red-400);">Deny: ${m}</span>`:""}
                  ${y>0?`<span class="brand-badge" style="color: var(--amber-400);">HITL: ${y}</span>`:""}
                  ${f>0?`<span class="brand-badge" style="color: var(--text-muted);">Redact: ${f}</span>`:""}
                  ${d===0&&m===0&&y===0&&f===0?'<span style="color: var(--text-dim);">Configured</span>':""}
                </div>
              `:""}
            </div>
            
            <div style="display: flex; gap: 8px; align-items: center;">
              ${g?`
                <button class="btn btn-ghost" style="padding: 4px 10px; font-size: 11.5px;" onclick="window.app.setActiveProfile(null)">
                  Deselect
                </button>
              `:`
                <button class="btn btn-primary" style="padding: 4px 10px; font-size: 11.5px;" onclick="window.app.setActiveProfile('${n(l)}')">
                  Activate in UI
                </button>
              `}
              <button class="btn btn-ghost" style="padding: 4px 10px; font-size: 11.5px;" onclick="window.app.openEditProfileModal('${n(l)}')">
                Edit
              </button>
              <button class="btn btn-danger" style="padding: 4px 10px; font-size: 11.5px;" onclick="window.app.deleteProfile('${n(l)}')">
                Remove
              </button>
            </div>
          </div>
        </div>
      `}).join("");return`
    <!-- Sub-header & Actions -->
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
      <div style="font-size: 12px; color: var(--text-dim);">
        Define named subsets of servers for task-specific agent interactions, dynamic per-request switching, and scoped ETag caching.
      </div>
      <div style="display: flex; gap: 8px;">
        <button class="btn btn-primary" onclick="window.app.openAddProfileModal()">+ Create Profile</button>
      </div>
    </div>

    <p style="margin-bottom: 18px; font-size: 12px; color: var(--text-muted); line-height: 1.5;">
      HTTP clients can select profiles dynamically using the <code style="color: var(--amber-400);">X-Warmplane-Profile: &lt;name&gt;</code> header or <code style="color: var(--amber-400);">?profile=&lt;name&gt;</code> query parameter. Stdio clients can pass <code style="color: var(--amber-400);">--profile &lt;name&gt;</code>.
    </p>

    ${o}
  `}function Qe(){let e=p.getState(),t=e.secrets||[],r=e.config.mcpServers||{},s=[];for(let[u,v]of Object.entries(r)){let h=W(u,v.command,v.args);if(h){let d=Object.keys(v.env||{});for(let m of h.envFields)if(m.required&&!d.includes(m.key))s.push({server:u,key:m.key,uri:"(Not Configured)",is_vault:!1,exists:!1,backend:"Required Variable",display:`Required by ${h.name} template (${m.label})`,is_unconfigured_requirement:!0})}}let a=[...t,...s],i=a.length,o=a.filter((u)=>u.is_vault&&u.exists!==!1).length,l=a.filter((u)=>u.exists===!1).length,c=a.filter((u)=>!u.is_vault&&u.exists!==!1).length,g=a.length===0?`
    <div style="padding: 32px; text-align: center; color: var(--text-dim);">
      No environment variables or secrets configured in active servers.
    </div>
  `:a.map((u)=>{let v='<span class="brand-badge" style="color: var(--red-400); border-color: rgba(248, 113, 113, 0.4); background: rgba(248, 113, 113, 0.1);">Plaintext (Unsecured)</span>',h=u.exists===!1;if(u.is_unconfigured_requirement)v='<span class="brand-badge" style="color: var(--red-400); border-color: rgba(248, 113, 113, 0.4); background: rgba(248, 113, 113, 0.1);">Not Configured (Required)</span>';else if(h)v=`<span class="brand-badge" style="color: var(--amber-300); border-color: rgba(245, 158, 11, 0.4); background: rgba(245, 158, 11, 0.1);">Missing from ${n(u.backend)}</span>`;else if(u.is_vault)v=`<span class="brand-badge" style="color: var(--green-400); border-color: rgba(52, 211, 153, 0.3); background: rgba(52, 211, 153, 0.1);">${n(u.backend)}</span>`;return`
      <div style="display: grid; grid-template-columns: 140px 180px 1fr 180px auto; padding: 10px 16px; border-bottom: 1px solid var(--border-subtle); align-items: center; font-size: 12px;">
        <span style="font-weight: 700; color: var(--text-main);">${n(u.server)}</span>
        <span style="font-family: var(--ff-mono); color: ${h?"var(--amber-300)":"var(--amber-300)"};">${n(u.key)}</span>
        <span style="font-family: var(--ff-mono); font-size: 11px; color: ${h?"var(--red-400)":"var(--text-muted)"}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${n(u.display)}</span>
        <div>${v}</div>
        <div style="display: flex; gap: 6px; justify-content: flex-end;">
          ${u.is_unconfigured_requirement?`
            <button class="btn btn-primary" style="padding: 2px 8px; font-size: 11px;" onclick="window.app.quickVaultEnv('${n(u.server)}', '${n(u.key)}')">Configure in Keychain</button>
          `:h?`
            <button class="btn btn-primary" style="padding: 2px 8px; font-size: 11px;" onclick="window.app.quickVaultEnv('${n(u.server)}', '${n(u.key)}')">Re-add Key</button>
            <button class="btn btn-ghost" style="padding: 2px 8px; font-size: 11px; color: var(--red-400);" onclick="window.app.removeSecretFromConfig('${n(u.server)}', '${n(u.key)}')">Remove from Config</button>
          `:!u.is_vault?`
            <button class="btn btn-primary" style="padding: 2px 8px; font-size: 11px;" onclick="window.app.quickVaultEnv('${n(u.server)}', '${n(u.key)}')">Move to Keychain</button>
          `:`
            <button class="btn btn-ghost" style="padding: 2px 8px; font-size: 11px; color: var(--red-400);" onclick="window.app.deleteVaultSecret('${n(u.key)}', '${n(u.server)}')">Delete Key</button>
          `}
        </div>
      </div>
    `}).join("");return`
    <div style="margin-bottom: 16px; font-size: 12px; color: var(--text-dim);">
      Manage native OS Keychain credentials (macOS Keychain, Linux Secret Service, 1Password). Secrets are injected directly in-memory at process launch and never saved to disk in plaintext.
    </div>

    <!-- Stat Header Cards -->
    <div class="bento-grid" style="margin-bottom: 20px;">
      <div class="bento-card col-4">
        <div class="stat-label">Total Required &amp; Configured</div>
        <div class="stat-value" style="color: var(--cyan-400);">${i}</div>
        <div class="stat-sub">Across all configured MCP servers</div>
      </div>
      <div class="bento-card col-4">
        <div class="stat-label">Secured via Vault / Keychain</div>
        <div class="stat-value" style="color: var(--green-400);">${o}</div>
        <div class="stat-sub">Zero-disk plaintext exposure</div>
      </div>
      <div class="bento-card col-4">
        <div class="stat-label">Missing or Unsecured</div>
        <div class="stat-value" style="color: ${l+c>0?"var(--red-400)":"var(--green-400)"};">${l+c}</div>
        <div class="stat-sub">${l>0?`${l} missing required key(s)`:c>0?"Recommend migrating to Keychain":"All credentials protected"}</div>
      </div>
    </div>

    <!-- Action Drawer / Store New Secret -->
    <div class="bento-card" style="margin-bottom: 20px; padding: 14px 18px; border-color: rgba(59, 130, 246, 0.3);">
      <div style="font-size: 13.5px; font-weight: 700; color: var(--text-main); margin-bottom: 10px;">
        Store New Secret in OS Keychain
      </div>
      <div style="display: grid; grid-template-columns: 200px 1fr 140px auto; gap: 10px; align-items: center;">
        <input type="text" class="form-input" id="vault-new-key" placeholder="Key identifier, e.g. github_token" style="font-size: 12px;">
        <input type="password" class="form-input" id="vault-new-val" placeholder="Secret value (will be written to OS Keychain)" style="font-size: 12px;">
        <input type="text" class="form-input" id="vault-new-service" placeholder="Service (warmplane)" value="warmplane" style="font-size: 12px;">
        <button class="btn btn-primary" onclick="window.app.saveNewVaultSecret()">Save to Keychain</button>
      </div>
    </div>

    <!-- Secrets Ledger Table -->
    <div style="background: var(--surface-card); border: 1px solid var(--border); border-radius: var(--radius-md); overflow: hidden;">
      <div style="display: grid; grid-template-columns: 140px 180px 1fr 180px auto; padding: 8px 16px; background: var(--surface-hover); border-bottom: 1px solid var(--border); color: var(--text-muted); font-size: 11px; font-weight: 600;">
        <span>SERVER</span>
        <span>VARIABLE KEY</span>
        <span>VALUE / URI SCHEME</span>
        <span>SECURITY STATUS</span>
        <span style="text-align: right;">ACTION</span>
      </div>
      <div id="secrets-table-rows">
        ${g}
      </div>
    </div>
  `}var bt={"trust-access":"modal-trust-access","server-editor":"modal-add-server",templates:"modal-templates","configure-template":"modal-configure-template","profile-editor":"modal-add-profile","client-attach":"modal-client-attach","server-diagnostics":"modal-server-diagnostics","import-ecosystem":"modal-import","task-inspector":"modal-task-inspector"};function ht(e,t){if(!e.editable)return e.address;return`Auto-Restart: ${t?.resilience?.autoRestart!==!1?"ENABLED":"DISABLED"}`}class Ye{taskGate=new M;approvalGate=new M;configGate=new M;undoGate=new M;modalGate=new M;savingTrustPolicy=!1;backgroundRefreshDepth=0;pendingBackgroundRender=!1;async init(){let e=window.location.port?`:${window.location.port}`:"",t=document.getElementById("daemon-port-label");if(t)t.textContent=`Daemon ${e}`;await this.refreshData(),this.initSSE(),this.bindUndoFeedActions(),this.bindApprovalActions(),this.bindBackgroundRenderFlush(),window.addEventListener("keydown",(r)=>{if(r.key==="Escape"&&p.getState().activeModal.kind!=="none")this.closeModals()}),this.render(),p.subscribe(()=>{if(this.backgroundRefreshDepth>0&&this.isEditingMainForm()){this.pendingBackgroundRender=!0;return}this.pendingBackgroundRender=!1,this.render()}),window.setInterval(()=>{if(p.getState().activeTab==="undo")this.render()},1e3)}readAuthState(){return{trustAdmin:b.hasTrustToken(),approvalOperator:b.hasApprovalToken()}}isEditingMainForm(){let e=document.getElementById("app-main"),t=document.activeElement;if(!e||!(t instanceof HTMLElement)||!e.contains(t))return!1;return t.matches('input, textarea, select, [contenteditable="true"]')}bindBackgroundRenderFlush(){document.getElementById("app-main")?.addEventListener("focusout",()=>{if(!this.pendingBackgroundRender)return;queueMicrotask(()=>{if(this.pendingBackgroundRender&&!this.isEditingMainForm())this.pendingBackgroundRender=!1,this.render()})})}async runBackgroundRefresh(e){this.backgroundRefreshDepth++;try{await e()}finally{this.backgroundRefreshDepth--}}auditSearchTimeout=null;bindUndoFeedActions(){let e=document.getElementById("app-main");if(!e)return;e.addEventListener("click",(t)=>{let r=t.target;if(!(r instanceof Element))return;let s=r.closest("[data-undo-action], [data-playground-action]");if(!s||!e.contains(s))return;if(s.dataset.playgroundAction==="test-undo"&&s.dataset.undoAlias){this.testUndoContract(s.dataset.undoAlias);return}let a=s.dataset.undoAction,i=s.dataset.undoTarget;if(a==="previous"||a==="next"){let o=p.getState();if(!o.undoLoading)this.refreshUndo(Math.max(0,o.undoOffset+(a==="next"?50:-50)))}else if(a==="refresh")this.refreshUndo();else if(a==="cancel-task"&&i)this.cancelHeldTask(i);else if(a==="rollback"&&i)this.rollbackWorkItem(i);else if(a==="execute"&&i)this.executeUndo(i)})}bindApprovalActions(){let e=document.getElementById("app-main");e?.addEventListener("submit",(t)=>{if(!(t.target instanceof HTMLFormElement)||t.target.id!=="approval-auth-form")return;t.preventDefault();let r=t.target.querySelector("#approval-operator-token");if(r?.value.trim())this.configGate.invalidate(),b.setApprovalToken(r.value.trim()),r.value="",p.setState({auth:this.readAuthState(),approvals:[],tasks:[],approvalError:null,taskError:null}),this.refreshData();else Promise.all([this.refreshApprovals(),this.refreshTasks()])}),e?.addEventListener("click",(t)=>{if(!(t.target instanceof Element))return;let r=t.target.closest("[data-approval-target]"),s=r?.dataset.approvalTarget;if(!s)return;if(r.dataset.approvalChoice==="approve")this.submitApproval(s);if(r.dataset.approvalChoice==="reject")this.promptReject(s)})}async refreshData(){try{let e=p.getState(),t=this.configGate.current(),r=e.auditFilters,s=e.activeProfile||void 0,[a,i,o,l,c,g,u,v,h]=await Promise.all([b.getConfig(),b.listCapabilities(s),b.listResources(s),b.listPrompts(s),b.getCatalogEvents(),b.listAuditEvents({server_id:r.serverId!=="all"?r.serverId:void 0,event_type:r.eventType!=="all"?r.eventType:void 0,status:r.status!=="all"?r.status:void 0,search:r.search.trim()?r.search.trim():void 0,limit:r.limit,offset:r.offset}),b.getAuditStats(),b.getClients().catch(()=>({ok:!1,clients:[]})),b.getSecrets().catch(()=>({ok:!1,secrets:[],keychain_service:"warmplane"})),this.refreshApprovals(),this.refreshTasks()]);if(!this.configGate.isCurrent(t)||e.activeProfile!==p.getState().activeProfile)return;let d=p.getState(),m={};if(v&&v.ok&&Array.isArray(v.clients))m.clients=v.clients;if(h&&h.ok&&Array.isArray(h.secrets))m.secrets=h.secrets;if(a.ok)m.configState=ee(a.config),m.configPath=a.config_path,m.config=a.config,m.serverStatuses=a.server_statuses||{},m.circuitBreakers=a.circuit_breakers||[],m.metrics={totalCatalogRequests:a.metrics?.total_catalog_requests||0,totalEtagHits:a.metrics?.total_etag_hits||0,totalToolCalls:a.metrics?.total_tool_calls||0,totalToolDurationUs:a.metrics?.total_tool_duration_us||0};else m.configState=Q(q(a,"Configuration could not be loaded."));if(i&&Array.isArray(i.capabilities)){let y=d.selectedCapabilityId,f=i.capabilities.some((w)=>w.id===y);m.capabilities=i.capabilities,m.capabilitiesHiddenByPolicy=i.hidden_by_policy||0,m.selectedCapabilityId=f?y:i.capabilities.length>0?i.capabilities[0].id:null}if(o&&Array.isArray(o.resources)){let y=d.selectedResourceId,f=o.resources.some((w)=>w.uri===y||w.id===y);m.resources=o.resources,m.resourcesHiddenByPolicy=o.hidden_by_policy||0,m.selectedResourceId=f?y:o.resources.length>0?o.resources[0].uri||o.resources[0].id||null:null}if(l&&Array.isArray(l.prompts)){let y=d.selectedPromptId,f=l.prompts.some((w)=>w.name===y||w.id===y);m.prompts=l.prompts,m.promptsHiddenByPolicy=l.hidden_by_policy||0,m.selectedPromptId=f?y:l.prompts.length>0?l.prompts[0].name||l.prompts[0].id||null:null}if(c&&Array.isArray(c.events))m.catalogEvents=c.events;if(g&&Array.isArray(g.events))m.auditEvents=g.events,m.auditTotal=g.total??g.events.length;if(u&&u.ok)m.auditStats=u;p.setState(m),await this.refreshUndo()}catch(e){console.error("Failed to fetch daemon state:",e)}}async refreshAuditEvents(){try{let t=p.getState().auditFilters,[r,s]=await Promise.all([b.listAuditEvents({server_id:t.serverId!=="all"?t.serverId:void 0,event_type:t.eventType!=="all"?t.eventType:void 0,status:t.status!=="all"?t.status:void 0,search:t.search.trim()?t.search.trim():void 0,limit:t.limit,offset:t.offset}),b.getAuditStats()]);if(r&&Array.isArray(r.events))p.setState({auditEvents:r.events,auditTotal:r.total??r.events.length});if(s&&s.ok)p.setState({auditStats:s})}catch(e){console.error("Failed to refresh audit events:",e)}}handleAuditSearchInput(e){let r={...p.getState().auditFilters,search:e,offset:0};p.setState({auditFilters:r}),clearTimeout(this.auditSearchTimeout),this.auditSearchTimeout=setTimeout(()=>{this.refreshAuditEvents()},250)}handleAuditStatusFilter(e){let t=p.getState();p.setState({auditFilters:{...t.auditFilters,status:e,offset:0}}),this.refreshAuditEvents()}handleAuditEventTypeFilter(e){let t=p.getState();p.setState({auditFilters:{...t.auditFilters,eventType:e,offset:0}}),this.refreshAuditEvents()}handleAuditServerFilter(e){let t=p.getState();p.setState({auditFilters:{...t.auditFilters,serverId:e,offset:0}}),this.refreshAuditEvents()}handleAuditPageSize(e){let t=parseInt(e,10)||25,r=p.getState();p.setState({auditFilters:{...r.auditFilters,limit:t,offset:0}}),this.refreshAuditEvents()}clearAuditFilters(){let e=p.getState();p.setState({auditFilters:{search:"",status:"all",eventType:"all",serverId:"all",limit:e.auditFilters.limit||25,offset:0}}),this.refreshAuditEvents()}auditPrevPage(){let e=p.getState(),{limit:t,offset:r}=e.auditFilters,s=Math.max(0,r-t);if(s!==r)p.setState({auditFilters:{...e.auditFilters,offset:s}}),this.refreshAuditEvents()}auditNextPage(){let e=p.getState(),{limit:t,offset:r}=e.auditFilters,s=e.auditTotal;if(r+t<s)p.setState({auditFilters:{...e.auditFilters,offset:r+t}}),this.refreshAuditEvents()}auditGoToPage(e){let t=p.getState(),{limit:r}=t.auditFilters,s=Math.max(0,(e-1)*r);p.setState({auditFilters:{...t.auditFilters,offset:s}}),this.refreshAuditEvents()}selectAuditEvent(e){if(!e){this.closeModals();return}let r=p.getState().auditEvents.find((s)=>s.id===e)||null;if(r)this.openModal({kind:"audit-event",event:r});else this.closeModals()}async verifyAuditChain(){try{let e=await b.verifyAuditChain();if(e&&e.report)p.setState({auditVerification:e.report})}catch(e){console.error("Failed to verify audit chain:",e)}}async refreshCollection(e,t,r){try{let s=t(await e());if(s)p.setState(s)}catch(s){console.error(r,s)}}async refreshApprovals(){let e=this.approvalGate.next(),t="Could not load approval tickets.",r=await b.listApprovals().catch(()=>({ok:!1,approvals:[],error:"Could not load approval tickets."}));if(this.approvalGate.isCurrent(e))p.setState({approvals:r.approvals??[],approvalError:r.ok?null:q(r,"Could not load approval tickets.")})}openTrustAccess(){let e=document.querySelector("#trust-access-token"),t=document.querySelector("#trust-disconnect"),r=document.getElementById("trust-access-status");if(t)t.hidden=!b.hasTrustToken();if(r)r.textContent=b.hasTrustToken()?"Connected for this tab.":"Use a trust administrator credential to load and edit protected configuration.";if(e)e.value="";this.openModal({kind:"trust-access",submitting:!1}),e?.focus()}async connectTrustAdministrator(e){e.preventDefault();let t=p.getState().activeModal;if(t.kind==="trust-access"&&t.submitting)return;let r=e.currentTarget,s=r.querySelector("#trust-access-token"),a=r.querySelector("#trust-access-status"),i=r.querySelector("button[type=submit]"),o=s.value.trim();if(!o||i.disabled)return;p.setState({activeModal:{kind:"trust-access",submitting:!0}}),i.disabled=!0,s.readOnly=!0,a.textContent="Checking administrator access…";try{let l=await b.listToolPins(o);if(l.error){a.textContent=l.error;return}s.value="",await this.setTrustAccess(o)}catch{a.textContent="Could not verify administrator access. Check the daemon connection."}finally{if(i.disabled=!1,s.readOnly=!1,p.getState().activeModal.kind==="trust-access")p.setState({activeModal:{kind:"trust-access",submitting:!1}})}}async disconnectTrustAdministrator(){await this.setTrustAccess("")}async setTrustAccess(e){this.configGate.invalidate(),b.setTrustToken(e),p.setState({auth:this.readAuthState(),config:{mcpServers:{}},configState:G(),tasks:[],approvals:[]}),this.closeModals(),await this.refreshData()}initSSE(){try{p.setState({sseStatus:"connecting"});let e=new EventSource("/v1/resources/updates");e.onopen=()=>{if(p.getState().sseStatus!=="open")this.runBackgroundRefresh(async()=>{p.setState({sseStatus:"open"})})},e.onmessage=()=>{this.runBackgroundRefresh(async()=>{p.addEventLog("SSE","/v1/resources/updates","UPDATED","0.1ms"),await this.refreshData()})},e.addEventListener("action_capsule",()=>{this.runBackgroundRefresh(async()=>{await Promise.all([this.refreshUndo(),this.refreshTasks()])})}),e.addEventListener("error",()=>{this.runBackgroundRefresh(async()=>{if(p.setState({sseStatus:"degraded"}),p.getState().activeTab==="undo")await this.refreshUndo()})})}catch{p.setState({sseStatus:"degraded"}),console.warn("SSE connection unavailable")}}async refreshUndo(e=p.getState().undoOffset){let t=this.undoGate.next(),r=e!==p.getState().undoOffset;p.setState({undoLoading:!0,undoOffset:e,...r?{undoEntries:[]}:{}});try{let s=await b.listUndo(e,50);if(!this.undoGate.isCurrent(t))return;if(s.ok&&s.result&&e>0&&e>=s.result.total){if(e=Math.max(0,Math.floor((s.result.total-1)/50)*50),s=await b.listUndo(e,50),!this.undoGate.isCurrent(t))return}if(s.ok&&s.result&&Array.isArray(s.result.entries))p.setState({undoEntries:s.result.entries,undoOffset:e,undoTotal:s.result.total,undoLoading:!1,undoError:null});else p.setState({undoLoading:!1,undoError:s.error?.message||s.error?.code||"Undo entries could not be loaded."})}catch(s){if(this.undoGate.isCurrent(t))p.setState({undoLoading:!1,undoError:s?.message||"Undo entries could not be loaded."})}}async executeUndo(e){if(!confirm("Run the configured inverse for this action?"))return;let t=await b.executeUndo(e);if(!t.ok)alert(`Undo failed: ${t.error?.message||t.error?.code||"Request failed"}`);await this.refreshUndo()}async rollbackWorkItem(e){if(!confirm("Run configured inverses for this work item in reverse order?"))return;let t=await b.rollbackWorkItem(e);if(!t.ok)alert(`Rollback incomplete: ${t.error?.message||t.error?.code||"One or more inverses failed"}`);await this.refreshUndo()}async cancelHeldTask(e){if(!confirm("Cancel this send before it is released?"))return;let t=await b.cancelTask(e,"Cancelled from Action Feed",p.getState().activeProfile??void 0);if(!t.ok)alert(`Cancellation failed: ${t.error?.message||t.error?.code||"Request failed"}`);await this.refreshTasks()}async testUndoContract(e){if(!confirm(`Run the configured forward and inverse cycle on the test server for '${e}'?`))return;let t=await b.testUndoContract(e),r=t.result;if(t.ok&&r?.observationally_equivalent)alert(`Undo contract passed on ${r.test_server}. The observed state matches its snapshot.`);else alert(`Undo contract failed: ${r?.error_code||t.error?.message||"state did not return to its snapshot"}`)}switchTab(e){p.setState({activeTab:e}),this.refreshData()}render(){let e=p.getState(),t=document.getElementById("app-main");if(!t)return;let r=document.getElementById("trust-access-button");if(r)r.textContent=e.auth.trustAdmin?"Trust access · Connected":"Trust access";this.syncModalBackdrop(e.activeModal);let s=(e.tasks||[]).filter((g)=>g.status==="input_required").length,a=(e.approvals||[]).filter((g)=>g.status==="pending").length,i=Math.max(s,a),o=document.getElementById("nav-approvals-badge");if(o)o.textContent=i>0?`${i}`:"",o.style.display=i>0?"inline-block":"none";document.querySelectorAll(".nav-item").forEach((g)=>{if(g.getAttribute("data-tab")===e.activeTab)g.classList.add("active");else g.classList.remove("active")});let l=document.getElementById("top-title"),c={overview:"Overview",servers:"Servers",playground:"Playground",tasks:"Tasks & Approvals",undo:"Action Feed & Undo",audit:"Audit Trail",policy:"Policy & Redaction",secrets:"Secrets & Keychain",aliases:"Aliases",profiles:"Profiles"};if(l)l.textContent=c[e.activeTab]||"Warmplane";switch(this.renderTopProfileSelector(),e.activeTab){case"overview":t.innerHTML=Ee();break;case"servers":t.innerHTML=Ce();break;case"playground":t.innerHTML=_e();break;case"tasks":t.innerHTML=Me(e);break;case"undo":t.innerHTML=Le(e);break;case"audit":t.innerHTML=ze();break;case"policy":this.renderPolicyView(t);break;case"secrets":t.innerHTML=Qe();break;case"aliases":this.renderAliasStudio(t);break;case"profiles":t.innerHTML=We();break}}toggleClientsCollapse(){let e=p.getState().clientsCollapsed;p.setState({clientsCollapsed:!e})}async saveNewVaultSecret(){let e=document.getElementById("vault-new-key"),t=document.getElementById("vault-new-val"),r=document.getElementById("vault-new-service"),s=e?.value.trim(),a=t?.value.trim(),i=r?.value.trim()||"warmplane";if(!s||!a){alert("Key and secret value are required");return}try{let o=await b.saveSecret(s,a,i);if(o.ok){if(alert(`Secret '${s}' saved securely into OS Keychain!
Reference: ${o.uri}`),e)e.value="";if(t)t.value="";await this.refreshData()}else alert(`Failed to save secret: ${o.error}`)}catch(o){alert(`Error saving secret: ${o.message}`)}}async deleteVaultSecret(e,t){let r=t?`Are you sure you want to remove secret '${e}' from OS Keychain and server '${t}'?`:`Are you sure you want to remove secret '${e}' from OS Keychain?`;if(!confirm(r))return;try{let s=await b.deleteSecret(e);if(s.ok||s.error?.includes("not found")){if(t){let o=(p.getState().config.mcpServers||{})[t];if(o&&o.env&&o.env[e]){let l={...o.env};delete l[e];let c={...o,env:l};await b.upsertServer(t,c)}}await this.refreshData()}else alert(`Failed to delete secret: ${s.error}`)}catch(s){alert(`Error deleting secret: ${s.message}`)}}async removeSecretFromConfig(e,t){if(!confirm(`Remove environment variable '${t}' from '${e}' configuration?`))return;try{let a=(p.getState().config.mcpServers||{})[e];if(a&&a.env&&a.env[t]){let i={...a.env};delete i[t];let o={...a,env:i},l=await b.upsertServer(e,o);if(l.ok)await this.refreshData();else alert(`Failed to update server config: ${l.error}`)}}catch(r){alert(`Error removing secret from config: ${r.message}`)}}async quickVaultEnv(e,t){let r=prompt(`Enter secret value to store in OS Keychain for ${e}.${t}:`);if(!r)return;try{let s=await b.saveSecret(t,r,"warmplane");if(!s.ok){alert(`Failed to save to Keychain: ${s.error}`);return}let o=(p.getState().config.mcpServers||{})[e];if(o){let l={...o.env||{},[t]:`keychain://warmplane/${t}`},c={...o,env:l},g=await b.upsertServer(e,c);if(g.ok)await this.refreshData(),alert(`Successfully configured ${e}.${t} in OS Keychain!`);else alert(`Failed to update server config: ${g.error}`)}}catch(s){alert(`Error during migration: ${s.message}`)}}async refreshTasks(){let e=this.taskGate.next(),t=p.getState().activeProfile??void 0,r="Could not load tasks for this profile.",s=await b.listTasks(t).catch(()=>({ok:!1,tasks:[],error:"Could not load tasks for this profile."}));if(this.taskGate.isCurrent(e))p.setState({tasks:s.tasks??[],taskError:s.ok?null:q(s,"Could not load tasks for this profile.")})}filterTasksByStatus(e){p.setState({taskFilterStatus:e})}togglePlaygroundAsyncTask(e){p.setState({playgroundAsyncTask:e})}async submitTaskInputResponses(e){let r=p.getState().tasks.find((i)=>i.taskId===e)?.inputRequests||{},s=Object.keys(r),a={};if(s.length>0)for(let i of s){let o=r[i];if(o&&o.type==="approval_review"){let l=this.readTaskApproval(e,i);if(!l)return;a[i]=l}else{let l=document.getElementById(`task-input-${e}-${i}`);if(l){let c=l.value.trim();try{a[i]=JSON.parse(c)}catch{a[i]=c}}}}else{let i=document.getElementById(`task-raw-input-${e}`);if(i&&i.value.trim())try{Object.assign(a,JSON.parse(i.value.trim()))}catch{alert("Invalid JSON in raw input responses");return}}try{let i=await b.updateTask(e,a,p.getState().activeProfile??void 0);if(i.ok)await Promise.all([this.refreshTasks(),this.refreshApprovals()]);else alert(`Task update failed: ${i.error?.message||i.error||"Unknown error"}`)}catch(i){alert(`Error updating task: ${i.message}`)}}readTaskApproval(e,t){let r=document.getElementById(`task-input-${e}-${t}-decision`),s=document.getElementById(`task-input-${e}-${t}`);if(!r?.value){alert("Choose whether to approve or reject this invocation."),r?.focus();return}let a=r.value==="true",i=void 0;if(a&&s&&s.value.trim())try{i=JSON.parse(s.value.trim())}catch{alert("Invalid JSON in parameters editor");return}return{approved:a,modified_args:i,reason:a?void 0:"Operator rejected execution via Tasks review"}}async promptCancelTask(e){let t=prompt("Reason for cancelling task:");if(t===null)return;try{let r=await b.cancelTask(e,t||void 0,p.getState().activeProfile??void 0);if(r.ok)await this.refreshTasks();else alert(`Task cancellation failed: ${r.error?.message||r.error||"Unknown error"}`)}catch(r){alert(`Error cancelling task: ${r.message}`)}}async openTaskInspectorModal(e){if(!document.getElementById("modal-task-inspector"))return;let r=document.getElementById("modal-task-title"),s=document.getElementById("modal-task-body"),a=document.getElementById("modal-task-footer");if(r)r.textContent=`Task Inspector: ${e}`;if(s)s.innerHTML=`
        <div style="padding: 30px; text-align: center; color: var(--text-dim); font-family: var(--ff-mono); font-size: 12px;">
          ⏳ Fetching task execution record...
        </div>
      `;if(a)a.innerHTML="";let i=this.modalGate.next();p.setState({activeModal:{kind:"task-inspector",taskId:e,state:G()}});try{let o=await b.getTask(e,p.getState().activeProfile??void 0);if(!this.modalGate.isCurrent(i))return;if(!o.ok||!o.task){let w=o.error?.message||"Task not found in runtime registry";if(p.setState({activeModal:{kind:"task-inspector",taskId:e,state:Q(w)}}),s)s.innerHTML=`
            <div style="background: rgba(248, 113, 113, 0.12); border: 1px solid rgba(248, 113, 113, 0.3); border-radius: var(--radius-sm); padding: 16px; color: var(--red-400);">
              <div style="font-weight: 700; margin-bottom: 6px;">Failed to load task snapshot</div>
              <div style="font-family: var(--ff-mono); font-size: 11.5px;">${n(w)}</div>
            </div>
          `;return}let l=o.task;p.setState({activeModal:{kind:"task-inspector",taskId:e,state:ee(l)}});let c=l.progress!==void 0?Math.round(l.progress*100):l.status==="completed"?100:l.status==="working"?50:0,g=Math.floor(Date.now()/1e3),u=l.expiresAtEpochSecs?Math.max(0,l.expiresAtEpochSecs-g):l.ttlSeconds||300,v=l.status==="completed"||l.status==="cancelled"||l.status==="failed",h=l.status==="completed"?"var(--green-400)":l.status==="working"?"var(--cyan-400)":l.status==="input_required"?"var(--amber-300)":l.status==="cancelled"?"var(--text-muted)":"var(--red-400)",d=l.status==="completed"?"rgba(52, 211, 153, 0.15)":l.status==="working"?"rgba(56, 189, 248, 0.15)":l.status==="input_required"?"rgba(245, 158, 11, 0.18)":l.status==="cancelled"?"rgba(148, 163, 184, 0.15)":"rgba(248, 113, 113, 0.15)",m=!!l.error,y=l.result!==void 0&&l.result!==null,f=l.inputRequests&&Object.keys(l.inputRequests).length>0;if(s)s.innerHTML=`
          <!-- Status Banner & Top Metrics -->
          <div style="display: flex; justify-content: space-between; align-items: center; background: var(--surface-card); border: 1px solid var(--border); border-radius: var(--radius-md); padding: 12px 16px; margin-bottom: 14px;">
            <div>
              <div style="display: flex; align-items: center; gap: 8px;">
                <span class="brand-badge" style="background: ${d}; color: ${h}; border-color: ${h}; font-size: 11px;">
                  ${n(l.status.toUpperCase())}
                </span>
                <span style="font-family: var(--ff-mono); font-size: 13px; font-weight: 700; color: var(--text-main);">
                  ${n(l.capabilityId||"Tool Execution")}
                </span>
                ${l.serverId?`<span style="font-size: 11px; color: var(--text-dim);">via <code style="color: var(--cyan-400);">${n(l.serverId)}</code></span>`:""}
              </div>
              <div style="font-family: var(--ff-mono); font-size: 11px; color: var(--text-dim); margin-top: 4px;">
                Task ID: <span style="color: var(--text-muted);">${n(l.taskId)}</span>
              </div>
            </div>
            <div style="text-align: right; font-family: var(--ff-mono); font-size: 11px;">
              <div style="color: var(--text-dim);">Created: <span style="color: var(--text-muted);">${l.createdAtEpochSecs?new Date(l.createdAtEpochSecs*1e3).toLocaleString():l.createdAt?new Date(l.createdAt).toLocaleString():"—"}</span></div>
              ${!v?`<div style="color: var(--amber-400); margin-top: 2px;">TTL: ${u}s remaining</div>`:""}
            </div>
          </div>

          <!-- Progress Bar -->
          <div style="margin-bottom: 16px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px; font-family: var(--ff-mono); font-size: 11px;">
              <span style="color: var(--text-muted); text-transform: uppercase; font-weight: 600;">Execution Progress</span>
              <span style="color: ${h}; font-weight: 700;">${c}% ${l.total?`(step ${Math.round((l.progress||0)*l.total)} of ${l.total})`:""}</span>
            </div>
            <div style="height: 8px; background: var(--surface-card); border-radius: 4px; overflow: hidden; border: 1px solid var(--border);">
              <div style="height: 100%; width: ${c}%; background: ${h}; transition: width 0.3s;"></div>
            </div>
          </div>

          <!-- Caller Context Envelope -->
          ${l.context?`
            <div style="background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 8px 12px; font-family: var(--ff-mono); font-size: 11px; display: flex; flex-wrap: wrap; gap: 16px; margin-bottom: 14px; color: var(--text-muted);">
              ${l.context.actor_id?`<div><span style="color: var(--text-dim);">Actor:</span> <span style="color: var(--cyan-400);">${n(l.context.actor_id)}</span></div>`:""}
              ${l.context.operation_id?`<div><span style="color: var(--text-dim);">Operation:</span> <span style="color: var(--text-main);">${n(l.context.operation_id)}</span></div>`:""}
              ${l.context.grant_id?`<div><span style="color: var(--text-dim);">Grant:</span> <span style="color: var(--text-main);">${n(l.context.grant_id)}</span></div>`:""}
            </div>
          `:""}

          <!-- Diagnostic / Error Message -->
          ${m?`
            <div style="background: rgba(248, 113, 113, 0.1); border: 1px solid rgba(248, 113, 113, 0.3); border-radius: var(--radius-sm); padding: 12px; margin-bottom: 14px;">
              <div style="font-size: 11px; font-weight: 700; color: var(--red-400); text-transform: uppercase; margin-bottom: 6px;">
                Failure / Cancellation Trace
              </div>
              <pre style="font-family: var(--ff-mono); font-size: 11.5px; color: var(--red-300); white-space: pre-wrap; word-break: break-word; margin: 0;">${n(typeof l.error==="string"?l.error:JSON.stringify(l.error,null,2))}</pre>
            </div>
          `:""}

          <!-- Input Requests (if awaiting input) -->
          ${f?`
            <div style="margin-bottom: 14px;">
              <div style="font-size: 11px; font-weight: 700; color: var(--amber-400); text-transform: uppercase; margin-bottom: 6px;">
                Pending Input Requests
              </div>
              <pre style="background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 12px; font-family: var(--ff-mono); font-size: 11.5px; color: var(--amber-300); white-space: pre-wrap; word-break: break-word; max-height: 180px; overflow-y: auto; margin: 0;">${n(JSON.stringify(l.inputRequests,null,2))}</pre>
            </div>
          `:""}

          <!-- Result Payload -->
          <div style="margin-bottom: 8px;">
            <div style="font-size: 11px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; margin-bottom: 6px;">
              ${y?"Output Result Payload":"State Details"}
            </div>
            <pre style="background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 12px; font-family: var(--ff-mono); font-size: 11.5px; color: var(--text-main); white-space: pre-wrap; word-break: break-word; max-height: 220px; overflow-y: auto; margin: 0;">${n(y?JSON.stringify(l.result,null,2):l.status==="working"?"Task execution is currently in-flight in background worker pool.":"No output payload recorded.")}</pre>
          </div>
        `;if(a)a.innerHTML=`
          <div>
            ${!v?`
              <button class="btn btn-danger" style="font-size: 11.5px;" onclick="window.app.promptCancelTask('${n(l.taskId)}'); window.app.closeModals();">
                ⛔ Cancel Task
              </button>
            `:`
              <span style="font-family: var(--ff-mono); font-size: 11px; color: var(--text-dim);">Task is terminal (${n(l.status)})</span>
            `}
          </div>
          <div style="display: flex; gap: 8px;">
            <button class="btn btn-ghost" style="font-size: 11.5px;" onclick="navigator.clipboard.writeText('${n(l.taskId)}'); alert('Task ID copied to clipboard');">
              Copy Task ID
            </button>
            <button class="btn btn-ghost" style="font-size: 11.5px;" onclick="window.app.closeModals()">
              Close
            </button>
          </div>
        `}catch(o){if(!this.modalGate.isCurrent(i))return;if(p.setState({activeModal:{kind:"task-inspector",taskId:e,state:Q(o.message)}}),s)s.innerHTML=`
          <div style="color: var(--red-400); font-family: var(--ff-mono); font-size: 11.5px;">
            Failed to inspect task: ${n(o.message)}
          </div>
        `}}async submitApproval(e){let t=document.getElementById(`appr-args-${e}`),r=void 0;if(t&&t.value.trim())try{r=JSON.parse(t.value.trim())}catch{alert("Invalid JSON in arguments editor");return}let s=await b.approveTicket(e,r);if(s.ok)await this.refreshApprovals(),await this.refreshTasks();else alert(`Approval failed: ${s.error?.message||"Unknown error"}`)}async promptReject(e){let t=prompt("Reason for rejection (will be returned to the calling agent):");if(t===null)return;let r=await b.rejectTicket(e,t);if(r.ok)await this.refreshApprovals(),await this.refreshTasks();else alert(`Rejection failed: ${r.error?.message||"Unknown error"}`)}setPlaygroundMode(e){p.setState({playgroundMode:e})}selectCapability(e){p.setState({selectedCapabilityId:e});let t=p.getState().capabilities.find((s)=>s.id===e),r=document.getElementById("pg-args-input");if(t){let s=re(t.input_schema,!1),a=JSON.stringify(s,null,2);if(r)r.value=a;let i={...p.getState().playgroundArgs||{}};i[e]=a,p.getState().playgroundArgs=i}}selectResource(e){p.setState({selectedResourceId:e})}selectPrompt(e){p.setState({selectedPromptId:e})}filterCatalog(e,t,r,s,a){let i=e.toLowerCase().trim(),o=t.filter((c)=>[c.id,c.name,c[r],c.server].some((g)=>g&&g.toLowerCase().includes(i))),l=document.getElementById(s);if(l)l.innerHTML=a(o)}filterResources(e){let t=p.getState();this.filterCatalog(e,t.resources||[],"uri","pg-res-list",(r)=>oe(r,t.selectedResourceId,`No resources match "${e}"`))}filterPrompts(e){let t=p.getState();this.filterCatalog(e,t.prompts||[],"description","pg-prompt-list",(r)=>le(r,t.selectedPromptId,`No prompts match "${e}"`))}updatePlaygroundArgs(e){let t=p.getState(),r=t.selectedCapabilityId||(t.capabilities[0]?t.capabilities[0].id:null);if(!r)return;let s={...t.playgroundArgs||{}};s[r]=e,t.playgroundArgs=s}fillPlaygroundSampleArgs(e=!1){let t=p.getState(),r=t.selectedCapabilityId||(t.capabilities[0]?t.capabilities[0].id:null),s=t.capabilities.find((l)=>l.id===r),a=document.getElementById("pg-args-input");if(!a)return;if(!s||!s.input_schema){if(a.value="{}",r){let l={...t.playgroundArgs||{}};l[r]="{}",t.playgroundArgs=l}return}let i=re(s.input_schema,e),o=JSON.stringify(i,null,2);if(a.value=o,r){let l={...t.playgroundArgs||{}};l[r]=o,t.playgroundArgs=l}}formatPlaygroundArgs(){let e=p.getState(),t=e.selectedCapabilityId||(e.capabilities[0]?e.capabilities[0].id:null),r=document.getElementById("pg-args-input");if(r)try{let s=JSON.parse(r.value||"{}"),a=JSON.stringify(s,null,2);if(r.value=a,t){let i={...e.playgroundArgs||{}};i[t]=a,e.playgroundArgs=i}}catch(s){alert(`Cannot format JSON: ${s.message}`)}}insertPlaygroundArgKey(e,t,r){let s=p.getState(),a=s.selectedCapabilityId||(s.capabilities[0]?s.capabilities[0].id:null),i=document.getElementById("pg-args-input");if(i){let o={};try{o=JSON.parse(i.value||"{}")}catch{o={}}if(o[e]===void 0)if(r!==null&&r!==void 0)o[e]=r;else switch(t){case"string":o[e]=`sample_${e}`;break;case"number":case"integer":o[e]=0;break;case"boolean":o[e]=!0;break;case"array":o[e]=[];break;case"object":o[e]={};break;default:o[e]=`sample_${e}`}let l=JSON.stringify(o,null,2);if(i.value=l,a){let c={...s.playgroundArgs||{}};c[a]=l,s.playgroundArgs=c}}}fillBatchStepSampleArgs(e){let t=p.getState(),r=[...t.batchSteps||[]],s=r[e];if(!s||!s.capability_id)return;let a=t.capabilities.find((c)=>c.id===s.capability_id);if(!a||!a.input_schema)return;let i=a.input_schema.properties||{},o={};for(let[c,g]of Object.entries(i))if(g.default!==void 0)o[c]=g.default;else if(Array.isArray(g.enum)&&g.enum.length>0)o[c]=g.enum[0];else switch(g.type||"string"){case"string":o[c]=`sample_${c}`;break;case"number":case"integer":o[c]=0;break;case"boolean":o[c]=!0;break;case"array":o[c]=[];break;case"object":o[c]={};break;default:o[c]=`sample_${c}`}let l=JSON.stringify(o,null,2);r[e]={...r[e],argsJson:l},p.setState({batchSteps:r})}filterCapabilities(e){let t=e.toLowerCase().trim(),s=p.getState().capabilities.filter((i)=>i.id.toLowerCase().includes(t)||i.summary&&i.summary.toLowerCase().includes(t)||i.server&&i.server.toLowerCase().includes(t)),a=document.getElementById("pg-cap-list");if(a)if(s.length===0)a.innerHTML=`
          <div style="padding: 24px 16px; text-align: center; color: var(--text-dim); font-size: 11.5px;">
            No capabilities match "${n(e)}"
          </div>
        `;else a.innerHTML=s.map((i)=>`
          <div class="cap-item ${i.id===p.getState().selectedCapabilityId?"active":""}" onclick="window.app.selectCapability('${n(i.id)}')">
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <span style="font-weight: 600; color: var(--text-main); font-family: var(--ff-mono); font-size: 12px;">${n(i.id)}</span>
              <span style="font-size: 10px; color: var(--green-400);">${n(i.mode||"read")}</span>
            </div>
            <div style="font-size: 11px; color: var(--text-dim); margin-top: 2px;">server: ${n(i.server||"local")}</div>
          </div>
        `).join("")}async executePlaygroundTool(){let e=p.getState(),t=e.selectedCapabilityId||(e.capabilities[0]?e.capabilities[0].id:null);if(!t)return;let r=document.getElementById("pg-args-input")?.value||"{}",s=document.getElementById("pg-context-input")?.value||void 0,a=document.getElementById("pg-jsonpath-input")?.value.trim()||void 0,i=document.getElementById("pg-limit-lines-input")?.value.trim()||void 0,o=document.getElementById("pg-truncate-bytes-input")?.value.trim()||void 0,l={};try{l=JSON.parse(r)}catch{alert("Invalid arguments JSON object");return}if(a)l._jsonpath=a;if(i&&!isNaN(Number(i)))l._limit_lines=Number(i);if(o&&!isNaN(Number(o)))l._truncate_bytes=Number(o);let c=`op-${Date.now()}`;p.setState({isExecuting:!0,activeRequestId:c});let g=e.activeProfile||void 0,u=e.playgroundAsyncTask||!1;try{let v=await b.callCapability({capability_id:t,args:l,request_id:c,async_task:u?!0:void 0,context:{operation_id:s||c}},g);if(p.setState({isExecuting:!1,activeRequestId:null,executionResult:{status:v.status,durationMs:v.durationMs,data:v.data}}),v.status===202||v.data?.resultType==="task")this.refreshTasks();p.addEventLog("POST",`/v1/tools/call → ${t}`,v.status===200?"200 OK":`HTTP ${v.status}`,`${v.durationMs.toFixed(1)}ms`),b.getConfig().then((h)=>{if(h.ok&&h.circuit_breakers)p.setState({circuitBreakers:h.circuit_breakers})})}catch(v){p.setState({isExecuting:!1,activeRequestId:null,executionResult:{status:500,durationMs:0,data:{error:v.toString()}}})}}async cancelActiveOperation(){let t=p.getState().activeRequestId;if(t)try{await b.cancelOperation(t)}catch(r){console.warn("Failed to send cancel signal:",r)}p.setState({isExecuting:!1,activeRequestId:null,executionResult:{status:499,durationMs:0,data:{ok:!1,error:{code:"CANCELLED",message:"Operation cancelled by operator"}}}})}openBatchModal(){let e=p.getState(),t=e.batchSteps;if(!t||t.length===0){t=[{id:"step_1",capability_id:e.selectedCapabilityId||(e.capabilities[0]?e.capabilities[0].id:""),argsJson:"{}",continue_on_error:!1},{id:"step_2",capability_id:"",argsJson:"{}",continue_on_error:!0}],p.setState({batchSteps:t,activeModal:{kind:"batch-pipeline"}});return}this.openModal({kind:"batch-pipeline"})}closeBatchModal(){this.closeModals()}addBatchStep(){let t=[...p.getState().batchSteps||[]],r=t.length+1;t.push({id:`step_${r}`,capability_id:"",argsJson:"{}",continue_on_error:!1}),p.setState({batchSteps:t})}removeBatchStep(e){let r=[...p.getState().batchSteps||[]];if(r.length<=1){alert("Pipeline must contain at least one execution step.");return}r.splice(e,1);let s=r.map((a,i)=>({...a,id:`step_${i+1}`}));p.setState({batchSteps:s})}updateBatchStepCapability(e,t){this.updateBatchStep(e,{capability_id:t})}updateBatchStepContinueOnError(e,t){this.updateBatchStep(e,{continue_on_error:t})}updateBatchStep(e,t){let r=[...p.getState().batchSteps];if(r[e])r[e]={...r[e],...t},p.setState({batchSteps:r})}updateBatchStepArgs(e,t){let r=p.getState(),s=[...r.batchSteps||[]];if(s[e])s[e]={...s[e],argsJson:t},r.batchSteps[e].argsJson=t}appendBatchVariable(e,t){let s=[...p.getState().batchSteps||[]],a=document.getElementById(`batch-step-args-${e}`);if(a){let i=a.value,o=a.selectionStart||i.length,l=a.selectionEnd||i.length,c=i.substring(0,o)+t+i.substring(l);if(a.value=c,s[e])s[e]={...s[e],argsJson:c},p.setState({batchSteps:s})}}async executeBatchPipeline(){let e=p.getState(),t=e.batchSteps||[],r=[];for(let a=0;a<t.length;a++){let i=t[a];if(!i.capability_id){alert(`Please select a capability for Step ${a+1}`);return}let o={};try{o=JSON.parse(i.argsJson||"{}")}catch{alert(`Invalid JSON in Step ${a+1} arguments`);return}r.push({id:i.id||`step_${a+1}`,capability_id:i.capability_id,args:o,continue_on_error:i.continue_on_error})}this.closeModals();let s=e.activeProfile||void 0;try{let a=await b.batchCallCapabilities(r,s);p.setState({executionResult:{status:a.status,durationMs:a.durationMs,data:a.data}}),p.addEventLog("POST",`/v1/tools/batch_call (${t.length} steps)`,a.status===200?"200 OK":`HTTP ${a.status}`,`${a.durationMs.toFixed(1)}ms`)}catch(a){p.setState({executionResult:{status:500,durationMs:0,data:{error:a.toString()}}})}}async executeCatalogRequest(e,t,r){try{let s=await r();p.setState({[e]:s}),p.addEventLog("POST",t,s.status===200?"200 OK":`HTTP ${s.status}`,`${s.durationMs.toFixed(1)}ms`)}catch(s){p.setState({[e]:{status:500,durationMs:0,data:{error:s.toString()}}})}}async executeReadResource(){let e=p.getState(),t=e.selectedResourceId||(e.resources[0]?e.resources[0].id:null);if(!t)return;let r=document.getElementById("pg-res-jsonpath-input")?.value.trim()||void 0,s=document.getElementById("pg-res-lines-input")?.value.trim()||void 0,a=document.getElementById("pg-res-bytes-input")?.value.trim()||void 0,i={resource_id:t};if(r)i._jsonpath=r;if(s&&!isNaN(Number(s)))i._limit_lines=Number(s);if(a&&!isNaN(Number(a)))i._truncate_bytes=Number(a);let o=e.activeProfile||void 0;await this.executeCatalogRequest("resourceReadResult",`/v1/resources/read → ${t}`,()=>b.readResource({resource_id:t,input_responses:i},o))}async executeGetPrompt(){let e=p.getState(),t=e.selectedPromptId||(e.prompts[0]?e.prompts[0].id:null);if(!t)return;let r=document.querySelectorAll(".prompt-arg-input"),s={};r.forEach((i)=>{let o=i,l=o.getAttribute("data-arg-name");if(l&&o.value.trim())s[l]=o.value.trim()});let a=e.activeProfile||void 0;await this.executeCatalogRequest("promptGetResult",`/v1/prompts/get → ${t}`,()=>b.getPrompt({prompt_id:t,arguments:s},a))}toggleBatchPlayground(){let e=document.getElementById("pg-args-input");if(!e)return;let t=[{id:"step_1",capability_id:"sqlite.read_query",args:{query:"SELECT * FROM users LIMIT 2"}},{id:"step_2",capability_id:"github.issues.search",args:{query:"label:bug"},continue_on_error:!0}];e.value=JSON.stringify(t,null,2)}async submitPolicyRule(e){let t=e==="allow"?"policy-new-allow":e==="deny"?"policy-new-deny":e==="redact"?"policy-new-redact":"policy-new-requireApproval",r=document.getElementById(t);if(!r)return;let s=r.value.trim();if(!s)return;await this.addPolicyRule(e,s),r.value=""}async addPolicyRule(e,t){let r=(t||"").trim();if(r)await this.mutatePolicyRules(e,(s)=>s.includes(r)?s:[...s,r],!0)}async removePolicyRule(e,t){await this.mutatePolicyRules(e,(r)=>(r.splice(t,1),r),!1)}async mutatePolicyRules(e,t,r){let s=p.getState(),a=s.activeProfile,i=a?s.config.profiles?.[a]:void 0,o=(i?i.policy:s.config.policy)||{},l={allow:[...o.allow||[]],deny:[...o.deny||[]],redact:[...o.redact_keys||o.redactKeys||[]],requireApproval:[...o.require_approval||o.requireApproval||[]]};l[e]=t(l[e]);let c={...o,allow:l.allow,deny:l.deny,redactKeys:l.redact,requireApproval:l.requireApproval},g=i&&a?await b.upsertProfile(a,i.servers,i.description,c):await b.savePolicy({...c,redact_keys:l.redact,require_approval:l.requireApproval});if(!g.ok)alert(`Failed to ${r?i?"save profile policy rule":"save policy rule":i?"update profile policy":"update policy"}: ${g.error||"Unknown error"}`);await this.refreshData()}renderPolicyView(e){let t=e.querySelector("#tool-pins-panel"),r=[...e.querySelectorAll("form[data-policy-key]")],s=document.activeElement;e.innerHTML=He();for(let i of r){let o=document.getElementById(i.id);if(o&&o.dataset.policyKey===i.dataset.policyKey){if(o.replaceWith(i),s instanceof HTMLElement&&i.contains(s))s.focus({preventScroll:!0})}}let a=e.querySelector("#tool-pins-panel");if(a&&t)a.replaceWith(t);else if(a)Oe(a)}async saveResultSanitization(e){await this.saveTrustPolicy(e,(t,r)=>({...t,resultSanitization:$e(r)}))}async saveWebhookConfig(e){await this.saveTrustPolicy(e,(t,r,s)=>({...t,webhook:Te(r,t.webhook,s)}))}async saveTrustPolicy(e,t){if(e.preventDefault(),this.savingTrustPolicy)return;let r=e.currentTarget,s=r.querySelector("[role=status]"),a=r.querySelector("button[type=submit]"),i=new FormData(r),o=this.configGate.current();this.savingTrustPolicy=!0,a.disabled=!0,s.textContent="Saving…";try{let l=await b.getConfig();if(!this.configGate.isCurrent(o))return;if(!l.ok)throw Error(q(l,"Configuration could not be loaded."));let c=t(l.config.policy??{},i,l.config.rbac?.enabled===!0),g=await b.savePolicy(c);if(!g.ok)throw Error(q(g,"Settings could not be saved."));r.remove(),await this.refreshData();let u=document.getElementById(r.id)?.querySelector("[role=status]");if(u)u.textContent="Settings saved."}catch(l){s.textContent=l instanceof Error?l.message:"Settings could not be saved."}finally{this.savingTrustPolicy=!1,a.disabled=!1}}async testWebhook(){let e=document.querySelector("#chatops-settings-form [role=status]");if(!e)return;e.textContent="Sending a test event to the saved destination…";let t=await b.testWebhook().catch(()=>({ok:!1,error:"Could not reach Warmplane."}));e.textContent=t.ok?"Test event sent.":q(t,"Test event could not be sent.")}testPolicySandbox(e){let t=document.getElementById("policy-test-verdict");if(!t)return;let r=e.trim();if(!r){t.textContent="ENTER ID",t.style.color="var(--text-dim)";return}let s=p.getState(),a=s.activeProfile,i=a?s.config.profiles?.[a]:void 0,o=s.config.policy||{},l=i?.policy,c=o.deny||[],g=l?.deny||[],u=Array.from(new Set([...c,...g])),v=o.require_approval||o.requireApproval||[],h=l?.require_approval||l?.requireApproval||[],d=Array.from(new Set([...v,...h])),m=l&&l.allow&&l.allow.length>0?l.allow:o.allow||[],y=(f,w)=>{if(f==="*")return!0;if(f.endsWith("*"))return w.startsWith(f.slice(0,-1));return f===w};if(u.some((f)=>y(f,r))){t.textContent="DENIED (Strict Block)",t.style.color="var(--red-400)";return}if(m.length>0&&!m.some((f)=>y(f,r))){t.textContent="DENIED (Not in Allow List)",t.style.color="var(--red-400)";return}if(d.some((f)=>y(f,r))){t.textContent="REQUIRE APPROVAL (HITL Gate)",t.style.color="var(--amber-400)";return}t.textContent="ALLOWED",t.style.color="var(--green-400)"}async deleteServer(e){let t=p.getState().activeProfile,r=t?`Permanently delete server '${e}' globally from warmplane configuration? (This will also unbind it from profile '${t}')`:`Are you sure you want to permanently remove server '${e}' from configuration?`;if(!confirm(r))return;try{let s=await b.deleteServer(e);if(s.ok)await this.refreshData();else alert(`Failed to remove server '${e}': ${s.error||"Unknown error"}`)}catch(s){alert(`Error removing server '${e}': ${s.message}`)}}async restartServer(e){try{let t=await b.restartServer(e);if(t.ok)await this.refreshData();else alert(`Failed to restart server '${e}': ${t.error||"Unknown error"}`)}catch(t){alert(`Error restarting server '${e}': ${t.message}`)}}openServerDiagnosticsModal(e){let t=p.getState(),r=t.config.mcpServers?.[e],s=t.serverStatuses?.[e],a=ne(r,s),i=(t.circuitBreakers||[]).find((g)=>g.server_id===e);if(!document.getElementById("modal-server-diagnostics"))return;let l=document.getElementById("modal-diag-title"),c=document.getElementById("modal-diag-body");if(l)l.textContent=`Live Diagnostics: ${e}`;if(c){let g=s?.status==="degraded",u=g?"var(--amber-400)":s?.status==="connected"?"var(--green-400)":"var(--red-400)",v=s?.error||"No active crash or error reported. Server is healthy.",h=W(e,r?.command,r?.args),d=r?.env||{},m=Object.keys(d),f=(h?.envFields||[]).filter((S)=>S.required).filter((S)=>!m.includes(S.key)),w="";if(h||m.length>0){let S=(h?.envFields||[]).map((x)=>{let C=d[x.key]!==void 0,_='<span class="brand-badge" style="color: var(--green-400); border-color: rgba(52, 211, 153, 0.3);">Configured</span>';if(!C&&x.required)_='<span class="brand-badge" style="color: var(--red-400); border-color: rgba(248, 113, 113, 0.4); background: rgba(248, 113, 113, 0.1);">Required / Missing</span>';else if(!C)_='<span class="brand-badge" style="color: var(--text-dim); border-color: var(--border);">Optional / Not Set</span>';return`
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 6px 10px; background: var(--surface); border-radius: var(--radius-xs); margin-bottom: 6px; font-size: 11.5px;">
              <div>
                <span style="font-family: var(--ff-mono); font-weight: 700; color: ${!C&&x.required?"var(--amber-300)":"var(--text-main)"};">${n(x.key)}</span>
                ${x.label?`<span style="font-size: 10.5px; color: var(--text-dim); margin-left: 6px;">(${n(x.label)})</span>`:""}
              </div>
              <div style="display: flex; align-items: center; gap: 8px;">
                ${_}
                ${!C?`
                  <button class="btn btn-primary" style="padding: 2px 8px; font-size: 10.5px;" onclick="window.app.quickVaultEnv('${n(e)}', '${n(x.key)}')">Configure in Keychain</button>
                `:""}
              </div>
            </div>
          `}).join(""),A=(h?.envFields||[]).map((x)=>x.key),E=Object.entries(d).filter(([x])=>!A.includes(x)).map(([x,T])=>`
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 6px 10px; background: var(--surface); border-radius: var(--radius-xs); margin-bottom: 6px; font-size: 11.5px;">
              <span style="font-family: var(--ff-mono); font-weight: 700; color: var(--text-main);">${n(x)}</span>
              <span class="brand-badge" style="color: var(--green-400); border-color: rgba(52, 211, 153, 0.3);">Custom Configured</span>
            </div>
          `).join("");w=`
          <div style="background: rgba(0,0,0,0.2); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 12px; margin-bottom: 14px;">
            <div style="font-size: 11px; font-weight: 700; color: ${f.length>0?"var(--amber-400)":"var(--text-main)"}; text-transform: uppercase; margin-bottom: 8px; display: flex; justify-content: space-between; align-items: center;">
              <span>Environment Variables &amp; Secrets</span>
              ${f.length>0?`<span style="color: var(--red-400); font-size: 10.5px;">${f.length} required key(s) missing</span>`:""}
            </div>
            ${S}
            ${E}
          </div>
        `}c.innerHTML=`
        <div style="display: flex; gap: 10px; align-items: center; margin-bottom: 16px;">
          <span style="width: 10px; height: 10px; border-radius: 50%; background: ${u};"></span>
          <span style="font-weight: 700; font-size: 14px; color: var(--text-main);">Current Status: <span style="color: ${u}; text-transform: uppercase;">${n(s?.status||"unknown")}</span></span>
          ${a.protocolBadge}
          ${f.length>0?'<span class="brand-badge" style="color: var(--red-400); border-color: rgba(248, 113, 113, 0.4); background: rgba(248, 113, 113, 0.1);">Missing Required Keys</span>':""}
        </div>

        <div style="background: rgba(0,0,0,0.3); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 12px; margin-bottom: 14px;">
          <div style="font-size: 11px; font-weight: 700; color: var(--amber-400); text-transform: uppercase; margin-bottom: 6px;">
            Diagnostic Details / Failure Root Cause
          </div>
          <pre style="font-family: var(--ff-mono); font-size: 11.5px; color: ${g?"var(--red-300)":"var(--text-dim)"}; white-space: pre-wrap; word-break: break-word; margin: 0;">${n(v)}</pre>
        </div>

        ${w}

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 14px;">
          <div style="background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 10px;">
            <div style="font-size: 10.5px; color: var(--text-dim);">Circuit Breaker State</div>
            <div style="font-weight: 700; font-size: 13px; color: var(--text-main); margin-top: 2px;">
              ${i?`${i.state.toUpperCase()} (${i.consecutive_failures} failures)`:"CLOSED (Healthy)"}
            </div>
          </div>
          <div style="background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 10px;">
            <div style="font-size: 10.5px; color: var(--text-dim);">${a.diagnosticsLabel}</div>
            <div style="font-weight: 700; font-size: 13px; color: var(--text-main); margin-top: 2px;">
              ${ht(a,r)}
            </div>
          </div>
        </div>

        <div style="background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 10px; margin-bottom: 16px;">
          <div style="font-size: 10.5px; color: var(--text-dim); margin-bottom: 4px;">Configured Execution Target</div>
          <code style="font-family: var(--ff-mono); font-size: 11px; color: var(--cyan-400); display: block; word-break: break-all;">
            ${r?.command?`${n(r.command)} ${n((r.args||[]).join(" "))}`:n(r?.url||"")}
          </code>
        </div>

        <div style="display: flex; justify-content: flex-end; gap: 8px;">
          <button class="btn btn-primary" onclick="window.app.restartServer('${n(e)}'); window.app.closeModals();">Restart &amp; Probe Now</button>
          <button class="btn btn-ghost" onclick="window.app.closeModals()">Close</button>
        </div>
      `}this.openModal({kind:"server-diagnostics",serverName:e})}openAddServerModal(){this.populateServerModal()}openEditServerModal(e){let r=p.getState().config.mcpServers?.[e];if(!r){alert(`Server '${e}' not found in configuration.`);return}this.populateServerModal(e,r)}populateServerModal(e,t){let r=e!==void 0,s=document.querySelector("#modal-srv-require-tool-pins");if(s)s.checked=!!t?.requireToolPins;let a=document.getElementById("modal-srv-title"),i=document.getElementById("modal-srv-template-banner");if(a)a.textContent=r?`Edit Server '${e}'`:"Add Upstream MCP Server";if(i)i.style.display=r?"none":"flex";let o=document.getElementById("modal-srv-name");if(o)o.value=e||"",o.disabled=r;let l=!r||!!t?.command,c=r?t.resilience||p.getState().config.resilience:void 0,g={transport:l?"stdio":"http",command:r&&l?`${t.command} ${(t.args||[]).join(" ")}`.trim():"",url:t?.url||"",ft:String(c?.failureThreshold??3),cd:String(c?.cooldownMs??3e4),autorestart:c?.autoRestart===!1?"false":"true",maxrestarts:String(c?.maxRestarts??5)};for(let[h,d]of Object.entries(g)){let m=document.getElementById(`modal-srv-${h}`);if(m)m.value=d}let u=document.getElementById("modal-group-cmd"),v=document.getElementById("modal-group-url");if(u)u.style.display=l?"block":"none";if(v)v.style.display=l?"none":"block";this.openModal(r?{kind:"server-editor",mode:"edit",serverName:e}:{kind:"server-editor",mode:"create"})}async submitAddServer(){let e=document.getElementById("modal-srv-name"),t=e?.value.trim(),r=document.getElementById("modal-srv-transport")?.value;if(!e||!t){alert("Server name is required");return}let s=p.getState();if(!fe(s.configState)){alert("Load the current configuration through Trust access before saving a server.");return}let a=s.activeModal.kind==="server-editor"&&s.activeModal.mode==="edit";if(!a&&s.config.mcpServers?.[t]){if(confirm(`Server '${t}' already exists. Open its settings?`))this.openEditServerModal(t);return}let i={requireToolPins:document.querySelector("#modal-srv-require-tool-pins")?.checked??!1};if(r==="stdio"){let l=document.getElementById("modal-srv-command")?.value.trim(),c=a?s.config.mcpServers?.[t]:void 0,g=c?.command?[c.command,...c.args??[]].join(" ").trim():"",u=c?.command&&l===g?[c.command,...c.args??[]]:l.split(/\s+/).filter(Boolean);if(u.length===0){alert("Command is required");return}i.command=u[0],i.args=u.slice(1)}else{let l=document.getElementById("modal-srv-url")?.value.trim();if(!l){alert("URL is required");return}i.url=l}i.resilience=this.readServerResilience("modal");let o=await b.upsertServer(t,i,a);if(o.ok)this.closeModals(),await this.refreshData();else alert(q(o,"Server settings could not be saved."))}openTemplateCatalog(){let e=document.getElementById("tmpl-search-input");if(e)e.value="";this.openModal({kind:"templates",category:"all",filter:""}),this.syncTemplateCategoryButtons("all"),this.renderTemplateGrid()}syncTemplateCategoryButtons(e){document.querySelectorAll(".tmpl-cat-btn").forEach((t)=>{if(t.getAttribute("data-category")===e)t.classList.add("active"),t.style.background="var(--surface-elevated)",t.style.color="var(--amber-400)";else t.classList.remove("active"),t.style.background="var(--surface-card)",t.style.color="var(--text-main)"})}setTemplateCategory(e){let t=p.getState().activeModal,r=t.kind==="templates"?t.filter:"";p.setState({activeModal:{kind:"templates",category:e,filter:r}}),this.syncTemplateCategoryButtons(e),this.renderTemplateGrid()}filterTemplates(e){let t=p.getState().activeModal,r=t.kind==="templates"?t.category:"all";p.setState({activeModal:{kind:"templates",category:r,filter:e.toLowerCase().trim()}}),this.renderTemplateGrid()}renderTemplateGrid(){let e=document.getElementById("tmpl-grid");if(!e)return;let t=p.getState().activeModal,r=t.kind==="templates"?t.category:"all",s=t.kind==="templates"?t.filter:"",a=V.filter((l)=>{let c=r==="all"||l.category===r,g=!s||l.name.toLowerCase().includes(s)||l.id.toLowerCase().includes(s)||l.description.toLowerCase().includes(s)||l.command.toLowerCase().includes(s)||l.envFields.some((u)=>u.key.toLowerCase().includes(s));return c&&g});if(a.length===0){e.innerHTML=`
        <div style="grid-column: span 2; padding: 32px; text-align: center; color: var(--text-dim);">
          No matching MCP server templates found.
        </div>
      `;return}let o=p.getState().config.mcpServers||{};e.innerHTML=a.map((l)=>{let c=!!o[l.id],g=`${l.command} ${l.defaultArgs.join(" ")}`;return`
        <div class="bento-card" style="display: flex; flex-direction: column; justify-content: space-between; padding: 14px; background: var(--surface); border: 1px solid var(--border); min-width: 0; transition: transform 0.15s, border-color 0.15s;">
          <div>
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 6px;">
              <div style="display: flex; align-items: center; gap: 8px; min-width: 0;">
                <span style="font-weight: 700; font-size: 13.5px; color: var(--text-main); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${n(l.name)}</span>
                <span class="brand-badge" style="font-size: 9.5px; padding: 1px 6px; flex-shrink: 0;">${n(l.badge)}</span>
              </div>
              ${c?'<span style="font-size: 10px; color: var(--green-400); font-weight: 600; flex-shrink: 0;">CONNECTED</span>':""}
            </div>
            <div style="font-size: 11.5px; color: var(--text-muted); line-height: 1.4; margin-bottom: 8px;">
              ${n(l.description)}
            </div>
            <div style="font-family: var(--ff-mono); font-size: 10.5px; color: var(--text-dim); background: var(--surface-card); padding: 5px 8px; border-radius: var(--radius-sm); border: 1px solid var(--border-subtle); overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
              <code>${n(g)}</code>
            </div>
            ${l.envFields.length>0?`
              <div style="font-size: 10.5px; color: var(--amber-400); margin-top: 6px; display: flex; align-items: center; gap: 4px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                <span>Needs:</span>
                <code style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${l.envFields.map((u)=>n(u.key)).join(", ")}</code>
              </div>
            `:""}
          </div>

          <div style="display: flex; justify-content: flex-end; margin-top: 12px; gap: 6px;">
            <button class="btn btn-primary" style="font-size: 11.5px; padding: 4px 10px;" onclick="window.app.selectTemplate('${n(l.id)}')">
              ${c?"Configure Another":"Setup"}
            </button>
          </div>
        </div>
      `}).join("")}selectTemplate(e){let t=V.find((l)=>l.id===e);if(!t)return;let r=document.getElementById("cfg-tmpl-title"),s=document.getElementById("cfg-tmpl-desc"),a=document.getElementById("cfg-tmpl-form");if(r)r.textContent=`Configure ${t.name} Server`;if(s)s.textContent=t.description;let i=p.getState().config.mcpServers||{},o=t.id;if(i[o]){let l=2;while(i[`${t.id}-${l}`])l++;o=`${t.id}-${l}`}if(a){let l="";if(t.envFields.length>0)l=`
          <div style="margin-top: 14px; margin-bottom: 6px; font-weight: 700; font-size: 11px; text-transform: uppercase; color: var(--amber-400); letter-spacing: 0.5px;">
            Environment Variables &amp; API Keys
          </div>
          ${t.envFields.map((c)=>`
            <div class="form-group">
              <label class="form-label">${n(c.label)} ${c.required?'<span style="color: var(--red-400);">*</span>':"(Optional)"}</label>
              <input type="password" class="form-input tmpl-env-input" data-key="${n(c.key)}" placeholder="${n(c.placeholder||"")}">
              ${c.description?`<div style="font-size: 10.5px; color: var(--text-dim); margin-top: 3px;">${n(c.description)}</div>`:""}
            </div>
          `).join("")}
        `;a.innerHTML=`
        <div class="form-group">
          <label class="form-label">Server Identifier (Name)</label>
          <input type="text" class="form-input" id="cfg-srv-id" value="${n(o)}">
          <div style="font-size: 10.5px; color: var(--text-dim); margin-top: 3px;">Must be unique across all configured servers.</div>
        </div>
        <div class="form-group">
          <label class="form-label">Command Line Arguments</label>
          <input type="text" class="form-input" id="cfg-srv-args" value="${n(t.defaultArgs.join(" "))}" placeholder="${n(t.argsPlaceholder||"")}">
          <div style="font-size: 10.5px; color: var(--text-dim); margin-top: 3px;">Executable: <code>${n(t.command)}</code></div>
        </div>
        ${l}
        <details style="margin-top: 14px; background: rgba(0,0,0,0.2); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 8px 12px;">
          <summary style="font-size: 11.5px; font-weight: 600; color: var(--amber-400); cursor: pointer;">
            Fault Tolerance &amp; Process Supervision (Optional)
          </summary>
          <div style="margin-top: 10px; display: grid; grid-template-columns: 1fr 1fr; gap: 8px;">
            <div>
              <label class="form-label" style="font-size: 10.5px;">Failure Threshold</label>
              <input type="number" class="form-input" id="cfg-srv-ft" placeholder="3" value="3">
            </div>
            <div>
              <label class="form-label" style="font-size: 10.5px;">Cooldown (ms)</label>
              <input type="number" class="form-input" id="cfg-srv-cd" placeholder="30000" value="30000">
            </div>
            <div>
              <label class="form-label" style="font-size: 10.5px;">Auto-Restart</label>
              <select class="form-input" id="cfg-srv-autorestart">
                <option value="true">Enabled (Default)</option>
                <option value="false">Disabled</option>
              </select>
            </div>
            <div>
              <label class="form-label" style="font-size: 10.5px;">Max Restarts</label>
              <input type="number" class="form-input" id="cfg-srv-maxrestarts" placeholder="5" value="5">
            </div>
          </div>
        </details>
      `}this.openModal({kind:"configure-template",templateId:e})}async submitTemplateServer(){let e=p.getState().activeModal;if(e.kind!=="configure-template")return;let t=V.find((v)=>v.id===e.templateId);if(!t)return;let r=document.getElementById("cfg-srv-id")?.value.trim(),s=document.getElementById("cfg-srv-args")?.value.trim();if(!r){alert("Server identifier is required");return}let i=p.getState().config.mcpServers||{};if(i[r]){if(!confirm(`Server '${r}' already exists. Do you want to overwrite its configuration?`))return}let o=s?s.split(/\s+/).filter(Boolean):[],l={},c=document.querySelectorAll(".tmpl-env-input");for(let v of Array.from(c)){let h=v.getAttribute("data-key"),d=v.value.trim(),m=t.envFields.find((y)=>y.key===h);if(m?.required&&!d){alert(`Required field '${m.label}' is missing.`);return}if(h&&d)l[h]=d}let g={command:t.command,args:o,requireToolPins:i[r]?.requireToolPins};if(Object.keys(l).length>0)g.env=l;g.resilience=this.readServerResilience("cfg");let u=await b.upsertServer(r,g);if(u.ok)this.closeModals(),await this.refreshData();else alert(`Failed to save server: ${u.error}`)}readServerResilience(e){let t=(o)=>document.querySelector(`#${e}-srv-${o}`)?.value.trim(),r=t("ft"),s=t("cd"),a=t("autorestart"),i=t("maxrestarts");if(!r&&!s&&!a&&!i)return;return{failureThreshold:r?Number(r):3,cooldownMs:s?Number(s):3e4,autoRestart:a!=="false",maxRestarts:i?Number(i):5}}async openImportModal(){let e=document.getElementById("modal-eco-list");if(!e)return;e.innerHTML='<div style="color: var(--text-dim); padding: 12px; text-align: center;">Scanning IDE configs...</div>';let t=this.modalGate.next();p.setState({activeModal:{kind:"import-ecosystem",state:G(),importing:!1}});try{let r=await b.getEcosystemSources();if(!this.modalGate.isCurrent(t))return;let s=r.sources||[];if(p.setState({activeModal:{kind:"import-ecosystem",state:ee(s),importing:!1}}),s.length>0)e.innerHTML=s.map((a)=>`
          <label style="display: flex; align-items: center; gap: 10px; background: var(--surface); padding: 10px 14px; border-radius: var(--radius-sm); border: 1px solid var(--border); cursor: pointer;">
            <input type="checkbox" class="eco-checkbox" value="${n(a.path)}" checked>
            <div>
              <div style="font-weight: 600; color: var(--text-main);">${n(a.name)}</div>
              <div style="font-size: 11px; color: var(--text-dim);">${a.server_count} servers (${n(a.servers.join(", "))})</div>
            </div>
          </label>
        `).join("");else e.innerHTML='<div style="color: var(--text-dim); padding: 12px; text-align: center;">No external MCP configuration files found on this system.</div>'}catch{if(!this.modalGate.isCurrent(t))return;p.setState({activeModal:{kind:"import-ecosystem",state:Q("Failed to scan ecosystem sources."),importing:!1}}),e.innerHTML='<div style="color: var(--red-400); padding: 12px; text-align: center;">Failed to scan ecosystem sources.</div>'}}async submitImport(){let e=p.getState().activeModal;if(e.kind!=="import-ecosystem"||e.importing)return;let t=document.querySelectorAll(".eco-checkbox:checked");if(t.length===0){alert("No sources selected");return}p.setState({activeModal:{...e,importing:!0}});try{for(let r of Array.from(t))await b.importConfig(r.value,!1);this.closeModals(),await this.refreshData()}finally{let r=p.getState().activeModal;if(r.kind==="import-ecosystem"&&r.importing)p.setState({activeModal:{...r,importing:!1}})}}async refreshClients(){await this.refreshCollection(()=>b.getClients(),(e)=>e.ok&&Array.isArray(e.clients)?{clients:e.clients}:null,"Failed to scan clients:")}setClientCategoryFilter(e){p.setState({clientFilterCategory:e})}setClientSearchQuery(e){p.setState({clientSearchQuery:e})}async attachClient(e,t){let r=t;if(!r){let s=document.getElementById(`client-prof-${e}`)||document.getElementById(`overview-client-prof-${e}`);if(s)r=s.value||void 0;else r=p.getState().activeProfile||void 0}this.openClientAttachModal(e,r)}openClientAttachModal(e,t){let r=p.getState().config,s=r.mcpHttpServer,a=s?`http://${s.bind==="0.0.0.0"||s.bind==="::"?"127.0.0.1":s.bind||"127.0.0.1"}:${s.port||9191}/mcp`:"",i=document.getElementById("modal-client-title"),o=document.getElementById("modal-client-transport"),l=document.getElementById("modal-client-url"),c=document.getElementById("modal-client-profile"),g=document.getElementById("modal-client-profile-wrap");if(i)i.textContent=`Connect ${e}`;if(o)o.value="stdio";if(l)l.value=a;if(c){let u=Object.keys(r.profiles||{});if(c.innerHTML=`<option value="">All Tools (Default)</option>${u.map((v)=>`<option value="${n(v)}">Profile: ${n(v)}</option>`).join("")}`,c.value=t||"",g)g.style.display=u.length>0?"block":"none"}this.openModal({kind:"client-attach",clientId:e,transport:"stdio",profile:t}),this.updateClientTransportForm()}updateClientTransportForm(){let e=document.getElementById("modal-client-transport")?.value||"stdio",t=p.getState().activeModal;if(t.kind==="client-attach"&&t.transport!==e)p.setState({activeModal:{...t,transport:e}});let r=e==="http",s=document.getElementById("modal-client-http-group"),a=document.getElementById("modal-client-http-status"),i=!!p.getState().config.mcpHttpServer;if(s)s.style.display=r?"block":"none";if(a)a.textContent=i?"Uses the daemon Streamable HTTP endpoint. The daemon must already be running.":"HTTP is unavailable until mcpHttpServer is configured and the daemon is restarted.",a.style.color=i?"var(--text-dim)":"var(--amber-300)"}async submitClientAttach(){let e=p.getState().activeModal;if(e.kind!=="client-attach")return;let t=e.clientId,r=document.getElementById("modal-client-transport")?.value||"stdio",s=document.getElementById("modal-client-profile")?.value||void 0,a=document.getElementById("modal-client-url")?.value.trim()||void 0;if(r==="http"&&!p.getState().config.mcpHttpServer&&!a){alert("Configure mcpHttpServer and restart the daemon, or provide an explicit HTTP endpoint.");return}if(r==="http"&&!a){alert("Enter an HTTP endpoint URL.");return}let i=await b.attachClient(t,s,r,a);if(!i.ok)alert(`Failed to attach client: ${i.error||i.message||"Unknown error"}`);else this.closeModals(),await this.refreshData()}async detachClient(e){if(!confirm("Disconnect Warmplane from this client?"))return;let t=await b.detachClient(e);if(!t.ok)alert(`Failed to detach client: ${t.error||t.message||"Unknown error"}`);else await this.refreshData()}aliasStudio;aliasListMarkup="";aliasForm={mode:{kind:"create"},aliasKind:"tool",reversibilityClass:"",saving:!1,error:""};aliasTests=new Map;syncAliasFormChrome(){let e=this.aliasStudio?.querySelector("#alias-form");if(!e)return;let t=e.querySelector("#alias-form-title"),r=e.querySelector("#alias-save-btn"),s=e.querySelector("#alias-passthrough-container"),a=e.querySelector("#reversibility-editor"),i=e.querySelector("#alias-form-error");if(t)t.textContent=this.aliasForm.mode.kind==="edit"?`Edit alias ${this.aliasForm.mode.name}`:"Create New Alias";if(r)r.textContent=this.aliasForm.saving?"Saving…":this.aliasForm.mode.kind==="edit"?"Update":"Save";if(e.inert=this.aliasForm.saving,this.aliasForm.saving)e.setAttribute("aria-busy","true");else e.removeAttribute("aria-busy");let o=this.aliasForm.aliasKind==="tool";if(s)s.style.display=o?"flex":"none";if(a)a.hidden=!o;if(i)i.textContent=this.aliasForm.error,i.hidden=!this.aliasForm.error}renderAliasStudio(e){if(!this.aliasStudio){let t=document.createElement("div");t.innerHTML=Je();let r=t.querySelector("#alias-form");if(!r)return;Ve(r),xe(r,()=>this.readAliasFields(),async()=>{this.resetAliasForm(),await this.refreshData()}),r.addEventListener("submit",(s)=>{s.preventDefault(),this.createAlias()}),r.addEventListener("focusout",(s)=>this.validateAliasField(s)),r.addEventListener("input",(s)=>this.validateAliasField(s,!0)),r.addEventListener("change",(s)=>this.validateAliasField(s,!0)),t.addEventListener("click",(s)=>this.handleAliasRowAction(s)),this.aliasStudio=t}if(this.aliasStudio.parentElement!==e)e.replaceChildren(this.aliasStudio),this.aliasStudio.querySelectorAll('[role="combobox"]').forEach(O);this.refreshAliasList()}refreshAliasList(){let e=this.aliasStudio?.querySelector("#alias-list");if(!e)return;let t=Ue(this.aliasTests);if(t===this.aliasListMarkup&&e.hasChildNodes())return;this.aliasListMarkup=t;let r=document.activeElement,s=r instanceof HTMLButtonElement&&e.contains(r)?r.dataset:void 0;if(e.innerHTML=t,s)[...e.querySelectorAll("[data-alias-action]")].find((a)=>a.dataset.aliasAction===s.aliasAction&&a.dataset.aliasKind===s.aliasKind&&a.dataset.aliasName===s.aliasName)?.focus({preventScroll:!0})}handleAliasRowAction(e){if(!(e.target instanceof Element))return;let t=e.target.closest("[data-alias-action]");if(!t)return;let{aliasAction:r,aliasKind:s,aliasName:a}=t.dataset;if(a===void 0||s!=="tool"&&s!=="resource"&&s!=="prompt")return;if(r==="test")this.testSavedAlias(a);else if(!this.aliasForm.saving&&r==="edit")this.startEditAlias(s,a);else if(!this.aliasForm.saving&&r==="delete")this.deleteAlias(s,a)}async testSavedAlias(e){if(this.aliasTests.get(e)?.status==="running")return;let t=se("tool",e),r=typeof t==="object"?t.reversibility?.testTarget?.server:void 0;if(!r||!confirm(`Run the saved contract for "${e}" on test server "${r}"?`))return;let s=JSON.stringify(t);this.aliasTests.set(e,{status:"running",savedAlias:s,message:`Running on ${r}…`}),this.refreshAliasList();try{let{ok:a,result:i,error:o}=await b.testUndoContract(e),l=a&&i?.observationally_equivalent,c=l?`Passed on ${i.test_server}. The final state matched the snapshot.`:`Test failed. ${o?.message||i?.error_code||"The final state did not match the snapshot."}`;this.aliasTests.set(e,{status:l?"passed":"failed",savedAlias:s,message:c})}catch{this.aliasTests.set(e,{status:"failed",savedAlias:s,message:"Could not run the test. Check the connection and try again."})}this.refreshAliasList()}startEditAlias(e,t){let r=se(e,t);if(r===void 0)return;let s=typeof r==="object"?r:void 0;this.resetAliasForm();let a=document.getElementById("alias-kind"),i=document.getElementById("alias-name"),o=document.getElementById("alias-target"),l=document.getElementById("alias-summary"),c=document.getElementById("alias-passthrough");if(a)a.value=e;if(i)i.value=t;if(o)o.value=typeof r==="string"?r:r.target;if(l)l.value=s?.summary??"";if(c)c.checked=!!s?.passthrough;this.aliasForm={...this.aliasForm,mode:{kind:"edit",name:t},aliasKind:e,error:""},this.loadReversibilityEditor(e==="tool"?s?.reversibility:void 0),this.syncAliasFormChrome(),i?.focus(),i?.scrollIntoView({behavior:"smooth",block:"nearest"})}resetAliasForm(){if(this.aliasForm.saving)return;let e=this.aliasStudio?.querySelector("#alias-form"),t=document.getElementById("alias-kind"),r=document.getElementById("alias-name"),s=document.getElementById("alias-target"),a=document.getElementById("alias-summary"),i=document.getElementById("alias-passthrough");if(t)t.value="tool";if(r)r.value="";if(s)s.value="";if(a)a.value="";if(i)i.checked=!1;this.aliasForm={mode:{kind:"create"},aliasKind:"tool",reversibilityClass:"",saving:!1,error:""},this.loadReversibilityEditor(void 0),this.clearAliasFieldErrors(),document.querySelectorAll('#alias-form [role="combobox"]').forEach(O),e?.dispatchEvent(new CustomEvent("alias-form-reset")),this.syncAliasFormChrome()}updateAliasKind(e){let t=e==="resource"||e==="prompt"?e:"tool";this.aliasForm={...this.aliasForm,aliasKind:t},this.syncAliasFormChrome(),this.clearAliasFieldErrors(!0)}updateReversibilityEditor(){let e=document.getElementById("reversibility-class");if(!e)return;let t=this.aliasForm.reversibilityClass,r=e.value||"";if(t!==r){if(t==="delayable"&&r!=="delayable")this.setInputValue("hold-window-secs","");if(t==="compensable"&&r!=="compensable")this.setInputValue("daily-limit","");if((t==="reversible"||t==="compensable")&&!(r==="reversible"||r==="compensable"))this.clearUndoContractFields();this.aliasForm={...this.aliasForm,reversibilityClass:r}}document.querySelectorAll("[data-reversibility-class]").forEach((a)=>{let i=(a.dataset.reversibilityClass||"").split(" ");a.hidden=!i.includes(r)}),this.setOptionalSectionVisibility("pre-snapshot"),this.setOptionalSectionVisibility("pre-undo-check"),this.setOptionalSectionVisibility("test-target"),this.clearAliasFieldErrors(!0),this.refreshAliasDependencyError();let s=document.getElementById("reversibility-class-help");if(s){let a={"":"No reversibility contract is configured for this capability.",delayable:"Hold the forward call before dispatch so it can be cancelled.",reversible:"Capture prior state and register an inverse that restores it.",compensable:"Register a compensating action and limit its daily use.",irreversible:"Mark this capability as having no configured inverse."};s.textContent=a[r]||a[""]}}loadReversibilityEditor(e){let t=document.getElementById("reversibility-class");if(!t)return;let r=e?.class||"";t.value=r,this.aliasForm={...this.aliasForm,reversibilityClass:r},this.setInputValue("hold-window-secs",e?.holdWindowSecs?.toString()||""),this.setInputValue("ttl-secs",e?.ttlSecs?.toString()||""),this.setInputValue("daily-limit",e?.dailyLimit?.toString()||""),this.setInputValue("inverse-capability",e?.inverse?.capability||""),this.setJsonInput("inverse-args",e?.inverse?.args),this.setCheckbox("pre-snapshot-enabled",!!e?.preSnapshot),this.setInputValue("pre-snapshot-capability",e?.preSnapshot?.capability||""),this.setJsonInput("pre-snapshot-args",e?.preSnapshot?.args),this.setInputValue("pre-snapshot-capture-json-path",e?.preSnapshot?.captureJsonPath||""),this.setCheckbox("pre-undo-check-enabled",!!e?.preUndoCheck),this.setInputValue("pre-undo-check-capability",e?.preUndoCheck?.capability||""),this.setJsonInput("pre-undo-check-args",e?.preUndoCheck?.args),this.setInputValue("pre-undo-check-capture-json-path",e?.preUndoCheck?.captureJsonPath||""),this.setCheckbox("test-target-enabled",!!e?.testTarget),this.setInputValue("test-target-server",e?.testTarget?.server||""),this.setJsonInput("test-target-args",e?.testTarget?.args),this.updateReversibilityEditor()}clearUndoContractFields(){["ttl-secs","inverse-capability","inverse-args","pre-snapshot-capability","pre-snapshot-args","pre-snapshot-capture-json-path","pre-undo-check-capability","pre-undo-check-args","pre-undo-check-capture-json-path","test-target-server","test-target-args"].forEach((e)=>this.setInputValue(e,"")),["pre-snapshot-enabled","pre-undo-check-enabled","test-target-enabled"].forEach((e)=>this.setCheckbox(e,!1))}setOptionalSectionVisibility(e){let t=document.getElementById(`${e}-enabled`),r=document.querySelector(`[data-optional-field="${e}"]`);if(r)r.hidden=!t?.checked}setInputValue(e,t){let r=document.getElementById(e);if(r)r.value=t}setCheckbox(e,t){let r=document.getElementById(e);if(r)r.checked=t}setJsonInput(e,t){this.setInputValue(e,t?JSON.stringify(t,null,2):"")}showAliasFormError(e){this.aliasForm={...this.aliasForm,error:e},this.syncAliasFormChrome()}updateAliasFieldError(e,t){let r=`${e.id}-error`,s=e.closest(".capability-autocomplete")??(e.id==="test-target-enabled"?e.closest("label"):null)??e,a=s.nextElementSibling;if(!t){if(a?.id===r)a.remove();e.removeAttribute("aria-invalid"),this.setAliasErrorDescription(e,r,!1);return}if(a?.id!==r)a=document.createElement("span"),a.id=r,a.className="alias-field-error",s.after(a);a.textContent=t,e.setAttribute("aria-invalid","true"),this.setAliasErrorDescription(e,r,!0)}setAliasErrorDescription(e,t,r){let s=(e.getAttribute("aria-describedby")||"").split(/\s+/).filter((a)=>a&&a!==t);if(r)s.push(t);if(s.length)e.setAttribute("aria-describedby",s.join(" "));else e.removeAttribute("aria-describedby")}clearAliasFieldErrors(e=!1){this.aliasStudio?.querySelectorAll("#alias-form [aria-invalid]").forEach((t)=>{if(!e||t.closest("[hidden]"))this.updateAliasFieldError(t)})}validateAliasField(e,t=!1){let r=e.target;if(this.aliasForm.saving||!(r instanceof HTMLElement)||!r.id||r.closest("[hidden]"))return;if(t&&!r.hasAttribute("aria-invalid"))return;this.updateAliasFieldError(r,this.readAliasFields().errors.get(r.id))}refreshAliasDependencyError(){let e=document.getElementById("test-target-enabled");if(e?.hasAttribute("aria-invalid"))this.updateAliasFieldError(e,this.readAliasFields().errors.get(e.id))}readAliasFields(){let e=new Map,t=(d,m)=>{let y=document.getElementById(d)?.value.trim();if(!y)e.set(d,`${m} is required.`);return y||void 0};if(t("alias-name","Public alias"),t("alias-target","Canonical target"),document.getElementById("alias-kind").value!=="tool")return{contract:void 0,errors:e};let r=document.getElementById("reversibility-class")?.value||"";if(!r)return{contract:null,errors:e};let s=(d,m,y)=>{let f=document.getElementById(d),w=f?.value.trim()||"";if(f?.validity.badInput){e.set(d,`${m} must be a positive whole number.`);return}if(!w){if(y)e.set(d,`${m} is required.`);return}let S=Number(w);if(!Number.isSafeInteger(S)||S<1){e.set(d,`${m} must be a positive whole number.`);return}return S},a=(d,m)=>{let y=document.getElementById(d)?.value.trim()||"";if(!y){e.set(d,`${m} is required and must be a JSON object.`);return}try{let f=JSON.parse(y);if(!f||typeof f!=="object"||Array.isArray(f)){e.set(d,`${m} must be a JSON object.`);return}return f}catch{e.set(d,`${m} contains invalid JSON.`);return}};if(r==="delayable"){let d=s("hold-window-secs","Hold window",!1);return{contract:{class:r,holdWindowSecs:d},errors:e}}if(r==="irreversible")return{contract:{class:r},errors:e};let i=t("inverse-capability","Inverse capability"),o=a("inverse-args","Inverse arguments"),l=s("ttl-secs","Undo window",!1),c=r==="compensable"?s("daily-limit","Daily limit",!0):void 0,g={class:r,...l===void 0?{}:{ttlSecs:l},...c===void 0?{}:{dailyLimit:c},...i&&o?{inverse:{capability:i,args:o}}:{}},u=(d)=>{if(!document.getElementById(`${d}-enabled`)?.checked)return;let y=t(`${d}-capability`,d==="pre-snapshot"?"Snapshot capability":"Drift-check capability"),f=a(`${d}-args`,d==="pre-snapshot"?"Snapshot arguments":"Drift-check arguments"),w=document.getElementById(`${d}-capture-json-path`)?.value.trim()||void 0;return y&&f?{capability:y,args:f,...w?{captureJsonPath:w}:{}}:void 0},v=u("pre-snapshot"),h=u("pre-undo-check");if(v)g.preSnapshot=v;if(h)g.preUndoCheck=h;if(document.getElementById("test-target-enabled")?.checked){let d=t("test-target-server","Test server"),m=a("test-target-args","Test arguments");if(!document.getElementById("pre-snapshot-enabled").checked)e.set("test-target-enabled","Enable and configure a pre-call snapshot to test this contract.");if(d&&m)g.testTarget={server:d,args:m}}return{contract:g,errors:e}}async createAlias(){let e=document.getElementById("alias-form");if(!e||this.aliasForm.saving)return;let t=this.aliasForm.aliasKind,r=document.getElementById("alias-name")?.value.trim(),s=document.getElementById("alias-target")?.value.trim(),a=document.getElementById("alias-summary")?.value.trim()||void 0,i=document.getElementById("alias-passthrough")?.checked||!1;this.showAliasFormError("");let{contract:o,errors:l}=this.readAliasFields();if(this.clearAliasFieldErrors(),l.size){let u=[...e.elements].filter((v)=>v instanceof HTMLElement&&l.has(v.id));u.forEach((v)=>this.updateAliasFieldError(v,l.get(v.id))),u[0]?.focus();return}if(t==="tool"&&i&&!/^[a-zA-Z0-9_-]{1,64}$/.test(r)){let u=r.replace(/[^a-zA-Z0-9_-]/g,"_").substring(0,64);if(!confirm(`MCP tool names must match ^[a-zA-Z0-9_-]{1,64}$.

'${r}' will be exported to MCP clients as '${u}'.

Do you want to proceed?`))return}let c=se(t,r),g=typeof c==="object"?c.description:void 0;e.querySelectorAll('[role="combobox"]').forEach(O),this.aliasForm={...this.aliasForm,saving:!0,error:""},this.syncAliasFormChrome();try{let u=await b.updateAlias(t,r,s,a,g,i,o);if(!u.ok){this.showAliasFormError(u.error||"Alias configuration could not be saved.");return}}catch(u){this.showAliasFormError(u?.message||"Alias configuration could not be saved.");return}finally{this.aliasForm={...this.aliasForm,saving:!1},this.syncAliasFormChrome()}if(e.isConnected)this.resetAliasForm();else this.aliasStudio=void 0;await this.refreshData()}async deleteAlias(e,t){try{let r=await b.updateAlias(e,t);if(!r.ok){this.showAliasFormError(r.error||"Alias could not be deleted.");return}await this.refreshData()}catch{this.showAliasFormError("Alias could not be deleted. Check the connection and try again.")}}async reloadFromDisk(){try{let e=await b.reloadConfig();if(e.ok){let t="Hot-reload completed successfully!";if(e.mounted&&e.mounted.length>0)t+=`
Mounted: ${e.mounted.join(", ")}`;if(e.unmounted&&e.unmounted.length>0)t+=`
Unmounted: ${e.unmounted.join(", ")}`;if(e.warnings&&e.warnings.length>0)t+=`
Warnings:
${e.warnings.join(`
`)}`;alert(t)}else alert(`Hot-reload failed: ${e.error||"Unknown error"}`)}catch(e){alert(`Error reaching daemon: ${e.message}`)}await this.refreshData()}renderTopProfileSelector(){let e=document.getElementById("top-profile-selector");if(!e)return;let t=p.getState(),r=t.config.profiles||{},s=Object.keys(r),a=t.activeProfile,i='<option value="">All Servers (Unrestricted)</option>';for(let o of s){let l=a===o?"selected":"";i+=`<option value="${n(o)}" ${l}>Profile: ${n(o)}</option>`}e.innerHTML=i}async setActiveProfile(e){p.setState({activeProfile:e||null,tasks:[],taskError:null}),await this.refreshData()}openAddProfileModal(){let e=document.getElementById("modal-prof-title");if(e)e.textContent="Create Profile";let t=document.getElementById("modal-prof-name"),r=document.getElementById("modal-prof-desc");if(t)t.value="",t.disabled=!1;if(r)r.value="";let s=document.getElementById("modal-prof-allow"),a=document.getElementById("modal-prof-deny"),i=document.getElementById("modal-prof-hitl"),o=document.getElementById("modal-prof-redact");if(s)s.value="";if(a)a.value="";if(i)i.value="";if(o)o.value="";this.renderProfileServerCheckboxes([]),this.openModal({kind:"profile-editor",mode:"create"})}openEditProfileModal(e){let r=p.getState().config.profiles?.[e];if(!r)return;let s=document.getElementById("modal-prof-title");if(s)s.textContent=`Edit Profile: ${e}`;let a=document.getElementById("modal-prof-name"),i=document.getElementById("modal-prof-desc");if(a)a.value=e,a.disabled=!0;if(i)i.value=r.description||"";let o=document.getElementById("modal-prof-allow"),l=document.getElementById("modal-prof-deny"),c=document.getElementById("modal-prof-hitl"),g=document.getElementById("modal-prof-redact"),u=r.policy;if(o)o.value=(u?.allow||[]).join(", ");if(l)l.value=(u?.deny||[]).join(", ");if(c)c.value=(u?.require_approval||u?.requireApproval||[]).join(", ");if(g)g.value=(u?.redact_keys||u?.redactKeys||[]).join(", ");this.renderProfileServerCheckboxes(r.servers||[]),this.openModal({kind:"profile-editor",mode:"edit",profileName:e})}renderProfileServerCheckboxes(e){let t=document.getElementById("modal-prof-servers-list");if(!t)return;let r=p.getState(),s=Object.keys(r.config.mcpServers||{});if(s.length===0){t.innerHTML='<div style="font-size: 11.5px; color: var(--text-dim);">No MCP servers configured yet. Add servers first.</div>';return}t.innerHTML=s.map((a)=>{let i=e.includes(a)?"checked":"";return`
        <label style="display: flex; align-items: center; gap: 8px; font-size: 12px; cursor: pointer; padding: 4px 6px; border-radius: var(--radius-sm); transition: background 0.15s;" onmouseover="this.style.background='var(--surface-hover)'" onmouseout="this.style.background='transparent'">
          <input type="checkbox" class="prof-server-checkbox" value="${n(a)}" ${i} style="accent-color: var(--amber-400);">
          <span style="font-family: var(--ff-mono); font-weight: 600; color: var(--text-main);">${n(a)}</span>
        </label>
      `}).join("")}async saveProfile(){let e=document.getElementById("modal-prof-name"),t=document.getElementById("modal-prof-desc"),r=e?.value.trim(),s=t?.value.trim();if(!r){alert("Please enter a profile name");return}let a=document.querySelectorAll(".prof-server-checkbox:checked"),i=[];if(a.forEach((f)=>{i.push(f.value)}),i.length===0){alert("Please select at least one server to include in this constellation");return}let o=(f)=>{if(!f)return[];return f.split(",").map((w)=>w.trim()).filter((w)=>w.length>0)},l=document.getElementById("modal-prof-allow"),c=document.getElementById("modal-prof-deny"),g=document.getElementById("modal-prof-hitl"),u=document.getElementById("modal-prof-redact"),v=o(l?.value),h=o(c?.value),d=o(g?.value),m=o(u?.value),y=void 0;if(v.length>0||h.length>0||d.length>0||m.length>0)y={allow:v,deny:h,requireApproval:d,redactKeys:m};try{let f=await b.upsertProfile(r,i,s||void 0,y);if(f.ok)this.closeModals(),await this.refreshData();else alert(`Failed to save profile: ${f.error||"Unknown error"}`)}catch(f){alert(`Error saving profile: ${f.message}`)}}async deleteProfile(e){if(!confirm(`Are you sure you want to delete profile '${e}'?`))return;try{let t=await b.deleteProfile(e);if(t.ok){if(p.getState().activeProfile===e)p.setState({activeProfile:null});await this.refreshData()}else alert(`Failed to delete profile: ${t.error||"Unknown error"}`)}catch(t){alert(`Error deleting profile: ${t.message}`)}}async toggleServerInProfile(e,t,r){let a=p.getState().config.profiles?.[e];if(!a)return;let i=[...a.servers||[]];if(r){if(!i.includes(t))i.push(t)}else if(i=i.filter((o)=>o!==t),i.length===0){alert("A profile must contain at least one server. To remove the profile, delete it in the Profiles tab.");return}try{let o=await b.upsertProfile(e,i,a.description,a.policy);if(o.ok)await this.refreshData();else alert(`Failed to update profile constellation: ${o.error||"Unknown error"}`)}catch(o){alert(`Error updating profile constellation: ${o.message}`)}}openModal(e){this.modalGate.invalidate(),p.setState({activeModal:e})}syncModalBackdrop(e){let t=bt[e.kind];document.querySelectorAll(".modal-backdrop").forEach((r)=>{r.classList.toggle("active",r.id===t)})}closeModals(){if(this.modalGate.invalidate(),p.getState().activeModal.kind!=="none")p.setState({activeModal:{kind:"none"}});else this.syncModalBackdrop({kind:"none"})}}var Ze=new Ye;window.app=Ze;window.addEventListener("DOMContentLoaded",()=>Ze.init());

class pe{baseUrl;approvalToken="";trustToken="";constructor(e=""){this.baseUrl=e}setApprovalToken(e){this.approvalToken=e}setTrustToken(e){this.trustToken=e}hasTrustToken(){return!!this.trustToken}hasApprovalToken(){return!!this.approvalToken}headers(e,t=!1,r){let s=new Headers;if(e)s.set("Authorization",`Bearer ${e}`);if(t)s.set("Content-Type","application/json");if(r)s.set("X-Warmplane-Profile",r);return s}approvalHeaders(e=!1,t){return this.headers(this.approvalToken||this.trustToken,e,t)}async listToolPins(e=this.trustToken){return this.requestToolPins(e)}async approveToolPin(e){return this.requestToolPins(this.trustToken,e)}async requestToolPins(e,t){let r=await fetch(`${this.baseUrl}/v1/config/tool-pins${t?"/approve":""}`,{method:t?"POST":"GET",headers:this.headers(e,!!t),body:t?JSON.stringify(t):void 0}),s=await r.json();if(r.ok&&s.ok)return{pins:s.pins};return{error:H(s,"Could not load or approve tool definitions.")}}async getConfig(){return(await fetch(`${this.baseUrl}/v1/config`,{headers:this.headers(this.trustToken||this.approvalToken)})).json()}async listCapabilities(e){let t=this.approvalHeaders(!1,e);return(await fetch(`${this.baseUrl}/v1/capabilities`,{headers:t})).json()}async listResources(e){let t=this.approvalHeaders(!1,e);return(await fetch(`${this.baseUrl}/v1/resources`,{headers:t})).json()}async readResource(e,t){return this.timedPost("/v1/resources/read",e,t)}async timedPost(e,t,r){let s=performance.now(),a=this.approvalHeaders(!0,r),n=await fetch(`${this.baseUrl}${e}`,{method:"POST",headers:a,body:JSON.stringify(t)}),i=performance.now()-s,l=await n.json();return{status:n.status,durationMs:i,data:l}}async listPrompts(e){let t=this.approvalHeaders(!1,e);return(await fetch(`${this.baseUrl}/v1/prompts`,{headers:t})).json()}async getPrompt(e,t){return this.timedPost("/v1/prompts/get",e,t)}async getCatalogEvents(e){let t=e?`?after=${encodeURIComponent(e)}`:"";return(await fetch(`${this.baseUrl}/v1/catalog/events${t}`,{headers:this.approvalHeaders()})).json()}async callCapability(e,t){return this.timedPost("/v1/tools/call",e,t)}async batchCallCapabilities(e,t){return this.timedPost("/v1/tools/batch_call",{steps:e},t)}async cancelOperation(e){return(await fetch(`${this.baseUrl}/v1/operations/${encodeURIComponent(e)}/cancel`,{method:"POST"})).json()}async completeArgument(e){return(await fetch(`${this.baseUrl}/v1/completion/complete`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)})).json()}async upsertServer(e,t,r=!1){return(await fetch(`${this.baseUrl}/v1/config/servers`,{method:"POST",headers:this.headers(this.trustToken,!0),body:JSON.stringify({name:e,server:t,preserve_unedited:r})})).json()}async deleteServer(e){return(await fetch(`${this.baseUrl}/v1/config/servers/${encodeURIComponent(e)}`,{method:"DELETE",headers:this.headers(this.trustToken)})).json()}async restartServer(e){return(await fetch(`${this.baseUrl}/v1/config/servers/${encodeURIComponent(e)}/restart`,{method:"POST",headers:this.headers(this.trustToken)})).json()}async upsertProfile(e,t,r,s){return(await fetch(`${this.baseUrl}/v1/config/profiles`,{method:"POST",headers:this.headers(this.trustToken,!0),body:JSON.stringify({name:e,servers:t,description:r,policy:s})})).json()}async deleteProfile(e){return(await fetch(`${this.baseUrl}/v1/config/profiles/${encodeURIComponent(e)}`,{method:"DELETE",headers:this.headers(this.trustToken)})).json()}async getEcosystemSources(){return(await fetch(`${this.baseUrl}/v1/config/ecosystem`,{headers:this.headers(this.trustToken)})).json()}async importConfig(e,t=!1){return(await fetch(`${this.baseUrl}/v1/config/import`,{method:"POST",headers:this.headers(this.trustToken,!0),body:JSON.stringify({source_path:e,overwrite:t})})).json()}async savePolicy(e){let t={allow:e.allow||[],deny:e.deny||[],redactKeys:e.redact_keys||e.redactKeys||[],resultSanitization:e.resultSanitization,requireApproval:e.require_approval||e.requireApproval||[],approvalTimeoutSecs:e.approvalTimeoutSecs||e.approval_timeout_secs||300,holdWindowSecs:e.holdWindowSecs,webhook:e.webhook};return(await fetch(`${this.baseUrl}/v1/config/policy`,{method:"POST",headers:this.headers(this.trustToken,!0),body:JSON.stringify(t)})).json()}async listTasks(e){return(await fetch(`${this.baseUrl}/v1/tasks`,{headers:this.approvalHeaders(!1,e)})).json()}async listUndo(e=0,t=50){return(await fetch(`${this.baseUrl}/v1/undo?offset=${e}&limit=${t}`)).json()}async reversibility(e,t,r){return(await fetch(`${this.baseUrl}/v1/config/reversibility/${e}`,{method:"POST",headers:this.headers(this.trustToken,!0,r),body:JSON.stringify(t)})).json()}async testUndoContract(e){return(await fetch(`${this.baseUrl}/v1/undo/test`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({alias:e})})).json()}async executeUndo(e){return(await fetch(`${this.baseUrl}/v1/undo/${encodeURIComponent(e)}/execute`,{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"})).json()}async rollbackWorkItem(e){return(await fetch(`${this.baseUrl}/v1/undo/work-items/${encodeURIComponent(e)}/rollback`,{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"})).json()}async getTask(e,t){return(await fetch(`${this.baseUrl}/v1/tasks/${encodeURIComponent(e)}`,{headers:this.approvalHeaders(!1,t)})).json()}async updateTask(e,t,r){return(await fetch(`${this.baseUrl}/v1/tasks/${encodeURIComponent(e)}/update`,{method:"POST",headers:this.approvalHeaders(!0,r),body:JSON.stringify({inputResponses:t})})).json()}async cancelTask(e,t,r){return(await fetch(`${this.baseUrl}/v1/tasks/${encodeURIComponent(e)}/cancel`,{method:"POST",headers:this.approvalHeaders(!0,r),body:JSON.stringify({reason:t})})).json()}async listApprovals(){return(await fetch(`${this.baseUrl}/v1/approvals`,{headers:this.approvalHeaders()})).json()}async approveTicket(e,t){return(await fetch(`${this.baseUrl}/v1/approvals/${encodeURIComponent(e)}/approve`,{method:"POST",headers:this.approvalHeaders(!0),body:JSON.stringify({modified_args:t})})).json()}async rejectTicket(e,t){return(await fetch(`${this.baseUrl}/v1/approvals/${encodeURIComponent(e)}/reject`,{method:"POST",headers:this.approvalHeaders(!0),body:JSON.stringify({reason:t})})).json()}async updateAlias(e,t,r,s,a,n,i){return(await fetch(`${this.baseUrl}/v1/config/alias`,{method:"POST",headers:this.headers(this.trustToken,!0),body:JSON.stringify({kind:e,alias:t,target:r,summary:s,description:a,passthrough:n,reversibility:i})})).json()}async reloadConfig(){return(await fetch(`${this.baseUrl}/v1/config/reload`,{method:"POST",headers:this.headers(this.trustToken)})).json()}async listAuditEvents(e){let t=new URLSearchParams;if(e?.actor_id)t.set("actor_id",e.actor_id);if(e?.server_id&&e.server_id!=="all")t.set("server_id",e.server_id);if(e?.capability_id)t.set("capability_id",e.capability_id);if(e?.event_type&&e.event_type!=="all")t.set("event_type",e.event_type);if(e?.status&&e.status!=="all")t.set("status",e.status);if(e?.trace_id)t.set("trace_id",e.trace_id);if(e?.request_id)t.set("request_id",e.request_id);if(e?.search)t.set("search",e.search);if(e?.limit)t.set("limit",String(e.limit));if(e?.offset!==void 0)t.set("offset",String(e.offset));let r=t.toString();return(await fetch(`${this.baseUrl}/v1/audit/events${r?`?${r}`:""}`)).json()}getAuditExportUrl(e,t="csv"){let r=new URLSearchParams;if(r.set("format",t),e?.actor_id)r.set("actor_id",e.actor_id);if(e?.server_id&&e.server_id!=="all")r.set("server_id",e.server_id);if(e?.capability_id)r.set("capability_id",e.capability_id);if(e?.event_type&&e.event_type!=="all")r.set("event_type",e.event_type);if(e?.status&&e.status!=="all")r.set("status",e.status);if(e?.trace_id)r.set("trace_id",e.trace_id);if(e?.request_id)r.set("request_id",e.request_id);if(e?.search)r.set("search",e.search);return`${this.baseUrl}/v1/audit/export?${r.toString()}`}async verifyAuditChain(){return(await fetch(`${this.baseUrl}/v1/audit/verify`)).json()}async getAuditStats(){return(await fetch(`${this.baseUrl}/v1/audit/stats`)).json()}async getClients(){return(await fetch(`${this.baseUrl}/v1/clients`)).json()}async attachClient(e,t,r="stdio",s){return(await fetch(`${this.baseUrl}/v1/clients/${encodeURIComponent(e)}/attach`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({profile:t||void 0,transport:r,http_url:s||void 0})})).json()}async detachClient(e){return(await fetch(`${this.baseUrl}/v1/clients/${encodeURIComponent(e)}/detach`,{method:"POST",headers:{"Content-Type":"application/json"}})).json()}async testWebhook(e,t){return(await fetch(`${this.baseUrl}/v1/webhooks/test`,{method:"POST",headers:this.headers(this.trustToken,!0),body:JSON.stringify({url:e||void 0,format:t||void 0})})).json()}async getSecrets(){return(await fetch(`${this.baseUrl}/v1/secrets`)).json()}async saveSecret(e,t,r){return(await fetch(`${this.baseUrl}/v1/secrets`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({key:e,value:t,service:r})})).json()}async deleteSecret(e){return(await fetch(`${this.baseUrl}/v1/secrets/${encodeURIComponent(e)}`,{method:"DELETE"})).json()}}function H(e,t){return e.message||(typeof e.error==="string"?e.error:e.error?.message)||t}var b=new pe;function Y(e){return e===void 0?{status:"loading"}:{status:"loading",data:e}}function ue(e){return{status:"ready",data:e}}function ge(e,t){return t===void 0?{status:"error",error:e}:{status:"error",error:e,data:t}}function ve(e){return e.status==="ready"}class J{epoch=0;next(){return++this.epoch}invalidate(){this.epoch++}current(){return this.epoch}isCurrent(e){return e===this.epoch}}class me{state={configPath:"mcp_servers.json",config:{mcpServers:{}},configState:Y(),auth:{trustAdmin:!1,approvalOperator:!1},sseStatus:"connecting",serverStatuses:{},circuitBreakers:[],clients:[],clientFilterCategory:"all",clientSearchQuery:"",secrets:[],clientsCollapsed:!1,capabilities:[],capabilitiesHiddenByPolicy:0,resources:[],resourcesHiddenByPolicy:0,prompts:[],promptsHiddenByPolicy:0,catalogEvents:[],tasks:[],taskError:null,undoEntries:[],undoError:null,undoOffset:0,undoTotal:0,undoLoading:!1,taskFilterStatus:"all",approvals:[],approvalError:null,auditEvents:[],auditTotal:0,auditFilters:{search:"",status:"all",eventType:"all",serverId:"all",limit:25,offset:0},auditSelectedEvent:null,auditStats:null,auditVerification:null,selectedCapabilityId:null,selectedResourceId:null,selectedPromptId:null,playgroundMode:"tools",playgroundArgs:{},isExecuting:!1,playgroundAsyncTask:!1,activeRequestId:null,isBatchModalOpen:!1,batchSteps:[{id:"step_1",capability_id:"",argsJson:"{}",continue_on_error:!1},{id:"step_2",capability_id:"",argsJson:"{}",continue_on_error:!0}],activeTab:"overview",activeProfile:null,eventLogs:[],executionResult:null,resourceReadResult:null,promptGetResult:null,metrics:{totalCatalogRequests:0,totalEtagHits:0,totalToolCalls:0,totalToolDurationUs:0}};listeners=[];batchDepth=0;batchDirty=!1;getState(){return this.state}setState(e){if(this.state={...this.state,...e},this.batchDepth>0){this.batchDirty=!0;return}this.notify()}batch(e){this.batchDepth++;try{e()}finally{if(this.batchDepth--,this.batchDepth===0&&this.batchDirty)this.batchDirty=!1,this.notify()}}notify(){this.listeners.forEach((e)=>e(this.state))}subscribe(e){return this.listeners.push(e),()=>{this.listeners=this.listeners.filter((t)=>t!==e)}}addEventLog(e,t,r,s){let n=[{time:new Date().toLocaleTimeString(),method:e,target:t,status:r,latency:s},...this.state.eventLogs].slice(0,50);this.setState({eventLogs:n})}}var p=new me;function fe(){return`<section data-reversibility-recorder data-reversibility-class="reversible" hidden style="padding-top:12px;margin-top:12px;border-top:1px solid var(--border);">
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
  </section>`}function Qe(e,t){let{contract:r,errors:s}=t(),a=(n)=>e.querySelector(`#${n}`)?.value.trim()||"";if(s.size)throw Error(s.values().next().value);if(r?.class!=="reversible"||!r.ttlSecs||!r.preSnapshot||!r.preUndoCheck||!r.inverse||!r.testTarget)throw Error("Set an undo window, snapshot, drift check, inverse, and isolated test target.");return{alias:a("alias-name"),profile:p.getState().activeProfile||void 0,request:{forward:a("alias-target"),ttlSecs:r.ttlSecs,preSnapshot:r.preSnapshot,inverse:r.inverse,preUndoCheck:r.preUndoCheck,testTarget:r.testTarget}}}function be(e,t,r){let s=e.querySelector("[data-reversibility-recorder]");if(s)new ye(s,()=>Qe(e,t),r).attach(e)}class ye{container;candidate;onSaved;draft;proof;fingerprint="";confirmationToken="";testForward="";working=!1;constructor(e,t,r){this.container=e;this.candidate=t;this.onSaved=r}attach(e){for(let t of["generate","record","activate"])this.control(t).addEventListener("click",()=>void this.run(t));this.control("export").addEventListener("click",()=>this.exportCurrent()),this.confirmation.addEventListener("change",()=>this.render()),e.addEventListener("input",(t)=>{if(t.target===this.confirmation)return;if(this.draft)this.setStatus("Inputs changed. Generate a fresh draft.");this.reset()}),this.render()}exportCurrent(){try{if(this.requireCurrent(this.candidate()),this.draft)Xe(this.draft.contract)}catch{this.setStatus("Inputs changed. Generate a fresh draft.")}}control(e){return this.container.querySelector(`[data-recorder="${e}"]`)}get confirmation(){return this.control("confirm")}render(){this.control("generate").disabled=this.working,this.control("export").disabled=this.working||!this.draft,this.control("record").disabled=this.working||!this.draft||!this.confirmation.checked,this.control("activate").disabled=this.working||!this.proof,this.control("preview").hidden=!this.draft}reset(){this.draft=void 0,this.proof=void 0,this.fingerprint="",this.confirmationToken="",this.testForward="",this.confirmation.checked=!1,this.render()}setStatus(e){this.control("status").textContent=e}async run(e){if(this.working)return;try{let t=this.candidate();if(e!=="generate")this.requireCurrent(t);this.working=!0,this.render();let r=await Ye(t,e,this.draft,this.proof,this.confirmationToken,this.confirmation.checked);await this.accept(e,r,t)}catch(t){if(e==="record")this.reset();this.setStatus(t instanceof Error?t.message:"The recorder request failed.")}finally{this.working=!1,this.render()}}requireCurrent(e){if(JSON.stringify(e)!==this.fingerprint)throw this.reset(),Error("Inputs changed. Generate a fresh draft.")}async accept(e,t,r){if(!t.ok)throw Error(Ze(t));if(e==="activate"){this.reset(),await this.onSaved(),this.setStatus("Tested contract saved.");return}if(this.fingerprint=JSON.stringify(r),this.requireCurrent(this.candidate()),!t.draft)throw Error("The daemon did not return a draft.");this.updatePreview(t,t.draft,r)}updatePreview(e,t,r){this.draft=t,this.confirmationToken=e.confirmationToken??this.confirmationToken,this.testForward=e.testForward??this.testForward,this.proof=e.reviewToken,this.confirmation.checked=!1;let s=r.request.testTarget,a=Object.keys(s.args).map((n)=>`${n}: [REDACTED]`).join(", ");this.control("target").textContent=`Target: ${s.server} · Forward: ${this.testForward} · Arguments: ${a||"none"}`,this.setStatus(this.proof?"Test passed. Cleanup restored the starting state. Activate the reviewed contract when ready.":"Draft validated. Review the target and confirm before starting the test.")}}function Ye(e,t,r,s,a,n){if(t==="generate")return b.reversibility("draft",e.request,e.profile);if(!r)throw Error("Generate a draft first.");let i={draft:e.request,revisions:r.revisions};if(t==="record"){if(!n)throw Error("Confirm the isolated test first.");return b.reversibility("record",{...i,confirmationToken:a,confirmed:n},e.profile)}if(!s)throw Error("Pass the isolated test before activating.");return b.reversibility("activate",{...i,reviewToken:s,alias:e.alias},e.profile)}function Ze(e){let t=typeof e.error==="string"?e.error:e.error?.message,r=e.result?.error_code;if(r==="UNDO_TEST_FORWARD_OUTCOME_UNKNOWN")return"The test action may have taken effect. Check and reset the test fixture before another run.";return t||(r?`Test failed (${r}). Check the test fixture state.`:"The recorder request failed.")}function Xe(e){let t=URL.createObjectURL(new Blob([JSON.stringify(e,null,2)],{type:"application/json"})),r=document.createElement("a");r.href=t,r.download="reversibility-draft.json",r.click(),setTimeout(()=>URL.revokeObjectURL(t),0)}function o(e){if(e===null||e===void 0)return"";return String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;")}var G="approval.requested",Z="tool_pin.quarantined";function he(e){return`
    <form id="result-sanitization-form" data-policy-key="${o(JSON.stringify(e??null))}" class="bento-card col-12 trust-settings" onsubmit="window.app.saveResultSanitization(event)">
      <h2 class="stat-label">Result sanitization</h2>
      <label class="trust-checkbox"><input name="enabled" type="checkbox" ${e?"checked":""}> Inspect upstream results before delivery</label>
      <div class="trust-fields">
        <div class="form-group">
          <label class="form-label" for="result-fields">Structured field names · one per line</label>
          <textarea class="form-textarea" id="result-fields" name="fields" rows="3">${o((e?.fieldNames??[]).join(`
`))}</textarea>
        </div>
        <div class="form-group">
          <label class="form-label" for="result-patterns">Regular expressions · JSON array</label>
          <textarea class="form-textarea" id="result-patterns" name="patterns" rows="3">${o(JSON.stringify(e?.patterns??[],null,2))}</textarea>
        </div>
      </div>
      <div class="form-group">
        <label class="form-label" for="result-exceptions">Opaque content exceptions · JSON array</label>
        <textarea class="form-textarea" id="result-exceptions" name="exceptions" rows="3" spellcheck="false"
          placeholder='[{"server":"reports","kind":"image","mimeType":"image/png"}]'>${o(JSON.stringify(e?.opaqueExceptions??[],null,2))}</textarea>
        <span class="tool-pin-feedback">Opaque content is withheld unless its server, kind, and MIME type match an exception.</span>
      </div>
      <div class="trust-actions">
        <p class="tool-pin-feedback" role="status"></p>
        <button type="submit" class="btn btn-primary">Save result policy</button>
      </div>
    </form>
  `}function B(e,t,r,s="text"){return`
    <div class="form-group">
      <label class="form-label" for="webhook-${e}">${t}</label>
      <input class="form-input" id="webhook-${e}" name="${e}" type="${s}" value="${o(r??"")}" ${s==="password"?'autocomplete="new-password"':""}>
    </div>
  `}function xe(e,t){let r=typeof e==="string"?{url:e}:e,s=[["generic","Generic JSON"],["slack","Slack"],["teams","Microsoft Teams"],["discord","Discord"]];return`
    <form id="chatops-settings-form" data-policy-key="${o(JSON.stringify([e??null,t]))}" class="bento-card col-12 trust-settings" onsubmit="window.app.saveWebhookConfig(event)">
      <h2 class="stat-label">ChatOps and outbound webhooks</h2>
      <div class="trust-fields">
        ${B("url","Destination URL",r?.url,"url")}
        <div class="form-group">
          <label class="form-label" for="webhook-format">Format</label>
          <select class="form-input" id="webhook-format" name="format">
            ${s.map(([a,n])=>`<option value="${a}" ${(r?.format??"generic")===a?"selected":""}>${n}</option>`).join("")}
          </select>
        </div>
        ${B("secret","Webhook signing secret",r?.secret,"password")}
        ${B("secretEnv","Webhook signing secret environment variable",r?.secretEnv??r?.secret_env)}
      </div>
      <fieldset>
        <legend>Signed actions</legend>
        <label class="trust-checkbox"><input name="approvals" type="checkbox" ${r?.events?.includes(G)?"checked":""}> Send signed approval cards</label>
        <label class="trust-checkbox"><input name="quarantine" type="checkbox" ${r?.events?.includes(Z)?"checked":""}> Send tool quarantine notifications</label>
        <div class="trust-fields">
          ${B("callbackUrl","Callback URL ending in /v1/webhooks/actions",r?.callbackUrl??r?.callback_url,"url")}
          ${B("actionRole","Delegated action role",r?.actionRole)}
          ${B("approvalTenant",t?"Approval tenant · required with RBAC":"Approval tenant",r?.approvalTenant)}
          ${B("slackSigningSecret","Slack app signing secret",r?.slackSigningSecret,"password")}
          ${B("slackSigningSecretEnv","Slack signing secret environment variable",r?.slackSigningSecretEnv)}
        </div>
      </fieldset>
      <div class="trust-actions">
        <p class="tool-pin-feedback" role="status"></p>
        <button type="button" class="btn btn-ghost" onclick="window.app.testWebhook()" ${r?.url?"":"disabled"}>Test saved destination</button>
        <button type="submit" class="btn btn-primary">Save webhook settings</button>
      </div>
    </form>
  `}function V(e,t){return String(e.get(t)??"").trim()}function we(e){if(!e.has("enabled"))return;let t=V(e,"fields").split(`
`).map((a)=>a.trim()).filter(Boolean),r=JSON.parse(V(e,"patterns")||"[]");if(!Array.isArray(r)||!r.every((a)=>typeof a==="string"))throw Error("Enter regular expressions as a JSON array of strings.");let s=JSON.parse(V(e,"exceptions")||"[]");if(!Array.isArray(s))throw Error("Enter opaque content exceptions as a JSON array.");return{fieldNames:t,patterns:r,opaqueExceptions:s}}function Se(e,t,r){let s=V(e,"url");if(!s){if(e.has("approvals")||e.has("quarantine"))throw Error("Enter a destination URL for the enabled notifications.");return}let a=typeof t==="object"?t:void 0,n=(a?.events??[]).filter((c)=>c!==G&&c!==Z);if(e.has("approvals"))n.push(G);if(e.has("quarantine"))n.push(Z);let i=(c)=>V(e,c)||void 0,l={...a,url:s,events:n,format:i("format")??"generic",callbackUrl:i("callbackUrl"),actionRole:i("actionRole"),approvalTenant:i("approvalTenant"),secret:i("secret"),secretEnv:i("secretEnv"),slackSigningSecret:i("slackSigningSecret"),slackSigningSecretEnv:i("slackSigningSecretEnv"),callback_url:void 0,secret_env:void 0};return et(l,r),l}function et(e,t){if(e.events?.includes(G)){if(!e.callbackUrl||new URL(e.callbackUrl).pathname!=="/v1/webhooks/actions")throw Error("Use a callback URL ending in /v1/webhooks/actions.");if(!e.actionRole)throw Error("Enter the delegated action role for signed approvals.");if(t&&!e.approvalTenant)throw Error("Enter the approval tenant for signed approvals under RBAC.");if(e.format==="slack"&&!e.slackSigningSecret&&!e.slackSigningSecretEnv)throw Error("Enter the Slack app signing secret or its environment variable.")}if(e.events?.some((s)=>s===G||s===Z)&&!e.secret&&!e.secretEnv)throw Error("Enter the webhook signing secret or its environment variable.")}function ke(){let e=p.getState(),t=e.config.mcpServers||{},r=Object.keys(t),s=r.length,a="";if(r.length===0)a=`
      <div style="grid-column: 1 / -1; padding: 32px; text-align: center; color: var(--text-dim); background: var(--surface-card); border-radius: var(--radius-md); border: 1px dashed var(--border);">
        <div style="font-size: 14px; color: var(--text-main); font-weight: 600; margin-bottom: 6px;">No Upstream MCP Servers Connected</div>
        <div style="font-size: 12px; margin-bottom: 16px;">Initialize connections by adding a server or syncing existing IDE configurations.</div>
        <div style="display: flex; gap: 8px; justify-content: center;">
          <button class="btn btn-primary" onclick="window.app.openTemplateCatalog()">Browse Templates</button>
          <button class="btn btn-ghost" onclick="window.app.openAddServerModal()">+ Add Custom</button>
          <button class="btn btn-ghost" onclick="window.app.openImportModal()">Sync from IDEs</button>
        </div>
      </div>
    `;else a=r.map((S)=>{let P=t[S],D=P.command?"stdio":"http / sse",j=P.command?`${P.command} ${(P.args||[]).join(" ")}`:P.url,M=e.serverStatuses[S]||{status:"connected",protocol_version:"2026-07-28"},U=M.status==="degraded",re=M.status==="error"||M.status==="disconnected",Q=U?"var(--amber-400)":re?"var(--red-400)":"var(--green-400)";return`
        <div class="bento-card col-4" style="background: var(--surface); border: 1px solid var(--border);">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
            <span style="font-weight: 700; color: var(--text-main); display: flex; align-items: center; gap: 6px;">
              <span style="width: 8px; height: 8px; border-radius: 50%; background: ${Q}; display: inline-block;"></span>
              ${o(S)}
            </span>
            <span class="brand-badge">${D}</span>
          </div>
          <div style="font-family: var(--ff-mono); font-size: 11.5px; color: var(--text-dim); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; margin-bottom: 12px;" title="${o(j||"")}">
            ${o(j||"")}
          </div>
          <div style="display: flex; justify-content: space-between; font-size: 11px; color: var(--text-muted); border-top: 1px solid var(--border); padding-top: 8px;">
            <span>Status: <strong style="color: ${Q};">${o(M.status)}</strong></span>
            <span>Protocol: ${M.protocol_version}</span>
          </div>
        </div>
      `}).join("");let n=e.eventLogs.length===0?`
    <div style="padding: 14px; color: var(--text-dim); text-align: center;">No events recorded yet.</div>
  `:e.eventLogs.map((S)=>`
    <div class="feed-row" style="grid-template-columns: 80px 100px 1fr 100px 80px;">
      <span style="color: var(--text-dim);">${o(S.time)}</span>
      <span style="color: var(--cyan-400); font-weight: 600;">${o(S.method)}</span>
      <span style="color: var(--text-main); font-family: var(--ff-mono);">${o(S.target)}</span>
      <span style="color: var(--green-400);">${o(S.status)}</span>
      <span style="color: var(--amber-300); text-align: right;">${o(S.latency)}</span>
    </div>
  `).join(""),i=e.metrics,l=i.totalCatalogRequests,c=i.totalEtagHits,g=l>0?`${(c/l*100).toFixed(1)}%`:"0.0%",u=l>0?`${c} of ${l} requests served via HTTP 304`:"Waiting for client requests",m=i.totalToolCalls,f=m>0?`${(i.totalToolDurationUs/m/1000).toFixed(1)}ms`:"0.0ms",d=m>0?`${m} tool executions processed`:"Local worker task queues warm",v=Object.keys(e.config.capabilityAliases||{}).length+Object.keys(e.config.resourceAliases||{}).length+Object.keys(e.config.promptAliases||{}).length,x=v>0?`${v*18}B / call`:"0B",y=v>0?`${v} active facade aliases pruning prompt size`:"Configure aliases in Studio to reduce prompt size",w=e.tasks||[],k=w.filter((S)=>S.status==="input_required").length,A=w.filter((S)=>S.status==="working"||S.status==="input_required").length,T=e.clients||[],h=T.filter((S)=>S.is_attached).length,E=T.filter((S)=>S.config_exists&&!S.is_attached).length,C=e.clientsCollapsed,_=h>0?`<span class="brand-badge" style="color: var(--green-400); border-color: rgba(52, 211, 153, 0.3); background: rgba(52, 211, 153, 0.1);">${h} Connected</span>`:E>0?`<span class="brand-badge" style="color: var(--amber-300); border-color: rgba(251, 191, 36, 0.3); background: rgba(251, 191, 36, 0.1);">${E} Ready to Connect</span>`:'<span class="brand-badge" style="color: var(--text-dim);">No Apps Detected</span>',R=Object.keys(e.config.profiles||{}),z=e.activeProfile,L=e.clientFilterCategory||"all",O=(e.clientSearchQuery||"").toLowerCase().trim(),N=T.filter((S)=>{if(O){let P=S.name.toLowerCase().includes(O),D=S.id.toLowerCase().includes(O),j=S.category.toLowerCase().includes(O);if(!P&&!D&&!j)return!1}if(L==="connected")return S.is_attached;if(L==="ready")return S.config_exists||S.app_installed;if(L==="ides")return S.category.toLowerCase().includes("ide")||S.category.toLowerCase().includes("extension");if(L==="agents")return S.category.toLowerCase().includes("agent")||S.category.toLowerCase().includes("cli")||S.category.toLowerCase().includes("platform");return!0}),te=N.length===0?'<div style="padding: 16px; text-align: center; color: var(--text-dim); font-size: 11.5px; grid-column: 1 / -1;">No AI clients match current filter.</div>':N.map((S)=>{let{is_attached:P,config_exists:D,app_installed:j}=S,M="rgba(255, 255, 255, 0.2)",U="Not Found";if(P){M="var(--green-400)";let F=S.attached_transport==="http"?"HTTP":"stdio";U=S.attached_profile?`Connected · ${F} (${S.attached_profile})`:`Connected · ${F} (All Tools)`}else if(D)M="var(--amber-300)",U="Ready to Attach";else if(j)M="var(--cyan-400)",U="Installed";let re=R.map((F)=>`
      <option value="${o(F)}" ${z===F||S.attached_profile===F?"selected":""}>${o(F)}</option>
    `).join(""),Q=P?`<button class="btn btn-ghost" style="padding: 2px 7px; font-size: 10px; color: var(--red-400);" onclick="event.stopPropagation(); window.app.detachClient('${o(S.id)}')">Detach</button>`:D||j?`
        <div style="display: flex; align-items: center; gap: 4px;" onclick="event.stopPropagation();">
          ${R.length>0?`
            <select id="overview-client-prof-${o(S.id)}" class="form-input" style="font-size: 10px; padding: 1px 4px; height: 22px; width: 85px;" title="Select profile">
              <option value="" ${!z?"selected":""}>All Tools</option>
              ${re}
            </select>
          `:""}
          <button class="btn btn-primary" style="padding: 2px 7px; font-size: 10px;" onclick="window.app.attachClient('${o(S.id)}')">Connect</button>
        </div>
      `:"";return`
      <div style="background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 8px 12px; display: flex; align-items: center; justify-content: space-between; gap: 8px;">
        <div style="display: flex; align-items: center; gap: 8px; overflow: hidden;">
          <span style="width: 7px; height: 7px; border-radius: 50%; background: ${M}; flex-shrink: 0;"></span>
          <div style="overflow: hidden;">
            <div style="font-weight: 600; font-size: 12px; color: var(--text-main); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${o(S.name)}</div>
            <div style="font-size: 10px; color: var(--text-dim);">${o(U)}</div>
          </div>
        </div>
        ${Q}
      </div>
    `}).join(""),ce=[{id:"all",label:"All"},{id:"ready",label:"Ready / Installed"},{id:"connected",label:"Connected"},{id:"ides",label:"IDEs"},{id:"agents",label:"Agents & CLIs"}].map((S)=>`<button class="btn btn-ghost" style="padding: 2px 8px; font-size: 10.5px; border-radius: 100px; ${L===S.id?"background: var(--amber-400); color: #000; font-weight: 700;":"background: var(--surface); color: var(--text-muted);"}" onclick="event.stopPropagation(); window.app.setClientCategoryFilter('${S.id}')">${S.label}</button>`).join(""),I=`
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
              ${ce}
            </div>
            <input type="text" class="form-input" style="font-size: 10.5px; padding: 2px 8px; width: 140px; height: 22px; border-radius: 100px;" placeholder="Search..." value="${o(e.clientSearchQuery||"")}" onclick="event.stopPropagation();" oninput="window.app.setClientSearchQuery(this.value)">
          </div>
          <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(270px, 1fr)); gap: 8px;">
            ${te}
          </div>
        </div>
      `:""}
    </div>
  `;return`
    <div class="bento-grid">
      <div class="bento-card col-3">
        <div class="stat-label">Token Savings Rate</div>
        <div class="stat-value" style="color: var(--amber-300);">${x}</div>
        <div class="stat-sub">${y}</div>
      </div>
      <div class="bento-card col-3">
        <div class="stat-label">ETag Cache Hit Rate</div>
        <div class="stat-value" style="color: var(--cyan-400);">${g}</div>
        <div class="stat-sub">${u}</div>
      </div>
      <div class="bento-card col-3">
        <div class="stat-label">Tasks &amp; Approvals</div>
        <div class="stat-value" style="color: ${k>0?"var(--amber-400)":"var(--green-400)"};">${k>0?`${k} Pending`:`${A} Active`}</div>
        <div class="stat-sub">${k>0?"Awaiting operator approval":`${w.length} total registered tasks`}</div>
      </div>
      <div class="bento-card col-3">
        <div class="stat-label">Connected Upstreams</div>
        <div class="stat-value" style="color: var(--green-400);">${s}</div>
        <div class="stat-sub">${s>0?"Configured upstream servers":"No active upstream servers"}</div>
      </div>
    </div>

    ${I}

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
        ${n}
      </div>
    </div>
  `}var W=[{id:"github",name:"GitHub",category:"devtools",description:"Explore repositories, issues, pull requests, branches, and commit histories.",badge:"Official / Stdio",command:"npx",defaultArgs:["-y","@modelcontextprotocol/server-github"],envFields:[{key:"GITHUB_PERSONAL_ACCESS_TOKEN",label:"GitHub Personal Access Token",placeholder:"ghp_...",required:!0,description:"Classic or fine-grained token with repo scope."}]},{id:"git",name:"Git (Local)",category:"devtools",description:"Read local Git repository status, diffs, log histories, and commit changes.",badge:"Official / uvx",command:"uvx",defaultArgs:["--with","mcp<2","mcp-server-git","--repository","."],argsPlaceholder:"--with mcp<2 mcp-server-git --repository /path/to/repo",envFields:[]},{id:"filesystem",name:"Filesystem",category:"devtools",description:"Secure, sandboxed access to local files and directories for AI workflows.",badge:"Official / Stdio",command:"npx",defaultArgs:["-y","@modelcontextprotocol/server-filesystem","."],argsPlaceholder:"-y @modelcontextprotocol/server-filesystem /allowed/dir1 /allowed/dir2",envFields:[]},{id:"memory",name:"Memory Graph",category:"devtools",description:"Persistent knowledge-graph based memory for multi-turn agent learning.",badge:"Official / Stdio",command:"npx",defaultArgs:["-y","@modelcontextprotocol/server-memory"],envFields:[]},{id:"chrome-devtools",name:"Chrome DevTools",category:"devtools",description:"Inspect live DOM, execute scripts, read console logs, and capture network traces in Chrome.",badge:"Official / Stdio",command:"npx",defaultArgs:["-y","@modelcontextprotocol/server-puppeteer"],envFields:[]},{id:"sentry",name:"Sentry",category:"devtools",description:"Query production error events, stack traces, and issue frequencies directly from Sentry.",badge:"uvx / Telemetry",command:"uvx",defaultArgs:["--with","mcp<2","--with","httpx","mcp-server-sentry","--auth-token","sntrys_token"],argsPlaceholder:"--with mcp<2 --with httpx mcp-server-sentry --auth-token YOUR_SENTRY_TOKEN",envFields:[{key:"SENTRY_AUTH_TOKEN",label:"Sentry Auth Token",placeholder:"sntrys_...",required:!0}]},{id:"playwright",name:"Playwright Browser",category:"browser",description:"Headless / headed browser automation for scraping, form filling, and UI interaction.",badge:"Popular #1 / npx",command:"npx",defaultArgs:["-y","@executeautomation/playwright-mcp-server"],envFields:[]},{id:"puppeteer",name:"Puppeteer",category:"browser",description:"Official browser automation server for web page scraping and screenshot capture.",badge:"Official / Stdio",command:"npx",defaultArgs:["-y","@modelcontextprotocol/server-puppeteer"],envFields:[]},{id:"brave-search",name:"Brave Search",category:"browser",description:"Real-time privacy-preserving web search and local point-of-interest query engine.",badge:"Official / Search",command:"npx",defaultArgs:["-y","@modelcontextprotocol/server-brave-search"],envFields:[{key:"BRAVE_API_KEY",label:"Brave Search API Key",placeholder:"BSA...",required:!0}]},{id:"tavily",name:"Tavily Search",category:"browser",description:"AI-optimized web search engine structured specifically for LLM context injection.",badge:"Community / Stdio",command:"npx",defaultArgs:["-y","tavily-mcp"],envFields:[{key:"TAVILY_API_KEY",label:"Tavily API Key",placeholder:"tvly-...",required:!0}]},{id:"fetch",name:"Fetch / Web Markdown",category:"browser",description:"Download web pages, strip clutter, and convert raw HTML to clean markdown text.",badge:"Official / uvx",command:"uvx",defaultArgs:["mcp-server-fetch"],envFields:[]},{id:"postgres",name:"PostgreSQL",category:"database",description:"Read schemas, inspect tables, and execute SQL queries against PostgreSQL databases.",badge:"Official / Database",command:"npx",defaultArgs:["-y","@modelcontextprotocol/server-postgres","postgresql://user:pass@localhost:5432/mydb"],argsPlaceholder:"-y @modelcontextprotocol/server-postgres postgresql://user:pass@localhost:5432/dbname",envFields:[]},{id:"sqlite",name:"SQLite",category:"database",description:"Local embedded SQLite query runner and schema inspector.",badge:"Official / uvx",command:"uvx",defaultArgs:["--with","mcp<2","mcp-server-sqlite","--db-path","./app.db"],argsPlaceholder:"--with mcp<2 mcp-server-sqlite --db-path /path/to/database.sqlite",envFields:[]},{id:"supabase",name:"Supabase",category:"database",description:"Query database tables, manage auth policies, and inspect storage in Supabase.",badge:"Official / Stdio",command:"npx",defaultArgs:["-y","@supabase/mcp-server-supabase@latest"],envFields:[{key:"SUPABASE_ACCESS_TOKEN",label:"Supabase Personal Access Token",placeholder:"sbp_...",required:!0},{key:"SUPABASE_PROJECT_REF",label:"Supabase Project Reference ID",placeholder:"abcdefghijklmnop",required:!1}]},{id:"redis",name:"Redis",category:"database",description:"Inspect cached keys, hash sets, lists, TTLs, and pub/sub channels in Redis.",badge:"Official / Key-Value",command:"npx",defaultArgs:["-y","@modelcontextprotocol/server-redis","redis://localhost:6379"],argsPlaceholder:"-y @modelcontextprotocol/server-redis redis://localhost:6379",envFields:[]},{id:"s3",name:"AWS S3 / Cloud Storage",category:"database",description:"Browse S3 buckets, fetch object metadata, and download files from cloud storage.",badge:"Community / Stdio",command:"npx",defaultArgs:["-y","@geunoh/s3-mcp-server"],argsPlaceholder:"-y @geunoh/s3-mcp-server",envFields:[{key:"AWS_ACCESS_KEY_ID",label:"AWS Access Key ID",placeholder:"AKIA...",required:!0},{key:"AWS_SECRET_ACCESS_KEY",label:"AWS Secret Access Key",placeholder:"...",required:!0},{key:"AWS_REGION",label:"AWS Region",placeholder:"us-east-1",required:!1}]},{id:"linear",name:"Linear",category:"productivity",description:"Search, create, and triage Linear issues, cycles, teams, and project roadmaps.",badge:"Productivity / Stdio",command:"npx",defaultArgs:["-y","mcp-linear"],envFields:[{key:"LINEAR_API_KEY",label:"Linear API Key",placeholder:"lin_api_...",required:!0}]},{id:"slack",name:"Slack",category:"productivity",description:"Read channels, post messages, inspect threads, and search team discussions.",badge:"Official / Stdio",command:"npx",defaultArgs:["-y","@modelcontextprotocol/server-slack"],envFields:[{key:"SLACK_BOT_TOKEN",label:"Slack Bot User Token",placeholder:"xoxb-...",required:!0},{key:"SLACK_TEAM_ID",label:"Slack Team ID",placeholder:"T01234567",required:!0}]},{id:"notion",name:"Notion",category:"productivity",description:"Search Notion workspace pages, read nested blocks, and query database entries.",badge:"Official / Stdio",command:"npx",defaultArgs:["-y","@notionhq/notion-mcp-server"],envFields:[{key:"NOTION_TOKEN",label:"Notion Internal Integration Token",placeholder:"secret_...",required:!0}]},{id:"jira",name:"Jira / Atlassian",category:"productivity",description:"Manage Jira issues, search JQL, read sprint statuses, and inspect boards.",badge:"uvx / Atlassian",command:"uvx",defaultArgs:["--with","mcp<2","mcp-server-jira","--jira-base-url","https://your-domain.atlassian.net"],argsPlaceholder:"--with mcp<2 mcp-server-jira --jira-base-url https://org.atlassian.net",envFields:[{key:"JIRA_TOKEN",label:"Atlassian API Token",placeholder:"ATATT3...",required:!0}]},{id:"google-drive",name:"Google Drive",category:"productivity",description:"Search, list, and read documents, spreadsheets, and drive files.",badge:"Community / Stdio",command:"npx",defaultArgs:["-y","@piotr-agier/google-drive-mcp"],envFields:[{key:"GOOGLE_APPLICATION_CREDENTIALS",label:"Google Credentials JSON Path",placeholder:"/path/to/credentials.json",required:!0}]},{id:"docker",name:"Docker",category:"cloud",description:"Inspect running containers, tail container logs, list images, and manage compose services.",badge:"uvx / DevOps",command:"uvx",defaultArgs:["mcp-server-docker"],envFields:[]},{id:"kubernetes",name:"Kubernetes (K8s)",category:"cloud",description:"Query cluster pods, services, deployment status, and inspect Kubernetes logs.",badge:"Popular / Stdio",command:"npx",defaultArgs:["-y","@strowk/mcp-k8s"],envFields:[{key:"KUBECONFIG",label:"Kubeconfig File Path (Optional)",placeholder:"~/.kube/config",required:!1}]},{id:"cloudflare",name:"Cloudflare",category:"cloud",description:"Manage Cloudflare Workers, KV namespaces, D1 databases, Vectorize indexes, and DNS.",badge:"Official / Cloudflare",command:"npx",defaultArgs:["-y","@cloudflare/mcp-server-cloudflare","run","dummy_account_id"],argsPlaceholder:"-y @cloudflare/mcp-server-cloudflare run YOUR_ACCOUNT_ID",envFields:[{key:"CLOUDFLARE_API_TOKEN",label:"Cloudflare API Token",placeholder:"...",required:!0},{key:"CLOUDFLARE_ACCOUNT_ID",label:"Cloudflare Account ID",placeholder:"...",required:!0}]},{id:"terraform",name:"Terraform",category:"cloud",description:"Inspect Terraform state files, resource dependency graphs, and plan previews.",badge:"Community / IaC",command:"npx",defaultArgs:["-y","@mseep/terraform-mcp-server"],envFields:[]}];function K(e,t,r){let s=W.find((n)=>n.id.toLowerCase()===e.toLowerCase());if(s)return s;let a=`${t||""} ${(r||[]).join(" ")}`.toLowerCase();return W.find((n)=>{let i=`${n.command} ${n.defaultArgs.join(" ")}`.toLowerCase();if(a.includes(n.id.toLowerCase()))return!0;if(n.command&&a.includes(n.command.toLowerCase())&&n.defaultArgs.some((l)=>a.includes(l.toLowerCase())))return!0;return!1})}function tt(e,t){let r=e?.remote_spec||t?"Remote spec":"Local spec",s=e?.active_revision,a=e?.operation_count,n=[r,a===void 0?void 0:`${a} ${a===1?"operation":"operations"}`,s?`Revision ${s.slice(0,12)}`:void 0,e?.last_validated_at_ms?`Validated ${new Date(e.last_validated_at_ms).toLocaleString()}`:void 0];return`${o(n.filter(Boolean).join(" · "))}
    ${e?.serving_previous_revision?'<span style="color: var(--amber-300);"> · Serving previous revision</span>':""}`}function se(e,t){if(e?.openApi||t?.transport==="openapi")return{transport:"OpenAPI",protocolBadge:'<span class="brand-badge">OpenAPI</span>',cardProtocol:"",address:tt(t,Boolean(e?.openApi?.remoteSpec)),diagnosticsLabel:"Specification",reloadLabel:"Reload spec",editable:!1};let r=e?.command,s=r?`${r} ${(e?.args||[]).join(" ")}`:e?.url;return{transport:r?"stdio":"http / sse",protocolBadge:$e(t?.protocol_version||"2026-07-28"),cardProtocol:t?.protocol_version?$e(t.protocol_version):"",address:`${r?"Command: ":"URL: "}<code>${o(s||"")}</code>`,diagnosticsLabel:"Process Supervision",reloadLabel:"Restart",editable:!0}}function $e(e){return`<span class="brand-badge">Protocol: ${o(e)}</span>`}function rt(e,t,r,s){return s&&(t||r.length)?`
        <div style="background: rgba(239, 68, 68, 0.08); border-left: 3px solid var(--amber-400); border-radius: var(--radius-xs); padding: 8px 12px; margin-top: 8px; display: flex; justify-content: space-between; align-items: center; gap: 8px;">
          <div style="font-size: 11px; color: var(--amber-300); font-family: var(--ff-mono); overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
            <span style="font-weight: 700; color: var(--amber-400);">Diagnostics:</span> ${o(t||`Missing required environment variable(s): ${r.join(", ")}`)}
          </div>
          <button class="btn btn-ghost" style="padding: 2px 8px; font-size: 10.5px; color: var(--amber-300); border-color: rgba(251, 191, 36, 0.3);" onclick="window.app.openServerDiagnosticsModal('${o(e)}')">Details</button>
        </div>
      `:""}function Ee(){let e=p.getState(),t=e.config.mcpServers||{},r=Object.keys(t),s=e.activeProfile,a=s?e.config.profiles?.[s]:void 0,n=!!a,i=a?.servers||[],l="";if(r.length===0)l=`
      <div style="padding: 40px; text-align: center; color: var(--text-dim); background: var(--surface-card); border-radius: var(--radius-md); border: 1px dashed var(--border);">
        <div style="font-size: 15px; color: var(--text-main); font-weight: 600; margin-bottom: 8px;">No Servers Configured in ${o(e.configPath)}</div>
        <p style="font-size: 12px; margin-bottom: 20px; max-width: 480px; margin-left: auto; margin-right: auto;">
          Warmplane bridges local tools and remote MCP servers into one unified facade. Add your first server or import existing configs from Claude Desktop or Cursor.
        </p>
        <div style="display: flex; gap: 8px; justify-content: center;">
          <button class="btn btn-primary" onclick="window.app.openTemplateCatalog()">Browse Templates</button>
          <button class="btn btn-ghost" onclick="window.app.openAddServerModal()">+ Add Custom</button>
          <button class="btn btn-ghost" onclick="window.app.openImportModal()">Sync from IDEs</button>
        </div>
      </div>
    `;else l=r.map((g)=>{let u=t[g],m=e.serverStatuses[g],f=se(u,m),d=!n||i.includes(g),v=K(g,u.command,u.args),x=Object.keys(u.env||{}),y=(v?.envFields||[]).filter((I)=>I.required&&!x.includes(I.key)),w=u.env?Object.entries(u.env).map(([I,S])=>{if(S.startsWith("keychain://"))return`<span class="brand-badge" style="color: var(--cyan-400); border-color: rgba(34, 211, 238, 0.3);">${o(I)} (Keychain)</span>`;if(S.startsWith("op://"))return`<span class="brand-badge" style="color: var(--cyan-400); border-color: rgba(34, 211, 238, 0.3);">${o(I)} (1Password)</span>`;if(S.startsWith("env://"))return`<span class="brand-badge" style="color: var(--amber-300); border-color: rgba(251, 191, 36, 0.3);">${o(I)} (Env)</span>`;return`<span style="color: var(--text-dim);">${o(I)}=***</span>`}):[];for(let I of y)w.push(`<span class="brand-badge" style="color: var(--red-400); border-color: rgba(248, 113, 113, 0.4); background: rgba(248, 113, 113, 0.1);" title="Required environment variable '${o(I.key)}' is missing">Missing ${o(I.key)}</span>`);let k=w.length>0?w.join(" "):"None",A=(e.circuitBreakers||[]).find((I)=>I.server_id===g),T="";if(A){if(A.state==="open")T=`<span class="brand-badge" style="color: var(--red-400); border-color: rgba(248, 113, 113, 0.4); background: rgba(248, 113, 113, 0.1);">Circuit: OPEN (${A.consecutive_failures} failures)</span>`;else if(A.state==="half_open")T=`<span class="brand-badge" style="color: var(--amber-300); border-color: rgba(251, 191, 36, 0.4); background: rgba(251, 191, 36, 0.1);">Circuit: HALF-OPEN (${A.consecutive_successes} probe)</span>`}let h=u.resilience||e.config.resilience,E=h?`FT: ${h.failureThreshold||3} · Cooldown: ${(h.cooldownMs||30000)/1000}s · AutoRestart: ${h.autoRestart!==!1?"ON":"OFF"}`:"Default Resilience",C=m?.status||"unavailable",_=y.length>0,R=C==="degraded"||_,z=["error","disconnected","unavailable"].includes(C),L=_?"var(--amber-400)":R?"var(--amber-400)":z?"var(--red-400)":"var(--green-400)",O=_?`Status: ${o(C)} (Missing Keys)`:`Status: ${o(C)}`,N=rt(g,m?.error,y.map((I)=>I.key),R||z),te=n&&!d?`<span class="brand-badge" style="color: var(--amber-400); border-color: rgba(245, 158, 11, 0.35); background: rgba(245, 158, 11, 0.08); display: inline-flex; align-items: center; gap: 6px;">
          Excluded from ${o(s)}
          <button style="background: none; border: none; color: var(--green-400); font-size: 10px; cursor: pointer; padding: 0 2px; text-decoration: underline; font-weight: 700;" onclick="window.app.toggleServerInProfile('${o(s)}', '${o(g)}', true)">Include</button>
        </span>`:"";return`
        <div class="bento-card" style="${n&&!d?"margin-bottom: 12px; opacity: 0.65; border: 1px dashed rgba(245, 158, 11, 0.4); background: rgba(0, 0, 0, 0.2);":`margin-bottom: 12px; border-color: ${R?"rgba(251, 191, 36, 0.3)":z?"rgba(248, 113, 113, 0.3)":"var(--border)"};`}">
          <div style="display: flex; justify-content: space-between; align-items: center; gap: 16px; flex-wrap: wrap;">
            <div style="flex: 1; min-width: 260px;">
              <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 4px; flex-wrap: wrap;">
                <span style="width: 8px; height: 8px; border-radius: 50%; background: ${L}; display: inline-block;"></span>
                <span style="font-size: 15px; font-weight: 700; color: var(--text-main);">${o(g)}</span>
                <span class="brand-badge">${f.transport}</span>
                ${R||z||_?`<span class="brand-badge" style="color: ${L}; border-color: ${_?"rgba(245, 158, 11, 0.5)":"rgba(248, 113, 113, 0.4)"}; background: rgba(245, 158, 11, 0.08);">${O}</span>`:""}
                ${f.cardProtocol}
                ${T}
                ${te}
              </div>
              <div style="font-family: var(--ff-mono); font-size: 12px; color: var(--text-muted); margin-top: 4px;">
                ${f.address}
              </div>
              <div style="display: flex; gap: 14px; font-family: var(--ff-mono); font-size: 11px; color: var(--text-dim); margin-top: 4px; align-items: center; flex-wrap: wrap;">
                ${f.editable?`<span>${o(E)}</span>`:"<span>Configure in the local settings file</span>"}
                ${u.env&&Object.keys(u.env).length>0?`<span>Env: ${k}</span>`:""}
              </div>
            </div>
            <div style="display: flex; gap: 8px; align-items: center; flex-shrink: 0;">
              <button class="btn btn-ghost" style="padding: 4px 10px; font-size: 11.5px; color: var(--cyan-400); border-color: rgba(34, 211, 238, 0.3);" onclick="window.app.restartServer('${o(g)}')">${f.reloadLabel}</button>
              <button class="btn btn-ghost" style="padding: 4px 10px; font-size: 11.5px;" onclick="window.app.openServerDiagnosticsModal('${o(g)}')">Diagnostics</button>
              ${f.editable?`<button class="btn btn-ghost" style="padding: 4px 10px; font-size: 11.5px;" onclick="window.app.openEditServerModal('${o(g)}')">Edit</button>`:""}
              ${n&&d?`<button class="btn btn-ghost" style="padding: 4px 10px; font-size: 11.5px;" onclick="window.app.toggleServerInProfile('${o(s)}', '${o(g)}', false)">Exclude</button>`:""}
              <button class="btn btn-danger" style="padding: 4px 10px; font-size: 11.5px;" onclick="window.app.deleteServer('${o(g)}')">${n?"Delete Globally":"Remove"}</button>
            </div>
          </div>
          ${N}
        </div>
      `}).join("");let c=n?`
    <div class="bento-card" style="margin-bottom: 16px; background: rgba(245, 158, 11, 0.05); border: 1px solid rgba(245, 158, 11, 0.3); display: flex; justify-content: space-between; align-items: center; gap: 14px; flex-wrap: wrap;">
      <div style="flex: 1; min-width: 260px;">
        <div style="font-size: 13px; font-weight: 700; color: var(--amber-400); display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
          <span>Active Profile: <code style="font-size: 13px; color: var(--text-main);">${o(s)}</code></span>
          <span class="brand-badge" style="color: var(--text-main);">${i.length} of ${r.length} servers included</span>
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
        <div style="font-size: 11px; color: var(--text-dim);">Active configuration file: <code>${o(e.configPath)}</code></div>
      </div>
      <div style="display: flex; gap: 8px;">
        <button class="btn btn-ghost" onclick="window.app.reloadFromDisk()">⟳ Reload Config</button>
      </div>
    </div>

    ${c}

    ${l}

    ${st()}
  `}function st(){let e=p.getState(),t=e.clients||[],r=Object.keys(e.config.profiles||{}),s=e.clientsCollapsed,a=e.clientFilterCategory||"all",n=(e.clientSearchQuery||"").toLowerCase().trim();if(t.length===0)return"";let i=t.filter((d)=>d.is_attached).length,l=t.filter((d)=>d.config_exists&&!d.is_attached).length,c=t.filter((d)=>d.category.toLowerCase().includes("ide")||d.category.toLowerCase().includes("extension")).length,g=t.filter((d)=>d.category.toLowerCase().includes("agent")||d.category.toLowerCase().includes("cli")||d.category.toLowerCase().includes("platform")).length,u=t.filter((d)=>{if(n){let v=d.name.toLowerCase().includes(n),x=d.id.toLowerCase().includes(n),y=d.category.toLowerCase().includes(n),w=d.config_path.toLowerCase().includes(n);if(!v&&!x&&!y&&!w)return!1}if(a==="connected")return d.is_attached;if(a==="ready")return d.config_exists||d.app_installed;if(a==="ides")return d.category.toLowerCase().includes("ide")||d.category.toLowerCase().includes("extension");if(a==="agents")return d.category.toLowerCase().includes("agent")||d.category.toLowerCase().includes("cli")||d.category.toLowerCase().includes("platform");return!0}),m=[{id:"all",label:`All Ecosystems (${t.length})`},{id:"ready",label:`Ready / Installed (${l+i})`},{id:"connected",label:`Connected (${i})`},{id:"ides",label:`IDEs & Editors (${c})`},{id:"agents",label:`Agents & CLIs (${g})`}].map((d)=>`
      <button class="btn btn-ghost" style="padding: 3px 10px; font-size: 11px; border-radius: 100px; ${a===d.id?"background: var(--amber-400); color: #000; font-weight: 700; border-color: var(--amber-400);":"background: var(--surface); color: var(--text-muted); border-color: var(--border);"}" onclick="window.app.setClientCategoryFilter('${o(d.id)}')">
        ${o(d.label)}
      </button>
    `).join(""),f=u.length===0?`<div style="padding: 24px; text-align: center; color: var(--text-dim); font-size: 12px;">No AI clients match the filter "${o(n||a)}".</div>`:u.map((d)=>{let{is_attached:v,config_exists:x,app_installed:y}=d,w='<span class="brand-badge" style="color: var(--text-dim); border-color: rgba(255, 255, 255, 0.1);">Not Found</span>';if(v){let h=d.attached_profile?` · ${d.attached_profile}`:"";w=`<span class="brand-badge" style="color: var(--green-400); border-color: rgba(52, 211, 153, 0.3); background: rgba(52, 211, 153, 0.1);">Connected · ${d.attached_transport==="http"?"HTTP":"stdio"}${o(h)}</span>`}else if(x)w='<span class="brand-badge" style="color: var(--amber-300); border-color: rgba(251, 191, 36, 0.3); background: rgba(251, 191, 36, 0.08);">Ready</span>';else if(y)w='<span class="brand-badge" style="color: var(--cyan-400); border-color: rgba(34, 211, 238, 0.25);">Installed</span>';let k=e.activeProfile,A=r.map((h)=>`
          <option value="${o(h)}" ${k===h||d.attached_profile===h?"selected":""}>Profile: ${o(h)}</option>
        `).join(""),T=v?`<button class="btn btn-ghost" style="padding: 3px 10px; font-size: 11px; color: var(--red-400); border-color: rgba(248, 113, 113, 0.3);" onclick="window.app.detachClient('${o(d.id)}')">Disconnect</button>`:`<button class="btn btn-primary" style="padding: 3px 10px; font-size: 11px;" onclick="window.app.attachClient('${o(d.id)}')">Connect</button>`;return`
          <div style="display: grid; grid-template-columns: 200px 130px 1fr 140px 100px; align-items: center; gap: 12px; padding: 8px 12px; background: var(--surface); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); transition: background 0.15s;" onmouseover="this.style.background='var(--surface-hover)'" onmouseout="this.style.background='var(--surface)'">
            <div>
              <div style="font-weight: 700; font-size: 13px; color: var(--text-main); display: flex; align-items: center; gap: 6px;">
                <span>${o(d.name)}</span>
              </div>
              <div style="font-size: 10.5px; color: var(--text-dim);">${o(d.category)}</div>
            </div>

            <div>
              ${w}
            </div>

            <div style="font-family: var(--ff-mono); font-size: 10.5px; color: var(--text-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${o(d.config_path)}">
              ${o(d.config_path)}
            </div>

            <div>
              ${r.length>0&&!v?`
                <select id="client-prof-${o(d.id)}" class="form-input" style="font-size: 10.5px; padding: 2px 6px; height: 26px; width: 100%;">
                  <option value="">All Tools (Default)</option>
                  ${A}
                </select>
              `:`<span style="font-size: 11px; color: var(--text-dim);">${d.other_servers_count>0?`${d.other_servers_count} other tools`:"Single facade"}</span>`}
            </div>

            <div style="text-align: right;">
              ${T}
            </div>
          </div>
        `}).join("");return`
    <div class="bento-card" style="margin-top: 28px; padding: 14px 18px;">
      <div style="display: flex; justify-content: space-between; align-items: center; cursor: pointer; user-select: none;" onclick="window.app.toggleClientsCollapse()">
        <div>
          <div style="font-size: 14px; font-weight: 700; color: var(--text-main); display: flex; align-items: center; gap: 8px;">
            <span>AI Client Integrations</span>
            <span class="brand-badge" style="color: var(--amber-400); border-color: rgba(245, 158, 11, 0.3);">${i>0?`${i} Connected`:`${t.length} Supported`}</span>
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
              ${m}
            </div>
            <div style="position: relative;">
              <input type="text" class="form-input" style="font-size: 11px; padding: 4px 10px; width: 180px; height: 26px; border-radius: 100px;" placeholder="Search clients..." value="${o(e.clientSearchQuery||"")}" oninput="window.app.setClientSearchQuery(this.value)">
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
            ${f}
          </div>
        </div>
      `:""}
    </div>
  `}function Te(){let e=p.getState(),t=e.playgroundMode||"tools",r=e.capabilities||[],s=e.resources||[],a=e.prompts||[],n=e.capabilitiesHiddenByPolicy||0,i=e.resourcesHiddenByPolicy||0,l=e.promptsHiddenByPolicy||0,c=e.activeProfile,u=!!(c?e.config.profiles?.[c]:void 0),m=`
    <div style="display: flex; gap: 8px; margin-bottom: 12px; align-items: center; justify-content: space-between; flex-wrap: wrap;">
      <div style="display: inline-flex; padding: 3px; background: rgba(0,0,0,0.3); border: 1px solid var(--border); border-radius: var(--radius-sm); align-items: center;">
        <button 
          class="btn ${t==="tools"?"btn-primary":"btn-ghost"}" 
          style="padding: 4px 12px; font-size: 11.5px; height: 28px; display: inline-flex; align-items: center; gap: 6px;"
          onclick="window.app.setPlaygroundMode('tools')"
        >
          <span>Tools (${r.length})</span>
          ${n>0?`<span class="badge" style="background: rgba(245, 158, 11, 0.2); color: var(--amber-300); font-size: 9.5px; padding: 1px 5px;" title="${n} tools hidden by profile or policy">+${n} hidden</span>`:""}
        </button>
        <button 
          class="btn ${t==="resources"?"btn-primary":"btn-ghost"}" 
          style="padding: 4px 12px; font-size: 11.5px; height: 28px; display: inline-flex; align-items: center; gap: 6px;"
          onclick="window.app.setPlaygroundMode('resources')"
        >
          <span>Resources (${s.length})</span>
          ${i>0?`<span class="badge" style="background: rgba(245, 158, 11, 0.2); color: var(--amber-300); font-size: 9.5px; padding: 1px 5px;" title="${i} resources hidden by profile or policy">+${i} hidden</span>`:""}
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
        ${t==="tools"&&n>0?`
          <div style="font-size: 11px; color: var(--amber-300); background: rgba(245, 158, 11, 0.1); border: 1px solid rgba(245, 158, 11, 0.25); padding: 3px 8px; border-radius: var(--radius-sm); display: flex; align-items: center; gap: 6px;">
            <span>${n} tool${n>1?"s":""} filtered ${u?`(Profile: ${o(c)})`:"by policy"}</span>
            <a href="javascript:void(0)" onclick="window.app.switchTab('policy')" style="color: var(--amber-400); text-decoration: underline; font-weight: 600;">View Policy</a>
            ${u?`<a href="javascript:void(0)" onclick="window.app.switchTab('servers')" style="color: var(--cyan-400); text-decoration: underline; font-weight: 600; margin-left: 4px;">Servers</a>`:""}
          </div>
        `:t==="resources"&&i>0?`
          <div style="font-size: 11px; color: var(--amber-300); background: rgba(245, 158, 11, 0.1); border: 1px solid rgba(245, 158, 11, 0.25); padding: 3px 8px; border-radius: var(--radius-sm); display: flex; align-items: center; gap: 6px;">
            <span>${i} resource${i>1?"s":""} filtered ${u?`(Profile: ${o(c)})`:"by policy"}</span>
            <a href="javascript:void(0)" onclick="window.app.switchTab('policy')" style="color: var(--amber-400); text-decoration: underline; font-weight: 600;">View Policy</a>
            ${u?`<a href="javascript:void(0)" onclick="window.app.switchTab('servers')" style="color: var(--cyan-400); text-decoration: underline; font-weight: 600; margin-left: 4px;">Servers</a>`:""}
          </div>
        `:t==="prompts"&&l>0?`
          <div style="font-size: 11px; color: var(--amber-300); background: rgba(245, 158, 11, 0.1); border: 1px solid rgba(245, 158, 11, 0.25); padding: 3px 8px; border-radius: var(--radius-sm); display: flex; align-items: center; gap: 6px;">
            <span>${l} prompt${l>1?"s":""} filtered ${u?`(Profile: ${o(c)})`:"by policy"}</span>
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
      ${m}
      ${it(e)}
    `;if(t==="prompts")return`
      ${m}
      ${nt(e)}
    `;return`
    ${m}
    ${at(e)}
    ${e.isBatchModalOpen?ot(e):""}
  `}function X(e,t=!1){if(!e||!e.properties)return{};let r=e.properties||{},s=Array.isArray(e.required)?e.required:[],a={};for(let[n,i]of Object.entries(r)){let l=s.includes(n);if(t&&!l)continue;if(i.default!==void 0)a[n]=i.default;else if(Array.isArray(i.enum)&&i.enum.length>0)a[n]=i.enum[0];else if(i.examples&&Array.isArray(i.examples)&&i.examples.length>0)a[n]=i.examples[0];else if(i.example!==void 0)a[n]=i.example;else switch(i.type||"string"){case"string":a[n]=l?`sample_${n}`:"";break;case"number":case"integer":a[n]=0;break;case"boolean":a[n]=!0;break;case"array":a[n]=[];break;case"object":a[n]={};break;default:a[n]=`sample_${n}`}}return a}function at(e){let t=e.capabilities||[],r=e.selectedCapabilityId||(t.length>0?t[0].id:null),s=t.find((k)=>k.id===r),a=e.config.capabilityAliases?.[r],n=typeof a==="object"&&!!a?.reversibility?.testTarget,i=typeof a==="object"?a?.reversibility?.testTarget?.server:void 0,l=e.isExecuting,c=e.capabilitiesHiddenByPolicy||0,g=e.activeProfile,u=!!(g&&e.config.profiles?.[g]),m="";if(t.length===0)m=`
      <div style="padding: 24px 16px; text-align: center; color: var(--text-dim); font-size: 11.5px;">
        No tools or capabilities discovered from connected servers.
      </div>
    `;else m=t.map((k)=>`
        <div class="cap-item ${k.id===r?"active":""}" onclick="window.app.selectCapability('${o(k.id)}')">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <span style="font-weight: 600; color: var(--text-main); font-family: var(--ff-mono); font-size: 12px;">${o(k.id)}</span>
            <span style="font-size: 10px; color: var(--green-400);">${o(k.mode||"read")}</span>
          </div>
          <div style="font-size: 11px; color: var(--text-dim); margin-top: 2px;">server: ${o(k.server||"local")}</div>
        </div>
      `).join("");let f=s?.input_schema,d=f?.properties||{},v=Array.isArray(f?.required)?f.required:[],x=Object.entries(d),y="";if(x.length>0)y=`
      <div style="display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 8px; align-items: center;">
        <span style="font-size: 10px; font-weight: 700; color: var(--text-dim); text-transform: uppercase;">Fields:</span>
        ${x.map(([k,A])=>{let T=v.includes(k),h=A.type||(A.enum?"enum":"any"),E=T?"rgba(239, 68, 68, 0.15)":"rgba(148, 163, 184, 0.1)",C=T?"var(--red-400)":"var(--text-muted)",_=T?"rgba(239, 68, 68, 0.3)":"var(--border)",R=A.description?` - ${A.description}`:"";return`
            <button 
              type="button" 
              class="btn" 
              style="padding: 2px 7px; font-size: 10.5px; font-family: var(--ff-mono); background: ${E}; color: ${C}; border: 1px solid ${_}; border-radius: var(--radius-sm);"
              title="Click to insert '${o(k)}' (${o(h)}${o(R)})"
              onclick="window.app.insertPlaygroundArgKey('${o(k)}', '${o(h)}', ${o(JSON.stringify(A.default??null))})"
            >
              + ${o(k)} <span style="font-size: 9px; opacity: 0.7;">(${h}${T?" *":""})</span>
            </button>
          `}).join("")}
      </div>
    `;let w="{}";if(r&&e.playgroundArgs&&e.playgroundArgs[r]!==void 0)w=e.playgroundArgs[r];else{let k=X(f,!1);w=JSON.stringify(k,null,2)}return`
    <div style="display: grid; grid-template-columns: 320px 1fr; gap: 16px; height: calc(100vh - 165px);">
      <!-- Left Sidebar: Capabilities Catalog -->
      <div style="background: var(--surface-card); border: 1px solid var(--border); border-radius: var(--radius-md); display: flex; flex-direction: column; overflow: hidden;">
        <div style="padding: 12px; border-bottom: 1px solid var(--border);">
          <input type="text" class="form-input" placeholder="Search ${t.length} capabilities..." oninput="window.app.filterCapabilities(this.value)">
        </div>
        <div style="flex: 1; overflow-y: auto; padding: 8px;" id="pg-cap-list">
          ${m}
        </div>
        ${c>0?`
          <div style="padding: 8px 12px; background: rgba(245, 158, 11, 0.08); border-top: 1px solid rgba(245, 158, 11, 0.2); font-size: 11px; color: var(--amber-300); display: flex; justify-content: space-between; align-items: center;">
            <span>${c} tool${c>1?"s":""} filtered ${u?`(${o(g)})`:""}</span>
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
              ${o(s?s.id:"No Capability Selected")}
            </div>
            <div style="font-size: 11.5px; color: var(--text-dim);" id="pg-selected-desc">
              ${o(s?s.summary||s.description:"Connect servers to inspect and execute tools")}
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
            ${n?`<button class="btn btn-ghost" data-playground-action="test-undo" data-undo-alias="${o(r)}" ${l?"disabled":""} title="Runs the configured forward and inverse cycle on ${o(i)}">Test undo contract</button>`:""}
          </div>
        </div>

        <div style="flex: 1; display: grid; grid-template-columns: 1fr 1fr; overflow: hidden;">
          <!-- Request Builder -->
          <div style="padding: 16px; border-right: 1px solid var(--border); overflow-y: auto;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
              <label class="form-label" style="margin: 0;">Arguments JSON</label>
              <div style="display: flex; gap: 6px;">
                <button type="button" class="btn btn-ghost" style="padding: 2px 7px; font-size: 10.5px;" title="Fill sample payload from schema" onclick="window.app.fillPlaygroundSampleArgs(false)">Sample Template</button>
                ${v.length>0?`
                  <button type="button" class="btn btn-ghost" style="padding: 2px 7px; font-size: 10.5px;" title="Fill only required schema fields" onclick="window.app.fillPlaygroundSampleArgs(true)">Required Only</button>
                `:""}
                <button type="button" class="btn btn-ghost" style="padding: 2px 7px; font-size: 10.5px;" title="Format JSON" onclick="window.app.formatPlaygroundArgs()">Format</button>
                <button type="button" class="btn btn-ghost" style="padding: 2px 8px; font-size: 11px;" onclick="window.app.openBatchModal()">Pipeline Builder</button>
              </div>
            </div>

            ${y}

            <textarea class="form-textarea" rows="7" id="pg-args-input" oninput="window.app.updatePlaygroundArgs(this.value)">${o(w)}</textarea>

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
                  <span style="font-size: 10px; color: var(--text-dim); font-family: var(--ff-mono);">${x.length} field${x.length===1?"":"s"} (${v.length} required)</span>
                </div>
                <pre style="background: var(--surface); padding: 10px; border-radius: var(--radius-sm); border: 1px solid var(--border); font-size: 11px; color: var(--text-muted); max-height: 140px; overflow-y: auto;">${o(JSON.stringify(s.input_schema,null,2))}</pre>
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
                      ${o(e.executionResult.data?.task?.status||e.executionResult.data?.status||"TASK_CREATED").toUpperCase()}
                    </span>
                    <span style="font-family: var(--ff-mono); font-size: 12px; font-weight: 700; color: var(--text-main);">${o(e.executionResult.data?.task?.taskId||e.executionResult.data?.taskId||"")}</span>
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

            <pre id="pg-response-json" style="flex: 1; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 14px; color: var(--amber-300); font-size: 11.5px; overflow-y: auto; margin: 0; white-space: pre-wrap; word-break: break-word;">${e.executionResult?o(JSON.stringify(e.executionResult.data,null,2)):"// Response envelope output will be formatted here"}</pre>
          </div>
        </div>
      </div>
    </div>
  `}function it(e){let t=e.resources||[],r=e.resourcesHiddenByPolicy||0,s=e.selectedResourceId||(t.length>0?t[0].id:null),a=t.find((l)=>l.id===s),n=e.resourceReadResult,i=ae(t,s,"No resources exposed by connected MCP servers.");return`
    <div style="display: grid; grid-template-columns: 340px 1fr; gap: 16px; height: calc(100vh - 165px);">
      ${Ce(t.length,r,i,"pg-res-list","filterResources","resource")}

      <!-- Right Panel: Resource Content Reader & Metadata Inspector -->
      <div style="background: var(--surface-card); border: 1px solid var(--border); border-radius: var(--radius-md); display: flex; flex-direction: column; overflow: hidden;">
        <div style="padding: 14px 18px; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center;">
          <div>
            <div style="font-size: 15px; font-weight: 700; color: var(--text-main); font-family: var(--ff-mono);">
              ${o(a?a.name||a.id:"No Resource Selected")}
            </div>
            <div style="font-size: 11.5px; color: var(--cyan-400); font-family: var(--ff-mono);">
              ${o(a?a.uri:"Select a resource from the list to read live content")}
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
                  <div><span style="color: var(--text-muted);">Server:</span> <strong style="color: var(--text-main);">${o(a.server)}</strong></div>
                  <div><span style="color: var(--text-muted);">MIME Type:</span> <strong style="color: var(--text-main);">${o(a.mime_type||"text/plain")}</strong></div>
                </div>
                ${a.description?`
                  <div style="margin-top: 8px; font-size: 11.5px; color: var(--text-dim); border-top: 1px solid rgba(255,255,255,0.05); padding-top: 6px;">
                    ${o(a.description)}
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

          ${_e(n,"RESOURCE CONTENT ENVELOPE","var(--cyan-400)",'// Click "Read Resource Content" to inspect live payload')}
        </div>
      </div>
    </div>
  `}function nt(e){let t=e.prompts||[],r=e.promptsHiddenByPolicy||0,s=e.selectedPromptId||(t.length>0?t[0].id:null),a=t.find((c)=>c.id===s),n=e.promptGetResult,i=ie(t,s,"No prompt templates registered by connected MCP servers."),l="";if(a&&a.arguments&&a.arguments.length>0)l=a.arguments.map((c)=>`
      <div class="form-group" style="margin-bottom: 12px;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
          <label class="form-label" style="margin: 0; font-family: var(--ff-mono);">${o(c.name)}</label>
          ${c.required?'<span class="badge" style="background: rgba(239, 68, 68, 0.15); color: var(--red-400); font-size: 9px;">REQUIRED</span>':'<span style="font-size: 10px; color: var(--text-dim);">optional</span>'}
        </div>
        ${c.description?`<div style="font-size: 11px; color: var(--text-dim); margin-bottom: 4px;">${o(c.description)}</div>`:""}
        <input type="text" class="form-input prompt-arg-input" data-arg-name="${o(c.name)}" placeholder="Enter ${o(c.name)}..." />
      </div>
    `).join("");else if(a)l=`
      <div style="padding: 12px; background: rgba(0,0,0,0.2); border-radius: var(--radius-sm); border: 1px solid var(--border); font-size: 11.5px; color: var(--text-dim);">
        This prompt template does not require any input arguments.
      </div>
    `;return`
    <div style="display: grid; grid-template-columns: 340px 1fr; gap: 16px; height: calc(100vh - 165px);">
      ${Ce(t.length,r,i,"pg-prompt-list","filterPrompts","prompt")}

      <!-- Right Panel: Prompt Parameter Binder & Message Envelope Preview -->
      <div style="background: var(--surface-card); border: 1px solid var(--border); border-radius: var(--radius-md); display: flex; flex-direction: column; overflow: hidden;">
        <div style="padding: 14px 18px; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center;">
          <div>
            <div style="font-size: 15px; font-weight: 700; color: var(--text-main); font-family: var(--ff-mono);">
              ${o(a?a.name||a.id:"No Prompt Selected")}
            </div>
            <div style="font-size: 11.5px; color: var(--text-dim);">
              ${o(a?a.description||a.title||"Bind variables and render messages":"Select a prompt from the list to test")}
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

          ${_e(n,"RENDERED PROMPT MESSAGES","#c084fc",'// Click "Render Prompt Messages" to view resolved system/user messages')}
        </div>
      </div>
    </div>
  `}function ot(e){let t=e.capabilities||[],r=e.batchSteps||[];return`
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
          ${r.map((a,n)=>{let i=t.find((d)=>d.id===a.capability_id),l=i?.input_schema,c=l?.properties||{},g=Array.isArray(l?.required)?l.required:[],u=Object.entries(c),m=t.map((d)=>`
      <option value="${o(d.id)}" ${d.id===a.capability_id?"selected":""}>
        ${o(d.id)} (${o(d.server||"local")})
      </option>
    `).join(""),f="";if(u.length>0)f=`
        <div style="display: flex; flex-wrap: wrap; gap: 4px; margin-top: 6px; margin-bottom: 6px; align-items: center;">
          <span style="font-size: 9.5px; font-weight: 700; color: var(--text-dim); text-transform: uppercase;">Parameters:</span>
          ${u.map(([d,v])=>{let x=g.includes(d),y=v.type||(v.enum?"enum":"any");return`
              <span style="font-size: 9.5px; font-family: var(--ff-mono); padding: 1px 5px; background: ${x?"rgba(239, 68, 68, 0.15)":"rgba(148, 163, 184, 0.1)"}; color: ${x?"var(--red-400)":"var(--text-muted)"}; border: 1px solid ${x?"rgba(239, 68, 68, 0.3)":"var(--border)"}; border-radius: 3px;" title="${o(v.description||"")}">
                ${o(d)} (${y}${x?" *":""})
              </span>
            `}).join("")}
        </div>
      `;return`
      <div style="background: rgba(0,0,0,0.3); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 14px; margin-bottom: 12px;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
          <div style="display: flex; align-items: center; gap: 8px;">
            <span class="badge" style="background: rgba(56, 189, 248, 0.15); color: var(--cyan-400); font-family: var(--ff-mono); font-weight: 700;">STEP ${n+1}</span>
            <span style="font-size: 11px; font-family: var(--ff-mono); color: var(--text-dim);">id: ${o(a.id)}</span>
          </div>
          <button class="btn btn-ghost" style="padding: 2px 8px; font-size: 11px; color: var(--red-400);" onclick="window.app.removeBatchStep(${n})">
            ✕ Remove
          </button>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 6px;">
          <div class="form-group" style="margin: 0;">
            <label class="form-label" style="font-size: 11px;">Target Capability</label>
            <select class="form-input" style="font-size: 11.5px;" onchange="window.app.updateBatchStepCapability(${n}, this.value)">
              <option value="">-- Select Capability --</option>
              ${m}
            </select>
          </div>
          <div style="display: flex; align-items: flex-end; padding-bottom: 6px;">
            <label style="display: flex; align-items: center; gap: 6px; font-size: 11.5px; color: var(--text-muted); cursor: pointer;">
              <input type="checkbox" ${a.continue_on_error?"checked":""} onchange="window.app.updateBatchStepContinueOnError(${n}, this.checked)" />
              <span>Continue pipeline on step failure</span>
            </label>
          </div>
        </div>

        ${f}

        <div class="form-group" style="margin: 0;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
            <div style="display: flex; align-items: center; gap: 8px;">
              <label class="form-label" style="margin: 0; font-size: 11px;">Step Arguments JSON</label>
              ${i?`
                <button type="button" class="btn btn-ghost" style="padding: 1px 6px; font-size: 9.5px;" onclick="window.app.fillBatchStepSampleArgs(${n})">Sample Args</button>
              `:""}
            </div>
            <div style="display: flex; gap: 6px; font-size: 10px; color: var(--cyan-400); font-family: var(--ff-mono);">
              <span>Helpers:</span>
              <code style="cursor: pointer; background: rgba(0,0,0,0.3); padding: 1px 4px; border-radius: 2px;" onclick="window.app.appendBatchVariable(${n}, '\${steps[0].result.id}')">\${steps[0].result.id}</code>
              <code style="cursor: pointer; background: rgba(0,0,0,0.3); padding: 1px 4px; border-radius: 2px;" onclick="window.app.appendBatchVariable(${n}, '\${steps[0].result.data}')">\${steps[0].result.data}</code>
            </div>
          </div>
          <textarea 
            id="batch-step-args-${n}"
            class="form-textarea" 
            rows="3" 
            style="font-size: 11px; font-family: var(--ff-mono);" 
            oninput="window.app.updateBatchStepArgs(${n}, this.value)"
          >${o(a.argsJson)}</textarea>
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
  `}function Ae(e){return`<div style="padding: 24px 16px; text-align: center; color: var(--text-dim); font-size: 11.5px;">${o(e)}</div>`}function Ce(e,t,r,s,a,n){return`<div style="background: var(--surface-card); border: 1px solid var(--border); border-radius: var(--radius-md); display: flex; flex-direction: column; overflow: hidden;">
    <div style="padding: 12px; border-bottom: 1px solid var(--border);">
      <input type="text" class="form-input" placeholder="Search ${e} ${n}s..." oninput="window.app.${a}(this.value)">
    </div>
    <div style="flex: 1; overflow-y: auto; padding: 8px;" id="${s}">${r}</div>
    ${t>0?`<div style="padding: 8px 12px; background: rgba(245, 158, 11, 0.08); border-top: 1px solid rgba(245, 158, 11, 0.2); font-size: 11px; color: var(--amber-300); display: flex; justify-content: space-between; align-items: center;">
      <span>${t} ${n}${t>1?"s":""} hidden by policy</span>
      <a href="javascript:void(0)" onclick="window.app.switchTab('policy')" style="color: var(--amber-400); text-decoration: underline; font-weight: 600; font-size: 10.5px;">Edit Policy</a>
    </div>`:""}
  </div>`}function _e(e,t,r,s){return`<div style="padding: 16px; background: var(--bg-app); display: flex; flex-direction: column; overflow: hidden;">
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
      <span style="font-size: 11px; font-weight: 600; color: var(--text-dim);">${t}</span>
      <span style="font-size: 11px; font-weight: 600; color: ${e?e.status===200?"var(--green-400)":"var(--red-400)":"var(--text-dim)"}; font-family: var(--ff-mono);">
        ${e?`HTTP ${e.status} · ${e.durationMs.toFixed(1)}ms`:"READY"}
      </span>
    </div>
    <pre style="flex: 1; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 14px; color: ${r}; font-size: 11.5px; overflow-y: auto; margin: 0; white-space: pre-wrap; word-break: break-word;">${e?o(JSON.stringify(e.data,null,2)):s}</pre>
  </div>`}function ae(e,t,r){let s="";if(e.length===0)s=Ae(r);else s=e.map((a)=>{let n=a.id===t?"active":"",i=a.uri?a.uri.split(":")[0]:"res";return`
        <div class="cap-item ${n}" onclick="window.app.selectResource('${o(a.id)}')">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <span style="font-weight: 600; color: var(--text-main); font-family: var(--ff-mono); font-size: 12px;">${o(a.name||a.id)}</span>
            <span class="badge" style="font-size: 9.5px; background: rgba(56, 189, 248, 0.15); color: var(--cyan-400);">${o(i)}</span>
          </div>
          <div style="font-size: 11px; color: var(--text-dim); margin-top: 2px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${o(a.uri)}</div>
          <div style="display: flex; justify-content: space-between; font-size: 10px; color: var(--text-muted); margin-top: 4px;">
            <span>server: ${o(a.server||"local")}</span>
            <span>${o(a.mime_type||"text/plain")}</span>
          </div>
        </div>
      `}).join("");return s}function ie(e,t,r){let s="";if(e.length===0)s=Ae(r);else s=e.map((a)=>{let n=a.id===t?"active":"",i=a.arguments?a.arguments.length:0;return`
        <div class="cap-item ${n}" onclick="window.app.selectPrompt('${o(a.id)}')">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <span style="font-weight: 600; color: var(--text-main); font-family: var(--ff-mono); font-size: 12px;">${o(a.name||a.id)}</span>
            <span class="badge" style="font-size: 9.5px; background: rgba(168, 85, 247, 0.15); color: var(--purple-400);">${i} args</span>
          </div>
          <div style="font-size: 11px; color: var(--text-dim); margin-top: 2px;">${o(a.description||a.title||"Prompt template")}</div>
          <div style="font-size: 10px; color: var(--text-muted); margin-top: 4px;">server: ${o(a.server||"local")}</div>
        </div>
      `}).join("");return s}function lt(e){let t=e.decision_receipt,r=e.status==="pending",s=e.receipt_delivery==="delivered"?"Delivered":e.receipt_delivery==="failed"?"Delivery failed":"No delivery recorded";return`
    <details class="tool-pin-review">
      <summary><code>${o(e.capability_id)}</code>
        <span class="tool-pin-status">${o(e.status)}</span>
      </summary>
      <div class="tool-pin-comparison">
        <div class="tool-pin-definition">
          <strong>Reviewed arguments</strong>
          <pre tabindex="0">${o(JSON.stringify(e.sanitized_args??{},null,2))}</pre>
        </div>
        <dl class="approval-details">
          <dt>Ticket</dt><dd><code>${o(e.id)}</code></dd>
          <dt>Decided by</dt><dd>${o(t?.principal??"Awaiting decision")}</dd>
          <dt>Execution</dt><dd>${o(e.upstream_execution_state??e.execution_status??"No execution status recorded")}</dd>
          <dt>ChatOps receipt</dt><dd>${s}</dd>
        </dl>
      </div>
      ${r?`
        <button type="button" class="btn btn-primary" data-approval-choice="approve" data-approval-target="${o(e.id)}">Approve invocation</button>
        <button type="button" class="btn btn-ghost" data-approval-choice="reject" data-approval-target="${o(e.id)}">Reject</button>
      `:""}
    </details>
  `}function dt(e){return`
    <section class="bento-card" style="margin-bottom: 16px;">
      <h2 class="stat-label">Approval activity</h2>
      <form class="trust-auth-form" id="approval-auth-form">
        <div class="form-group">
          <label class="form-label" for="approval-operator-token">Approval operator token</label>
          <input class="form-input" type="password" autocomplete="off" id="approval-operator-token">
        </div>
        <button class="btn btn-ghost" type="submit">Load approvals</button>
      </form>
      <p class="tool-pin-feedback" role="status">${o(e.approvalError??(e.approvals.length?"":"No approval tickets are visible."))}</p>
      ${e.approvals.map(lt).join("")}
    </section>
    ${e.taskError?`<p class="tool-pin-feedback" role="status">${o(e.taskError)}</p>`:""}
  `}function Ie(e){let t=e.tasks||[],r=e.taskFilterStatus||"all",s=t.filter((d)=>d.status==="input_required"),a=t.filter((d)=>d.status==="working"),n=t.filter((d)=>d.status==="completed"),i=t.filter((d)=>d.status==="cancelled"),l=t.filter((d)=>d.status==="failed"),c=r==="all"?t:t.filter((d)=>d.status===r),g=e.config.policy?.require_approval||e.config.policy?.requireApproval||[],u=s.length===0?`
    <div style="padding: 36px 24px; text-align: center; background: var(--surface-card); border-radius: var(--radius-md); border: 1px dashed var(--border);">
      <div style="width: 44px; height: 44px; border-radius: 50%; background: rgba(52, 211, 153, 0.12); border: 1px solid rgba(52, 211, 153, 0.3); display: flex; align-items: center; justify-content: center; margin: 0 auto 12px; color: var(--green-400); font-size: 18px; font-weight: 700;">
        ✓
      </div>
      <div style="font-size: 14.5px; font-weight: 600; color: var(--text-main); margin-bottom: 5px;">No Tasks Awaiting Input or Approval</div>
      <div style="font-size: 11.5px; color: var(--text-dim); max-width: 520px; margin: 0 auto; line-height: 1.6;">
        Tool calls requiring Human-in-the-Loop approval or returning asynchronous <code style="color: var(--amber-300); font-family: var(--ff-mono);">input_required</code> tasks will suspend here for operator inspection, parameter editing, and response submission.
      </div>
    </div>
  `:s.map((d)=>{let v=d.inputRequests||{},x=Object.keys(v),y=x.length>0,w=Math.floor(Date.now()/1000),k=d.expiresAtEpochSecs?Math.max(0,d.expiresAtEpochSecs-w):d.ttlMs?Math.max(0,Math.floor(d.ttlMs/1000)):d.ttlSeconds||300,A=d.createdAtEpochSecs?new Date(d.createdAtEpochSecs*1000).toLocaleTimeString():d.createdAt?new Date(d.createdAt).toLocaleTimeString():"—";return`
      <div class="bento-card" style="border: 1px solid rgba(245, 158, 11, 0.35); background: var(--surface-card); margin-bottom: 14px; padding: 18px;">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px;">
          <div>
            <div style="display: flex; align-items: center; gap: 8px;">
              <span class="brand-badge" style="background: rgba(245, 158, 11, 0.2); color: var(--amber-300); border-color: rgba(245, 158, 11, 0.5);">
                INPUT REQUIRED
              </span>
              <span style="font-family: var(--ff-mono); font-size: 12px; color: var(--text-muted);">${o(d.taskId)}</span>
            </div>
            <div style="margin-top: 6px; display: flex; align-items: center; gap: 8px;">
              <span style="font-size: 14.5px; font-weight: 700; color: var(--text-main); font-family: var(--ff-mono);">
                ${o(d.capabilityId||"Tool Execution")}
              </span>
              ${d.serverId?`<span style="font-size: 11px; color: var(--text-dim);">via <span style="color: var(--cyan-400); font-family: var(--ff-mono);">${o(d.serverId)}</span></span>`:""}
            </div>
          </div>

          <div style="text-align: right; font-family: var(--ff-mono); font-size: 11px; color: var(--text-dim);">
            <div>Created: <span style="color: var(--text-muted);">${A}</span></div>
            <div style="color: var(--amber-400); margin-top: 2px;">TTL Remaining: ${k}s</div>
          </div>
        </div>

        <!-- Caller Context -->
        ${d.context?`
          <div style="background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 8px 12px; font-family: var(--ff-mono); font-size: 11px; display: flex; flex-wrap: wrap; gap: 16px; margin-bottom: 12px; color: var(--text-muted);">
            ${d.context.actor_id?`<div><span style="color: var(--text-dim);">Actor:</span> <span style="color: var(--cyan-400);">${o(d.context.actor_id)}</span></div>`:""}
            ${d.context.operation_id?`<div><span style="color: var(--text-dim);">Operation:</span> <span style="color: var(--text-main);">${o(d.context.operation_id)}</span></div>`:""}
            ${d.context.grant_id?`<div><span style="color: var(--text-dim);">Grant:</span> <span style="color: var(--text-main);">${o(d.context.grant_id)}</span></div>`:""}
          </div>
        `:""}

        <!-- Dynamic Input Requests Form -->
        <div style="margin-bottom: 14px;">
          <div style="font-size: 11px; font-weight: 600; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 8px;">
            ${y?"Required Input Responses":"Input Responses Payload (JSON)"}
          </div>

          ${y?`
            <div style="display: flex; flex-direction: column; gap: 10px;">
              ${x.map((T)=>{let h=v[T]||{},E=typeof h==="string"?h:h.prompt||h.description||h.title||T,C=h.type||"text",_=h.default!==void 0?JSON.stringify(h.default):h.value!==void 0?JSON.stringify(h.value):h.sanitized_args?JSON.stringify(h.sanitized_args,null,2):"";if(C==="approval_review")return`
                    <div style="background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 10px 12px;">
                      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
                        <label style="font-size: 11.5px; font-weight: 600; color: var(--amber-300); font-family: var(--ff-mono);">${o(T)}</label>
                        <span class="brand-badge" style="font-size: 9.5px; padding: 1px 5px;">APPROVAL GATED</span>
                      </div>
                      <div style="font-size: 11px; color: var(--text-dim); margin-bottom: 6px;">${o(E)}</div>
                      <div style="margin-bottom: 8px;">
                        <label style="font-size: 10.5px; color: var(--text-dim); display: block; margin-bottom: 2px;">Decision:</label>
                        <select id="task-input-${o(d.taskId)}-${o(T)}-decision" class="form-input" style="font-size: 11.5px; font-family: var(--ff-mono); padding: 4px 8px;">
                          <option value="" selected>Choose a decision</option>
                          <option value="true">Approve &amp; Execute</option>
                          <option value="false">Reject Execution</option>
                        </select>
                      </div>
                      <div>
                        <div class="tool-pin-definition"><strong>Reviewed arguments</strong><pre tabindex="0">${o(_)}</pre></div>
                        <label class="form-label" for="task-input-${o(d.taskId)}-${o(T)}">Replacement arguments (optional)</label>
                        <textarea id="task-input-${o(d.taskId)}-${o(T)}" class="form-textarea" rows="3"></textarea>
                      </div>
                    </div>
                  `;return`
                  <div style="background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 10px 12px;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
                      <label style="font-size: 11.5px; font-weight: 600; color: var(--amber-300); font-family: var(--ff-mono);">${o(T)}</label>
                      <span class="brand-badge" style="font-size: 9.5px; padding: 1px 5px;">${o(C)}</span>
                    </div>
                    <div style="font-size: 11px; color: var(--text-dim); margin-bottom: 6px;">${o(E)}</div>
                    ${C==="confirmation"||C==="boolean"?`
                      <select id="task-input-${o(d.taskId)}-${o(T)}" class="form-input" style="font-size: 11.5px; font-family: var(--ff-mono); padding: 4px 8px;">
                        <option value="true" selected>true (Approve / Confirm)</option>
                        <option value="false">false (Reject / Deny)</option>
                      </select>
                    `:h.sanitized_args||C==="object"||C==="json"?`
                      <textarea id="task-input-${o(d.taskId)}-${o(T)}" class="form-textarea" rows="3" style="color: var(--green-400); font-family: var(--ff-mono); font-size: 11.5px;">${o(_)}</textarea>
                    `:`
                      <input id="task-input-${o(d.taskId)}-${o(T)}" type="text" class="form-input" value="${o(_)}" placeholder="Enter ${o(T)} response..." style="font-size: 11.5px; font-family: var(--ff-mono);">
                    `}
                  </div>
                `}).join("")}
            </div>
          `:`
            <textarea id="task-raw-input-${o(d.taskId)}" class="form-textarea" rows="3" style="color: var(--green-400); font-family: var(--ff-mono); font-size: 11.5px;">{}</textarea>
          `}
        </div>

        <!-- Action Footer -->
        <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 12px;">
          <div style="display: flex; align-items: center; gap: 8px;">
            <input id="task-operator-${o(d.taskId)}" type="text" class="form-input" placeholder="Operator ID" value="security-operator" style="width: 180px; padding: 5px 10px; font-size: 11px;">
          </div>

          <div style="display: flex; align-items: center; gap: 8px;">
            <button class="btn btn-danger" onclick="window.app.promptCancelTask('${o(d.taskId)}')">
              ✕ Cancel Task
            </button>
            <button class="btn btn-primary" onclick="window.app.submitTaskInputResponses('${o(d.taskId)}')">
              ✓ Submit &amp; Resume
            </button>
          </div>
        </div>
      </div>
    `}).join(""),m=g.length===0?`
    <div style="color: var(--text-dim); font-size: 11.5px; line-height: 1.5; padding: 8px 0;">
      No explicit <code style="color: var(--amber-400);">require_approval</code> rules active. Gated execution rules convert matching tool calls into tasks in real-time.
    </div>
  `:g.map((d)=>`
    <div style="display: flex; justify-content: space-between; align-items: center; background: var(--surface); padding: 8px 10px; border-radius: var(--radius-sm); border: 1px solid var(--border); margin-bottom: 6px;">
      <span style="font-family: var(--ff-mono); font-size: 11.5px; color: var(--amber-300); font-weight: 500;">${o(d)}</span>
      <span class="brand-badge" style="font-size: 9.5px; padding: 1px 5px;">GATED</span>
    </div>
  `).join(""),f=c.length===0?`
    <tr>
      <td colspan="6" style="padding: 24px; text-align: center; color: var(--text-dim); font-size: 12px;">
        No tasks found matching filter "${o(r)}".
      </td>
    </tr>
  `:c.map((d)=>{let v=d.status==="completed"?"background: rgba(52, 211, 153, 0.12); color: var(--green-400); border-color: rgba(52, 211, 153, 0.3);":d.status==="working"?"background: rgba(56, 189, 248, 0.15); color: var(--cyan-400); border-color: rgba(56, 189, 248, 0.4);":d.status==="input_required"?"background: rgba(245, 158, 11, 0.2); color: var(--amber-300); border-color: rgba(245, 158, 11, 0.5);":d.status==="cancelled"?"background: rgba(148, 163, 184, 0.15); color: var(--text-muted); border-color: rgba(148, 163, 184, 0.3);":"background: rgba(248, 113, 113, 0.12); color: var(--red-400); border-color: rgba(248, 113, 113, 0.3);",x=d.progress!==void 0?Math.round(d.progress*100):d.status==="completed"?100:d.status==="working"?50:0,y=d.createdAtEpochSecs?new Date(d.createdAtEpochSecs*1000).toLocaleTimeString():d.createdAt?new Date(d.createdAt).toLocaleTimeString():"—";return`
      <tr style="border-bottom: 1px solid rgba(255,255,255,0.03); transition: background 0.15s;" onmouseover="this.style.background='var(--surface-hover)'" onmouseout="this.style.background='transparent'">
        <td style="padding: 10px 14px;">
          <span class="brand-badge" style="${v}">
            ${d.status.toUpperCase()}
          </span>
        </td>
        <td style="padding: 10px 14px; font-family: var(--ff-mono); font-weight: 600; color: var(--text-main); font-size: 11.5px;">
          ${o(d.capabilityId||"Tool Execution")}
        </td>
        <td style="padding: 10px 14px; font-family: var(--ff-mono); color: var(--text-dim); font-size: 11px;">
          ${o(d.taskId)}
        </td>
        <td style="padding: 10px 14px; width: 140px;">
          <div style="display: flex; align-items: center; gap: 8px;">
            <div style="flex: 1; height: 6px; background: var(--surface-card); border-radius: 3px; overflow: hidden; border: 1px solid var(--border);">
              <div style="height: 100%; width: ${x}%; background: ${d.status==="completed"?"var(--green-400)":"var(--amber-400)"}; transition: width 0.3s;"></div>
            </div>
            <span style="font-size: 10.5px; font-family: var(--ff-mono); color: var(--text-muted);">${x}%</span>
          </div>
        </td>
        <td style="padding: 10px 14px; color: var(--text-dim); font-size: 11px; text-align: right;">
          ${y}
        </td>
        <td style="padding: 10px 14px; text-align: right;">
          <div style="display: inline-flex; gap: 6px; align-items: center;">
            <button class="btn btn-ghost" style="padding: 2px 8px; font-size: 10.5px;" onclick="window.app.openTaskInspectorModal('${o(d.taskId)}')">Inspect</button>
            ${d.status==="input_required"||d.status==="working"?`
              <button class="btn btn-danger" style="padding: 2px 8px; font-size: 10.5px;" onclick="window.app.promptCancelTask('${o(d.taskId)}')">Cancel</button>
            `:""}
          </div>
        </td>
      </tr>
    `}).join("");return`
    ${dt(e)}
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
        <div class="stat-value" style="color: var(--green-400);">${n.length}</div>
        <div class="stat-sub">Finished successfully</div>
      </div>
      <div class="bento-card col-3">
        <div class="stat-label">Cancelled / Failed</div>
        <div class="stat-value" style="color: ${l.length>0?"var(--red-400)":"var(--text-muted)"};">${i.length+l.length}</div>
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
          ${m}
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
            ${f}
          </tbody>
        </table>
      </div>
    </div>
  `}function Re(e){let t=[...e.undoEntries||[]].sort((a,n)=>n.created_at_ms-a.created_at_ms);if(e.undoError)return`<section class="bento-card"><h2>Action feed unavailable</h2><p>${o(e.undoError)}</p><button class="btn btn-ghost" data-undo-action="refresh" ${e.undoLoading?"disabled":""}>Retry</button></section>`;let r=(e.tasks||[]).filter((a)=>a.phase==="pending_emission");if(t.length===0&&r.length===0&&e.undoTotal===0)return`<section class="bento-card"><h2>Action feed</h2><p>No reversible actions or held sends are currently recorded.</p><p class="text-dim">New armed inverses appear here with actor, profile, capability, and expiry. Snapshot contents and action arguments are never shown.</p><button class="btn btn-ghost" data-undo-action="refresh" ${e.undoLoading?"disabled":""}>Refresh</button></section>`;let s=new Map;for(let a of t){let n=a.work_item_id||"";s.set(n,[...s.get(n)||[],a])}return`<section class="bento-card"><header style="display:flex;justify-content:space-between;align-items:center"><div><h2>Action feed</h2><p class="text-dim">Value-free action records. Upstream state is checked by configured contracts before an inverse runs.</p></div><button class="btn btn-ghost" data-undo-action="refresh" ${e.undoLoading?"disabled":""}>Refresh</button></header>
    ${r.map((a)=>{let n=Math.max(0,Math.ceil(((a.releaseAtMs||0)-Date.now())/1000)),i=Math.max(1,Math.ceil(((a.releaseAtMs||0)-(a.createdAtEpochSecs||0)*1000)/1000));return`<article style="margin-top:12px;padding:14px;border:1px solid var(--border);border-radius:var(--radius-md);background:var(--surface)"><div style="display:flex;justify-content:space-between;gap:12px"><div><span class="brand-badge">HELD SEND</span><strong style="margin-left:8px">${o(a.capabilityId||"Delayed action")}</strong><div class="text-dim" style="margin-top:6px">Actor: ${o(a.context?.actor_id||"Unknown")} · Task: ${o(a.taskId)}</div></div><div class="text-dim">${n}s until release</div></div><progress aria-label="Time until send release" value="${Math.min(n,i)}" max="${i}" style="width:100%;margin-top:10px"></progress>${a.cancellable&&n>0?`<button class="btn btn-danger" style="margin-top:12px" data-undo-action="cancel-task" data-undo-target="${o(a.taskId)}">Cancel now</button>`:""}</article>`}).join("")}
    ${Array.from(s.entries()).map(([a,n])=>`<section style="margin-top:18px"><header style="display:flex;justify-content:space-between;align-items:center"><strong>${a?`Work item ${o(a)}`:"Unassigned work item"}</strong>${a&&n.some((i)=>i.status==="armed"&&i.expires_at_ms>Date.now())?`<button class="btn btn-danger" data-undo-action="rollback" data-undo-target="${o(a)}">Rollback entire work item</button>`:""}</header>
      ${n.map((i)=>{let l=Math.max(0,Math.ceil((i.expires_at_ms-Date.now())/1000)),c=Math.max(1,Math.ceil((i.expires_at_ms-i.created_at_ms)/1000)),g=i.status==="armed"&&l>0;return`<article style="margin-top:10px;padding:14px;border:1px solid var(--border);border-radius:var(--radius-md);background:var(--surface)">
          <div style="display:flex;justify-content:space-between;gap:12px"><div><strong>${o(i.forward_capability)}</strong><div class="text-dim" style="margin-top:6px">Actor: ${o(i.actor_id||"Unknown")} · Profile: ${o(i.profile_id||"Default")}</div><div class="text-dim">Inverse: ${o(i.inverse_capability)}</div></div><div style="text-align:right"><span class="brand-badge">${o(i.status)}</span><div class="text-dim" style="margin-top:6px">${l>0?`${l}s remaining`:"Window expired"}</div></div></div>
          <div class="text-dim" style="margin-top:10px;font-size:11px">Undo ID: ${o(i.undo_id)} · Registered ${o(new Date(i.created_at_ms).toLocaleString())}</div>
          <progress aria-label="Undo window remaining" value="${Math.min(l,c)}" max="${c}" style="width:100%;margin-top:8px"></progress>
          <div class="text-dim" style="margin-top:6px;font-size:11px">Configured inverse fields: ${o((i.change_preview||[]).join(", ")||"withheld")}</div>
          ${g?`<button class="btn btn-primary" style="margin-top:12px" data-undo-action="execute" data-undo-target="${o(i.undo_id)}">Undo action</button>`:""}
        </article>`}).join("")}</section>`).join("")}
    <nav aria-label="Undo history pages" style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:16px;">
      <button class="btn btn-ghost" data-undo-action="previous" ${e.undoLoading||e.undoOffset===0?"disabled":""}>Previous</button>
      <span role="status">${e.undoLoading?"Loading…":`${e.undoTotal?e.undoOffset+1:0}–${e.undoOffset+t.length} of ${e.undoTotal}`}</span>
      <button class="btn btn-ghost" data-undo-action="next" ${e.undoLoading||e.undoOffset+50>=e.undoTotal?"disabled":""}>Next</button>
    </nav>
  </section>`}function ct(e){if(!e.is_valid)return e.corrupted_at_index===void 0?"Verification failed":`Verification failed at record #${e.corrupted_at_index}`;if(e.first_retained_index===void 0)return`Chain verified (${e.total_records} events)`;return`Retained records verified (${e.total_records-e.first_retained_index} of ${e.total_records} events)`}function pt(e){if(!e)return`
      <button class="btn btn-ghost" style="padding: 4px 10px; font-size: 11.5px;" onclick="window.app.verifyAuditChain()">
        Verify Hash Chain
      </button>
    `;let t=e.is_valid?"34, 197, 94":"239, 68, 68",r=e.is_valid?"var(--green-400)":"var(--red-400)";return`
    <div style="display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; background: rgba(${t}, 0.1); border: 1px solid rgba(${t}, 0.3); border-radius: var(--radius-sm); font-size: 11.5px; color: ${r};">
      <span style="font-weight: 600;">${ct(e)}</span>
    </div>
  `}function Pe(){let e=p.getState(),t=e.auditEvents||[],r=e.auditStats||{total_events:0,by_status:{success:0,failed:0,denied:0,intercepted:0}},s=e.auditVerification,a=e.auditFilters,n=e.auditTotal??t.length,i=e.auditSelectedEvent,l=Object.keys(e.config?.mcpServers||{}),c=a.limit||25,g=a.offset||0,u=Math.floor(g/c)+1,m=Math.max(1,Math.ceil(n/c)),f=n===0?0:g+1,d=Math.min(g+c,n),v=b.getAuditExportUrl({actor_id:a.search?void 0:void 0,server_id:a.serverId!=="all"?a.serverId:void 0,event_type:a.eventType!=="all"?a.eventType:void 0,status:a.status!=="all"?a.status:void 0,search:a.search.trim()?a.search.trim():void 0},"csv"),x=b.getAuditExportUrl({server_id:a.serverId!=="all"?a.serverId:void 0,event_type:a.eventType!=="all"?a.eventType:void 0,status:a.status!=="all"?a.status:void 0,search:a.search.trim()?a.search.trim():void 0},"jsonl"),y=pt(s),w=l.map((E)=>`<option value="${o(E)}" ${a.serverId===E?"selected":""}>${o(E)}</option>`).join(""),k=`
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
            value="${o(a.search)}"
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
        <span>Showing <strong style="color: var(--text-main);">${f}–${d}</strong> of <strong style="color: var(--text-main);">${n}</strong> events</span>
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
          Page ${u} of ${m}
        </span>
        <button 
          class="btn btn-ghost" 
          style="padding: 4px 8px; font-size: 11px; height: 28px;"
          ${u>=m?'disabled style="opacity: 0.4; cursor: not-allowed;"':""}
          onclick="window.app.auditNextPage()"
        >
          Next ▶
        </button>
        <button 
          class="btn btn-ghost" 
          style="padding: 4px 8px; font-size: 11px; height: 28px;"
          ${u>=m?'disabled style="opacity: 0.4; cursor: not-allowed;"':""}
          onclick="window.app.auditGoToPage(${m})"
          title="Last Page"
        >
          Last ⏭
        </button>
      </div>
    </div>
  `,T="";if(t.length===0)T=`
      <div style="padding: 48px 24px; text-align: center; color: var(--text-dim); background: var(--surface-card); border-radius: var(--radius-md); border: 1px dashed var(--border);">
        <div style="font-size: 14px; font-weight: 600; color: var(--text-main); margin-bottom: 4px;">No Matching Audit Events</div>
        <div style="font-size: 12px; max-width: 420px; margin: 0 auto;">No audit records match your currently selected filters. Try broadening your search or resetting filters.</div>
        <button class="btn btn-ghost" style="margin-top: 14px; font-size: 11.5px;" onclick="window.app.clearAuditFilters()">Reset Filters</button>
      </div>
    `;else T=t.map((E)=>{let C=new Date(Math.floor(E.timestamp_ns/1e6)).toLocaleString(),_='<span class="badge" style="background: rgba(34, 197, 94, 0.15); color: var(--green-400); font-weight: 600;">SUCCESS</span>';if(E.status==="denied")_='<span class="badge" style="background: rgba(239, 68, 68, 0.15); color: var(--red-400); font-weight: 600;">DENIED</span>';else if(E.status==="intercepted")_='<span class="badge" style="background: rgba(234, 179, 8, 0.15); color: var(--amber-300); font-weight: 600;">HITL INTERCEPT</span>';else if(E.status==="failed")_='<span class="badge" style="background: rgba(239, 68, 68, 0.15); color: var(--red-400); font-weight: 600;">FAILED</span>';else if(E.status==="cancelled")_='<span class="badge" style="background: rgba(148, 163, 184, 0.15); color: var(--text-muted); font-weight: 600;">CANCELLED</span>';let R=E.sanitized_args?JSON.stringify(E.sanitized_args):"-",z=E.actor_id||E.operator_id||"anonymous",L=E.server_id||"system",O=E.capability_id||E.event_type,N=E.execution_latency_us?`${(E.execution_latency_us/1000).toFixed(1)}ms`:"-";return`
        <div class="bento-card" style="margin-bottom: 12px; padding: 16px; border: 1px solid var(--border); transition: border-color 0.15s ease;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
            <div style="display: flex; align-items: center; gap: 8px;">
              <span style="font-family: var(--ff-mono); font-size: 11px; font-weight: 700; color: var(--text-dim);">${o(E.id)}</span>
              ${_}
              <span style="font-size: 12px; font-weight: 600; color: var(--text-main);">${o(O)}</span>
            </div>
            <div style="display: flex; align-items: center; gap: 10px;">
              <div style="font-family: var(--ff-mono); font-size: 11px; color: var(--text-muted);">${o(C)}</div>
              <button 
                class="btn btn-ghost" 
                style="padding: 2px 8px; font-size: 11px; height: 24px;" 
                onclick="window.app.selectAuditEvent('${o(E.id)}')"
                title="Inspect event details & cryptographic payload"
              >
                Inspect
              </button>
            </div>
          </div>
          
          <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; font-size: 11.5px; background: rgba(0,0,0,0.2); padding: 8px 12px; border-radius: var(--radius-sm); margin-bottom: 8px;">
            <div><span style="color: var(--text-muted);">Actor:</span> <strong style="color: var(--text-main);">${o(z)}</strong></div>
            <div><span style="color: var(--text-muted);">Server:</span> <strong style="color: var(--cyan-400);">${o(L)}</strong></div>
            <div><span style="color: var(--text-muted);">Trace:</span> <code style="color: var(--cyan-400); font-size: 10.5px;">${o(E.trace_id)}</code></div>
            <div><span style="color: var(--text-muted);">Latency:</span> <span style="color: var(--amber-300);">${N}</span></div>
          </div>

          <div style="font-family: var(--ff-mono); font-size: 11px; color: var(--text-dim); margin-bottom: 8px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
            <span style="color: var(--text-muted);">Args:</span> ${o(R)}
          </div>

          <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 6px; font-size: 10.5px; font-family: var(--ff-mono); color: var(--text-muted);">
            <div><span style="color: var(--text-dim);">prev_hash:</span> ${o(E.prev_hash.slice(0,16))}...</div>
            <div><span style="color: var(--text-dim);">hash:</span> <span style="color: var(--green-400);">${o(E.hash.slice(0,16))}...</span></div>
          </div>
        </div>
      `}).join("");let h="";if(i){let E=new Date(Math.floor(i.timestamp_ns/1e6)).toISOString();h=`
      <div style="position: fixed; inset: 0; background: rgba(0,0,0,0.7); backdrop-filter: blur(4px); z-index: 9999; display: flex; align-items: center; justify-content: center; padding: 24px;" onclick="if (event.target === this) window.app.selectAuditEvent(null)">
        <div class="bento-card" style="width: 100%; max-width: 720px; max-height: 85vh; display: flex; flex-direction: column; overflow: hidden; background: #0f172a; border: 1px solid var(--border); box-shadow: 0 20px 40px rgba(0,0,0,0.5);">
          <!-- Modal Header -->
          <div style="display: flex; justify-content: space-between; align-items: center; padding: 16px 20px; border-bottom: 1px solid var(--border);">
            <div>
              <h2 style="font-size: 15px; font-weight: 700; color: var(--text-main); margin: 0;">Audit Event Details (${o(i.id)})</h2>
            </div>
            <button class="btn btn-ghost" style="padding: 4px 8px; font-size: 14px;" onclick="window.app.selectAuditEvent(null)">✕</button>
          </div>

          <!-- Modal Body -->
          <div style="padding: 20px; overflow-y: auto; display: flex; flex-direction: column; gap: 14px; font-size: 12px;">
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; background: rgba(0,0,0,0.25); padding: 12px; border-radius: var(--radius-sm);">
              <div><span style="color: var(--text-muted);">Timestamp:</span> <strong style="color: var(--text-main); font-family: var(--ff-mono); font-size: 11px;">${o(E)}</strong></div>
              <div><span style="color: var(--text-muted);">Status:</span> <strong style="color: var(--text-main);">${o(i.status.toUpperCase())}</strong></div>
              <div><span style="color: var(--text-muted);">Event Type:</span> <strong style="color: var(--text-main);">${o(i.event_type)}</strong></div>
              <div><span style="color: var(--text-muted);">Server:</span> <strong style="color: var(--cyan-400);">${o(i.server_id||"system")}</strong></div>
              <div><span style="color: var(--text-muted);">Capability:</span> <strong style="color: var(--text-main);">${o(i.capability_id||"-")}</strong></div>
              <div><span style="color: var(--text-muted);">Actor / Operator:</span> <strong style="color: var(--text-main);">${o(i.actor_id||i.operator_id||"anonymous")}</strong></div>
              <div><span style="color: var(--text-muted);">Trace ID:</span> <code style="color: var(--cyan-400);">${o(i.trace_id)}</code></div>
              <div><span style="color: var(--text-muted);">Request ID:</span> <code style="color: var(--cyan-400);">${o(i.request_id||"-")}</code></div>
              <div><span style="color: var(--text-muted);">Client IP:</span> <span style="color: var(--text-main);">${o(i.client_ip||"-")}</span></div>
              <div><span style="color: var(--text-muted);">Latency:</span> <span style="color: var(--amber-300);">${i.execution_latency_us?`${(i.execution_latency_us/1000).toFixed(2)} ms`:"-"}</span></div>
            </div>

            ${i.error_message?`
              <div style="background: rgba(239, 68, 68, 0.1); border: 1px solid rgba(239, 68, 68, 0.3); border-radius: var(--radius-sm); padding: 10px 12px; color: var(--red-400);">
                <div style="font-weight: 700; margin-bottom: 2px;">Error (${o(i.error_code||"ERROR")}):</div>
                <div style="font-family: var(--ff-mono); font-size: 11px;">${o(i.error_message)}</div>
              </div>
            `:""}

            <!-- Sanitized Arguments -->
            <div>
              <div style="font-weight: 600; color: var(--text-main); margin-bottom: 4px;">Sanitized Arguments</div>
              <pre style="background: rgba(0,0,0,0.4); padding: 10px; border-radius: var(--radius-sm); border: 1px solid var(--border); font-family: var(--ff-mono); font-size: 11px; max-height: 140px; overflow: auto; margin: 0; color: #cbd5e1;">${o(JSON.stringify(i.sanitized_args||{},null,2))}</pre>
            </div>

            <!-- Sanitized Response -->
            ${i.sanitized_response?`
              <div>
                <div style="font-weight: 600; color: var(--text-main); margin-bottom: 4px;">Sanitized Response</div>
                <pre style="background: rgba(0,0,0,0.4); padding: 10px; border-radius: var(--radius-sm); border: 1px solid var(--border); font-family: var(--ff-mono); font-size: 11px; max-height: 140px; overflow: auto; margin: 0; color: #cbd5e1;">${o(JSON.stringify(i.sanitized_response,null,2))}</pre>
              </div>
            `:""}

            <!-- Cryptographic Hashes -->
            <div style="background: rgba(0,0,0,0.3); padding: 12px; border-radius: var(--radius-sm); border: 1px solid var(--border);">
              <div style="font-weight: 600; color: var(--text-main); margin-bottom: 6px;">Tamper-Evidence Cryptographic Hashes</div>
              <div style="margin-bottom: 6px;">
                <span style="color: var(--text-muted); font-size: 10.5px;">Previous Chain Hash (prev_hash):</span>
                <div style="font-family: var(--ff-mono); font-size: 10.5px; color: var(--text-dim); word-break: break-all;">${o(i.prev_hash)}</div>
              </div>
              <div>
                <span style="color: var(--text-muted); font-size: 10.5px;">Record Hash Signature (hash):</span>
                <div style="font-family: var(--ff-mono); font-size: 10.5px; color: var(--green-400); word-break: break-all;">${o(i.hash)}</div>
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
        ${y}
        <a href="${v}" download class="btn btn-ghost" style="font-size: 11.5px; text-decoration: none;" title="Export current filtered view as CSV">\uD83D\uDCE5 Export CSV</a>
        <a href="${x}" download class="btn btn-ghost" style="font-size: 11.5px; text-decoration: none;" title="Export current filtered view as JSONL">\uD83D\uDCE5 Export JSONL</a>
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
    ${k}

    <!-- Event Timeline List Header -->
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
      <h2 style="font-size: 14px; font-weight: 600; color: var(--text-main);">Sequential Audit Ledger (SHA-256 Hash Chained)</h2>
      <span style="font-size: 11.5px; color: var(--text-dim);">${t.length} events loaded on this page</span>
    </div>

    <!-- Event Rows -->
    <div>
      ${T}
    </div>

    <!-- Pagination Footer -->
    ${n>0?A:""}

    <!-- Modal Popup for Event Inspection -->
    ${h}
  `}function Le(){let e=p.getState();if(e.configState.status!=="ready"){let h=e.configState.status==="error"?e.configState.error:"Loading configuration…";return`
    <section class="bento-card">
      <h2 class="stat-label">Configuration</h2>
      <p class="tool-pin-feedback" role="status">${o(h)}</p>
      <button type="button" class="btn btn-ghost" onclick="window.app.openTrustAccess()">Connect as trust administrator</button>
    </section>
  `}let t=e.activeProfile,r=t?e.config.profiles?.[t]:void 0,s=!!r,a=e.config.policy||{},n=r?.policy,i=s?n||{}:a,l=i.allow||[],c=i.deny||[],g=i.redact_keys||i.redactKeys||[],u=i.require_approval||i.requireApproval||[],m=l.length===0?`
    <div style="color: var(--text-dim); font-size: 12px;">${s?"No profile allow list (inherits global rules)":"No allow list (all non-denied operations permitted)"}</div>
  `:l.map((h,E)=>`
    <div style="display: flex; justify-content: space-between; align-items: center; background: var(--surface); padding: 8px 12px; border-radius: var(--radius-sm); border: 1px solid var(--border);">
      <span style="font-family: var(--ff-mono); font-size: 12px; color: var(--green-400);">✔ ${o(h)}</span>
      <button class="btn btn-ghost" style="padding: 2px 6px; font-size: 11px; color: var(--red-400);" onclick="window.app.removePolicyRule('allow', ${E})">✕</button>
    </div>
  `).join(""),f=c.length===0?`
    <div style="color: var(--text-dim); font-size: 12px;">${s?"No profile deny rules configured":"No deny rules configured"}</div>
  `:c.map((h,E)=>`
    <div style="display: flex; justify-content: space-between; align-items: center; background: var(--surface); padding: 8px 12px; border-radius: var(--radius-sm); border: 1px solid var(--border);">
      <span style="font-family: var(--ff-mono); font-size: 12px; color: var(--red-400);">✖ ${o(h)}</span>
      <button class="btn btn-ghost" style="padding: 2px 6px; font-size: 11px; color: var(--red-400);" onclick="window.app.removePolicyRule('deny', ${E})">✕</button>
    </div>
  `).join(""),d=u.length===0?`
    <div style="color: var(--text-dim); font-size: 12px;">${s?"No profile human-in-the-loop triggers configured":"No human-in-the-loop approval rules configured"}</div>
  `:u.map((h,E)=>`
    <div style="display: flex; justify-content: space-between; align-items: center; background: var(--surface); padding: 8px 12px; border-radius: var(--radius-sm); border: 1px solid var(--border);">
      <span style="font-family: var(--ff-mono); font-size: 12px; color: var(--amber-400);">${o(h)}</span>
      <button class="btn btn-ghost" style="padding: 2px 6px; font-size: 11px; color: var(--red-400);" onclick="window.app.removePolicyRule('requireApproval', ${E})">✕</button>
    </div>
  `).join(""),v=g.length===0?`
    <div style="color: var(--text-dim); font-size: 12px;">${s?"No profile key redaction patterns configured":"No key redaction patterns configured"}</div>
  `:g.map((h,E)=>`
    <span class="brand-badge" style="color: var(--amber-300); padding: 5px 10px; font-size: 11px; display: inline-flex; align-items: center; gap: 6px;">
      ${o(h)}
      <span style="cursor: pointer; color: var(--red-400); font-weight: bold;" onclick="window.app.removePolicyRule('redact', ${E})">✕</span>
    </span>
  `).join(""),x=s?`
    <div class="bento-card" style="margin-bottom: 16px; background: rgba(245, 158, 11, 0.05); border: 1px solid rgba(245, 158, 11, 0.3); display: flex; justify-content: space-between; align-items: center;">
      <div>
        <div style="font-size: 13px; font-weight: 700; color: var(--amber-400);">
          Policy for Profile: <code style="font-size: 13px; color: var(--text-main);">${o(t)}</code>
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
  `,y=Object.keys(e.config.mcpServers||{}),w=r?.servers||[],k=s?y.filter((h)=>!w.includes(h)):[],A=s?`
    <div class="bento-card" style="margin-bottom: 16px; border: 1px solid rgba(245, 158, 11, 0.2); background: rgba(0, 0, 0, 0.2);">
      <div class="stat-header" style="display: flex; justify-content: space-between; align-items: center;">
        <span class="stat-label" style="color: var(--amber-400);">Server Boundaries (${o(t)})</span>
        <span style="font-size: 11px; color: var(--text-dim);">${w.length} of ${y.length} servers active</span>
      </div>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-top: 10px;">
        <div style="background: var(--surface); padding: 10px; border-radius: var(--radius-sm); border: 1px solid var(--border);">
          <div style="font-size: 11px; font-weight: 600; color: var(--green-400); text-transform: uppercase; margin-bottom: 6px;">
            Included Servers (${w.length})
          </div>
          <div style="display: flex; flex-wrap: wrap; gap: 6px;">
            ${w.length>0?w.map((h)=>`
              <span class="brand-badge" style="color: var(--cyan-400); border-color: rgba(34, 211, 238, 0.25); background: rgba(34, 211, 238, 0.05);">
                ${o(h)}
              </span>
            `).join(""):'<span style="font-size: 11px; color: var(--text-dim);">No servers included</span>'}
          </div>
        </div>

        <div style="background: var(--surface); padding: 10px; border-radius: var(--radius-sm); border: 1px solid var(--border);">
          <div style="font-size: 11px; font-weight: 600; color: var(--amber-400); text-transform: uppercase; margin-bottom: 6px;">
            Excluded Servers (${k.length}) · Denied
          </div>
          <div style="display: flex; flex-wrap: wrap; gap: 6px; align-items: center;">
            ${k.length>0?k.map((h)=>`
              <span class="brand-badge" style="color: var(--text-muted); border-color: rgba(245, 158, 11, 0.2); background: rgba(245, 158, 11, 0.04); display: inline-flex; align-items: center; gap: 4px;">
                ${o(h)}
                <button style="background: none; border: none; color: var(--amber-400); font-size: 10px; cursor: pointer; padding: 0 2px;" title="Include in profile" onclick="window.app.toggleServerInProfile('${o(t)}', '${o(h)}', true)">+</button>
              </span>
            `).join(""):'<span style="font-size: 11px; color: var(--text-dim);">All servers included</span>'}
          </div>
        </div>
      </div>
    </div>
  `:"",T=s&&k.length>0?`
    <div style="border-top: 1px dashed var(--border); padding-top: 8px; margin-top: 8px;">
      <div style="font-size: 10.5px; color: var(--text-dim); text-transform: uppercase; font-weight: 600; margin-bottom: 6px;">
        Implicit Boundary Denials (${k.length})
      </div>
      <div style="display: flex; flex-direction: column; gap: 4px;">
        ${k.map((h)=>`
          <div style="display: flex; justify-content: space-between; align-items: center; background: rgba(245, 158, 11, 0.03); padding: 5px 8px; border-radius: var(--radius-xs); border: 1px dashed rgba(245, 158, 11, 0.2);">
            <span style="font-family: var(--ff-mono); font-size: 11px; color: var(--text-dim);">✖ ${o(h)}.*</span>
            <span style="font-size: 9.5px; color: var(--amber-400); font-family: var(--ff-mono);">server excluded</span>
          </div>
        `).join("")}
      </div>
    </div>
  `:"";return`
    ${x}

    ${A}

    <div class="bento-grid">
      ${!s?'<section id="tool-pins-panel" class="bento-card col-12"></section>':""}
      <!-- Allow Rules -->
      <div class="bento-card col-4">
        <div class="stat-header">
          <span class="stat-label" style="color: var(--green-400);">Allow List Patterns</span>
        </div>
        <div style="display: flex; flex-direction: column; gap: 8px; margin: 12px 0;">
          ${m}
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
          ${f}
          ${T}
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
          ${v}
        </div>
        <div style="display: flex; gap: 8px; margin-top: 14px; max-width: 420px;">
          <input type="text" class="form-input" id="policy-new-redact" placeholder="e.g. token, api_key, password, secret" onkeydown="if(event.key==='Enter') window.app.submitPolicyRule('redact')">
          <button class="btn btn-ghost" onclick="window.app.submitPolicyRule('redact')">Add Key</button>
        </div>
      </div>

      ${!s?he(a.resultSanitization):""}
      ${!s?xe(a.webhook,e.config.rbac?.enabled===!0):""}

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
  `}var ut={missing:"Approval needed",matching:"Approved",changed:"Definition changed",unavailable:"Unavailable"};function Me(e,t){let r=t?JSON.stringify(t.value,null,2):"No definition available";return`
    <div class="tool-pin-definition">
      <strong>${e}</strong>
      ${t?"<code>"+o(t.digest)+"</code>":""}
      <pre tabindex="0">${o(r)}</pre>
    </div>
  `}function gt(e,t){let r=e.tool&&e.current&&e.status!=="matching";return`
    <details class="tool-pin-review">
      <summary><code>${o(e.server)}${e.tool?" / "+o(e.tool):""}</code>
        <span class="tool-pin-status" data-status="${o(e.status)}">${ut[e.status]}</span>
      </summary>
      <div class="tool-pin-comparison">
        ${Me("Observed definition",e.current)}
        ${Me("Approved definition",e.approved)}
      </div>
      ${r?'<button type="button" class="btn btn-primary" data-approve-pin="'+t+'">Approve this definition</button>':""}
    </details>
  `}function ze(e){e.innerHTML=`
    <h2 class="stat-label">Tool definition pins</h2>
    <form class="trust-auth-form">
      <button class="btn btn-ghost" type="submit">Load definitions</button>
    </form>
    <p class="tool-pin-feedback" role="status" aria-live="polite">Load definitions for servers with tool pinning enabled.</p>
    <div class="tool-pin-list"></div>
  `;let t=e.querySelector("form"),r=e.querySelector('[role="status"]'),s=e.querySelector(".tool-pin-list"),a=[],n=!1;async function i(c){let g=await b.listToolPins();a=g.pins??[],s.innerHTML=a.map(gt).join(""),r.textContent=g.error??c??(a.length?`${a.length} definitions and server statuses loaded.`:"No tool definitions are awaiting review.")}async function l(c){if(n)return;n=!0,e.setAttribute("aria-busy","true");try{await c()}catch{r.textContent="Could not reach Warmplane. Load definitions again when the daemon is available."}finally{e.removeAttribute("aria-busy"),n=!1}}if(t.addEventListener("submit",(c)=>{c.preventDefault(),s.replaceChildren(),r.textContent="Loading definitions…",l(()=>i())}),s.addEventListener("click",(c)=>{if(!(c.target instanceof Element))return;let g=c.target.closest("[data-approve-pin]");if(!g)return;let u=a[Number(g.dataset.approvePin)];if(!u?.tool||!u.current)return;let m={server:u.server,tool:u.tool,digest:u.current.digest};l(async()=>{r.textContent="Saving approval…";let f=await b.approveToolPin(m);await i(f.error??"Definition approved.")})}),b.hasTrustToken())l(()=>i())}function qe(){return`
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
        ${ne("hold-window-secs","Hold window (seconds)","Duration the call waits before dispatch; must be positive.")}
      </div>

      <div data-reversibility-class="compensable" hidden>
        ${ne("daily-limit","Daily limit","Maximum compensable calls in the rolling daily window; must be positive.")}
      </div>

      <div data-reversibility-class="reversible compensable" hidden>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin-bottom:14px;">
          ${ne("ttl-secs","Undo window (seconds)","Optional lifetime for the registered inverse; must be positive when set.")}
          ${Be("inverse-capability","Inverse capability","Canonical capability used to reverse or compensate for the call.")}
        </div>
        ${oe("inverse-args","Inverse arguments template","JSON object supporting argument, result, and snapshot template references.",`{
  "id": "\${args.id}",
  "value": "\${snapshot}"
}`)}
        ${He("pre-snapshot","Capture pre-call state","Read state before the forward call. Its captured value can be used through ${snapshot} in the inverse arguments.")}
        ${He("pre-undo-check","Check for state drift before undo","Read current state immediately before undo; a mismatch blocks the inverse.")}
        <section style="padding:12px 0 0;border-top:1px solid var(--border);margin-top:12px;">
          <label style="display:flex;gap:8px;align-items:center;font-size:12px;color:var(--text-main);">
            <input type="checkbox" id="test-target-enabled" onchange="window.app.updateReversibilityEditor()">
            Enable isolated undo contract testing
          </label>
          <div data-optional-field="test-target" hidden style="margin-top:10px;">
            ${Oe("test-target-server","Dedicated test server","Server used only for the isolated forward/snapshot/inverse test.")}
            ${oe("test-target-args","Fixed test arguments","JSON object sent to the forward call on the dedicated test server.",`{
  "id": "UNDO-TEST-1"
}`)}
          </div>
          <p class="text-dim" style="font-size:10px;margin:8px 0 0;">Contract testing requires a pre-call snapshot and a dedicated non-production server.</p>
        </section>
      </div>
      ${fe()}
    </section>
  `}function ne(e,t,r){return`<label for="${e}" style="display:block;font-size:11px;color:var(--text-dim);margin-bottom:12px;">${t}
    <input class="form-input" id="${e}" type="number" min="1" step="1" style="display:block;margin-top:4px;">
    <span class="text-dim" style="display:block;margin-top:3px;font-size:10px;">${r}</span>
  </label>`}function Oe(e,t,r){return`<label for="${e}" style="display:block;font-size:11px;color:var(--text-dim);margin-bottom:12px;">${t}
    <input class="form-input" id="${e}" type="text" style="display:block;margin-top:4px;">
    <span class="text-dim" style="display:block;margin-top:3px;font-size:10px;">${r}</span>
  </label>`}function le(e,t,r=""){return`<div class="capability-autocomplete">
    <input class="form-input" id="${e}" type="text" role="combobox" aria-label="${t}" aria-autocomplete="list" aria-expanded="false" aria-controls="${e}-suggestions" autocomplete="off" placeholder="${r}">
    <div id="${e}-suggestions" role="listbox" aria-label="${t} suggestions" class="capability-suggestions" hidden></div>
  </div>`}function Be(e,t,r){return`<div class="form-group">
    <label class="form-label" for="${e}">${t}</label>
    ${le(e,t)}
    <span class="text-dim" style="font-size:10px;">${r}</span>
  </div>`}function oe(e,t,r,s){return`<label for="${e}" style="display:block;font-size:11px;color:var(--text-dim);margin:0 0 12px;">${t}
    <textarea class="form-input" id="${e}" rows="4" spellcheck="false" placeholder='${s}' style="display:block;margin-top:4px;width:100%;font-family:var(--ff-mono);font-size:11px;resize:vertical;"></textarea>
    <span class="text-dim" style="display:block;margin-top:3px;font-size:10px;">${r} Must be a JSON object.</span>
  </label>`}function He(e,t,r){let s=e;return`<section style="padding:12px 0 0;border-top:1px solid var(--border);margin-top:12px;">
    <label style="display:flex;gap:8px;align-items:center;font-size:12px;color:var(--text-main);">
      <input type="checkbox" id="${e}-enabled" onchange="window.app.updateReversibilityEditor()"> ${t}
    </label>
    <div data-optional-field="${e}" hidden style="margin-top:10px;">
      ${Be(`${s}-capability`,"Read capability","Canonical read capability to invoke.")}
      ${oe(`${s}-args`,"Read arguments template",r,`{
  "id": "\${args.id}"
}`)}
      ${Oe(`${s}-capture-json-path`,"Captured JSONPath (optional)","Optional JSONPath to select the value to snapshot or hash.")}
    </div>
  </section>`}var je=[{kind:"tool",label:"Tool",color:"cyan-400",key:"capabilityAliases"},{kind:"resource",label:"Resource",color:"green-400",key:"resourceAliases"},{kind:"prompt",label:"Prompt",color:"amber-300",key:"promptAliases"}];function ee(e,t){let r=je.find((a)=>a.kind===e),s=r&&p.getState().config[r.key];return s&&Object.hasOwn(s,t)?s[t]:void 0}function Fe(e){let{config:t,configPath:r}=p.getState(),s=je.flatMap(({kind:a,label:n,color:i,key:l})=>Object.entries(t[l]||{}).map(([c,g])=>{let u=typeof g==="object"?g:void 0,m=a==="tool"?u?.reversibility:void 0,f=e.get(c),d=f?.running||f?.savedAlias===JSON.stringify(g)?f:void 0,v=`data-alias-kind="${a}" data-alias-name="${o(c)}"`;return`
        <div class="feed-row alias-row">
          <span style="color:var(--${i});">${n}</span>
          <div class="alias-row-name">
            <strong>${o(c)}</strong>
            ${m?`<span class="brand-badge">${o(m.class)}</span>`:""}
            ${u?.passthrough?'<span class="brand-badge">Passthrough</span>':""}
          </div>
          <div class="alias-row-target">
            <div>${o(u?.target??g)}</div>
            ${u?.summary?`<div class="text-dim">${o(u.summary)}</div>`:""}
          </div>
          <div class="alias-row-actions">
            <button type="button" class="btn btn-ghost" data-alias-action="edit" ${v}>Edit</button>
            ${m?.testTarget?`<button type="button" class="btn btn-ghost" data-alias-action="test" ${v} aria-disabled="${!!d?.running}">${d?.running?"Testing…":"Test saved contract"}</button>`:""}
            <button type="button" class="btn btn-ghost" data-alias-action="delete" ${v} aria-label="Delete ${o(c)}">Delete</button>
          </div>
          ${m?.testTarget?`<div role="status" class="alias-test-status${d?.failed?" alias-test-failed":""}">${o(d?.message)}</div>`:""}
        </div>`}));if(!s.length)return`<div class="bento-card text-dim">No aliases configured in ${o(r)}. Use the form above to add one.</div>`;return`<div class="alias-list">${s.join("")}</div>`}function Ne(){return`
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
          ${le("alias-target","Canonical target","e.g. semble.search")}
        </div>
      </div>
      <div style="display: grid; grid-template-columns: 1fr auto; gap: 12px; align-items: center;">
        <input type="text" class="form-input" id="alias-summary" aria-label="Alias summary" placeholder="Optional custom description / prompt instruction (e.g. Fast hybrid code search)" style="font-size: 12px;">
        <label id="alias-passthrough-container" style="display: flex; align-items: center; gap: 6px; font-size: 12px; color: var(--text-main); cursor: pointer; user-select: none; white-space: nowrap;">
          <input type="checkbox" id="alias-passthrough" style="accent-color: var(--amber-400); cursor: pointer;">
          <span>Native Passthrough Tool</span>
        </label>
      </div>
      ${qe()}
      <div id="alias-form-error" role="alert" aria-live="polite" hidden style="margin-top:12px;padding:10px 12px;border:1px solid rgba(248,113,113,.35);border-radius:var(--radius-sm);background:rgba(248,113,113,.1);color:var(--red-400);font-size:12px;"></div>
      <button type="submit" id="alias-save-btn" class="btn btn-primary" style="margin-top:12px;">Save</button>
    </form>
    <div id="alias-list"></div>
  `}function de(e){return document.getElementById(e.getAttribute("aria-controls")||"")}function q(e){let t=de(e);if(t)t.hidden=!0;e.setAttribute("aria-expanded","false"),e.removeAttribute("aria-activedescendant")}function De(e){q(e);let t=de(e),r=e.value.trim().toLowerCase();if(!t||r.length<2)return;let s=p.getState().capabilities.filter((a)=>[a.id,a.summary,a.description,a.server].some((n)=>n?.toLowerCase().includes(r))).slice(0,8);if(!s.length)return;t.innerHTML=s.map((a,n)=>`
    <div id="${e.id}-option-${n}" role="option" aria-selected="false"
         data-capability-id="${o(a.id)}" class="capability-option">
      <span><strong>${o(a.id)}</strong>
        <small>${o(a.summary||a.description||"")}</small></span>
      <span class="capability-option-server">${o(a.server||"local")}</span>
    </div>`).join(""),t.hidden=!1,e.setAttribute("aria-expanded","true")}function Ue(e,t){e.value=t.dataset.capabilityId??e.value,q(e),e.dispatchEvent(new Event("change",{bubbles:!0}))}function Je(e){let t=(r)=>r instanceof HTMLInputElement&&r.getAttribute("role")==="combobox"?r:null;for(let r of["input","focusin","focusout"])e.addEventListener(r,(s)=>{let a=t(s.target);if(!a)return;if(r==="focusout")q(a);else De(a)});e.addEventListener("mousedown",(r)=>{if(r.target instanceof Element&&r.target.closest("[data-capability-id]"))r.preventDefault()}),e.addEventListener("click",(r)=>{if(!(r.target instanceof Element))return;let s=r.target.closest("[data-capability-id]"),a=t(s?.parentElement?.previousElementSibling??null);if(s&&a)Ue(a,s)}),e.addEventListener("keydown",(r)=>{let s=t(r.target);if(!s||r.isComposing)return;let a=de(s);if(!a)return;let n=r.key==="ArrowDown"||r.key==="ArrowUp";if(n&&a.hidden)De(s);if(a.hidden)return;let i=s.getAttribute("aria-activedescendant"),l=[...a.querySelectorAll('[role="option"]')],c=l.findIndex((g)=>g.id===i);if(n&&l.length){r.preventDefault();let g=r.key==="ArrowDown"?(c+1)%l.length:c<=0?l.length-1:c-1;l[c]?.setAttribute("aria-selected","false"),l[g].setAttribute("aria-selected","true"),s.setAttribute("aria-activedescendant",l[g].id),l[g].scrollIntoView({block:"nearest"})}else if(r.key==="Enter"){if(r.preventDefault(),c>=0)Ue(s,l[c])}else if(r.key==="Escape")r.preventDefault(),q(s);else if(r.key==="Tab")q(s)})}function Ke(){let e=p.getState(),t=e.config,r=t.profiles||{},s=Object.entries(r),a=t.mcpServers||{},n=e.activeProfile,i="";if(s.length===0)i=`
      <div style="padding: 40px; text-align: center; color: var(--text-dim); background: var(--surface-card); border-radius: var(--radius-md); border: 1px dashed var(--border);">
        <div style="font-size: 15px; color: var(--text-main); font-weight: 600; margin-bottom: 8px;">No Profiles Configured</div>
        <p style="font-size: 12px; margin-bottom: 20px; max-width: 480px; margin-left: auto; margin-right: auto;">
          Profiles allow Warmplane to serve task-specific server subsets (e.g. <code>coding</code>, <code>support</code>, <code>data</code>) from one running daemon process.
        </p>
        <button class="btn btn-primary" onclick="window.app.openAddProfileModal()">+ Create First Profile</button>
      </div>
    `;else i=s.map(([l,c])=>{let g=n===l,u=c.servers.map((w)=>`<span class="brand-badge" style="${a[w]?"color: var(--cyan-400); border-color: rgba(34, 211, 238, 0.25); background: rgba(34, 211, 238, 0.05);":"color: var(--red-400); border-color: rgba(248, 113, 113, 0.3); background: rgba(248, 113, 113, 0.05);"}">${o(w)}</span>`).join(" "),m=(e.capabilities||[]).filter((w)=>c.servers.includes(w.server)).length,f=!!c.policy,d=c.policy?.allow?.length||0,v=c.policy?.deny?.length||0,x=(c.policy?.require_approval||c.policy?.requireApproval||[]).length,y=(c.policy?.redact_keys||c.policy?.redactKeys||[]).length;return`
        <div class="bento-card" style="margin-bottom: 14px; border-left: ${g?"3px solid var(--amber-400)":"1px solid var(--border)"};">
          <div style="display: flex; justify-content: space-between; align-items: flex-start;">
            <div>
              <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 6px;">
                <span style="font-size: 16px; font-weight: 700; color: var(--text-main); font-family: var(--ff-mono);">${o(l)}</span>
                ${g?'<span class="brand-badge" style="color: var(--amber-400); border-color: rgba(245, 158, 11, 0.4); background: rgba(245, 158, 11, 0.1);">ACTIVE IN UI</span>':""}
                <span class="brand-badge">${c.servers.length} server${c.servers.length===1?"":"s"}</span>
                <span class="brand-badge" style="color: var(--text-dim);">${m} capabilities</span>
                ${f?'<span class="brand-badge" style="color: var(--green-400); border-color: rgba(34, 197, 94, 0.3); background: rgba(34, 197, 94, 0.08);">CUSTOM POLICY</span>':""}
              </div>
              <div style="font-size: 12px; color: var(--text-muted); margin-bottom: 10px;">
                ${o(c.description||"No description provided")}
              </div>
              <div style="display: flex; flex-wrap: wrap; gap: 6px; align-items: center; margin-bottom: ${f?"8px":"0"};">
                <span style="font-size: 11px; color: var(--text-dim); font-weight: 600; text-transform: uppercase;">Servers:</span>
                ${u||'<span style="font-size: 11px; color: var(--text-dim);">None</span>'}
              </div>
              ${f?`
                <div style="display: flex; flex-wrap: wrap; gap: 6px; align-items: center; font-size: 11px;">
                  <span style="color: var(--text-dim); font-weight: 600; text-transform: uppercase;">Policy Overlay:</span>
                  ${d>0?`<span class="brand-badge" style="color: var(--green-400);">Allow: ${d}</span>`:""}
                  ${v>0?`<span class="brand-badge" style="color: var(--red-400);">Deny: ${v}</span>`:""}
                  ${x>0?`<span class="brand-badge" style="color: var(--amber-400);">HITL: ${x}</span>`:""}
                  ${y>0?`<span class="brand-badge" style="color: var(--text-muted);">Redact: ${y}</span>`:""}
                  ${d===0&&v===0&&x===0&&y===0?'<span style="color: var(--text-dim);">Configured</span>':""}
                </div>
              `:""}
            </div>
            
            <div style="display: flex; gap: 8px; align-items: center;">
              ${g?`
                <button class="btn btn-ghost" style="padding: 4px 10px; font-size: 11.5px;" onclick="window.app.setActiveProfile(null)">
                  Deselect
                </button>
              `:`
                <button class="btn btn-primary" style="padding: 4px 10px; font-size: 11.5px;" onclick="window.app.setActiveProfile('${o(l)}')">
                  Activate in UI
                </button>
              `}
              <button class="btn btn-ghost" style="padding: 4px 10px; font-size: 11.5px;" onclick="window.app.openEditProfileModal('${o(l)}')">
                Edit
              </button>
              <button class="btn btn-danger" style="padding: 4px 10px; font-size: 11.5px;" onclick="window.app.deleteProfile('${o(l)}')">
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

    ${i}
  `}function Ve(){let e=p.getState(),t=e.secrets||[],r=e.config.mcpServers||{},s=[];for(let[u,m]of Object.entries(r)){let f=K(u,m.command,m.args);if(f){let d=Object.keys(m.env||{});for(let v of f.envFields)if(v.required&&!d.includes(v.key))s.push({server:u,key:v.key,uri:"(Not Configured)",is_vault:!1,exists:!1,backend:"Required Variable",display:`Required by ${f.name} template (${v.label})`,is_unconfigured_requirement:!0})}}let a=[...t,...s],n=a.length,i=a.filter((u)=>u.is_vault&&u.exists!==!1).length,l=a.filter((u)=>u.exists===!1).length,c=a.filter((u)=>!u.is_vault&&u.exists!==!1).length,g=a.length===0?`
    <div style="padding: 32px; text-align: center; color: var(--text-dim);">
      No environment variables or secrets configured in active servers.
    </div>
  `:a.map((u)=>{let m='<span class="brand-badge" style="color: var(--red-400); border-color: rgba(248, 113, 113, 0.4); background: rgba(248, 113, 113, 0.1);">Plaintext (Unsecured)</span>',f=u.exists===!1;if(u.is_unconfigured_requirement)m='<span class="brand-badge" style="color: var(--red-400); border-color: rgba(248, 113, 113, 0.4); background: rgba(248, 113, 113, 0.1);">Not Configured (Required)</span>';else if(f)m=`<span class="brand-badge" style="color: var(--amber-300); border-color: rgba(245, 158, 11, 0.4); background: rgba(245, 158, 11, 0.1);">Missing from ${o(u.backend)}</span>`;else if(u.is_vault)m=`<span class="brand-badge" style="color: var(--green-400); border-color: rgba(52, 211, 153, 0.3); background: rgba(52, 211, 153, 0.1);">${o(u.backend)}</span>`;return`
      <div style="display: grid; grid-template-columns: 140px 180px 1fr 180px auto; padding: 10px 16px; border-bottom: 1px solid var(--border-subtle); align-items: center; font-size: 12px;">
        <span style="font-weight: 700; color: var(--text-main);">${o(u.server)}</span>
        <span style="font-family: var(--ff-mono); color: ${f?"var(--amber-300)":"var(--amber-300)"};">${o(u.key)}</span>
        <span style="font-family: var(--ff-mono); font-size: 11px; color: ${f?"var(--red-400)":"var(--text-muted)"}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${o(u.display)}</span>
        <div>${m}</div>
        <div style="display: flex; gap: 6px; justify-content: flex-end;">
          ${u.is_unconfigured_requirement?`
            <button class="btn btn-primary" style="padding: 2px 8px; font-size: 11px;" onclick="window.app.quickVaultEnv('${o(u.server)}', '${o(u.key)}')">Configure in Keychain</button>
          `:f?`
            <button class="btn btn-primary" style="padding: 2px 8px; font-size: 11px;" onclick="window.app.quickVaultEnv('${o(u.server)}', '${o(u.key)}')">Re-add Key</button>
            <button class="btn btn-ghost" style="padding: 2px 8px; font-size: 11px; color: var(--red-400);" onclick="window.app.removeSecretFromConfig('${o(u.server)}', '${o(u.key)}')">Remove from Config</button>
          `:!u.is_vault?`
            <button class="btn btn-primary" style="padding: 2px 8px; font-size: 11px;" onclick="window.app.quickVaultEnv('${o(u.server)}', '${o(u.key)}')">Move to Keychain</button>
          `:`
            <button class="btn btn-ghost" style="padding: 2px 8px; font-size: 11px; color: var(--red-400);" onclick="window.app.deleteVaultSecret('${o(u.key)}', '${o(u.server)}')">Delete Key</button>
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
        <div class="stat-value" style="color: var(--cyan-400);">${n}</div>
        <div class="stat-sub">Across all configured MCP servers</div>
      </div>
      <div class="bento-card col-4">
        <div class="stat-label">Secured via Vault / Keychain</div>
        <div class="stat-value" style="color: var(--green-400);">${i}</div>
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
  `}function vt(e,t){if(!e.editable)return e.address;return`Auto-Restart: ${t?.resilience?.autoRestart!==!1?"ENABLED":"DISABLED"}`}class Ge{activeTemplateCategory="all";activeTemplateFilter="";selectedTemplate=null;pendingClientId=null;taskGate=new J;approvalGate=new J;configGate=new J;undoGate=new J;savingTrustPolicy=!1;backgroundRefreshDepth=0;pendingBackgroundRender=!1;async init(){let e=window.location.port?`:${window.location.port}`:"",t=document.getElementById("daemon-port-label");if(t)t.textContent=`Daemon ${e}`;await this.refreshData(),this.initSSE(),this.bindUndoFeedActions(),this.bindApprovalActions(),this.bindBackgroundRenderFlush(),this.render(),p.subscribe(()=>{if(this.backgroundRefreshDepth>0&&this.isEditingMainForm()){this.pendingBackgroundRender=!0;return}this.pendingBackgroundRender=!1,this.render()}),window.setInterval(()=>{if(p.getState().activeTab==="undo")this.render()},1000)}readAuthState(){return{trustAdmin:b.hasTrustToken(),approvalOperator:b.hasApprovalToken()}}isEditingMainForm(){let e=document.getElementById("app-main"),t=document.activeElement;if(!e||!(t instanceof HTMLElement)||!e.contains(t))return!1;return t.matches('input, textarea, select, [contenteditable="true"]')}bindBackgroundRenderFlush(){document.getElementById("app-main")?.addEventListener("focusout",()=>{if(!this.pendingBackgroundRender)return;queueMicrotask(()=>{if(this.pendingBackgroundRender&&!this.isEditingMainForm())this.pendingBackgroundRender=!1,this.render()})})}async runBackgroundRefresh(e){this.backgroundRefreshDepth++;try{await e()}finally{this.backgroundRefreshDepth--}}auditSearchTimeout=null;bindUndoFeedActions(){let e=document.getElementById("app-main");if(!e)return;e.addEventListener("click",(t)=>{let r=t.target;if(!(r instanceof Element))return;let s=r.closest("[data-undo-action], [data-playground-action]");if(!s||!e.contains(s))return;if(s.dataset.playgroundAction==="test-undo"&&s.dataset.undoAlias){this.testUndoContract(s.dataset.undoAlias);return}let a=s.dataset.undoAction,n=s.dataset.undoTarget;if(a==="previous"||a==="next"){let i=p.getState();if(!i.undoLoading)this.refreshUndo(Math.max(0,i.undoOffset+(a==="next"?50:-50)))}else if(a==="refresh")this.refreshUndo();else if(a==="cancel-task"&&n)this.cancelHeldTask(n);else if(a==="rollback"&&n)this.rollbackWorkItem(n);else if(a==="execute"&&n)this.executeUndo(n)})}bindApprovalActions(){let e=document.getElementById("app-main");e?.addEventListener("submit",(t)=>{if(!(t.target instanceof HTMLFormElement)||t.target.id!=="approval-auth-form")return;t.preventDefault();let r=t.target.querySelector("#approval-operator-token");if(r?.value.trim())this.configGate.invalidate(),b.setApprovalToken(r.value.trim()),r.value="",p.setState({auth:this.readAuthState(),approvals:[],tasks:[],approvalError:null,taskError:null}),this.refreshData();else Promise.all([this.refreshApprovals(),this.refreshTasks()])}),e?.addEventListener("click",(t)=>{if(!(t.target instanceof Element))return;let r=t.target.closest("[data-approval-target]"),s=r?.dataset.approvalTarget;if(!s)return;if(r.dataset.approvalChoice==="approve")this.submitApproval(s);if(r.dataset.approvalChoice==="reject")this.promptReject(s)})}async refreshData(){try{let e=p.getState(),t=this.configGate.current(),r=e.auditFilters,s=e.activeProfile||void 0,[a,n,i,l,c,g,u,m,f]=await Promise.all([b.getConfig(),b.listCapabilities(s),b.listResources(s),b.listPrompts(s),b.getCatalogEvents(),b.listAuditEvents({server_id:r.serverId!=="all"?r.serverId:void 0,event_type:r.eventType!=="all"?r.eventType:void 0,status:r.status!=="all"?r.status:void 0,search:r.search.trim()?r.search.trim():void 0,limit:r.limit,offset:r.offset}),b.getAuditStats(),b.getClients().catch(()=>({ok:!1,clients:[]})),b.getSecrets().catch(()=>({ok:!1,secrets:[],keychain_service:"warmplane"})),this.refreshApprovals(),this.refreshTasks()]);if(!this.configGate.isCurrent(t)||e.activeProfile!==p.getState().activeProfile)return;let d=p.getState(),v={};if(m&&m.ok&&Array.isArray(m.clients))v.clients=m.clients;if(f&&f.ok&&Array.isArray(f.secrets))v.secrets=f.secrets;if(a.ok)v.configState=ue(a.config),v.configPath=a.config_path,v.config=a.config,v.serverStatuses=a.server_statuses||{},v.circuitBreakers=a.circuit_breakers||[],v.metrics={totalCatalogRequests:a.metrics?.total_catalog_requests||0,totalEtagHits:a.metrics?.total_etag_hits||0,totalToolCalls:a.metrics?.total_tool_calls||0,totalToolDurationUs:a.metrics?.total_tool_duration_us||0};else v.configState=ge(H(a,"Configuration could not be loaded."));if(n&&Array.isArray(n.capabilities)){let x=d.selectedCapabilityId,y=n.capabilities.some((w)=>w.id===x);v.capabilities=n.capabilities,v.capabilitiesHiddenByPolicy=n.hidden_by_policy||0,v.selectedCapabilityId=y?x:n.capabilities.length>0?n.capabilities[0].id:null}if(i&&Array.isArray(i.resources)){let x=d.selectedResourceId,y=i.resources.some((w)=>w.uri===x||w.id===x);v.resources=i.resources,v.resourcesHiddenByPolicy=i.hidden_by_policy||0,v.selectedResourceId=y?x:i.resources.length>0?i.resources[0].uri||i.resources[0].id||null:null}if(l&&Array.isArray(l.prompts)){let x=d.selectedPromptId,y=l.prompts.some((w)=>w.name===x||w.id===x);v.prompts=l.prompts,v.promptsHiddenByPolicy=l.hidden_by_policy||0,v.selectedPromptId=y?x:l.prompts.length>0?l.prompts[0].name||l.prompts[0].id||null:null}if(c&&Array.isArray(c.events))v.catalogEvents=c.events;if(g&&Array.isArray(g.events))v.auditEvents=g.events,v.auditTotal=g.total??g.events.length;if(u&&u.ok)v.auditStats=u;p.setState(v),await this.refreshUndo()}catch(e){console.error("Failed to fetch daemon state:",e)}}async refreshAuditEvents(){try{let t=p.getState().auditFilters,[r,s]=await Promise.all([b.listAuditEvents({server_id:t.serverId!=="all"?t.serverId:void 0,event_type:t.eventType!=="all"?t.eventType:void 0,status:t.status!=="all"?t.status:void 0,search:t.search.trim()?t.search.trim():void 0,limit:t.limit,offset:t.offset}),b.getAuditStats()]);if(r&&Array.isArray(r.events))p.setState({auditEvents:r.events,auditTotal:r.total??r.events.length});if(s&&s.ok)p.setState({auditStats:s})}catch(e){console.error("Failed to refresh audit events:",e)}}handleAuditSearchInput(e){let r={...p.getState().auditFilters,search:e,offset:0};p.setState({auditFilters:r}),clearTimeout(this.auditSearchTimeout),this.auditSearchTimeout=setTimeout(()=>{this.refreshAuditEvents()},250)}handleAuditStatusFilter(e){let t=p.getState();p.setState({auditFilters:{...t.auditFilters,status:e,offset:0}}),this.refreshAuditEvents()}handleAuditEventTypeFilter(e){let t=p.getState();p.setState({auditFilters:{...t.auditFilters,eventType:e,offset:0}}),this.refreshAuditEvents()}handleAuditServerFilter(e){let t=p.getState();p.setState({auditFilters:{...t.auditFilters,serverId:e,offset:0}}),this.refreshAuditEvents()}handleAuditPageSize(e){let t=parseInt(e,10)||25,r=p.getState();p.setState({auditFilters:{...r.auditFilters,limit:t,offset:0}}),this.refreshAuditEvents()}clearAuditFilters(){let e=p.getState();p.setState({auditFilters:{search:"",status:"all",eventType:"all",serverId:"all",limit:e.auditFilters.limit||25,offset:0}}),this.refreshAuditEvents()}auditPrevPage(){let e=p.getState(),{limit:t,offset:r}=e.auditFilters,s=Math.max(0,r-t);if(s!==r)p.setState({auditFilters:{...e.auditFilters,offset:s}}),this.refreshAuditEvents()}auditNextPage(){let e=p.getState(),{limit:t,offset:r}=e.auditFilters,s=e.auditTotal;if(r+t<s)p.setState({auditFilters:{...e.auditFilters,offset:r+t}}),this.refreshAuditEvents()}auditGoToPage(e){let t=p.getState(),{limit:r}=t.auditFilters,s=Math.max(0,(e-1)*r);p.setState({auditFilters:{...t.auditFilters,offset:s}}),this.refreshAuditEvents()}selectAuditEvent(e){if(!e){p.setState({auditSelectedEvent:null});return}let r=p.getState().auditEvents.find((s)=>s.id===e)||null;p.setState({auditSelectedEvent:r})}async verifyAuditChain(){try{let e=await b.verifyAuditChain();if(e&&e.report)p.setState({auditVerification:e.report})}catch(e){console.error("Failed to verify audit chain:",e)}}async refreshCollection(e,t,r){try{let s=t(await e());if(s)p.setState(s)}catch(s){console.error(r,s)}}async refreshApprovals(){let e=this.approvalGate.next(),t="Could not load approval tickets.",r=await b.listApprovals().catch(()=>({ok:!1,approvals:[],error:"Could not load approval tickets."}));if(this.approvalGate.isCurrent(e))p.setState({approvals:r.approvals??[],approvalError:r.ok?null:H(r,"Could not load approval tickets.")})}openTrustAccess(){this.closeModals();let e=document.getElementById("modal-trust-access"),t=document.querySelector("#trust-access-token"),r=document.querySelector("#trust-disconnect"),s=document.getElementById("trust-access-status");if(r)r.hidden=!b.hasTrustToken();if(s)s.textContent=b.hasTrustToken()?"Connected for this tab.":"Use a trust administrator credential to load and edit protected configuration.";if(t)t.value="";e?.classList.add("active"),t?.focus()}async connectTrustAdministrator(e){e.preventDefault();let t=e.currentTarget,r=t.querySelector("#trust-access-token"),s=t.querySelector("#trust-access-status"),a=t.querySelector("button[type=submit]"),n=r.value.trim();if(!n||a.disabled)return;a.disabled=!0,r.readOnly=!0,s.textContent="Checking administrator access…";try{let i=await b.listToolPins(n);if(i.error){s.textContent=i.error;return}r.value="",await this.setTrustAccess(n)}catch{s.textContent="Could not verify administrator access. Check the daemon connection."}finally{a.disabled=!1,r.readOnly=!1}}async disconnectTrustAdministrator(){await this.setTrustAccess("")}async setTrustAccess(e){this.configGate.invalidate(),b.setTrustToken(e),document.getElementById("tool-pins-panel")?.remove(),p.setState({auth:this.readAuthState(),config:{mcpServers:{}},configState:Y(),tasks:[],approvals:[]}),this.closeModals(),await this.refreshData()}initSSE(){try{p.setState({sseStatus:"connecting"});let e=new EventSource("/v1/resources/updates");e.onopen=()=>{if(p.getState().sseStatus!=="open")this.runBackgroundRefresh(async()=>{p.setState({sseStatus:"open"})})},e.onmessage=()=>{this.runBackgroundRefresh(async()=>{p.addEventLog("SSE","/v1/resources/updates","UPDATED","0.1ms"),await this.refreshData()})},e.addEventListener("action_capsule",()=>{this.runBackgroundRefresh(async()=>{await Promise.all([this.refreshUndo(),this.refreshTasks()])})}),e.addEventListener("error",()=>{this.runBackgroundRefresh(async()=>{if(p.setState({sseStatus:"degraded"}),p.getState().activeTab==="undo")await this.refreshUndo()})})}catch{p.setState({sseStatus:"degraded"}),console.warn("SSE connection unavailable")}}async refreshUndo(e=p.getState().undoOffset){let t=this.undoGate.next(),r=e!==p.getState().undoOffset;p.setState({undoLoading:!0,undoOffset:e,...r?{undoEntries:[]}:{}});try{let s=await b.listUndo(e,50);if(!this.undoGate.isCurrent(t))return;if(s.ok&&s.result&&e>0&&e>=s.result.total){if(e=Math.max(0,Math.floor((s.result.total-1)/50)*50),s=await b.listUndo(e,50),!this.undoGate.isCurrent(t))return}if(s.ok&&s.result&&Array.isArray(s.result.entries))p.setState({undoEntries:s.result.entries,undoOffset:e,undoTotal:s.result.total,undoLoading:!1,undoError:null});else p.setState({undoLoading:!1,undoError:s.error?.message||s.error?.code||"Undo entries could not be loaded."})}catch(s){if(this.undoGate.isCurrent(t))p.setState({undoLoading:!1,undoError:s?.message||"Undo entries could not be loaded."})}}async executeUndo(e){if(!confirm("Run the configured inverse for this action?"))return;let t=await b.executeUndo(e);if(!t.ok)alert(`Undo failed: ${t.error?.message||t.error?.code||"Request failed"}`);await this.refreshUndo()}async rollbackWorkItem(e){if(!confirm("Run configured inverses for this work item in reverse order?"))return;let t=await b.rollbackWorkItem(e);if(!t.ok)alert(`Rollback incomplete: ${t.error?.message||t.error?.code||"One or more inverses failed"}`);await this.refreshUndo()}async cancelHeldTask(e){if(!confirm("Cancel this send before it is released?"))return;let t=await b.cancelTask(e,"Cancelled from Action Feed",p.getState().activeProfile??void 0);if(!t.ok)alert(`Cancellation failed: ${t.error?.message||t.error?.code||"Request failed"}`);await this.refreshTasks()}async testUndoContract(e){if(!confirm(`Run the configured forward and inverse cycle on the test server for '${e}'?`))return;let t=await b.testUndoContract(e),r=t.result;if(t.ok&&r?.observationally_equivalent)alert(`Undo contract passed on ${r.test_server}. The observed state matches its snapshot.`);else alert(`Undo contract failed: ${r?.error_code||t.error?.message||"state did not return to its snapshot"}`)}switchTab(e){p.setState({activeTab:e}),this.refreshData()}render(){let e=p.getState(),t=document.getElementById("app-main");if(!t)return;let r=document.getElementById("trust-access-button");if(r)r.textContent=e.auth.trustAdmin?"Trust access · Connected":"Trust access";let s=(e.tasks||[]).filter((g)=>g.status==="input_required").length,a=(e.approvals||[]).filter((g)=>g.status==="pending").length,n=Math.max(s,a),i=document.getElementById("nav-approvals-badge");if(i)i.textContent=n>0?`${n}`:"",i.style.display=n>0?"inline-block":"none";document.querySelectorAll(".nav-item").forEach((g)=>{if(g.getAttribute("data-tab")===e.activeTab)g.classList.add("active");else g.classList.remove("active")});let l=document.getElementById("top-title"),c={overview:"Overview",servers:"Servers",playground:"Playground",tasks:"Tasks & Approvals",undo:"Action Feed & Undo",audit:"Audit Trail",policy:"Policy & Redaction",secrets:"Secrets & Keychain",aliases:"Aliases",profiles:"Profiles"};if(l)l.textContent=c[e.activeTab]||"Warmplane";switch(this.renderTopProfileSelector(),e.activeTab){case"overview":t.innerHTML=ke();break;case"servers":t.innerHTML=Ee();break;case"playground":t.innerHTML=Te();break;case"tasks":t.innerHTML=Ie(e);break;case"undo":t.innerHTML=Re(e);break;case"audit":t.innerHTML=Pe();break;case"policy":this.renderPolicyView(t);break;case"secrets":t.innerHTML=Ve();break;case"aliases":this.renderAliasStudio(t);break;case"profiles":t.innerHTML=Ke();break}}toggleClientsCollapse(){let e=p.getState().clientsCollapsed;p.setState({clientsCollapsed:!e})}async saveNewVaultSecret(){let e=document.getElementById("vault-new-key"),t=document.getElementById("vault-new-val"),r=document.getElementById("vault-new-service"),s=e?.value.trim(),a=t?.value.trim(),n=r?.value.trim()||"warmplane";if(!s||!a){alert("Key and secret value are required");return}try{let i=await b.saveSecret(s,a,n);if(i.ok){if(alert(`Secret '${s}' saved securely into OS Keychain!
Reference: ${i.uri}`),e)e.value="";if(t)t.value="";await this.refreshData()}else alert(`Failed to save secret: ${i.error}`)}catch(i){alert(`Error saving secret: ${i.message}`)}}async deleteVaultSecret(e,t){let r=t?`Are you sure you want to remove secret '${e}' from OS Keychain and server '${t}'?`:`Are you sure you want to remove secret '${e}' from OS Keychain?`;if(!confirm(r))return;try{let s=await b.deleteSecret(e);if(s.ok||s.error?.includes("not found")){if(t){let i=(p.getState().config.mcpServers||{})[t];if(i&&i.env&&i.env[e]){let l={...i.env};delete l[e];let c={...i,env:l};await b.upsertServer(t,c)}}await this.refreshData()}else alert(`Failed to delete secret: ${s.error}`)}catch(s){alert(`Error deleting secret: ${s.message}`)}}async removeSecretFromConfig(e,t){if(!confirm(`Remove environment variable '${t}' from '${e}' configuration?`))return;try{let a=(p.getState().config.mcpServers||{})[e];if(a&&a.env&&a.env[t]){let n={...a.env};delete n[t];let i={...a,env:n},l=await b.upsertServer(e,i);if(l.ok)await this.refreshData();else alert(`Failed to update server config: ${l.error}`)}}catch(r){alert(`Error removing secret from config: ${r.message}`)}}async quickVaultEnv(e,t){let r=prompt(`Enter secret value to store in OS Keychain for ${e}.${t}:`);if(!r)return;try{let s=await b.saveSecret(t,r,"warmplane");if(!s.ok){alert(`Failed to save to Keychain: ${s.error}`);return}let i=(p.getState().config.mcpServers||{})[e];if(i){let l={...i.env||{},[t]:`keychain://warmplane/${t}`},c={...i,env:l},g=await b.upsertServer(e,c);if(g.ok)await this.refreshData(),alert(`Successfully configured ${e}.${t} in OS Keychain!`);else alert(`Failed to update server config: ${g.error}`)}}catch(s){alert(`Error during migration: ${s.message}`)}}async refreshTasks(){let e=this.taskGate.next(),t=p.getState().activeProfile??void 0,r="Could not load tasks for this profile.",s=await b.listTasks(t).catch(()=>({ok:!1,tasks:[],error:"Could not load tasks for this profile."}));if(this.taskGate.isCurrent(e))p.setState({tasks:s.tasks??[],taskError:s.ok?null:H(s,"Could not load tasks for this profile.")})}filterTasksByStatus(e){p.setState({taskFilterStatus:e})}togglePlaygroundAsyncTask(e){p.setState({playgroundAsyncTask:e})}async submitTaskInputResponses(e){let r=p.getState().tasks.find((n)=>n.taskId===e)?.inputRequests||{},s=Object.keys(r),a={};if(s.length>0)for(let n of s){let i=r[n];if(i&&i.type==="approval_review"){let l=this.readTaskApproval(e,n);if(!l)return;a[n]=l}else{let l=document.getElementById(`task-input-${e}-${n}`);if(l){let c=l.value.trim();try{a[n]=JSON.parse(c)}catch{a[n]=c}}}}else{let n=document.getElementById(`task-raw-input-${e}`);if(n&&n.value.trim())try{Object.assign(a,JSON.parse(n.value.trim()))}catch{alert("Invalid JSON in raw input responses");return}}try{let n=await b.updateTask(e,a,p.getState().activeProfile??void 0);if(n.ok)await Promise.all([this.refreshTasks(),this.refreshApprovals()]);else alert(`Task update failed: ${n.error?.message||n.error||"Unknown error"}`)}catch(n){alert(`Error updating task: ${n.message}`)}}readTaskApproval(e,t){let r=document.getElementById(`task-input-${e}-${t}-decision`),s=document.getElementById(`task-input-${e}-${t}`);if(!r?.value){alert("Choose whether to approve or reject this invocation."),r?.focus();return}let a=r.value==="true",n=void 0;if(a&&s&&s.value.trim())try{n=JSON.parse(s.value.trim())}catch{alert("Invalid JSON in parameters editor");return}return{approved:a,modified_args:n,reason:a?void 0:"Operator rejected execution via Tasks review"}}async promptCancelTask(e){let t=prompt("Reason for cancelling task:");if(t===null)return;try{let r=await b.cancelTask(e,t||void 0,p.getState().activeProfile??void 0);if(r.ok)await this.refreshTasks();else alert(`Task cancellation failed: ${r.error?.message||r.error||"Unknown error"}`)}catch(r){alert(`Error cancelling task: ${r.message}`)}}async openTaskInspectorModal(e){this.closeModals();let t=document.getElementById("modal-task-inspector");if(!t)return;let r=document.getElementById("modal-task-title"),s=document.getElementById("modal-task-body"),a=document.getElementById("modal-task-footer");if(r)r.textContent=`Task Inspector: ${e}`;if(s)s.innerHTML=`
        <div style="padding: 30px; text-align: center; color: var(--text-dim); font-family: var(--ff-mono); font-size: 12px;">
          ⏳ Fetching task execution record...
        </div>
      `;t.classList.add("active");try{let n=await b.getTask(e,p.getState().activeProfile??void 0);if(!n.ok||!n.task){if(s)s.innerHTML=`
            <div style="background: rgba(248, 113, 113, 0.12); border: 1px solid rgba(248, 113, 113, 0.3); border-radius: var(--radius-sm); padding: 16px; color: var(--red-400);">
              <div style="font-weight: 700; margin-bottom: 6px;">Failed to load task snapshot</div>
              <div style="font-family: var(--ff-mono); font-size: 11.5px;">${o(n.error?.message||"Task not found in runtime registry")}</div>
            </div>
          `;return}let i=n.task,l=i.progress!==void 0?Math.round(i.progress*100):i.status==="completed"?100:i.status==="working"?50:0,c=Math.floor(Date.now()/1000),g=i.expiresAtEpochSecs?Math.max(0,i.expiresAtEpochSecs-c):i.ttlSeconds||300,u=i.status==="completed"||i.status==="cancelled"||i.status==="failed",m=i.status==="completed"?"var(--green-400)":i.status==="working"?"var(--cyan-400)":i.status==="input_required"?"var(--amber-300)":i.status==="cancelled"?"var(--text-muted)":"var(--red-400)",f=i.status==="completed"?"rgba(52, 211, 153, 0.15)":i.status==="working"?"rgba(56, 189, 248, 0.15)":i.status==="input_required"?"rgba(245, 158, 11, 0.18)":i.status==="cancelled"?"rgba(148, 163, 184, 0.15)":"rgba(248, 113, 113, 0.15)",d=!!i.error,v=i.result!==void 0&&i.result!==null,x=i.inputRequests&&Object.keys(i.inputRequests).length>0;if(s)s.innerHTML=`
          <!-- Status Banner & Top Metrics -->
          <div style="display: flex; justify-content: space-between; align-items: center; background: var(--surface-card); border: 1px solid var(--border); border-radius: var(--radius-md); padding: 12px 16px; margin-bottom: 14px;">
            <div>
              <div style="display: flex; align-items: center; gap: 8px;">
                <span class="brand-badge" style="background: ${f}; color: ${m}; border-color: ${m}; font-size: 11px;">
                  ${o(i.status.toUpperCase())}
                </span>
                <span style="font-family: var(--ff-mono); font-size: 13px; font-weight: 700; color: var(--text-main);">
                  ${o(i.capabilityId||"Tool Execution")}
                </span>
                ${i.serverId?`<span style="font-size: 11px; color: var(--text-dim);">via <code style="color: var(--cyan-400);">${o(i.serverId)}</code></span>`:""}
              </div>
              <div style="font-family: var(--ff-mono); font-size: 11px; color: var(--text-dim); margin-top: 4px;">
                Task ID: <span style="color: var(--text-muted);">${o(i.taskId)}</span>
              </div>
            </div>
            <div style="text-align: right; font-family: var(--ff-mono); font-size: 11px;">
              <div style="color: var(--text-dim);">Created: <span style="color: var(--text-muted);">${i.createdAtEpochSecs?new Date(i.createdAtEpochSecs*1000).toLocaleString():i.createdAt?new Date(i.createdAt).toLocaleString():"—"}</span></div>
              ${!u?`<div style="color: var(--amber-400); margin-top: 2px;">TTL: ${g}s remaining</div>`:""}
            </div>
          </div>

          <!-- Progress Bar -->
          <div style="margin-bottom: 16px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px; font-family: var(--ff-mono); font-size: 11px;">
              <span style="color: var(--text-muted); text-transform: uppercase; font-weight: 600;">Execution Progress</span>
              <span style="color: ${m}; font-weight: 700;">${l}% ${i.total?`(step ${Math.round((i.progress||0)*i.total)} of ${i.total})`:""}</span>
            </div>
            <div style="height: 8px; background: var(--surface-card); border-radius: 4px; overflow: hidden; border: 1px solid var(--border);">
              <div style="height: 100%; width: ${l}%; background: ${m}; transition: width 0.3s;"></div>
            </div>
          </div>

          <!-- Caller Context Envelope -->
          ${i.context?`
            <div style="background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 8px 12px; font-family: var(--ff-mono); font-size: 11px; display: flex; flex-wrap: wrap; gap: 16px; margin-bottom: 14px; color: var(--text-muted);">
              ${i.context.actor_id?`<div><span style="color: var(--text-dim);">Actor:</span> <span style="color: var(--cyan-400);">${o(i.context.actor_id)}</span></div>`:""}
              ${i.context.operation_id?`<div><span style="color: var(--text-dim);">Operation:</span> <span style="color: var(--text-main);">${o(i.context.operation_id)}</span></div>`:""}
              ${i.context.grant_id?`<div><span style="color: var(--text-dim);">Grant:</span> <span style="color: var(--text-main);">${o(i.context.grant_id)}</span></div>`:""}
            </div>
          `:""}

          <!-- Diagnostic / Error Message -->
          ${d?`
            <div style="background: rgba(248, 113, 113, 0.1); border: 1px solid rgba(248, 113, 113, 0.3); border-radius: var(--radius-sm); padding: 12px; margin-bottom: 14px;">
              <div style="font-size: 11px; font-weight: 700; color: var(--red-400); text-transform: uppercase; margin-bottom: 6px;">
                Failure / Cancellation Trace
              </div>
              <pre style="font-family: var(--ff-mono); font-size: 11.5px; color: var(--red-300); white-space: pre-wrap; word-break: break-word; margin: 0;">${o(typeof i.error==="string"?i.error:JSON.stringify(i.error,null,2))}</pre>
            </div>
          `:""}

          <!-- Input Requests (if awaiting input) -->
          ${x?`
            <div style="margin-bottom: 14px;">
              <div style="font-size: 11px; font-weight: 700; color: var(--amber-400); text-transform: uppercase; margin-bottom: 6px;">
                Pending Input Requests
              </div>
              <pre style="background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 12px; font-family: var(--ff-mono); font-size: 11.5px; color: var(--amber-300); white-space: pre-wrap; word-break: break-word; max-height: 180px; overflow-y: auto; margin: 0;">${o(JSON.stringify(i.inputRequests,null,2))}</pre>
            </div>
          `:""}

          <!-- Result Payload -->
          <div style="margin-bottom: 8px;">
            <div style="font-size: 11px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; margin-bottom: 6px;">
              ${v?"Output Result Payload":"State Details"}
            </div>
            <pre style="background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 12px; font-family: var(--ff-mono); font-size: 11.5px; color: var(--text-main); white-space: pre-wrap; word-break: break-word; max-height: 220px; overflow-y: auto; margin: 0;">${o(v?JSON.stringify(i.result,null,2):i.status==="working"?"Task execution is currently in-flight in background worker pool.":"No output payload recorded.")}</pre>
          </div>
        `;if(a)a.innerHTML=`
          <div>
            ${!u?`
              <button class="btn btn-danger" style="font-size: 11.5px;" onclick="window.app.promptCancelTask('${o(i.taskId)}'); window.app.closeModals();">
                ⛔ Cancel Task
              </button>
            `:`
              <span style="font-family: var(--ff-mono); font-size: 11px; color: var(--text-dim);">Task is terminal (${o(i.status)})</span>
            `}
          </div>
          <div style="display: flex; gap: 8px;">
            <button class="btn btn-ghost" style="font-size: 11.5px;" onclick="navigator.clipboard.writeText('${o(i.taskId)}'); alert('Task ID copied to clipboard');">
              Copy Task ID
            </button>
            <button class="btn btn-ghost" style="font-size: 11.5px;" onclick="window.app.closeModals()">
              Close
            </button>
          </div>
        `}catch(n){if(s)s.innerHTML=`
          <div style="color: var(--red-400); font-family: var(--ff-mono); font-size: 11.5px;">
            Failed to inspect task: ${o(n.message)}
          </div>
        `}}async submitApproval(e){let t=document.getElementById(`appr-args-${e}`),r=void 0;if(t&&t.value.trim())try{r=JSON.parse(t.value.trim())}catch{alert("Invalid JSON in arguments editor");return}let s=await b.approveTicket(e,r);if(s.ok)await this.refreshApprovals(),await this.refreshTasks();else alert(`Approval failed: ${s.error?.message||"Unknown error"}`)}async promptReject(e){let t=prompt("Reason for rejection (will be returned to the calling agent):");if(t===null)return;let r=await b.rejectTicket(e,t);if(r.ok)await this.refreshApprovals(),await this.refreshTasks();else alert(`Rejection failed: ${r.error?.message||"Unknown error"}`)}setPlaygroundMode(e){p.setState({playgroundMode:e})}selectCapability(e){p.setState({selectedCapabilityId:e});let t=p.getState().capabilities.find((s)=>s.id===e),r=document.getElementById("pg-args-input");if(t){let s=X(t.input_schema,!1),a=JSON.stringify(s,null,2);if(r)r.value=a;let n={...p.getState().playgroundArgs||{}};n[e]=a,p.getState().playgroundArgs=n}}selectResource(e){p.setState({selectedResourceId:e})}selectPrompt(e){p.setState({selectedPromptId:e})}filterCatalog(e,t,r,s,a){let n=e.toLowerCase().trim(),i=t.filter((c)=>[c.id,c.name,c[r],c.server].some((g)=>g&&g.toLowerCase().includes(n))),l=document.getElementById(s);if(l)l.innerHTML=a(i)}filterResources(e){let t=p.getState();this.filterCatalog(e,t.resources||[],"uri","pg-res-list",(r)=>ae(r,t.selectedResourceId,`No resources match "${e}"`))}filterPrompts(e){let t=p.getState();this.filterCatalog(e,t.prompts||[],"description","pg-prompt-list",(r)=>ie(r,t.selectedPromptId,`No prompts match "${e}"`))}updatePlaygroundArgs(e){let t=p.getState(),r=t.selectedCapabilityId||(t.capabilities[0]?t.capabilities[0].id:null);if(!r)return;let s={...t.playgroundArgs||{}};s[r]=e,t.playgroundArgs=s}fillPlaygroundSampleArgs(e=!1){let t=p.getState(),r=t.selectedCapabilityId||(t.capabilities[0]?t.capabilities[0].id:null),s=t.capabilities.find((l)=>l.id===r),a=document.getElementById("pg-args-input");if(!a)return;if(!s||!s.input_schema){if(a.value="{}",r){let l={...t.playgroundArgs||{}};l[r]="{}",t.playgroundArgs=l}return}let n=X(s.input_schema,e),i=JSON.stringify(n,null,2);if(a.value=i,r){let l={...t.playgroundArgs||{}};l[r]=i,t.playgroundArgs=l}}formatPlaygroundArgs(){let e=p.getState(),t=e.selectedCapabilityId||(e.capabilities[0]?e.capabilities[0].id:null),r=document.getElementById("pg-args-input");if(r)try{let s=JSON.parse(r.value||"{}"),a=JSON.stringify(s,null,2);if(r.value=a,t){let n={...e.playgroundArgs||{}};n[t]=a,e.playgroundArgs=n}}catch(s){alert(`Cannot format JSON: ${s.message}`)}}insertPlaygroundArgKey(e,t,r){let s=p.getState(),a=s.selectedCapabilityId||(s.capabilities[0]?s.capabilities[0].id:null),n=document.getElementById("pg-args-input");if(n){let i={};try{i=JSON.parse(n.value||"{}")}catch{i={}}if(i[e]===void 0)if(r!==null&&r!==void 0)i[e]=r;else switch(t){case"string":i[e]=`sample_${e}`;break;case"number":case"integer":i[e]=0;break;case"boolean":i[e]=!0;break;case"array":i[e]=[];break;case"object":i[e]={};break;default:i[e]=`sample_${e}`}let l=JSON.stringify(i,null,2);if(n.value=l,a){let c={...s.playgroundArgs||{}};c[a]=l,s.playgroundArgs=c}}}fillBatchStepSampleArgs(e){let t=p.getState(),r=[...t.batchSteps||[]],s=r[e];if(!s||!s.capability_id)return;let a=t.capabilities.find((c)=>c.id===s.capability_id);if(!a||!a.input_schema)return;let n=a.input_schema.properties||{},i={};for(let[c,g]of Object.entries(n))if(g.default!==void 0)i[c]=g.default;else if(Array.isArray(g.enum)&&g.enum.length>0)i[c]=g.enum[0];else switch(g.type||"string"){case"string":i[c]=`sample_${c}`;break;case"number":case"integer":i[c]=0;break;case"boolean":i[c]=!0;break;case"array":i[c]=[];break;case"object":i[c]={};break;default:i[c]=`sample_${c}`}let l=JSON.stringify(i,null,2);r[e]={...r[e],argsJson:l},p.setState({batchSteps:r})}filterCapabilities(e){let t=e.toLowerCase().trim(),s=p.getState().capabilities.filter((n)=>n.id.toLowerCase().includes(t)||n.summary&&n.summary.toLowerCase().includes(t)||n.server&&n.server.toLowerCase().includes(t)),a=document.getElementById("pg-cap-list");if(a)if(s.length===0)a.innerHTML=`
          <div style="padding: 24px 16px; text-align: center; color: var(--text-dim); font-size: 11.5px;">
            No capabilities match "${o(e)}"
          </div>
        `;else a.innerHTML=s.map((n)=>`
          <div class="cap-item ${n.id===p.getState().selectedCapabilityId?"active":""}" onclick="window.app.selectCapability('${o(n.id)}')">
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <span style="font-weight: 600; color: var(--text-main); font-family: var(--ff-mono); font-size: 12px;">${o(n.id)}</span>
              <span style="font-size: 10px; color: var(--green-400);">${o(n.mode||"read")}</span>
            </div>
            <div style="font-size: 11px; color: var(--text-dim); margin-top: 2px;">server: ${o(n.server||"local")}</div>
          </div>
        `).join("")}async executePlaygroundTool(){let e=p.getState(),t=e.selectedCapabilityId||(e.capabilities[0]?e.capabilities[0].id:null);if(!t)return;let r=document.getElementById("pg-args-input")?.value||"{}",s=document.getElementById("pg-context-input")?.value||void 0,a=document.getElementById("pg-jsonpath-input")?.value.trim()||void 0,n=document.getElementById("pg-limit-lines-input")?.value.trim()||void 0,i=document.getElementById("pg-truncate-bytes-input")?.value.trim()||void 0,l={};try{l=JSON.parse(r)}catch{alert("Invalid arguments JSON object");return}if(a)l._jsonpath=a;if(n&&!isNaN(Number(n)))l._limit_lines=Number(n);if(i&&!isNaN(Number(i)))l._truncate_bytes=Number(i);let c=`op-${Date.now()}`;p.setState({isExecuting:!0,activeRequestId:c});let g=e.activeProfile||void 0,u=e.playgroundAsyncTask||!1;try{let m=await b.callCapability({capability_id:t,args:l,request_id:c,async_task:u?!0:void 0,context:{operation_id:s||c}},g);if(p.setState({isExecuting:!1,activeRequestId:null,executionResult:{status:m.status,durationMs:m.durationMs,data:m.data}}),m.status===202||m.data?.resultType==="task")this.refreshTasks();p.addEventLog("POST",`/v1/tools/call → ${t}`,m.status===200?"200 OK":`HTTP ${m.status}`,`${m.durationMs.toFixed(1)}ms`),b.getConfig().then((f)=>{if(f.ok&&f.circuit_breakers)p.setState({circuitBreakers:f.circuit_breakers})})}catch(m){p.setState({isExecuting:!1,activeRequestId:null,executionResult:{status:500,durationMs:0,data:{error:m.toString()}}})}}async cancelActiveOperation(){let t=p.getState().activeRequestId;if(t)try{await b.cancelOperation(t)}catch(r){console.warn("Failed to send cancel signal:",r)}p.setState({isExecuting:!1,activeRequestId:null,executionResult:{status:499,durationMs:0,data:{ok:!1,error:{code:"CANCELLED",message:"Operation cancelled by operator"}}}})}openBatchModal(){let e=p.getState(),t=e.batchSteps;if(!t||t.length===0)t=[{id:"step_1",capability_id:e.selectedCapabilityId||(e.capabilities[0]?e.capabilities[0].id:""),argsJson:"{}",continue_on_error:!1},{id:"step_2",capability_id:"",argsJson:"{}",continue_on_error:!0}],p.setState({batchSteps:t});p.setState({isBatchModalOpen:!0})}closeBatchModal(){p.setState({isBatchModalOpen:!1})}addBatchStep(){let t=[...p.getState().batchSteps||[]],r=t.length+1;t.push({id:`step_${r}`,capability_id:"",argsJson:"{}",continue_on_error:!1}),p.setState({batchSteps:t})}removeBatchStep(e){let r=[...p.getState().batchSteps||[]];if(r.length<=1){alert("Pipeline must contain at least one execution step.");return}r.splice(e,1);let s=r.map((a,n)=>({...a,id:`step_${n+1}`}));p.setState({batchSteps:s})}updateBatchStepCapability(e,t){this.updateBatchStep(e,{capability_id:t})}updateBatchStepContinueOnError(e,t){this.updateBatchStep(e,{continue_on_error:t})}updateBatchStep(e,t){let r=[...p.getState().batchSteps];if(r[e])r[e]={...r[e],...t},p.setState({batchSteps:r})}updateBatchStepArgs(e,t){let r=p.getState(),s=[...r.batchSteps||[]];if(s[e])s[e]={...s[e],argsJson:t},r.batchSteps[e].argsJson=t}appendBatchVariable(e,t){let s=[...p.getState().batchSteps||[]],a=document.getElementById(`batch-step-args-${e}`);if(a){let n=a.value,i=a.selectionStart||n.length,l=a.selectionEnd||n.length,c=n.substring(0,i)+t+n.substring(l);if(a.value=c,s[e])s[e]={...s[e],argsJson:c},p.setState({batchSteps:s})}}async executeBatchPipeline(){let e=p.getState(),t=e.batchSteps||[],r=[];for(let a=0;a<t.length;a++){let n=t[a];if(!n.capability_id){alert(`Please select a capability for Step ${a+1}`);return}let i={};try{i=JSON.parse(n.argsJson||"{}")}catch{alert(`Invalid JSON in Step ${a+1} arguments`);return}r.push({id:n.id||`step_${a+1}`,capability_id:n.capability_id,args:i,continue_on_error:n.continue_on_error})}p.setState({isBatchModalOpen:!1});let s=e.activeProfile||void 0;try{let a=await b.batchCallCapabilities(r,s);p.setState({executionResult:{status:a.status,durationMs:a.durationMs,data:a.data}}),p.addEventLog("POST",`/v1/tools/batch_call (${t.length} steps)`,a.status===200?"200 OK":`HTTP ${a.status}`,`${a.durationMs.toFixed(1)}ms`)}catch(a){p.setState({executionResult:{status:500,durationMs:0,data:{error:a.toString()}}})}}async executeCatalogRequest(e,t,r){try{let s=await r();p.setState({[e]:s}),p.addEventLog("POST",t,s.status===200?"200 OK":`HTTP ${s.status}`,`${s.durationMs.toFixed(1)}ms`)}catch(s){p.setState({[e]:{status:500,durationMs:0,data:{error:s.toString()}}})}}async executeReadResource(){let e=p.getState(),t=e.selectedResourceId||(e.resources[0]?e.resources[0].id:null);if(!t)return;let r=document.getElementById("pg-res-jsonpath-input")?.value.trim()||void 0,s=document.getElementById("pg-res-lines-input")?.value.trim()||void 0,a=document.getElementById("pg-res-bytes-input")?.value.trim()||void 0,n={resource_id:t};if(r)n._jsonpath=r;if(s&&!isNaN(Number(s)))n._limit_lines=Number(s);if(a&&!isNaN(Number(a)))n._truncate_bytes=Number(a);let i=e.activeProfile||void 0;await this.executeCatalogRequest("resourceReadResult",`/v1/resources/read → ${t}`,()=>b.readResource({resource_id:t,input_responses:n},i))}async executeGetPrompt(){let e=p.getState(),t=e.selectedPromptId||(e.prompts[0]?e.prompts[0].id:null);if(!t)return;let r=document.querySelectorAll(".prompt-arg-input"),s={};r.forEach((n)=>{let i=n,l=i.getAttribute("data-arg-name");if(l&&i.value.trim())s[l]=i.value.trim()});let a=e.activeProfile||void 0;await this.executeCatalogRequest("promptGetResult",`/v1/prompts/get → ${t}`,()=>b.getPrompt({prompt_id:t,arguments:s},a))}toggleBatchPlayground(){let e=document.getElementById("pg-args-input");if(!e)return;let t=[{id:"step_1",capability_id:"sqlite.read_query",args:{query:"SELECT * FROM users LIMIT 2"}},{id:"step_2",capability_id:"github.issues.search",args:{query:"label:bug"},continue_on_error:!0}];e.value=JSON.stringify(t,null,2)}async submitPolicyRule(e){let t=e==="allow"?"policy-new-allow":e==="deny"?"policy-new-deny":e==="redact"?"policy-new-redact":"policy-new-requireApproval",r=document.getElementById(t);if(!r)return;let s=r.value.trim();if(!s)return;await this.addPolicyRule(e,s),r.value=""}async addPolicyRule(e,t){let r=(t||"").trim();if(r)await this.mutatePolicyRules(e,(s)=>s.includes(r)?s:[...s,r],!0)}async removePolicyRule(e,t){await this.mutatePolicyRules(e,(r)=>(r.splice(t,1),r),!1)}async mutatePolicyRules(e,t,r){let s=p.getState(),a=s.activeProfile,n=a?s.config.profiles?.[a]:void 0,i=(n?n.policy:s.config.policy)||{},l={allow:[...i.allow||[]],deny:[...i.deny||[]],redact:[...i.redact_keys||i.redactKeys||[]],requireApproval:[...i.require_approval||i.requireApproval||[]]};l[e]=t(l[e]);let c={...i,allow:l.allow,deny:l.deny,redactKeys:l.redact,requireApproval:l.requireApproval},g=n&&a?await b.upsertProfile(a,n.servers,n.description,c):await b.savePolicy({...c,redact_keys:l.redact,require_approval:l.requireApproval});if(!g.ok)alert(`Failed to ${r?n?"save profile policy rule":"save policy rule":n?"update profile policy":"update policy"}: ${g.error||"Unknown error"}`);await this.refreshData()}renderPolicyView(e){let t=e.querySelector("#tool-pins-panel"),r=[...e.querySelectorAll("form[data-policy-key]")],s=document.activeElement;e.innerHTML=Le();for(let n of r){let i=document.getElementById(n.id);if(i&&i.dataset.policyKey===n.dataset.policyKey){if(i.replaceWith(n),s instanceof HTMLElement&&n.contains(s))s.focus({preventScroll:!0})}}let a=e.querySelector("#tool-pins-panel");if(a&&t)a.replaceWith(t);else if(a)ze(a)}async saveResultSanitization(e){await this.saveTrustPolicy(e,(t,r)=>({...t,resultSanitization:we(r)}))}async saveWebhookConfig(e){await this.saveTrustPolicy(e,(t,r,s)=>({...t,webhook:Se(r,t.webhook,s)}))}async saveTrustPolicy(e,t){if(e.preventDefault(),this.savingTrustPolicy)return;let r=e.currentTarget,s=r.querySelector("[role=status]"),a=r.querySelector("button[type=submit]"),n=new FormData(r),i=this.configGate.current();this.savingTrustPolicy=!0,a.disabled=!0,s.textContent="Saving…";try{let l=await b.getConfig();if(!this.configGate.isCurrent(i))return;if(!l.ok)throw Error(H(l,"Configuration could not be loaded."));let c=t(l.config.policy??{},n,l.config.rbac?.enabled===!0),g=await b.savePolicy(c);if(!g.ok)throw Error(H(g,"Settings could not be saved."));r.remove(),await this.refreshData();let u=document.getElementById(r.id)?.querySelector("[role=status]");if(u)u.textContent="Settings saved."}catch(l){s.textContent=l instanceof Error?l.message:"Settings could not be saved."}finally{this.savingTrustPolicy=!1,a.disabled=!1}}async testWebhook(){let e=document.querySelector("#chatops-settings-form [role=status]");if(!e)return;e.textContent="Sending a test event to the saved destination…";let t=await b.testWebhook().catch(()=>({ok:!1,error:"Could not reach Warmplane."}));e.textContent=t.ok?"Test event sent.":H(t,"Test event could not be sent.")}testPolicySandbox(e){let t=document.getElementById("policy-test-verdict");if(!t)return;let r=e.trim();if(!r){t.textContent="ENTER ID",t.style.color="var(--text-dim)";return}let s=p.getState(),a=s.activeProfile,n=a?s.config.profiles?.[a]:void 0,i=s.config.policy||{},l=n?.policy,c=i.deny||[],g=l?.deny||[],u=Array.from(new Set([...c,...g])),m=i.require_approval||i.requireApproval||[],f=l?.require_approval||l?.requireApproval||[],d=Array.from(new Set([...m,...f])),v=l&&l.allow&&l.allow.length>0?l.allow:i.allow||[],x=(y,w)=>{if(y==="*")return!0;if(y.endsWith("*"))return w.startsWith(y.slice(0,-1));return y===w};if(u.some((y)=>x(y,r))){t.textContent="DENIED (Strict Block)",t.style.color="var(--red-400)";return}if(v.length>0&&!v.some((y)=>x(y,r))){t.textContent="DENIED (Not in Allow List)",t.style.color="var(--red-400)";return}if(d.some((y)=>x(y,r))){t.textContent="REQUIRE APPROVAL (HITL Gate)",t.style.color="var(--amber-400)";return}t.textContent="ALLOWED",t.style.color="var(--green-400)"}async deleteServer(e){let t=p.getState().activeProfile,r=t?`Permanently delete server '${e}' globally from warmplane configuration? (This will also unbind it from profile '${t}')`:`Are you sure you want to permanently remove server '${e}' from configuration?`;if(!confirm(r))return;try{let s=await b.deleteServer(e);if(s.ok)await this.refreshData();else alert(`Failed to remove server '${e}': ${s.error||"Unknown error"}`)}catch(s){alert(`Error removing server '${e}': ${s.message}`)}}async restartServer(e){try{let t=await b.restartServer(e);if(t.ok)await this.refreshData();else alert(`Failed to restart server '${e}': ${t.error||"Unknown error"}`)}catch(t){alert(`Error restarting server '${e}': ${t.message}`)}}openServerDiagnosticsModal(e){this.closeModals();let t=p.getState(),r=t.config.mcpServers?.[e],s=t.serverStatuses?.[e],a=se(r,s),n=(t.circuitBreakers||[]).find((g)=>g.server_id===e),i=document.getElementById("modal-server-diagnostics");if(!i)return;let l=document.getElementById("modal-diag-title"),c=document.getElementById("modal-diag-body");if(l)l.textContent=`Live Diagnostics: ${e}`;if(c){let g=s?.status==="degraded",u=g?"var(--amber-400)":s?.status==="connected"?"var(--green-400)":"var(--red-400)",m=s?.error||"No active crash or error reported. Server is healthy.",f=K(e,r?.command,r?.args),d=r?.env||{},v=Object.keys(d),y=(f?.envFields||[]).filter((k)=>k.required).filter((k)=>!v.includes(k.key)),w="";if(f||v.length>0){let k=(f?.envFields||[]).map((h)=>{let C=d[h.key]!==void 0,_='<span class="brand-badge" style="color: var(--green-400); border-color: rgba(52, 211, 153, 0.3);">Configured</span>';if(!C&&h.required)_='<span class="brand-badge" style="color: var(--red-400); border-color: rgba(248, 113, 113, 0.4); background: rgba(248, 113, 113, 0.1);">Required / Missing</span>';else if(!C)_='<span class="brand-badge" style="color: var(--text-dim); border-color: var(--border);">Optional / Not Set</span>';return`
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 6px 10px; background: var(--surface); border-radius: var(--radius-xs); margin-bottom: 6px; font-size: 11.5px;">
              <div>
                <span style="font-family: var(--ff-mono); font-weight: 700; color: ${!C&&h.required?"var(--amber-300)":"var(--text-main)"};">${o(h.key)}</span>
                ${h.label?`<span style="font-size: 10.5px; color: var(--text-dim); margin-left: 6px;">(${o(h.label)})</span>`:""}
              </div>
              <div style="display: flex; align-items: center; gap: 8px;">
                ${_}
                ${!C?`
                  <button class="btn btn-primary" style="padding: 2px 8px; font-size: 10.5px;" onclick="window.app.quickVaultEnv('${o(e)}', '${o(h.key)}')">Configure in Keychain</button>
                `:""}
              </div>
            </div>
          `}).join(""),A=(f?.envFields||[]).map((h)=>h.key),T=Object.entries(d).filter(([h])=>!A.includes(h)).map(([h,E])=>`
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 6px 10px; background: var(--surface); border-radius: var(--radius-xs); margin-bottom: 6px; font-size: 11.5px;">
              <span style="font-family: var(--ff-mono); font-weight: 700; color: var(--text-main);">${o(h)}</span>
              <span class="brand-badge" style="color: var(--green-400); border-color: rgba(52, 211, 153, 0.3);">Custom Configured</span>
            </div>
          `).join("");w=`
          <div style="background: rgba(0,0,0,0.2); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 12px; margin-bottom: 14px;">
            <div style="font-size: 11px; font-weight: 700; color: ${y.length>0?"var(--amber-400)":"var(--text-main)"}; text-transform: uppercase; margin-bottom: 8px; display: flex; justify-content: space-between; align-items: center;">
              <span>Environment Variables &amp; Secrets</span>
              ${y.length>0?`<span style="color: var(--red-400); font-size: 10.5px;">${y.length} required key(s) missing</span>`:""}
            </div>
            ${k}
            ${T}
          </div>
        `}c.innerHTML=`
        <div style="display: flex; gap: 10px; align-items: center; margin-bottom: 16px;">
          <span style="width: 10px; height: 10px; border-radius: 50%; background: ${u};"></span>
          <span style="font-weight: 700; font-size: 14px; color: var(--text-main);">Current Status: <span style="color: ${u}; text-transform: uppercase;">${o(s?.status||"unknown")}</span></span>
          ${a.protocolBadge}
          ${y.length>0?'<span class="brand-badge" style="color: var(--red-400); border-color: rgba(248, 113, 113, 0.4); background: rgba(248, 113, 113, 0.1);">Missing Required Keys</span>':""}
        </div>

        <div style="background: rgba(0,0,0,0.3); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 12px; margin-bottom: 14px;">
          <div style="font-size: 11px; font-weight: 700; color: var(--amber-400); text-transform: uppercase; margin-bottom: 6px;">
            Diagnostic Details / Failure Root Cause
          </div>
          <pre style="font-family: var(--ff-mono); font-size: 11.5px; color: ${g?"var(--red-300)":"var(--text-dim)"}; white-space: pre-wrap; word-break: break-word; margin: 0;">${o(m)}</pre>
        </div>

        ${w}

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 14px;">
          <div style="background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 10px;">
            <div style="font-size: 10.5px; color: var(--text-dim);">Circuit Breaker State</div>
            <div style="font-weight: 700; font-size: 13px; color: var(--text-main); margin-top: 2px;">
              ${n?`${n.state.toUpperCase()} (${n.consecutive_failures} failures)`:"CLOSED (Healthy)"}
            </div>
          </div>
          <div style="background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 10px;">
            <div style="font-size: 10.5px; color: var(--text-dim);">${a.diagnosticsLabel}</div>
            <div style="font-weight: 700; font-size: 13px; color: var(--text-main); margin-top: 2px;">
              ${vt(a,r)}
            </div>
          </div>
        </div>

        <div style="background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 10px; margin-bottom: 16px;">
          <div style="font-size: 10.5px; color: var(--text-dim); margin-bottom: 4px;">Configured Execution Target</div>
          <code style="font-family: var(--ff-mono); font-size: 11px; color: var(--cyan-400); display: block; word-break: break-all;">
            ${r?.command?`${o(r.command)} ${o((r.args||[]).join(" "))}`:o(r?.url||"")}
          </code>
        </div>

        <div style="display: flex; justify-content: flex-end; gap: 8px;">
          <button class="btn btn-primary" onclick="window.app.restartServer('${o(e)}'); window.app.closeModals();">Restart &amp; Probe Now</button>
          <button class="btn btn-ghost" onclick="window.app.closeModals()">Close</button>
        </div>
      `}i.classList.add("active")}openAddServerModal(){this.closeModals(),this.populateServerModal()}openEditServerModal(e){this.closeModals();let r=p.getState().config.mcpServers?.[e];if(!r){alert(`Server '${e}' not found in configuration.`);return}this.populateServerModal(e,r)}populateServerModal(e,t){let r=e!==void 0,s=document.querySelector("#modal-srv-require-tool-pins");if(s)s.checked=!!t?.requireToolPins;let a=document.getElementById("modal-srv-title"),n=document.getElementById("modal-srv-template-banner");if(a)a.textContent=r?`Edit Server '${e}'`:"Add Upstream MCP Server";if(n)n.style.display=r?"none":"flex";let i=document.getElementById("modal-srv-name");if(i)i.value=e||"",i.disabled=r;let l=!r||!!t?.command,c=r?t.resilience||p.getState().config.resilience:void 0,g={transport:l?"stdio":"http",command:r&&l?`${t.command} ${(t.args||[]).join(" ")}`.trim():"",url:t?.url||"",ft:String(c?.failureThreshold??3),cd:String(c?.cooldownMs??30000),autorestart:c?.autoRestart===!1?"false":"true",maxrestarts:String(c?.maxRestarts??5)};for(let[f,d]of Object.entries(g)){let v=document.getElementById(`modal-srv-${f}`);if(v)v.value=d}let u=document.getElementById("modal-group-cmd"),m=document.getElementById("modal-group-url");if(u)u.style.display=l?"block":"none";if(m)m.style.display=l?"none":"block";document.getElementById("modal-add-server")?.classList.add("active")}async submitAddServer(){let e=document.getElementById("modal-srv-name"),t=e?.value.trim(),r=document.getElementById("modal-srv-transport")?.value;if(!e||!t){alert("Server name is required");return}let s=p.getState();if(!ve(s.configState)){alert("Load the current configuration through Trust access before saving a server.");return}let a=e.disabled;if(!a&&s.config.mcpServers?.[t]){if(confirm(`Server '${t}' already exists. Open its settings?`))this.openEditServerModal(t);return}let n={requireToolPins:document.querySelector("#modal-srv-require-tool-pins")?.checked??!1};if(r==="stdio"){let l=document.getElementById("modal-srv-command")?.value.trim(),c=a?s.config.mcpServers?.[t]:void 0,g=c?.command?[c.command,...c.args??[]].join(" ").trim():"",u=c?.command&&l===g?[c.command,...c.args??[]]:l.split(/\s+/).filter(Boolean);if(u.length===0){alert("Command is required");return}n.command=u[0],n.args=u.slice(1)}else{let l=document.getElementById("modal-srv-url")?.value.trim();if(!l){alert("URL is required");return}n.url=l}n.resilience=this.readServerResilience("modal");let i=await b.upsertServer(t,n,a);if(i.ok)this.closeModals(),await this.refreshData();else alert(H(i,"Server settings could not be saved."))}openTemplateCatalog(){this.closeModals();let e=document.getElementById("modal-templates");if(e)e.classList.add("active");this.renderTemplateGrid()}setTemplateCategory(e){this.activeTemplateCategory=e,document.querySelectorAll(".tmpl-cat-btn").forEach((t)=>{if(t.getAttribute("data-category")===e)t.classList.add("active"),t.style.background="var(--surface-elevated)",t.style.color="var(--amber-400)";else t.classList.remove("active"),t.style.background="var(--surface-card)",t.style.color="var(--text-main)"}),this.renderTemplateGrid()}filterTemplates(e){this.activeTemplateFilter=e.toLowerCase().trim(),this.renderTemplateGrid()}renderTemplateGrid(){let e=document.getElementById("tmpl-grid");if(!e)return;let t=W.filter((a)=>{let n=this.activeTemplateCategory==="all"||a.category===this.activeTemplateCategory,i=!this.activeTemplateFilter||a.name.toLowerCase().includes(this.activeTemplateFilter)||a.id.toLowerCase().includes(this.activeTemplateFilter)||a.description.toLowerCase().includes(this.activeTemplateFilter)||a.command.toLowerCase().includes(this.activeTemplateFilter)||a.envFields.some((l)=>l.key.toLowerCase().includes(this.activeTemplateFilter));return n&&i});if(t.length===0){e.innerHTML=`
        <div style="grid-column: span 2; padding: 32px; text-align: center; color: var(--text-dim);">
          No matching MCP server templates found.
        </div>
      `;return}let s=p.getState().config.mcpServers||{};e.innerHTML=t.map((a)=>{let n=!!s[a.id],i=`${a.command} ${a.defaultArgs.join(" ")}`;return`
        <div class="bento-card" style="display: flex; flex-direction: column; justify-content: space-between; padding: 14px; background: var(--surface); border: 1px solid var(--border); min-width: 0; transition: transform 0.15s, border-color 0.15s;">
          <div>
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 6px;">
              <div style="display: flex; align-items: center; gap: 8px; min-width: 0;">
                <span style="font-weight: 700; font-size: 13.5px; color: var(--text-main); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${o(a.name)}</span>
                <span class="brand-badge" style="font-size: 9.5px; padding: 1px 6px; flex-shrink: 0;">${o(a.badge)}</span>
              </div>
              ${n?'<span style="font-size: 10px; color: var(--green-400); font-weight: 600; flex-shrink: 0;">CONNECTED</span>':""}
            </div>
            <div style="font-size: 11.5px; color: var(--text-muted); line-height: 1.4; margin-bottom: 8px;">
              ${o(a.description)}
            </div>
            <div style="font-family: var(--ff-mono); font-size: 10.5px; color: var(--text-dim); background: var(--surface-card); padding: 5px 8px; border-radius: var(--radius-sm); border: 1px solid var(--border-subtle); overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
              <code>${o(i)}</code>
            </div>
            ${a.envFields.length>0?`
              <div style="font-size: 10.5px; color: var(--amber-400); margin-top: 6px; display: flex; align-items: center; gap: 4px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                <span>Needs:</span>
                <code style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${a.envFields.map((l)=>o(l.key)).join(", ")}</code>
              </div>
            `:""}
          </div>

          <div style="display: flex; justify-content: flex-end; margin-top: 12px; gap: 6px;">
            <button class="btn btn-primary" style="font-size: 11.5px; padding: 4px 10px;" onclick="window.app.selectTemplate('${o(a.id)}')">
              ${n?"Configure Another":"Setup"}
            </button>
          </div>
        </div>
      `}).join("")}selectTemplate(e){let t=W.find((c)=>c.id===e);if(!t)return;this.selectedTemplate=t,this.closeModals();let r=document.getElementById("modal-configure-template");if(r)r.classList.add("active");let s=document.getElementById("cfg-tmpl-title"),a=document.getElementById("cfg-tmpl-desc"),n=document.getElementById("cfg-tmpl-form");if(s)s.textContent=`Configure ${t.name} Server`;if(a)a.textContent=t.description;let i=p.getState().config.mcpServers||{},l=t.id;if(i[l]){let c=2;while(i[`${t.id}-${c}`])c++;l=`${t.id}-${c}`}if(n){let c="";if(t.envFields.length>0)c=`
          <div style="margin-top: 14px; margin-bottom: 6px; font-weight: 700; font-size: 11px; text-transform: uppercase; color: var(--amber-400); letter-spacing: 0.5px;">
            Environment Variables &amp; API Keys
          </div>
          ${t.envFields.map((g)=>`
            <div class="form-group">
              <label class="form-label">${o(g.label)} ${g.required?'<span style="color: var(--red-400);">*</span>':"(Optional)"}</label>
              <input type="password" class="form-input tmpl-env-input" data-key="${o(g.key)}" placeholder="${o(g.placeholder||"")}">
              ${g.description?`<div style="font-size: 10.5px; color: var(--text-dim); margin-top: 3px;">${o(g.description)}</div>`:""}
            </div>
          `).join("")}
        `;n.innerHTML=`
        <div class="form-group">
          <label class="form-label">Server Identifier (Name)</label>
          <input type="text" class="form-input" id="cfg-srv-id" value="${o(l)}">
          <div style="font-size: 10.5px; color: var(--text-dim); margin-top: 3px;">Must be unique across all configured servers.</div>
        </div>
        <div class="form-group">
          <label class="form-label">Command Line Arguments</label>
          <input type="text" class="form-input" id="cfg-srv-args" value="${o(t.defaultArgs.join(" "))}" placeholder="${o(t.argsPlaceholder||"")}">
          <div style="font-size: 10.5px; color: var(--text-dim); margin-top: 3px;">Executable: <code>${o(t.command)}</code></div>
        </div>
        ${c}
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
      `}}async submitTemplateServer(){if(!this.selectedTemplate)return;let e=this.selectedTemplate,t=document.getElementById("cfg-srv-id")?.value.trim(),r=document.getElementById("cfg-srv-args")?.value.trim();if(!t){alert("Server identifier is required");return}let a=p.getState().config.mcpServers||{};if(a[t]){if(!confirm(`Server '${t}' already exists. Do you want to overwrite its configuration?`))return}let n=r?r.split(/\s+/).filter(Boolean):[],i={},l=document.querySelectorAll(".tmpl-env-input");for(let u of Array.from(l)){let m=u.getAttribute("data-key"),f=u.value.trim(),d=e.envFields.find((v)=>v.key===m);if(d?.required&&!f){alert(`Required field '${d.label}' is missing.`);return}if(m&&f)i[m]=f}let c={command:e.command,args:n,requireToolPins:a[t]?.requireToolPins};if(Object.keys(i).length>0)c.env=i;c.resilience=this.readServerResilience("cfg");let g=await b.upsertServer(t,c);if(g.ok)this.closeModals(),await this.refreshData();else alert(`Failed to save server: ${g.error}`)}readServerResilience(e){let t=(i)=>document.querySelector(`#${e}-srv-${i}`)?.value.trim(),r=t("ft"),s=t("cd"),a=t("autorestart"),n=t("maxrestarts");if(!r&&!s&&!a&&!n)return;return{failureThreshold:r?Number(r):3,cooldownMs:s?Number(s):30000,autoRestart:a!=="false",maxRestarts:n?Number(n):5}}async openImportModal(){this.closeModals();let e=document.getElementById("modal-import");if(e)e.classList.add("active");let t=document.getElementById("modal-eco-list");if(!t)return;t.innerHTML='<div style="color: var(--text-dim); padding: 12px; text-align: center;">Scanning IDE configs...</div>';try{let r=await b.getEcosystemSources();if(r.sources&&r.sources.length>0)t.innerHTML=r.sources.map((s)=>`
          <label style="display: flex; align-items: center; gap: 10px; background: var(--surface); padding: 10px 14px; border-radius: var(--radius-sm); border: 1px solid var(--border); cursor: pointer;">
            <input type="checkbox" class="eco-checkbox" value="${s.path}" checked>
            <div>
              <div style="font-weight: 600; color: var(--text-main);">${s.name}</div>
              <div style="font-size: 11px; color: var(--text-dim);">${s.server_count} servers (${s.servers.join(", ")})</div>
            </div>
          </label>
        `).join("");else t.innerHTML='<div style="color: var(--text-dim); padding: 12px; text-align: center;">No external MCP configuration files found on this system.</div>'}catch{t.innerHTML='<div style="color: var(--red-400); padding: 12px; text-align: center;">Failed to scan ecosystem sources.</div>'}}async submitImport(){let e=document.querySelectorAll(".eco-checkbox:checked");if(e.length===0){alert("No sources selected");return}for(let t of Array.from(e))await b.importConfig(t.value,!1);this.closeModals(),await this.refreshData()}async refreshClients(){await this.refreshCollection(()=>b.getClients(),(e)=>e.ok&&Array.isArray(e.clients)?{clients:e.clients}:null,"Failed to scan clients:")}setClientCategoryFilter(e){p.setState({clientFilterCategory:e})}setClientSearchQuery(e){p.setState({clientSearchQuery:e})}async attachClient(e,t){let r=t;if(!r){let s=document.getElementById(`client-prof-${e}`)||document.getElementById(`overview-client-prof-${e}`);if(s)r=s.value||void 0;else r=p.getState().activeProfile||void 0}this.openClientAttachModal(e,r)}openClientAttachModal(e,t){this.closeModals(),this.pendingClientId=e;let r=p.getState().config,s=r.mcpHttpServer,a=s?`http://${s.bind==="0.0.0.0"||s.bind==="::"?"127.0.0.1":s.bind||"127.0.0.1"}:${s.port||9191}/mcp`:"",n=document.getElementById("modal-client-title"),i=document.getElementById("modal-client-transport"),l=document.getElementById("modal-client-url"),c=document.getElementById("modal-client-profile"),g=document.getElementById("modal-client-profile-wrap");if(n)n.textContent=`Connect ${e}`;if(i)i.value="stdio";if(l)l.value=a;if(c){let u=Object.keys(r.profiles||{});if(c.innerHTML=`<option value="">All Tools (Default)</option>${u.map((m)=>`<option value="${o(m)}">Profile: ${o(m)}</option>`).join("")}`,c.value=t||"",g)g.style.display=u.length>0?"block":"none"}this.updateClientTransportForm(),document.getElementById("modal-client-attach")?.classList.add("active")}updateClientTransportForm(){let t=(document.getElementById("modal-client-transport")?.value||"stdio")==="http",r=document.getElementById("modal-client-http-group"),s=document.getElementById("modal-client-http-status"),a=!!p.getState().config.mcpHttpServer;if(r)r.style.display=t?"block":"none";if(s)s.textContent=a?"Uses the daemon Streamable HTTP endpoint. The daemon must already be running.":"HTTP is unavailable until mcpHttpServer is configured and the daemon is restarted.",s.style.color=a?"var(--text-dim)":"var(--amber-300)"}async submitClientAttach(){let e=this.pendingClientId;if(!e)return;let t=document.getElementById("modal-client-transport")?.value||"stdio",r=document.getElementById("modal-client-profile")?.value||void 0,s=document.getElementById("modal-client-url")?.value.trim()||void 0;if(t==="http"&&!p.getState().config.mcpHttpServer&&!s){alert("Configure mcpHttpServer and restart the daemon, or provide an explicit HTTP endpoint.");return}if(t==="http"&&!s){alert("Enter an HTTP endpoint URL.");return}let a=await b.attachClient(e,r,t,s);if(!a.ok)alert(`Failed to attach client: ${a.error||a.message||"Unknown error"}`);else this.pendingClientId=null,this.closeModals(),await this.refreshData()}async detachClient(e){if(!confirm("Disconnect Warmplane from this client?"))return;let t=await b.detachClient(e);if(!t.ok)alert(`Failed to detach client: ${t.error||t.message||"Unknown error"}`);else await this.refreshData()}aliasStudio;aliasListMarkup="";aliasSaving=!1;aliasTests=new Map;renderAliasStudio(e){if(!this.aliasStudio){let t=document.createElement("div");t.innerHTML=Ne();let r=t.querySelector("#alias-form");if(!r)return;Je(r),be(r,()=>this.readAliasFields(),async()=>{this.resetAliasForm(),await this.refreshData()}),r.addEventListener("submit",(s)=>{s.preventDefault(),this.createAlias()}),r.addEventListener("focusout",(s)=>this.validateAliasField(s)),r.addEventListener("input",(s)=>this.validateAliasField(s,!0)),r.addEventListener("change",(s)=>this.validateAliasField(s,!0)),t.addEventListener("click",(s)=>this.handleAliasRowAction(s)),this.aliasStudio=t}if(this.aliasStudio.parentElement!==e)e.replaceChildren(this.aliasStudio),this.aliasStudio.querySelectorAll('[role="combobox"]').forEach(q);this.refreshAliasList()}refreshAliasList(){let e=this.aliasStudio?.querySelector("#alias-list");if(!e)return;let t=Fe(this.aliasTests);if(t===this.aliasListMarkup&&e.hasChildNodes())return;this.aliasListMarkup=t;let r=document.activeElement,s=r instanceof HTMLButtonElement&&e.contains(r)?r.dataset:void 0;if(e.innerHTML=t,s)[...e.querySelectorAll("[data-alias-action]")].find((a)=>a.dataset.aliasAction===s.aliasAction&&a.dataset.aliasKind===s.aliasKind&&a.dataset.aliasName===s.aliasName)?.focus({preventScroll:!0})}handleAliasRowAction(e){if(!(e.target instanceof Element))return;let t=e.target.closest("[data-alias-action]");if(!t)return;let{aliasAction:r,aliasKind:s,aliasName:a}=t.dataset;if(a===void 0||s!=="tool"&&s!=="resource"&&s!=="prompt")return;if(r==="test")this.testSavedAlias(a);else if(!this.aliasSaving&&r==="edit")this.startEditAlias(s,a);else if(!this.aliasSaving&&r==="delete")this.deleteAlias(s,a)}async testSavedAlias(e){if(this.aliasTests.get(e)?.running)return;let t=ee("tool",e),r=typeof t==="object"?t.reversibility?.testTarget?.server:void 0;if(!r||!confirm(`Run the saved contract for "${e}" on test server "${r}"?`))return;let s=JSON.stringify(t);this.aliasTests.set(e,{savedAlias:s,running:!0,message:`Running on ${r}…`}),this.refreshAliasList();try{let{ok:a,result:n,error:i}=await b.testUndoContract(e),l=a&&n?.observationally_equivalent,c=l?`Passed on ${n.test_server}. The final state matched the snapshot.`:`Test failed. ${i?.message||n?.error_code||"The final state did not match the snapshot."}`;this.aliasTests.set(e,{savedAlias:s,running:!1,message:c,failed:!l})}catch{this.aliasTests.set(e,{savedAlias:s,running:!1,message:"Could not run the test. Check the connection and try again.",failed:!0})}this.refreshAliasList()}startEditAlias(e,t){let r=ee(e,t);if(r===void 0)return;let s=typeof r==="object"?r:void 0;this.resetAliasForm();let a=document.getElementById("alias-kind"),n=document.getElementById("alias-name"),i=document.getElementById("alias-target"),l=document.getElementById("alias-summary"),c=document.getElementById("alias-passthrough"),g=document.getElementById("alias-passthrough-container"),u=document.getElementById("alias-form-title"),m=document.getElementById("alias-save-btn");if(a)a.value=e;if(n)n.value=t;if(i)i.value=typeof r==="string"?r:r.target;if(l)l.value=s?.summary??"";if(c)c.checked=!!s?.passthrough;if(g)g.style.display=e==="tool"?"flex":"none";let f=document.getElementById("reversibility-editor");if(f)f.hidden=e!=="tool";if(this.loadReversibilityEditor(e==="tool"?s?.reversibility:void 0),this.showAliasFormError(""),u)u.textContent=`Edit alias ${t}`;if(m)m.textContent="Update";n?.focus(),n?.scrollIntoView({behavior:"smooth",block:"nearest"})}resetAliasForm(){if(this.aliasSaving)return;let e=document.getElementById("alias-kind"),t=document.getElementById("alias-name"),r=document.getElementById("alias-target"),s=document.getElementById("alias-summary"),a=document.getElementById("alias-passthrough"),n=document.getElementById("alias-passthrough-container"),i=document.getElementById("alias-form-title"),l=document.getElementById("alias-save-btn");if(e)e.value="tool";if(t)t.value="";if(r)r.value="";if(s)s.value="";if(a)a.checked=!1;if(n)n.style.display="flex";if(i)i.textContent="Create New Alias";if(l)l.textContent="Save";let c=document.getElementById("reversibility-editor");if(c)c.hidden=!1;this.loadReversibilityEditor(void 0),this.clearAliasFieldErrors(),document.querySelectorAll('#alias-form [role="combobox"]').forEach(q),this.showAliasFormError("")}updateAliasKind(e){let t=document.getElementById("alias-passthrough-container");if(t)t.style.display=e==="tool"?"flex":"none";let r=document.getElementById("reversibility-editor");if(r)r.hidden=e!=="tool";this.clearAliasFieldErrors(!0)}updateReversibilityEditor(){let e=document.getElementById("reversibility-class");if(!e)return;let t=e.dataset.previousClass||"",r=e.value;if(t!==r){if(t==="delayable"&&r!=="delayable")this.setInputValue("hold-window-secs","");if(t==="compensable"&&r!=="compensable")this.setInputValue("daily-limit","");if((t==="reversible"||t==="compensable")&&!(r==="reversible"||r==="compensable"))this.clearUndoContractFields();e.dataset.previousClass=r}document.querySelectorAll("[data-reversibility-class]").forEach((a)=>{let n=(a.dataset.reversibilityClass||"").split(" ");a.hidden=!n.includes(r)}),this.setOptionalSectionVisibility("pre-snapshot"),this.setOptionalSectionVisibility("pre-undo-check"),this.setOptionalSectionVisibility("test-target"),this.clearAliasFieldErrors(!0),this.refreshAliasDependencyError();let s=document.getElementById("reversibility-class-help");if(s){let a={"":"No reversibility contract is configured for this capability.",delayable:"Hold the forward call before dispatch so it can be cancelled.",reversible:"Capture prior state and register an inverse that restores it.",compensable:"Register a compensating action and limit its daily use.",irreversible:"Mark this capability as having no configured inverse."};s.textContent=a[r]||a[""]}}loadReversibilityEditor(e){let t=document.getElementById("reversibility-class");if(!t)return;t.value=e?.class||"",t.dataset.previousClass=t.value,this.setInputValue("hold-window-secs",e?.holdWindowSecs?.toString()||""),this.setInputValue("ttl-secs",e?.ttlSecs?.toString()||""),this.setInputValue("daily-limit",e?.dailyLimit?.toString()||""),this.setInputValue("inverse-capability",e?.inverse?.capability||""),this.setJsonInput("inverse-args",e?.inverse?.args),this.setCheckbox("pre-snapshot-enabled",!!e?.preSnapshot),this.setInputValue("pre-snapshot-capability",e?.preSnapshot?.capability||""),this.setJsonInput("pre-snapshot-args",e?.preSnapshot?.args),this.setInputValue("pre-snapshot-capture-json-path",e?.preSnapshot?.captureJsonPath||""),this.setCheckbox("pre-undo-check-enabled",!!e?.preUndoCheck),this.setInputValue("pre-undo-check-capability",e?.preUndoCheck?.capability||""),this.setJsonInput("pre-undo-check-args",e?.preUndoCheck?.args),this.setInputValue("pre-undo-check-capture-json-path",e?.preUndoCheck?.captureJsonPath||""),this.setCheckbox("test-target-enabled",!!e?.testTarget),this.setInputValue("test-target-server",e?.testTarget?.server||""),this.setJsonInput("test-target-args",e?.testTarget?.args),this.updateReversibilityEditor()}clearUndoContractFields(){["ttl-secs","inverse-capability","inverse-args","pre-snapshot-capability","pre-snapshot-args","pre-snapshot-capture-json-path","pre-undo-check-capability","pre-undo-check-args","pre-undo-check-capture-json-path","test-target-server","test-target-args"].forEach((e)=>this.setInputValue(e,"")),["pre-snapshot-enabled","pre-undo-check-enabled","test-target-enabled"].forEach((e)=>this.setCheckbox(e,!1))}setOptionalSectionVisibility(e){let t=document.getElementById(`${e}-enabled`),r=document.querySelector(`[data-optional-field="${e}"]`);if(r)r.hidden=!t?.checked}setInputValue(e,t){let r=document.getElementById(e);if(r)r.value=t}setCheckbox(e,t){let r=document.getElementById(e);if(r)r.checked=t}setJsonInput(e,t){this.setInputValue(e,t?JSON.stringify(t,null,2):"")}showAliasFormError(e){let t=this.aliasStudio?.querySelector("#alias-form-error");if(!t)return;t.textContent=e,t.hidden=!e}updateAliasFieldError(e,t){let r=`${e.id}-error`,s=e.closest(".capability-autocomplete")??(e.id==="test-target-enabled"?e.closest("label"):null)??e,a=s.nextElementSibling;if(!t){if(a?.id===r)a.remove();e.removeAttribute("aria-invalid"),this.setAliasErrorDescription(e,r,!1);return}if(a?.id!==r)a=document.createElement("span"),a.id=r,a.className="alias-field-error",s.after(a);a.textContent=t,e.setAttribute("aria-invalid","true"),this.setAliasErrorDescription(e,r,!0)}setAliasErrorDescription(e,t,r){let s=(e.getAttribute("aria-describedby")||"").split(/\s+/).filter((a)=>a&&a!==t);if(r)s.push(t);if(s.length)e.setAttribute("aria-describedby",s.join(" "));else e.removeAttribute("aria-describedby")}clearAliasFieldErrors(e=!1){this.aliasStudio?.querySelectorAll("#alias-form [aria-invalid]").forEach((t)=>{if(!e||t.closest("[hidden]"))this.updateAliasFieldError(t)})}validateAliasField(e,t=!1){let r=e.target;if(this.aliasSaving||!(r instanceof HTMLElement)||!r.id||r.closest("[hidden]"))return;if(t&&!r.hasAttribute("aria-invalid"))return;this.updateAliasFieldError(r,this.readAliasFields().errors.get(r.id))}refreshAliasDependencyError(){let e=document.getElementById("test-target-enabled");if(e?.hasAttribute("aria-invalid"))this.updateAliasFieldError(e,this.readAliasFields().errors.get(e.id))}readAliasFields(){let e=new Map,t=(d,v)=>{let x=document.getElementById(d)?.value.trim();if(!x)e.set(d,`${v} is required.`);return x||void 0};if(t("alias-name","Public alias"),t("alias-target","Canonical target"),document.getElementById("alias-kind").value!=="tool")return{contract:void 0,errors:e};let r=document.getElementById("reversibility-class")?.value||"";if(!r)return{contract:null,errors:e};let s=(d,v,x)=>{let y=document.getElementById(d),w=y?.value.trim()||"";if(y?.validity.badInput){e.set(d,`${v} must be a positive whole number.`);return}if(!w){if(x)e.set(d,`${v} is required.`);return}let k=Number(w);if(!Number.isSafeInteger(k)||k<1){e.set(d,`${v} must be a positive whole number.`);return}return k},a=(d,v)=>{let x=document.getElementById(d)?.value.trim()||"";if(!x){e.set(d,`${v} is required and must be a JSON object.`);return}try{let y=JSON.parse(x);if(!y||typeof y!=="object"||Array.isArray(y)){e.set(d,`${v} must be a JSON object.`);return}return y}catch{e.set(d,`${v} contains invalid JSON.`);return}};if(r==="delayable"){let d=s("hold-window-secs","Hold window",!1);return{contract:{class:r,holdWindowSecs:d},errors:e}}if(r==="irreversible")return{contract:{class:r},errors:e};let n=t("inverse-capability","Inverse capability"),i=a("inverse-args","Inverse arguments"),l=s("ttl-secs","Undo window",!1),c=r==="compensable"?s("daily-limit","Daily limit",!0):void 0,g={class:r,...l===void 0?{}:{ttlSecs:l},...c===void 0?{}:{dailyLimit:c},...n&&i?{inverse:{capability:n,args:i}}:{}},u=(d)=>{if(!document.getElementById(`${d}-enabled`)?.checked)return;let x=t(`${d}-capability`,d==="pre-snapshot"?"Snapshot capability":"Drift-check capability"),y=a(`${d}-args`,d==="pre-snapshot"?"Snapshot arguments":"Drift-check arguments"),w=document.getElementById(`${d}-capture-json-path`)?.value.trim()||void 0;return x&&y?{capability:x,args:y,...w?{captureJsonPath:w}:{}}:void 0},m=u("pre-snapshot"),f=u("pre-undo-check");if(m)g.preSnapshot=m;if(f)g.preUndoCheck=f;if(document.getElementById("test-target-enabled")?.checked){let d=t("test-target-server","Test server"),v=a("test-target-args","Test arguments");if(!document.getElementById("pre-snapshot-enabled").checked)e.set("test-target-enabled","Enable and configure a pre-call snapshot to test this contract.");if(d&&v)g.testTarget={server:d,args:v}}return{contract:g,errors:e}}async createAlias(){let e=document.getElementById("alias-form");if(!e||this.aliasSaving)return;let t=document.getElementById("alias-kind")?.value,r=document.getElementById("alias-name")?.value.trim(),s=document.getElementById("alias-target")?.value.trim(),a=document.getElementById("alias-summary")?.value.trim()||void 0,n=document.getElementById("alias-passthrough")?.checked||!1;this.showAliasFormError("");let{contract:i,errors:l}=this.readAliasFields();if(this.clearAliasFieldErrors(),l.size){let f=[...e.elements].filter((d)=>d instanceof HTMLElement&&l.has(d.id));f.forEach((d)=>this.updateAliasFieldError(d,l.get(d.id))),f[0]?.focus();return}if(t==="tool"&&n&&!/^[a-zA-Z0-9_-]{1,64}$/.test(r)){let f=r.replace(/[^a-zA-Z0-9_-]/g,"_").substring(0,64);if(!confirm(`MCP tool names must match ^[a-zA-Z0-9_-]{1,64}$.

'${r}' will be exported to MCP clients as '${f}'.

Do you want to proceed?`))return}let c=ee(t,r),g=typeof c==="object"?c.description:void 0,u=e.querySelector("#alias-save-btn"),m=u?.textContent??"Save";if(e.querySelectorAll('[role="combobox"]').forEach(q),this.aliasSaving=!0,e.inert=!0,e.setAttribute("aria-busy","true"),u)u.textContent="Saving…";try{let f=await b.updateAlias(t,r,s,a,g,n,i);if(!f.ok){this.showAliasFormError(f.error||"Alias configuration could not be saved.");return}}catch(f){this.showAliasFormError(f?.message||"Alias configuration could not be saved.");return}finally{if(this.aliasSaving=!1,e.inert=!1,e.removeAttribute("aria-busy"),u)u.textContent=m}if(e.isConnected)this.resetAliasForm();else this.aliasStudio=void 0;await this.refreshData()}async deleteAlias(e,t){try{let r=await b.updateAlias(e,t);if(!r.ok){this.showAliasFormError(r.error||"Alias could not be deleted.");return}await this.refreshData()}catch{this.showAliasFormError("Alias could not be deleted. Check the connection and try again.")}}async reloadFromDisk(){try{let e=await b.reloadConfig();if(e.ok){let t="Hot-reload completed successfully!";if(e.mounted&&e.mounted.length>0)t+=`
Mounted: ${e.mounted.join(", ")}`;if(e.unmounted&&e.unmounted.length>0)t+=`
Unmounted: ${e.unmounted.join(", ")}`;if(e.warnings&&e.warnings.length>0)t+=`
Warnings:
${e.warnings.join(`
`)}`;alert(t)}else alert(`Hot-reload failed: ${e.error||"Unknown error"}`)}catch(e){alert(`Error reaching daemon: ${e.message}`)}await this.refreshData()}renderTopProfileSelector(){let e=document.getElementById("top-profile-selector");if(!e)return;let t=p.getState(),r=t.config.profiles||{},s=Object.keys(r),a=t.activeProfile,n='<option value="">All Servers (Unrestricted)</option>';for(let i of s){let l=a===i?"selected":"";n+=`<option value="${o(i)}" ${l}>Profile: ${o(i)}</option>`}e.innerHTML=n}async setActiveProfile(e){p.setState({activeProfile:e||null,tasks:[],taskError:null}),await this.refreshData()}openAddProfileModal(){let e=document.getElementById("modal-prof-title");if(e)e.textContent="Create Profile";let t=document.getElementById("modal-prof-name"),r=document.getElementById("modal-prof-desc");if(t)t.value="",t.disabled=!1;if(r)r.value="";let s=document.getElementById("modal-prof-allow"),a=document.getElementById("modal-prof-deny"),n=document.getElementById("modal-prof-hitl"),i=document.getElementById("modal-prof-redact");if(s)s.value="";if(a)a.value="";if(n)n.value="";if(i)i.value="";this.renderProfileServerCheckboxes([]);let l=document.getElementById("modal-add-profile");if(l)l.classList.add("active")}openEditProfileModal(e){let r=p.getState().config.profiles?.[e];if(!r)return;let s=document.getElementById("modal-prof-title");if(s)s.textContent=`Edit Profile: ${e}`;let a=document.getElementById("modal-prof-name"),n=document.getElementById("modal-prof-desc");if(a)a.value=e,a.disabled=!0;if(n)n.value=r.description||"";let i=document.getElementById("modal-prof-allow"),l=document.getElementById("modal-prof-deny"),c=document.getElementById("modal-prof-hitl"),g=document.getElementById("modal-prof-redact"),u=r.policy;if(i)i.value=(u?.allow||[]).join(", ");if(l)l.value=(u?.deny||[]).join(", ");if(c)c.value=(u?.require_approval||u?.requireApproval||[]).join(", ");if(g)g.value=(u?.redact_keys||u?.redactKeys||[]).join(", ");this.renderProfileServerCheckboxes(r.servers||[]);let m=document.getElementById("modal-add-profile");if(m)m.classList.add("active")}renderProfileServerCheckboxes(e){let t=document.getElementById("modal-prof-servers-list");if(!t)return;let r=p.getState(),s=Object.keys(r.config.mcpServers||{});if(s.length===0){t.innerHTML='<div style="font-size: 11.5px; color: var(--text-dim);">No MCP servers configured yet. Add servers first.</div>';return}t.innerHTML=s.map((a)=>{let n=e.includes(a)?"checked":"";return`
        <label style="display: flex; align-items: center; gap: 8px; font-size: 12px; cursor: pointer; padding: 4px 6px; border-radius: var(--radius-sm); transition: background 0.15s;" onmouseover="this.style.background='var(--surface-hover)'" onmouseout="this.style.background='transparent'">
          <input type="checkbox" class="prof-server-checkbox" value="${o(a)}" ${n} style="accent-color: var(--amber-400);">
          <span style="font-family: var(--ff-mono); font-weight: 600; color: var(--text-main);">${o(a)}</span>
        </label>
      `}).join("")}async saveProfile(){let e=document.getElementById("modal-prof-name"),t=document.getElementById("modal-prof-desc"),r=e?.value.trim(),s=t?.value.trim();if(!r){alert("Please enter a profile name");return}let a=document.querySelectorAll(".prof-server-checkbox:checked"),n=[];if(a.forEach((y)=>{n.push(y.value)}),n.length===0){alert("Please select at least one server to include in this constellation");return}let i=(y)=>{if(!y)return[];return y.split(",").map((w)=>w.trim()).filter((w)=>w.length>0)},l=document.getElementById("modal-prof-allow"),c=document.getElementById("modal-prof-deny"),g=document.getElementById("modal-prof-hitl"),u=document.getElementById("modal-prof-redact"),m=i(l?.value),f=i(c?.value),d=i(g?.value),v=i(u?.value),x=void 0;if(m.length>0||f.length>0||d.length>0||v.length>0)x={allow:m,deny:f,requireApproval:d,redactKeys:v};try{let y=await b.upsertProfile(r,n,s||void 0,x);if(y.ok)this.closeModals(),await this.refreshData();else alert(`Failed to save profile: ${y.error||"Unknown error"}`)}catch(y){alert(`Error saving profile: ${y.message}`)}}async deleteProfile(e){if(!confirm(`Are you sure you want to delete profile '${e}'?`))return;try{let t=await b.deleteProfile(e);if(t.ok){if(p.getState().activeProfile===e)p.setState({activeProfile:null});await this.refreshData()}else alert(`Failed to delete profile: ${t.error||"Unknown error"}`)}catch(t){alert(`Error deleting profile: ${t.message}`)}}async toggleServerInProfile(e,t,r){let a=p.getState().config.profiles?.[e];if(!a)return;let n=[...a.servers||[]];if(r){if(!n.includes(t))n.push(t)}else if(n=n.filter((i)=>i!==t),n.length===0){alert("A profile must contain at least one server. To remove the profile, delete it in the Profiles tab.");return}try{let i=await b.upsertProfile(e,n,a.description,a.policy);if(i.ok)await this.refreshData();else alert(`Failed to update profile constellation: ${i.error||"Unknown error"}`)}catch(i){alert(`Error updating profile constellation: ${i.message}`)}}closeModals(){document.querySelectorAll(".modal-backdrop").forEach((e)=>e.classList.remove("active"))}}var We=new Ge;window.app=We;window.addEventListener("DOMContentLoaded",()=>We.init());

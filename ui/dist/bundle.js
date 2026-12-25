class ve{baseUrl;approvalToken="";trustToken="";constructor(e=""){this.baseUrl=e}setApprovalToken(e){this.approvalToken=e}setTrustToken(e){this.trustToken=e}hasTrustToken(){return!!this.trustToken}hasApprovalToken(){return!!this.approvalToken}headers(e,t=!1,r){let s=new Headers;if(e)s.set("Authorization",`Bearer ${e}`);if(t)s.set("Content-Type","application/json");if(r)s.set("X-Warmplane-Profile",r);return s}approvalHeaders(e=!1,t){return this.headers(this.approvalToken||this.trustToken,e,t)}async listToolPins(e=this.trustToken){return this.requestToolPins(e)}async approveToolPin(e){return this.requestToolPins(this.trustToken,e)}async requestToolPins(e,t){let r=await fetch(`${this.baseUrl}/v1/config/tool-pins${t?"/approve":""}`,{method:t?"POST":"GET",headers:this.headers(e,!!t),body:t?JSON.stringify(t):void 0}),s=await r.json();if(r.ok&&s.ok)return{pins:s.pins};return{error:L(s,"Could not load or approve tool definitions.")}}async getConfig(){return(await fetch(`${this.baseUrl}/v1/config`,{headers:this.headers(this.trustToken||this.approvalToken)})).json()}async listCapabilities(e){let t=this.approvalHeaders(!1,e);return(await fetch(`${this.baseUrl}/v1/capabilities`,{headers:t})).json()}async listResources(e){let t=this.approvalHeaders(!1,e);return(await fetch(`${this.baseUrl}/v1/resources`,{headers:t})).json()}async readResource(e,t){return this.timedPost("/v1/resources/read",e,t)}async timedPost(e,t,r){let s=performance.now(),a=this.approvalHeaders(!0,r),i=await fetch(`${this.baseUrl}${e}`,{method:"POST",headers:a,body:JSON.stringify(t)}),o=performance.now()-s,l=await i.json();return{status:i.status,durationMs:o,data:l}}async listPrompts(e){let t=this.approvalHeaders(!1,e);return(await fetch(`${this.baseUrl}/v1/prompts`,{headers:t})).json()}async getPrompt(e,t){return this.timedPost("/v1/prompts/get",e,t)}async getCatalogEvents(e){let t=e?`?after=${encodeURIComponent(e)}`:"";return(await fetch(`${this.baseUrl}/v1/catalog/events${t}`,{headers:this.approvalHeaders()})).json()}async callCapability(e,t){return this.timedPost("/v1/tools/call",e,t)}async batchCallCapabilities(e,t){return this.timedPost("/v1/tools/batch_call",{steps:e},t)}async cancelOperation(e){return(await fetch(`${this.baseUrl}/v1/operations/${encodeURIComponent(e)}/cancel`,{method:"POST"})).json()}async completeArgument(e){return(await fetch(`${this.baseUrl}/v1/completion/complete`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)})).json()}async upsertServer(e,t,r=!1){return(await fetch(`${this.baseUrl}/v1/config/servers`,{method:"POST",headers:this.headers(this.trustToken,!0),body:JSON.stringify({name:e,server:t,preserve_unedited:r})})).json()}async deleteServer(e){return(await fetch(`${this.baseUrl}/v1/config/servers/${encodeURIComponent(e)}`,{method:"DELETE",headers:this.headers(this.trustToken)})).json()}async restartServer(e){return(await fetch(`${this.baseUrl}/v1/config/servers/${encodeURIComponent(e)}/restart`,{method:"POST",headers:this.headers(this.trustToken)})).json()}async upsertProfile(e,t,r,s){return(await fetch(`${this.baseUrl}/v1/config/profiles`,{method:"POST",headers:this.headers(this.trustToken,!0),body:JSON.stringify({name:e,servers:t,description:r,policy:s})})).json()}async deleteProfile(e){return(await fetch(`${this.baseUrl}/v1/config/profiles/${encodeURIComponent(e)}`,{method:"DELETE",headers:this.headers(this.trustToken)})).json()}async getEcosystemSources(){return(await fetch(`${this.baseUrl}/v1/config/ecosystem`,{headers:this.headers(this.trustToken)})).json()}async importConfig(e,t=!1){return(await fetch(`${this.baseUrl}/v1/config/import`,{method:"POST",headers:this.headers(this.trustToken,!0),body:JSON.stringify({source_path:e,overwrite:t})})).json()}async savePolicy(e){let t={allow:e.allow||[],deny:e.deny||[],redactKeys:e.redact_keys||e.redactKeys||[],resultSanitization:e.resultSanitization,requireApproval:e.require_approval||e.requireApproval||[],approvalTimeoutSecs:e.approvalTimeoutSecs||e.approval_timeout_secs||300,holdWindowSecs:e.holdWindowSecs,webhook:e.webhook};return(await fetch(`${this.baseUrl}/v1/config/policy`,{method:"POST",headers:this.headers(this.trustToken,!0),body:JSON.stringify(t)})).json()}async listTasks(e){return(await fetch(`${this.baseUrl}/v1/tasks`,{headers:this.approvalHeaders(!1,e)})).json()}async listUndo(e=0,t=50){return(await fetch(`${this.baseUrl}/v1/undo?offset=${e}&limit=${t}`)).json()}async reversibility(e,t,r){return(await fetch(`${this.baseUrl}/v1/config/reversibility/${e}`,{method:"POST",headers:this.headers(this.trustToken,!0,r),body:JSON.stringify(t)})).json()}async testUndoContract(e){return(await fetch(`${this.baseUrl}/v1/undo/test`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({alias:e})})).json()}async executeUndo(e){return(await fetch(`${this.baseUrl}/v1/undo/${encodeURIComponent(e)}/execute`,{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"})).json()}async rollbackWorkItem(e){return(await fetch(`${this.baseUrl}/v1/undo/work-items/${encodeURIComponent(e)}/rollback`,{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"})).json()}async getTask(e,t){return(await fetch(`${this.baseUrl}/v1/tasks/${encodeURIComponent(e)}`,{headers:this.approvalHeaders(!1,t)})).json()}async updateTask(e,t,r){return(await fetch(`${this.baseUrl}/v1/tasks/${encodeURIComponent(e)}/update`,{method:"POST",headers:this.approvalHeaders(!0,r),body:JSON.stringify({inputResponses:t})})).json()}async cancelTask(e,t,r){return(await fetch(`${this.baseUrl}/v1/tasks/${encodeURIComponent(e)}/cancel`,{method:"POST",headers:this.approvalHeaders(!0,r),body:JSON.stringify({reason:t})})).json()}async listApprovals(){return(await fetch(`${this.baseUrl}/v1/approvals`,{headers:this.approvalHeaders()})).json()}async approveTicket(e,t){return(await fetch(`${this.baseUrl}/v1/approvals/${encodeURIComponent(e)}/approve`,{method:"POST",headers:this.approvalHeaders(!0),body:JSON.stringify({modified_args:t})})).json()}async rejectTicket(e,t){return(await fetch(`${this.baseUrl}/v1/approvals/${encodeURIComponent(e)}/reject`,{method:"POST",headers:this.approvalHeaders(!0),body:JSON.stringify({reason:t})})).json()}async updateAlias(e,t,r,s,a,i,o){return(await fetch(`${this.baseUrl}/v1/config/alias`,{method:"POST",headers:this.headers(this.trustToken,!0),body:JSON.stringify({kind:e,alias:t,target:r,summary:s,description:a,passthrough:i,reversibility:o})})).json()}async reloadConfig(){return(await fetch(`${this.baseUrl}/v1/config/reload`,{method:"POST",headers:this.headers(this.trustToken)})).json()}async listAuditEvents(e){let t=new URLSearchParams;if(e?.actor_id)t.set("actor_id",e.actor_id);if(e?.server_id&&e.server_id!=="all")t.set("server_id",e.server_id);if(e?.capability_id)t.set("capability_id",e.capability_id);if(e?.event_type&&e.event_type!=="all")t.set("event_type",e.event_type);if(e?.status&&e.status!=="all")t.set("status",e.status);if(e?.trace_id)t.set("trace_id",e.trace_id);if(e?.request_id)t.set("request_id",e.request_id);if(e?.search)t.set("search",e.search);if(e?.limit)t.set("limit",String(e.limit));if(e?.offset!==void 0)t.set("offset",String(e.offset));let r=t.toString();return(await fetch(`${this.baseUrl}/v1/audit/events${r?`?${r}`:""}`)).json()}getAuditExportUrl(e,t="csv"){let r=new URLSearchParams;if(r.set("format",t),e?.actor_id)r.set("actor_id",e.actor_id);if(e?.server_id&&e.server_id!=="all")r.set("server_id",e.server_id);if(e?.capability_id)r.set("capability_id",e.capability_id);if(e?.event_type&&e.event_type!=="all")r.set("event_type",e.event_type);if(e?.status&&e.status!=="all")r.set("status",e.status);if(e?.trace_id)r.set("trace_id",e.trace_id);if(e?.request_id)r.set("request_id",e.request_id);if(e?.search)r.set("search",e.search);return`${this.baseUrl}/v1/audit/export?${r.toString()}`}async verifyAuditChain(){return(await fetch(`${this.baseUrl}/v1/audit/verify`)).json()}async getAuditStats(){return(await fetch(`${this.baseUrl}/v1/audit/stats`)).json()}async getClients(){return(await fetch(`${this.baseUrl}/v1/clients`)).json()}async attachClient(e,t,r="stdio",s){return(await fetch(`${this.baseUrl}/v1/clients/${encodeURIComponent(e)}/attach`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({profile:t||void 0,transport:r,http_url:s||void 0})})).json()}async detachClient(e){return(await fetch(`${this.baseUrl}/v1/clients/${encodeURIComponent(e)}/detach`,{method:"POST",headers:{"Content-Type":"application/json"}})).json()}async testWebhook(e,t){return(await fetch(`${this.baseUrl}/v1/webhooks/test`,{method:"POST",headers:this.headers(this.trustToken,!0),body:JSON.stringify({url:e||void 0,format:t||void 0})})).json()}async getSecrets(){return(await fetch(`${this.baseUrl}/v1/secrets`)).json()}async saveSecret(e,t,r){return(await fetch(`${this.baseUrl}/v1/secrets`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({key:e,value:t,service:r})})).json()}async deleteSecret(e){return(await fetch(`${this.baseUrl}/v1/secrets/${encodeURIComponent(e)}`,{method:"DELETE"})).json()}}function L(e,t){return e.message||(typeof e.error==="string"?e.error:e.error?.message)||t}var b=new ve;function K(){return{status:"idle"}}function O(e){return e===void 0?{status:"loading"}:{status:"loading",data:e}}function V(e){return{status:"ready",data:e}}function j(e,t){return t===void 0?{status:"error",error:e}:{status:"error",error:e,data:t}}function fe(e){return e.status==="ready"}class R{epoch=0;next(){return++this.epoch}invalidate(){this.epoch++}current(){return this.epoch}isCurrent(e){return e===this.epoch}}class ye{state={configPath:"mcp_servers.json",config:{mcpServers:{}},configState:O(),auth:{trustAdmin:!1,approvalOperator:!1},sseStatus:"connecting",serverStatuses:{},circuitBreakers:[],clients:[],clientFilterCategory:"all",clientSearchQuery:"",secrets:[],clientsCollapsed:!1,capabilities:[],capabilitiesHiddenByPolicy:0,resources:[],resourcesHiddenByPolicy:0,prompts:[],promptsHiddenByPolicy:0,catalogEvents:[],tasks:[],taskError:null,undoEntries:[],undoError:null,undoOffset:0,undoTotal:0,undoLoading:!1,taskFilterStatus:"all",approvals:[],approvalError:null,auditEvents:[],auditTotal:0,auditFilters:{search:"",status:"all",eventType:"all",serverId:"all",limit:25,offset:0},auditStats:null,auditVerification:K(),selectedCapabilityId:null,selectedResourceId:null,selectedPromptId:null,playgroundMode:"tools",playgroundArgs:{},playgroundFilters:{tools:"",resources:"",prompts:""},playgroundAsyncTask:!1,toolExecution:{status:"idle",result:null},resourceExecution:{status:"idle",result:null},promptExecution:{status:"idle",result:null},busyActions:[],activeModal:{kind:"none"},batchSteps:[{id:"step_1",capability_id:"",argsJson:"{}",continue_on_error:!1},{id:"step_2",capability_id:"",argsJson:"{}",continue_on_error:!0}],activeTab:"overview",activeProfile:null,eventLogs:[],metrics:{totalCatalogRequests:0,totalEtagHits:0,totalToolCalls:0,totalToolDurationUs:0}};listeners=[];batchDepth=0;batchDirty=!1;getState(){return this.state}setState(e){if(this.state={...this.state,...e},this.batchDepth>0){this.batchDirty=!0;return}this.notify()}batch(e){this.batchDepth++;try{e()}finally{if(this.batchDepth--,this.batchDepth===0&&this.batchDirty)this.batchDirty=!1,this.notify()}}notify(){this.listeners.forEach((e)=>e(this.state))}subscribe(e){return this.listeners.push(e),()=>{this.listeners=this.listeners.filter((t)=>t!==e)}}addEventLog(e,t,r,s){let i=[{time:new Date().toLocaleTimeString(),method:e,target:t,status:r,latency:s},...this.state.eventLogs].slice(0,50);this.setState({eventLogs:i})}}var c=new ye;function he(){return`<section data-reversibility-recorder data-reversibility-class="reversible" hidden style="padding-top:12px;margin-top:12px;border-top:1px solid var(--border);">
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
  </section>`}function Xe(e,t){let{contract:r,errors:s}=t(),a=(i)=>e.querySelector(`#${i}`)?.value.trim()||"";if(s.size)throw Error(s.values().next().value);if(r?.class!=="reversible"||!r.ttlSecs||!r.preSnapshot||!r.preUndoCheck||!r.inverse||!r.testTarget)throw Error("Set an undo window, snapshot, drift check, inverse, and isolated test target.");return{alias:a("alias-name"),profile:c.getState().activeProfile||void 0,request:{forward:a("alias-target"),ttlSecs:r.ttlSecs,preSnapshot:r.preSnapshot,inverse:r.inverse,preUndoCheck:r.preUndoCheck,testTarget:r.testTarget}}}function xe(e,t,r){let s=e.querySelector("[data-reversibility-recorder]");if(s)new we(s,()=>Xe(e,t),r).attach(e)}function be(e){return e.phase==="generating"||e.phase==="recording"||e.phase==="activating"}function B(e){return e.phase!=="idle"&&e.phase!=="generating"}function et(e,t){let r=e.request.testTarget,s=Object.keys(r.args).map((a)=>`${a}: [REDACTED]`).join(", ");return`Target: ${r.server} · Forward: ${t} · Arguments: ${s||"none"}`}class we{container;candidate;onSaved;state={phase:"idle",status:""};gate=new R;constructor(e,t,r){this.container=e;this.candidate=t;this.onSaved=r}attach(e){for(let t of["generate","record","activate"])this.control(t).addEventListener("click",()=>void this.run(t));this.control("export").addEventListener("click",()=>this.exportCurrent()),this.confirmation.addEventListener("change",()=>{if(this.state.phase==="draft_ready"||this.state.phase==="test_passed")this.transition({...this.state,confirmed:this.confirmation.checked})}),e.addEventListener("input",(t)=>{if(t.target===this.confirmation)return;if(this.state.phase!=="idle")this.gate.invalidate(),this.transition({phase:"idle",status:"Inputs changed. Generate a fresh draft."})}),e.addEventListener("alias-form-reset",()=>{this.gate.invalidate(),this.transition({phase:"idle",status:""})}),this.render()}transition(e){this.state=e,this.render()}exportCurrent(){if(!B(this.state))return;try{let e=this.candidate();if(JSON.stringify(e)!==this.state.fingerprint){this.transition({phase:"idle",status:"Inputs changed. Generate a fresh draft."});return}st(this.state.draft.contract)}catch{this.transition({phase:"idle",status:"Inputs changed. Generate a fresh draft."})}}control(e){return this.container.querySelector(`[data-recorder="${e}"]`)}get confirmation(){return this.control("confirm")}render(){let e=be(this.state),t=B(this.state),r=this.state.phase==="draft_ready"||this.state.phase==="test_passed"?this.state.confirmed:!1;this.control("generate").disabled=e,this.control("export").disabled=e||!t,this.control("record").disabled=e||!t||!r,this.control("activate").disabled=e||this.state.phase!=="test_passed",this.control("preview").hidden=!t,this.confirmation.checked=r,this.confirmation.disabled=e,this.control("target").textContent=B(this.state)?this.state.targetSummary:"",this.control("status").textContent=this.state.status}async run(e){if(be(this.state))return;let t;try{t=this.candidate()}catch(i){this.transition({...this.state,status:i instanceof Error?i.message:"The recorder request failed."});return}let r=JSON.stringify(t);if(e!=="generate"){if(!B(this.state)||this.state.fingerprint!==r){this.transition({phase:"idle",status:"Inputs changed. Generate a fresh draft."});return}}let s=this.gate.next(),a=this.state;if(e==="generate")this.transition({phase:"generating",fingerprint:r,status:"Validating draft…"});else if(e==="record"){if(a.phase!=="draft_ready"&&a.phase!=="test_passed"||!a.confirmed){this.transition({...a,status:"Confirm the isolated test first."});return}this.transition({phase:"recording",fingerprint:a.fingerprint,draft:a.draft,confirmationToken:a.confirmationToken,testForward:a.testForward,targetSummary:a.targetSummary,status:"Running isolated test…"})}else{if(a.phase!=="test_passed"){this.transition({...a,status:"Pass the isolated test before activating."});return}this.transition({phase:"activating",fingerprint:a.fingerprint,draft:a.draft,confirmationToken:a.confirmationToken,testForward:a.testForward,targetSummary:a.targetSummary,reviewToken:a.reviewToken,status:"Activating tested contract…"})}try{let i=await tt(t,e,a);if(!this.gate.isCurrent(s))return;if(!i.ok)throw Error(rt(i));if(e==="activate"){if(await this.onSaved(),this.gate.isCurrent(s))this.transition({phase:"idle",status:"Tested contract saved."});return}if(JSON.stringify(this.candidate())!==r){this.transition({phase:"idle",status:"Inputs changed. Generate a fresh draft."});return}if(!i.draft)throw Error("The daemon did not return a draft.");let o=i.confirmationToken??(B(a)?a.confirmationToken:""),l=i.testForward??(B(a)?a.testForward:""),d={fingerprint:r,draft:i.draft,confirmationToken:o,testForward:l,targetSummary:et(t,l)};if(i.reviewToken)this.transition({phase:"test_passed",...d,reviewToken:i.reviewToken,confirmed:!1,status:"Test passed. Cleanup restored the starting state. Activate the reviewed contract when ready."});else this.transition({phase:"draft_ready",...d,confirmed:!1,status:"Draft validated. Review the target and confirm before starting the test."})}catch(i){if(!this.gate.isCurrent(s))return;let o=i instanceof Error?i.message:"The recorder request failed.";if(e==="record")this.transition({phase:"idle",status:o});else if(e==="activate"&&a.phase==="test_passed")this.transition({...a,status:o});else this.transition({...a,status:o})}}}function tt(e,t,r){if(t==="generate")return b.reversibility("draft",e.request,e.profile);if(!B(r))throw Error("Generate a draft first.");let s={draft:e.request,revisions:r.draft.revisions};if(t==="record")return b.reversibility("record",{...s,confirmationToken:r.confirmationToken,confirmed:!0},e.profile);if(r.phase!=="test_passed")throw Error("Pass the isolated test before activating.");return b.reversibility("activate",{...s,reviewToken:r.reviewToken,alias:e.alias},e.profile)}function rt(e){let t=typeof e.error==="string"?e.error:e.error?.message,r=e.result?.error_code;if(r==="UNDO_TEST_FORWARD_OUTCOME_UNKNOWN")return"The test action may have taken effect. Check and reset the test fixture before another run.";return t||(r?`Test failed (${r}). Check the test fixture state.`:"The recorder request failed.")}function st(e){let t=URL.createObjectURL(new Blob([JSON.stringify(e,null,2)],{type:"application/json"})),r=document.createElement("a");r.href=t,r.download="reversibility-draft.json",r.click(),setTimeout(()=>URL.revokeObjectURL(t),0)}function n(e){if(e===null||e===void 0)return"";return String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;")}var W="approval.requested",Q="tool_pin.quarantined";function Se(e){return`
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
  `}function ke(e,t){let r=typeof e==="string"?{url:e}:e,s=[["generic","Generic JSON"],["slack","Slack"],["teams","Microsoft Teams"],["discord","Discord"]];return`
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
        <label class="trust-checkbox"><input name="approvals" type="checkbox" ${r?.events?.includes(W)?"checked":""}> Send signed approval cards</label>
        <label class="trust-checkbox"><input name="quarantine" type="checkbox" ${r?.events?.includes(Q)?"checked":""}> Send tool quarantine notifications</label>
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
  `}function G(e,t){return String(e.get(t)??"").trim()}function $e(e){if(!e.has("enabled"))return;let t=G(e,"fields").split(`
`).map((a)=>a.trim()).filter(Boolean),r=JSON.parse(G(e,"patterns")||"[]");if(!Array.isArray(r)||!r.every((a)=>typeof a==="string"))throw Error("Enter regular expressions as a JSON array of strings.");let s=JSON.parse(G(e,"exceptions")||"[]");if(!Array.isArray(s))throw Error("Enter opaque content exceptions as a JSON array.");return{fieldNames:t,patterns:r,opaqueExceptions:s}}function Ee(e,t,r){let s=G(e,"url");if(!s){if(e.has("approvals")||e.has("quarantine"))throw Error("Enter a destination URL for the enabled notifications.");return}let a=typeof t==="object"?t:void 0,i=(a?.events??[]).filter((d)=>d!==W&&d!==Q);if(e.has("approvals"))i.push(W);if(e.has("quarantine"))i.push(Q);let o=(d)=>G(e,d)||void 0,l={...a,url:s,events:i,format:o("format")??"generic",callbackUrl:o("callbackUrl"),actionRole:o("actionRole"),approvalTenant:o("approvalTenant"),secret:o("secret"),secretEnv:o("secretEnv"),slackSigningSecret:o("slackSigningSecret"),slackSigningSecretEnv:o("slackSigningSecretEnv"),callback_url:void 0,secret_env:void 0};return at(l,r),l}function at(e,t){if(e.events?.includes(W)){if(!e.callbackUrl||new URL(e.callbackUrl).pathname!=="/v1/webhooks/actions")throw Error("Use a callback URL ending in /v1/webhooks/actions.");if(!e.actionRole)throw Error("Enter the delegated action role for signed approvals.");if(t&&!e.approvalTenant)throw Error("Enter the approval tenant for signed approvals under RBAC.");if(e.format==="slack"&&!e.slackSigningSecret&&!e.slackSigningSecretEnv)throw Error("Enter the Slack app signing secret or its environment variable.")}if(e.events?.some((s)=>s===W||s===Q)&&!e.secret&&!e.secretEnv)throw Error("Enter the webhook signing secret or its environment variable.")}function Y(e,t=!1){let r=e.clients||[],s=e.clientFilterCategory||"all",a=(e.clientSearchQuery||"").toLowerCase().trim();return r.filter((i)=>{if(a){if(!(t?[i.name,i.id,i.category,i.config_path]:[i.name,i.id,i.category]).some((l)=>l.toLowerCase().includes(a)))return!1}if(s==="connected")return i.is_attached;if(s==="ready")return i.config_exists||i.app_installed;if(s==="ides"){let o=i.category.toLowerCase();return o.includes("ide")||o.includes("extension")}if(s==="agents"){let o=i.category.toLowerCase();return o.includes("agent")||o.includes("cli")||o.includes("platform")}return!0})}function Z(e,t,r,s=""){return t.map((a)=>`<option value="${n(a)}" ${r===a||e.attached_profile===a?"selected":""}>${s}${n(a)}</option>`).join("")}function X(e){return e.attached_transport==="http"?"HTTP":"stdio"}function re(e){let t=Object.keys(e.config.profiles||{}),r=e.activeProfile,s=Y(e,!1);if(s.length===0)return'<div style="padding: 16px; text-align: center; color: var(--text-dim); font-size: 11.5px; grid-column: 1 / -1;">No AI clients match current filter.</div>';return s.map((a)=>{let i=a.is_attached?"var(--green-400)":a.config_exists?"var(--amber-300)":a.app_installed?"var(--cyan-400)":"rgba(255, 255, 255, 0.2)",o=a.is_attached?`Connected · ${X(a)} (${a.attached_profile||"All Tools"})`:a.config_exists?"Ready to Attach":a.app_installed?"Installed":"Not Found",l=Z(a,t,r),d=a.is_attached?`<button class="btn btn-ghost" style="padding: 2px 7px; font-size: 10px; color: var(--red-400);" onclick="event.stopPropagation(); window.app.detachClient('${n(a.id)}')">Detach</button>`:a.config_exists||a.app_installed?`
        <div style="display: flex; align-items: center; gap: 4px;" onclick="event.stopPropagation();">
          ${t.length>0?`
            <select id="overview-client-prof-${n(a.id)}" class="form-input" style="font-size: 10px; padding: 1px 4px; height: 22px; width: 85px;" title="Select profile">
              <option value="" ${!r?"selected":""}>All Tools</option>
              ${l}
            </select>
          `:""}
          <button class="btn btn-primary" style="padding: 2px 7px; font-size: 10px;" onclick="window.app.attachClient('${n(a.id)}')">Connect</button>
        </div>
      `:"";return`
      <div style="background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 8px 12px; display: flex; align-items: center; justify-content: space-between; gap: 8px;">
        <div style="display: flex; align-items: center; gap: 8px; overflow: hidden;">
          <span style="width: 7px; height: 7px; border-radius: 50%; background: ${i}; flex-shrink: 0;"></span>
          <div style="overflow: hidden;">
            <div style="font-weight: 600; font-size: 12px; color: var(--text-main); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${n(a.name)}</div>
            <div style="font-size: 10px; color: var(--text-dim);">${n(o)}</div>
          </div>
        </div>
        ${d}
      </div>
    `}).join("")}function Te(){let e=c.getState(),t=e.config.mcpServers||{},r=Object.keys(t),s=r.length,a="";if(r.length===0)a=`
      <div style="grid-column: 1 / -1; padding: 32px; text-align: center; color: var(--text-dim); background: var(--surface-card); border-radius: var(--radius-md); border: 1px dashed var(--border);">
        <div style="font-size: 14px; color: var(--text-main); font-weight: 600; margin-bottom: 6px;">No Upstream MCP Servers Connected</div>
        <div style="font-size: 12px; margin-bottom: 16px;">Initialize connections by adding a server or syncing existing IDE configurations.</div>
        <div style="display: flex; gap: 8px; justify-content: center;">
          <button class="btn btn-primary" onclick="window.app.openTemplateCatalog()">Browse Templates</button>
          <button class="btn btn-ghost" onclick="window.app.openAddServerModal()">+ Add Custom</button>
          <button class="btn btn-ghost" onclick="window.app.openImportModal()">Sync from IDEs</button>
        </div>
      </div>
    `;else a=r.map((E)=>{let q=t[E],ge=q.command?"stdio":"http / sse",I=q.command?`${q.command} ${(q.args||[]).join(" ")}`:q.url,M=e.serverStatuses[E]||{status:"connected",protocol_version:"2026-07-28"},Ye=M.status==="degraded",Ze=M.status==="error"||M.status==="disconnected",me=Ye?"var(--amber-400)":Ze?"var(--red-400)":"var(--green-400)";return`
        <div class="bento-card col-4" style="background: var(--surface); border: 1px solid var(--border);">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
            <span style="font-weight: 700; color: var(--text-main); display: flex; align-items: center; gap: 6px;">
              <span style="width: 8px; height: 8px; border-radius: 50%; background: ${me}; display: inline-block;"></span>
              ${n(E)}
            </span>
            <span class="brand-badge">${ge}</span>
          </div>
          <div style="font-family: var(--ff-mono); font-size: 11.5px; color: var(--text-dim); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; margin-bottom: 12px;" title="${n(I||"")}">
            ${n(I||"")}
          </div>
          <div style="display: flex; justify-content: space-between; font-size: 11px; color: var(--text-muted); border-top: 1px solid var(--border); padding-top: 8px;">
            <span>Status: <strong style="color: ${me};">${n(M.status)}</strong></span>
            <span>Protocol: ${M.protocol_version}</span>
          </div>
        </div>
      `}).join("");let i=e.eventLogs.length===0?`
    <div style="padding: 14px; color: var(--text-dim); text-align: center;">No events recorded yet.</div>
  `:e.eventLogs.map((E)=>`
    <div class="feed-row" style="grid-template-columns: 80px 100px 1fr 100px 80px;">
      <span style="color: var(--text-dim);">${n(E.time)}</span>
      <span style="color: var(--cyan-400); font-weight: 600;">${n(E.method)}</span>
      <span style="color: var(--text-main); font-family: var(--ff-mono);">${n(E.target)}</span>
      <span style="color: var(--green-400);">${n(E.status)}</span>
      <span style="color: var(--amber-300); text-align: right;">${n(E.latency)}</span>
    </div>
  `).join(""),o=e.metrics,{totalCatalogRequests:l,totalEtagHits:d}=o,g=l>0?`${(d/l*100).toFixed(1)}%`:"0.0%",u=l>0?`${d} of ${l} requests served via HTTP 304`:"Waiting for client requests",m=o.totalToolCalls,f=m>0?`${(o.totalToolDurationUs/m/1e3).toFixed(1)}ms`:"0.0ms",v=m>0?`${m} tool executions processed`:"Local worker task queues warm",p=Object.keys(e.config.capabilityAliases||{}).length+Object.keys(e.config.resourceAliases||{}).length+Object.keys(e.config.promptAliases||{}).length,h=p>0?`${p*18}B / call`:"0B",y=p>0?`${p} active facade aliases pruning prompt size`:"Configure aliases in Studio to reduce prompt size",w=e.tasks||[],k=w.filter((E)=>E.status==="input_required").length,T=w.filter((E)=>E.status==="working"||E.status==="input_required").length,_=e.clients||[],x=_.filter((E)=>E.is_attached).length,S=_.filter((E)=>E.config_exists&&!E.is_attached).length,C=e.clientsCollapsed,A=x>0?`<span class="brand-badge" style="color: var(--green-400); border-color: rgba(52, 211, 153, 0.3); background: rgba(52, 211, 153, 0.1);">${x} Connected</span>`:S>0?`<span class="brand-badge" style="color: var(--amber-300); border-color: rgba(251, 191, 36, 0.3); background: rgba(251, 191, 36, 0.1);">${S} Ready to Connect</span>`:'<span class="brand-badge" style="color: var(--text-dim);">No Apps Detected</span>',P=e.clientFilterCategory||"all",H=re(e),D=[{id:"all",label:"All"},{id:"ready",label:"Ready / Installed"},{id:"connected",label:"Connected"},{id:"ides",label:"IDEs"},{id:"agents",label:"Agents & CLIs"}].map((E)=>`<button class="btn btn-ghost" style="padding: 2px 8px; font-size: 10.5px; border-radius: 100px; ${P===E.id?"background: var(--amber-400); color: #000; font-weight: 700;":"background: var(--surface); color: var(--text-muted);"}" onclick="event.stopPropagation(); window.app.setClientCategoryFilter('${E.id}')">${E.label}</button>`).join(""),J=`
    <div class="bento-card" style="margin-top: 18px; padding: 12px 16px;">
      <div style="display: flex; justify-content: space-between; align-items: center; cursor: pointer; user-select: none;" onclick="window.app.toggleClientsCollapse()">
        <div style="display: flex; align-items: center; gap: 10px;">
          <span style="font-size: 13.5px; font-weight: 700; color: var(--text-main);">AI Client Integrations</span>
          ${A}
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
              ${D}
            </div>
            <input type="text" class="form-input" style="font-size: 10.5px; padding: 2px 8px; width: 140px; height: 22px; border-radius: 100px;" placeholder="Search..." value="${n(e.clientSearchQuery||"")}" onclick="event.stopPropagation();" oninput="window.app.setClientSearchQuery(this.value)">
          </div>
          <div id="overview-clients-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(270px, 1fr)); gap: 8px;">
            ${H}
          </div>
        </div>
      `:""}
    </div>
  `;return`
    <div class="bento-grid">
      <div class="bento-card col-3">
        <div class="stat-label">Token Savings Rate</div>
        <div class="stat-value" style="color: var(--amber-300);">${h}</div>
        <div class="stat-sub">${y}</div>
      </div>
      <div class="bento-card col-3">
        <div class="stat-label">ETag Cache Hit Rate</div>
        <div class="stat-value" style="color: var(--cyan-400);">${g}</div>
        <div class="stat-sub">${u}</div>
      </div>
      <div class="bento-card col-3">
        <div class="stat-label">Tasks &amp; Approvals</div>
        <div class="stat-value" style="color: ${k>0?"var(--amber-400)":"var(--green-400)"};">${k>0?`${k} Pending`:`${T} Active`}</div>
        <div class="stat-sub">${k>0?"Awaiting operator approval":`${w.length} total registered tasks`}</div>
      </div>
      <div class="bento-card col-3">
        <div class="stat-label">Connected Upstreams</div>
        <div class="stat-value" style="color: var(--green-400);">${s}</div>
        <div class="stat-sub">${s>0?"Configured upstream servers":"No active upstream servers"}</div>
      </div>
    </div>

    ${J}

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
  `}var N=[{id:"github",name:"GitHub",category:"devtools",description:"Explore repositories, issues, pull requests, branches, and commit histories.",badge:"Official / Stdio",command:"npx",defaultArgs:["-y","@modelcontextprotocol/server-github"],envFields:[{key:"GITHUB_PERSONAL_ACCESS_TOKEN",label:"GitHub Personal Access Token",placeholder:"ghp_...",required:!0,description:"Classic or fine-grained token with repo scope."}]},{id:"git",name:"Git (Local)",category:"devtools",description:"Read local Git repository status, diffs, log histories, and commit changes.",badge:"Official / uvx",command:"uvx",defaultArgs:["--with","mcp<2","mcp-server-git","--repository","."],argsPlaceholder:"--with mcp<2 mcp-server-git --repository /path/to/repo",envFields:[]},{id:"filesystem",name:"Filesystem",category:"devtools",description:"Secure, sandboxed access to local files and directories for AI workflows.",badge:"Official / Stdio",command:"npx",defaultArgs:["-y","@modelcontextprotocol/server-filesystem","."],argsPlaceholder:"-y @modelcontextprotocol/server-filesystem /allowed/dir1 /allowed/dir2",envFields:[]},{id:"memory",name:"Memory Graph",category:"devtools",description:"Persistent knowledge-graph based memory for multi-turn agent learning.",badge:"Official / Stdio",command:"npx",defaultArgs:["-y","@modelcontextprotocol/server-memory"],envFields:[]},{id:"chrome-devtools",name:"Chrome DevTools",category:"devtools",description:"Inspect live DOM, execute scripts, read console logs, and capture network traces in Chrome.",badge:"Official / Stdio",command:"npx",defaultArgs:["-y","@modelcontextprotocol/server-puppeteer"],envFields:[]},{id:"sentry",name:"Sentry",category:"devtools",description:"Query production error events, stack traces, and issue frequencies directly from Sentry.",badge:"uvx / Telemetry",command:"uvx",defaultArgs:["--with","mcp<2","--with","httpx","mcp-server-sentry","--auth-token","sntrys_token"],argsPlaceholder:"--with mcp<2 --with httpx mcp-server-sentry --auth-token YOUR_SENTRY_TOKEN",envFields:[{key:"SENTRY_AUTH_TOKEN",label:"Sentry Auth Token",placeholder:"sntrys_...",required:!0}]},{id:"playwright",name:"Playwright Browser",category:"browser",description:"Headless / headed browser automation for scraping, form filling, and UI interaction.",badge:"Popular #1 / npx",command:"npx",defaultArgs:["-y","@executeautomation/playwright-mcp-server"],envFields:[]},{id:"puppeteer",name:"Puppeteer",category:"browser",description:"Official browser automation server for web page scraping and screenshot capture.",badge:"Official / Stdio",command:"npx",defaultArgs:["-y","@modelcontextprotocol/server-puppeteer"],envFields:[]},{id:"brave-search",name:"Brave Search",category:"browser",description:"Real-time privacy-preserving web search and local point-of-interest query engine.",badge:"Official / Search",command:"npx",defaultArgs:["-y","@modelcontextprotocol/server-brave-search"],envFields:[{key:"BRAVE_API_KEY",label:"Brave Search API Key",placeholder:"BSA...",required:!0}]},{id:"tavily",name:"Tavily Search",category:"browser",description:"AI-optimized web search engine structured specifically for LLM context injection.",badge:"Community / Stdio",command:"npx",defaultArgs:["-y","tavily-mcp"],envFields:[{key:"TAVILY_API_KEY",label:"Tavily API Key",placeholder:"tvly-...",required:!0}]},{id:"fetch",name:"Fetch / Web Markdown",category:"browser",description:"Download web pages, strip clutter, and convert raw HTML to clean markdown text.",badge:"Official / uvx",command:"uvx",defaultArgs:["mcp-server-fetch"],envFields:[]},{id:"postgres",name:"PostgreSQL",category:"database",description:"Read schemas, inspect tables, and execute SQL queries against PostgreSQL databases.",badge:"Official / Database",command:"npx",defaultArgs:["-y","@modelcontextprotocol/server-postgres","postgresql://user:pass@localhost:5432/mydb"],argsPlaceholder:"-y @modelcontextprotocol/server-postgres postgresql://user:pass@localhost:5432/dbname",envFields:[]},{id:"sqlite",name:"SQLite",category:"database",description:"Local embedded SQLite query runner and schema inspector.",badge:"Official / uvx",command:"uvx",defaultArgs:["--with","mcp<2","mcp-server-sqlite","--db-path","./app.db"],argsPlaceholder:"--with mcp<2 mcp-server-sqlite --db-path /path/to/database.sqlite",envFields:[]},{id:"supabase",name:"Supabase",category:"database",description:"Query database tables, manage auth policies, and inspect storage in Supabase.",badge:"Official / Stdio",command:"npx",defaultArgs:["-y","@supabase/mcp-server-supabase@latest"],envFields:[{key:"SUPABASE_ACCESS_TOKEN",label:"Supabase Personal Access Token",placeholder:"sbp_...",required:!0},{key:"SUPABASE_PROJECT_REF",label:"Supabase Project Reference ID",placeholder:"abcdefghijklmnop",required:!1}]},{id:"redis",name:"Redis",category:"database",description:"Inspect cached keys, hash sets, lists, TTLs, and pub/sub channels in Redis.",badge:"Official / Key-Value",command:"npx",defaultArgs:["-y","@modelcontextprotocol/server-redis","redis://localhost:6379"],argsPlaceholder:"-y @modelcontextprotocol/server-redis redis://localhost:6379",envFields:[]},{id:"s3",name:"AWS S3 / Cloud Storage",category:"database",description:"Browse S3 buckets, fetch object metadata, and download files from cloud storage.",badge:"Community / Stdio",command:"npx",defaultArgs:["-y","@geunoh/s3-mcp-server"],argsPlaceholder:"-y @geunoh/s3-mcp-server",envFields:[{key:"AWS_ACCESS_KEY_ID",label:"AWS Access Key ID",placeholder:"AKIA...",required:!0},{key:"AWS_SECRET_ACCESS_KEY",label:"AWS Secret Access Key",placeholder:"...",required:!0},{key:"AWS_REGION",label:"AWS Region",placeholder:"us-east-1",required:!1}]},{id:"linear",name:"Linear",category:"productivity",description:"Search, create, and triage Linear issues, cycles, teams, and project roadmaps.",badge:"Productivity / Stdio",command:"npx",defaultArgs:["-y","mcp-linear"],envFields:[{key:"LINEAR_API_KEY",label:"Linear API Key",placeholder:"lin_api_...",required:!0}]},{id:"slack",name:"Slack",category:"productivity",description:"Read channels, post messages, inspect threads, and search team discussions.",badge:"Official / Stdio",command:"npx",defaultArgs:["-y","@modelcontextprotocol/server-slack"],envFields:[{key:"SLACK_BOT_TOKEN",label:"Slack Bot User Token",placeholder:"xoxb-...",required:!0},{key:"SLACK_TEAM_ID",label:"Slack Team ID",placeholder:"T01234567",required:!0}]},{id:"notion",name:"Notion",category:"productivity",description:"Search Notion workspace pages, read nested blocks, and query database entries.",badge:"Official / Stdio",command:"npx",defaultArgs:["-y","@notionhq/notion-mcp-server"],envFields:[{key:"NOTION_TOKEN",label:"Notion Internal Integration Token",placeholder:"secret_...",required:!0}]},{id:"jira",name:"Jira / Atlassian",category:"productivity",description:"Manage Jira issues, search JQL, read sprint statuses, and inspect boards.",badge:"uvx / Atlassian",command:"uvx",defaultArgs:["--with","mcp<2","mcp-server-jira","--jira-base-url","https://your-domain.atlassian.net"],argsPlaceholder:"--with mcp<2 mcp-server-jira --jira-base-url https://org.atlassian.net",envFields:[{key:"JIRA_TOKEN",label:"Atlassian API Token",placeholder:"ATATT3...",required:!0}]},{id:"google-drive",name:"Google Drive",category:"productivity",description:"Search, list, and read documents, spreadsheets, and drive files.",badge:"Community / Stdio",command:"npx",defaultArgs:["-y","@piotr-agier/google-drive-mcp"],envFields:[{key:"GOOGLE_APPLICATION_CREDENTIALS",label:"Google Credentials JSON Path",placeholder:"/path/to/credentials.json",required:!0}]},{id:"docker",name:"Docker",category:"cloud",description:"Inspect running containers, tail container logs, list images, and manage compose services.",badge:"uvx / DevOps",command:"uvx",defaultArgs:["mcp-server-docker"],envFields:[]},{id:"kubernetes",name:"Kubernetes (K8s)",category:"cloud",description:"Query cluster pods, services, deployment status, and inspect Kubernetes logs.",badge:"Popular / Stdio",command:"npx",defaultArgs:["-y","@strowk/mcp-k8s"],envFields:[{key:"KUBECONFIG",label:"Kubeconfig File Path (Optional)",placeholder:"~/.kube/config",required:!1}]},{id:"cloudflare",name:"Cloudflare",category:"cloud",description:"Manage Cloudflare Workers, KV namespaces, D1 databases, Vectorize indexes, and DNS.",badge:"Official / Cloudflare",command:"npx",defaultArgs:["-y","@cloudflare/mcp-server-cloudflare","run","dummy_account_id"],argsPlaceholder:"-y @cloudflare/mcp-server-cloudflare run YOUR_ACCOUNT_ID",envFields:[{key:"CLOUDFLARE_API_TOKEN",label:"Cloudflare API Token",placeholder:"...",required:!0},{key:"CLOUDFLARE_ACCOUNT_ID",label:"Cloudflare Account ID",placeholder:"...",required:!0}]},{id:"terraform",name:"Terraform",category:"cloud",description:"Inspect Terraform state files, resource dependency graphs, and plan previews.",badge:"Community / IaC",command:"npx",defaultArgs:["-y","@mseep/terraform-mcp-server"],envFields:[]}];function U(e,t,r){let s=N.find((i)=>i.id.toLowerCase()===e.toLowerCase());if(s)return s;let a=`${t||""} ${(r||[]).join(" ")}`.toLowerCase();return N.find((i)=>{let o=`${i.command} ${i.defaultArgs.join(" ")}`.toLowerCase();if(a.includes(i.id.toLowerCase()))return!0;if(i.command&&a.includes(i.command.toLowerCase())&&i.defaultArgs.some((l)=>a.includes(l.toLowerCase())))return!0;return!1})}function it(e,t){let r=e?.remote_spec||t?"Remote spec":"Local spec",s=e?.active_revision,a=e?.operation_count,i=[r,a===void 0?void 0:`${a} ${a===1?"operation":"operations"}`,s?`Revision ${s.slice(0,12)}`:void 0,e?.last_validated_at_ms?`Validated ${new Date(e.last_validated_at_ms).toLocaleString()}`:void 0];return`${n(i.filter(Boolean).join(" · "))}
    ${e?.serving_previous_revision?'<span style="color: var(--amber-300);"> · Serving previous revision</span>':""}`}function se(e,t){if(e?.openApi||t?.transport==="openapi")return{transport:"OpenAPI",protocolBadge:'<span class="brand-badge">OpenAPI</span>',cardProtocol:"",address:it(t,Boolean(e?.openApi?.remoteSpec)),diagnosticsLabel:"Specification",reloadLabel:"Reload spec",editable:!1};let r=e?.command,s=r?`${r} ${(e?.args||[]).join(" ")}`:e?.url;return{transport:r?"stdio":"http / sse",protocolBadge:Ae(t?.protocol_version||"2026-07-28"),cardProtocol:t?.protocol_version?Ae(t.protocol_version):"",address:`${r?"Command: ":"URL: "}<code>${n(s||"")}</code>`,diagnosticsLabel:"Process Supervision",reloadLabel:"Restart",editable:!0}}function Ae(e){return`<span class="brand-badge">Protocol: ${n(e)}</span>`}function nt(e,t,r,s){return s&&(t||r.length)?`
        <div style="background: rgba(239, 68, 68, 0.08); border-left: 3px solid var(--amber-400); border-radius: var(--radius-xs); padding: 8px 12px; margin-top: 8px; display: flex; justify-content: space-between; align-items: center; gap: 8px;">
          <div style="font-size: 11px; color: var(--amber-300); font-family: var(--ff-mono); overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
            <span style="font-weight: 700; color: var(--amber-400);">Diagnostics:</span> ${n(t||`Missing required environment variable(s): ${r.join(", ")}`)}
          </div>
          <button class="btn btn-ghost" style="padding: 2px 8px; font-size: 10.5px; color: var(--amber-300); border-color: rgba(251, 191, 36, 0.3);" onclick="window.app.openServerDiagnosticsModal('${n(e)}')">Details</button>
        </div>
      `:""}function Ce(){let e=c.getState(),t=e.config.mcpServers||{},r=Object.keys(t),s=e.activeProfile,a=s?e.config.profiles?.[s]:void 0,i=!!a,o=a?.servers||[],l="";if(r.length===0)l=`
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
    `;else l=r.map((g)=>{let u=t[g],m=e.serverStatuses[g],f=se(u,m),v=!i||o.includes(g),p=U(g,u.command,u.args),h=Object.keys(u.env||{}),y=(p?.envFields||[]).filter((I)=>I.required&&!h.includes(I.key)),w=u.env?Object.entries(u.env).map(([I,M])=>{if(M.startsWith("keychain://"))return`<span class="brand-badge" style="color: var(--cyan-400); border-color: rgba(34, 211, 238, 0.3);">${n(I)} (Keychain)</span>`;if(M.startsWith("op://"))return`<span class="brand-badge" style="color: var(--cyan-400); border-color: rgba(34, 211, 238, 0.3);">${n(I)} (1Password)</span>`;if(M.startsWith("env://"))return`<span class="brand-badge" style="color: var(--amber-300); border-color: rgba(251, 191, 36, 0.3);">${n(I)} (Env)</span>`;return`<span style="color: var(--text-dim);">${n(I)}=***</span>`}):[];for(let I of y)w.push(`<span class="brand-badge" style="color: var(--red-400); border-color: rgba(248, 113, 113, 0.4); background: rgba(248, 113, 113, 0.1);" title="Required environment variable '${n(I.key)}' is missing">Missing ${n(I.key)}</span>`);let k=w.length>0?w.join(" "):"None",T=(e.circuitBreakers||[]).find((I)=>I.server_id===g),_="";if(T){if(T.state==="open")_=`<span class="brand-badge" style="color: var(--red-400); border-color: rgba(248, 113, 113, 0.4); background: rgba(248, 113, 113, 0.1);">Circuit: OPEN (${T.consecutive_failures} failures)</span>`;else if(T.state==="half_open")_=`<span class="brand-badge" style="color: var(--amber-300); border-color: rgba(251, 191, 36, 0.4); background: rgba(251, 191, 36, 0.1);">Circuit: HALF-OPEN (${T.consecutive_successes} probe)</span>`}let x=u.resilience||e.config.resilience,S=x?`FT: ${x.failureThreshold||3} · Cooldown: ${(x.cooldownMs||3e4)/1e3}s · AutoRestart: ${x.autoRestart!==!1?"ON":"OFF"}`:"Default Resilience",C=m?.status||"unavailable",A=y.length>0,P=C==="degraded"||A,H=["error","disconnected","unavailable"].includes(C),D=A?"var(--amber-400)":P?"var(--amber-400)":H?"var(--red-400)":"var(--green-400)",J=A?`Status: ${n(C)} (Missing Keys)`:`Status: ${n(C)}`,E=nt(g,m?.error,y.map((I)=>I.key),P||H),q=i&&!v?`<span class="brand-badge" style="color: var(--amber-400); border-color: rgba(245, 158, 11, 0.35); background: rgba(245, 158, 11, 0.08); display: inline-flex; align-items: center; gap: 6px;">
          Excluded from ${n(s)}
          <button style="background: none; border: none; color: var(--green-400); font-size: 10px; cursor: pointer; padding: 0 2px; text-decoration: underline; font-weight: 700;" onclick="window.app.toggleServerInProfile('${n(s)}', '${n(g)}', true)">Include</button>
        </span>`:"";return`
        <div class="bento-card" style="${i&&!v?"margin-bottom: 12px; opacity: 0.65; border: 1px dashed rgba(245, 158, 11, 0.4); background: rgba(0, 0, 0, 0.2);":`margin-bottom: 12px; border-color: ${P?"rgba(251, 191, 36, 0.3)":H?"rgba(248, 113, 113, 0.3)":"var(--border)"};`}">
          <div style="display: flex; justify-content: space-between; align-items: center; gap: 16px; flex-wrap: wrap;">
            <div style="flex: 1; min-width: 260px;">
              <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 4px; flex-wrap: wrap;">
                <span style="width: 8px; height: 8px; border-radius: 50%; background: ${D}; display: inline-block;"></span>
                <span style="font-size: 15px; font-weight: 700; color: var(--text-main);">${n(g)}</span>
                <span class="brand-badge">${f.transport}</span>
                ${P||H||A?`<span class="brand-badge" style="color: ${D}; border-color: ${A?"rgba(245, 158, 11, 0.5)":"rgba(248, 113, 113, 0.4)"}; background: rgba(245, 158, 11, 0.08);">${J}</span>`:""}
                ${f.cardProtocol}
                ${_}
                ${q}
              </div>
              <div style="font-family: var(--ff-mono); font-size: 12px; color: var(--text-muted); margin-top: 4px;">
                ${f.address}
              </div>
              <div style="display: flex; gap: 14px; font-family: var(--ff-mono); font-size: 11px; color: var(--text-dim); margin-top: 4px; align-items: center; flex-wrap: wrap;">
                ${f.editable?`<span>${n(S)}</span>`:"<span>Configure in the local settings file</span>"}
                ${u.env&&Object.keys(u.env).length>0?`<span>Env: ${k}</span>`:""}
              </div>
            </div>
            <div style="display: flex; gap: 8px; align-items: center; flex-shrink: 0;">
              <button class="btn btn-ghost" style="padding: 4px 10px; font-size: 11.5px; color: var(--cyan-400); border-color: rgba(34, 211, 238, 0.3);" onclick="window.app.restartServer('${n(g)}')">${f.reloadLabel}</button>
              <button class="btn btn-ghost" style="padding: 4px 10px; font-size: 11.5px;" onclick="window.app.openServerDiagnosticsModal('${n(g)}')">Diagnostics</button>
              ${f.editable?`<button class="btn btn-ghost" style="padding: 4px 10px; font-size: 11.5px;" onclick="window.app.openEditServerModal('${n(g)}')">Edit</button>`:""}
              ${i&&v?`<button class="btn btn-ghost" style="padding: 4px 10px; font-size: 11.5px;" onclick="window.app.toggleServerInProfile('${n(s)}', '${n(g)}', false)">Exclude</button>`:""}
              <button class="btn btn-danger" style="padding: 4px 10px; font-size: 11.5px;" onclick="window.app.deleteServer('${n(g)}')">${i?"Delete Globally":"Remove"}</button>
            </div>
          </div>
          ${E}
        </div>
      `}).join("");let d=i?`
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

    ${d}

    ${l}

    ${ot()}
  `}function ae(e){let t=Object.keys(e.config.profiles||{}),r=e.clientFilterCategory||"all",s=(e.clientSearchQuery||"").trim(),a=Y(e,!0);if(a.length===0)return`<div style="padding: 24px; text-align: center; color: var(--text-dim); font-size: 12px;">No AI clients match the filter "${n(s||r)}".</div>`;return a.map((i)=>{let o=i.is_attached?`<span class="brand-badge" style="color: var(--green-400); border-color: rgba(52, 211, 153, 0.3); background: rgba(52, 211, 153, 0.1);">Connected · ${X(i)}${i.attached_profile?` · ${n(i.attached_profile)}`:""}</span>`:i.config_exists?'<span class="brand-badge" style="color: var(--amber-300); border-color: rgba(251, 191, 36, 0.3); background: rgba(251, 191, 36, 0.08);">Ready</span>':i.app_installed?'<span class="brand-badge" style="color: var(--cyan-400); border-color: rgba(34, 211, 238, 0.25);">Installed</span>':'<span class="brand-badge" style="color: var(--text-dim); border-color: rgba(255, 255, 255, 0.1);">Not Found</span>',l=Z(i,t,e.activeProfile,"Profile: "),d=i.is_attached?`<button class="btn btn-ghost" style="padding: 3px 10px; font-size: 11px; color: var(--red-400); border-color: rgba(248, 113, 113, 0.3);" onclick="window.app.detachClient('${n(i.id)}')">Disconnect</button>`:`<button class="btn btn-primary" style="padding: 3px 10px; font-size: 11px;" onclick="window.app.attachClient('${n(i.id)}')">Connect</button>`;return`
      <div style="display: grid; grid-template-columns: 200px 130px 1fr 140px 100px; align-items: center; gap: 12px; padding: 8px 12px; background: var(--surface); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); transition: background 0.15s;" onmouseover="this.style.background='var(--surface-hover)'" onmouseout="this.style.background='var(--surface)'">
        <div>
          <div style="font-weight: 700; font-size: 13px; color: var(--text-main); display: flex; align-items: center; gap: 6px;">
            <span>${n(i.name)}</span>
          </div>
          <div style="font-size: 10.5px; color: var(--text-dim);">${n(i.category)}</div>
        </div>

        <div>
          ${o}
        </div>

        <div style="font-family: var(--ff-mono); font-size: 10.5px; color: var(--text-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${n(i.config_path)}">
          ${n(i.config_path)}
        </div>

        <div>
          ${t.length>0&&!i.is_attached?`
            <select id="client-prof-${n(i.id)}" class="form-input" style="font-size: 10.5px; padding: 2px 6px; height: 26px; width: 100%;">
              <option value="">All Tools (Default)</option>
              ${l}
            </select>
          `:`<span style="font-size: 11px; color: var(--text-dim);">${i.other_servers_count>0?`${i.other_servers_count} other tools`:"Single facade"}</span>`}
        </div>

        <div style="text-align: right;">
          ${d}
        </div>
      </div>
    `}).join("")}function ot(){let e=c.getState(),t=e.clients||[],r=e.clientsCollapsed,s=e.clientFilterCategory||"all";if(t.length===0)return"";let a=t.filter((u)=>u.is_attached).length,i=t.filter((u)=>u.config_exists&&!u.is_attached).length,o=t.filter((u)=>u.category.toLowerCase().includes("ide")||u.category.toLowerCase().includes("extension")).length,l=t.filter((u)=>u.category.toLowerCase().includes("agent")||u.category.toLowerCase().includes("cli")||u.category.toLowerCase().includes("platform")).length,d=[{id:"all",label:`All Ecosystems (${t.length})`},{id:"ready",label:`Ready / Installed (${i+a})`},{id:"connected",label:`Connected (${a})`},{id:"ides",label:`IDEs & Editors (${o})`},{id:"agents",label:`Agents & CLIs (${l})`}].map((u)=>`
      <button class="btn btn-ghost" style="padding: 3px 10px; font-size: 11px; border-radius: 100px; ${s===u.id?"background: var(--amber-400); color: #000; font-weight: 700; border-color: var(--amber-400);":"background: var(--surface); color: var(--text-muted); border-color: var(--border);"}" onclick="window.app.setClientCategoryFilter('${n(u.id)}')">
        ${n(u.label)}
      </button>
    `).join(""),g=ae(e);return`
    <div class="bento-card" style="margin-top: 28px; padding: 14px 18px;">
      <div style="display: flex; justify-content: space-between; align-items: center; cursor: pointer; user-select: none;" onclick="window.app.toggleClientsCollapse()">
        <div>
          <div style="font-size: 14px; font-weight: 700; color: var(--text-main); display: flex; align-items: center; gap: 8px;">
            <span>AI Client Integrations</span>
            <span class="brand-badge" style="color: var(--amber-400); border-color: rgba(245, 158, 11, 0.3);">${a>0?`${a} Connected`:`${t.length} Supported`}</span>
          </div>
          <div style="font-size: 11px; color: var(--text-dim); margin-top: 2px;">
            Connect desktop IDEs, CLI assistants, and agents to Warmplane without editing config files manually.
          </div>
        </div>
        <div style="display: flex; align-items: center; gap: 8px;">
          <button class="btn btn-ghost" style="padding: 3px 8px; font-size: 11px;" onclick="event.stopPropagation(); window.app.refreshClients()">Scan</button>
          <span style="font-size: 12px; color: var(--text-dim);">${r?"Show":"Hide"}</span>
        </div>
      </div>

      ${!r?`
        <div style="margin-top: 14px; padding-top: 12px; border-top: 1px solid var(--border-subtle);">
          <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 6px;">
              ${d}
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
            <div id="servers-clients-list" style="display: flex; flex-direction: column; gap: 6px;">
              ${g}
            </div>
          </div>
        </div>
      `:""}
    </div>
  `}function _e(){let e=c.getState(),t=e.playgroundMode||"tools",r=e.capabilities||[],s=e.resources||[],a=e.prompts||[],i=e.capabilitiesHiddenByPolicy||0,o=e.resourcesHiddenByPolicy||0,l=e.promptsHiddenByPolicy||0,d=e.activeProfile,u=!!(d?e.config.profiles?.[d]:void 0),m=`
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
            <span>${i} tool${i>1?"s":""} filtered ${u?`(Profile: ${n(d)})`:"by policy"}</span>
            <a href="javascript:void(0)" onclick="window.app.switchTab('policy')" style="color: var(--amber-400); text-decoration: underline; font-weight: 600;">View Policy</a>
            ${u?`<a href="javascript:void(0)" onclick="window.app.switchTab('servers')" style="color: var(--cyan-400); text-decoration: underline; font-weight: 600; margin-left: 4px;">Servers</a>`:""}
          </div>
        `:t==="resources"&&o>0?`
          <div style="font-size: 11px; color: var(--amber-300); background: rgba(245, 158, 11, 0.1); border: 1px solid rgba(245, 158, 11, 0.25); padding: 3px 8px; border-radius: var(--radius-sm); display: flex; align-items: center; gap: 6px;">
            <span>${o} resource${o>1?"s":""} filtered ${u?`(Profile: ${n(d)})`:"by policy"}</span>
            <a href="javascript:void(0)" onclick="window.app.switchTab('policy')" style="color: var(--amber-400); text-decoration: underline; font-weight: 600;">View Policy</a>
            ${u?`<a href="javascript:void(0)" onclick="window.app.switchTab('servers')" style="color: var(--cyan-400); text-decoration: underline; font-weight: 600; margin-left: 4px;">Servers</a>`:""}
          </div>
        `:t==="prompts"&&l>0?`
          <div style="font-size: 11px; color: var(--amber-300); background: rgba(245, 158, 11, 0.1); border: 1px solid rgba(245, 158, 11, 0.25); padding: 3px 8px; border-radius: var(--radius-sm); display: flex; align-items: center; gap: 6px;">
            <span>${l} prompt${l>1?"s":""} filtered ${u?`(Profile: ${n(d)})`:"by policy"}</span>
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
  `;if(t==="resources"||t==="prompts")return`
      ${m}
      ${pt(e,t)}
    `;return`
    ${m}
    ${lt(e)}
    ${e.activeModal.kind==="batch-pipeline"?ut(e):""}
  `}function ee(e,t=!1){if(!e||!e.properties)return{};let r=e.properties||{},s=Array.isArray(e.required)?e.required:[],a={};for(let[i,o]of Object.entries(r)){let l=s.includes(i);if(t&&!l)continue;if(o.default!==void 0)a[i]=o.default;else if(Array.isArray(o.enum)&&o.enum.length>0)a[i]=o.enum[0];else if(o.examples&&Array.isArray(o.examples)&&o.examples.length>0)a[i]=o.examples[0];else if(o.example!==void 0)a[i]=o.example;else switch(o.type||"string"){case"string":a[i]=l?`sample_${i}`:"";break;case"number":case"integer":a[i]=0;break;case"boolean":a[i]=!0;break;case"array":a[i]=[];break;case"object":a[i]={};break;default:a[i]=`sample_${i}`}}return a}function lt(e){let t=e.capabilities||[],r=(e.playgroundFilters?.tools||"").trim(),s=r.toLowerCase(),a=s?t.filter((S)=>S.id.toLowerCase().includes(s)||S.summary&&S.summary.toLowerCase().includes(s)||S.server&&S.server.toLowerCase().includes(s)):t,i=e.selectedCapabilityId||(t.length>0?t[0].id:null),o=t.find((S)=>S.id===i),l=e.config.capabilityAliases?.[i],d=typeof l==="object"&&!!l?.reversibility?.testTarget,g=typeof l==="object"?l?.reversibility?.testTarget?.server:void 0,u=e.toolExecution?.status==="running",m=e.toolExecution?.result??null,f=e.capabilitiesHiddenByPolicy||0,v=e.activeProfile,p=!!(v&&e.config.profiles?.[v]),h="";if(a.length===0)h=`
      <div style="padding: 24px 16px; text-align: center; color: var(--text-dim); font-size: 11.5px;">
        ${s?`No capabilities match "${n(r)}"`:"No tools or capabilities discovered from connected servers."}
      </div>
    `;else h=a.map((S)=>`
        <div class="cap-item ${S.id===i?"active":""}" onclick="window.app.selectCapability('${n(S.id)}')">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <span style="font-weight: 600; color: var(--text-main); font-family: var(--ff-mono); font-size: 12px;">${n(S.id)}</span>
            <span style="font-size: 10px; color: var(--green-400);">${n(S.mode||"read")}</span>
          </div>
          <div style="font-size: 11px; color: var(--text-dim); margin-top: 2px;">server: ${n(S.server||"local")}</div>
        </div>
      `).join("");let y=o?.input_schema,w=y?.properties||{},k=Array.isArray(y?.required)?y.required:[],T=Object.entries(w),_="";if(T.length>0)_=`
      <div style="display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 8px; align-items: center;">
        <span style="font-size: 10px; font-weight: 700; color: var(--text-dim); text-transform: uppercase;">Fields:</span>
        ${T.map(([S,C])=>{let A=k.includes(S),P=C.type||(C.enum?"enum":"any"),H=A?"rgba(239, 68, 68, 0.15)":"rgba(148, 163, 184, 0.1)",D=A?"var(--red-400)":"var(--text-muted)",J=A?"rgba(239, 68, 68, 0.3)":"var(--border)",E=C.description?` - ${C.description}`:"";return`
            <button 
              type="button" 
              class="btn" 
              style="padding: 2px 7px; font-size: 10.5px; font-family: var(--ff-mono); background: ${H}; color: ${D}; border: 1px solid ${J}; border-radius: var(--radius-sm);"
              title="Click to insert '${n(S)}' (${n(P)}${n(E)})"
              onclick="window.app.insertPlaygroundArgKey('${n(S)}', '${n(P)}', ${n(JSON.stringify(C.default??null))})"
            >
              + ${n(S)} <span style="font-size: 9px; opacity: 0.7;">(${P}${A?" *":""})</span>
            </button>
          `}).join("")}
      </div>
    `;let x="{}";if(i&&e.playgroundArgs&&e.playgroundArgs[i]!==void 0)x=e.playgroundArgs[i];else{let S=ee(y,!1);x=JSON.stringify(S,null,2)}return`
    <div style="display: grid; grid-template-columns: 320px 1fr; gap: 16px; height: calc(100vh - 165px);">
      <!-- Left Sidebar: Capabilities Catalog -->
      <div style="background: var(--surface-card); border: 1px solid var(--border); border-radius: var(--radius-md); display: flex; flex-direction: column; overflow: hidden;">
        <div style="padding: 12px; border-bottom: 1px solid var(--border);">
          <input type="text" class="form-input" placeholder="Search ${t.length} capabilities..." value="${n(r)}" oninput="window.app.filterCapabilities(this.value)">
        </div>
        <div style="flex: 1; overflow-y: auto; padding: 8px;" id="pg-cap-list">
          ${h}
        </div>
        ${f>0?`
          <div style="padding: 8px 12px; background: rgba(245, 158, 11, 0.08); border-top: 1px solid rgba(245, 158, 11, 0.2); font-size: 11px; color: var(--amber-300); display: flex; justify-content: space-between; align-items: center;">
            <span>${f} tool${f>1?"s":""} filtered ${p?`(${n(v)})`:""}</span>
            <div style="display: flex; gap: 6px;">
              <a href="javascript:void(0)" onclick="window.app.switchTab('policy')" style="color: var(--amber-400); text-decoration: underline; font-weight: 600; font-size: 10.5px;">Policy</a>
              ${p?`<a href="javascript:void(0)" onclick="window.app.switchTab('servers')" style="color: var(--cyan-400); text-decoration: underline; font-weight: 600; font-size: 10.5px;">Servers</a>`:""}
            </div>
          </div>
        `:""}
      </div>

      <!-- Right Panel: Capability Execution & Envelope Visualizer -->
      <div style="background: var(--surface-card); border: 1px solid var(--border); border-radius: var(--radius-md); display: flex; flex-direction: column; overflow: hidden;">
        <div style="padding: 14px 18px; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center;">
          <div>
            <div style="font-size: 15px; font-weight: 700; color: var(--text-main); font-family: var(--ff-mono);" id="pg-selected-title">
              ${n(o?o.id:"No Capability Selected")}
            </div>
            <div style="font-size: 11.5px; color: var(--text-dim);" id="pg-selected-desc">
              ${n(o?o.summary||o.description:"Connect servers to inspect and execute tools")}
            </div>
          </div>
          
          <div style="display: flex; align-items: center; gap: 10px;">
            ${u?`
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
              <button class="btn btn-primary" onclick="window.app.executePlaygroundTool()" ${o?"":"disabled"}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
                Execute Capability
              </button>
            `}
            ${d?`<button class="btn btn-ghost" data-playground-action="test-undo" data-undo-alias="${n(i)}" ${u?"disabled":""} title="Runs the configured forward and inverse cycle on ${n(g)}">Test undo contract</button>`:""}
          </div>
        </div>

        <div style="flex: 1; display: grid; grid-template-columns: 1fr 1fr; overflow: hidden;">
          <!-- Request Builder -->
          <div style="padding: 16px; border-right: 1px solid var(--border); overflow-y: auto;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
              <label class="form-label" style="margin: 0;">Arguments JSON</label>
              <div style="display: flex; gap: 6px;">
                <button type="button" class="btn btn-ghost" style="padding: 2px 7px; font-size: 10.5px;" title="Fill sample payload from schema" onclick="window.app.fillPlaygroundSampleArgs(false)">Sample Template</button>
                ${k.length>0?`
                  <button type="button" class="btn btn-ghost" style="padding: 2px 7px; font-size: 10.5px;" title="Fill only required schema fields" onclick="window.app.fillPlaygroundSampleArgs(true)">Required Only</button>
                `:""}
                <button type="button" class="btn btn-ghost" style="padding: 2px 7px; font-size: 10.5px;" title="Format JSON" onclick="window.app.formatPlaygroundArgs()">Format</button>
                <button type="button" class="btn btn-ghost" style="padding: 2px 8px; font-size: 11px;" onclick="window.app.openBatchModal()">Pipeline Builder</button>
              </div>
            </div>

            ${_}

            <textarea class="form-textarea" rows="7" id="pg-args-input" oninput="window.app.updatePlaygroundArgs(this.value)">${n(x)}</textarea>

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
            ${o&&o.input_schema?`
              <div style="margin-top: 14px;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
                  <label class="form-label" style="margin: 0;">Input JSON Schema</label>
                  <span style="font-size: 10px; color: var(--text-dim); font-family: var(--ff-mono);">${T.length} field${T.length===1?"":"s"} (${k.length} required)</span>
                </div>
                <pre style="background: var(--surface); padding: 10px; border-radius: var(--radius-sm); border: 1px solid var(--border); font-size: 11px; color: var(--text-muted); max-height: 140px; overflow-y: auto;">${n(JSON.stringify(o.input_schema,null,2))}</pre>
              </div>
            `:""}
          </div>

          <!-- Response Inspector -->
          <div style="padding: 16px; background: var(--bg-app); display: flex; flex-direction: column; overflow: hidden;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
              <span style="font-size: 11px; font-weight: 600; color: var(--text-dim);">
                ${m&&(m.status===202||m.data?.resultType==="task")?"ASYNC TASK RESPONSE":"NORMALIZED EXECUTION ENVELOPE"}
              </span>
              <span id="pg-status-badge" style="font-size: 11px; font-weight: 600; color: ${m?m.status===200?"var(--green-400)":m.status===202?"var(--amber-300)":"var(--red-400)":"var(--text-dim)"}; font-family: var(--ff-mono);">
                ${m?`HTTP ${m.status} · ${m.durationMs.toFixed(1)}ms`:"READY"}
              </span>
            </div>

            ${m&&(m.status===202||m.data?.resultType==="task")?`
              <div style="margin-bottom: 12px; padding: 12px 14px; background: rgba(245, 158, 11, 0.1); border: 1px solid rgba(245, 158, 11, 0.35); border-radius: var(--radius-sm); display: flex; justify-content: space-between; align-items: center;">
                <div>
                  <div style="display: flex; align-items: center; gap: 8px;">
                    <span class="brand-badge" style="background: rgba(245, 158, 11, 0.2); color: var(--amber-300); border-color: rgba(245, 158, 11, 0.5);">
                      ${n(m.data?.task?.status||m.data?.status||"TASK_CREATED").toUpperCase()}
                    </span>
                    <span style="font-family: var(--ff-mono); font-size: 12px; font-weight: 700; color: var(--text-main);">${n(m.data?.task?.taskId||m.data?.taskId||"")}</span>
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

            <pre id="pg-response-json" style="flex: 1; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 14px; color: var(--amber-300); font-size: 11.5px; overflow-y: auto; margin: 0; white-space: pre-wrap; word-break: break-word;">${m?n(JSON.stringify(m.data,null,2)):"// Response envelope output will be formatted here"}</pre>
          </div>
        </div>
      </div>
    </div>
  `}function dt(e){return`
    ${e?`
      <div style="background: rgba(0,0,0,0.25); padding: 12px; border-radius: var(--radius-sm); border: 1px solid var(--border); margin-bottom: 14px;">
        <div style="font-size: 11px; font-weight: 600; color: var(--text-muted); text-transform: uppercase; margin-bottom: 6px;">Resource Metadata</div>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; font-size: 11.5px;">
          <div><span style="color: var(--text-muted);">Server:</span> <strong style="color: var(--text-main);">${n(e.server)}</strong></div>
          <div><span style="color: var(--text-muted);">MIME Type:</span> <strong style="color: var(--text-main);">${n(e.mime_type||"text/plain")}</strong></div>
        </div>
        ${e.description?`
          <div style="margin-top: 8px; font-size: 11.5px; color: var(--text-dim); border-top: 1px solid rgba(255,255,255,0.05); padding-top: 6px;">
            ${n(e.description)}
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
  `}function ct(e){let t="";if(e&&e.arguments&&e.arguments.length>0)t=e.arguments.map((r)=>`
      <div class="form-group" style="margin-bottom: 12px;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
          <label class="form-label" style="margin: 0; font-family: var(--ff-mono);">${n(r.name)}</label>
          ${r.required?'<span class="badge" style="background: rgba(239, 68, 68, 0.15); color: var(--red-400); font-size: 9px;">REQUIRED</span>':'<span style="font-size: 10px; color: var(--text-dim);">optional</span>'}
        </div>
        ${r.description?`<div style="font-size: 11px; color: var(--text-dim); margin-bottom: 4px;">${n(r.description)}</div>`:""}
        <input type="text" class="form-input prompt-arg-input" data-arg-name="${n(r.name)}" placeholder="Enter ${n(r.name)}..." />
      </div>
    `).join("");else if(e)t=`
      <div style="padding: 12px; background: rgba(0,0,0,0.2); border-radius: var(--radius-sm); border: 1px solid var(--border); font-size: 11.5px; color: var(--text-dim);">
        This prompt template does not require any input arguments.
      </div>
    `;return`
    <div style="font-size: 12px; font-weight: 700; color: var(--text-main); margin-bottom: 12px; text-transform: uppercase;">
      Template Arguments
    </div>
    ${t}
  `}function pt(e,t){let r=t==="resources",s=(r?e.resources:e.prompts)||[],a=(r?e.playgroundFilters?.resources:e.playgroundFilters?.prompts||"").trim(),i=a.toLowerCase(),o=i?s.filter((x)=>[x.id,x.name,r?x.uri:x.description,x.server].some((S)=>S&&S.toLowerCase().includes(i))):s,l=(r?e.resourcesHiddenByPolicy:e.promptsHiddenByPolicy)||0,d=(r?e.selectedResourceId:e.selectedPromptId)||(s.length>0?s[0].id:null),g=s.find((x)=>x.id===d),u=r?e.resourceExecution:e.promptExecution,m=u?.status==="running",f=u?.result??null,v=r?"resource":"prompt",p=i?`No ${v}s match "${a}"`:r?"No resources exposed by connected MCP servers.":"No prompt templates registered by connected MCP servers.",h=r?ie(o,d,p):ne(o,d,p),y=g?g.name||g.id:r?"No Resource Selected":"No Prompt Selected",w=g?r?g.uri:g.description||g.title||"Bind variables and render messages":r?"Select a resource from the list to read live content":"Select a prompt from the list to test",k=r?"font-size: 11.5px; color: var(--cyan-400); font-family: var(--ff-mono);":"font-size: 11.5px; color: var(--text-dim);",T=r?'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>':'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>',_=m?r?"Reading…":"Rendering…":r?"Read Resource Content":"Render Prompt Messages";return`
    <div style="display: grid; grid-template-columns: 340px 1fr; gap: 16px; height: calc(100vh - 165px);">
      ${gt(s.length,l,h,r?"pg-res-list":"pg-prompt-list",r?"filterResources":"filterPrompts",v,a)}

      <div style="background: var(--surface-card); border: 1px solid var(--border); border-radius: var(--radius-md); display: flex; flex-direction: column; overflow: hidden;">
        <div style="padding: 14px 18px; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center;">
          <div>
            <div style="font-size: 15px; font-weight: 700; color: var(--text-main); font-family: var(--ff-mono);">
              ${n(y)}
            </div>
            <div style="${k}">
              ${n(w)}
            </div>
          </div>
          <button class="btn btn-primary" onclick="window.app.${r?"executeReadResource":"executeGetPrompt"}()" ${g&&!m?"":"disabled"}>
            ${T}
            ${_}
          </button>
        </div>

        <div style="flex: 1; display: grid; grid-template-columns: 1fr 1fr; overflow: hidden;">
          <div style="padding: 16px; border-right: 1px solid var(--border); overflow-y: auto;">
            ${r?dt(g):ct(g)}
          </div>

          ${mt(f,r?"RESOURCE CONTENT ENVELOPE":"RENDERED PROMPT MESSAGES",r?"var(--cyan-400)":"#c084fc",r?'// Click "Read Resource Content" to inspect live payload':'// Click "Render Prompt Messages" to view resolved system/user messages')}
        </div>
      </div>
    </div>
  `}function ut(e){let t=e.capabilities||[],r=e.batchSteps||[];return`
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
          ${r.map((a,i)=>{let o=t.find((v)=>v.id===a.capability_id),l=o?.input_schema,d=l?.properties||{},g=Array.isArray(l?.required)?l.required:[],u=Object.entries(d),m=t.map((v)=>`
      <option value="${n(v.id)}" ${v.id===a.capability_id?"selected":""}>
        ${n(v.id)} (${n(v.server||"local")})
      </option>
    `).join(""),f="";if(u.length>0)f=`
        <div style="display: flex; flex-wrap: wrap; gap: 4px; margin-top: 6px; margin-bottom: 6px; align-items: center;">
          <span style="font-size: 9.5px; font-weight: 700; color: var(--text-dim); text-transform: uppercase;">Parameters:</span>
          ${u.map(([v,p])=>{let h=g.includes(v),y=p.type||(p.enum?"enum":"any");return`
              <span style="font-size: 9.5px; font-family: var(--ff-mono); padding: 1px 5px; background: ${h?"rgba(239, 68, 68, 0.15)":"rgba(148, 163, 184, 0.1)"}; color: ${h?"var(--red-400)":"var(--text-muted)"}; border: 1px solid ${h?"rgba(239, 68, 68, 0.3)":"var(--border)"}; border-radius: 3px;" title="${n(p.description||"")}">
                ${n(v)} (${y}${h?" *":""})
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
              ${m}
            </select>
          </div>
          <div style="display: flex; align-items: flex-end; padding-bottom: 6px;">
            <label style="display: flex; align-items: center; gap: 6px; font-size: 11.5px; color: var(--text-muted); cursor: pointer;">
              <input type="checkbox" ${a.continue_on_error?"checked":""} onchange="window.app.updateBatchStepContinueOnError(${i}, this.checked)" />
              <span>Continue pipeline on step failure</span>
            </label>
          </div>
        </div>

        ${f}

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
  `}function Ie(e){return`<div style="padding: 24px 16px; text-align: center; color: var(--text-dim); font-size: 11.5px;">${n(e)}</div>`}function gt(e,t,r,s,a,i,o=""){return`<div style="background: var(--surface-card); border: 1px solid var(--border); border-radius: var(--radius-md); display: flex; flex-direction: column; overflow: hidden;">
    <div style="padding: 12px; border-bottom: 1px solid var(--border);">
      <input type="text" class="form-input" placeholder="Search ${e} ${i}s..." value="${n(o)}" oninput="window.app.${a}(this.value)">
    </div>
    <div style="flex: 1; overflow-y: auto; padding: 8px;" id="${s}">${r}</div>
    ${t>0?`<div style="padding: 8px 12px; background: rgba(245, 158, 11, 0.08); border-top: 1px solid rgba(245, 158, 11, 0.2); font-size: 11px; color: var(--amber-300); display: flex; justify-content: space-between; align-items: center;">
      <span>${t} ${i}${t>1?"s":""} hidden by policy</span>
      <a href="javascript:void(0)" onclick="window.app.switchTab('policy')" style="color: var(--amber-400); text-decoration: underline; font-weight: 600; font-size: 10.5px;">Edit Policy</a>
    </div>`:""}
  </div>`}function mt(e,t,r,s){return`<div style="padding: 16px; background: var(--bg-app); display: flex; flex-direction: column; overflow: hidden;">
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
      <span style="font-size: 11px; font-weight: 600; color: var(--text-dim);">${t}</span>
      <span style="font-size: 11px; font-weight: 600; color: ${e?e.status===200?"var(--green-400)":"var(--red-400)":"var(--text-dim)"}; font-family: var(--ff-mono);">
        ${e?`HTTP ${e.status} · ${e.durationMs.toFixed(1)}ms`:"READY"}
      </span>
    </div>
    <pre style="flex: 1; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 14px; color: ${r}; font-size: 11.5px; overflow-y: auto; margin: 0; white-space: pre-wrap; word-break: break-word;">${e?n(JSON.stringify(e.data,null,2)):s}</pre>
  </div>`}function ie(e,t,r){let s="";if(e.length===0)s=Ie(r);else s=e.map((a)=>{let i=a.id===t?"active":"",o=a.uri?a.uri.split(":")[0]:"res";return`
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
      `}).join("");return s}function ne(e,t,r){let s="";if(e.length===0)s=Ie(r);else s=e.map((a)=>{let i=a.id===t?"active":"",o=a.arguments?a.arguments.length:0;return`
        <div class="cap-item ${i}" onclick="window.app.selectPrompt('${n(a.id)}')">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <span style="font-weight: 600; color: var(--text-main); font-family: var(--ff-mono); font-size: 12px;">${n(a.name||a.id)}</span>
            <span class="badge" style="font-size: 9.5px; background: rgba(168, 85, 247, 0.15); color: var(--purple-400);">${o} args</span>
          </div>
          <div style="font-size: 11px; color: var(--text-dim); margin-top: 2px;">${n(a.description||a.title||"Prompt template")}</div>
          <div style="font-size: 10px; color: var(--text-muted); margin-top: 4px;">server: ${n(a.server||"local")}</div>
        </div>
      `}).join("");return s}function vt(e,t){let r=e.decision_receipt,s=e.status==="pending",a=t.has(`approval:${e.id}`),i=e.receipt_delivery==="delivered"?"Delivered":e.receipt_delivery==="failed"?"Delivery failed":"No delivery recorded";return`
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
          <dt>Decided by</dt><dd>${n(r?.principal??"Awaiting decision")}</dd>
          <dt>Execution</dt><dd>${n(e.upstream_execution_state??e.execution_status??"No execution status recorded")}</dd>
          <dt>ChatOps receipt</dt><dd>${i}</dd>
        </dl>
      </div>
      ${s?`
        <button type="button" class="btn btn-primary" data-approval-choice="approve" data-approval-target="${n(e.id)}" ${a?"disabled":""}>${a?"Working…":"Approve invocation"}</button>
        <button type="button" class="btn btn-ghost" data-approval-choice="reject" data-approval-target="${n(e.id)}" ${a?"disabled":""}>Reject</button>
      `:""}
    </details>
  `}function ft(e,t){return`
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
      ${e.approvals.map((r)=>vt(r,t)).join("")}
    </section>
    ${e.taskError?`<p class="tool-pin-feedback" role="status">${n(e.taskError)}</p>`:""}
  `}function Pe(e){let t=e.tasks||[],r=new Set(e.busyActions),s=e.taskFilterStatus||"all",a=t.filter((p)=>p.status==="input_required"),i=t.filter((p)=>p.status==="working"),o=t.filter((p)=>p.status==="completed"),l=t.filter((p)=>p.status==="cancelled"),d=t.filter((p)=>p.status==="failed"),g=s==="all"?t:t.filter((p)=>p.status===s),u=e.config.policy?.require_approval||e.config.policy?.requireApproval||[],m=a.length===0?`
    <div style="padding: 36px 24px; text-align: center; background: var(--surface-card); border-radius: var(--radius-md); border: 1px dashed var(--border);">
      <div style="width: 44px; height: 44px; border-radius: 50%; background: rgba(52, 211, 153, 0.12); border: 1px solid rgba(52, 211, 153, 0.3); display: flex; align-items: center; justify-content: center; margin: 0 auto 12px; color: var(--green-400); font-size: 18px; font-weight: 700;">
        ✓
      </div>
      <div style="font-size: 14.5px; font-weight: 600; color: var(--text-main); margin-bottom: 5px;">No Tasks Awaiting Input or Approval</div>
      <div style="font-size: 11.5px; color: var(--text-dim); max-width: 520px; margin: 0 auto; line-height: 1.6;">
        Tool calls requiring Human-in-the-Loop approval or returning asynchronous <code style="color: var(--amber-300); font-family: var(--ff-mono);">input_required</code> tasks will suspend here for operator inspection, parameter editing, and response submission.
      </div>
    </div>
  `:a.map((p)=>{let h=p.inputRequests||{},y=Object.keys(h),w=y.length>0,k=Math.floor(Date.now()/1e3),T=p.expiresAtEpochSecs?Math.max(0,p.expiresAtEpochSecs-k):p.ttlMs?Math.max(0,Math.floor(p.ttlMs/1e3)):p.ttlSeconds||300,_=p.createdAtEpochSecs?new Date(p.createdAtEpochSecs*1e3).toLocaleTimeString():p.createdAt?new Date(p.createdAt).toLocaleTimeString():"—";return`
      <div class="bento-card" style="border: 1px solid rgba(245, 158, 11, 0.35); background: var(--surface-card); margin-bottom: 14px; padding: 18px;">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px;">
          <div>
            <div style="display: flex; align-items: center; gap: 8px;">
              <span class="brand-badge" style="background: rgba(245, 158, 11, 0.2); color: var(--amber-300); border-color: rgba(245, 158, 11, 0.5);">
                INPUT REQUIRED
              </span>
              <span style="font-family: var(--ff-mono); font-size: 12px; color: var(--text-muted);">${n(p.taskId)}</span>
            </div>
            <div style="margin-top: 6px; display: flex; align-items: center; gap: 8px;">
              <span style="font-size: 14.5px; font-weight: 700; color: var(--text-main); font-family: var(--ff-mono);">
                ${n(p.capabilityId||"Tool Execution")}
              </span>
              ${p.serverId?`<span style="font-size: 11px; color: var(--text-dim);">via <span style="color: var(--cyan-400); font-family: var(--ff-mono);">${n(p.serverId)}</span></span>`:""}
            </div>
          </div>

          <div style="text-align: right; font-family: var(--ff-mono); font-size: 11px; color: var(--text-dim);">
            <div>Created: <span style="color: var(--text-muted);">${_}</span></div>
            <div style="color: var(--amber-400); margin-top: 2px;">TTL Remaining: ${T}s</div>
          </div>
        </div>

        <!-- Caller Context -->
        ${p.context?`
          <div style="background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 8px 12px; font-family: var(--ff-mono); font-size: 11px; display: flex; flex-wrap: wrap; gap: 16px; margin-bottom: 12px; color: var(--text-muted);">
            ${p.context.actor_id?`<div><span style="color: var(--text-dim);">Actor:</span> <span style="color: var(--cyan-400);">${n(p.context.actor_id)}</span></div>`:""}
            ${p.context.operation_id?`<div><span style="color: var(--text-dim);">Operation:</span> <span style="color: var(--text-main);">${n(p.context.operation_id)}</span></div>`:""}
            ${p.context.grant_id?`<div><span style="color: var(--text-dim);">Grant:</span> <span style="color: var(--text-main);">${n(p.context.grant_id)}</span></div>`:""}
          </div>
        `:""}

        <!-- Dynamic Input Requests Form -->
        <div style="margin-bottom: 14px;">
          <div style="font-size: 11px; font-weight: 600; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 8px;">
            ${w?"Required Input Responses":"Input Responses Payload (JSON)"}
          </div>

          ${w?`
            <div style="display: flex; flex-direction: column; gap: 10px;">
              ${y.map((x)=>{let S=h[x]||{},C=typeof S==="string"?S:S.prompt||S.description||S.title||x,A=S.type||"text",P=S.default!==void 0?JSON.stringify(S.default):S.value!==void 0?JSON.stringify(S.value):S.sanitized_args?JSON.stringify(S.sanitized_args,null,2):"";if(A==="approval_review")return`
                    <div style="background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 10px 12px;">
                      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
                        <label style="font-size: 11.5px; font-weight: 600; color: var(--amber-300); font-family: var(--ff-mono);">${n(x)}</label>
                        <span class="brand-badge" style="font-size: 9.5px; padding: 1px 5px;">APPROVAL GATED</span>
                      </div>
                      <div style="font-size: 11px; color: var(--text-dim); margin-bottom: 6px;">${n(C)}</div>
                      <div style="margin-bottom: 8px;">
                        <label style="font-size: 10.5px; color: var(--text-dim); display: block; margin-bottom: 2px;">Decision:</label>
                        <select id="task-input-${n(p.taskId)}-${n(x)}-decision" class="form-input" style="font-size: 11.5px; font-family: var(--ff-mono); padding: 4px 8px;">
                          <option value="" selected>Choose a decision</option>
                          <option value="true">Approve &amp; Execute</option>
                          <option value="false">Reject Execution</option>
                        </select>
                      </div>
                      <div>
                        <div class="tool-pin-definition"><strong>Reviewed arguments</strong><pre tabindex="0">${n(P)}</pre></div>
                        <label class="form-label" for="task-input-${n(p.taskId)}-${n(x)}">Replacement arguments (optional)</label>
                        <textarea id="task-input-${n(p.taskId)}-${n(x)}" class="form-textarea" rows="3"></textarea>
                      </div>
                    </div>
                  `;return`
                  <div style="background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 10px 12px;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
                      <label style="font-size: 11.5px; font-weight: 600; color: var(--amber-300); font-family: var(--ff-mono);">${n(x)}</label>
                      <span class="brand-badge" style="font-size: 9.5px; padding: 1px 5px;">${n(A)}</span>
                    </div>
                    <div style="font-size: 11px; color: var(--text-dim); margin-bottom: 6px;">${n(C)}</div>
                    ${A==="confirmation"||A==="boolean"?`
                      <select id="task-input-${n(p.taskId)}-${n(x)}" class="form-input" style="font-size: 11.5px; font-family: var(--ff-mono); padding: 4px 8px;">
                        <option value="true" selected>true (Approve / Confirm)</option>
                        <option value="false">false (Reject / Deny)</option>
                      </select>
                    `:S.sanitized_args||A==="object"||A==="json"?`
                      <textarea id="task-input-${n(p.taskId)}-${n(x)}" class="form-textarea" rows="3" style="color: var(--green-400); font-family: var(--ff-mono); font-size: 11.5px;">${n(P)}</textarea>
                    `:`
                      <input id="task-input-${n(p.taskId)}-${n(x)}" type="text" class="form-input" value="${n(P)}" placeholder="Enter ${n(x)} response..." style="font-size: 11.5px; font-family: var(--ff-mono);">
                    `}
                  </div>
                `}).join("")}
            </div>
          `:`
            <textarea id="task-raw-input-${n(p.taskId)}" class="form-textarea" rows="3" style="color: var(--green-400); font-family: var(--ff-mono); font-size: 11.5px;">{}</textarea>
          `}
        </div>

        <!-- Action Footer -->
        <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 12px;">
          <div style="display: flex; align-items: center; gap: 8px;">
            <input id="task-operator-${n(p.taskId)}" type="text" class="form-input" placeholder="Operator ID" value="security-operator" style="width: 180px; padding: 5px 10px; font-size: 11px;">
          </div>

          <div style="display: flex; align-items: center; gap: 8px;">
            <button class="btn btn-danger" onclick="window.app.promptCancelTask('${n(p.taskId)}')" ${r.has(`task:${p.taskId}`)?"disabled":""}>
              ✕ Cancel Task
            </button>
            <button class="btn btn-primary" onclick="window.app.submitTaskInputResponses('${n(p.taskId)}')" ${r.has(`task:${p.taskId}`)?"disabled":""}>
              ${r.has(`task:${p.taskId}`)?"Submitting…":"✓ Submit & Resume"}
            </button>
          </div>
        </div>
      </div>
    `}).join(""),f=u.length===0?`
    <div style="color: var(--text-dim); font-size: 11.5px; line-height: 1.5; padding: 8px 0;">
      No explicit <code style="color: var(--amber-400);">require_approval</code> rules active. Gated execution rules convert matching tool calls into tasks in real-time.
    </div>
  `:u.map((p)=>`
    <div style="display: flex; justify-content: space-between; align-items: center; background: var(--surface); padding: 8px 10px; border-radius: var(--radius-sm); border: 1px solid var(--border); margin-bottom: 6px;">
      <span style="font-family: var(--ff-mono); font-size: 11.5px; color: var(--amber-300); font-weight: 500;">${n(p)}</span>
      <span class="brand-badge" style="font-size: 9.5px; padding: 1px 5px;">GATED</span>
    </div>
  `).join(""),v=g.length===0?`
    <tr>
      <td colspan="6" style="padding: 24px; text-align: center; color: var(--text-dim); font-size: 12px;">
        No tasks found matching filter "${n(s)}".
      </td>
    </tr>
  `:g.map((p)=>{let h=p.status==="completed"?"background: rgba(52, 211, 153, 0.12); color: var(--green-400); border-color: rgba(52, 211, 153, 0.3);":p.status==="working"?"background: rgba(56, 189, 248, 0.15); color: var(--cyan-400); border-color: rgba(56, 189, 248, 0.4);":p.status==="input_required"?"background: rgba(245, 158, 11, 0.2); color: var(--amber-300); border-color: rgba(245, 158, 11, 0.5);":p.status==="cancelled"?"background: rgba(148, 163, 184, 0.15); color: var(--text-muted); border-color: rgba(148, 163, 184, 0.3);":"background: rgba(248, 113, 113, 0.12); color: var(--red-400); border-color: rgba(248, 113, 113, 0.3);",y=p.progress!==void 0?Math.round(p.progress*100):p.status==="completed"?100:p.status==="working"?50:0,w=p.createdAtEpochSecs?new Date(p.createdAtEpochSecs*1e3).toLocaleTimeString():p.createdAt?new Date(p.createdAt).toLocaleTimeString():"—";return`
      <tr style="border-bottom: 1px solid rgba(255,255,255,0.03); transition: background 0.15s;" onmouseover="this.style.background='var(--surface-hover)'" onmouseout="this.style.background='transparent'">
        <td style="padding: 10px 14px;">
          <span class="brand-badge" style="${h}">
            ${p.status.toUpperCase()}
          </span>
        </td>
        <td style="padding: 10px 14px; font-family: var(--ff-mono); font-weight: 600; color: var(--text-main); font-size: 11.5px;">
          ${n(p.capabilityId||"Tool Execution")}
        </td>
        <td style="padding: 10px 14px; font-family: var(--ff-mono); color: var(--text-dim); font-size: 11px;">
          ${n(p.taskId)}
        </td>
        <td style="padding: 10px 14px; width: 140px;">
          <div style="display: flex; align-items: center; gap: 8px;">
            <div style="flex: 1; height: 6px; background: var(--surface-card); border-radius: 3px; overflow: hidden; border: 1px solid var(--border);">
              <div style="height: 100%; width: ${y}%; background: ${p.status==="completed"?"var(--green-400)":"var(--amber-400)"}; transition: width 0.3s;"></div>
            </div>
            <span style="font-size: 10.5px; font-family: var(--ff-mono); color: var(--text-muted);">${y}%</span>
          </div>
        </td>
        <td style="padding: 10px 14px; color: var(--text-dim); font-size: 11px; text-align: right;">
          ${w}
        </td>
        <td style="padding: 10px 14px; text-align: right;">
          <div style="display: inline-flex; gap: 6px; align-items: center;">
            <button class="btn btn-ghost" style="padding: 2px 8px; font-size: 10.5px;" onclick="window.app.openTaskInspectorModal('${n(p.taskId)}')">Inspect</button>
            ${p.status==="input_required"||p.status==="working"?`
              <button class="btn btn-danger" style="padding: 2px 8px; font-size: 10.5px;" onclick="window.app.promptCancelTask('${n(p.taskId)}')">Cancel</button>
            `:""}
          </div>
        </td>
      </tr>
    `}).join("");return`
    ${ft(e,r)}
    <!-- Sub-header & Actions -->
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
      <div style="display: flex; align-items: center; gap: 10px;">
        <span class="brand-badge" style="font-size: 11px; padding: 3px 10px; color: ${a.length>0?"var(--amber-300)":"var(--green-400)"}; border-color: ${a.length>0?"rgba(245, 158, 11, 0.4)":"rgba(52, 211, 153, 0.4)"}; background: ${a.length>0?"rgba(245, 158, 11, 0.1)":"rgba(52, 211, 153, 0.1)"};">
          ${a.length} ACTION REQUIRED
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
        <div class="stat-value" style="color: ${a.length>0?"var(--amber-400)":"var(--text-main)"};">${a.length}</div>
        <div class="stat-sub">Awaiting operator decision or response</div>
      </div>
      <div class="bento-card col-3">
        <div class="stat-label">Working / In-Flight</div>
        <div class="stat-value" style="color: var(--cyan-400);">${i.length}</div>
        <div class="stat-sub">Asynchronous active executions</div>
      </div>
      <div class="bento-card col-3">
        <div class="stat-label">Completed Tasks</div>
        <div class="stat-value" style="color: var(--green-400);">${o.length}</div>
        <div class="stat-sub">Finished successfully</div>
      </div>
      <div class="bento-card col-3">
        <div class="stat-label">Cancelled / Failed</div>
        <div class="stat-value" style="color: ${d.length>0?"var(--red-400)":"var(--text-muted)"};">${l.length+d.length}</div>
        <div class="stat-sub">Terminated or errored</div>
      </div>
    </div>

    <!-- Main Content Bento Split (8 cols queue / 4 cols rules) -->
    <div class="bento-grid">
      <!-- Left Column: Input Required Action Queue -->
      <div class="col-8">
        <div style="font-size: 11px; font-weight: 700; color: var(--amber-400); text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 12px;">
          Awaiting Operator Action (${a.length})
        </div>
        <div>
          ${m}
        </div>
      </div>

      <!-- Right Column: Active Governance Rules & Architecture -->
      <div class="col-4">
        <div style="font-size: 11px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 12px; display: flex; justify-content: space-between; align-items: center;">
          <span>Gating Policy Rules</span>
          <button class="btn btn-ghost" style="padding: 2px 8px; font-size: 10.5px;" onclick="window.app.switchTab('policy')">Edit in Policy →</button>
        </div>
        <div class="bento-card" style="margin-bottom: 14px;">
          ${f}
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
          \uD83D\uDCDC Task Registry (${g.length})
        </div>
        <div style="display: flex; gap: 6px; align-items: center;">
          <span style="font-size: 11px; color: var(--text-dim);">Filter Status:</span>
          <select class="form-input" style="padding: 3px 8px; font-size: 11px; width: 140px;" onchange="window.app.filterTasksByStatus(this.value)">
            <option value="all" ${s==="all"?"selected":""}>All Statuses</option>
            <option value="input_required" ${s==="input_required"?"selected":""}>input_required</option>
            <option value="working" ${s==="working"?"selected":""}>working</option>
            <option value="completed" ${s==="completed"?"selected":""}>completed</option>
            <option value="cancelled" ${s==="cancelled"?"selected":""}>cancelled</option>
            <option value="failed" ${s==="failed"?"selected":""}>failed</option>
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
            ${v}
          </tbody>
        </table>
      </div>
    </div>
  `}function Re(e){let t=[...e.undoEntries||[]].sort((i,o)=>o.created_at_ms-i.created_at_ms),r=new Set(e.busyActions);if(e.undoError)return`<section class="bento-card"><h2>Action feed unavailable</h2><p>${n(e.undoError)}</p><button class="btn btn-ghost" data-undo-action="refresh" ${e.undoLoading?"disabled":""}>Retry</button></section>`;let s=(e.tasks||[]).filter((i)=>i.phase==="pending_emission");if(t.length===0&&s.length===0&&e.undoTotal===0)return`<section class="bento-card"><h2>Action feed</h2><p>No reversible actions or held sends are currently recorded.</p><p class="text-dim">New armed inverses appear here with actor, profile, capability, and expiry. Snapshot contents and action arguments are never shown.</p><button class="btn btn-ghost" data-undo-action="refresh" ${e.undoLoading?"disabled":""}>Refresh</button></section>`;let a=new Map;for(let i of t){let o=i.work_item_id||"";a.set(o,[...a.get(o)||[],i])}return`<section class="bento-card"><header style="display:flex;justify-content:space-between;align-items:center"><div><h2>Action feed</h2><p class="text-dim">Value-free action records. Upstream state is checked by configured contracts before an inverse runs.</p></div><button class="btn btn-ghost" data-undo-action="refresh" ${e.undoLoading?"disabled":""}>Refresh</button></header>
    ${s.map((i)=>{let o=i.releaseAtMs||0,l=Math.max(0,Math.ceil((o-Date.now())/1e3)),d=Math.max(1,Math.ceil((o-(i.createdAtEpochSecs||0)*1e3)/1e3)),g=r.has(`cancel-task:${i.taskId}`);return`<article data-undo-countdown="held" data-deadline-ms="${o}" data-total-secs="${d}" style="margin-top:12px;padding:14px;border:1px solid var(--border);border-radius:var(--radius-md);background:var(--surface)"><div style="display:flex;justify-content:space-between;gap:12px"><div><span class="brand-badge">HELD SEND</span><strong style="margin-left:8px">${n(i.capabilityId||"Delayed action")}</strong><div class="text-dim" style="margin-top:6px">Actor: ${n(i.context?.actor_id||"Unknown")} · Task: ${n(i.taskId)}</div></div><div class="text-dim" data-countdown-label>${l}s until release</div></div><progress aria-label="Time until send release" value="${Math.min(l,d)}" max="${d}" style="width:100%;margin-top:10px"></progress>${i.cancellable&&l>0?`<button class="btn btn-danger" style="margin-top:12px" data-undo-action="cancel-task" data-undo-target="${n(i.taskId)}" ${g?"disabled":""}>${g?"Cancelling…":"Cancel now"}</button>`:""}</article>`}).join("")}
    ${Array.from(a.entries()).map(([i,o])=>{let l=!!i&&r.has(`rollback:${i}`);return`<section style="margin-top:18px"><header style="display:flex;justify-content:space-between;align-items:center"><strong>${i?`Work item ${n(i)}`:"Unassigned work item"}</strong>${i&&o.some((d)=>d.status==="armed"&&d.expires_at_ms>Date.now())?`<button class="btn btn-danger" data-undo-action="rollback" data-undo-target="${n(i)}" ${l?"disabled":""}>${l?"Rolling back…":"Rollback entire work item"}</button>`:""}</header>
      ${o.map((d)=>{let g=Math.max(0,Math.ceil((d.expires_at_ms-Date.now())/1e3)),u=Math.max(1,Math.ceil((d.expires_at_ms-d.created_at_ms)/1e3)),m=d.status==="armed"&&g>0,f=r.has(`undo:${d.undo_id}`);return`<article data-undo-countdown="entry" data-deadline-ms="${d.expires_at_ms}" data-total-secs="${u}" style="margin-top:10px;padding:14px;border:1px solid var(--border);border-radius:var(--radius-md);background:var(--surface)">
          <div style="display:flex;justify-content:space-between;gap:12px"><div><strong>${n(d.forward_capability)}</strong><div class="text-dim" style="margin-top:6px">Actor: ${n(d.actor_id||"Unknown")} · Profile: ${n(d.profile_id||"Default")}</div><div class="text-dim">Inverse: ${n(d.inverse_capability)}</div></div><div style="text-align:right"><span class="brand-badge">${n(d.status)}</span><div class="text-dim" data-countdown-label style="margin-top:6px">${g>0?`${g}s remaining`:"Window expired"}</div></div></div>
          <div class="text-dim" style="margin-top:10px;font-size:11px">Undo ID: ${n(d.undo_id)} · Registered ${n(new Date(d.created_at_ms).toLocaleString())}</div>
          <progress aria-label="Undo window remaining" value="${Math.min(g,u)}" max="${u}" style="width:100%;margin-top:8px"></progress>
          <div class="text-dim" style="margin-top:6px;font-size:11px">Configured inverse fields: ${n((d.change_preview||[]).join(", ")||"withheld")}</div>
          ${m?`<button class="btn btn-primary" style="margin-top:12px" data-undo-action="execute" data-undo-target="${n(d.undo_id)}" ${f?"disabled":""}>${f?"Running undo…":"Undo action"}</button>`:""}
        </article>`}).join("")}</section>`}).join("")}
    <nav aria-label="Undo history pages" style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:16px;">
      <button class="btn btn-ghost" data-undo-action="previous" ${e.undoLoading||e.undoOffset===0?"disabled":""}>Previous</button>
      <span role="status">${e.undoLoading?"Loading…":`${e.undoTotal?e.undoOffset+1:0}–${e.undoOffset+t.length} of ${e.undoTotal}`}</span>
      <button class="btn btn-ghost" data-undo-action="next" ${e.undoLoading||e.undoOffset+50>=e.undoTotal?"disabled":""}>Next</button>
    </nav>
  </section>`}function yt(e){if(!e.is_valid)return e.corrupted_at_index===void 0?"Verification failed":`Verification failed at record #${e.corrupted_at_index}`;if(e.first_retained_index===void 0)return`Chain verified (${e.total_records} events)`;return`Retained records verified (${e.total_records-e.first_retained_index} of ${e.total_records} events)`}function bt(e){if(e.status==="idle")return`
      <button class="btn btn-ghost" style="padding: 4px 10px; font-size: 11.5px;" onclick="window.app.verifyAuditChain()">
        Verify Hash Chain
      </button>
    `;if(e.status==="loading")return`
      <button class="btn btn-ghost" style="padding: 4px 10px; font-size: 11.5px;" disabled>
        Verifying…
      </button>
    `;if(e.status==="error")return`
      <button class="btn btn-ghost" style="padding: 4px 10px; font-size: 11.5px; color: var(--red-400); border-color: rgba(239, 68, 68, 0.35);" onclick="window.app.verifyAuditChain()" title="${n(e.error)}">
        Verification failed · Retry
      </button>
    `;let t=e.data,r=t.is_valid?"34, 197, 94":"239, 68, 68",s=t.is_valid?"var(--green-400)":"var(--red-400)";return`
    <div style="display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; background: rgba(${r}, 0.1); border: 1px solid rgba(${r}, 0.3); border-radius: var(--radius-sm); font-size: 11.5px; color: ${s};">
      <span style="font-weight: 600;">${yt(t)}</span>
      <button class="btn btn-ghost" style="padding: 1px 6px; font-size: 10.5px; color: inherit;" onclick="window.app.verifyAuditChain()">Re-verify</button>
    </div>
  `}function oe(e){let t=e.auditEvents||[],r=e.auditFilters,s=e.auditTotal??t.length,a=r.limit||25,i=r.offset||0,o=Math.floor(i/a)+1,l=Math.max(1,Math.ceil(s/a)),d=s===0?0:i+1,g=Math.min(i+a,s),u=`
    <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px 16px; background: rgba(18, 24, 38, 0.5); border-radius: var(--radius-md); border: 1px solid var(--border); margin-top: 16px;">
      <div style="font-size: 12px; color: var(--text-dim); display: flex; align-items: center; gap: 8px;">
        <span>Showing <strong style="color: var(--text-main);">${d}–${g}</strong> of <strong style="color: var(--text-main);">${s}</strong> events</span>
        <span style="color: var(--border);">|</span>
        <span>Page Size:</span>
        <select 
          class="form-input" 
          style="font-size: 11.5px; padding: 2px 24px 2px 8px; height: 28px; width: auto;"
          onchange="window.app.handleAuditPageSize(this.value)"
        >
          <option value="10" ${a===10?"selected":""}>10 / page</option>
          <option value="25" ${a===25?"selected":""}>25 / page</option>
          <option value="50" ${a===50?"selected":""}>50 / page</option>
          <option value="100" ${a===100?"selected":""}>100 / page</option>
        </select>
      </div>

      <div style="display: flex; align-items: center; gap: 6px;">
        <button 
          class="btn btn-ghost" 
          style="padding: 4px 8px; font-size: 11px; height: 28px;"
          ${o<=1?'disabled style="opacity: 0.4; cursor: not-allowed;"':""}
          onclick="window.app.auditGoToPage(1)"
          title="First Page"
        >
          ⏮ First
        </button>
        <button 
          class="btn btn-ghost" 
          style="padding: 4px 8px; font-size: 11px; height: 28px;"
          ${o<=1?'disabled style="opacity: 0.4; cursor: not-allowed;"':""}
          onclick="window.app.auditPrevPage()"
        >
          ◀ Prev
        </button>
        <span style="font-size: 12px; font-weight: 600; color: var(--text-main); padding: 0 8px;">
          Page ${o} of ${l}
        </span>
        <button 
          class="btn btn-ghost" 
          style="padding: 4px 8px; font-size: 11px; height: 28px;"
          ${o>=l?'disabled style="opacity: 0.4; cursor: not-allowed;"':""}
          onclick="window.app.auditNextPage()"
        >
          Next ▶
        </button>
        <button 
          class="btn btn-ghost" 
          style="padding: 4px 8px; font-size: 11px; height: 28px;"
          ${o>=l?'disabled style="opacity: 0.4; cursor: not-allowed;"':""}
          onclick="window.app.auditGoToPage(${l})"
          title="Last Page"
        >
          Last ⏭
        </button>
      </div>
    </div>
  `,m="";if(t.length===0)m=`
      <div style="padding: 48px 24px; text-align: center; color: var(--text-dim); background: var(--surface-card); border-radius: var(--radius-md); border: 1px dashed var(--border);">
        <div style="font-size: 14px; font-weight: 600; color: var(--text-main); margin-bottom: 4px;">No Matching Audit Events</div>
        <div style="font-size: 12px; max-width: 420px; margin: 0 auto;">No audit records match your currently selected filters. Try broadening your search or resetting filters.</div>
        <button class="btn btn-ghost" style="margin-top: 14px; font-size: 11.5px;" onclick="window.app.clearAuditFilters()">Reset Filters</button>
      </div>
    `;else m=t.map((f)=>{let v=new Date(Math.floor(f.timestamp_ns/1e6)).toLocaleString(),p='<span class="badge" style="background: rgba(34, 197, 94, 0.15); color: var(--green-400); font-weight: 600;">SUCCESS</span>';if(f.status==="denied")p='<span class="badge" style="background: rgba(239, 68, 68, 0.15); color: var(--red-400); font-weight: 600;">DENIED</span>';else if(f.status==="intercepted")p='<span class="badge" style="background: rgba(234, 179, 8, 0.15); color: var(--amber-300); font-weight: 600;">HITL INTERCEPT</span>';else if(f.status==="failed")p='<span class="badge" style="background: rgba(239, 68, 68, 0.15); color: var(--red-400); font-weight: 600;">FAILED</span>';else if(f.status==="cancelled")p='<span class="badge" style="background: rgba(148, 163, 184, 0.15); color: var(--text-muted); font-weight: 600;">CANCELLED</span>';let h=f.sanitized_args?JSON.stringify(f.sanitized_args):"-",y=f.actor_id||f.operator_id||"anonymous",w=f.server_id||"system",k=f.capability_id||f.event_type,T=f.execution_latency_us?`${(f.execution_latency_us/1e3).toFixed(1)}ms`:"-";return`
        <div class="bento-card" style="margin-bottom: 12px; padding: 16px; border: 1px solid var(--border); transition: border-color 0.15s ease;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
            <div style="display: flex; align-items: center; gap: 8px;">
              <span style="font-family: var(--ff-mono); font-size: 11px; font-weight: 700; color: var(--text-dim);">${n(f.id)}</span>
              ${p}
              <span style="font-size: 12px; font-weight: 600; color: var(--text-main);">${n(k)}</span>
            </div>
            <div style="display: flex; align-items: center; gap: 10px;">
              <div style="font-family: var(--ff-mono); font-size: 11px; color: var(--text-muted);">${n(v)}</div>
              <button 
                class="btn btn-ghost" 
                style="padding: 2px 8px; font-size: 11px; height: 24px;" 
                onclick="window.app.selectAuditEvent('${n(f.id)}')"
                title="Inspect event details & cryptographic payload"
              >
                Inspect
              </button>
            </div>
          </div>
          
          <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; font-size: 11.5px; background: rgba(0,0,0,0.2); padding: 8px 12px; border-radius: var(--radius-sm); margin-bottom: 8px;">
            <div><span style="color: var(--text-muted);">Actor:</span> <strong style="color: var(--text-main);">${n(y)}</strong></div>
            <div><span style="color: var(--text-muted);">Server:</span> <strong style="color: var(--cyan-400);">${n(w)}</strong></div>
            <div><span style="color: var(--text-muted);">Trace:</span> <code style="color: var(--cyan-400); font-size: 10.5px;">${n(f.trace_id)}</code></div>
            <div><span style="color: var(--text-muted);">Latency:</span> <span style="color: var(--amber-300);">${T}</span></div>
          </div>

          <div style="font-family: var(--ff-mono); font-size: 11px; color: var(--text-dim); margin-bottom: 8px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
            <span style="color: var(--text-muted);">Args:</span> ${n(h)}
          </div>

          <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 6px; font-size: 10.5px; font-family: var(--ff-mono); color: var(--text-muted);">
            <div><span style="color: var(--text-dim);">prev_hash:</span> ${n(f.prev_hash.slice(0,16))}...</div>
            <div><span style="color: var(--text-dim);">hash:</span> <span style="color: var(--green-400);">${n(f.hash.slice(0,16))}...</span></div>
          </div>
        </div>
      `}).join("");return`
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
      <h2 style="font-size: 14px; font-weight: 600; color: var(--text-main);">Sequential Audit Ledger (SHA-256 Hash Chained)</h2>
      <span style="font-size: 11.5px; color: var(--text-dim);">${t.length} events loaded on this page</span>
    </div>
    <div>
      ${m}
    </div>
    ${s>0?u:""}
  `}function Me(){let e=c.getState(),t=e.auditStats||{total_events:0,by_status:{success:0,failed:0,denied:0,intercepted:0}},{auditVerification:r,auditFilters:s}=e,a=e.activeModal.kind==="audit-event"?e.activeModal.event:null,i=Object.keys(e.config?.mcpServers||{}),o=b.getAuditExportUrl({actor_id:s.search?void 0:void 0,server_id:s.serverId!=="all"?s.serverId:void 0,event_type:s.eventType!=="all"?s.eventType:void 0,status:s.status!=="all"?s.status:void 0,search:s.search.trim()?s.search.trim():void 0},"csv"),l=b.getAuditExportUrl({server_id:s.serverId!=="all"?s.serverId:void 0,event_type:s.eventType!=="all"?s.eventType:void 0,status:s.status!=="all"?s.status:void 0,search:s.search.trim()?s.search.trim():void 0},"jsonl"),d=bt(r),g=i.map((f)=>`<option value="${n(f)}" ${s.serverId===f?"selected":""}>${n(f)}</option>`).join(""),u=`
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
            value="${n(s.search)}"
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
            <option value="all" ${s.status==="all"?"selected":""}>All Statuses</option>
            <option value="success" ${s.status==="success"?"selected":""}>Success</option>
            <option value="denied" ${s.status==="denied"?"selected":""}>Denied</option>
            <option value="intercepted" ${s.status==="intercepted"?"selected":""}>Approval Intercept</option>
            <option value="failed" ${s.status==="failed"?"selected":""}>Failed</option>
            <option value="cancelled" ${s.status==="cancelled"?"selected":""}>Cancelled</option>
          </select>
        </div>

        <!-- Event Type Filter -->
        <div>
          <select 
            class="form-input" 
            style="width: 100%; font-size: 12px; height: 32px;"
            onchange="window.app.handleAuditEventTypeFilter(this.value)"
          >
            <option value="all" ${s.eventType==="all"?"selected":""}>All Event Types</option>
            <option value="tool_execution" ${s.eventType==="tool_execution"?"selected":""}>Tool Execution</option>
            <option value="tool_intercepted_hitl" ${s.eventType==="tool_intercepted_hitl"?"selected":""}>HITL Intercept</option>
            <option value="approval_granted" ${s.eventType==="approval_granted"?"selected":""}>Approval Granted</option>
            <option value="approval_rejected" ${s.eventType==="approval_rejected"?"selected":""}>Approval Rejected</option>
            <option value="approval_expired" ${s.eventType==="approval_expired"?"selected":""}>Approval Expired</option>
            <option value="policy_violation" ${s.eventType==="policy_violation"?"selected":""}>Policy Violation</option>
            <option value="config_mutation" ${s.eventType==="config_mutation"?"selected":""}>Config Mutation</option>
            <option value="sampling_call" ${s.eventType==="sampling_call"?"selected":""}>Sampling Call</option>
            <option value="resource_access" ${s.eventType==="resource_access"?"selected":""}>Resource Access</option>
          </select>
        </div>

        <!-- Server Filter -->
        <div>
          <select 
            class="form-input" 
            style="width: 100%; font-size: 12px; height: 32px;"
            onchange="window.app.handleAuditServerFilter(this.value)"
          >
            <option value="all" ${s.serverId==="all"?"selected":""}>All MCP Servers</option>
            ${g}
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
  `,m="";if(a){let f=new Date(Math.floor(a.timestamp_ns/1e6)).toISOString();m=`
      <div style="position: fixed; inset: 0; background: rgba(0,0,0,0.7); backdrop-filter: blur(4px); z-index: 9999; display: flex; align-items: center; justify-content: center; padding: 24px;" onclick="if (event.target === this) window.app.selectAuditEvent(null)">
        <div class="bento-card" style="width: 100%; max-width: 720px; max-height: 85vh; display: flex; flex-direction: column; overflow: hidden; background: #0f172a; border: 1px solid var(--border); box-shadow: 0 20px 40px rgba(0,0,0,0.5);">
          <!-- Modal Header -->
          <div style="display: flex; justify-content: space-between; align-items: center; padding: 16px 20px; border-bottom: 1px solid var(--border);">
            <div>
              <h2 style="font-size: 15px; font-weight: 700; color: var(--text-main); margin: 0;">Audit Event Details (${n(a.id)})</h2>
            </div>
            <button class="btn btn-ghost" style="padding: 4px 8px; font-size: 14px;" onclick="window.app.selectAuditEvent(null)">✕</button>
          </div>

          <!-- Modal Body -->
          <div style="padding: 20px; overflow-y: auto; display: flex; flex-direction: column; gap: 14px; font-size: 12px;">
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; background: rgba(0,0,0,0.25); padding: 12px; border-radius: var(--radius-sm);">
              <div><span style="color: var(--text-muted);">Timestamp:</span> <strong style="color: var(--text-main); font-family: var(--ff-mono); font-size: 11px;">${n(f)}</strong></div>
              <div><span style="color: var(--text-muted);">Status:</span> <strong style="color: var(--text-main);">${n(a.status.toUpperCase())}</strong></div>
              <div><span style="color: var(--text-muted);">Event Type:</span> <strong style="color: var(--text-main);">${n(a.event_type)}</strong></div>
              <div><span style="color: var(--text-muted);">Server:</span> <strong style="color: var(--cyan-400);">${n(a.server_id||"system")}</strong></div>
              <div><span style="color: var(--text-muted);">Capability:</span> <strong style="color: var(--text-main);">${n(a.capability_id||"-")}</strong></div>
              <div><span style="color: var(--text-muted);">Actor / Operator:</span> <strong style="color: var(--text-main);">${n(a.actor_id||a.operator_id||"anonymous")}</strong></div>
              <div><span style="color: var(--text-muted);">Trace ID:</span> <code style="color: var(--cyan-400);">${n(a.trace_id)}</code></div>
              <div><span style="color: var(--text-muted);">Request ID:</span> <code style="color: var(--cyan-400);">${n(a.request_id||"-")}</code></div>
              <div><span style="color: var(--text-muted);">Client IP:</span> <span style="color: var(--text-main);">${n(a.client_ip||"-")}</span></div>
              <div><span style="color: var(--text-muted);">Latency:</span> <span style="color: var(--amber-300);">${a.execution_latency_us?`${(a.execution_latency_us/1e3).toFixed(2)} ms`:"-"}</span></div>
            </div>

            ${a.error_message?`
              <div style="background: rgba(239, 68, 68, 0.1); border: 1px solid rgba(239, 68, 68, 0.3); border-radius: var(--radius-sm); padding: 10px 12px; color: var(--red-400);">
                <div style="font-weight: 700; margin-bottom: 2px;">Error (${n(a.error_code||"ERROR")}):</div>
                <div style="font-family: var(--ff-mono); font-size: 11px;">${n(a.error_message)}</div>
              </div>
            `:""}

            <!-- Sanitized Arguments -->
            <div>
              <div style="font-weight: 600; color: var(--text-main); margin-bottom: 4px;">Sanitized Arguments</div>
              <pre style="background: rgba(0,0,0,0.4); padding: 10px; border-radius: var(--radius-sm); border: 1px solid var(--border); font-family: var(--ff-mono); font-size: 11px; max-height: 140px; overflow: auto; margin: 0; color: #cbd5e1;">${n(JSON.stringify(a.sanitized_args||{},null,2))}</pre>
            </div>

            <!-- Sanitized Response -->
            ${a.sanitized_response?`
              <div>
                <div style="font-weight: 600; color: var(--text-main); margin-bottom: 4px;">Sanitized Response</div>
                <pre style="background: rgba(0,0,0,0.4); padding: 10px; border-radius: var(--radius-sm); border: 1px solid var(--border); font-family: var(--ff-mono); font-size: 11px; max-height: 140px; overflow: auto; margin: 0; color: #cbd5e1;">${n(JSON.stringify(a.sanitized_response,null,2))}</pre>
              </div>
            `:""}

            <!-- Cryptographic Hashes -->
            <div style="background: rgba(0,0,0,0.3); padding: 12px; border-radius: var(--radius-sm); border: 1px solid var(--border);">
              <div style="font-weight: 600; color: var(--text-main); margin-bottom: 6px;">Tamper-Evidence Cryptographic Hashes</div>
              <div style="margin-bottom: 6px;">
                <span style="color: var(--text-muted); font-size: 10.5px;">Previous Chain Hash (prev_hash):</span>
                <div style="font-family: var(--ff-mono); font-size: 10.5px; color: var(--text-dim); word-break: break-all;">${n(a.prev_hash)}</div>
              </div>
              <div>
                <span style="color: var(--text-muted); font-size: 10.5px;">Record Hash Signature (hash):</span>
                <div style="font-family: var(--ff-mono); font-size: 10.5px; color: var(--green-400); word-break: break-all;">${n(a.hash)}</div>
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
        ${d}
        <a href="${o}" download class="btn btn-ghost" style="font-size: 11.5px; text-decoration: none;" title="Export current filtered view as CSV">\uD83D\uDCE5 Export CSV</a>
        <a href="${l}" download class="btn btn-ghost" style="font-size: 11.5px; text-decoration: none;" title="Export current filtered view as JSONL">\uD83D\uDCE5 Export JSONL</a>
        <button class="btn btn-primary" style="font-size: 11.5px;" onclick="window.app.refreshAuditEvents()">\uD83D\uDD04 Refresh</button>
      </div>
    </div>

    <!-- Stats summary cards -->
    <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 20px;">
      <div class="bento-card" style="padding: 14px; text-align: center;">
        <div style="font-size: 11px; color: var(--text-muted); text-transform: uppercase; font-weight: 600;">Total Events</div>
        <div style="font-size: 22px; font-weight: 800; color: var(--text-main); margin-top: 4px;">${t.total_events}</div>
      </div>
      <div class="bento-card" style="padding: 14px; text-align: center;">
        <div style="font-size: 11px; color: var(--text-muted); text-transform: uppercase; font-weight: 600;">Successful Calls</div>
        <div style="font-size: 22px; font-weight: 800; color: var(--green-400); margin-top: 4px;">${t.by_status.success}</div>
      </div>
      <div class="bento-card" style="padding: 14px; text-align: center;">
        <div style="font-size: 11px; color: var(--text-muted); text-transform: uppercase; font-weight: 600;">HITL Intercepts</div>
        <div style="font-size: 22px; font-weight: 800; color: var(--amber-300); margin-top: 4px;">${t.by_status.intercepted}</div>
      </div>
      <div class="bento-card" style="padding: 14px; text-align: center;">
        <div style="font-size: 11px; color: var(--text-muted); text-transform: uppercase; font-weight: 600;">Policy Denials</div>
        <div style="font-size: 22px; font-weight: 800; color: var(--red-400); margin-top: 4px;">${t.by_status.denied}</div>
      </div>
    </div>

    <!-- Search & Filter Toolbar -->
    ${u}

    <div id="audit-results-region">
      ${oe(e)}
    </div>

    <!-- Modal Popup for Event Inspection -->
    ${m}
  `}function Le(){let e=c.getState();if(e.configState.status!=="ready"){let x=e.configState.status==="error"?e.configState.error:"Loading configuration…";return`
    <section class="bento-card">
      <h2 class="stat-label">Configuration</h2>
      <p class="tool-pin-feedback" role="status">${n(x)}</p>
      <button type="button" class="btn btn-ghost" onclick="window.app.openTrustAccess()">Connect as trust administrator</button>
    </section>
  `}let t=e.activeProfile,r=t?e.config.profiles?.[t]:void 0,s=!!r,a=e.config.policy||{},i=r?.policy,o=s?i||{}:a,l=o.allow||[],d=o.deny||[],g=o.redact_keys||o.redactKeys||[],u=o.require_approval||o.requireApproval||[],m=l.length===0?`
    <div style="color: var(--text-dim); font-size: 12px;">${s?"No profile allow list (inherits global rules)":"No allow list (all non-denied operations permitted)"}</div>
  `:l.map((x,S)=>`
    <div style="display: flex; justify-content: space-between; align-items: center; background: var(--surface); padding: 8px 12px; border-radius: var(--radius-sm); border: 1px solid var(--border);">
      <span style="font-family: var(--ff-mono); font-size: 12px; color: var(--green-400);">✔ ${n(x)}</span>
      <button class="btn btn-ghost" style="padding: 2px 6px; font-size: 11px; color: var(--red-400);" onclick="window.app.removePolicyRule('allow', ${S})">✕</button>
    </div>
  `).join(""),f=d.length===0?`
    <div style="color: var(--text-dim); font-size: 12px;">${s?"No profile deny rules configured":"No deny rules configured"}</div>
  `:d.map((x,S)=>`
    <div style="display: flex; justify-content: space-between; align-items: center; background: var(--surface); padding: 8px 12px; border-radius: var(--radius-sm); border: 1px solid var(--border);">
      <span style="font-family: var(--ff-mono); font-size: 12px; color: var(--red-400);">✖ ${n(x)}</span>
      <button class="btn btn-ghost" style="padding: 2px 6px; font-size: 11px; color: var(--red-400);" onclick="window.app.removePolicyRule('deny', ${S})">✕</button>
    </div>
  `).join(""),v=u.length===0?`
    <div style="color: var(--text-dim); font-size: 12px;">${s?"No profile human-in-the-loop triggers configured":"No human-in-the-loop approval rules configured"}</div>
  `:u.map((x,S)=>`
    <div style="display: flex; justify-content: space-between; align-items: center; background: var(--surface); padding: 8px 12px; border-radius: var(--radius-sm); border: 1px solid var(--border);">
      <span style="font-family: var(--ff-mono); font-size: 12px; color: var(--amber-400);">${n(x)}</span>
      <button class="btn btn-ghost" style="padding: 2px 6px; font-size: 11px; color: var(--red-400);" onclick="window.app.removePolicyRule('requireApproval', ${S})">✕</button>
    </div>
  `).join(""),p=g.length===0?`
    <div style="color: var(--text-dim); font-size: 12px;">${s?"No profile key redaction patterns configured":"No key redaction patterns configured"}</div>
  `:g.map((x,S)=>`
    <span class="brand-badge" style="color: var(--amber-300); padding: 5px 10px; font-size: 11px; display: inline-flex; align-items: center; gap: 6px;">
      ${n(x)}
      <span style="cursor: pointer; color: var(--red-400); font-weight: bold;" onclick="window.app.removePolicyRule('redact', ${S})">✕</span>
    </span>
  `).join(""),h=s?`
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
  `,y=Object.keys(e.config.mcpServers||{}),w=r?.servers||[],k=s?y.filter((x)=>!w.includes(x)):[],T=s?`
    <div class="bento-card" style="margin-bottom: 16px; border: 1px solid rgba(245, 158, 11, 0.2); background: rgba(0, 0, 0, 0.2);">
      <div class="stat-header" style="display: flex; justify-content: space-between; align-items: center;">
        <span class="stat-label" style="color: var(--amber-400);">Server Boundaries (${n(t)})</span>
        <span style="font-size: 11px; color: var(--text-dim);">${w.length} of ${y.length} servers active</span>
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
            Excluded Servers (${k.length}) · Denied
          </div>
          <div style="display: flex; flex-wrap: wrap; gap: 6px; align-items: center;">
            ${k.length>0?k.map((x)=>`
              <span class="brand-badge" style="color: var(--text-muted); border-color: rgba(245, 158, 11, 0.2); background: rgba(245, 158, 11, 0.04); display: inline-flex; align-items: center; gap: 4px;">
                ${n(x)}
                <button style="background: none; border: none; color: var(--amber-400); font-size: 10px; cursor: pointer; padding: 0 2px;" title="Include in profile" onclick="window.app.toggleServerInProfile('${n(t)}', '${n(x)}', true)">+</button>
              </span>
            `).join(""):'<span style="font-size: 11px; color: var(--text-dim);">All servers included</span>'}
          </div>
        </div>
      </div>
    </div>
  `:"",_=s&&k.length>0?`
    <div style="border-top: 1px dashed var(--border); padding-top: 8px; margin-top: 8px;">
      <div style="font-size: 10.5px; color: var(--text-dim); text-transform: uppercase; font-weight: 600; margin-bottom: 6px;">
        Implicit Boundary Denials (${k.length})
      </div>
      <div style="display: flex; flex-direction: column; gap: 4px;">
        ${k.map((x)=>`
          <div style="display: flex; justify-content: space-between; align-items: center; background: rgba(245, 158, 11, 0.03); padding: 5px 8px; border-radius: var(--radius-xs); border: 1px dashed rgba(245, 158, 11, 0.2);">
            <span style="font-family: var(--ff-mono); font-size: 11px; color: var(--text-dim);">✖ ${n(x)}.*</span>
            <span style="font-size: 9.5px; color: var(--amber-400); font-family: var(--ff-mono);">server excluded</span>
          </div>
        `).join("")}
      </div>
    </div>
  `:"";return`
    ${h}

    ${T}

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
          ${_}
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
          ${v}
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
          ${p}
        </div>
        <div style="display: flex; gap: 8px; margin-top: 14px; max-width: 420px;">
          <input type="text" class="form-input" id="policy-new-redact" placeholder="e.g. token, api_key, password, secret" onkeydown="if(event.key==='Enter') window.app.submitPolicyRule('redact')">
          <button class="btn btn-ghost" onclick="window.app.submitPolicyRule('redact')">Add Key</button>
        </div>
      </div>

      ${!s?Se(a.resultSanitization):""}
      ${!s?ke(a.webhook,e.config.rbac?.enabled===!0):""}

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
  `}var ht={missing:"Approval needed",matching:"Approved",changed:"Definition changed",unavailable:"Unavailable"},le="Load definitions for servers with tool pinning enabled.";function ze(e,t){let r=t?JSON.stringify(t.value,null,2):"No definition available";return`
    <div class="tool-pin-definition">
      <strong>${e}</strong>
      ${t?"<code>"+n(t.digest)+"</code>":""}
      <pre tabindex="0">${n(r)}</pre>
    </div>
  `}function xt(e,t,r){let s=e.tool&&e.current&&e.status!=="matching";return`
    <details class="tool-pin-review">
      <summary><code>${n(e.server)}${e.tool?" / "+n(e.tool):""}</code>
        <span class="tool-pin-status" data-status="${n(e.status)}">${ht[e.status]}</span>
      </summary>
      <div class="tool-pin-comparison">
        ${ze("Observed definition",e.current)}
        ${ze("Approved definition",e.approved)}
      </div>
      ${s?`<button type="button" class="btn btn-primary" data-approve-pin="${t}" ${r?"disabled":""}>Approve this definition</button>`:""}
    </details>
  `}function He(e){e.innerHTML=`
    <h2 class="stat-label">Tool definition pins</h2>
    <form class="trust-auth-form">
      <button class="btn btn-ghost" type="submit">Load definitions</button>
    </form>
    <p class="tool-pin-feedback" role="status" aria-live="polite">${le}</p>
    <div class="tool-pin-list"></div>
  `;let t=e.querySelector("form"),r=t.querySelector('button[type="submit"]'),s=e.querySelector('[role="status"]'),a=e.querySelector(".tool-pin-list"),i=new R,o={phase:"idle",pins:[],message:le},l=c.getState().auth.trustAdmin;function d(){let v=o.phase==="loading"||o.phase==="approving";if(v)e.setAttribute("aria-busy","true");else e.removeAttribute("aria-busy");r.disabled=v,s.textContent=o.message,a.innerHTML=o.pins.map((p,h)=>xt(p,h,v)).join("")}function g(v){o=v,d()}async function u(v){let p=i.next();g({phase:"loading",pins:v?o.pins:[],message:v?o.message:"Loading definitions…"});try{let h=await b.listToolPins();if(!i.isCurrent(p))return;let y=h.pins??[];if(h.error){g({phase:"error",pins:y,message:h.error});return}let w=v??(y.length?`${y.length} definitions and server statuses loaded.`:"No tool definitions are awaiting review.");g({phase:"ready",pins:y,message:w})}catch{if(!i.isCurrent(p))return;g({phase:"error",pins:[],message:"Could not reach Warmplane. Load definitions again when the daemon is available."})}}async function m(v){if(o.phase==="loading"||o.phase==="approving")return;let p=o.pins[v];if(!p?.tool||!p.current)return;let h=i.next(),y={server:p.server,tool:p.tool,digest:p.current.digest};g({phase:"approving",pins:o.pins,approvingIndex:v,message:"Saving approval…"});try{let w=await b.approveToolPin(y);if(!i.isCurrent(h))return;await u(w.error??"Definition approved.")}catch{if(!i.isCurrent(h))return;g({phase:"error",pins:o.pins,message:"Could not reach Warmplane. Load definitions again when the daemon is available."})}}let f=c.subscribe((v)=>{if(!e.isConnected){f();return}if(v.auth.trustAdmin===l)return;if(l=v.auth.trustAdmin,i.invalidate(),l)u();else g({phase:"idle",pins:[],message:le})});if(t.addEventListener("submit",(v)=>{if(v.preventDefault(),o.phase==="loading"||o.phase==="approving")return;u()}),a.addEventListener("click",(v)=>{if(!(v.target instanceof Element))return;let p=v.target.closest("[data-approve-pin]");if(!p)return;m(Number(p.dataset.approvePin))}),l)u()}function Fe(){return`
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
        ${de("hold-window-secs","Hold window (seconds)","Duration the call waits before dispatch; must be positive.")}
      </div>

      <div data-reversibility-class="compensable" hidden>
        ${de("daily-limit","Daily limit","Maximum compensable calls in the rolling daily window; must be positive.")}
      </div>

      <div data-reversibility-class="reversible compensable" hidden>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin-bottom:14px;">
          ${de("ttl-secs","Undo window (seconds)","Optional lifetime for the registered inverse; must be positive when set.")}
          ${je("inverse-capability","Inverse capability","Canonical capability used to reverse or compensate for the call.")}
        </div>
        ${ce("inverse-args","Inverse arguments template","JSON object supporting argument, result, and snapshot template references.",`{
  "id": "\${args.id}",
  "value": "\${snapshot}"
}`)}
        ${qe("pre-snapshot","Capture pre-call state","Read state before the forward call. Its captured value can be used through ${snapshot} in the inverse arguments.")}
        ${qe("pre-undo-check","Check for state drift before undo","Read current state immediately before undo; a mismatch blocks the inverse.")}
        <section style="padding:12px 0 0;border-top:1px solid var(--border);margin-top:12px;">
          <label style="display:flex;gap:8px;align-items:center;font-size:12px;color:var(--text-main);">
            <input type="checkbox" id="test-target-enabled" onchange="window.app.updateReversibilityEditor()">
            Enable isolated undo contract testing
          </label>
          <div data-optional-field="test-target" hidden style="margin-top:10px;">
            ${Oe("test-target-server","Dedicated test server","Server used only for the isolated forward/snapshot/inverse test.")}
            ${ce("test-target-args","Fixed test arguments","JSON object sent to the forward call on the dedicated test server.",`{
  "id": "UNDO-TEST-1"
}`)}
          </div>
          <p class="text-dim" style="font-size:10px;margin:8px 0 0;">Contract testing requires a pre-call snapshot and a dedicated non-production server.</p>
        </section>
      </div>
      ${he()}
    </section>
  `}function de(e,t,r){return`<label for="${e}" style="display:block;font-size:11px;color:var(--text-dim);margin-bottom:12px;">${t}
    <input class="form-input" id="${e}" type="number" min="1" step="1" style="display:block;margin-top:4px;">
    <span class="text-dim" style="display:block;margin-top:3px;font-size:10px;">${r}</span>
  </label>`}function Oe(e,t,r){return`<label for="${e}" style="display:block;font-size:11px;color:var(--text-dim);margin-bottom:12px;">${t}
    <input class="form-input" id="${e}" type="text" style="display:block;margin-top:4px;">
    <span class="text-dim" style="display:block;margin-top:3px;font-size:10px;">${r}</span>
  </label>`}function pe(e,t,r=""){return`<div class="capability-autocomplete">
    <input class="form-input" id="${e}" type="text" role="combobox" aria-label="${t}" aria-autocomplete="list" aria-expanded="false" aria-controls="${e}-suggestions" autocomplete="off" placeholder="${r}">
    <div id="${e}-suggestions" role="listbox" aria-label="${t} suggestions" class="capability-suggestions" hidden></div>
  </div>`}function je(e,t,r){return`<div class="form-group">
    <label class="form-label" for="${e}">${t}</label>
    ${pe(e,t)}
    <span class="text-dim" style="font-size:10px;">${r}</span>
  </div>`}function ce(e,t,r,s){return`<label for="${e}" style="display:block;font-size:11px;color:var(--text-dim);margin:0 0 12px;">${t}
    <textarea class="form-input" id="${e}" rows="4" spellcheck="false" placeholder='${s}' style="display:block;margin-top:4px;width:100%;font-family:var(--ff-mono);font-size:11px;resize:vertical;"></textarea>
    <span class="text-dim" style="display:block;margin-top:3px;font-size:10px;">${r} Must be a JSON object.</span>
  </label>`}function qe(e,t,r){let s=e;return`<section style="padding:12px 0 0;border-top:1px solid var(--border);margin-top:12px;">
    <label style="display:flex;gap:8px;align-items:center;font-size:12px;color:var(--text-main);">
      <input type="checkbox" id="${e}-enabled" onchange="window.app.updateReversibilityEditor()"> ${t}
    </label>
    <div data-optional-field="${e}" hidden style="margin-top:10px;">
      ${je(`${s}-capability`,"Read capability","Canonical read capability to invoke.")}
      ${ce(`${s}-args`,"Read arguments template",r,`{
  "id": "\${args.id}"
}`)}
      ${Oe(`${s}-capture-json-path`,"Captured JSONPath (optional)","Optional JSONPath to select the value to snapshot or hash.")}
    </div>
  </section>`}var Be=[{kind:"tool",label:"Tool",color:"cyan-400",key:"capabilityAliases"},{kind:"resource",label:"Resource",color:"green-400",key:"resourceAliases"},{kind:"prompt",label:"Prompt",color:"amber-300",key:"promptAliases"}];function te(e,t){let r=Be.find((a)=>a.kind===e),s=r&&c.getState().config[r.key];return s&&Object.hasOwn(s,t)?s[t]:void 0}function De(e){let{config:t,configPath:r}=c.getState(),s=Be.flatMap(({kind:a,label:i,color:o,key:l})=>Object.entries(t[l]||{}).map(([d,g])=>{let u=typeof g==="object"?g:void 0,m=a==="tool"?u?.reversibility:void 0,f=e.get(d),v=f?.status==="running"||f?.savedAlias===JSON.stringify(g)?f:void 0,p=v?.status==="running",h=v?.status==="failed",y=`data-alias-kind="${a}" data-alias-name="${n(d)}"`;return`
        <div class="feed-row alias-row">
          <span style="color:var(--${o});">${i}</span>
          <div class="alias-row-name">
            <strong>${n(d)}</strong>
            ${m?`<span class="brand-badge">${n(m.class)}</span>`:""}
            ${u?.passthrough?'<span class="brand-badge">Passthrough</span>':""}
          </div>
          <div class="alias-row-target">
            <div>${n(u?.target??g)}</div>
            ${u?.summary?`<div class="text-dim">${n(u.summary)}</div>`:""}
          </div>
          <div class="alias-row-actions">
            <button type="button" class="btn btn-ghost" data-alias-action="edit" ${y}>Edit</button>
            ${m?.testTarget?`<button type="button" class="btn btn-ghost" data-alias-action="test" ${y} aria-disabled="${p}">${p?"Testing…":"Test saved contract"}</button>`:""}
            <button type="button" class="btn btn-ghost" data-alias-action="delete" ${y} aria-label="Delete ${n(d)}">Delete</button>
          </div>
          ${m?.testTarget?`<div role="status" class="alias-test-status${h?" alias-test-failed":""}">${n(v?.message)}</div>`:""}
        </div>`}));if(!s.length)return`<div class="bento-card text-dim">No aliases configured in ${n(r)}. Use the form above to add one.</div>`;return`<div class="alias-list">${s.join("")}</div>`}function Ne(){return`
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
          ${pe("alias-target","Canonical target","e.g. semble.search")}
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
  `}function ue(e){return document.getElementById(e.getAttribute("aria-controls")||"")}function z(e){let t=ue(e);if(t)t.hidden=!0;e.setAttribute("aria-expanded","false"),e.removeAttribute("aria-activedescendant")}function Ue(e){z(e);let t=ue(e),r=e.value.trim().toLowerCase();if(!t||r.length<2)return;let s=c.getState().capabilities.filter((a)=>[a.id,a.summary,a.description,a.server].some((i)=>i?.toLowerCase().includes(r))).slice(0,8);if(!s.length)return;t.innerHTML=s.map((a,i)=>`
    <div id="${e.id}-option-${i}" role="option" aria-selected="false"
         data-capability-id="${n(a.id)}" class="capability-option">
      <span><strong>${n(a.id)}</strong>
        <small>${n(a.summary||a.description||"")}</small></span>
      <span class="capability-option-server">${n(a.server||"local")}</span>
    </div>`).join(""),t.hidden=!1,e.setAttribute("aria-expanded","true")}function Je(e,t){e.value=t.dataset.capabilityId??e.value,z(e),e.dispatchEvent(new Event("change",{bubbles:!0}))}function Ke(e){let t=(r)=>r instanceof HTMLInputElement&&r.getAttribute("role")==="combobox"?r:null;for(let r of["input","focusin","focusout"])e.addEventListener(r,(s)=>{let a=t(s.target);if(!a)return;if(r==="focusout")z(a);else Ue(a)});e.addEventListener("mousedown",(r)=>{if(r.target instanceof Element&&r.target.closest("[data-capability-id]"))r.preventDefault()}),e.addEventListener("click",(r)=>{if(!(r.target instanceof Element))return;let s=r.target.closest("[data-capability-id]"),a=t(s?.parentElement?.previousElementSibling??null);if(s&&a)Je(a,s)}),e.addEventListener("keydown",(r)=>{let s=t(r.target);if(!s||r.isComposing)return;let a=ue(s);if(!a)return;let i=r.key==="ArrowDown"||r.key==="ArrowUp";if(i&&a.hidden)Ue(s);if(a.hidden)return;let o=s.getAttribute("aria-activedescendant"),l=[...a.querySelectorAll('[role="option"]')],d=l.findIndex((g)=>g.id===o);if(i&&l.length){r.preventDefault();let g=r.key==="ArrowDown"?(d+1)%l.length:d<=0?l.length-1:d-1;l[d]?.setAttribute("aria-selected","false"),l[g].setAttribute("aria-selected","true"),s.setAttribute("aria-activedescendant",l[g].id),l[g].scrollIntoView({block:"nearest"})}else if(r.key==="Enter"){if(r.preventDefault(),d>=0)Je(s,l[d])}else if(r.key==="Escape")r.preventDefault(),z(s);else if(r.key==="Tab")z(s)})}function Ve(){let e=c.getState(),t=e.config,r=t.profiles||{},s=Object.entries(r),a=t.mcpServers||{},i=e.activeProfile,o="";if(s.length===0)o=`
      <div style="padding: 40px; text-align: center; color: var(--text-dim); background: var(--surface-card); border-radius: var(--radius-md); border: 1px dashed var(--border);">
        <div style="font-size: 15px; color: var(--text-main); font-weight: 600; margin-bottom: 8px;">No Profiles Configured</div>
        <p style="font-size: 12px; margin-bottom: 20px; max-width: 480px; margin-left: auto; margin-right: auto;">
          Profiles allow Warmplane to serve task-specific server subsets (e.g. <code>coding</code>, <code>support</code>, <code>data</code>) from one running daemon process.
        </p>
        <button class="btn btn-primary" onclick="window.app.openAddProfileModal()">+ Create First Profile</button>
      </div>
    `;else o=s.map(([l,d])=>{let g=i===l,u=d.servers.map((w)=>`<span class="brand-badge" style="${a[w]?"color: var(--cyan-400); border-color: rgba(34, 211, 238, 0.25); background: rgba(34, 211, 238, 0.05);":"color: var(--red-400); border-color: rgba(248, 113, 113, 0.3); background: rgba(248, 113, 113, 0.05);"}">${n(w)}</span>`).join(" "),m=(e.capabilities||[]).filter((w)=>d.servers.includes(w.server)).length,f=!!d.policy,v=d.policy?.allow?.length||0,p=d.policy?.deny?.length||0,h=(d.policy?.require_approval||d.policy?.requireApproval||[]).length,y=(d.policy?.redact_keys||d.policy?.redactKeys||[]).length;return`
        <div class="bento-card" style="margin-bottom: 14px; border-left: ${g?"3px solid var(--amber-400)":"1px solid var(--border)"};">
          <div style="display: flex; justify-content: space-between; align-items: flex-start;">
            <div>
              <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 6px;">
                <span style="font-size: 16px; font-weight: 700; color: var(--text-main); font-family: var(--ff-mono);">${n(l)}</span>
                ${g?'<span class="brand-badge" style="color: var(--amber-400); border-color: rgba(245, 158, 11, 0.4); background: rgba(245, 158, 11, 0.1);">ACTIVE IN UI</span>':""}
                <span class="brand-badge">${d.servers.length} server${d.servers.length===1?"":"s"}</span>
                <span class="brand-badge" style="color: var(--text-dim);">${m} capabilities</span>
                ${f?'<span class="brand-badge" style="color: var(--green-400); border-color: rgba(34, 197, 94, 0.3); background: rgba(34, 197, 94, 0.08);">CUSTOM POLICY</span>':""}
              </div>
              <div style="font-size: 12px; color: var(--text-muted); margin-bottom: 10px;">
                ${n(d.description||"No description provided")}
              </div>
              <div style="display: flex; flex-wrap: wrap; gap: 6px; align-items: center; margin-bottom: ${f?"8px":"0"};">
                <span style="font-size: 11px; color: var(--text-dim); font-weight: 600; text-transform: uppercase;">Servers:</span>
                ${u||'<span style="font-size: 11px; color: var(--text-dim);">None</span>'}
              </div>
              ${f?`
                <div style="display: flex; flex-wrap: wrap; gap: 6px; align-items: center; font-size: 11px;">
                  <span style="color: var(--text-dim); font-weight: 600; text-transform: uppercase;">Policy Overlay:</span>
                  ${v>0?`<span class="brand-badge" style="color: var(--green-400);">Allow: ${v}</span>`:""}
                  ${p>0?`<span class="brand-badge" style="color: var(--red-400);">Deny: ${p}</span>`:""}
                  ${h>0?`<span class="brand-badge" style="color: var(--amber-400);">HITL: ${h}</span>`:""}
                  ${y>0?`<span class="brand-badge" style="color: var(--text-muted);">Redact: ${y}</span>`:""}
                  ${v===0&&p===0&&h===0&&y===0?'<span style="color: var(--text-dim);">Configured</span>':""}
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
  `}function Ge(){let e=c.getState(),t=e.secrets||[],r=e.config.mcpServers||{},s=[];for(let[u,m]of Object.entries(r)){let f=U(u,m.command,m.args);if(f){let v=Object.keys(m.env||{});for(let p of f.envFields)if(p.required&&!v.includes(p.key))s.push({server:u,key:p.key,uri:"(Not Configured)",is_vault:!1,exists:!1,backend:"Required Variable",display:`Required by ${f.name} template (${p.label})`,is_unconfigured_requirement:!0})}}let a=[...t,...s],i=a.length,o=a.filter((u)=>u.is_vault&&u.exists!==!1).length,l=a.filter((u)=>u.exists===!1).length,d=a.filter((u)=>!u.is_vault&&u.exists!==!1).length,g=a.length===0?`
    <div style="padding: 32px; text-align: center; color: var(--text-dim);">
      No environment variables or secrets configured in active servers.
    </div>
  `:a.map((u)=>{let m='<span class="brand-badge" style="color: var(--red-400); border-color: rgba(248, 113, 113, 0.4); background: rgba(248, 113, 113, 0.1);">Plaintext (Unsecured)</span>',f=u.exists===!1;if(u.is_unconfigured_requirement)m='<span class="brand-badge" style="color: var(--red-400); border-color: rgba(248, 113, 113, 0.4); background: rgba(248, 113, 113, 0.1);">Not Configured (Required)</span>';else if(f)m=`<span class="brand-badge" style="color: var(--amber-300); border-color: rgba(245, 158, 11, 0.4); background: rgba(245, 158, 11, 0.1);">Missing from ${n(u.backend)}</span>`;else if(u.is_vault)m=`<span class="brand-badge" style="color: var(--green-400); border-color: rgba(52, 211, 153, 0.3); background: rgba(52, 211, 153, 0.1);">${n(u.backend)}</span>`;return`
      <div style="display: grid; grid-template-columns: 140px 180px 1fr 180px auto; padding: 10px 16px; border-bottom: 1px solid var(--border-subtle); align-items: center; font-size: 12px;">
        <span style="font-weight: 700; color: var(--text-main);">${n(u.server)}</span>
        <span style="font-family: var(--ff-mono); color: ${f?"var(--amber-300)":"var(--amber-300)"};">${n(u.key)}</span>
        <span style="font-family: var(--ff-mono); font-size: 11px; color: ${f?"var(--red-400)":"var(--text-muted)"}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${n(u.display)}</span>
        <div>${m}</div>
        <div style="display: flex; gap: 6px; justify-content: flex-end;">
          ${u.is_unconfigured_requirement?`
            <button class="btn btn-primary" style="padding: 2px 8px; font-size: 11px;" onclick="window.app.quickVaultEnv('${n(u.server)}', '${n(u.key)}')">Configure in Keychain</button>
          `:f?`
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
        <div class="stat-value" style="color: ${l+d>0?"var(--red-400)":"var(--green-400)"};">${l+d}</div>
        <div class="stat-sub">${l>0?`${l} missing required key(s)`:d>0?"Recommend migrating to Keychain":"All credentials protected"}</div>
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
  `}var wt={"trust-access":"modal-trust-access","server-editor":"modal-add-server",templates:"modal-templates","configure-template":"modal-configure-template","profile-editor":"modal-add-profile","client-attach":"modal-client-attach","server-diagnostics":"modal-server-diagnostics","import-ecosystem":"modal-import","task-inspector":"modal-task-inspector"};function St(e,t){if(!e.editable)return e.address;return`Auto-Restart: ${t?.resilience?.autoRestart!==!1?"ENABLED":"DISABLED"}`}class We{taskGate=new R;approvalGate=new R;configGate=new R;undoGate=new R;modalGate=new R;auditGate=new R;auditVerifyGate=new R;savingTrustPolicy=!1;mutatingPolicy=!1;testingWebhook=!1;backgroundRefreshDepth=0;pendingBackgroundRender=!1;async init(){let e=window.location.port?`:${window.location.port}`:"",t=document.getElementById("daemon-port-label");if(t)t.textContent=`Daemon ${e}`;await this.refreshData(),this.initSSE(),this.bindUndoFeedActions(),this.bindApprovalActions(),this.bindBackgroundRenderFlush(),window.addEventListener("keydown",(r)=>{if(r.key==="Escape"&&c.getState().activeModal.kind!=="none")this.closeModals()}),this.render(),c.subscribe(()=>{if(this.backgroundRefreshDepth>0&&this.isEditingMainForm()){this.pendingBackgroundRender=!0;return}this.pendingBackgroundRender=!1,this.render()}),window.setInterval(()=>{this.tickUndoCountdowns()},1e3)}async withBusyAction(e,t){let r=c.getState().busyActions;if(r.includes(e))return;c.setState({busyActions:[...r,e]});try{await t()}finally{c.setState({busyActions:c.getState().busyActions.filter((s)=>s!==e)})}}tickUndoCountdowns(){if(c.getState().activeTab!=="undo")return;let e=Date.now();document.querySelectorAll("[data-undo-countdown]").forEach((t)=>{let r=Number(t.dataset.deadlineMs||0),s=Math.max(1,Number(t.dataset.totalSecs||1)),a=Math.max(0,Math.ceil((r-e)/1e3)),i=t.querySelector("[data-countdown-label]"),o=t.querySelector("progress");if(i)i.textContent=t.dataset.undoCountdown==="held"?`${a}s until release`:a>0?`${a}s remaining`:"Window expired";if(o)o.value=Math.min(a,s),o.max=s;if(a===0){let l=t.querySelector('[data-undo-action="cancel-task"], [data-undo-action="execute"]');if(l)l.disabled=!0}})}readAuthState(){return{trustAdmin:b.hasTrustToken(),approvalOperator:b.hasApprovalToken()}}isEditingMainForm(){let e=document.getElementById("app-main"),t=document.activeElement;if(!e||!(t instanceof HTMLElement)||!e.contains(t))return!1;return t.matches('input, textarea, select, [contenteditable="true"]')}bindBackgroundRenderFlush(){document.getElementById("app-main")?.addEventListener("focusout",()=>{if(!this.pendingBackgroundRender)return;queueMicrotask(()=>{if(this.pendingBackgroundRender&&!this.isEditingMainForm())this.pendingBackgroundRender=!1,this.render()})})}async runBackgroundRefresh(e){this.backgroundRefreshDepth++;try{await e()}finally{this.backgroundRefreshDepth--}}auditSearchTimeout=null;bindUndoFeedActions(){let e=document.getElementById("app-main");if(!e)return;e.addEventListener("click",(t)=>{let r=t.target;if(!(r instanceof Element))return;let s=r.closest("[data-undo-action], [data-playground-action]");if(!s||!e.contains(s))return;if(s.dataset.playgroundAction==="test-undo"&&s.dataset.undoAlias){this.testUndoContract(s.dataset.undoAlias);return}let a=s.dataset.undoAction,i=s.dataset.undoTarget;if(a==="previous"||a==="next"){let o=c.getState();if(!o.undoLoading)this.refreshUndo(Math.max(0,o.undoOffset+(a==="next"?50:-50)))}else if(a==="refresh")this.refreshUndo();else if((a==="cancel-task"||a==="rollback"||a==="execute")&&i)this.runUndoFeedAction(a,i)})}bindApprovalActions(){let e=document.getElementById("app-main");e?.addEventListener("submit",(t)=>{if(!(t.target instanceof HTMLFormElement)||t.target.id!=="approval-auth-form")return;t.preventDefault();let r=t.target.querySelector("#approval-operator-token");if(r?.value.trim())this.configGate.invalidate(),b.setApprovalToken(r.value.trim()),r.value="",c.setState({auth:this.readAuthState(),approvals:[],tasks:[],approvalError:null,taskError:null}),this.refreshData();else Promise.all([this.refreshApprovals(),this.refreshTasks()])}),e?.addEventListener("click",(t)=>{if(!(t.target instanceof Element))return;let r=t.target.closest("[data-approval-target]"),s=r?.dataset.approvalTarget;if(!s)return;if(r.dataset.approvalChoice==="approve")this.submitApproval(s);if(r.dataset.approvalChoice==="reject")this.promptReject(s)})}async refreshData(){try{let e=c.getState(),t=this.configGate.current(),r=e.auditFilters,s=e.activeProfile||void 0,[a,i,o,l,d,g,u,m,f]=await Promise.all([b.getConfig(),b.listCapabilities(s),b.listResources(s),b.listPrompts(s),b.getCatalogEvents(),b.listAuditEvents({server_id:r.serverId!=="all"?r.serverId:void 0,event_type:r.eventType!=="all"?r.eventType:void 0,status:r.status!=="all"?r.status:void 0,search:r.search.trim()?r.search.trim():void 0,limit:r.limit,offset:r.offset}),b.getAuditStats(),b.getClients().catch(()=>({ok:!1,clients:[]})),b.getSecrets().catch(()=>({ok:!1,secrets:[],keychain_service:"warmplane"})),this.refreshApprovals(),this.refreshTasks()]);if(!this.configGate.isCurrent(t)||e.activeProfile!==c.getState().activeProfile)return;let v=c.getState(),p={};if(m&&m.ok&&Array.isArray(m.clients))p.clients=m.clients;if(f&&f.ok&&Array.isArray(f.secrets))p.secrets=f.secrets;if(a.ok)p.configState=V(a.config),p.configPath=a.config_path,p.config=a.config,p.serverStatuses=a.server_statuses||{},p.circuitBreakers=a.circuit_breakers||[],p.metrics={totalCatalogRequests:a.metrics?.total_catalog_requests||0,totalEtagHits:a.metrics?.total_etag_hits||0,totalToolCalls:a.metrics?.total_tool_calls||0,totalToolDurationUs:a.metrics?.total_tool_duration_us||0};else p.configState=j(L(a,"Configuration could not be loaded."));if(i&&Array.isArray(i.capabilities)){let h=v.selectedCapabilityId,y=i.capabilities.some((w)=>w.id===h);p.capabilities=i.capabilities,p.capabilitiesHiddenByPolicy=i.hidden_by_policy||0,p.selectedCapabilityId=y?h:i.capabilities.length>0?i.capabilities[0].id:null}if(o&&Array.isArray(o.resources)){let h=v.selectedResourceId,y=o.resources.some((w)=>w.uri===h||w.id===h);p.resources=o.resources,p.resourcesHiddenByPolicy=o.hidden_by_policy||0,p.selectedResourceId=y?h:o.resources.length>0?o.resources[0].uri||o.resources[0].id||null:null}if(l&&Array.isArray(l.prompts)){let h=v.selectedPromptId,y=l.prompts.some((w)=>w.name===h||w.id===h);p.prompts=l.prompts,p.promptsHiddenByPolicy=l.hidden_by_policy||0,p.selectedPromptId=y?h:l.prompts.length>0?l.prompts[0].name||l.prompts[0].id||null:null}if(d&&Array.isArray(d.events))p.catalogEvents=d.events;if(g&&Array.isArray(g.events))p.auditEvents=g.events,p.auditTotal=g.total??g.events.length;if(u&&u.ok){if(p.auditStats=u,v.auditVerification.status==="ready"&&v.auditStats&&u.total_events!==v.auditStats.total_events)p.auditVerification=K()}c.setState(p),await this.refreshUndo()}catch(e){console.error("Failed to fetch daemon state:",e)}}async refreshAuditEvents(e=!1){let t=this.auditGate.next();try{let s=c.getState().auditFilters,[a,i]=await Promise.all([b.listAuditEvents({server_id:s.serverId!=="all"?s.serverId:void 0,event_type:s.eventType!=="all"?s.eventType:void 0,status:s.status!=="all"?s.status:void 0,search:s.search.trim()?s.search.trim():void 0,limit:s.limit,offset:s.offset}),b.getAuditStats()]);if(!this.auditGate.isCurrent(t))return;let o=c.getState(),l={};if(a&&Array.isArray(a.events))l.auditEvents=a.events,l.auditTotal=a.total??a.events.length;if(i&&i.ok){if(l.auditStats=i,o.auditVerification.status==="ready"&&o.auditStats&&i.total_events!==o.auditStats.total_events)l.auditVerification=K()}if(e&&document.activeElement?.id==="audit-search-input"){Object.assign(o,l);let g=document.getElementById("audit-results-region");if(g)g.innerHTML=oe(o);return}c.setState(l)}catch(r){console.error("Failed to refresh audit events:",r)}}handleAuditSearchInput(e){let t=c.getState();t.auditFilters={...t.auditFilters,search:e,offset:0},clearTimeout(this.auditSearchTimeout),this.auditSearchTimeout=setTimeout(()=>{this.refreshAuditEvents(!0)},250)}handleAuditStatusFilter(e){let t=c.getState();c.setState({auditFilters:{...t.auditFilters,status:e,offset:0}}),this.refreshAuditEvents()}handleAuditEventTypeFilter(e){let t=c.getState();c.setState({auditFilters:{...t.auditFilters,eventType:e,offset:0}}),this.refreshAuditEvents()}handleAuditServerFilter(e){let t=c.getState();c.setState({auditFilters:{...t.auditFilters,serverId:e,offset:0}}),this.refreshAuditEvents()}handleAuditPageSize(e){let t=parseInt(e,10)||25,r=c.getState();c.setState({auditFilters:{...r.auditFilters,limit:t,offset:0}}),this.refreshAuditEvents()}clearAuditFilters(){let e=c.getState();c.setState({auditFilters:{search:"",status:"all",eventType:"all",serverId:"all",limit:e.auditFilters.limit||25,offset:0}}),this.refreshAuditEvents()}auditPrevPage(){let e=c.getState(),{limit:t,offset:r}=e.auditFilters,s=Math.max(0,r-t);if(s!==r)c.setState({auditFilters:{...e.auditFilters,offset:s}}),this.refreshAuditEvents()}auditNextPage(){let e=c.getState(),{limit:t,offset:r}=e.auditFilters,s=e.auditTotal;if(r+t<s)c.setState({auditFilters:{...e.auditFilters,offset:r+t}}),this.refreshAuditEvents()}auditGoToPage(e){let t=c.getState(),{limit:r}=t.auditFilters,s=Math.max(0,(e-1)*r);c.setState({auditFilters:{...t.auditFilters,offset:s}}),this.refreshAuditEvents()}selectAuditEvent(e){if(!e){this.closeModals();return}let r=c.getState().auditEvents.find((s)=>s.id===e)||null;if(r)this.openModal({kind:"audit-event",event:r});else this.closeModals()}async verifyAuditChain(){if(c.getState().auditVerification.status==="loading")return;let e=this.auditVerifyGate.next();c.setState({auditVerification:O()});try{let t=await b.verifyAuditChain();if(!this.auditVerifyGate.isCurrent(e))return;if(t&&t.report)c.setState({auditVerification:V(t.report)});else c.setState({auditVerification:j("Verification report unavailable.")})}catch(t){if(console.error("Failed to verify audit chain:",t),this.auditVerifyGate.isCurrent(e))c.setState({auditVerification:j("Could not verify audit chain.")})}}async refreshCollection(e,t,r){try{let s=t(await e());if(s)c.setState(s)}catch(s){console.error(r,s)}}async refreshApprovals(){let e=this.approvalGate.next(),t="Could not load approval tickets.",r=await b.listApprovals().catch(()=>({ok:!1,approvals:[],error:"Could not load approval tickets."}));if(this.approvalGate.isCurrent(e))c.setState({approvals:r.approvals??[],approvalError:r.ok?null:L(r,"Could not load approval tickets.")})}openTrustAccess(){let e=document.querySelector("#trust-access-token"),t=document.querySelector("#trust-disconnect"),r=document.getElementById("trust-access-status");if(t)t.hidden=!b.hasTrustToken();if(r)r.textContent=b.hasTrustToken()?"Connected for this tab.":"Use a trust administrator credential to load and edit protected configuration.";if(e)e.value="";this.openModal({kind:"trust-access",submitting:!1}),e?.focus()}async connectTrustAdministrator(e){e.preventDefault();let t=c.getState().activeModal;if(t.kind==="trust-access"&&t.submitting)return;let r=e.currentTarget,s=r.querySelector("#trust-access-token"),a=r.querySelector("#trust-access-status"),i=r.querySelector("button[type=submit]"),o=s.value.trim();if(!o||i.disabled)return;c.setState({activeModal:{kind:"trust-access",submitting:!0}}),i.disabled=!0,s.readOnly=!0,a.textContent="Checking administrator access…";try{let l=await b.listToolPins(o);if(l.error){a.textContent=l.error;return}s.value="",await this.setTrustAccess(o)}catch{a.textContent="Could not verify administrator access. Check the daemon connection."}finally{if(i.disabled=!1,s.readOnly=!1,c.getState().activeModal.kind==="trust-access")c.setState({activeModal:{kind:"trust-access",submitting:!1}})}}async disconnectTrustAdministrator(){await this.setTrustAccess("")}async setTrustAccess(e){this.configGate.invalidate(),b.setTrustToken(e),c.setState({auth:this.readAuthState(),config:{mcpServers:{}},configState:O(),tasks:[],approvals:[]}),this.closeModals(),await this.refreshData()}initSSE(){try{c.setState({sseStatus:"connecting"});let e=new EventSource("/v1/resources/updates");e.onopen=()=>{if(c.getState().sseStatus!=="open")this.runBackgroundRefresh(async()=>{c.setState({sseStatus:"open"})})},e.onmessage=()=>{this.runBackgroundRefresh(async()=>{c.addEventLog("SSE","/v1/resources/updates","UPDATED","0.1ms"),await this.refreshData()})},e.addEventListener("action_capsule",()=>{this.runBackgroundRefresh(async()=>{await Promise.all([this.refreshUndo(),this.refreshTasks()])})}),e.addEventListener("error",()=>{this.runBackgroundRefresh(async()=>{if(c.setState({sseStatus:"degraded"}),c.getState().activeTab==="undo")await this.refreshUndo()})})}catch{c.setState({sseStatus:"degraded"}),console.warn("SSE connection unavailable")}}async refreshUndo(e=c.getState().undoOffset){let t=this.undoGate.next(),r=e!==c.getState().undoOffset;c.setState({undoLoading:!0,undoOffset:e,...r?{undoEntries:[]}:{}});try{let s=await b.listUndo(e,50);if(!this.undoGate.isCurrent(t))return;if(s.ok&&s.result&&e>0&&e>=s.result.total){if(e=Math.max(0,Math.floor((s.result.total-1)/50)*50),s=await b.listUndo(e,50),!this.undoGate.isCurrent(t))return}if(s.ok&&s.result&&Array.isArray(s.result.entries))c.setState({undoEntries:s.result.entries,undoOffset:e,undoTotal:s.result.total,undoLoading:!1,undoError:null});else c.setState({undoLoading:!1,undoError:s.error?.message||s.error?.code||"Undo entries could not be loaded."})}catch(s){if(this.undoGate.isCurrent(t))c.setState({undoLoading:!1,undoError:s?.message||"Undo entries could not be loaded."})}}async runUndoFeedAction(e,t){let r=e==="execute"?{prompt:"Run the configured inverse for this action?",busyKey:`undo:${t}`,run:()=>b.executeUndo(t),failurePrefix:"Undo failed",fallbackError:"Request failed",refresh:()=>this.refreshUndo()}:e==="rollback"?{prompt:"Run configured inverses for this work item in reverse order?",busyKey:`rollback:${t}`,run:()=>b.rollbackWorkItem(t),failurePrefix:"Rollback incomplete",fallbackError:"One or more inverses failed",refresh:()=>this.refreshUndo()}:{prompt:"Cancel this send before it is released?",busyKey:`cancel-task:${t}`,run:()=>b.cancelTask(t,"Cancelled from Action Feed",c.getState().activeProfile??void 0),failurePrefix:"Cancellation failed",fallbackError:"Request failed",refresh:()=>this.refreshTasks()};if(!confirm(r.prompt))return;await this.withBusyAction(r.busyKey,async()=>{let s=await r.run();if(!s.ok)alert(`${r.failurePrefix}: ${s.error?.message||s.error?.code||r.fallbackError}`);await r.refresh()})}async testUndoContract(e){if(!confirm(`Run the configured forward and inverse cycle on the test server for '${e}'?`))return;let t=await b.testUndoContract(e),r=t.result;if(t.ok&&r?.observationally_equivalent)alert(`Undo contract passed on ${r.test_server}. The observed state matches its snapshot.`);else alert(`Undo contract failed: ${r?.error_code||t.error?.message||"state did not return to its snapshot"}`)}switchTab(e){c.setState({activeTab:e}),this.refreshData()}render(){let e=c.getState(),t=document.getElementById("app-main");if(!t)return;let r=document.getElementById("trust-access-button");if(r)r.textContent=e.auth.trustAdmin?"Trust access · Connected":"Trust access";this.syncModalBackdrop(e.activeModal);let s=(e.tasks||[]).filter((g)=>g.status==="input_required").length,a=(e.approvals||[]).filter((g)=>g.status==="pending").length,i=Math.max(s,a),o=document.getElementById("nav-approvals-badge");if(o)o.textContent=i>0?`${i}`:"",o.style.display=i>0?"inline-block":"none";document.querySelectorAll(".nav-item").forEach((g)=>{if(g.getAttribute("data-tab")===e.activeTab)g.classList.add("active");else g.classList.remove("active")});let l=document.getElementById("top-title"),d={overview:"Overview",servers:"Servers",playground:"Playground",tasks:"Tasks & Approvals",undo:"Action Feed & Undo",audit:"Audit Trail",policy:"Policy & Redaction",secrets:"Secrets & Keychain",aliases:"Aliases",profiles:"Profiles"};if(l)l.textContent=d[e.activeTab]||"Warmplane";switch(this.renderTopProfileSelector(),e.activeTab){case"overview":t.innerHTML=Te();break;case"servers":t.innerHTML=Ce();break;case"playground":t.innerHTML=_e();break;case"tasks":t.innerHTML=Pe(e);break;case"undo":t.innerHTML=Re(e);break;case"audit":t.innerHTML=Me();break;case"policy":this.renderPolicyView(t);break;case"secrets":t.innerHTML=Ge();break;case"aliases":this.renderAliasStudio(t);break;case"profiles":t.innerHTML=Ve();break}}toggleClientsCollapse(){let e=c.getState().clientsCollapsed;c.setState({clientsCollapsed:!e})}async saveNewVaultSecret(){let e=document.getElementById("vault-new-key"),t=document.getElementById("vault-new-val"),r=document.getElementById("vault-new-service"),s=e?.value.trim(),a=t?.value.trim(),i=r?.value.trim()||"warmplane";if(!s||!a){alert("Key and secret value are required");return}try{let o=await b.saveSecret(s,a,i);if(o.ok){if(alert(`Secret '${s}' saved securely into OS Keychain!
Reference: ${o.uri}`),e)e.value="";if(t)t.value="";await this.refreshData()}else alert(`Failed to save secret: ${o.error}`)}catch(o){alert(`Error saving secret: ${o.message}`)}}async deleteVaultSecret(e,t){let r=t?`Are you sure you want to remove secret '${e}' from OS Keychain and server '${t}'?`:`Are you sure you want to remove secret '${e}' from OS Keychain?`;if(!confirm(r))return;try{let s=await b.deleteSecret(e);if(s.ok||s.error?.includes("not found")){if(t){let o=(c.getState().config.mcpServers||{})[t];if(o&&o.env&&o.env[e]){let l={...o.env};delete l[e];let d={...o,env:l};await b.upsertServer(t,d)}}await this.refreshData()}else alert(`Failed to delete secret: ${s.error}`)}catch(s){alert(`Error deleting secret: ${s.message}`)}}async removeSecretFromConfig(e,t){if(!confirm(`Remove environment variable '${t}' from '${e}' configuration?`))return;try{let a=(c.getState().config.mcpServers||{})[e];if(a&&a.env&&a.env[t]){let i={...a.env};delete i[t];let o={...a,env:i},l=await b.upsertServer(e,o);if(l.ok)await this.refreshData();else alert(`Failed to update server config: ${l.error}`)}}catch(r){alert(`Error removing secret from config: ${r.message}`)}}async quickVaultEnv(e,t){let r=prompt(`Enter secret value to store in OS Keychain for ${e}.${t}:`);if(!r)return;try{let s=await b.saveSecret(t,r,"warmplane");if(!s.ok){alert(`Failed to save to Keychain: ${s.error}`);return}let o=(c.getState().config.mcpServers||{})[e];if(o){let l={...o.env||{},[t]:`keychain://warmplane/${t}`},d={...o,env:l},g=await b.upsertServer(e,d);if(g.ok)await this.refreshData(),alert(`Successfully configured ${e}.${t} in OS Keychain!`);else alert(`Failed to update server config: ${g.error}`)}}catch(s){alert(`Error during migration: ${s.message}`)}}async refreshTasks(){let e=this.taskGate.next(),t=c.getState().activeProfile??void 0,r="Could not load tasks for this profile.",s=await b.listTasks(t).catch(()=>({ok:!1,tasks:[],error:"Could not load tasks for this profile."}));if(this.taskGate.isCurrent(e))c.setState({tasks:s.tasks??[],taskError:s.ok?null:L(s,"Could not load tasks for this profile.")})}filterTasksByStatus(e){c.setState({taskFilterStatus:e})}togglePlaygroundAsyncTask(e){c.setState({playgroundAsyncTask:e})}async submitTaskInputResponses(e){let r=c.getState().tasks.find((i)=>i.taskId===e)?.inputRequests||{},s=Object.keys(r),a={};if(s.length>0)for(let i of s){let o=r[i];if(o&&o.type==="approval_review"){let l=this.readTaskApproval(e,i);if(!l)return;a[i]=l}else{let l=document.getElementById(`task-input-${e}-${i}`);if(l){let d=l.value.trim();try{a[i]=JSON.parse(d)}catch{a[i]=d}}}}else{let i=document.getElementById(`task-raw-input-${e}`);if(i&&i.value.trim())try{Object.assign(a,JSON.parse(i.value.trim()))}catch{alert("Invalid JSON in raw input responses");return}}await this.withBusyAction(`task:${e}`,async()=>{try{let i=await b.updateTask(e,a,c.getState().activeProfile??void 0);if(i.ok)await Promise.all([this.refreshTasks(),this.refreshApprovals()]);else alert(`Task update failed: ${i.error?.message||i.error||"Unknown error"}`)}catch(i){alert(`Error updating task: ${i.message}`)}})}readTaskApproval(e,t){let r=document.getElementById(`task-input-${e}-${t}-decision`),s=document.getElementById(`task-input-${e}-${t}`);if(!r?.value){alert("Choose whether to approve or reject this invocation."),r?.focus();return}let a=r.value==="true",i=void 0;if(a&&s&&s.value.trim())try{i=JSON.parse(s.value.trim())}catch{alert("Invalid JSON in parameters editor");return}return{approved:a,modified_args:i,reason:a?void 0:"Operator rejected execution via Tasks review"}}async promptCancelTask(e){let t=prompt("Reason for cancelling task:");if(t===null)return;await this.withBusyAction(`task:${e}`,async()=>{try{let r=await b.cancelTask(e,t||void 0,c.getState().activeProfile??void 0);if(r.ok)await this.refreshTasks();else alert(`Task cancellation failed: ${r.error?.message||r.error||"Unknown error"}`)}catch(r){alert(`Error cancelling task: ${r.message}`)}})}async openTaskInspectorModal(e){if(!document.getElementById("modal-task-inspector"))return;let r=document.getElementById("modal-task-title"),s=document.getElementById("modal-task-body"),a=document.getElementById("modal-task-footer");if(r)r.textContent=`Task Inspector: ${e}`;if(s)s.innerHTML=`
        <div style="padding: 30px; text-align: center; color: var(--text-dim); font-family: var(--ff-mono); font-size: 12px;">
          ⏳ Fetching task execution record...
        </div>
      `;if(a)a.innerHTML="";let i=this.modalGate.next();c.setState({activeModal:{kind:"task-inspector",taskId:e,state:O()}});try{let o=await b.getTask(e,c.getState().activeProfile??void 0);if(!this.modalGate.isCurrent(i))return;if(!o.ok||!o.task){let w=o.error?.message||"Task not found in runtime registry";if(c.setState({activeModal:{kind:"task-inspector",taskId:e,state:j(w)}}),s)s.innerHTML=`
            <div style="background: rgba(248, 113, 113, 0.12); border: 1px solid rgba(248, 113, 113, 0.3); border-radius: var(--radius-sm); padding: 16px; color: var(--red-400);">
              <div style="font-weight: 700; margin-bottom: 6px;">Failed to load task snapshot</div>
              <div style="font-family: var(--ff-mono); font-size: 11.5px;">${n(w)}</div>
            </div>
          `;return}let l=o.task;c.setState({activeModal:{kind:"task-inspector",taskId:e,state:V(l)}});let d=l.progress!==void 0?Math.round(l.progress*100):l.status==="completed"?100:l.status==="working"?50:0,g=Math.floor(Date.now()/1e3),u=l.expiresAtEpochSecs?Math.max(0,l.expiresAtEpochSecs-g):l.ttlSeconds||300,m=l.status==="completed"||l.status==="cancelled"||l.status==="failed",f=l.status==="completed"?"var(--green-400)":l.status==="working"?"var(--cyan-400)":l.status==="input_required"?"var(--amber-300)":l.status==="cancelled"?"var(--text-muted)":"var(--red-400)",v=l.status==="completed"?"rgba(52, 211, 153, 0.15)":l.status==="working"?"rgba(56, 189, 248, 0.15)":l.status==="input_required"?"rgba(245, 158, 11, 0.18)":l.status==="cancelled"?"rgba(148, 163, 184, 0.15)":"rgba(248, 113, 113, 0.15)",p=!!l.error,h=l.result!==void 0&&l.result!==null,y=l.inputRequests&&Object.keys(l.inputRequests).length>0;if(s)s.innerHTML=`
          <!-- Status Banner & Top Metrics -->
          <div style="display: flex; justify-content: space-between; align-items: center; background: var(--surface-card); border: 1px solid var(--border); border-radius: var(--radius-md); padding: 12px 16px; margin-bottom: 14px;">
            <div>
              <div style="display: flex; align-items: center; gap: 8px;">
                <span class="brand-badge" style="background: ${v}; color: ${f}; border-color: ${f}; font-size: 11px;">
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
              ${!m?`<div style="color: var(--amber-400); margin-top: 2px;">TTL: ${u}s remaining</div>`:""}
            </div>
          </div>

          <!-- Progress Bar -->
          <div style="margin-bottom: 16px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px; font-family: var(--ff-mono); font-size: 11px;">
              <span style="color: var(--text-muted); text-transform: uppercase; font-weight: 600;">Execution Progress</span>
              <span style="color: ${f}; font-weight: 700;">${d}% ${l.total?`(step ${Math.round((l.progress||0)*l.total)} of ${l.total})`:""}</span>
            </div>
            <div style="height: 8px; background: var(--surface-card); border-radius: 4px; overflow: hidden; border: 1px solid var(--border);">
              <div style="height: 100%; width: ${d}%; background: ${f}; transition: width 0.3s;"></div>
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
          ${p?`
            <div style="background: rgba(248, 113, 113, 0.1); border: 1px solid rgba(248, 113, 113, 0.3); border-radius: var(--radius-sm); padding: 12px; margin-bottom: 14px;">
              <div style="font-size: 11px; font-weight: 700; color: var(--red-400); text-transform: uppercase; margin-bottom: 6px;">
                Failure / Cancellation Trace
              </div>
              <pre style="font-family: var(--ff-mono); font-size: 11.5px; color: var(--red-300); white-space: pre-wrap; word-break: break-word; margin: 0;">${n(typeof l.error==="string"?l.error:JSON.stringify(l.error,null,2))}</pre>
            </div>
          `:""}

          <!-- Input Requests (if awaiting input) -->
          ${y?`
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
              ${h?"Output Result Payload":"State Details"}
            </div>
            <pre style="background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 12px; font-family: var(--ff-mono); font-size: 11.5px; color: var(--text-main); white-space: pre-wrap; word-break: break-word; max-height: 220px; overflow-y: auto; margin: 0;">${n(h?JSON.stringify(l.result,null,2):l.status==="working"?"Task execution is currently in-flight in background worker pool.":"No output payload recorded.")}</pre>
          </div>
        `;if(a)a.innerHTML=`
          <div>
            ${!m?`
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
        `}catch(o){if(!this.modalGate.isCurrent(i))return;if(c.setState({activeModal:{kind:"task-inspector",taskId:e,state:j(o.message)}}),s)s.innerHTML=`
          <div style="color: var(--red-400); font-family: var(--ff-mono); font-size: 11.5px;">
            Failed to inspect task: ${n(o.message)}
          </div>
        `}}async submitApproval(e){let t=document.getElementById(`appr-args-${e}`),r=void 0;if(t&&t.value.trim())try{r=JSON.parse(t.value.trim())}catch{alert("Invalid JSON in arguments editor");return}await this.withBusyAction(`approval:${e}`,async()=>{let s=await b.approveTicket(e,r);if(s.ok)await this.refreshApprovals(),await this.refreshTasks();else alert(`Approval failed: ${s.error?.message||"Unknown error"}`)})}async promptReject(e){let t=prompt("Reason for rejection (will be returned to the calling agent):");if(t===null)return;await this.withBusyAction(`approval:${e}`,async()=>{let r=await b.rejectTicket(e,t);if(r.ok)await this.refreshApprovals(),await this.refreshTasks();else alert(`Rejection failed: ${r.error?.message||"Unknown error"}`)})}setPlaygroundMode(e){c.setState({playgroundMode:e})}selectCapability(e){c.setState({selectedCapabilityId:e});let t=c.getState().capabilities.find((s)=>s.id===e),r=document.getElementById("pg-args-input");if(t){let s=ee(t.input_schema,!1),a=JSON.stringify(s,null,2);if(r)r.value=a;let i={...c.getState().playgroundArgs||{}};i[e]=a,c.getState().playgroundArgs=i}}selectResource(e){c.setState({selectedResourceId:e})}selectPrompt(e){c.setState({selectedPromptId:e})}filterCatalog(e,t,r,s,a){let i=e.toLowerCase().trim(),o=t.filter((d)=>[d.id,d.name,d[r],d.server].some((g)=>g&&g.toLowerCase().includes(i))),l=document.getElementById(s);if(l)l.innerHTML=a(o)}filterResources(e){let t=c.getState();t.playgroundFilters={...t.playgroundFilters,resources:e},this.filterCatalog(e,t.resources||[],"uri","pg-res-list",(r)=>ie(r,t.selectedResourceId,`No resources match "${e}"`))}filterPrompts(e){let t=c.getState();t.playgroundFilters={...t.playgroundFilters,prompts:e},this.filterCatalog(e,t.prompts||[],"description","pg-prompt-list",(r)=>ne(r,t.selectedPromptId,`No prompts match "${e}"`))}updatePlaygroundArgs(e){let t=c.getState(),r=t.selectedCapabilityId||(t.capabilities[0]?t.capabilities[0].id:null);if(!r)return;let s={...t.playgroundArgs||{}};s[r]=e,t.playgroundArgs=s}fillPlaygroundSampleArgs(e=!1){let t=c.getState(),r=t.selectedCapabilityId||(t.capabilities[0]?t.capabilities[0].id:null),s=t.capabilities.find((l)=>l.id===r),a=document.getElementById("pg-args-input");if(!a)return;if(!s||!s.input_schema){if(a.value="{}",r){let l={...t.playgroundArgs||{}};l[r]="{}",t.playgroundArgs=l}return}let i=ee(s.input_schema,e),o=JSON.stringify(i,null,2);if(a.value=o,r){let l={...t.playgroundArgs||{}};l[r]=o,t.playgroundArgs=l}}formatPlaygroundArgs(){let e=c.getState(),t=e.selectedCapabilityId||(e.capabilities[0]?e.capabilities[0].id:null),r=document.getElementById("pg-args-input");if(r)try{let s=JSON.parse(r.value||"{}"),a=JSON.stringify(s,null,2);if(r.value=a,t){let i={...e.playgroundArgs||{}};i[t]=a,e.playgroundArgs=i}}catch(s){alert(`Cannot format JSON: ${s.message}`)}}insertPlaygroundArgKey(e,t,r){let s=c.getState(),a=s.selectedCapabilityId||(s.capabilities[0]?s.capabilities[0].id:null),i=document.getElementById("pg-args-input");if(i){let o={};try{o=JSON.parse(i.value||"{}")}catch{o={}}if(o[e]===void 0)if(r!==null&&r!==void 0)o[e]=r;else switch(t){case"string":o[e]=`sample_${e}`;break;case"number":case"integer":o[e]=0;break;case"boolean":o[e]=!0;break;case"array":o[e]=[];break;case"object":o[e]={};break;default:o[e]=`sample_${e}`}let l=JSON.stringify(o,null,2);if(i.value=l,a){let d={...s.playgroundArgs||{}};d[a]=l,s.playgroundArgs=d}}}fillBatchStepSampleArgs(e){let t=c.getState(),r=[...t.batchSteps||[]],s=r[e];if(!s||!s.capability_id)return;let a=t.capabilities.find((d)=>d.id===s.capability_id);if(!a||!a.input_schema)return;let i=a.input_schema.properties||{},o={};for(let[d,g]of Object.entries(i))if(g.default!==void 0)o[d]=g.default;else if(Array.isArray(g.enum)&&g.enum.length>0)o[d]=g.enum[0];else switch(g.type||"string"){case"string":o[d]=`sample_${d}`;break;case"number":case"integer":o[d]=0;break;case"boolean":o[d]=!0;break;case"array":o[d]=[];break;case"object":o[d]={};break;default:o[d]=`sample_${d}`}let l=JSON.stringify(o,null,2);r[e]={...r[e],argsJson:l},c.setState({batchSteps:r})}filterCapabilities(e){let t=c.getState();t.playgroundFilters={...t.playgroundFilters,tools:e};let r=e.toLowerCase().trim(),a=t.capabilities.filter((o)=>o.id.toLowerCase().includes(r)||o.summary&&o.summary.toLowerCase().includes(r)||o.server&&o.server.toLowerCase().includes(r)),i=document.getElementById("pg-cap-list");if(i)if(a.length===0)i.innerHTML=`
          <div style="padding: 24px 16px; text-align: center; color: var(--text-dim); font-size: 11.5px;">
            No capabilities match "${n(e)}"
          </div>
        `;else i.innerHTML=a.map((o)=>`
          <div class="cap-item ${o.id===c.getState().selectedCapabilityId?"active":""}" onclick="window.app.selectCapability('${n(o.id)}')">
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <span style="font-weight: 600; color: var(--text-main); font-family: var(--ff-mono); font-size: 12px;">${n(o.id)}</span>
              <span style="font-size: 10px; color: var(--green-400);">${n(o.mode||"read")}</span>
            </div>
            <div style="font-size: 11px; color: var(--text-dim); margin-top: 2px;">server: ${n(o.server||"local")}</div>
          </div>
        `).join("")}async executePlaygroundTool(){let e=c.getState();if(e.toolExecution.status==="running")return;let t=e.selectedCapabilityId||(e.capabilities[0]?e.capabilities[0].id:null);if(!t)return;let r=document.getElementById("pg-args-input")?.value||"{}",s=document.getElementById("pg-context-input")?.value||void 0,a=document.getElementById("pg-jsonpath-input")?.value.trim()||void 0,i=document.getElementById("pg-limit-lines-input")?.value.trim()||void 0,o=document.getElementById("pg-truncate-bytes-input")?.value.trim()||void 0,l={};try{l=JSON.parse(r)}catch{alert("Invalid arguments JSON object");return}if(a)l._jsonpath=a;if(i&&!isNaN(Number(i)))l._limit_lines=Number(i);if(o&&!isNaN(Number(o)))l._truncate_bytes=Number(o);let d=`op-${Date.now()}`;c.setState({toolExecution:{status:"running",requestId:d,result:e.toolExecution.result}});let g=e.activeProfile||void 0,u=e.playgroundAsyncTask||!1;try{let m=await b.callCapability({capability_id:t,args:l,request_id:d,async_task:u?!0:void 0,context:{operation_id:s||d}},g);if(c.setState({toolExecution:{status:"idle",result:{status:m.status,durationMs:m.durationMs,data:m.data}}}),m.status===202||m.data?.resultType==="task")this.refreshTasks();c.addEventLog("POST",`/v1/tools/call → ${t}`,m.status===200?"200 OK":`HTTP ${m.status}`,`${m.durationMs.toFixed(1)}ms`),b.getConfig().then((f)=>{if(f.ok&&f.circuit_breakers)c.setState({circuitBreakers:f.circuit_breakers})})}catch(m){c.setState({toolExecution:{status:"idle",result:{status:500,durationMs:0,data:{error:m.toString()}}}})}}async cancelActiveOperation(){let e=c.getState().toolExecution,t=e.status==="running"?e.requestId:void 0;if(t)try{await b.cancelOperation(t)}catch(r){console.warn("Failed to send cancel signal:",r)}c.setState({toolExecution:{status:"idle",result:{status:499,durationMs:0,data:{ok:!1,error:{code:"CANCELLED",message:"Operation cancelled by operator"}}}}})}openBatchModal(){let e=c.getState(),t=e.batchSteps;if(!t||t.length===0){t=[{id:"step_1",capability_id:e.selectedCapabilityId||(e.capabilities[0]?e.capabilities[0].id:""),argsJson:"{}",continue_on_error:!1},{id:"step_2",capability_id:"",argsJson:"{}",continue_on_error:!0}],c.setState({batchSteps:t,activeModal:{kind:"batch-pipeline"}});return}this.openModal({kind:"batch-pipeline"})}closeBatchModal(){this.closeModals()}addBatchStep(){let t=[...c.getState().batchSteps||[]],r=t.length+1;t.push({id:`step_${r}`,capability_id:"",argsJson:"{}",continue_on_error:!1}),c.setState({batchSteps:t})}removeBatchStep(e){let r=[...c.getState().batchSteps||[]];if(r.length<=1){alert("Pipeline must contain at least one execution step.");return}r.splice(e,1);let s=r.map((a,i)=>({...a,id:`step_${i+1}`}));c.setState({batchSteps:s})}updateBatchStepCapability(e,t){this.updateBatchStep(e,{capability_id:t})}updateBatchStepContinueOnError(e,t){this.updateBatchStep(e,{continue_on_error:t})}updateBatchStep(e,t){let r=[...c.getState().batchSteps];if(r[e])r[e]={...r[e],...t},c.setState({batchSteps:r})}updateBatchStepArgs(e,t){let r=c.getState(),s=[...r.batchSteps||[]];if(s[e])s[e]={...s[e],argsJson:t},r.batchSteps[e].argsJson=t}appendBatchVariable(e,t){let s=[...c.getState().batchSteps||[]],a=document.getElementById(`batch-step-args-${e}`);if(a){let i=a.value,o=a.selectionStart||i.length,l=a.selectionEnd||i.length,d=i.substring(0,o)+t+i.substring(l);if(a.value=d,s[e])s[e]={...s[e],argsJson:d},c.setState({batchSteps:s})}}async executeBatchPipeline(){let e=c.getState(),t=e.batchSteps||[],r=[];for(let a=0;a<t.length;a++){let i=t[a];if(!i.capability_id){alert(`Please select a capability for Step ${a+1}`);return}let o={};try{o=JSON.parse(i.argsJson||"{}")}catch{alert(`Invalid JSON in Step ${a+1} arguments`);return}r.push({id:i.id||`step_${a+1}`,capability_id:i.capability_id,args:o,continue_on_error:i.continue_on_error})}if(e.toolExecution.status==="running")return;this.closeModals(),c.setState({toolExecution:{status:"running",result:e.toolExecution.result}});let s=e.activeProfile||void 0;try{let a=await b.batchCallCapabilities(r,s);c.setState({toolExecution:{status:"idle",result:{status:a.status,durationMs:a.durationMs,data:a.data}}}),c.addEventLog("POST",`/v1/tools/batch_call (${t.length} steps)`,a.status===200?"200 OK":`HTTP ${a.status}`,`${a.durationMs.toFixed(1)}ms`)}catch(a){c.setState({toolExecution:{status:"idle",result:{status:500,durationMs:0,data:{error:a.toString()}}}})}}async executeCatalogRequest(e,t,r){let s=c.getState()[e];if(s.status==="running")return;c.setState({[e]:{status:"running",result:s.result}});try{let a=await r();c.setState({[e]:{status:"idle",result:a}}),c.addEventLog("POST",t,a.status===200?"200 OK":`HTTP ${a.status}`,`${a.durationMs.toFixed(1)}ms`)}catch(a){c.setState({[e]:{status:"idle",result:{status:500,durationMs:0,data:{error:a.toString()}}}})}}async executeReadResource(){let e=c.getState(),t=e.selectedResourceId||(e.resources[0]?e.resources[0].id:null);if(!t)return;let r=document.getElementById("pg-res-jsonpath-input")?.value.trim()||void 0,s=document.getElementById("pg-res-lines-input")?.value.trim()||void 0,a=document.getElementById("pg-res-bytes-input")?.value.trim()||void 0,i={resource_id:t};if(r)i._jsonpath=r;if(s&&!isNaN(Number(s)))i._limit_lines=Number(s);if(a&&!isNaN(Number(a)))i._truncate_bytes=Number(a);let o=e.activeProfile||void 0;await this.executeCatalogRequest("resourceExecution",`/v1/resources/read → ${t}`,()=>b.readResource({resource_id:t,input_responses:i},o))}async executeGetPrompt(){let e=c.getState(),t=e.selectedPromptId||(e.prompts[0]?e.prompts[0].id:null);if(!t)return;let r=document.querySelectorAll(".prompt-arg-input"),s={};r.forEach((i)=>{let o=i,l=o.getAttribute("data-arg-name");if(l&&o.value.trim())s[l]=o.value.trim()});let a=e.activeProfile||void 0;await this.executeCatalogRequest("promptExecution",`/v1/prompts/get → ${t}`,()=>b.getPrompt({prompt_id:t,arguments:s},a))}toggleBatchPlayground(){let e=document.getElementById("pg-args-input");if(!e)return;let t=[{id:"step_1",capability_id:"sqlite.read_query",args:{query:"SELECT * FROM users LIMIT 2"}},{id:"step_2",capability_id:"github.issues.search",args:{query:"label:bug"},continue_on_error:!0}];e.value=JSON.stringify(t,null,2)}async submitPolicyRule(e){let t=e==="allow"?"policy-new-allow":e==="deny"?"policy-new-deny":e==="redact"?"policy-new-redact":"policy-new-requireApproval",r=document.getElementById(t);if(!r)return;let s=r.value.trim();if(!s)return;await this.addPolicyRule(e,s),r.value=""}async addPolicyRule(e,t){let r=(t||"").trim();if(r)await this.mutatePolicyRules(e,(s)=>s.includes(r)?s:[...s,r],!0)}async removePolicyRule(e,t){await this.mutatePolicyRules(e,(r)=>(r.splice(t,1),r),!1)}async mutatePolicyRules(e,t,r){if(this.mutatingPolicy)return;this.mutatingPolicy=!0;try{let s=c.getState(),a=s.activeProfile,i=a?s.config.profiles?.[a]:void 0,o=(i?i.policy:s.config.policy)||{},l={allow:[...o.allow||[]],deny:[...o.deny||[]],redact:[...o.redact_keys||o.redactKeys||[]],requireApproval:[...o.require_approval||o.requireApproval||[]]};l[e]=t(l[e]);let d={...o,allow:l.allow,deny:l.deny,redactKeys:l.redact,requireApproval:l.requireApproval},g=i&&a?await b.upsertProfile(a,i.servers,i.description,d):await b.savePolicy({...d,redact_keys:l.redact,require_approval:l.requireApproval});if(!g.ok)alert(`Failed to ${r?i?"save profile policy rule":"save policy rule":i?"update profile policy":"update policy"}: ${g.error||"Unknown error"}`);await this.refreshData()}finally{this.mutatingPolicy=!1}}renderPolicyView(e){let t=e.querySelector("#tool-pins-panel"),r=[...e.querySelectorAll("form[data-policy-key]")],s=document.activeElement;e.innerHTML=Le();for(let i of r){let o=document.getElementById(i.id);if(o&&o.dataset.policyKey===i.dataset.policyKey){if(o.replaceWith(i),s instanceof HTMLElement&&i.contains(s))s.focus({preventScroll:!0})}}let a=e.querySelector("#tool-pins-panel");if(a&&t)a.replaceWith(t);else if(a)He(a)}async saveResultSanitization(e){await this.saveTrustPolicy(e,(t,r)=>({...t,resultSanitization:$e(r)}))}async saveWebhookConfig(e){await this.saveTrustPolicy(e,(t,r,s)=>({...t,webhook:Ee(r,t.webhook,s)}))}async saveTrustPolicy(e,t){if(e.preventDefault(),this.savingTrustPolicy)return;let r=e.currentTarget,s=r.querySelector("[role=status]"),a=r.querySelector("button[type=submit]"),i=new FormData(r),o=this.configGate.current();this.savingTrustPolicy=!0,a.disabled=!0,s.textContent="Saving…";try{let l=await b.getConfig();if(!this.configGate.isCurrent(o))return;if(!l.ok)throw Error(L(l,"Configuration could not be loaded."));let d=t(l.config.policy??{},i,l.config.rbac?.enabled===!0),g=await b.savePolicy(d);if(!g.ok)throw Error(L(g,"Settings could not be saved."));r.remove(),await this.refreshData();let u=document.getElementById(r.id)?.querySelector("[role=status]");if(u)u.textContent="Settings saved."}catch(l){s.textContent=l instanceof Error?l.message:"Settings could not be saved."}finally{this.savingTrustPolicy=!1,a.disabled=!1}}async testWebhook(){if(this.testingWebhook)return;let e=document.querySelector("#chatops-settings-form [role=status]");if(!e)return;this.testingWebhook=!0,e.textContent="Sending a test event to the saved destination…";try{let t=await b.testWebhook().catch(()=>({ok:!1,error:"Could not reach Warmplane."}));e.textContent=t.ok?"Test event sent.":L(t,"Test event could not be sent.")}finally{this.testingWebhook=!1}}testPolicySandbox(e){let t=document.getElementById("policy-test-verdict");if(!t)return;let r=e.trim();if(!r){t.textContent="ENTER ID",t.style.color="var(--text-dim)";return}let s=c.getState(),a=s.activeProfile,i=a?s.config.profiles?.[a]:void 0,o=s.config.policy||{},l=i?.policy,d=o.deny||[],g=l?.deny||[],u=Array.from(new Set([...d,...g])),m=o.require_approval||o.requireApproval||[],f=l?.require_approval||l?.requireApproval||[],v=Array.from(new Set([...m,...f])),p=l&&l.allow&&l.allow.length>0?l.allow:o.allow||[],h=(y,w)=>{if(y==="*")return!0;if(y.endsWith("*"))return w.startsWith(y.slice(0,-1));return y===w};if(u.some((y)=>h(y,r))){t.textContent="DENIED (Strict Block)",t.style.color="var(--red-400)";return}if(p.length>0&&!p.some((y)=>h(y,r))){t.textContent="DENIED (Not in Allow List)",t.style.color="var(--red-400)";return}if(v.some((y)=>h(y,r))){t.textContent="REQUIRE APPROVAL (HITL Gate)",t.style.color="var(--amber-400)";return}t.textContent="ALLOWED",t.style.color="var(--green-400)"}async deleteServer(e){let t=c.getState().activeProfile,r=t?`Permanently delete server '${e}' globally from warmplane configuration? (This will also unbind it from profile '${t}')`:`Are you sure you want to permanently remove server '${e}' from configuration?`;if(!confirm(r))return;try{let s=await b.deleteServer(e);if(s.ok)await this.refreshData();else alert(`Failed to remove server '${e}': ${s.error||"Unknown error"}`)}catch(s){alert(`Error removing server '${e}': ${s.message}`)}}async restartServer(e){try{let t=await b.restartServer(e);if(t.ok)await this.refreshData();else alert(`Failed to restart server '${e}': ${t.error||"Unknown error"}`)}catch(t){alert(`Error restarting server '${e}': ${t.message}`)}}openServerDiagnosticsModal(e){let t=c.getState(),r=t.config.mcpServers?.[e],s=t.serverStatuses?.[e],a=se(r,s),i=(t.circuitBreakers||[]).find((g)=>g.server_id===e);if(!document.getElementById("modal-server-diagnostics"))return;let l=document.getElementById("modal-diag-title"),d=document.getElementById("modal-diag-body");if(l)l.textContent=`Live Diagnostics: ${e}`;if(d){let g=s?.status==="degraded",u=g?"var(--amber-400)":s?.status==="connected"?"var(--green-400)":"var(--red-400)",m=s?.error||"No active crash or error reported. Server is healthy.",f=U(e,r?.command,r?.args),v=r?.env||{},p=Object.keys(v),y=(f?.envFields||[]).filter((k)=>k.required).filter((k)=>!p.includes(k.key)),w="";if(f||p.length>0){let k=(f?.envFields||[]).map((x)=>{let C=v[x.key]!==void 0,A='<span class="brand-badge" style="color: var(--green-400); border-color: rgba(52, 211, 153, 0.3);">Configured</span>';if(!C&&x.required)A='<span class="brand-badge" style="color: var(--red-400); border-color: rgba(248, 113, 113, 0.4); background: rgba(248, 113, 113, 0.1);">Required / Missing</span>';else if(!C)A='<span class="brand-badge" style="color: var(--text-dim); border-color: var(--border);">Optional / Not Set</span>';return`
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 6px 10px; background: var(--surface); border-radius: var(--radius-xs); margin-bottom: 6px; font-size: 11.5px;">
              <div>
                <span style="font-family: var(--ff-mono); font-weight: 700; color: ${!C&&x.required?"var(--amber-300)":"var(--text-main)"};">${n(x.key)}</span>
                ${x.label?`<span style="font-size: 10.5px; color: var(--text-dim); margin-left: 6px;">(${n(x.label)})</span>`:""}
              </div>
              <div style="display: flex; align-items: center; gap: 8px;">
                ${A}
                ${!C?`
                  <button class="btn btn-primary" style="padding: 2px 8px; font-size: 10.5px;" onclick="window.app.quickVaultEnv('${n(e)}', '${n(x.key)}')">Configure in Keychain</button>
                `:""}
              </div>
            </div>
          `}).join(""),T=(f?.envFields||[]).map((x)=>x.key),_=Object.entries(v).filter(([x])=>!T.includes(x)).map(([x,S])=>`
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 6px 10px; background: var(--surface); border-radius: var(--radius-xs); margin-bottom: 6px; font-size: 11.5px;">
              <span style="font-family: var(--ff-mono); font-weight: 700; color: var(--text-main);">${n(x)}</span>
              <span class="brand-badge" style="color: var(--green-400); border-color: rgba(52, 211, 153, 0.3);">Custom Configured</span>
            </div>
          `).join("");w=`
          <div style="background: rgba(0,0,0,0.2); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 12px; margin-bottom: 14px;">
            <div style="font-size: 11px; font-weight: 700; color: ${y.length>0?"var(--amber-400)":"var(--text-main)"}; text-transform: uppercase; margin-bottom: 8px; display: flex; justify-content: space-between; align-items: center;">
              <span>Environment Variables &amp; Secrets</span>
              ${y.length>0?`<span style="color: var(--red-400); font-size: 10.5px;">${y.length} required key(s) missing</span>`:""}
            </div>
            ${k}
            ${_}
          </div>
        `}d.innerHTML=`
        <div style="display: flex; gap: 10px; align-items: center; margin-bottom: 16px;">
          <span style="width: 10px; height: 10px; border-radius: 50%; background: ${u};"></span>
          <span style="font-weight: 700; font-size: 14px; color: var(--text-main);">Current Status: <span style="color: ${u}; text-transform: uppercase;">${n(s?.status||"unknown")}</span></span>
          ${a.protocolBadge}
          ${y.length>0?'<span class="brand-badge" style="color: var(--red-400); border-color: rgba(248, 113, 113, 0.4); background: rgba(248, 113, 113, 0.1);">Missing Required Keys</span>':""}
        </div>

        <div style="background: rgba(0,0,0,0.3); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 12px; margin-bottom: 14px;">
          <div style="font-size: 11px; font-weight: 700; color: var(--amber-400); text-transform: uppercase; margin-bottom: 6px;">
            Diagnostic Details / Failure Root Cause
          </div>
          <pre style="font-family: var(--ff-mono); font-size: 11.5px; color: ${g?"var(--red-300)":"var(--text-dim)"}; white-space: pre-wrap; word-break: break-word; margin: 0;">${n(m)}</pre>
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
              ${St(a,r)}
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
      `}this.openModal({kind:"server-diagnostics",serverName:e})}openAddServerModal(){this.populateServerModal()}openEditServerModal(e){let r=c.getState().config.mcpServers?.[e];if(!r){alert(`Server '${e}' not found in configuration.`);return}this.populateServerModal(e,r)}populateServerModal(e,t){let r=e!==void 0,s=document.querySelector("#modal-srv-require-tool-pins");if(s)s.checked=!!t?.requireToolPins;let a=document.getElementById("modal-srv-title"),i=document.getElementById("modal-srv-template-banner");if(a)a.textContent=r?`Edit Server '${e}'`:"Add Upstream MCP Server";if(i)i.style.display=r?"none":"flex";let o=document.getElementById("modal-srv-name");if(o)o.value=e||"",o.disabled=r;let l=!r||!!t?.command,d=r?t.resilience||c.getState().config.resilience:void 0,g={transport:l?"stdio":"http",command:r&&l?`${t.command} ${(t.args||[]).join(" ")}`.trim():"",url:t?.url||"",ft:String(d?.failureThreshold??3),cd:String(d?.cooldownMs??3e4),autorestart:d?.autoRestart===!1?"false":"true",maxrestarts:String(d?.maxRestarts??5)};for(let[f,v]of Object.entries(g)){let p=document.getElementById(`modal-srv-${f}`);if(p)p.value=v}let u=document.getElementById("modal-group-cmd"),m=document.getElementById("modal-group-url");if(u)u.style.display=l?"block":"none";if(m)m.style.display=l?"none":"block";this.openModal(r?{kind:"server-editor",mode:"edit",serverName:e}:{kind:"server-editor",mode:"create"})}async submitAddServer(){let e=document.getElementById("modal-srv-name"),t=e?.value.trim(),r=document.getElementById("modal-srv-transport")?.value;if(!e||!t){alert("Server name is required");return}let s=c.getState();if(!fe(s.configState)){alert("Load the current configuration through Trust access before saving a server.");return}let a=s.activeModal.kind==="server-editor"&&s.activeModal.mode==="edit";if(!a&&s.config.mcpServers?.[t]){if(confirm(`Server '${t}' already exists. Open its settings?`))this.openEditServerModal(t);return}let i={requireToolPins:document.querySelector("#modal-srv-require-tool-pins")?.checked??!1};if(r==="stdio"){let l=document.getElementById("modal-srv-command")?.value.trim(),d=a?s.config.mcpServers?.[t]:void 0,g=d?.command?[d.command,...d.args??[]].join(" ").trim():"",u=d?.command&&l===g?[d.command,...d.args??[]]:l.split(/\s+/).filter(Boolean);if(u.length===0){alert("Command is required");return}i.command=u[0],i.args=u.slice(1)}else{let l=document.getElementById("modal-srv-url")?.value.trim();if(!l){alert("URL is required");return}i.url=l}i.resilience=this.readServerResilience("modal");let o=await b.upsertServer(t,i,a);if(o.ok)this.closeModals(),await this.refreshData();else alert(L(o,"Server settings could not be saved."))}openTemplateCatalog(){let e=document.getElementById("tmpl-search-input");if(e)e.value="";this.openModal({kind:"templates",category:"all",filter:""}),this.syncTemplateCategoryButtons("all"),this.renderTemplateGrid()}syncTemplateCategoryButtons(e){document.querySelectorAll(".tmpl-cat-btn").forEach((t)=>{if(t.getAttribute("data-category")===e)t.classList.add("active"),t.style.background="var(--surface-elevated)",t.style.color="var(--amber-400)";else t.classList.remove("active"),t.style.background="var(--surface-card)",t.style.color="var(--text-main)"})}setTemplateCategory(e){let t=c.getState().activeModal,r=t.kind==="templates"?t.filter:"";c.setState({activeModal:{kind:"templates",category:e,filter:r}}),this.syncTemplateCategoryButtons(e),this.renderTemplateGrid()}filterTemplates(e){let t=c.getState().activeModal,r=t.kind==="templates"?t.category:"all";c.setState({activeModal:{kind:"templates",category:r,filter:e.toLowerCase().trim()}}),this.renderTemplateGrid()}renderTemplateGrid(){let e=document.getElementById("tmpl-grid");if(!e)return;let t=c.getState().activeModal,r=t.kind==="templates"?t.category:"all",s=t.kind==="templates"?t.filter:"",a=N.filter((l)=>{let d=r==="all"||l.category===r,g=!s||l.name.toLowerCase().includes(s)||l.id.toLowerCase().includes(s)||l.description.toLowerCase().includes(s)||l.command.toLowerCase().includes(s)||l.envFields.some((u)=>u.key.toLowerCase().includes(s));return d&&g});if(a.length===0){e.innerHTML=`
        <div style="grid-column: span 2; padding: 32px; text-align: center; color: var(--text-dim);">
          No matching MCP server templates found.
        </div>
      `;return}let o=c.getState().config.mcpServers||{};e.innerHTML=a.map((l)=>{let d=!!o[l.id],g=`${l.command} ${l.defaultArgs.join(" ")}`;return`
        <div class="bento-card" style="display: flex; flex-direction: column; justify-content: space-between; padding: 14px; background: var(--surface); border: 1px solid var(--border); min-width: 0; transition: transform 0.15s, border-color 0.15s;">
          <div>
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 6px;">
              <div style="display: flex; align-items: center; gap: 8px; min-width: 0;">
                <span style="font-weight: 700; font-size: 13.5px; color: var(--text-main); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${n(l.name)}</span>
                <span class="brand-badge" style="font-size: 9.5px; padding: 1px 6px; flex-shrink: 0;">${n(l.badge)}</span>
              </div>
              ${d?'<span style="font-size: 10px; color: var(--green-400); font-weight: 600; flex-shrink: 0;">CONNECTED</span>':""}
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
              ${d?"Configure Another":"Setup"}
            </button>
          </div>
        </div>
      `}).join("")}selectTemplate(e){let t=N.find((l)=>l.id===e);if(!t)return;let r=document.getElementById("cfg-tmpl-title"),s=document.getElementById("cfg-tmpl-desc"),a=document.getElementById("cfg-tmpl-form");if(r)r.textContent=`Configure ${t.name} Server`;if(s)s.textContent=t.description;let i=c.getState().config.mcpServers||{},o=t.id;if(i[o]){let l=2;while(i[`${t.id}-${l}`])l++;o=`${t.id}-${l}`}if(a){let l="";if(t.envFields.length>0)l=`
          <div style="margin-top: 14px; margin-bottom: 6px; font-weight: 700; font-size: 11px; text-transform: uppercase; color: var(--amber-400); letter-spacing: 0.5px;">
            Environment Variables &amp; API Keys
          </div>
          ${t.envFields.map((d)=>`
            <div class="form-group">
              <label class="form-label">${n(d.label)} ${d.required?'<span style="color: var(--red-400);">*</span>':"(Optional)"}</label>
              <input type="password" class="form-input tmpl-env-input" data-key="${n(d.key)}" placeholder="${n(d.placeholder||"")}">
              ${d.description?`<div style="font-size: 10.5px; color: var(--text-dim); margin-top: 3px;">${n(d.description)}</div>`:""}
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
      `}this.openModal({kind:"configure-template",templateId:e})}async submitTemplateServer(){let e=c.getState().activeModal;if(e.kind!=="configure-template")return;let t=N.find((m)=>m.id===e.templateId);if(!t)return;let r=document.getElementById("cfg-srv-id")?.value.trim(),s=document.getElementById("cfg-srv-args")?.value.trim();if(!r){alert("Server identifier is required");return}let i=c.getState().config.mcpServers||{};if(i[r]){if(!confirm(`Server '${r}' already exists. Do you want to overwrite its configuration?`))return}let o=s?s.split(/\s+/).filter(Boolean):[],l={},d=document.querySelectorAll(".tmpl-env-input");for(let m of Array.from(d)){let f=m.getAttribute("data-key"),v=m.value.trim(),p=t.envFields.find((h)=>h.key===f);if(p?.required&&!v){alert(`Required field '${p.label}' is missing.`);return}if(f&&v)l[f]=v}let g={command:t.command,args:o,requireToolPins:i[r]?.requireToolPins};if(Object.keys(l).length>0)g.env=l;g.resilience=this.readServerResilience("cfg");let u=await b.upsertServer(r,g);if(u.ok)this.closeModals(),await this.refreshData();else alert(`Failed to save server: ${u.error}`)}readServerResilience(e){let t=(o)=>document.querySelector(`#${e}-srv-${o}`)?.value.trim(),r=t("ft"),s=t("cd"),a=t("autorestart"),i=t("maxrestarts");if(!r&&!s&&!a&&!i)return;return{failureThreshold:r?Number(r):3,cooldownMs:s?Number(s):3e4,autoRestart:a!=="false",maxRestarts:i?Number(i):5}}async openImportModal(){let e=document.getElementById("modal-eco-list");if(!e)return;e.innerHTML='<div style="color: var(--text-dim); padding: 12px; text-align: center;">Scanning IDE configs...</div>';let t=this.modalGate.next();c.setState({activeModal:{kind:"import-ecosystem",state:O(),importing:!1}});try{let r=await b.getEcosystemSources();if(!this.modalGate.isCurrent(t))return;let s=r.sources||[];if(c.setState({activeModal:{kind:"import-ecosystem",state:V(s),importing:!1}}),s.length>0)e.innerHTML=s.map((a)=>`
          <label style="display: flex; align-items: center; gap: 10px; background: var(--surface); padding: 10px 14px; border-radius: var(--radius-sm); border: 1px solid var(--border); cursor: pointer;">
            <input type="checkbox" class="eco-checkbox" value="${n(a.path)}" checked>
            <div>
              <div style="font-weight: 600; color: var(--text-main);">${n(a.name)}</div>
              <div style="font-size: 11px; color: var(--text-dim);">${a.server_count} servers (${n(a.servers.join(", "))})</div>
            </div>
          </label>
        `).join("");else e.innerHTML='<div style="color: var(--text-dim); padding: 12px; text-align: center;">No external MCP configuration files found on this system.</div>'}catch{if(!this.modalGate.isCurrent(t))return;c.setState({activeModal:{kind:"import-ecosystem",state:j("Failed to scan ecosystem sources."),importing:!1}}),e.innerHTML='<div style="color: var(--red-400); padding: 12px; text-align: center;">Failed to scan ecosystem sources.</div>'}}async submitImport(){let e=c.getState().activeModal;if(e.kind!=="import-ecosystem"||e.importing)return;let t=document.querySelectorAll(".eco-checkbox:checked");if(t.length===0){alert("No sources selected");return}c.setState({activeModal:{...e,importing:!0}});try{for(let r of Array.from(t))await b.importConfig(r.value,!1);this.closeModals(),await this.refreshData()}finally{let r=c.getState().activeModal;if(r.kind==="import-ecosystem"&&r.importing)c.setState({activeModal:{...r,importing:!1}})}}async refreshClients(){await this.refreshCollection(()=>b.getClients(),(e)=>e.ok&&Array.isArray(e.clients)?{clients:e.clients}:null,"Failed to scan clients:")}setClientCategoryFilter(e){c.setState({clientFilterCategory:e})}setClientSearchQuery(e){let t=c.getState();t.clientSearchQuery=e;let r=document.getElementById("overview-clients-grid");if(r)r.innerHTML=re(t);let s=document.getElementById("servers-clients-list");if(s)s.innerHTML=ae(t)}async attachClient(e,t){let r=t;if(!r){let s=document.getElementById(`client-prof-${e}`)||document.getElementById(`overview-client-prof-${e}`);if(s)r=s.value||void 0;else r=c.getState().activeProfile||void 0}this.openClientAttachModal(e,r)}openClientAttachModal(e,t){let r=c.getState().config,s=r.mcpHttpServer,a=s?`http://${s.bind==="0.0.0.0"||s.bind==="::"?"127.0.0.1":s.bind||"127.0.0.1"}:${s.port||9191}/mcp`:"",i=document.getElementById("modal-client-title"),o=document.getElementById("modal-client-transport"),l=document.getElementById("modal-client-url"),d=document.getElementById("modal-client-profile"),g=document.getElementById("modal-client-profile-wrap");if(i)i.textContent=`Connect ${e}`;if(o)o.value="stdio";if(l)l.value=a;if(d){let u=Object.keys(r.profiles||{});if(d.innerHTML=`<option value="">All Tools (Default)</option>${u.map((m)=>`<option value="${n(m)}">Profile: ${n(m)}</option>`).join("")}`,d.value=t||"",g)g.style.display=u.length>0?"block":"none"}this.openModal({kind:"client-attach",clientId:e,transport:"stdio",profile:t}),this.updateClientTransportForm()}updateClientTransportForm(){let e=document.getElementById("modal-client-transport")?.value||"stdio",t=c.getState().activeModal;if(t.kind==="client-attach"&&t.transport!==e)c.setState({activeModal:{...t,transport:e}});let r=e==="http",s=document.getElementById("modal-client-http-group"),a=document.getElementById("modal-client-http-status"),i=!!c.getState().config.mcpHttpServer;if(s)s.style.display=r?"block":"none";if(a)a.textContent=i?"Uses the daemon Streamable HTTP endpoint. The daemon must already be running.":"HTTP is unavailable until mcpHttpServer is configured and the daemon is restarted.",a.style.color=i?"var(--text-dim)":"var(--amber-300)"}async submitClientAttach(){let e=c.getState().activeModal;if(e.kind!=="client-attach")return;let t=e.clientId,r=document.getElementById("modal-client-transport")?.value||"stdio",s=document.getElementById("modal-client-profile")?.value||void 0,a=document.getElementById("modal-client-url")?.value.trim()||void 0;if(r==="http"&&!c.getState().config.mcpHttpServer&&!a){alert("Configure mcpHttpServer and restart the daemon, or provide an explicit HTTP endpoint.");return}if(r==="http"&&!a){alert("Enter an HTTP endpoint URL.");return}let i=await b.attachClient(t,s,r,a);if(!i.ok)alert(`Failed to attach client: ${i.error||i.message||"Unknown error"}`);else this.closeModals(),await this.refreshData()}async detachClient(e){if(!confirm("Disconnect Warmplane from this client?"))return;let t=await b.detachClient(e);if(!t.ok)alert(`Failed to detach client: ${t.error||t.message||"Unknown error"}`);else await this.refreshData()}aliasStudio;aliasListMarkup="";aliasForm={mode:{kind:"create"},aliasKind:"tool",reversibilityClass:"",saving:!1,error:""};aliasTests=new Map;syncAliasFormChrome(){let e=this.aliasStudio?.querySelector("#alias-form");if(!e)return;let t=e.querySelector("#alias-form-title"),r=e.querySelector("#alias-save-btn"),s=e.querySelector("#alias-passthrough-container"),a=e.querySelector("#reversibility-editor"),i=e.querySelector("#alias-form-error");if(t)t.textContent=this.aliasForm.mode.kind==="edit"?`Edit alias ${this.aliasForm.mode.name}`:"Create New Alias";if(r)r.textContent=this.aliasForm.saving?"Saving…":this.aliasForm.mode.kind==="edit"?"Update":"Save";if(e.inert=this.aliasForm.saving,this.aliasForm.saving)e.setAttribute("aria-busy","true");else e.removeAttribute("aria-busy");let o=this.aliasForm.aliasKind==="tool";if(s)s.style.display=o?"flex":"none";if(a)a.hidden=!o;if(i)i.textContent=this.aliasForm.error,i.hidden=!this.aliasForm.error}renderAliasStudio(e){if(!this.aliasStudio){let t=document.createElement("div");t.innerHTML=Ne();let r=t.querySelector("#alias-form");if(!r)return;Ke(r),xe(r,()=>this.readAliasFields(),async()=>{this.resetAliasForm(),await this.refreshData()}),r.addEventListener("submit",(s)=>{s.preventDefault(),this.createAlias()}),r.addEventListener("focusout",(s)=>this.validateAliasField(s)),r.addEventListener("input",(s)=>this.validateAliasField(s,!0)),r.addEventListener("change",(s)=>this.validateAliasField(s,!0)),t.addEventListener("click",(s)=>this.handleAliasRowAction(s)),this.aliasStudio=t}if(this.aliasStudio.parentElement!==e)e.replaceChildren(this.aliasStudio),this.aliasStudio.querySelectorAll('[role="combobox"]').forEach(z);this.refreshAliasList()}refreshAliasList(){let e=this.aliasStudio?.querySelector("#alias-list");if(!e)return;let t=De(this.aliasTests);if(t===this.aliasListMarkup&&e.hasChildNodes())return;this.aliasListMarkup=t;let r=document.activeElement,s=r instanceof HTMLButtonElement&&e.contains(r)?r.dataset:void 0;if(e.innerHTML=t,s)[...e.querySelectorAll("[data-alias-action]")].find((a)=>a.dataset.aliasAction===s.aliasAction&&a.dataset.aliasKind===s.aliasKind&&a.dataset.aliasName===s.aliasName)?.focus({preventScroll:!0})}handleAliasRowAction(e){if(!(e.target instanceof Element))return;let t=e.target.closest("[data-alias-action]");if(!t)return;let{aliasAction:r,aliasKind:s,aliasName:a}=t.dataset;if(a===void 0||s!=="tool"&&s!=="resource"&&s!=="prompt")return;if(r==="test")this.testSavedAlias(a);else if(!this.aliasForm.saving&&r==="edit")this.startEditAlias(s,a);else if(!this.aliasForm.saving&&r==="delete")this.deleteAlias(s,a)}async testSavedAlias(e){if(this.aliasTests.get(e)?.status==="running")return;let t=te("tool",e),r=typeof t==="object"?t.reversibility?.testTarget?.server:void 0;if(!r||!confirm(`Run the saved contract for "${e}" on test server "${r}"?`))return;let s=JSON.stringify(t);this.aliasTests.set(e,{status:"running",savedAlias:s,message:`Running on ${r}…`}),this.refreshAliasList();try{let{ok:a,result:i,error:o}=await b.testUndoContract(e),l=a&&i?.observationally_equivalent,d=l?`Passed on ${i.test_server}. The final state matched the snapshot.`:`Test failed. ${o?.message||i?.error_code||"The final state did not match the snapshot."}`;this.aliasTests.set(e,{status:l?"passed":"failed",savedAlias:s,message:d})}catch{this.aliasTests.set(e,{status:"failed",savedAlias:s,message:"Could not run the test. Check the connection and try again."})}this.refreshAliasList()}startEditAlias(e,t){let r=te(e,t);if(r===void 0)return;let s=typeof r==="object"?r:void 0;this.resetAliasForm();let a=document.getElementById("alias-kind"),i=document.getElementById("alias-name"),o=document.getElementById("alias-target"),l=document.getElementById("alias-summary"),d=document.getElementById("alias-passthrough");if(a)a.value=e;if(i)i.value=t;if(o)o.value=typeof r==="string"?r:r.target;if(l)l.value=s?.summary??"";if(d)d.checked=!!s?.passthrough;this.aliasForm={...this.aliasForm,mode:{kind:"edit",name:t},aliasKind:e,error:""},this.loadReversibilityEditor(e==="tool"?s?.reversibility:void 0),this.syncAliasFormChrome(),i?.focus(),i?.scrollIntoView({behavior:"smooth",block:"nearest"})}resetAliasForm(){if(this.aliasForm.saving)return;let e=this.aliasStudio?.querySelector("#alias-form"),t=document.getElementById("alias-kind"),r=document.getElementById("alias-name"),s=document.getElementById("alias-target"),a=document.getElementById("alias-summary"),i=document.getElementById("alias-passthrough");if(t)t.value="tool";if(r)r.value="";if(s)s.value="";if(a)a.value="";if(i)i.checked=!1;this.aliasForm={mode:{kind:"create"},aliasKind:"tool",reversibilityClass:"",saving:!1,error:""},this.loadReversibilityEditor(void 0),this.clearAliasFieldErrors(),document.querySelectorAll('#alias-form [role="combobox"]').forEach(z),e?.dispatchEvent(new CustomEvent("alias-form-reset")),this.syncAliasFormChrome()}updateAliasKind(e){let t=e==="resource"||e==="prompt"?e:"tool";this.aliasForm={...this.aliasForm,aliasKind:t},this.syncAliasFormChrome(),this.clearAliasFieldErrors(!0)}updateReversibilityEditor(){let e=document.getElementById("reversibility-class");if(!e)return;let t=this.aliasForm.reversibilityClass,r=e.value||"";if(t!==r){if(t==="delayable"&&r!=="delayable")this.setInputValue("hold-window-secs","");if(t==="compensable"&&r!=="compensable")this.setInputValue("daily-limit","");if((t==="reversible"||t==="compensable")&&!(r==="reversible"||r==="compensable"))this.clearUndoContractFields();this.aliasForm={...this.aliasForm,reversibilityClass:r}}document.querySelectorAll("[data-reversibility-class]").forEach((a)=>{let i=(a.dataset.reversibilityClass||"").split(" ");a.hidden=!i.includes(r)}),this.setOptionalSectionVisibility("pre-snapshot"),this.setOptionalSectionVisibility("pre-undo-check"),this.setOptionalSectionVisibility("test-target"),this.clearAliasFieldErrors(!0),this.refreshAliasDependencyError();let s=document.getElementById("reversibility-class-help");if(s){let a={"":"No reversibility contract is configured for this capability.",delayable:"Hold the forward call before dispatch so it can be cancelled.",reversible:"Capture prior state and register an inverse that restores it.",compensable:"Register a compensating action and limit its daily use.",irreversible:"Mark this capability as having no configured inverse."};s.textContent=a[r]||a[""]}}loadReversibilityEditor(e){let t=document.getElementById("reversibility-class");if(!t)return;let r=e?.class||"";t.value=r,this.aliasForm={...this.aliasForm,reversibilityClass:r},this.setInputValue("hold-window-secs",e?.holdWindowSecs?.toString()||""),this.setInputValue("ttl-secs",e?.ttlSecs?.toString()||""),this.setInputValue("daily-limit",e?.dailyLimit?.toString()||""),this.setInputValue("inverse-capability",e?.inverse?.capability||""),this.setJsonInput("inverse-args",e?.inverse?.args),this.setCheckbox("pre-snapshot-enabled",!!e?.preSnapshot),this.setInputValue("pre-snapshot-capability",e?.preSnapshot?.capability||""),this.setJsonInput("pre-snapshot-args",e?.preSnapshot?.args),this.setInputValue("pre-snapshot-capture-json-path",e?.preSnapshot?.captureJsonPath||""),this.setCheckbox("pre-undo-check-enabled",!!e?.preUndoCheck),this.setInputValue("pre-undo-check-capability",e?.preUndoCheck?.capability||""),this.setJsonInput("pre-undo-check-args",e?.preUndoCheck?.args),this.setInputValue("pre-undo-check-capture-json-path",e?.preUndoCheck?.captureJsonPath||""),this.setCheckbox("test-target-enabled",!!e?.testTarget),this.setInputValue("test-target-server",e?.testTarget?.server||""),this.setJsonInput("test-target-args",e?.testTarget?.args),this.updateReversibilityEditor()}clearUndoContractFields(){["ttl-secs","inverse-capability","inverse-args","pre-snapshot-capability","pre-snapshot-args","pre-snapshot-capture-json-path","pre-undo-check-capability","pre-undo-check-args","pre-undo-check-capture-json-path","test-target-server","test-target-args"].forEach((e)=>this.setInputValue(e,"")),["pre-snapshot-enabled","pre-undo-check-enabled","test-target-enabled"].forEach((e)=>this.setCheckbox(e,!1))}setOptionalSectionVisibility(e){let t=document.getElementById(`${e}-enabled`),r=document.querySelector(`[data-optional-field="${e}"]`);if(r)r.hidden=!t?.checked}setInputValue(e,t){let r=document.getElementById(e);if(r)r.value=t}setCheckbox(e,t){let r=document.getElementById(e);if(r)r.checked=t}setJsonInput(e,t){this.setInputValue(e,t?JSON.stringify(t,null,2):"")}showAliasFormError(e){this.aliasForm={...this.aliasForm,error:e},this.syncAliasFormChrome()}updateAliasFieldError(e,t){let r=`${e.id}-error`,s=e.closest(".capability-autocomplete")??(e.id==="test-target-enabled"?e.closest("label"):null)??e,a=s.nextElementSibling;if(!t){if(a?.id===r)a.remove();e.removeAttribute("aria-invalid"),this.setAliasErrorDescription(e,r,!1);return}if(a?.id!==r)a=document.createElement("span"),a.id=r,a.className="alias-field-error",s.after(a);a.textContent=t,e.setAttribute("aria-invalid","true"),this.setAliasErrorDescription(e,r,!0)}setAliasErrorDescription(e,t,r){let s=(e.getAttribute("aria-describedby")||"").split(/\s+/).filter((a)=>a&&a!==t);if(r)s.push(t);if(s.length)e.setAttribute("aria-describedby",s.join(" "));else e.removeAttribute("aria-describedby")}clearAliasFieldErrors(e=!1){this.aliasStudio?.querySelectorAll("#alias-form [aria-invalid]").forEach((t)=>{if(!e||t.closest("[hidden]"))this.updateAliasFieldError(t)})}validateAliasField(e,t=!1){let r=e.target;if(this.aliasForm.saving||!(r instanceof HTMLElement)||!r.id||r.closest("[hidden]"))return;if(t&&!r.hasAttribute("aria-invalid"))return;this.updateAliasFieldError(r,this.readAliasFields().errors.get(r.id))}refreshAliasDependencyError(){let e=document.getElementById("test-target-enabled");if(e?.hasAttribute("aria-invalid"))this.updateAliasFieldError(e,this.readAliasFields().errors.get(e.id))}readAliasFields(){let e=new Map,t=(v,p)=>{let h=document.getElementById(v)?.value.trim();if(!h)e.set(v,`${p} is required.`);return h||void 0};if(t("alias-name","Public alias"),t("alias-target","Canonical target"),document.getElementById("alias-kind").value!=="tool")return{contract:void 0,errors:e};let r=document.getElementById("reversibility-class")?.value||"";if(!r)return{contract:null,errors:e};let s=(v,p,h)=>{let y=document.getElementById(v),w=y?.value.trim()||"";if(y?.validity.badInput){e.set(v,`${p} must be a positive whole number.`);return}if(!w){if(h)e.set(v,`${p} is required.`);return}let k=Number(w);if(!Number.isSafeInteger(k)||k<1){e.set(v,`${p} must be a positive whole number.`);return}return k},a=(v,p)=>{let h=document.getElementById(v)?.value.trim()||"";if(!h){e.set(v,`${p} is required and must be a JSON object.`);return}try{let y=JSON.parse(h);if(!y||typeof y!=="object"||Array.isArray(y)){e.set(v,`${p} must be a JSON object.`);return}return y}catch{e.set(v,`${p} contains invalid JSON.`);return}};if(r==="delayable"){let v=s("hold-window-secs","Hold window",!1);return{contract:{class:r,holdWindowSecs:v},errors:e}}if(r==="irreversible")return{contract:{class:r},errors:e};let i=t("inverse-capability","Inverse capability"),o=a("inverse-args","Inverse arguments"),l=s("ttl-secs","Undo window",!1),d=r==="compensable"?s("daily-limit","Daily limit",!0):void 0,g={class:r,...l===void 0?{}:{ttlSecs:l},...d===void 0?{}:{dailyLimit:d},...i&&o?{inverse:{capability:i,args:o}}:{}},u=(v)=>{if(!document.getElementById(`${v}-enabled`)?.checked)return;let h=t(`${v}-capability`,v==="pre-snapshot"?"Snapshot capability":"Drift-check capability"),y=a(`${v}-args`,v==="pre-snapshot"?"Snapshot arguments":"Drift-check arguments"),w=document.getElementById(`${v}-capture-json-path`)?.value.trim()||void 0;return h&&y?{capability:h,args:y,...w?{captureJsonPath:w}:{}}:void 0},m=u("pre-snapshot"),f=u("pre-undo-check");if(m)g.preSnapshot=m;if(f)g.preUndoCheck=f;if(document.getElementById("test-target-enabled")?.checked){let v=t("test-target-server","Test server"),p=a("test-target-args","Test arguments");if(!document.getElementById("pre-snapshot-enabled").checked)e.set("test-target-enabled","Enable and configure a pre-call snapshot to test this contract.");if(v&&p)g.testTarget={server:v,args:p}}return{contract:g,errors:e}}async createAlias(){let e=document.getElementById("alias-form");if(!e||this.aliasForm.saving)return;let t=this.aliasForm.aliasKind,r=document.getElementById("alias-name")?.value.trim(),s=document.getElementById("alias-target")?.value.trim(),a=document.getElementById("alias-summary")?.value.trim()||void 0,i=document.getElementById("alias-passthrough")?.checked||!1;this.showAliasFormError("");let{contract:o,errors:l}=this.readAliasFields();if(this.clearAliasFieldErrors(),l.size){let u=[...e.elements].filter((m)=>m instanceof HTMLElement&&l.has(m.id));u.forEach((m)=>this.updateAliasFieldError(m,l.get(m.id))),u[0]?.focus();return}if(t==="tool"&&i&&!/^[a-zA-Z0-9_-]{1,64}$/.test(r)){let u=r.replace(/[^a-zA-Z0-9_-]/g,"_").substring(0,64);if(!confirm(`MCP tool names must match ^[a-zA-Z0-9_-]{1,64}$.

'${r}' will be exported to MCP clients as '${u}'.

Do you want to proceed?`))return}let d=te(t,r),g=typeof d==="object"?d.description:void 0;e.querySelectorAll('[role="combobox"]').forEach(z),this.aliasForm={...this.aliasForm,saving:!0,error:""},this.syncAliasFormChrome();try{let u=await b.updateAlias(t,r,s,a,g,i,o);if(!u.ok){this.showAliasFormError(u.error||"Alias configuration could not be saved.");return}}catch(u){this.showAliasFormError(u?.message||"Alias configuration could not be saved.");return}finally{this.aliasForm={...this.aliasForm,saving:!1},this.syncAliasFormChrome()}if(e.isConnected)this.resetAliasForm();else this.aliasStudio=void 0;await this.refreshData()}async deleteAlias(e,t){try{let r=await b.updateAlias(e,t);if(!r.ok){this.showAliasFormError(r.error||"Alias could not be deleted.");return}await this.refreshData()}catch{this.showAliasFormError("Alias could not be deleted. Check the connection and try again.")}}async reloadFromDisk(){try{let e=await b.reloadConfig();if(e.ok){let t="Hot-reload completed successfully!";if(e.mounted&&e.mounted.length>0)t+=`
Mounted: ${e.mounted.join(", ")}`;if(e.unmounted&&e.unmounted.length>0)t+=`
Unmounted: ${e.unmounted.join(", ")}`;if(e.warnings&&e.warnings.length>0)t+=`
Warnings:
${e.warnings.join(`
`)}`;alert(t)}else alert(`Hot-reload failed: ${e.error||"Unknown error"}`)}catch(e){alert(`Error reaching daemon: ${e.message}`)}await this.refreshData()}renderTopProfileSelector(){let e=document.getElementById("top-profile-selector");if(!e)return;let t=c.getState(),r=t.config.profiles||{},s=Object.keys(r),a=t.activeProfile,i='<option value="">All Servers (Unrestricted)</option>';for(let o of s){let l=a===o?"selected":"";i+=`<option value="${n(o)}" ${l}>Profile: ${n(o)}</option>`}e.innerHTML=i}async setActiveProfile(e){c.setState({activeProfile:e||null,tasks:[],taskError:null}),await this.refreshData()}openAddProfileModal(){let e=document.getElementById("modal-prof-title");if(e)e.textContent="Create Profile";let t=document.getElementById("modal-prof-name"),r=document.getElementById("modal-prof-desc");if(t)t.value="",t.disabled=!1;if(r)r.value="";let s=document.getElementById("modal-prof-allow"),a=document.getElementById("modal-prof-deny"),i=document.getElementById("modal-prof-hitl"),o=document.getElementById("modal-prof-redact");if(s)s.value="";if(a)a.value="";if(i)i.value="";if(o)o.value="";this.renderProfileServerCheckboxes([]),this.openModal({kind:"profile-editor",mode:"create"})}openEditProfileModal(e){let r=c.getState().config.profiles?.[e];if(!r)return;let s=document.getElementById("modal-prof-title");if(s)s.textContent=`Edit Profile: ${e}`;let a=document.getElementById("modal-prof-name"),i=document.getElementById("modal-prof-desc");if(a)a.value=e,a.disabled=!0;if(i)i.value=r.description||"";let o=document.getElementById("modal-prof-allow"),l=document.getElementById("modal-prof-deny"),d=document.getElementById("modal-prof-hitl"),g=document.getElementById("modal-prof-redact"),u=r.policy;if(o)o.value=(u?.allow||[]).join(", ");if(l)l.value=(u?.deny||[]).join(", ");if(d)d.value=(u?.require_approval||u?.requireApproval||[]).join(", ");if(g)g.value=(u?.redact_keys||u?.redactKeys||[]).join(", ");this.renderProfileServerCheckboxes(r.servers||[]),this.openModal({kind:"profile-editor",mode:"edit",profileName:e})}renderProfileServerCheckboxes(e){let t=document.getElementById("modal-prof-servers-list");if(!t)return;let r=c.getState(),s=Object.keys(r.config.mcpServers||{});if(s.length===0){t.innerHTML='<div style="font-size: 11.5px; color: var(--text-dim);">No MCP servers configured yet. Add servers first.</div>';return}t.innerHTML=s.map((a)=>{let i=e.includes(a)?"checked":"";return`
        <label style="display: flex; align-items: center; gap: 8px; font-size: 12px; cursor: pointer; padding: 4px 6px; border-radius: var(--radius-sm); transition: background 0.15s;" onmouseover="this.style.background='var(--surface-hover)'" onmouseout="this.style.background='transparent'">
          <input type="checkbox" class="prof-server-checkbox" value="${n(a)}" ${i} style="accent-color: var(--amber-400);">
          <span style="font-family: var(--ff-mono); font-weight: 600; color: var(--text-main);">${n(a)}</span>
        </label>
      `}).join("")}async saveProfile(){let e=document.getElementById("modal-prof-name"),t=document.getElementById("modal-prof-desc"),r=e?.value.trim(),s=t?.value.trim();if(!r){alert("Please enter a profile name");return}let a=document.querySelectorAll(".prof-server-checkbox:checked"),i=[];if(a.forEach((y)=>{i.push(y.value)}),i.length===0){alert("Please select at least one server to include in this constellation");return}let o=(y)=>{if(!y)return[];return y.split(",").map((w)=>w.trim()).filter((w)=>w.length>0)},l=document.getElementById("modal-prof-allow"),d=document.getElementById("modal-prof-deny"),g=document.getElementById("modal-prof-hitl"),u=document.getElementById("modal-prof-redact"),m=o(l?.value),f=o(d?.value),v=o(g?.value),p=o(u?.value),h=void 0;if(m.length>0||f.length>0||v.length>0||p.length>0)h={allow:m,deny:f,requireApproval:v,redactKeys:p};try{let y=await b.upsertProfile(r,i,s||void 0,h);if(y.ok)this.closeModals(),await this.refreshData();else alert(`Failed to save profile: ${y.error||"Unknown error"}`)}catch(y){alert(`Error saving profile: ${y.message}`)}}async deleteProfile(e){if(!confirm(`Are you sure you want to delete profile '${e}'?`))return;try{let t=await b.deleteProfile(e);if(t.ok){if(c.getState().activeProfile===e)c.setState({activeProfile:null});await this.refreshData()}else alert(`Failed to delete profile: ${t.error||"Unknown error"}`)}catch(t){alert(`Error deleting profile: ${t.message}`)}}async toggleServerInProfile(e,t,r){let a=c.getState().config.profiles?.[e];if(!a)return;let i=[...a.servers||[]];if(r){if(!i.includes(t))i.push(t)}else if(i=i.filter((o)=>o!==t),i.length===0){alert("A profile must contain at least one server. To remove the profile, delete it in the Profiles tab.");return}try{let o=await b.upsertProfile(e,i,a.description,a.policy);if(o.ok)await this.refreshData();else alert(`Failed to update profile constellation: ${o.error||"Unknown error"}`)}catch(o){alert(`Error updating profile constellation: ${o.message}`)}}openModal(e){this.modalGate.invalidate(),c.setState({activeModal:e})}syncModalBackdrop(e){let t=wt[e.kind];document.querySelectorAll(".modal-backdrop").forEach((r)=>{r.classList.toggle("active",r.id===t)})}closeModals(){if(this.modalGate.invalidate(),c.getState().activeModal.kind!=="none")c.setState({activeModal:{kind:"none"}});else this.syncModalBackdrop({kind:"none"})}}var Qe=new We;window.app=Qe;window.addEventListener("DOMContentLoaded",()=>Qe.init());

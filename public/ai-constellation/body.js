(async()=>{
const root=document.getElementById('ac'),$=id=>document.getElementById(id)
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const read=async file=>{let r=await fetch('/ai-constellation/'+file+'.json');if(!r.ok)throw Error(file);return r.json()}
const {families,cases:C,edges:E,revision}=await read('reference')
const names=['Vision','Sensing','Hearing','Translation','Local language','Reasoning','World models','Forecasting','Inference','Planning','Science','Visual creation','Music & voice','Memory','Coordination','Manipulation','Locomotion','Adaptation','Uncertainty','Energy','Timing & routing','Language use','Integration']
const status={All:['All cases','#f2f9ff'],Tested:['Camera loop','#63f6d8'],Signal:['Signal changed','#71bdff'],Documented:['Documented','#d8a8ff'],Proposed:['Proposed','#ffbc71'],Outside:['Outside sample','#98a9c2']}
const all=Object.values(C),positions={},path='/living/ai-has-a-body/connections/'
const exercised=new Set(E.filter(e=>['Tested','Signal'].includes(e.status)).map(e=>C[e.source].f))
let gaps=false,filter='All',pick='yolo',rows=[],matches=[],mobile
const byId=id=>E.filter(e=>e.source===id),tag=id=>`<a href="#case=${id}">${esc(C[id].name)}</a>`
$('family').innerHTML+=families.map((f,i)=>`<option value="${i}">${esc(f)}</option>`).join('')
$('counts').innerHTML=Object.entries(status).map(([k,[n,c]])=>`<button data-kind="${k}" style="--c:${c}"><strong>${k==='All'?184:E.filter(e=>e.status===k).length}</strong><span>${n}</span></button>`).join('')
function chart(){
 mobile=innerWidth<=620
 let g='',sm=mobile,labels='',stars='',w=900
 const point=(angle,r)=>[450+Math.cos(angle)*r,319+Math.sin(angle)*r]
 const line=(a,b,c,alpha,width,dash='')=>`<path d="M${a} Q450,319 ${b}" fill="none" stroke="${c}" opacity="${alpha}" stroke-width="${width}" stroke-dasharray="${dash}"/>`
 for(let i of [92,170,211,260])g+=`<circle cx="450" cy="319" r="${i}" stroke="#233b55" stroke-dasharray="${i===211?'0':'3 7'}" fill="none"/>`
 let visible=new Set(matches.map(r=>r.id)),related=new Set()
 for(let e of rows)if(e.source===pick||e.receiver===pick){related.add(e.source);related.add(e.receiver)}
 for(let i=0;i<23;i++){
  let left=i<12,j=left?i:22-i,m=left?11:10
  let angle=left?Math.PI*1.424-j*2.664/m:-1.31+j*2.62/m
  let group=all.filter(a=>a.f===i),active=group.some(a=>visible.has(a.id)),chosen=group.some(a=>a.id===pick)
  let [x,y]=point(angle,249),yy=26+585*j/m,xx=left?172:728
  labels+=`<g data-f="${i}" opacity="${active?1:.32}"><path d="M${x},${y} L${xx},${yy}" stroke="${chosen?'#70eed4':'#39546e'}" fill="none"/><text x="${left?xx-9:xx+9}" y="${yy+5}" text-anchor="${left?'end':'start'}" class="${chosen?'hot':''}">${esc(sm?names[i].replace('Timing & routing','Timing').replace('Local language','Regional').replace('Visual creation','Creation').replace('Language use','Language'):names[i])}</text></g>`
  group.forEach(({id,name},n)=>{
   const [a,b]=positions[id]=point(angle+((n%4)-1.5)*.062,216+Math.floor(n/4)*18)
   const sel=id===pick,s=rows.find(e=>e.source===id)?.status||'Outside',color=status[s][1]
   stars+=`<g data-id="${id}" transform="translate(${a},${b})" opacity="${visible.has(id)?1:related.has(id)?.62:.105}"><title>${esc(name)}</title><circle r="8" fill="transparent"/>${sel?'<circle r="13" fill="#fff3" stroke="white"/>':''}<circle r="${sel?6:4.5}" fill="${s==='Outside'?'#0a1c31':color}" stroke="${color}" stroke-width="1.4"/></g>`
  })
 }
 let highlighted=''
 for(let e of rows){
  let {source:a,receiver:b,status:k}=e
  if(!positions[b])continue
  let hot=a===pick||b===pick
  let curve=line(positions[a],positions[b],status[k][1],hot?1:k==='Proposed'?.16:.54,hot?3:k==='Proposed'?.9:1.4,k==='Proposed'?'5 5':'')
  if(hot)highlighted+=curve
  else g+=curve
 }
 $('sky').innerHTML=g+highlighted+labels+stars
}
function describe(e){
 const [title,color]=status[e.status],t=e.check
 return `<hr><span class="tag" style="color:${color}">${title} · ${e.relation==='join'?'Shared receiver':e.relation==='boundary'?'Endpoint':'Handoff'}</span>
 <h3>${e.receiver==='-'?'External endpoint':tag(e.receiver)}</h3><p>${esc(e.connection)}</p>
 ${t?`<div class="signal"><small>What ran</small>${esc(t.setup)}<small>${esc(t.readout)}</small><b>${t.observations.join(' → ')}</b></div><small>Fixture response only. Task benefit unmeasured.</small>`:''}
 ${e.status==='Tested'?`<a href="#compare">Compare detector releases →</a><br><a href="${path}">Watch the loop →</a>`:''}
 ${e.evidence_url?`<a href="${esc(e.evidence_url)}">Implementation source ↗</a>`:''}`
}
function render(reset=false){
 let q=$('search').value.trim().toLowerCase(),f=$('family').value
 rows=E.filter(e=>{
  let a=C[e.source]
  return (!gaps||!exercised.has(a.f))&&(filter==='All'||filter===e.status)&&(f===''||a.f===+f)&&[a.name,a.role,a.verbs,a.method,a.input,a.output,families[a.f],e.destination].join(' ').toLowerCase().includes(q)
 })
 matches=all.filter(a=>rows.some(e=>a.id===e.source))
 if(reset||!matches.some(a=>a.id===pick))pick=matches[0]?.id
 for(let el of $('counts').children){el.classList.toggle('active',el.dataset.kind===filter);el.setAttribute('aria-pressed',el.dataset.kind===filter)}
 $('matched').textContent=matches.length+' cases · '+rows.length+' records · '+new Set(matches.map(a=>a.f)).size+' families'
 $('cases').innerHTML=matches.map(a=>`<option value="${a.id}" ${a.id===pick?'selected':''}>${esc(a.name)}</option>`).join('')
 $('list').innerHTML=matches.map(a=>`<button data-id="${a.id}" class="${a.id===pick?'active':''}">${esc(a.name)}</button>`).join('')
 $('list').scrollLeft=Math.max(0,($('list').querySelector('.active')?.offsetLeft||0)-40)
 $('gaps').setAttribute('aria-pressed',String(gaps))
 $('gaps').textContent=gaps?'Back to all families →':'Show 10 families without an outgoing test →'
 chart()
 let a=C[pick]
 if(!a){$('inspect').innerHTML='<h3>No cases match</h3><p>Clear the search or select another evidence type.</p>';$('cases').parentNode.hidden=true;return}
 $('cases').parentNode.hidden=false
 const incoming=E.filter(e=>e.receiver===pick)
 $('inspect').innerHTML=`<span class="tag">${esc(families[a.f])}</span><h2>${esc(a.name)}</h2><p>${esc(a.role)} · ${esc(a.verbs)}</p>
 <div class="signal"><small>Receives</small>${esc(a.input)}<small>Produces</small>${esc(a.output)}</div>
 <a href="${esc(a.source)}">Case source ↗</a> &nbsp; <a href="#case=${pick}">Permalink</a>
 ${rows.filter(e=>e.source===pick).map(describe).join('')}
 ${incoming.length?`<hr><small>All incoming or shared links</small><p>${incoming.map(e=>tag(e.source)).join(' · ')}</p>`:''}
 <hr><small>Integration question</small><p>${esc(a.need)}</p>`
}
function clear(){gaps=false;filter='All';$('family').value='';$('search').value=''}
function select(id){if(!matches.find(a=>a.id===id))clear();pick=id;render();history.replaceState(null,'','#case='+id)}
$('counts').onclick=e=>{let t=e.target.closest('button');if(t){gaps=false;filter=t.dataset.kind;render()}}
$('family').onchange=$('search').oninput=()=>render()
$('gaps').onclick=()=>{const next=!gaps;clear();gaps=next;render()}
$('reset').onclick=()=>{clear();select('yolo')}
$('cases').onchange=e=>select(e.target.value)
for(let [id,d] of [['prev',-1],['next',1]])$(id).onclick=()=>select(matches[(matches.findIndex(a=>a.id===pick)+d+matches.length)%matches.length].id)
$('sky').onclick=$('list').onclick=e=>{
 let id=e.target.closest('[data-id]')?.dataset.id,f=e.target.closest('[data-f]')?.dataset.f
 if(id)select(id)
 if(f!=null){$('family').value=$('family').value===f?'':f;render()}
}
$('sky').onpointermove=e=>{
 let id=e.target.closest('[data-id]')?.dataset.id,t=$('tip'),r=$('sky').getBoundingClientRect()
 t.hidden=!id||e.pointerType==='touch'
 if(!t.hidden){t.textContent=C[id].name;t.style.left=Math.min(e.clientX-r.left+10,r.width-t.offsetWidth)+'px';t.style.top=e.clientY-r.top-46+'px'}
}
$('sky').onpointerleave=()=>$('tip').hidden=true
window.addEventListener('resize',()=>{if(mobile!==(innerWidth<=620))chart()})
function download(name,data){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));a.download=name+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
const plans=[
 ['Aim a camera','Center the revised target by tick 15. Measure error and wrong-way movement.',[
 ['Recognize speech','asr nor india','Resolve the new target and revision.','fuzzy'],
 ['Locate the target','yolo','Join the target to a detected box in the current view.','fuzzy'],
 ['Correct the error','fuzzy','Convert signed pixels to a bounded pan plan.','agentpi'],
 ['Release a command','agentpi','Move the virtual view and observe the effect.','yolo']]],
 ['Speak and act','When the request changes, can a robot acknowledge it and move toward the same goal? Measure delay, correct action and conflicting commitments.',[
 ['Hear a request','asr india nor','Mark the last confirmed turn and language.','qwen'],
 ['Interpret the goal','qwen llama kimi','Issue one task revision to speech and motion.','pi'],
 ['Produce speech','eleven gpt spoken','Bind what the listener actually heard to the goal.','-'],
 ['Plan the movement','pi gr oct','Align action units, frame and execution rate.','agentpi'],
 ['Schedule motion','agentpi','Cancel superseded commands before release.','-'],
 ['Observe completion','yolo','Compare the visible result with the spoken promise.','-']]],
 ['Allocate water','Schedule irrigation for one catchment. Track root-zone storage, withdrawals and unmet demand across a season.',[
 ['Locate the field','geo','Register local sensor coordinates against map time.','-'],
 ['Forecast weather','pollen weath','Translate precipitation to local inflow and uncertainty.','-'],
 ['Estimate demand','ts ts2','Supply demand intervals with units and timestamps.','m1'],
 ['Schedule allocation','m1','Enforce water balance, withdrawals and competing claims.','-'],
 ['Check delivery','','Read a flow meter and moisture sensor. Update stored water before replanning.','-']]]]
let plan=0,slots=[],config={}
let custom=false,goal='',parts=[{id:'',version:''},{id:'',version:''}]
function customBody(){
 const entries=parts.map(({id,version},i)=>{
  const next=parts[i+1]?.id
  const match=id&&next&&byId(id).find(e=>e.receiver===next&&e.relation==='handoff')
  return {id,version,case:C[id],receiver:next||null,match:match||null}
 })
 const options=all.slice().sort((a,b)=>a.name.localeCompare(b.name))
 $('custom').innerHTML=`<p>Define an outcome, then arrange parts in signal order. The register checks each pair for a recorded handoff. A family match still needs a test with your exact releases.</p>
 <label>Goal, environment and acceptance criteria<input id="goal" value="${esc(goal)}" placeholder="What should happen, by when, at what cost?"></label>
 <div class="steps">${entries.map(({id,version,match},i)=>`<article><small>Part ${i+1}</small>
 <select aria-label="Part ${i+1}" data-part="${i}"><option value="">Unmapped part</option>${options.map(k=>`<option value="${k.id}" ${id===k.id?'selected':''}>${esc(k.name)}</option>`).join('')}</select>
 <input data-version="${i}" value="${esc(version)}" aria-label="Release ${i+1}" placeholder="Release or custom part">
 ${id?`<p>${esc(C[id].input)} → ${esc(C[id].output)}</p>`:''}
 <b>${i===parts.length-1?'Final outcome to measure':match?status[match.status][0]+' → next part':'No handoff recorded here'}</b>
 ${match?`<p>${esc(match.connection)}</p>`:''}
 <button data-remove="${i}">Remove</button> ${id?tag(id):''}</article>`).join('')}</div>
 <button id="append">+ Add part</button> <button id="saveCustom">Save configuration ↓</button>`
 $('goal').oninput=e=>goal=e.target.value
 $('custom').oninput=e=>{if(e.target.hasAttribute('data-version'))parts[+e.target.dataset.version].version=e.target.value}
 $('custom').onchange=e=>{if(e.target.hasAttribute('data-part')){parts[+e.target.dataset.part].id=e.target.value;customBody()}}
 $('custom').onclick=e=>{if(e.target.hasAttribute('data-remove')){parts.splice(+e.target.dataset.remove,1);customBody()}}
 $('append').onclick=()=>{parts.push({id:'',version:''});customBody()}
 $('saveCustom').onclick=()=>download('custom-body',{revision,goal,parts:entries.map((e,i)=>({...e,version:parts[i].version})),scope:'Custom sequence. Compatibility and performance require testing.'})
}
function setup(n){
 custom=n===plans.length
 $('custom').hidden=!custom
 $('builder').hidden=custom
 $('plans').innerHTML=[...plans,['My own task']].map(([name],i)=>`<button data-plan="${i}" class="${i===n?'active':''}">${name}</button>`).join('')
 if(custom){customBody();return}
 plan=n;slots=plans[n][2].map(([role,ids,question,dest])=>({role,ids:ids.split(' ').filter(Boolean),question,dest,id:ids.split(' ')[0]}))
 build()
}
$('plans').onclick=e=>{if(e.target.dataset.plan)setup(+e.target.dataset.plan)}
function build(){
 let recorded=0
 let roles=slots.map(({id,ids,dest,role,question},i)=>{
  let target=slots.find(a=>a.ids.includes(dest))?.id
  let edge=target&&byId(id).find(e=>e.receiver===target&&e.relation==='handoff')
  if(edge&&['Signal','Tested'].includes(edge.status))recorded++
  return {role,id,name:C[id]?.name||'Unassigned',source:C[id]?.source,question,recipient:target||null,evidence:edge?status[edge.status][0]:'Open',check:edge?.check}
 })
 const measured=plan===0&&recorded===4
 config={revision,goal:plans[plan][1],roles,scope:measured?'See camera comparison for the exact controller and detector versions.':'Design hypothesis. End-to-end outcome unmeasured.'}
 $('builder').innerHTML=`<h3>${config.goal}</h3><p>${recorded} of ${roles.length} specified interfaces have a related exercise. ${config.scope} Candidate choices describe roles. Language support, timing and adapters still need to match.</p>
 <div class="steps">${slots.map(({id,ids,role,question},i)=>`<article><small>0${i+1} / ${role}</small>
 <select data-slot="${i}" aria-label="${role}"><option value="">Unassigned</option>${ids.map(k=>`<option value="${k}" ${k===id?'selected':''}>${esc(C[k].name)}</option>`).join('')}</select>
 ${id?`<div>${esc(C[id].input)} → ${esc(C[id].output)}</div>`:''}<p>${question}</p><b>${roles[i].evidence}${roles[i].recipient?' → '+esc(C[roles[i].recipient].name):''}</b>${id?tag(id):''}</article>`).join('')}</div>
 <button id="export">Save configuration ↓</button> &nbsp; ${measured?'<a href="#compare">Score this loop →</a>':''}`
 $('export').onclick=()=>download('body-plan',config)
}
$('builder').onchange=e=>{slots[+e.target.dataset.slot].id=e.target.value;build()}
let swap,scores,chosen=0
function compare(){
 const tolerance=+$('radius').value,strict=$('clean').checked
 scores=swap.results.map(r=>{
  const trials=swap.trials.filter(t=>t.version===r.version&&t.mode===r.mode)
  const count=trials.filter(t=>t.end<=tolerance&&(!strict||!t.wrong)).length
  return {...r,count}
 })
 $('score').innerHTML=`<div class="matrix"><table><thead><tr><th>Eye / queue</th><th>Goals met</th><th>Wrong moves</th><th>Travel (px)</th><th>Eye error (px)</th></tr></thead><tbody>${scores.map((r,i)=>`<tr><td><button data-run="${i}" class="${i===chosen?'active':''}">${r.version} · ${r.mode}</button></td><td><i><b style="width:${r.count/54*100}%"></b></i>${r.count} / 54</td><td>${r.wrong}</td><td>${r.travel.toLocaleString('en-US')}</td><td>${r.mae.toFixed(2)}</td></tr>`).join('')}</tbody></table></div>
 <p>${tolerance===10?'With the queue cleared, the eye with the lowest mean local error met the tighter endpoint in five fewer scenarios.':'All six configurations reached the selected endpoint in every scenario.'} ${strict?'Only a cleared queue avoided all wrong-way moves.':'The score ignores travel direction.'} Select a row to inspect one matched run.</p>`
 const r=scores[chosen],t=swap.trials.find(t=>t.version===r.version&&t.mode===r.mode&&t.initial===270&&t.first==='bus'&&t.shift===80&&t.switch===1)
 const points=k=>t.trace.map((p,i)=>[32+i*44,135-p[k]*.47]).join(' ')
 $('trace').innerHTML=`<h3>${r.version} · ${r.mode} queue</h3><p>Bus to person at tick 1 · view shifts +80 px at tick 5 · ${t.wrong} wrong-way moves</p>
 <svg viewBox="0 0 730 252" role="img" aria-label="Reference error and pan commands over 16 ticks"><path d="M32 135H705 M76 20V221 M252 20V221" stroke="#58728e" stroke-dasharray="4 4"/>
 ${[0,1,5,10,15].map(i=>`<text x="${32+i*44}" y="245">${i}</text>`).join('')}<polyline points="${points('reference')}" fill="none" stroke="#70eed4" stroke-width="3"/><polyline points="${points('command')}" fill="none" stroke="#ffc475" stroke-width="3"/></svg><small><span style="color:#70eed4">Reference error</span> · <span style="color:#ffc475">Pan command</span> · Signed pixels by tick. Horizontal line marks zero.</small>`
}
$('score').onclick=e=>{if(e.target.dataset.run){chosen=+e.target.dataset.run;compare()}}
$('radius').onchange=$('clean').onchange=compare
$('save').onclick=()=>download('camera-results',{revision,endpointPixels:+$('radius').value,requireNoWrongWay:$('clean').checked,scenarioCount:54,scores,source:location.origin+'/ai-constellation/swap.json'})
$('principles').innerHTML=[
 ['Anatomy','G(t) = (parts, interfaces)','What can affect what? Trace each producer through its adapter to a consumer. Remove a connection and observe which ability disappears.','26 interfaces exercised across 13 of 23 sampled families. Ten families have no outgoing exercise here.','yolo'],
 ['Information theory','I(X ; Y | Z) = H(X | Z) − H(X | Y,Z)','How much uncertainty about the goal X does signal Y remove beyond context Z? Compare held-out predictions with and without the signal.','Changed outputs alone cannot establish an information gain.','asr'],
 ['Control and physiology','x(t+1) = F(x(t), u(t), disturbance)','Which state survives an instruction change? Track the error, the age of the queued action and the delay until recovery.','Clearing old commands removed 108 wrong-way moves per detector.','agentpi'],
 ['Energy and time','E = ∫ P(t) dt','Which tasks remain affordable? Include sensors, waiting, adapters and recovery within a stated meter boundary.','No whole-device joule measurement for the camera.','meter'],
 ['Earth science','Δ storage = inflow − outflow','A body shares an environment. For irrigation, record the basin, interval, rainfall, withdrawals, drainage and evapotranspiration.','A forecast still needs a local water balance and field readings.','weath'],
 ['Game theory','Δᵢ = max utility from a unilateral deviation − current utility','Who benefits if several agents share a resource? Specify each payoff and vary one policy at a time. Check joint feasibility separately.','Competing users and payoff data remain open.','m1'],
 ['Adaptation','Retention = performance after change / baseline','Does the body retain an old ability while acquiring a new one? Use the same held-out tasks and state the time and repair budget.','A repaired test in one memory task still misread a clock change.','repair'],
 ['Contribution','ΔY = Y(candidate) − Y(baseline)','Change one part while holding the rest fixed. Compare outcomes, delays and resource use. Repeat in a second assembly to expose interactions.','The detector contrast depends on the endpoint tolerance and queue policy.','fuzzy']
].map(([title,formula,question,result,id])=>`<article><h3>${title}</h3><b>${formula}</b>${question}<p>${result}</p>Related case · ${tag(id)}</article>`).join('')
async function route(){
 let [tab,id]=location.hash.slice(1).split('=')
 if(!['plan','compare','limits'].includes(tab))tab='map'
 for(let el of $('tabs').children){let on=el.hash==='#'+tab;el.classList.toggle('active',on);$(el.hash.slice(1)+'View').hidden=!on}
 if(tab==='map'){if(id&&Object.hasOwn(C,id)){clear();pick=id}render()}
 if(tab==='compare'){if(!swap){$('score').textContent='Reading the 324 traces…';swap=await read('swap')}compare()}
 $('loading').hidden=true
 if(root.getBoundingClientRect().top<0)root.scrollIntoView()
}
setup(0)
window.addEventListener('hashchange',route)
await route()
})().catch(e=>{document.getElementById('loading').textContent='The register could not load. Reload this page to try again.';console.error(e)})

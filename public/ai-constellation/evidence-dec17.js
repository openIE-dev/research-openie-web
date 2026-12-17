(() => {
 const root='/ai-constellation/', el=id=>document.getElementById(id)
 const safe=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))
 const options=items=>items.map(v=>'<option>'+safe(v)+'</option>').join('')
 const read=async path=>{const r=await fetch(root+path);if(!r.ok)throw Error(path);return r.json()}
 const link=(url,txt)=>'<a href="'+safe(url)+'">'+safe(txt)+'</a>'
 const choice=(id,text,items)=>'<label>'+text+'<select id="'+id+'">'+options(items)+'</select></label>'
 const unique=xs=>Array.from(new Set(xs))
 function trial(t){
  const short=['DeepSeek V4 Flash','Gemini 3.8 Flash','GPT-6.3 Astra'],enc=Object.keys(t.index)
  const labels=['Qwen3 Embedding 8B','text-embedding-3-large','Qwen3 Embedding 8B + instruction']
  const byKey=new Map(t.rows.map(x=>[[x.reader,x.question,x.doc].join(),x]))
  const lookup=(e,r)=>t.index[enc[e]].map((doc,i)=>byKey.get([t.readers[r],i,doc].join()))
  let e=0,r=0,q=8
  const host=el('trial30')
  host.innerHTML=`<div class="duo30"><div><div class="matrix30"><small>Passes / 13</small>${short.map(x=>'<span class="col30">'+x+'</span>').join('')}${enc.map((_,i)=>'<span>'+labels[i]+'</span>'+short.map((reader,j)=>{
   const count=lookup(i,j).filter(x=>x.ok).length
   return '<button style="--rate:'+count/13*100+'%" aria-label="'+labels[i]+' with '+reader+', '+count+' of 13" data-cell="'+i+j+'">'+count+'/13</button>'
  }).join('')).join('')}</div>
  <div id="league30"></div><div class="cases30"></div><p class="meta30">✓ Supported &nbsp; <span style="color:#ffd696">× Wrong passage</span> &nbsp; <span style="color:#ffb8d5">– Reader miss</span></p>
  </div><div id="path30" class="box30" aria-live="polite"></div></div>
  <details><summary>How we scored the pairs and tested the query format</summary>
  <p>One English passage per question, chosen by highest cosine similarity. A pass requires the designated passage and a correct numeric response. An abstention can be appropriate and still leave the task unfinished. All readers received the same prompt format. We requested low effort for DeepSeek, high for Gemini and xhigh for Astra, with a 1,200 token limit.</p>
  <p>We reused identical reader calls across retrieval conditions. The six pairs and three follow-up configurations share 51 calls. Adding a query instruction changed one wrong passage to another. The 13 questions draw on this study and share facts. There was no independent holdout. Energy was unmetered.</p></details>
  <div class="meta30">${link(root+'retrieval-dec17.zip','Python harness + results')} &nbsp; · &nbsp; ${link(root+'retrieval-dec17.json','All traces')} &nbsp; · &nbsp; <a href="#ratings">Public model scores ↓</a></div>`
  function refresh(){
   const rows=lookup(e,r),row=rows[q],[question,gold,expected]=t.cases[q]
   const league=e===1?(r===0?'Hybrid':'Frontier API'):(r===0?'Open Weight':'Hybrid')
   host.querySelectorAll('[data-cell]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.cell===''+e+r))
   el('league30').innerHTML='<small>'+league+' · '+(e===2?'follow-up':'paired trial')+'</small><h3>'+labels[e]+' → '+short[r]+'</h3>'
   host.querySelector('.cases30').innerHTML=rows.map((x,i)=>'<button data-q="'+i+'" aria-pressed="'+(q===i)+'" aria-label="Question '+(i+1)+', '+(x.ok?'supported':x.doc!==t.cases[i][1]?'wrong passage':'reader miss')+'" class="'+(x.ok?'':x.doc!==t.cases[i][1]?'miss30':'read30')+'">'+(x.ok?'✓':x.doc!==t.cases[i][1]?'×':'–')+'<br>'+(i+1)+'</button>').join('')
   el('path30').innerHTML=`<small>Question ${q+1} / 13</small><h3>${safe(question)}</h3><small>Retrieved</small><p>${safe(t.docs[row.doc])}</p>${row.doc===gold?'':'<small>Needed instead</small><p>'+safe(t.docs[gold])+'</p>'}<strong>${row.ok?'✓ Supported':row.doc!==gold?'Retrieval miss':'Reader miss'}</strong><br>Returned ${safe(row.answer)} · Expected ${expected}<p>${safe(row.provider)} · ${safe(row.served)}</p>`
  }
  host.onclick=ev=>{const btn=ev.target.closest('button');if(!btn)return
   if(btn.dataset.cell){[e,r]=btn.dataset.cell.split('').map(Number);refresh()}
   else if(btn.dataset.q!==undefined){q=+btn.dataset.q;refresh();host.querySelector('[data-q="'+q+'"]').focus({preventScroll:true})}}
  refresh()
 }
 const plans={
 'Audio':['Qwen3 ASR 1.7B → DeepSeek V4 Flash','The first model had low word error on PERIT-STT. The reader handled arithmetic from short records. Test whether corrections and names survive a noisy call.'],
 'Vision':['Gemma 4 31B → DeepSeek V4 Flash','Use the visual model to extract chart values, then compute the answer separately. Score column swaps and wrong units.'],
 'Voice':['Gemini 3.8 Flash → Eleven v4 Turbo','Compare spoken names and numbers with the input text. The voice preference interval overlaps Qwen Audio 3.1 TTS Plus. Try both before choosing a speaker.'],
 'Reasoning':['DeepSeek V4 Flash → GPT-6.3 Astra','The readers tied on supported answers. Add a second pass only if it catches errors on fresh questions at an acceptable delay.'],
 'Science':['Gemini 3.8 Flash → Gemini 4 Argon','Extract a plot using the visual model, then solve from the extracted data. Check units against a calculation from the original measurements.'],
 'Generative creation':['GPT-Image-2.5 Sunburst → Qwen3 VL 8B Instruct','Generate a labeled figure, then read back its labels. Check every value against the source table.'],
 'Computer use':['Claude Sonnet 5 → Gemini 3.8 Flash','Act in a sandbox and supply a new screenshot to a separate visual checker. A shell score leaves pointer accuracy open.'],
 'Verification':['GPT-6.3 Astra → DeepSeek V4 Flash','Provide the second reader with an independent source. Test planted errors in records both models might trust.'],
 'Recovery':['Claude Sonnet 5 → Claude Opus 5.5','Interrupt a sandbox write and pass its receipt to the second model. Count duplicate writes and lost updates.'],
 'Resource control':['DeepSeek V4 Flash → Claude Sonnet 5.5','Use a small first pass to decide when to escalate. Count missed deadlines and record real meter readings separately from token cost.']
 }
 function evidence({boards,checked},{cells}){
  const related=id=>boards.flatMap(b=>b.rows.filter(x=>x.id===id).map(x=>[b,x]))
  function matches(id){
   const rows=related(id)
   const context=boards.find(b=>b.rows.some(x=>x.context===id))
   if(context)return link(context.url,'David AI · voice comparison ↗')+'<br>Marin 57.4% vs Cedar 42.6% across 2.0 and 2.1 together. No separate 2.1 voice score.'
   return rows.length?rows.map(([b,x])=>link(b.url,b.source+' · '+b.title+' · '+x.score+(b.lower?' ↓':' ↑'))+'<em style="display:block;font-size:12px;font-style:normal">'+safe(x.name)+' · '+b.kind+'</em>').join(''):'No matched public result in this edition.'
  }
  const roles=unique(cells.map(x=>x.role)),leagues=unique(cells.map(x=>x.league))
  const ids=unique(cells.flatMap(c=>c.models)),missing=ids.filter(id=>!related(id).length)
  el('external30').innerHTML=`<div class="filters30">${choice('type30','Function',['All functions',...unique(boards.map(x=>x.role))])}${choice('kind30','Evidence',['All sources',...unique(boards.map(x=>x.kind))])}<label>Model or evaluator<input type="search" placeholder="Arena, Kokoro, Qwen…" id="search30"></label></div><div id="count30" class="meta30" role="status"></div><div id="boards30" class="boards30"></div><button id="more30" type="button">Show all boards</button><p class="meta30">Model names matched for ${ids.length-missing.length} of ${ids.length} December configurations. Only pooled voice comparisons for ${missing.map(safe).join(', ')}. Selected observations only. Dates mark the board update where available, otherwise the day we checked it. ${link(root+'ratings-dec17.json','Download score register')}</p>`
  function filter(all=false){
   const query=el('search30').value,role=el('type30').value,kind=el('kind30').value
   const normalize=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'')
   const out=boards.filter(b=>(role==='All functions'||role===b.role)&&(kind==='All sources'||kind===b.kind)).map(b=>({...b,rows:b.rows.filter(x=>normalize([b.source,b.title,x.name,x.id].join(' ')).includes(normalize(query)))})).filter(b=>b.rows.length)
   el('count30').textContent=out.reduce((n,b)=>n+b.rows.length,0)+' observations across '+out.length+' tables'+(out.length>4&&!all?' · Showing the first four':'')
   el('boards30').innerHTML=out.slice(0,all?out.length:4).map(b=>`<div class="board30"><small>${b.kind} · ${b.date||'Checked '+checked}</small><h3>${link(b.url,b.source+' ↗')} &nbsp; ${safe(b.title)}</h3><p>${b.lower?'↓ Lower':'↑ Higher'} is better. ${safe(b.note)}</p>${b.rows.map(x=>'<div class="item30"><span>'+safe(x.name)+'</span><b>'+safe(x.score)+'<em>'+safe(x.detail)+'</em></b></div>').join('')}</div>`).join('')||'<p>No matching score. Clear a filter or try another model name.</p>'
   el('more30').hidden=all||out.length<=4
  }
  el('more30').onclick=()=>filter(true)
  ;['type30','kind30','search30'].forEach(id=>el(id).oninput=()=>filter())
  filter()
  const local=el('local30')
  local.innerHTML=choiceBar()+'<div id="localDetail30"></div>'
  function choiceBar(){return '<div class="filters30">'+choice('job30','Function',roles)+choice('roster30','League',leagues)+choice('pair30','Pair within league',[])+'</div>'}
  function selectPair(id){
   const role=el('job30').value,league=el('roster30').value
   const list=cells.filter(x=>x.role===role&&x.league===league).sort((a,b)=>b.points-a.points||b.hits-a.hits)
   el('pair30').innerHTML=options(list.map(x=>x.design+' · '+x.hits+'/10 · '+x.tier+' · '+x.points+' pts'))
   const pick=list.find(x=>x.design===id)||list[0]
   el('pair30').selectedIndex=list.indexOf(pick)
   const advice=role==='Voice'&&league==='Frontier API'?'All four pairs recovered the test words. For naturalness, try Marin first on the strength of the pooled preference study. Check it against Cedar on your own calls.':role==='Audio'&&league==='Frontier API'?'Both transcribers reached ten with GPT-5.4 mini. Start with GPT-4o mini transcribe for its lower PERIT-STT word error, then retest names and corrections.':''
   const plan=plans[role],others=list.filter(x=>x!==pick&&x.models.some((m,k)=>m===pick.models[k]))
   const high=Math.max(...list.map(x=>x.hits)),tied=list.filter(x=>x.hits===high).map(x=>x.design).join(' / ')
   el('localDetail30').innerHTML=`<div class="duo30"><div><small>${league} · ${role} ${pick.design} · Local tier ${pick.tier}</small><div class="pair30">${pick.models.map(id=>'<div><strong>'+safe(id)+'</strong>'+matches(id)+'</div>').join('<span>⟶</span>')}</div>
   <p class="meta30">Public results describe each model at the settings shown. Scores for a different function supply context only.</p></div>
   <div class="box30"><small>Single changes · same ten inputs</small><h3>${pick.hits}/10 correct · ${pick.points} match points</h3>${others.map(x=>{const k=x.models[0]===pick.models[0]?1:0;const delta=x.hits-pick.hits;return '<div class="item30"><span>Replace '+(k?'second':'first')+' with '+safe(x.models[k])+'</span><b>'+(delta>0?'+':'')+delta+'<em>'+x.design+' · '+x.hits+'/10</em></b></div>'}).join('')}
   ${advice?'<p>'+advice+'</p>':''}<p>Highest accuracy here · ${tied} (${high}/10). Match points also consider latency. Ten checks give limited evidence for a deployment.</p>
   <div class="switch30">${list.map(x=>'<button data-pick="'+x.design+'" aria-pressed="'+(x===pick)+'">'+x.design+' · '+x.hits+'</button>').join('')}</div></div></div>
   <div class="plan30">${plan?'<small>Candidate to test · unrun · across leagues</small><h3>'+plan[0]+'</h3><p>'+plan[1]+'</p>':'<small>New paired trial · separate task</small><h3>text-embedding-3-large → DeepSeek V4 Flash</h3><p>13/13 supported answers. GPT-6.3 Astra tied it. <a href="#retrieval">Inspect both paths ↑</a></p>'}
   <div class="meta30"><button id="go30">See related boards ↓</button> &nbsp; ${link(root+'pairing/?pair='+cells.indexOf(pick)+'#build','Open this pair in the harness')} &nbsp; · &nbsp; ${link(root+'#head-to-head','Hear three connected bodies')}</div></div>`
   el('go30').onclick=()=>{el('kind30').selectedIndex=0;el('type30').value=boards.some(b=>b.role===role)?role:'Reasoning';el('search30').value='';filter(true);location.hash='ratings';el('ratings').scrollIntoView()}
   el('localDetail30').querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>selectPair(b.dataset.pick))
  }
  el('job30').onchange=el('roster30').onchange=()=>selectPair()
  el('pair30').onchange=()=>selectPair(el('pair30').value[0])
  const focus=(role,league,letter)=>{el('job30').value=role;el('roster30').value=league;selectPair(letter)}
  focus('Voice','Frontier API','A')
  window.displayEvidence30=(node,models)=>{
   if(!node)return
   node.innerHTML=models.map(m=>'<strong>'+safe(m)+'</strong><br>'+matches(m)).join('<br>')
  }
  document.addEventListener('click',ev=>{
   const b=ev.target.closest('[data-study30]')
   if(!b)return
   const c=cells[Number(b.dataset.study30)]
   if(c)focus(c.role,c.league,c.design)
  })
  window.dispatchEvent(new Event('evidence30'))
 }
 Promise.all([read('ratings-dec17.json'),read('pairing/round-robin.json'),read('retrieval-dec17.json')]).then(([scores,round,t])=>{
  trial(t);evidence(scores,round)
  if(['#ratings','#retrieval','#pairs'].includes(location.hash))el(location.hash.slice(1)).scrollIntoView()
 }).catch(e=>{el('trial30').append(' Interactive results unavailable. The downloads remain accessible.');console.error(e)})
})()

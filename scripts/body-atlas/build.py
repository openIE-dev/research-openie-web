"""Render the comparative atlas from verified records. Run from repository root."""
from pathlib import Path
import base64,json
from cases import CASES
root=Path(__file__).parent
base='https://research.joulesperbit.ai'
data=Path('public/data/ai-has-a-body')
out=Path('public/living/ai-has-a-body/atlas')
out.mkdir(parents=True,exist_ok=True)
results=json.loads((data/'experiment-02.json').read_text())
counts=results['counts']
C='#68e5d7';G='#ffbc65';M='#b9cce2';W='#f1f6ff';R='#ff8f7c'
def art(name,alt):
    i=int(name[-1]); k=name[:-1]; net=k=='networks'
    pos=('left' if i==0 else 'right')+' center' if net else f'{i%3*50}% {i//3*100}%'
    return f'<div class="art {k} {"net" if net else ""}" role="img" aria-label="{alt}" style="background-position:{pos}"></div>'
def flow(s,a=''):
    return f'<div class="flow {a}">'+''.join('<b>'+x+'</b>' for x in s.split('|'))+'</div>'
def svg(slug,title,desc,body,h):
    return f'<div class="strip"><svg viewBox="0 0 1400 {h}" role="img" aria-labelledby="{slug}-t {slug}-d" xmlns="http://www.w3.org/2000/svg"><title id="{slug}-t">{title}</title><desc id="{slug}-d">{desc}</desc>{body}</svg></div>'
def text(x,y,s,c=W,size=20,anchor='middle',weight=500):
    return f'<text x="{x}" y="{y}" font-size="{size}" font-weight="{weight}" fill="{c}" text-anchor="{anchor}">{s}</text>'
def rect(x,y,w,h,fill,stroke='none',r=6):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{fill}" stroke="{stroke}" rx="{r}"/>'
def line(d,c=M):
    return f'<path d="{d}" fill="none" stroke="{c}" stroke-width="2.5" marker-end="url(#tip)"/>'
def organmap():
    s='<defs><marker id="tip" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path fill="#a6b9ce" d="M0 0 L6 3 L0 6Z"/></marker></defs>'
    for j,(name,func,contract) in enumerate([('Sensory','Read the oldest marker','observe()'),('Control','Predict the remaining lines','resolve()'),('Boundary','Review a proposed write','review_action()'),('Motor','Perform the summary','execute()'),('Structure','Restore the saved map','describe_body()'),('Metabolic','Count process energy','query_budget()'),('Regulation','Limit further work','set_regulation()'),('Dataflow','Route notes and transcript','send()')]):
        x=10+j%4*365;y=60+j//4*342;col=C if j<4 else G
        s+=rect(x,y,280,133,'#101e34','#39536d')+text(x+18,y+31,f'0{[1,3,7,2,6,4,8,5][j]}',col,16,'start')+text(x+56,y+33,name,W,23,'start',650)+text(x+18,y+74,func,M,18,'start')+text(x+18,y+110,contract,col,17,'start')
    for i in range(3):s+=line(f'M{290+i*365} 127 h84')
    s+=line('M150 402 V320 H448 V193',G)+line('M565 402 V193',G)+line('M655 469 H740',G)+line('M880 402 V193',G)+line('M1245 193 V402',C)+line('M1140 402 V254 H107 V193',C)
    for x,y,t in [(285,309,'prior belief'),(627,364,'budget'),(944,364,'limit'),(1301,303,'writes'),(815,242,'observed outcome')]:s+=text(x,y,t,M,17)
    s+=text(10,31,'FAST LOOP    /    before and after one action',C,19,'start')+text(10,590,'PERSISTENT STATE    /    memory, energy and regulation across actions',G,19,'start')
    return svg('contracts','Eight systems and their interfaces','The action path moves from sensing through control and review to the motor. Routing returns observations. Memory and energy inform the next decision. A proposed regulator can constrain it.',s,605)
def probe():
    s=''
    for row,(title,n,w,shared,desc) in enumerate([('Separate',11,0,0,'11 markers remain'),('Shared',11,2,1,'10 markers remain'),('Exact fit',10,2,0,'10 markers remain')]):
        y=44+row*111
        s+=text(8,y+27,title,W,25,'start',650)+text(8,y+56,['Notes go elsewhere','One marker lost','No loss either way'][row],M,16,'start')
        for k in range(12):
            x=234+k*71
            v=k+shared
            note=n<=v<n+w
            s+=rect(x,y,63,62,C if v<n else G if note else '#192b45')
            s+=text(x+31,y+39,str(v+1) if v<n else '•' if note else '–','#081425' if note or v<n else M,22)
        s+=text(1110,y+25,desc,W,22,'start')+text(1110,y+53,['Infer separate','Infer shared','Keep old belief'][row],G,18,'start')
    return svg('markers','Three readbacks from a twelve-slot queue','With eleven markers, two writes either preserve all eleven or evict the oldest. With ten markers, both routes preserve the same ten.',s,368)
def bars(data,maximum,fmt,color=C):
    return ''.join(f'<div class="row"><b>{label}</b><div class="track"><em style="width:{100*v/maximum:.4f}%;background:{color}"></em></div><output>{fmt(v)}</output></div>' for label,v in data)
html=[]
paper=base+'/papers/ai-has-a-body/'
kit=base+'/data/ai-has-a-body/experiment-02.zip'
pdf=base+'/data/ai-has-a-body/atlas.pdf'
def plate(id_,label,title,body,foot='',head='h2'):
    i=len(html)+1
    html.append(f'''<section class="plate" id="{id_}"><div class="brow"><b>AI Has A Body / {label}</b><span>OpenIE Research  {i:02} / 14</span></div><{head}>{title}</{head}>{body}<div class="foot"><span>JoulesPerBit  /  Comparative atlas  ·  15 Dec 2026</span>{foot or '<a href="#index">Index ↑</a>'}</div></section>''')
index=''.join(f'<a href="#system-{j}">{art(x[2],x[1])}<div><small>0{j} {x[1]}</small>{x[0]}</div></a>' for j,x in enumerate(CASES,1))
plate('index','Comparative anatomy','AI Has A Body',f'''<div class="duo"><div class="panel"><h3>Eight systems across life and software</h3><p class="intro">A plant holds a water channel open. A fungus seals a damaged passage. A single cell stores a trace of its past in the tubes that carry its food.</p><p>What would an AI have to sense, remember and regulate to protect its own abilities? Start with the function. Change one part of the system and see what else changes.</p>
<div class="note">Anatomy describes the parts and their connections. Physiology describes what moves through them, what changes and how the system responds.</div><p><a href="#parallel">Compare living systems and AI →</a></p><p><a href="#test">See the hidden-change experiment →</a></p></div><div class="overview">{index}</div></div>''',f'<a href="{paper}">David Charlot · Open Interface Engineering · Read the study ↗</a>','h1')
pairs=[
 ('Visual motion','Change tunnel cues','Dance reflects optic flow','Mask marker readback','Detection falls to zero'),
 ('Arm circuitry','Interrupt brain input','Local extension persists','Change motor routine','168 more jobs preserved¹'),
 ('Arm and handle','Remove learned force','Reach curves in reverse','Keep a stale map','294 forecast errors'),
 ('Flagellar motor','Reduce driving force','Rotation slows','Limit process spending','Active stops early'),
 ('Flow tubes','Add a nutrient source','Tube diameters shift','Share a full queue','Oldest line lost'),
 ('Xylem walls','Reduce wall cellulose','Conduit collapses','Erase saved map','Test restart accuracy'),
 ('Fungal septum','Remove HEX-1','Injury spreads loss','Disable isolation','Test damage spread'),
 ('Leptin signaling','Supply leptin','Food intake falls','Vary energy supply','Test recovery time')]
summary='<div class="atlas-matrix"><div class="compare cap"><b>Structure</b><b>Biological change</b><b>Observed effect</b><b>AI change</b><b>AI outcome</b></div>'
for j,(part,trigger,effect,change,outcome) in enumerate(pairs,1):
    case=CASES[j-1]
    summary+=f'<div class="compare"><a href="#system-{j}">{art(case[2],case[1])}<span>{case[1]}<small>{part}</small></span></a><div>{trigger}</div><div>{effect}</div><div>{change}</div><div>{outcome}<small>{"Proposed test" if j>=6 else "Observed"}</small></div></div>'
plate('parallel','Cross-species comparison','How structure changes what a body can do',summary+'</div><p class="caption">¹ Staging versus batching, out of 1,512 requests. Each row compares functions across different systems. The two experiments are separate. Select an organism for its evidence and limits.</p>')

plate('plan','Reference anatomy','What connects the eight systems?',f'''<p class="intro">Trace a summary request from sensing to action. The same write can alter what the agent will be able to deliver next.</p>{organmap()}
<div class="note">This is the proposed body plan. Experiment 02 implements queue sensing, a saved belief, action selection, routing and a process counter. Independent vetoes and adaptive regulation remain open.</div>''')
for j,(system,species,pic,title,anatomy,chain,obs,author,pmid,contract,achain,status,result,edge) in enumerate(CASES,1):
    plate('system-'+str(j),'0'+str(j)+' '+system,title,f'''<div class="bio"><div>{art(pic,species+' illustration')}<div class="caption">FIG. {j:02} / {species} · illustrative, not to scale</div></div>
<div><div class="panel"><div class="tag">Living system  /  {species}</div><h3>{system}</h3><p>{anatomy}</p>{flow(chain)}<p>{obs}</p></div>
<div class="panel"><div class="tag gold">AI parallel  /  {status}</div><h3>{contract}</h3>{flow(achain,'ai')}<p>{result}</p></div></div></div>
<div class="note">{edge}</div>''',f'<a href="https://pubmed.ncbi.nlm.nih.gov/{pmid}/">{author} · PMID {pmid} ↗</a> <a href="#index">Index ↑</a>')
plate('test','Experiment 02','Can the agent tell when its body changes?',f'''<p class="intro">A restarted controller has a saved map. Before accepting live work, it can write two notes and check a queue of disposable markers. The environment can move its working space without warning.</p>
<div class="legend"><span><i style="background:{C}"></i>Numbered marker</span><span><i style="background:{G}"></i>Working note</span><span>Oldest entry at left · 12 slots</span></div>
{probe()}<div class="split"><div><h3>Change the route</h3><p>With only one slot free, two writes reveal sharing. The controller compares the surviving sequence with its original markers. It then clears the test records and accepts the pending lines.</p></div><div><h3>Block the observation</h3><p>The masked controller makes the very same writes. Only the scorer sees the outcome. If the readback matters, the saved belief should survive even when the connection changes.</p></div></div>
<div class="note">The exact-fit row shows a shared queue. Separate scratch would leave the final two slots empty. The controller can read only surviving numbered markers, so the two cases look identical.</div>''')
def series(seq,key):return [(x.title(),counts[x][key]) for x in seq]
order=['active','selective','reactive','masked','sham','stale']
plate('results','Experiment 02 · discovery','Feedback exposed the hidden connection.',f'''<div class="matrix"><div><strong>252</strong><span>Six-request lifetimes</span></div><div><strong>216</strong><span>Unannounced changes</span></div><div><strong>1,296</strong><span>Unchanged boundaries</span></div><div><strong>0</strong><span>Active false alarms</span></div></div>
<div class="controls" aria-label="Change detection timing"><button aria-pressed="true" id="immediate">Before acting</button><button aria-pressed="false" id="eventual">By end of lifetime</button></div>
<div class="split"><div><h3 id="timing">Detected before acting · of 216</h3><div id="detect">{bars(series(order,'hit'),216,str)}</div></div>
<div><h3>Both jobs delivered · of 1,512</h3>{bars(series(order,'joint'),1512,lambda n:f'{n:,}',G)}</div></div>
<div class="split"><p>Active caught all 108 changes in each direction. Masking just its readback cut immediate detection to zero. The same probes ran in both cases. This isolates the role of that signal under this rule.</p><p>Selective checked only when a batch could displace text. It detected 84 changes immediately and 60 later. Reactive used completed work and detected 114 by the end. Neither beat staging on delivery.</p></div>
<div class="note">A correct map mattered less than a safe action. Selective had the wrong placement on 302 requests, yet made zero errors predicting batch survival. In those cases the connection could not change the answer.</div>''',f'<a href="{kit}">Experiment 02 · Protocol, records and independent checker ↗</a>')
energy=results['windows']['open']
pols=['stage','batch','oracle','reactive','stale','selective','masked','active']
plate('energy','Experiment 02 · physiology','What did checking cost?',f'''<p class="intro">Staging reused one working slot. It delivered both jobs just as often as active inspection, with a lower process reading in every uncapped window.</p>
<div class="split"><div><h3>Process joules · median</h3>{bars([(p.title(),energy[p]['median']) for p in pols],3,lambda n:f'{n:.3f}',G)}</div>
<div><h3>Both jobs · of 1,512</h3>{bars(series(pols,'joint'),1512,lambda n:f'{n:,}')}</div></div>
<div class="split"><p>Five uncapped windows per policy, each with 145,152 requests. Median process readings were 1.120 J for staging and 2.786 J for active inspection. Repeats improve counter resolution. The grid still has 1,512 requests per policy.</p><p>At a 1.994 J limit, active and selective overshot in every window. Staging stayed inside the limit. The meter was sampled every 18,144 requests. A finer controller could act sooner.</p></div>
<div class="note">Process counter only · reported_j. No board or per-action measurement. The agent followed a supplied probe rule in a two-route world. The biological parallels are hypotheses about function, not proof of a common mechanism.</div>''',f'<a href="{paper}">Study ↗</a> <a href="{kit}">Evidence ↗</a> <a href="#index">Index ↑</a>')
style=(root/'style.css').read_text()
fonts=['inter','jetbrains-mono','space-grotesk']
def resource(path,offline):
    if not offline:return '/'+str(path.relative_to('public'))
    return 'data:'+('font/woff2' if path.suffix=='.woff2' else 'image/png')+';base64,'+base64.b64encode(path.read_bytes()).decode()
for offline,dest in [(False,out/'index.html'),(True,Path('../Body-atlas.html'))]:
    css=''
    for name in fonts:
        val=resource(Path('public/fonts/'+name+'-latin.woff2'),offline)
        css+=f'@font-face{{font-family:"{name.title().replace("-"," ")}";src:url({val}) format("woff2");font-weight:300 800;font-display:swap}}'
    for name in ('life','networks','detail'):
        val=resource(data/(name+'.png'),offline)
        css+=f'#atlas .{name}{{background-image:url({val})}}'
    dest.write_text(f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>AI Has A Body · Comparative anatomy and physiology atlas</title><meta name="description" content="Eight biological comparisons and a controlled test of how a software agent detects changes in its own wiring."><style>{css}{style}</style></head>
<body><main id="atlas"><div class="bar"><a href="{paper}">← AI Has A Body</a><a href="#index">Atlas</a><a href="#test">Experiment 02</a><a href="{pdf}">A3 PDF ↓</a><a href="{kit}">Research kit ↓</a></div>{''.join(html)}</main>
<script>
(()=>{{
const values={[ [counts[p][k] for p in order] for k in ('hit','ever')]};
const buttons=['immediate','eventual'].map(k=>document.getElementById(k));
buttons.forEach((b,i)=>b.onclick=()=>{{
 buttons.forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)));
 document.querySelector('#timing').textContent=(i?'Detected by end':'Detected before acting')+' · of 216';
 document.querySelectorAll('#detect .row').forEach((row,k)=>{{
 const v=values[i][k];row.querySelector('em').style.width=(100*v/216)+'%';row.querySelector('output').textContent=v;
 }});
}});
}})();
</script></body></html>''')

    if not offline:
        dest.write_text(dest.read_text().replace(base,'').replace('JoulesPerBit  /','OpenIE  /'))

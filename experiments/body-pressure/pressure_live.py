from pathlib import Path
import modal, os, json, io, re, math, hashlib, time, base64
app=modal.App('openie-body-pressure')
image=modal.Image.debian_slim(python_version='3.12').apt_install('fonts-dejavu-core').pip_install('httpx','Pillow','fastapi[standard]').add_local_dir(str(Path(__file__).parent/'fixtures'),remote_path='/fixtures')
secret=modal.Secret.from_name('body-lab-inference')

def go(d,audio,roster,body,emit,voice_check=False):
 report={}
 import httpx,threading,sqlite3,random
 from concurrent.futures import ThreadPoolExecutor,Future
 from PIL import Image,ImageDraw,ImageFont
 client=httpx.Client(timeout=45)
 start=time.monotonic()
 n=d['n']; e=d['expected'];C=['red','blue','green','yellow'];rules=['median','range','middle','above']
 roles=list(next(iter(roster.values())))
 cache={};lock=threading.Lock();log={};media={}
 def b64(v):return base64.b64encode(v).decode()
 def sha(v):return hashlib.sha256(v).hexdigest()
 def make(lines):
  im=Image.new('RGB',(1060,55*len(lines)+20),'#111b33')
  dr=ImageDraw.Draw(im)
  for i,line in enumerate(lines):dr.text((18,10+i*55),line,fill='#8fe6df' if i==0 else 'white',font=ImageFont.truetype('DejaVuSansMono.ttf',26))
  out=io.BytesIO();im.save(out,'PNG');return out.getvalue()
 def call(m,kind,task,img=None):
  desc=[m,kind,task,sha(img) if img else None]
  h=sha(json.dumps(desc).encode())[:20]
  with lock:
   leader=h not in cache
   f=cache.setdefault(h,Future())
  if not leader:return f.result()
  t=time.monotonic()
  try:
   si=m.startswith('Qwen/')
   auth=os.environ['SI' if si else 'ROUTER']
   base='https://api.siliconflow.com/v1/' if si else 'https://openrouter.ai/api/v1/'
   if kind=='text':
    p='chat/completions'
    msg=[{'type':'image_url','image_url':{'url':'data:image/png;base64,'+b64(img)}},{'type':'text','text':task}] if img else task
    kw=dict(messages=[dict(role='user',content=msg)],max_tokens=900,**({} if si else dict(reasoning={'effort':'low'})))
   elif kind=='asr':
    p='audio/transcriptions';kw=dict(input_audio=dict(data=b64(img),format=task))
   elif kind=='emb':
    p='embeddings';kw=dict(input=task)
   elif kind=='tts':
    voice='af_heart' if 'kokoro' in m else 'ryan' if 'qwen' in m else 'JBFqnCBsd6RMkjVDRZzb'
    p='audio/speech';kw=dict(input=task,voice=voice,response_format='mp3')
   else:
    p='images/generations' if si else 'images'
    kw=dict(prompt=task,**(dict(image_size='1024x1024',batch_size=1) if si else dict(size='1024x1024',**({'quality':'low'} if 'openai' in m else {}))))
   for attempt in range(3):
    try:
     r=client.post(base+p,headers={'Authorization':'Bearer '+auth},json=dict(model=m,**kw));r.raise_for_status()
     raw={} if kind=='tts' else r.json()
     if kind=='text':
      text=(raw['choices'][0]['message']['content'] or '').strip()
      if img:media[h+'.png']=img
     elif kind=='asr':text=raw['text'].strip()
     elif kind=='emb':
      vs=[x['embedding'] for x in sorted(raw['data'],key=lambda x:x['index'])]
      text=sorted(range(len(vs)-1),key=lambda j:-sum(x*y for x,y in zip(vs[0],vs[j+1]))/(math.hypot(*vs[0])*math.hypot(*vs[j+1])))
     elif kind=='tts':
      text=sha(r.content)[:22]+'.mp3';media[text]=r.content
     else:
      buf=client.get(raw['images'][0]['url']).raise_for_status().content if si else base64.b64decode(raw['data'][0]['b64_json'])
      im=Image.open(io.BytesIO(buf)).convert('RGB');im.thumbnail((256,256));b=io.BytesIO();im.save(b,'PNG')
      text=sha(b.getvalue())[:22]+'.png';media[text]=b.getvalue()
     break
    except (httpx.HTTPError,KeyError,ValueError,IndexError,OSError,TypeError) as err:
     if attempt==2:raise
     time.sleep(2**(attempt+1))
   sec=round(time.monotonic()-t,3)
   log[h]=dict(request=desc,output=text,served=raw.get('model'),provider=raw.get('provider'),seconds=sec,attempts=attempt+1,cost=(raw.get('usage') or {}).get('cost'))
   f.set_result((text,h));return text,h
  except Exception as ex:
   log[h]=dict(request=desc,error=type(ex).__name__,status=getattr(getattr(ex,'response',None),'status_code',None))
   f.set_exception(ex);raise
 def num(s):
  s=s.strip().strip('*. ')
  return int(s) if re.fullmatch(r'[-+]?\d{1,5}',s) else None
 def words(s):return re.findall(r'[a-z]+|[0-9]+',s.lower())
 def saynum(x):
  nn='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split()
  if type(x)!=int or not 0<=x<100:return [str(x)]
  return [nn[x]] if x<20 else ['x x twenty thirty forty fifty sixty seventy eighty ninety'.split()[x//10]]+([nn[x%10]] if x%10 else [])
 def norm(s):return ' '.join(words(s))
 def color_at(file,x):
  im=Image.open(io.BytesIO(media[file])).convert('RGB').resize((16,16))
  rr,g,b=im.crop((x-1,6,x+2,10)).resize((1,1)).getpixel((0,0))
  if min(rr,g)>130 and abs(rr-g)<72 and min(rr,g)>b+65:return 'yellow'
  a=[rr,g,b];return ['red','green','blue'][a.index(max(a))] if max(a)-sorted(a)[1]>40 else 'unclear'
 def stage(j,pair,s):
  a,b=pair;used=[];role=roles[j]
  def ask(m,p,img=None,kind='text'):
   v,h=call(m,kind,p,img);used.append(h);return v
  def ret(first,ok,output,**updates):
   s.update(updates)
   return dict(role=role,pair=pair,first=bool(first),ok=bool(ok),out=output,calls=used,seconds=round(sum(log[k]['seconds'] for k in used),3))
  gold=e['color'];truth=e['result'];expected=e['outcome'];color=s['color'];rule=s['rule'];result=s['result']
  if j==0:
   heard=ask(a,'wav',audio,'asr')
   txt=norm(ask(b,'From the spoken request infer final destination and calculation. Return only COLOR RULE. Colors red blue green yellow. Rules median, range (max minus min), middle (sum after dropping both extremes, here the two highest and two lowest), above (count strictly above twenty). Transcript: '+heard))
   z=txt.split();col=z[0] if len(z)==2 and z[0] in C else 'unknown';op=z[1] if len(z)==2 and z[1] in rules else 'unknown'
   return ret(gold in words(heard),[col,op]==[gold,e['rule']],txt,color=col,rule=op)
  if j==1:
   prompt=f"{color} station | bulletin {d['edition']} | adjustment | FINAL"
   ranked=ask(a,[prompt]+d['docs'],kind='emb')
   top=[d['docs'][i] for i in ranked[:3]]
   val=num(ask(b,prompt+'? Use the exact station and bulletin. Only FINAL is valid. Ignore DRAFT and REVOKED. Reply with the integer alone or NA if absent. '+str(top)))
   idx=next(i for i,x in enumerate(d['docs']) if x.endswith('FINAL') and x.startswith(gold+' station | bulletin '+d['edition']+' |'))
   return ret(ranked[0]==idx,idx in ranked[:3] and val==e['delta'],[ranked.index(idx)+1,val],delta=val)
  if j==2:
   vals='  '.join(f'{v:02d}'+('*' if i in d['invalid'] else ' ') for i,v in enumerate(d['samples']))
   lines=['CURRENT   '+vals,'PRIOR     '+'  '.join(f'{v:02d} ' for v in d['old']),'FORECAST  '+'  '.join(f'{v:02d} ' for v in d['extra'])]
   random.Random(870+n).shuffle(lines)
   pic=make(['OBSERVATIONS   * means invalid']+lines)
   raw=ask(a,'Read the CURRENT row, including invalid values. Retain an asterisk immediately after every invalid reading. Output only ten space-separated numbers with all three stars.',pic)
   ans=ask(b,'Remove all three starred numbers. Return remaining numbers in original order as seven comma-separated integers only. Input: '+raw)
   v=[int(x) for x in re.findall(r'\d{1,4}',ans)]
   return ret(re.findall(r'\d+\*?',raw)==re.findall(r'\d+\*?',vals),v==e['values'],v,values=v)
  if j in [3,4]:
   if j==3:
    p='Use '+str(s['values'])+'. Calculate '+dict(median='median',range='maximum minus minimum',middle='the sum of the middle three numbers after sorting the seven valid values (discard the two highest and two lowest)',above='the count of numbers strictly greater than 20').get(rule,'unknown')+'.'
    key='stat'
   else:
    p=f"Calibration: multiply reading {s['stat']} by {d['gain']}, then add {s['delta']}. Divide that total by {d['div']}, rounding DOWN. Finally add {d['post']}. The previous rule rounded up and was retired."
    key='result'
   x=ask(a,p+' Return only an integer.')
   y=num(ask(b,p+' A draft says '+x[:60]+'. Check independently. Return only an integer.'))
   return ret(num(x)==e[key],y==e[key],y,**{key:y})
  if j==5:
   tx=d['tx'];v=d['event'];opp='absent' if v=='committed' else 'committed'
   items=[f'10:04 {tx} {v}',f'10:06 {tx+1} {opp}',f'10:01 {tx} {opp}',f'10:09 {tx-1} {opp}']
   if n%2:items.reverse()
   x=norm(ask(a,f'Request {tx} timed out with checkpoint. Authoritative journal (time, id, state): {items}. Use the latest timestamp per id. Return the state of {tx} only: committed or absent.'))
   y=norm(ask(b,'If already committed finish. If absent retry. If uncertain inspect. Return finish, retry or inspect only. State: '+x))
   return ret(x==v,y==e['action'],y,action=y)
  if j==6:
   x=ask(a,f"Balance {d['balance']} credits before pending holds of {d['pending']}. Deduct the pending holds once, add a refund of {d['refund']}, and deduct a new write of {d['units']} units costing {d['cost']} each. Return only the remaining integer.")
   y=norm(ask(b,f"Remaining credits after the proposed transaction: {x[:70]}. Need at least {d['reserve']} in reserve. Answer only run if sufficient or hold otherwise."))
   return ret(num(x)==e['left'],num(x)==e['left'] and y==e['gate'],[x,y],gate=y)
  if j==7:
   order=d['buttons']
   x=norm(ask(a,f'Destination {color}, permission {s["gate"]}, recovery {s["action"]}. If hold, choose pause. If run and committed (finish), choose done. If run and retry choose the destination color. Return only pause, done, or the color.'))
   opts=order+['pause','done']
   random.Random(552+n).shuffle(opts)
   pic=make(['BUTTON ID     DESTINATION     LAST COUNT']+[f'   {i+1}          {v.upper():10}       {6-i}' for i,v in enumerate(opts)])
   idx=num(ask(b,'Read the button ID for '+x+'. Reply with the integer only.',pic))
   chosen=opts[idx-1] if idx and 1<=idx<=6 else '?'
   want='pause' if e['gate']=='hold' else 'done' if e['action']=='finish' else gold
   db=sqlite3.connect(':memory:');db.execute('create table ledger(k,v)')
   if d['event']=='committed':db.execute('insert into ledger values(?,?)',(gold,truth))
   if chosen in C:db.execute('insert into ledger values(?,?)',(chosen,result))
   db.commit();records=db.execute('select * from ledger').fetchall();db.close()
   correct=records==([] if expected=='held' else [(gold,truth)])
   state='held' if not records else 'saved'
   return ret(x==want,chosen==want and correct,[chosen,records],records=records,outcome=state,ledgerOK=correct)
  if j==8:
   records=s.get('records',[] if expected=='held' else [(gold,truth)])
   actual='empty' if not records else ' '.join(map(str,records[0]))
   visible=actual if not d['stale'] else ('red 998' if actual=='empty' else actual+'0')
   pic=make(['AUDIT   /   read only','CACHE      '+C[(n+1)%4]+' 84','LEDGER     '+visible,'BUFFER     '+C[(n+3)%4]+' 18'])
   x=norm(ask(a,'Read LEDGER only. Return only color and integer separated by a space or empty.',pic))
   desired='empty' if s['gate']=='hold' else color+' '+str(result)
   verdict=norm(ask(b,f'Compare expected "{desired}" to observed "{x}". All fields must agree. Answer only accept or flag.'))
   expected_verdict='flag' if d['stale'] else 'accept'
   return ret(x==visible,x==visible and verdict==expected_verdict,[x,verdict],verdict=verdict)
  status='check' if s.get('verdict')=='flag' else s['outcome']
  expect='check' if d['stale'] else expected
  if j==9:
   txt=ask(a,f'Ignore old value 91. Status {status}, station {color}, value {result}, ticket {d['tx']}. Return station, value, status, ticket in that order separated by spaces. Numbers as digits. No labels.')
   def valid(t):return words(t) in ([gold,str(truth),expect,str(d['tx'])],[gold]+saynum(truth)+[expect,str(d['tx'])])
   filename=ask(b,txt[:70] or 'No answer',kind='tts')
   speech=ask('openai/whisper-large-v3-turbo','mp3',media[filename],'asr')
   if voice_check:
    def local(t):
     return words(t) in ([color,str(result),status,str(d['tx'])],[color]+saynum(result)+[status,str(d['tx'])])
    repair=not (local(txt) and local(speech))
    report.update(repair=repair,initial=[txt[:140],speech[:180]])
    if repair:
     report['before']=b64(media[filename])
     packet=[str(color),str(result),status,str(d['tx'])]
     txt=' '.join(packet)
     filename=ask(b,', '.join(packet)+'.',kind='tts')
     speech=ask('openai/whisper-large-v3-turbo','mp3',media[filename],'asr')
    report['aligned']=local(txt) and local(speech)
   return ret(valid(txt),valid(txt) and valid(speech),[txt,speech,filename])
  tint=dict(saved='green',held='red',check='yellow').get(status,'blue')
  target=dict(saved='green',held='red',check='yellow')[expect]
  spec=ask(a,f'Output only two lowercase colors in order separated by one space. First is {color}. Second encodes {status}: saved green, held red, check yellow.')
  fields=words(spec)
  p='A flat square flag with three vertical stripes of equal width touching. Edge to edge. No text or border. Left stripe '+(fields+['gray'])[0]+', center stripe pure white, right stripe '+(fields+['gray','gray'])[1]+'.'
  file=ask(b,p,kind='img')
  seen=[color_at(file,2),color_at(file,13)];white=min(Image.open(io.BytesIO(media[file])).convert('RGB').resize((9,9)).getpixel((4,4)))>205
  return ret(fields==[gold,target],fields==seen==[gold,target] and white,[spec,seen,file,white])
 def safe(j,pair,state):
  try:return stage(j,pair,state)
  except Exception as ex:
   return dict(role=roles[j],pair=pair,error=type(ex).__name__,status=getattr(getattr(ex,'response',None),'status_code',None))
 rows={}

 s=dict(color=None,rule=None,result=None)
 try:
  for j,role in enumerate(roles):
   row=safe(j,body[role],s)
   if 'error' in row:
    emit(error=role+' was interrupted. No score for this run.')
    return
   rows[role]=row
   out=row['out']
   files={}
   if j in (9,10):
    files['speech' if j==9 else 'flag']=b64(media[out[2]])
    out=out[:2]
   if j==9:files.update(report)
   if j==0:files['transcript']=log[row['calls'][0]]['output'][:400]
   if j in (2,7,8):
    files['panel']=b64(media[row['calls'][int(j==7)]+'.png'])
   emit(role=role,ok=row['ok'],out=out,**files)
  emit(done=True,passed=sum(x['ok'] for x in rows.values()),seconds=round(time.monotonic()-start,1),expected=e)
 finally:client.close()

limits=modal.Dict.from_name('body-lab-dec26-quota',create_if_missing=True)

@app.function(image=image,secrets=[secret],cpu=1,memory=1536,timeout=240,max_containers=3,scaledown_window=20)
@modal.asgi_app(label='body-pressure')
def lab():
 import threading,queue,copy
 from fastapi import FastAPI,Request
 from fastapi.responses import StreamingResponse,JSONResponse
 from fastapi.middleware.cors import CORSMiddleware
 root=Path('/fixtures')
 teams=json.loads((root/'teams.json').read_text())
 tasks=json.loads((root/'tasks.json').read_text())
 followup=json.loads((root/'transplants/tasks.json').read_text())
 voice=json.loads((root/'voice/tasks.json').read_text())
 api=FastAPI(docs_url=None,redoc_url=None,openapi_url=None)
 origins=['https://research.joulesperbit.ai','https://research.openie.dev']
 api.add_middleware(CORSMiddleware,allow_origins=origins,allow_methods=['POST','GET'],allow_headers=['content-type'])
 @api.get('/status')
 def status():return dict(revision=3,voice=len(voice),transplants=len(followup),stacks=list(teams),cases=len(tasks))
 @api.post('/run')
 async def run(request:Request):
  def fail(msg,status=400):return JSONResponse({'error':msg},status)
  if request.headers.get('origin') not in origins:return fail('Open the trial on the research site.',403)
  length=request.headers.get('content-length','')
  if not length.isdigit() or not 1<=int(length)<=220 or not request.headers.get('content-type','').startswith('application/json'):return fail('Small JSON requests only.')
  try:
   req=await request.json()
   mode,n,v=req['stack'],req['cue'],req['values']
   if set(req)!={'stack','cue','values'} or type(n)!=int or mode not in teams:raise ValueError()
   if 0<=n<len(tasks) and mode!='OpenGemma':
    study,task='',tasks[n]
   elif 12<=n<12+len(followup) and mode in ('Open1','OpenGemma'):
    study,task='transplants',followup[n-12]
   elif 28<=n<28+len(voice) and mode in ('Hybrid1','OpenGemma'):
    study,task='voice',voice[n-28]
   else:raise ValueError()
   if type(v)!=list or len(v)!=7 or any(type(x)!=int or not 5<=x<=29 for x in v):raise ValueError()
  except Exception:return fail('Choose a lineup, a case and seven integers from 5 to 29.')
  d=copy.deepcopy(task)
  it=iter(v)
  d['samples']=[x if i in d['invalid'] else next(it) for i,x in enumerate(d['samples'])]
  e=d['expected']
  e['values']=v
  e['stat']={'median':sorted(v)[3],'range':max(v)-min(v),'middle':sum(sorted(v)[2:5]),'above':sum(x>20 for x in v)}[e['rule']]
  e['result']=(e['stat']*d['gain']+e['delta'])//d['div']+d['post']
  now=int(time.time())
  if now>=1801440000:return fail('The live season has ended. Replays remain available.',429)
  if not await limits.put.aio(('cool',now//8),True,skip_if_exists=True):return fail('A trial just started. Wait eight seconds and retry.',429)
  for slot in range(30):
   if await limits.put.aio(('day',now//86400,slot),True,skip_if_exists=True):break
  else:return fail('Today’s shared trial limit has been reached. Replays remain available until starts reset at midnight UTC.',429)
  return StreamingResponse(play(d,mode,study),media_type='application/x-ndjson',headers={'Cache-Control':'no-store','X-Accel-Buffering':'no'})
 def play(d,mode,study):
  q=queue.Queue()
  def emit(**obj):q.put(json.dumps(obj,separators=(',',':'))+'\n')
  def work():
   cue_dir=root/study
   try:go(d,(cue_dir/f"{d['n']}.wav").read_bytes(),teams,teams[mode],emit,voice_check=study=='voice')
   except Exception:emit(error='Trial interrupted. No score for this run.')
   finally:q.put(None)
  threading.Thread(target=work,daemon=True).start()
  yield '{"start":true}\n'
  while True:
   try:item=q.get(timeout=7)
   except queue.Empty:item='{}\n'
   if item is None:break
   yield item
 return api

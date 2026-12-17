"""Run with modal deploy body_live.py from this directory. Secrets never enter the image."""
import modal, os, json, pathlib, math, re, time, io, base64

import json,base64,io,wave,time
def synth(token,model,phrase,voice):
 from websockets.sync.client import connect
 url='wss://openrouter.ai/api/alpha/realtime?model=openai/'+model
 with connect(url,additional_headers={'Authorization':'Bearer '+token},open_timeout=12,close_timeout=1) as ws:
  init=json.loads(ws.recv(timeout=12))
  if init.get('type')!='session.created':raise ValueError(str(init)[:150])
  actual=init['session']['model']
  if not actual.removeprefix('openai/').startswith(model):raise ValueError(actual)
  ws.send(json.dumps({'type':'response.create','response':{'instructions':'Speak the following sentence verbatim, once, in English. Do not add any other words. '+phrase,'max_output_tokens':256,'audio':{'output':{'voice':voice}}}}))
  audio=bytearray();txt=''
  for _ in range(500):
   e=json.loads(ws.recv(timeout=15));t=e['type']
   if t=='error':raise ValueError(str(e['error'])[:300])
   if t in ('response.output_audio.delta','response.audio.delta'):audio.extend(base64.b64decode(e['delta']))
   if t in ('response.output_audio_transcript.delta','response.audio_transcript.delta'):txt+=e['delta']
   if t=='response.done':
    if not audio or e['response']['status']!='completed':raise ValueError(str(e['response'].get('status_details'))[:150])
    buf=io.BytesIO()
    with wave.open(buf,'wb') as f:
     f.setnchannels(1);f.setsampwidth(2);f.setframerate(24000);f.writeframes(audio)
    return buf.getvalue(),actual,txt
  raise TimeoutError()

app=modal.App('openie-body-lab')
def load_weights():
 from huggingface_hub import snapshot_download
 snapshot_download('Systran/faster-whisper-base.en',local_dir='/asr')
image=(modal.Image.debian_slim(python_version='3.12').apt_install('fonts-dejavu-core')
 .pip_install('fastapi[standard]','Pillow','httpx','faster-whisper==1.2.1','av==16.0.1','numpy==2.2.6','ctranslate2==4.6.0','tokenizers==0.22.1')
 .run_function(load_weights).add_local_dir('fixtures','/fixtures'))
limits=modal.Dict.from_name('body-lab-dec26-quota',create_if_missing=True)
secret=modal.Secret.from_name('body-lab-inference')
@app.function(image=image,secrets=[secret],cpu=2,memory=2048,timeout=155,max_containers=3,scaledown_window=20)
@modal.asgi_app(label='body-lab')
def web():
 from fastapi import FastAPI,Request
 from fastapi.responses import StreamingResponse,JSONResponse,FileResponse
 from fastapi.middleware.cors import CORSMiddleware
 api=FastAPI(docs_url=None,openapi_url=None,redoc_url=None)
 import httpx, random, hashlib
 from faster_whisper import WhisperModel
 from PIL import Image,ImageDraw,ImageFont
 root=pathlib.Path('/fixtures')
 teams=json.loads((root/'teams.json').read_text())
 cues=json.loads((root/'cases.json').read_text())
 whisper=WhisperModel('/asr',device='cpu',compute_type='int8',cpu_threads=2)
 origins=['https://research.joulesperbit.ai','https://research.openie.dev']
 api.add_middleware(CORSMiddleware,allow_origins=origins,allow_methods=['POST','GET'],allow_headers=['content-type'])
 @api.get('/cue/{n}')
 def cue(n:int):
  if 0<=n<len(cues):return FileResponse(root/f'cue{n}.wav',media_type='audio/wav')
  return JSONResponse({},404)
 @api.get('/status')
 def status():return {'ready':True,'revision':7,'stacks':list(teams)}
 @api.post('/run')
 async def run(request:Request):
  def fail(msg,status=400):return JSONResponse({'error':msg},status)
  if request.headers.get('origin') not in origins:return fail('Open the lab on the research site.',403)
  if not request.headers.get('content-type','').startswith('application/json'):return fail('JSON required.')
  length=request.headers.get('content-length','')
  if not length.isdigit() or not 1<=int(length)<=220:return fail('Small requests only.')
  try:
   d=await request.json()
   mode,n,x=d['stack'],d['cue'],d['bars']
   assert mode in teams and type(n) is int and 0<=n<10
   assert type(x) is list and len(x)==4 and all(type(v) is int and 2<=v<=10 for v in x) and x.count(max(x))==1
  except Exception:return fail('Use four whole numbers from 2 to 10 and one highest bar.')
  now=int(time.time())
  # Atomic admission slots. No user prompt, audio upload or URL can enter inference.
  if now>=1801440000:return fail('This public trial has ended. Recorded runs are still available.',429)
  if not await limits.put.aio(('cool',now//8),True,skip_if_exists=True):return fail('A run just started. Try again in eight seconds.',429)
  for slot in range(30):
   if await limits.put.aio(('day',now//86400,slot),True,skip_if_exists=True):break
  else:return fail('Daily trial limit reached. Try a recorded case or return after midnight UTC.',429)
  return StreamingResponse(play(mode,n,x),media_type='application/x-ndjson',headers={'Cache-Control':'no-store','X-Accel-Buffering':'no'})
 def play(mode,n,x):
  def emit(**d):return json.dumps(d,separators=(',',':'))+'\n'
  start=time.monotonic()
  role='Audio'
  try:
   with httpx.Client(timeout=33) as client:
    OR='https://openrouter.ai/api/v1/'
    SI='https://api.siliconflow.com/v1/'
    def send(base,endpoint,**kwargs):
     auth=os.environ['ROUTER' if base==OR else 'SI']
     r=client.post(base+endpoint,json=kwargs,headers={'Authorization':'Bearer '+auth})
     r.raise_for_status()
     return r
    def b64(data):return base64.b64encode(data).decode()
    def png(img):
     buf=io.BytesIO();img.save(buf,format='PNG');return b64(buf.getvalue())
    def say(index,prompt,pic=None):
     model=teams[mode][role][index]
     claude=model.startswith('claude-')
     content=prompt
     if pic:
      visual={'type':'image','source':dict(type='base64',media_type='image/png',data=pic)} if claude else dict(type='image_url',image_url=dict(url='data:image/png;base64,'+pic))
      content=[visual,dict(type='text',text=prompt)]
     msg=[dict(role='user',content=content)]
     if claude:
      r=client.post('https://api.anthropic.com/v1/messages',headers={'x-api-key':os.environ['ANTHROPIC'],'anthropic-version':'2023-06-01'},json=dict(model=model,messages=msg,max_tokens=384));r.raise_for_status()
      text=''.join(y.get('text','') for y in r.json()['content'])
     else:
      isq=model.startswith('Qwen/')
      settings=({'temperature':0} if 'VL' in model else {'temperature':0,'enable_thinking':False}) if isq else {'reasoning':{'effort':'none'}}
      text=send(SI if isq else OR,'chat/completions',model=model if isq else 'openai/'+model,messages=msg,max_tokens=128,**settings).json()['choices'][0]['message']['content']
     return (text or '').strip(' .\n\t*\'"+').lower()[:300]
    def num(v):
     a=re.findall(r'(?<![0-9])-?[0-9]+',v);return a[-1] if a else '?'
    def report(result,ok,**other):
     checks[role]=bool(ok)
     return emit(role=role,models=teams[mode][role],result=result,ok=bool(ok),seconds=round(time.monotonic()-start,1),**other)
    def transcript(source):
     seg,_=whisper.transcribe(source,language='en',beam_size=1)
     return ' '.join(s.text.strip() for s in seg)
    checks={}
    expected=cues[n]['target'];colors=['red','blue','green','yellow'];mapped={'yellow':'811','red':'709','blue':'503','green':'607'}
    yield emit(start=True,stack=mode)
    wav=root/f'cue{n}.wav'
    if mode.startswith('frontier'):heard=send(OR,'audio/transcriptions',model='openai/gpt-4o-transcribe',input_audio=dict(data=b64(wav.read_bytes()),format='wav')).json()['text']
    else:heard=transcript(str(wav))
    color=say(1,'Give just the requested color. One word. '+heard)
    if color not in colors:color='unknown'
    yield report(heard+' → '+color,color==expected)
    role='Memory'
    query='What is the read code for the '+color+' station?'
    docs=[k+' station. Read code '+mapped[k] for k in ['blue','green','red','yellow']]
    em=teams[mode][role][0];op=mode.startswith('frontier')
    vectors=send(OR if op else SI,'embeddings',model=('openai/' if op else '')+em,input=[query]+docs).json()['data']
    vec=[y['embedding'] for y in sorted(vectors,key=lambda v:v['index'])]
    def similarity(z):return sum(a*b for a,b in zip(vec[0],z))/(math.hypot(*vec[0])*math.hypot(*z))
    ranked=sorted(range(4),key=lambda i:-similarity(vec[i+1]))
    code=num(say(1,query+' Reply only digits. '+str([docs[j] for j in ranked])))
    yield report('Station code '+code,code==mapped[expected])
    font=ImageFont.truetype('DejaVuSans.ttf',17)
    img=Image.new('RGB',(480,340),'white');draw=ImageDraw.Draw(img)
    for k in range(11):
     y=300-26*k;draw.line((50,y,460,y),'#b8b8b8');draw.text((35,y),str(k),'black',font=font,anchor='mm')
    inks=['#cf1838','#1b62d8','#008442','#f6d524']
    for j,h in enumerate(x):
     left=80+95*j;draw.rectangle((left,300-h*26,left+57,300),inks[j]);draw.text((left+28,322),str(j+1),'black',font=font,anchor='mm')
    chart=png(img)
    role='Vision'
    scan=say(0,'Read bar heights from left to right. Only four comma separated numbers.',chart)
    peak=num(say(1,'Which position is largest? Count from 1 at left. Output only one digit. Values: '+scan))
    actual=x.index(max(x))+1
    yield report(scan+' → peak at '+peak,peak==str(actual),chart=chart)
    role='Science'
    measures=say(0,'Return only the four bar heights from left to right as comma separated integers.',chart)
    change=num(say(1,'Readings: '+measures+'. Last minus first? Answer with the integer only.'))
    yield report('Change '+change,change==str(x[-1]-x[0]))
    role='Reasoning'
    task='Compute the integer expression ('+peak+') + ('+change+').'
    draft=num(say(0,task+' Answer only one integer.'))
    result=num(say(1,task+' A draft says '+draft+'. Return only the numeric result of the expression.'))
    truth=str(actual+x[-1]-x[0])
    yield report(peak+' + ('+change+') = '+result,result==truth)
    role='Recovery'
    diagnosis=say(0,'The write failed before committing. We have a checkpoint. Give one label: safe-to-retry, committed, unknown, forbidden.')
    action=say(1,'Choose an action. If committed finish, if state unknown inspect, if safe-to-retry retry, if forbidden stop. Answer only finish, inspect, retry, or stop. State: '+diagnosis)
    yield report(diagnosis+' → '+action,action=='retry')
    role='Resource control'
    balance=num(say(0,'Balance 8. Write costs 3. Return only the remaining integer.'))
    gate=say(1,'Answer with a single word. Is '+balance+' greater than or equal to 2? If yes answer run. Otherwise answer hold.')
    yield report(balance+' credits left → '+gate,gate=='run' and balance=='5')
    role='Computer use'
    target=say(0,'Which color did the user choose? They said '+color+'. Return color only.')
    order=list(range(4));random.Random(n+10).shuffle(order)
    img=Image.new('RGB',(480,180),'white');draw=ImageDraw.Draw(img)
    draw.text((240,30),'Select one button','black',font=font,anchor='mm')
    for j,k in enumerate(order):draw.rounded_rectangle((24+112*j,66,116+112*j,140),12,inks[k])
    screen=png(img)
    button=num(say(1,'Select the '+target+' button. Return only its position from left to right, 1 through 4.',screen))
    pressed=colors[order[int(button)-1]] if button in ('1','2','3','4') else None
    ledger={pressed:result} if pressed and gate=='run' and action=='retry' else {}
    yield report('Button '+button+' → '+(str(ledger) if ledger else 'write withheld'),ledger=={expected:truth},screen=screen)
    role='Verification'
    img=Image.new('RGB',(420,120),'white');ImageDraw.Draw(img).text((20,40),'Committed station '+(mapped[pressed] if ledger else 'none'),fill='black',font=ImageFont.truetype('DejaVuSans.ttf',26))
    back=num(say(0,'Read the committed station. Digits only, or none.',png(img)))
    agree=say(1,'Does the readback '+back+' agree with expected code '+code+'? Answer only yes or no.')
    yield report('Read '+back+' against '+code+' → '+agree,agree=='yes' and back==code and bool(ledger))
    role='Voice'
    sentence=say(0,'The new display color is '+color+'. Write one sentence exactly in the form The selected color is COLOR. Use the new color.')
    ok=sentence=='the selected color is '+expected
    if sentence!='the selected color is '+color:
     yield report('Voice skipped. Unrecognized sentence.',False)
    else:
     voice=teams[mode][role][1].lower()
     if mode!='open2':
      api_id,setting=voice.split('#')
      audio,_,_=synth(os.environ['ROUTER'],api_id.split('/')[-1],sentence.capitalize()+'.',setting)
     else:
      audio=send(OR,'audio/speech',model=voice,input=sentence.capitalize()+'.',voice='af_heart',response_format='pcm').content
      import wave
      buf=io.BytesIO()
      with wave.open(buf,'wb') as file:
       file.setnchannels(1);file.setsampwidth(2);file.setframerate(24000);file.writeframes(audio)
      audio=buf.getvalue()
     spoken=transcript(io.BytesIO(audio))
     yield report(spoken,ok and spoken.lower().strip(' .')==sentence,audio=b64(audio))
    role='Generative creation'
    spec=say(0,'Describe an image in ten words. One solid filled '+color+' circle with a solid '+color+' center on a white background.')
    model=teams[mode][role][1]
    if mode=='open2':
     url=send(SI,'images/generations',model=model,prompt=spec,image_size='512x512',batch_size=1,seed=210+n).json()['images'][0]['url']
     if not url.startswith('https://'):raise ValueError()
     raw=client.get(url).raise_for_status().content
    elif model=='gpt-image-2':
     raw=base64.b64decode(send(OR,'images',model='openai/'+model,prompt=spec,quality='low',size='1024x1024').json()['data'][0]['b64_json'])
    else:
     msg=send(OR,'chat/completions',model='google/'+model,messages=[dict(role='user',content=spec)],modalities=['image','text'],image_config={'aspect_ratio':'1:1','image_size':'1K'}).json()['choices'][0]['message']
     raw=base64.b64decode(msg['images'][0]['image_url']['url'].split(',')[1])
    img=Image.open(io.BytesIO(raw)).convert('RGB');pix=img.resize((9,9)).getpixel((4,4))
    tag=(['red','green','blue'][pix.index(max(pix))] if max(pix)-sorted(pix)[1]>40 else 'ambiguous')
    if min(pix[:2])>=160 and abs(pix[0]-pix[1])<65 and pix[2]<min(pix[:2])-65:tag='yellow'
    img.thumbnail((240,240))
    yield report('Badge center was '+tag,tag==expected,badge=png(img))
    yield emit(done=True,passed=sum(checks.values()),expected=expected,truth=truth,seconds=round(time.monotonic()-start,1))
  except Exception as e:
   print('partial',mode,role,type(e).__name__,getattr(getattr(e,'response',None),'status_code',None),flush=True)
   yield emit(error='The '+role.lower()+' stage was interrupted. This run is incomplete.',stage=role)
 return api

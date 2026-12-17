"""Complete the missing speech trials against the published ZIP. Requires OPENAI_API_KEY.
Usage: python3 original_voice.py round-robin.zip /path/to/whisper-cli /path/to/ggml-base.en.bin
Writes redacted, resumable raw evidence. Does not publish scores or modify the original archive.
"""
import hashlib, json, os, pathlib, re, subprocess, sys, time, urllib.request, zipfile
from pathlib import Path
source,whisper,weights=sys.argv[1:]
token=os.environ['OPENAI_API_KEY']
folder=Path('original-voice')
folder.mkdir(exist_ok=True)
with zipfile.ZipFile(source) as z:
 data=json.loads(z.read('round-robin.json'))
 pending=[row for row in data['cells'] if row['role']=='Voice' and 'hits' not in row]
 assert len(pending)==8
 for row in pending:
  planner,voice=row['models']
  assert voice in ('tts-1-hd','gpt-4o-mini-tts')
  key={'gpt-5.4-mini':'a','claude-sonnet-5-5':'l','Qwen/Qwen3-8B':'q','Qwen/Qwen3-14B':'r'}[planner]
  for n in range(10):
   name=f'r2-{ord(key)}-{n}.json'
   trial=json.loads(z.read('trials/'+name))
   assert trial['first']['model']==planner
   sentence=trial['first']['reply']
   assert sentence=='The selected color is '+trial['target']+'.'
   stem=folder/(voice+'-'+str(n))
   path=stem.with_suffix('.wav')
   meta=stem.with_suffix('.json')
   if not meta.exists():
    req=urllib.request.Request('https://api.openai.com/v1/audio/speech',json.dumps(dict(model=voice,input=sentence,voice='alloy',response_format='wav')).encode(),headers={'Authorization':'Bearer '+token,'Content-Type':'application/json'})
    t=time.monotonic()
    with urllib.request.urlopen(req,timeout=60) as response:
     audio=response.read()
    ms=round((time.monotonic()-t)*1000)
    assert audio[:4]==b'RIFF' and audio[8:12]==b'WAVE'
    path.write_bytes(audio)
    t=time.monotonic()
    result=subprocess.check_output([whisper,'-m',weights,'-t','4','-l','en','-bs','1','-bo','1','-nt','-np','-f',str(path)],text=True).strip()
    reply=re.sub('[^a-z ]','',result.lower()).strip().removeprefix('the selected color is ')
    meta.write_text(json.dumps(dict(model=voice,voice='alloy',prompt=sentence,reply=reply,readback=result,artifact=path.name,sha256=hashlib.sha256(audio).hexdigest(),elapsed_ms=ms,readback_ms=round((time.monotonic()-t)*1000))))
   clip=json.loads(meta.read_text())
   assert clip['prompt']==sentence and clip['model']==voice and hashlib.sha256(path.read_bytes()).hexdigest()==clip['sha256']
   row['trials'].append(dict(record=name,clip=meta.name,case=n,ok=clip['reply']==trial['target']))
  row['hits']=sum(t['ok'] for t in row['trials'])
  print(row['league'],row['design'],row['hits'])
 (folder/'results.json').write_text(json.dumps(pending,indent=2))

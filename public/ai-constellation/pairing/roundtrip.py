"""Usage: python3 roundtrip.py EDITION_DIR WHISPER_CLI MODEL_DIR
Requires ffmpeg and whisper.cpp 1.9.5. The first model's published audio is fixed.
Word error bands (inclusive upper limits) 2%, 5%, 10%, 20%, then Bad.
"""
from pathlib import Path
import json,re,subprocess as sp,sys,hashlib
src,cli,models=map(Path,sys.argv[1:])
films=json.loads((src/'index.json').read_text())['tv']
def words(s):return re.findall('[a-z0-9]+',s.lower().replace("'","").replace("’",""))
def distance(a,b):
 row=list(range(len(b)+1))
 for i,x in enumerate(a):
  nxt=[i+1]
  for j,y in enumerate(b):nxt.append(min(row[j+1]+1,nxt[j]+1,row[j]+(x!=y)))
  row=nxt
 return row[-1]
def digest(p):return hashlib.sha256(p.read_bytes()).hexdigest()
results=[]
for f in films:
 sp.run(['ffmpeg','-loglevel','error','-y','-i',str(src/(f['id']+'.m4a')),'-ac','1','-ar','16000',f['id']+'.wav'],check=True)
for name in ['base.en','large-v3-turbo-q5_0']:
 m=models/('ggml-'+name+'.bin')
 sp.run([str(cli),'-m',str(m),'-l','en','-t','4','-bs','1','-bo','1','-nt','-otxt',*[f['id']+'.wav' for f in films]],check=True)
 rows=[]
 for f in films:
  ref=' '.join(x['text'] for x in f['cues'])
  hyp=Path(f['id']+'.wav.txt').read_text().strip()
  rows.append(dict(id=f['id'],voice=f['cues'][0]['speaker'],audio_sha256=digest(src/(f['id']+'.m4a')),reference=ref,received=hyp,edits=distance(words(ref),words(hyp)),words=len(words(ref))))
 n=sum(r['words'] for r in rows)
 e=sum(r['edits'] for r in rows)
 print(name,e,n,100*e/n,flush=True)
 results.append(dict(decoder=name,sha256=digest(m),edits=e,words=n,clips=rows))
 Path('scores.json').write_text(json.dumps(results,indent=2))

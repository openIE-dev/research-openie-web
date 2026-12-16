from stories import *
from kokoro import KModel,KPipeline
import pathlib, numpy as np, soundfile as sf, hashlib, os, json
root=pathlib.Path.home()/'wai-build/models/kokoro'
m=KModel(config='config.json',model=str(root/'kokoro-v1_0.pth'),repo_id='hexgrad/Kokoro-82M').eval()
p=KPipeline(lang_code='a',model=m,repo_id='hexgrad/Kokoro-82M')
os.makedirs("wav",exist_ok=True)
voices=['af_heart','am_michael']
def say(text,i):
 v=voices[i%2]
 fname='wav/'+hashlib.sha256((v+text).encode()).hexdigest()[:18]+'.wav'
 if not os.path.exists(fname):
  y=np.concatenate([r.audio.numpy() for r in p(text,voice=str(root/'voices'/(v+'.pt')),speed=1)])
  assert len(y)>24000 and np.isfinite(y).all() and abs(y).max()>.03
  sf.write(fname,y*.85/abs(y).max(),24000)
 return fname
groups=[]
for i,(slug,title,q,scenes) in enumerate(stories):
 lines=[[h,t,say(t,i),i%2] for h,t in scenes]
 groups.append(lines)
 print(slug,flush=True)
open('voice.json','w').write(json.dumps(groups))
for n,slug,title,kind,ids,start,end in episodes:
 lines=[[kind,start,say(start,1),1]]
 for j,i in enumerate(ids):
  if j:
   q=stories[i][2]
   lines.append([stories[i][1],q,say(q,i+1),(i+1)%2])
  lines+=groups[i]
 lines.append([kind,end,say(end,1),1])
 open(slug+'.json','w').write(json.dumps(lines))
 print(slug,flush=True)

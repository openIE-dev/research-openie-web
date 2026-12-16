from stories import *
from pathlib import Path
import numpy as np, soundfile as sf, json, subprocess as sp, os, textwrap, math
P=Path
out=P("edition")
out.mkdir(exist_ok=True)
def run(*args):sp.run(['ffmpeg','-loglevel','error','-y','-threads','2',*map(str,args)],check=True)
def ts(t):
 n=round(t*1000)
 return f'{n//3600000:02}:{n//60000%60:02}:{n//1000%60:02}.{n%1000:03}'
def duration(t):
 n=round(t);return f'{n//60}:{n%60:02d}'
def dump(path,data):path.write_text(json.dumps(data,indent=1,ensure_ascii=False)+'\n')
def master(slug,lines,radio):
 y=[np.zeros(6000)]
 cues=[];vtt='WEBVTT\n\n'
 for h,t,f,v in lines:
  z,sr=sf.read(f);assert sr==24000
  start=sum(map(len,y))/24000
  end=start+len(z)/24000
  y.extend([z,np.zeros(10800 if radio else 7200)])
  speaker=['Heart','Michael'][v]
  cues.append(dict(title=h,text=t,start_sec=round(start,3),end_sec=round(end,3),speaker=speaker,turn_index=len(cues),role='Synthetic narrator',color=['#78e9da','#ffbf73'][v]))
  parts=textwrap.wrap(t,width=69,break_long_words=False)
  prev=start
  for j,part in enumerate(parts):
   stop=start+(end-start)*sum(len(k) for k in parts[:j+1])/sum(map(len,parts))
   vtt+=ts(prev)+' --> '+ts(stop)+'\n'+('\n'.join(textwrap.wrap(part,width=38)))+'\n\n'
   prev=stop
 y.append(np.zeros(9000));wav=np.concatenate(y);sec=len(wav)/24000
 sf.write(slug+'.wav',wav,24000)
 (out/(slug+'.vtt')).write_text(vtt)
 run('-i',slug+'.wav','-af','loudnorm=I=-16:TP=-1.5:LRA=9','-ar',44100,'-ac',2,'-c:a','aac','-b:a','128k','-movflags','+faststart',out/(slug+'.m4a'))
 if radio:run('-i',out/(slug+'.m4a'),'-ac',1,'-c:a','libopus','-b:a','24k',out/(slug+'.opus'))
 return cues,round(sec,3)
if __name__=='__main__':
 tv=[];radio=[];base='/media/edition/'
 for i,lines in enumerate(json.load(open('voice.json'))):
  slug,title,q,_=stories[i]
  cues,sec=master(slug,lines,False)
  tv.append(dict(id=slug,title=title,hook=q,kind='Opinion' if i>5 else 'Research',duration=duration(sec),seconds=sec,cues=cues))
 for n,slug,title,kind,ids,first,last in episodes:
  lines=json.load(open(slug+'.json'))
  cues,sec=master(slug,lines,True)
  cards=[]
  for i in ids:
   k,name,hook,sc=stories[i]
   turn=next(t for t in cues if t['title']==sc[0][0])
   cards.append(dict(id=slug+'-'+k,at_sec=turn['start_sec'],end_sec=cues[turn['turn_index']+len(sc)-1]['end_sec'],turn_index=turn['turn_index'],speaker=turn['speaker'],kind='study',badge=kind,title=name,detail=hook,href='/papers/'+k+'/'))
  ep=dict(id=slug,number=n,title=title,subtitle=kind+' · 16 December 2026 · Synthetic narration by Kokoro',summary=first,studies=[stories[i][0] for i in ids],panel=['Heart','Michael'],panel_profiles=[dict(name=nm,title='Kokoro narrator',color=c) for nm,c in zip(['Heart','Michael'],['#78e9da','#ffbf73'])],duration_sec=sec,duration_human=duration(sec),audio_url=base+slug+'.m4a',byte_length=(out/(slug+'.m4a')).stat().st_size,opus_url=base+slug+'.opus',opus_byte_length=(out/(slug+'.opus')).stat().st_size,captions_url=base+slug+'.vtt',transcript_url=base+slug+'.json',turns=cues,cards=cards,published_utc=f'2026-12-16T19:0{n-32}:00Z',ai_disclosure='English narration synthesized with Kokoro. Production energy unmetered.')
  dump(out/(slug+'.json'),ep);radio.insert(0,ep)
 dump(out/'index.json',dict(tv=tv,radio=radio))


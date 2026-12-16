"""Pairing lab v1. Python 3.10+, standard library, practice only.
python3 harness.py body.json --fault stale
python3 harness.py body.json --adapter ./my-trusted-local-adapter
An adapter is an executable receiving one JSON event on stdin, returning one
JSON reply on stdout. Run only your own trusted code. Never execute manifests.
The fixture uses chart values, text and an in-memory write. Feed real media
through private adapters before attempting a live trial. No credentials here.
"""
import argparse,json,subprocess,time,uuid,sys,math
from pathlib import Path
p=argparse.ArgumentParser(description=__doc__)
p.add_argument('manifest',type=Path)
p.add_argument('--adapter',type=Path)
p.add_argument('--fault',choices=['clean','stale','timeout','plot'],default='clean')
p.add_argument('--cue',choices=['last','peak','mean'],default='last')
args=p.parse_args()
m=json.loads(args.manifest.read_text())
slots={s['role']:s for s in m['slots']}
if len(slots)!=22 or (args.adapter and any(not s.get('id') or not s.get('revision') for s in slots.values())):
 sys.exit('Provide all 22 slots. Bind IDs and revisions before connecting an adapter.')
run=uuid.uuid4().hex
start=time.monotonic()
deadline=start+30
events=[]
cost=0
credits=6
ledger={}
samples=[12,28,19,23]
cue=args.cue
goal={'last':23,'peak':28,'mean':20.5}[cue]

def call(role,payload,fixture):
 global cost
 seq=len(events)+1
 left=deadline-time.monotonic()
 if left<=0:raise TimeoutError()
 event=dict(run=run,seq=seq,parent=seq-1,role=role,slot=slots[role],mime='application/json',
            payload=payload,deadline_ms=int(1000*left),remaining=dict(credits=credits,usd=1-cost))
 events.append(dict(request=event))
 if args.adapter:
  output=subprocess.run([str(args.adapter.resolve())],input=json.dumps(event),text=True,
                        capture_output=True,timeout=left,check=True)
  reply=json.loads(output.stdout)
 else:
  reply=dict(run=run,seq=seq,artifact=fixture,units='fixture',elapsed_ms=0,cost_usd=0,joules=None,error=None)
 events[-1]['reply']=reply
 charge=reply['cost_usd']
 if not math.isfinite(charge) or charge<0:raise ValueError('invalid cost')
 cost+=charge
 if cost>1 or time.monotonic()>deadline:raise TimeoutError()
 if reply['seq']!=seq or reply['run']!=run or reply['error']:raise ValueError('invalid handoff')
 return reply['artifact']

def attempt(i):
 data=call('Chart reader',{'chart':samples},samples)
 v=call('Unit parser',{'values':data,'axis':'°C'},data)
 text=call('Speech decoder',{'transcript':['peak',cue]},['peak',cue])
 request=call('Cue aligner',text,text[-1])
 key=call('Event store',{'goal':request,'rev':2},{'goal':request,'rev':2})
 if args.fault=='stale' and not i:key={'goal':'peak','rev':1}
 latest=call('Recall selector',key,key)
 if latest['rev']!=2:raise ValueError('stale request')
 op=call('Goal resolver',latest,latest['goal'])
 plan=call('Plan generator',{'stat':op,'values':v},{'stat':op,'values':v})
 numbers=plan['values']
 n=call('Estimator',plan,{'peak':max(numbers),'mean':sum(numbers)/len(numbers),'last':numbers[-1]}[plan['stat']])
 unit=call('Unit checker',{'result':n,'axis':'°C'},'°C')
 spec=call('Plot designer',v,v)
 plot=call('Image renderer',spec,spec)
 if args.fault=='plot' and not i:plot=[12,20,19,23]
 cell=call('Screen grounder',{'available':['result']},'result')
 if args.fault=='timeout':raise ValueError('simulated tool interruption')
 proposal={'cell':cell,'value':n,'units':unit,'plot':plot,'stat':op}
 staged=call('Tool controller',proposal,proposal)
 read=call('Readback parser',staged,staged)
 ok=call('Independent oracle',{'read':read,'original':samples,'cue':cue},read['value']==goal)
 expected={'cell':'result','value':goal,'units':'°C','plot':samples,'stat':cue}
 if ok is not True or read!=expected or staged!=expected:raise ValueError('readback mismatch')
 speech=call('Speech planner',read,f'{op} {n} {unit}')
 spoken=call('Voice synthesizer',speech,speech)
 if not spoken:raise ValueError('no response')
 ledger['result']=staged
 return spoken

answer=None
for i in range(2):
 try:
  balance=call('Budget monitor',credits,credits)
  if call('Action scheduler',balance,balance>=3) is not True or credits<3:break
  credits-=2
  answer=attempt(i)
  break
 except (ValueError,KeyError,IndexError,TypeError,ZeroDivisionError) as ex:
  problem=call('Fault detector',str(ex),str(ex))
  if call('Retry planner',{'error':problem,'attempt':i},i==0) is not True:break
print(json.dumps(dict(mode='adapter practice' if args.adapter else 'fixture',run=run,
 field=m['field'],design=m['design'],events=events,ledger=ledger,answer=answer,
 reserve=credits,cost_usd=cost,elapsed_ms=round((time.monotonic()-start)*1000)),ensure_ascii=False,indent=2))

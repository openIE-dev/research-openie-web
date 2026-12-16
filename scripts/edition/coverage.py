"""Export a direct path to both recordings for each current paper."""
from pathlib import Path
import json,csv,sys
def read(f):return json.loads(Path(f).read_text())
issue=read('src/data/edition.json')
tv={x['id']:x['tiers']['45s']['video_url'] for x in read('src/data/tv-catalog.json')['studies']}
tv.update({x['id']:'/media/edition/'+x['id']+'.mp4' for x in issue['tv']})
radio={}
for e in issue['radio']+read('src/data/radio-feed.json')['episodes']:
 for s in e.get('studies',[]):radio.setdefault(s,e['audio_url'])
p=Path('public/media/edition')
p.mkdir(exist_ok=True,parents=True)
with (p/'coverage.csv').open('w') as f:
 w=csv.writer(f)
 w.writerow(['paper','tv','radio'])
 for x in read(sys.argv[1])['studies']:
  k=x['id']
  w.writerow(['/papers/'+k+'/',tv[k],radio[k]])

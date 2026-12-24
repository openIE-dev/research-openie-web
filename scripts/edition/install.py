from pathlib import Path
import json,sys,shutil
src=Path(sys.argv[1])
dst=Path('public/media/edition')
dst.mkdir(parents=True,exist_ok=True)
for f in src.glob('*'):
 if f.is_file() and f.resolve().parent!=dst.resolve():shutil.copy2(f,dst/f.name)
shutil.copy2(dst/'index.json','src/data/edition.json')
p=Path('public/listen/catalog.json')
a=json.loads(p.read_text())
radio=json.loads((dst/'index.json').read_text())['radio']
a['as_of']='2026-12-16'
if 'Episodes 32 and 33' not in a['disclosure']:a['disclosure']='Episodes 32 and 33 use synthetic voices. Earlier recordings follow the archive disclosure. '+a['disclosure']
a['episodes']=[dict(id=e['id'],number=e['number'],title=e['title'],panel=e['panel'],duration=e['duration_human'],opus=e['opus_url'],audio=e['audio_url'],captions=e['captions_url'],transcript='/transcripts/'+e['id']+'/') for e in radio]+[e for e in a['episodes'] if e['number'] not in (32,33)]
p.write_text(json.dumps(a,ensure_ascii=False,indent=2)+'\n')

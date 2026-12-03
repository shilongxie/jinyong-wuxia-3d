"""Back up one fresh own-character Mixamo FBX and register it for strict native merge."""
import argparse,pathlib,json,hashlib,shutil,re
p=argparse.ArgumentParser();p.add_argument('character');p.add_argument('clip');p.add_argument('source');p.add_argument('--skin',action='store_true');a=p.parse_args()
assert re.fullmatch('[a-z][a-z0-9_]*',a.character) and re.fullmatch('[a-z][a-z0-9_]*',a.clip)
root=pathlib.Path(__file__).resolve().parents[2];base=root/'assets/models/source/v4/mixamo'/a.character;base.mkdir(parents=True,exist_ok=True)
src=pathlib.Path(a.source).resolve();assert src.is_file() and src.suffix.lower()=='.fbx'
sha=hashlib.sha256(src.read_bytes()).hexdigest();dst=base/(a.clip+'_with_skin.fbx')
if dst.exists() and hashlib.sha256(dst.read_bytes()).hexdigest()!=sha:dst=base/(a.clip+'_with_skin_'+sha[:10]+'.fbx')
if not dst.exists():shutil.copy2(src,dst)
mp=base/'native-manifest.json';m=json.loads(mp.read_text())if mp.exists()else{'clips':{}}
if a.skin or ('skin'not in m and a.clip=='idle_fight'):m['skin']=str(dst)
assert m.get('skin'),'Register a native skin first'
m['clips'][a.clip]=str(dst);mp.write_text(json.dumps(m,indent=2))
log=base/'native-inputs.json';d=json.loads(log.read_text())if log.exists()else{}
d[a.clip]={'file':dst.name,'downloadedName':src.name,'bytes':dst.stat().st_size,'sha256':sha,'input':'With Skin','validation':'pending strict native merge'};log.write_text(json.dumps(d,indent=2))
print(json.dumps({'character':a.character,'clip':a.clip,'source':dst.name,'clipsRegistered':len(m['clips'])}))

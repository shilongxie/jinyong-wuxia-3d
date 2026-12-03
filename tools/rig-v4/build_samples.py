"""Promote only the two locally verified v4 samples. Original source stays ignored."""
from pathlib import Path
import json,shutil,hashlib,struct
ROOT=Path(__file__).resolve().parents[2];version='20261202-rig4';out=ROOT/'assets/models/chars';out.mkdir(exist_ok=True,parents=True)
private=ROOT/'assets/models/source/v4';catalog=[]
for id,name,source,triangles in [('qiaofeng','乔峰',private/'mixamo/qiaofeng/native_idle_diagnostic.glb',73324),('limochou','李莫愁',private/'mixamo/limochou/native_diagnostic.glb',57972)]:
 raw=source.read_bytes();assert len(raw)<=8*1024*1024;g=json.loads(raw[20:20+struct.unpack_from('<I',raw,12)[0]]);clips=[a['name']for a in g.get('animations',[])];assert 'idle_fight'in clips
 target=out/(id+'.glb');shutil.copy2(source,target)
 meta={'id':id,'name':name,'version':version,'height':1.75,'triangles':triangles,'bytes':len(raw),'sha256':hashlib.sha256(raw).hexdigest(),'nativeAnimations':clips,'runtimeRetargeting':False,'sampleStatus':'awaiting user visual acceptance'}
 c={'id':id,'name':name+' · 人物样板','url':f'assets/models/chars/{id}.glb?v={version}','metadata':f'assets/models/chars/{id}.json?v={version}'}
 if id=='limochou':
  wp=ROOT/'assets/models/weapons/limochou_weapon.glb';wp.parent.mkdir(exist_ok=True,parents=True);shutil.copy2(private/'regenerated/limochou_jian_game.glb',wp)
  weapon={'url':f'assets/models/weapons/limochou_weapon.glb?v={version}','bone':'mixamorigRightHand','pos':[0,7,0],'rot':[0,30,-90],'scale':100}
  meta['weapon']=weapon;c['weapon']=weapon
  manifest=json.loads((private/'mixamo/limochou/native-manifest.json').read_text());meta['offlinePoseEditing']={'source':'this character own native idle_fight at 0.4s','fingerGrip':'right-hand fingers only','armGuardLayers':manifest['poseEdits'],'torsoCorrection':False};meta['weaponTriangles']=15692
 else:meta['offlineClipTrim']={'interrupted':{'endSeconds':0.65}}
 (out/(id+'.json')).write_text(json.dumps(meta,ensure_ascii=False,indent=2)+'\n');catalog.append(c)
(out/'catalog.json').write_text(json.dumps(catalog,ensure_ascii=False,indent=2)+'\n')
legacy=private/'diagnostics/model-preview-before-v4.html'
if not legacy.exists():shutil.copy2(ROOT/'model-preview.html',legacy)
shutil.copy2(ROOT/'model-preview-v4.html',ROOT/'model-preview.html')
print(json.dumps([{'id':c['id'],'url':c['url']}for c in catalog],ensure_ascii=False))

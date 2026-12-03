"""Local-only failed-candidate review. Never changes the formal fighter paths."""
import pathlib,json,hashlib,shutil,re
ROOT=pathlib.Path(__file__).resolve().parents[2];WORK=ROOT/'assets/models/source/v4b/qiaofeng';out=ROOT/'assets/models/game/v4';out.mkdir(parents=True,exist_ok=True)
file=WORK/'qiaofeng_optimized.glb';metadata=json.loads((WORK/'qiaofeng.metadata.json').read_text());data=file.read_bytes()
validation=json.loads((ROOT/'assets/models/source/v4b/qiao/ownership-audit/detached/final/fixed-check/deformation-report.json').read_text())
metadata.update(bytes=len(data),sha256=hashlib.sha256(data).hexdigest(),status='FAILED_QA_DIAGNOSTIC_ONLY')
metadata['qa'].update(releaseQualified=False,edgeStretchCheckPassed=False,automaticRepairRounds=5,manualAttentionCount=len(validation['manualAttention']),problemTriangleFraction=validation['afterProblemTriangleRatioAcrossPoses'],physicalIPhoneTested=False)
shutil.copyfile(file,out/'qiaofeng.glb');(out/'qiaofeng.json').write_text(json.dumps(metadata,ensure_ascii=False,indent=2))
status={'status':'FAILED_QA_DIAGNOSTIC_ONLY','formalCharacterReplaced':False,'reason':'Remaining upper-robe/underarm and crotch deformation plus incomplete garment contact geometry require manual topology reconstruction.','originalSourceUnmodified':True,'duanyuStarted':False}
(out/'STATUS.json').write_text(json.dumps(status,ensure_ascii=False,indent=2))
download=pathlib.Path.home()/'Downloads/江湖对决地面版/assets/models/game/v4';download.mkdir(parents=True,exist_ok=True)
for name in ('qiaofeng.glb','qiaofeng.json','STATUS.json'):shutil.copyfile(out/name,download/name)
catalog=ROOT/'qa/rig/preview-catalog.json'
if catalog.exists()and not (WORK/'previous-preview-catalog.json').exists():shutil.copyfile(catalog,WORK/'previous-preview-catalog.json')
catalog.write_text(json.dumps([{'id':'qiaofeng','name':'乔峰 v4（未通过验收）','url':'assets/models/game/v4/qiaofeng.glb?v=local-v4b','metadata':'assets/models/game/v4/qiaofeng.json?v=local-v4b'}],ensure_ascii=False))
html=(ROOT/'index.html').read_text();html=html.replace('<head>','<head><base href="/">',1)
inject="<script>const reviewQiao=WX.CHARS.find(c=>c.id==='qiaofeng');reviewQiao.model.url='assets/models/game/v4/qiaofeng.glb?v=local-v4b';reviewQiao.model.metadata='assets/models/game/v4/qiaofeng.json?v=local-v4b';WX.ANIM_MODELS.qiaofeng=reviewQiao.model.url;</script>"
html=re.sub(r'(<script src="js/animation-models\.js[^\"]*"></script>)',lambda m:m.group(1)+inject,html,count=1)
html=html.replace('乔峰、李莫愁已可对战 · 新侠制作中','乔峰 v4 本地诊断 · 尚未通过人物验收')
html=html.replace('<title>','<title>本地诊断（未发布）· ',1)
(WORK/'local-game.html').write_text(html)
print(json.dumps({'localGLB':str(out/'qiaofeng.glb'),'bytes':len(data),'formalReplaced':False,'localGame':'http://localhost:8766/assets/models/source/v4b/qiaofeng/local-game.html','localPreview':'http://localhost:8766/model-preview-v4.html?diagnostic=1'},ensure_ascii=False))

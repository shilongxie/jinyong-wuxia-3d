"""Exercise same-rig guard-walk on an authoring COPY; no asset output."""
import bpy,pathlib,importlib.util,json,hashlib,shutil
ROOT=pathlib.Path(__file__).resolve().parents[2];WORK=ROOT/'assets/models/source/v4b/qiaofeng';OUT=WORK/'motion';OUT.mkdir(parents=True,exist_ok=True)
source=WORK/'qiaofeng_v4_authoring.blend';before=hashlib.sha256(source.read_bytes()).hexdigest();copy=OUT/'guard-walk-test-input.blend';shutil.copy2(source,copy)
bpy.ops.wm.open_mainfile(filepath=str(copy));rig=bpy.data.objects['Qiaofeng_Game_Deform'];count=len(rig.animation_data.nla_tracks)
spec=importlib.util.spec_from_file_location('guard_walk',ROOT/'tools/rig-v4b/guard_walk.py');module=importlib.util.module_from_spec(spec);spec.loader.exec_module(module)
report=module.add_guard_walk_back(rig)
assert len(rig.animation_data.nla_tracks)==count+1
assert rig.animation_data.nla_tracks['guard_walk_back'].strips[0].action.name=='guard_walk_back'
assert report['lowerCurvesIdentical']and report['maxFootTrajectoryDifferenceMetres']<2e-6
assert report['maxUpperLocalMatrixDifference']<5e-5
unchanged=before==hashlib.sha256(source.read_bytes()).hexdigest();assert unchanged,'Authoring candidate changed on disk during the copy test'
report.update({'passed':True,'blender':bpy.app.version_string,'sourceInputSha256':before,'sourceAuthoringFileUnchanged':unchanged,'inputTestCopy':str(copy),'savedBlend':False,'gameAssetsChanged':False,'nativeTrackCountBefore':count,'nativeTrackCountAfter':len(rig.animation_data.nla_tracks)})
(OUT/'guard-walk-check.json').write_text(json.dumps(report,ensure_ascii=False,indent=2));print('GUARD_WALK_CHECK_PASS',json.dumps({k:v for k,v in report.items()if k not in ['upperFrozenBones']}),flush=True)

import bpy,json,pathlib,importlib.util
ROOT=pathlib.Path(__file__).resolve().parents[2];OUT=ROOT/'assets/models/source/v4b/qiaofeng/motion';OUT.mkdir(parents=True,exist_ok=True)
def module(name):
 s=importlib.util.spec_from_file_location(name,ROOT/'tools/rig-v4b'/f'{name}.py');m=importlib.util.module_from_spec(s);s.loader.exec_module(m);return m
bpy.ops.wm.read_factory_settings(use_empty=True)
manifest=json.loads((ROOT/'assets/models/source/v4/mixamo/qiaofeng/native-manifest.json').read_text());bake=module('bake_actions');source,objects,action=bake._import_native_fbx(manifest['skin'])
source.animation_data_clear()
for pb in source.pose.bones:pb.matrix_basis.identity()
bpy.context.view_layer.update()
rig=module('build_rig');deform,meta,control,secondary,report=rig.create_rig(source)
(OUT/'rig-build-check.json').write_text(json.dumps(report,ensure_ascii=False,indent=2));(OUT/'secondary-build-check.json').write_text(json.dumps(secondary,ensure_ascii=False,indent=2))
assert report['generatedControlBoneCount']>150
assert report['nativeMainBones']==65
assert report['exportDeformBones']==88 #65+12robe+4sleeve+3hair+4twist
assert not any(pb.constraints for pb in deform.pose.bones)
bpy.ops.wm.save_as_mainfile(filepath=str(OUT/'rig-build-check.blend'))
print('RIG_BUILD_PASS',json.dumps({k:v for k,v in report.items()if k not in ['mapping']}),flush=True)

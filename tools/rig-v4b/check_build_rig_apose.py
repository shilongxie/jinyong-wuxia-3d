"""Fit actual Rigify to untouched A-rest landmarks and bake a native action.
Skeleton-only validation, not garment/skin acceptance.
"""
import bpy,json,pathlib,importlib.util
from mathutils import Matrix
ROOT=pathlib.Path(__file__).resolve().parents[2];OUT=ROOT/'assets/models/source/v4b/qiaofeng/motion'
def load(name):
 s=importlib.util.spec_from_file_location(name,ROOT/'tools/rig-v4b'/f'{name}.py');m=importlib.util.module_from_spec(s);s.loader.exec_module(m);return m
bpy.ops.wm.read_factory_settings(use_empty=True);bpy.ops.import_scene.gltf(filepath=str(ROOT/'models/qiaofeng.glb'));reference=next(o for o in bpy.context.scene.objects if o.type=='ARMATURE');reference.animation_data_clear();reference.matrix_world=Matrix.Scale(1.75,4)@reference.matrix_world
for pb in reference.pose.bones:pb.matrix_basis=Matrix.Identity(4)
bpy.context.view_layer.update();rigmod=load('build_rig');bake=load('bake_actions');target,meta,control,secondary,rigreport=rigmod.create_rig(reference)
manifest=json.loads((ROOT/'assets/models/source/v4/mixamo/qiaofeng/native-manifest.json').read_text());source,objects,action=bake._import_native_fbx(manifest['clips']['finisher_kick'])
baked,report=bake.bake_action(source,target,action,'finisher_kick_check',trim_seconds=.4,after_pose=rigmod.twist_bake_callback(secondary),virtual_t=True)
assert rigreport['nativeMainBones']==65 and report['keyedDeformBones']==88
result={'passed':True,'inputRest':'original A-rest; not old processed T geometry','rigReport':rigreport,'bake':report,'skinDeformationCertified':False,'sourceFilesChanged':False,'gameAssetsChanged':False}
(OUT/'rig-apose-check.json').write_text(json.dumps(result,ensure_ascii=False,indent=2));(OUT/'secondary-apose-check.json').write_text(json.dumps(secondary,ensure_ascii=False,indent=2));print('RIG_APOSE_PASS',json.dumps({'generatedControlBones':rigreport['generatedControlBoneCount'],'exportBones':len(target.data.bones),'calibratedMaxSwing':report['calibration']['maxRestSwingDegrees'],'mappedBones':report['mappedBones']}),flush=True)

"""Only jump pelvis translation changes when gameplay owns jump height."""
import bpy,json,pathlib,importlib.util,math
from mathutils import Matrix
ROOT=pathlib.Path(__file__).resolve().parents[2];OUT=ROOT/'assets/models/source/v4b/qiaofeng/motion'
s=importlib.util.spec_from_file_location('bake',ROOT/'tools/rig-v4b/bake_actions.py');m=importlib.util.module_from_spec(s);s.loader.exec_module(m)
bpy.ops.wm.read_factory_settings(use_empty=True);bpy.ops.import_scene.gltf(filepath=str(ROOT/'models/qiaofeng.glb'));target=next(o for o in bpy.context.scene.objects if o.type=='ARMATURE');target.animation_data_clear();target.matrix_world=Matrix.Scale(1.75,4)@target.matrix_world
for pb in target.pose.bones:pb.matrix_basis=Matrix.Identity(4)
bpy.context.view_layer.update();spec=json.loads((ROOT/'assets/models/source/v4/mixamo/qiaofeng/native-manifest.json').read_text());source,objects,original=m._import_native_fbx(spec['clips']['jump'])
a,normal=m.bake_action(source,target,original,'jump',virtual_t=True)
tmap=m.bone_map(target);sampled={};normal_z=[]
for frame in range(1,normal['frames']+1):
 bpy.context.scene.frame_set(frame);bpy.context.view_layer.update();normal_z.append((target.matrix_world@target.pose.bones[tmap['Hips']].matrix).translation.z)
 sampled[frame]={n:(target.matrix_world@target.pose.bones[b].matrix).to_quaternion()for n,b in tmap.items()}
b,locked=m.bake_action(source,target,original,'jump',virtual_t=True,physics_jump=True)
locked_z=[];rotation_error=0
for frame in range(1,locked['frames']+1):
 bpy.context.scene.frame_set(frame);bpy.context.view_layer.update();locked_z.append((target.matrix_world@target.pose.bones[tmap['Hips']].matrix).translation.z)
 for n,bone in tmap.items():
  q=(target.matrix_world@target.pose.bones[bone].matrix).to_quaternion();err=sampled[frame][n].rotation_difference(q).angle;err=min(err,abs(2*math.pi-err));rotation_error=max(rotation_error,math.degrees(err))
assert max(locked_z)-min(locked_z)<1e-5
assert rotation_error<.1
assert max(normal_z)-min(normal_z)>.4
assert locked['physicsOwnsJumpHeight']and not normal['physicsOwnsJumpHeight']
result={'passed':True,'blender':bpy.app.version_string,'frames':locked['frames'],'normalHipsVerticalRangeMetres':max(normal_z)-min(normal_z),'lockedHipsVerticalRangeMetres':max(locked_z)-min(locked_z),'maxMainBoneRotationDifferenceDegrees':rotation_error,'physicsJumpReport':{k:v for k,v in locked.items()if k!='calibration'},'gameAssetsChanged':False,'skinDeformationCertified':False}
(OUT/'physics-jump-check.json').write_text(json.dumps(result,indent=2));print('PHYSICS_JUMP_CHECK_PASS',json.dumps(result),flush=True)

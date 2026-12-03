"""Numerical offline virtual-T proof using the untouched original A-rest rig.

This certifies direction/rest math only; it does not certify skin/clothing.
"""
import bpy,json,pathlib,importlib.util,math,hashlib
from mathutils import Matrix,Vector,Quaternion
ROOT=pathlib.Path(__file__).resolve().parents[2];OUT=ROOT/'assets/models/source/v4b/qiaofeng/motion';OUT.mkdir(parents=True,exist_ok=True)
s=importlib.util.spec_from_file_location('bake',ROOT/'tools/rig-v4b/bake_actions.py');m=importlib.util.module_from_spec(s);s.loader.exec_module(m)
bpy.ops.wm.read_factory_settings(use_empty=True)
raw=ROOT/'models/qiaofeng.glb';rawsha=hashlib.sha256(raw.read_bytes()).hexdigest();bpy.ops.import_scene.gltf(filepath=str(raw));target=next(o for o in bpy.context.scene.objects if o.type=='ARMATURE');target.name='Original_A_Rest_Target';target.animation_data_clear();target.matrix_world=Matrix.Scale(1.75,4)@target.matrix_world
for pb in target.pose.bones:pb.matrix_basis=Matrix.Identity(4)
bpy.context.view_layer.update();before={b.name:tuple(v for row in b.matrix_local for v in row)for b in target.data.bones}
manifest=json.loads((ROOT/'assets/models/source/v4/mixamo/qiaofeng/native-manifest.json').read_text());source,objects,oldaction=m._import_native_fbx(manifest['skin']);source.animation_data_clear();source.animation_data_create();testaction=bpy.data.actions.new('Synthetic_T_and_Turns');source.animation_data.action=testaction
smap=m.bone_map(source)
# Identity source rest and three poses, including 60-degree torso turns.
poses=[{}, {'LeftArm':('X',40),'LeftForeArm':('Z',-75)},
       {'Hips':('Y',60),'Spine1':('X',10)},
       {'Hips':('Y',-60),'Spine2':('X',-12),'RightArm':('Z',80)}]
for frame,pose in enumerate(poses,1):
 bpy.context.scene.frame_set(frame)
 for pb in source.pose.bones:
  pb.matrix_basis=Matrix.Identity(4);pb.rotation_mode='QUATERNION'
 for bone,(axis,angle)in pose.items():source.pose.bones[smap[bone]].rotation_quaternion=Quaternion({'X':Vector((1,0,0)),'Y':Vector((0,1,0)),'Z':Vector((0,0,1))}[axis],math.radians(angle))
 for pb in source.pose.bones:
  for path in ('location','rotation_quaternion','scale'):pb.keyframe_insert(data_path=path,frame=frame,group=pb.name)
try:m.preflight(source,target);raise AssertionError('Default strict mode accepted A/T mismatch')
except ValueError as e:strict_error=str(e)
action,report=m.bake_action(source,target,testaction,'calibrated_A_target',virtual_t=True)
smap,tmap,align,stance=m.preflight(source,target,virtual_t=True);ar=align.to_quaternion();maxerr=0;rows=[];qs={}
for frame in range(1,5):
 bpy.context.scene.frame_set(frame);bpy.context.view_layer.update();sample={};per=[]
 for name in smap:
  sq=(source.matrix_world@source.pose.bones[smap[name]].matrix).to_quaternion();tq=(target.matrix_world@target.pose.bones[tmap[name]].matrix).to_quaternion()
  wanted=(ar@sq)@Vector((0,1,0));actual=tq@Vector((0,1,0));wanted.normalize();actual.normalize();err=math.degrees(wanted.angle(actual));maxerr=max(maxerr,err)
  if name in ['Hips','Spine','Spine1','Spine2','LeftArm','LeftForeArm','RightArm','RightForeArm']:per.append({'bone':name,'directionErrorDegrees':err})
  sample[name]=(sq.copy(),tq.copy())
 qs[frame]=sample;rows.append({'frame':frame,'sampledMainBones':per})
assert maxerr<.1,('direction error',maxerr)
turns=[]
for name in ['Hips','Spine','Spine1','Spine2']:
 sq0,tq0=qs[1][name];sq,tq=qs[3][name]
 expected=ar@sq@sq0.inverted()@ar.inverted();actual=tq@tq0.inverted()
 error=expected.rotation_difference(actual).angle;error=min(error,abs(2*math.pi-error))
 turns.append({'bone':name,'sourceTurnDegrees':math.degrees(expected.angle),'targetTurnDegrees':math.degrees(actual.angle),'turnDeltaErrorDegrees':math.degrees(error)})
 assert math.degrees(error)<.1,('double rotation',name,error)
unchanged=all(tuple(v for row in b.matrix_local for v in row)==before[b.name]for b in target.data.bones)
assert unchanged,'Offline calibration must not change target rest data'
result={'passed':True,'source':'own-character native Mixamo T-rest','target':'original qiaofeng raw A-rest, uniformly scaled 1.75',
 'explicitOptIn':'virtual_t=True','strictDefaultStillRejects':strict_error,'maxDirectionErrorDegrees':maxerr,
 'sourceTorsoTurnsAppliedOnce':turns,'targetRestMatricesUnchanged':unchanged,'rawSourceShaUnchanged':hashlib.sha256(raw.read_bytes()).hexdigest()==rawsha,
 'tests':rows,'bake':report,'skinDeformationCertified':False,'gameAssetsChanged':False,'runtimeRetargeting':False}
(OUT/'virtual-t-check.json').write_text(json.dumps(result,ensure_ascii=False,indent=2));print('VIRTUAL_T_CHECK_PASS',json.dumps({k:v for k,v in result.items()if k not in ['tests','bake']}),flush=True)

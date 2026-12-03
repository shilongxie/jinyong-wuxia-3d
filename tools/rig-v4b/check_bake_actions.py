"""Blender numerical checks for the offline bake module; no game asset export."""
import bpy,json,pathlib,sys,importlib.util,math,hashlib
from mathutils import Matrix,Vector
ROOT=pathlib.Path(__file__).resolve().parents[2]
spec=importlib.util.spec_from_file_location('offline_bake',ROOT/'tools/rig-v4b/bake_actions.py');m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
OUT=ROOT/'assets/models/source/v4b/qiaofeng/motion';OUT.mkdir(parents=True,exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
original=ROOT/'models/qiaofeng.glb';bpy.ops.import_scene.gltf(filepath=str(original))
def rig_info(rig):
 return {'name':rig.name,'bones':len(rig.data.bones),'matrixWorld':[list(r) for r in rig.matrix_world],
 'rest':{b.name:{'parent':b.parent.name if b.parent else None,'head':list(rig.matrix_world@b.head_local),'tail':list(rig.matrix_world@b.tail_local),'matrix':[list(row) for row in b.matrix_local]}for b in rig.data.bones}}
raw={'path':str(original.relative_to(ROOT)),'sha256':hashlib.sha256(original.read_bytes()).hexdigest(),'rigs':[rig_info(o)for o in bpy.context.scene.objects if o.type=='ARMATURE']}
bpy.ops.wm.read_factory_settings(use_empty=True)
manifest=json.loads((ROOT/'assets/models/source/v4/mixamo/qiaofeng/native-manifest.json').read_text())
source,objects,source_action=m._import_native_fbx(manifest['clips']['finisher_kick'])
source_info=rig_info(source)
# Original static raw surface and native Mixamo skeleton names are distinct.
raw['nativeMixamo']=source_info
raw['sourceClipFiles']={k:{'path':str(pathlib.Path(v).relative_to(ROOT)),'bytes':pathlib.Path(v).stat().st_size}for k,v in manifest['clips'].items()}
raw['clipCount']=len(manifest['clips']);raw['clipNames']=list(manifest['clips'])
(OUT/'source-rest-inventory.json').write_text(json.dumps(raw,ensure_ascii=False,indent=2))
# Target uses the same reference rig in a different armature unit/size, plus
# extra garment/twist children, exactly as the root build is intending.
target=source.copy();target.data=source.data.copy();target.name='RebuiltCheck';bpy.context.collection.objects.link(target);target.animation_data_clear()
# Consolidate centimetres->metres into armature data, an important real case.
scale=0.01;target.data.transform(Matrix.Scale(scale,4));target.matrix_world=source.matrix_world@Matrix.Scale(1/scale,4)
for b in target.data.bones:b.name='mixamorig'+m.short_name(b.name)
bpy.context.view_layer.objects.active=target;target.select_set(True);source.select_set(False)
bpy.ops.object.mode_set(mode='EDIT')
for name,parent in [('coat_front_01','Hips'),('forearm_twist_l','LeftForeArm')]:
 b=target.data.edit_bones.new(name);b.head=target.data.edit_bones['mixamorig'+parent].head;b.tail=b.head+Vector((0,0,.1));b.parent=target.data.edit_bones['mixamorig'+parent]
bpy.ops.object.mode_set(mode='OBJECT')
reports=[]
for kind in ('exact','roll_changed'):
 if kind=='roll_changed':
  target.animation_data_clear();bpy.context.view_layer.objects.active=target;bpy.ops.object.mode_set(mode='EDIT');target.data.edit_bones['mixamorigLeftForeArm'].roll+=.35;bpy.ops.object.mode_set(mode='OBJECT')
 action,report=m.bake_action(source,target,source_action,'check_'+kind,trim_seconds=.4)
 smap,tmap,align,_=m.preflight(source,target)
 rot=align.to_quaternion();invrot=rot.inverted()
 maxangle=0;maxhead=0
 start=float(source_action.frame_range[0]);source.animation_data.action=source_action
 for frame in range(1,report['frames']+1):
  source.animation_data.action=source_action;target.animation_data.action=action
  bpy.context.scene.frame_set(frame)
  for n in smap:
   sb=source.data.bones[smap[n]];tb=target.data.bones[tmap[n]]
   expected=rot@(source.matrix_world@source.pose.bones[smap[n]].matrix).to_quaternion()@(source.matrix_world@sb.matrix_local).to_quaternion().inverted()@invrot@(target.matrix_world@tb.matrix_local).to_quaternion()
   actual=(target.matrix_world@target.pose.bones[tmap[n]].matrix).to_quaternion()
   angle=expected.rotation_difference(actual).angle
   angle=min(angle,abs(2*math.pi-angle));maxangle=max(maxangle,angle)
 report.update({'check':kind,'maxReplayRotationErrorDegrees':math.degrees(maxangle)})
 assert math.degrees(maxangle)<.05,report
 reports.append(report)
# A genuine A/T stance mismatch must be rejected instead of hidden.
target.animation_data_clear();bpy.context.view_layer.objects.active=target;bpy.ops.object.mode_set(mode='EDIT')
bone=target.data.edit_bones['mixamorigLeftArm'];v=bone.tail-bone.head;bone.tail=bone.head+Matrix.Rotation(math.radians(30),3,'Y')@v
bpy.ops.object.mode_set(mode='OBJECT')
try:m.preflight(source,target);raise AssertionError('A/T mismatch should have failed')
except ValueError as e:rejected=str(e)
result={'passed':True,'tests':reports,'invalidRestRejected':rejected,'inputOriginalUnchanged':hashlib.sha256(original.read_bytes()).hexdigest()==raw['sha256'],'exportedGameAssets':False}
(OUT/'bake-module-check.json').write_text(json.dumps(result,ensure_ascii=False,indent=2));print('OFFLINE_BAKE_CHECK',json.dumps(result),flush=True)

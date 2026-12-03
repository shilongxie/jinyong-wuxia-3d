"""Blender: merge only same-character native Mixamo FBXs, never retarget.
Usage: blender -b --python merge_native.py -- manifest.json output.glb
Manifest: {skin: absolute FBX, clips: {idle_fight: absolute FBX, ...}}.
"""
import bpy,sys,json,pathlib,math
from mathutils import Vector
args=sys.argv[sys.argv.index('--')+1:];spec=json.loads(pathlib.Path(args[0]).read_text());out=pathlib.Path(args[1]);out.parent.mkdir(parents=True,exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.fbx(filepath=spec['skin'],automatic_bone_orientation=False)
rigs=[o for o in bpy.context.scene.objects if o.type=='ARMATURE'];assert len(rigs)==1,'Expected exactly one skin skeleton'
rig=rigs[0];base=set(bpy.context.scene.objects)
def signature(r):
 return {b.name:(b.parent.name if b.parent else None,tuple(round(v,5) for row in b.matrix_local for v in row)) for b in r.data.bones}
expected=signature(rig)
for a in list(bpy.data.actions):bpy.data.actions.remove(a)
rig.animation_data_clear();rig.animation_data_create()
grip={};native_pose={}
if spec.get('weaponGrip'):
 config=spec['weaponGrip'];before=set(bpy.data.objects);old_actions=set(bpy.data.actions)
 bpy.ops.import_scene.fbx(filepath=spec['clips'][config['fromClip']],automatic_bone_orientation=False)
 new=set(bpy.data.objects)-before;source_rig=next(o for o in new if o.type=='ARMATURE')
 assert signature(source_rig)==expected,'Grip source must have this exact native bind'
 source_action=source_rig.animation_data.action
 frame=source_action.frame_range[0]+config.get('time',0)*bpy.context.scene.render.fps
 bpy.context.scene.frame_set(int(frame),subframe=frame-int(frame))
 for pb in source_rig.pose.bones:
  assert pb.rotation_mode=='QUATERNION'
  native_pose[pb.name]=tuple(pb.rotation_quaternion)
  short=pb.name.split(':')[-1]
  if any(short.startswith('RightHand'+f) for f in ('Thumb','Index','Middle','Ring','Pinky')):
   assert pb.rotation_mode=='QUATERNION'
   grip[pb.name]=tuple(pb.rotation_quaternion)
 assert len(grip)>=15,'Missing native right-hand finger pose'
 for o in new:bpy.data.objects.remove(o,do_unlink=True)
 for a in set(bpy.data.actions)-old_actions:bpy.data.actions.remove(a)
 print('OFFLINE_NATIVE_GRIP',len(grip),'finger bones; wrist/arm/spine unchanged',flush=True)
for name,path in spec['clips'].items():
 before=set(bpy.data.objects);acts=set(bpy.data.actions)
 bpy.ops.import_scene.fbx(filepath=path,automatic_bone_orientation=False)
 new=set(bpy.data.objects)-before;src=[o for o in new if o.type=='ARMATURE'];assert len(src)==1,path
 assert signature(src[0])==expected,'Skeleton/bind mismatch; refusing retarget: '+name
 action=src[0].animation_data.action if src[0].animation_data else None
 assert action,name+' has no action';action.name=name;action.use_fake_user=True
 authored=dict(grip)
 for short in spec.get('poseEdits',{}).get(name,[]):
  matched=[n for n in native_pose if n.split(':')[-1]==short]
  assert len(matched)==1,'Missing explicitly authored pose bone '+short
  assert short not in ('Hips','Spine','Spine1','Spine2'),'No torso pose correction'
  authored[matched[0]]=native_pose[matched[0]]
 if spec.get('poseEdits',{}).get(name):print('OFFLINE_NATIVE_POSE_EDIT',name,spec['poseEdits'][name],flush=True)
 # Keep vertical hip motion; pin horizontal motion to first sample.
 for slot in action.slots:
  for layer in action.layers:
   for strip in layer.strips:
    bag=strip.channelbag(slot)
    if not bag:continue
    # Offline animation editing on this character's own identical rig only.
    # Finger grip plus explicitly listed per-clip arm pose edits use this same
    # character's own native idle pose. Spine/hips are never pose-corrected.
    if authored:
     for bone_name,quat in authored.items():
      data_path='pose.bones['+json.dumps(bone_name)+'].rotation_quaternion'
      for fc in list(bag.fcurves):
       if fc.data_path==data_path:bag.fcurves.remove(fc)
      for index,value in enumerate(quat):
       fc=bag.fcurves.new(data_path=data_path,index=index)
       for frame in action.frame_range:fc.keyframe_points.insert(frame,value)
    for fc in bag.fcurves:
     if 'Hips' in fc.data_path and fc.data_path.endswith('location') and fc.array_index in (0,2):
      value=fc.keyframe_points[0].co.y
      for p in fc.keyframe_points:p.co.y=value;p.handle_left.y=value;p.handle_right.y=value
 track=rig.animation_data.nla_tracks.new();track.name=name
 st=track.strips.new(name,int(action.frame_range[0]),action);st.name=name;track.mute=True
 if name in spec.get('trim',{}):
  seconds=spec['trim'][name]['endSeconds'];st.action_frame_end=min(action.frame_range[1],action.frame_range[0]+round(seconds*bpy.context.scene.render.fps))
  st.frame_end=st.frame_start+st.action_frame_end-st.action_frame_start
 for o in new:bpy.data.objects.remove(o,do_unlink=True)
rig.animation_data.action=None
# Explicit offline skin cleanup, at most four influences per vertex.
for o in base:
 if o.type=='MESH':
  bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.context.view_layer.objects.active=o
  bpy.ops.object.vertex_group_limit_total(limit=4)
  bpy.ops.object.vertex_group_normalize_all(lock_active=False)
# Scale the entire intact armature/mesh hierarchy together (do not rebind).
root=bpy.data.objects.new('Character',None);bpy.context.scene.collection.objects.link(root)
for o in base:
 if o.parent is None:o.parent=root
bpy.context.view_layer.update();points=[o.matrix_world@Vector(c) for o in base if o.type=='MESH' for c in o.bound_box]
lo=min(p.z for p in points);hi=max(p.z for p in points);root.scale=(1.75/(hi-lo),)*3;root.location.z=-lo*root.scale.z
for track in rig.animation_data.nla_tracks:track.mute=False
bpy.ops.object.select_all(action='SELECT')
bpy.ops.export_scene.gltf(filepath=str(out),export_format='GLB',use_selection=True,export_animations=True,export_animation_mode='NLA_TRACKS',export_anim_single_armature=True,export_force_sampling=True,export_yup=True)
print('NATIVE_EXPORT',out,flush=True)


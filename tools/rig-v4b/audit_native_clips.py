"""Read-only native FBX bind and root/foot-motion inventory, Blender background."""
import bpy,json,pathlib,math,hashlib,importlib.util
from mathutils import Vector
ROOT=pathlib.Path(__file__).resolve().parents[2]
spec=importlib.util.spec_from_file_location('offline_bake',ROOT/'tools/rig-v4b/bake_actions.py');m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
manifest=json.loads((ROOT/'assets/models/source/v4/mixamo/qiaofeng/native-manifest.json').read_text())
out=ROOT/'assets/models/source/v4b/qiaofeng/motion';out.mkdir(parents=True,exist_ok=True)
clips=[];expected=None;expected_world=None
for name,path in manifest['clips'].items():
 bpy.ops.wm.read_factory_settings(use_empty=True)
 rig,objects,action=m._import_native_fbx(path)
 signature=m.skeleton_signature(rig);world=tuple(round(v,6)for row in rig.matrix_world for v in row)
 if expected is None:expected,expected_world=signature,world
 same=signature==expected and world==expected_world
 assert same,'Native bind mismatch '+name
 mapping=m.bone_map(rig);first,last=map(int,action.frame_range);fps=bpy.context.scene.render.fps/bpy.context.scene.render.fps_base
 hips=[];feet={s:[]for s in ('LeftFoot','RightFoot','LeftToeBase','RightToeBase')}
 for frame in range(first,last+1):
  bpy.context.scene.frame_set(frame)
  hips.append(rig.matrix_world@rig.pose.bones[mapping['Hips']].head)
  for side in feet:feet[side].append(rig.matrix_world@rig.pose.bones[mapping[side]].head)
 hipspan=[max(p[i]for p in hips)-min(p[i]for p in hips)for i in range(3)]
 feet_summary={side:{'minBoneHeight':min(p.z for p in positions),'maxBoneHeight':max(p.z for p in positions),
   'maxFrameDisplacement':max((b-a).length for a,b in zip(positions,positions[1:])) if len(positions)>1 else 0}
   for side,positions in feet.items()}
 clips.append({'clip':name,'file':str(pathlib.Path(path).relative_to(ROOT)),
  'sha256':hashlib.sha256(pathlib.Path(path).read_bytes()).hexdigest(),'bones':len(signature),'exactNativeBind':same,
  'fps':fps,'frames':[first,last],'seconds':(last-first)/fps,'hipsWorldSpanXYZMeters':hipspan,'footBones':feet_summary})
 print('CHECKED',name,'frames',last-first+1,'hips span',hipspan,flush=True)
result={'passed':True,'character':'qiaofeng','clipCount':len(clips),'allShareExactOwnBind':True,'clips':clips,
 'limitations':['Foot-bone height is not shoe-sole clearance. No low-poly mesh has yet been evaluated by this inventory.',
 'In-place walking feet move relative to the root. Game root velocity and clip stride must be synchronized; this is not independently proof of no sliding.',
 'Removing source Hips XY is performed only during offline bake and keeps source vertical motion, including jumps and falls.'],
 'gameAssetsChanged':False,'sourceFilesChanged':False}
(out/'native-clip-inventory.json').write_text(json.dumps(result,ensure_ascii=False,indent=2));print('NATIVE_CLIP_INVENTORY_PASS',len(clips),flush=True)

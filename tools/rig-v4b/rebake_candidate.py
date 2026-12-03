"""Rebake reviewed weights without rerunning or falsifying five repair rounds."""
import bpy,sys,json,shutil
from pathlib import Path
from mathutils import Matrix
sys.path.insert(0,str(Path(__file__).resolve().parent))
from common import *
from bake_actions import bake_manifest
from build_rig import twist_bake_callback
from guard_walk import add_guard_walk_back

file=WORK/'weighted_detached_final.blend'
if not file.exists():raise RuntimeError('Explicit ownership correction has not been completed')
bpy.ops.wm.open_mainfile(filepath=str(file));assert bpy.app.version[0]==4
rig=bpy.data.objects['Qiaofeng_Game_Deform'];parts=[o for o in bpy.context.scene.objects if o.type=='MESH'and o.get('region')]
rig.animation_data_clear()
for obj in parts:
    obj.hide_render=False;obj.hide_set(False)
    for attr in list(obj.data.color_attributes):obj.data.color_attributes.remove(attr)
twists={'twistBones':[{'bone':'twist_'+kind+'_'+suffix,'source':'mixamorig'+side+source,'axis':[0,1,0],'localCounterTwistFraction':-.5}for side,suffix in [('Left','L'),('Right','R')]for kind,source in [('forearm','ForeArm'),('thigh','UpLeg')]]}
manifest=json.loads((ROOT/'assets/models/source/v4/mixamo/qiaofeng/native-manifest.json').read_text())
motions=bake_manifest(rig,manifest,fps=30,after_pose=twist_bake_callback(twists),virtual_t=True,physics_jump=True)
guard_report=add_guard_walk_back(rig)
write_json(WORK/'animation-bake-report.json',motions)
write_json(QA/'animation-bake-summary.json',{'blender':bpy.app.version_string,'clips':[{k:v for k,v in row.items()if k!='calibration'}for row in motions],'guardWalk':guard_report,'runtimeRetargeting':False})
rig.animation_data.action=None
for track in rig.animation_data.nla_tracks:track.mute=True
for pb in rig.pose.bones:pb.matrix_basis=Matrix.Identity(4)
bpy.context.view_layer.update();render_views('05-final-bind',('front','side','threequarter'));clear_studio();bpy.ops.file.pack_all()
bpy.ops.wm.save_as_mainfile(filepath=str(WORK/'qiaofeng_v4_authoring.blend'))
for track in rig.animation_data.nla_tracks:track.mute=False
select([rig,*parts]);bpy.context.view_layer.objects.active=rig
bpy.ops.export_scene.gltf(filepath=str(WORK/'qiaofeng_v4_raw.glb'),export_format='GLB',use_selection=True,export_animations=True,export_animation_mode='NLA_TRACKS',export_anim_single_armature=True,export_force_sampling=True,export_yup=True,export_extras=False)
metadata=json.loads((WORK/'qiaofeng.metadata.json').read_text());metadata['nativeAnimations']=[r['clip']for r in motions]+['guard_walk_back'];metadata['guardWalkAnimation']='guard_walk_back';metadata['physicsOwnsJumpHeight']=True
metadata['triangles']=sum(triangles(o)for o in parts)
metadata['locomotion']=json.loads((WORK/'gait-locomotion.json').read_text());metadata['locomotion']['walk_fwd']['maxRate']=3.0
metadata['locomotion']['guard_walk_back']={**metadata['locomotion']['walk_back'],'minRate':.1,'maxRate':4.5}
metadata['qa']['ownershipCorrection']='Explicit reviewed anatomy/garment ownership correction, separate from five rejected automatic smoothing rounds; see QA report.'
metadata['qa']['releaseQualified']=False
write_json(WORK/'qiaofeng.metadata.json',metadata)
print('REBAKED_REVIEW_CANDIDATE',flush=True)

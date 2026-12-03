"""Bind, measure, repair, bake and export the Qiao Feng review candidate.
Requires retopologize.py and bake_textures.py outputs from Blender 4.5.
Never edits the original GLB, and never publishes a failed candidate silently.
"""
import bpy,sys,json,hashlib,time
from pathlib import Path
from mathutils import Matrix
sys.path.insert(0,str(Path(__file__).resolve().parent))
from common import *
from build_rig import create_rig,twist_bake_callback
from bake_actions import bake_manifest
from skin_validate import bind_skin,validate_and_repair,render_binding_inspection

bpy.ops.wm.open_mainfile(filepath=str(WORK/'baked_unrigged.blend'))
assert bpy.app.version[0]==4,'The release build must use Blender 4.x as requested'
parts=[o for o in bpy.context.scene.objects if o.type=='MESH' and o.get('region')]
assert parts and 25000<=sum(triangles(o) for o in parts)<=40000,'Retopology triangle budget not met'
reference=bpy.data.objects['RestReference'];reference['rest_source']='models/qiaofeng.glb original A-pose landmarks; old skin removed'
rig,meta,control,secondary,rig_report=create_rig(reference)
for obj in bpy.context.scene.objects:
    if obj.type=='MESH' and obj not in parts:obj.hide_render=True
for obj in parts:obj.hide_render=False;obj.hide_set(False)
write_json(WORK/'rig-report.json',rig_report);write_json(QA/'rig-report.json',rig_report)
binding=bind_skin(parts,rig,secondary,heat_source=bpy.data.objects['CleanSurface']);write_json(WORK/'binding-report.json',binding);write_json(QA/'binding-report.json',binding)
for obj in parts:
    for modifier in obj.modifiers:
        if modifier.type=='ARMATURE':modifier.use_deform_preserve_volume=False
render_binding_inspection(parts,rig,secondary,QA)
validation=validate_and_repair(parts,rig,secondary,QA,max_rounds=5,render=True)
write_json(WORK/'deformation-report.json',validation)
for pb in rig.pose.bones:pb.matrix_basis=Matrix.Identity(4)
for obj in parts:
    for attr in list(obj.data.color_attributes):obj.data.color_attributes.remove(attr)
clear_studio();bpy.ops.wm.save_as_mainfile(filepath=str(WORK/'weighted_validated.blend'))
manifest=json.loads((ROOT/'assets/models/source/v4/mixamo/qiaofeng/native-manifest.json').read_text())
motions=bake_manifest(rig,manifest,fps=30,after_pose=twist_bake_callback(secondary),virtual_t=True)
write_json(WORK/'animation-bake-report.json',motions);write_json(QA/'animation-bake-summary.json',{'blender':bpy.app.version_string,'clips':[{k:v for k,v in row.items() if k!='calibration'}for row in motions],'runtimeRetargeting':False})
rig.animation_data.action=None
for track in rig.animation_data.nla_tracks:track.mute=True
for pb in rig.pose.bones:pb.matrix_basis=Matrix.Identity(4)
bpy.context.view_layer.update();render_views('05-final-bind',('front','side','threequarter'))
clear_studio();bpy.ops.file.pack_all();bpy.ops.wm.save_as_mainfile(filepath=str(WORK/'qiaofeng_v4_authoring.blend'))
for track in rig.animation_data.nla_tracks:track.mute=False
select([rig,*parts]);bpy.context.view_layer.objects.active=rig
raw=WORK/'qiaofeng_v4_raw.glb'
bpy.ops.export_scene.gltf(filepath=str(raw),export_format='GLB',use_selection=True,export_animations=True,export_animation_mode='NLA_TRACKS',export_anim_single_armature=True,export_force_sampling=True,export_yup=True,export_extras=False)
runtime_chains=[]
for chain in secondary['chains']:
    runtime_chains.append({'id':chain['id'],'bones':[{'name':bone['bone'],'tip':[0,bone['length'],0],'stiffness':bone['stiffness'],'damping':bone['damping'],'radius':bone['radius'],'maxAngleDeg':25 if chain['kind']=='robe' else 20}for bone in chain['bones']]})
runtime_secondary={'version':1,'enabled':True,'auxiliaryBones':[b['bone']for c in secondary['chains']for b in c['bones']],'chains':runtime_chains,'colliders':[{'id':c['id'],'startBone':c['from'],'endBone':c['to'],'radius':c['radius'],'padding':.005}for c in secondary['colliders']],'gravity':[0,-.25,0],'fixedStep':1/90,'maxSubsteps':4}
source=ROOT/'models/qiaofeng.glb'
metadata={'id':'qiaofeng','name':'乔峰','version':'20261203-v4b','height':1.75,'triangles':sum(triangles(o)for o in parts),'nativeAnimations':[r['clip']for r in motions],'runtimeRetargeting':False,'source':{'url':'models/qiaofeng.glb','sha256':hashlib.sha256(source.read_bytes()).hexdigest(),'originalUnmodified':True},'authoring':{'blender':bpy.app.version_string,'remesher':'QuadriFlow + Shrinkwrap','rig':'Rigify fitted A-pose -> explicit Mixamo-compatible export deform rig','motionBake':'offline virtual-T calibration, source bind-delta once, own-keyframe export','maxInfluences':4,'quantization':False},'secondaryMotion':runtime_secondary,'qa':{'automaticRepairRounds':len(validation['rounds']),'edgeStretchCheckPassed':validation['edgeStretchCheckPassed'],'manualAttentionCount':len(validation['manualAttention']),'physicalIPhoneTested':False},'locomotion':{'walk_fwd':.862,'walk_back':1.3,'strafe':1.5,'strafe_r':1.5,'run':3}}
write_json(WORK/'qiaofeng.metadata.json',metadata)
print('QIAO_REVIEW_CANDIDATE_EXPORTED',raw,'manual attention rows:',len(validation['manualAttention']),flush=True)

"""Blender validator for native own-character FBX; exits nonzero on missing finger bones."""
import bpy,pathlib,sys,json
args=sys.argv[sys.argv.index('--')+1:];source=pathlib.Path(args[0]);report=pathlib.Path(args[1])
bpy.ops.wm.read_factory_settings(use_empty=True);bpy.ops.import_scene.fbx(filepath=str(source),automatic_bone_orientation=False)
rigs=[o for o in bpy.data.objects if o.type=='ARMATURE'];errors=[]
if len(rigs)!=1:errors.append('Expected exactly one armature')
names={b.name.split(':')[-1] for r in rigs for b in r.data.bones}
required={'Hips','Spine','Spine1','Spine2','Head'}|{side+suffix for side in ['Left','Right'] for suffix in ['Arm','ForeArm','Hand','UpLeg','Leg','Foot']}|{side+'Hand'+finger+str(i) for side in ['Left','Right'] for finger in ['Thumb','Index','Middle','Ring','Pinky'] for i in [1,2,3]}
missing=sorted(required-names)
if missing:errors.append('Missing required anatomy bones')
meshes=[o for o in bpy.data.objects if o.type=='MESH'];triangles=sum(len(p.vertices)-2 for o in meshes for p in o.data.polygons)
if triangles>80000:errors.append('Over 80000 triangles')
if not meshes:errors.append('No mesh')
if any(not any(m.type=='ARMATURE' for m in o.modifiers) for o in meshes):errors.append('Unskinned character mesh')
result={'file':source.name,'passed':not errors,'errors':errors,'boneCount':sum(len(o.data.bones)for o in rigs),'missingBones':missing,'triangles':triangles,'actions':[a.name for a in bpy.data.actions]}
report.parent.mkdir(parents=True,exist_ok=True);report.write_text(json.dumps(result,indent=2));print(json.dumps(result),flush=True)
if errors:raise SystemExit(2)

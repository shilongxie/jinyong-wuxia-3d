"""Blender 5.x offline pipeline: licensed Mixamo FBX -> shared GLBs + per-model bakes.
Run: Blender --background --python tools/build_shared_animations.py -- --project DIR
Raw FBX stays under gitignored assets/models/source/mixamo. Does not edit weights.
"""
import bpy,json,math,re,pathlib,argparse,sys,hashlib
from mathutils import Vector,Quaternion,Matrix
args=argparse.ArgumentParser();args.add_argument('--project',required=True);args.add_argument('--models',default=None);args.add_argument('--sources-only',action='store_true');a=args.parse_args(sys.argv[sys.argv.index('--')+1:])
ROOT=pathlib.Path(a.project);a.models=a.models or str(ROOT/'tools/animation-models.json');RAW=ROOT/'assets/models/source/mixamo';OUT=ROOT/'assets/anim';OUT.mkdir(exist_ok=True,parents=True)
SPECS=json.load(open(ROOT/'tools/animation-sources.json'));UP=Vector((0,0,1));FPS=30
MAJOR=['hips','spine','spine1','spine2','neck','head']+[s+n for s in ['left','right'] for n in ['shoulder','arm','forearm','hand','upleg','leg','foot','toebase']]
MAJOR += [s+'hand'+f+str(i) for s in ['left','right'] for f in ['thumb','index','middle','ring','pinky'] for i in range(1,4)]
ALIASES={'pelvis':'hips','spine01':'spine','spine02':'spine1','spine03':'spine2','neck01':'neck','necktwist01':'neck','lclavicle':'leftshoulder','rclavicle':'rightshoulder','lupperarm':'leftarm','rupperarm':'rightarm','lforearm':'leftforearm','rforearm':'rightforearm','lhand':'lefthand','rhand':'righthand','lthigh':'leftupleg','rthigh':'rightupleg','lcalf':'leftleg','rcalf':'rightleg','lfoot':'leftfoot','rfoot':'rightfoot'}
for side,prefix in [('left','l'),('right','r')]:
 for finger in ['thumb','index','middle','ring','pinky']:
  for i in range(1,4):ALIASES[prefix+('mid' if finger=='middle' else finger)+str(i)]=side+'hand'+finger+str(i)
NEXT={'hips':'spine','spine':'spine1','spine1':'spine2','spine2':'neck','neck':'head'}
for side in ['left','right']:
 for k,n in [('shoulder','arm'),('arm','forearm'),('forearm','hand'),('hand','handmiddle1'),('upleg','leg'),('leg','foot'),('foot','toebase')]:NEXT[side+k]=side+n

for side in ['left','right']:
 for finger in ['thumb','index','middle','ring','pinky']:
  for i in range(1,4):NEXT[side+'hand'+finger+str(i)]=side+'hand'+finger+str(i+1)

def key(name):
 k=re.sub(r'[\s:._\-]','',re.sub(r'mixamorig\d*[:_]?','',name.lower()));return ALIASES.get(k,k)
def reset():
 bpy.ops.wm.read_factory_settings(use_empty=True);bpy.context.scene.render.fps=FPS

def bones(arm):
 b={key(x.name):x for x in arm.data.bones};
 if any(x.name.lower()=='waist' for x in arm.data.bones):
  for x in arm.data.bones:
   n=x.name.lower()
   if n=='waist':b['spine']=x
   if n=='spine01':b['spine1']=x
   if n=='spine02':b['spine2']=x
 return b

def reference(arm):
 b=bones(arm);rest={k:arm.matrix_world@v.matrix_local for k,v in b.items()};pos=lambda k:rest[k].translation.copy()
 x=pos('leftupleg')-pos('rightupleg');x.z=0;x.normalize();forward=x.cross(UP).normalized();space=Matrix((x,UP,forward)).transposed().to_quaternion();canon={}
 for k in MAJOR:
  if k not in rest:continue
  q=rest[k].to_quaternion();want=None
  if k in ['hips','spine','spine1','spine2','neck']:want=UP.copy()
  if any(n in k for n in ['shoulder','arm']) or k.endswith('hand'):want=x*(1 if k.startswith('left') else -1)
  if 'hand' in k and not k.endswith('hand') and 'thumb' not in k:want=x*(1 if k.startswith('left') else -1)
  if k.endswith('upleg') or k in ['leftleg','rightleg']:want=-UP
  nxt=NEXT.get(k)
  if want is not None and nxt in rest:
   direction=pos(nxt)-pos(k)
   if direction.length>.00001:q=direction.normalized().rotation_difference(want.normalized())@q
  canon[k]=space.inverted()@q
 return {'arm':arm,'bones':b,'rest':rest,'space':space,'canon':canon,'height':pos('head').z-min(pos('leftfoot').z,pos('rightfoot').z)}

def assign(arm,action):
 arm.animation_data_create();arm.animation_data.action=action
 if len(action.slots):arm.animation_data.action_slot=action.slots[0]
def dummy(arm):
 mesh=bpy.data.meshes.new('AnimationReference');mesh.from_pydata([(0,0,0),(.0001,0,0),(0,.0001,0)],[],[(0,1,2)]);o=bpy.data.objects.new('AnimationReference',mesh);bpy.context.collection.objects.link(o);o.parent=arm;vg=o.vertex_groups.new(name=next(b.name for b in arm.data.bones if key(b.name)=='hips'));vg.add([0,1,2],1,'REPLACE');mod=o.modifiers.new('Rig','ARMATURE');mod.object=arm

def export(path):
 bpy.ops.export_scene.gltf(filepath=str(path),export_format='GLB',export_animations=True,export_animation_mode='ACTIONS',export_force_sampling=True,export_rest_position_armature=True,export_anim_single_armature=True)

missing=[str(RAW/s['file']) for s in SPECS.values() if not (RAW/s['file']).exists()]
if missing:raise RuntimeError('Missing licensed source FBX: '+', '.join(sorted(set(missing))))
reset();ref_arm=None;motion={};record={}
for name,spec in SPECS.items():
 before=set(bpy.data.objects);bpy.ops.import_scene.fbx(filepath=str(RAW/spec['file']),automatic_bone_orientation=False)
 imported=set(bpy.data.objects)-before;arm=next(o for o in imported if o.type=='ARMATURE');action=arm.animation_data.action;action.name=name;action.use_fake_user=True
 if ref_arm is None:ref_arm=arm;source_ref=reference(arm)
 else:
  for o in imported:bpy.data.objects.remove(o,do_unlink=True)
 assign(ref_arm,action)
 for p in ref_arm.pose.bones:p.matrix_basis.identity()
 start,end=map(int,action.frame_range);samples=[];hips=source_ref['bones']['hips'];rest_hip=source_ref['rest']['hips'];inv=rest_hip.to_3x3().inverted()
 # All roots stay in place in world X/Y. The authored vertical hips motion survives.
 for f in range(start,end+1):
  bpy.context.scene.frame_set(f);pb=ref_arm.pose.bones[hips.name];delta=(ref_arm.matrix_world@pb.matrix).translation-rest_hip.translation;pb.location=inv@(UP*delta.z);pb.keyframe_insert('location',frame=f,group=hips.name)
  bpy.context.view_layer.update();samples.append({'q':{k:list((ref_arm.matrix_world@ref_arm.pose.bones[b.name].matrix).to_quaternion()) for k,b in source_ref['bones'].items() if k in MAJOR},'hip':delta.z})
 motion[name]={'frames':samples,'duration':(end-start)/FPS};record[name]={'source':spec['file'],'sha256':hashlib.sha256((RAW/spec['file']).read_bytes()).hexdigest(),'frames':[start,end],'fps':FPS,'loop':spec['loop']}
 print('SOURCE',name,len(samples),flush=True)
for o in list(bpy.data.objects):
 if o.type=='MESH':bpy.data.objects.remove(o,do_unlink=True)
dummy(ref_arm);ref_arm.animation_data.action=None
# A common canonical skeleton is shared; no source character meshes/textures ship.
export(RAW/'shared_all.glb')
cache={'space':list(source_ref['space']),'canon':{k:list(q) for k,q in source_ref['canon'].items()},'height':source_ref['height'],'motions':motion}
json.dump(cache,open(RAW/'sample-cache.json','w'));json.dump(record,open(OUT/'sources.json','w'),indent=2)
if a.sources_only:sys.exit(0)
models=json.load(open(a.models));stage=ROOT/'assets/models/source/v3-baked';stage.mkdir(exist_ok=True,parents=True)
for model in models:
 reset();bpy.ops.import_scene.gltf(filepath=str(ROOT/model['url']));arm=next((o for o in bpy.data.objects if o.type=='ARMATURE'),None)
 if arm is None:raise RuntimeError(model['id']+' has no skin armature')
 for o in bpy.data.objects:
  if o.animation_data:o.animation_data_clear()
 for action in list(bpy.data.actions):bpy.data.actions.remove(action)
 for pb in arm.pose.bones:pb.matrix_basis.identity()
 target=reference(arm);by_name={b.name:k for k,b in target['bones'].items()};ordered=sorted(arm.data.bones,key=lambda b:len(b.parent_recursive))
 for name,m in motion.items():
  if name.startswith('ult_pose_') and name!='ult_pose_'+model['id']:continue
  action=bpy.data.actions.new(name);action.use_fake_user=True;assign(arm,action)
  for i,sample in enumerate(m['frames']):
   frame=i+1;world={}
   for bone in ordered:
    pb=arm.pose.bones[bone.name];k=by_name.get(bone.name);parent_world=world[bone.parent.name] if bone.parent else arm.matrix_world.to_quaternion();local_rest=(bone.parent.matrix_local.inverted()@bone.matrix_local if bone.parent else bone.matrix_local).to_quaternion()
    if k in sample['q'] and k in target['canon']:
     desired=target['space']@source_ref['space'].inverted()@Quaternion(sample['q'][k])@source_ref['canon'][k].inverted()@target['canon'][k]
    else:desired=parent_world@local_rest
    pb.rotation_mode='QUATERNION';pb.rotation_quaternion=local_rest.inverted()@parent_world.inverted()@desired;pb.location=(0,0,0);pb.scale=(1,1,1);world[bone.name]=desired
    pb.keyframe_insert('rotation_quaternion',frame=frame,group=bone.name)
   hip=target['bones']['hips'];hp=arm.pose.bones[hip.name];delta=UP*(sample['hip']*target['height']/source_ref['height']);hp.location=target['rest']['hips'].to_3x3().inverted()@delta;hp.keyframe_insert('location',frame=frame,group=hip.name)
  print('BAKE',model['id'],name,len(m['frames']),flush=True)
 arm.animation_data.action=None
 for p in arm.pose.bones:p.matrix_basis.identity()
 export(stage/(model['id']+'.glb'));print('MODEL_DONE',model['id'],flush=True)
print('ALL_DONE',len(models),flush=True)

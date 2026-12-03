"""Inspect untouched Tripo download copies; no v3 geometry/actions are used."""
import bpy,sys,json,pathlib,math,struct,bmesh
from mathutils import Vector,Matrix
ROOT=pathlib.Path(sys.argv[sys.argv.index('--')+1]);report={}
for id,spec in json.load(open(ROOT/'tools/rig-v4/sources.json')).items():
 bpy.ops.wm.read_factory_settings(use_empty=True);raw=(ROOT/spec['file']).read_bytes();source=json.loads(raw[20:20+struct.unpack_from('<I',raw,12)[0]]);mesh_names={m['name'] for m in source['meshes']};bpy.ops.import_scene.gltf(filepath=str(ROOT/spec['file']))
 arms=[o for o in bpy.data.objects if o.type=='ARMATURE']
 for a in arms:a.data.pose_position='REST';a.animation_data_clear()
 bpy.context.view_layer.update();bones={b.name.lower().replace('mixamorig:','').replace('mixamorig',''):a.matrix_world@b.matrix_local for a in arms for b in a.data.bones}
 left=bones['leftupleg'].translation-bones['rightupleg'].translation;left.z=0;angle=-math.atan2(left.y,left.x);rot=Matrix.Rotation(angle,4,'Z');meshes=[];originals=list(bpy.data.objects);dg=bpy.context.evaluated_depsgraph_get()
 for o in list(bpy.data.objects):
  if o.type!='MESH' or o.data.name not in mesh_names:continue
  g=bpy.data.meshes.new_from_object(o.evaluated_get(dg),preserve_all_data_layers=True,depsgraph=dg);g.transform(rot@o.matrix_world);n=bpy.data.objects.new(id+'_surface',g);meshes.append(n)
 for o in originals:bpy.data.objects.remove(o,do_unlink=True)
 for o in meshes:bpy.context.collection.objects.link(o)
 verts=[v.co for o in meshes for v in o.data.vertices];lo=min(v.z for v in verts);hi=max(v.z for v in verts);scale=1.75/(hi-lo);center=Vector(((min(v.x for v in verts)+max(v.x for v in verts))/2,(min(v.y for v in verts)+max(v.y for v in verts))/2,lo));components=[]
 for o in meshes:
  for v in o.data.vertices:v.co=(v.co-center)*scale
  g=o.data;bm=bmesh.new();bm.from_mesh(g);bmesh.ops.remove_doubles(bm,verts=list(bm.verts),dist=.000002);bm.to_mesh(g);bm.free();parent=list(range(len(g.vertices)))
  def find(x):
   while parent[x]!=x:parent[x]=parent[parent[x]];x=parent[x]
   return x
  for e in g.edges:
   a,b=map(find,e.vertices);parent[b]=a
  groups={}
  for v in g.vertices:groups.setdefault(find(v.index),[]).append(v.index)
  for indexes in groups.values():
   if len(indexes)<20:continue
   vv=[g.vertices[i].co for i in indexes];components.append({'vertices':len(indexes),'firstVertex':indexes[0],'min':[min(v[k] for v in vv)for k in range(3)],'max':[max(v[k]for v in vv)for k in range(3)]})
 report[id]={'source':spec,'removedArmatures':len(arms),'sourceAnimations':len(bpy.data.actions),'triangles':sum(len(p.vertices)-2 for o in meshes for p in o.data.polygons),'components':sorted(components,key=lambda x:-x['vertices']),'normalization':{'sourceHeight':hi-lo,'scale':scale,'rotationZ':angle},'textures':[{'name':i.name,'size':list(i.size)}for i in bpy.data.images if i.size[0]]}
 # Saved inspection mesh has original material/UVs, without any skin or actions.
 bpy.ops.wm.save_as_mainfile(filepath=str(ROOT/'assets/models/source/v4'/ (id+'_inspection.blend')))
 sc=bpy.context.scene;sc.render.engine='CYCLES';sc.cycles.device='CPU';sc.cycles.samples=8;sc.render.resolution_x=sc.render.resolution_y=640;sc.render.resolution_percentage=100;sc.world=bpy.data.worlds.new('Studio');sc.world.color=(.2,.2,.2)
 for pos,power,size in [((3,-4,5),600,4),((-3,-1,3),350,3),((0,3,4),600,3)]:
  d=bpy.data.lights.new('Softbox','AREA');d.energy=power;d.shape='DISK';d.size=size;o=bpy.data.objects.new('Softbox',d);sc.collection.objects.link(o);o.location=pos;o.rotation_euler=(Vector((0,0,1))-o.location).to_track_quat('-Z','Y').to_euler()
 camera=bpy.data.objects.new('Camera',bpy.data.cameras.new('Camera'));sc.collection.objects.link(camera);sc.camera=camera;camera.data.type='ORTHO';camera.data.ortho_scale=2.15
 for label,pos in [('front',(0,-4,.95)),('side',(4,0,.95))]:
  camera.location=pos;camera.rotation_euler=(Vector((0,0,.88))-camera.location).to_track_quat('-Z','Y').to_euler();sc.render.filepath=str(ROOT/'qa/rig/source'/ (id+'-'+label+'.png'));bpy.ops.render.render(write_still=True)
 print('INSPECTED',id,flush=True)
json.dump(report,open(ROOT/'qa/rig/source/report.json','w'),indent=2)

"""Prepare a newly generated weapon-free static GLB for native Mixamo auto-rigging.
Usage: blender -b --python prepare_static_upload.py -- input.glb output.fbx output.blend
Preserves source; strips old animation/skin without evaluating faulty deformation.
"""
import bpy,sys,pathlib,json,struct
from mathutils import Vector
args=sys.argv[sys.argv.index('--')+1:];source=pathlib.Path(args[0]).resolve();fbx=pathlib.Path(args[1]).resolve();blend=pathlib.Path(args[2]).resolve();fbx.parent.mkdir(exist_ok=True,parents=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
raw=source.read_bytes();spec=json.loads(raw[20:20+struct.unpack_from('<I',raw,12)[0]]);names={m.get('name') for m in spec.get('meshes',[]) if m.get('name')}
bpy.ops.import_scene.gltf(filepath=str(source));originals=list(bpy.context.scene.objects);meshes=[]
for o in originals:
 if o.type!='MESH' or (names and o.data.name not in names):continue
 if not o.data.vertices:continue
 mesh=o.data.copy();mesh.transform(o.matrix_world);n=bpy.data.objects.new('character_surface',mesh);meshes.append(n)
assert meshes,'GLB has no usable mesh'
for o in originals:bpy.data.objects.remove(o,do_unlink=True)
for a in list(bpy.data.actions):bpy.data.actions.remove(a)
for o in meshes:bpy.context.collection.objects.link(o);o.vertex_groups.clear()
vertices=[v.co for o in meshes for v in o.data.vertices];lo=min(v.z for v in vertices);height=max(v.z for v in vertices)-lo;assert height>0.01
center=Vector(((min(v.x for v in vertices)+max(v.x for v in vertices))/2,(min(v.y for v in vertices)+max(v.y for v in vertices))/2,lo))
for o in meshes:
 for v in o.data.vertices:v.co=(v.co-center)*(1.75/height)
 bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.context.view_layer.objects.active=o
 # Keep all deformation-friendly topology; only explicitly simplify if above game budget.
 tris=sum(len(p.vertices)-2 for p in o.data.polygons)
 if tris>78000:
  mod=o.modifiers.new('Game triangle budget','DECIMATE');mod.ratio=78000/tris;bpy.ops.object.modifier_apply(modifier=mod.name)
tex=fbx.parent/(fbx.stem+'_textures');tex.mkdir(exist_ok=True,parents=True)
for i,img in enumerate(bpy.data.images):
 if img.source=='FILE' and img.size[0]:img.filepath_raw=str(tex/f'{i}.png');img.file_format='PNG';img.save()
bpy.ops.object.select_all(action='DESELECT')
for o in meshes:o.select_set(True)
bpy.context.view_layer.objects.active=meshes[0]
bpy.ops.wm.save_as_mainfile(filepath=str(blend))
bpy.ops.export_scene.fbx(filepath=str(fbx),use_selection=True,object_types={'MESH'},bake_anim=False,path_mode='COPY',embed_textures=True,axis_forward='-Z',axis_up='Y',mesh_smooth_type='FACE')
print('STATIC_UPLOAD_READY',str(fbx),sum(len(p.vertices)-2 for o in meshes for p in o.data.polygons),flush=True)

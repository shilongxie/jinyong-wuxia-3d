"""Export normalized inspection Blender meshes as static gallery copies.
Original Blend/GLB/FBX files are read only. No skeleton, animation or weapon socket
is invented. Usage: blender -b --python export_gallery.py -- root-directory
"""
import bpy,sys,pathlib,json
from mathutils import Vector
root=pathlib.Path(sys.argv[sys.argv.index('--')+1]).resolve()
ids=['duanyu','duanyanqing','liqiushui','daiqisi','jinlun','golden_warrior','hooded_knight']
out=root/'assets/models/source/v4/gallery-export';out.mkdir(parents=True,exist_ok=True)
for id in ids:
 source=root/'assets/models/source/v4'/(id+'_regenerated.blend')
 bpy.ops.wm.open_mainfile(filepath=str(source))
 meshes=[o for o in bpy.context.scene.objects if o.type=='MESH']
 assert meshes and not any(o.type=='ARMATURE' for o in bpy.context.scene.objects),id+' must be a static mesh'
 assert not bpy.data.actions,id+' must not have animations'
 for o in meshes:
  assert not any(m.type=='ARMATURE' for m in o.modifiers),id+' must not have skin modifiers'
  o.animation_data_clear()
 points=[o.matrix_world@v.co for o in meshes for v in o.data.vertices]
 h=max(p.z for p in points)-min(p.z for p in points)
 assert abs(h-1.75)<.005,(id,h)
 triangles=sum(len(p.vertices)-2 for o in meshes for p in o.data.polygons)
 assert 0<triangles<=80000,(id,triangles)
 bpy.ops.object.select_all(action='DESELECT')
 for o in meshes:o.select_set(True)
 bpy.context.view_layer.objects.active=meshes[0]
 dest=out/(id+'.glb')
 bpy.ops.export_scene.gltf(filepath=str(dest),export_format='GLB',use_selection=True,export_animations=False,export_skins=False,export_yup=True)
 print('GALLERY_STATIC_EXPORT',json.dumps({'id':id,'triangles':triangles,'height':h,'file':dest.name}),flush=True)

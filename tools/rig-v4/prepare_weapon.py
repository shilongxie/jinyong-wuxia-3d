"""Author a fixed weapon coordinate frame offline; no runtime palm/vertex guessing.
The jian reference has its grip midpoint 14% up from the pommel, blade along +Z
in Blender (+Y in GLB). Final socket offsets must still be calibrated in preview.
"""
import bpy,pathlib
from mathutils import Vector
ROOT=pathlib.Path(__file__).resolve().parents[2];src=ROOT/'assets/models/source/v4/regenerated/limochou_jian_20261202.glb';out=ROOT/'assets/models/source/v4'
bpy.ops.wm.read_factory_settings(use_empty=True);bpy.ops.import_scene.gltf(filepath=str(src));meshes=[o for o in bpy.context.scene.objects if o.type=='MESH' and len(o.data.vertices)>100]
assert len(meshes)==1 and not any(o.type=='ARMATURE' for o in bpy.context.scene.objects)
o=meshes[0];o.data.transform(o.matrix_world);o.matrix_world.identity();vertices=[v.co for v in o.data.vertices];lo=Vector([min(v[i] for v in vertices)for i in range(3)]);hi=Vector([max(v[i] for v in vertices)for i in range(3)]);h=hi.z-lo.z
pivot=Vector(((lo.x+hi.x)/2,(lo.y+hi.y)/2,lo.z+h*.14))
for v in o.data.vertices:
 v.co=(v.co-pivot)/h
 # The generated single-view reconstruction was overly deep. Author physical
 # thickness offline: ~7mm blade, 3cm grip, 4cm guard; preserve its front silhouette.
 z=v.co.z
 if z>.20:depth=.045
 elif z>.14:depth=.25+(.045-.25)*((z-.14)/.06)
 elif z>.10:depth=.20+(.25-.20)*((z-.10)/.04)
 else:depth=.20
 v.co.y*=depth
 if z>.78:v.co.y*=max(.1,(.86-z)/.08)
o.data.update()
for other in list(bpy.context.scene.objects):
 if other!=o:bpy.data.objects.remove(other,do_unlink=True)
o.name='limochou_jian';bpy.ops.wm.save_as_mainfile(filepath=str(out/'limochou_jian_authored.blend'));o.select_set(True);bpy.context.view_layer.objects.active=o
bpy.ops.export_scene.gltf(filepath=str(out/'limochou_jian_authored.glb'),use_selection=True,export_animations=False)
print('AUTHORED_WEAPON',list(lo),list(hi),flush=True)

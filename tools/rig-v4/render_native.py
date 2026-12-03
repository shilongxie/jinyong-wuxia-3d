"""Render untouched native FBX animation for diagnosis, without retargeting."""
import bpy,pathlib,sys
from mathutils import Vector
ROOT=pathlib.Path(__file__).resolve().parents[2];args=sys.argv[sys.argv.index('--')+1:];file=pathlib.Path(args[0]);out=pathlib.Path(args[1]);out.mkdir(parents=True,exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True);bpy.ops.import_scene.fbx(filepath=str(file),automatic_bone_orientation=False)
s=bpy.context.scene;s.frame_set(30);bpy.context.view_layer.update();meshes=[o for o in s.objects if o.type=='MESH'];pts=[o.matrix_world@Vector(c) for o in meshes for c in o.bound_box];lo=Vector(tuple(min(p[k] for p in pts)for k in range(3)));hi=Vector(tuple(max(p[k]for p in pts)for k in range(3)));center=(lo+hi)/2;h=hi.z-lo.z
s.render.engine='CYCLES';s.cycles.samples=12;s.render.resolution_x=640;s.render.resolution_y=800;s.render.resolution_percentage=100;s.world=bpy.data.worlds.new('Studio');s.world.color=(.2,.2,.2)
for pos in [(2,-3,4),(-3,-1,2),(0,3,3)]:
 d=bpy.data.lights.new('Softbox','AREA');d.energy=450*h*h;d.size=3*h;o=bpy.data.objects.new('Softbox',d);s.collection.objects.link(o);o.location=center+Vector(pos)*h;o.rotation_euler=(center-o.location).to_track_quat('-Z','Y').to_euler()
c=bpy.data.objects.new('Camera',bpy.data.cameras.new('Camera'));s.collection.objects.link(c);s.camera=c;c.data.type='ORTHO';c.data.ortho_scale=h*1.3
for name,offset in [('front',(0,-4,.0)),('side',(4,0,.0))]:
 c.location=center+Vector(offset)*h;c.rotation_euler=(center-c.location).to_track_quat('-Z','Y').to_euler();s.render.filepath=str(out/(name+'.png'));bpy.ops.render.render(write_still=True)

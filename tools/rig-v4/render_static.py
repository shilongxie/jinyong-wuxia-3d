"""Render source anatomy without animations for front, side and back review."""
import bpy,sys,pathlib
from mathutils import Vector
args=sys.argv[sys.argv.index('--')+1:];source=pathlib.Path(args[0]).resolve();out=pathlib.Path(args[1]).resolve();out.parent.mkdir(exist_ok=True,parents=True)
bpy.ops.wm.open_mainfile(filepath=str(source));s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.samples=12;s.render.resolution_x=900;s.render.resolution_y=900;s.render.resolution_percentage=100;s.world=bpy.data.worlds.new('Studio');s.world.color=(.25,.25,.25)
for pos in [(3,-4,5),(-3,-1,3),(0,4,3)]:
 d=bpy.data.lights.new('Softbox','AREA');d.energy=450;d.size=4;l=bpy.data.objects.new('Softbox',d);s.collection.objects.link(l);l.location=pos;l.rotation_euler=(Vector((0,0,1))-l.location).to_track_quat('-Z','Y').to_euler()
c=bpy.data.objects.new('Camera',bpy.data.cameras.new('Camera'));s.collection.objects.link(c);s.camera=c;c.data.type='ORTHO';c.data.ortho_scale=2.2
for label,pos in [('front',(0,-4,.95)),('side',(4,0,.95)),('back',(0,4,.95))]:
 c.location=pos;c.rotation_euler=(Vector((0,0,.88))-c.location).to_track_quat('-Z','Y').to_euler();s.render.filepath=str(out.with_name(out.name+'-'+label+'.png'));bpy.ops.render.render(write_still=True)

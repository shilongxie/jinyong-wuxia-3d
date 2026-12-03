"""Bake a T-pose from fresh own-character Mixamo skin; strip all rigs/actions for re-upload.
This is offline preparation of the original source geometry, never runtime retargeting.
"""
import bpy,pathlib,math
from mathutils import Vector,Matrix
ROOT=pathlib.Path(__file__).resolve().parents[2];out=ROOT/'assets/models/source/v4'
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.fbx(filepath=str(out/'mixamo/qiaofeng/second_idle_with_skin.fbx'),automatic_bone_orientation=False)
rig=next(o for o in bpy.data.objects if o.type=='ARMATURE');rig.animation_data_clear()
for pb in rig.pose.bones:pb.matrix_basis=Matrix.Identity(4)
bpy.context.view_layer.update()
def bone(n):return next(b for b in rig.pose.bones if b.name.split(':')[-1]==n)
left=rig.matrix_world@(bone('LeftUpLeg').head-bone('RightUpLeg').head);left.z=0;left.normalize()
def aim(pb,target_world):
 bpy.context.view_layer.update();m=pb.matrix.copy();head=m.translation.copy();direction=pb.tail-pb.head
 target=rig.matrix_world.to_3x3().inverted()@target_world
 q=direction.normalized().rotation_difference(target.normalized())
 pb.matrix=Matrix.Translation(head)@q.to_matrix().to_4x4()@Matrix.Translation(-head)@m
 bpy.context.view_layer.update()
for side,sign in [('Left',1),('Right',-1)]:
 for suffix in ['Arm','ForeArm','Hand']:aim(bone(side+suffix),left*sign)
angle=-math.atan2(left.y,left.x);rot=Matrix.Rotation(angle,4,'Z');dg=bpy.context.evaluated_depsgraph_get();originals=list(bpy.data.objects);meshes=[]
for o in originals:
 if o.type!='MESH':continue
 g=bpy.data.meshes.new_from_object(o.evaluated_get(dg),preserve_all_data_layers=True,depsgraph=dg);g.transform(rot@o.matrix_world);meshes.append(bpy.data.objects.new('qiaofeng_surface',g))
for o in originals:bpy.data.objects.remove(o,do_unlink=True)
for o in meshes:bpy.context.collection.objects.link(o);o.vertex_groups.clear();o.animation_data_clear()
vv=[v.co for o in meshes for v in o.data.vertices];lo=min(v.z for v in vv);height=max(v.z for v in vv)-lo;center=Vector(((max(v.x for v in vv)+min(v.x for v in vv))/2,(max(v.y for v in vv)+min(v.y for v in vv))/2,lo))
for o in meshes:
 for v in o.data.vertices:v.co=(v.co-center)*(1.75/height)
bpy.ops.wm.save_as_mainfile(filepath=str(out/'qiaofeng_tpose.blend'))
tex=out/'upload/qiaofeng_tpose_textures';tex.mkdir(parents=True,exist_ok=True)
for i,img in enumerate(bpy.data.images):
 if img.source=='FILE' and img.size[0]:img.filepath_raw=str(tex/f'{i}.png');img.file_format='PNG';img.save()
bpy.ops.object.select_all(action='DESELECT')
for o in meshes:o.select_set(True)
bpy.context.view_layer.objects.active=meshes[0]
bpy.ops.export_scene.fbx(filepath=str(out/'upload/qiaofeng_tpose.fbx'),use_selection=True,object_types={'MESH'},bake_anim=False,add_leaf_bones=False,path_mode='COPY',embed_textures=True,axis_forward='-Z',axis_up='Y')
s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.samples=8;s.render.resolution_x=1000;s.render.resolution_y=700;s.render.resolution_percentage=100;s.world=bpy.data.worlds.new('Studio');s.world.color=(.25,.25,.25)
for pos in [(3,-4,5),(-3,-1,3)]:
 d=bpy.data.lights.new('Softbox','AREA');d.energy=500;d.size=4;o=bpy.data.objects.new('Softbox',d);s.collection.objects.link(o);o.location=pos;o.rotation_euler=(Vector((0,0,1))-o.location).to_track_quat('-Z','Y').to_euler()
c=bpy.data.objects.new('Camera',bpy.data.cameras.new('Camera'));s.collection.objects.link(c);s.camera=c;c.data.type='ORTHO';c.data.ortho_scale=2.9;c.location=(0,-4,.95);c.rotation_euler=(Vector((0,0,.88))-c.location).to_track_quat('-Z','Y').to_euler();s.render.filepath=str(ROOT/'qa/rig/source/qiaofeng-tpose.png');bpy.ops.render.render(write_still=True)
print('TPOSE_UPLOAD_READY',flush=True)

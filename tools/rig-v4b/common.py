"""Shared, deterministic Blender inspection helpers for the Qiao Feng sample."""
from pathlib import Path
import bpy, math, json
from mathutils import Vector

ROOT=Path(__file__).resolve().parents[2]
WORK=ROOT/'assets/models/source/v4b/qiaofeng'
QA=ROOT/'qa/rig/v4b/qiaofeng'
WORK.mkdir(parents=True,exist_ok=True);QA.mkdir(parents=True,exist_ok=True)

def select(objects):
    if bpy.context.object and bpy.context.object.mode!='OBJECT':bpy.ops.object.mode_set(mode='OBJECT')
    bpy.ops.object.select_all(action='DESELECT')
    for obj in objects:obj.hide_set(False);obj.select_set(True)
    if objects:bpy.context.view_layer.objects.active=objects[0]

def triangles(obj):return sum(len(p.vertices)-2 for p in obj.data.polygons)

def write_json(path,data):
    path=Path(path);path.parent.mkdir(parents=True,exist_ok=True)
    path.write_text(json.dumps(data,ensure_ascii=False,indent=2))

def studio(width=720,height=900):
    scene=bpy.context.scene
    for o in list(scene.objects):
        if o.type in {'CAMERA','LIGHT'} or o.get('qa_studio'):bpy.data.objects.remove(o,do_unlink=True)
    scene.render.engine='CYCLES';scene.cycles.samples=12;scene.cycles.use_denoising=True
    scene.render.resolution_x=width;scene.render.resolution_y=height;scene.render.resolution_percentage=100
    scene.render.image_settings.file_format='PNG';scene.render.film_transparent=False
    scene.view_settings.view_transform='AgX';scene.view_settings.look='AgX - Medium High Contrast'
    world=bpy.data.worlds.new('QA neutral environment');world.use_nodes=True
    world.node_tree.nodes['Background'].inputs['Color'].default_value=(.23,.23,.23,1)
    world.node_tree.nodes['Background'].inputs['Strength'].default_value=.45;scene.world=world
    for name,pos,power,size in [('Key',(2,-3,4),380,3),('Fill',(-3,-2,2.5),200,3),('Rim',(1,3,3),280,2)]:
        d=bpy.data.lights.new(name,'AREA');d.energy=power;d.shape='DISK';d.size=size
        o=bpy.data.objects.new(name,d);scene.collection.objects.link(o);o.location=pos
        o.rotation_euler=(Vector((0,0,.95))-o.location).to_track_quat('-Z','Y').to_euler();o['qa_studio']=True
    c=bpy.data.objects.new('QA camera',bpy.data.cameras.new('QA camera'));scene.collection.objects.link(c);c['qa_studio']=True
    c.data.type='ORTHO';c.data.ortho_scale=2.05;scene.camera=c
    return scene,c

def render_views(prefix,views=('front','side','threequarter'),wire=False,fit=False):
    scene,c=studio()
    positions={'front':(0,-4,.95),'side':(4,0,.95),'threequarter':(2.8,-4,1.45),'back':(0,4,.95)}
    for name in views:
        c.location=positions[name];c.rotation_euler=(Vector((0,0,.88))-c.location).to_track_quat('-Z','Y').to_euler()
        scene.render.filepath=str(QA/(prefix+'-'+name+'.png'));bpy.ops.render.render(write_still=True)

def clear_studio():
    for obj in list(bpy.context.scene.objects):
        if obj.get('qa_studio'):bpy.data.objects.remove(obj,do_unlink=True)

def flat_material(name,color):
    m=bpy.data.materials.new(name);m.diffuse_color=(*color,1);m.use_nodes=True
    bs=m.node_tree.nodes.get('Principled BSDF');bs.inputs['Base Color'].default_value=(*color,1);bs.inputs['Roughness'].default_value=.8
    return m

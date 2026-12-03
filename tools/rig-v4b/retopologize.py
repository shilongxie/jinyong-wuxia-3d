"""Free QuadriFlow + shrinkwrap; never substitutes decimation for quad remeshing.
Run: blender -b -t 4 --python retopologize.py [-- --segment-only]
Input is reconstructed from ORIGINAL source UVs, not the previous game mesh.
"""
import bpy, bmesh, sys, math, collections
from pathlib import Path
from mathutils import Vector
from mathutils.bvhtree import BVHTree
sys.path.insert(0,str(Path(__file__).resolve().parent))
from common import *

bpy.ops.wm.open_mainfile(filepath=str(WORK/'high_apose.blend'))
high=bpy.data.objects['HighSource'];clean=bpy.data.objects['CleanSurface'];reference=bpy.data.objects['RestReference']
high.hide_render=True;high.hide_set(True);reference.hide_render=True;reference.hide_set(True)
bone=lambda n: next(b for b in reference.data.bones if b.name.removeprefix('mixamorig:').removeprefix('mixamorig')==n)
head=(reference.matrix_world@bone('Head').head_local);hips=(reference.matrix_world@bone('Hips').head_local)
knee=(reference.matrix_world@bone('LeftLeg').head_local)
wrist={s:abs((reference.matrix_world@bone(s+'Hand').head_local).x) for s in ('Left','Right')}
elbow={s:abs((reference.matrix_world@bone(s+'ForeArm').head_local).x) for s in ('Left','Right')}
arm_points={s:((reference.matrix_world@bone(s+'Arm').head_local),(reference.matrix_world@bone(s+'ForeArm').head_local)) for s in ('Left','Right')}
hand_points={s:((reference.matrix_world@bone(s+'Hand').head_local),(reference.matrix_world@bone(s+'Hand').tail_local)) for s in ('Left','Right')}
finger_points=[(reference.matrix_world@b.head_local,reference.matrix_world@b.tail_local) for b in reference.data.bones if 'Hand' in b.name and any(f in b.name for f in ('Thumb','Index','Middle','Ring','Pinky'))]
def segment_distance(p,a,b):
    d=b-a;t=max(0,min(1,(p-a).dot(d)/max(d.length_squared,1e-10)));return (p-a-t*d).length
image=next(n.image for n in high.data.materials[0].node_tree.nodes if n.type=='TEX_IMAGE' and n.image and n.image.colorspace_settings.name=='sRGB')
import numpy as np
pixels=np.empty(len(image.pixels),dtype=np.float32);image.pixels.foreach_get(pixels);pixels=pixels.reshape(image.size[1],image.size[0],4)
uv=clean.data.uv_layers.active
def color(poly):
    out=np.zeros(3)
    for li in poly.loop_indices:
        u,v=uv.data[li].uv;out+=pixels[int(v%1*(image.size[1]-1)),int(u%1*(image.size[0]-1)),:3]
    return out/len(poly.vertices)
labels=[]
for p in clean.data.polygons:
    center=sum((clean.data.vertices[i].co for i in p.vertices),Vector())/len(p.vertices)
    x,y,z=center;side='Left' if x>0 else 'Right';r,g,b=color(p);lum=(r+g+b)/3
    hand_a,hand_b=hand_points[side];arm_a,arm_b=arm_points[side]
    if any(segment_distance(center,a,b)<.030 for a,b in finger_points) or (segment_distance(center,hand_a,hand_b)<.115 and z<hand_a.z+.035 and abs(x)>abs(hand_a.x)-.045):label='hands'
    elif z>head.z-.055 and y<head.y+.028:label='face'
    elif z>head.z-.18 and z<head.z+.12 and y>head.y+.035 and lum<.24:label='hair'
    elif segment_distance(center,arm_a,arm_b)<.11 and z>arm_b.z-.03 and b>g*1.075:label='sleeve_'+side
    # The grey/brown torn fringe was ray-reviewed at z=.466..512m. Its color
    # differs from the blue coat; keep this narrow authored lower band with it.
    elif (.445<z<.56 and (abs(x)>.11 or y<-.12 or y>.10)) or (.56<=z<hips.z+.075 and b>r*.95 and lum>.018 and (abs(x)>.19 or y<hips.y-.11 or y>hips.y+.10 or (b>r*1.035 and b>g*.88 and (abs(x)>.13 or abs(y-hips.y)>.10)))):label='robe_hem'
    else:label='body'
    labels.append(label)
# Remove isolated color specks from the garment masks; do not pretend UV islands
# correspond to separate physical clothes. Connected seam boundaries stay explicit.
adj=[set() for _ in clean.data.polygons];edges={}
for p in clean.data.polygons:
    for edge in p.edge_keys:
        key=tuple(sorted(edge))
        if key in edges:adj[p.index].add(edges[key]);adj[edges[key]].add(p.index)
        else:edges[key]=p.index
for _ in range(4):
    updated=labels.copy()
    for i,near in enumerate(adj):
        votes=collections.Counter(labels[j] for j in near)
        if votes and votes.most_common(1)[0][1]>=max(2,len(near)-1):updated[i]=votes.most_common(1)[0][0]
    labels=updated
palette={'body':(.14,.38,.66),'face':(.88,.61,.34),'hands':(.97,.75,.35),'hair':(.28,.12,.45),'robe_hem':(.15,.63,.34),'sleeve_Left':(.78,.18,.16),'sleeve_Right':(.12,.64,.72)}
parts=[];report={'blender':bpy.app.version_string,'source':'models/qiaofeng.glb','targetTriangles':[25000,40000],'segmentation':'offline skeleton landmarks and source-UV color candidates, with majority smoothing; not ground-truth garment semantics','parts':[],'manualReview':['Robe/pants and hair/skin belong to one welded outer surface in the source. These candidate boundaries need visual approval; no hidden body was invented.','QuadriFlow does not guarantee artist-designed circular joint edge loops. Wireframes and deformation metrics must be reviewed.']}
for label in palette:
    faces=[i for i,v in enumerate(labels) if v==label];face_set=set(faces)
    if not faces:continue
    part=clean.copy();part.data=clean.data.copy();part.name=label;bpy.context.collection.objects.link(part)
    part.hide_render=False;part.hide_viewport=False;part.hide_set(False)
    bm=bmesh.new();bm.from_mesh(part.data);bm.faces.ensure_lookup_table()
    bmesh.ops.delete(bm,geom=[f for f in bm.faces if f.index not in face_set],context='FACES')
    bmesh.ops.delete(bm,geom=[v for v in bm.verts if not v.link_faces],context='VERTS');bm.to_mesh(part.data);bm.free()
    part.vertex_groups.clear();part.data.materials.clear();part.data.materials.append(flat_material('Region '+label,palette[label]));part['region']=label
    parts.append(part);report['parts'].append({'name':label,'sourceTriangles':triangles(part)})
clean.hide_render=True;clean.hide_set(True)
render_views('01-parts',('front','side','threequarter','back'))
clear_studio();bpy.ops.wm.save_as_mainfile(filepath=str(WORK/'segmented.blend'))
write_json(WORK/'segmentation.json',report)
if '--segment-only' in sys.argv:raise SystemExit
targets={'body':10000,'face':2300,'hands':2000,'hair':1700,'robe_hem':2300,'sleeve_Left':1200,'sleeve_Right':1200}
high_vertices=[v.co.copy() for v in high.data.vertices];high_polys=[list(p.vertices) for p in high.data.polygons]
bvh=BVHTree.FromPolygons(high_vertices,high_polys,all_triangles=False)
for part,row in zip(parts,report['parts']):
    select([part]);start=__import__('time').time()
    result=bpy.ops.object.quadriflow_remesh(target_faces=targets[part['region']],use_preserve_boundary=True,use_preserve_sharp=False,seed=7)
    if 'FINISHED' not in result:raise RuntimeError('QuadriFlow failed: '+part.name)
    mod=part.modifiers.new('Project new quad surface onto ORIGINAL high model','SHRINKWRAP');mod.target=high;mod.wrap_method='NEAREST_SURFACEPOINT';mod.offset=.0002
    bpy.ops.object.modifier_apply(modifier=mod.name)
    for polygon in part.data.polygons:polygon.use_smooth=True
    # Report actual geometry quality rather than claiming a face budget is proof.
    distances=[bvh.find_nearest(v.co)[3] for v in part.data.vertices]
    row.update({'quads':sum(len(p.vertices)==4 for p in part.data.polygons),'polygons':len(part.data.polygons),'triangles':triangles(part),'surfaceErrorMaxMeters':max(distances,default=0),'surfaceErrorMeanMeters':sum(distances)/max(1,len(distances)),'seconds':__import__('time').time()-start})
    print('RETOPO_PART',row,flush=True)
report['triangles']=sum(triangles(o) for o in parts)
report['quadRatio']=sum(sum(len(p.vertices)==4 for p in o.data.polygons) for o in parts)/max(1,sum(len(o.data.polygons) for o in parts))
write_json(WORK/'retopology.json',report)
clear_studio();bpy.ops.wm.save_as_mainfile(filepath=str(WORK/'retopology.blend'))
# Render solid edge overlays; preserve clean quads for the subsequent bake.
for part in parts:
    part.data.materials.clear();part.data.materials.append(flat_material('Retopo clay',(.43,.49,.54)))
    wire=part.copy();wire.data=part.data.copy();wire.name='QA edges '+part.name;bpy.context.collection.objects.link(wire)
    wire.data.materials.clear();wire.data.materials.append(flat_material('Topology edges',(.015,.02,.025)))
    modifier=wire.modifiers.new('True quad edges','WIREFRAME');modifier.thickness=.00065;modifier.use_replace=True;modifier.offset=1;modifier.use_even_offset=False
render_views('02-wire',('front','side','threequarter'))
write_json(QA/'retopology.json',report)

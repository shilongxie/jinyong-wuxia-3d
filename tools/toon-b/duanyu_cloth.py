"""Offline, explicitly recorded skirt selection and corrective for this mesh.

Only derived Blender assets are changed. The native body/facial animation,
original FBXs, texture, body proportions and mesh vertex positions in Basis are
preserved. Selection is an authoring candidate requiring the mask PNG review.
"""
import argparse
import bpy
import hashlib
import json
import math
from pathlib import Path
import sys
from mathutils import Vector


def smooth(a, b, value):
    t=max(0,min(1,(value-a)/(b-a)))
    return t*t*(3-2*t)


def names(rig):
    return {b.name.replace('mixamorig:', '').replace('mixamorig', ''):b for b in rig.pose.bones}


def segment_distance(point, a, b):
    direction=b-a;t=max(0,min(1,(point-a).dot(direction)/max(1e-12,direction.length_squared)))
    return (point-a-direction*t).length


def swept_vertex(co, amount=1):
    # Four inextensible authoring links, softer toward the hem. These create
    # one continuous curved garment, rather than rotating a stand-pose card.
    anchor=1.00;distance=max(0,anchor-co.y);remaining=distance
    y,z=anchor,co.z
    for length,degrees in ((.20,35),(.20,55),(.20,75),(.60,85)):
        step=min(length,remaining);angle=math.radians(degrees)*amount
        y-=step*math.cos(angle);z-=step*math.sin(angle);remaining-=step
        if remaining<=1e-9:break
    # The two front flaps part around the real trouser legs. At the waist the
    # offset is zero, and the original static silhouette remains unchanged.
    spread=.11*smooth(0,.35,distance)*amount
    x=co.x+(1 if co.x>=0 else -1)*spread*smooth(.025,.12,abs(co.x))
    return Vector((x,y,z))


class ClothCorrective:
    def __init__(self, rig, meshes, config):
        self.rig=rig;self.bones=names(rig);self.config=config;self.amount=0
        self.mesh=next(o for o in meshes if o.name==config['meshName'])
        self.key=self.mesh.data.shape_keys.key_blocks[config['shapeKey']]
        self.rest={s:rig.matrix_world@rig.data.bones[self.bones[s].name].head_local
                   for s in ('LeftLeg','RightLeg','LeftFoot','RightFoot')}
    def reset(self):
        self.amount=0;self.key.value=0
    def update(self,dt):
        knee=max((self.rig.matrix_world@self.bones[s].head).z-self.rest[s].z for s in ('LeftLeg','RightLeg'))
        foot=max((self.rig.matrix_world@self.bones[s].head).z-self.rest[s].z for s in ('LeftFoot','RightFoot'))
        desired=max(smooth(.08,.40,knee),smooth(.10,.78,foot))
        # Immediate clearance as the knee rises; the hem settles with a softer,
        # delayed recovery. It is baked into frames, never run in the game.
        self.amount=max(desired,self.amount*math.exp(-dt*5))
        self.key.value=self.amount
        return self.amount


def main():
    p=argparse.ArgumentParser();p.add_argument('output');p.add_argument('--mask-output');p.add_argument('--mask-pose-output')
    args=p.parse_args(sys.argv[sys.argv.index('--')+1:])
    scene=bpy.context.scene;spec=json.loads(scene['toon_spec']);assert spec['id']=='duanyu'
    rig=bpy.data.objects[scene['toon_rig']];obj=bpy.data.objects[json.loads(scene['toon_model_meshes'])[0]]
    mesh=obj.data;rest=[v.co.copy() for v in mesh.vertices]
    assert 1.65<max(v.y for v in rest)-min(v.y for v in rest)<1.85, 'Expected reviewed physical Y-up local source'
    bone_names=names(rig);mesh_to_rig=rig.matrix_world.inverted()@obj.matrix_world
    rig_to_mesh=mesh_to_rig.inverted()
    leg_segments=[]
    for side in ('Left','Right'):
        points=[rig_to_mesh@rig.data.bones[bone_names[side+n].name].head_local for n in ('UpLeg','Leg','Foot')]
        leg_segments.extend(zip(points,points[1:]))
    selected=[]
    for vertex in mesh.vertices:
        co=vertex.co
        if not .14<co.y<.98 or abs(co.x)>.38:continue
        radius_x=.37-.16*smooth(.15,1.0,co.y)
        radius_z=.155-.04*smooth(.15,1.0,co.y)
        shell=math.sqrt((co.x/radius_x)**2+(co.z/radius_z)**2)
        cloth=smooth(.72,.86,shell)*(1-smooth(.84,.98,co.y))
        if min(segment_distance(co,a,b) for a,b in leg_segments)<.075:continue
        if cloth>.002:selected.append((vertex.index,cloth))
    assert selected, 'Empty authored cloth mask'
    hip_name=bone_names['Hips'].name;hips=obj.vertex_groups.get(hip_name) or obj.vertex_groups.new(name=hip_name)
    group_names={g.index:g.name for g in obj.vertex_groups}
    original_weights={}
    for index,weight in selected:
        vertex=mesh.vertices[index];old_groups=[g.group for g in vertex.groups];old={group_names[g.group]:float(g.weight) for g in vertex.groups};original_weights[index]=old
        target={name:value*(1-weight) for name,value in old.items()};target[hip_name]=target.get(hip_name,0)+weight
        target=dict(sorted(target.items(),key=lambda item:item[1],reverse=True)[:4]);total=sum(target.values())
        for group in old_groups:obj.vertex_groups[group].remove([index])
        for name,value in target.items():
            if value>1e-8:obj.vertex_groups[name].add([index],value/total,'REPLACE')
    if mesh.shape_keys is None:obj.shape_key_add(name='Basis')
    key=obj.shape_key_add(name='DuanClothBackSweep')
    for index,weight in selected:key.data[index].co=rest[index].lerp(swept_vertex(rest[index]),weight)
    key.value=0
    config={'meshName':obj.name,'shapeKey':key.name,'mode':'offline_native_leg_clearance_and_delayed_hem_recovery',
            'selectedVertexCount':len(selected),'selection':'Explicit recorded IDs from reviewed physical-rest outer shell; real leg capsules excluded; waist feathers to original skin',
            'chainAnglesDegrees':[35,55,75,85],'legExclusionRadiusLocal':.075,
            'sourceBodyBoneTracksChanged':False,'basisPositionsChanged':False,'texturesChanged':False,'status':'mask_and_peak_review_required'}
    scene['toon_cloth_config']=json.dumps(config)
    output=Path(args.output).resolve();output.parent.mkdir(parents=True,exist_ok=True)
    patch={'config':config,'meshName':obj.name,'vertexCount':len(mesh.vertices),'selectedVertexIds':[i for i,_ in selected],
           'vertices':[{'id':i,'weight':w,'basis':list(rest[i]),'corrective':list(key.data[i].co),'originalWeights':original_weights[i]} for i,w in selected],
           'sourceInputs':json.loads(scene['toon_report']),'sourceBasisUnchanged':all((v.co-rest[v.index]).length<1e-9 for v in mesh.vertices)}
    output.with_suffix('.cloth-patch.json').write_text(json.dumps(patch,indent=2)+'\n')
    bpy.ops.wm.save_as_mainfile(filepath=str(output))
    if args.mask_output:
        selected_map=dict(selected)
        def mat(name,color):
            m=bpy.data.materials.new(name);m.use_nodes=True;m.node_tree.nodes.get('Principled BSDF').inputs['Base Color'].default_value=color;return m
        mesh.materials.clear();mesh.materials.append(mat('Unchanged body and real trousers',(.12,.35,.6,1)));mesh.materials.append(mat('Authored outer garment mask',(.95,.22,.025,1)))
        for face in mesh.polygons:face.material_index=1 if sum(selected_map.get(i,0) for i in face.vertices)/len(face.vertices)>.2 else 0
        rig.data.pose_position='REST';key.value=0
        scene['toon_cloth_config']=''
        bpy.ops.wm.save_as_mainfile(filepath=str(Path(args.mask_output).resolve()))
        if args.mask_pose_output:
            rig.data.pose_position='POSE'
            scene['toon_cloth_config']=json.dumps(config)
            bpy.ops.wm.save_as_mainfile(filepath=str(Path(args.mask_pose_output).resolve()))
    print('DUANYU_CLOTH_CANDIDATE',json.dumps(config),flush=True)


if __name__=='__main__':
    main()

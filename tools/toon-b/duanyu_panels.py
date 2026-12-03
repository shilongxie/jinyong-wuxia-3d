"""Offline costume panels from reviewed native face IDs, with real bone chains.

No native body bone track is changed. Original native vertex IDs are retained
as an INT point attribute on the derived body and every copied garment panel.
"""
import argparse
import bpy
import bmesh
import json
import math
from pathlib import Path
import sys
from mathutils import Matrix, Quaternion, Vector


def smooth(a,b,x):
    t=max(0,min(1,(x-a)/(b-a)));return t*t*(3-2*t)


class PanelClothController:
    def __init__(self,rig,meshes,config):
        self.rig=rig;self.config=config;self.hips=rig.pose.bones[config['hips']]
        self.root=rig.pose.bones[config['root']]
        self.rest_root=self.root.bone.matrix_local.copy()
        self.original={b.name:b for b in rig.pose.bones if b.name in config['nativeBones']}
        self.legs={short:next(b for b in self.original.values() if b.name.replace('mixamorig:','').replace('mixamorig','')==short)
                   for short in ('LeftLeg','RightLeg','LeftFoot','RightFoot')}
        self.rest={short:rig.matrix_world@b.bone.head_local for short,b in self.legs.items()}
        self.reset()
    def reset(self):
        self.amount=0;self.velocities={name:0 for row in self.config['chains'].values() for name in row};self.angles=dict.fromkeys(self.velocities,0)
    def update(self,dt):
        knee=max((self.rig.matrix_world@self.legs[s].head).z-self.rest[s].z for s in ('LeftLeg','RightLeg'))
        foot=max((self.rig.matrix_world@self.legs[s].head).z-self.rest[s].z for s in ('LeftFoot','RightFoot'))
        desired=max(smooth(.07,.35,knee),smooth(.10,.70,foot))
        self.amount=max(desired,self.amount*math.exp(-dt*5))
        root_matrix=self.rest_root.copy();root_matrix.translation=self.hips.head.copy()
        self.root.matrix=root_matrix
        for panel,chain in self.config['chains'].items():
            increments=(20,20,15,15) if panel.startswith('front') else (10,10,10,10)
            for index,(name,degrees) in enumerate(zip(chain,increments)):
                target=math.radians(degrees)*self.amount
                # Stiffer near the waist, softer toward the hem; integrate at
                # small fixed substeps, baking the delayed cloth into sprites.
                stiffness=160-index*25;damping=2*math.sqrt(stiffness)*.85
                for _ in range(4):
                    h=dt/4;self.velocities[name]+=(stiffness*(target-self.angles[name])-damping*self.velocities[name])*h
                    self.angles[name]+=self.velocities[name]*h
                bone=self.rig.pose.bones[name]
                axis=bone.bone.matrix_local.to_3x3().inverted()@Vector((1,0,0))
                rotation=Quaternion(axis,self.angles[name])
                if index==0 and panel.startswith('front'):
                    spread=math.radians(7)*self.amount*(1 if panel.endswith('L') else -1)
                    axis_z=bone.bone.matrix_local.to_3x3().inverted()@Vector((0,0,1))
                    rotation=Quaternion(axis_z,spread)@rotation
                bone.rotation_mode='QUATERNION';bone.rotation_quaternion=rotation
        return self.amount


def copy_panel(body,face_ids,name,rig,chain,hips_name):
    original=body.data;source_faces=[original.polygons[i] for i in sorted(face_ids)]
    ids=sorted({i for p in source_faces for i in p.vertices});mapping={old:new for new,old in enumerate(ids)}
    mesh=bpy.data.meshes.new(name);mesh.from_pydata([original.vertices[i].co for i in ids],[],[[mapping[i] for i in p.vertices] for p in source_faces]);mesh.update()
    for mat in original.materials:mesh.materials.append(mat)
    for old,new in zip(source_faces,mesh.polygons):new.material_index=old.material_index;new.use_smooth=old.use_smooth
    for layer in original.uv_layers:
        uv=mesh.uv_layers.new(name=layer.name)
        for old,new in zip(source_faces,mesh.polygons):
            for source_loop,dest_loop in zip(old.loop_indices,new.loop_indices):uv.data[dest_loop].uv=layer.data[source_loop].uv
    mesh.normals_split_custom_set([original.corner_normals[li].vector for p in source_faces for li in p.loop_indices])
    attr=mesh.attributes.new('nativeVertexId','INT','POINT')
    for new,old in enumerate(ids):attr.data[new].value=old
    face_attr=mesh.attributes.new('nativeFaceId','INT','FACE')
    for new,old in enumerate(sorted(face_ids)):face_attr.data[new].value=old
    obj=bpy.data.objects.new(name,mesh);bpy.context.scene.collection.objects.link(obj);obj.parent=body.parent;obj.matrix_world=body.matrix_world.copy()
    for bone_name in [hips_name]+chain:obj.vertex_groups.new(name=bone_name)
    for i,old in enumerate(ids):
        y=original.vertices[old].co.y;hip=smooth(.86,.98,y);location=max(0,min(3,(.98-y)/.20));index=min(3,int(location));fraction=location-index
        weights={hips_name:hip,chain[index]:(1-hip)*(1-fraction)}
        weights[chain[min(3,index+1)]]=weights.get(chain[min(3,index+1)],0)+(1-hip)*fraction
        for bone_name,weight in weights.items():
            if weight>1e-7:obj.vertex_groups[bone_name].add([i],weight,'REPLACE')
    modifier=obj.modifiers.new('Native rig and authored cloth auxiliaries','ARMATURE');modifier.object=rig
    sys.path.insert(0,str(Path(__file__).resolve().parent))
    from clean_cloth_panels import clean_cloth_panel
    cleanup=clean_cloth_panel(obj)
    # Welding close scan boundaries must also give them the exact same skinning
    # profile, rather than retaining two slightly different native influences.
    for vertex in mesh.vertices:
        for group in [g.group for g in vertex.groups]:obj.vertex_groups[group].remove([vertex.index])
        y=vertex.co.y;hip=smooth(.86,.98,y);location=max(0,min(3,(.98-y)/.20));index=min(3,int(location));fraction=location-index
        weights={hips_name:hip,chain[index]:(1-hip)*(1-fraction)}
        weights[chain[min(3,index+1)]]=weights.get(chain[min(3,index+1)],0)+(1-hip)*fraction
        for bone_name,weight in weights.items():
            if weight>1e-7:obj.vertex_groups[bone_name].add([vertex.index],weight,'REPLACE')
    return obj,[v.value for v in mesh.attributes['nativeVertexId'].data],cleanup


def repair_trousers(body,rig,components,chosen):
    """Confirmed inner trouser components must follow their own real leg.

    The original auto-skin put 35–59% of several positive-X tube triangles on
    the opposite leg. Removing those explicit wrong-side influences repairs the
    white bridge without deleting any trouser surface or changing body motion.
    """
    records=[];hips=next(b.name for b in rig.data.bones if b.name.endswith('Hips'))
    rig_to_mesh=body.matrix_world.inverted()@rig.matrix_world
    for component in components:
        if component['component'] not in chosen:continue
        mid=(component['boundsXYZ'][0][0]+component['boundsXYZ'][0][1])*.5
        owner='Left' if mid>0 else 'Right';opposite='Right' if owner=='Left' else 'Left'
        limb={suffix:next(b for b in rig.data.bones if b.name.endswith(owner+suffix)) for suffix in ('UpLeg','Leg','Foot','ToeBase')}
        pivot={suffix:rig_to_mesh@bone.head_local for suffix,bone in limb.items()}
        for index in component['vertexIds']:
            vertex=body.data.vertices[index];old_groups=[g.group for g in vertex.groups];old={body.vertex_groups[g.group].name:float(g.weight) for g in vertex.groups}
            # Continuous offline re-skinning on the explicitly identified tube,
            # using this character's real knee/ankle pivots. Wrong same-side
            # calf weights are not preserved merely because their side matches.
            y=vertex.co.y
            hip_weight=smooth(pivot['UpLeg'].y-.08,(rig_to_mesh@rig.data.bones[hips].head_local).y+.035,y)
            upper=smooth(pivot['Leg'].y-.075,pivot['Leg'].y+.075,y)
            lower=smooth(pivot['Foot'].y-.015,pivot['Foot'].y+.08,y)
            toe=smooth(pivot['ToeBase'].z-.015,pivot['ToeBase'].z+.055,vertex.co.z)
            rest=1-hip_weight
            weights={hips:hip_weight,limb['UpLeg'].name:rest*upper,
                     limb['Leg'].name:rest*(1-upper)*lower,
                     limb['Foot'].name:rest*(1-upper)*(1-lower)*(1-toe),
                     limb['ToeBase'].name:rest*(1-upper)*(1-lower)*toe}
            weights=dict(sorted(weights.items(),key=lambda pair:pair[1],reverse=True)[:4]);total=sum(weights.values());weights={name:weight/total for name,weight in weights.items() if weight>1e-8}
            if any(abs(old.get(name,0)-weights.get(name,0))>1e-6 for name in old.keys()|weights.keys()):
                records.append({'id':index,'component':component['component'],'owner':owner,'before':old,'after':weights})
                for group in old_groups:body.vertex_groups[group].remove([index])
                for name,weight in weights.items():body.vertex_groups[name].add([index],weight,'REPLACE')
    return records


def main():
    p=argparse.ArgumentParser();p.add_argument('component_json');p.add_argument('output');p.add_argument('--components');p.add_argument('--mask-output')
    p.add_argument('--pants-components',default='1,3,5,6,7,10,11,12,13,18,19');p.add_argument('--extra-garment-json')
    p.add_argument('--hand-patch')
    p.add_argument('--waist-components',default='16,20')
    p.add_argument('--selection-json');p.add_argument('--clean-pants',action='store_true')
    args=p.parse_args(sys.argv[sys.argv.index('--')+1:])
    scene=bpy.context.scene;rig=bpy.data.objects[scene['toon_rig']];body=bpy.data.objects[json.loads(scene['toon_model_meshes'])[0]]
    assert len(body.data.vertices)==50818 and len(body.data.polygons)==70000,'Original complete Duan native mesh required'
    native_bones=[b.name for b in rig.data.bones];original_positions=[v.co.copy() for v in body.data.vertices]
    hand_info=None
    if args.hand_patch:
        sys.path.insert(0,str(Path(__file__).resolve().parent))
        from apply_hand_correctives import install_hand_correctives
        hand_info=install_hand_correctives(body,rig,args.hand_patch)
    components=json.loads(Path(args.component_json).read_text())
    cut=(next(c for c in components['thresholds'] if c['cutY']==.95) if 'thresholds' in components else {'largeComponents':components['components']})
    selection=json.loads(Path(args.selection_json).read_text()) if args.selection_json else None
    if not selection and not args.components:p.error('Supply --selection-json or --components')
    chosen=set(selection['garment'] if selection else map(int,args.components.split(',')));selected=set()
    pants_components=set(selection['pants'] if selection else map(int,args.pants_components.split(',')))
    waist_components=set(selection['waist'] if selection else map(int,args.waist_components.split(',')))
    noise_faces=set(selection.get('removeNoiseFaces',[]) if selection else [])
    for component in cut['largeComponents']:
        if component['component'] in chosen:selected.update(component['faceIds']);selected.update(component.get('crossCutFaceIds',component.get('waistCrossCutFaceIds',[])))
    if args.extra_garment_json:
        extra=json.loads(Path(args.extra_garment_json).read_text());selected.update(extra['faceIds'])
    assert selected and not chosen.intersection({1,3,5,6,10,11,13,18,19}),'Do not copy known real trousers/boots into cloth'
    pants_records=repair_trousers(body,rig,cut['largeComponents'],pants_components)
    hips_name=next(b.name for b in rig.data.bones if b.name.endswith('Hips'))
    waist_ids={i for c in cut['largeComponents'] if c['component'] in waist_components for i in c['vertexIds']}
    for index in waist_ids:
        old_groups=[g.group for g in body.data.vertices[index].groups]
        for group in old_groups:body.vertex_groups[group].remove([index])
        body.vertex_groups[hips_name].add([index],1,'REPLACE')
    # Authored front opening and side seams; face boundaries are duplicated in
    # the independent panels. No face is thrown away or shortened.
    partitions={'frontL':set(),'frontR':set(),'back':set()}
    for index in selected:
        poly=body.data.polygons[index];center=sum((body.data.vertices[i].co for i in poly.vertices),Vector())/len(poly.vertices)
        panel='back' if center.z<0 else 'frontL' if center.x>=0 else 'frontR';partitions[panel].add(index)
    hips=next(b for b in rig.data.bones if b.name.endswith('Hips'));hips_name=hips.name;hips_head=hips.head_local.copy()
    bpy.context.view_layer.objects.active=rig;rig.select_set(True);bpy.ops.object.mode_set(mode='EDIT')
    root=rig.data.edit_bones.new('DuanClothRoot');root.head=hips_head;root.tail=hips_head+Vector((0,.1,0))
    chains={}
    for panel in partitions:
        x=(.12 if panel=='frontL' else -.12 if panel=='frontR' else 0);z=.11 if panel.startswith('front') else -.12
        names=[];parent=root
        for i in range(4):
            bone=rig.data.edit_bones.new('DuanCloth_'+panel+'_'+str(i+1));bone.head=(x,.98-i*.2,z);bone.tail=(x,.78-i*.2,z);bone.parent=parent;bone.use_connect=i>0;parent=bone;names.append(bone.name)
        chains[panel]=names
    bpy.ops.object.mode_set(mode='OBJECT')
    originals=body.data.attributes.get('nativeVertexId') or body.data.attributes.new('nativeVertexId','INT','POINT')
    for i,entry in enumerate(originals.data):entry.value=i
    original_faces=body.data.attributes.get('nativeFaceId') or body.data.attributes.new('nativeFaceId','INT','FACE')
    for i,entry in enumerate(original_faces.data):entry.value=i
    panels=[];maps={};panel_cleanup=[]
    for panel,faces in partitions.items():
        obj,ids,cleanup=copy_panel(body,faces,'DuanPanel_'+panel,rig,chains[panel],hips_name);panels.append(obj);maps[obj.name]=ids;panel_cleanup.append(cleanup)
    bm=bmesh.new();bm.from_mesh(body.data);bm.faces.ensure_lookup_table();bmesh.ops.delete(bm,geom=[bm.faces[i] for i in selected|noise_faces],context='FACES_ONLY');bm.to_mesh(body.data);bm.free();body.data.update()
    assert len(body.data.vertices)==len(original_positions) and all((v.co-original_positions[v.index]).length<1e-8 for v in body.data.vertices),'Body native IDs/positions must remain unchanged'
    body['toon_bounds_active_only']=True
    pants_cleanup=None
    if args.clean_pants:
        from clean_derived_pants import clean_pants_mesh
        pants_ids={i for c in cut['largeComponents'] if c['component'] in pants_components for i in c['vertexIds']}
        pants_cleanup=clean_pants_mesh(body,pants_ids)
    scene['toon_model_meshes']=json.dumps([body.name]+[o.name for o in panels]);scene['toon_cloth_config']=''
    config={'hips':hips_name,'root':'DuanClothRoot','chains':chains,'nativeBones':native_bones,'separatePanels':[o.name for o in panels],
            'topologyChanged':True,'nativeVertexIdAttribute':'nativeVertexId','sourceNativeBoneTracksChanged':False,
            'selectionComponents':sorted(chosen),'copiedFaceCount':len(selected),'originalVertexCount':len(original_positions),
            'bodyRemainingFaceCount':len(body.data.polygons),'waistTransitionLocalY':[.86,.98],
            'explicitTrouserWeightRepairs':len(pants_records),
            'explicitWaistHipsAnchorVertices':len(waist_ids),
            'handCorrectivesInstalledBeforeSeparation':hand_info,
            'derivedPanelSeamCleanup':panel_cleanup,
            'derivedPantsSeamCleanup':pants_cleanup,'removedDerivedNoiseNativeFaceIds':sorted(noise_faces),
            'rootBehavior':'Native Hips translation only; cloth root remains gravity-upright; native body rotations untouched',
            'solver':'Actual 4-bone auxiliary chains per independent panel; damped angular springs baked offline',
            'status':'panel_boundary_and_peak_review_required'}
    scene['toon_cloth_panel_config']=json.dumps(config)
    config['derivedTotalFacesAfterCleanup']=len(body.data.polygons)+sum(len(o.data.polygons) for o in panels)
    config['sourceFacesWereCopiedBeforeLocalNoiseCleanup']=True
    scene['toon_cloth_panel_config']=json.dumps(config)
    output=Path(args.output).resolve();output.parent.mkdir(parents=True,exist_ok=True)
    output.with_suffix('.panels.json').write_text(json.dumps({'config':config,'sourceInput':json.loads(scene['toon_report']),'originalFaceIdsByPanel':{k:sorted(v) for k,v in partitions.items()},'panelNativeVertexIds':maps,'trouserWeightRepairs':pants_records},indent=2)+'\n')
    bpy.ops.wm.save_as_mainfile(filepath=str(output))
    if args.mask_output:
        for obj,color in zip([body]+panels,[(.14,.34,.62,1),(.95,.2,.04,1),(.15,.7,.23,1),(.6,.12,.72,1)]):
            mat=bpy.data.materials.new('Panel mask '+obj.name);mat.use_nodes=True;mat.node_tree.nodes.get('Principled BSDF').inputs['Base Color'].default_value=color;obj.data.materials.clear();obj.data.materials.append(mat)
            for poly in obj.data.polygons:poly.material_index=0
        bpy.ops.wm.save_as_mainfile(filepath=str(Path(args.mask_output).resolve()))
    print('DUANYU_PANELS',json.dumps({'panels':config['separatePanels'],'clothComponents':len(chosen),
          'copiedFaces':len(selected),'derivedFaces':config['derivedTotalFacesAfterCleanup'],
          'bodyVertices':len(body.data.vertices),'pantsWeightRepairs':len(pants_records),
          'handsInstalled':bool(hand_info),'pantsCleanupApplied':bool(pants_cleanup),'status':config['status']}),flush=True)


if __name__=='__main__':
    main()

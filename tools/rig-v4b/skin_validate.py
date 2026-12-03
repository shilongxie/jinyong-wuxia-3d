"""Offline heat binding and measured deformation QA (Blender 4.5+).

No input model is edited.  Functions operate only on the caller's new meshes.
Garment semantics must be supplied as ``obj['region']`` by the reviewed split;
this module does not pretend a coordinate threshold identifies actual cloth.
The stretch check detects edge compression/stretch, not cloth intersection.
"""
from __future__ import annotations
import bpy, math, json, io, contextlib, time
from pathlib import Path
from collections import defaultdict
import numpy as np
from mathutils import Vector, Matrix, Quaternion
from mathutils.bvhtree import BVHTree


def _select(objects,active=None):
    if bpy.context.object and bpy.context.object.mode!='OBJECT':bpy.ops.object.mode_set(mode='OBJECT')
    bpy.ops.object.select_all(action='DESELECT')
    for o in objects:o.hide_set(False);o.select_set(True)
    bpy.context.view_layer.objects.active=active or objects[0]


def _short(name):return name.removeprefix('mixamorig:').removeprefix('mixamorig')


def _segment_distance(point,a,b):
    ab=b-a;u=max(0,min(1,(point-a).dot(ab)/max(1e-12,ab.length_squared)))
    return (point-(a+ab*u)).length,u


def _weights(obj):
    names={g.index:g.name for g in obj.vertex_groups}
    return [{names[x.group]:x.weight for x in v.groups if x.weight>1e-8} for v in obj.data.vertices]


def _normalize(weights,limit=4):
    pairs=sorted(((n,max(0,float(w))) for n,w in weights.items() if w>1e-7),key=lambda x:x[1],reverse=True)[:limit]
    s=sum(w for _,w in pairs)
    return {n:w/s for n,w in pairs} if s>1e-10 else {}


def _write_weights(obj,rows):
    indices=list(range(len(obj.data.vertices)))
    for group in obj.vertex_groups:
        if indices:group.remove(indices)
    groups={n:obj.vertex_groups.get(n) or obj.vertex_groups.new(name=n) for row in rows for n in row}
    for i,row in enumerate(rows):
        for n,w in _normalize(row).items():groups[n].add([i],w,'REPLACE')


def _adjacency(obj):
    neighbors=[set() for _ in obj.data.vertices]
    for e in obj.data.edges:
        a,b=e.vertices;neighbors[a].add(b);neighbors[b].add(a)
    return neighbors


def _smooth(rows,adj,indices=None,factor=.28):
    out=[dict(w) for w in rows]
    for i in (range(len(rows)) if indices is None else indices):
        if not adj[i]:continue
        sums=defaultdict(float)
        for n,w in rows[i].items():sums[n]+=w*(1-factor)
        for j in adj[i]:
            for n,w in rows[j].items():sums[n]+=w*factor/len(adj[i])
        out[i]=_normalize(sums)
    return out


def _chain_weights(point,chain):
    """Interpolate neighboring explicit bone segments along an authored chain."""
    bones=chain['bones'];start=Vector(bones[0]['restHead']);end=Vector(bones[-1]['restTail'])
    _,u=_segment_distance(point,start,end);s=max(0,min(len(bones)-1,u*len(bones)-.5))
    a=int(s);b=min(a+1,len(bones)-1);f=s-a
    return {bones[a]['bone']:1-f,**({bones[b]['bone']:f}if b!=a else {})},u


def _explicit_garment(obj,rig,secondary,base):
    region=obj.get('region','body');chains=secondary.get('chains',[])
    robe=[c for c in chains if c.get('kind')=='robe'];hair=next((c for c in chains if c.get('kind')=='hair'),None)
    sleeve_id='sleeve_'+('L'if region.endswith('Left')else'R')
    sleeve=next((c for c in chains if c.get('id')==sleeve_id),None)
    rows=[]
    for i,v in enumerate(obj.data.vertices):
        p=rig.matrix_world.inverted()@(obj.matrix_world@v.co);row=dict(base[i])
        if region=='robe_hem':
            if len(robe)!=4:raise ValueError('Robe mesh requires four explicit authored chains')
            nearest=sorted(robe,key=lambda c:_segment_distance(p,Vector(c['bones'][0]['restHead']),Vector(c['bones'][-1]['restTail']))[0])[:2]
            distances=[max(.025,_segment_distance(p,Vector(c['bones'][0]['restHead']),Vector(c['bones'][-1]['restTail']))[0])for c in nearest]
            weights=[1/d**2 for d in distances];total=sum(weights);row={};progress=0
            for c,cw in zip(nearest,weights):
                local,u=_chain_weights(p,c);progress+=u*cw/total
                for n,w in local.items():row[n]=row.get(n,0)+w*cw/total
            free=max(0,min(1,progress/.28));row={n:w*free for n,w in row.items()};row['mixamorigHips']=1-free
        elif region.startswith('sleeve_') and sleeve:
            local,u=_chain_weights(p,sleeve);amount=.35*max(0,min(1,u*1.5))
            row={n:w*(1-amount) for n,w in row.items()}
            for n,w in local.items():row[n]=row.get(n,0)+w*amount
        elif region=='hair' and hair:
            local,u=_chain_weights(p,hair);amount=.72*max(0,min(1,u/.65))
            row={'mixamorigHead':1-amount}
            for n,w in local.items():row[n]=row.get(n,0)+w*amount
        rows.append(_normalize(row))
    return rows


def _heat_operator(obj,rig):
    for g in list(obj.vertex_groups):obj.vertex_groups.remove(g)
    _select([obj,rig],rig);out=io.StringIO();error=None
    try:
        with contextlib.redirect_stdout(out):result=bpy.ops.object.parent_set(type='ARMATURE_AUTO')
        if result!={'FINISHED'}:error='operator returned '+str(result)
    except Exception as exc:error=str(exc)
    stdout=out.getvalue()
    if error is None and 'failed to find solution' in stdout.lower():error='Bone Heat Weighting reported a failed solution'
    return _weights(obj),error,stdout


def _proxy_transfer_data(proxy,weights):
    proxy.data.calc_loop_triangles();vertices=[proxy.matrix_world@v.co for v in proxy.data.vertices]
    tris=[tuple(t.vertices)for t in proxy.data.loop_triangles]
    return vertices,tris,BVHTree.FromPolygons(vertices,tris,all_triangles=True),weights


def _transfer_row(point,data):
    vertices,tris,bvh,weights=data;location,normal,index,distance=bvh.find_nearest(point)
    if index is None:return{},math.inf
    ia,ib,ic=tris[index];a,b,c=vertices[ia],vertices[ib],vertices[ic];ab=b-a;ac=c-a;ap=location-a
    d00=ab.dot(ab);d01=ab.dot(ac);d11=ac.dot(ac);d20=ap.dot(ab);d21=ap.dot(ac);denom=d00*d11-d01*d01
    if abs(denom)<1e-18:return dict(weights[ia]),distance
    v=(d11*d20-d01*d21)/denom;w=(d00*d21-d01*d20)/denom;coefficients=[max(0,1-v-w),max(0,v),max(0,w)];total=sum(coefficients);row=defaultdict(float)
    for vertex,fraction in zip((ia,ib,ic),coefficients):
        for name,value in weights[vertex].items():row[name]+=value*fraction/max(1e-12,total)
    return _normalize(row),distance


def bind_skin(parts,rig,secondary,heat_source=None):
    """Heat weights first, then measured fallback and explicit garment weights.

    Returns a report.  The caller must inspect heatFailure/unweightedFallback,
    not describe successful fallback as successful heat weighting.
    """
    bpy.context.view_layer.update();deform={b.name:b.use_deform for b in rig.data.bones}
    main=[b for b in rig.data.bones if b.name.startswith('mixamorig') and not (b.name.endswith('End')or b.name.endswith('_End')or b.name.endswith('4'))]
    for b in rig.data.bones:b.use_deform=b in main
    report={'blender':bpy.app.version_string,'method':'Blender ARMATURE_AUTO heat -> optional newly heat-bound CLOSED original surface barycentric transfer for open low parts -> topology-local smoothing -> explicit auxiliary garments -> four influence normalization','parts':[],'maxInfluences':4,'clothLegInfluences':0,'closedHeatProxy':None}
    bone_segments={b.name:(rig.matrix_world@b.head_local,rig.matrix_world@b.tail_local)for b in main}
    proxy=None;proxy_data=None
    try:
        if heat_source is not None:
            # This is a fresh copy of the original CLOSED static A surface,
            # rebound to this NEW rig. Old Tripo weights are explicitly cleared.
            proxy=heat_source.copy();proxy.data=heat_source.data.copy();proxy.name='QA_new_heat_proxy';bpy.context.collection.objects.link(proxy)
            world=heat_source.matrix_world.copy();proxy.parent=None;proxy.matrix_world=world
            for modifier in list(proxy.modifiers):proxy.modifiers.remove(modifier)
            proxy_rows,proxy_error,proxy_stdout=_heat_operator(proxy,rig);missing=sum(not r for r in proxy_rows)
            usable=missing==0 and not proxy_error
            report['closedHeatProxy']={'sourceObject':heat_source.name,'vertices':len(proxy_rows),'oldWeightsDiscarded':True,'newRig':rig.name,'heatOperatorError':proxy_error,'heatStdout':proxy_stdout,'unweightedAfterHeat':missing,'heatSucceeded':usable,'usable':usable}
            if usable:proxy_data=_proxy_transfer_data(proxy,proxy_rows)
            proxy.hide_render=True;proxy.hide_set(True)
        for obj in parts:
            row,error,stdout=_heat_operator(obj,rig);unweighted=[i for i,w in enumerate(row)if not w];transferred=0;transfer_max=0;fallback=0
            candidates=bone_segments
            if obj.get('region')=='face':candidates={n:ab for n,ab in candidates.items()if any(x in n for x in ('Head','Neck','Spine2'))}
            elif obj.get('region')=='hands':candidates={n:ab for n,ab in candidates.items()if 'Hand'in n or 'ForeArm'in n}
            transfer_indices=range(len(row)) if error and proxy_data else unweighted
            for i in transfer_indices:
                p=obj.matrix_world@obj.data.vertices[i].co
                if proxy_data:
                    row[i],distance=_transfer_row(p,proxy_data);transfer_max=max(transfer_max,distance)
                    if row[i]:transferred+=1;continue
                choices=sorted(((n,_segment_distance(p,*ab)[0])for n,ab in candidates.items()),key=lambda x:x[1])[:3]
                row[i]=_normalize({n:1/max(.003,d)**4 for n,d in choices});fallback+=1
            adjacency=_adjacency(obj)
            for _ in range(3):row=_smooth(row,adjacency,factor=.22)
            row=_explicit_garment(obj,rig,secondary,row)
            # Helper children counter-rotate half the parent's axial rotation
            # when actions are baked. Weight distribution retains an untwisted
            # volume contribution; it never rotates the primary bone again.
            if obj.get('region')not in {'robe_hem','hair'}:
                for i,v in enumerate(obj.data.vertices):
                    p=rig.matrix_world.inverted()@(obj.matrix_world@v.co)
                    for twist in secondary.get('twistBones',[]):
                        parent=twist['source'];amount=row[i].get(parent,0)
                        if amount<=1e-6:continue
                        b=rig.data.bones[parent];_,u=_segment_distance(p,b.head_local,b.tail_local)
                        fraction=.65*max(0,1-abs(u-.5)*2)
                        row[i][parent]=amount*(1-fraction);row[i][twist['bone']]=row[i].get(twist['bone'],0)+amount*fraction
                    row[i]=_normalize(row[i])
            _write_weights(obj,row)
            obj.parent=rig
            mod=next((m for m in obj.modifiers if m.type=='ARMATURE'),None)or obj.modifiers.new('New offline Rigify deform','ARMATURE');mod.object=rig;mod.use_deform_preserve_volume=False
            final=_weights(obj);missing=sum(not x for x in final)
            if missing:raise RuntimeError(f'{obj.name}: {missing} unweighted vertices remain')
            bad=sum(1 for weights in final for n,w in weights.items()if obj.get('region')=='robe_hem' and any(x in n for x in ('UpLeg','Leg','Foot','Toe')))
            report['clothLegInfluences']+=bad
            report['parts'].append({'name':obj.name,'region':obj.get('region'),'vertices':len(final),'heatOperatorError':error,'heatSucceeded':not error and not unweighted,'heatStdout':stdout,'unweightedAfterHeat':len(unweighted),'newHeatProxyTransferredVertices':transferred,'maxProxySurfaceDistanceM':transfer_max,'unweightedFallback':fallback,'fallbackMethod':'inverse distance to three eligible bind bone segments'if fallback else None,'unweightedFinal':missing,'maxInfluences':max(map(len,final),default=0),'maxNormalizationError':max((abs(sum(w.values())-1)for w in final),default=0),'robeLegInfluences':bad})
    finally:
        for b in rig.data.bones:b.use_deform=deform[b.name]
        if proxy:
            data=proxy.data;bpy.data.objects.remove(proxy,do_unlink=True);bpy.data.meshes.remove(data)
    if report['clothLegInfluences']:raise RuntimeError('Robe must not retain leg weights')
    return report


POSE_NAMES=('deep_squat','high_kick','split','arms_overhead','waist_left_60','waist_right_60','straight_punch','lunge','back_bend','side_kick','jump_tuck','fall_down')
POSE_LABELS=('深蹲','高踢腿','劈叉','双手举过头','左扭腰60度','右扭腰60度','出拳伸直','弓步','后仰','侧踢','跳跃收腿','倒地')


def _reset(rig):
    for p in rig.pose.bones:p.matrix_basis=Matrix.Identity(4)
    bpy.context.view_layer.update()


def apply_extreme_pose(rig,name,secondary=None):
    """Pose in anatomical world axes; do not assume a bone's local Euler axes."""
    _reset(rig);world=rig.matrix_world;inv=world.inverted()
    bone=lambda n:rig.pose.bones['mixamorig'+n]
    rest=lambda n:world@rig.data.bones['mixamorig'+n].head_local
    up=(rest('Head')-rest('Hips')).normalized();side=(rest('LeftUpLeg')-rest('RightUpLeg')).normalized();forward=side.cross(up).normalized()
    def aim(n,d):
        p=bone(n);m=world@p.matrix;current=m.to_quaternion()@Vector((0,1,0));q=current.rotation_difference(d.normalized())
        p.matrix=inv@Matrix.LocRotScale(m.translation,q@m.to_quaternion(),Vector((1,1,1)));bpy.context.view_layer.update()
    def turn(n,axis,degrees):
        p=bone(n);m=world@p.matrix;q=Quaternion(axis,math.radians(degrees));p.matrix=inv@Matrix.LocRotScale(m.translation,q@m.to_quaternion(),Vector((1,1,1)));bpy.context.view_layer.update()
    def shift(delta):
        p=bone('Hips');m=world@p.matrix;m.translation+=delta;p.matrix=inv@m;bpy.context.view_layer.update()
    def leg(s,thigh,shin):aim(s+'UpLeg',thigh);aim(s+'Leg',shin)
    if name=='deep_squat':
        shift(-up*.28)
        for s in ('Left','Right'):leg(s,forward*.9-up*.4,-forward*.9-up*.4)
        turn('Spine',side,18);turn('Spine1',side,12)
    elif name=='high_kick':leg('Left',forward*.86+up*.5,forward*.8+up*.6);turn('Spine1',side,-12)
    elif name=='split':
        shift(-up*.42);leg('Left',side-up*.05,side-up*.05);leg('Right',-side-up*.05,-side-up*.05)
    elif name=='arms_overhead':
        for s,sign in [('Left',1),('Right',-1)]:aim(s+'Arm',up+.12*side*sign);aim(s+'ForeArm',up+.08*side*sign)
    elif name in {'waist_left_60','waist_right_60'}:turn('Spine1',up,30 if name=='waist_left_60'else-30);turn('Spine2',up,30 if name=='waist_left_60'else-30)
    elif name=='straight_punch':aim('LeftArm',forward);aim('LeftForeArm',forward);aim('RightArm',-side*.3+forward*.5-up*.1);aim('RightForeArm',up*.8+forward*.3)
    elif name=='lunge':
        shift(-up*.22);leg('Left',forward*.9-up*.4,-up*.95-forward*.1);leg('Right',-forward*.8-up*.5,forward*.8-up*.5)
    elif name=='back_bend':turn('Spine',side,-15);turn('Spine1',side,-15);turn('Spine2',side,-10)
    elif name=='side_kick':leg('Left',side*.99+up*.1,side*.99+up*.1);turn('Spine1',forward,18)
    elif name=='jump_tuck':
        shift(up*.3)
        for s in ('Left','Right'):leg(s,forward*.9+up*.4,-forward*.8-up*.6)
        for s,sign in [('Left',1),('Right',-1)]:aim(s+'Arm',up*.6+side*sign*.7)
    elif name=='fall_down':turn('Hips',side,90);shift(-up*.55)
    else:raise ValueError(name)
    if secondary:
        # Same explicit counter-twist convention used when production actions
        # are baked. Primary bones are never rotated a second time.
        for row in secondary.get('twistBones',[]):
            q=rig.pose.bones[row['source']].rotation_quaternion.normalized();twist=Quaternion((q.w,0.,q.y,0.))
            if twist.magnitude<1e-8:twist=Quaternion()
            else:twist.normalize()
            if twist.w<0:twist.negate()
            angle=2*math.atan2(twist.y,twist.w)
            rig.pose.bones[row['bone']].rotation_quaternion=Quaternion(Vector(row['axis']),angle*row['localCounterTwistFraction'])
    bpy.context.view_layer.update()


def _geometry(parts):
    result={}
    for obj in parts:
        obj.data.calc_loop_triangles();tri=np.array([list(t.vertices)for t in obj.data.loop_triangles],dtype=np.int32)
        p=np.array([list(obj.matrix_world@v.co)for v in obj.data.vertices],dtype=np.float64)
        edges=p[tri[:,[1,2,0]]]-p[tri[:,[0,1,2]]];lengths=np.linalg.norm(edges,axis=2)
        result[obj.name]={'tri':tri,'bind':p,'lengths':lengths,'poly':np.array([t.polygon_index for t in obj.data.loop_triangles]),'adj':_adjacency(obj)}
    return result


def _measure(parts,rig,geometry,details=False):
    deps=bpy.context.evaluated_depsgraph_get();out={'problemTriangles':0,'totalTriangles':0,'maxEdgeRatio':1.,'minEdgeRatio':1.,'severity':0.,'parts':[]};badsets={};heat={}
    for obj in parts:
        data=geometry[obj.name];evaluated=obj.evaluated_get(deps);p=np.array([list(evaluated.matrix_world@v.co)for v in evaluated.data.vertices],dtype=np.float64)
        if len(p)!=len(data['bind']):raise RuntimeError('Validation requires topology-preserving modifiers')
        tri=data['tri'];lengths=np.linalg.norm(p[tri[:,[1,2,0]]]-p[tri[:,[0,1,2]]],axis=2)
        ratio=np.divide(lengths,data['lengths'],out=np.ones_like(lengths),where=data['lengths']>1e-8)
        mx=ratio.max(axis=1);mn=ratio.min(axis=1);bad=(mx>1.6)|(mn<.5)
        severity=np.maximum(mx/1.6,.5/np.maximum(mn,1e-8))-1
        count=int(bad.sum());out['problemTriangles']+=count;out['totalTriangles']+=len(tri)
        out['maxEdgeRatio']=max(out['maxEdgeRatio'],float(mx.max(initial=1)));out['minEdgeRatio']=min(out['minEdgeRatio'],float(mn.min(initial=1)));out['severity']=max(out['severity'],float(severity.max(initial=0)))
        badsets[obj.name]=set(map(int,np.unique(tri[bad])));heat[obj.name]=np.maximum(0,severity)
        delta=np.abs(lengths-data['lengths'])
        row={'name':obj.name,'region':obj.get('region'),'problemTriangles':count,'triangles':len(tri),'maxEdgeRatio':float(mx.max(initial=1)),'minEdgeRatio':float(mn.min(initial=1)),'maxAbsoluteEdgeLengthChangeM':float(delta.max(initial=0))}
        if details:
            worst=np.argsort(severity)[-8:][::-1];row['worst']=[{'triangle':int(i),'vertices':list(map(int,tri[i])),'maxRatio':float(mx[i]),'minRatio':float(mn[i]),'maxAbsoluteEdgeLengthChangeM':float(delta[i].max()),'longestRatioEdgeBindM':float(data['lengths'][i,int(ratio[i].argmax())]),'longestRatioEdgePosedM':float(lengths[i,int(ratio[i].argmax())]),'bindCentroid':list(map(float,data['bind'][tri[i]].mean(axis=0)))}for i in worst if severity[i]>0]
        out['parts'].append(row)
    out['problemTriangleRatio']=out['problemTriangles']/max(1,out['totalTriangles'])
    return out,badsets,heat


def _all_poses(parts,rig,geometry,details=False,secondary=None):
    rows=[];bad={o.name:set()for o in parts}
    for name,label in zip(POSE_NAMES,POSE_LABELS):
        apply_extreme_pose(rig,name,secondary);result,badsets,_=_measure(parts,rig,geometry,details)
        result.update({'pose':name,'label':label});rows.append(result)
        for n,v in badsets.items():bad[n].update(v)
    return rows,bad


def _score(rows):return sum(r['problemTriangles']for r in rows),max(r['severity']for r in rows)


def _restrict_influence_range(obj,rig,rows,indices):
    """Remove only geographically implausible main-bone outliers in hot areas.

    Authored garment/helper ranges are not inferred here.  A proposal is still
    measured on every pose and rolled back unless both quality scores improve.
    """
    if obj.get('region')in {'robe_hem','hair'}:return rows,0
    segments={b.name:(b.head_local.copy(),b.tail_local.copy())for b in rig.data.bones if b.name.startswith('mixamorig')}
    changed=0;inverse=rig.matrix_world.inverted()
    for i in indices:
        p=inverse@(obj.matrix_world@obj.data.vertices[i].co)
        distances={n:_segment_distance(p,*segments[n])[0]for n in rows[i]if n in segments}
        if not distances:continue
        nearest=min(distances.values());limit=max(.18,nearest*3+.04)
        kept={n:w for n,w in rows[i].items()if n not in distances or distances[n]<=limit}
        if kept and len(kept)<len(rows[i]):rows[i]=_normalize(kept);changed+=1
    return rows,changed


def _heat_material():
    m=bpy.data.materials.new('QA edge stretch heat');m.use_nodes=True;ns=m.node_tree.nodes;ns.clear();a=ns.new('ShaderNodeVertexColor');a.layer_name='StretchHeat';bs=ns.new('ShaderNodeBsdfPrincipled');bs.inputs['Roughness'].default_value=.85;o=ns.new('ShaderNodeOutputMaterial');m.node_tree.links.new(a.outputs['Color'],bs.inputs['Base Color']);m.node_tree.links.new(bs.outputs[0],o.inputs['Surface']);return m


def render_binding_inspection(parts,rig,secondary,outdir):
    """Render actual normalized weights plus the actual new bone locations.

    Surface colors blend by the stored four influences.  The skeleton overlay
    is QA-only curves, never exported or substituted for the character mesh.
    """
    from common import studio,clear_studio
    outdir=Path(outdir);outdir.mkdir(parents=True,exist_ok=True);_reset(rig)
    legend={'head':(.90,.66,.38),'arms':(.86,.32,.13),'legs':(.13,.36,.82),'trunk':(.15,.66,.70),'cloth':(.15,.76,.28),'sleeve':(.94,.55,.13),'hair':(.56,.18,.74),'twist':(.90,.20,.62)}
    def group(n):
        if n.startswith('cloth_'):return'cloth'
        if n.startswith('sleeve_'):return'sleeve'
        if n.startswith('hair_'):return'hair'
        if n.startswith('twist_'):return'twist'
        if any(s in n for s in ('Head','Neck')):return'head'
        if any(s in n for s in ('Leg','Foot','Toe')):return'legs'
        if any(s in n for s in ('Arm','Hand','Shoulder')):return'arms'
        return'trunk'
    saved={o.name:list(o.data.materials)for o in parts};hidden={o:o.hide_render for o in bpy.context.scene.objects if o.type=='MESH'and o not in parts}
    for obj in hidden:obj.hide_render=True
    mat=bpy.data.materials.new('QA bound influences');mat.use_nodes=True;ns=mat.node_tree.nodes;ns.clear();a=ns.new('ShaderNodeVertexColor');a.layer_name='BindingRegions';e=ns.new('ShaderNodeEmission');tr=ns.new('ShaderNodeBsdfTransparent');mix=ns.new('ShaderNodeMixShader');mix.inputs[0].default_value=.42;o=ns.new('ShaderNodeOutputMaterial');ls=mat.node_tree.links;ls.new(a.outputs['Color'],e.inputs['Color']);ls.new(tr.outputs[0],mix.inputs[1]);ls.new(e.outputs[0],mix.inputs[2]);ls.new(mix.outputs[0],o.inputs['Surface'])
    for obj in parts:
        rows=_weights(obj);attr=obj.data.color_attributes.get('BindingRegions')or obj.data.color_attributes.new(name='BindingRegions',type='FLOAT_COLOR',domain='CORNER');values=np.ones((len(obj.data.loops),4),dtype=np.float32)
        for loop in obj.data.loops:
            color=np.zeros(3)
            for n,w in rows[loop.vertex_index].items():color+=np.array(legend[group(n)])*w
            values[loop.index,:3]=color
        attr.data.foreach_set('color',values.ravel());obj.data.materials.clear();obj.data.materials.append(mat)
    rods=[];rod_materials={}
    for kind,color in [('main',(.74,.95,1.)),('aux',(1.,.79,.08)),('twist',(1.,.12,.58))]:
        m=bpy.data.materials.new('QA '+kind+' bones');m.use_nodes=True;n=m.node_tree.nodes;n.clear();e=n.new('ShaderNodeEmission');e.inputs['Color'].default_value=(*color,1);e.inputs['Strength'].default_value=1;o=n.new('ShaderNodeOutputMaterial');m.node_tree.links.new(e.outputs[0],o.inputs['Surface']);rod_materials[kind]=m
    for bone in rig.data.bones:
        if not bone.use_deform:continue
        curve=bpy.data.curves.new('QA '+bone.name,'CURVE');curve.dimensions='3D';curve.bevel_depth=.0018 if bone.name.startswith('mixamorig')else.003;curve.bevel_resolution=1;spline=curve.splines.new('POLY');spline.points.add(1)
        for p,v in zip(spline.points,[rig.matrix_world@bone.head_local,rig.matrix_world@bone.tail_local]):p.co=(*v,1)
        kind='twist'if bone.name.startswith('twist_')else'main'if bone.name.startswith('mixamorig')else'aux';curve.materials.append(rod_materials[kind]);obj=bpy.data.objects.new(curve.name,curve);bpy.context.scene.collection.objects.link(obj);rods.append(obj)
    scene,camera=studio(800,900);scene.cycles.samples=8;camera.data.ortho_scale=2.12;images=[]
    for name,pos in [('front',(0,-4,.95)),('threequarter',(2.8,-4,1.3))]:
        camera.location=pos;camera.rotation_euler=(Vector((0,0,.88))-camera.location).to_track_quat('-Z','Y').to_euler();path=outdir/('04-binding-'+name+'.png');scene.render.filepath=str(path);bpy.ops.render.render(write_still=True);images.append(str(path))
    for obj in rods:
        data=obj.data;bpy.data.objects.remove(obj,do_unlink=True);bpy.data.curves.remove(data)
    for obj in parts:
        obj.data.materials.clear()
        for m in saved[obj.name]:obj.data.materials.append(m)
        attr=obj.data.color_attributes.get('BindingRegions')
        if attr:obj.data.color_attributes.remove(attr)
    clear_studio()
    for obj,value in hidden.items():obj.hide_render=value
    result={'images':images,'surfaceLegend':legend,'boneOverlay':{'main':'cyan','auxiliaryClothSleeveHair':'gold','twist':'magenta'},'meaning':'Actual normalized influence blends on the new mesh, plus actual new bind-bone heads and tails; QA-only curves.'}
    (outdir/'binding-inspection.json').write_text(json.dumps(result,ensure_ascii=False,indent=2));return result


def _render_heat(parts,rig,geometry,outdir,prefix,secondary=None):
    from common import studio,clear_studio
    saved={o.name:list(o.data.materials)for o in parts};mat=_heat_material();renders=[]
    hidden={o:o.hide_render for o in bpy.context.scene.objects if o.type=='MESH'and o not in parts}
    for obj in hidden:obj.hide_render=True
    for obj in parts:obj.data.materials.clear();obj.data.materials.append(mat)
    scene,camera=studio(800,800);scene.cycles.samples=8
    for name,label in zip(POSE_NAMES,POSE_LABELS):
        apply_extreme_pose(rig,name,secondary);_,_,heat=_measure(parts,rig,geometry)
        for obj in parts:
            poly=np.zeros(len(obj.data.polygons));np.maximum.at(poly,geometry[obj.name]['poly'],heat[obj.name])
            attr=obj.data.color_attributes.get('StretchHeat')or obj.data.color_attributes.new(name='StretchHeat',type='FLOAT_COLOR',domain='CORNER')
            values=np.zeros((len(obj.data.loops),4),dtype=np.float32)
            for p in obj.data.polygons:
                value=min(1,float(poly[p.index])*2)
                color=(.70+.30*value,.04*(1-value),.025,1) if poly[p.index]>0 else(.07,.30,.42,1)
                for li in p.loop_indices:values[li]=color
            attr.data.foreach_set('color',values.ravel())
        bpy.context.view_layer.update();dg=bpy.context.evaluated_depsgraph_get();points=[o.evaluated_get(dg).matrix_world@v.co for o in parts for v in o.evaluated_get(dg).data.vertices]
        lo=Vector(tuple(min(v[k]for v in points)for k in range(3)));hi=Vector(tuple(max(v[k]for v in points)for k in range(3)));center=(lo+hi)*.5
        camera.location=center+Vector((3,-4,1.45));camera.rotation_euler=(center-camera.location).to_track_quat('-Z','Y').to_euler();camera.data.ortho_scale=max(hi.z-lo.z,hi.x-lo.x,hi.y-lo.y)*1.35
        path=Path(outdir)/(prefix+'-'+name+'.png');scene.render.filepath=str(path);bpy.ops.render.render(write_still=True);renders.append(str(path))
    for obj in parts:
        obj.data.materials.clear()
        for m in saved[obj.name]:obj.data.materials.append(m)
        attr=obj.data.color_attributes.get('StretchHeat')
        if attr:obj.data.color_attributes.remove(attr)
    clear_studio()
    for obj,value in hidden.items():obj.hide_render=value
    return renders


def validate_and_repair(parts,rig,secondary,outdir,*,max_rounds=5,render=True):
    """Measure 12 stress poses and retain a local edit only if metrics improve.

    This does not certify self-collision, foot sliding, or animation aesthetics.
    No forced rigid weights are used to manufacture a zero-stretch result.
    """
    outdir=Path(outdir);outdir.mkdir(parents=True,exist_ok=True)
    if rig.animation_data and (rig.animation_data.action or len(rig.animation_data.nla_tracks)):
        raise ValueError('Run deformation validation before baking actions; refusing to discard existing actions')
    _reset(rig)
    geometry=_geometry(parts);before,bad=_all_poses(parts,rig,geometry,True,secondary);best=before;rounds=[]
    if render:_render_heat(parts,rig,geometry,outdir,'04-before',secondary)
    for index in range(min(5,max(0,int(max_rounds)))):
        baseline={o.name:_weights(o)for o in parts};factor=(.30,.24,.18,.12,.07)[index];pruned=0
        for obj in parts:
            impacted=set(bad[obj.name])
            for i in tuple(impacted):impacted.update(geometry[obj.name]['adj'][i])
            candidate=_smooth(baseline[obj.name],geometry[obj.name]['adj'],impacted,factor)
            # Preserve authored ownership: no leg weights can enter the robe.
            if obj.get('region')=='robe_hem':
                candidate=[_normalize({n:w for n,w in row.items()if n=='mixamorigHips'or n.startswith('cloth_')})for row in candidate]
            elif index in (1,3):
                candidate,count=_restrict_influence_range(obj,rig,candidate,impacted);pruned+=count
            _write_weights(obj,candidate)
        candidate,newbad=_all_poses(parts,rig,geometry,secondary=secondary)
        old_count,old_severity=_score(best);count,severity=_score(candidate)
        accept=count<=old_count and severity<=old_severity+1e-7 and (count<old_count or severity<old_severity-1e-7)
        rounds.append({'round':index+1,'localSmoothingFactor':factor,'influenceRangePrunedVertices':pruned,'beforeProblemTrianglesAcrossPoses':old_count,'candidateProblemTrianglesAcrossPoses':count,'beforeWorstSeverity':old_severity,'candidateWorstSeverity':severity,'accepted':bool(accept)})
        if accept:best=candidate;bad=newbad
        else:
            for obj in parts:_write_weights(obj,baseline[obj.name])
        if _score(best)[0]==0:break
    final,_=_all_poses(parts,rig,geometry,True,secondary)
    manual=[]
    for row in final:
        for part in row['parts']:
            if part['problemTriangles']:manual.append({'pose':row['pose'],'label':row['label'],'region':part['region'],'object':part['name'],'problemTriangles':part['problemTriangles'],'maxEdgeRatio':part['maxEdgeRatio'],'minEdgeRatio':part['minEdgeRatio'],'inspectionImage':'04-after-'+row['pose']+'.png','examples':part.get('worst',[])})
    images=_render_heat(parts,rig,geometry,outdir,'04-after',secondary)if render else[]
    _reset(rig)
    total_tests=sum(row['totalTriangles']for row in final)
    report={'blender':bpy.app.version_string,'thresholds':{'maximumEdgeLengthRatio':1.6,'minimumEdgeLengthRatio':.5},'poseCount':12,'before':before,'rounds':rounds,'after':final,'beforeProblemTrianglesAcrossPoses':_score(before)[0],'afterProblemTrianglesAcrossPoses':_score(final)[0],'trianglePoseTests':total_tests,'beforeProblemTriangleRatioAcrossPoses':_score(before)[0]/max(1,total_tests),'afterProblemTriangleRatioAcrossPoses':_score(final)[0]/max(1,total_tests),'edgeStretchCheckPassed':not manual,'manualAttention':manual,'images':images,'limits':['Edge length ratio is measured from evaluated skinned vertices against this new mesh bind pose; it is not a triangle-area proxy.','These extreme poses are authored in anatomical world axes, independent of each bone local roll.','This test does not certify cloth/body intersection, hand grip, foot contact/sliding, or transition aesthetics. Those need separate action playback inspection.','Automatic cloth weights depend on the caller-reviewed garment split; a fused original outer surface may require manual reconstruction.','No physical iPhone performance test was performed by this Blender script.']}
    (outdir/'deformation-report.json').write_text(json.dumps(report,ensure_ascii=False,indent=2));return report

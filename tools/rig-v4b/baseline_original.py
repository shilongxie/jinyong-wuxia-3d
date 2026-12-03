"""Read-only old-skin baseline for models/qiaofeng.glb, Blender 4.5+.

blender -b -t 2 --python tools/rig-v4b/baseline_original.py -- [--no-render]

No rebinding, topology cleanup, smoothing, normalization of weights, or bone
pose conversion is performed. The original imported mesh and armature share
one rigid uniform parent normalization (1.75m / sole at world Z=0), preserving
all bind relationships. Mixamo ':' is removed from bone AND vertex-group
names together. Hash checks certify that vertex positions/topology, armature
rest matrices, and canonicalized old skin weights remain unchanged.
"""
from __future__ import annotations
import argparse,hashlib,json,pathlib,struct,sys
import bpy
from mathutils import Matrix,Vector
import numpy as np

ROOT=pathlib.Path(__file__).resolve().parents[2]
SCRIPT_DIR=pathlib.Path(__file__).resolve().parent
if str(SCRIPT_DIR)not in sys.path:sys.path.insert(0,str(SCRIPT_DIR))
import skin_validate


def _name(name):return name.replace('mixamorig:','mixamorig')


def _skin_hash(parts):
    digest=hashlib.sha256();stats=[]
    for obj in sorted(parts,key=lambda o:o.name):
        digest.update(obj.name.encode());groups={g.index:_name(g.name)for g in obj.vertex_groups}
        maximum=0;unweighted=0;maxnorm=0.
        for vertex in obj.data.vertices:
            values=sorted((groups[g.group],float(g.weight))for g in vertex.groups)
            digest.update(struct.pack('<I',vertex.index));maximum=max(maximum,len(values));unweighted+=not values
            maxnorm=max(maxnorm,abs(sum(w for _,w in values)-1))
            for name,weight in values:digest.update(name.encode()+b'\0'+struct.pack('<f',weight))
        stats.append({'mesh':obj.name,'vertices':len(obj.data.vertices),'maxInfluences':maximum,'unweightedVertices':int(unweighted),'maxWeightSumError':maxnorm})
    return digest.hexdigest(),stats


def _geometry_hash(parts):
    digest=hashlib.sha256()
    for obj in sorted(parts,key=lambda o:o.name):
        for vertex in obj.data.vertices:digest.update(struct.pack('<3f',*vertex.co))
        for poly in obj.data.polygons:digest.update(struct.pack('<I',len(poly.vertices)));digest.update(struct.pack('<'+'I'*len(poly.vertices),*poly.vertices))
    return digest.hexdigest()


def _rest_hash(rig):
    digest=hashlib.sha256()
    for bone in rig.data.bones:
        digest.update(_name(bone.name).encode()+b'\0')
        for row in bone.matrix_local:digest.update(struct.pack('<4f',*row))
    return digest.hexdigest()


def _world_points(parts,evaluated=False):
    dg=bpy.context.evaluated_depsgraph_get();out=[]
    for obj in parts:
        mesh=obj.evaluated_get(dg)if evaluated else obj
        out.extend(mesh.matrix_world@v.co for v in mesh.data.vertices)
    return out


def _bounds(points):
    return Vector(tuple(min(v[k]for v in points)for k in range(3))),Vector(tuple(max(v[k]for v in points)for k in range(3)))


def run_baseline(outdir=None,*,render=True):
    outdir=pathlib.Path(outdir or ROOT/'qa/rig/v4b/qiaofeng/original');outdir.mkdir(parents=True,exist_ok=True)
    path=ROOT/'models/qiaofeng.glb';source_sha=hashlib.sha256(path.read_bytes()).hexdigest()
    bpy.ops.wm.read_factory_settings(use_empty=True);bpy.ops.import_scene.gltf(filepath=str(path))
    imported=list(bpy.context.scene.objects);rigs=[o for o in imported if o.type=='ARMATURE']
    if len(rigs)!=1:raise RuntimeError('Baseline expects one original character rig')
    rig=rigs[0]
    # The importer may create a non-skinned Icosphere bone-display helper.
    # It is not a mesh node in the source GLB and must not change character
    # height or inflate the old mesh denominator by80 triangles.
    parts=[o for o in imported if o.type=='MESH'and any(m.type=='ARMATURE'and m.object==rig for m in o.modifiers)]
    if not parts:raise RuntimeError('Baseline expects the original skinned character surface')
    excluded=[{'mesh':o.name,'reason':'not bound to the original character rig; importer/display helper excluded',
               'triangles':sum(len(p.vertices)-2 for p in o.data.polygons)}for o in imported if o.type=='MESH'and o not in parts]
    for obj in imported:obj.animation_data_clear()
    rig.data.pose_position='POSE'
    for pb in rig.pose.bones:pb.matrix_basis=Matrix.Identity(4)
    for obj in parts:
        for mod in obj.modifiers:
            if mod.type=='ARMATURE':mod.use_deform_preserve_volume=False
    bpy.context.view_layer.update()
    weights_before,weight_stats=_skin_hash(parts);geometry_before=_geometry_hash(parts);rest_before=_rest_hash(rig)
    # Rename both sides of each skin reference; no weights are added or changed.
    rename={bone.name:_name(bone.name)for bone in rig.data.bones}
    for old,new in rename.items():
        if old!=new:rig.data.bones[old].name=new
    for obj in parts:
        for group in list(obj.vertex_groups):group.name=_name(group.name)
        obj['region']='original_fused_surface'
    bpy.context.view_layer.update()
    lo,hi=_bounds(_world_points(parts));height=hi.z-lo.z;factor=1.75/height
    center=Vector(((lo.x+hi.x)*.5,(lo.y+hi.y)*.5,lo.z))
    root=bpy.data.objects.new('Original_baseline_uniform_normalization',None);bpy.context.scene.collection.objects.link(root)
    for obj in imported:
        if obj.parent is None:obj.parent=root
    root.matrix_world=Matrix.Translation(-center*factor)@Matrix.Scale(factor,4)
    bpy.context.view_layer.update();normalized_lo,normalized_hi=_bounds(_world_points(parts))
    before_points=_world_points(parts);eval_points=_world_points(parts,True)
    rest_skin_error=max((a-b).length for a,b in zip(before_points,eval_points))
    if abs(normalized_hi.z-normalized_lo.z-1.75)>1e-5:raise RuntimeError('Baseline normalization height failed')
    if abs(normalized_lo.z)>1e-5:raise RuntimeError('Baseline sole is not on ground')
    if rest_skin_error>5e-5:raise RuntimeError('Old skin changed at rest during normalization: '+str(rest_skin_error))
    geometry=skin_validate._geometry(parts)
    rows,_=skin_validate._all_poses(parts,rig,geometry,details=True,secondary=None)
    for row in rows:
        row['problemTriangleFraction']=row['problemTriangles']/max(1,row['totalTriangles'])
        row['problemTrianglePercent']=100*row['problemTriangleFraction']
        for part in row['parts']:
            part['problemTriangleFraction']=part['problemTriangles']/max(1,part['triangles'])
            part['problemTrianglePercent']=100*part['problemTriangleFraction']
    images=skin_validate._render_heat(parts,rig,geometry,outdir,'original',None)if render else[]
    skin_validate._reset(rig)
    weights_after,_=_skin_hash(parts);geometry_after=_geometry_hash(parts);rest_after=_rest_hash(rig)
    unchanged={'sourceFile':hashlib.sha256(path.read_bytes()).hexdigest()==source_sha,
               'oldWeightsCanonicalNames':weights_before==weights_after,'meshCoordinatesAndTopology':geometry_before==geometry_after,
               'armatureRestMatrices':rest_before==rest_after}
    if not all(unchanged.values()):raise RuntimeError('Original baseline changed data: '+str(unchanged))
    total=sum(row['totalTriangles']for row in rows);bad=sum(row['problemTriangles']for row in rows)
    report={'blender':bpy.app.version_string,'source':str(path.relative_to(ROOT)),'sourceSha256':source_sha,
        'baseline':'untouched original Tripo skin; no rebinding or weight edits',
        'normalization':{'method':'common uniform parent transform; mesh and armature bind data not applied or modified',
          'uniformScale':factor,'heightMetres':normalized_hi.z-normalized_lo.z,'soleHeightMetres':normalized_lo.z,
          'restSkinMaxPositionErrorMetres':rest_skin_error},
        'bones':len(rig.data.bones),'bindTriangles':sum(len(o.data.loop_triangles)for o in parts),
        'excludedNonCharacterMeshes':excluded,
        'weights':weight_stats,'poseCount':len(rows),'poses':rows,'before':rows,
        'problemTrianglesAcrossPoses':bad,'testedTrianglesAcrossPoses':total,
        'aggregateProblemTriangleFraction':bad/max(1,total),'aggregateProblemTrianglePercent':100*bad/max(1,total),
        'oldWeightHashBefore':weights_before,'oldWeightHashAfter':weights_after,'unchanged':unchanged,
        'repairRounds':0,'rebindingPerformed':False,'preserveVolume':False,'images':images,
        'limits':['The source has a different triangle count from the new retopology. Compare per-pose bad-triangle fractions, not raw bad counts.',
          'Aggregate numerator and denominator repeat this mesh for all12 poses; they do not count unique surface triangles.',
          'The same anatomical world-axis extreme poses and 1.6 / 0.5 edge thresholds are used for old and new skin.',
          'LBS edge stretch does not certify garment/body collision, foot sliding, grip, shading, or action transitions.',
          'Rendering and colour attributes are diagnostic only; the original GLB is never overwritten.']}
    (outdir/'baseline-metrics.json').write_text(json.dumps(report,ensure_ascii=False,indent=2))
    print('ORIGINAL_BASELINE_PASS',json.dumps({'blender':report['blender'],'triangles':report['bindTriangles'],
        'aggregateProblemTrianglePercent':report['aggregateProblemTrianglePercent'],'unchanged':unchanged,'rendered':len(images)}),flush=True)
    return report


if __name__=='__main__':
    args=sys.argv[sys.argv.index('--')+1:]if'--'in sys.argv else[]
    parser=argparse.ArgumentParser();parser.add_argument('--out');parser.add_argument('--no-render',action='store_true');options=parser.parse_args(args)
    run_baseline(options.out,render=not options.no_render)

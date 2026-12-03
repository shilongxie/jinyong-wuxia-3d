"""Conservative seam cleanup on a derived, explicitly labelled pants mesh.

Original FBXs are never opened or saved here. Rebuilding a compact derived
mesh gives deterministic native-ID aliases and copies every shape-key point
by source index, rather than asking BMesh to guess correspondence.
"""
import collections
import math
import bpy
import numpy as np
from mathutils import Vector
from mathutils.kdtree import KDTree


def _coords(collection):
    values = np.empty(len(collection)*3, dtype=np.float32)
    collection.foreach_get('co', values)
    return values.reshape((-1, 3))


def _area(points):
    return sum((points[i]-points[0]).cross(points[i+1]-points[0]).length*.5
               for i in range(1, len(points)-1))


def _normal(points):
    value = sum(((points[i]-points[0]).cross(points[i+1]-points[0])
                 for i in range(1, len(points)-1)), Vector())
    return value.normalized() if value.length > 1e-15 else Vector()


def clean_pants_mesh(body, pants_native_ids, protected_native_ids=(), *,
                     merge_distance_m=.00125, area_epsilon_m2=1e-10,
                     fill_small_holes=True, max_hole_perimeter_m=.025,
                     max_hole_diameter_m=.010):
    """Weld only actual pants boundary points; return a complete change report.

    Every vertex outside pants_native_ids is protected automatically. Existing
    canonical positions and skin weights are retained, never averaged/repainted.
    Missing native IDs are reported, not interpreted as new geometry selections.
    """
    assert body.type == 'MESH'
    assert .001 <= merge_distance_m <= .0015, 'Expected a reviewed 1–1.5 mm seam tolerance'
    old = body.data
    native_attr, face_attr = old.attributes.get('nativeVertexId'), old.attributes.get('nativeFaceId')
    assert native_attr and native_attr.domain == 'POINT' and native_attr.data_type == 'INT'
    assert face_attr and face_attr.domain == 'FACE' and face_attr.data_type == 'INT'
    native = [x.value for x in native_attr.data]
    assert len(set(native)) == len(native), 'Ambiguous source nativeVertexId values'
    native_to_old = {value:index for index,value in enumerate(native)}
    pants = set(map(int, pants_native_ids))
    protected = (set(native)-pants) | set(map(int, protected_native_ids))
    allowed = {index for index,value in enumerate(native) if value in pants and value not in protected}
    assert allowed, 'No explicit unprotected pants vertices on this object'
    matrix = body.matrix_world.copy()
    scale = matrix.to_scale()
    assert min(scale) > .1 and max(scale) < 10, 'Use the already metre-normalized derived body, not raw centimetre FBX'
    basis = _coords(old.vertices)
    world = [matrix @ Vector(co) for co in basis]
    faces = []
    uv_names = [layer.name for layer in old.uv_layers]
    corner_normals = [tuple(n.vector) for n in old.corner_normals]
    edge_faces = collections.defaultdict(list)
    old_weights = [[(group.group, group.weight) for group in vertex.groups] for vertex in old.vertices]
    group_names = [group.name for group in body.vertex_groups]
    def restore_group_names():
        if [group.name for group in body.vertex_groups] != group_names:
            body.vertex_groups.clear()
            for name in group_names:
                body.vertex_groups.new(name=name)
    for polygon in old.polygons:
        ids = list(polygon.vertices)
        is_pants = all(index in allowed for index in ids)
        row = {'vertices':ids, 'oldIndex':polygon.index, 'nativeFaceId':face_attr.data[polygon.index].value,
               'material':polygon.material_index, 'smooth':polygon.use_smooth, 'pants':is_pants,
               'loops':list(polygon.loop_indices),
               'uv':{name:[tuple(old.uv_layers[name].data[i].uv) for i in polygon.loop_indices] for name in uv_names}}
        faces.append(row)
        for a,b in zip(ids, ids[1:]+ids[:1]):
            edge_faces[tuple(sorted((a,b)))].append(polygon.index)
    nonpants_face_vertices = {index for row in faces if not row['pants'] for index in row['vertices']}
    # A labelled waist vertex can also belong to an unlabelled upper-body
    # face. Treat that shared rim as protected, not as a trouser-only seam.
    protected.update(native[index] for index in nonpants_face_vertices)
    allowed.difference_update(nonpants_face_vertices)
    for row in faces:
        row['pants'] = row['pants'] and all(index in allowed for index in row['vertices'])
    candidates = set()
    for (a,b), linked in edge_faces.items():
        if len(linked) == 1 and faces[linked[0]]['pants']:
            candidates.update((a,b))
    tree = KDTree(len(candidates))
    for index,vertex in enumerate(sorted(candidates)):
        tree.insert(world[vertex], vertex)
    tree.balance()
    canonical = list(range(len(native)))
    claimed = set()
    aliases = []
    # No transitive flood merge: each alias must be within tolerance of its
    # unchanged canonical point, so a chain cannot collapse a longer cloth edge.
    for vertex in sorted(candidates, key=lambda i:native[i]):
        if vertex in claimed:
            continue
        nearby = [other for _,other,distance in tree.find_range(world[vertex], merge_distance_m)
                  if other not in claimed]
        for other in nearby:
            canonical[other] = vertex
            claimed.add(other)
            if other != vertex:
                aliases.append({'sourceNativeId':native[other], 'canonicalNativeId':native[vertex],
                                'distanceMetres':(world[other]-world[vertex]).length})
    removed, retained, seen = [], [], set()
    for row in faces:
        mapped = [canonical[i] for i in row['vertices']]
        reason = None
        if row['pants']:
            if len(set(mapped)) < 3:
                reason = 'collapsed_after_explicit_boundary_weld'
            elif _area([world[i] for i in mapped]) <= area_epsilon_m2:
                reason = 'certain_zero_area_or_sub_threshold_needle'
            elif tuple(sorted(mapped)) in seen:
                reason = 'identical_pants_face_after_weld'
            if reason:
                removed.append({'nativeFaceId':row['nativeFaceId'],'reason':reason})
                continue
            seen.add(tuple(sorted(mapped)))
        assert len(set(mapped)) == len(mapped), 'Refuse a non-simple retained polygon'
        retained.append({**row, 'vertices':mapped, 'added':False})
    # Identify oriented boundary cycles. An outer patch border is not a hole:
    # the proposed fill must agree with surrounding surface normals.
    boundary = collections.defaultdict(list)
    for row_index,row in enumerate(retained):
        for a,b in zip(row['vertices'],row['vertices'][1:]+row['vertices'][:1]):
            boundary[tuple(sorted((a,b)))].append((row_index,a,b))
    outgoing, incoming = collections.defaultdict(list), collections.defaultdict(list)
    for edge,links in boundary.items():
        if len(links)==1:
            row_index,a,b = links[0]
            if retained[row_index]['pants'] and a in allowed and b in allowed:
                outgoing[b].append((a,row_index))
                incoming[a].append(b)
    added, visited = [], set()
    if fill_small_holes:
        for start in sorted(outgoing):
            if start in visited or len(outgoing[start])!=1 or len(incoming[start])!=1:
                continue
            loop, neighbors, current = [], [], start
            while current not in loop and len(loop)<=12 and len(outgoing[current])==1 and len(incoming[current])==1:
                loop.append(current)
                current,row_index = outgoing[current][0]
                neighbors.append(row_index)
            visited.update(loop)
            if current!=start or not 3<=len(loop)<=12:
                continue
            points = [world[i] for i in loop]
            perimeter = sum((a-b).length for a,b in zip(points,points[1:]+points[:1]))
            diameter = max((a-b).length for a in points for b in points)
            if perimeter>max_hole_perimeter_m or diameter>max_hole_diameter_m or _area(points)<=area_epsilon_m2:
                continue
            surrounding = sum((_normal([world[i] for i in retained[j]['vertices']]) for j in neighbors), Vector())
            proposed = _normal(points)
            if surrounding.length<1e-8 or proposed.dot(surrounding.normalized())<.25:
                continue
            center = sum(points, Vector())/len(points)
            if max(abs((point-center).dot(proposed)) for point in points)>.001:
                continue
            anchor_index = min(neighbors, key=lambda j:(sum((world[i] for i in retained[j]['vertices']),Vector())/len(retained[j]['vertices'])-center).length)
            anchor = retained[anchor_index]
            a,b,c = [world[i] for i in anchor['vertices'][:3]]
            v0,v1 = b-a,c-a
            d00,d01,d11 = v0.dot(v0),v0.dot(v1),v1.dot(v1)
            denominator = d00*d11-d01*d01
            if abs(denominator)<1e-20:
                continue
            uv = {}
            for name in uv_names:
                ua,ub,uc = [Vector(value) for value in anchor['uv'][name][:3]]
                uv[name] = []
                for point in points:
                    v2=point-a
                    x=(d11*v2.dot(v0)-d01*v2.dot(v1))/denominator
                    y=(d00*v2.dot(v1)-d01*v2.dot(v0))/denominator
                    uv[name].append(tuple(ua+(ub-ua)*x+(uc-ua)*y))
            added.append({'vertices':loop,'oldIndex':None,'nativeFaceId':-1,'material':anchor['material'],
                          'smooth':anchor['smooth'],'pants':True,'loops':[],'uv':uv,'added':True,
                          'uvTransferAnchorNativeFaceId':anchor['nativeFaceId']})
    rows = retained+added
    survivors = [i for i in range(len(native)) if canonical[i]==i]
    assert (protected & set(native)) <= {native[i] for i in survivors}, 'A protected native ID entered the weld map'
    old_to_new = {old_index:new_index for new_index,old_index in enumerate(survivors)}
    new_faces = [[old_to_new[i] for i in row['vertices']] for row in rows]
    key_data, key_meta = {}, {}
    old_keys = old.shape_keys
    if old_keys:
        assert not old_keys.animation_data or not old_keys.animation_data.drivers, 'Copy driven keys explicitly before this operation'
        for key in old_keys.key_blocks:
            key_data[key.name] = _coords(key.data)
            key_meta[key.name] = {name:getattr(key,name) for name in ('value','slider_min','slider_max','interpolation','vertex_group','mute')}
            key_meta[key.name]['relative'] = key.relative_key.name
    # Preserve additional simple custom properties; fail instead of silently
    # discarding an unfamiliar protected layer.
    attributes = []
    skip = {'position','nativeVertexId','nativeFaceId','custom_normal'} | set(uv_names)
    for attr in old.attributes:
        if attr.is_internal or attr.name in skip:
            continue
        assert attr.domain in {'POINT','FACE','CORNER'}, 'Unsupported extra attribute domain: '+attr.name
        field = 'value' if attr.data_type in {'INT','FLOAT','BOOLEAN'} else 'color' if attr.data_type in {'FLOAT_COLOR','BYTE_COLOR'} else 'vector'
        values = [getattr(item,field) for item in attr.data]
        attributes.append((attr.name,attr.data_type,attr.domain,field,[tuple(v) if hasattr(v,'__len__') else v for v in values]))
    new = bpy.data.meshes.new(old.name+'_pants_cleaned')
    try:
        new.from_pydata([basis[i] for i in survivors], [], new_faces)
        for material in old.materials:
            new.materials.append(material)
        for polygon,row in zip(new.polygons,rows):
            polygon.material_index=row['material']
            polygon.use_smooth=row['smooth']
        vertex_attr=new.attributes.new('nativeVertexId','INT','POINT')
        for item,index in zip(vertex_attr.data,survivors):
            item.value=native[index]
        native_faces=new.attributes.new('nativeFaceId','INT','FACE')
        for item,row in zip(native_faces.data,rows):
            item.value=row['nativeFaceId']
        for name in uv_names:
            layer=new.uv_layers.new(name=name)
            for polygon,row in zip(new.polygons,rows):
                for loop_index,uv in zip(polygon.loop_indices,row['uv'][name]):
                    layer.data[loop_index].uv=uv
        if old.uv_layers:
            new.uv_layers.active_index=old.uv_layers.active_index
        source_loops=[index for row in rows for index in row['loops']]
        for name,kind,domain,field,values in attributes:
            attr=new.attributes.new(name,kind,domain)
            source_indices=survivors if domain=='POINT' else [row['oldIndex'] for row in rows] if domain=='FACE' else [i if not row['added'] else None for row in rows for i in (row['loops'] if not row['added'] else [None]*len(row['vertices']))]
            for item,index in zip(attr.data,source_indices):
                if index is not None:
                    setattr(item,field,values[index])
        normals=[]
        for row in rows:
            normals.extend([(0,0,0)]*len(row['vertices']) if row['pants'] else [corner_normals[i] for i in row['loops']])
        new.normals_split_custom_set(normals)
        body.data=new
        restore_group_names()
        for new_index,old_index in enumerate(survivors):
            for group,weight in old_weights[old_index]:
                body.vertex_groups[group].add([new_index],weight,'REPLACE')
        if old_keys:
            for name,coordinates in key_data.items():
                key=body.shape_key_add(name=name,from_mix=False)
                key.data.foreach_set('co',coordinates[survivors].reshape(-1))
                for property_name,value in key_meta[name].items():
                    if property_name!='relative':
                        setattr(key,property_name,value)
            for name,meta in key_meta.items():
                new.shape_keys.key_blocks[name].relative_key=new.shape_keys.key_blocks[meta['relative']]
            new.shape_keys.use_relative=old_keys.use_relative
            new.shape_keys.eval_time=old_keys.eval_time
            if old_keys.animation_data and old_keys.animation_data.action:
                new.shape_keys.animation_data_create()
                new.shape_keys.animation_data.action=old_keys.animation_data.action
        new.update()
        # Deform/shape-layer creation can reallocate Blender CustomData and
        # invalidate cached RNA attribute wrappers. Reacquire by name last.
        for item,index in zip(new.attributes['nativeVertexId'].data,survivors):
            item.value=native[index]
        for item,row in zip(new.attributes['nativeFaceId'].data,rows):
            item.value=row['nativeFaceId']
        copied_uv_loops=0
        for name in uv_names:
            layer=new.uv_layers[name]
            for polygon,row in zip(new.polygons,rows):
                if row['added']:
                    continue
                for loop_index,expected in zip(polygon.loop_indices,row['uv'][name]):
                    assert tuple(layer.data[loop_index].uv)==expected, 'Original UV changed: '+name
                    copied_uv_loops+=1
        # Assert every protected native point, weight and shape-key coordinate
        # is byte-identical after index compaction, including both fists.
        new_native={item.value:index for index,item in enumerate(new.attributes['nativeVertexId'].data)}
        assert len(new_native)==len(new.vertices), 'Native IDs did not survive data-layer creation'
        protected_present=protected & set(native)
        for native_id in protected_present:
            before_index,after_index=native_to_old[native_id],new_native[native_id]
            assert np.array_equal(np.asarray(new.vertices[after_index].co,dtype=np.float32),basis[before_index]), 'Protected Basis changed'
            assert [(g.group,g.weight) for g in new.vertices[after_index].groups]==old_weights[before_index], 'Protected skin weights changed'
        if old_keys:
            for name,coordinates in key_data.items():
                actual=_coords(new.shape_keys.key_blocks[name].data)
                for native_id in protected_present:
                    assert np.array_equal(actual[new_native[native_id]],coordinates[native_to_old[native_id]]), 'Protected shape key changed: '+name
        assert body.matrix_world==matrix
    except BaseException:
        body.data=old
        restore_group_names()
        if new.users==0:
            bpy.data.meshes.remove(new)
        raise
    report={'status':'derived_pants_cleanup_needs_pose_render_review','verticesBefore':len(native),'verticesAfter':len(new.vertices),
            'facesBefore':len(faces),'facesAfter':len(rows),'explicitPantsNativeIdsPresent':len(allowed),
            'missingRequestedPantsIds':sorted(pants-set(native)), 'boundaryCandidateVertices':len(candidates),
            'mergeDistanceMetres':merge_distance_m,'canonicalPositionPolicy':'unchanged original canonical; no averaging or weight repaint',
            'weldSourceIdAliases':aliases,'removedFaces':removed,
            'addedFaces':[{'nativeFaceId':-1,'nativeVertexIds':[native[i] for i in row['vertices']],
                           'uvTransferAnchorNativeFaceId':row['uvTransferAnchorNativeFaceId']} for row in added],
            'originalUVLoopsCopied':True,'newUVTransfer':'single adjacent pants triangle barycentric extrapolation',
            'retainedOriginalUVLoopsChecked':copied_uv_loops,
            'protectedNativeVerticesChecked':len(protected_present),'protectedBasisUnchanged':True,
            'protectedShapeKeysUnchanged':list(key_data),'protectedWeightsUnchanged':True,
            'sourceFBXWritten':False,'sourceBlendWritten':False,'shapeDriversCopied':False}
    return report

"""Read-only identity helpers shared by face-anchor authoring and motion QA."""
import hashlib
import json
import struct


def normalized_bone_name(name):
    return name.replace('mixamorig:', '').replace('mixamorig', '').lower()


def matrix_values(matrix):
    return [round(float(v), 6) for row in matrix for v in row]


def native_mesh_identity(obj, rig):
    """Vertex IDs may only be reused on the same static mesh/skin/bind identity.

    Pose evaluation is deliberately excluded: another action on the same native
    upload must compare identically, while a newly auto-rigged upload must not
    inherit anchors solely because its vertex count happens to match.
    """
    mesh = obj.data
    positions = hashlib.sha256()
    for vertex in mesh.vertices:
        positions.update(struct.pack('<3f', *vertex.co))
    topology = hashlib.sha256()
    for polygon in mesh.polygons:
        topology.update(struct.pack('<I', len(polygon.vertices)))
        topology.update(struct.pack('<%dI' % len(polygon.vertices), *polygon.vertices))
    groups = {g.index: normalized_bone_name(g.name) for g in obj.vertex_groups}
    weights = [[(groups[g.group], round(float(g.weight), 6)) for g in sorted(v.groups, key=lambda g: groups[g.group])]
               for v in mesh.vertices]
    binds = [(normalized_bone_name(b.name), normalized_bone_name(b.parent.name) if b.parent else None,
              matrix_values(b.matrix_local)) for b in sorted(rig.data.bones, key=lambda b: normalized_bone_name(b.name))]
    canonical = lambda value: json.dumps(value, separators=(',', ':'), ensure_ascii=True).encode()
    return {
        'vertexCount': len(mesh.vertices), 'polygonCount': len(mesh.polygons), 'loopCount': len(mesh.loops),
        'meshPositionSHA256': positions.hexdigest(), 'meshTopologySHA256': topology.hexdigest(),
        'skinWeightsSHA256': hashlib.sha256(canonical(weights)).hexdigest(),
        'skeletonBindSHA256': hashlib.sha256(canonical(binds)).hexdigest(),
        'meshObjectMatrix': matrix_values(obj.matrix_world), 'armatureObjectMatrix': matrix_values(rig.matrix_world),
    }


def anchor_weights(anchor, obj):
    ids = anchor.get('vertexIds')
    weights = anchor.get('barycentric')
    if not isinstance(ids, list) or len(ids) != 3 or len(set(ids)) != 3:
        raise ValueError('An anchor requires three distinct triangle vertex IDs')
    if any(not isinstance(i, int) or i < 0 or i >= len(obj.data.vertices) for i in ids):
        raise ValueError('Anchor vertex ID is outside this exact mesh')
    if not isinstance(weights, list) or len(weights) != 3:
        raise ValueError('An anchor requires three barycentric weights')
    if any(not isinstance(w, (int, float)) or w < -1e-5 or w > 1.00001 for w in weights) or abs(sum(weights)-1) > 1e-5:
        raise ValueError('Barycentric weights must be nonnegative and sum to one')
    face = anchor.get('polygonIndex')
    candidates = [obj.data.polygons[face]] if isinstance(face, int) and 0 <= face < len(obj.data.polygons) else obj.data.polygons
    if not any(len(p.vertices) == 3 and set(p.vertices) == set(ids) for p in candidates):
        raise ValueError('Anchor IDs do not identify an actual triangle on this mesh')
    return ids, weights

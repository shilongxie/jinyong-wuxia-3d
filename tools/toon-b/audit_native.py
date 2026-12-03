"""Audit an explicit new With Skin FBX against this character's native reference.

No pose retargeting or weight edits. Mesh identity includes rest vertices,
topology, UVs, object transform and skin weights; bind identity includes every
bone's parent/rest matrix and the armature object transform.
"""
import argparse, bpy, hashlib, json, pathlib, re, sys
import numpy as np
from mathutils import Matrix
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from import_native import signature, matrix, reset_pose


def sha(path):
    return hashlib.sha256(pathlib.Path(path).read_bytes()).hexdigest()


def digest(value):
    return hashlib.sha256(json.dumps(value, sort_keys=True, separators=(',', ':')).encode()).hexdigest()


def mesh_signature(obj):
    mesh = obj.data
    co = np.empty(len(mesh.vertices) * 3, dtype=np.float64)
    mesh.vertices.foreach_get('co', co)
    loops = np.empty(len(mesh.loops), dtype=np.int32)
    mesh.loops.foreach_get('vertex_index', loops)
    coordinates = hashlib.sha256(np.round(co, 5).astype('<f8').tobytes()).hexdigest()
    topology = hashlib.sha256(loops.astype('<i4').tobytes()).hexdigest()
    uvs = []
    for uv in mesh.uv_layers:
        data = np.empty(len(uv.data) * 2, dtype=np.float64)
        uv.data.foreach_get('uv', data)
        uvs.append(hashlib.sha256(np.round(data, 6).astype('<f8').tobytes()).hexdigest())
    names = {g.index: g.name for g in obj.vertex_groups}
    weights, excess, unweighted = hashlib.sha256(), 0, 0
    for v in mesh.vertices:
        groups = sorted((names[g.group], round(g.weight, 5)) for g in v.groups if g.weight > 0.00001)
        excess += len(groups) > 4
        unweighted += not groups
        weights.update(json.dumps(groups, separators=(',', ':')).encode() + b'\n')
    base_colors = []
    for material in mesh.materials:
        bs = next((n for n in material.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'), None) if material and material.use_nodes else None
        socket = bs.inputs['Base Color'] if bs else None
        image = socket.links[0].from_node.image if socket and socket.is_linked and socket.links[0].from_node.type == 'TEX_IMAGE' else None
        assert image is not None and min(image.size) > 0, 'Missing live Base Color image: ' + obj.name
        base_colors.append({'name': image.name, 'size': list(image.size), 'packed': bool(image.packed_file), 'packedSHA256': hashlib.sha256(image.packed_file.data).hexdigest() if image.packed_file else None})
    identity = {'vertices': len(mesh.vertices), 'triangles': sum(len(p.vertices) - 2 for p in mesh.polygons), 'coordinatesSHA256': coordinates, 'topologySHA256': topology, 'uvSHA256': sorted(uvs), 'weightsSHA256': weights.hexdigest(), 'objectMatrix': matrix(obj), 'baseColorSHA256': sorted(r['packedSHA256'] for r in base_colors if r['packedSHA256'])}
    return {'name': obj.name, 'identity': identity, 'meshSkinSHA256': digest(identity), 'baseColorImages': base_colors, 'verticesOver4Weights': excess, 'unweightedVertices': unweighted}


def main():
    p = argparse.ArgumentParser()
    p.add_argument('input')
    p.add_argument('output')
    p.add_argument('--id', required=True, choices=['qiaofeng', 'duanyu'])
    p.add_argument('--reference', required=True)
    p.add_argument('--batch', '--native-dir', dest='batch', default='mixamo')
    p.add_argument('--establish-reference', action='store_true')
    args = p.parse_args(sys.argv[sys.argv.index('--') + 1:])
    src, out, ref = map(lambda v: pathlib.Path(v).resolve(), [args.input, args.output, args.reference])
    assert src.suffix.lower() == '.fbx' and src != out
    assert re.fullmatch(r'mixamo(?:-[a-z0-9_-]+)?', args.batch), 'Invalid own-character native batch'
    own_dir = pathlib.Path(__file__).resolve().parents[2] / 'assets/models/source/toon-b' / args.id / args.batch
    assert src.is_relative_to(own_dir), 'Archive via intake_native.cjs into this exact character directory first'
    assert ref.is_relative_to(own_dir), 'Use a separate reference inside this exact character/batch; never compare OBJ v2 to failed FBX v1 vertex order'
    ledger = json.loads((own_dir / 'intake.json').read_text())
    source_hash = sha(src)
    matching = [x for x in ledger['entries'] if x['sourceSHA256'] == source_hash]
    assert ledger['id'] == args.id and matching, 'FBX absent from this character intake ledger'
    assert all(x['expectedStaticUploadSHA256'] == sha(x.get('sourceUploadPath', own_dir.parent / 'upload.fbx')) for x in matching), 'Static upload changed since intake'
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.fbx(filepath=str(src), automatic_bone_orientation=False)
    rigs = [o for o in bpy.context.scene.objects if o.type == 'ARMATURE']
    meshes = [o for o in bpy.context.scene.objects if o.type == 'MESH']
    assert len(rigs) == 1 and meshes, 'Exactly one native rig and With Skin mesh required'
    rig = rigs[0]
    actions = [{'name': a.name, 'frames': list(a.frame_range)} for a in bpy.data.actions]
    assert actions, 'No animation action'
    rig.animation_data_clear()
    reset_pose(rig)
    rig.data.pose_position = 'REST'
    bpy.context.view_layer.update()
    normalized = {b.name.split(':')[-1].removeprefix('mixamorig'): b.name for b in rig.data.bones}
    required = ['Hips', 'Head', 'LeftUpLeg', 'RightUpLeg', 'LeftArm', 'RightArm', 'LeftHand', 'RightHand', 'LeftFoot', 'RightFoot']
    assert all(x in normalized for x in required), 'Missing standard humanoid bones'
    fingers = [x for x in normalized if any(part in x for part in ['Thumb', 'Index', 'Middle', 'Ring', 'Pinky'])]
    missing_fingers = [side + 'Hand' + digit + str(joint)
                       for side in ['Left', 'Right']
                       for digit in ['Thumb', 'Index', 'Middle', 'Ring', 'Pinky']
                       for joint in [1, 2, 3]
                       if side + 'Hand' + digit + str(joint) not in normalized]
    bind, transform = signature(rig), matrix(rig)
    mesh_rows = [mesh_signature(o) for o in meshes]
    upload_report = json.loads((own_dir.parent / 'upload.upload.json').read_text())
    expected_triangles = sum(m['triangles'] for m in upload_report['meshes'])
    actual_triangles = sum(r['identity']['triangles'] for r in mesh_rows)
    assert actual_triangles == expected_triangles, 'Native skin triangle count differs from this exact static upload; refuse a possible wrong-character first reference'
    identity = {'bind': bind, 'armatureObjectMatrix': transform, 'meshSkinSHA256': sorted(r['meshSkinSHA256'] for r in mesh_rows)}
    report = {'id': args.id, 'source': str(src), 'sourceSHA256': source_hash, 'sourceStaticUploadSHA256': matching[0]['expectedStaticUploadSHA256'], 'sourceUnchanged': sha(src) == source_hash, 'matchesStaticUploadTriangleCount': actual_triangles == expected_triangles, 'staticUploadTriangles': expected_triangles, 'boneCount': len(rig.data.bones), 'fingerBoneCount': len(fingers), 'fullFingerChainsPresent': not missing_fingers, 'missingFingerBones': missing_fingers, 'fingerQualityStatus': 'requires_native_pose_visual_review' if missing_fingers else 'bone_presence_only_not_deformation_QA', 'sourceFPS': bpy.context.scene.render.fps / bpy.context.scene.render.fps_base, 'actions': actions, 'meshes': mesh_rows, 'identity': identity, 'identitySHA256': digest(identity), 'runtimeRetargeting': False, 'limitations': ['The first reference requires exact-upload UI provenance and visual confirmation; matching rest geometry cannot certify it by itself.', 'Matching mesh and bind does not certify cloth collision, deformation quality, high-kick posture or final rendered frames.', 'An incomplete finger rig is recorded explicitly; missing bones are never invented or certified as a complete Standard skeleton.']}
    if args.establish_reference:
        assert not ref.exists(), 'Reference already exists; never overwrite it'
        report['status'] = 'reference_established_needs_first_character_visual_QA'
        ref.parent.mkdir(parents=True, exist_ok=True)
        ref.write_text(json.dumps(report, ensure_ascii=False, indent=2))
    else:
        reference = json.loads(ref.read_text())
        assert reference['id'] == args.id and reference['sourceStaticUploadSHA256'] == report['sourceStaticUploadSHA256'], 'Different character/upload reference'
        report['bindMatches'] = reference['identity']['bind'] == bind
        report['armatureTransformMatches'] = reference['identity']['armatureObjectMatrix'] == transform
        report['meshSkinMatches'] = reference['identity']['meshSkinSHA256'] == identity['meshSkinSHA256']
        report['status'] = 'native_identity_matches' if all(report[k] for k in ['bindMatches', 'armatureTransformMatches', 'meshSkinMatches']) else 'rejected_native_identity_mismatch'
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(report, ensure_ascii=False, indent=2))
    print('NATIVE_AUDIT', json.dumps({k: report[k] for k in ['id', 'status', 'boneCount', 'fingerBoneCount', 'identitySHA256']}), flush=True)
    assert report['status'] != 'rejected_native_identity_mismatch', 'REFUSE native mesh/bind/object mismatch; inspect JSON and reacquire on exact character'


if __name__ == '__main__':
    main()

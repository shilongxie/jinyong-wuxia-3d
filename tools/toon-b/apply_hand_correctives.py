"""Offline, identity-locked Duan Yu fist correctives on the original mesh.

Install before garment separation, or preserve nativeVertexId POINT/INT data.
Every shape starts from Basis (from_mix=False), never the other active fist.
No source FBX is saved, no geometry is added, and no runtime constraint is used.
"""
import hashlib, json, pathlib, struct
from mathutils import Vector


def normalized(name):
    return name.replace('mixamorig:', '').replace('mixamorig', '').lower()


def topology_sha(mesh):
    digest = hashlib.sha256()
    for polygon in mesh.polygons:
        digest.update(struct.pack('<I', len(polygon.vertices)))
        digest.update(struct.pack('<%dI' % len(polygon.vertices), *polygon.vertices))
    return digest.hexdigest()


def install_hand_correctives(obj, rig, patch_path):
    patch_path = pathlib.Path(patch_path)
    payload = patch_path.read_bytes()
    digest = hashlib.sha256(payload).hexdigest()
    patch = json.loads(payload)
    assert patch['status'] == 'internally_reviewed_hand_closeup_candidate'
    if obj.get('toon_hand_patch_sha256'):
        assert obj['toon_hand_patch_sha256'] == digest, 'A different hand patch is already installed'
        return {'alreadyInstalled': True, 'patchSHA256': digest}
    mesh = obj.data
    count = patch['nativeIdentity']['vertexCount']
    attribute = mesh.attributes.get('nativeVertexId')
    if len(mesh.vertices) == count and topology_sha(mesh) == patch['nativeIdentity']['meshTopologySHA256']:
        if attribute is None:
            attribute = mesh.attributes.new(name='nativeVertexId', type='INT', domain='POINT')
            for index, item in enumerate(attribute.data):
                item.value = index
        mapping = {item.value: index for index, item in enumerate(attribute.data)}
        assert all(mapping.get(index) == index for index in range(count)), 'Native IDs unexpectedly reordered'
    else:
        assert attribute is not None and attribute.domain == 'POINT', 'Install before cloth split, or preserve nativeVertexId'
        mapping = {item.value: index for index, item in enumerate(attribute.data)}
        assert len(mapping) == len(mesh.vertices), 'Ambiguous duplicate native IDs in this object'
    bones = {normalized(b.name): b for b in rig.data.bones}
    for name, expected in patch['handBindMatrices'].items():
        actual = [round(float(v), 5) for row in bones[name].matrix_local for v in row]
        assert actual == expected, 'Hand bind changed; this patch is not a retargeting tool'
    # Check selected original positions even if an independent cloth patch has
    # changed garment vertices or added garment bones elsewhere on the body.
    for hand in patch['hands'].values():
        for row in hand['mask']:
            assert row['id'] in mapping, 'Hand vertex disappeared during separation'
            assert (mesh.vertices[mapping[row['id']]].co-Vector(row['originalRestXYZ'])).length < 1e-6, 'Hand Basis changed; refuse mismatched native IDs'
    if not mesh.shape_keys:
        obj.shape_key_add(name='Basis', from_mix=False)
    for side, hand in patch['hands'].items():
        ids = [mapping[row['id']] for row in hand['mask']]
        group = next(g for g in obj.vertex_groups if normalized(g.name) == side+'hand')
        # The source's single Index chain incorrectly pulls the whole hand web.
        # Replace it on these explicit reviewed skin vertices, do not add a
        # second bend on top of it. Forearm/garment vertices outside this mask
        # retain their original weights.
        for vertex_group in obj.vertex_groups:
            vertex_group.remove(ids)
        group.add(ids, 1, 'REPLACE')
        name = 'duanyu_fist_'+side[0].upper()
        assert name not in mesh.shape_keys.key_blocks, 'Duplicate fist shape'
        key = obj.shape_key_add(name=name, from_mix=False)
        for row in hand['corrections']:
            key.data[mapping[row['id']]].co += Vector(row['deltaLocal'])
        key.value = 1
    obj['toon_hand_patch_sha256'] = digest
    obj['toon_hand_activation'] = json.dumps(patch['activation'])
    obj['toon_hand_patch_source'] = str(patch_path.resolve())
    return {'patchSHA256': digest, 'addedGeometry': False,
            'verticesByHand': {side:len(hand['mask']) for side,hand in patch['hands'].items()},
            'nativeVertexIdPreserved': True, 'fromMix': False}


def set_hand_correctives(scene, source_action, source_frame=None):
    """Call after action selection and before dependency graph/render update.

    Include outline hulls: their data is copied from the same corrected mesh.
    Action-dependent values are baked to rendered frames, never shipped as JS
    palm guesses or runtime bone constraints.
    """
    for obj in scene.objects:
        if obj.type != 'MESH' or not obj.data.shape_keys:
            continue
        keys = obj.data.shape_keys.key_blocks
        if not any(name in keys for name in ('duanyu_fist_L','duanyu_fist_R')):
            continue
        activation = json.loads(obj.get('toon_hand_activation', '{}'))
        role = str(source_action).lower()
        default = 1 if any(tag in role for tag in ('idle','punch','jab','hook','elbow','combo')) else .15
        value = activation.get(source_action, default)
        for name in ('duanyu_fist_L','duanyu_fist_R'):
            if name in keys:
                keys[name].value = value

"""Prepare a single character's own Mixamo motions, refusing bind mismatch.

blender -b -t 3 --python tools/toon-b/import_native.py -- spec.json prepared.blend

The spec contains skin + clips, all downloaded on this exact character. No
retargeting, guessed axes, or edits to the original FBXs are performed.
"""
import bpy, hashlib, json, pathlib, sys
from mathutils import Matrix, Vector


def reset_pose(rig):
    """An unbound action leaves its last evaluated pose in Blender's channels.

    Native clips can omit finger/cloth tracks. Start from the actual rest bones
    before measuring the skin or sampling another clip, never the previous
    action's last pose. This changes pose channels only, not any bind matrix.
    """
    for bone in rig.pose.bones:
        bone.matrix_basis = Matrix.Identity(4)


def signature(rig):
    return {b.name: {"parent": b.parent.name if b.parent else None,
                     "bind": [round(v, 5) for row in b.matrix_local for v in row]}
            for b in rig.data.bones}


def matrix(obj):
    return [round(v, 5) for row in obj.matrix_world for v in row]


def sha(path):
    return hashlib.sha256(pathlib.Path(path).read_bytes()).hexdigest()


def mesh_points(objects):
    """Evaluated vertex positions, avoiding rotated bounding-box sole errors."""
    graph = bpy.context.evaluated_depsgraph_get()
    return [evaluated.matrix_world @ vertex.co
            for obj in objects if obj.type == 'MESH'
            for evaluated in [obj.evaluated_get(graph)]
            for vertex in evaluated.data.vertices]


def native_action(rig, action, entry):
    rig.animation_data.action = None
    reset_pose(rig)
    rig.animation_data.action = action
    slots = getattr(action, 'slots', None)
    if slots:
        slot = slots.get(entry.get('actionSlot')) if entry.get('actionSlot') else None
        if slot is None:
            assert len(slots) == 1, 'Ambiguous native action slot'
            slot = slots[0]
        rig.animation_data.action_slot = slot


def main():
    args = sys.argv[sys.argv.index('--') + 1:]
    spec_path, output = map(pathlib.Path, args[:2])
    spec = json.loads(spec_path.read_text())
    assert spec.get('id') in {'qiaofeng', 'duanyu'}
    assert spec.get('sourceOwnership') == 'same_character_native', 'Own-character Mixamo FBXs required'
    output.parent.mkdir(parents=True, exist_ok=True)
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.fbx(filepath=str(pathlib.Path(spec['skin']).resolve()), automatic_bone_orientation=False)
    source = set(bpy.context.scene.objects)
    rigs = [o for o in source if o.type == 'ARMATURE']
    assert len(rigs) == 1, 'Expected exactly one character armature'
    rig = rigs[0]
    names = set(rig.data.bones)
    for short in ['Hips', 'LeftUpLeg', 'RightArm', 'LeftFoot', 'RightFoot', 'Head']:
        assert any(b.name in {'mixamorig' + short, 'mixamorig:' + short} for b in names), short
    expected, transform = signature(rig), matrix(rig)
    rig.animation_data_clear()
    reset_pose(rig)
    bpy.context.view_layer.update()
    for action in list(bpy.data.actions):
        bpy.data.actions.remove(action)
    rig.animation_data_create()
    report = {'id': spec['id'], 'status': spec.get('status', 'awaiting_review'),
              'runtimeRetargeting': False, 'sourceSkin': str(spec['skin']),
              'sourceSkinSHA256': sha(spec['skin']), 'nativeBatch': spec.get('nativeBatch'),
              'skeletonBones': len(rig.data.bones),
              'fingerBoneNames': [b.name for b in rig.data.bones if any('hand' + digit in b.name.lower() for digit in ('thumb', 'index', 'middle', 'ring', 'pinky'))],
              'clips': {}}
    for name, entry in spec['clips'].items():
        entry = {'file': entry} if isinstance(entry, str) else entry
        path = pathlib.Path(entry['file']).resolve()
        before, old_actions = set(bpy.data.objects), set(bpy.data.actions)
        bpy.ops.import_scene.fbx(filepath=str(path), automatic_bone_orientation=False)
        added = set(bpy.data.objects) - before
        armatures = [o for o in added if o.type == 'ARMATURE']
        assert len(armatures) == 1, str(path)
        src = armatures[0]
        assert signature(src) == expected, 'REFUSE bind mismatch: ' + name
        assert matrix(src) == transform, 'REFUSE object-axis/scale mismatch: ' + name
        action = src.animation_data.action if src.animation_data else None
        assert action is not None, 'No motion: ' + name
        slot = getattr(src.animation_data, 'action_slot', None)
        action.name = name
        action.use_fake_user = True
        report['clips'][name] = {'file': str(path), 'sha256': sha(path),
                                 'range': list(action.frame_range),
                                 'sourceFPS': bpy.context.scene.render.fps / bpy.context.scene.render.fps_base,
                                 'actionSlot': slot.identifier if slot else None,
                                 'bindMatches': True}
        for obj in added:
            bpy.data.objects.remove(obj, do_unlink=True)
        for extra in set(bpy.data.actions) - old_actions - {action}:
            bpy.data.actions.remove(extra)
    root = bpy.data.objects.new('ToonCharacter', None)
    bpy.context.scene.collection.objects.link(root)
    for obj in source:
        if obj.parent is None:
            obj.parent = root
    rig.animation_data.action = None
    reset_pose(rig)
    bpy.context.view_layer.update()
    names = {b.name.replace('mixamorig:', '').replace('mixamorig', ''): b for b in rig.data.bones}
    ankles = sum((rig.matrix_world @ names[s].head_local for s in ('LeftFoot', 'RightFoot')), Vector()) * .5
    rest_up = (rig.matrix_world @ names['Head'].tail_local) - ankles
    assert rest_up.length > .01, 'Degenerate rest skeleton height'
    rest_up.normalize()
    points = mesh_points(source)
    assert points, 'No skinned body'
    low, high = min(p.dot(rest_up) for p in points), max(p.dot(rest_up) for p in points)
    assert high > low
    root.scale = (spec.get('height', 1.75) / (high - low),) * 3
    # A native FBX may have its rest body lying along world -Y while its own
    # animation makes it upright. Keep every bind/action transform untouched.
    # Only uniform scale is derived from the mesh's own rest head/ankle axis;
    # ground offset is measured on an actual native reference frame.
    ground_clip = spec.get('groundReferenceClip', 'idle' if 'idle' in spec['clips'] else next(iter(spec['clips'])))
    ground_action = bpy.data.actions[ground_clip]
    native_action(rig, ground_action, report['clips'][ground_clip])
    start = float(ground_action.frame_range[0])
    bpy.context.scene.frame_set(int(start), subframe=start % 1)
    bpy.context.view_layer.update()
    pose_names = {b.name.replace('mixamorig:', '').replace('mixamorig', ''): b for b in rig.pose.bones}
    native_torso = rig.matrix_world.to_3x3() @ (pose_names['Head'].head - pose_names['Hips'].head)
    assert native_torso.normalized().z >= .5, 'Native first pose not world-Z upright; inspect source axes'
    native_floor = min(p.z for p in mesh_points(source))
    root.location.z = -native_floor
    bpy.context.view_layer.update()
    report['normalization'] = {
        'restMeshHeadAnkleAxis': list(rest_up), 'restMeshHeightAlongAxis': high - low,
        'uniformScale': root.scale.x, 'groundReferenceClip': ground_clip,
        'groundReferenceSourceFrame': start, 'nativeReferenceFloorBeforeOffset': native_floor,
        'nativeFirstFrameTorsoWorldZDot': native_torso.normalized().z,
        'groundRootZ': root.location.z, 'bindAxesChanged': False,
        'nativeActionTransformsChanged': False,
    }
    scene = bpy.context.scene
    scene['toon_spec'] = json.dumps(spec)
    scene['toon_report'] = json.dumps(report)
    scene['toon_rig'] = rig.name
    scene['toon_root'] = root.name
    scene['toon_model_meshes'] = json.dumps([o.name for o in source if o.type == 'MESH'])
    bpy.ops.wm.save_as_mainfile(filepath=str(output.resolve()))
    output.with_suffix('.inputs.json').write_text(json.dumps(report, ensure_ascii=False, indent=2))
    print('TOON_NATIVE_PREPARED', output, flush=True)


if __name__ == '__main__':
    main()

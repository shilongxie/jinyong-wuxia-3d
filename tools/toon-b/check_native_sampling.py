"""Tiny synthetic Blender regression check; this is not character motion QA.

No model import, render, retarget, or source mutation is performed.
"""
import bpy
import importlib.util
import json
import pathlib
import sys
from mathutils import Matrix


def module(path):
    spec = importlib.util.spec_from_file_location(path.stem, path)
    out = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(out)
    return out


def main():
    root = pathlib.Path(__file__).resolve().parent
    renderer = module(root / 'render_frames.py')
    importer = module(root / 'import_native.py')
    bpy.ops.wm.read_factory_settings(use_empty=True)
    data = bpy.data.armatures.new('SyntheticNativeBones')
    rig = bpy.data.objects.new('SyntheticNativeRig', data)
    bpy.context.scene.collection.objects.link(rig)
    bpy.context.view_layer.objects.active = rig
    rig.select_set(True)
    bpy.ops.object.mode_set(mode='EDIT')
    for i, name in enumerate(('Hips', 'Finger', 'Cloth')):
        bone = data.edit_bones.new(name)
        bone.head, bone.tail = (i * .1, 0, 1), (i * .1, 0, 1.1)
    bpy.ops.object.mode_set(mode='OBJECT')
    rig.animation_data_create()
    for bone in rig.pose.bones:
        bone.rotation_mode = 'QUATERNION'
    for name in ('Finger', 'Cloth'):
        bone = rig.pose.bones[name]
        bone.rotation_quaternion = (0.9238795, 0.3826834, 0, 0)
        bone.keyframe_insert('rotation_quaternion', frame=1)
    a = rig.animation_data.action
    a.name = 'SyntheticNativeWithFingerAndCloth'
    a_slot = rig.animation_data.action_slot.identifier
    a.use_fake_user = True
    rig.animation_data.action = None
    importer.reset_pose(rig)
    rig.pose.bones['Hips'].location.z = .12
    rig.pose.bones['Hips'].keyframe_insert('location', frame=1)
    b = rig.animation_data.action
    b.name = 'SyntheticNativeHipsOnly'
    b_slot = rig.animation_data.action_slot.identifier
    rest = importer.signature(rig)
    renderer.use_native_action(rig, a, {'actionSlot': a_slot})
    bpy.context.scene.frame_set(1)
    bpy.context.view_layer.update()
    assert abs(rig.pose.bones['Finger'].rotation_quaternion.x) > .3
    assert abs(rig.pose.bones['Cloth'].rotation_quaternion.x) > .3
    renderer.use_native_action(rig, b, {'actionSlot': b_slot})
    bpy.context.scene.frame_set(1)
    bpy.context.view_layer.update()
    for name in ('Finger', 'Cloth'):
        assert all(abs(x-y) < 1e-6 for row_a, row_b in zip(rig.pose.bones[name].matrix_basis, Matrix.Identity(4)) for x,y in zip(row_a,row_b)), name
    assert abs(rig.pose.bones['Hips'].location.z - .12) < 1e-6
    assert importer.signature(rig) == rest
    rig.animation_data.action = None
    importer.reset_pose(rig)
    bpy.context.view_layer.update()
    assert importer.signature(rig) == rest
    assert rig.pose.bones['Hips'].location.length < 1e-6
    report = {
        'technicalTestOnly': True,
        'finalCharactersVerified': False,
        'blender': bpy.app.version_string,
        'checks': {
            'keyedFingerAndClothTracksPreserved': True,
            'unkeyedChannelsResetOnActionChange': True,
            'nativeLayeredActionSlotAssigned': True,
            'bindMatricesUnchanged': True,
            'poseResetBeforeRestMeasurement': True,
        },
    }
    args = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
    if args:
        output = pathlib.Path(args[0])
        output.parent.mkdir(parents=True, exist_ok=True)
        output.write_text(json.dumps(report, indent=2) + '\n')
    print('NATIVE_SAMPLING_CHECK', json.dumps(report), flush=True)


if __name__ == '__main__':
    main()

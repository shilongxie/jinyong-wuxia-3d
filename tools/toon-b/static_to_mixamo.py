"""Normalize a NEW approved Tripo static GLB into textured Mixamo upload FBX.

blender -b -t 3 --python static_to_mixamo.py -- input.glb output.fbx --id qiaofeng --yaw 0

No mesh guessing, pose/shape edits, retopology, recolouring or source overwrite.
Yaw is an explicit, reviewed rotation, not inferred from geometry.
"""
import argparse, bpy, hashlib, json, math, pathlib, sys
from mathutils import Matrix, Vector


def main():
    p = argparse.ArgumentParser()
    p.add_argument('input')
    p.add_argument('output')
    p.add_argument('--id', required=True, choices=['qiaofeng', 'duanyu'])
    p.add_argument('--yaw', type=float, default=0)
    p.add_argument('--height', type=float, default=1.75)
    args = p.parse_args(sys.argv[sys.argv.index('--') + 1:])
    src, out = pathlib.Path(args.input).resolve(), pathlib.Path(args.output).resolve()
    assert src != out
    out.parent.mkdir(parents=True, exist_ok=True)
    before_hash = hashlib.sha256(src.read_bytes()).hexdigest()
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=str(src))
    scene = bpy.context.scene
    objects = list(scene.objects)
    meshes = [o for o in objects if o.type == 'MESH']
    assert meshes, 'No character mesh'
    had_armature = any(o.type == 'ARMATURE' for o in objects)
    had_animations = bool(bpy.data.actions)
    for obj in objects:
        if obj.type == 'ARMATURE':
            obj.data.pose_position = 'REST'
    bpy.context.view_layer.update()
    # A generated auto-rig, if present, is discarded only after the current
    # evaluated bind geometry has been copied. This is still a static upload.
    for obj in meshes:
        if any(m.type == 'ARMATURE' for m in obj.modifiers):
            evaluated = obj.evaluated_get(bpy.context.evaluated_depsgraph_get())
            obj.data = bpy.data.meshes.new_from_object(evaluated)
        obj.modifiers.clear()
        world = obj.matrix_world.copy()
        obj.parent = None
        obj.matrix_world = Matrix.Identity(4)
        obj.data = obj.data.copy()
        obj.data.transform(world)
        obj.animation_data_clear()
    for obj in objects:
        if obj not in meshes:
            bpy.data.objects.remove(obj, do_unlink=True)
    for action in list(bpy.data.actions):
        bpy.data.actions.remove(action)
    yaw = Matrix.Rotation(math.radians(args.yaw), 4, 'Z')
    for obj in meshes:
        obj.data.transform(yaw)
    points = [v.co for obj in meshes for v in obj.data.vertices]
    lo = Vector(tuple(min(v[k] for v in points) for k in range(3)))
    hi = Vector(tuple(max(v[k] for v in points) for k in range(3)))
    h = hi.z - lo.z
    assert h > 1e-6
    factor = args.height / h
    centre = Vector(((lo.x + hi.x) / 2, (lo.y + hi.y) / 2, lo.z))
    transform = Matrix.Scale(factor, 4) @ Matrix.Translation(-centre)
    for obj in meshes:
        obj.data.transform(transform)
        obj.data.update()
        obj.select_set(True)
    bpy.context.view_layer.objects.active = meshes[0]
    scene.unit_settings.system = 'METRIC'
    scene.unit_settings.scale_length = 1
    textures = []
    for image in bpy.data.images:
        if image.source not in {'FILE', 'GENERATED'} or image.name == 'Render Result':
            continue
        try:
            if not image.packed_file:
                image.pack()
        except RuntimeError:
            pass
        textures.append({'name': image.name, 'size': list(image.size), 'packed': bool(image.packed_file)})
    bpy.ops.export_scene.fbx(filepath=str(out), use_selection=True, object_types={'MESH'},
                             bake_anim=False, path_mode='COPY', embed_textures=True,
                             axis_forward='-Y', axis_up='Z', apply_unit_scale=True,
                             apply_scale_options='FBX_SCALE_UNITS', use_mesh_modifiers=False,
                             add_leaf_bones=False)
    report = {'id': args.id, 'status': 'static_upload_needs_front_pose_review',
              'source': str(src), 'sourceSHA256': before_hash, 'output': str(out), 'bytes': out.stat().st_size,
              'sourceUnchanged': before_hash == hashlib.sha256(src.read_bytes()).hexdigest(),
              'height': args.height, 'forwardTarget': '-Y', 'authoredYawDegrees': args.yaw,
              'removedGeneratedRig': had_armature, 'removedGeneratedAnimations': had_animations,
              'meshes': [{'name': o.name, 'vertices': len(o.data.vertices),
                          'triangles': sum(len(p.vertices) - 2 for p in o.data.polygons),
                          'materials': [m.name if m else None for m in o.data.materials]}
                         for o in meshes], 'textures': textures,
              'note': 'No body-part separation or auto-posing was attempted. Review front/A-pose before Mixamo.'}
    out.with_suffix('.upload.json').write_text(json.dumps(report, ensure_ascii=False, indent=2))
    bpy.ops.wm.save_as_mainfile(filepath=str(out.with_suffix('.blend')))
    print('TOON_STATIC_UPLOAD', json.dumps(report, ensure_ascii=False), flush=True)


if __name__ == '__main__':
    main()

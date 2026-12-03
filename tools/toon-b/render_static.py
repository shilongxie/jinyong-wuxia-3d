"""Quick three-view static QA of a derived LOD before uploading to Mixamo."""
import argparse, bpy, json, pathlib, sys
from mathutils import Vector
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from render_frames import toon_material, outline


def main():
    p = argparse.ArgumentParser()
    p.add_argument('input')
    p.add_argument('output')
    p.add_argument('--yaw', type=float, default=0)
    p.add_argument('--threads', type=int, default=2)
    p.add_argument('--include-back', action='store_true')
    args = p.parse_args(sys.argv[sys.argv.index('--') + 1:])
    source, out = pathlib.Path(args.input), pathlib.Path(args.output)
    out.mkdir(parents=True, exist_ok=True)
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=str(source.resolve()))
    scene = bpy.context.scene
    meshes = [o for o in scene.objects if o.type == 'MESH']
    assert sum(len(f.vertices) - 2 for o in meshes for f in o.data.polygons) <= 200000, 'Review a derived LOD'
    root = bpy.data.objects.new('StaticQA', None)
    scene.collection.objects.link(root)
    for obj in list(scene.objects):
        if obj != root and obj.parent is None:
            obj.parent = root
    import math
    root.rotation_euler.z = math.radians(args.yaw)
    bpy.context.view_layer.update()
    pts = [o.matrix_world @ Vector(c) for o in meshes for c in o.bound_box]
    low = Vector(tuple(min(p[k] for p in pts) for k in range(3)))
    high = Vector(tuple(max(p[k] for p in pts) for k in range(3)))
    factor = 1.75 / (high.z - low.z)
    root.scale = (factor,) * 3
    root.location = Vector((-(low.x + high.x) / 2, -(low.y + high.y) / 2, -low.z)) * factor
    bpy.context.view_layer.update()
    mapped = {}
    for obj in meshes:
        for slot in obj.material_slots:
            old = slot.material
            if old:
                if old.name not in mapped:
                    mapped[old.name] = toon_material(old)
                slot.material = mapped[old.name]
    outline(meshes, .006)
    scene.render.engine = 'BLENDER_EEVEE_NEXT'
    scene.render.threads_mode = 'FIXED'
    scene.render.threads = max(1, args.threads)
    scene.eevee.taa_render_samples = 16
    scene.render.resolution_x = scene.render.resolution_y = 640
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = 'PNG'
    scene.render.image_settings.color_mode = 'RGBA'
    scene.view_settings.view_transform = 'Standard'
    scene.view_settings.look = 'Medium High Contrast'
    scene.world = bpy.data.worlds.new('Neutral QA')
    scene.world.use_nodes = True
    scene.world.node_tree.nodes['Background'].inputs['Color'].default_value = (.34, .33, .30, 1)
    scene.world.node_tree.nodes['Background'].inputs['Strength'].default_value = .7
    light = bpy.data.objects.new('Key', bpy.data.lights.new('Key', 'SUN'))
    scene.collection.objects.link(light)
    light.data.energy = 2
    light.rotation_euler = Vector((-.6, -.8, -1.4)).to_track_quat('-Z', 'Y').to_euler()
    camera = bpy.data.objects.new('Camera', bpy.data.cameras.new('Camera'))
    scene.collection.objects.link(camera)
    scene.camera = camera
    camera.data.type = 'ORTHO'
    camera.data.ortho_scale = 2.3
    target = Vector((0, 0, .88))
    views = [('front', (0, -6, .88)), ('side', (-6, 0, .88)), ('threequarter', (-4, -5, .88))]
    if args.include_back:
        views.append(('back', (0, 6, .88)))
    for name, position in views:
        camera.location = position
        camera.rotation_euler = (target - camera.location).to_track_quat('-Z', 'Y').to_euler()
        scene.render.filepath = str((out / (name + '.png')).resolve())
        bpy.ops.render.render(write_still=True)
    (out / 'static-review.json').write_text(json.dumps({'source': str(source), 'status': 'needs_human_geometry_and_face_review', 'views': [name for name, _ in views], 'normalizationOnly': True}, indent=2))


if __name__ == '__main__':
    main()

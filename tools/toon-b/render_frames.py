"""24 fps transparent, orthographic cel renders from a prepared own-native rig.

blender -b prepared.blend -t 3 --python tools/toon-b/render_frames.py -- output_dir [--test-frame]
Outputs source-only full-canvas PNG frames and a render-manifest. Pack separately.
"""
import argparse, bpy, bmesh, json, math, pathlib, sys
from mathutils import Matrix, Vector
from bpy_extras.object_utils import world_to_camera_view


def use_native_action(rig, action, entry):
    """Sample a native FBX action without retaining unkeyed previous channels.

    In Blender 4.4+ explicitly retain the imported action slot. Its source
    armature was removed during merge, and automatic name matching can otherwise
    leave a copied action unassigned to the character.
    """
    rig.animation_data.action = None
    for bone in rig.pose.bones:
        bone.matrix_basis = Matrix.Identity(4)
    rig.animation_data.action = action
    slots = getattr(action, 'slots', None)
    if slots:
        identifier = entry.get('actionSlot')
        slot = slots.get(identifier) if identifier else None
        if slot is None:
            assert len(slots) == 1, 'Ambiguous native action slot: ' + action.name
            slot = slots[0]
        rig.animation_data.action_slot = slot


def rendered_world_bounds(meshes, graph, active_ids):
    points=[]
    for obj in meshes:
        evaluated=obj.evaluated_get(graph)
        if obj.name in active_ids:
            coords=[evaluated.matrix_world@evaluated.data.vertices[i].co for i in active_ids[obj.name]]
            lo=Vector(tuple(min(v[k] for v in coords) for k in range(3)))
            hi=Vector(tuple(max(v[k] for v in coords) for k in range(3)))
            points.extend(Vector((x,y,z)) for x in (lo.x,hi.x) for y in (lo.y,hi.y) for z in (lo.z,hi.z))
        else:
            points.extend(evaluated.matrix_world@Vector(c) for c in evaluated.bound_box)
    return points


def albedo(node_tree, fallback):
    bs = next((n for n in node_tree.nodes if n.type == 'BSDF_PRINCIPLED'), None)
    if not bs:
        return None, fallback
    socket = bs.inputs['Base Color']
    return (socket.links[0].from_socket if socket.is_linked else None), tuple(socket.default_value)


def toon_material(original):
    material = original.copy()
    material.name = original.name + '_cel'
    material.use_nodes = True
    tree = material.node_tree
    color_link, flat = albedo(tree, tuple(original.diffuse_color))
    output = next((n for n in tree.nodes if n.type == 'OUTPUT_MATERIAL'), None) or tree.nodes.new('ShaderNodeOutputMaterial')
    for link in list(output.inputs['Surface'].links):
        tree.links.remove(link)
    diffuse = tree.nodes.new('ShaderNodeBsdfDiffuse')
    diffuse.inputs['Color'].default_value = (1, 1, 1, 1)
    rgb = tree.nodes.new('ShaderNodeShaderToRGB')
    ramp = tree.nodes.new('ShaderNodeValToRGB')
    ramp.color_ramp.interpolation = 'CONSTANT'
    levels = ramp.color_ramp.elements
    levels[0].position, levels[0].color = 0.0, (.40, .40, .40, 1)
    levels[1].position, levels[1].color = .62, (1, 1, 1, 1)
    mid = levels.new(.29)
    mid.color = (.70, .70, .70, 1)
    multiply = tree.nodes.new('ShaderNodeMixRGB')
    multiply.blend_type = 'MULTIPLY'
    multiply.inputs[0].default_value = 1
    if color_link:
        tree.links.new(color_link, multiply.inputs[1])
    else:
        multiply.inputs[1].default_value = flat
    emission = tree.nodes.new('ShaderNodeEmission')
    emission.inputs['Strength'].default_value = 1
    tree.links.new(diffuse.outputs[0], rgb.inputs[0])
    tree.links.new(rgb.outputs[0], ramp.inputs[0])
    tree.links.new(ramp.outputs[0], multiply.inputs[2])
    tree.links.new(multiply.outputs[0], emission.inputs['Color'])
    tree.links.new(emission.outputs[0], output.inputs['Surface'])
    return material


def outline(objects, width):
    material = bpy.data.materials.new('ToonInk')
    material.use_nodes = True
    tree = material.node_tree
    tree.nodes.clear()
    emission = tree.nodes.new('ShaderNodeEmission')
    emission.inputs['Color'].default_value = (.008, .006, .006, 1)
    output = tree.nodes.new('ShaderNodeOutputMaterial')
    tree.links.new(emission.outputs[0], output.inputs['Surface'])
    material.use_backface_culling = True
    hulls = []
    for obj in objects:
        hull = obj.copy()
        hull.data = obj.data.copy()
        hull.name = obj.name + '_InkHull'
        bpy.context.scene.collection.objects.link(hull)
        hull.data.materials.clear()
        hull.data.materials.append(material)
        for polygon in hull.data.polygons:
            polygon.material_index = 0
        # A reversed, expanded outer shell only. Solidify also leaves a coincident
        # inner face that can turn the whole character black under Eevee.
        bm = bmesh.new()
        bm.from_mesh(hull.data)
        bm.normal_update()
        amount = width / max(1e-8, obj.matrix_world.to_scale().x)
        normals = [v.normal.copy() for v in bm.verts]
        key_positions = {k.name: [p.co.copy() for p in k.data] for k in hull.data.shape_keys.key_blocks} if hull.data.shape_keys else {}
        for vertex in bm.verts:
            vertex.co += vertex.normal * amount
        bmesh.ops.reverse_faces(bm, faces=list(bm.faces))
        bm.to_mesh(hull.data)
        bm.free()
        hull.data.update()
        if hull.data.shape_keys:
            assert hull.data.shape_keys != obj.data.shape_keys, 'Outline must own independent shape key data'
            for key in hull.data.shape_keys.key_blocks:
                for i, point in enumerate(key.data):
                    point.co = key_positions[key.name][i] + normals[i] * amount
                if key.name != 'Basis':
                    driver = key.driver_add('value').driver
                    driver.type = 'SCRIPTED'
                    variable = driver.variables.new(); variable.name = 'source_value'; variable.type = 'SINGLE_PROP'
                    variable.targets[0].id_type = 'KEY'; variable.targets[0].id = obj.data.shape_keys
                    variable.targets[0].data_path = 'key_blocks[%s].value' % json.dumps(key.name)
                    driver.expression = 'source_value'
        hulls.append(hull)
    return hulls


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('output')
    parser.add_argument('--test-frame', action='store_true')
    parser.add_argument('--clip')
    parser.add_argument('--frame', type=int)
    parser.add_argument('--view', choices=('side', 'front', 'three_quarter'), default='side')
    parser.add_argument('--save-inspection-scene', action='store_true')
    args = parser.parse_args(sys.argv[sys.argv.index('--') + 1:])
    output = pathlib.Path(args.output)
    output.mkdir(parents=True, exist_ok=True)
    test = args.test_frame or args.frame is not None
    scene = bpy.context.scene
    spec = json.loads(scene['toon_spec'])
    inputs = json.loads(scene['toon_report'])
    rig, root = bpy.data.objects[scene['toon_rig']], bpy.data.objects[scene['toon_root']]
    meshes = [bpy.data.objects[n] for n in json.loads(scene['toon_model_meshes'])]
    active_ids={o.name:sorted({i for p in o.data.polygons for i in p.vertices}) for o in meshes if o.get('toon_bounds_active_only')}
    cloth = None
    if scene.get('toon_cloth_panel_config'):
        sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
        from duanyu_panels import PanelClothController
        cloth = PanelClothController(rig, meshes, json.loads(scene['toon_cloth_panel_config']))
    elif scene.get('toon_cloth_config'):
        sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
        from duanyu_cloth import ClothCorrective
        cloth = ClothCorrective(rig, meshes, json.loads(scene['toon_cloth_config']))
    for obj in list(scene.objects):
        if obj.type in {'LIGHT', 'CAMERA'}:
            bpy.data.objects.remove(obj, do_unlink=True)
    scene.render.engine = 'BLENDER_EEVEE_NEXT'
    if hasattr(scene, 'eevee') and hasattr(scene.eevee, 'taa_render_samples'):
        scene.eevee.taa_render_samples = spec.get('render', {}).get('samples', 16)
    scene.render.threads_mode = 'FIXED'
    scene.render.threads = int(spec.get('render', {}).get('threads', 2))
    scene.render.resolution_x = spec.get('render', {}).get('width', 512)
    scene.render.resolution_y = spec.get('render', {}).get('height', 768)
    scene.render.resolution_percentage = 100
    scene.render.film_transparent = True
    scene.render.image_settings.file_format = 'PNG'
    scene.render.image_settings.color_mode = 'RGBA'
    scene.render.image_settings.color_depth = '8'
    scene.view_settings.view_transform = 'Standard'
    scene.view_settings.look = 'Medium High Contrast'
    scene.view_settings.exposure = 0
    scene.view_settings.gamma = 1
    scene.world = bpy.data.worlds.new('ToonWorld')
    scene.world.use_nodes = True
    scene.world.node_tree.nodes['Background'].inputs['Strength'].default_value = .10
    materials = {}
    for obj in meshes:
        for slot in obj.material_slots:
            if slot.material:
                original = slot.material
                if original.name not in materials:
                    materials[original.name] = toon_material(original)
                slot.material = materials[original.name]
    if spec.get('render', {}).get('outline', True):
        outline(meshes, spec.get('render', {}).get('outlineWidth', .006))
    forward = Vector(spec.get('forward', [0, -1, 0])).normalized()
    up = Vector((0, 0, 1))
    side = -up.cross(forward)
    camera = bpy.data.objects.new('ToonCamera', bpy.data.cameras.new('ToonCamera'))
    scene.collection.objects.link(camera)
    scene.camera = camera
    camera.data.type = 'ORTHO'
    ortho = spec.get('render', {}).get('orthoScale', 2.25)
    camera.data.ortho_scale = ortho
    height, width = scene.render.resolution_y, scene.render.resolution_x
    pivot = spec.get('render', {}).get('pivot', [width // 2, height - 48])
    # A true fixed floor anchor, not the per-pose bounding-box centre.
    # Pixel pivot maps to world Z=0; negative/positive reach has stable padding.
    target = Vector((0, 0, (pivot[1] / height - .5) * ortho))
    view_dir = forward if args.view == 'front' else ((forward + side).normalized() if args.view == 'three_quarter' else side)
    camera.location = target + view_dir * 6
    camera.rotation_euler = (target - camera.location).to_track_quat('-Z', 'Y').to_euler()
    light = bpy.data.objects.new('ToonKey', bpy.data.lights.new('ToonKey', 'SUN'))
    scene.collection.objects.link(light)
    light.data.energy = 2.0
    light.rotation_euler = Vector((-.6, -.8, -1.4)).to_track_quat('-Z', 'Y').to_euler()
    names = {b.name.split(':')[-1].replace('mixamorig', ''): b for b in rig.pose.bones}
    hips = names['Hips']
    feet = [names[n] for n in ['LeftFoot', 'RightFoot', 'LeftToeBase', 'RightToeBase'] if n in names]
    source_fps = scene.render.fps / scene.render.fps_base
    clips = spec.get('outputs') or {name: {'source': name, 'loop': name in {'idle', 'walk'}} for name in spec['clips']}
    report = {'id': spec['id'], 'name': spec.get('name', spec['id']),
              'status': spec.get('status', 'awaiting_review'), 'fps': 24,
              'technique': 'own_native_mixamo_3d_cel_render', 'height': spec.get('height', 1.75),
              'sourceW': width, 'sourceH': height, 'pivot': pivot,
              'camera': {'orthoScale': ortho, 'view': args.view, 'pixelsPerMeter': height / ortho,
                         'spriteHeightPixels': spec.get('height', 1.75) * height / ortho},
              'sameCharacterBindVerified': True, 'runtimeRetargeting': False,
              'sourceInputs': inputs, 'clips': {}, 'warnings': []}
    fixed_root_z = root.location.z
    for name, config in clips.items():
        if args.clip and name != args.clip:
            continue
        root.location.z = fixed_root_z
        if cloth:
            cloth.reset()
        segments = config.get('segments') or [{'source': config.get('source', name)}]
        plan = []
        for segment in segments:
            source = segment['source']
            action = bpy.data.actions.get(source)
            assert action, 'Missing native action ' + source
            fps = inputs['clips'][source]['sourceFPS'] or source_fps
            start = segment.get('start', 0)
            end = segment.get('end', (action.frame_range[1] - action.frame_range[0]) / fps)
            assert end > start
            phases = segment.get('phases')
            if phases:
                # Source/target time landmarks preserve human motion while a
                # strike can be sampled in two 24-fps frames. No hand-posed joints.
                knots = [(float(x), float(y)) for x, y in phases]
                duration = knots[-1][0]
                for i in range(max(1, math.ceil(duration * 24))):
                    t = i / 24
                    lo, hi = next(((a, b) for a, b in zip(knots, knots[1:]) if a[0] <= t <= b[0]), (knots[-2], knots[-1]))
                    ratio = max(0, min(1, (t - lo[0]) / max(1e-9, hi[0] - lo[0])))
                    sec = lo[1] + (hi[1] - lo[1]) * ratio
                    plan.append((source, action.frame_range[0] + sec * fps))
            else:
                duration = (end - start) / segment.get('speed', 1)
                count = max(1, math.ceil(duration * 24))
                for i in range(count):
                    sec = start + i / 24 * segment.get('speed', 1)
                    plan.append((source, action.frame_range[0] + min(end, sec) * fps))
        directory = output / name
        directory.mkdir(exist_ok=True)
        frames, reference_xy = [], {}
        base_root_z = root.location.z
        previous_source, previous_pose, transition_pose, blend_step = None, None, None, 0
        first_source, first_frame = plan[0]
        root.location.x = root.location.y = 0
        use_native_action(rig, bpy.data.actions[first_source], inputs['clips'][first_source])
        scene.frame_set(math.floor(first_frame), subframe=first_frame % 1)
        bpy.context.view_layer.update()
        evaluated = bpy.context.evaluated_depsgraph_get()
        mesh_min = min(p.z for p in rendered_world_bounds(meshes,evaluated,active_ids))
        reference_sole = min((rig.matrix_world @ b.head).z for b in feet) - mesh_min
        for index, (source, frame) in enumerate(plan):
            # Inspection samples still evaluate preceding source poses and the
            # offline cloth springs; they skip only expensive image rendering.
            root.location.x = root.location.y = 0
            root.location.z = base_root_z
            use_native_action(rig, bpy.data.actions[source], inputs['clips'][source])
            scene.frame_set(math.floor(frame), subframe=frame % 1)
            bpy.context.view_layer.update()
            # Measure source root travel before a crossfade changes the pelvis
            # channels. A blended first frame is not a valid source baseline:
            # using it shifts every later frame of the segment by half of the
            # previous action's pelvis offset.
            native_hips = rig.matrix_world @ hips.head
            reference_xy.setdefault(source, native_hips.copy())
            delta = native_hips - reference_xy[source]
            if previous_source and source != previous_source:
                transition_pose, blend_step = previous_pose, 0
            blend_frames = int(config.get('blendFrames', 2))
            if transition_pose and blend_step < blend_frames:
                blend_step += 1
                factor = blend_step / max(1, blend_frames)
                for bone in rig.pose.bones:
                    if bone.name not in transition_pose:
                        continue
                    a, b = transition_pose[bone.name].decompose(), bone.matrix_basis.decompose()
                    bone.matrix_basis = Matrix.LocRotScale(a[0].lerp(b[0], factor), a[1].slerp(b[1], factor), a[2].lerp(b[2], factor))
                bpy.context.view_layer.update()
            cloth_amount = cloth.update(1 / 24) if cloth else None
            if any(o.get('toon_hand_patch_sha256') for o in meshes):
                sys.path.insert(0,str(pathlib.Path(__file__).resolve().parent))
                from apply_hand_correctives import set_hand_correctives
                set_hand_correctives(scene,source,frame)
                bpy.context.view_layer.update()
            if cloth:
                bpy.context.view_layer.update()
            root.location.x = -delta.x
            root.location.y = -delta.y
            root.location.z = base_root_z
            bpy.context.view_layer.update()
            sole = min((rig.matrix_world @ b.head).z for b in feet)
            foot_error = reference_sole - sole
            max_ground_fix = spec.get('render', {}).get('maxFootCorrection', .12)
            correction = max(-max_ground_fix, min(max_ground_fix, foot_error))
            root.location.z += correction
            bpy.context.view_layer.update()
            if args.frame is not None and index != args.frame:
                previous_source=source
                previous_pose={bone.name:bone.matrix_basis.copy() for bone in rig.pose.bones}
                continue
            depsgraph = bpy.context.evaluated_depsgraph_get()
            world_bounds = rendered_world_bounds(meshes,depsgraph,active_ids)
            projected = [world_to_camera_view(scene, camera, p) for p in world_bounds]
            bounds = [min(p.x for p in projected), min(p.y for p in projected), max(p.x for p in projected), max(p.y for p in projected)]
            clipped = bounds[0] < .015 or bounds[1] < .015 or bounds[2] > .985 or bounds[3] > .985
            min_mesh_z = min(p.z for p in world_bounds)
            scene.render.filepath = str((directory / ('%04d.png' % index)).resolve())
            bpy.ops.render.render(write_still=True)
            if args.save_inspection_scene:
                assert test, 'Save inspection scenes only for single-frame QA'
                bpy.ops.wm.save_as_mainfile(filepath=str((output / (name+'-inspection.blend')).resolve()))
            frames.append({'file': str(pathlib.Path(name) / ('%04d.png' % index)), 'sourceAction': source,
                           'sourceFrame': frame, 'rootCompensation': [-delta.x, -delta.y, correction],
                           'projectedBounds': bounds, 'clipped': clipped,
                           'uncorrectedFootError': foot_error,
                           'footCorrectionLimited': abs(foot_error) > max_ground_fix,
                           'minimumMeshZ': min_mesh_z, 'floorContactOutOfRange': abs(min_mesh_z) > .025})
            if cloth:
                frames[-1]['offlineClothCorrectiveAmount'] = cloth_amount
            previous_source = source
            previous_pose = {bone.name: bone.matrix_basis.copy() for bone in rig.pose.bones}
            if test:
                break
        report['clips'][name] = {'fps': 24, 'loop': bool(config.get('loop')), 'duration': len(frames) / 24,
                                  'frameCount': len(frames), 'plannedFrameCount': len(plan),
                                  'frames': frames, 'peakFrame': config.get('peakFrame'),
                                  'invalidFrames': [i for i, f in enumerate(frames) if f['clipped'] or f['footCorrectionLimited'] or f['floorContactOutOfRange']]}
        if test:
            break
    assert report['clips'], 'Requested output clip is not in the spec'
    assert all(c['frames'] for c in report['clips'].values()), 'Requested frame is outside the clip'
    report['technicalTestOnly'] = bool(test or spec.get('status') == 'technical_test_only')
    (output / 'render-manifest.json').write_text(json.dumps(report, ensure_ascii=False, indent=2))
    print('TOON_FRAMES_RENDERED', output, flush=True)


if __name__ == '__main__':
    main()

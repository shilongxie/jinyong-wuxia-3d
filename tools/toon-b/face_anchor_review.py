"""Read-only native head close-ups and explicitly reviewed mesh landmarks.

Render: blender -b -t 2 --python face_anchor_review.py -- native.fbx review/
Pick after inspecting a real PNG: ... --pick-view neg_x --nose X,Y --back X,Y
No face orientation is inferred from a Head bone's template forward axis.
"""
import argparse, bpy, hashlib, json, math, pathlib, sys
import numpy as np
from mathutils import Matrix, Vector
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from render_frames import toon_material, outline
from face_anchor_common import native_mesh_identity


def sha(path):
    return hashlib.sha256(pathlib.Path(path).read_bytes()).hexdigest()


def mesh_hashes(mesh):
    co = np.empty(len(mesh.vertices) * 3, dtype=np.float64)
    mesh.vertices.foreach_get('co', co)
    loops = np.empty(len(mesh.loops), dtype=np.int32)
    mesh.loops.foreach_get('vertex_index', loops)
    return {'restCoordinatesSHA256': hashlib.sha256(np.round(co, 5).astype('<f8').tobytes()).hexdigest(),
            'meshTopologySHA256': hashlib.sha256(loops.astype('<i4').tobytes()).hexdigest()}


def pixel(value):
    result = [float(v) for v in value.split(',')]
    assert len(result) == 2
    return result


def ray_anchor(obj, camera, click, width, height, scale):
    x, y = click
    assert 0 <= x < width and 0 <= y < height
    origin = camera.matrix_world @ Vector(((x / width - .5) * scale * width / height,
                                           (.5 - y / height) * scale, 0))
    direction = camera.matrix_world.to_quaternion() @ Vector((0, 0, -1))
    evaluated = obj.evaluated_get(bpy.context.evaluated_depsgraph_get())
    assert len(evaluated.data.vertices) == len(obj.data.vertices), 'Pose changed topology'
    inverse = evaluated.matrix_world.inverted()
    hit, point, normal, face_index = evaluated.ray_cast(inverse @ origin,
                                                      (inverse.to_3x3() @ direction).normalized())
    assert hit, 'Reviewed pixel '+str(click)+' misses the character mesh; choose just inside the visible surface'
    face = evaluated.data.polygons[face_index]
    assert len(face.vertices) == 3, 'Expected the native triangulated mesh'
    ids = list(face.vertices)
    a, b, c = [evaluated.data.vertices[i].co.copy() for i in ids]
    v0, v1, v2 = b-a, c-a, point-a
    d00, d01, d11 = v0.dot(v0), v0.dot(v1), v1.dot(v1)
    denominator = d00*d11-d01*d01
    assert abs(denominator) > 1e-20, 'Degenerate reviewed triangle'
    v = (d11*v2.dot(v0)-d01*v2.dot(v1))/denominator
    w = (d00*v2.dot(v1)-d01*v2.dot(v0))/denominator
    return {'vertexIds': ids, 'barycentric': [1-v-w, v, w], 'sourceFaceIndex': face_index,
            'clickedPixel': click, 'worldPointAtReviewedFrame': list(evaluated.matrix_world @ point)}


def main():
    p = argparse.ArgumentParser()
    p.add_argument('input')
    p.add_argument('output')
    p.add_argument('--frame', type=float, default=1)
    p.add_argument('--ortho', type=float)
    p.add_argument('--pick-view', choices=['neg_x', 'pos_x', 'neg_y', 'pos_y'])
    p.add_argument('--nose')
    p.add_argument('--back')
    args = p.parse_args(sys.argv[sys.argv.index('--') + 1:])
    src, out = pathlib.Path(args.input).resolve(), pathlib.Path(args.output).resolve()
    before = sha(src)
    ledger = json.loads((src.parent/'intake.json').read_text())
    entries = [e for e in ledger['entries'] if e['sourceSHA256'] == before]
    assert entries, 'Source absent from explicit own-character native intake'
    native_batch = ledger.get('batch', src.parent.name)
    upload_hash = entries[0]['expectedStaticUploadSHA256']
    assert upload_hash == sha(entries[0].get('sourceUploadPath', src.parent.parent/'upload.fbx'))
    out.mkdir(parents=True, exist_ok=True)
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.fbx(filepath=str(src), automatic_bone_orientation=False)
    scene = bpy.context.scene
    scene.frame_set(math.floor(args.frame), subframe=args.frame-math.floor(args.frame))
    bpy.context.view_layer.update()
    meshes = [o for o in scene.objects if o.type == 'MESH']
    rigs = [o for o in scene.objects if o.type == 'ARMATURE']
    assert len(meshes) == len(rigs) == 1, 'Review exactly one native character mesh/rig'
    obj, rig = meshes[0], rigs[0]
    identity = mesh_hashes(obj.data)
    native_identity = native_mesh_identity(obj, rig)
    if args.pick_view:
        assert args.nose and args.back, 'Supply both manually reviewed nose/back pixels'
        review = json.loads((out / 'review.json').read_text())
        assert review['sourceSHA256'] == before and review['sourceFrame'] == args.frame
        assert all(review[k] == identity[k] for k in identity), 'The reviewed native mesh changed'
        assert review['nativeIdentity'] == native_identity, 'The reviewed native skin/bind identity changed'
        camera = bpy.data.objects.new('ReviewedCamera', bpy.data.cameras.new('ReviewedCamera'))
        scene.collection.objects.link(camera)
        camera.data.type = 'ORTHO'
        camera.data.ortho_scale = review['orthoScale']
        camera.matrix_world = Matrix(review['views'][args.pick_view]['cameraMatrix'])
        bpy.context.view_layer.update()
        anchors = {name: ray_anchor(obj, camera, pixel(value), review['width'], review['height'], review['orthoScale'])
                   for name, value in [('nose', args.nose), ('back', args.back)]}
        result = {'source': str(src), 'sourceSHA256': before, 'sourceFrame': args.frame,
                  'nativeBatch': native_batch, 'sourceUploadSHA256': upload_hash,
                  'nativeIdentity': native_identity,
                  'meshName': obj.name, 'vertexCount': len(obj.data.vertices), **identity,
                  'anchors': anchors, 'reviewedView': args.pick_view,
                  'reviewedImage': review['views'][args.pick_view]['file'],
                  'selectionMethod': 'Explicit image-reviewed pixels raycast to native skinned triangles; no template bone forward or anatomical inference',
                  'status': 'read_only_landmarks_for_direction_diagnostics_not_a_runtime_constraint',
                  'sourceUnchanged': sha(src) == before}
        (out / 'anchors.json').write_text(json.dumps(result, indent=2))
        print('FACE_ANCHORS', json.dumps(result), flush=True)
        return
    head = next(b for b in rig.pose.bones if b.name.split(':')[-1].removeprefix('mixamorig') == 'Head')
    # Head is used only to place a close-up camera, never to infer front.
    center = rig.matrix_world @ ((head.head + head.tail) * .5)
    head_span = ((rig.matrix_world @ head.tail)-(rig.matrix_world @ head.head)).length
    assert head_span > 1e-8, 'Degenerate native head camera scale'
    ortho = args.ortho if args.ortho is not None else head_span*2.5
    mapped = {}
    for slot in obj.material_slots:
        if slot.material:
            original = slot.material
            if original.name not in mapped:
                mapped[original.name] = toon_material(original)
            slot.material = mapped[original.name]
    outline(meshes, head_span*.012)
    scene.render.engine = 'BLENDER_EEVEE_NEXT'
    scene.render.threads_mode = 'FIXED'
    scene.render.threads = 2
    scene.eevee.taa_render_samples = 16
    scene.render.resolution_x = scene.render.resolution_y = 800
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = 'PNG'
    scene.render.image_settings.color_mode = 'RGBA'
    scene.view_settings.view_transform = 'Standard'
    scene.view_settings.look = 'Medium High Contrast'
    scene.world = bpy.data.worlds.new('AnchorReviewWorld')
    scene.world.use_nodes = True
    scene.world.node_tree.nodes['Background'].inputs['Color'].default_value = (.26,.26,.25,1)
    scene.world.node_tree.nodes['Background'].inputs['Strength'].default_value = .7
    light = bpy.data.objects.new('AnchorKey', bpy.data.lights.new('AnchorKey','SUN'))
    scene.collection.objects.link(light)
    light.data.energy = 2
    light.rotation_euler = Vector((-.6,-.8,-1.4)).to_track_quat('-Z','Y').to_euler()
    camera = bpy.data.objects.new('AnchorCamera',bpy.data.cameras.new('AnchorCamera'))
    scene.collection.objects.link(camera)
    camera.data.type = 'ORTHO'
    camera.data.ortho_scale = ortho
    camera.data.clip_start = max(1e-6, head_span*.01)
    camera.data.clip_end = head_span*100
    scene.camera = camera
    review = {'source': str(src), 'sourceSHA256': before, 'sourceFrame': args.frame,
              'nativeBatch': native_batch, 'sourceUploadSHA256': upload_hash,
              'nativeIdentity': native_identity,
              'meshName': obj.name, 'vertexCount': len(obj.data.vertices), **identity,
              'width': 800, 'height': 800, 'orthoScale': ortho,
              'headSpanWorldUnitsForCameraOnly': head_span,
              'headCenterForCameraOnly': list(center), 'views': {},
              'status': 'choose_actual_nose_and_occiput_on_render_no_guessed_face_axis'}
    for name, offset in [('neg_x',(-1,0,0)),('pos_x',(1,0,0)),('neg_y',(0,-1,0)),('pos_y',(0,1,0))]:
        camera.location = center + Vector(offset)*(head_span*15)
        camera.rotation_euler = (center-camera.location).to_track_quat('-Z','Y').to_euler()
        bpy.context.view_layer.update()
        file = out / (name+'.png')
        scene.render.filepath = str(file)
        bpy.ops.render.render(write_still=True)
        review['views'][name] = {'file':str(file),'cameraMatrix':[[float(v) for v in row] for row in camera.matrix_world]}
    review['sourceUnchanged'] = sha(src) == before
    (out/'review.json').write_text(json.dumps(review,indent=2))
    print('FACE_ANCHOR_REVIEW',out,flush=True)


if __name__ == '__main__':
    main()

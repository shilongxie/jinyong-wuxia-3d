"""Compare actual skinned face anchors with selected native strike directions.

Blender -b -t 2 --python-exit-code 1 --python audit_face_direction.py -- \
  own-native.fbx anchors.json output.json --frames 19.75,27.25 --limbs lefthand,righthand

Anchors are visually reviewed mesh triangles, never a Head-bone forward guess.
This tool does not repair geometry, weights, bones, axes or native animations.
"""
import argparse
import bpy
import hashlib
import json
import math
from pathlib import Path
import sys
from mathutils import Vector
sys.path.insert(0, str(Path(__file__).resolve().parent))
from face_anchor_common import anchor_weights, native_mesh_identity, normalized_bone_name


def sha(path):
    return hashlib.sha256(Path(path).read_bytes()).hexdigest()


def horizontal_direction(vector, epsilon=1e-5):
    horizontal = Vector((vector.x, vector.y, 0))
    length = horizontal.length
    return (horizontal / length if length > epsilon else None), length


def classify_dot(value, threshold):
    if value is None:
        return 'undefined'
    return 'front' if value >= threshold else 'opposite' if value <= -threshold else 'side_on'


def audit(source, anchors_path, frames, limbs, threshold, diagnostic=False, pairwise=False):
    config = json.loads(anchors_path.read_text())
    before = sha(source)
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.fbx(filepath=str(source), automatic_bone_orientation=False)
    rigs = [o for o in bpy.context.scene.objects if o.type == 'ARMATURE']
    if len(rigs) != 1:
        raise ValueError('Expected exactly one native armature')
    rig = rigs[0]
    mesh_name = config.get('meshName')
    obj = bpy.data.objects.get(mesh_name) if mesh_name else None
    if obj is None or obj.type != 'MESH':
        raise ValueError('Reviewed meshName does not exist on this imported native FBX')
    if config.get('vertexCount') != len(obj.data.vertices):
        raise ValueError('Reviewed anchor vertex count differs from this native mesh')
    if not config.get('nativeBatch') or (not diagnostic and config.get('nativeBatch') != 'mixamo-obj-v2'):
        raise ValueError('Reviewed anchors must explicitly belong to mixamo-obj-v2; no old FBX anchors')
    identity = native_mesh_identity(obj, rig)
    reference = config.get('nativeIdentity')
    if not reference or reference != identity:
        raise ValueError('Native mesh/weights/bind/object identity mismatch; re-author anchors on the exact new batch')
    source_matches = config.get('sourceSHA256') == before
    validated_anchors = {name: anchor_weights(config['anchors'][name], obj) for name in ('nose', 'back')}
    names = {normalized_bone_name(b.name): b for b in rig.pose.bones}
    for limb in limbs:
        if limb not in names or limb not in ('lefthand', 'righthand', 'leftfoot', 'rightfoot'):
            raise ValueError('Expected an available left/right hand or foot bone: ' + limb)
        base = 'spine2' if limb.endswith('hand') else 'hips'
        if base not in names:
            raise ValueError('Missing strike reference bone: ' + base)
    action = rig.animation_data.action if rig.animation_data else None
    if action is None:
        raise ValueError('Native FBX has no active animation')
    first, last = map(float, action.frame_range)
    if any(not math.isfinite(f) or f < first or f > last for f in frames):
        raise ValueError('Requested native source frame is outside its action range')
    report = {
        'source': str(source), 'sourceSHA256': before, 'anchors': str(anchors_path), 'anchorsSHA256': sha(anchors_path),
        'nativeBatch': config['nativeBatch'], 'sourceUploadSHA256': config.get('sourceUploadSHA256'),
        'diagnosticOnly': diagnostic,
        'limbSelection': 'one requested attacking limb per frame' if pairwise else 'all requested limbs per frame',
        'sameReferenceFBX': source_matches, 'sameNativeIdentityVerified': True, 'nativeIdentity': identity,
        'sourceAction': action.name, 'sourceFrameRange': [first, last], 'sourceFPS': bpy.context.scene.render.fps / bpy.context.scene.render.fps_base,
        'readOnly': True, 'runtimeRetargeting': False, 'meshRepaired': False, 'boneForwardGuessUsed': False,
        'poseCertified': False, 'directionThreshold': threshold, 'frames': [], 'warnings': [],
        'limitations': ['Nose and rear-head points require visual authoring on this exact mesh identity.',
                       'Dot products describe selected native poses; they do not certify balance, cloth, fists or skin quality.',
                       'A back-facing strike may be intentional in some actions; forward-strike clips require visual review.'],
    }
    for frame_index, frame in enumerate(frames):
        bpy.context.scene.frame_set(math.floor(frame), subframe=frame % 1)
        bpy.context.view_layer.update()
        graph = bpy.context.evaluated_depsgraph_get()
        evaluated = obj.evaluated_get(graph)
        mesh = evaluated.to_mesh()
        try:
            if len(mesh.vertices) != config['vertexCount']:
                raise ValueError('Evaluated topology changed; original vertex IDs cannot be reused')
            world = evaluated.matrix_world
            points = {name: sum((world @ mesh.vertices[i].co * weight for i, weight in zip(ids, weights)), Vector())
                      for name, (ids, weights) in validated_anchors.items()}
        finally:
            evaluated.to_mesh_clear()
        face, face_length = horizontal_direction(points['nose'] - points['back'])
        strikes = []
        frame_limbs = [limbs[frame_index]] if pairwise else limbs
        for limb in frame_limbs:
            base = 'spine2' if limb.endswith('hand') else 'hips'
            limb_pos = rig.matrix_world @ names[limb].head
            base_pos = rig.matrix_world @ names[base].head
            attack, attack_length = horizontal_direction(limb_pos - base_pos)
            value = max(-1, min(1, face.dot(attack))) if face is not None and attack is not None else None
            classification = classify_dot(value, threshold)
            strikes.append({'limb': limb, 'referenceBone': base, 'limbWorldPosition': list(limb_pos), 'referenceWorldPosition': list(base_pos),
                            'attackFwd': list(attack) if attack is not None else None, 'horizontalReachWorldUnits': attack_length,
                            'dot': value, 'classification': classification})
            if classification in ('opposite', 'undefined'):
                report['warnings'].append({'sourceFrame': frame, 'limb': limb, 'classification': classification,
                                           'message': 'Review the actual face and strike direction; no correction was applied.'})
        report['frames'].append({'sourceFrame': frame, 'seconds': (frame-first)/report['sourceFPS'],
                                 'noseWorld': list(points['nose']), 'backWorld': list(points['back']),
                                 'faceFwd': list(face) if face is not None else None, 'horizontalFaceSpanWorldUnits': face_length,
                                 'strikes': strikes})
    report['hasOppositeDirection'] = any(s['classification'] == 'opposite' for f in report['frames'] for s in f['strikes'])
    report['hasUndefinedDirection'] = any(s['classification'] == 'undefined' for f in report['frames'] for s in f['strikes'])
    report['sourceFileUnchanged'] = before == sha(source)
    return report


def main():
    p = argparse.ArgumentParser()
    p.add_argument('input'); p.add_argument('anchors'); p.add_argument('output')
    p.add_argument('--frames', required=True); p.add_argument('--limbs', required=True)
    p.add_argument('--threshold', type=float, default=.35)
    p.add_argument('--diagnostic', action='store_true', help='Allow a failed batch only as its own negative control; identity checks still apply')
    p.add_argument('--pairwise', action='store_true', help='Pair each requested frame with its corresponding attacking limb; do not test the guarding limb')
    args = p.parse_args(sys.argv[sys.argv.index('--')+1:])
    if not 0 < args.threshold < 1:
        p.error('--threshold must be between zero and one')
    frames = [float(f) for f in args.frames.split(',')]
    limbs = [normalized_bone_name(s.strip()) for s in args.limbs.split(',')]
    if args.pairwise and len(frames) != len(limbs):
        p.error('--pairwise requires one limb for every requested frame')
    output = Path(args.output).resolve();output.parent.mkdir(parents=True, exist_ok=True)
    try:
        report = audit(Path(args.input).resolve(), Path(args.anchors).resolve(), frames, limbs, args.threshold, args.diagnostic, args.pairwise)
    except Exception as error:
        output.write_text(json.dumps({'readOnly': True, 'poseCertified': False, 'error': str(error)}, indent=2)+'\n')
        raise
    output.write_text(json.dumps(report, indent=2)+'\n')
    print('FACE_DIRECTION_AUDIT', output, 'opposite', report['hasOppositeDirection'], 'undefined', report['hasUndefinedDirection'], flush=True)
    if report['hasOppositeDirection'] or report['hasUndefinedDirection'] or not report['sourceFileUnchanged']:
        raise RuntimeError('Face/strike direction review failed; inspect the written report. No source was changed.')


if __name__ == '__main__':
    main()

"""Read-only Mixamo motion audit, not an animation authoring or retarget tool.

Blender 4.x:
  blender -b --threads 2 --python tools/toon-b/audit_motion.py -- \
    --out assets/models/source/toon-b/motion-audit.json file1.fbx file2.fbx

All distances in reports are normalized to a 1.75 m skeleton. Bone origins are
not shoe soles; COM is an explicitly labelled skeleton proxy, not mesh mass.
No source file is saved or modified, and no action is synthesized.
"""
import argparse
import bpy
import hashlib
import json
import math
from pathlib import Path
import sys
from mathutils import Vector


def normalized(name):
    return name.replace('mixamorig:', '').replace('mixamorig', '').lower()


def angle(a, b):
    if a.length < 1e-8 or b.length < 1e-8:
        return None
    return math.degrees(a.angle(b))


def signature(rig):
    rows = []
    for bone in sorted(rig.data.bones, key=lambda b: normalized(b.name)):
        rows.append((normalized(bone.name), normalized(bone.parent.name) if bone.parent else None,
                     [round(float(x), 6) for row in bone.matrix_local for x in row]))
    return hashlib.sha256(json.dumps(rows, separators=(',', ':')).encode()).hexdigest()


def get_action(rig):
    if rig.animation_data and rig.animation_data.action:
        return rig.animation_data.action
    candidates = list(bpy.data.actions)
    if len(candidates) == 1:
        rig.animation_data_create()
        rig.animation_data.action = candidates[0]
        return candidates[0]
    raise RuntimeError('No unambiguous armature action')


def apex_review(apex, seconds):
    """Review hints and output index for an untrimmed, unretimed 24 fps clip.

    Source trims, phase maps and speed changes need an explicit inverse time
    mapping; this index must not be copied into such a render spec unchanged.
    """
    count = max(1, math.ceil(seconds * 24))
    lean = apex['torsoLeanTowardKickDegrees']
    knee = apex['supportKneeFlexDegrees']
    checks = {
        'ankleAtLeast30cmAboveHip': apex['ankleAboveHipMeters'] >= .3,
        'ankleInHighKickHeightBand': 1.25 <= apex['ankleAboveClipMinMeters'] <= 1.6,
        'supportKneeBentNaturally': knee is not None and 8 <= knee <= 40,
        'torsoLeansOppositeKick': -35 <= lean <= -10,
        'handsDoNotBothCoverHead': not apex['bothHandsNearHead'],
    }
    return {
        'unretimedRenderFPS': 24,
        'unretimedRenderPeakFrame': min(count - 1, max(0, round(apex['seconds'] * 24))),
        'indexAppliesOnlyTo': 'Full source range at speed 1 without phases; zero-based output frame.',
        'reviewBands': checks,
        'allSkeletonReviewBandsMet': all(checks.values()),
        'visualAcceptanceRequired': True,
    }


def audit(path, sample_fps):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    path = path.resolve()
    if path.suffix.lower() == '.fbx':
        bpy.ops.import_scene.fbx(filepath=str(path), automatic_bone_orientation=False)
    elif path.suffix.lower() in ('.glb', '.gltf'):
        bpy.ops.import_scene.gltf(filepath=str(path))
    else:
        raise RuntimeError('Expected FBX or GLB')
    rigs = [o for o in bpy.context.scene.objects if o.type == 'ARMATURE']
    if len(rigs) != 1:
        raise RuntimeError(f'Expected one skeleton; got {len(rigs)}')
    rig = rigs[0]
    action = get_action(rig)
    names = {normalized(b.name): b.name for b in rig.data.bones}
    required = ['hips', 'spine2', 'head', 'leftarm', 'leftforearm', 'lefthand',
                'rightarm', 'rightforearm', 'righthand', 'leftupleg', 'leftleg',
                'leftfoot', 'rightupleg', 'rightleg', 'rightfoot']
    missing = [name for name in required if name not in names]
    if missing:
        raise RuntimeError('Missing humanoid bones: ' + ', '.join(missing))

    def world(short, pose=True, tail=False):
        bone = rig.pose.bones[names[short]] if pose else rig.data.bones[names[short]]
        p = (bone.tail if tail else bone.head) if pose else (bone.tail_local if tail else bone.head_local)
        return rig.matrix_world @ p

    rest_ankles = (world('leftfoot', False) + world('rightfoot', False)) * .5
    rest_up = world('head', False, tail=True) - rest_ankles
    # Native FBXs can have a non-world-Z bind orientation and carry the exact
    # conversion in their own Hips tracks. Measure a 3D rest length, never rotate
    # that bind or infer scale from its world-Z projection.
    skeleton_span = rest_up.length
    if skeleton_span <= .01:
        raise RuntimeError('Degenerate head/ankle skeleton span')
    scale = 1.75 / skeleton_span
    first, last = (float(x) for x in action.frame_range)
    source_fps = bpy.context.scene.render.fps / bpy.context.scene.render.fps_base
    count = max(2, math.ceil((last-first) / source_fps * sample_fps) + 1)
    frames = []
    for i in range(count):
        frame = min(last, first + i * source_fps / sample_fps)
        bpy.context.scene.frame_set(math.floor(frame), subframe=frame-math.floor(frame))
        bpy.context.view_layer.update()
        points = {short: world(short) * scale for short in required}
        for s in ('lefttoebase', 'righttoebase'):
            if s in names:
                points[s] = world(s) * scale
        hips, chest, head = (points[s] for s in ('hips', 'spine2', 'head'))
        # Approximation only: pelvis 40%, trunk 35%, thighs 20%, head 5%.
        thigh_mid = (points['leftupleg'] + points['leftleg'] +
                     points['rightupleg'] + points['rightleg']) / 4
        proxy = hips*.4 + (hips+chest)*.175 + thigh_mid*.2 + head*.05
        frames.append({'sourceFrame': frame, 'seconds': (frame-first)/source_fps,
                       'p': {k: list(v) for k, v in points.items()}, 'comProxy': list(proxy)})

    first_torso = Vector(frames[0]['p']['head']) - Vector(frames[0]['p']['hips'])
    first_up_dot = first_torso.normalized().z
    if first_up_dot < .5:
        raise RuntimeError('Native first pose is not world-Z upright; inspect source axes without retargeting.')

    foot_baseline = min(row['p'][s][2] for row in frames for s in ('leftfoot', 'rightfoot'))
    peak = max(((row['p'][s][2] - row['p']['hips'][2], row, s)
                for row in frames for s in ('leftfoot', 'rightfoot')), key=lambda x: x[0])
    raised_over_hip, peak_row, kicking = peak
    support = 'right' if kicking.startswith('left') else 'left'
    pp = {k: Vector(v) for k, v in peak_row['p'].items()}
    kick_vec = pp[kicking] - pp['hips']; kick_vec.z = 0
    if kick_vec.length > .001:
        kick_vec.normalize()
    else:
        kick_vec = Vector((0, 1, 0))
    torso = pp['spine2'] - pp['hips']
    lean = math.degrees(math.atan2(torso.dot(kick_vec), torso.z))
    knee = angle(pp[support+'upleg']-pp[support+'leg'],
                 pp[support+'foot']-pp[support+'leg'])
    peak_hands_near_head = all((pp[s+'hand']-pp['head']).length < .23
                                for s in ('left', 'right'))
    rows = []
    for row in frames:
        p = row['p']; hands_above_chest = [p[s+'hand'][2]-p['spine2'][2] for s in ('left', 'right')]
        rows.append({'sourceFrame': row['sourceFrame'], 'seconds': row['seconds'],
                     'handsAboveChestMeters': hands_above_chest,
                     'ankleHeightsAboveClipMinMeters': {s:p[s][2]-foot_baseline for s in ('leftfoot','rightfoot')},
                     'bonePoints':p,'comProxy':row['comProxy']})
    hips_span = [max(r['p']['hips'][i] for r in frames)-min(r['p']['hips'][i] for r in frames) for i in range(3)]
    hand_ranges = {s:[min(r['p'][s+'hand'][2]-r['p']['spine2'][2] for r in frames),
                     max(r['p'][s+'hand'][2]-r['p']['spine2'][2] for r in frames)] for s in ('left','right')}
    role = ('high_kick' if 'kick' in path.stem.lower() else 'idle' if 'idle' in path.stem.lower()
            else 'walk' if 'walk' in path.stem.lower() else 'jab' if 'jab' in path.stem.lower()
            else 'hook' if 'hook' in path.stem.lower() else 'unclassified')
    warnings = []
    if role == 'high_kick' and raised_over_hip < .3:
        warnings.append('Not demonstrated to be a high kick: neither ankle rises 30 cm above hip.')
    if role == 'high_kick' and peak_hands_near_head:
        warnings.append('At raised-foot apex both hands are near the head; review against open-hand/chest guard requirement.')
    if role == 'high_kick' and abs(lean) > 40:
        warnings.append('Torso lean exceeds 40 degrees at peak; inspect support and pose silhouette.')
    apex = {'sourceFrame':peak_row['sourceFrame'],'seconds':peak_row['seconds'],
            'kickingAnkle':kicking,'ankleAboveHipMeters':raised_over_hip,
            'ankleAboveClipMinMeters':pp[kicking].z-foot_baseline,
            'supportKneeFlexDegrees':180-knee if knee is not None else None,
            'torsoLeanTowardKickDegrees':lean,
            'bothHandsNearHead':peak_hands_near_head}
    return {'file':str(path),'sha256':hashlib.sha256(path.read_bytes()).hexdigest(),
            'bytes':path.stat().st_size,'format':path.suffix.lower(),
            'skeletonBones':len(rig.data.bones),'skeletonBindSHA256':signature(rig),
            'armatureObjectMatrix':[[round(float(x),6) for x in row] for row in rig.matrix_world],
            'fingerBoneCount':sum(any(f'hand{digit}' in n for digit in ('thumb','index','middle','ring','pinky')) for n in names),
            'action':action.name,'inferredRole':role,'frames':[first,last],'sourceFPS':source_fps,
            'sampleFPS':sample_fps,'seconds':(last-first)/source_fps,
            'normalizedSkeletonHeightMeters':1.75,'actualSkeletonSpanMeters':skeleton_span,
            'restHeadAnkleUpDirection':list(rest_up.normalized()),
            'nativeFirstFrameTorsoWorldZDot':first_up_dot,
            'bindAxesChanged':False,
            'meshCount':sum(o.type=='MESH' for o in bpy.context.scene.objects),
            'hipsWorldSpanMetersXYZ':hips_span,
            'handHeightRelativeToChestMeters':hand_ranges,
            'highKickApex':apex,
            'highKickRenderReview':apex_review(apex, (last-first)/source_fps),
            'warnings':warnings,'samples':rows}


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--out', required=True)
    parser.add_argument('--sample-fps', type=float, default=24)
    parser.add_argument('files', nargs='+')
    args = parser.parse_args(sys.argv[sys.argv.index('--')+1:])
    if args.sample_fps <= 0:
        parser.error('--sample-fps must be positive')
    result = {'sourceFilesChanged':False,'gameAssetsChanged':False,'animationAuthored':False,
              'samplesOnly':True,
              'limitations':['Bone origins are not shoe soles; contact needs final skinned mesh and render validation.',
                             'COM is a skeleton proxy and cannot certify physical balance.',
                             'Foot slide cannot be judged on an in-place clip without intended game root velocity.',
                             'No cloth mesh has been evaluated; leg/robe collision remains a required final-model check.',
                             'A known Mixamo filename is evidence of local provenance, not proof of correctness on a new rig.'],
              'clips':[]}
    for file in args.files:
        try:
            row=audit(Path(file), args.sample_fps); result['clips'].append(row)
            print('AUDITED',Path(file).name,'bones',row['skeletonBones'],'peak ankle over hip',round(row['highKickApex']['ankleAboveHipMeters'],3),flush=True)
        except Exception as error:
            result['clips'].append({'file':file,'error':str(error)})
            print('AUDIT_ERROR',file,str(error),flush=True)
    result['auditCompletedWithoutErrors'] = all('error' not in row for row in result['clips'])
    out=Path(args.out);out.parent.mkdir(parents=True,exist_ok=True)
    out.write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
    print('MOTION_AUDIT_WRITTEN',str(out),flush=True)
    if not result['auditCompletedWithoutErrors']:
        raise RuntimeError('One or more motion audits failed; inspect the written report.')


if __name__ == '__main__':
    main()

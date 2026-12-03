"""Read-only directional evidence from original own-character Mixamo FBXs.

Head/chest forward is a bone proxy based on the rest ankle→toe direction,
not a guessed correction. No source transform, pose key or mesh is changed.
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
    return name.replace('mixamorig:', '').replace('mixamorig', '')


def sample(path):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.fbx(filepath=str(path), automatic_bone_orientation=False)
    rig, = (o for o in bpy.context.scene.objects if o.type == 'ARMATURE')
    names = {normalized(b.name): b.name for b in rig.data.bones}
    def point(name, rest=False):
        return rig.matrix_world @ (rig.data.bones[names[name]].head_local if rest else rig.pose.bones[names[name]].head)
    rest_up = (rig.matrix_world @ rig.data.bones[names['Head']].tail_local) - (point('LeftFoot', True) + point('RightFoot', True)) * .5
    rest_up.normalize()
    rest_forward = sum((point(s + 'ToeBase', True) - point(s + 'Foot', True) for s in ('Left', 'Right')), Vector())
    rest_forward -= rest_up * rest_forward.dot(rest_up)
    rest_forward.normalize()
    rig_world = rig.matrix_world.to_3x3()
    local_rest_forward = rig_world.inverted() @ rest_forward
    action = rig.animation_data.action
    first, last = map(float, action.frame_range)
    fps = bpy.context.scene.render.fps / bpy.context.scene.render.fps_base
    frames = sorted({first, min(last, first + .25*fps), min(last, first + .5*fps),
                     min(last, first + .75*fps), min(last, first + 1.0*fps),
                     min(last, first + 1.0416666666667*fps), min(last, first + 1.25*fps), last})
    rows = []
    for frame in frames:
        bpy.context.scene.frame_set(math.floor(frame), subframe=frame % 1)
        bpy.context.view_layer.update()
        p = {name: point(name) for name in ('Hips', 'Head', 'LeftHand', 'RightHand', 'LeftFoot', 'RightFoot', 'LeftToeBase', 'RightToeBase')}
        forwards = {}
        matrices = {}
        for name in ('Head', 'Neck', 'Spine2', 'Hips'):
            rest = rig.data.bones[names[name]]
            pose = rig.pose.bones[names[name]]
            value = rig_world @ (pose.matrix.to_3x3() @ (rest.matrix_local.to_3x3().inverted() @ local_rest_forward))
            value.normalize()
            forwards[name] = list(value)
            matrices[name] = [list(row) for row in (rig.matrix_world @ pose.matrix)]
        rows.append({'sourceFrame': frame, 'seconds': (frame-first)/fps,
                     'boneForwardProxy': forwards, 'worldMatrices': matrices,
                     'ankleToToeDirections': {s:list((p[s+'ToeBase']-p[s+'Foot']).normalized()) for s in ('Left','Right')},
                     'handsFromHips': {s:list(p[s+'Hand']-p['Hips']) for s in ('Left','Right')},
                     'feetFromHips': {s:list(p[s+'Foot']-p['Hips']) for s in ('Left','Right')},
                     'bonePositions': {k:list(v) for k,v in p.items()}})
    return {'file':str(path), 'sha256':hashlib.sha256(path.read_bytes()).hexdigest(),
            'sourceTransformsChanged':False, 'restUp':list(rest_up), 'restAnkleToeForward':list(rest_forward),
            'forwardProxyLimitation':'Assumes toes point toward the face in the static bind; inspect the real mesh to confirm.',
            'sourceFPS':fps, 'range':[first,last], 'samples':rows}


def main():
    p=argparse.ArgumentParser();p.add_argument('--out', required=True);p.add_argument('files', nargs='+')
    args=p.parse_args(sys.argv[sys.argv.index('--')+1:])
    report={'readOnly':True,'retargeting':False,'clips':[sample(Path(x).resolve()) for x in args.files]}
    path=Path(args.out);path.parent.mkdir(parents=True,exist_ok=True);path.write_text(json.dumps(report,indent=2)+'\n')
    for clip in report['clips']:
        print('NATIVE_FACING',Path(clip['file']).name,'restToes',clip['restAnkleToeForward'],flush=True)
        for row in clip['samples']:
            print('POSE',round(row['seconds'],3),'head', [round(v,3) for v in row['boneForwardProxy']['Head']],
                  'chest',[round(v,3) for v in row['boneForwardProxy']['Spine2']],
                  'leftKick',[round(v,3) for v in row['feetFromHips']['Left']],
                  'leftHand',[round(v,3) for v in row['handsFromHips']['Left']],flush=True)


if __name__=='__main__':
    main()

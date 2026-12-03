"""Offline Mixamo -> rebuilt character animation baking for Blender 4.x/5.x.

This module does not modify the game or any input FBX/GLB. Import it from the
character build script and call bake_manifest(target_rig, native_manifest).
By default the target must have an anatomically matching T-pose. A new rig
bound to the original A-pose can explicitly opt into virtual_t=True, which
calibrates its reference rotations in Blender before baking (never in JS).
The rig needs a uniform transform and Mixamo-compatible bone names. Additional
cloth/twist bones are allowed and may be posed by an explicit after_pose hook.
There is no runtime retargeting and no heuristically guessed palm correction.
"""
from __future__ import annotations
import math
from pathlib import Path
import bpy
from mathutils import Matrix, Vector, Quaternion

MAIN = ('Hips','Spine','Spine1','Spine2','Neck','Head',
        'LeftShoulder','LeftArm','LeftForeArm','LeftHand',
        'RightShoulder','RightArm','RightForeArm','RightHand',
        'LeftUpLeg','LeftLeg','LeftFoot','LeftToeBase',
        'RightUpLeg','RightLeg','RightFoot','RightToeBase')
STANCE_CHECK = ('LeftArm','LeftForeArm','RightArm','RightForeArm',
                'LeftUpLeg','LeftLeg','RightUpLeg','RightLeg','Spine','Spine1')


def short_name(name):
    return name.removeprefix('mixamorig:').removeprefix('mixamorig')


def bone_map(rig):
    out = {}
    for bone in rig.data.bones:
        short = short_name(bone.name)
        if short in out:
            raise ValueError('Ambiguous main bone name: '+short)
        out[short] = bone.name
    return out


def _uniform_scale(matrix):
    scales = tuple(abs(v) for v in matrix.to_scale())
    if min(scales) < 1e-8 or max(scales)-min(scales) > max(scales)*1e-4:
        raise ValueError('Apply non-uniform armature transforms before baking')
    return sum(scales)/3


def _rest_point(rig, mapping, name):
    return rig.matrix_world @ rig.data.bones[mapping[name]].head_local


def _body_basis(rig, mapping):
    # An anatomical coordinate frame, not a bone-roll or palm guess.
    origin = _rest_point(rig,mapping,'Hips')
    up = _rest_point(rig,mapping,'Head')-origin
    right = _rest_point(rig,mapping,'RightUpLeg')-_rest_point(rig,mapping,'LeftUpLeg')
    right.normalize();up -= right*up.dot(right);up.normalize()
    forward = right.cross(up).normalized()
    return Matrix((right,up,forward)).transposed(), origin


def infer_alignment(source, target, smap=None, tmap=None):
    """Map source rest world coordinates to target rest world coordinates.

    Uses hips/head/thigh landmarks, so FBX centimetres and target metres are
    normalized explicitly. Individual source/target bone roll is handled in
    _pose_frame; this alignment only establishes character axes and stature.
    """
    smap = smap or bone_map(source);tmap = tmap or bone_map(target)
    sb, so = _body_basis(source,smap);tb, to = _body_basis(target,tmap)
    sh=(_rest_point(source,smap,'Head')-so).length
    th=(_rest_point(target,tmap,'Head')-to).length
    if min(sh,th)<1e-4:raise ValueError('Degenerate skeleton stature')
    rot=tb@sb.transposed();scale=th/sh
    mat=rot.to_4x4();mat.translation=to-(rot@so)*scale
    for r in range(3):
        for c in range(3):mat[r][c]*=scale
    return mat


def _virtual_t_world_rotations(source,target,smap,tmap,alignment):
    """Author an offline virtual T reference without changing mesh/rest data.

    Each target rest bone receives the minimum WORLD swing that points its
    Y axis at the aligned source T-rest Y axis. Its original axial roll is
    preserved by that swing. Target FK retains its own heads and lengths.
    These are temporary calibration rotations used only while baking.
    """
    ar=alignment.to_quaternion();out={};report=[]
    for name in smap:
        sb=source.data.bones[smap[name]];tb=target.data.bones[tmap[name]]
        sq=(source.matrix_world@sb.matrix_local).to_quaternion();sq.normalize()
        tq=(target.matrix_world@tb.matrix_local).to_quaternion();tq.normalize()
        desired=(ar@sq)@Vector((0,1,0));desired.normalize()
        current=tq@Vector((0,1,0));current.normalize()
        swing=current.rotation_difference(desired);swing.normalize()
        calibrated=swing@tq;calibrated.normalize();out[name]=calibrated
        actual=calibrated@Vector((0,1,0));actual.normalize()
        report.append({'bone':name,'restSwingDegrees':math.degrees(current.angle(desired)),
                       'calibratedDirectionErrorDegrees':math.degrees(actual.angle(desired)),
                       'virtualTRotationWorld':list(calibrated)})
    return out,report


def preflight(source,target,alignment=None,max_stance_degrees=15,virtual_t=False):
    smap,tmap=bone_map(source),bone_map(target)
    for name in MAIN:
        if name not in smap or name not in tmap:
            raise ValueError('Missing main humanoid bone: '+name)
    missing=sorted(set(smap)-set(tmap))
    if missing:raise ValueError('Target is missing native finger/main bones: '+', '.join(missing))
    _uniform_scale(source.matrix_world);_uniform_scale(target.matrix_world)
    alignment=alignment.copy() if alignment is not None else infer_alignment(source,target,smap,tmap)
    alignrot=alignment.to_quaternion()
    calibrated,calibration=(_virtual_t_world_rotations(source,target,smap,tmap,alignment)
                            if virtual_t else ({},[]))
    differences=[]
    for name in STANCE_CHECK:
        s=source.data.bones[smap[name]];t=target.data.bones[tmap[name]]
        sv=(source.matrix_world.to_3x3()@(s.tail_local-s.head_local)).normalized()
        tv=(target.matrix_world.to_3x3()@(t.tail_local-t.head_local)).normalized()
        degrees=math.degrees((alignrot@sv).angle(tv))
        differences.append({'bone':name,'directionDifferenceDegrees':degrees})
        if degrees>max_stance_degrees and not virtual_t:
            raise ValueError(f'{name}: rest stance differs {degrees:.2f} degrees; '
                             'author the matching T-pose before binding. '
                             'Renaming bones is not a rest-pose conversion.')
    if virtual_t:
        error=max(r['calibratedDirectionErrorDegrees']for r in calibration)
        if error>.1:raise ValueError('Offline virtual-T direction calibration failed: '+str(error))
    for short,name in tmap.items():
        if short in smap and any(not c.mute and c.influence>0 for c in target.pose.bones[name].constraints):
            raise ValueError('Mapped deform bone still has live constraints: '+name)
    return smap,tmap,alignment,differences


def skeleton_signature(rig):
    return {short_name(b.name):{
        'parent':short_name(b.parent.name) if b.parent else None,
        'rest':tuple(round(v,6) for row in b.matrix_local for v in row),
    } for b in rig.data.bones}


def _depth(bone):
    return len(bone.parent_recursive)


def _exact_local_compatible(source,target,smap,tmap,alignment):
    """Fast path is allowed only with the original main rest axes/parents.

    New cloth/twist child bones do not invalidate this; inserting a helper
    between native main bones does. Rest-axis roll changes use the generic
    offline bind-delta path below, never uncorrected quaternion copying.
    """
    ar=alignment.to_quaternion()
    for name in smap:
        sb=source.data.bones[smap[name]];tb=target.data.bones[tmap[name]]
        sp=short_name(sb.parent.name) if sb.parent else None
        tp=short_name(tb.parent.name) if tb.parent else None
        if sp!=tp:return False
        sq=(source.matrix_world@sb.matrix_local).to_quaternion()
        tq=(target.matrix_world@tb.matrix_local).to_quaternion()
        expected=ar@sq;expected.normalize();tq.normalize()
        # Float32-rest quaternion dot products can differ by one ULP even for
        # identical axes. Compare components instead of acos(dot) near 1.
        error=min(sum((a-b)**2 for a,b in zip(expected,tq)),
                  sum((a+b)**2 for a,b in zip(expected,tq)))**.5
        if error>1e-5:return False
    return True


def _pose_exact_frame(source,target,smap,tmap,alignment,source_hip_origin,in_place):
    factor=(_uniform_scale(alignment)*_uniform_scale(source.matrix_world)
            /_uniform_scale(target.matrix_world))
    for name in smap:
        basis=source.pose.bones[smap[name]].matrix_basis.copy()
        basis.translation*=factor
        target.pose.bones[tmap[name]].matrix_basis=basis
    bpy.context.view_layer.update()
    if in_place:
        pb=target.pose.bones[tmap['Hips']];bone=pb.bone
        delta=alignment.to_3x3()@((source.matrix_world@source.pose.bones[smap['Hips']].matrix).translation-source_hip_origin)
        delta.x=delta.y=0.0
        pose=pb.matrix.copy()
        pose.translation=target.matrix_world.inverted()@(_rest_point(target,tmap,'Hips')+delta)
        kwargs={}
        if pb.parent:kwargs={'parent_matrix':pb.parent.matrix,'parent_matrix_local':pb.parent.bone.matrix_local}
        pb.matrix_basis=bone.convert_local_to_pose(pose,bone.matrix_local,invert=True,**kwargs)
        bpy.context.view_layer.update()


def _pose_frame(source,target,smap,tmap,alignment,source_hip_origin,in_place,virtual_rest=None):
    """Apply full source bind delta to target rest, once, in offline Blender.

    The per-bone WORLD rotation is A * sourcePose * inverse(sourceRest) *
    inverse(A) * targetRest. Target heads follow the *posed target parent*,
    retaining rebuilt skeleton lengths; only Hips receives root translation.
    Blender's convert_local_to_pose handles target parent/rest and bone roll.
    """
    ar=alignment.to_quaternion();ari=ar.inverted()
    sw=source.matrix_world;tw=target.matrix_world;twi=tw.inverted()
    twri=tw.to_quaternion().inverted()
    source_rot={name:(sw@source.pose.bones[smap[name]].matrix).to_quaternion()
                for name in smap if name in tmap}
    source_rest={name:(sw@source.data.bones[smap[name]].matrix_local).to_quaternion()
                 for name in source_rot}
    hip_world=(sw@source.pose.bones[smap['Hips']].matrix).translation
    hip_delta=alignment.to_3x3()@(hip_world-source_hip_origin)
    if in_place:hip_delta.x=hip_delta.y=0.0  # Blender world Z is up.
    target_hip_rest=_rest_point(target,tmap,'Hips')
    last_depth=None
    for name in sorted(source_rot,key=lambda n:_depth(target.data.bones[tmap[n]])):
        pb=target.pose.bones[tmap[name]];bone=pb.bone
        depth=_depth(bone)
        if last_depth is not None and depth!=last_depth:bpy.context.view_layer.update()
        last_depth=depth
        rest=(virtual_rest[name]if virtual_rest is not None else(tw@bone.matrix_local).to_quaternion())
        qr=ar@source_rot[name]@source_rest[name].inverted()@ari@rest
        qr.normalize()
        pose=(twri@qr).to_matrix().to_4x4()
        if name=='Hips':
            pose.translation=twi@(target_hip_rest+hip_delta)
        elif pb.parent:
            pose.translation=(pb.parent.matrix@pb.parent.bone.matrix_local.inverted()@bone.matrix_local).translation
        else:pose.translation=bone.head_local
        kwargs={}
        if pb.parent:kwargs={'parent_matrix':pb.parent.matrix,'parent_matrix_local':pb.parent.bone.matrix_local}
        pb.matrix_basis=bone.convert_local_to_pose(pose,bone.matrix_local,invert=True,**kwargs)
        pb.rotation_mode='QUATERNION'
    bpy.context.view_layer.update()


def bake_action(source,target,source_action,name,*,fps=30,alignment=None,
                in_place=True,trim_seconds=None,after_pose=None,max_stance_degrees=15,virtual_t=False,
                physics_jump=False):
    """Return a newly sampled Action and a numerical provenance report.

    after_pose(target, context) may explicitly drive authored cloth/twist bones
    before the final key insertion. It must not infer semantic body parts.
    """
    smap,tmap,alignment,stance=preflight(source,target,alignment,max_stance_degrees,virtual_t=virtual_t)
    virtual_rest,calibration=(_virtual_t_world_rotations(source,target,smap,tmap,alignment)
                              if virtual_t else(None,[]))
    exact_local=not virtual_t and _exact_local_compatible(source,target,smap,tmap,alignment)
    scene=bpy.context.scene;scene.render.fps=fps;scene.render.fps_base=1
    source.animation_data_create();source.animation_data.action=source_action
    if getattr(source_action,'slots',None):source.animation_data.action_slot=source_action.slots[0]
    target.animation_data_create()
    action=bpy.data.actions.new(name);action.use_fake_user=True;target.animation_data.action=action
    mapped=[tmap[n] for n in smap if n in tmap]
    keyed=[pb for pb in target.pose.bones if pb.name in mapped or pb.bone.use_deform]
    source_hip_origin=(source.matrix_world@source.data.bones[smap['Hips']].matrix_local).translation
    physics_height=bool(physics_jump and name=='jump')
    target_hip_height=_rest_point(target,tmap,'Hips').z
    removed_vertical=[]
    start,end=map(float,source_action.frame_range)
    if trim_seconds is not None:end=min(end,start+float(trim_seconds)*fps)
    count=max(1,math.ceil(end-start)+1)
    for offset in range(count):
        frame=min(end,start+offset);scene.frame_set(int(frame),subframe=frame-int(frame))
        for pb in target.pose.bones:pb.matrix_basis=Matrix.Identity(4)
        bpy.context.view_layer.update()
        if exact_local:_pose_exact_frame(source,target,smap,tmap,alignment,source_hip_origin,in_place)
        else:_pose_frame(source,target,smap,tmap,alignment,source_hip_origin,in_place,virtual_rest)
        context={'frame':offset+1,'sourceFrame':frame,'fps':fps,'clip':name,
                 'source':source,'sourceMap':smap,'targetMap':tmap}
        if after_pose:after_pose(target,context)
        if physics_height:
            # Gameplay already translates fighter.root through the jump arc.
            # Lock only this clip's world-up pelvis translation; keep its
            # orientation and all FK/tuck rotations. No local axis is guessed.
            hip=target.pose.bones[tmap['Hips']]
            pose_world=target.matrix_world@hip.matrix
            removed_vertical.append(pose_world.translation.z-target_hip_height)
            location=pose_world.translation.copy();location.z=target_hip_height;pose_world.translation=location
            hip.matrix=target.matrix_world.inverted()@pose_world
        bpy.context.view_layer.update()
        for pb in keyed:
            pb.rotation_mode='QUATERNION'
            for path in ('location','rotation_quaternion','scale'):
                pb.keyframe_insert(data_path=path,frame=offset+1,group=pb.name)
    method=('offline virtual-T calibration + own-motion bind delta; target-parent FK translation' if virtual_t
            else 'strict matching-rest native local transforms' if exact_local
            else 'offline per-bone bind-delta rotation; target-parent translation')
    report={'clip':name,'frames':count,'fps':fps,'duration':(count-1)/fps,
                   'mappedBones':len(mapped),'keyedDeformBones':len(keyed),
                   'inPlace':in_place,'maxRestDirectionDegrees':max(r['directionDifferenceDegrees'] for r in stance),
                   'runtimeRetargeting':False,'virtualTCalibration':bool(virtual_t),
                   'physicsOwnsJumpHeight':physics_height,
                   'removedVerticalRange':(max(removed_vertical)-min(removed_vertical))if removed_vertical else 0.,
                   'removedVerticalMinimum':min(removed_vertical)if removed_vertical else 0.,
                   'removedVerticalMaximum':max(removed_vertical)if removed_vertical else 0.,
                   'method':method}
    if virtual_t:report['calibration']={'maxRestSwingDegrees':max(r['restSwingDegrees']for r in calibration),
                                      'maxCalibratedDirectionErrorDegrees':max(r['calibratedDirectionErrorDegrees']for r in calibration),
                                      'perBone':calibration,'meshRestChanged':False}
    return action,report
def _import_native_fbx(path):
    before=set(bpy.data.objects)
    bpy.ops.import_scene.fbx(filepath=str(Path(path).resolve()),automatic_bone_orientation=False)
    objects=set(bpy.data.objects)-before
    rigs=[o for o in objects if o.type=='ARMATURE']
    if len(rigs)!=1:raise ValueError('Expected one native source skeleton: '+str(path))
    rig=rigs[0]
    if not rig.animation_data or not rig.animation_data.action:
        raise ValueError('No native source action: '+str(path))
    return rig,objects,rig.animation_data.action


def bake_manifest(target,manifest,*,fps=30,alignment=None,after_pose=None,virtual_t=False,physics_jump=False):
    """Import each original character FBX, validate identical source binds,
    and bake into target Actions/NLA. Does not export or touch input files.
    """
    reports=[];expected=None;target.animation_data_create()
    for track in target.animation_data.nla_tracks:track.mute=True
    for name,path in manifest['clips'].items():
        previous={k:set(getattr(bpy.data,k)) for k in ('meshes','armatures','materials','images','actions')}
        source,objects,source_action=_import_native_fbx(path)
        signature=skeleton_signature(source)
        if expected is None:expected=signature
        elif signature!=expected:raise ValueError('Native source bind mismatch: '+name)
        trim=manifest.get('trim',{}).get(name,{}).get('endSeconds')
        action,report=bake_action(source,target,source_action,name,fps=fps,alignment=alignment,
                                  trim_seconds=trim,after_pose=after_pose,virtual_t=virtual_t,physics_jump=physics_jump)
        reports.append(report)
        target.animation_data.action=None
        track=target.animation_data.nla_tracks.new();track.name=name;track.mute=True
        strip=track.strips.new(name,1,action);strip.name=name
        for obj in objects:bpy.data.objects.remove(obj,do_unlink=True)
        for key,old in previous.items():
            for block in set(getattr(bpy.data,key))-old:
                if block!=action and block.users==0:getattr(bpy.data,key).remove(block)
    for track in target.animation_data.nla_tracks:track.mute=False
    return reports

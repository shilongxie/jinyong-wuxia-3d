"""Same-rig offline guard-walk composition, Blender 4.5+.

add_guard_walk_back(rig) copies THIS rig's own walk_back Action, retains every
lower/cloth curve exactly, and replaces only upper body + forearm-twist curves
with THIS rig's own stable middle block pose. No retargeting, rebinding, file
writes, or source action edits. The result is a separately named NLA clip.
"""
from __future__ import annotations
import bpy,hashlib,json,math,re
from mathutils import Matrix

NAME='guard_walk_back'
FEET=('LeftFoot','RightFoot','LeftToeBase','RightToeBase')


def _short(name):return name.removeprefix('mixamorig:').removeprefix('mixamorig')


def _own_action(rig,name):
    if not rig.animation_data:raise ValueError('Rig has no own baked NLA actions')
    found=[strip.action for track in rig.animation_data.nla_tracks if track.name==name for strip in track.strips if strip.action]
    if len(found)!=1:raise ValueError('Expected exactly one own '+name+' NLA action on '+rig.name)
    return found[0]


def _curve_owner(action):
    if getattr(action,'slots',None):
        if len(action.slots)!=1:raise ValueError('Guard composition expects one own rig Action slot')
        bags=[]
        for layer in action.layers:
            for strip in layer.strips:
                if hasattr(strip,'channelbag'):
                    bag=strip.channelbag(action.slots[0])
                    if bag and len(bag.fcurves):bags.append(bag)
        if len(bags)!=1:raise ValueError('Guard composition expects one keyframe channelbag')
        return bags[0].fcurves
    return action.fcurves


def _path_bone(path):
    match=re.match(r'^pose\.bones\[("(?:\\.|[^"])*")\]\.(.+)$',path)
    return (json.loads(match.group(1)),match.group(2))if match else(None,None)


def _upper_names(rig):
    stems=('Spine','Neck','Head','LeftShoulder','RightShoulder','LeftArm','RightArm','LeftForeArm','RightForeArm','LeftHand','RightHand')
    return{b.name for b in rig.data.bones if _short(b.name).startswith(stems)or b.name.startswith('twist_forearm_')}


def _signature(action,excluded=()):
    rows=[]
    for curve in _curve_owner(action):
        bone,_=_path_bone(curve.data_path)
        if bone in excluded:continue
        if len(curve.modifiers):raise ValueError('Own baked curves must not have procedural modifiers')
        rows.append({'path':curve.data_path,'index':curve.array_index,'extrapolation':curve.extrapolation,'mute':curve.mute,
           'keys':[{'co':list(k.co),'left':list(k.handle_left),'right':list(k.handle_right),
                    'interpolation':k.interpolation,'leftType':k.handle_left_type,'rightType':k.handle_right_type}for k in curve.keyframe_points]})
    rows.sort(key=lambda row:(row['path'],row['index']))
    return hashlib.sha256(json.dumps(rows,sort_keys=True,separators=(',',':')).encode()).hexdigest(),len(rows)


def _assign(rig,action):
    for track in rig.animation_data.nla_tracks:track.mute=True
    rig.animation_data.action=action
    if getattr(action,'slots',None):rig.animation_data.action_slot=action.slots[0]
    for pb in rig.pose.bones:pb.matrix_basis=Matrix.Identity(4)


def _frame(frame):
    bpy.context.scene.frame_set(int(frame),subframe=float(frame-int(frame)));bpy.context.view_layer.update()


def _stable_middle_frame(rig,block):
    """Minimum adjacent local rotation change within the central half."""
    _assign(rig,block);start,end=map(float,block.frame_range)
    first=max(math.ceil(start+1),math.ceil(start+(end-start)*.25))
    last=min(math.floor(end-1),math.floor(start+(end-start)*.75))
    if last<first:return(start+end)/2,{'method':'short clip midpoint','maxAdjacentQuaternionChangeDegrees':None}
    names={_short(b.name):b.name for b in rig.data.bones}
    checked=[names[n]for n in ('Spine1','Spine2','LeftShoulder','RightShoulder','LeftArm','RightArm','LeftForeArm','RightForeArm')if n in names]
    poses={}
    for frame in range(first-1,last+2):
        _frame(frame);poses[frame]=[rig.pose.bones[name].matrix_basis.to_quaternion()for name in checked]
    def distance(a,b):
        angle=a.rotation_difference(b).angle
        return min(angle,abs(2*math.pi-angle))
    scores={frame:max(distance(a,b)for pa,pb in ((poses[frame-1],poses[frame]),(poses[frame],poses[frame+1]))for a,b in zip(pa,pb))for frame in range(first,last+1)}
    midpoint=(start+end)/2;chosen=min(scores,key=lambda frame:(scores[frame],abs(frame-midpoint)))
    return float(chosen),{'method':'minimum adjacent upper-body local quaternion change in block middle25%-75%',
                          'searchFrames':[first,last],'maxAdjacentQuaternionChangeDegrees':math.degrees(scores[chosen])}


def _capture_upper(rig,block,upper,frame):
    _assign(rig,block);_frame(frame);result={}
    for name in upper:
        pb=rig.pose.bones[name]
        loc,rot,scale=pb.matrix_basis.decompose();rot.normalize()
        result[name]={'location':list(loc),'rotation_quaternion':list(rot),'scale':list(scale),'matrix':list(v for row in pb.matrix_basis for v in row)}
    return result


def _feet_samples(rig,action,frames):
    _assign(rig,action);mapping={_short(b.name):b.name for b in rig.data.bones}
    if any(n not in mapping for n in FEET):raise ValueError('Own game rig lacks Foot/ToeBase contact proxies')
    out=[]
    for frame in frames:
        _frame(frame);out.append({name:(rig.matrix_world@rig.pose.bones[mapping[name]].matrix).translation.copy()for name in FEET})
    return out


def add_guard_walk_back(rig):
    """Return a provenance/strict-check report and append the own new NLA clip.

    The lower action is cloned, not re-evaluated into differently sampled
    curves. Upper local transforms are constant; their world positions still
    follow the retained walking Hips, as expected for a guarding walk.
    """
    if rig.type!='ARMATURE':raise TypeError('Expected the new game deform armature')
    if any(track.name==NAME for track in rig.animation_data.nla_tracks):raise ValueError('Guard clip already exists; rebuild from the23 base actions before composing again')
    walk=_own_action(rig,'walk_back');block=_own_action(rig,'block');upper=_upper_names(rig)
    if not upper:raise ValueError('No explicit upper-body bone set found')
    if any(pb.constraints for pb in rig.pose.bones):raise ValueError('Guard composition requires constraint-free baked deform bones')
    original_mutes=[(track,track.mute)for track in rig.animation_data.nla_tracks]
    original_action=rig.animation_data.action;original_slot=getattr(rig.animation_data,'action_slot',None)
    scene=bpy.context.scene;old_frame=scene.frame_current;old_subframe=scene.frame_subframe
    lower_hash,lower_curves=_signature(walk,upper);walk_hash,_=_signature(walk);block_hash,_=_signature(block)
    guard=None;track=None
    try:
        stable,stability=_stable_middle_frame(rig,block)
        snapshot=_capture_upper(rig,block,upper,stable)
        start,end=map(float,walk.frame_range);sample_frames=list(range(math.ceil(start),math.floor(end)+1))
        if not sample_frames:sample_frames=[start,end]
        baseline_feet=_feet_samples(rig,walk,sample_frames)
        guard=walk.copy();guard.name=NAME;guard.use_fake_user=True
        guard['offline_guard_walk_generated']=True;guard['source_walk_action']=walk.name;guard['source_block_action']=block.name;guard['source_block_frame']=stable
        owner=_curve_owner(guard)
        for curve in list(owner):
            bone,_=_path_bone(curve.data_path)
            if bone in upper:owner.remove(curve)
        for bone,values in snapshot.items():
            rig.pose.bones[bone].rotation_mode='QUATERNION'
            for prop in ('location','rotation_quaternion','scale'):
                path='pose.bones['+json.dumps(bone)+'].'+prop
                for index,value in enumerate(values[prop]):
                    curve=owner.new(data_path=path,index=index)
                    for frame in (start,end):
                        key=curve.keyframe_points.insert(frame,float(value));key.interpolation='CONSTANT'
        after_hash,after_count=_signature(guard,upper)
        if lower_hash!=after_hash or lower_curves!=after_count:raise RuntimeError('Lower/cloth curves were changed during guard composition')
        guard_feet=_feet_samples(rig,guard,sample_frames)
        max_foot=max((a[name]-b[name]).length for a,b in zip(baseline_feet,guard_feet)for name in FEET)
        max_upper=0.
        _assign(rig,guard)
        for frame in sample_frames:
            _frame(frame)
            for bone,values in snapshot.items():
                actual=list(v for row in rig.pose.bones[bone].matrix_basis for v in row)
                max_upper=max(max_upper,max(abs(a-b)for a,b in zip(actual,values['matrix'])))
        if max_foot>2e-6:raise RuntimeError('Guard clip changed actual Foot/ToeBase trajectories: '+str(max_foot))
        if max_upper>5e-5:raise RuntimeError('Upper pose is not the own block snapshot: '+str(max_upper))
        if _signature(walk)[0]!=walk_hash or _signature(block)[0]!=block_hash:raise RuntimeError('Own source actions were modified')
        rig.animation_data.action=None;track=rig.animation_data.nla_tracks.new();track.name=NAME
        strip=track.strips.new(NAME,int(start),guard);strip.name=NAME
        report={'clip':NAME,'rig':rig.name,'inputBlend':bpy.data.filepath,'sourceWalkAction':walk.name,'sourceBlockAction':block.name,
          'sourceBlockFrame':stable,'sourceBlockStability':stability,'frames':[start,end],'sampledFrames':len(sample_frames),
          'upperFrozenBones':sorted(upper),'upperFrozenBoneCount':len(upper),'lowerAndClothCurveCount':lower_curves,
          'lowerCurvesHashBefore':lower_hash,'lowerCurvesHashAfter':after_hash,'lowerCurvesIdentical':True,
          'maxFootTrajectoryDifferenceMetres':max_foot,'maxUpperLocalMatrixDifference':max_upper,
          'sourceActionsUnchanged':True,'suggestedLocomotionAlias':'walk_back','runtimeRetargeting':False,
          'method':'same-rig own walk_back cloned; own block local upper transforms frozen at a stable middle frame',
          'limits':['The preserved lower-bone trajectory proves identical Foot/ToeBase gait, not garment collision or aesthetic acceptance.',
                    'Upper local pose matches block; its world position intentionally follows retained walking pelvis motion.',
                    'The runtime animation loop set must include guard_walk_back.']}
    except Exception:
        if track:rig.animation_data.nla_tracks.remove(track)
        if guard:
            if rig.animation_data.action==guard:rig.animation_data.action=None
            bpy.data.actions.remove(guard,do_unlink=True)
        raise
    finally:
        for item,mute in original_mutes:item.mute=mute
        rig.animation_data.action=original_action
        if original_action and original_slot:rig.animation_data.action_slot=original_slot
        scene.frame_set(old_frame,subframe=old_subframe);bpy.context.view_layer.update()
    if track:track.mute=False
    return report

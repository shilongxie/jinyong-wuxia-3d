"""Read-only 30Hz stance-speed measurements from the NEW authoring .blend.

blender -b -t 2 --python tools/rig-v4b/measure_gait.py -- \
  --blend assets/models/source/v4b/qiaofeng/qiaofeng_v4_authoring.blend

No source FBX, synthetic pose, or old character is substituted when the new
candidate is missing. This script never saves the .blend or edits game files.
NLA is muted and each own Action is evaluated directly. A speed suggestion is
withheld when root motion, too few contacts, or inconsistent foot proxies make
it unreliable; no fixed3/1.5m/s fallback is fabricated.
"""
from __future__ import annotations
import argparse,hashlib,json,math,pathlib,sys
import bpy
import numpy as np
from mathutils import Matrix,Vector

ROOT=pathlib.Path(__file__).resolve().parents[2]
WORK=ROOT/'assets/models/source/v4b/qiaofeng'
CLIPS=('walk_fwd','walk_back','strafe','strafe_r','run')
BONES=('LeftFoot','RightFoot','LeftToeBase','RightToeBase')


def _short(name):return name.removeprefix('mixamorig:').removeprefix('mixamorig')


def _bone_map(rig):return{_short(b.name):b.name for b in rig.data.bones}


def _choose_rig(name=None):
    if name:
        obj=bpy.data.objects.get(name)
        if not obj or obj.type!='ARMATURE':raise ValueError('Requested game deform rig not found: '+name)
        return obj
    for candidate in ('Qiaofeng_Game_Deform','GameDeform'):
        obj=bpy.data.objects.get(candidate)
        if obj and obj.type=='ARMATURE':return obj
    matches=[]
    for obj in bpy.context.scene.objects:
        if obj.type!='ARMATURE':continue
        names=_bone_map(obj)
        if all(n in names for n in ('Hips',*BONES))and obj.animation_data and len(obj.animation_data.nla_tracks):matches.append(obj)
    if len(matches)!=1:raise ValueError('Expected one animated game deform rig; use --rig to select explicitly')
    return matches[0]


def _action(rig,name):
    if rig.animation_data:
        matches=[strip.action for track in rig.animation_data.nla_tracks if track.name==name for strip in track.strips if strip.action]
        if len(matches)==1:return matches[0]
        if len(matches)>1:raise ValueError('Multiple own actions on the '+name+' NLA track')
    action=bpy.data.actions.get(name)
    if action:return action
    raise ValueError('Own action not found: '+name)


def _assign_action(rig,action):
    rig.animation_data_create()
    for track in rig.animation_data.nla_tracks:track.mute=True
    rig.animation_data.action=action
    if getattr(action,'slots',None):rig.animation_data.action_slot=action.slots[0]
    for pb in rig.pose.bones:pb.matrix_basis=Matrix.Identity(4)


def _sample(rig,action,sample_fps=30,action_fps=None):
    """World-space Blender Z-up metres, not a guessed local bone axis."""
    _assign_action(rig,action);names=_bone_map(rig)
    for name in ('Hips',*BONES):
        if name not in names:raise ValueError('Game rig lacks foot/hip bone '+name)
    scene=bpy.context.scene;fps=action_fps or float(action.get('baked_fps',scene.render.fps/scene.render.fps_base))
    start,end=map(float,action.frame_range);duration=(end-start)/fps
    count=max(2,int(math.ceil(duration*sample_fps))+1)
    times=np.minimum(np.arange(count,dtype=float)/sample_fps,duration)
    times=np.unique(times);frames=start+times*fps
    result={name:[]for name in ('Hips',*BONES)};origins=[]
    for frame in frames:
        scene.frame_set(int(frame),subframe=float(frame-int(frame)));bpy.context.view_layer.update()
        for name in result:result[name].append(list(rig.matrix_world@rig.pose.bones[names[name]].head))
        origins.append(list(rig.matrix_world.translation))
    return {'time':times,'frame':frames,'positions':{k:np.asarray(v,dtype=float)for k,v in result.items()},
            'origins':np.asarray(origins,dtype=float),'duration':duration,'actionFPS':fps,'sampleFPS':sample_fps}


def _percentiles(values,qs=(10,25,50,75,90)):
    return{str(q):float(np.percentile(values,q))for q in qs}if len(values)else{}


def _proxy(name,sample):
    p=sample['positions'][name];times=sample['time'];dt=np.diff(times)
    velocity=np.divide(np.diff(p,axis=0),dt[:,None],out=np.zeros_like(np.diff(p,axis=0)),where=dt[:,None]>1e-9)
    speed=np.linalg.norm(velocity[:,:2],axis=1);z=p[:,2];zmin=float(z.min());z35=float(np.percentile(z,35))
    masks={'minimumPlus1cm':z<=zmin+.01,'lowest35percent':z<=z35+1e-9}
    contacts={};min_edges=max(2,int(math.ceil(len(speed)*.04)))
    for method,mask in masks.items():
        active=mask[:-1]&mask[1:];ids=np.flatnonzero(active);values=speed[ids]
        contacts[method]={'thresholdHeightMetres':zmin+.01 if method=='minimumPlus1cm'else z35,
            'lowFrames':int(mask.sum()),'stanceEdges':len(ids),'indices':list(map(int,ids)),
            'medianAbsoluteHorizontalSpeedMps':float(np.median(values))if len(values)else None,
            'medianVelocityXYMps':list(map(float,np.median(velocity[ids,:2],axis=0)))if len(values)else None,
            'absoluteSpeedPercentilesMps':_percentiles(values),
            'medianAbsoluteVerticalSpeedMps':float(np.median(np.abs(velocity[ids,2])))if len(values)else None}
    chosen='minimumPlus1cm'if contacts['minimumPlus1cm']['stanceEdges']>=min_edges else'lowest35percent'
    if contacts[chosen]['stanceEdges']<min_edges:chosen=None
    indices=contacts[chosen]['indices']if chosen else[]
    rows=[]
    for i,time in enumerate(times):
        rows.append({'timeSeconds':float(time),'actionFrame':float(sample['frame'][i]),'positionWorldXYZMetres':list(map(float,p[i])),
                     'horizontalVelocityToNextXYMps':list(map(float,velocity[i,:2]))if i<len(velocity)else None,
                     'absoluteHorizontalSpeedToNextMps':float(speed[i])if i<len(speed)else None,
                     'verticalSpeedToNextMps':float(velocity[i,2])if i<len(velocity)else None,
                     'lowMinimumPlus1cm':bool(masks['minimumPlus1cm'][i]),'lowPercentile35':bool(masks['lowest35percent'][i])})
    return({'bone':name,'minimumBoneHeightMetres':zmin,'maximumBoneHeightMetres':float(z.max()),
             'heightPercentile35Metres':z35,'contactMethods':contacts,'selectedContactMethod':chosen,
             'naturalSpeedEstimateMps':contacts[chosen]['medianAbsoluteHorizontalSpeedMps']if chosen else None,'samples':rows},
            velocity[indices,:2]if indices else np.empty((0,2)))


def _gait_clip(rig,action,name,sample_fps,action_fps):
    sample=_sample(rig,action,sample_fps,action_fps);proxies=[];velocities=[];estimates=[];warnings=[]
    for bone in BONES:
        row,vel=_proxy(bone,sample);proxies.append(row)
        if row['naturalSpeedEstimateMps']is not None:
            estimates.append(row['naturalSpeedEstimateMps']);velocities.extend(vel)
    velocity=np.asarray(velocities,dtype=float).reshape((-1,2));absolute=np.linalg.norm(velocity,axis=1)
    median=float(np.median(estimates))if estimates else None
    medianv=np.median(velocity,axis=0)if len(velocity)else np.zeros(2)
    unit=np.divide(velocity,absolute[:,None],out=np.zeros_like(velocity),where=absolute[:,None]>1e-9)if len(absolute)else np.empty((0,2))
    coherence=float(np.linalg.norm(np.mean(unit,axis=0)))if len(unit)else 0.
    hips=sample['positions']['Hips'];hspan=np.ptp(hips,axis=0);rspan=np.ptp(sample['origins'],axis=0)
    inplace=bool(max(hspan[:2])<.02 and max(rspan[:2])<.01)
    spread=(float(np.median(np.abs(np.asarray(estimates)-median)))/max(.001,median))if estimates else None
    valid=len(estimates)>=2 and len(absolute)>=6 and median is not None and median>.05 and inplace and coherence>.55
    if not inplace:warnings.append('Horizontal pelvis/rig root motion remains; do not treat this as an in-place clip calibration.')
    if len(estimates)<2 or len(absolute)<6:warnings.append('Too few low-foot stance samples/proxies for a reliable speed suggestion.')
    if median is not None and median<=.05:warnings.append('The contact feet have negligible horizontal travel; no nonzero speed is inferred.')
    if coherence<.55:warnings.append('Low-foot horizontal directions disagree; a single constant root speed may not cancel this gait.')
    if spread is not None and spread>.30:warnings.append('Foot/Toe proxy speed estimates disagree by a large median relative dispersion.')
    if any(row['selectedContactMethod']=='lowest35percent'for row in proxies):warnings.append('At least one proxy used lowest35% because the strict1cm contact band had too few edges.')
    confidence='none'if not valid else'low'if spread is not None and spread>.30 else'medium'if coherence<.8 or len(absolute)<16 else'high'
    suggestion=median if valid and confidence!='low'else None
    return {'clip':name,'action':action.name,'durationSeconds':sample['duration'],'actionFPS':sample['actionFPS'],'sampleFPS':sample_fps,
       'inPlaceHorizontalRootVerified':inplace,'hipsSpanXYZMetres':list(map(float,hspan)),'rigOriginSpanXYZMetres':list(map(float,rspan)),
       'naturalContactSpeedEstimateMps':median,'suggestedSpeedMps':suggestion,'usableForCalibration':suggestion is not None,
       'suggestedRootVelocityXYMps':list(map(float,-medianv))if suggestion is not None else None,
       'directionCoherence':coherence,'confidence':confidence,
       'uncertainty':{'kind':'empirical dispersion of observed contacts/proxies, not a statistical confidence interval',
           'proxySpeedRangeMps':[float(min(estimates)),float(max(estimates))]if estimates else None,
           'proxyMedianAbsoluteDeviationRelative':spread,'absoluteContactSpeedPercentilesMps':_percentiles(absolute),
           'validProxyCount':len(estimates),'contactEdgeSamples':len(absolute)},
       'warnings':warnings,'footProxies':proxies}


def _vertical_audit(rig,sample_fps,action_fps):
    rows=[]
    for name in ('jump','knockdown','get_up','dodge','finisher_kick'):
        try:action=_action(rig,name)
        except ValueError:continue
        sample=_sample(rig,action,sample_fps,action_fps);hips=sample['positions']['Hips'];span=float(np.ptp(hips[:,2]))
        rows.append({'clip':name,'hipsWorldMinimumZMetres':float(hips[:,2].min()),'hipsWorldMaximumZMetres':float(hips[:,2].max()),
           'hipsVerticalRangeMetres':span,'physicsJumpDoubleHeightRisk':bool(name=='jump'and span>.01),
           'samples':[{'timeSeconds':float(t),'hipsHeightMetres':float(z)}for t,z in zip(sample['time'],hips[:,2])]})
    return {'physicsContext':'core.js translates fighter.p.y; view.js places visual root at f.p.y, while the clip can also translate Hips. Jump grounding is bypassed.',
       'recommendedOfflinePolicy':'Only jump may pin Hips world-up translation to rest when physics owns its jump arc. Keep leg/spine rotations. Do not blanket-pin knockdown/get_up, whose low pelvis is required for lying/getting up.',
       'clips':rows,'limits':'A nonzero clip vertical range proves an additive visual translation is present, not that its peak coincides with the physics peak. Combined timing still needs actual game playback.'}


def measure(blend_path,out_path=None,*,rig_name=None,sample_fps=30,action_fps=None):
    blend_path=pathlib.Path(blend_path).expanduser().resolve()
    if not blend_path.is_file():raise FileNotFoundError('New candidate is not ready; no old/synthetic model will be substituted: '+str(blend_path))
    input_sha=hashlib.sha256(blend_path.read_bytes()).hexdigest()
    bpy.ops.wm.open_mainfile(filepath=str(blend_path));rig=_choose_rig(rig_name)
    rows=[_gait_clip(rig,_action(rig,name),name,sample_fps,action_fps)for name in CLIPS]
    metadata={row['clip']:{'speedMps':row['suggestedSpeedMps'],'source':'measured low-foot stance velocity at30Hz','confidence':row['confidence']}
              for row in rows if row['usableForCalibration']}
    result={'blender':bpy.app.version_string,'inputBlend':str(blend_path),'inputBlendSha256':input_sha,'rig':rig.name,'coordinateSystem':'Blender world Z-up metres; horizontal XY; no local-axis guesses',
       'sampleFPS':sample_fps,'clipCount':len(rows),'clips':rows,'metadataLocomotionSuggestions':metadata,
       'verticalMotionAudit':_vertical_audit(rig,sample_fps,action_fps),'blendSavedOrChanged':False,'gameFilesChanged':False,
       'limits':['Foot/Toe bones are contact proxies, not exact shoe soles; use actual skinned-foot playback to verify clearance.',
                 'A natural in-place speed is the negative stance foot velocity. A speed suggestion does not independently prove no sliding in game.',
                 'If gameplay speed / measured speed exceeds the configured animation rate clamp, sliding will remain even with correct metadata.',
                 'No default natural speed is guessed when contacts are absent or inconsistent. Missing suggestions require review.']}
    if hashlib.sha256(blend_path.read_bytes()).hexdigest()!=input_sha:raise RuntimeError('Candidate changed on disk during measurement; rerun against the finished candidate')
    result['inputBlendUnchangedDuringSampling']=True
    output=pathlib.Path(out_path or blend_path.parent/'gait-report.json');output.parent.mkdir(parents=True,exist_ok=True)
    locomotion_output=output.with_name('gait-locomotion.json');locomotion_output.write_text(json.dumps(metadata,ensure_ascii=False,indent=2))
    result['locomotionSuggestionFile']=str(locomotion_output)
    output.write_text(json.dumps(result,ensure_ascii=False,indent=2))
    print('GAIT_MEASURED',json.dumps({'blender':bpy.app.version_string,'rig':rig.name,'clips':{r['clip']:{'speedMps':r['suggestedSpeedMps'],'confidence':r['confidence']}for r in rows},'report':str(output)}),flush=True)
    return result


if __name__=='__main__':
    args=sys.argv[sys.argv.index('--')+1:]if'--'in sys.argv else[]
    parser=argparse.ArgumentParser();parser.add_argument('--blend',default=str(WORK/'qiaofeng_v4_authoring.blend'));parser.add_argument('--out');parser.add_argument('--rig');parser.add_argument('--sample-fps',type=float,default=30);parser.add_argument('--action-fps',type=float)
    options=parser.parse_args(args);measure(options.blend,options.out,rig_name=options.rig,sample_fps=options.sample_fps,action_fps=options.action_fps)

"""Publish a compact, path-scrubbed summary of actual measured gait data."""
import json,pathlib
ROOT=pathlib.Path(__file__).resolve().parents[2];WORK=ROOT/'assets/models/source/v4b/qiaofeng'
d=json.loads((WORK/'gait-report.json').read_text());guard=json.loads((WORK/'motion/guard-walk-check.json').read_text())
clips=[]
for row in d['clips']:
 feet=[]
 for foot in row['footProxies']:
  method=foot['selectedContactMethod'];contact=foot['contactMethods'][method]if method else{}
  feet.append({'bone':foot['bone'],'minimumBoneHeightMetres':foot['minimumBoneHeightMetres'],'maximumBoneHeightMetres':foot['maximumBoneHeightMetres'],
   'selectedContactMethod':method,'contactHeightThresholdMetres':contact.get('thresholdHeightMetres'),'stanceEdgeSamples':contact.get('stanceEdges',0),
   'medianAbsoluteHorizontalSpeedMps':foot['naturalSpeedEstimateMps']})
 clips.append({'clip':row['clip'],'durationSeconds':row['durationSeconds'],'speedMps':row['suggestedSpeedMps'],'usableForCalibration':row['usableForCalibration'],
  'confidence':row['confidence'],'directionCoherence':row['directionCoherence'],'hipsSpanXYZMetres':row['hipsSpanXYZMetres'],
  'inPlaceHorizontalRootVerified':row['inPlaceHorizontalRootVerified'],'contactStatistics':row['uncertainty'],'footProxies':feet,'warnings':row['warnings']})
jump=next((r for r in d['verticalMotionAudit']['clips']if r['clip']=='jump'),None)
summary={'character':'qiaofeng','blender':d['blender'],'authoringFile':'qiaofeng_v4_authoring.blend','authoringSha256':d['inputBlendSha256'],
 'inputUnchangedDuringSampling':d['inputBlendUnchangedDuringSampling'],'sampleFPS':d['sampleFPS'],
 'method':'NLA fully muted; each final own Action sampled at30Hz. Foot/ToeBase low-height stance velocities estimate in-place natural speed.',
 'clips':clips,'locomotion':d['metadataLocomotionSuggestions'],
 'physicsJump':{'hipsWorldMinimumZMetres':jump['hipsWorldMinimumZMetres'],'hipsWorldMaximumZMetres':jump['hipsWorldMaximumZMetres'],
  'hipsVerticalRangeMetres':jump['hipsVerticalRangeMetres'],'additivePelvisJumpHeightRiskDetected':jump['physicsJumpDoubleHeightRisk'],
  'policy':'Gameplay owns root jump height; only jump Hips world-Z translation was locked offline, preserving limb/spine rotation.'}if jump else None,
 'guardWalkBackComposition':{'clip':'guard_walk_back','locomotionAlias':'walk_back','lowerCurvesIdentical':guard['lowerCurvesIdentical'],
  'maxFootTrajectoryDifferenceMetres':guard['maxFootTrajectoryDifferenceMetres'],'maxUpperLocalMatrixDifference':guard['maxUpperLocalMatrixDifference'],
  'sampledFrames':guard['sampledFrames'],'sourceWalkAction':guard['sourceWalkAction'],'sourceBlockAction':guard['sourceBlockAction'],
  'sourceBlockFrame':guard['sourceBlockFrame'],'testBlender':guard['blender'],'testAuthoringSha256':guard['sourceInputSha256'],
  'scope':'Previously completed same-rig composition test on an earlier authoring copy; not rerun during final gait sampling.'},
 'physicalIPhoneTested':False,'gameFilesChangedByMeasurement':False,'overallModelStatus':'FAILED: separate deformation/visual acceptance, see delivery.json',
 'limitations':['Natural gait speed is an animation calibration measurement, not overall character acceptance.',
  'Foot/ToeBase heights are bone proxies, not exact skinned shoe-sole contact.',
  'The original and new topology have different triangle counts; deformation acceptance uses separate per-pose bad-triangle fractions.',
  'Animation rate clamps, defending movement selection, grounding, transition quality, cloth collision, and actual device performance still need game checks.',
  'No physical iPhone Safari test was performed.']}
p=ROOT/'qa/rig/v4b/qiaofeng/gait-summary.json';p.parent.mkdir(parents=True,exist_ok=True);text=json.dumps(summary,ensure_ascii=False,indent=2)
assert'/Users/'not in text and'/tmp/'not in text,'Public summary contains a local absolute path'
p.write_text(text)
print('GAIT_SUMMARY_WRITTEN',p.relative_to(ROOT),summary['authoringSha256'],'jumpZRange',summary['physicsJump']['hipsVerticalRangeMetres'])

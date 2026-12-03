"""Render the frozen final candidate's12 stress poses; no geometry or weight edits.
Produces only public QA PNG/JSON. Never saves the input blend or changes source assets.
"""
import bpy,sys,json,hashlib,shutil
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent))
from common import ROOT,WORK
import skin_validate as skin
QA=ROOT/'qa/rig/v4b/qiaofeng';QA.mkdir(parents=True,exist_ok=True)
PRIVATE=ROOT/'assets/models/source/v4b/qiao/ownership-audit/detached/final'
INPUT=WORK/'weighted_detached_final.blend';SOURCE=ROOT/'models/qiaofeng.glb';input_sha=hashlib.sha256(INPUT.read_bytes()).hexdigest();source_sha=hashlib.sha256(SOURCE.read_bytes()).hexdigest()
bpy.ops.wm.open_mainfile(filepath=str(INPUT));assert bpy.app.version[:2]==(4,5)
parts=[o for o in bpy.context.scene.objects if o.type=='MESH'and o.get('region')];rig=bpy.data.objects['body'].find_armature();assert len(rig.data.bones)==88
assert sum(sum(len(p.vertices)-2 for p in o.data.polygons)for o in parts)==33522
secondary=json.loads((WORK/'motion/secondary-apose-check.json').read_text())
for chain in secondary['chains']:
 for row in chain['bones']:
  bone=rig.data.bones[row['bone']];row['restHead']=list(rig.matrix_world@bone.head_local);row['restTail']=list(rig.matrix_world@bone.tail_local)
skin._reset(rig);geometry=skin._geometry(parts);images=skin._render_heat(parts,rig,geometry,QA,'06-final',secondary);skin._reset(rig)
report=json.loads((PRIVATE/'fixed-check/deformation-report.json').read_text());top=json.loads((PRIVATE/'top-absolute-body-edges.json').read_text())
poses=[]
for row in report['after']:
 entry={key:row[key]for key in ['pose','label','problemTriangles','totalTriangles','problemTriangleRatio','maxEdgeRatio','minEdgeRatio']};entry['image']='06-final-'+row['pose']+'.png';entry['maxAbsoluteEdgeLengthChangeM']=max(p['maxAbsoluteEdgeLengthChangeM']for p in row['parts']);entry['parts']=row['parts'];entry['topBodyAbsoluteEdges']=next(p['topBodyAbsoluteEdges']for p in top if p['pose']==row['pose']);poses.append(entry)
manual=[]
for row in report['manualAttention']:
 entry=dict(row);entry['inspectionImage']='06-final-'+row['pose']+'.png';manual.append(entry)
summary={'blender':bpy.app.version_string,'sourceVariant':'weighted_detached_final','geometry':'33522 original surface triangles; detached hip accessories; no new caps','sourceModelSHA256':source_sha,'frozenCandidateBlendSHA256':input_sha,'sourceModelUnchanged':hashlib.sha256(SOURCE.read_bytes()).hexdigest()==source_sha,'frozenCandidateUnchanged':hashlib.sha256(INPUT.read_bytes()).hexdigest()==input_sha,'poseCount':12,'automaticRepairRoundsInThisMeasurement':0,'thresholds':report['thresholds'],'passed':False,'edgeStretchCheckPassed':False,'problemTrianglesAcrossPoses':report['afterProblemTrianglesAcrossPoses'],'trianglePoseTests':report['trianglePoseTests'],'problemTriangleRatioAcrossPoses':report['afterProblemTriangleRatioAcrossPoses'],'poses':poses,'manualAttention':manual,'images':[Path(p).name for p in images],'limitations':['This final candidate FAILS the requested1.6/.5 edge-ratio threshold in extreme poses.','These images are measured stress-pose diagnostics, not a certification of clean animation, collision, cloth layering, or an undistorted body.','No extra smoothing or weight-repair round was performed. The original five-round failed report remains separate and unchanged.','The original high model and frozen candidate blend are not modified by this QA script.','No physical iPhone/Safari performance test is claimed.']}
# Reject accidental local paths before publishing QA metadata.
serialized=json.dumps(summary,ensure_ascii=False,indent=2)
assert '/Users/' not in serialized and '/tmp/' not in serialized
(QA/'deformation-final.json').write_text(serialized)
for view in ['front','threequarter']:
 shutil.copy2(PRIVATE/('detached-after-'+view+'.png'),QA/('07-accessories-'+view+'.png'))
assert summary['sourceModelUnchanged']and summary['frozenCandidateUnchanged']
print('FINAL_QA_READY',json.dumps({'images':len(images),'poses':len(poses),'problemTriangleRatio':summary['problemTriangleRatioAcrossPoses'],'passed':summary['passed'],'sourceUnchanged':summary['sourceModelUnchanged'],'candidateUnchanged':summary['frozenCandidateUnchanged']},ensure_ascii=False),flush=True)

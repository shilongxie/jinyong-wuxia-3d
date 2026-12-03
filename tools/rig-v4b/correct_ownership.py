"""One explicit, inspected ownership correction after five failed auto rounds.

This is not round six, and does not overwrite the failed build or its report.
Run with Blender 4.5.9: --background --python tools/rig-v4b/correct_ownership.py
The default is the conservative diagnostic copy.  The rejected hard torso mask
is reproduced only with -- --reproduce-rejected-hard-mask, for failure history.
All masks and old/new weights are written as exact vertex lists for review.
"""
import bpy,sys,json,hashlib,math,collections
from pathlib import Path
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
sys.path.insert(0,str(Path(__file__).resolve().parent))
from common import ROOT,WORK
import skin_validate as skin

CONSERVATIVE='--reproduce-rejected-hard-mask' not in sys.argv
BASEOUT=ROOT/'assets/models/source/v4b/qiao/ownership-audit'
OUT=BASEOUT/'conservative'if CONSERVATIVE else BASEOUT
OUT.mkdir(parents=True,exist_ok=True)
INPUT=WORK/'weighted_validated.blend';OUTPUT=WORK/('weighted_conservative.blend'if CONSERVATIVE else'weighted_ownership_fixed.blend')
original_hash=hashlib.sha256(INPUT.read_bytes()).hexdigest()
bpy.ops.wm.open_mainfile(filepath=str(INPUT))
assert bpy.app.version[0]==4,'Use requested Blender 4.x'
parts=[o for o in bpy.context.scene.objects if o.type=='MESH'and o.get('region')]
body=bpy.data.objects['body'];high=bpy.data.objects['HighSource'];rig=body.find_armature();skin._reset(rig)
# Read the already-authored helper guide metadata; do not guess new bone names.
secondary_path=WORK/'motion/secondary-apose-check.json'
if not secondary_path.exists():raise FileNotFoundError('Explicit helper rest metadata is required: '+str(secondary_path))
secondary=json.loads(secondary_path.read_text())
for chain in secondary['chains']:
 for row in chain['bones']:
  b=rig.data.bones.get(row['bone']);assert b,'Missing authored helper '+row['bone']
  row['restHead']=list(rig.matrix_world@b.head_local);row['restTail']=list(rig.matrix_world@b.tail_local)

def base_image(obj):
 bs=next(n for n in obj.data.materials[0].node_tree.nodes if n.type=='BSDF_PRINCIPLED');n=bs.inputs['Base Color'].links[0].from_node
 assert n.type=='TEX_IMAGE';return n.image
image=base_image(high);pixels=np.empty(len(image.pixels),dtype=np.float32);image.pixels.foreach_get(pixels);pixels=pixels.reshape(image.size[1],image.size[0],4)
high.data.calc_loop_triangles();hv=[high.matrix_world@v.co for v in high.data.vertices];tri=[tuple(t.vertices)for t in high.data.loop_triangles];loops=[tuple(t.loops)for t in high.data.loop_triangles];bvh=BVHTree.FromPolygons(hv,tri,all_triangles=True);uvdata=high.data.uv_layers.active.data

def sample(point):
 location,n,index,d=bvh.find_nearest(point);a,b,c=[hv[i]for i in tri[index]];ab=b-a;ac=c-a;ap=location-a;d00=ab.dot(ab);d01=ab.dot(ac);d11=ac.dot(ac);d20=ap.dot(ab);d21=ap.dot(ac);den=d00*d11-d01*d01
 u=(d11*d20-d01*d21)/den if abs(den)>1e-18 else 0;v=(d00*d21-d01*d20)/den if abs(den)>1e-18 else 0
 uv=uvdata[loops[index][0]].uv*(1-u-v)+uvdata[loops[index][1]].uv*u+uvdata[loops[index][2]].uv*v
 rgb=pixels[int(uv.y%1*(image.size[1]-1)),int(uv.x%1*(image.size[0]-1)),:3]
 return tuple(map(float,rgb)),list(map(float,uv))

points=[body.matrix_world@v.co for v in body.data.vertices];samples=[sample(p)for p in points]
rows=skin._weights(body);new=[dict(r)for r in rows];adj=skin._adjacency(body)
hips=(rig.matrix_world@rig.data.bones['mixamorigHips'].head_local).z
neck=(rig.matrix_world@rig.data.bones['mixamorigNeck'].head_local).z
arm_segments=[(rig.matrix_world@b.head_local,rig.matrix_world@b.tail_local)for b in rig.data.bones if b.name.endswith(('LeftArm','RightArm','LeftForeArm','RightForeArm','LeftHand','RightHand'))]
# Accessory masks were inspected in the ORIGINAL PBR source, not just the new
# atlas. Gourd is on negative X; skin/forearm corridors are expressly excluded.
gourd_seed=set();belt=set();hanging_rope=set();protected_arms=set();ambiguous_inner_cloth=[]
for i,p in enumerate(points):
 r,g,b=samples[i][0]
 if abs(p.x)>.25 and min(skin._segment_distance(p,a,c)[0]for a,c in arm_segments)<.115:protected_arms.add(i)
 elif abs(p.x)>.205 and p.z>.84 and min(skin._segment_distance(p,a,c)[0]for a,c in arm_segments)<.065:protected_arms.add(i)
 if 1.015<p.z<1.085 and abs(p.x)<.20 and r>g*1.10 and g>b*1.10:belt.add(i)
 if .74<p.z<1.085 and .055<p.x<.185 and p.y<-.08 and r>g*1.10 and g>b*1.10:hanging_rope.add(i)
 if -.33<p.x<-.13 and -.235<p.y<-.045 and .78<p.z<1.045 and r>.15 and r>g*1.8 and r>b*2.2:gourd_seed.add(i)
gourd=set(gourd_seed)
# Recover white highlight vertices adjacent to the already-confirmed red gourd.
# No broad bbox flood into blue coat, skin, or the hand is allowed.
for _ in range(2):
 for i in list(gourd):
  for j in adj[i]:
   p=points[j];r,g,b=samples[j][0]
   if -.33<p.x<-.13 and -.235<p.y<-.045 and .78<p.z<1.045 and max(r,g,b)>.48 and max(r,g,b)-min(r,g,b)<.13:gourd.add(j)

# Precompute only the reviewed explicit hem helper mix. It is applied solely to
# exterior blue cloth, not inner covered trousers or the central crotch gusset.
class HemProxy:
 def __init__(self,obj):self.data=obj.data;self.matrix_world=obj.matrix_world
 def get(self,name,default=None):return'robe_hem'if name=='region'else default
hem_rows=skin._explicit_garment(HemProxy(body),rig,secondary,rows)
changes=[];rule_counts=collections.Counter();exterior_hem=[]
for i,(p,old)in enumerate(zip(points,rows)):
 r,g,b=samples[i][0];rule=None;row=dict(old)
 if i in protected_arms and (CONSERVATIVE or p.z<hips+.10):
  # Main body includes real forearm/bracer fragments; a height-only rule would
  # incorrectly freeze these. Keep their new heat weights exactly unchanged.
  continue
 if i in belt or i in hanging_rope or i in gourd:
  rule='rigid_hip_'+('gourd'if i in gourd else'dangling_rope'if i in hanging_rope else'belt');row={'mixamorigHips':1.}
 elif CONSERVATIVE:
  # Only the anatomically distant HAND/FINGER pollution is removed. Do not
  # change torso, head, uncertain blue cloth, or the original leg/arm support.
  if p.z<hips+.10 and abs(p.x)<.25:
   hand_distance=min(skin._segment_distance(p,rig.matrix_world@bone.head_local,rig.matrix_world@bone.tail_local)[0]for bone in rig.data.bones if'Hand'in bone.name)
   if hand_distance>.10:
    allowed={n:w for n,w in row.items()if'Hand'not in n}
    if allowed:row=allowed;rule='central_lower_remove_distant_hand_finger_only'
 elif p.z>neck+.025:
  rule='head_only_head_neck';row={n:w for n,w in row.items()if n in {'mixamorigHead','mixamorigNeck'}}
  if not row:row={'mixamorigHead':1.}
 elif abs(p.x)<.25 and hips+.10<p.z<neck-.05 and b>=r*.95 and b>=g*.85:
  rule='blue_grey_torso_no_arm_hand_leg';row={n:w for n,w in row.items()if n in {'mixamorigSpine','mixamorigSpine1','mixamorigSpine2','mixamorigLeftShoulder','mixamorigRightShoulder'}}
  if not row:
   q=max(0,min(1,(p.z-(hips+.1))/max(.01,neck-.05-(hips+.1))));row={'mixamorigSpine1':1-q,'mixamorigSpine2':q}
 elif p.z<hips+.10:
  # Remove anatomically distant arm/finger ownership from the CENTRAL lower
  # garment/legs; preserved lateral arm corridors above are never touched.
  row={n:w for n,w in row.items()if not any(s in n for s in ('Arm','Hand')) and not n.startswith('twist_forearm_')}
  rule='central_lower_body_no_arm_finger'
  if not row:row={'mixamorigHips':1.}
  # A source ray confirms whether a blue front patch is an exterior robe panel
  # or is occluded inner/trouser fabric. Ambiguous inner cloth retains leg heat
  # weights after the proven finger contamination has been removed.
  if abs(p.x)<.23 and p.y<-.07 and .57<p.z<hips-.08 and b>r*1.035 and b>g*.88:
   hit,normal,face,d=bvh.ray_cast(Vector((p.x,-3,p.z)),Vector((0,1,0)),6)
   depth=(p.y-hit.y)if hit is not None else float('inf')
   # A ray only establishes visibility, not cloth-vs-trouser semantics.
   # No unreviewed blue patch is reassigned to the hem chains.
   ambiguous_inner_cloth.append({'index':i,'frontOcclusionDepthM':depth,'bindWorld':list(p),'sourceUV':samples[i][1],'sourceRGB':samples[i][0],'action':'Removed distant hand influence only; retained leg/trunk support. Original texture color and front visibility cannot distinguish robe from trousers reliably.'})
 row=skin._normalize(row)
 if any(abs(row.get(n,0)-old.get(n,0))>1e-7 for n in set(row)|set(old)):
  new[i]=row;rule_counts[rule]+=1;changes.append({'vertex':i,'rule':rule,'bindWorld':list(p),'sourceUV':samples[i][1],'sourceRGB':samples[i][0],'oldWeights':old,'newWeights':row})
skin._write_weights(body,new)
# Exact changes and the untouched automatic failure report are saved separately.
report={'blender':bpy.app.version_string,'input':str(INPUT),'inputSHA256':original_hash,'output':str(OUTPUT),'type':'explicit conservative accessory ownership and distant-hand cleanup; NOT a sixth automatic smoothing round'if CONSERVATIVE else'one explicitly inspected semantic ownership correction; NOT a sixth automatic smoothing round','conservativeMode':CONSERVATIVE,'implementationAttempt':1 if CONSERVATIVE else 2,'discardedHardTorsoExperiment':str(BASEOUT/'ownership-correction.json'),'discardedAttempt1':str(BASEOUT/'attempt1-failed'),'discardedAttempt1Reason':'Overbroad arm corridor protected upper-torso cloth and a visibility-only hem inference misclassified trousers. Failed result retained; rule implementation corrected.','originalFiveRoundReport':str(WORK/'deformation-report.json'),'originalFiveRoundsAllRejected':all(not x['accepted']for x in json.loads((WORK/'deformation-report.json').read_text())['rounds']),'changedVertices':len(changes),'ruleCounts':dict(rule_counts),'masks':{'gourdConfirmedRedSeeds':sorted(gourd_seed),'gourdWithAdjacentWhiteHighlights':sorted(gourd),'waistBeltBrown':sorted(belt),'danglingRopeBrown':sorted(hanging_rope),'protectedRealArmFragments':sorted(protected_arms),'verifiedExteriorHem':sorted(exterior_hem)},'changes':changes,'ambiguousInnerCloth':ambiguous_inner_cloth,'manualLimits':['Occluded blue cloth cannot reliably be called outer robe from color alone; it retains anatomically plausible leg/trunk ownership after hand contamination removal.','The central grey crotch remains a structural garment/mesh problem; no rigid-whole-person workaround was applied.','A-pose real forearms lie below pelvis height, so lateral anatomic arm corridors were explicitly protected.','Conservative mode leaves all torso, axilla, head, and uncertain garment ownership exactly at the newly heat-bound original build.']}
(OUT/'ownership-correction.json').write_text(json.dumps(report,ensure_ascii=False,indent=2))
# One post-correction measurement pass, zero automatic repair rounds.
validation=skin.validate_and_repair(parts,rig,secondary,OUT/'fixed-check',max_rounds=0,render=False)
geometry=skin._geometry(parts);old_names,old_labels=skin.POSE_NAMES,skin.POSE_LABELS
skin.POSE_NAMES=('arms_overhead','jump_tuck');skin.POSE_LABELS=('双手举过头','跳跃收腿')
skin._render_heat(parts,rig,geometry,OUT,'conservative'if CONSERVATIVE else'ownership-fixed',secondary)
skin.POSE_NAMES,skin.POSE_LABELS=old_names,old_labels;skin._reset(rig)
for obj in parts:
 for attribute in list(obj.data.color_attributes):
  if attribute.name in {'StretchHeat','BindingRegions'}:obj.data.color_attributes.remove(attribute)
bpy.ops.wm.save_as_mainfile(filepath=str(OUTPUT))
report['inputUnchanged']=hashlib.sha256(INPUT.read_bytes()).hexdigest()==original_hash
report['postCorrectionAutomaticRounds']=len(validation['rounds']);report['beforeRatio']=json.loads((WORK/'deformation-report.json').read_text())['afterProblemTriangleRatioAcrossPoses'];report['afterRatio']=validation['afterProblemTriangleRatioAcrossPoses'];report['passed']=validation['edgeStretchCheckPassed'];report['manualAttentionCount']=len(validation['manualAttention'])
(OUT/'ownership-correction.json').write_text(json.dumps(report,ensure_ascii=False,indent=2));print('OWNERSHIP_FIXED',json.dumps({k:report[k]for k in ['changedVertices','ruleCounts','beforeRatio','afterRatio','passed','inputUnchanged']}),flush=True)

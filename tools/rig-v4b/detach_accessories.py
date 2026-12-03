"""Detach inspected belt/rope/gourd faces from the new conservative body mesh.
Blender4.5, immutable input. Caps ONLY small closed NEW selected/unselected interfaces;
old part boundaries and ambiguous open arcs remain explicitly reported for an artist.
"""
import bpy,bmesh,sys,json,math,hashlib,collections,time
from pathlib import Path
import numpy as np
from mathutils import Vector
sys.path.insert(0,str(Path(__file__).resolve().parent))
import common
from common import ROOT,WORK
import skin_validate as skin
RESTORE_BODY='--restore-body-cut-heat' in sys.argv
ISLANDS='--include-enclosed-islands' in sys.argv or RESTORE_BODY
OUT=ROOT/'assets/models/source/v4b/qiao/ownership-audit/detached'
if RESTORE_BODY:OUT=OUT/'final'
elif ISLANDS:OUT=OUT/'islands'
OUT.mkdir(parents=True,exist_ok=True)
INPUT=WORK/'weighted_conservative.blend';OUTPUT=WORK/('weighted_detached_final.blend'if RESTORE_BODY else'weighted_detached_islands.blend'if ISLANDS else'weighted_detached.blend');MASK=ROOT/'assets/models/source/v4b/qiao/ownership-audit/conservative/ownership-correction.json'
input_sha=hashlib.sha256(INPUT.read_bytes()).hexdigest();mask_sha=hashlib.sha256(MASK.read_bytes()).hexdigest();high_sha=hashlib.sha256((ROOT/'models/qiaofeng.glb').read_bytes()).hexdigest()
bpy.ops.wm.open_mainfile(filepath=str(INPUT));assert bpy.app.version[:2]==(4,5),'Use requested Blender4.5'
body=bpy.data.objects['body'];rig=body.find_armature();assert rig and len(rig.data.bones)==88
parts=[o for o in bpy.context.scene.objects if o.type=='MESH'and o.get('region')];skin._reset(rig)
metadata=json.loads((WORK/'motion/secondary-apose-check.json').read_text())
for chain in metadata['chains']:
 for row in chain['bones']:
  bone=rig.data.bones[row['bone']];row['restHead']=list(rig.matrix_world@bone.head_local);row['restTail']=list(rig.matrix_world@bone.tail_local)
maskdata=json.loads(MASK.read_text());mask=set().union(*(set(maskdata['masks'][name])for name in ['gourdWithAdjacentWhiteHighlights','waistBeltBrown','danglingRopeBrown']))
assert max(mask)<len(body.data.vertices),'Mask vertex indices do not match the conservative mesh'
selected={p.index for p in body.data.polygons if sum(v in mask for v in p.vertices)*2>=len(p.vertices)}
assert selected and len(selected)<len(body.data.polygons)
weights_before=skin._weights(body);edgefaces=collections.defaultdict(list)
for p in body.data.polygons:
 for e in p.edge_keys:edgefaces[tuple(sorted(e))].append(p.index)
enclosed_patches=[]
if ISLANDS:
 # A cap-looking residual may already be a complete piece of accessory surface.
 # Include ONLY small unselected islands with every border in the verified new
 # interface, no connection to a preexisting body/face/sleeve/hem opening.
 initial_interface={e for e,faces in edgefaces.items()if any(f in selected for f in faces)and any(f not in selected for f in faces)}
 remaining_faces={p.index for p in body.data.polygons if p.index not in selected};vertex_faces=collections.defaultdict(set)
 for fi in remaining_faces:
  for vi in body.data.polygons[fi].vertices:vertex_faces[vi].add(fi)
 while remaining_faces:
  start=remaining_faces.pop();group={start};todo=[start]
  while todo:
   for vi in body.data.polygons[todo.pop()].vertices:
    for neighbor in vertex_faces[vi]:
     if neighbor in remaining_faces:remaining_faces.remove(neighbor);group.add(neighbor);todo.append(neighbor)
  if len(group)>40:continue
  counts=collections.Counter(tuple(sorted(e))for fi in group for e in body.data.polygons[fi].edge_keys);border={e for e,n in counts.items()if n==1};vertices={v for fi in group for v in body.data.polygons[fi].vertices};points=[body.matrix_world@body.data.vertices[i].co for i in vertices];diameter=max((a-b).length for a in points for b in points)
  if border and border<=initial_interface and diameter<=.12:
   enclosed_patches.append({'sourceFaces':sorted(group),'sourceVertices':sorted(vertices),'boundaryEdges':[list(e)for e in sorted(border)],'everyBoundaryIsVerifiedNewInterface':True,'touchesOriginalPartOpening':False,'diameterM':diameter,'triangles':sum(len(body.data.polygons[i].vertices)-2 for i in group)})
 for patch in enclosed_patches:selected.update(patch['sourceFaces'])
 assert len(enclosed_patches)==2,'The reviewed candidate expects exactly the two proven small contact islands'
old_boundaries={e for e,faces in edgefaces.items()if len(faces)==1}
interface={e for e,faces in edgefaces.items()if any(f in selected for f in faces)and any(f not in selected for f in faces)}
assert not interface&old_boundaries
source_positions={v.index:body.matrix_world@v.co for v in body.data.vertices}
# UVs come exclusively from original non-accessory body faces adjacent to each cut.
uv_sources={layer.name:collections.defaultdict(list)for layer in body.data.uv_layers}
material_sources=collections.defaultdict(list)
for p in body.data.polygons:
 if p.index in selected:continue
 for li in p.loop_indices:
  vi=body.data.loops[li].vertex_index;material_sources[vi].append(p.material_index)
  for layer in body.data.uv_layers:uv_sources[layer.name][vi].append(tuple(layer.data[li].uv))
adj=collections.defaultdict(set)
for u,v in interface:adj[u].add(v);adj[v].add(u)
unseen=set(adj);components=[]
while unseen:
 start=unseen.pop();vertices={start};todo=[start]
 while todo:
  for v in adj[todo.pop()]:
   if v in unseen:unseen.remove(v);vertices.add(v);todo.append(v)
 edges=sorted(e for e in interface if e[0]in vertices)
 row={'id':len(components),'sourceVertices':sorted(vertices),'sourceEdges':[list(e)for e in edges],'degrees':dict(collections.Counter(len(adj[v])for v in vertices)),'closed':all(len(adj[v])==2 for v in vertices),'pointCount':len(vertices)}
 points=[source_positions[v]for v in vertices];row['diameterM']=max((a-b).length for a in points for b in points);row['perimeterM']=sum((source_positions[u]-source_positions[v]).length for u,v in edges)
 row['bounds']={'min':[min(p[i]for p in points)for i in range(3)],'max':[max(p[i]for p in points)for i in range(3)]}
 ordered=[]
 if row['closed']:
  previous=None;current=min(vertices)
  for _ in range(len(vertices)):
   ordered.append(current);nxt=next(v for v in sorted(adj[current])if v!=previous);previous,current=current,nxt
  if current!=ordered[0]:row['closed']=False
 row['orderedSourceVertices']=ordered
 if not row['closed']:row['capDecision']='MANUAL: open interface arc; never connect across an old part opening'
 elif row['diameterM']>.12 or row['perimeterM']>.45:row['capDecision']='MANUAL: large interface; a small contact cap is not justified'
 else:
  q=np.array([source_positions[v]for v in ordered]);center=q.mean(axis=0);_,_,basis=np.linalg.svd(q-center,full_matrices=False);uv=(q-center)@basis[:2].T;deviation=float(np.max(np.abs((q-center)@basis[2])));row['maximumPlanarityDeviationM']=deviation
  def cross(a,b,c):return float(np.cross(b-a,c-a))
  def crossing(a,b,c,d):return cross(a,b,c)*cross(a,b,d)<-1e-14 and cross(c,d,a)*cross(c,d,b)<-1e-14
  crosses=any(crossing(uv[i],uv[(i+1)%len(uv)],uv[j],uv[(j+1)%len(uv)])for i in range(len(uv))for j in range(i+2,len(uv))if not(i==0 and j==len(uv)-1))
  if deviation>.025 or crosses:row['capDecision']='MANUAL: nonplanar or projected self-crossing interface'
  else:row['capDecision']='CAP: verified small closed new contact loop'
 components.append(row)
print('DETACH_INTERFACES',json.dumps([{k:v for k,v in c.items()if k not in ['sourceVertices','sourceEdges','orderedSourceVertices']}for c in components]),flush=True)
# Baseline is this exact conservative mesh in all12poses, before geometry changes.
baseline_geometry=skin._geometry(parts);baseline,_=skin._all_poses(parts,rig,baseline_geometry,True,metadata);skin._reset(rig)
# Standing source assembly diagnostic, preserving real materials after rendering.
def render_regions(current,original=False):
 saved={o:list(o.data.materials)for o in current};indices={o:[p.material_index for p in o.data.polygons]for o in current};common.QA=OUT
 grey=common.flat_material('QA other retained parts',(.29,.34,.38));blue=common.flat_material('QA body',(.08,.35,.65));gold=common.flat_material('QA detached accessory',(.95,.58,.08))
 for o in current:
  o.data.materials.clear();o.data.materials.append(blue if o.name=='body'else gold if o.name=='accessories'else grey)
  for p in o.data.polygons:p.material_index=0
 if original:
  body.data.materials.append(gold)
  for i in selected:body.data.polygons[i].material_index=1
 common.render_views('detached-before'if original else'detached-after',('front','threequarter','back'));common.clear_studio()
 for o in current:
  o.data.materials.clear()
  for m in saved[o]:o.data.materials.append(m)
  for p,i in zip(o.data.polygons,indices[o]):p.material_index=i
render_regions(parts,True)
original_mesh=body.data
accessories=body.copy();accessories.data=original_mesh.copy();accessories.name='accessories';accessories.data.name='DetachedAccessoriesMesh';accessories['region']='accessories';accessories['rigid_attachment']='mixamorigHips';bpy.context.collection.objects.link(accessories)
body.data=original_mesh.copy();body.data.name='BodyWithoutAccessoriesMesh'
cap_records=[]
def detach_mesh(obj,keep_selected):
 bm=bmesh.new();bm.from_mesh(obj.data);bm.verts.ensure_lookup_table();bm.faces.ensure_lookup_table()
 vl=bm.verts.layers.int.new('OriginalBodyVertex');fl=bm.faces.layers.int.new('OriginalBodyFace')
 for v in bm.verts:v[vl]=v.index
 for f in bm.faces:f[fl]=f.index
 bmesh.ops.delete(bm,geom=[f for f in bm.faces if(f[fl]in selected)!=keep_selected],context='FACES')
 loose=[v for v in bm.verts if not v.link_faces]
 if loose:bmesh.ops.delete(bm,geom=loose,context='VERTS')
 for component in components:
  if not component['capDecision'].startswith('CAP:'):continue
  wanted={tuple(e)for e in component['sourceEdges']};found={tuple(sorted((e.verts[0][vl],e.verts[1][vl]))):e for e in bm.edges if e.is_boundary and tuple(sorted((e.verts[0][vl],e.verts[1][vl])))in wanted}
  record={'object':obj.name,'component':component['id'],'sourceInterfaceEdges':len(wanted),'eligibleEdgesFound':len(found)}
  if len(found)!=len(wanted):record['status']='MANUAL: exact cut loop incomplete on this part';cap_records.append(record);continue
  result=bmesh.ops.holes_fill(bm,edges=list(found.values()),sides=0);new_faces=result.get('faces',[])
  for f in new_faces:
   f[fl]=-1;f.smooth=True;neighbors=[index for v in f.verts for index in material_sources.get(v[vl],[])];f.material_index=collections.Counter(neighbors).most_common(1)[0][0]if neighbors else 0
   for layer in obj.data.uv_layers:
    uv_layer=bm.loops.layers.uv.get(layer.name);choices=[]
    for loop in f.loops:
     pool=uv_sources[layer.name].get(loop.vert[vl],[])
     if not pool:raise RuntimeError('No verified adjacent non-accessory body UV for cap')
     previous=choices[-1]if choices else pool[0];choice=min(pool,key=lambda p:(p[0]-previous[0])**2+(p[1]-previous[1])**2);choices.append(choice)
    spread=max(math.dist(a,b)for a in choices for b in choices);area=abs(sum(choices[i][0]*choices[(i+1)%len(choices)][1]-choices[(i+1)%len(choices)][0]*choices[i][1]for i in range(len(choices))))*.5
    mode='existing adjacent non-accessory body UV at every boundary corner'
    if spread>.2 or area<1e-10:
     # A chart seam cannot be interpolated through unrelated atlas islands.
     # Use a tiny nondegenerate patch around one genuine adjacent cloth sample;
     # never (0,0), and explicitly require texture retouch if this cap is exposed.
     q=np.array([tuple(v.co)for v in f.verts]);center=q.mean(axis=0);_,_,basis=np.linalg.svd(q-center,full_matrices=False);projected=(q-center)@basis[:2].T;extent=max(1e-6,float(np.max(np.abs(projected))));anchor=choices[0];anchor=(max(.004,min(.996,anchor[0])),max(.004,min(.996,anchor[1])));choices=[(anchor[0]+float(p[0])/extent*.0015,anchor[1]+float(p[1])/extent*.0015)for p in projected];mode='tiny planar patch around a genuine adjacent body UV; visible cap needs manual texture retouch'
    for loop,value in zip(f.loops,choices):loop[uv_layer].uv=value
    record.setdefault('uv',[]).append({'layer':layer.name,'mode':mode,'originalBoundaryUVSpread':spread,'originalBoundaryUVArea':area,'assignedUVs':[list(p)for p in choices]})
  record['status']='capped verified NEW interface only'if new_faces else'MANUAL: no cap created; this boundary may enclose an existing contact patch';record['facesAdded']=len(new_faces);record['trianglesAdded']=sum(len(f.verts)-2 for f in new_faces);cap_records.append(record)
 # Leave all preexisting open face/sleeve/hem boundaries untouched.
 for face in bm.faces:face.smooth=True
 bm.normal_update();bm.to_mesh(obj.data);bm.free();obj.data.update()
 return obj
# Separate data blocks duplicate every cut vertex: there is no residual welding.
detach_mesh(body,False);detach_mesh(accessories,True)
skin._write_weights(accessories,[{'mixamorigHips':1.}for _ in accessories.data.vertices])
body_restore=[];heat_source_sha=None
if RESTORE_BODY:
 # Each cut vertex now has two meanings. The accessory copy is rigid Hips,
 # while the retained body copy recovers its documented NEW heat weights.
 # The provenance hash proves these are not original Tripo skin weights.
 heat_source=WORK/'weighted_validated.blend';heat_source_sha=hashlib.sha256(heat_source.read_bytes()).hexdigest();assert heat_source_sha==maskdata['inputSHA256'],'Documented oldWeights must match the immutable newly heat-bound build'
 old_heat={int(c['vertex']):c['oldWeights']for c in maskdata['changes']if c['rule'].startswith('rigid_hip_')}
 rows=skin._weights(body);ids=body.data.attributes['OriginalBodyVertex'];hips_z=(rig.matrix_world@rig.data.bones['mixamorigHips'].head_local).z;hand_segments=[(rig.matrix_world@b.head_local,rig.matrix_world@b.tail_local)for b in rig.data.bones if b.name.startswith('mixamorig')and'Hand'in b.name]
 for v,row in zip(body.data.vertices,rows):
  original_id=int(ids.data[v.index].value)
  if original_id not in mask:continue
  restored=dict(old_heat.get(original_id,row));p=body.matrix_world@v.co;distance=min(skin._segment_distance(p,a,b)[0]for a,b in hand_segments);removed=[]
  if p.z<hips_z+.10 and distance>.10:
   allowed={n:w for n,w in restored.items()if'Hand'not in n};removed=[n for n in restored if'Hand'in n]
   if allowed:restored=allowed
   else:removed=[]
  restored=skin._normalize(restored)
  if any(abs(restored.get(n,0)-row.get(n,0))>1e-7 for n in set(restored)|set(row)):
   body_restore.append({'originalBodyVertex':original_id,'detachedBodyVertex':v.index,'bindWorld':list(p),'conservativeAccessoryWeights':row,'documentedNewHeatWeights':old_heat.get(original_id,row),'distantHandDistanceM':distance,'prunedDistantHandNames':removed,'restoredBodyWeights':restored});rows[v.index]=restored
 skin._write_weights(body,rows)
parts=[o for o in bpy.context.scene.objects if o.type=='MESH'and o.get('region')]
# Prove remaining body weights are byte-equivalent to their original source indices.
ids=body.data.attributes['OriginalBodyVertex'];rows=skin._weights(body);weight_delta=0;outside_mask_delta=0
for v,row in zip(body.data.vertices,rows):
 original_id=ids.data[v.index].value;old=weights_before[original_id];delta=max((abs(row.get(n,0)-old.get(n,0))for n in set(row)|set(old)),default=0);weight_delta=max(weight_delta,delta)
 if original_id not in mask:outside_mask_delta=max(outside_mask_delta,delta)
assert outside_mask_delta<1e-7
if not RESTORE_BODY:assert weight_delta<1e-7
assert all(row=={'mixamorigHips':1.0}for row in skin._weights(accessories))
def boundary_report(obj):
 obj.data.calc_loop_triangles();orig=obj.data.attributes['OriginalBodyVertex'];edge_use=collections.Counter(tuple(sorted(e))for p in obj.data.polygons for e in p.edge_keys);boundaries={tuple(sorted((orig.data[a].value,orig.data[b].value)))for(a,b),n in edge_use.items()if n==1}
 return {'vertices':len(obj.data.vertices),'polygons':len(obj.data.polygons),'triangles':len(obj.data.loop_triangles),'boundaryEdges':len(boundaries),'untouchedOldBoundaryEdges':len(boundaries&old_boundaries),'remainingNewInterfaceBoundaryEdges':len(boundaries&interface),'otherNewBoundaryEdges':len(boundaries-old_boundaries-interface),'oldSourceVertexIdsAtCut':sorted({v for e in boundaries&interface for v in e})}
post_parts={o.name:boundary_report(o)for o in [body,accessories]}
assert body.data is not accessories.data
for o in [body,accessories]:
 o['accessory_detachment_candidate']=True;o['requires_manual_interface_review']=any(not c['capDecision'].startswith('CAP:')for c in components)
# Preserve actual PBR materials in the new output before temporary heat/region colors.
skin._reset(rig);bpy.ops.wm.save_as_mainfile(filepath=str(OUTPUT))
render_regions(parts,False)
validation=skin.validate_and_repair(parts,rig,metadata,OUT/'fixed-check',max_rounds=0,render=False)
# Also report original exterior triangles alone so extra cap triangles cannot dilute a ratio.
geometry=skin._geometry(parts);surface_geometry={}
for obj in parts:
 data=geometry[obj.name];filtered=dict(data)
 if obj.name in {'body','accessories'}:
  faceid=obj.data.attributes['OriginalBodyFace'];keep=np.array([faceid.data[int(p)].value>=0 for p in data['poly']]);filtered['tri']=data['tri'][keep];filtered['lengths']=data['lengths'][keep];filtered['poly']=data['poly'][keep]
 surface_geometry[obj.name]=filtered
surface_rows,_=skin._all_poses(parts,rig,surface_geometry,True,metadata)
# Locate actual worst absolute BODY edge changes by immutable original body IDs.
top_body=[];body_data=geometry['body'];body_weights=skin._weights(body)
body_ids=body.data.attributes['OriginalBodyVertex'];body_faces=body.data.attributes['OriginalBodyFace']
for name in skin.POSE_NAMES:
 skin.apply_extreme_pose(rig,name,metadata);evaluated=body.evaluated_get(bpy.context.evaluated_depsgraph_get());posed=np.array([list(evaluated.matrix_world@v.co)for v in evaluated.data.vertices]);tri=body_data['tri'];length=np.linalg.norm(posed[tri[:,[1,2,0]]]-posed[tri[:,[0,1,2]]],axis=2);delta=np.abs(length-body_data['lengths']);rank=np.argsort(delta.ravel())[::-1];seen=set();rows=[]
 for flat in rank:
  ti,ei=np.unravel_index(flat,delta.shape);vi=[int(tri[ti,ei]),int(tri[ti,(ei+1)%3])];source_ids=[int(body_ids.data[v].value)for v in vi];key=tuple(sorted(source_ids))
  if key in seen:continue
  seen.add(key);rows.append({'originalBodyVertexIds':source_ids,'detachedBodyVertexIds':vi,'originalBodyFace':int(body_faces.data[int(body_data['poly'][ti])].value),'absoluteEdgeChangeM':float(delta[ti,ei]),'bindLengthM':float(body_data['lengths'][ti,ei]),'posedLengthM':float(length[ti,ei]),'bindWorld':[list(map(float,body_data['bind'][v]))for v in vi],'posedWorld':[list(map(float,posed[v]))for v in vi],'unchangedBodyWeights':[body_weights[v]for v in vi]})
  if len(rows)>=8:break
 top_body.append({'pose':name,'topBodyAbsoluteEdges':rows})
(OUT/'top-absolute-body-edges.json').write_text(json.dumps(top_body,ensure_ascii=False,indent=2));skin._reset(rig)
# Required two stress heat images. Same pose authoring and thresholds as baseline.
old_names,old_labels=skin.POSE_NAMES,skin.POSE_LABELS;skin.POSE_NAMES=('arms_overhead','jump_tuck');skin.POSE_LABELS=('双手举过头','跳跃收腿');images=skin._render_heat(parts,rig,geometry,OUT,'detached',metadata);skin.POSE_NAMES,skin.POSE_LABELS=old_names,old_labels;skin._reset(rig)
for o in parts:
 for attribute in list(o.data.color_attributes):
  if attribute.name in {'StretchHeat','BindingRegions'}:o.data.color_attributes.remove(attribute)
# Save clean rest pose after measurements. Input and raw high stay unchanged.
bpy.ops.wm.save_as_mainfile(filepath=str(OUTPUT))
def summarize(rows):return {'trianglePoseTests':sum(r['totalTriangles']for r in rows),'problemTrianglesAcrossPoses':sum(r['problemTriangles']for r in rows),'problemTriangleRatio':sum(r['problemTriangles']for r in rows)/sum(r['totalTriangles']for r in rows),'maxEdgeRatio':max(r['maxEdgeRatio']for r in rows),'maxAbsoluteEdgeChangeM':max(p['maxAbsoluteEdgeLengthChangeM']for r in rows for p in r['parts'])}
pose_compare=[]
for before,after in zip(baseline,validation['after']):
 pose_compare.append({'pose':before['pose'],'beforeProblemTriangles':before['problemTriangles'],'afterProblemTriangles':after['problemTriangles'],'beforeMaxEdgeRatio':before['maxEdgeRatio'],'afterMaxEdgeRatio':after['maxEdgeRatio'],'beforeMaxAbsoluteEdgeChangeM':max(p['maxAbsoluteEdgeLengthChangeM']for p in before['parts']),'afterMaxAbsoluteEdgeChangeM':max(p['maxAbsoluteEdgeLengthChangeM']for p in after['parts']),'accessories':next(p for p in after['parts']if p['name']=='accessories')})
report={'blender':bpy.app.version_string,'input':str(INPUT),'inputSHA256':input_sha,'inputUnchanged':hashlib.sha256(INPUT.read_bytes()).hexdigest()==input_sha,'rawHighUnchanged':hashlib.sha256((ROOT/'models/qiaofeng.glb').read_bytes()).hexdigest()==high_sha,'maskFile':str(MASK),'maskSHA256':mask_sha,'output':str(OUTPUT),'maskVertexCount':len(mask),'selectedSourceFaces':len(selected),'faceSelectionRule':'>=half original polygon vertices in verified accessory mask','originalBodyVertices':len(weights_before),'sourceInterfaceEdges':len(interface),'sourceOldBoundaryEdges':len(old_boundaries),'interfaceComponents':components,'caps':cap_records,'parts':post_parts,'bodyRemainingWeightMaximumDelta':weight_delta,'accessoryWeights':'mixamorigHips=1 at every vertex including cap boundary','topologicallyDisconnected':body.data is not accessories.data,'automaticWeightRepairRounds':len(validation['rounds']),'baseline':summarize(baseline),'detachedIncludingCaps':summarize(validation['after']),'detachedOriginalSurfaceOnly':summarize(surface_rows),'poseComparison':pose_compare,'passedStretchThresholds':validation['edgeStretchCheckPassed'],'manualInterfaces':[c for c in components if not c['capDecision'].startswith('CAP:')],'heatImages':images,'limits':['Caps are restricted to original selected/unselected interface edges. Old face/sleeve/hem part openings were not patched.','Open arcs and the large waist interface are not safely reconstructable by small contact caps and require an artist.','Contact cap UVs use adjacent non-accessory body texture samples; any exposed cap still needs manual texture retouch.','No original high model geometry, original conservative weights, motion library, or game code was replaced.','This measures extreme-pose edge changes, not cloth intersection or final motion aesthetics.']}
report['candidateImproved']=report['detachedOriginalSurfaceOnly']['problemTrianglesAcrossPoses']<report['baseline']['problemTrianglesAcrossPoses']and report['detachedOriginalSurfaceOnly']['maxAbsoluteEdgeChangeM']<=report['baseline']['maxAbsoluteEdgeChangeM']
report['includedEnclosedContactIslands']=enclosed_patches
report['bodyCutVertexRestoration']=body_restore
report['bodyOutsideOriginalAccessoryMaskMaximumWeightDelta']=outside_mask_delta
report['documentedNewHeatSourceSHA256']=heat_source_sha
report['addedCapTriangles']=sum(c.get('trianglesAdded',0)for c in cap_records)
report['releaseAdoptable']=False
report['topAbsoluteBodyEdgesFile']=str(OUT/'top-absolute-body-edges.json')
if ISLANDS:report['faceSelectionRule']='>=half verified mask vertices, then two proven small existing contact islands wholly enclosed by that cut; preserve all existing faces/UVs, no new caps'
(OUT/'detachment-report.json').write_text(json.dumps(report,ensure_ascii=False,indent=2));print('DETACHED_RESULT',json.dumps({k:report[k]for k in ['selectedSourceFaces','parts','baseline','detachedIncludingCaps','detachedOriginalSurfaceOnly','candidateImproved','passedStretchThresholds','inputUnchanged','rawHighUnchanged']}),flush=True)

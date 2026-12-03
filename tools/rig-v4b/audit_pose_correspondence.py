"""Compare original source surface UV topology to a same-character Mixamo FBX.
Read-only to the input files. Does not retarget or change either mesh.
"""
import bpy,pathlib,sys,json,hashlib,math,collections,bmesh
from mathutils import Vector,Matrix
from mathutils.kdtree import KDTree
args=sys.argv[sys.argv.index('--')+1:];source=pathlib.Path(args[0]).resolve();fbx=pathlib.Path(args[1]).resolve();out=pathlib.Path(args[2]).resolve();out.parent.mkdir(parents=True,exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
for o in list(bpy.data.objects):bpy.data.objects.remove(o,do_unlink=True)
bpy.ops.import_scene.gltf(filepath=str(source),merge_vertices=False)
source_meshes=[o for o in bpy.context.scene.objects if o.type=='MESH' and len(o.data.vertices)>1000]
source_rigs=[o for o in bpy.context.scene.objects if o.type=='ARMATURE']
def snapshot(meshes,rigs):
 points=[o.matrix_world@v.co for o in meshes for v in o.data.vertices];bounds=[[min(p[i]for p in points)for i in range(3)],[max(p[i]for p in points)for i in range(3)]];height=bounds[1][2]-bounds[0][2];offset=Vector(((bounds[0][0]+bounds[1][0])/2,(bounds[0][1]+bounds[1][1])/2,bounds[0][2]));norm=Matrix.Scale(1.75/height,4)@Matrix.Translation(-offset)
 triangles=[];triangle_records=collections.defaultdict(list);uv_vertices=collections.defaultdict(list);vertex_uv={};vertices=[]
 for o in meshes:
  m=o.data;m.calc_loop_triangles();uv=m.uv_layers.active
  for v in m.vertices:vertices.append((o.name,v.index,norm@o.matrix_world@v.co))
  for li,l in enumerate(m.loops):
   v=m.vertices[l.vertex_index];u=uv.data[li].uv;key=(round(u.x,5),round(u.y,5));coord=norm@o.matrix_world@v.co
   if not any((coord-prev).length<1e-6 for prev in uv_vertices[key]):uv_vertices[key].append(coord)
   vertex_uv.setdefault((o.name,v.index),key)
  for t in m.loop_triangles:
   corners=[{'uv':(round(uv.data[li].uv.x,5),round(uv.data[li].uv.y,5)),'vertex':(o.name,m.loops[li].vertex_index),'position':norm@o.matrix_world@m.vertices[m.loops[li].vertex_index].co}for li in t.loops]
   key=tuple(sorted(c['uv']for c in corners));triangles.append(key);triangle_records[key].append(corners)
 bones={}
 for rig in rigs:
  for b in rig.data.bones:
   n=b.name.replace('mixamorig:','').replace('mixamorig','');h=norm@rig.matrix_world@b.head_local;t=norm@rig.matrix_world@b.tail_local;bones[n]={'head':list(h),'tail':list(t),'direction':list((t-h).normalized()),'parent':b.parent.name if b.parent else None}
 return {'meshes':meshes,'vertices':vertices,'uvVertices':uv_vertices,'vertexUV':vertex_uv,'triangles':collections.Counter(triangles),'triangleRecords':triangle_records,'bones':bones,'bounds':bounds,'height':height}
a=snapshot(source_meshes,source_rigs)
old=set(bpy.data.objects);bpy.ops.import_scene.fbx(filepath=str(fbx),automatic_bone_orientation=False)
new=[o for o in bpy.data.objects if o not in old];target_meshes=[o for o in new if o.type=='MESH' and len(o.data.vertices)>1000];target_rigs=[o for o in new if o.type=='ARMATURE']
for rig in target_rigs:
 rig.animation_data_clear()
 for pb in rig.pose.bones:pb.matrix_basis=Matrix.Identity(4)
bpy.context.view_layer.update();b=snapshot(target_meshes,target_rigs)
common=set(a['uvVertices'])&set(b['uvVertices']);unique=sum(len(a['uvVertices'][k])==1 and len(b['uvVertices'][k])==1 for k in common);dist=[];mapout=[]
topological_positions=collections.defaultdict(list)
for triangle_key,source_triangles in a['triangleRecords'].items():
 target_triangles=b['triangleRecords'].get(triangle_key,[])
 if len(target_triangles)!=1:continue
 target_corner={c['uv']:c['position']for c in target_triangles[0]}
 if len(target_corner)!=3:continue
 for triangle in source_triangles:
  for corner in triangle:topological_positions[corner['vertex']].append(target_corner[corner['uv']])
topological_map=[];topological_conflicts=[]
for mesh,vid,co in a['vertices']:
 candidates=topological_positions.get((mesh,vid),[])
 if not candidates:
  single_uv_candidates=b['uvVertices'].get(a['vertexUV'].get((mesh,vid)),[])
  if len(single_uv_candidates)==1:candidates=single_uv_candidates
  else:continue
 if any((x-candidates[0]).length>1e-5 for x in candidates):topological_conflicts.append({'sourceMesh':mesh,'sourceVertex':vid});continue
 topological_map.append({'sourceMesh':mesh,'sourceVertex':vid,'targetNormalizedPosition':list(candidates[0]),'uv':list(a['vertexUV'][(mesh,vid)])})
mapped={(x['sourceMesh'],x['sourceVertex']):x for x in topological_map};source_co={(mesh,vid):co for mesh,vid,co in a['vertices']}
kdtree=KDTree(len(topological_map))
for i,entry in enumerate(topological_map):kdtree.insert(source_co[(entry['sourceMesh'],entry['sourceVertex'])],i)
kdtree.balance();welded_seam_resolved=[]
for mesh,vid,co in a['vertices']:
 if (mesh,vid) in mapped:continue
 candidates=[Vector(topological_map[index]['targetNormalizedPosition'])for _,index,_ in kdtree.find_range(co,1e-7)]
 if candidates and all((c-candidates[0]).length<1e-5 for c in candidates):
  uv=a['vertexUV'][(mesh,vid)]
  if any((c-candidates[0]).length<1e-5 for c in b['uvVertices'][uv]):
   entry={'sourceMesh':mesh,'sourceVertex':vid,'targetNormalizedPosition':list(candidates[0]),'uv':list(uv),'method':'exact coincident source seam with consistent mapped surface point'};welded_seam_resolved.append(entry)
topological_map.extend(welded_seam_resolved)
for mesh,vid,co in a['vertices']:
 key=a['vertexUV'].get((mesh,vid));targets=b['uvVertices'].get(key,[])
 if len(targets)==1:
  t=targets[0];mapout.append({'sourceMesh':mesh,'sourceVertex':vid,'targetNormalizedPosition':list(t),'uv':list(key)});dist.append((co-t).length)
angles=[]
for name in sorted(set(a['bones'])&set(b['bones'])):
 da=Vector(a['bones'][name]['direction']);db=Vector(b['bones'][name]['direction']);angles.append({'bone':name,'sourceDirection':list(da),'targetDirection':list(db),'directionDeltaDegrees':math.degrees(da.angle(db)),'sourceHead':a['bones'][name]['head'],'targetHead':b['bones'][name]['head']})
result={'source':str(source),'targetFBX':str(fbx),'sourceSHA256':hashlib.sha256(source.read_bytes()).hexdigest(),'targetSHA256':hashlib.sha256(fbx.read_bytes()).hexdigest(),'blenderVersion':bpy.app.version_string,'sourceMeshCounts':[{'name':o.name,'vertices':len(o.data.vertices),'triangles':len(o.data.loop_triangles)}for o in a['meshes']],'targetMeshCounts':[{'name':o.name,'vertices':len(o.data.vertices),'triangles':len(o.data.loop_triangles)}for o in b['meshes']],'sourceUniqueUVs':len(a['uvVertices']),'targetUniqueUVs':len(b['uvVertices']),'commonUVs':len(common),'unambiguousCommonUVs':unique,'sourceVerticesMappedToSingleTargetPosition':len(mapout),'sourceVertexCount':len(a['vertices']),'sourceUVTriangles':sum(a['triangles'].values()),'targetUVTriangles':sum(b['triangles'].values()),'matchedUVTriangles':sum((a['triangles']&b['triangles']).values()),'sourceHeight':a['height'],'targetHeight':b['height'],'normalizedPositionMeanDelta':sum(dist)/len(dist) if dist else None,'normalizedPositionMaxDelta':max(dist) if dist else None,'boneDirections':angles,'sourceBones':a['bones'],'targetBones':b['bones'],'note':'UVs rounded to 1e-5 for numerical comparison. A complete unique UV+triangle match permits offline original-surface reposing to this same-character skin without guessing vertex indices.'}
result['sourceVerticesMappedByExactUVTriangleTopology']=len(topological_map);result['uvTriangleMappingConflicts']=topological_conflicts
result['coincidentSeamVerticesResolved']=len(welded_seam_resolved)
out.write_text(json.dumps(result,indent=2));out.with_name(out.stem+'-vertex-map.json').write_text(json.dumps(topological_map,separators=(',',':')))
print(json.dumps({k:v for k,v in result.items() if k not in ['sourceBones','targetBones','boneDirections']},indent=2),flush=True)

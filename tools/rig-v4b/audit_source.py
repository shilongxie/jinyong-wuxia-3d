"""Read-only source audit. Run Blender --background --python this_file -- source.glb out_dir.
Reports exact source topology/UV connectivity/bind rig and renders unmodified source geometry.
Any region labels are *candidates*, not a claimed semantic decomposition.
"""
import bpy,sys,pathlib,json,hashlib,math,collections,random,bmesh,struct
from mathutils import Vector,Matrix
from mathutils.kdtree import KDTree
args=sys.argv[sys.argv.index('--')+1:]
src=pathlib.Path(args[0]).resolve();out=pathlib.Path(args[1]).resolve();out.mkdir(parents=True,exist_ok=True)
source_hash=hashlib.sha256(src.read_bytes()).hexdigest()
source_binary=src.read_bytes();source_json=json.loads(source_binary[20:20+struct.unpack_from('<I',source_binary,12)[0]])
source_mesh_names={n.get('name') for n in source_json['nodes'] if 'mesh' in n}
bpy.ops.wm.read_factory_settings(use_empty=True)
# Some installed startup configurations still add a calibration mesh. Audit only the GLB.
for startup_object in list(bpy.data.objects):bpy.data.objects.remove(startup_object,do_unlink=True)
bpy.ops.import_scene.gltf(filepath=str(src),merge_vertices=False)
mesh_objects=[o for o in bpy.context.scene.objects if o.type=='MESH' and o.name in source_mesh_names];rigs=[o for o in bpy.context.scene.objects if o.type=='ARMATURE']
assert mesh_objects,'No GLB mesh nodes matched imported Blender objects'
allco=[o.matrix_world@v.co for o in mesh_objects for v in o.data.vertices]
lo=Vector(tuple(min(c[i] for c in allco) for i in range(3)));hi=Vector(tuple(max(c[i] for c in allco) for i in range(3)))
height=hi.z-lo.z;scale=1.75/height
center=Vector(((lo.x+hi.x)/2,(lo.y+hi.y)/2,lo.z))
norm=Matrix.Scale(scale,4)@Matrix.Translation(-center)
class DSU:
 def __init__(self,n):self.p=list(range(n));self.size=[1]*n
 def find(self,a):
  while self.p[a]!=a:self.p[a]=self.p[self.p[a]];a=self.p[a]
  return a
 def union(self,a,b):
  a,b=self.find(a),self.find(b)
  if a==b:return
  if self.size[a]<self.size[b]:a,b=b,a
  self.p[b]=a;self.size[a]+=self.size[b]
def bbox(co):return {'min':[min(c[i] for c in co) for i in range(3)],'max':[max(c[i] for c in co) for i in range(3)]}
def summarize_components(dsu,o,norm):
 d={};m=o.data
 for v in m.vertices:d.setdefault(dsu.find(v.index),{'verts':[],'polys':[]})['verts'].append(v.index)
 for p in m.polygons:d[dsu.find(p.vertices[0])]['polys'].append(p.index)
 result=[]
 for n,x in enumerate(sorted(d.values(),key=lambda x:len(x['polys']),reverse=True)):
  if not x['polys']:continue
  co=[norm@o.matrix_world@m.vertices[i].co for i in x['verts']]
  result.append({'rank':n,'vertices':len(x['verts']),'faces':len(x['polys']),'triangles':sum(len(m.polygons[i].vertices)-2 for i in x['polys']),'normalized_bounds':bbox(co),'vertex_indices':x['verts'],'polygon_indices':x['polys']})
 return result
report={'source':str(src),'sourceSHA256':source_hash,'sourceBytes':src.stat().st_size,'blenderVersion':bpy.app.version_string,'sourceUnmodified':True,'normalizedHeight':1.75,'sourceBounds':bbox(allco),'sourceHeight':height,'normalizationMatrix':[list(row) for row in norm],'meshes':[],'armatures':[],'images':[],'materials':[]}
region_polys={};welded_polys={};island_polys={}
for o in mesh_objects:
 m=o.data;m.calc_loop_triangles();m.calc_loop_triangles();raw=DSU(len(m.vertices));weld=DSU(len(m.vertices))
 for e in m.edges:raw.union(*e.vertices);weld.union(*e.vertices)
 # Geometric connectivity after coincident vertices are treated as one. Never edit the source mesh.
 k=KDTree(len(m.vertices))
 for v in m.vertices:k.insert(o.matrix_world@v.co,v.index)
 k.balance();eps=height*1e-6;duplicate_pairs=0
 for v in m.vertices:
  for co,j,d in k.find_range(o.matrix_world@v.co,eps):
   if j<v.index:weld.union(v.index,j);duplicate_pairs+=1
 raw_parts=summarize_components(raw,o,norm);weld_parts=summarize_components(weld,o,norm)
 # UV island adjacency needs both geometric edge and matching endpoint UVs.
 fdsu=DSU(len(m.polygons));uv=m.uv_layers.active;edge_map={}
 if uv:
  for p in m.polygons:
   for ix,li in enumerate(p.loop_indices):
    lj=p.loop_indices[(ix+1)%len(p.loop_indices)];vi=m.loops[li].vertex_index;vj=m.loops[lj].vertex_index
    def endpoint(v,l):return tuple(round(float(x),6) for x in m.vertices[v].co)+tuple(round(float(x),6) for x in uv.data[l].uv)
    a,b=endpoint(vi,li),endpoint(vj,lj);key=tuple(sorted((a,b)))
    if key in edge_map:fdsu.union(p.index,edge_map[key])
    else:edge_map[key]=p.index
 islands={}
 for p in m.polygons:islands.setdefault(fdsu.find(p.index),[]).append(p.index)
 islands=sorted(islands.values(),key=len,reverse=True)
 islands_summary=[]
 for rank,polys in enumerate(islands):
  vids=set(i for f in polys for i in m.polygons[f].vertices);co=[norm@o.matrix_world@m.vertices[i].co for i in vids]
  uvs=[uv.data[l].uv for f in polys for l in m.polygons[f].loop_indices] if uv else []
  islands_summary.append({'rank':rank,'polygons':len(polys),'triangles':sum(len(m.polygons[f].vertices)-2 for f in polys),'normalized_bounds':bbox(co),'uv_bounds':bbox([Vector((v.x,v.y,0)) for v in uvs]) if uvs else None,'polygon_indices':polys})
 # Inspect non-manifold without modifying data.
 bm=bmesh.new();bm.from_mesh(m);nm={'boundaryEdges':sum(e.is_boundary for e in bm.edges),'nonManifoldEdges':sum(not e.is_manifold for e in bm.edges),'wireEdges':sum(e.is_wire for e in bm.edges),'nonManifoldVertices':sum(not v.is_manifold for v in bm.verts),'degenerateFaces':sum(f.calc_area()<(height*1e-8)**2 for f in bm.faces)}
 bmesh.ops.remove_doubles(bm,verts=list(bm.verts),dist=height*1e-6/max(o.matrix_world.to_scale()))
 welded_topology={'vertices':len(bm.verts),'edges':len(bm.edges),'faces':len(bm.faces),'boundaryEdges':sum(e.is_boundary for e in bm.edges),'nonManifoldEdges':sum(not e.is_manifold for e in bm.edges),'wireEdges':sum(e.is_wire for e in bm.edges),'nonManifoldVertices':sum(not v.is_manifold for v in bm.verts)};bm.free()
 weights=collections.Counter();influence_counts=collections.Counter();regions=collections.defaultdict(list)
 for v in m.vertices:
  gs=[g for g in v.groups if g.weight>1e-7];influence_counts[len(gs)]+=1
  for g in gs:weights[o.vertex_groups[g.group].name]+=g.weight
 for p in m.polygons:
  score=collections.Counter()
  for i in p.vertices:
   for g in m.vertices[i].groups:score[o.vertex_groups[g.group].name]+=g.weight
  scores={'head_hair':sum(w for n,w in score.items() if any(s in n for s in ['Head','Neck'])), 'left_arm_sleeve':sum(w for n,w in score.items() if n.split(':')[-1].startswith('Left') and any(s in n for s in ['Arm','Hand','Thumb','Index','Middle','Ring','Pinky'])), 'right_arm_sleeve':sum(w for n,w in score.items() if n.split(':')[-1].startswith('Right') and any(s in n for s in ['Arm','Hand','Thumb','Index','Middle','Ring','Pinky'])), 'hips_legs_garment':sum(w for n,w in score.items() if any(s in n for s in ['Hips','UpLeg','Leg','Foot','Toe'])), 'torso':sum(w for n,w in score.items() if 'Spine' in n)}
  category=max(scores,key=scores.get);regions[category].append(p.index)
 weighted_faces=[]
 for key,polys in regions.items():
  vset=set(i for f in polys for i in m.polygons[f].vertices);weighted_faces.append({'label':key,'faces':len(polys),'normalized_bounds':bbox([norm@o.matrix_world@m.vertices[i].co for i in vset]),'polygon_indices':polys})
 item={'name':o.name,'vertices':len(m.vertices),'edges':len(m.edges),'polygons':len(m.polygons),'triangles':len(m.loop_triangles),'polygonSizes':dict(collections.Counter(len(p.vertices) for p in m.polygons)),'uvLayers':[u.name for u in m.uv_layers],'hasNormals':True,'indexConnectedComponents':len(raw_parts),'geometricConnectedComponents':len(weld_parts),'coincidentVertexPairs':duplicate_pairs,'topology':nm,'weightedVertexInfluences':dict(influence_counts),'vertexGroups':list(o.vertex_groups.keys()),'aggregateBoneWeights':dict(weights),'candidateBoneRegions':weighted_faces}
 item['weldedTopologyDryRun']=welded_topology;report['meshes'].append(item)
 (out/(o.name+'-components.json')).write_text(json.dumps({'indexed':raw_parts,'geometric':weld_parts},indent=2))
 (out/(o.name+'-uv-islands.json')).write_text(json.dumps(islands_summary,indent=2))
 item['uvIslands']=len(islands_summary);item['largestIndexedComponents']=[{k:v for k,v in p.items() if k not in ['polygon_indices','vertex_indices']} for p in raw_parts[:25]];item['largestGeometricComponents']=[{k:v for k,v in p.items() if k not in ['polygon_indices','vertex_indices']} for p in weld_parts[:25]];item['largestUVIslands']=[{k:v for k,v in p.items() if k!='polygon_indices'} for p in islands_summary[:25]]
 region_polys[o.name]=regions;welded_polys[o.name]=weld_parts;island_polys[o.name]=islands
for rig in rigs:
 report['armatures'].append({'name':rig.name,'matrixWorld':[list(r) for r in rig.matrix_world],'boneCount':len(rig.data.bones),'bones':[{'name':b.name,'parent':b.parent.name if b.parent else None,'headWorld':list(rig.matrix_world@b.head_local),'tailWorld':list(rig.matrix_world@b.tail_local),'headNormalized':list(norm@rig.matrix_world@b.head_local),'tailNormalized':list(norm@rig.matrix_world@b.tail_local),'matrixLocal':[list(r) for r in b.matrix_local],'deform':b.use_deform} for b in rig.data.bones]})
for im in bpy.data.images:
 if im.type=='IMAGE':report['images'].append({'name':im.name,'width':im.size[0],'height':im.size[1],'colorSpace':im.colorspace_settings.name,'packed':bool(im.packed_file),'channels':im.channels})
for mat in bpy.data.materials:
 report['materials'].append({'name':mat.name,'surfaceInputs':[{'node':n.name,'type':n.type,'image':n.image.name if n.type=='TEX_IMAGE' and n.image else None} for n in mat.node_tree.nodes] if mat.use_nodes else [],'connections':[{'from':l.from_node.name+':'+l.from_socket.name,'to':l.to_node.name+':'+l.to_socket.name} for l in mat.node_tree.links] if mat.use_nodes else []})
# Keep rendered geometry exact; use a parent for display-only normalization.
roots=[o for o in bpy.context.scene.objects if not o.parent];empty=bpy.data.objects.new('display_normalization',None);bpy.context.scene.collection.objects.link(empty)
for o in roots:world=o.matrix_world.copy();o.parent=empty;o.matrix_world=world
empty.matrix_world=norm;bpy.context.view_layer.update()
s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.samples=8;s.cycles.use_denoising=True;s.render.resolution_x=850;s.render.resolution_y=1000;s.render.resolution_percentage=100;s.render.image_settings.file_format='PNG';s.render.film_transparent=False
s.world=bpy.data.worlds.new('NeutralStudio');s.world.use_nodes=True;s.world.node_tree.nodes['Background'].inputs['Color'].default_value=(.22,.22,.22,1);s.world.node_tree.nodes['Background'].inputs['Strength'].default_value=.8
s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium High Contrast';s.view_settings.exposure=0
for i,pos in enumerate([(3,-4,5),(-3,-1,3),(0,4,4)]):
 light=bpy.data.lights.new('Softbox'+str(i),'AREA');light.energy=[450,250,350][i];light.shape='DISK';light.size=4;ob=bpy.data.objects.new(light.name,light);s.collection.objects.link(ob);ob.location=pos;ob.rotation_euler=(Vector((0,0,.9))-ob.location).to_track_quat('-Z','Y').to_euler()
cam=bpy.data.objects.new('AuditCamera',bpy.data.cameras.new('AuditCamera'));s.collection.objects.link(cam);s.camera=cam;cam.data.type='ORTHO';cam.data.ortho_scale=2.1
views=[('front',(0,-4,.95)),('side',(4,0,.95)),('threequarter',(3,-4,1.1)),('back',(0,4,.95))]
def render(label,pos):
 cam.location=pos;cam.rotation_euler=(Vector((0,0,.88))-cam.location).to_track_quat('-Z','Y').to_euler();s.render.filepath=str(out/(label+'.png'));bpy.ops.render.render(write_still=True)
if '--skip-renders' not in args:
 for label,pos in views:render('source-'+label,pos)
# Candidate labels are explicitly based on the existing source skin, not inferred semantic truth.
colors={'head_hair':(.45,.15,.7,1),'torso':(.06,.42,.8,1),'left_arm_sleeve':(.08,.7,.5,1),'right_arm_sleeve':(.95,.35,.06,1),'hips_legs_garment':(.95,.72,.04,1)}
original_materials={o.name:list(o.data.materials) for o in mesh_objects}
for o in mesh_objects:
 o.data.materials.clear()
 for key,col in colors.items():
  mat=bpy.data.materials.new('candidate_'+key);mat.diffuse_color=col;mat.use_nodes=True;bs=mat.node_tree.nodes.get('Principled BSDF');bs.inputs['Base Color'].default_value=col;bs.inputs['Roughness'].default_value=.8;o.data.materials.append(mat)
 for idx,key in enumerate(colors):
  for pi in region_polys[o.name].get(key,[]):o.data.polygons[pi].material_index=idx
if '--skip-renders' not in args:
 for label,pos in views[:3]:render('candidate-skin-regions-'+label,pos)
for o in mesh_objects:
 o.data.materials.clear()
 for mat in original_materials[o.name]:o.data.materials.append(mat)
 for p in o.data.polygons:p.material_index=0
report['sourceUnmodified']=hashlib.sha256(src.read_bytes()).hexdigest()==source_hash
report['limitations']=['A shared mesh/UV island does not identify a garment/material boundary. Region labels use the old skin only and require visual verification.','Manifold counts include deliberately split glTF UV/normal seams; welded topology must be judged separately.','No cleanup, retopology, reweighting, or source file write occurred in this audit.']
(out/'source-audit.json').write_text(json.dumps(report,indent=2))
bpy.ops.wm.save_as_mainfile(filepath=str(out/'audit-inspection.blend'))
print('SOURCE_AUDIT_READY',json.dumps({'vertices':sum(m['vertices'] for m in report['meshes']),'triangles':sum(m['triangles'] for m in report['meshes']),'uvIslands':report['meshes'][0]['uvIslands'],'indexedComponents':report['meshes'][0]['indexConnectedComponents'],'geometricComponents':report['meshes'][0]['geometricConnectedComponents'],'sourceUnmodified':report['sourceUnmodified']}),flush=True)

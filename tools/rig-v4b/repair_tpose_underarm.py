"""Controlled offline underarm candidate. Original files and original T .blend stay unchanged.
Targets only teal vest vertices stretched by the old A-to-T skin; purple sleeves/skin/face are locked.
"""
import bpy,pathlib,sys,json,math,hashlib,collections
import numpy as np
from mathutils import Vector,Matrix
from mathutils.kdtree import KDTree
args=sys.argv[sys.argv.index('--')+1:];source=pathlib.Path(args[0]).resolve();tpose=pathlib.Path(args[1]).resolve();audit=pathlib.Path(args[2]).resolve();output=pathlib.Path(args[3]).resolve();out=output.parent/'audit';out.mkdir(exist_ok=True)
source_sha=hashlib.sha256(source.read_bytes()).hexdigest();original_t_sha=hashlib.sha256(tpose.read_bytes()).hexdigest();a=json.loads(audit.read_text());norm=Matrix(a['normalizationMatrix'])
bpy.ops.wm.open_mainfile(filepath=str(tpose));high=bpy.data.objects['HighSource'];clean=bpy.data.objects['CleanSurface'];rig=bpy.data.objects['RestReference'];rawT=np.array([tuple(v.co)for v in high.data.vertices],dtype=np.float64);T=np.array([tuple(v.co)for v in clean.data.vertices],dtype=np.float64)
old=set(bpy.data.objects);bpy.ops.import_scene.gltf(filepath=str(source),merge_vertices=False);new=[o for o in bpy.data.objects if o not in old];orig=next(o for o in new if o.type=='MESH'and len(o.data.vertices)==len(high.data.vertices));A=np.array([tuple(norm@orig.matrix_world@v.co)for v in orig.data.vertices],dtype=np.float64)
# Read original color pixels through original UVs; this is segmentation evidence, not a new texture.
base=next(n.image for m in orig.data.materials if m and m.use_nodes for n in m.node_tree.nodes if n.type=='TEX_IMAGE'and n.image and 'basecolor'in n.image.name.lower());w,h=base.size;pixels=np.empty(w*h*4,dtype=np.float32);base.pixels.foreach_get(pixels);pixels=pixels.reshape(h,w,4)
uv=orig.data.uv_layers.active;rgb=np.zeros((len(A),3),dtype=np.float64);nuv=np.zeros(len(A))
for li,l in enumerate(orig.data.loops):
 u=uv.data[li].uv;px=int(max(0,min(w-1,u.x*w)));py=int(max(0,min(h-1,u.y*h)));rgb[l.vertex_index]+=pixels[py,px,:3];nuv[l.vertex_index]+=1
rgb/=np.maximum(1,nuv[:,None])
# The source UV splits map to exact coincident clean vertices, never nearest region guesses.
kd=KDTree(len(T))
for i,p in enumerate(T):kd.insert(p,i)
kd.balance();gidx=[];max_match=0
for p in rawT:
 co,i,d=kd.find(p);max_match=max(max_match,d);gidx.append(i)
assert max_match<1e-6
ng=len(T);Ag=np.zeros((ng,3));Cg=np.zeros((ng,3));counts=np.zeros(ng)
for i,g in enumerate(gidx):Ag[g]+=A[i];Cg[g]+=rgb[i];counts[g]+=1
assert counts.min()>0
Ag/=counts[:,None];Cg/=counts[:,None];source_group_spread=max(float(np.linalg.norm(A[i]-Ag[g]))for i,g in enumerate(gidx));assert source_group_spread<1e-6
edges=np.array([tuple(e.vertices)for e in clean.data.edges],dtype=np.int32);faces=[list(p.vertices)for p in clean.data.polygons];neighbors=[set()for _ in range(ng)]
for u,v in edges:neighbors[u].add(int(v));neighbors[v].add(int(u))
L0=np.linalg.norm(Ag[edges[:,0]]-Ag[edges[:,1]],axis=1)
def ratio(X):return np.linalg.norm(X[edges[:,0]]-X[edges[:,1]],axis=1)/np.maximum(L0,1e-9)
Rbefore=ratio(T);localmax=np.ones(ng)
for ri,(u,v)in zip(Rbefore,edges):localmax[u]=max(localmax[u],ri);localmax[v]=max(localmax[v],ri)
source_rig=a['armatures'][0];sbon={b['name'].replace('mixamorig:','').replace('mixamorig',''):b for b in source_rig['bones']};src_sp=sbon['Spine2'];Ma=norm@Matrix(source_rig['matrixWorld'])@Matrix(src_sp['matrixLocal']);target_sp=next(b for b in rig.data.bones if b.name.replace('mixamorig:','').replace('mixamorig','')=='Spine2');Mt=rig.matrix_world@target_sp.matrix_local
full_rotation=math.degrees((Mt@Ma.inverted()).to_quaternion().angle)
ahead=Vector(src_sp['headNormalized']);adir=Vector(src_sp['tailNormalized'])-ahead;thead=Mt.translation;tdir=rig.matrix_world@target_sp.tail_local-thead;q=adir.rotation_difference(tdir);M=Matrix.Translation(thead)@q.to_matrix().to_4x4()@Matrix.Translation(-ahead)
# Use minimal spine-direction rotation, avoiding unrelated bone roll in full bind matrices.
Aalign=np.array([tuple(M@Vector(p))for p in Ag]);hips_z=sbon['Hips']['headNormalized'][2];shoulder_z=(sbon['LeftArm']['headNormalized'][2]+sbon['RightArm']['headNormalized'][2])/2
B_over_G=Cg[:,2]/np.maximum(Cg[:,1],1e-6);G_over_R=Cg[:,1]/np.maximum(Cg[:,0],1e-6)
teal=(B_over_G>=.85)&(B_over_G<=1.1)&(G_over_R>1.02)&(Cg[:,1]>.005)
region=(np.abs(Ag[:,0])<.29)&(Ag[:,2]>hips_z+.13)&(Ag[:,2]<shoulder_z)
pulled=(np.abs(T[:,0])>np.abs(Aalign[:,0])+.012)&(np.linalg.norm(T-Aalign,axis=1)>.025)
seeds=teal&region&pulled&(localmax>1.6)
# Five geodesic rings, all restricted to the verified teal torso/vest color class.
eligible=teal&(np.abs(Ag[:,0])<.32)&(Ag[:,2]>hips_z+.06)&(Ag[:,2]<shoulder_z+.04)
weights=np.zeros(ng);weights[seeds]=1;visited=set(np.flatnonzero(seeds).tolist());front=set(visited);ring_counts=[len(front)]
for ring in range(1,6):
 nxt={v for u in front for v in neighbors[u]if v not in visited and eligible[v]};ring_counts.append(len(nxt));weight=[1,.8,.6,.4,.2,.05][ring]
 for v in nxt:weights[v]=weight
 visited|=nxt;front=nxt
for _ in range(2):
 nw=weights.copy()
 for i in np.flatnonzero((weights>0)&~seeds):nw[i]=.5*weights[i]+.5*sum(weights[j]for j in neighbors[i])/max(1,len(neighbors[i]))
 weights=nw;weights[seeds]=1
if '--evaluate-strengths' in args:
 trials=[]
 for strength in [0,.025,.05,.075,.1,.15,.2,.25,.35,.5,.65,.8,1]:
  rr=ratio(T+strength*weights[:,None]*(Aalign-T));trials.append({'strength':strength,'max':float(rr.max()),'p99':float(np.percentile(rr,99)),'stretchAbove1_6':int((rr>1.6).sum()),'compressionBelow0_5':int((rr<.5).sum()),'maxDisplacementM':float(np.linalg.norm(strength*weights[:,None]*(Aalign-T),axis=1).max())})
 (out/'underarm-strength-trials.json').write_text(json.dumps(trials,indent=2));print(json.dumps(trials,indent=2),flush=True);sys.exit(0)
strength=float(args[4]) if len(args)>4 and not args[4].startswith('--') else 1
weights*=strength
repaired=T*(1-weights[:,None])+Aalign*weights[:,None];Rafter=ratio(repaired)
changed=np.linalg.norm(repaired-T,axis=1)>1e-9;assert np.all(teal[changed]);assert not np.any((B_over_G>1.1)&changed)
# Keep the original high UV topology and all original material nodes.
for v,p in zip(clean.data.vertices,repaired):v.co=p
clean.data.update()
for i,v in enumerate(high.data.vertices):v.co=repaired[gidx[i]]
high.data.update()
# Recompute smooth seam-consistent normals after the controlled geometry edit.
import bmesh
bm=bmesh.new();bm.from_mesh(clean.data);bmesh.ops.recalc_face_normals(bm,faces=list(bm.faces));bm.to_mesh(clean.data);bm.free();clean.data.update()
for p in clean.data.polygons:p.use_smooth=True
normal_list=[tuple(v.normal)for v in clean.data.vertices];clean.data.normals_split_custom_set_from_vertices(normal_list);high.data.normals_split_custom_set_from_vertices([normal_list[g]for g in gidx]);clean.data.update();high.data.update()
for ob in new:bpy.data.objects.remove(ob,do_unlink=True)
clean.hide_render=True;clean.hide_set(True);rig.hide_set(True);high['underarm_repair_candidate']=True;high['underarm_repair_is_not_certified']=True
for mat in list(bpy.data.materials):
 if mat.users==0:bpy.data.materials.remove(mat)
for image in list(bpy.data.images):
 if image.users==0:bpy.data.images.remove(image)
bpy.ops.file.pack_all();bpy.ops.wm.save_as_mainfile(filepath=str(output))
selected_edges=np.array([bool(changed[u]or changed[v])for u,v in edges]);region_edges=np.array([bool(region[u]or region[v])for u,v in edges]);
def stats(R,mask):
 x=R[mask];return {'edges':len(x),'max':float(x.max())if len(x)else None,'p99':float(np.percentile(x,99))if len(x)else None,'stretchAbove1_6':int((x>1.6).sum()),'compressionBelow0_5':int((x<.5).sum())}
report={'status':'candidate only; not certified for final deformation','sourceSHA256':source_sha,'sourceUnchanged':hashlib.sha256(source.read_bytes()).hexdigest()==source_sha,'originalTBlendSHA256':original_t_sha,'originalTBlendUnchanged':hashlib.sha256(tpose.read_bytes()).hexdigest()==original_t_sha,'blenderVersion':bpy.app.version_string,'sourceVertexGroupingMaxErrorM':source_group_spread,'targetHighCleanGroupingMaxErrorM':max_match,'spineFullBindRotationDegrees':full_rotation,'spineMinimalDirectionRotationDegrees':math.degrees(q.angle),'alignmentMatrix':[list(r)for r in M],'colorThreshold':{'blueOverGreen':[.85,1.1],'greenOverRedMinimum':1.02,'purpleSleeveLock':'B/G >1.1'},'sourceRegion':{'absXMax':.29,'zMin':hips_z+.13,'zMax':shoulder_z},'seedWeldedVertices':int(seeds.sum()),'ringCounts':ring_counts,'changedWeldedVertices':int(changed.sum()),'changedHighIndexVertices':sum(changed[g]for g in gidx).item(),'maxDisplacementM':float(np.linalg.norm(repaired-T,axis=1).max()),'faceOrPurpleSleeveMoved':False,'beforeGlobal':stats(Rbefore,np.ones(len(edges),dtype=bool)),'afterGlobal':stats(Rafter,np.ones(len(edges),dtype=bool)),'beforeChangedNeighborhood':stats(Rbefore,selected_edges),'afterChangedNeighborhood':stats(Rafter,selected_edges),'beforeRegion':stats(Rbefore,region_edges),'afterRegion':stats(Rafter,region_edges),'changedSourceIndexVertices':[i for i,g in enumerate(gidx)if changed[g]],'weightedWeldedVertices':[{'index':int(i),'weight':float(weights[i]),'delta':list(repaired[i]-T[i]),'colorRGB':list(Cg[i]),'blueOverGreen':float(B_over_G[i])}for i in np.flatnonzero(changed)]}
(out/'underarm-repair-candidate.json').write_text(json.dumps(report,indent=2));print('REPAIR_CANDIDATE',json.dumps({k:v for k,v in report.items()if k not in ['changedSourceIndexVertices','weightedWeldedVertices']}),flush=True)
# Comparison after saving: output blend remains three clean pipeline objects only.
s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.samples=8;s.cycles.use_denoising=True;s.render.resolution_x=2000;s.render.resolution_y=1000;s.render.resolution_percentage=100;s.render.image_settings.file_format='PNG';s.world=bpy.data.worlds.new('NeutralStudio');s.world.use_nodes=True;s.world.node_tree.nodes['Background'].inputs['Color'].default_value=(.22,.22,.22,1);s.world.node_tree.nodes['Background'].inputs['Strength'].default_value=.8;s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium High Contrast'
for i,pos in enumerate([(3,-4,5),(-3,-1,3),(0,4,4)]):
 light=bpy.data.lights.new('Softbox'+str(i),'AREA');light.energy=[700,450,450][i];light.size=5;ob=bpy.data.objects.new(light.name,light);s.collection.objects.link(ob);ob.location=pos;ob.rotation_euler=(Vector((0,0,.9))-ob.location).to_track_quat('-Z','Y').to_euler()
original=high.copy();original.data=high.data.copy();original.name='ComparisonOriginalT';s.collection.objects.link(original)
for v,p in zip(original.data.vertices,rawT):v.co=p
original.data.update();original.location.x=-1.02;high.location.x=1.02
cam=bpy.data.objects.new('Camera',bpy.data.cameras.new('Camera'));s.collection.objects.link(cam);s.camera=cam;cam.data.type='ORTHO';cam.data.ortho_scale=4.1;cam.location=(0,-5,.95);cam.rotation_euler=(Vector((0,0,.92))-cam.location).to_track_quat('-Z','Y').to_euler()
for text,x in [('ORIGINAL T',-1.02),('REPAIR CANDIDATE',1.02)]:
 curve=bpy.data.curves.new('label','FONT');curve.body=text;curve.align_x='CENTER';curve.size=.075;ob=bpy.data.objects.new('label',curve);s.collection.objects.link(ob);ob.location=(x,-.4,1.9);ob.rotation_euler=(math.pi/2,0,0)
s.render.filepath=str(out/'underarm-tpose-before-after.png');bpy.ops.render.render(write_still=True)
# Front/side/three-quarter of repaired candidate for independent inspection.
original.hide_render=True
for ob in s.objects:
 if ob.type=='FONT':ob.hide_render=True
high.location.x=0;s.render.resolution_x=1000;cam.data.ortho_scale=2.15
for label,pos in [('front',(0,-4,.95)),('side',(4,0,.95)),('threequarter',(3,-4,1.1))]:
 cam.location=pos;cam.rotation_euler=(Vector((0,0,.88))-cam.location).to_track_quat('-Z','Y').to_euler();s.render.filepath=str(out/('underarm-repaired-'+label+'.png'));bpy.ops.render.render(write_still=True)

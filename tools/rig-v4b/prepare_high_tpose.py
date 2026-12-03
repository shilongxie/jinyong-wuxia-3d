"""Preserve original high surface+PBR maps and repose it by exact same-character UV topology.
Creates display-only high and welded clean source plus a motion-reference rest armature.
Neither input GLB nor FBX is modified. No runtime retargeting or remeshing occurs here.
"""
import bpy,sys,pathlib,json,hashlib,struct,bmesh,math
from mathutils import Vector,Matrix
from mathutils.kdtree import KDTree
args=sys.argv[sys.argv.index('--')+1:];source=pathlib.Path(args[0]).resolve();fbx=pathlib.Path(args[1]).resolve();mapping_file=pathlib.Path(args[2]).resolve();output=pathlib.Path(args[3]).resolve();output.parent.mkdir(parents=True,exist_ok=True);proof=output.parent/'audit';proof.mkdir(exist_ok=True)
source_bytes=source.read_bytes();source_sha=hashlib.sha256(source_bytes).hexdigest();fbx_sha=hashlib.sha256(fbx.read_bytes()).hexdigest();raw=json.loads(source_bytes[20:20+struct.unpack_from('<I',source_bytes,12)[0]]);source_nodes={n.get('name')for n in raw['nodes']if 'mesh'in n}
mapping=json.loads(mapping_file.read_text());by_vertex={(p['sourceMesh'],p['sourceVertex']):p for p in mapping}
bpy.ops.wm.read_factory_settings(use_empty=True)
for o in list(bpy.data.objects):bpy.data.objects.remove(o,do_unlink=True)
bpy.ops.import_scene.gltf(filepath=str(source),merge_vertices=False)
meshes=[o for o in bpy.context.scene.objects if o.type=='MESH'and o.name in source_nodes];assert len(meshes)==1
high=meshes[0];old_name=high.name;assert len(by_vertex)==len(high.data.vertices),(len(by_vertex),len(high.data.vertices))
for v in high.data.vertices:v.co=by_vertex[(old_name,v.index)]['targetNormalizedPosition']
high.parent=None;high.matrix_world=Matrix.Identity(4);high.animation_data_clear();high.vertex_groups.clear()
for mod in list(high.modifiers):high.modifiers.remove(mod)
high.name='HighSource';high.data.name='HighSourceMesh';high['source_sha256']=source_sha;high['surface_mapping']='exact same-character UV triangle topology plus coincident source seam vertices';high['original_source_file']=str(source);high['normalization_height']=1.75
for o in list(bpy.data.objects):
 if o!=high:bpy.data.objects.remove(o,do_unlink=True)
# Clean in a copy. Welds merge only source seam positions; UVs remain per-corner.
clean=high.copy();clean.data=high.data.copy();clean.name='CleanSurface';clean.data.name='CleanSurfaceMesh';bpy.context.scene.collection.objects.link(clean)
def stats(bm):return {'vertices':len(bm.verts),'edges':len(bm.edges),'faces':len(bm.faces),'triangles':sum(len(f.verts)-2 for f in bm.faces),'boundaryEdges':sum(e.is_boundary for e in bm.edges),'nonManifoldEdges':sum(not e.is_manifold for e in bm.edges),'wireEdges':sum(e.is_wire for e in bm.edges),'looseVertices':sum(not v.link_faces for v in bm.verts),'degenerateFaces':sum(f.calc_area()<1e-12 for f in bm.faces)}
bm=bmesh.new();bm.from_mesh(clean.data);before=stats(bm)
bmesh.ops.remove_doubles(bm,verts=list(bm.verts),dist=1e-5)
bmesh.ops.dissolve_degenerate(bm,edges=list(bm.edges),dist=1e-8)
loose=[v for v in bm.verts if not v.link_faces]
if loose:bmesh.ops.delete(bm,geom=loose,context='VERTS')
bmesh.ops.recalc_face_normals(bm,faces=list(bm.faces));after=stats(bm);bm.to_mesh(clean.data);bm.free();clean.data.update()
assert after['boundaryEdges']==0,'Unexpected real boundary: do not auto-fill eye/mouth/cuffs'
for p in clean.data.polygons:p.use_smooth=True
# Give UV-split high vertices the smooth normal of their exact cleaned surface point.
# This removes stale A-pose custom normals while retaining original normal-map nodes.
kd=KDTree(len(clean.data.vertices))
for v in clean.data.vertices:kd.insert(v.co,v.index)
kd.balance();high_normals=[];max_normal_lookup=0
for v in high.data.vertices:
 co,i,d=kd.find(v.co);max_normal_lookup=max(max_normal_lookup,d);high_normals.append(tuple(clean.data.vertices[i].normal))
high.data.normals_split_custom_set_from_vertices(high_normals)
for p in high.data.polygons:p.use_smooth=True
high.data.update();clean['cleanup_distance_m']=1e-5;clean['retopology_input']=True;clean.hide_render=True;clean.hide_set(True)
# Import same-character Mixamo only as an inert reference skeleton.
old=set(bpy.data.objects);bpy.ops.import_scene.fbx(filepath=str(fbx),automatic_bone_orientation=False)
new=[o for o in bpy.data.objects if o not in old];target_meshes=[o for o in new if o.type=='MESH' and len(o.data.vertices)>1000];rigs=[o for o in new if o.type=='ARMATURE'];assert len(rigs)==1
rig=rigs[0];rig.animation_data_clear()
for pb in rig.pose.bones:pb.matrix_basis=Matrix.Identity(4)
bpy.context.view_layer.update();points=[o.matrix_world@v.co for o in target_meshes for v in o.data.vertices];lo=Vector(tuple(min(p[i]for p in points)for i in range(3)));hi=Vector(tuple(max(p[i]for p in points)for i in range(3)));height=hi.z-lo.z;center=Vector(((lo.x+hi.x)/2,(lo.y+hi.y)/2,lo.z));norm=Matrix.Scale(1.75/height,4)@Matrix.Translation(-center)
rig.parent=None;rig.matrix_world=norm@rig.matrix_world;rig.name='RestReference';rig.data.name='RestReferenceSkeleton'
for o in new:
 if o!=rig:bpy.data.objects.remove(o,do_unlink=True)
bpy.ops.object.select_all(action='DESELECT');rig.select_set(True);bpy.context.view_layer.objects.active=rig;bpy.ops.object.transform_apply(location=True,rotation=True,scale=True);rig.select_set(False);rig['reference_only']=True;rig['original_fbx']=str(fbx);rig['original_fbx_sha256']=fbx_sha;rig['runtime_retargeting']=False;rig.hide_render=True;rig.hide_set(True)
# Pack original embedded materials. No texture conversion or color change happens in this step.
for material in list(bpy.data.materials):
 if material.users==0:bpy.data.materials.remove(material)
for image in list(bpy.data.images):
 if image.users==0:bpy.data.images.remove(image)
bpy.ops.file.pack_all();bpy.ops.wm.save_as_mainfile(filepath=str(output))
coords=[v.co for v in high.data.vertices];bb={'min':[min(v[i]for v in coords)for i in range(3)],'max':[max(v[i]for v in coords)for i in range(3)]}
report={'source':str(source),'sourceSHA256':source_sha,'sourceUnchanged':hashlib.sha256(source.read_bytes()).hexdigest()==source_sha,'fbx':str(fbx),'fbxSHA256':fbx_sha,'fbxUnchanged':hashlib.sha256(fbx.read_bytes()).hexdigest()==fbx_sha,'blenderVersion':bpy.app.version_string,'mappingFile':str(mapping_file),'mappingSHA256':hashlib.sha256(mapping_file.read_bytes()).hexdigest(),'mappedVertices':len(by_vertex),'highSourceVertices':len(high.data.vertices),'highSourceTriangles':sum(len(p.vertices)-2 for p in high.data.polygons),'normalizedBounds':bb,'height':bb['max'][2]-bb['min'][2],'faceDirection':'-Y (same verified own-character Mixamo surface orientation)','cleanupBefore':before,'cleanupAfter':after,'cleanupMergeDistanceM':1e-5,'holesFilled':0,'holePolicy':'No real boundary exists after seam welding; no eye, mouth, or cuff holes were filled.','maxHighToCleanNormalLookupM':max_normal_lookup,'referenceBones':len(rig.data.bones),'referenceObjectTransform':{'location':list(rig.location),'rotation':list(rig.rotation_euler),'scale':list(rig.scale)},'images':[{'name':im.name,'size':list(im.size),'colorSpace':im.colorspace_settings.name}for im in bpy.data.images if im.type=='IMAGE'],'objects':[{'name':o.name,'type':o.type}for o in bpy.context.scene.objects],'noRetopologyDone':True}
(proof/'high-tpose-cleaning.json').write_text(json.dumps(report,indent=2))
# Inspection renders use only HighSource; stored blend above contains no cameras/lights.
s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.samples=8;s.cycles.use_denoising=True;s.render.resolution_x=1000;s.render.resolution_y=1000;s.render.resolution_percentage=100;s.render.image_settings.file_format='PNG';s.world=bpy.data.worlds.new('NeutralStudio');s.world.use_nodes=True;s.world.node_tree.nodes['Background'].inputs['Color'].default_value=(.22,.22,.22,1);s.world.node_tree.nodes['Background'].inputs['Strength'].default_value=.8;s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium High Contrast'
for i,pos in enumerate([(3,-4,5),(-3,-1,3),(0,4,4)]):
 light=bpy.data.lights.new('Softbox'+str(i),'AREA');light.energy=[450,250,350][i];light.shape='DISK';light.size=4;ob=bpy.data.objects.new(light.name,light);s.collection.objects.link(ob);ob.location=pos;ob.rotation_euler=(Vector((0,0,.9))-ob.location).to_track_quat('-Z','Y').to_euler()
cam=bpy.data.objects.new('AuditCamera',bpy.data.cameras.new('AuditCamera'));s.collection.objects.link(cam);s.camera=cam;cam.data.type='ORTHO';cam.data.ortho_scale=2.15
for label,pos in [('front',(0,-4,.95)),('side',(4,0,.95)),('threequarter',(3,-4,1.1))]:
 cam.location=pos;cam.rotation_euler=(Vector((0,0,.88))-cam.location).to_track_quat('-Z','Y').to_euler();s.render.filepath=str(proof/('high-tpose-'+label+'.png'));bpy.ops.render.render(write_still=True)
print('HIGH_TPOSE_READY',json.dumps(report),flush=True)

"""Blender4.x compatible. Preserve exact original A-pose high model and PBR maps.
Read-only source; CleanSurface is a separately welded copy. Reference rig is landmarks only.
Usage: blender --background -t 2 --python this.py -- models/qiaofeng.glb output.blend
"""
import bpy,sys,pathlib,json,hashlib,struct,bmesh
from mathutils import Vector,Matrix
args=sys.argv[sys.argv.index('--')+1:];source=pathlib.Path(args[0]).resolve();output=pathlib.Path(args[1]).resolve();output.parent.mkdir(exist_ok=True,parents=True);proof=output.parent/'audit';proof.mkdir(exist_ok=True)
raw=source.read_bytes();sha=hashlib.sha256(raw).hexdigest();gl=json.loads(raw[20:20+struct.unpack_from('<I',raw,12)[0]]);mesh_names={n.get('name')for n in gl['nodes']if 'mesh'in n}
bpy.ops.wm.read_factory_settings(use_empty=True)
for o in list(bpy.data.objects):bpy.data.objects.remove(o,do_unlink=True)
bpy.ops.import_scene.gltf(filepath=str(source),merge_vertices=False)
meshes=[o for o in bpy.context.scene.objects if o.type=='MESH'and o.name in mesh_names];rigs=[o for o in bpy.context.scene.objects if o.type=='ARMATURE'];assert len(meshes)==len(rigs)==1
high=meshes[0];rig=rigs[0];points=[high.matrix_world@v.co for v in high.data.vertices];lo=Vector(tuple(min(v[i]for v in points)for i in range(3)));hi=Vector(tuple(max(v[i]for v in points)for i in range(3)));center=Vector(((hi.x+lo.x)/2,(hi.y+lo.y)/2,lo.z));norm=Matrix.Scale(1.75/(hi.z-lo.z),4)@Matrix.Translation(-center);original_world=high.matrix_world.copy();normal_matrix=original_world.to_3x3().inverted().transposed();original_normals=[tuple((normal_matrix@n.vector).normalized())for n in high.data.corner_normals]
for v in high.data.vertices:v.co=norm@original_world@v.co
high.parent=None;high.matrix_world=Matrix.Identity(4);high.animation_data_clear();high.vertex_groups.clear()
for mod in list(high.modifiers):high.modifiers.remove(mod)
high.name='HighSource';high.data.name='HighSourceMesh';high['source_sha256']=sha;high['rest_pose']='Original source A pose, no old skin deformation baked';high['original_source_file']=str(source);high.data.normals_split_custom_set(original_normals);high.data.update()
rig.animation_data_clear()
for pb in rig.pose.bones:pb.matrix_basis=Matrix.Identity(4)
rig.parent=None;rig.matrix_world=norm@rig.matrix_world;rig.name='RestReference';rig.data.name='OriginalAReferenceSkeleton'
for o in list(bpy.data.objects):
 if o not in (high,rig):bpy.data.objects.remove(o,do_unlink=True)
bpy.ops.object.select_all(action='DESELECT');rig.select_set(True);bpy.context.view_layer.objects.active=rig;bpy.ops.object.transform_apply(location=True,rotation=True,scale=True);rig.select_set(False);rig.hide_render=True;rig.hide_set(True);rig['reference_only']=True;rig['no_old_skin_binding']=True;rig['source_sha256']=sha
clean=high.copy();clean.data=high.data.copy();clean.name='CleanSurface';clean.data.name='CleanSurfaceMesh';bpy.context.scene.collection.objects.link(clean)
def stats(bm):return {'vertices':len(bm.verts),'edges':len(bm.edges),'faces':len(bm.faces),'triangles':sum(len(f.verts)-2 for f in bm.faces),'boundaryEdges':sum(e.is_boundary for e in bm.edges),'nonManifoldEdges':sum(not e.is_manifold for e in bm.edges),'wireEdges':sum(e.is_wire for e in bm.edges),'looseVertices':sum(not v.link_faces for v in bm.verts),'degenerateFaces':sum(f.calc_area()<1e-12 for f in bm.faces)}
bm=bmesh.new();bm.from_mesh(clean.data);before=stats(bm);bmesh.ops.remove_doubles(bm,verts=list(bm.verts),dist=1e-5);bmesh.ops.dissolve_degenerate(bm,edges=list(bm.edges),dist=1e-8);loose=[v for v in bm.verts if not v.link_faces]
if loose:bmesh.ops.delete(bm,geom=loose,context='VERTS')
bmesh.ops.recalc_face_normals(bm,faces=list(bm.faces));after=stats(bm);bm.to_mesh(clean.data);bm.free();clean.data.update();assert after['boundaryEdges']==0,'Unexpected boundary: no automatic eye/mouth/cuff patching'
for p in clean.data.polygons:p.use_smooth=True
clean['cleanup_distance_m']=1e-5;clean['retopology_input']=True;clean['rest_pose']='Original source A pose, no old skin deformation baked';clean.hide_render=True;clean.hide_set(True)
for mat in list(bpy.data.materials):
 if mat.users==0:bpy.data.materials.remove(mat)
for image in list(bpy.data.images):
 if image.users==0:bpy.data.images.remove(image)
bpy.ops.file.pack_all();bpy.ops.wm.save_as_mainfile(filepath=str(output))
coords=[v.co for v in high.data.vertices];bounds={'min':[min(v[i]for v in coords)for i in range(3)],'max':[max(v[i]for v in coords)for i in range(3)]}
report={'status':'Pristine original A-pose geometry prepared; no new rig, retopology, or animation claimed','source':str(source),'sourceSHA256':sha,'sourceUnchanged':hashlib.sha256(source.read_bytes()).hexdigest()==sha,'blenderVersion':bpy.app.version_string,'height':bounds['max'][2]-bounds['min'][2],'bounds':bounds,'normalizationMatrix':[list(row)for row in norm],'highSourceVertices':len(high.data.vertices),'highSourceTriangles':sum(len(p.vertices)-2 for p in high.data.polygons),'sourcePoseUnmodified':True,'highSourceVertexGroups':len(high.vertex_groups),'highSourceModifiers':len(high.modifiers),'cleaningBefore':before,'cleaningAfter':after,'holesFilled':0,'holePolicy':'After seam welding the source is watertight: no eyes/mouth/cuffs patched.','referenceBoneCount':len(rig.data.bones),'referenceObjectTransform':{'location':list(rig.location),'rotation':list(rig.rotation_euler),'scale':list(rig.scale)},'images':[{'name':im.name,'size':list(im.size),'colorSpace':im.colorspace_settings.name}for im in bpy.data.images if im.type=='IMAGE'],'objects':[{'name':o.name,'type':o.type}for o in bpy.context.scene.objects]}
(proof/'high-apose-cleaning.json').write_text(json.dumps(report,indent=2));print('HIGH_APOSE_READY',json.dumps(report),flush=True)
if '--skip-renders'in args:sys.exit(0)
s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.samples=8;s.cycles.use_denoising=True;s.render.resolution_x=850;s.render.resolution_y=1000;s.render.resolution_percentage=100;s.render.image_settings.file_format='PNG';s.world=bpy.data.worlds.new('NeutralStudio');s.world.use_nodes=True;s.world.node_tree.nodes['Background'].inputs['Color'].default_value=(.22,.22,.22,1);s.world.node_tree.nodes['Background'].inputs['Strength'].default_value=.8;s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium High Contrast'
for i,pos in enumerate([(3,-4,5),(-3,-1,3),(0,4,4)]):
 light=bpy.data.lights.new('Softbox'+str(i),'AREA');light.energy=[450,250,350][i];light.size=4;ob=bpy.data.objects.new(light.name,light);s.collection.objects.link(ob);ob.location=pos;ob.rotation_euler=(Vector((0,0,.9))-ob.location).to_track_quat('-Z','Y').to_euler()
cam=bpy.data.objects.new('Camera',bpy.data.cameras.new('Camera'));s.collection.objects.link(cam);s.camera=cam;cam.data.type='ORTHO';cam.data.ortho_scale=2.1
for label,pos in [('front',(0,-4,.95)),('side',(4,0,.95)),('threequarter',(3,-4,1.1))]:
 cam.location=pos;cam.rotation_euler=(Vector((0,0,.88))-cam.location).to_track_quat('-Z','Y').to_euler();s.render.filepath=str(proof/('high-apose-'+label+'.png'));bpy.ops.render.render(write_still=True)

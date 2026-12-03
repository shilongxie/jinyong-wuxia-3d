"""Export explicitly inspected, unskinned character mesh to embedded-texture FBX."""
import bpy,sys,pathlib,json
ROOT=pathlib.Path(sys.argv[sys.argv.index('--')+1]);ID=sys.argv[sys.argv.index('--')+2]
bpy.ops.wm.open_mainfile(filepath=str(ROOT/'assets/models/source/v4'/ (ID+'_inspection.blend')))
out=ROOT/'assets/models/source/v4/upload';out.mkdir(exist_ok=True,parents=True);tex=out/(ID+'_textures');tex.mkdir(exist_ok=True)
meshes=[o for o in bpy.context.scene.objects if o.type=='MESH'];assert meshes and not any(o.type=='ARMATURE' for o in bpy.context.scene.objects)
for i,img in enumerate(bpy.data.images):
 if img.source!='FILE' or not img.size[0]:continue
 img.filepath_raw=str(tex/('texture_'+str(i)+'.png'));img.file_format='PNG';img.save()
bpy.ops.object.select_all(action='DESELECT')
for o in meshes:o.select_set(True);o.animation_data_clear();o.vertex_groups.clear()
bpy.context.view_layer.objects.active=meshes[0];bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
bpy.ops.export_scene.fbx(filepath=str(out/(ID+'.fbx')),use_selection=True,object_types={'MESH'},bake_anim=False,add_leaf_bones=False,path_mode='COPY',embed_textures=True,axis_forward='-Z',axis_up='Y',mesh_smooth_type='FACE')
print('UPLOAD_READY',out/(ID+'.fbx'),flush=True)

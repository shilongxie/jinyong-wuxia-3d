"""Cycles selected-to-active 2K PBR baking from the ORIGINAL textured high surface."""
import bpy,sys,math,time
from pathlib import Path
import numpy as np
sys.path.insert(0,str(Path(__file__).resolve().parent))
from common import *
RES=next((int(a.split('=')[1])for a in sys.argv if a.startswith('--size=')),2048)
bpy.ops.wm.open_mainfile(filepath=str(WORK/'retopology.blend'))
high=bpy.data.objects['HighSource'];parts=[o for o in bpy.context.scene.objects if o.type=='MESH' and o.get('region')]
for obj in parts:
    for polygon in obj.data.polygons:polygon.use_smooth=True
scene=bpy.context.scene;scene.render.engine='CYCLES';scene.cycles.samples=16;scene.cycles.use_denoising=True
scene.render.bake.use_selected_to_active=True
scene.render.bake.margin=max(2,RES//128);scene.render.bake.use_clear=False
texdir=WORK/'textures';texdir.mkdir(exist_ok=True)
atlases={};body=[o for o in parts if o['region'] not in {'face','hands'}];detail=[o for o in parts if o['region'] in {'face','hands'}]
for name,group in [('body',body),('detail',detail)]:
    if not group:continue
    for obj in group:
        if not obj.data.uv_layers:obj.data.uv_layers.new(name='UVMap')
    mat=bpy.data.materials.new('Qiao '+name+' baked PBR');mat.use_nodes=True;nodes=mat.node_tree.nodes;links=mat.node_tree.links;bs=nodes.get('Principled BSDF')
    # Bake one joined atlas proxy, then copy UV corners back to the untouched
    # separate body parts. This prevents sequential bake margins overwriting
    # another part's islands and makes packing unambiguously atlas-wide.
    copies=[];origins={};counter=0
    for obj in group:
        cp=obj.copy();cp.data=obj.data.copy();cp.name='Bake proxy '+obj.name;bpy.context.collection.objects.link(cp);cp.hide_render=False;cp.hide_set(False)
        attr=cp.data.attributes.new(name='bake_original_corner',type='INT',domain='CORNER')
        for li in range(len(cp.data.loops)):attr.data[li].value=counter;origins[counter]=(obj,li);counter+=1
        cp.data.materials.clear();cp.data.materials.append(mat);copies.append(cp)
    select(copies);bpy.ops.object.join();proxy=bpy.context.object;proxy.name='Atlas bake proxy '+name
    for p in proxy.data.polygons:p.use_smooth=True
    if not proxy.data.uv_layers:proxy.data.uv_layers.new(name='UVMap')
    bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.smart_project(angle_limit=math.radians(66),island_margin=.008,area_weight=.35,correct_aspect=True)
    bpy.ops.uv.pack_islands(rotate=True,margin=.012)
    bpy.ops.object.mode_set(mode='OBJECT')
    original=proxy.data.attributes['bake_original_corner'];projected=proxy.data.uv_layers.active
    for li in range(len(proxy.data.loops)):
        obj,oi=origins[original.data[li].value];obj.data.uv_layers.active.data[oi].uv=projected.data[li].uv
    maps={}
    for channel,background in [('color',(0,0,0,1)),('normal',(.5,.5,1,1)),('ao',(1,1,1,1)),('mr',(0,.8,0,1))]:
        image=bpy.data.images.new('qiaofeng_'+name+'_'+channel,RES,RES,alpha=False)
        image.generated_color=background;image.colorspace_settings.name='sRGB' if channel=='color' else 'Non-Color'
        node=nodes.new('ShaderNodeTexImage');node.name='Bake '+channel;node.image=image;maps[channel]=(image,node)
    for obj in group:obj.data.materials.clear();obj.data.materials.append(mat);obj['atlas']=name
    atlases[name]={'group':group,'proxy':proxy,'mat':mat,'maps':maps}
high_mat=high.data.materials[0];hn=high_mat.node_tree.nodes;hl=high_mat.node_tree.links
high_output=next(n for n in hn if n.type=='OUTPUT_MATERIAL');original_surface=high_output.inputs['Surface'].links[0].from_socket
high_mr=next(n for n in hn if n.type=='TEX_IMAGE' and n.image and 'rough' in n.image.name.lower()) if any(n.type=='TEX_IMAGE' and n.image and 'rough' in n.image.name.lower() for n in hn) else None
if high_mr is None:
    # Follow the actual original roughness connection; never infer from filenames.
    bs=next(n for n in hn if n.type=='BSDF_PRINCIPLED');socket=bs.inputs['Roughness'];producer=socket.links[0].from_node if socket.is_linked else None
    if producer and producer.type in {'SEPARATE_COLOR','SEPRGB'}:high_mr=producer.inputs[0].links[0].from_node
assert high_mr and high_mr.type=='TEX_IMAGE','Original roughness/metallic map is required'
emission=hn.new('ShaderNodeEmission');hl.new(high_mr.outputs['Color'],emission.inputs['Color']);emission.inputs['Strength'].default_value=1
for channel,bake_type in [('color','DIFFUSE'),('normal','NORMAL'),('ao','AO'),('mr','EMIT')]:
    hl.new(emission.outputs[0] if channel=='mr' else original_surface,high_output.inputs['Surface'])
    scene.render.bake.use_pass_direct=False;scene.render.bake.use_pass_indirect=False;scene.render.bake.use_pass_color=True
    for name,atlas in atlases.items():
        image,node=atlas['maps'][channel];atlas['mat'].node_tree.nodes.active=node
        target=atlas['proxy']
        for obj in parts:obj.hide_render=True
        for other in atlases.values():other['proxy'].hide_render=(other is not atlas)
        scene.render.bake.cage_extrusion=.006 if name=='detail' else .025
        scene.render.bake.max_ray_distance=.025 if name=='detail' else .065
        high.hide_render=False;select([target,high]);bpy.context.view_layer.objects.active=target
        print('BAKE_START',name,channel,target.name,flush=True)
        bpy.ops.object.bake(type=bake_type)
        image.filepath_raw=str(texdir/(name+'_'+channel+'.png'));image.file_format='PNG';image.save()
    print('BAKE_CHANNEL_DONE',channel,flush=True)
hl.new(original_surface,high_output.inputs['Surface']);hn.remove(emission)
report={'blender':bpy.app.version_string,'bakeFrom':'original models/qiaofeng.glb texture nodes and high surface','resolution':RES,'selectedToActive':True,'cageExtrusionM':{'body':.025,'detail':.006},'maxRayM':{'body':.065,'detail':.025},'AOColorCompensationStrength':.55,'roughness':{'cloth':.80,'skin':.50,'metal':.32},'warning':'AO compensation is an approximation; painted directional shadows cannot be completely recovered from a single albedo texture.','atlases':[]}
for name,atlas in atlases.items():
    nodes=atlas['mat'].node_tree.nodes;links=atlas['mat'].node_tree.links;bs=nodes.get('Principled BSDF')
    links.new(atlas['maps']['color'][1].outputs['Color'],bs.inputs['Base Color'])
    normal=nodes.new('ShaderNodeNormalMap');links.new(atlas['maps']['normal'][1].outputs['Color'],normal.inputs['Color']);links.new(normal.outputs['Normal'],bs.inputs['Normal'])
    separate=nodes.new('ShaderNodeSeparateColor');links.new(atlas['maps']['mr'][1].outputs['Color'],separate.inputs['Color']);links.new(separate.outputs['Green'],bs.inputs['Roughness']);links.new(separate.outputs['Blue'],bs.inputs['Metallic'])
    def array(channel):
        im=atlas['maps'][channel][0];p=np.empty(len(im.pixels),dtype=np.float32);im.pixels.foreach_get(p);return p.reshape(-1,4)
    colors=array('color');ao=array('ao')[:,0];mr=array('mr');raw=colors.copy()
    for strength in (0,.55,.7):
        comp=raw.copy();factor=np.power(np.maximum(ao,.25),strength);comp[:,:3]=np.minimum(.95,raw[:,:3]/factor[:,None])
        image=bpy.data.images.new(name+'_albedo_AO_'+str(strength),RES,RES,alpha=False);image.colorspace_settings.name='sRGB';image.pixels.foreach_set(comp.ravel());image.filepath_raw=str(texdir/(name+'_albedo_AO_'+str(strength)+'.png'));image.file_format='PNG';image.save();image.pack()
        if strength==.55:atlas['maps']['color'][1].image=image
    metal=mr[:,2]>.35
    skin=(raw[:,0]>raw[:,1]*1.12)&(raw[:,1]>raw[:,2]*1.06)&(raw[:,1]>.15)
    if name=='detail':skin=raw[:,:3].mean(axis=1)>.07
    mr[:,0]=ao;mr[:,1]=np.where(metal,.32,np.where(skin,.50,.80));mr[:,2]=np.where(metal,np.clip(mr[:,2],0,1),0);mr[:,3]=1
    atlas['maps']['mr'][0].pixels.foreach_set(mr.ravel());atlas['maps']['mr'][0].save()
    for channel,(im,node) in atlas['maps'].items():im.pack()
    report['atlases'].append({'id':name,'objects':[o.name for o in atlas['group']],'roughnessSkinPixels':int(skin.sum()),'metalPixels':int(metal.sum()),'AOmin':float(ao.min()),'AOmean':float(ao.mean())})
for obj in parts:obj.hide_render=False;obj.hide_set(False)
for atlas in atlases.values():bpy.data.objects.remove(atlas['proxy'],do_unlink=True)
high.hide_render=True;high.hide_set(True);bpy.data.objects['CleanSurface'].hide_render=True;bpy.data.objects['CleanSurface'].hide_set(True)
bpy.ops.file.pack_all();bpy.ops.wm.save_as_mainfile(filepath=str(WORK/'baked_unrigged.blend'));write_json(WORK/'bake-report.json',report);write_json(QA/'bake-report.json',report)
for strength in (0,.55,.7):
    for name,atlas in atlases.items():atlas['maps']['color'][1].image=bpy.data.images[name+'_albedo_AO_'+str(strength)]
    render_views('03-albedo-'+str(strength),('front','threequarter'))
print('BAKE_ALL_DONE',flush=True)

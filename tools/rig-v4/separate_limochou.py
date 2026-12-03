"""Separate the reviewed sword face selection offline; preserve original source."""
import bpy,pathlib
ROOT=pathlib.Path(__file__).resolve().parents[2]
bpy.ops.wm.open_mainfile(filepath=str(ROOT/'assets/models/source/v4/limochou_inspection.blend'))
o=next(o for o in bpy.context.scene.objects if o.type=='MESH');g=o.data
candidates={p.index for p in g.polygons if p.center.x<-.26 and p.center.y<-.08 and p.center.z<.85}
by_edge={}
for p in g.polygons:
 for edge in p.edge_keys:by_edge.setdefault(tuple(sorted(edge)),[]).append(p.index)
seed=min(candidates,key=lambda i:g.polygons[i].center.x);selected={seed};queue=[seed]
while queue:
 i=queue.pop()
 for edge in g.polygons[i].edge_keys:
  for j in by_edge[tuple(sorted(edge))]:
   if j in candidates and j not in selected:selected.add(j);queue.append(j)
bpy.ops.object.select_all(action='DESELECT')
o.select_set(True);bpy.context.view_layer.objects.active=o
bpy.context.tool_settings.mesh_select_mode=(False,False,True)
for v in g.vertices:v.select=False
for e in g.edges:e.select=False
for p in g.polygons:p.select=False
for i in selected:g.polygons[i].select=True
bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.separate(type='SELECTED');bpy.ops.object.mode_set(mode='OBJECT')
weapon=next(x for x in bpy.context.scene.objects if x.type=='MESH' and x!=o);weapon.name='limochou_weapon'
assert len(weapon.data.polygons)==len(selected), ('Invalid sword selection',len(weapon.data.polygons),len(selected))
assert len(o.data.polygons)==19432-len(selected), ('Invalid body',len(o.data.polygons))
out=ROOT/'assets/models/source/v4';bpy.ops.wm.save_as_mainfile(filepath=str(out/'limochou_body.blend'))
bpy.ops.object.select_all(action='DESELECT');weapon.select_set(True)
wp=ROOT/'assets/models/weapons';wp.mkdir(parents=True,exist_ok=True)
bpy.ops.export_scene.gltf(filepath=str(out/'limochou_weapon_raw.glb'),use_selection=True,export_animations=False)
weapon.hide_set(True);weapon.hide_render=True
bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.context.view_layer.objects.active=o
bpy.ops.export_scene.fbx(filepath=str(out/'upload/limochou.fbx'),use_selection=True,object_types={'MESH'},bake_anim=False,add_leaf_bones=False,path_mode='COPY',embed_textures=True,axis_forward='-Z',axis_up='Y',mesh_smooth_type='FACE')
print('V4_WEAPON_SEPARATED',len(selected),'faces',flush=True)

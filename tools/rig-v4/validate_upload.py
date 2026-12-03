"""Reimport the actual static upload FBX; reject empty, rigged or untextured exports."""
import bpy,sys,json,pathlib
from mathutils import Vector
args=sys.argv[sys.argv.index('--')+1:];source=pathlib.Path(args[0]);report=pathlib.Path(args[1])
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.fbx(filepath=str(source),automatic_bone_orientation=False)
meshes=[o for o in bpy.context.scene.objects if o.type=='MESH'];errors=[]
triangles=sum(len(p.vertices)-2 for o in meshes for p in o.data.polygons)
points=[o.matrix_world@Vector(c) for o in meshes if len(o.data.vertices) for c in o.bound_box]
height=max((p.z for p in points),default=0)-min((p.z for p in points),default=0)
if triangles<100:errors.append('Empty or implausibly small body')
if any(o.type=='ARMATURE' for o in bpy.context.scene.objects):errors.append('Upload still has a skeleton')
if bpy.data.actions:errors.append('Upload still has animation')
if not 1.5<=height<=2:errors.append('Unexpected body height')
images=[{'name':i.name,'width':i.size[0],'height':i.size[1]} for i in bpy.data.images if i.size[0] and i.name not in {'Render Result','Viewer Node'}]
if not images:errors.append('No embedded texture image loaded')
d={'file':source.name,'passed':not errors,'errors':errors,'triangles':triangles,'height':height,'images':images}
report.parent.mkdir(parents=True,exist_ok=True);report.write_text(json.dumps(d,indent=2));print(json.dumps(d),flush=True)
if errors:raise SystemExit(2)

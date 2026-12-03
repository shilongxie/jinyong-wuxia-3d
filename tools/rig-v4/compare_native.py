"""Diagnose native FBX bind differences without changing any bone or animation."""
import bpy,sys,json,math,pathlib
args=sys.argv[sys.argv.index('--')+1:];items=[]
for path in args[:2]:
 bpy.ops.wm.read_factory_settings(use_empty=True);bpy.ops.import_scene.fbx(filepath=path,automatic_bone_orientation=False)
 a=next(o for o in bpy.data.objects if o.type=='ARMATURE')
 items.append({'file':pathlib.Path(path).name,'objectMatrix':[list(r)for r in a.matrix_world],'bones':{b.name:{'parent':b.parent.name if b.parent else None,'matrix':b.matrix_local.copy()} for b in a.data.bones}})
from mathutils import Matrix
x,y=items;dif=[]
for n in x['bones'].keys()&y['bones'].keys():
 a=x['bones'][n]['matrix'];b=y['bones'][n]['matrix'];delta=max(abs(a[i][k]-b[i][k])for i in range(4)for k in range(4))
 if delta>1e-5:dif.append({'bone':n,'maxDiff':delta,'distance':(a.translation-b.translation).length,'angleDeg':math.degrees(a.to_quaternion().rotation_difference(b.to_quaternion()).angle),'parentSame':x['bones'][n]['parent']==y['bones'][n]['parent']})
result={'files':[v['file']for v in items],'objectMatrices':[v['objectMatrix']for v in items],'counts':[len(v['bones'])for v in items],'missing':list(x['bones'].keys()-y['bones'].keys()),'extra':list(y['bones'].keys()-x['bones'].keys()),'differences':sorted(dif,key=lambda v:-v['maxDiff'])}
p=pathlib.Path(args[2]);p.parent.mkdir(parents=True,exist_ok=True);p.write_text(json.dumps(result,indent=2));print(json.dumps(result),flush=True)

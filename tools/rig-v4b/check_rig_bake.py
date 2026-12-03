"""Validate own-native action baking on the generated 88-bone game rig."""
import bpy,json,pathlib,importlib.util
ROOT=pathlib.Path(__file__).resolve().parents[2];OUT=ROOT/'assets/models/source/v4b/qiaofeng/motion'
def load(name):
 s=importlib.util.spec_from_file_location(name,ROOT/'tools/rig-v4b'/f'{name}.py');m=importlib.util.module_from_spec(s);s.loader.exec_module(m);return m
bpy.ops.wm.open_mainfile(filepath=str(OUT/'rig-build-check.blend'))
rigmod=load('build_rig');bake=load('bake_actions');target=bpy.data.objects['Qiaofeng_Game_Deform']
manifest=json.loads((ROOT/'assets/models/source/v4/mixamo/qiaofeng/native-manifest.json').read_text());secondary=json.loads((OUT/'secondary-build-check.json').read_text())
source,objects,action=bake._import_native_fbx(manifest['clips']['finisher_kick'])
baked,report=bake.bake_action(source,target,action,'finisher_kick_check',trim_seconds=.4,after_pose=rigmod.twist_bake_callback(secondary))
nonidentity=[]
for row in secondary['twistBones']:
 q=target.pose.bones[row['bone']].rotation_quaternion
 if abs(q.angle)>.0001:nonidentity.append({'bone':row['bone'],'degrees':q.angle*180/3.14159265359})
assert nonidentity,'Twist helper must have a baked correction'
assert report['mappedBones']==65 and report['keyedDeformBones']==88
report.update({'passed':True,'twistHelpersActive':nonidentity,'sourceFilesChanged':False,'gameAssetsChanged':False,'skinDeformationCertified':False})
(OUT/'rig-bake-check.json').write_text(json.dumps(report,indent=2));print('RIG_BAKE_PASS',json.dumps(report),flush=True)

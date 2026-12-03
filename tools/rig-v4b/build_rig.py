"""Build a real fitted Rigify authoring rig and an explicit game deform rig.

create_rig(reference) -> (deform, metarig, control, secondary_metadata, report).
Reference is the explicitly authored character bind rest in world metres.
It may be the untouched original A-rest or this character's native T-rest.
The metarig and generated control rig are preserved for Blender inspection.
The game rig is a DEF-derived, Mixamo-named export rig; its main rest frames
are explicitly canonicalized to the supplied reference bind. Matching bone
names do not imply that an A-rest is identical to a Mixamo T-rest: that case
must use offline virtual-T calibration in bake_actions, never browser logic.
That restoration is reported per bone, not disguised as generated Rigify data.
"""
from __future__ import annotations
import math
import bpy
from mathutils import Matrix, Vector, Quaternion


def _short(name):return name.removeprefix('mixamorig:').removeprefix('mixamorig')

def _select(obj):
    if bpy.context.object and bpy.context.object.mode!='OBJECT':bpy.ops.object.mode_set(mode='OBJECT')
    bpy.ops.object.select_all(action='DESELECT');obj.hide_set(False);obj.select_set(True);bpy.context.view_layer.objects.active=obj


def _frames(reference):
    frames={}
    for bone in reference.data.bones:
        name=_short(bone.name)
        head=reference.matrix_world@bone.head_local;tail=reference.matrix_world@bone.tail_local
        q=(reference.matrix_world@bone.matrix_local).to_quaternion();q.normalize()
        frames[name]={'head':head,'tail':tail,'matrix':Matrix.LocRotScale(head,q,Vector((1,1,1))),
                      'parent':_short(bone.parent.name)if bone.parent else None}
    return frames


def _main_mapping(frames):
    mapping={'Hips':'spine','Spine':'spine.001','Spine1':'spine.002','Spine2':'spine.003',
             'Neck':'spine.004','Head':'spine.005','HeadTop_End':'head_tip'}
    for side,suffix in [('Left','L'),('Right','R')]:
        for source,target in [('Shoulder','shoulder'),('Arm','upper_arm'),('ForeArm','forearm'),('Hand','hand'),
                              ('UpLeg','thigh'),('Leg','shin'),('Foot','foot'),('ToeBase','toe'),('Toe_End','toe_end')]:
            mapping[side+source]=target+'.'+suffix
        for finger,stem in [('Thumb','thumb'),('Index','f_index'),('Middle','f_middle'),('Ring','f_ring'),('Pinky','f_pinky')]:
            for n in range(1,5):
                source=side+'Hand'+finger+str(n)
                if source in frames:mapping[source]=f'{stem}.{n:02d}.{suffix}'
    missing=set(frames)-set(mapping)
    if missing:raise ValueError('Unmapped own-native bones: '+','.join(sorted(missing)))
    return mapping


def _set_frame(edit, frame):
    edit.matrix=frame['matrix'];edit.length=(frame['tail']-frame['head']).length


def _fit_meta(meta,frames,mapping):
    _select(meta);bpy.ops.object.mode_set(mode='EDIT');eb=meta.data.edit_bones
    # Two-bone neck/head chain; source terminal tip is an explicit super-copy.
    for name in ['spine.006','breast.L','breast.R']:
        if name in eb:eb.remove(eb[name])
    for bone in eb:bone.use_connect=False
    for source,name in mapping.items():
        bone=eb.get(name)or eb.new(name);_set_frame(bone,frames[source])
    for source,name in mapping.items():
        parent=frames[source]['parent']
        eb[name].parent=eb[mapping[parent]]if parent else None
    # Rigify connected chains use true joint heads; canonical native lengths
    # are restored explicitly on the export rig after generation.
    chains=[['spine','spine.001','spine.002','spine.003'],['spine.004','spine.005']]
    for side,suffix in [('Left','L'),('Right','R')]:
        chains.extend([[f'upper_arm.{suffix}',f'forearm.{suffix}',f'hand.{suffix}'],
                       [f'thigh.{suffix}',f'shin.{suffix}',f'foot.{suffix}',f'toe.{suffix}']])
        for finger,stem in [('Thumb','thumb'),('Index','f_index'),('Middle','f_middle'),('Ring','f_ring'),('Pinky','f_pinky')]:
            chains.append([mapping[side+'Hand'+finger+str(n)]for n in range(1,5)if side+'Hand'+finger+str(n)in mapping])
        # Official basic_human pelvis/heel guides are fitted from reference
        # landmarks; neither auxiliary guide is exported as a main bone.
        pelvis=eb['pelvis.'+suffix];pelvis.head=frames['Hips']['head'];pelvis.tail=frames[side+'UpLeg']['head'];pelvis.parent=eb['spine']
        heel=eb['heel.02.'+suffix];foot=frames[side+'Foot']['head'];toe=frames[side+'ToeBase']['head']
        ground=min(toe.z,frames[side+'Toe_End']['head'].z)
        heel.head=Vector((foot.x-.035,foot.y+.025,ground));heel.tail=Vector((foot.x+.035,foot.y+.025,ground));heel.parent=eb['foot.'+suffix]
    for chain in chains:
        for parent,child in zip(chain,chain[1:]):
            eb[parent].tail=eb[child].head;eb[child].use_connect=True
    # Join torso to the neck at its anatomical landmark.
    eb['spine.003'].tail=eb['spine.004'].head;eb['spine.004'].use_connect=False
    bpy.ops.object.mode_set(mode='OBJECT')
    for pb in meta.pose.bones:
        if pb.name in mapping.values():pb.rigify_type=''
    meta.pose.bones['spine'].rigify_type='spines.basic_spine';meta.pose.bones['spine'].rigify_parameters.pivot_pos=2
    meta.pose.bones['spine.004'].rigify_type='spines.super_head'
    for suffix in ['L','R']:
        for stem,kind in [('upper_arm','limbs.arm'),('thigh','limbs.leg')]:
            pb=meta.pose.bones[stem+'.'+suffix];pb.rigify_type=kind;pb.rigify_parameters.segments=1;pb.rigify_parameters.bbones=1
        for stem in ['thumb','f_index','f_middle','f_ring','f_pinky']:
            name=stem+'.01.'+suffix
            if name in meta.pose.bones:
                pb=meta.pose.bones[name];pb.rigify_type='limbs.super_finger';pb.rigify_parameters.bbones=1
        for stem in ['shoulder','toe_end']:
            pb=meta.pose.bones[stem+'.'+suffix];pb.rigify_type='basic.super_copy';pb.rigify_parameters.make_deform=True
            if stem=='toe_end':pb.rigify_parameters.make_control=False
    pb=meta.pose.bones['head_tip'];pb.rigify_type='basic.super_copy';pb.rigify_parameters.make_deform=True;pb.rigify_parameters.make_control=False
    bpy.context.view_layer.update()


def _secondary(deform,frames):
    _select(deform);bpy.ops.object.mode_set(mode='EDIT');eb=deform.data.edit_bones
    hips=frames['Hips']['head'];knee=.5*(frames['LeftLeg']['head'].z+frames['RightLeg']['head'].z)
    height=(frames['Head']['head']-hips).length
    chains=[];twists=[]
    def chain(name,kind,parent,start,end,count,stiffness,damping,radius):
        rows=[];previous=parent
        for index in range(count):
            bone=eb.new(f'{name}_{index+1:02d}');bone.head=start.lerp(end,index/count);bone.tail=start.lerp(end,(index+1)/count)
            bone.parent=eb[previous];bone.use_connect=index>0;bone.use_deform=True
            rows.append({'bone':bone.name,'parent':previous,'restHead':list(bone.head),'restTail':list(bone.tail),
                         'length':bone.length,'stiffness':stiffness*(1-.18*index),'damping':damping,'radius':radius})
            previous=bone.name
        chains.append({'id':name,'kind':kind,'anchor':parent,'bones':rows})
    start_z=hips.z-.04;end_z=max(.15,knee-.10)
    for label,delta in [('front',Vector((0,-.12,0))),('back',Vector((0,.12,0))),('left',Vector((.18,0,0))),('right',Vector((-.18,0,0)))]:
        start=Vector((hips.x,hips.y,start_z))+delta;end=Vector((start.x,start.y,end_z))
        chain('cloth_'+label,'robe','mixamorigHips',start,end,3,65,11,.025)
    for side,suffix in [('Left','L'),('Right','R')]:
        f=frames[side+'Arm'];start=f['head'].lerp(f['tail'],.65)+Vector((0,0,-.025))
        chain('sleeve_'+suffix,'sleeve','mixamorig'+side+'Arm',start,start+Vector((0,0,-.16)),2,80,12,.02)
        for source,kind in [(side+'ForeArm','forearm'),(side+'UpLeg','thigh')]:
            f=frames[source];bone=eb.new('twist_'+kind+'_'+suffix);bone.matrix=f['matrix'];bone.length=(f['tail']-f['head']).length*.5
            bone.head=f['head'].lerp(f['tail'],.25);bone.tail=f['head'].lerp(f['tail'],.75);bone.parent=eb['mixamorig'+source];bone.use_deform=True
            twists.append({'bone':bone.name,'source':'mixamorig'+source,'axis':[0,1,0],
                           'parentTwistRetained':.5,'localCounterTwistFraction':-.5,'restHead':list(bone.head),'restTail':list(bone.tail)})
    start=frames['Head']['head']+Vector((0,.075,.19));end=start+Vector((0,.04,-.36))
    chain('hair_back','hair','mixamorigHead',start,end,3,45,9,.018)
    bpy.ops.object.mode_set(mode='OBJECT')
    colliders=[]
    for side in ['Left','Right']:
        for a,b,r in [('UpLeg','Leg',.075),('Leg','Foot',.055)]:
            colliders.append({'id':side+a,'from':'mixamorig'+side+a,'to':'mixamorig'+side+b,'radius':r})
    return {'version':1,'space':'character-local-metres','chains':chains,'twistBones':twists,'colliders':colliders,
            'mainPoseSource':'offline baked own-character Mixamo clips; authored rest differences calibrated offline when required','runtimeRetargeting':False,
            'authoredOffsets':True,'maxInfluences':4,
            'notes':['These are explicit offline-authored guide chains. A chain only affects vertices assigned to it by the character weight build.',
                     'Twist children inherit the parent full twist; the baked countertwist retains one half instead of adding another half.']}


def create_rig(reference):
    """Generate fitted authoring controls and a supplied-rest export rig."""
    if reference.type!='ARMATURE':raise TypeError('reference must be the authored bind-rest armature')
    bpy.ops.preferences.addon_enable(module='rigify')
    from rigify.metarigs.Basic import basic_human
    frames=_frames(reference);mapping=_main_mapping(frames)
    data=bpy.data.armatures.new('Qiaofeng_Rigify_Metarig');meta=bpy.data.objects.new('Qiaofeng_Rigify_Metarig',data);bpy.context.collection.objects.link(meta)
    _select(meta);basic_human.create(meta);_fit_meta(meta,frames,mapping)
    _select(meta);result=bpy.ops.pose.rigify_generate()
    if result!={'FINISHED'}:raise RuntimeError('Rigify generation failed: '+str(result))
    control=bpy.context.object
    if control==meta:control=meta.data.rigify_target_rig
    if not control or control.type!='ARMATURE':raise RuntimeError('Rigify did not produce a control armature')
    control.name='Qiaofeng_Rigify_Controls'
    generated={bone.name:bone for bone in control.data.bones if bone.use_deform and bone.name.startswith('DEF-')}
    missing={source:'DEF-'+name for source,name in mapping.items()if 'DEF-'+name not in generated}
    if missing:raise RuntimeError('Rigify DEF mapping incomplete: '+str(missing))
    exportdata=bpy.data.armatures.new('Qiaofeng_Game_Deform');deform=bpy.data.objects.new('Qiaofeng_Game_Deform',exportdata);bpy.context.collection.objects.link(deform)
    _select(deform);bpy.ops.object.mode_set(mode='EDIT');rows=[]
    for source,meta_name in mapping.items():
        generated_name='DEF-'+meta_name;gen=generated[generated_name];native=frames[source]
        gbmat=control.matrix_world@gen.matrix_local;gh=control.matrix_world@gen.head_local;gt=control.matrix_world@gen.tail_local
        bone=exportdata.edit_bones.new('mixamorig'+source)
        # First initialize from the actual generated DEF bone. Then restore
        # exact authored main rest frames; offline animation baking handles
        # any A/T calibration, and leaves no conversion for the browser.
        bone.matrix=Matrix.LocRotScale(gh,gbmat.to_quaternion(),Vector((1,1,1)));bone.length=(gt-gh).length
        _set_frame(bone,native);bone.use_deform=True;bone.use_connect=False
        rows.append({'exportBone':bone.name,'metarigBone':meta_name,'generatedDEF':generated_name,
                     'generatedHead':list(gh),'generatedTail':list(gt),'canonicalHead':list(native['head']),'canonicalTail':list(native['tail']),
                     'headCanonicalizationMetres':(gh-native['head']).length,'tailCanonicalizationMetres':(gt-native['tail']).length,
                     'restOrientationSource':'explicit authored reference bind; restored after real Rigify DEF generation',
                     'restLengthSource':'explicit authored reference bind; not Rigify segmented length'})
    for source in mapping:
        parent=frames[source]['parent'];exportdata.edit_bones['mixamorig'+source].parent=exportdata.edit_bones.get('mixamorig'+parent)if parent else None
    bpy.ops.object.mode_set(mode='OBJECT');secondary=_secondary(deform,frames)
    for pb in deform.pose.bones:pb.rotation_mode='QUATERNION'
    bpy.context.view_layer.update()
    maxrest=0.0
    for source in mapping:
        actual=deform.matrix_world@deform.data.bones['mixamorig'+source].matrix_local;expected=frames[source]['matrix']
        maxrest=max(maxrest,max(abs(actual[r][c]-expected[r][c])for r in range(4)for c in range(4)))
    # EditBone roll reconstruction and float32 GLB import can differ by a
    # few 1e-5 matrix components, especially on tiny angled finger terminals.
    # Report the measured error; this bound is about .003 degrees of rotation.
    if maxrest>5e-5:raise RuntimeError('Canonical rest was not preserved: '+str(maxrest))
    report={'blender':bpy.app.version_string,'rigifyEnabled':True,'officialMetarig':'rigify.metarigs.Basic.basic_human',
            'actualGenerationOperator':'bpy.ops.pose.rigify_generate','generatedControlBoneCount':len(control.data.bones),
            'generatedDEFCount':len(generated),'nativeMainBones':len(mapping),'exportDeformBones':len(deform.data.bones),
            'limbSegments':1,'runtimeRetargeting':False,'maxCanonicalRestMatrixError':maxrest,'canonicalRestMatrixTolerance':5e-5,'mapping':rows,
            'referenceArmature':reference.name,'referenceSource':reference.get('rest_source','explicit supplied reference; caller must record provenance'),
            'method':'real fitted Rigify controls/DEF -> explicit Mixamo-named export rig preserving supplied authored bind rest',
            'limits':['The export rest is deliberately restored from the supplied reference. Bone-name compatibility does not imply A/T bind equality; source T motions on an A bind require explicit offline virtual-T calibration.',
                      'Automatic heat weights and actual deformed mesh quality are separate build/QA stages; this function does not certify them.']}
    # Authoring rigs remain in the .blend, but cannot leak into selected export.
    meta.hide_render=True;control.hide_render=True;meta.hide_set(True);control.hide_set(True)
    _select(deform)
    return deform,meta,control,secondary,report


def twist_bake_callback(secondary):
    """Explicit half-twist distribution for the authored child helper bones.

    Pass this as after_pose to bake_actions.bake_manifest. The helper already
    inherits its parent transform, so a *negative* local half twist retains
    one half of the parent's axial twist. Main bones are never modified.
    """
    rows=secondary['twistBones']
    def apply(target,context):
        for row in rows:
            q=target.pose.bones[row['source']].rotation_quaternion.normalized()
            twist=Quaternion((q.w,0.0,q.y,0.0))
            if twist.magnitude<1e-8:twist=Quaternion()
            else:twist.normalize()
            if twist.w<0:twist.negate()
            angle=2*math.atan2(twist.y,twist.w)
            helper=target.pose.bones[row['bone']];helper.rotation_mode='QUATERNION'
            helper.rotation_quaternion=Quaternion(Vector(row['axis']),angle*row['localCounterTwistFraction'])
    return apply

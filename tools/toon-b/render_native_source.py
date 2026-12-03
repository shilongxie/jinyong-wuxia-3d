"""One original FBX frame with untouched material, mesh, rig and animation.

Inspection only: no source normalization, motion edits, outline or cel shader.
"""
import argparse
import bpy
import hashlib
import importlib.util
import json
import math
from pathlib import Path
import sys
from mathutils import Vector


def main():
    p=argparse.ArgumentParser();p.add_argument('input');p.add_argument('output');p.add_argument('--frame',type=float,required=True)
    p.add_argument('--view',choices=('side','front'),default='side');p.add_argument('--prepared')
    args=p.parse_args(sys.argv[sys.argv.index('--')+1:])
    source=Path(args.input).resolve();out=Path(args.output).resolve();out.parent.mkdir(parents=True,exist_ok=True)
    before=hashlib.sha256(source.read_bytes()).hexdigest()
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.fbx(filepath=str(source), automatic_bone_orientation=False)
    rig,=(o for o in bpy.context.scene.objects if o.type=='ARMATURE')
    scene=bpy.context.scene
    scene.frame_set(math.floor(args.frame),subframe=args.frame%1);bpy.context.view_layer.update()
    raw_positions={b.name:rig.matrix_world@b.head for b in rig.pose.bones}
    raw_basis={b.name:b.matrix_basis.copy() for b in rig.pose.bones}
    report={'source':str(source),'sourceSHA256':before,'sourceFrame':args.frame,'sourceAction':rig.animation_data.action.name,
            'inspectionOnly':True,'sourceNormalized':False,'sourceMaterialChanged':False,'nativeAnimationChanged':False,
            'view':args.view,'rigMatrix':[list(r) for r in rig.matrix_world]}
    scene.render.engine='BLENDER_EEVEE_NEXT';scene.eevee.taa_render_samples=16
    scene.render.threads_mode='FIXED';scene.render.threads=2
    scene.render.resolution_x=scene.render.resolution_y=768;scene.render.resolution_percentage=100
    scene.render.film_transparent=True;scene.render.image_settings.file_format='PNG';scene.render.image_settings.color_mode='RGBA'
    scene.view_settings.view_transform='Standard';scene.view_settings.look='Medium High Contrast'
    scene.world=bpy.data.worlds.new('SourceOnlyQA');scene.world.use_nodes=True;scene.world.node_tree.nodes['Background'].inputs['Strength'].default_value=.35
    light=bpy.data.objects.new('SourceQAKey',bpy.data.lights.new('SourceQAKey','SUN'));scene.collection.objects.link(light)
    light.data.energy=2.;light.rotation_euler=Vector((-.6,-.8,-1.4)).to_track_quat('-Z','Y').to_euler()
    camera=bpy.data.objects.new('SourceQACamera',bpy.data.cameras.new('SourceQACamera'));scene.collection.objects.link(camera);scene.camera=camera
    camera.data.type='ORTHO';camera.data.ortho_scale=2.5;target=Vector((0,0,1.0))
    camera.location=target+Vector((-6,0,0) if args.view=='side' else (0,-6,0));camera.rotation_euler=(target-camera.location).to_track_quat('-Z','Y').to_euler()
    scene.render.filepath=str(out);bpy.ops.render.render(write_still=True)
    if args.prepared:
        bpy.ops.wm.open_mainfile(filepath=str(Path(args.prepared).resolve()))
        scene=bpy.context.scene;inputs=json.loads(scene['toon_report']);rig=bpy.data.objects[scene['toon_rig']];root=bpy.data.objects[scene['toon_root']]
        path=Path(__file__).resolve().parent/'render_frames.py';modspec=importlib.util.spec_from_file_location('source_qa_renderer',path);module=importlib.util.module_from_spec(modspec);modspec.loader.exec_module(module)
        module.use_native_action(rig,bpy.data.actions['high_kick'],inputs['clips']['high_kick'])
        scene.frame_set(math.floor(args.frame),subframe=args.frame%1);bpy.context.view_layer.update()
        pos_error=max(((rig.matrix_world@rig.pose.bones[n].head) - (p*root.scale.x+root.location)).length for n,p in raw_positions.items())
        basis_error=max(abs(v-w) for n,m in raw_basis.items() for row_a,row_b in zip(m,rig.pose.bones[n].matrix_basis) for v,w in zip(row_a,row_b))
        report['preparedComparison']={'maxBoneHeadWorldDifferenceAfterDocumentedUniformScaleAndRootOffset':pos_error,'maxNativeMatrixBasisDifference':basis_error,
                                      'nativeSourcePreserved':pos_error<1e-5 and basis_error<1e-5}
    report['sourceSHA256Unchanged']=before==hashlib.sha256(source.read_bytes()).hexdigest()
    out.with_suffix('.json').write_text(json.dumps(report,indent=2)+'\n')
    print('NATIVE_SOURCE_FRAME',json.dumps(report),flush=True)


if __name__=='__main__':
    main()

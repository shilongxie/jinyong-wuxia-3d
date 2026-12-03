"""Source-preserving static LOD for a new multi-million-triangle Tripo asset.

blender -b -t 3 --python prepare_lod.py -- raw.glb lod.glb --target 70000
Only a derived GLB/PNG set is written. Never overwrites the source.
"""
import argparse, bpy, hashlib, json, pathlib, sys
import numpy as np
from mathutils import Vector


def tri(obj):
    return sum(len(p.vertices) - 2 for p in obj.data.polygons)


def main():
    p = argparse.ArgumentParser()
    p.add_argument('input')
    p.add_argument('output')
    p.add_argument('--target', type=int, default=70000)
    p.add_argument('--head-threshold', type=float, default=.78)
    p.add_argument('--head-factor', type=float, default=.5)
    p.add_argument('--head-weight', type=float, default=.2)
    p.add_argument('--texture-size', type=int, default=2048)
    args = p.parse_args(sys.argv[sys.argv.index('--') + 1:])
    src, out = pathlib.Path(args.input).resolve(), pathlib.Path(args.output).resolve()
    assert src != out
    out.parent.mkdir(parents=True, exist_ok=True)
    digest = hashlib.sha256(src.read_bytes()).hexdigest()
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=str(src))
    meshes = [o for o in bpy.context.scene.objects if o.type == 'MESH']
    assert meshes and not any(o.type == 'ARMATURE' for o in bpy.context.scene.objects), 'Static new GLB only'
    points = [o.matrix_world @ Vector(c) for o in meshes for c in o.bound_box]
    lo, hi = min(p.z for p in points), max(p.z for p in points)
    report = {'source': str(src), 'sourceSHA256': digest, 'targetTriangles': args.target,
              'beforeTriangles': sum(tri(o) for o in meshes), 'headThresholdFraction': args.head_threshold,
              'headFactor': args.head_factor, 'headWeight': args.head_weight, 'densityProtectionOnly': True, 'meshes': [], 'textures': []}
    total = report['beforeTriangles']
    for obj in meshes:
        count = tri(obj)
        budget = min(count, max(100, round(args.target * count / total)))
        row = {'name': obj.name, 'beforeTriangles': count, 'budget': budget}
        if count > budget:
            xyz = np.empty(len(obj.data.vertices) * 3, dtype=np.float32)
            obj.data.vertices.foreach_get('co', xyz)
            xyz = xyz.reshape((-1, 3))
            matrix = np.asarray(obj.matrix_world, dtype=np.float64)
            z = xyz @ matrix[2, :3] + matrix[2, 3]
            protect = np.flatnonzero(z >= lo + (hi - lo) * args.head_threshold)
            group = obj.vertex_groups.new(name='Reviewed_head_density')
            group_name = group.name
            # Blender decimates high weights more unless inverted. This direction
            # was verified with a two-hemisphere mesh before use on source assets.
            # Soft weights avoid pinning millions of original head vertices.
            group.add(protect.tolist(), args.head_weight, 'REPLACE')
            modifier = obj.modifiers.new('70k derived LOD', 'DECIMATE')
            modifier.decimate_type = 'COLLAPSE'
            modifier.ratio = budget / count
            modifier.vertex_group = group_name
            modifier.invert_vertex_group = True
            modifier.vertex_group_factor = args.head_factor
            modifier.use_collapse_triangulate = True
            bpy.context.view_layer.objects.active = obj
            bpy.ops.object.modifier_apply(modifier=modifier.name)
            remaining = obj.vertex_groups.get(group_name)
            if remaining:
                obj.vertex_groups.remove(remaining)
            row['headVerticesProtectedBefore'] = len(protect)
            del xyz, z, protect
        row['afterTriangles'] = tri(obj)
        report['meshes'].append(row)
        print('TOON_LOD_MESH', json.dumps(row), flush=True)
    texture_dir = out.parent / (out.stem + '-textures')
    texture_dir.mkdir(exist_ok=True)
    for index, image in enumerate(bpy.data.images):
        if image.name in {'Render Result', 'Viewer Node'}:
            continue
        w, h = image.size
        if not w or not h:
            continue
        factor = min(1.0, args.texture_size / max(w, h))
        if factor < 1:
            image.scale(max(1, round(w * factor)), max(1, round(h * factor)))
        if image.packed_file:
            image.unpack(method='REMOVE')
        image.filepath_raw = str(texture_dir / ('texture-%02d.png' % index))
        image.file_format = 'PNG'
        image.save()
        image.pack()
        report['textures'].append({'name': image.name, 'before': [w, h], 'after': list(image.size)})
    bpy.ops.object.select_all(action='SELECT')
    bpy.ops.export_scene.gltf(filepath=str(out), export_format='GLB', use_selection=True,
                             export_animations=False, export_materials='EXPORT')
    report['afterTriangles'] = sum(tri(o) for o in meshes)
    report['bytes'] = out.stat().st_size
    report['sourceUnchanged'] = digest == hashlib.sha256(src.read_bytes()).hexdigest()
    report['status'] = 'lod_needs_face_and_component_review'
    out.with_suffix('.lod.json').write_text(json.dumps(report, ensure_ascii=False, indent=2))
    print('TOON_LOD_WRITTEN', json.dumps(report, ensure_ascii=False), flush=True)


if __name__ == '__main__':
    main()

"""Read-only connected-component audit of a reduced static GLB. No deletion."""
import bpy, hashlib, json, pathlib, sys
import numpy as np
from mathutils import Vector


def main():
    src, out = map(pathlib.Path, sys.argv[sys.argv.index('--') + 1:][:2])
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=str(src.resolve()))
    objects = [o for o in bpy.context.scene.objects if o.type == 'MESH']
    assert sum(len(p.vertices) - 2 for o in objects for p in o.data.polygons) <= 200000, 'Audit a derived low LOD, not the multi-million raw model'
    all_bounds = [o.matrix_world @ Vector(c) for o in objects for c in o.bound_box]
    model_height = max(p.z for p in all_bounds) - min(p.z for p in all_bounds)
    scale = 1.75 / max(1e-8, model_height)
    report = {'source': str(src), 'sourceSHA256': hashlib.sha256(src.read_bytes()).hexdigest(),
              'status': 'read_only_component_candidates',
              'connectivity': 'edges plus coincident-position links across UV/normal seams; no geometry mutation',
              'coincidentToleranceAt1p75m': .00001, 'meshes': []}
    for obj in objects:
        mesh = obj.data
        parent = list(range(len(mesh.vertices)))
        def find(x):
            while parent[x] != x:
                parent[x] = parent[parent[x]]
                x = parent[x]
            return x
        for edge in mesh.edges:
            a, b = map(find, edge.vertices)
            if a != b:
                parent[b] = a
        coincident, linked = {}, 0
        tolerance = .00001 / scale
        for vertex in mesh.vertices:
            position = obj.matrix_world @ vertex.co
            key = tuple(round(v / tolerance) for v in position)
            if key in coincident:
                a, b = find(vertex.index), find(coincident[key])
                if a != b:
                    parent[b] = a
                    linked += 1
            else:
                coincident[key] = vertex.index
        components = {}
        for vertex in mesh.vertices:
            root = find(vertex.index)
            row = components.setdefault(root, {'seedVertex': root, 'vertexCount': 0,
                                                'triangles': 0, 'min': [1e20] * 3, 'max': [-1e20] * 3, '_points': []})
            p = obj.matrix_world @ vertex.co
            row['vertexCount'] += 1
            row['_points'].append(tuple(p))
            for k in range(3):
                row['min'][k], row['max'][k] = min(row['min'][k], p[k]), max(row['max'][k], p[k])
        for polygon in mesh.polygons:
            components[find(polygon.vertices[0])]['triangles'] += len(polygon.vertices) - 2
        rows = list(components.values())
        for row in rows:
            row['size'] = [row['max'][k] - row['min'][k] for k in range(3)]
            row['sizeAt1p75m'] = [s * scale for s in row['size']]
            points = np.asarray(row.pop('_points'), dtype=np.float64)
            thickness = float(2 * np.sqrt(max(0, np.linalg.eigvalsh(np.cov(points.T))[0]))) if len(points) >= 4 else 0.0
            row['pcaThicknessAt1p75m'] = thickness * scale
            row['thinCandidate'] = min(min(row['sizeAt1p75m']), thickness * scale) < .015 and max(row['sizeAt1p75m']) > .10
            row['deletionApproved'] = False
        report['meshes'].append({'name': obj.name, 'coincidentLinks': linked, 'materials': [m.name if m else None for m in mesh.materials],
                                  'components': sorted(rows, key=lambda x: -x['triangles'])})
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(report, ensure_ascii=False, indent=2))
    print('TOON_COMPONENT_AUDIT', json.dumps({'meshes': len(report['meshes']), 'components': sum(len(m['components']) for m in report['meshes'])}), flush=True)


if __name__ == '__main__':
    main()

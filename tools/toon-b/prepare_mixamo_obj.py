"""Static OBJ upload with physical Y-up/+Z-front coordinates, no axis metadata.

Input is an already reviewed Z-up/-Y-front Blender-importable GLB. The source
is never changed. Exact rigid axis conversion is (x,y,z)->(x,z,-y).
"""
import argparse
import bpy
import hashlib
import json
from pathlib import Path
import sys
import zipfile
from mathutils import Matrix, Vector
from mathutils.kdtree import KDTree


def digest(path):
    return hashlib.sha256(Path(path).read_bytes()).hexdigest()


def main():
    p=argparse.ArgumentParser();p.add_argument('input');p.add_argument('output');p.add_argument('--id',required=True)
    args=p.parse_args(sys.argv[sys.argv.index('--')+1:])
    src=Path(args.input).resolve();out=Path(args.output).resolve();out.mkdir(parents=True,exist_ok=True)
    original=digest(src)
    bpy.ops.wm.read_factory_settings(use_empty=True);bpy.ops.import_scene.gltf(filepath=str(src))
    assert not any(o.type=='ARMATURE' for o in bpy.context.scene.objects), 'Static source only'
    objects=[o for o in bpy.context.scene.objects if o.type=='MESH']
    assert objects
    source_points=[o.matrix_world@v.co for o in objects for v in o.data.vertices]
    lo=Vector(tuple(min(v[i] for v in source_points) for i in range(3)));hi=Vector(tuple(max(v[i] for v in source_points) for i in range(3)))
    scale=1.75/(hi.z-lo.z);center=Vector(((hi.x+lo.x)/2,(hi.y+lo.y)/2,lo.z))
    normalize=Matrix.Scale(scale,4)@Matrix.Translation(-center)
    physical=Matrix(((1,0,0,0),(0,0,1,0),(0,-1,0,0),(0,0,0,1)))
    expected=[normalize@v for v in source_points]
    mtl_name=args.id+'_yup.mtl';obj_path=out/(args.id+'_yup.obj');mtl_path=out/mtl_name
    obj_lines=['# Physical coordinates: Y up, +Z face/toes front; no FBX axis metadata.', 'mtllib '+mtl_name]
    mtl_lines=[];materials={};textures=[]
    for obj in objects:
        for mat in obj.data.materials:
            if not mat or mat.name in materials:continue
            index=len(materials);name='material_'+str(index);materials[mat.name]=name
            bs=next((n for n in mat.node_tree.nodes if n.type=='BSDF_PRINCIPLED'),None)
            assert bs and bs.inputs['Base Color'].is_linked, 'Expected textured base color'
            texture_node=bs.inputs['Base Color'].links[0].from_node
            assert texture_node.type=='TEX_IMAGE' and texture_node.image, 'Direct basecolor image required'
            image=texture_node.image;assert max(image.size)<=2048 and min(image.size)>0
            image_path=out/('basecolor_'+str(index)+'.png')
            if image.packed_file:
                payload=bytes(image.packed_file.data)
                assert payload.startswith(b'\x89PNG\r\n\x1a\n'), 'Packed texture must already be PNG'
                image_path.write_bytes(payload)
            else:
                image.filepath_raw=str(image_path);image.file_format='PNG';image.save()
            textures.append({'file':image_path.name,'size':list(image.size),'sha256':digest(image_path)})
            mtl_lines.extend(['newmtl '+name,'Ka 0.2 0.2 0.2','Kd 1 1 1','Ks 0 0 0','Ns 10','d 1','illum 2','map_Kd '+image_path.name,''])
    voff=toff=noff=0;written=[];triangles=0
    for index,obj in enumerate(objects):
        mesh=obj.data;uv=mesh.uv_layers.active;assert uv,'UVs required'
        transform=physical@normalize@obj.matrix_world;normal_matrix=transform.to_3x3().inverted().transposed()
        obj_lines.append('o '+args.id+'_'+str(index))
        for vertex in mesh.vertices:
            v=transform@vertex.co;written.append(v);obj_lines.append('v %.9f %.9f %.9f'%tuple(v))
        for corner in uv.data:obj_lines.append('vt %.9f %.9f'%tuple(corner.uv))
        for corner in mesh.corner_normals:
            n=(normal_matrix@corner.vector).normalized();obj_lines.append('vn %.9f %.9f %.9f'%tuple(n))
        obj_lines.append('s 1');last_material=None
        for polygon in mesh.polygons:
            material=materials[mesh.materials[polygon.material_index].name]
            if material!=last_material:obj_lines.append('usemtl '+material);last_material=material
            indices=[]
            for li in polygon.loop_indices:
                indices.append('%d/%d/%d'%(voff+mesh.loops[li].vertex_index+1,toff+li+1,noff+li+1))
            obj_lines.append('f '+' '.join(indices));triangles+=len(indices)-2
        voff+=len(mesh.vertices);toff+=len(mesh.loops);noff+=len(mesh.loops)
    obj_path.write_text('\n'.join(obj_lines)+'\n');mtl_path.write_text('\n'.join(mtl_lines))
    zip_path=out/(args.id+'_yup_mixamo.zip')
    with zipfile.ZipFile(zip_path,'w',zipfile.ZIP_DEFLATED,compresslevel=6) as z:
        for file in [obj_path,mtl_path]+[out/t['file'] for t in textures]:z.write(file,file.name)
    physical_bounds={'min':[min(v[i] for v in written) for i in range(3)],'max':[max(v[i] for v in written) for i in range(3)]}
    bpy.ops.wm.read_factory_settings(use_empty=True)
    # Read raw OBJ axes without an importer forward convention, verify the
    # actual physical vertex coordinates, then invert our documented map only
    # for the local Z-up review. The uploaded OBJ stays physically Y-up/+Z-front.
    bpy.ops.wm.obj_import(filepath=str(obj_path),forward_axis='Y',up_axis='Z')
    loaded=[o for o in bpy.context.scene.objects if o.type=='MESH']
    actual=[o.matrix_world@v.co for o in loaded for v in o.data.vertices]
    tree=KDTree(len(actual))
    for i,v in enumerate(actual):tree.insert(v,i)
    tree.balance();physical_error=max(tree.find(v)[2] for v in written)
    assert physical_error<5e-6, 'Raw physical OBJ roundtrip mismatch: '+str(physical_error)
    for obj in loaded:obj.matrix_world=physical.inverted()@obj.matrix_world
    bpy.context.view_layer.update()
    actual=[o.matrix_world@v.co for o in loaded for v in o.data.vertices]
    tree=KDTree(len(actual))
    for i,v in enumerate(actual):tree.insert(v,i)
    tree.balance();error=max(tree.find(v)[2] for v in expected)
    assert error<5e-6, 'OBJ coordinate roundtrip mismatch: '+str(error)
    roundtrip=out/(args.id+'_roundtrip.glb')
    bpy.ops.export_scene.gltf(filepath=str(roundtrip),export_format='GLB',export_animations=False,export_skins=False)
    report={'id':args.id,'source':str(src),'sourceSHA256':original,'sourceUnchanged':digest(src)==original,
            'output':str(zip_path),'bytes':zip_path.stat().st_size,'sha256':digest(zip_path),
            'vertices':len(written),'triangles':triangles,'skin':False,'armature':False,'animation':False,
            'coordinates':{'up':'+Y','front':'+Z','height':1.75,'soleY':physical_bounds['min'][1],
                           'vertexMap':'physical(x,y,z) = BlenderNormalized(x,z,-y)','physicalBounds':physical_bounds,
                           'frontSourceEvidence':'Reviewed cleaned model face and toes toward Blender -Y; rigid conversion maps that direction to file +Z.'},
            'textures':textures,'roundtrip':{'file':str(roundtrip),'rawImportForward':'Y','rawImportUp':'Z',
                                           'rawPhysicalVertexDistanceMeters':physical_error,'reviewConversion':'Inverse of documented physical vertex map',
                                           'maximumVertexDistanceMeters':error,
                                           'visualReviewRequired':True},
            'status':'static_upload_candidate_not_rigged'}
    (out/'candidate.json').write_text(json.dumps(report,indent=2)+'\n')
    print('MIXAMO_OBJ_CANDIDATE',json.dumps(report),flush=True)


if __name__=='__main__':
    main()

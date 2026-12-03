"""Local seam cleanup on derived clothing only; source UVs are retained.

Duplicate boundary points are welded within 1.5 mm. Only small interior holes
are filled; open hems, side seams and the authored front opening stay open.
"""
import bmesh
from mathutils import Vector, geometry
from mathutils.bvhtree import BVHTree
from mathutils.kdtree import KDTree


def clean_cloth_panel(obj,tolerance=.0015):
    mesh=obj.data;before_vertices=len(mesh.vertices);before_faces=len(mesh.polygons)
    positions=[v.co.copy() for v in mesh.vertices]
    polygons=[list(p.vertices) for p in mesh.polygons]
    source_uv={layer.name:[[Vector((layer.data[i].uv.x,layer.data[i].uv.y,0)) for i in p.loop_indices] for p in mesh.polygons] for layer in mesh.uv_layers}
    source_material=[p.material_index for p in mesh.polygons]
    source_tree=BVHTree.FromPolygons(positions,polygons,all_triangles=False)
    bm=bmesh.new();bm.from_mesh(mesh)
    boundary=[v for v in bm.verts if v.is_boundary]
    bmesh.ops.remove_doubles(bm,verts=boundary,dist=tolerance)
    bmesh.ops.dissolve_degenerate(bm,dist=.00010,edges=list(bm.edges))
    # Clear zero-face wires/points only inside this clothing copy, after welding.
    loose=[v for v in bm.verts if not v.link_faces]
    if loose:bmesh.ops.delete(bm,geom=loose,context='VERTS')
    edges=[e for e in bm.edges if e.is_boundary];remaining=set(edges);holes=[]
    while remaining:
        seed=remaining.pop();group={seed};stack=[seed]
        while stack:
            for vertex in stack.pop().verts:
                for edge in vertex.link_edges:
                    if edge in remaining:remaining.remove(edge);group.add(edge);stack.append(edge)
        verts={v for e in group for v in e.verts}
        if not 3<=len(group)<=24 or any(sum(e in group for e in v.link_edges)!=2 for v in verts):continue
        size=max(max(v.co[k] for v in verts)-min(v.co[k] for v in verts) for k in range(3))
        perimeter=sum(e.calc_length() for e in group)
        if size>.035 or perimeter>.15:continue
        center=sum((v.co for v in verts),Vector())/len(verts)
        nearest=source_tree.find_nearest(center)
        # A tiny scan island also has a closed outer boundary. Its centroid
        # already lies on an existing source face, so it is not an interior hole.
        if nearest[0] is None or nearest[3]<.0004:continue
        holes.append(group)
    filled=0;face_id=bm.faces.layers.int.get('nativeFaceId')
    for group in holes:
        result=bmesh.ops.holes_fill(bm,edges=list(group),sides=24)
        for face in result.get('faces',[]):
            filled+=1;face.smooth=True
            if face_id is not None:face[face_id]=-1
            for loop in face.loops:
                point,normal,index,distance=source_tree.find_nearest(loop.vert.co)
                if index is None:continue
                face.material_index=source_material[index]
                indices=polygons[index]
                for name,uvs in source_uv.items():
                    layer=bm.loops.layers.uv.get(name)
                    if layer is None:continue
                    a,b,c=[positions[i] for i in indices[:3]]
                    uv=geometry.barycentric_transform(point,a,b,c,*uvs[index][:3]);loop[layer].uv=uv.xy
    bm.normal_update();bm.to_mesh(mesh);bm.free();mesh.update()
    after=[v.co.copy() for v in mesh.vertices];tree=KDTree(len(after))
    for i,co in enumerate(after):tree.insert(co,i)
    tree.balance();max_shift=max(tree.find(co)[2] for co in positions)
    return {'scope':obj.name,'boundaryWeldToleranceMetres':tolerance,'verticesBefore':before_vertices,'verticesAfter':len(mesh.vertices),
            'facesBefore':before_faces,'facesAfter':len(mesh.polygons),'smallInteriorHolesFilled':filled,
            'sourceUVTransferredForNewFaces':True,'newFacesNativeId':-1,'maximumOriginalPointDistanceToCleanedSurfaceVertexMetres':max_shift,
            'hemAndFrontOpeningIntentionallyLeftOpen':True}

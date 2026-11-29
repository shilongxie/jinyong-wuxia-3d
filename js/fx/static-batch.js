/* Batch the existing static scenery by material, without replacing the scene. */
WX.batchScenery = function(scene) {
  scene.updateMatrixWorld(true); const groups = new Map();
  scene.traverse(o => {
    if(!o.isMesh || o.isInstancedMesh || o.isSkinnedMesh || Array.isArray(o.material) || !o.material.isMeshStandardMaterial || o.material.transparent)return;
    const key=o.material.uuid+':'+o.castShadow+':'+o.receiveShadow+':'+Object.keys(o.geometry.attributes).sort().join(',');
    if(!groups.has(key))groups.set(key,[]); groups.get(key).push(o);
  });
  const sources=new Set();
  for(const meshes of groups.values()) {
    if(meshes.length<2)continue;
    const geometries=meshes.map(o=>{const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();g.applyMatrix4(o.matrixWorld);return g;});
    const geometry=THREE.mergeGeometries(geometries);geometries.forEach(g=>g.dispose());if(!geometry)continue;
    const first=meshes[0], batch=new THREE.Mesh(geometry,first.material);
    batch.castShadow=first.castShadow;batch.receiveShadow=first.receiveShadow;
    batch.name='static scenery batch';scene.add(batch);
    meshes.forEach(o=>{sources.add(o.geometry);o.removeFromParent();});
  }
  // Source geometries can be shared by instanced weather; retain those still in use.
  scene.traverse(o=>{if(o.geometry)sources.delete(o.geometry);});sources.forEach(g=>g.dispose());
};

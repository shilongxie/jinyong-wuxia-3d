/* v3: scenery uses licensed scanned GLBs. No primitive buildings or trees. */
(function(){
WX.placeScans=function(group,scans,id){
 const specs=id==='huashan'?[
  ['rock_moss_set_01',-8,-5,2.2,0],['rock_moss_set_01',8,-6,1.8,2.1],['rock_moss_set_01',-7,7,1.5,.7],['rock_moss_set_01',9,5,1.8,3.3],['dead_tree_trunk',-10,1,2.4,1.5]
 ]:[['rock_moss_set_01',-8,-7,1.7,0],['rock_moss_set_01',9,-6,1.3,2],['rock_moss_set_01',-9,6,1.5,1],['dead_tree_trunk',9,7,2.2,.7]];
 for(const [key,x,z,size,yaw] of specs){if(!scans[key])continue;const root=scans[key].clone(true);root.visible=true;const box=new THREE.Box3().setFromObject(root),extent=box.getSize(new THREE.Vector3()),s=size/Math.max(extent.x,extent.z);const holder=new THREE.Group();holder.name='scan:'+key;holder.add(root);root.position.sub(box.getCenter(new THREE.Vector3()));root.position.y+=extent.y/2;holder.scale.setScalar(s);holder.rotation.y=yaw;holder.position.set(x,0,z);holder.traverse(o=>{if(o.isMesh){o.castShadow=false;o.receiveShadow=true;for(const m of [].concat(o.material||[])){m.emissive?.set(0);m.emissiveIntensity=0;}}});group.add(holder);}
};
})();

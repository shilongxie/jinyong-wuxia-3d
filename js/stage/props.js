/* Original procedural scenery. Instanced batches stay outside the fighting circle. */
(function(){
WX.StageProps=function(type){
 const group=new THREE.Group(),batches=new Map(),o=new THREE.Object3D();
 const materials={stone:new THREE.MeshStandardMaterial({color:0x777b79,roughness:.95}),wood:new THREE.MeshStandardMaterial({color:0x672d24,roughness:.85}),roof:new THREE.MeshStandardMaterial({color:0x252e32,roughness:.8}),gold:new THREE.MeshStandardMaterial({color:0xaa8547,metalness:.5,roughness:.5}),pink:new THREE.MeshStandardMaterial({color:0xeaa7bb,roughness:1}),bark:new THREE.MeshStandardMaterial({color:0x574237,roughness:1}),red:new THREE.MeshStandardMaterial({color:0x8f1925,roughness:.8,side:THREE.DoubleSide}),rock:new THREE.MeshStandardMaterial({color:0x343c52,roughness:1})};
 if(type==='taohua'&&typeof document!=='undefined'){
  const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');let seed=71;const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
  for(let i=0;i<100;i++){const x=12+rnd()*104,y=12+rnd()*104;if(Math.hypot(x-64,y-64)>55)continue;g.fillStyle=['#ed8fa9','#ffd1dd','#f6b1c5'][i%3];for(let j=0;j<5;j++){const a=j*Math.PI*2/5;g.beginPath();g.ellipse(x+Math.cos(a)*3,y+Math.sin(a)*3,2.8,1.8,a,0,Math.PI*2);g.fill();}g.fillStyle='#dfbf70';g.fillRect(x-1,y-1,2,2);}
  const map=new THREE.CanvasTexture(c);map.colorSpace=THREE.SRGBColorSpace;materials.pink.map=map;materials.pink.alphaTest=.4;materials.pink.side=THREE.DoubleSide;
 }
 const geometries={box:new THREE.BoxGeometry(1,1,1),cylinder:new THREE.CylinderGeometry(.5,.6,1,8),crown:new THREE.IcosahedronGeometry(1,1),cone:new THREE.ConeGeometry(1,1,4),blossom:new THREE.PlaneGeometry(1,1)};
 function put(shape,material,x,y,z,sx,sy,sz,ry=0,rz=0){const key=shape+material;if(!batches.has(key))batches.set(key,{g:geometries[shape],m:materials[material],a:[]});o.position.set(x,y,z);o.rotation.set(0,ry,rz);o.scale.set(sx,sy,sz);o.updateMatrix();batches.get(key).a.push(o.matrix.clone());}
 function hall(x,z,s=1){put('box','stone',x,.3,z,10*s,.6,7*s);for(const dx of [-4,0,4])for(const dz of [-2.5,2.5])put('cylinder','wood',x+dx*s,2*s,z+dz*s,.35,4*s,.35);put('box','wood',x,3.8*s,z,9*s,.4,5*s);for(let j=0;j<3;j++)put('cone','roof',x,(4+j*.25)*s,z,(8-j*.6)*s,.8*s,(5.5-j*.4)*s,Math.PI/4);put('box','gold',x,3.25*s,z+2.6*s,2.2*s,.65*s,.15);}
 function lantern(x,z){put('cylinder','stone',x,.6,z,.7,1.2,.7);put('box','gold',x,1.4,z,.75,.6,.75);put('cone','roof',x,1.95,z,.9,.5,.9,Math.PI/4);}
 if(type==='shaolin'){
  hall(0,-22,1.6);hall(-22,3,1);hall(22,3,1);
  for(const x of [-14,14])for(const z of [-10,0,10])lantern(x,z);
  put('cylinder','gold',0,1,-15,2,1.2,2);for(const x of [-.7,.7])put('cylinder','gold',x,.4,-15,.2,.8,.2);
 }
 if(type==='xiangyang'){
  for(let i=-10;i<=10;i++){put('box','stone',i*2.5,2.4,-22,2.5,4.8,2);if(i%2===0)put('box','stone',i*2.5,5.4,-22,1.4,1.2,2);}
  hall(-21,-19,1.1);hall(21,-19,1.1);
  for(const x of [-17,17]){put('cylinder','wood',x,4,-13,.15,8,.15);put('box','red',x+1,6.3,-13,2,.0+2.6,.08);put('cone','gold',x,8.3,-13,.25,.6,.25);}
 }
 if(type==='heimuya'){
  for(let i=0;i<12;i++){const a=i*Math.PI/6,r=27+i%3;put('crown','rock',Math.cos(a)*r,0,Math.sin(a)*r,2.5,4+i%3,2,a,.1);}
  for(const x of [-14,14]){put('cylinder','roof',x,4,-13,.2,8,.2);put('box','red',x,5.3,-13,2.5,4,.08);lantern(x,10);}
 }
 if(type==='taohua'){
  for(let i=0;i<44;i++){const a=i*2.39996,r=15+(i%7)*1.6,x=Math.cos(a)*r,z=Math.sin(a)*r,h=3.5+(i%4)*.45;put('cylinder','bark',x,h/2,z,.35,h,.35);for(let j=0;j<24;j++){const q=j*2.39996,r=.4+(j%5)*.35,by=h+.2+(j%4)*.4;put('blossom','pink',x+Math.cos(q)*r,by,z+Math.sin(q)*r,1.8,1.5,1,q);if(j<4)put('cylinder','bark',x+Math.cos(q)*.5,h-.3,z+Math.sin(q)*.5,.1,1.6,.1,q,.55);}}
  for(const x of [-14,14])lantern(x,-7);
 }
 for(const {g,m,a} of batches.values()){const mesh=new THREE.InstancedMesh(g,m,a.length);a.forEach((matrix,i)=>mesh.setMatrixAt(i,matrix));mesh.receiveShadow=true;mesh.castShadow=type==='shaolin'||type==='xiangyang';group.add(mesh);}
 // Unused templates have no GPU allocations but dispose them for completeness.
 const usedG=new Set([...batches.values()].map(b=>b.g)),usedM=new Set([...batches.values()].map(b=>b.m));Object.values(geometries).forEach(g=>{if(!usedG.has(g))g.dispose();});Object.values(materials).forEach(m=>{if(!usedM.has(m))m.dispose();});
 return group;
};
})();

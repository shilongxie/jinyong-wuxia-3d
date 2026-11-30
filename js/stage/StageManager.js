/* Existing WX/Three global API. Only scenery is swapped; fighters/fx/lights survive. */
(function(){
function disposeGroup(group,extras=[]){
 const gs=new Set(),ms=new Set(),ts=new Set(extras);
 group.traverse(o=>{if(o.geometry)gs.add(o.geometry);for(const m of [].concat(o.material||[])){ms.add(m);for(const v of Object.values(m))if(v?.isTexture)ts.add(v);}});
 gs.forEach(g=>g.dispose());ms.forEach(m=>m.dispose());ts.forEach(t=>{t.dispose();t.image?.close?.();});group.clear();
}
// Fade close foreground props without alpha sorting or extra draw calls.
function foregroundFade(material){
 material.onBeforeCompile=shader=>{shader.fragmentShader=shader.fragmentShader.replace('#include <dithering_fragment>',`float foregroundVisibility=smoothstep(1.2,3.2,length(vViewPosition));if(foregroundVisibility<rand(gl_FragCoord.xy))discard;
#include <dithering_fragment>`);};return material;
}
class StageManager {
 constructor(renderer,scene,sun,lights,legacy){
  Object.assign(this,{renderer,scene,sun,lights,legacy});this.group=new THREE.Group();this.group.name='active-arena';scene.add(this.group);
  this.pmrem=new THREE.PMREMGenerator(renderer);this.pmrem.compileEquirectangularShader();this.cache=new Map();this.generation=0;this.current=null;this.requested='huashan';this.weather=null;
 }
 def(id){return WX.STAGES.find(d=>d.id===id)||WX.STAGES[0];}
 homeStageOf(id){return WX.STAGES.find(d=>d.home?.includes(id))?.id || (WX.G.sel[1]%2?'bamboo':'huashan');}
 preload(id){
  if(id==='legacy')return Promise.resolve({});
  if(this.cache.has(id))return this.cache.get(id);
  const d=this.def(id),files=['bg.jpg','env.hdr',...(d.mode==='pbr'?['ground_diff.webp','ground_nor.webp','ground_rough.webp']:['rock.webp'])];
  const pending=Promise.all(files.map(async file=>{const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),15000);try{const r=await fetch('assets/stages/'+d.id+'/'+file,{signal:controller.signal});if(!r.ok)throw Error(file+' HTTP '+r.status);return [file,await r.arrayBuffer()];}finally{clearTimeout(timeout);}})).then(a=>Object.fromEntries(a));
  this.cache.set(id,pending);pending.catch(()=>{if(this.cache.get(id)===pending)this.cache.delete(id);});return pending;
 }
 async texture(bytes,type='image/jpeg'){
  const blob=new Blob([bytes],{type});const img=await createImageBitmap(blob,{imageOrientation:'flipY',...(WX.LOW&&type==='image/jpeg'?{resizeWidth:2048,resizeHeight:1024}:{})});
  const t=new THREE.Texture(img);t.flipY=false;t.needsUpdate=true;return t;
 }
 async prepare(d,bytes){
  const group=new THREE.Group(),owned=[];let env=null;
  try{
   const names=Object.keys(bytes).filter(k=>k!=='env.hdr'),textures={};
   // Sequential ownership registration ensures a decode failure closes every bitmap.
   for(const name of names){const t=await this.texture(bytes[name],name.endsWith('webp')?'image/webp':'image/jpeg');owned.push(t);textures[name]=t;}
   const data=new THREE.RGBELoader().parse(bytes['env.hdr']);
   const hdr=new THREE.DataTexture(data.data,data.width,data.height,THREE.RGBAFormat,data.type);hdr.colorSpace=THREE.LinearSRGBColorSpace;hdr.minFilter=hdr.magFilter=THREE.LinearFilter;hdr.generateMipmaps=false;hdr.flipY=true;hdr.needsUpdate=true;
   try{env=this.pmrem.fromEquirectangular(hdr);}finally{hdr.dispose();}
   const bg=textures['bg.jpg'];bg.colorSpace=THREE.SRGBColorSpace;bg.mapping=THREE.EquirectangularReflectionMapping;
   let floor;
   if(d.mode==='grounded'){
    const sky=new THREE.GroundedSkybox(bg,d.height,d.radius,48);sky.position.y=d.height-.01;sky.material.fog=false;sky.material.toneMapped=false;if(d.id==='heimuya')sky.material.color.setScalar(.35);group.add(sky);
    floor=new THREE.Mesh(new THREE.CircleGeometry(WX.ARENA+4,64),new THREE.ShadowMaterial({opacity:.4}));
    textures['rock.webp'].colorSpace=THREE.SRGBColorSpace;this.addRocks(group,d.id!=='huashan',textures['rock.webp']);
   }else{
    for(const name of ['ground_diff.webp','ground_nor.webp','ground_rough.webp']){const t=textures[name];t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(22,22);t.anisotropy=Math.min(4,this.renderer.capabilities.getMaxAnisotropy());}
    textures['ground_diff.webp'].colorSpace=THREE.SRGBColorSpace;
    floor=new THREE.Mesh(new THREE.CircleGeometry(65,64),new THREE.MeshStandardMaterial({map:textures['ground_diff.webp'],normalMap:textures['ground_nor.webp'],roughnessMap:textures['ground_rough.webp'],normalScale:new THREE.Vector2(.55,.55),roughness:1,color:d.theme==='shaolin'||d.theme==='xiangyang'?0xd9d0b9:0x929d80,envMapIntensity:.55}));
    if(d.id==='bamboo')this.addBamboo(group);this.addRocks(group,true,textures['ground_diff.webp']);
   }
   floor.rotation.x=-Math.PI/2;floor.position.y=.002;floor.receiveShadow=true;group.add(floor);
   if(d.theme){const props=WX.StageProps(d.theme);props.traverse(o=>{if(o.material)foregroundFade(o.material);});group.add(props);}
   const weather=new WX.StageWeather(d.particles);group.add(weather.points);
   return {group,env,bg,weather,owned};
  }catch(e){disposeGroup(group,owned);env?.dispose();throw e;}
 }
 addRocks(group,moss=false,map=null){
  const geo=new THREE.IcosahedronGeometry(1,2),mat=new THREE.MeshStandardMaterial({map,color:moss?0x69775c:0x8b9093,roughness:1,envMapIntensity:.4});
  foregroundFade(mat);
  const mesh=new THREE.InstancedMesh(geo,mat,8),o=new THREE.Object3D();
  for(let i=0;i<8;i++){const a=i*Math.PI/4+.2,r=WX.ARENA+3+i%3;o.position.set(Math.cos(a)*r,.1,Math.sin(a)*r);o.scale.set(1.2+i%2,.25+(i%3)*.12,.8);o.rotation.set(.1,a,.2);o.updateMatrix();mesh.setMatrixAt(i,o.matrix);}
  mesh.receiveShadow=mesh.castShadow=true;group.add(mesh);
  // Stone markers at the perimeter; no collision enters the gameplay circle.
  if(!moss){const marker=new THREE.Mesh(new THREE.BoxGeometry(.7,1.6,.35),mat);marker.position.set(-WX.ARENA-2,.8,-3);group.add(marker);
   if(WX.V?.canvasTex){const label=WX.V.canvasTex(128,256,g=>{g.fillStyle='#354347';g.fillRect(0,0,128,256);g.fillStyle='#c9b77c';g.font='72px Ma Shan Zheng,STKaiti,serif';g.textAlign='center';g.fillText('华',64,105);g.fillText('山',64,201);});const face=new THREE.Mesh(new THREE.PlaneGeometry(.52,1.25),new THREE.MeshBasicMaterial({map:label}));face.position.set(marker.position.x,.85,marker.position.z+.18);group.add(face);}}
 }
 addBamboo(group){
  const n=300,o=new THREE.Object3D(),stalk=new THREE.InstancedMesh(new THREE.CylinderGeometry(.065,.095,1,7),new THREE.MeshStandardMaterial({color:0x506c38,roughness:.8}),n);
  const nodes=new THREE.InstancedMesh(new THREE.CylinderGeometry(.105,.105,.04,5),new THREE.MeshStandardMaterial({color:0x8b9c59,roughness:.9}),n*7);
  const leafGeo=new THREE.BufferGeometry();leafGeo.setAttribute('position',new THREE.Float32BufferAttribute([0,0,0,.12,.025,.015,.28,0,0,.12,-.025,-.015],3));leafGeo.setIndex([0,1,2,0,2,3]);leafGeo.computeVertexNormals();
  const leaves=new THREE.InstancedMesh(leafGeo,new THREE.MeshStandardMaterial({color:0x536f36,roughness:1,side:THREE.DoubleSide}),n*24);
  const branches=new THREE.InstancedMesh(new THREE.CylinderGeometry(.012,.018,1,5),stalk.material,n*3);
  let seed=91;const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
  for(let i=0;i<n;i++){
   const a=rnd()*Math.PI*2,r=WX.ARENA+3+rnd()*19,x=Math.cos(a)*r,z=Math.sin(a)*r,h=5+rnd()*6;
   o.position.set(x,h/2,z);o.rotation.set(0,a,0);o.scale.set(1,h,1);o.updateMatrix();stalk.setMatrixAt(i,o.matrix);
   for(let j=0;j<7;j++){o.position.y=(j+1)*h/8;o.scale.set(1,1,1);o.updateMatrix();nodes.setMatrixAt(i*7+j,o.matrix);}
   for(let j=0;j<3;j++){
    const ang=a+j*2.4,len=.7+rnd()*.7,y=h*(.62+j*.12),dir=new THREE.Vector3(Math.cos(ang),.25,Math.sin(ang)).normalize();
    o.position.set(x+dir.x*len/2,y+dir.y*len/2,z+dir.z*len/2);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),dir);o.scale.set(1,len,1);o.updateMatrix();branches.setMatrixAt(i*3+j,o.matrix);
    for(let k=0;k<8;k++){const t=(k+1)/9;o.position.set(x+dir.x*len*t,y+dir.y*len*t,z+dir.z*len*t);o.rotation.set(.2,ang+(k%2?1:-1)*.65,-.2+rnd()*.2);o.scale.setScalar(.7+rnd()*.6);o.updateMatrix();leaves.setMatrixAt(i*24+j*8+k,o.matrix);}
   }
  }
  [stalk.material,nodes.material,leaves.material].forEach(foregroundFade);
  group.add(stalk,nodes,branches,leaves);
 }
 release(){
  this.scene.background=null;this.scene.environment=null;this.weather=null;
  if(this.active){this.active.group.removeFromParent();disposeGroup(this.active.group,this.active.owned);this.active.env.dispose();this.active=null;}
 }
 async load(id){
  const d=this.def(id),ticket=++this.generation;this.requested=d.id;let result;
  if(this.current?.id===d.id){return d;}
  try{
   const bytes=await this.preload(d.id);if(ticket!==this.generation)return null;
   if(d.mode!=='legacy')result=await this.prepare(d,bytes);
   if(ticket!==this.generation){if(result){disposeGroup(result.group,result.owned);result.env.dispose();}return null;}
   this.release();this.legacy.visible=d.mode==='legacy';
   if(result){this.active=result;this.group.add(result.group);this.scene.environment=result.env.texture;this.scene.background=d.mode==='pbr'?result.bg:null;this.weather=result.weather;}
   this.scene.fog=d.mode==='legacy'?new THREE.Fog(0xd9cbb2,45,330):new THREE.FogExp2(d.fog,d.density);
   this.lights.hemi.color.setHex(d.mode==='legacy'?0xc4d4ea:d.id==='bamboo'?0xc8dfc3:0xcbdcf1);this.lights.hemi.intensity=.65;
   this.lights.sun.color.setHex(d.sun||0xffd2a0);this.lights.sun.intensity=d.intensity||2.1;this.sun.setDirection(d.dir||[-6,12,5]);this.lights.fill.intensity=d.mode==='legacy'?1.1:.45;
   this.current=d;WX.EV.emit('stageLoaded',d);return d;
  }catch(error){if(ticket===this.generation){this.requested=this.current?.id||'legacy';WX.EV.emit('stageError',{id:d.id,error});}console.warn('场景加载失败，保留当前场景',error);return null;}
 }
 update(dt){this.weather?.update(dt);}
 dispose(){++this.generation;this.release();this.group.removeFromParent();this.cache.clear();this.pmrem.dispose();}
}
WX.StageManager=StageManager;
})();

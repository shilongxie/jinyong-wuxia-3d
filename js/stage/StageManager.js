/* Existing WX/Three global API. Only scenery is swapped; fighters/fx/lights survive. */
(function(){
function disposeGroup(group,extras=[]){
 const gs=new Set(),ms=new Set(),ts=new Set(extras),images=new Set();
 group.traverse(o=>{if(o.geometry)gs.add(o.geometry);for(const m of [].concat(o.material||[])){ms.add(m);for(const v of Object.values(m))if(v?.isTexture)ts.add(v);}});
 gs.forEach(g=>g.dispose());ms.forEach(m=>m.dispose());ts.forEach(t=>{t.dispose();if(t.image?.close)images.add(t.image);});images.forEach(i=>i.close());group.clear();
}
// Fade close foreground props without alpha sorting or extra draw calls.
function foregroundFade(material){
 material.onBeforeCompile=shader=>{shader.fragmentShader=shader.fragmentShader.replace('#include <dithering_fragment>',`float foregroundVisibility=smoothstep(1.2,3.2,length(vViewPosition));if(foregroundVisibility<rand(gl_FragCoord.xy))discard;
#include <dithering_fragment>`);};return material;
}
class StageManager {
 constructor(renderer,scene,sun,lights,legacy){
  Object.assign(this,{renderer,scene,sun,lights,legacy});this.group=new THREE.Group();this.group.name='active-arena';scene.add(this.group);
  this.pmrem=new THREE.PMREMGenerator(renderer);this.pmrem.compileEquirectangularShader();this.cache=new Map();this.downloads=new Set();this.generation=0;this.current=null;this.requested='huashan';this.weather=null;
 }
 def(id){return WX.STAGES.find(d=>d.id===id)||WX.STAGES[0];}
 homeStageOf(id){return WX.STAGES.find(d=>d.home?.includes(id))?.id || (WX.G.sel[1]%2?'bamboo':'huashan');}
 async download(url,cacheKey){
  const controller=new AbortController(),request={controller,cacheKey};let timedOut=false;this.downloads.add(request);
  const timeout=setTimeout(()=>{timedOut=true;controller.abort();},60000);
  try{const r=await fetch(url,{signal:controller.signal});if(!r.ok)throw Error(url+' HTTP '+r.status);return await r.arrayBuffer();}
  catch(error){if(timedOut)throw Error('场景资源下载超时，请重试：'+url);throw error;}
  finally{clearTimeout(timeout);this.downloads.delete(request);}
 }
 abortDownloads(cacheKey){
  for(const request of this.downloads)if(cacheKey===undefined||request.cacheKey===cacheKey){request.controller.abort();this.cache.delete(request.cacheKey);}
 }
 preload(id){
  if(id==='legacy')id='huashan';
  if(this.cache.has(id))return this.cache.get(id);
  const d=this.def(id),bg=d.v3?(WX.LOW?'bg-4k.jpg':'bg-8k.jpg'):'bg.jpg',files=[bg,'env.hdr',...(d.decal?['ground_diff.webp','ground_nor.webp','ground_rough.webp']:[])];
  const pending=Promise.all(files.map(async file=>[file,await this.download('assets/stages/'+d.id+'/'+file+'?v=20261129-v3a',id)])).then(a=>Object.fromEntries(a));
  this.cache.set(id,pending);pending.catch(()=>{if(this.cache.get(id)===pending){this.cache.delete(id);this.abortDownloads(id);}});return pending;
 }
 async texture(bytes,type='image/jpeg'){
  const blob=new Blob([bytes],{type});const img=await createImageBitmap(blob,{imageOrientation:'flipY',});
  const t=new THREE.Texture(img);t.flipY=false;t.needsUpdate=true;return t;
 }
 async prepare(d,bytes,ticket=this.generation){
  const group=new THREE.Group(),owned=[];let env=null;
  const current=()=>{if(ticket!==this.generation)throw Object.assign(Error('场景切换已取消'),{name:'AbortError'});};
  try{
   const names=Object.keys(bytes).filter(k=>k!=='env.hdr'),textures={};
   // Sequential ownership registration ensures a decode failure closes every bitmap.
   for(const name of names){current();const t=await this.texture(bytes[name],name.endsWith('webp')?'image/webp':'image/jpeg');owned.push(t);textures[name]=t;current();}
   const data=new THREE.RGBELoader().parse(bytes['env.hdr']);
   const hdr=new THREE.DataTexture(data.data,data.width,data.height,THREE.RGBAFormat,data.type);hdr.colorSpace=THREE.LinearSRGBColorSpace;hdr.minFilter=hdr.magFilter=THREE.LinearFilter;hdr.generateMipmaps=false;hdr.flipY=true;hdr.needsUpdate=true;
   try{env=this.pmrem.fromEquirectangular(hdr);}finally{hdr.dispose();}
   const bg=textures[d.v3?(WX.LOW?'bg-4k.jpg':'bg-8k.jpg'):'bg.jpg'];bg.colorSpace=THREE.SRGBColorSpace;bg.mapping=THREE.EquirectangularReflectionMapping;
   const sky=new THREE.GroundedSkybox(bg,d.height||12,d.radius||160,64);sky.position.y=(d.height||12)-.01;sky.rotation.y=d.rotation||0;sky.material.fog=false;sky.material.toneMapped=false;group.add(sky);
   const floor=new THREE.Mesh(new THREE.CircleGeometry(20,64),new THREE.ShadowMaterial({opacity:.33}));floor.rotation.x=-Math.PI/2;floor.position.y=.002;floor.receiveShadow=true;group.add(floor);
   if(d.decal){
    for(const n of ['ground_diff.webp','ground_nor.webp','ground_rough.webp']){const t=textures[n];t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(10,10);t.anisotropy=Math.min(4,this.renderer.capabilities.getMaxAnisotropy());}textures['ground_diff.webp'].colorSpace=THREE.SRGBColorSpace;
    const mat=new THREE.MeshStandardMaterial({map:textures['ground_diff.webp'],normalMap:textures['ground_nor.webp'],roughnessMap:textures['ground_rough.webp'],roughness:1,transparent:true,depthWrite:false,opacity:.62,polygonOffset:true,polygonOffsetFactor:-1});
    mat.onBeforeCompile=sh=>{sh.vertexShader='varying vec2 arenaUV;\n'+sh.vertexShader;sh.vertexShader=sh.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\narenaUV=uv;');sh.fragmentShader='varying vec2 arenaUV;\n'+sh.fragmentShader;sh.fragmentShader=sh.fragmentShader.replace('#include <alphatest_fragment>','diffuseColor.a*=1.-smoothstep(.34,.5,length(arenaUV-.5));\n#include <alphatest_fragment>');};
    const disk=new THREE.Mesh(new THREE.CircleGeometry(8,64),mat);disk.rotation.x=-Math.PI/2;disk.position.y=.008;disk.receiveShadow=true;group.add(disk);
   }
   if(d.scans){const scans={};for(const id of ['rock_moss_set_01','dead_tree_trunk']){
    current();const key='scan:'+id;let data=this.cache.get(key);if(!data){data=this.download('assets/stages/scans/'+id+'.glb?v=20261129-v3a',key);this.cache.set(key,data);data.catch(()=>{if(this.cache.get(key)===data)this.cache.delete(key);});}
    const binary=await data;current();const gl=await new Promise((resolve,reject)=>new THREE.GLTFLoader().parse(binary,'',resolve,reject));scans[id]=gl.scene;gl.scene.visible=false;group.add(gl.scene);current();}WX.placeScans(group,scans,d.id);
   }
   const weather=new WX.StageWeather(d.particles);group.add(weather.points);
   return {group,env,bg,weather,owned};
  }catch(e){disposeGroup(group,owned);env?.dispose();throw e;}
 }
 release(){
  this.scene.background=null;this.scene.environment=null;this.weather=null;
  if(this.active){this.active.group.removeFromParent();disposeGroup(this.active.group,this.active.owned);this.active.env.dispose();this.active=null;}
 }
 async load(id){
  const d=this.def(id);if(this.requested!==d.id)this.cancelPending();const ticket=++this.generation;this.requested=d.id;let result;
  if(this.current?.id===d.id){return d;}
  try{
   const bytes=await this.preload(d.id);if(ticket!==this.generation)return null;
   if(d.mode!=='legacy')result=await this.prepare(d,bytes,ticket);
   if(ticket!==this.generation){if(result){disposeGroup(result.group,result.owned);result.env.dispose();}return null;}
   this.release();this.legacy.visible=d.mode==='legacy';
   if(result){this.active=result;this.group.add(result.group);this.scene.environment=result.env.texture;this.scene.background=null;this.weather=result.weather;}
   this.scene.fog=d.mode==='legacy'?new THREE.Fog(0xd9cbb2,45,330):new THREE.FogExp2(d.fog,d.density);
   this.lights.hemi.color.setHex(d.mode==='legacy'?0xc4d4ea:d.id==='bamboo'?0xc8dfc3:0xcbdcf1);this.lights.hemi.intensity=.65;
   this.lights.sun.color.setHex(d.sun||0xffd2a0);this.lights.sun.intensity=Math.min(1.7,d.intensity||1.7);this.sun.setDirection(d.dir||[-6,12,5]);this.lights.fill.intensity=d.mode==='legacy'?1.1:.45;
   this.current=d;WX.EV.emit('stageLoaded',d);return d;
  }catch(error){if(ticket!==this.generation)return null;if(ticket===this.generation){this.requested=this.current?.id||'legacy';WX.EV.emit('stageError',{id:d.id,error});}console.warn('场景加载失败，保留当前场景',error);return null;}
 }
 cancelPending(){++this.generation;this.abortDownloads();}
 update(dt){this.weather?.update(dt);}
 dispose(){this.cancelPending();this.release();this.group.removeFromParent();this.cache.clear();this.pmrem.dispose();}
}
WX.StageManager=StageManager;
})();

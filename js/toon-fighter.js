/* Whole-character Blender cel frames in the existing Three.js arena.
 * Gameplay remains in core/anime-combat; no runtime retarget or cutout limbs. */
(function (scope) {
 'use strict';
 const VERSION='20261203-toon-game3',ASSET_VERSION='20261203-toon-b1',BASE=new URL('assets/toon-b/',document.baseURI),CLIPS=['idle','walk','light_combo','high_kick'];
 const ready=new Map(),pending=new Map();let manifestPromise;
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),mix=(a,b,t)=>a+(b-a)*t;
 const aborted=()=>Object.assign(new Error('人物图集读取已取消'),{name:'AbortError'});
 // HTML images have a predictable WebGL flipY and straight-alpha upload path.
 // Three's premultiplied-alpha shader performs the final multiplication once.
 async function imageLoader(url,parentSignal){
  const controller=new AbortController(),signal=controller.signal,forwardAbort=()=>controller.abort();let timedOut=false,image,objectURL,released=false;
  parentSignal.addEventListener('abort',forwardAbort,{once:true});if(parentSignal.aborted)controller.abort();
  const timer=setTimeout(()=>{timedOut=true;controller.abort();},60000);
  const dispose=()=>{if(image){image.onload=image.onerror=null;image.src='';}if(objectURL&&!released){released=true;URL.revokeObjectURL(objectURL);}};
  try{
   const response=await fetch(url,{signal,cache:'force-cache',priority:'high'});if(!response.ok)throw Error('人物图集 HTTP '+response.status);
   const blob=await response.blob();if(signal.aborted)throw aborted();objectURL=URL.createObjectURL(blob);image=new Image();
   await new Promise((resolve,reject)=>{
   const abort=()=>{signal.removeEventListener('abort',abort);dispose();reject(aborted());};
   const finish=callback=>{signal.removeEventListener('abort',abort);image.onload=image.onerror=null;callback();};
   image.onload=()=>finish(resolve);image.onerror=()=>finish(()=>reject(Error('人物图集无法解码')));
   signal.addEventListener('abort',abort,{once:true});if(signal.aborted)abort();else image.src=objectURL;
   });return{image,dispose};
  }catch(error){dispose();if(timedOut)throw Error('人物图集下载超时，请重试');throw error;}
  finally{clearTimeout(timer);parentSignal.removeEventListener('abort',forwardAbort);}
 }
 const newCache=()=>new ToonAtlasCache({loader:imageLoader,maxAtlasSize:2048});
 function pageURL(frame){const u=new URL(frame.atlas,BASE);u.searchParams.set('v',ASSET_VERSION);return u.href;}
 function validate(entry,id){
  if(!entry||entry.technicalTestOnly||/failed|pending|missing|technical/i.test(entry.status||''))throw Error('人物图集未就绪：'+id);
  for(const name of CLIPS){const c=entry.clips?.[name];if(!c||c.fps!==24||!Array.isArray(c.frames)||c.frames.length<2||c.frameCount!==c.frames.length)throw Error('人物缺少完整动作：'+id+' / '+name);
   for(const f of c.frames)if(typeof f.atlas!=='string'||!f.atlas.startsWith(id+'/')||!Array.isArray(f.pivot)||![f.x,f.y,f.w,f.h,...f.pivot].every(Number.isFinite))throw Error('人物图集帧无效：'+id+' / '+name);
  }
  if(!(entry.camera?.pixelsPerMeter>0))throw Error('人物图集缺少统一比例：'+id);
 }
 function mappedFrame(a,start,end,peak){
  const dur=Math.max(2,a?.dur||40),startup=clamp(a?.startup??dur*.32,1,dur-1),t=clamp(a?.t||0,0,dur);
  if(a?.charge&&!a.fired)return Math.round(mix(start,Math.min(peak,start+2),clamp(t/startup,0,1)));
  if(t<startup)return Math.round(mix(start,peak,t/startup));
  if(t<=startup+2)return peak;
  return Math.round(mix(peak,end,clamp((t-startup-2)/Math.max(1,dur-startup-2),0,1)));
 }
 function sample(f,time){
  const a=f.action,key=a?.clip||a?.id||a?.pose||'',cine=scope.WX?.G?.cine;
  if(f.dead||f.state==='dead')return{clip:'idle',index:0,mode:'defeat'};
  if(f.state==='tumble')return{clip:'idle',index:0,mode:f.p.y>.06?'air-hit':'fallen'};
  if(f.state==='hit'||f.state==='freeze')return{clip:'idle',index:0,mode:f.lastReact==='get_up'?'get_up':'hit'};
  if(cine?.anime&&cine.f===f){
   if((cine.elapsed||0)<102)return{clip:'idle',index:0,mode:'ultimate-charge'};
   return{clip:'light_combo',index:key==='ult_finish'?18:[6,12,18][Math.max(0,(cine.strike||1)-1)%3],mode:'ultimate'};
  }
  if(a){
   if(key==='blink'||key==='dash')return{clip:'walk',index:Math.floor(time*36),loop:true,mode:'blink'};
   const kick=key==='high_kick'||key==='spin_kick'||key==='finisher_kick'||key==='heavy_launch'||a.pose==='kick';
   if(kick)return{clip:'high_kick',index:mappedFrame(a,0,50,25),mode:'kick'};
   if(key==='win'||key==='victory')return{clip:'idle',index:0,mode:'victory'};
   const stage=a.rush||(['hook','fan_sweep'].includes(key)?2:['elbow'].includes(key)?3:1),ranges=[[0,9,6],[9,15,12],[15,25,18]],r=ranges[clamp(stage,1,3)-1];
   return{clip:'light_combo',index:mappedFrame(a,...r),mode:a.rush?'light-'+stage:'skill',stage};
  }
  if(f.guarding||f.input?.guard||['guard','block'].includes(f.state))return{clip:'idle',index:0,mode:'guard'};
  if(f.p.y>.06||f.state==='jump')return{clip:'idle',index:0,mode:'jump'};
  if(['walk','run','dash'].includes(f.state)||f.moving>.05){const speed=Math.hypot(f.v?.x||0,f.v?.z||0)*60,rate=clamp(speed/1.65,.65,1.8);return{clip:'walk',index:Math.floor(time*24*rate),loop:true,mode:'walk'};}
  return{clip:'idle',index:Math.floor(time*24),loop:true,mode:'idle'};
 }
 class ToonFighter {
  static async load(def){
   if(ready.has(def.id))return ready.get(def.id);if(pending.has(def.id))return pending.get(def.id);
   const work=(async()=>{
    if(!manifestPromise){const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),20000);manifestPromise=fetch(new URL('manifest.json?v='+ASSET_VERSION,BASE),{signal:controller.signal,cache:'force-cache'}).then(r=>{if(!r.ok)throw Error('人物动作清单 HTTP '+r.status);return r.json();}).catch(e=>{manifestPromise=null;throw e.name==='AbortError'?Error('人物动作清单下载超时，请重试'):e;}).finally(()=>clearTimeout(timer));}
    const manifest=await manifestPromise,entry=manifest.characters?.[def.id];validate(entry,def.id);
    // Validate all clip metadata, but only fetch the immediately visible idle.
    // Other motions stream on demand; script releases reuse the same asset URL.
    const cache=newCache();try{const url=pageURL(entry.clips.idle.frames[0]);cache.retain([url]);await cache.load(url);}finally{cache.clear();}
    const asset={entry,version:manifest.version};ready.set(def.id,asset);return asset;
   })();pending.set(def.id,work);try{return await work;}finally{pending.delete(def.id);}
  }
  constructor(def){
   const asset=ready.get(def.id);if(!asset)throw Error('人物未预载：'+def.id);
   this.def=def;this.asset=asset;this.height=asset.entry.height||1.75;this.technique='native-3d-cel-atlas';this.time=0;this.disposed=false;this.error=null;this.onError=null;
   this.cache=newCache();this.textures=new Map();this.inflight=new Map();this.currentClip=null;this.frame=-1;this.currentFrame=-1;this.displayURL=null;this.desired=null;this.pendingPage=null;this.pageTask=null;this.buffering=false;this.facing=1;
   this.root=new THREE.Group();this.root.name='toon-'+def.id;this.visual=new THREE.Group();this.body=this.visual;this.root.add(this.visual);
   this.poseRoot=new THREE.Group();this.visual.add(this.poseRoot);this.flash={value:0};
   this.geometry=new THREE.PlaneGeometry(1,1);
   this.material=new THREE.MeshBasicMaterial({transparent:true,alphaTest:.025,premultipliedAlpha:true,depthWrite:true,side:THREE.DoubleSide,toneMapped:false});
   this.material.onBeforeCompile=shader=>{shader.uniforms.uToonFlash=this.flash;shader.fragmentShader='uniform float uToonFlash;\n'+shader.fragmentShader;shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>','#include <opaque_fragment>\ngl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(1.0),uToonFlash);');};
   this.material.customProgramCacheKey=()=> 'native-cel-atlas-flash-v1';
   this.mesh=new THREE.Mesh(this.geometry,this.material);this.mesh.name='native-cel-atlas-'+def.id;this.mesh.visible=false;this.mesh.frustumCulled=false;this.poseRoot.add(this.mesh);
   this.meshes=[this.mesh];this.materials=[this.material];this.geometries=[this.geometry];this.bones={};
   for(const [name,p]of Object.entries({hips:[0,.85,0],chest:[0,1.25,0],head:[0,1.6,0],handR:[.22,1.32,.025],handL:[-.06,1.3,.025]})){const g=new THREE.Group();g.name='atlas-anchor-'+name;g.position.set(...p);this.poseRoot.add(g);this.bones[name]=g;}
   Object.assign(this.bones,{mixamorigHips:this.bones.hips,mixamorigSpine2:this.bones.chest,mixamorigHead:this.bones.head,mixamorigRightHand:this.bones.handR,mixamorigLeftHand:this.bones.handL});
   this.root.userData.toonFighter=this;this.root.userData.animeFighter=this;
   this.animationMapping={nativeClips:CLIPS.slice(),skillAnimations:'reuse_native_punch_or_kick',reactionAnimations:'whole_character_pose',runtimeRetargeting:false};
   this.ready=this.whenReady=this._request('idle',0).then(ok=>{if(!ok&&!this.disposed)throw this.error||Error('人物首帧未就绪');return this;});
  }
  _retain(urls){
   const keep=new Set(urls.filter(Boolean));
   for(const[url,texture]of this.textures)if(!keep.has(url)){texture.dispose();this.textures.delete(url);}
   this.cache.retain(urls);
  }
  _texture(url,image){
   let texture=this.textures.get(url);if(texture)return texture;
   texture=new THREE.Texture(image);texture.name='toon-atlas';texture.colorSpace=THREE.SRGBColorSpace;texture.flipY=true;texture.premultiplyAlpha=false;texture.generateMipmaps=false;texture.minFilter=THREE.LinearFilter;texture.magFilter=THREE.LinearFilter;texture.wrapS=texture.wrapT=THREE.ClampToEdgeWrapping;texture.needsUpdate=true;
   this.textures.set(url,texture);return texture;
  }
  _nextPage(clip,index){
   const c=this.asset.entry.clips[clip],url=pageURL(c.frames[index]);
   for(let i=index+1;i<c.frames.length;i++){const u=pageURL(c.frames[i]);if(u!==url)return u;}
   return c.loop?pageURL(c.frames[0]):url;
  }
  _loadPage(url){
   const cached=this.cache.get(url);if(cached)return Promise.resolve(cached);
   if(this.inflight.has(url))return this.inflight.get(url);
   const task=this.cache.load(url).then(image=>{if(!this.disposed&&this.cache.retained.has(url))this._texture(url,image);return image;}).catch(e=>{if(e.name!=='AbortError')this._fail(e);throw e;}).finally(()=>{if(this.inflight.get(url)===task)this.inflight.delete(url);});this.inflight.set(url,task);return task;
  }
  _prefetch(url){
   if(this.error||!url||this.cache.get(url)||this.inflight.has(url))return;
   this._loadPage(url).catch(()=>{});
  }
  _fail(error){if(this.disposed||this.error||error.name==='AbortError')return;this.error=error;this.onError?.(error);}
  _apply(clip,index,url,image){
   const frame=this.asset.entry.clips[clip].frames[index],ppm=this.asset.entry.camera.pixelsPerMeter,p=frame.pivot,ox=frame.offsetX||0,oy=frame.offsetY||0;
   const left=(ox-p[0])/ppm,right=(ox-p[0]+frame.w)/ppm,top=(p[1]-oy)/ppm,bottom=(p[1]-oy-frame.h)/ppm;
   const pos=this.geometry.attributes.position;pos.setXYZ(0,left,top,0);pos.setXYZ(1,right,top,0);pos.setXYZ(2,left,bottom,0);pos.setXYZ(3,right,bottom,0);pos.needsUpdate=true;
   const width=image.naturalWidth||image.width,height=image.naturalHeight||image.height,u0=(frame.x+.5)/width,u1=(frame.x+frame.w-.5)/width,v0=1-(frame.y+.5)/height,v1=1-(frame.y+frame.h-.5)/height;
   const uv=this.geometry.attributes.uv;uv.setXY(0,u0,v0);uv.setXY(1,u1,v0);uv.setXY(2,u0,v1);uv.setXY(3,u1,v1);uv.needsUpdate=true;
   const texture=this._texture(url,image);if(this.material.map!==texture){this.material.map=texture;this.material.needsUpdate=true;}
   this.mesh.visible=true;this.currentClip=clip;this.frame=this.currentFrame=index;this.displayURL=url;
  }
  _request(clip,index){
   if(this.disposed||this.error)return Promise.resolve(false);const c=this.asset.entry.clips[clip];index=clamp(Math.round(index),0,c.frames.length-1);
   const url=pageURL(c.frames[index]);this.desired={clip,index,url};
   // Once a foreground page starts, let it finish. In particular, never cancel
   // the initial idle by chasing a later frame while the first image decodes.
   if(this.pendingPage)return this.pageTask;
   const image=this.cache.get(url);
   if(image){this._apply(clip,index,url,image);const next=this._nextPage(clip,index);this._retain([url,next]);this._prefetch(next);return Promise.resolve(true);}
   // Keep the last complete character while the replacement page decodes.
   // This avoids a blank body or displaying an unrelated old cutout.
   this._retain(this.displayURL?[this.displayURL,url]:[url]);
   const target=this.pendingPage={clip,index,url};this.buffering=true;
   const task=this._loadPage(url).then(loaded=>{
    if(this.disposed)return false;
    const latest=this.desired;
    // Combat time may continue during a download. Use its newest same-page
    // frame; if another action has already begun, keep a complete loaded body
    // and request that action on the next update instead of aborting this page.
    const wanted=latest?.url===url?latest:latest&&this.cache.get(latest.url)?latest:target;
    const selected=wanted.url===url?loaded:this.cache.get(wanted.url);
    this._apply(wanted.clip,wanted.index,wanted.url,selected);
    if(this.pendingPage===target){this.pendingPage=null;this.buffering=false;}
    const next=this._nextPage(wanted.clip,wanted.index);this._retain([wanted.url,next]);this._prefetch(next);return true;
   }).catch(e=>{if(e.name!=='AbortError')this._fail(e);return false;}).finally(()=>{if(this.pendingPage===target){this.pendingPage=null;this.buffering=false;}if(this.pageTask===task)this.pageTask=null;});this.pageTask=task;return task;
  }
  update(f,dt,camera){
   if(this.disposed)return;this.root.position.set(f.p.x,f.p.y,f.p.z);
   if(camera){this.root.rotation.y=Math.atan2(camera.position.x-f.p.x,camera.position.z-f.p.z);const e=camera.matrixWorld.elements,other=f.opp?.p||{x:f.p.x+1,z:f.p.z};const sign=(other.x-f.p.x)*e[0]+(other.z-f.p.z)*e[2];if(Math.abs(sign)>.03)this.facing=sign>=0?1:-1;}
   this.visual.scale.x=this.facing;
   if(this.frame<0||!(dt>0)){this.root.updateMatrixWorld(true);return;}
   if(!this.buffering)this.time+=Math.max(0,dt||0);
   const s=sample(f,this.time),c=this.asset.entry.clips[s.clip];if(s.loop)s.index=((s.index%c.frames.length)+c.frames.length)%c.frames.length;
   this.mode=s.mode;this._request(s.clip,s.index);
   this.poseRoot.rotation.z=0;this.poseRoot.position.set(0,0,0);
   if(s.mode==='hit'){const q=clamp((f.reactT||0)/Math.max(1,f.reactDuration||24),0,1);this.poseRoot.rotation.z=Math.sin(q*Math.PI)*.12;this.poseRoot.position.x=-Math.sin(q*Math.PI)*.045;}
   else if(s.mode==='fallen'||s.mode==='defeat'){this.poseRoot.rotation.z=-Math.PI*.48;this.poseRoot.position.y=.17;}
   else if(s.mode==='air-hit')this.poseRoot.rotation.z=-.55;
   else if(s.mode==='get_up'){const q=clamp((f.reactT||0)/Math.max(1,f.reactDuration||48),0,1);this.poseRoot.rotation.z=-Math.PI*.48*(1-q);this.poseRoot.position.y=.17*(1-q);}
   const extending=s.clip==='light_combo'?Math.max(0,1-Math.abs((s.index%6)-0)/6):s.mode==='kick'?.5:0;
   this.bones.handR.position.set(.22+extending*.38,1.32,.025);this.bones.handL.position.set(-.06,1.3,.025);
   this.root.updateMatrixWorld(true);
  }
  setFlash(value){this.flash.value=value?1:0;}
  bone(name){return this.bones[name]||this.bones[name.replace(/^mixamorig:?/,'').replace(/^./,s=>s.toLowerCase())]||null;}
  getBone(name){return this.bone(name);}
  get cacheStats(){return{...this.cache.stats,gpuTextures:this.textures.size,buffering:this.buffering,pendingURL:this.pendingPage?.url||null};}
  get gpuTextureCount(){return this.textures.size;}
  dispose(){if(this.disposed)return;this.disposed=true;this.root.removeFromParent();for(const t of this.textures.values())t.dispose();this.textures.clear();this.cache.clear();this.inflight.clear();this.pendingPage=null;this.pageTask=null;this.buffering=false;this.geometry.dispose();this.material.dispose();this.meshes.length=0;this.materials.length=0;this.geometries.length=0;}
 }
 ToonFighter.ready=ready;ToonFighter.VERSION=VERSION;ToonFighter.ASSET_VERSION=ASSET_VERSION;ToonFighter.sample=sample;scope.ToonFighter=ToonFighter;
})(globalThis);

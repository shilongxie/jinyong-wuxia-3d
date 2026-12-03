/* v4 draft preview. It never loads a shared animation library or a procedural fallback. */
(async function () {
const $=id=>document.getElementById(id),viewer=$('viewer');
const params=new URLSearchParams(location.search),diagnostic=params.get('diagnostic')==='1';
const renderer=new THREE.WebGLRenderer({antialias:true});viewer.append(renderer.domElement);
renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=.9;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();scene.background=new THREE.Color('#20232b');
scene.add(new THREE.HemisphereLight(0xe9efff,0x625444,2));
const sun=new THREE.DirectionalLight(0xffeedb,2.1);sun.position.set(3,5,4);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);scene.add(sun);
const floor=new THREE.Mesh(new THREE.PlaneGeometry(12,12),new THREE.MeshStandardMaterial({color:0x30333c,roughness:1}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
const camera=new THREE.PerspectiveCamera(32,1,.01,30),loader=new THREE.GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
let catalog=[],current=null,animator=null,helper=null,grounder=null,secondary=null,currentMetadata=null,pendingLoad=null,hips=null,lookHeight=.9,serial=0,yaw=0,pitch=.10,distance=4.5,last=performance.now(),drag=null;
const cameraAnchor=new THREE.Vector3(),previewBounds=new THREE.Box3(),weaponBounds=new THREE.Box3(),previewSize=new THREE.Vector3();
let previewBones=[],heldWeapon=null,framedDistance=4.5,manualZoom=false;
function fail(e){$('status').textContent='加载失败：'+e.message;console.error(e);}
function dispose(root){
 const geometries=new Set(),materials=new Set(),textures=new Set(),images=new Set(),skeletons=new Set();
 root.traverse(o=>{if(o.geometry)geometries.add(o.geometry);if(o.skeleton)skeletons.add(o.skeleton);for(const m of Array.isArray(o.material)?o.material:o.material?[o.material]:[])materials.add(m);});
 const boneTextures=new Set([...skeletons].map(s=>s.boneTexture).filter(Boolean));
 for(const m of materials)for(const value of Object.values(m))if(value?.isTexture&&!boneTextures.has(value))textures.add(value);
 for(const t of textures){if(t.image?.close)images.add(t.image);t.dispose();}
 // Several skinned submeshes may share a Skeleton and its GPU bone texture.
 // Dispose the Skeleton once, then each model-owned texture/image/material once.
 skeletons.forEach(s=>s.dispose());images.forEach(i=>i.close());
 materials.forEach(m=>m.dispose());geometries.forEach(g=>g.dispose());
}
function clear(){pendingLoad?.cancel();pendingLoad=null;secondary?.dispose();secondary=null;animator?.dispose();animator=null;if(helper){scene.remove(helper);helper.dispose();helper=null;}if(current){scene.remove(current);dispose(current);current=null;}grounder=null;currentMetadata=null;hips=null;previewBones=[];heldWeapon=null;for(const id of ['animation','play','previous','next','timeline'])$(id).disabled=true;}
function play(name){manualZoom=false;animator.playAnim(name);$('play').textContent='暂停';$('timeline').max=animator.current.getClip().duration;}
function resettableDynamics(player,root,feet,spring){
 const originalPlay=player.playAnim.bind(player),originalSeek=player.seek.bind(player);
 const reset=()=>{feet.fix=0;root.position.y=feet.base;feet.update(1/30,['jump','dodge','knockdown','get_up','defeat'].includes(player.name),0);spring.reset();};
 // Keep the existing public animator API useful to screenshot/pose QA, too.
 player.playAnim=(name,options)=>{spring.prepare();const action=originalPlay(name,options);reset();return action;};
 player.seek=seconds=>{spring.prepare();originalSeek(seconds);reset();};
 player.resetDynamics=reset;
}
async function load(id){const token=++serial;clear();$('animation').replaceChildren();const def=catalog.find(c=>c.id===id);if(!def?.url){$('status').textContent='该角色尚未完成原生动作验收';return;}
 $('status').textContent=def.name+' · 加载原生模型…';
 const context={cancelled:false,controller:new AbortController(),owned:new Set(),cancel(){if(this.cancelled)return;this.cancelled=true;this.controller.abort();for(const root of this.owned)dispose(root);this.owned.clear();}};pendingLoad=context;
 const ownScene=promise=>promise.then(gl=>{if(context.cancelled||token!==serial){dispose(gl.scene);return null;}context.owned.add(gl.scene);return gl;});
 try{
 const modelLoad=ownScene(loader.loadAsync(def.url));
 const metadataLoad=def.metadata?fetch(def.metadata,{signal:context.controller.signal,priority:'high'}).then(async response=>{if(!response.ok)throw Error('人物信息 HTTP '+response.status);const data=await response.json();if(data.id!==def.id||data.runtimeRetargeting!==false)throw Error('人物信息与原生模型不匹配');return data;}):Promise.resolve(null);
 const [gl,metadata]=await Promise.all([modelLoad,metadataLoad]);if(context.cancelled||token!==serial||!gl)return;
 const root=gl.scene;context.owned.delete(root);scene.add(root);current=root;currentMetadata=metadata;
 root.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=false;o.frustumCulled=false;for(const m of Array.isArray(o.material)?o.material:[o.material]){if(m?.emissive)m.emissive.set(0);if(m&&'emissiveIntensity'in m)m.emissiveIntensity=0;}}});
 animator=new NativeCharacterAnimation(root,gl.animations);
 hips=root.getObjectByName('mixamorigHips')||root.getObjectByName('mixamorig:Hips');lookHeight=.9;previewBones=[];root.traverse(o=>{if(o.isBone)previewBones.push(o);});
 WX.Grounding.snapModelToGround(root);grounder=new WX.Grounding.FootGrounder(root,{height:metadata?.height||1.75});
 if(metadata?.secondaryMotion?.enabled===true){if(typeof WX.SecondaryMotion!=='function')throw Error('衣物辅助骨模块未能加载，请刷新重试');secondary=new WX.SecondaryMotion(root,metadata.secondaryMotion,{low:/iPhone|iPad|Android|Mobile/i.test(navigator.userAgent)||matchMedia('(pointer:coarse)').matches});resettableDynamics(animator,root,grounder,secondary);}
 const weaponDefinition=metadata?.weapon||def.weapon;
 if(weaponDefinition){const weapon=await ownScene(loader.loadAsync(weaponDefinition.url));if(context.cancelled||token!==serial||!weapon)return;attachNativeWeapon(root,weapon.scene,weaponDefinition);context.owned.delete(weapon.scene);heldWeapon=weapon.scene;}
 helper=new THREE.SkeletonHelper(root);helper.visible=$('bones').checked;scene.add(helper);
 $('animation').replaceChildren(...gl.animations.map(c=>new Option(c.name,c.name)));$('animation').value='idle_fight';
 for(const key of ['animation','play','previous','next','timeline'])$(key).disabled=false;
 play('idle_fight');yaw=0;pitch=.1;distance=4.5;
 $('status').textContent=def.name+' · '+gl.animations.length+' 个原生动作'+(secondary?' · '+secondary.nodes.length+' 根衣物辅助骨':'')+(diagnostic?' · 未验收诊断资源':'');
 if(pendingLoad===context)pendingLoad=null;
 }catch(e){context.cancel();if(token===serial){clear();const option=[...$('character').options].find(o=>o.value===id);if(option){option.disabled=true;option.hidden=true;}fail(e);}}
}
$('character').onchange=e=>load(e.target.value);$('animation').onchange=e=>play(e.target.value);
$('play').onclick=()=>{if(animator.paused)animator.resetDynamics?.();animator.paused=!animator.paused;$('play').textContent=animator.paused?'继续':'暂停';};
for(const[id,frames]of[['previous',-1],['next',1]])$(id).onclick=()=>{animator.step(frames);$('play').textContent='继续';};
$('timeline').oninput=e=>{animator.seek(+e.target.value);$('play').textContent='继续';};
$('front').onclick=()=>{yaw=0;pitch=.1;manualZoom=false;};$('side').onclick=()=>{yaw=Math.PI/2;pitch=.1;manualZoom=false;};$('bones').onchange=e=>{if(helper)helper.visible=e.target.checked;};
const pointers=new Map();let pinch=null;
renderer.domElement.onpointerdown=e=>{pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});renderer.domElement.setPointerCapture(e.pointerId);if(pointers.size===1)drag={id:e.pointerId,x:e.clientX,y:e.clientY};else if(pointers.size===2){const[a,b]=[...pointers.values()];pinch={gap:Math.hypot(a.x-b.x,a.y-b.y),distance};drag=null;}};
renderer.domElement.onpointermove=e=>{if(!pointers.has(e.pointerId))return;pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pointers.size===2&&pinch){const[a,b]=[...pointers.values()];distance=THREE.MathUtils.clamp(pinch.distance*pinch.gap/Math.max(1,Math.hypot(a.x-b.x,a.y-b.y)),1.4,8);manualZoom=true;return;}if(drag?.id!==e.pointerId)return;yaw+=(e.clientX-drag.x)*.008;pitch=THREE.MathUtils.clamp(pitch+(e.clientY-drag.y)*.005,-.3,.8);drag.x=e.clientX;drag.y=e.clientY;};
for(const event of ['pointerup','pointercancel','lostpointercapture'])renderer.domElement.addEventListener(event,e=>{pointers.delete(e.pointerId);pinch=null;if(pointers.size===1){const[id,p]=[...pointers.entries()][0];drag={id,...p};}else drag=null;});
renderer.domElement.addEventListener('wheel',e=>{e.preventDefault();manualZoom=true;distance=THREE.MathUtils.clamp(distance+e.deltaY*.003,1.4,6);},{passive:false});
let frames=0,elapsed=0;
function frame(now){requestAnimationFrame(frame);const dt=Math.min((now-last)/1000,.05);last=now;const w=viewer.clientWidth,h=viewer.clientHeight;
 if(renderer.domElement.width!==Math.round(w*renderer.getPixelRatio())||renderer.domElement.height!==Math.round(h*renderer.getPixelRatio())){renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}
 secondary?.prepare();animator?.update(dt);grounder?.update(dt,['jump','dodge','knockdown','get_up','defeat'].includes(animator?.name),0);secondary?.update(animator?.paused?0:dt);
 let targetHeight=hips?THREE.MathUtils.clamp(hips.getWorldPosition(cameraAnchor).y,.45,2.5):.9,fitDistance=distance;
 if(!manualZoom&&previewBones.length){
  previewBounds.makeEmpty();for(const bone of previewBones)previewBounds.expandByPoint(bone.getWorldPosition(cameraAnchor));
  if(heldWeapon)previewBounds.union(weaponBounds.setFromObject(heldWeapon));
  previewBounds.min.y-=.08;previewBounds.max.y+=.17;previewBounds.getSize(previewSize);
  targetHeight=Math.max(.35,(previewBounds.min.y+previewBounds.max.y)*.5);
  const tan=Math.tan(THREE.MathUtils.degToRad(camera.fov)*.5);
  const halfW=Math.max(Math.abs(previewBounds.min.x),Math.abs(previewBounds.max.x))*Math.abs(Math.cos(yaw))+Math.max(Math.abs(previewBounds.min.z),Math.abs(previewBounds.max.z))*Math.abs(Math.sin(yaw));
  fitDistance=Math.max(distance,previewSize.y*.56/tan,halfW*1.12/(tan*camera.aspect));
 }
 const cameraK=1-Math.exp(-dt*10);lookHeight=THREE.MathUtils.lerp(lookHeight,targetHeight,cameraK);framedDistance=THREE.MathUtils.lerp(framedDistance,fitDistance,cameraK);
 camera.position.set(Math.sin(yaw)*framedDistance*Math.cos(pitch),lookHeight+Math.sin(pitch)*framedDistance,Math.cos(yaw)*framedDistance*Math.cos(pitch));camera.lookAt(0,lookHeight,0);renderer.render(scene,camera);
 if(animator?.current){const a=animator.current;$('timeline').value=a.time;$('time').textContent=a.time.toFixed(2)+' / '+a.getClip().duration.toFixed(2)+' 秒';}
 frames++;elapsed+=dt;if(elapsed>1){$('stats').textContent=Math.round(frames/elapsed)+' FPS · '+renderer.info.render.triangles.toLocaleString()+' 三角面';frames=0;elapsed=0;}
}
requestAnimationFrame(frame);
try{const r=await fetch(diagnostic?'qa/rig/preview-catalog.json':'assets/models/chars/catalog.json?v=20261203-v4b');if(!r.ok)throw Error('人物原生动作尚未准备完成');catalog=await r.json();
 $('character').replaceChildren(...catalog.map(c=>{const o=new Option(c.name+(c.url?'':'（待验收）'),c.id);o.disabled=!c.url;return o;}));
 const available=catalog.find(c=>c.url&&c.id===params.get('character'))||catalog.find(c=>c.url);if(available){$('character').value=available.id;await load(available.id);}else $('status').textContent='两位样板尚未通过验收，未加载替代人物';
}catch(e){fail(e);}
window.nativePreview={get animator(){return animator;},get root(){return current;},get secondary(){return secondary;},get metadata(){return currentMetadata;},renderer,camera,scene};
})();

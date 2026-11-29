/* Shares the game's animation mapping and rest-pose retargeting. */
const WX = {}, Y=new THREE.Vector3(0,1,0);
THREE.ColorManagement.legacyMode=false;
const loader=new THREE.GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const scene=new THREE.Scene();scene.background=new THREE.Color('#151722');
const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.ACESFilmicToneMapping;document.getElementById('viewer').append(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xeaf2ff,0x494032,1.8));
const light=new THREE.DirectionalLight(0xffe5c5,2.4);light.position.set(3,5,5);scene.add(light);
const rim=new THREE.DirectionalLight(0x9abfff,1.6);rim.position.set(-3,3,-3);scene.add(rim);
const floor=new THREE.Mesh(new THREE.CircleGeometry(4,64),new THREE.MeshStandardMaterial({color:0x282b32,roughness:.85}));floor.rotation.x=-Math.PI/2;scene.add(floor);
const camera=new THREE.PerspectiveCamera(32,1,.01,100);let current=null,mixer=null,skeleton=null,turn=0,playing=true,selection=0,token=0;
const status=document.getElementById('status'), keys=['idle','walk','run','punch','kick','sword','block','hit','ko','win'];
const {setupAnim,loadAnimLib} = createRigAnimation(loader);
function play(key){if(!current?.anim)return;const a=current.anim.acts[key];if(!a){status.textContent='动作缺失：'+key;return;}const prev=current.anim.cur;a.reset().play();if(prev&&prev!==a)prev.crossFadeTo(a,.18,false);current.anim.cur=a;current.anim.key=key;document.querySelectorAll('[data-action]').forEach(b=>b.classList.toggle('on',b.dataset.action===key));}
function load(i){selection=i;document.getElementById('trial').href='index.html?modelTrial=1&modelFirst='+i;const serial=++token;status.textContent='加载模型和共享动作…';if(current){scene.remove(current.holder);current.holder.traverse(o=>{if(o.isMesh)o.geometry.dispose()});}if(skeleton)scene.remove(skeleton);current=null;
loader.load('assets/models/game/'+['hooded_knight','golden_warrior'][i]+'.glb',gl=>{if(serial!==token)return;const root=gl.scene,holder=new THREE.Group();holder.add(root);scene.add(holder);root.updateMatrixWorld(true);const box=new THREE.Box3().setFromObject(root),h=box.max.y-box.min.y;holder.scale.setScalar(1.8/h);holder.position.y=-box.min.y*holder.scale.x;holder.position.x=-(box.max.x+box.min.x)/2*holder.scale.x;holder.position.z=-(box.max.z+box.min.z)/2*holder.scale.x;
root.traverse(o=>{if(o.isMesh)o.frustumCulled=false});current={holder};setupAnim(current,root);skeleton=new THREE.SkeletonHelper(root);skeleton.visible=document.getElementById('bones').checked;scene.add(skeleton);
loadAnimLib(()=>{if(serial!==token)return;status.textContent=['兜帽骑士','金甲战士'][i]+' · 骨骼已加载 · '+Object.keys(current.anim?.acts||{}).length+' 个动作';play('idle');});
},undefined,e=>{status.textContent='加载失败：'+e.message;});}
const actions=document.getElementById('actions');keys.forEach((key,i)=>{const b=document.createElement('button');b.dataset.action=key;b.textContent=['待机','走路','跑步','拳击','踢腿','挥剑','防御','受击','倒地','胜利'][i];b.onclick=()=>play(key);actions.append(b)});
document.getElementById('model').onchange=e=>load(+e.target.value);document.getElementById('bones').onchange=e=>{if(skeleton)skeleton.visible=e.target.checked};document.getElementById('pause').onclick=e=>{playing=!playing;e.target.textContent=playing?'暂停动作':'继续动作'};
let drag=false,last=0;renderer.domElement.onpointerdown=e=>{drag=true;last=e.clientX;renderer.domElement.setPointerCapture(e.pointerId)};renderer.domElement.onpointermove=e=>{if(drag){turn+=(e.clientX-last)*.01;last=e.clientX}};renderer.domElement.onpointerup=()=>drag=false;
const clock=new THREE.Clock();let frames=0,elapsed=0;function frame(){requestAnimationFrame(frame);const dt=Math.min(clock.getDelta(),.05),el=document.getElementById('viewer'),w=el.clientWidth,h=el.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();camera.position.set(Math.sin(turn)*4.5,1.2,Math.cos(turn)*4.5);camera.lookAt(0,.95,0);if(playing&&current?.anim)current.anim.mixer.update(dt);renderer.render(scene,camera);frames++;elapsed+=dt;if(elapsed>1){document.getElementById('fps').textContent=Math.round(frames/elapsed)+' FPS';frames=0;elapsed=0}}load(0);frame();

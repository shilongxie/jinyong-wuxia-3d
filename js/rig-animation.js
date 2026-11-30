/* Bind-space retargeting. Virtual T references never change skin weights or source files. */
window.createRigAnimation = function(loader, alt) {
const U=new THREE.Vector3(0,1,0), Q=()=>new THREE.Quaternion(), V=()=>new THREE.Vector3();
const alias={pelvis:'hips',spine01:'spine',spine02:'spine1',spine03:'spine2',lclavicle:'leftshoulder',rclavicle:'rightshoulder',lupperarm:'leftarm',rupperarm:'rightarm',lforearm:'leftforearm',rforearm:'rightforearm',lhand:'lefthand',rhand:'righthand',lthigh:'leftupleg',rthigh:'rightupleg',lcalf:'leftleg',rcalf:'rightleg',lfoot:'leftfoot',rfoot:'rightfoot',neck01:'neck',necktwist01:'neck',ltoebase:'lefttoebase',rtoebase:'righttoebase'};
for(const[s,p]of [['left','l'],['right','r']])for(const f of ['thumb','index','middle','ring','pinky'])for(const i of [1,2,3])alias[p+(f==='middle'?'mid':f)+i]=s+'hand'+f+i;
const boneKey=n=>{const k=n.toLowerCase().replace(/mixamorig\d*[:_]?/,'').replace(/[\s:._\-]/g,'');return alias[k]||k;};
const MAJOR=['hips','spine','spine1','spine2','neck','head',...['left','right'].flatMap(s=>['shoulder','arm','forearm','hand','upleg','leg','foot','toebase'].map(n=>s+n))];
MAJOR.push(...['left','right'].flatMap(s=>['thumb','index','middle','ring','pinky'].flatMap(f=>[1,2,3].map(i=>s+'hand'+f+i))));
const next={hips:'spine',spine:'spine1',spine1:'spine2',spine2:'neck',neck:'head'};
['left','right'].forEach(s=>Object.assign(next,{[s+'shoulder']:s+'arm',[s+'arm']:s+'forearm',[s+'forearm']:s+'hand',[s+'hand']:s+'handmiddle1',[s+'upleg']:s+'leg',[s+'leg']:s+'foot',[s+'foot']:s+'toebase'}));
for(const s of ['left','right'])for(const f of ['thumb','index','middle','ring','pinky'])for(const i of [1,2,3])next[s+'hand'+f+i]=s+'hand'+f+(i+1);
function rig(root){
 root.updateMatrixWorld(true);const bones={};let waist=false;root.traverse(o=>{if(o.name.toLowerCase()==='waist')waist=true;});root.traverse(o=>{let k=boneKey(o.name);if(waist){const n=o.name.toLowerCase();if(n==='waist')k='spine';if(n==='spine01')k='spine1';if(n==='spine02')k='spine2';}if(MAJOR.includes(k)||/hand(?:middle|index)/.test(k))bones[k]=o;});
 const pos=k=>bones[k]?.getWorldPosition(V());
 const x=(pos('leftupleg')||pos('leftarm')).sub(pos('rightupleg')||pos('rightarm'));x.y=0;x.normalize();const z=x.clone().cross(U).normalize();
 const space=Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,U,z)),inv=space.clone().invert(),rest={},canon={};
 for(const k of MAJOR){const bone=bones[k];if(!bone)continue;const w=bone.getWorldQuaternion(Q()),p=bone.getWorldPosition(V());rest[k]={q:bone.quaternion.clone(),p:bone.position.clone(),wp:p.clone(),w};
  let d=next[k]&&pos(next[k]),desired;
  if(k==='hips'||/^spine|^neck/.test(k))desired=U.clone();
  if(/shoulder|arm|hand$/.test(k))desired=new THREE.Vector3(k.startsWith('left')?1:-1,0,0).applyQuaternion(space);
  if(/hand(?!thumb)(?:index|middle|ring|pinky)/.test(k))desired=new THREE.Vector3(k.startsWith('left')?1:-1,0,0).applyQuaternion(space);
  if(/upleg|(?:left|right)leg$/.test(k))desired=U.clone().negate();
  const c=w.clone();if(d&&desired){d.sub(p).normalize();if(d.lengthSq()>.5)c.premultiply(Q().setFromUnitVectors(d,desired));}
  canon[k]=inv.clone().multiply(c);
 }
 const height=(pos('head')?.y||1)-Math.min(pos('leftfoot')?.y||0,pos('rightfoot')?.y||0);
 return {root,bones,rest,canon,space,inv,height};
}
const LOOPS=new Set(['idle_fight','walk_fwd','walk_back','strafe','run','block','swordIdle']);
const ALIASES={idle:'idle_fight',walk:'walk_fwd',punch:'jab',punch2:'hook',kick:'finisher_kick',kick2:'finisher_kick',sword:'slash_1',swordLight:'slash_1',swordHeavy:'great_slash_3',hit:'hit_head',hit2:'hit_body',tumble:'knockdown',ko:'defeat',win:'victory',finger:'palm'};
const NAMES=['idle_fight','walk_fwd','walk_back','strafe','run','jump','jab','hook','finisher_kick','slash_1','slash_2','slash_spin','great_slash_1','great_slash_2','great_slash_3','palm','cast','hit_head','hit_body','stagger_back','interrupted','knockdown','get_up','block','dodge','ult_pose','victory','defeat','swordIdle'];
NAMES.push(...['duanyu','qiaofeng','duanyanqing','limochou','liqiushui','daiqisi','jinlun','meichaofeng','hooded_knight','golden_warrior'].map(id=>'ult_pose_'+id));
const CLIPS=Object.fromEntries([...NAMES.map(k=>[k,[k,0,null,LOOPS.has(k)]]),...Object.entries(ALIASES).map(([k,n])=>[k,[n,0,null,LOOPS.has(n)]])]);
const ANIM=window.__ANIM={url:'assets/anim/shared_unarmed.glb',src:null,wait:[],loading:false};
function loadAnimLib(cb){if(ANIM.src)return cb();ANIM.wait.push(cb);if(ANIM.loading)return;ANIM.loading=true;
 const load=url=>new Promise((resolve,reject)=>loader.load(url,resolve,undefined,reject));
 Promise.all([load(ANIM.url),load('assets/anim/shared_sword.glb')]).then(gs=>{
  ANIM.src={};for(const g of gs){const R=rig(g.scene);for(const c of g.animations)ANIM.src[c.name]={clip:c,R};}
  ANIM.wait.splice(0).forEach(f=>f());
 }).catch(e=>{ANIM.loading=false;console.error('动作库加载失败',e);});
}
function bake(entry,key,T,a,b){
 const S=entry.R,source=b==null?entry.clip.clone():THREE.AnimationUtils.subclip(entry.clip,key,Math.round(a*30),Math.round(b*30),30);source.name=key;
 const mixer=new THREE.AnimationMixer(S.root),act=mixer.clipAction(source);act.setLoop(THREE.LoopOnce,1);act.clampWhenFinished=true;act.play();
 const depth=o=>{let d=0;while(o.parent){d++;o=o.parent;}return d;};
 const order=MAJOR.filter(k=>S.bones[k]&&T.bones[k]).sort((a,b)=>depth(T.bones[a])-depth(T.bones[b]));
 const socket=T.root.getObjectByName('greatSwordSocket'),sq=[];
 const times=[],values=Object.fromEntries(order.map(k=>[k,[]])),hp=[],count=Math.max(2,Math.ceil(source.duration*30));
 for(let i=0;i<=count;i++){
  const t=source.duration*i/count;times.push(t);mixer.setTime(t);S.root.updateMatrixWorld(true);
  for(const k of order){const bone=T.bones[k],world=T.space.clone().multiply(S.inv.clone().multiply(S.bones[k].getWorldQuaternion(Q()))).multiply(S.canon[k].clone().invert()).multiply(T.canon[k]);
   bone.quaternion.copy(bone.parent.getWorldQuaternion(Q()).invert().multiply(world));bone.updateMatrixWorld(true);bone.quaternion.toArray(values[k],i*4);
  }
  if(socket&&entry.clip.name.startsWith('great_')){const dir=S.bones.righthand.getWorldPosition(V()).sub(S.bones.lefthand.getWorldPosition(V())).normalize().applyQuaternion(S.inv).applyQuaternion(T.space);const world=Q().setFromUnitVectors(U,dir);socket.parent.getWorldQuaternion(Q()).invert().multiply(world).toArray(sq,i*4);}
  const p=T.rest.hips.p.clone();p.y+=(S.bones.hips.getWorldPosition(V()).y-S.rest.hips.wp.y)*(T.height/S.height)/T.bones.hips.parent.getWorldScale(V()).y;p.toArray(hp,i*3);
 }
 mixer.stopAllAction();mixer.uncacheRoot(S.root);
 for(const R of [S,T]){for(const k of Object.keys(R.rest)){R.bones[k].quaternion.copy(R.rest[k].q);R.bones[k].position.copy(R.rest[k].p);}R.root.updateMatrixWorld(true);}
 const tracks=order.map(k=>new THREE.QuaternionKeyframeTrack(T.bones[k].name+'.quaternion',times,values[k]));
 if(sq.length)tracks.push(new THREE.QuaternionKeyframeTrack('greatSwordSocket.quaternion',times,sq));
 tracks.push(new THREE.VectorKeyframeTrack(T.bones.hips.name+'.position',times,hp));return new THREE.AnimationClip(key,source.duration,tracks);
}
function setupAnim(v,root){loadAnimLib(()=>{if(v.disposed)return;const T=rig(root);if(!T.bones.hips||!T.bones.rightarm)return;const mixer=new THREE.AnimationMixer(root),acts={};
 for(const key in CLIPS){const [name,a,b,loop]=CLIPS[key],entry=ANIM.src[name];if(!entry)continue;const action=mixer.clipAction(bake(entry,key,T,a,b));action.loop=loop?THREE.LoopRepeat:THREE.LoopOnce;action.clampWhenFinished=!loop;acts[key]=action;}
 // Hold the same two-hand guard while locomotion animates the legs.
 if(v.twoHand&&acts.swordIdle){const guard=acts.swordIdle.getClip().tracks.filter(t=>/Spine|Shoulder|Arm|Hand|greatSwordSocket/i.test(t.name)&&t.name.endsWith('.quaternion'));
 for(const key of ['walk','run','jump','block','win']){if(!acts[key])continue;const original=acts[key].getClip(),names=new Set(guard.map(t=>t.name));const tracks=original.tracks.filter(t=>!names.has(t.name));for(const t of guard){const q=Array.from(t.createInterpolant().evaluate(.3));tracks.push(new THREE.QuaternionKeyframeTrack(t.name,[0,original.duration],[...q,...q]));}const a=mixer.clipAction(new THREE.AnimationClip(key+'Guard',original.duration,tracks));a.loop=acts[key].loop;a.clampWhenFinished=acts[key].clampWhenFinished;acts[key]=a;}}
 v.anim={mixer,acts,rig:T,cur:null,key:'',lastAct:null,alt:0};acts.idle.play();v.anim.cur=acts.idle;v.anim.key='idle';if(v.onRigReady)v.onRigReady();
});}
function setupBaked(v,root,clips){
 const mixer=new THREE.AnimationMixer(root),acts={};for(const c of clips){const action=mixer.clipAction(c);action.loop=LOOPS.has(c.name)?THREE.LoopRepeat:THREE.LoopOnce;action.clampWhenFinished=!LOOPS.has(c.name);acts[c.name]=action;}
 if(v.twoHand&&acts.swordIdle){
  const guard=acts.swordIdle.getClip().tracks.filter(t=>/Spine|Shoulder|Arm|Hand/i.test(t.name)&&t.name.endsWith('.quaternion'));
  for(const key of ['walk_fwd','walk_back','strafe','run','jump','block','victory']){if(!acts[key])continue;const original=acts[key].getClip(),names=new Set(guard.map(t=>t.name)),tracks=original.tracks.filter(t=>!names.has(t.name));for(const t of guard){const q=Array.from(t.createInterpolant().evaluate(.3));tracks.push(new THREE.QuaternionKeyframeTrack(t.name,[0,original.duration],[...q,...q]));}const a=mixer.clipAction(new THREE.AnimationClip(key+'Guard',original.duration,tracks));a.loop=acts[key].loop;a.clampWhenFinished=acts[key].clampWhenFinished;acts[key]=a;}
 }
 for(const [alias,name]of Object.entries(ALIASES))if(acts[name])acts[alias]=acts[name];
 if(!acts.idle_fight)throw Error('Baked model missing fighting idle');const idle=acts.idle_fight;v.anim={mixer,acts,rig:rig(root),cur:idle,key:'idle_fight',lastAct:null,alt:0,baked:true};idle.play();v.onRigReady?.();
}
return {setupAnim,setupBaked,loadAnimLib,boneKey,rig,bake};
};

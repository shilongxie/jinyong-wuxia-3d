const fs=require('fs'),vm=require('vm'),path=require('path');
const dir=path.resolve(__dirname,'..');
const ctx=vm.createContext({console,ArrayBuffer,TextDecoder,TextEncoder,URL,Blob,setTimeout,clearTimeout,atob:s=>Buffer.from(s,'base64').toString('binary')});ctx.window=ctx;ctx.WX={};
for(const file of ['lib/three-r161.bundle.js','lib/meshopt_decoder.js','js/rig-animation.js','js/rig-constraints.js','js/fx/grounding.js'])vm.runInContext(fs.readFileSync(dir+'/'+file,'utf8'),ctx);
function data(p){const b=fs.readFileSync(dir+'/'+p),j=JSON.parse(b.toString('utf8',20,20+b.readUInt32LE(12)));delete j.materials;delete j.textures;delete j.images;(j.meshes||[]).forEach(m=>m.primitives.forEach(p=>delete p.material));let js=Buffer.from(JSON.stringify(j));js=Buffer.concat([js,Buffer.alloc((4-js.length%4)%4,32)]);const bin=b.subarray(20+b.readUInt32LE(12)),head=Buffer.alloc(20);head.write('glTF');head.writeUInt32LE(2,4);head.writeUInt32LE(20+js.length+bin.length,8);head.writeUInt32LE(js.length,12);head.write('JSON',16);const o=Buffer.concat([head,js,bin]);return o.buffer.slice(o.byteOffset,o.byteOffset+o.byteLength)}
ctx.process=process;ctx.read=data;ctx.models=process.argv.slice(2);if(!ctx.models.length)ctx.models=['models/duanyu_anim.glb','models/qiaofeng.glb','models/meichaofeng.glb','models/duanyanqing.glb','models/limochou.glb','models/liqiushui.glb','models/daiqisi.glb','models/jinlun.glb','assets/models/game/hooded_knight.glb','assets/models/game/golden_warrior_grounded.glb'];
vm.runInContext(`
const loader=new THREE.GLTFLoader().setMeshoptDecoder(MeshoptDecoder);loader.load=(p,cb)=>loader.parse(read(p),'',cb,console.error);
const parse=p=>new Promise(r=>loader.load(p,r));
(async()=>{for(const file of models){
 const gl=await parse(file),m=gl.scene,root=new THREE.Group(),visual=new THREE.Group();root.add(visual);visual.add(m);
 root.position.set(3,0,-2);root.scale.setScalar(file.includes('jinlun')?1.08:1);
 const box=new THREE.Box3().setFromObject(m,true);visual.scale.setScalar(1.15/(box.max.y-box.min.y));
 WX.Grounding.snapModelToGround(visual,0);
 const grounder=new WX.Grounding.FootGrounder(visual),v={};
 if(file.includes('golden'))RigConstraints.attach(v,m);
 const lib=createRigAnimation(loader);await new Promise(r=>{v.onRigReady=r;lib.setupAnim(v,m)});
 let worst=0;const clips={};
 for(const key of [file.includes('golden')?'swordIdle':'idle','walk','punch','swordHeavy','hit']){
  v.anim.mixer.stopAllAction();v.anim.key=key;const a=v.anim.acts[key];a.reset().play();let err=0;
  for(let i=0;i<=60;i++){
   v.anim.mixer.setTime(a.getClip().duration*i/60);RigConstraints.apply(v);
   grounder.update(1/60,false);err=Math.max(err,Math.abs(grounder.minY()));
  }
  // A stopped pose must converge to the floor without touching physics or bones.
  for(let n=0;n<45;n++)grounder.update(1/60,false);
  const settled=grounder.minY();if(!Number.isFinite(settled)||Math.abs(settled)>.008)throw Error(file+' '+key+' sole error '+settled);
  if(err>.0081)throw Error(file+' '+key+' moving sole error '+err);
  clips[key]={movingError:+err.toFixed(4),settledError:+settled.toFixed(5)};worst=Math.max(worst,err);
 }
 const before=root.position.clone();root.position.y=1;grounder.update(.25,true);root.updateMatrixWorld(true);
 if(root.position.y!==1)throw Error('Grounder changed physics');
 const airY=grounder.minY();if(airY<.7)throw Error('Jump was pinned to floor '+file);
 if(Math.abs(visual.position.y-grounder.base)>Math.abs(grounder.fix)+1e-6)throw Error('Bad airborne correction');
 console.log(JSON.stringify({file,samples:grounder.samples.length,feet:grounder.bones.length,worst:+worst.toFixed(4),clips}));
}})().catch(e=>{console.error(e);process.exitCode=1});
`,ctx);

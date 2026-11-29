const fs=require('fs'),vm=require('vm'),path=require('path');
const dir=path.resolve(__dirname,'..');
const ctx=vm.createContext({console,ArrayBuffer,TextDecoder,TextEncoder,URL,Blob,setTimeout,clearTimeout,atob:s=>Buffer.from(s,'base64').toString('binary')});ctx.window=ctx;ctx.WX={};
for(const file of ['lib/three-r161.bundle.js','lib/meshopt_decoder.js','js/rig-animation.js','js/rig-constraints.js','js/fx/grounding.js','js/camera/framing.js'])vm.runInContext(fs.readFileSync(dir+'/'+file,'utf8'),ctx);
function data(p){const b=fs.readFileSync(dir+'/'+p),j=JSON.parse(b.toString('utf8',20,20+b.readUInt32LE(12)));delete j.materials;delete j.textures;delete j.images;(j.meshes||[]).forEach(m=>m.primitives.forEach(p=>delete p.material));let js=Buffer.from(JSON.stringify(j));js=Buffer.concat([js,Buffer.alloc((4-js.length%4)%4,32)]);const bin=b.subarray(20+b.readUInt32LE(12)),head=Buffer.alloc(20);head.write('glTF');head.writeUInt32LE(2,4);head.writeUInt32LE(20+js.length+bin.length,8);head.writeUInt32LE(js.length,12);head.write('JSON',16);const o=Buffer.concat([head,js,bin]);return o.buffer.slice(o.byteOffset,o.byteOffset+o.byteLength)}
ctx.process=process;ctx.read=data;ctx.models=process.argv.slice(2);if(!ctx.models.length)ctx.models=['models/duanyu_anim.glb','models/qiaofeng.glb','models/meichaofeng.glb','models/duanyanqing.glb','models/limochou.glb','models/liqiushui.glb','models/daiqisi.glb','models/jinlun.glb','assets/models/game/hooded_knight.glb','assets/models/game/golden_warrior_grounded.glb'];
vm.runInContext(`
const loader=new THREE.GLTFLoader().setMeshoptDecoder(MeshoptDecoder);loader.load=(p,cb)=>loader.parse(read(p),'',cb,console.error);
const parse=p=>new Promise(r=>loader.load(p,r));
(async()=>{let cases=0;for(const file of models){
 const gl=await parse(file),root=new THREE.Group(),visual=new THREE.Group();root.add(visual);visual.add(gl.scene);
 const box=new THREE.Box3().setFromObject(gl.scene,true);visual.scale.setScalar(1.15/(box.max.y-box.min.y));
 root.position.set(-.7,0,.4);WX.Grounding.snapModelToGround(visual,0);const bounds=new WX.Framing.Bounds(gl.scene),v={};
 if(file.includes('golden'))RigConstraints.attach(v,gl.scene);
 const lib=createRigAnimation(loader);await new Promise(r=>{v.onRigReady=r;lib.setupAnim(v,gl.scene)});
 const camera=new THREE.PerspectiveCamera(40,2.16,.05,1200),framer=new WX.Framing.Framer(camera);
 for(const key of ['idle','walk','swordHeavy','hit','kick']){
  v.anim.mixer.stopAllAction();v.anim.key=key;const a=v.anim.acts[key];a.reset().play();
  for(let frame=0;frame<=4;frame++){
   v.anim.mixer.setTime(a.getClip().duration*frame/4);RigConstraints.apply(v);root.updateMatrixWorld(true);
   const points=[...bounds.update()];
   // Conservative bound contains actual animated skin samples, not just bones.
   const enclosure=new THREE.Box3().setFromPoints(points);const p=new THREE.Vector3();
   gl.scene.traverse(m=>{if(!m.isSkinnedMesh)return;m.skeleton.update();for(let i=0;i<m.geometry.attributes.position.count;i+=101){m.getVertexPosition(i,p).applyMatrix4(m.matrixWorld);if(!enclosure.clone().expandByScalar(.0001).containsPoint(p))throw Error('Skin outside bounds '+file);}});
   if(v.twoHand)points.push(v.twoHand.tip.getWorldPosition(new THREE.Vector3()));
   for(const [width,height] of [[844,390],[932,430],[667,375],[390,844],[960,540]]){
    camera.aspect=width/height;camera.updateProjectionMatrix();camera.position.set(0,1.2,3);const target=new THREE.Vector3(0,.65,0);camera.lookAt(target);
    const rect=WX.Framing.safeRect(width,height,true);framer.distance=0;framer.fit(points,target,1/60,rect,width,height);
    for(const point of points){const q=point.clone().project(camera);if(q.x<rect.left-.001||q.x>rect.right+.001||q.y<rect.bottom-.001||q.y>rect.top+.001||q.z>1||q.z< -1)throw Error('Unsafe projection '+file+' '+key+' '+q.toArray());}
    cases++;
   }
  }
 }
 console.log(JSON.stringify({file,groups:bounds.groups.length,cases}));
}console.log('PASS projection and animated skin bounds: '+cases+' cases');})().catch(e=>{console.error(e);process.exitCode=1});
`,ctx);

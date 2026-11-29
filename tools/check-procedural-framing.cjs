const fs=require('fs'),vm=require('vm');
const gradient={addColorStop(){}};
const context=new Proxy({createRadialGradient:()=>gradient,createLinearGradient:()=>gradient},{get:(o,k)=>k in o?o[k]:()=>{}});
const canvas=()=>({width:128,height:128,getContext:()=>context,style:{}});
const ctx=vm.createContext({console,navigator:{userAgent:'',deviceMemory:8,hardwareConcurrency:8},matchMedia:()=>({matches:false}),location:{search:''},URLSearchParams,document:{getElementById:canvas,createElement:canvas}});ctx.window=ctx;
for(const p of ['lib/three-r161.bundle.js','js/core.js','js/chars.js','js/model-trials.js','js/rig-animation.js','js/camera/framing.js','js/view.js'])vm.runInContext(fs.readFileSync(p,'utf8'),ctx);
vm.runInContext(`
let cases=0;const camera=new THREE.PerspectiveCamera(40,2.16,.05,1200),framer=new WX.Framing.Framer(camera),rect=WX.Framing.safeRect(852,393,true);
for(const def of WX.CHARS){
 const rig=WX.V.makeRig(def), bounds=new WX.Framing.RigidBounds(rig.hip);
 for(const state of ['idle','walk','hit','tumble','act'])for(const frame of [0,8,16]){
  WX.G.frame=frame;const f={def,p:{x:-1,y:state==='tumble'?3:0,z:0},v:{x:.15,y:0,z:0},yaw:frame*.1,state,scale:def.scale||1,action:state==='act'?{pose:def.weapon?'sword':'kick',t:frame,dur:24}:null};
  WX.V.poseRig(rig,f);rig.root.updateMatrixWorld(true);const points=bounds.update();
  camera.position.set(0,1.1,3);const target=new THREE.Vector3(0,.7,0);camera.lookAt(target);framer.distance=0;
  framer.fit(points,target,1/60,rect,852,393);
  for(const point of points){const q=point.clone().project(camera);if(q.x<rect.left-.001||q.x>rect.right+.001||q.y<rect.bottom-.001||q.y>rect.top+.001)throw Error('Procedural clipping '+def.id+' '+state);}
  cases++;
 }
}
console.log('PASS: '+WX.CHARS.length+' procedural/fallback rigs, '+cases+' projection cases including kick, weapon, cloth and airborne tumble');
`,ctx);

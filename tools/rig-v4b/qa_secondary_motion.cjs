/* CPU-only geometry fixture, not an iPhone/Safari performance measurement. */
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const {performance}=require('node:perf_hooks'),THREE=require('three');
const cwd=path.resolve(__dirname,'../..'),context={THREE,WX:{}};
vm.runInNewContext(fs.readFileSync(path.join(cwd,'js/secondary-motion.js'),'utf8'),context);
const SecondaryMotion=context.WX.SecondaryMotion;
const bone=(name,parent,pos)=>{const b=new THREE.Bone();b.name=name;b.position.fromArray(pos);parent.add(b);return b;};
function fixture(mirror=1,low=false){
 const root=new THREE.Group(),hips=bone('mixamorigHips',root,[0,1,0]),primary=[hips];
 const colliders=[];
 for(const [side,x] of [['Left',.105],['Right',-.105]]){
  const thigh=bone('mixamorig'+side+'UpLeg',hips,[x,-.08,0]),knee=bone('mixamorig'+side+'Leg',thigh,[0,-.4,0]),foot=bone('mixamorig'+side+'Foot',knee,[0,-.4,.035]);
  primary.push(thigh,knee,foot);colliders.push({startBone:thigh.name,endBone:knee.name,radius:.065,padding:.005},{startBone:knee.name,endBone:foot.name,radius:.055,padding:.005});
 }
 const chains=[],auxiliaryBones=[];
 function chain(id,parent,origin,lengths){
  const nodes=[];let prev=parent;
  for(const [i,len] of lengths.entries()){
   const b=bone(id+'_'+String(i+1).padStart(2,'0'),prev,i?[0,-lengths[i-1],0]:origin);
   auxiliaryBones.push(b.name);nodes.push({name:b.name,tip:[0,-len,0],maxAngleDeg:42,radius:.008});prev=b;
  }
  chains.push({id,bones:nodes,stiffness:110,damping:11,gravity:[0,-.16,0],wind:[.02,0,.025]});
 }
 chain('cloth_front',hips,[0,-.10,.17],[.15,.15,.15]);
 chain('cloth_back',hips,[0,-.10,-.17],[.15,.15,.15]);
 chain('cloth_left',hips,[.225,-.10,0],[.15,.15,.15]);
 chain('cloth_right',hips,[-.225,-.10,0],[.15,.15,.15]);
 const shoulderL=bone('mixamorigLeftShoulder',hips,[.16,.35,0]),shoulderR=bone('mixamorigRightShoulder',hips,[-.16,.35,0]);primary.push(shoulderL,shoulderR);
 chain('sleeve_L',shoulderL,[.16,0,0],[.095,.085]);chain('sleeve_R',shoulderR,[-.16,0,0],[.095,.085]);
 const head=bone('mixamorigHead',hips,[0,.55,0]);primary.push(head);chain('hair_back',head,[0,0,-.12],[.1,.1,.1]);
 root.rotation.y=mirror<0?Math.PI:0;root.updateMatrixWorld(true);
 const definition={auxiliaryBones,protectedBones:primary.map(x=>x.name),chains,colliders,fixedStep:1/90};
 const spring=new SecondaryMotion(root,definition,{low});
 return {root,primary,spring,definition,hips};
}
function snapshot(primary){return primary.map(b=>({name:b.name,p:b.position.toArray(),q:b.quaternion.toArray(),s:b.scale.toArray()}));}
function frame(f,t,dt=1/60){f.spring.prepare();f.root.position.x=Math.sin(t*1.9)*.05;f.root.rotation.y+=Math.sin(t*.3)*.001;f.spring.update(dt);}
function finitePose(f){for(const n of f.spring.nodes){assert(n.bone.quaternion.toArray().every(Number.isFinite));assert(Math.abs(n.bone.quaternion.length()-1)<1e-7);assert(n.tail.toArray().every(Number.isFinite));}}
function capsulePenetration(f){
 let max=0;const h=new THREE.Vector3(),p=new THREE.Vector3(),axis=new THREE.Vector3(),delta=new THREE.Vector3(),closest=new THREE.Vector3();
 for(const n of f.spring.nodes){n.bone.getWorldPosition(h);for(const c of f.spring.colliders)for(const t of [.5,1]){p.copy(h).lerp(n.tail,t);axis.subVectors(c.pb,c.pa);const k=THREE.MathUtils.clamp(delta.subVectors(p,c.pa).dot(axis)/Math.max(1e-12,axis.lengthSq()),0,1);closest.copy(c.pa).addScaledVector(axis,k);max=Math.max(max,c.worldRadius+n.radius-p.distanceTo(closest));}}
 return max;
}
const a=fixture(1),b=fixture(-1),primaryA=snapshot(a.primary),primaryB=snapshot(b.primary);
assert.equal(a.spring.nodes.length,19);assert.equal(b.spring.nodes.length,19);assert.notStrictEqual(a.spring.nodes[0].tail,b.spring.nodes[0].tail);
for(let i=0;i<240;i++){frame(a,i/60);frame(b,i/60);}
finitePose(a);finitePose(b);assert.deepEqual(snapshot(a.primary),primaryA);assert.deepEqual(snapshot(b.primary),primaryB);
const collisionMax=capsulePenetration(a);assert(collisionMax<.004,'test fixture cloth proxy should remain outside legs');
const collision=fixture(),front=collision.spring.nodes[0];front.bone.position.set(.105,-.1,.1);collision.spring.reset();front.tail.set(.105,.75,0);collision.spring.update(1/60);assert(collision.spring.stats.collisionProjections>0,'forced cloth/leg overlap must execute collision correction');const forcedCollisionMax=capsulePenetration(collision);assert(forcedCollisionMax<.006,'feasible forced overlap should be corrected within 6mm');
const beforeOther=b.spring.nodes[0].tail.clone();a.root.position.x=4;a.spring.update(1/60);assert(b.spring.nodes[0].tail.equals(beforeOther));assert(a.spring.nodes[0].velocity.length()<.01,'teleport resets old momentum before one gravity step');
const malicious=new SecondaryMotion(a.root,{chains:[{bones:[{name:'mixamorigHips',tip:[0,.1,0]},{name:'missing',tip:[0,.1,0]},{name:'cloth_front_01'}]}]});assert.equal(malicious.nodes.length,0);assert.equal(malicious.skipped.length,3);malicious.dispose();malicious.update(1/60);
const low=fixture(1,true);low.spring.update(.2);assert(low.spring.stats.steps<=2);finitePose(low);low.spring.prepare();low.spring.update(0);finitePose(low);
a.spring.reset();assert(a.spring.nodes.every(n=>n.velocity.lengthSq()===0));
// Warm JIT, then record complete two-character solver updates including prepare,
// matrix propagation and four capsules per character (38 simulated bones).
const perfA=fixture(1),perfB=fixture(-1),samples=[];
for(let i=0;i<300;i++){frame(perfA,i/60);frame(perfB,i/60);}
for(let i=0;i<2400;i++){const start=performance.now();frame(perfA,(i+300)/60);frame(perfB,(i+300)/60);samples.push(performance.now()-start);}
samples.sort((x,y)=>x-y);
const avg=samples.reduce((x,y)=>x+y,0)/samples.length,p95=samples[Math.floor(samples.length*.95)],p99=samples[Math.floor(samples.length*.99)];
assert(p95<2,'desktop Node fixture p95 budget unexpectedly exceeded 2ms');
perfA.spring.dispose();perfB.spring.dispose();assert.equal(perfA.spring.root,null);assert.equal(perfA.spring.nodes.length,0);
const result={passed:true,engine:'Node + Three.js math, no WebGL rendering',platform:process.platform,arch:process.arch,node:process.version,simulatedCharacters:2,auxiliaryBonesPerCharacter:19,capsulesPerCharacter:4,frames:samples.length,averageMs:avg,p95Ms:p95,p99Ms:p99,fixtureMaxCapsulePenetrationMetres:Math.max(0,collisionMax),forcedOverlapCorrected:true,forcedOverlapRemainingMetres:Math.max(0,forcedCollisionMax),primaryBoneTransformsUnchanged:true,mirrorInstancesIndependent:true,missingAndProtectedBonesSkipped:true,teleportReset:true,lowSubstepsBounded:true,disposed:true,realIPhoneSafariTested:false,limitation:'A coarse segment/capsule spring proxy is not full cloth collision; 2ms on physical iPhone still requires device testing.'};
const output=path.join(cwd,'qa/rig/v4b/secondary-motion-result.json');fs.mkdirSync(path.dirname(output),{recursive:true});fs.writeFileSync(output,JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result,null,2));

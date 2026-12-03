/* Sample the authored blade centerline against the deformed body/garment mesh.
   This catches gross penetrations; it is not a full swept-volume cloth simulation. */
const {chromium}=require('playwright');const fs=require('node:fs/promises');
(async()=>{const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader']});try{
 const page=await browser.newPage();await page.goto('http://127.0.0.1:8766/model-preview-v4.html?diagnostic=1');await page.waitForFunction(()=>window.nativePreview?.animator);await page.selectOption('#character','limochou');await page.waitForFunction(()=>document.querySelector('#status').textContent.includes('26 个原生动作'));
 const report=await page.evaluate(()=>{
  const a=nativePreview.animator,root=nativePreview.root,weapon=root.getObjectByName('native_weapon_socket').children[0],bodies=[],materials=new Map();root.traverse(o=>{if(o.isSkinnedMesh){bodies.push(o);for(const m of Array.isArray(o.material)?o.material:[o.material]){materials.set(m,m.side);m.side=THREE.DoubleSide;}}});
  const hits=[],clips=[];const p=new THREE.Vector3(),q=new THREE.Vector3(),ray=new THREE.Raycaster();
  for(const name of a.actions.keys()){a.playAnim(name);const duration=a.current.getClip().duration;let n=0;
   for(let k=0;k<=16;k++){const time=duration*Math.min(k/16,.995);a.seek(time);root.updateMatrixWorld(true);for(const m of bodies)m.computeBoundingSphere();weapon.localToWorld(p.set(0,.18,0));weapon.localToWorld(q.set(0,.84,0));const length=p.distanceTo(q);ray.set(p,q.sub(p).normalize());ray.near=.001;ray.far=length;const found=ray.intersectObjects(bodies,false);if(found.length){n++;const h=found[0],weights={},si=h.object.geometry.attributes.skinIndex,sw=h.object.geometry.attributes.skinWeight,read=['getX','getY','getZ','getW'];for(const vertex of [h.face.a,h.face.b,h.face.c])for(let i=0;i<4;i++){const bn=h.object.skeleton.bones[si[read[i]](vertex)].name;weights[bn]=(weights[bn]||0)+sw[read[i]](vertex);}hits.push({name,time,distance:h.distance,point:h.point.toArray(),bodyBones:Object.entries(weights).sort((a,b)=>b[1]-a[1]).slice(0,3)});}}
   clips.push({name,samples:17,penetratingSamples:n});
  }
  for(const[m,side]of materials)m.side=side;
  return{test:'authored blade centerline vs deformed body and garment, 17 samples per clip',passed:hits.length===0,clips,hits,limitations:'Does not test blade edge volume or every time between samples; manual front/side review remains required.'};
 });await fs.writeFile('qa/rig/limochou/weapon-clearance.json',JSON.stringify(report,null,2));console.log(JSON.stringify({passed:report.passed,hits:report.hits.length,clips:report.clips.filter(c=>c.penetratingSamples)}));
 }finally{await browser.close();}})().catch(e=>{console.error(e);process.exit(1)});

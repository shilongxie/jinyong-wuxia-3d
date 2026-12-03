const {chromium}=require('playwright');
const fs=require('node:fs/promises');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader']});
 const page=await browser.newPage({viewport:{width:1280,height:720}}),errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:8766/'+(process.argv.includes('--public')?'model-preview.html?v=20261202-rig4':'model-preview-v4.html?diagnostic=1'));
 await page.waitForFunction(()=>window.nativePreview?.animator,{timeout:30000});
 const only=process.argv.find(a=>a.startsWith('--character='))?.split('=')[1];
 const chars=(await page.locator('#character option:not(:disabled)').evaluateAll(xs=>xs.map(x=>({id:x.value,name:x.textContent})))).filter(c=>!only||c.id===only);
 assert.ok(chars.length,'No matching enabled native character');
 const reports=[];
 for(const char of chars){
  await page.selectOption('#character',char.id);
  await page.waitForFunction(id=>document.querySelector('#character').value===id&&window.nativePreview?.animator&&document.querySelector('#status').textContent.includes('个原生动作'),char.id);
  const selectedActions=process.argv.find(a=>a.startsWith('--actions='))?.split('=')[1].split(',');
  const names=(await page.locator('#animation option').evaluateAll(xs=>xs.map(x=>x.value))).filter(n=>!selectedActions||selectedActions.includes(n));
  assert.ok(names.length,'No matching native action');
  const dir='qa/rig/'+char.id;await fs.mkdir(dir,{recursive:true});
  for(const name of names){
   await page.selectOption('#animation',name);
   await page.locator('#play').click();
   const sample=await page.evaluate(name=>{
    const a=nativePreview.animator,root=nativePreview.root,duration=a.current.getClip().duration;
    const bones=[];root.traverse(o=>{if(o.isBone)bones.push(o);});
    const hand=bones.filter(b=>/Hand$/.test(b.name)),foot=bones.filter(b=>/Foot$/.test(b.name));
    const v=new THREE.Vector3();let best=-Infinity,time=duration*.5;const checks=[];
    for(let k=0;k<=16;k++){
     const t=duration*Math.min(k/16,.995);a.seek(t);root.updateMatrixWorld(true);
     const box=new THREE.Box3().setFromObject(root,true),size=box.getSize(new THREE.Vector3());
     if(![...box.min.toArray(),...box.max.toArray()].every(Number.isFinite))throw Error('Non-finite skin bounds '+name);
     if(Math.max(size.x,size.y,size.z)>3.8)throw Error('Excessive mesh stretch '+name);
     if(bones.some(b=>Math.abs(b.quaternion.length()-1)>.002))throw Error('Invalid bone rotation '+name);
     let score=0;
     if(name==='finisher_kick')score=Math.max(...foot.map(b=>b.getWorldPosition(v).y));
     else if(name==='jab'||name==='hook')score=Math.max(...hand.map(b=>{b.getWorldPosition(v);return Math.hypot(v.x,v.z);}));
     else score=-((t-duration*.5)**2);
     if(score>best){best=score;time=t;}
     checks.push({time:t,size:size.toArray(),minY:box.min.y});
    }
    a.seek(time);return {name,duration,screenshotTime:time,bones:bones.length,checks};
   },name);
   // Let the foot grounding settle while the source animation stays paused.
   await page.waitForTimeout(220);
   for(const view of ['front','side']){await page.locator('#'+view).click();await page.waitForFunction(v=>v==='front'?Math.abs(nativePreview.camera.position.x)<.001:Math.abs(nativePreview.camera.position.z)<.001,view);await page.screenshot({path:dir+'/'+name+'-'+view+'.jpg'});}
   reports.push({character:char.id,...sample});
  }
 }
 assert.equal(errors.length,0,errors.join('\n'));
 await fs.writeFile('qa/rig/native-actions-result.json',JSON.stringify({numericalChecksPassed:true,visualReviewRequired:true,realIPhoneTested:false,reports,errors},null,2));
 await browser.close();console.log(JSON.stringify({characters:chars.length,actions:reports.length,numericalChecksPassed:true}));
})().catch(e=>{console.error(e);process.exit(1)});

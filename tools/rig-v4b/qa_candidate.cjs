/* Candidate GLB QA through the existing preview. No formal roster is changed. */
const {chromium}=require('playwright'),fs=require('node:fs/promises'),path=require('node:path'),assert=require('node:assert/strict');
const base='http://127.0.0.1:8766',dir='qa/rig/v4b/qiaofeng/playback';
(async()=>{const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader']});
try{const page=await browser.newPage({viewport:{width:1000,height:900}}),errors=[];page.on('pageerror',e=>errors.push(e.message));
await page.route('**/qa/rig/preview-catalog.json',r=>r.fulfill({contentType:'application/json',body:JSON.stringify([{id:'qiaofeng',name:'乔峰·新骨骼候选（未通过）',url:'assets/models/game/v4/qiaofeng.glb?v=local-v4b',metadata:'assets/models/game/v4/qiaofeng.json?v=local-v4b'}])}));
await page.goto(base+'/model-preview-v4.html?diagnostic=1',{waitUntil:'domcontentloaded'});await page.waitForFunction(()=>window.nativePreview?.animator?.actions.size>=23,{timeout:60000});await fs.mkdir(dir,{recursive:true});
const keys=await page.evaluate(()=>[...nativePreview.animator.actions.keys()]),result=[];
const images=new Set(['idle_fight','jab','hook','finisher_kick','walk_fwd','run','jump','palm','knockdown','guard_walk_back']);
for(const key of keys){await page.evaluate(key=>{const p=nativePreview;p.animator.playAnim(key,{fade:0});p.animator.seek(p.animator.current.getClip().duration*.45);p.root.updateMatrixWorld(true);},key);
const geometry=await page.evaluate(()=>{const root=nativePreview.root,box=new THREE.Box3().setFromObject(root,true),size=box.getSize(new THREE.Vector3());let bones=0;root.traverse(o=>{if(o.isBone)bones++;});return {height:size.y,width:size.x,depth:size.z,bones,finite:[...size].every(Number.isFinite)};});assert(geometry.finite,key+' has invalid bounds');assert.equal(geometry.bones,88);result.push({clip:key,...geometry});
if(images.has(key)){for(const side of ['front','side']){await page.click('#'+side);await page.waitForTimeout(160);await page.screenshot({path:path.join(dir,key+'-'+side+'.jpg'),type:'jpeg',quality:85});}}
}
assert.deepEqual(errors,[]);await fs.writeFile(path.join(dir,'result.json'),JSON.stringify({passed:true,clips:result,errors,physicalIPhoneTested:false},null,2)+'\n');console.log(JSON.stringify({passed:true,clips:result,errors}));
}finally{await browser.close();}})().catch(e=>{console.error(e);process.exit(1)});

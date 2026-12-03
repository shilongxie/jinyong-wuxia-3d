/* Real static GLB gallery QA. Chrome sizes do not substitute for iPhone Safari. */
const { chromium } = require('playwright');
const fs = require('node:fs/promises');
const assert = require('node:assert/strict');
const path = require('node:path');
const OUT = 'qa/replacements', BASE = process.env.GALLERY_QA_BASE || 'http://127.0.0.1:8766/';
const VERSION = '20261203-models';
const EXPECTED = ['duanyu','duanyanqing','liqiushui','daiqisi','jinlun','golden_warrior','hooded_knight'];
const frames = page => page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
async function ready(page,id,mode='body') {
 await page.waitForFunction(({id,mode}) => window.replacementPreview?.root && replacementPreview.readyId===id && replacementPreview.mode===mode, {id,mode}, {timeout:30000});
 await frames(page);
}
async function select(page,id) { await page.selectOption('#character',id); await ready(page,id); }
async function state(page) {
 return page.evaluate(() => {
  const p=replacementPreview, box=new THREE.Box3().setFromObject(p.root,true),size=box.getSize(new THREE.Vector3());
  let bones=0,skins=0,meshes=0,emissive=false;
  p.root.traverse(o=>{bones+=!!o.isBone;skins+=!!o.isSkinnedMesh;if(o.isMesh){meshes++;for(const m of Array.isArray(o.material)?o.material:[o.material])if(m?.emissive&&m.emissive.getHex()!==0)emissive=true;}});
  const projected=[];for(const x of [box.min.x,box.max.x])for(const y of [box.min.y,box.max.y])for(const z of [box.min.z,box.max.z])projected.push(new THREE.Vector3(x,y,z).project(p.camera).toArray());
  const viewer=document.querySelector('#viewer').getBoundingClientRect().toJSON();
  return {id:p.readyId,mode:p.mode,bones,skins,meshes,animationCount:p.animationCount,skinCount:p.skinCount,height:size.y,minY:box.min.y,emissive,projected,memory:{...p.renderer.info.memory},viewer,viewport:{width:innerWidth,height:innerHeight},status:document.querySelector('#status').textContent};
 });
}
function staticCheck(s) {
 assert.equal(s.bones,0);assert.equal(s.skins,0);assert.equal(s.animationCount,0);assert.equal(s.skinCount,0);assert.ok(s.meshes>0);assert.equal(s.emissive,false);
 assert.ok(s.height>1.70&&s.height<1.80,s.id+': body must be normalized to 1.75m');assert.ok(Math.abs(s.minY)<.002,s.id+': feet must be on studio floor');
 assert.ok(s.projected.flat().every(Number.isFinite));
 assert.ok(s.projected.every(v=>Math.abs(v[0])<1&&Math.abs(v[1])<1),s.id+': full model should fit the canvas');
 assert.match(s.status,/静态模型/);
}
function layoutCheck(s,controls) {
 assert.ok(s.viewer.height>100&&s.viewer.bottom<=s.viewport.height+.5,'viewer must have usable space');
 for(const [id,r]of Object.entries(controls))assert.ok(r.x>=-.5&&r.right<=s.viewport.width+.5&&r.y>=-.5&&r.bottom<=s.viewport.height+.5,id+': control outside viewport');
}
(async()=>{
 await fs.mkdir(OUT,{recursive:true});
 const catalog=JSON.parse(await fs.readFile('assets/models/previews/catalog.json','utf8'));
 assert.deepEqual(catalog.map(c=>c.id),EXPECTED);
 assert.equal(catalog.filter(c=>c.weapon).length,3,'Three authored separate weapons must be present');
 const glbMetadata=[];
 for(const def of catalog)for(const [kind,asset]of [['body',def],...(def.weapon?[['weapon',def.weapon]]:[])]){
  const filename=asset.url.split('?')[0],raw=await fs.readFile(filename),j=JSON.parse(raw.subarray(20,20+raw.readUInt32LE(12)).toString());
  assert.equal(j.animations?.length||0,0,filename+': static gallery must not advertise animations');assert.equal(j.skins?.length||0,0);
  const tris=(j.meshes||[]).flatMap(m=>m.primitives).reduce((s,p)=>s+((p.indices!==undefined?j.accessors[p.indices].count:j.accessors[p.attributes.POSITION].count)/3),0);
  assert.ok(raw.length<=8*1024*1024&&tris<=80000);assert.equal(raw.length,asset.bytes);
  glbMetadata.push({id:def.id,kind,file:path.basename(filename),bytes:raw.length,triangles:tris,skins:0,animations:0});
 }
 const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader']});
 const report={passed:false,base:BASE,desktop:[],weapons:[],layouts:[],memory:[],glbMetadata,realIPhoneSafariTested:false};
 try{
  const page=await browser.newPage({viewport:{width:1280,height:720}}),errors=[];page.on('pageerror',e=>errors.push(e.message));
  const requested=[];page.on('request',r=>{if(/\/previews\/.*\.glb/.test(r.url()))requested.push(r.url());});
  await page.goto(BASE+'model-replacements.html?character=duanyu&v='+VERSION);await ready(page,'duanyu');
  assert.equal(await page.locator('#character option').count(),7);assert.equal(requested.length,1,'initial view should lazy load one model only');
  assert.match(await page.locator('.note').innerText(),/骨骼和动作待完成/);
  for(const id of EXPECTED){
   if(id!=='duanyu')await select(page,id);
   for(const view of ['front','side']){
    await page.locator('#'+view).click();await frames(page);const s=await state(page);staticCheck(s);report.desktop.push({view,...s});await page.screenshot({path:OUT+'/'+id+'-'+view+'.jpg'});
   }
  }
  const canvas=page.locator('canvas'),canvasBox=await canvas.boundingBox();
  const dragBefore=await page.evaluate(()=>replacementPreview.camera.position.toArray());
  await page.mouse.move(canvasBox.x+canvasBox.width*.5,canvasBox.y+canvasBox.height*.5);await page.mouse.down();await page.mouse.move(canvasBox.x+canvasBox.width*.5+100,canvasBox.y+canvasBox.height*.5+20,{steps:8});await page.mouse.up();await frames(page);
  const dragAfter=await page.evaluate(()=>replacementPreview.camera.position.toArray());assert.ok(dragAfter.some((v,i)=>Math.abs(v-dragBefore[i])>.1),'drag should orbit around the actual model');
  const distanceBefore=await page.evaluate(()=>replacementPreview.camera.position.distanceTo(new THREE.Box3().setFromObject(replacementPreview.root).getCenter(new THREE.Vector3())));
  await page.mouse.wheel(0,-200);await frames(page);const distanceAfter=await page.evaluate(()=>replacementPreview.camera.position.distanceTo(new THREE.Box3().setFromObject(replacementPreview.root).getCenter(new THREE.Vector3())));
  assert.ok(distanceAfter<distanceBefore,'wheel should zoom in');report.controls={dragOrbit:true,wheelZoom:true,pinchRealDeviceTested:false};
  await page.locator('#back').click();await frames(page);const back=await page.evaluate(()=>replacementPreview.camera.position.z);assert.ok(back<0,'back control must move behind model');
  await page.locator('#rotate').click();assert.equal(await page.locator('#rotate').getAttribute('aria-pressed'),'true');const x=await page.evaluate(()=>replacementPreview.camera.position.x);await page.waitForFunction(x=>Math.abs(replacementPreview.camera.position.x-x)>.01,x);await page.locator('#rotate').click();
  for(const def of catalog.filter(c=>c.weapon)){
   await select(page,def.id);await page.locator('#weapon').click();await ready(page,def.id,'weapon');
   assert.match(await page.locator('#modelInfo').innerText(),/挂点待校准/);assert.equal(await page.locator('#weapon').innerText(),'返回人物');
   report.weapons.push(await state(page));await page.screenshot({path:OUT+'/'+def.id+'-weapon.jpg'});await page.locator('#weapon').click();await ready(page,def.id,'body');
  }
  for(const size of [{width:844,height:390},{width:390,height:844}]){
   await page.setViewportSize(size);await select(page,'hooded_knight');await page.locator('#front').click();await frames(page);
   const s=await state(page),controls=await page.locator('#character,#front,#side,#back,#rotate,#weapon').evaluateAll(xs=>Object.fromEntries(xs.map(x=>[x.id,x.getBoundingClientRect().toJSON()])));staticCheck(s);layoutCheck(s,controls);report.layouts.push({size,state:s,controls});await page.screenshot({path:OUT+'/'+(size.width>size.height?'phone-landscape':'phone-portrait')+'.jpg'});
  }
  await page.setViewportSize({width:1280,height:720});
  for(let i=0;i<12;i++){const id=i%2?'duanyu':'hooded_knight';await select(page,id);report.memory.push(await state(page));}
  for(const id of ['duanyu','hooded_knight']){const rows=report.memory.filter(s=>s.id===id).slice(1);for(const s of rows)assert.deepEqual(s.memory,rows[0].memory,id+': renderer resources must settle to same counts');}
  const bad=await browser.newPage({viewport:{width:844,height:390}});
  await bad.route('**/assets/models/previews/duanyu.glb*',r=>r.fulfill({status:404,body:'intentional missing model QA'}));
  await bad.goto(BASE+'model-replacements.html?character=duanyu&v='+VERSION);await bad.waitForFunction(()=>replacementPreview?.error);
  assert.equal(await bad.evaluate(()=>replacementPreview.root),null);assert.equal(await bad.evaluate(()=>replacementPreview.readyId),null);assert.ok(await bad.locator('#errorRetry').isVisible());assert.match(await bad.locator('#messageText').innerText(),/加载失败/);await bad.screenshot({path:OUT+'/intentional-404.jpg'});await select(bad,'jinlun');await bad.close();report.missingModel={explicitError:true,rootNull:true,proceduralFallback:false,recoveredBySwitch:true};
  const race=await browser.newPage();let release,entered;const gate=new Promise(r=>release=r),started=new Promise(r=>entered=r);
  await race.route('**/assets/models/previews/hooded_knight.glb*',async r=>{entered();await gate;await r.continue();});
  await race.goto(BASE+'model-replacements.html?character=duanyu&v='+VERSION);await ready(race,'duanyu');await race.selectOption('#character','hooded_knight');await started;
  await select(race,'jinlun');const late=race.waitForResponse(r=>r.url().includes('/previews/hooded_knight.glb'));release();await late;const initialFrame=await race.evaluate(()=>replacementPreview.renderer.info.render.frame);await race.waitForFunction(n=>replacementPreview.renderer.info.render.frame>n+20,initialFrame);
  assert.equal(await race.evaluate(()=>replacementPreview.readyId),'jinlun');assert.equal(await race.locator('#character').inputValue(),'jinlun');await race.close();report.staleLoadIgnored=true;
  assert.deepEqual(errors,[]);report.errors=errors;report.passed=true;
 }finally{await browser.close();await fs.writeFile(OUT+'/result.json',JSON.stringify(report,null,2)+'\n');}
 console.log(JSON.stringify({passed:true,models:7,desktopScreenshots:14,weapons:report.weapons.length,mobileLayouts:2,realIPhoneSafariTested:false}));
})().catch(e=>{console.error(e);process.exit(1);});

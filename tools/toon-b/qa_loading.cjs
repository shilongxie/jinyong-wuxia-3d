/* Targeted slow-network loading/cancellation checks, not a repeated combat run. */
const {chromium}=require('playwright'),fs=require('node:fs/promises'),path=require('node:path'),assert=require('node:assert/strict');
const BASE=process.env.QA_URL||'http://localhost:8766/?v=20261203-toon-game2',OUT='qa/toon-b/full-game';
const report={url:BASE,status:'running',networkFixture:{atlasDelayMs:750,stageDelayMs:2500,source:'Unchanged local production bytes delayed at HTTP response; no model/scene quality substitution'},physicalIPhoneTested:false,errors:[],failedRequests:[],checks:{}};
const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));let browser,page;
(async()=>{
 await fs.mkdir(OUT,{recursive:true});browser=await chromium.launch({channel:'chrome',headless:true});page=await browser.newPage({viewport:{width:844,height:390},hasTouch:true,isMobile:true});page.setDefaultTimeout(20000);
 await page.addInitScript(()=>{try{localStorage.setItem('wuxia.quality','medium');localStorage.setItem('wuxia.stage','bamboo');}catch{}});
 page.on('pageerror',e=>report.errors.push(e.message));page.on('requestfailed',r=>report.failedRequests.push({url:r.url(),error:r.failure()?.errorText}));
 const attempts={};
 await page.route(/\/assets\/(?:toon-b\/.*\.webp|stages\/)/,async route=>{
  const url=new URL(route.request().url()),relative=decodeURIComponent(url.pathname).replace(/^.*\/(assets\/(?:toon-b|stages)\/)/,'$1');
  if(!relative.startsWith('assets/toon-b/')&&!relative.startsWith('assets/stages/'))return route.continue();
  attempts[relative]=(attempts[relative]||0)+1;
  const bytes=await fs.readFile(path.resolve(relative)),type=relative.endsWith('.webp')?'image/webp':relative.endsWith('.jpg')?'image/jpeg':relative.endsWith('.glb')?'model/gltf-binary':'application/octet-stream';
  await delay(relative.startsWith('assets/toon-b/')?750:2500);
  try{await route.fulfill({status:200,contentType:type,body:bytes});}catch(error){if(!/closed|handled|Invalid|intercept|cancel/i.test(error.message))throw error;}
 });
 await page.goto(BASE,{waitUntil:'domcontentloaded'});await page.waitForFunction(()=>window.ToonFighter&&WX.V?.stages);
 // Wait for actual title downloads, then use the ordinary Start button to leave.
 await page.waitForFunction(()=>WX.V.stages.requested==='huashan'&&WX.V.stages.downloads.size>0,null,{timeout:15000});
 const titleBefore=await page.evaluate(()=>[...WX.V.stages.downloads].map(r=>r.cacheKey));assert(titleBefore.includes('huashan'));
 await page.locator('#enterBtn').click();await page.waitForFunction(()=>__getViews()[0]?.ready,null,{timeout:15000});
 await page.waitForFunction(()=>![...WX.V.stages.downloads].some(r=>r.cacheKey==='huashan'));
 report.checks.titleDownloadActuallyAborted={before:titleBefore,remaining:await page.evaluate(()=>WX.V.stages.downloads.size),failedHuashanRequests:report.failedRequests.filter(r=>r.url.includes('/stages/huashan/')).length};assert(report.checks.titleDownloadActuallyAborted.failedHuashanRequests>0);
 // A 750ms page response is slower than nine animation frames (375ms).
 // The actor must keep showing a complete page and eventually cross three pages.
 await page.evaluate(()=>{window.__slowAtlasPages=new Set();window.__slowAtlasSamples=[];window.__slowAtlasTimer=setInterval(()=>{const a=__getViews()[0]?.anime;if(a?.mesh?.visible&&a.currentClip==='idle'){const atlas=a.asset.entry.clips.idle.frames[a.currentFrame]?.atlas;if(atlas)__slowAtlasPages.add(atlas);__slowAtlasSamples.push({frame:a.currentFrame,cpu:a.cacheStats.decodedPages,bytes:a.cacheStats.decodedBytes,gpu:a.gpuTextureCount});}},60);});
 await page.waitForFunction(()=>__slowAtlasPages.size>=3,null,{timeout:15000});
 report.checks.slowActorAdvances=await page.evaluate(()=>{clearInterval(__slowAtlasTimer);return{pages:[...__slowAtlasPages],samples:__slowAtlasSamples};});
 assert(report.checks.slowActorAdvances.samples.every(s=>s.cpu<=2&&s.gpu<=2&&s.bytes<=32*1024*1024));
 await page.screenshot({path:path.join(OUT,'loading-main2-preview.png')});console.log('PASS slow first frame and three-page animation; title HTTP requests aborted.');
 // Exercise the real prepare→scan request, cancel it and ensure cache can retry.
 await page.evaluate(()=>{window.__cancelledStageLoad=WX.V.stages.load('bamboo');});
 await page.waitForFunction(()=>[...WX.V.stages.downloads].some(r=>r.cacheKey.startsWith('scan:')),null,{timeout:15000});
 const scanBefore=await page.evaluate(()=>[...WX.V.stages.downloads].map(r=>r.cacheKey));await page.evaluate(()=>WX.V.stages.cancelPending());assert.equal(await page.evaluate(()=>__cancelledStageLoad),null);
 await page.waitForFunction(()=>WX.V.stages.downloads.size===0);report.checks.scanDownloadActuallyAborted={before:scanBefore,failedScanRequests:report.failedRequests.filter(r=>r.url.includes('/stages/scans/')).length};assert(report.checks.scanDownloadActuallyAborted.failedScanRequests>0);
 await page.locator('#stageSelect').selectOption('bamboo');await page.locator('#startBtn').click();await page.waitForFunction(()=>WX.G.phase==='fight'&&!WX.G.stageLoading&&__getViews().length===2&&__getViews().every(v=>v.ready),null,{timeout:25000});
 report.checks.retryStartsFullMatch=await page.evaluate(()=>({stage:WX.V.stages.current.id,actors:__getViews().map(v=>({id:v.f.def.id,ready:v.ready,technique:v.anime.technique,cache:v.anime.cacheStats,gpu:v.anime.gpuTextureCount}))}));assert.equal(report.checks.retryStartsFullMatch.stage,'bamboo');assert(report.checks.retryStartsFullMatch.actors.every(a=>a.ready&&a.technique==='native-3d-cel-atlas'));
 await page.screenshot({path:path.join(OUT,'loading-main2-fight.png')});
 await page.evaluate(()=>{const g=WX.G;window.__slowRetired=__getViews().map(v=>v.anime);g.cine=g.finisher=g.ultIntro=null;g.winner=0;g.wins=[0,0];g.phase='ko';g.koT=1;g.frame=0;g.hitstop=g.slow=0;g.paused=false;for(const f of g.F){f.dead=false;f.hp=f.maxHp;f.hitstun=0;f.action=null;}WX.step();WX.step();});
 await page.waitForFunction(()=>WX.G.round===2&&__getViews().every(v=>v.ready),null,{timeout:15000});report.checks.roundActorsDisposed=await page.evaluate(()=>({disposed:__slowRetired.every(a=>a.disposed&&a.gpuTextureCount===0&&a.cacheStats.pages===0),newActors:__getViews().map(v=>({id:v.f.def.id,ready:v.ready,cpu:v.anime.cacheStats.decodedPages,gpu:v.anime.gpuTextureCount}))}));assert(report.checks.roundActorsDisposed.disposed);
 assert.deepEqual(report.errors,[]);report.assetRequestAttempts=attempts;report.status='passed';report.finishedUTC=new Date().toISOString();await fs.writeFile(path.join(OUT,'loading-main2.json'),JSON.stringify(report,null,2)+'\n');console.log('PASS real scan HTTP cancellation, full-match retry and round disposal.');
})().catch(async e=>{report.status='failed';report.error=e.stack||e.message;console.error(e);if(page){try{report.runtime=await page.evaluate(()=>({phase:WX.G.phase,stage:WX.V.stages.current?.id,requested:WX.V.stages.requested,pending:[...WX.V.stages.downloads].map(r=>r.cacheKey),native:WX.V.nativeStatus()}));await page.screenshot({path:path.join(OUT,'loading-main2-failure.png')});}catch{}}await fs.mkdir(OUT,{recursive:true});await fs.writeFile(path.join(OUT,'loading-main2.json'),JSON.stringify(report,null,2)+'\n');process.exitCode=1;}).finally(async()=>{await browser?.close();});

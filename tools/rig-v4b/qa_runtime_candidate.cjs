/* Actual candidate GLB, two independent fighters, spring-only CPU timings. */
const {chromium}=require('playwright'),fs=require('node:fs/promises'),assert=require('node:assert/strict');
(async()=>{const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader']});
try{const p=await browser.newPage({viewport:{width:1280,height:720}}),errors=[];p.on('pageerror',e=>errors.push(e.message));
const work='assets/models/source/v4b/qiaofeng/',meta=JSON.parse(await fs.readFile(work+'qiaofeng.metadata.json'));meta.bytes=(await fs.stat(work+'qiaofeng_optimized.glb')).size;
await p.route('**/assets/models/chars/qiaofeng.glb*',r=>r.fulfill({path:work+'qiaofeng_optimized.glb',contentType:'model/gltf-binary'}));await p.route('**/assets/models/chars/qiaofeng.json*',r=>r.fulfill({body:JSON.stringify(meta),contentType:'application/json'}));
await p.goto('http://127.0.0.1:8766/?v=local-qiao-runtime',{waitUntil:'domcontentloaded'});
await p.evaluate(async()=>{await WX.V.prepareFighters([0,0]);WX.G.sel=[0,0];WX.startMatch();});await p.waitForFunction(()=>__getViews().length===2&&__getViews().every(v=>v.ready),{timeout:60000});
const sample=await p.evaluate(()=>{const views=__getViews();WX.G.paused=true;const samples=[];
for(let i=0;i<1800;i++){for(const [j,v]of views.entries()){v.rig.root.position.x=Math.sin(i*.01+j)*.4;v.secondary.prepare();v.anim.player.update(1/60);}const start=performance.now();for(const v of views){v.secondary.update(1/60);}samples.push(performance.now()-start);}
samples.sort((a,b)=>a-b);return {nodes:views.map(v=>v.secondary.nodes.length),skipped:views.map(v=>v.secondary.skipped),independent:views[0].secondary!==views[1].secondary,meanMs:samples.reduce((a,b)=>a+b,0)/samples.length,p95Ms:samples[Math.floor(samples.length*.95)],p99Ms:samples[Math.floor(samples.length*.99)],samples:samples.length,method:'Two actual candidate GLB fighter instances; only secondary.update measured, animation and render excluded; desktop Chrome headless',physicalIPhoneTested:false};});
assert.deepEqual(sample.nodes,[19,19]);assert(sample.independent);assert.deepEqual(sample.skipped,[[],[]]);assert.deepEqual(errors,[]);
await fs.writeFile('qa/rig/v4b/qiaofeng/runtime-profile.json',JSON.stringify({...sample,errors},null,2)+'\n');console.log(JSON.stringify(sample));
}finally{await browser.close();}})().catch(e=>{console.error(e);process.exit(1)});

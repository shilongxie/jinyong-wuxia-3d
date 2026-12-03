/* Local diagnostic candidate in the FULL game; this is not a release approval. */
const {chromium}=require('playwright'),fs=require('node:fs/promises');
(async()=>{const b=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader']});try{
const dir='qa/rig/v4b/qiaofeng/battle';await fs.mkdir(dir,{recursive:true});const results=[];
for(const [tag,viewport,touch]of [['desktop',{width:1280,height:720},false],['phone-landscape',{width:844,height:390},true]]){
const p=await b.newPage({viewport,isMobile:touch,hasTouch:touch}),errors=[];p.on('pageerror',e=>errors.push(e.message));
await p.route('https://fonts.googleapis.com/**',r=>r.abort());await p.route('https://fonts.gstatic.com/**',r=>r.abort());
await p.goto('http://127.0.0.1:8766/assets/models/source/v4b/qiaofeng/local-game.html',{waitUntil:'domcontentloaded'});await p.click('#enterBtn');await p.waitForFunction(()=>__getViews()[0]?.ready,{timeout:60000});await p.screenshot({path:dir+'/'+tag+'-select.jpg',type:'jpeg',quality:88});await p.click('#startBtn');await p.waitForFunction(()=>WX.G.phase==='fight'&&__getViews().every(v=>v.ready),{timeout:90000});
await p.keyboard.down('KeyD');await p.waitForTimeout(600);await p.keyboard.up('KeyD');await p.keyboard.press('KeyJ');await p.waitForTimeout(150);await p.screenshot({path:dir+'/'+tag+'-fight1.jpg',type:'jpeg',quality:90});await p.keyboard.press('KeyK');await p.waitForTimeout(200);await p.screenshot({path:dir+'/'+tag+'-fight2.jpg',type:'jpeg',quality:90});
const state=await p.evaluate(()=>({phase:WX.G.phase,ids:WX.G.F.map(f=>f.def.id),status:WX.V.nativeStatus(),touchButtons:document.querySelectorAll('.tbtn').length,legacyRetargetLoaded:[...document.scripts].some(s=>/rig-(animation|constraints)\.js/.test(s.src))}));results.push({tag,viewport,errors,...state});await p.close();}
await fs.writeFile(dir+'/result.json',JSON.stringify({localDiagnosticOnly:true,modelDeformationPassed:false,physicalIPhoneTested:false,results},null,2)+'\n');console.log(JSON.stringify(results));
}finally{await b.close();}})().catch(e=>{console.error(e);process.exit(1)});

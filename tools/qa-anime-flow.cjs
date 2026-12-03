/* Main-site flow QA. Only completed round-end states use fixtures to shorten waiting. */
const {chromium,webkit}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const path=require('node:path');
const crypto=require('node:crypto');
async function runtimeDigest(){
 const files=['js/anime-fighter.js','js/anime-combat.js','js/anime-fx.js','js/view.js','js/input/touch.js'];
 async function visit(dir){for(const entry of await fs.readdir(dir,{withFileTypes:true})){const name=path.join(dir,entry.name);if(entry.isDirectory())await visit(name);else if(/\.(json|webp|png)$/.test(name))files.push(name);}}
 await visit('assets/anime');files.sort();const hashes={};for(const file of files)hashes[file]=crypto.createHash('sha256').update(await fs.readFile(file)).digest('hex');
 return{sha256:crypto.createHash('sha256').update(JSON.stringify(hashes)).digest('hex'),files:hashes};
}
const engine=process.argv.includes('--webkit')?'webkit':'chrome';
const base=process.env.QA_URL||'http://127.0.0.1:8766/?v=20261203-anime1-flow';
const out='qa/anime',prefix=path.join(out,'flow-'+engine);
let browser,page;
const errors=[],badResponses=[],report={engine,testedUrl:base,roundResultFixture:{used:true,scope:'Only completes finished KO countdowns and win totals; normal title/select/VS/startMatch/endRound/ArcadeFlow/UI are exercised.'},viewport:{width:844,height:390},physicalIPhoneSafariTested:false,complete:false,checks:{},screenshots:[],errors,badResponses};
(async()=>{
 await fs.mkdir(out,{recursive:true});report.testStartedUTC=new Date().toISOString();report.runtimeInputsBefore=await runtimeDigest();
 browser=await(engine==='webkit'?webkit.launch({headless:true}):chromium.launch({headless:true,channel:'chrome',args:['--enable-unsafe-swiftshader']}));
 page=await browser.newPage({viewport:{width:844,height:390},isMobile:true,hasTouch:true,userAgent:'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1'});
 page.on('pageerror',e=>errors.push(e.message));
 page.on('response',r=>{if(r.status()>=400&&!/fonts\.(googleapis|gstatic)\.com/.test(r.url()))badResponses.push({status:r.status(),url:r.url()});});
 page.setDefaultTimeout(20000);
 await page.goto(base,{waitUntil:'domcontentloaded'});
 await page.waitForFunction(()=>window.WX?.V?.stages&&window.AnimeFighter&&WX.CHARS?.length===2,{timeout:60000});
 assert.equal(await page.locator('#launch').isVisible(),true);
 await page.locator('#enterBtn').click();
 await page.waitForFunction(()=>WX.V.previewF&&__getViews()[0]?.ready,{timeout:60000});
 assert.equal(await page.locator('.card:visible').count(),2);
 report.roster=await page.evaluate(()=>({ids:WX.CHARS.map(c=>c.id),retainedDefinitions:WX.ALL_CHARS?.length??WX.CHARS.length,spriteRig:WX.CHARS.every(c=>c.model?.spriteRig)}));
 assert.deepEqual(report.roster.ids.slice().sort(),['duanyu','qiaofeng']);
 assert.ok(report.roster.retainedDefinitions>=24);
 report.checks.twoCharactersOnly=true;
 const qiao=await page.evaluate(()=>WX.CHARS.findIndex(c=>c.id==='qiaofeng'));
 const duan=await page.evaluate(()=>WX.CHARS.findIndex(c=>c.id==='duanyu'));
 await page.locator('.card[data-i="'+qiao+'"]').click();
 await page.waitForFunction(()=>WX.V.previewF?.def.id==='qiaofeng'&&__getViews()[0]?.ready);
 await page.locator('#modeSelect').selectOption('arcade');
 await page.locator('#diffRow [data-d="0"]').click();
 await page.locator('#stageSelect').selectOption('auto');
 const shot=async name=>{const filename=prefix+'-'+name+'.png';await page.screenshot({path:filename});report.screenshots.push(filename);};
 await shot('select');
 await page.locator('#startBtn').click();
 await page.waitForFunction(()=>!document.getElementById('vs-screen').hidden,{timeout:10000});
 report.checks.vsTransition=true;
 const fight=()=>page.waitForFunction(()=>WX.G.phase==='fight'&&__getViews().length===2&&__getViews().every(v=>v.ready)&&!WX.G.stageLoading,{timeout:60000});
 await fight();
 report.initial=await page.evaluate(()=>({player:WX.G.F[0].def.id,opponent:WX.G.F[1].def.id,index:WX.arcade.index,total:WX.arcade.ladder.length,stage:WX.V.stages.current.id,buttonCount:document.querySelectorAll('.tbtn').length,energySegments:[document.querySelectorAll('#energy-meter i').length,document.querySelectorAll('#energy-meter-p2 i').length],touchVisible:!document.getElementById('touch-ui').hidden,maxHp:WX.G.F.map(f=>f.maxHp)}));
 assert.equal(report.initial.player,'qiaofeng');assert.equal(report.initial.opponent,'duanyu');
 assert.equal(report.initial.buttonCount,5);assert.deepEqual(report.initial.energySegments,[3,3]);assert(report.initial.touchVisible);assert.deepEqual(report.initial.maxHp,[1000,1000]);
 report.checks.fiveButtonsThreeBars=true;
 await page.keyboard.down('j');await page.waitForTimeout(750);await page.keyboard.up('j');
 await shot('fight');
 report.desktopEmulationPerformance=await page.evaluate(async()=>{const samples=[];await new Promise(resolve=>{let last,n=0;function sample(t){if(last!==undefined)samples.push(t-last);last=t;if(++n<91)requestAnimationFrame(sample);else resolve();}requestAnimationFrame(sample);});const active=samples.slice(10).sort((a,b)=>a-b),avg=active.reduce((a,b)=>a+b,0)/active.length;return{fps:1000/avg,p95FrameMs:active[Math.floor(active.length*.95)],samples:active.length,notPhysicalIPhone:true};});
 await page.locator('#menuBtn').click();await page.waitForFunction(()=>WX.G.paused);
 assert.equal(await page.locator('#pauseOv').isVisible(),true);
 const moves=await page.locator('#move-list').textContent();
 for(const name of ['亢龙有悔','擒龙功','见龙在田','飞龙在天','降龙十八掌','少商剑','商阳剑','少泽剑','北冥神功','凌波微步','六脉神剑'])assert(moves.includes(name),name+' missing from move list');
 assert.equal(await page.locator('#energy-meter').isVisible(),false);
 await shot('pause');report.checks.pauseMoveList=true;
 await page.locator('#resumeBtn').click();await page.waitForFunction(()=>!WX.G.paused);
 const beforeMute=await page.locator('#muteBtn').textContent();await page.locator('#muteBtn').click();const afterMute=await page.locator('#muteBtn').textContent();assert.notEqual(beforeMute,afterMute);await page.locator('#muteBtn').click();
 report.checks.muteToggle=true;
 await page.setViewportSize({width:390,height:844});
 await page.waitForFunction(()=>WX.G.orientationHold&&!document.getElementById('rotate-tip').hidden);
 const heldFrame=await page.evaluate(()=>WX.G.frame);await page.waitForTimeout(250);assert.equal(await page.evaluate(()=>WX.G.frame),heldFrame);
 await shot('portrait');report.checks.portraitPausesSimulation=true;
 await page.setViewportSize({width:844,height:390});await page.waitForFunction(()=>!WX.G.orientationHold&&document.getElementById('rotate-tip').hidden);
 // A fixture completes only the result countdown; production endRound / UI / ArcadeFlow remain intact.
 async function finishRound(w,wins){await page.evaluate(({w,wins})=>{const g=WX.G;g.cine=null;g.finisher=null;g.ultIntro=0;g.wins=wins;g.winner=w;g.phase='ko';g.koT=1;g.hitstop=0;g.slow=0;g.frame=0;g.paused=false;for(const f of g.F){f.dead=false;f.hp=f.maxHp;f.action=null;f.buffs={};f.state='idle';f.hitstun=0;}WX.step();WX.step();},{w,wins});}
 await finishRound(0,[0,0]);await fight();assert.equal(await page.evaluate(()=>WX.G.round),2);assert.deepEqual(await page.evaluate(()=>WX.G.wins),[1,0]);report.checks.bestOfThree=true;
 await finishRound(0,[1,0]);await page.waitForFunction(()=>WX.arcade.index===1,{timeout:15000});await fight();
 report.next=await page.evaluate(()=>({index:WX.arcade.index,stage:WX.V.stages.current.id,menuHidden:document.getElementById('menu').classList.contains('hide')}));
 assert.notEqual(report.next.stage,report.initial.stage);assert(report.next.menuHidden);report.checks.winAutomaticallyAdvances=true;
 await finishRound(1,[0,1]);await page.waitForFunction(()=>WX.arcade.state==='lose');await shot('lose');await page.locator('#againBtn').click();await fight();assert.equal(await page.evaluate(()=>WX.arcade.index),1);report.checks.lossContinue=true;
 await finishRound(0,[1,0]);await page.waitForFunction(()=>WX.arcade.index===2,{timeout:15000});await fight();await finishRound(0,[1,0]);await page.waitForFunction(()=>WX.arcade.state==='ending');await shot('ending');report.checks.ending=true;
 await page.locator('#endingSelect').click();await page.waitForFunction(()=>WX.G.phase==='select'&&!document.getElementById('menu').classList.contains('hide'));
 await page.locator('#modeSelect').selectOption('duel');await page.locator('.slot[data-s="0"]').click();await page.locator('.card[data-i="'+duan+'"]').click();await page.locator('.slot[data-s="1"]').click();await page.locator('.card[data-i="'+qiao+'"]').click();await page.locator('#startBtn').click();await fight();assert.equal(await page.evaluate(()=>WX.G.F[0].def.id),'duanyu');
 await shot('duanyu-fight');await page.locator('#menuBtn').click();await page.waitForFunction(()=>WX.G.paused);await page.locator('#pauseResel').click();await page.waitForFunction(()=>WX.G.phase==='select'&&!document.getElementById('menu').classList.contains('hide'));report.checks.reselectBothCharacters=true;
 assert.deepEqual(errors,[]);assert.deepEqual(badResponses,[]);
 report.runtimeInputsAfter=await runtimeDigest();report.assetsUnchangedDuringTest=report.runtimeInputsBefore.sha256===report.runtimeInputsAfter.sha256;report.testFinishedUTC=new Date().toISOString();report.complete=true;await fs.rm(prefix+'-failure.png',{force:true});await fs.writeFile(prefix+'.json',JSON.stringify(report,null,2)+'\n');
 console.log(JSON.stringify({passed:true,engine,checks:report.checks,performance:report.desktopEmulationPerformance,report:prefix+'.json',physicalIPhoneSafariTested:false}));
})().catch(async error=>{report.error=error.stack||error.message;console.error(error);await fs.mkdir(out,{recursive:true});if(page){try{await page.screenshot({path:prefix+'-failure.png'});report.dom=await page.locator('body').innerText();report.state=await page.evaluate(()=>({phase:window.WX?.G?.phase,paused:window.WX?.G?.paused,stage:window.WX?.V?.stages?.current?.id,status:window.WX?.V?.nativeStatus?.()}));}catch{}}
 await fs.writeFile(prefix+'.json',JSON.stringify(report,null,2)+'\n');process.exitCode=1;
}).finally(async()=>{await browser?.close();});

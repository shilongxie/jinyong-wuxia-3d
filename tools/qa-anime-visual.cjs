/* Final main-game visual checks and exact hit-confirmed ultimate screenshots. */
const {chromium,webkit}=require('playwright'),fs=require('node:fs/promises'),assert=require('node:assert/strict');
const engine=process.argv.includes('--webkit')?'webkit':'chrome',mobile=process.argv.includes('--mobile'),mode=engine+(mobile?'-mobile':''),OUT='qa/anime';
(async()=>{await fs.mkdir(OUT,{recursive:true});const b=await(engine==='webkit'?webkit.launch({headless:true}):chromium.launch({channel:'chrome',headless:!process.argv.includes('--headed')}));
try{const page=await b.newPage({viewport:{width:1280,height:720},...(mobile?{isMobile:true,hasTouch:true,userAgent:'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1'}:{})}),errors=[];page.on('pageerror',e=>errors.push(e.stack||e.message));page.on('console',m=>{if(m.type()==='error'&&!/fonts\.|404.*favicon/.test(m.text()))errors.push(m.text());});
await page.goto(process.env.QA_URL||'http://localhost:8766/?v=20261203-anime1-final');await page.waitForFunction(()=>window.AnimeFighter&&WX.V?.stages);await page.evaluate(()=>WX.V.prepareFighters([0,1]));
await page.locator('#enterBtn').click();await page.waitForFunction(()=>__getViews()[0]?.ready);await page.screenshot({path:OUT+'/'+mode+'-select-final.png'});
await page.locator('#stageSelect').selectOption('bamboo');await page.locator('#startBtn').click();await page.waitForFunction(()=>WX.G.phase==='fight'&&__getViews().every(v=>v.ready),{timeout:60000});
await page.evaluate(()=>{document.getElementById('stage-caption').style.display='none';});
const sizes=[];
for(const [width,height]of [[1280,720],[844,390]]){
 await page.setViewportSize({width,height});await page.evaluate(()=>{WX.controls.reset();WX.G.sel=[0,1];WX.startMatch();WX.G.phase='intro';WX.G.introT=100000;WX.G.banner=null;});await page.waitForFunction(()=>__getViews().every(v=>v.ready));await page.waitForTimeout(600);
 const sample=await page.evaluate(()=>{const c=WX.V.camera;return{aspect:c.aspect,characters:WX.G.F.map(f=>{const p=new THREE.Vector3(f.p.x,f.p.y,f.p.z).project(c),q=new THREE.Vector3(f.p.x,f.p.y+1.75,f.p.z).project(c);return{id:f.def.id,heightFraction:Math.abs(q.y-p.y)/2,centerX:(q.x+1)/2};}),calls:WX.V.metrics.calls,triangles:WX.V.metrics.triangles};});
 sample.viewport={width,height};sizes.push(sample);for(const f of sample.characters){assert(f.heightFraction>=.39&&f.heightFraction<=.47,JSON.stringify(sample));assert(f.centerX>.05&&f.centerX<.95);}
 await page.screenshot({path:`${OUT}/${mode}-${width}-opening.png`});
}
await page.setViewportSize({width:1280,height:720});
for(const side of [0,1]){
 await page.evaluate(side=>{WX.controls.reset();WX.G.sel=side?[1,0]:[0,1];WX.startMatch();WX.G.phase='fight';WX.G.banner=null;const[f,o]=WX.G.F;f.p={x:-.6,y:0,z:0};o.p={x:.6,y:0,z:0};f.qi=100;o.hitstun=10000;o.hp=1000;WX.AnimeCombat.ultimate(f);},side);
 const id=side?'duanyu':'qiaofeng';await page.waitForFunction(()=>WX.G.ultIntro);await page.waitForTimeout(70);await page.evaluate(()=>WX.G.paused=true);await page.screenshot({path:`${OUT}/${mode}-${id}-portrait.png`});await page.evaluate(()=>WX.G.paused=false);
 await page.waitForFunction(()=>WX.G.cine?.anime&&WX.G.cine.elapsed>58,{timeout:10000});await page.evaluate(()=>WX.G.paused=true);await page.screenshot({path:`${OUT}/${mode}-${id}-charge.png`});await page.evaluate(()=>WX.G.paused=false);
 await page.waitForFunction(()=>WX.G.cine?.anime&&WX.G.cine.strike===WX.G.cine.total&&WX.G.cine.stop>0,{timeout:10000});await page.evaluate(()=>WX.G.paused=true);await page.screenshot({path:`${OUT}/${mode}-${id}-impact.png`});await page.evaluate(()=>WX.G.paused=false);
 await page.waitForFunction(()=>!WX.G.cine,{timeout:10000});assert.equal(await page.evaluate(()=>WX.G.hitstop),0);
}
await page.evaluate(()=>{WX.controls.reset();WX.G.sel=[1,0];WX.startMatch();WX.G.phase='fight';WX.G.banner=null;const[f,o]=WX.G.F;f.p={x:-.6,y:0,z:0};o.p={x:.6,y:0,z:0};o.hitstun=10000;f.qi=20;o.qi=70;WX.AnimeCombat.special(f,3);setTimeout(()=>WX.melee(o,{dmg:34,life:3,reach:.8,r:.7,stun:20,anime:true,noScale:true}),120);});await page.waitForTimeout(450);await page.screenshot({path:`${OUT}/${mode}-counter-final.png`});
assert.deepEqual(errors,[]);const report={mode,errors,sizes,physicalIPhoneTested:false,passed:true};await fs.writeFile(`${OUT}/visual-${mode}.json`,JSON.stringify(report,null,2)+'\n');console.log('PASS',JSON.stringify(report));
}finally{await b.close();}})().catch(e=>{console.error(e);process.exit(1);});

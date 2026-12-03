/* Browser-level contract test for the five-button anime input adapter. */
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const path = require('node:path');
(async () => {
 const browser=await chromium.launch({headless:true});
 const page=await browser.newPage({viewport:{width:844,height:390},isMobile:true,hasTouch:true});
 await page.setContent(`<div id="touch-ui"><div id="joy-zone" style="position:fixed;left:0;top:80px;width:350px;height:310px"><div id="joy-base" style="position:absolute;width:90px;height:90px"><div id="joy-knob"></div></div></div><div id="btn-cluster">${['attack','heavy','skill','jump','ult'].map((n,i)=>'<button class="tbtn" data-btn="'+n+'" style="position:fixed;left:'+(380+i*85)+'px;top:250px;width:75px;height:65px"><canvas width="32" height="32"></canvas><b>'+n+'</b><small'+(n==='skill'?' id="skill-name"':'')+'></small><i class="cd"></i><output class="seconds"></output></button>').join('')}</div></div><div id="rotate-tip" hidden></div><output id="move-hint"></output><div id="energy-meter"><i></i><i></i><i></i></div><div id="energy-meter-p2"><i></i><i></i><i></i></div>`);
 await page.addScriptTag({path:path.resolve('lib/three-r161.bundle.js')});
 for(const file of ['js/core.js','js/chars.js','js/anime-combat.js'])await page.addScriptTag({path:path.resolve(file)});
 await page.evaluate(()=>{
  WX.G.sel=[WX.CHARS.findIndex(d=>d.id==='qiaofeng'),WX.CHARS.findIndex(d=>d.id==='duanyu')];WX.startMatch();WX.G.phase='fight';
  const [a,b]=WX.G.F;a.p=WX.v3(-1,0,0);b.p=WX.v3(1,0,0);a.qi=100;b.qi=50;
  const cam=new THREE.PerspectiveCamera(35,844/390,.1,100);cam.position.set(0,1,6);cam.lookAt(0,1,0);cam.updateMatrixWorld();WX.V={camera:cam};
 });
 await page.addScriptTag({path:path.resolve('js/input/touch.js')});
 await page.evaluate(()=>{WX.controls=new WX.Controls();WX.controls.configure(WX.G.F[0].def);WX.controls.update(.016);});
 assert.equal(await page.locator('.tbtn').count(),5);
 await page.keyboard.down('j');
 assert.equal(await page.evaluate(()=>WX.IN[0].press.L),20);
 await page.keyboard.up('j');
 await page.keyboard.press('k');
 assert.equal(await page.evaluate(()=>WX.IN[0].press.H),20);
 await page.keyboard.down('w');await page.keyboard.down('l');
 assert.deepEqual(await page.evaluate(()=>[WX.IN[0].press.special,WX.IN[0].skillDir,WX.IN[0].specialHeld]),[20,'up',true]);
 await page.keyboard.up('l');await page.keyboard.up('w');
 assert.equal(await page.evaluate(()=>WX.IN[0].specialHeld),false);
 await page.keyboard.down('s');await page.keyboard.press('l');await page.keyboard.up('s');
 assert.equal(await page.evaluate(()=>WX.IN[0].skillDir),'down');
 await page.keyboard.down('d');await page.keyboard.press('l');await page.keyboard.up('d');
 assert.equal(await page.evaluate(()=>WX.IN[0].skillDir),'forward');
 await page.keyboard.press('u');await page.keyboard.press('i');
 assert.deepEqual(await page.evaluate(()=>[WX.IN[0].press.blink,WX.IN[0].press.U]),[20,20]);
 await page.evaluate(()=>{WX.IN[0].press={};WX.G.F[0].p.y=1;});
 await page.keyboard.press('l');
 assert.equal(await page.evaluate(()=>WX.IN[0].skillDir),'air');
 await page.evaluate(()=>{WX.G.F[0].p.y=0;WX.controls.reset();WX.controls.update(.016);});
 await page.mouse.move(590,270);await page.mouse.down();
 assert.equal(await page.evaluate(()=>WX.IN[0].specialHeld),true);
 const activePointer=await page.evaluate(()=>WX.controls.pointers.get('skill').id);
 await page.locator('[data-btn="skill"]').dispatchEvent('pointercancel',{pointerId:activePointer,pointerType:'mouse',bubbles:true});await page.mouse.up();
 assert.equal(await page.evaluate(()=>WX.IN[0].specialHeld),false);
 await page.evaluate(()=>WX.controls.reset());
 await page.mouse.click(100,160);await page.mouse.click(100,160);
 assert.equal(await page.evaluate(()=>WX.IN[0].press.blink),20);
 // Second-tap movement must survive joystick release and the next frame's zeroed movement.
 await page.evaluate(()=>{const f=WX.G.F[0];f.def=WX.CHARS.find(d=>d.id==='duanyu');WX.controls.reset();});
 async function directionalBlink(dx){
  await page.evaluate(()=>{const f=WX.G.F[0];WX.controls.reset();f.p=WX.v3(-4,0,0);f.opp.p=WX.v3(1,0,0);f.qi=100;f.dashCd=0;f.action=null;});
  await page.mouse.click(100,160);await page.mouse.move(100,160);await page.mouse.down();
  assert.equal(await page.evaluate(()=>WX.IN[0].press.blink),undefined,'Second press queues, never teleports before release');
  await page.mouse.move(100+dx,160,{steps:3});await page.mouse.up();
  const queued=await page.evaluate(()=>({press:WX.IN[0].press.blink,snapshot:{...WX.IN[0].dodgeDir}}));
  assert.equal(queued.press,20);assert.ok(Math.sign(queued.snapshot.my)===Math.sign(dx));
  await page.evaluate(()=>WX.controls.update(.016));
  assert.equal(await page.evaluate(()=>WX.IN[0].my),0,'Joystick movement clears on release');
  const result=await page.evaluate(()=>{const f=WX.G.F[0],before=f.p.x,ok=WX.AnimeCombat.blink(f);return{ok,delta:f.p.x-before,snapshotConsumed:!WX.IN[0].dodgeDir,energy:f.qi};});
  assert.equal(result.ok,true);assert.ok(Math.abs(result.delta-Math.sign(dx)*3.4)<1e-6,'Real Duan Yu teleport follows released direction snapshot');assert.equal(result.snapshotConsumed,true);assert.equal(result.energy,95);
 }
 await directionalBlink(45);await directionalBlink(-45);
 // A cancelled or lost second touch must clear its pending teleport.
 for(const eventType of ['pointercancel','lostpointercapture']){
  await page.evaluate(()=>WX.controls.reset());
  await page.mouse.click(100,160);await page.mouse.move(100,160);await page.mouse.down();await page.mouse.move(145,160,{steps:3});
  const id=await page.evaluate(()=>WX.controls.joy.id);
  await page.locator('#joy-zone').dispatchEvent(eventType,{pointerId:id,pointerType:'mouse',bubbles:true});await page.mouse.up();
  assert.deepEqual(await page.evaluate(()=>[WX.IN[0].press.blink,WX.controls.joy,WX.IN[0].dodgeDir]),[undefined,null,undefined],eventType+' must not teleport');
 }
 await page.keyboard.down('j');await page.keyboard.down('l');
 await page.evaluate(()=>window.dispatchEvent(new Event('blur')));
 assert.deepEqual(await page.evaluate(()=>[WX.controls.held,WX.IN[0].specialHeld,Object.keys(WX.IN[0].press).length]),[false,false,0]);
 await page.evaluate(()=>{WX.G.paused=true;WX.controls.update(.016);});
 assert.equal(await page.locator('#energy-meter').isHidden(),true);
 console.log(JSON.stringify({ok:true,buttons:5,verified:['J light','K heavy','W+L anti-air','S+L counter/grab','forward+L special','air+L special','L hold/release','U blink','I ultimate','touch cancellation clears charge','joystick double tap blinks','second tap waits for release','Duan forward snapshot survives release','Duan backward snapshot survives release','cancelled second touch never teleports','lost second capture never teleports','blur clears held input','pause hides meter']}));
 await browser.close();
})().catch(error=>{console.error(error);process.exit(1);});

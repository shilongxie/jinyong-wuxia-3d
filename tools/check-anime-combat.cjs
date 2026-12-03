'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const c={console};c.window=c;vm.createContext(c);
for(const name of ['core','chars','anime-combat'])vm.runInContext(fs.readFileSync('js/'+name+'.js','utf8'),c);
const W=c.WX,A=W.AnimeCombat,G=W.G;
const ids=Object.fromEntries(W.CHARS.map((d,i)=>[d.id,i]));
function setup(first='qiaofeng',gap=1.15){G.sel=[ids[first],ids[first==='qiaofeng'?'duanyu':'qiaofeng']];W.startMatch();G.phase='fight';const[a,b]=G.F;a.p={x:0,y:0,z:0};b.p={x:0,y:0,z:gap};b.hitstun=10000;return[a,b];}
function ticks(n){for(let i=0;i<n;i++){W.advanceCinematic(1/60);W.step();}}
function approx(a,b,message){assert(Math.abs(a-b)<.00001,`${message}: ${a} != ${b}`);}
let[a,b]=setup();assert.equal(a.maxHp,1000);assert.equal(b.maxHp,1000);assert.equal(W.CHARS.length,22,'all original literary skill definitions retained');
W.hurt(b,100,a,{noScale:true,stun:1,anime:true},W.center(b));approx(b.hp,890,'Duan takes 1.1 damage');
[a,b]=setup('duanyu');W.hurt(b,100,a,{noScale:true,stun:1,anime:true},W.center(b));approx(b.hp,900,'Qiao damage is unscaled');assert.equal(b.hitFlash,1);
for(const id of ['qiaofeng','duanyu']){
 [a,b]=setup(id);const clips=[];for(let i=1;i<=3;i++){A.light(a,i);clips.push(a.action.clip);}assert.equal(new Set(clips).size,3,id+' three unique named light clips');
 [a,b]=setup(id);A.light(a,3);ticks(13);assert(b.recoil&&b.recoil.left>1,'third light knocks back');assert.equal(b.tumble,0,'third light does not launch');
 [a,b]=setup(id);A.heavy(a);ticks(28);assert(b.p.y>.1,'heavy launches');assert(b.airKnock);assert.equal(b.lastReact,'knockdown');
 [a,b]=setup(id);A.light(a,1);const cur=a.action;a.input.press.special=20;a.input.skillDir='up';A.tryInputs(a,true);assert.equal(a.action,cur,'whiff cannot special-cancel');a.action.confirmed=true;A.tryInputs(a,true);assert.notEqual(a.action,cur,'hit-confirm special cancel');
 [a,b]=setup(id);a.qi=100;A.blink(a);assert(a.inv>=6);assert.equal(a.ghosts.length,3);assert(a.qi<100);
 [a,b]=setup(id,12);a.qi=100;A.ultimate(a);assert(G.ultIntro,'prelude is explicit and distinct from hit-confirmed cinematic');ticks(90);assert(!G.cine,'ultimate whiff cannot play confirmed cinematic');assert.equal(a.qi,0);
 [a,b]=setup(id);b.hp=b.maxHp=10000;a.qi=100;const strikes=[];const capture=e=>strikes.push(e);W.EV.on('animeUltStrike',capture);A.ultimate(a);ticks(55);assert(G.cine?.anime,'ultimate starts only on confirmed hit');const hp=b.hp;for(let i=0;i<240;i++)W.advanceCinematic(1/60);assert(!G.cine);assert.equal(strikes.length,id==='qiaofeng'?18:7);assert.equal(strikes.filter(e=>e.final).length,1);approx(hp-b.hp,id==='qiaofeng'?352:320,id+' ultimate base damage');W.EV.h.animeUltStrike=W.EV.h.animeUltStrike.filter(f=>f!==capture);
}
// Confirmed rapid hits keep advancing; only the final impact freezes 12 real frames.
for(const id of ['qiaofeng','duanyu']){
 [a,b]=setup(id);b.hp=b.maxHp=10000;a.qi=100;A.ultimate(a);ticks(55);
 let seenSmall=0;
 while(G.cine&&G.cine.strike<G.cine.total){
  W.advanceCinematic(1/60);W.step();
  if(G.cine.strike>0&&G.cine.strike<G.cine.total){seenSmall++;assert.equal(G.hitstop,0,'rapid small strikes do not latch hitstop');}
 }
 assert(seenSmall>0);const cine=G.cine,elapsed=cine.elapsed,time=a.action.t,position={...b.p},health=b.hp;
 assert.equal(G.hitstop,12);approx(cine.stop,.2,'final stop is 0.2 real seconds');
 G.paused=true;W.advanceCinematic(.05);assert.equal(cine.elapsed,elapsed);approx(cine.stop,.2,'pause preserves remaining stop');G.paused=false;
 for(let frame=0;frame<12;frame++){W.advanceCinematic(1/60);W.step();assert.equal(cine.elapsed,elapsed,'final stop freezes cinematic elapsed');assert.equal(a.action.t,time,'final stop freezes action time');assert.deepEqual({...b.p},position,'final stop freezes impact position');assert.equal(b.hp,health,'no duplicated damage during stop');}
 assert.equal(cine.stop,0);assert.equal(G.hitstop,0);
 W.advanceCinematic(1/60);assert(cine.elapsed>elapsed,'timeline resumes after exactly 12 frames');
 for(let frame=0;frame<200;frame++)W.advanceCinematic(1/60);
 assert(!G.cine);assert.equal(G.hitstop,0,'no cinematic hitstop leaks into normal play');
}
console.log('PASS: rapid cinematic strikes animate; final strike freezes exactly 12 real frames; pause/resume and hitstop cleanup');
[a,b]=setup('qiaofeng',5);a.qi=100;a.input.specialHeld=true;A.special(a,0);ticks(55);assert(a.qi<70&&a.qi>66,'EX spends exactly one bar');assert(a.action.ex);assert.equal(a.action.startup,51);const dragon=G.hits.find(h=>h.owner===a&&h.fx==='dragon');assert(dragon?.unblock,'EX breaks guard');
[a,b]=setup('duanyu');a.qi=0;b.qi=70;a.hitstun=0;b.hitstun=0;A.special(a,3);a.update();W.melee(b,{dmg:50,life:3});W.step();assert(a.qi>=A.BAR,'counter gains one bar');assert(b.qi<40,'counter steals meter');assert(b.b('freeze')>0,'counter restrains attacker');
[a,b]=setup();W.act(b,40,'punch',{25:()=>{}});W.melee(a,{anime:true,dmg:30,stun:16,noScale:true});W.step();assert.equal(b.lastReact,'interrupted');assert.equal(b.lockT,24);assert(G.texts.some(x=>x.text==='破招'));
for(const id of ['qiaofeng','duanyu']){
 [a,b]=setup(id);b.hp=b.maxHp=10000;const stages=[];const capture=e=>{if(e.h.owner===a&&e.h.action?.rush)stages.push(e.h.action.rush);};W.EV.on('impact',capture);
 for(let frame=0;frame<200&&stages.length<3;frame++){if(frame%4===0)a.input.press.L=20;ticks(1);}
 assert.deepEqual(stages.slice(0,3),[1,2,3],id+' three actual sequential hits');W.EV.h.impact=W.EV.h.impact.filter(f=>f!==capture);
 for(let index=0;index<4;index++){
  if(id==='duanyu'&&index===3)continue;
  [a,b]=setup(id,id==='duanyu'?2:1.5);const hp=b.hp;
  if(index===2){b.p.y=.9;b.v.y=.17;}
  if(id==='qiaofeng'&&index===3)a.p.y=1.6;
  A.special(a,index);ticks(100);assert(b.hp<hp,id+' special '+index+' connects in its intended range');
 }
 [a,b]=setup(id,9);A.light(a,1);const hp=b.hp;ticks(40);assert.equal(b.hp,hp,'light cannot hit a distant enemy');
}
console.log('PASS: each direct special connects in its intended range; actual three-hit sequences; distant light whiffs');
console.log('PASS: HP/damage, 3 distinct lights, recoil, launch, hit-confirm cancel, meter/blink, whiff gate, 18-palm and 6+1-sword cinematics, EX guardbreak, Beiming counter, startup interruption');
// Actual AI versus AI, every skill uses the same control/cancel path as a human.
for(const diff of [0,1,2]){
 [a,b]=setup('qiaofeng',3.2);b.hitstun=0;G.diff=diff;const pAI=new W.AI(a,diff);let n=0;for(;n<40000&&G.phase==='fight';n++){pAI.update();W.advanceCinematic(1/60);W.step();}
 assert(G.phase==='ko'||G.phase==='end','AI round terminates at difficulty '+diff);assert(G.F.every(f=>Number.isFinite(f.hp)&&Number.isFinite(f.p.x)&&Number.isFinite(f.p.y)&&Number.isFinite(f.p.z)));
 console.log(`PASS: difficulty ${diff}, AI round ${n/60}s simulation, HP ${G.F.map(f=>Math.round(f.hp)).join('/')} and ${G.bestCombo.join('/')} best combo`);
}

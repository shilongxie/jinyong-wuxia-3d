const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const c=vm.createContext({console,URLSearchParams,location:{search:''}});c.window=c;
for(const f of ['core','chars','model-trials'])vm.runInContext(fs.readFileSync('js/'+f+'.js','utf8'),c);
const W=c.WX,G=W.G;
function setup(){G.sel=[0,6];W.startMatch();G.phase='fight';const [a,b]=G.F;b.p={x:0,y:0,z:1.2};a.p={x:0,y:0,z:0};a.inv=b.inv=0;return [a,b];}
let [a,b]=setup();a.rush(1);let action=a.action;a.input.press.U=20;a.qi=100;a.tryInputs(true);assert.equal(a.action,action);assert.equal(a.qi,100);
action.confirmed=true;a.tryInputs(true);assert.equal(a.qi,0);assert(!G.cine,'ultimate whiff must not start cinematic');
[a,b]=setup();a.rush(1);a.input.press.L=20;a.tryInputs(true);assert.equal(a.action.rush,2);a.input.press.L=20;a.tryInputs(true);assert.equal(a.action.rush,3);action=a.action;a.input.press.L=20;a.tryInputs(true);assert.equal(a.action,action);action.confirmed=true;a.tryInputs(true);assert.equal(a.action.rush,4);
[a,b]=setup();a.castingUlt=true;a.ultToken={shown:false};W.melee(a,{dmg:20,life:5,unblock:true});a.castingUlt=false;const hp=b.hp;W.step();assert(G.cine);assert.equal(b.hp,hp,'damage deferred to impact');const timer=G.timer;G.paused=true;W.advanceCinematic(.05);assert.equal(G.cine.t,189);G.paused=false;
for(let i=0;i<40;i++)W.advanceCinematic(.05);assert(b.hp<hp);const after=b.hp;for(let i=0;i<40;i++)W.advanceCinematic(.05);assert(!G.cine);assert.equal(b.hp,after);assert.equal(G.timer,timer);
[a,b]=setup();a.castingUlt=true;a.ultToken={shown:false};b.inv=20;W.melee(a,{dmg:20});W.step();assert(!G.cine);W.toMenu();assert(!G.cine);
for(let i=0;i<W.CHARS.length;i++){G.sel=[i,(i+1)%W.CHARS.length];W.startMatch();G.phase='fight';a=G.F[0];a.qi=100;a.useUlt();for(let n=0;n<600;n++){W.advanceCinematic(1/60);W.step();}assert(G.F.every(f=>Number.isFinite(f.hp)));W.toMenu();}
for(let i=0;i<W.CHARS.length;i++){
 G.sel=[i,i===0?6:0];W.startMatch();G.phase='fight';[a,b]=G.F;
 a.p={x:0,y:0,z:0};b.p={x:0,y:0,z:1.2};b.hitstun=10000;b.hp=b.maxHp=100000;
 const stages=[];const record=e=>{if(e.h.owner===a&&e.h.action?.rush)stages.push(e.h.action.rush);};W.EV.on('impact',record);
 for(let n=0;n<350&&!stages.includes(4);n++){if(n%5===0)a.input.press.L=20;W.advanceCinematic(1/60);W.step();}
 W.EV.h.impact=W.EV.h.impact.filter(h=>h!==record);
 assert.deepEqual(stages.slice(0,4),[1,2,3,4],a.def.id+' held attack must deliver four actual hits');W.toMenu();
}
console.log('PASS: four-stage rush, whiff gate, hit-confirm cancels, single deferred cinematic impact, invulnerability, pause/timer cleanup, all '+W.CHARS.length+' character ultimates');
let ended=0;W.EV.on('matchEnd',()=>ended++);G.sel=[0,6];W.startMatch();let playerAI=new W.AI(G.F[0],2),last=G.F[0];
for(let n=0;n<180000&&G.phase!=='end';n++){if(last!==G.F[0]){last=G.F[0];playerAI=new W.AI(last,2);}if(G.phase==='fight'&&!G.cine)playerAI.update();W.advanceCinematic(1/60);W.step();}
assert.equal(G.phase,'end','best-of-three must finish');assert.equal(ended,1);assert(Math.max(...G.wins)>=2);console.log('PASS: AI-versus-AI completes best-of-three and emits one matchEnd');

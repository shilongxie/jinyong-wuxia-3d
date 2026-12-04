import { Duel, COST, QI_MAX, NAMES, MOVE_NAMES } from './combat.mjs';
import { ArenaView } from './view.mjs';
const $=id=>document.getElementById(id), all=selector=>[...document.querySelectorAll(selector)];
let selected='qiaofeng',duel=new Duel(selected),view,mode='select',ready=false;
let last=0,acc=0,shownUntil=0,clock=0,stickId=null,drag=null;
const held=new Set(),lifts=new Map(),stick={side:0,forward:0};
const portrait=id=>'../../assets/anime/portraits/'+id+'-bust.webp';
const keyboard={KeyJ:'punch',KeyK:'heavy',KeyL:'skill',KeyI:'ult',ShiftLeft:'dodge',ShiftRight:'dodge'};
function input(){
  const plus=(a,b)=>Number(held.has(a)||held.has(b));
  return {side:Math.max(-1,Math.min(1,stick.side+plus('KeyD','ArrowRight')-plus('KeyA','ArrowLeft'))),
    forward:Math.max(-1,Math.min(1,stick.forward+plus('KeyW','ArrowUp')-plus('KeyS','ArrowDown'))),
    vertical:Number(held.has('Space')||[...lifts.values()].includes('rise'))-Number(held.has('KeyC')||[...lifts.values()].includes('fall'))};
}
function clearInput(){held.clear();lifts.clear();stickId=null;drag=null;stick.side=stick.forward=0;$('stick').firstElementChild.style.transform='';}
function notice(s){$('notice').textContent=s;shownUntil=clock+1.05;}
function hud(){
  for(let i=0;i<2;i++){
    const f=duel.f[i],el=$(i?'p2':'p1');
    el.querySelector('.hp i').style.transform='scaleX('+f.hp/100+')';
    el.querySelector('.qi i').style.transform='scaleX('+f.qi/QI_MAX+')';
  }
  for(const k of ['skill','ult'])document.querySelector('[data-act="'+k+'"]').classList.toggle('empty',duel.f[0].qi+.00001<COST[k]);
}
function reset(play){
  clearInput();duel=new Duel(selected);view?.reset();acc=0;mode=play?'fight':'select';document.body.dataset.mode=mode;
  $('menu').hidden=play;$('controls').hidden=$('hud').hidden=$('pause').hidden=!play;
  for(let i=0;i<2;i++){const el=$(i?'p2':'p1'),id=duel.f[i].id;el.querySelector('img').src=portrait(id);el.querySelector('b').textContent=NAMES[id];}
  $('notice').textContent='';if(play)hud();
}
function dialog(title,help=false,end=false){
  clearInput();const p=$('panel');p.querySelector('h2').textContent=title;$('instructions').hidden=!help;
  $('resume').hidden=end;$('resume').textContent=mode==='fight'?'继续对决':'返回';
  $('again').hidden=mode!=='fight';$('choose').hidden=mode!=='fight';
  if(!p.open)p.showModal();
}
function events(){
  for(const e of duel.events){
    if(e.type==='move' && COST[e.name])notice((e.f===duel.f[1]?'对手 · ':'')+MOVE_NAMES[e.f.id][e.name]);
    if(e.type==='empty' && e.f===duel.f[0])notice('气不足 · 需要'+(e.cost/30)+'格');
    if(e.type==='evade'){view.burst(e.f,'#a5f5ea');if(e.f===duel.f[0])notice('闪避成功');}
    if(e.type==='hit')view.burst(e.f,e.color);
    if(e.type==='end'){endDelay=.8;notice(NAMES[e.f.id]+'胜');}
  }
  duel.events.length=0;
}
let endDelay=0;
function act(k){if(mode==='fight'&&!$('panel').open){duel.tryMove(0,k,input());events();hud();}}
for(const b of all('[data-pick]'))b.onclick=()=>{
  selected=b.dataset.pick;for(const p of all('[data-pick]'))p.setAttribute('aria-pressed',String(p===b));reset(false);
};
$('enter').onclick=()=>{if(ready){endDelay=0;reset(true);}else location.reload();};
$('guide').onclick=()=>dialog('操作说明',true);$('pause').onclick=()=>dialog('对决暂停',true);
$('resume').onclick=()=>$('panel').close();
$('again').onclick=()=>{$('panel').close();endDelay=0;reset(true);};
$('choose').onclick=()=>{$('panel').close();endDelay=0;reset(false);};
$('panel').addEventListener('cancel',e=>{if(duel.winner!==null)e.preventDefault();});
for(const b of all('[data-act]')){
  b.addEventListener('pointerdown',e=>{e.preventDefault();act(b.dataset.act);});
  b.addEventListener('click',e=>{if(e.detail===0)act(b.dataset.act);});
}
for(const b of all('[data-hold]')){
  b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);lifts.set(e.pointerId,b.dataset.hold);};
  b.onlostpointercapture=b.onpointercancel=b.onpointerup=e=>lifts.delete(e.pointerId);
}
const pad=$('stick');
function moveStick(e){
  if(stickId!==e.pointerId)return;
  const r=pad.getBoundingClientRect();let x=(e.clientX-r.left-r.width/2)/(r.width*.4),y=(e.clientY-r.top-r.height/2)/(r.height*.4);
  const n=Math.max(1,Math.hypot(x,y));x/=n;y/=n;
  stick.side=Math.abs(x)<.075?0:x;stick.forward=Math.abs(y)<.075?0:-y;
  pad.firstElementChild.style.transform='translate('+x*r.width*.27+'px,'+y*r.height*.27+'px)';
}
pad.onpointerdown=e=>{if(stickId!==null)return;stickId=e.pointerId;pad.setPointerCapture(e.pointerId);moveStick(e);};
pad.onpointermove=moveStick;pad.onpointerup=pad.onpointercancel=pad.onlostpointercapture=e=>{
  if(e.pointerId===stickId){stickId=null;stick.side=stick.forward=0;pad.firstElementChild.style.transform='';}
};
const canvas=$('arena');
canvas.onpointerdown=e=>{if(!view||drag)return;drag={id:e.pointerId,x:e.clientX,y:e.clientY};canvas.setPointerCapture(e.pointerId);};
canvas.onpointermove=e=>{if(drag?.id!==e.pointerId)return;view.orbit(e.clientX-drag.x,e.clientY-drag.y);drag.x=e.clientX;drag.y=e.clientY;};
canvas.onlostpointercapture=canvas.onpointerup=canvas.onpointercancel=e=>{if(drag?.id===e.pointerId)drag=null;};
addEventListener('keydown',e=>{
  if(e.code==='Escape' && mode==='fight'&&!$('panel').open){e.preventDefault();dialog('对决暂停',true);return;}
  if($('panel').open||mode!=='fight')return;
  if(!keyboard[e.code]&&!['Space','KeyC','KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))return;
  e.preventDefault();held.add(e.code);if(keyboard[e.code]&&!e.repeat)act(keyboard[e.code]);
});
addEventListener('keyup',e=>held.delete(e.code));
function interrupt(){clearInput();if(mode==='fight'&&duel.winner===null&&!$('panel').open)dialog('对决暂停');}
addEventListener('blur',interrupt);document.addEventListener('visibilitychange',()=>{if(document.hidden)interrupt();});
function frame(t){
  const dt=Math.min(.08,Math.max(0,(t-last)/1000));last=t;
  if(!$('panel').open){
    clock+=dt;
    if(mode==='fight'){
      acc+=dt;while(acc>=1/60){duel.step(1/60,input());acc-=1/60;}
      events();hud();
      if(duel.winner!==null && (endDelay-=dt)<=0)dialog(duel.winner===0?'此战得胜':'此战惜败',false,true);
    }
    if(clock>shownUntil)$('notice').textContent='';
    view.render(duel,dt,clock,mode==='select');
    const [me,enemy]=duel.f;
    const lock=$('lock'),q=new THREE.Vector3(enemy.x,enemy.y+2.22,enemy.z).project(view.camera);
    lock.hidden=mode!=='fight'||Math.abs(q.x)>.92||q.y>.92||q.y<-.82||q.z>=1;
    if(!lock.hidden){
      lock.style.left=(50+q.x*50)+'%';lock.style.top=(50-q.y*50)+'%';
      lock.querySelector('span').textContent=Math.hypot(me.x-enemy.x,me.y-enemy.y,me.z-enemy.z).toFixed(1)+' 丈';
    }
  }
  requestAnimationFrame(frame);
}
try{
  view=new ArenaView(canvas);await view.load();reset(false);ready=true;$('enter').disabled=false;$('enter').textContent='进入对决';
  requestAnimationFrame(t=>{last=t;frame(t);});
}catch(err){
  console.error(err);$('enter').disabled=false;$('enter').textContent='重新加载';$('notice').textContent='场景载入失败，请检查网络或浏览器的 3D 支持';
}

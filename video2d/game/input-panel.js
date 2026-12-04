/* Browser controls and the in-game move list. The simulator owns all move decisions. */
globalThis.mountFightControls=function mountFightControls(game){
  'use strict';
  const $=id=>document.getElementById(id);
  const pauseButton=$('pause-button'),overlay=$('fight-menu'),title=$('menu-title'),entry=$('help-page');
  const list=$('move-list'),body=$('move-rows'),controls=$('battle-controls'),stick=$('fight-stick'),thumb=$('stick-thumb');
  const tabs=Array.from(overlay.querySelectorAll('[data-fighter]'));
  const buttons=Array.from(controls.querySelectorAll('[data-button]'));
  const moves={
    qiaofeng:[
      ['拳　拳　拳','三连拳','刺拳接摆拳、肘击，第三下击退。'],
      ['脚','正蹬','中段长腿击，命中可挑空追击。'],
      ['前＋拳','亢龙有悔','冲步推掌，金龙将人推向墙边。'],
      ['后＋拳','擒龙功','隔空抓回对手，可接近身连招。'],
      ['上＋拳','见龙在田','向上推掌，把对手打上天。'],
      ['下＋拳','震惊百里','拍地发出冲击波，对手可跳起躲开。'],
      ['前＋脚','冲膝','向前突进，以膝撞破防。'],
      ['上＋脚','冲天腿','上踢浮空，随后按跳可追击。'],
      ['下＋脚','扫堂腿','下段扫倒对手。'],
      ['后→前＋拳','亢龙有悔·强','消耗一格气，更远、更快，命中可撞墙反弹。'],
      ['空中＋下＋拳','飞龙在天','俯冲砸地，落点爆发掌劲。'],
      ['半圆＋拳','降龙十八掌','消耗三格气，五龙齐发。']
    ],
    duanyu:[
      ['拳　拳　拳','扇三连','扇点接扇扫，再转身踢。'],
      ['脚','侧踢','快速中段腿击，命中可挑空追击。'],
      ['前＋拳','少商剑','射出一道粗而有力的剑气。'],
      ['后＋拳','北冥神功','架势中受近身攻击会反击，并吸走对手一格气。'],
      ['上＋拳','少泽剑','斜向上发剑，截击空中对手。'],
      ['下＋拳','商阳剑','沿地面连射三道细剑气。'],
      ['前＋脚','凌波踢','滑步前冲，接突进踢。'],
      ['上＋脚','凌空飞踢','将对手踢上天，随后按跳追击。'],
      ['下＋脚','低扫','快速扫击下段。'],
      ['闪','凌波微步','向前或向后瞬移三个身位，瞬间无敌，空中也能使用。'],
      ['后→前＋拳','少商剑·强','消耗一格气，大型剑气可穿过对手的剑气。'],
      ['空中＋拳','中冲剑','从空中斜向下射出剑气。'],
      ['半圆＋拳','六脉神剑','消耗三格气，六色剑气依次射出，再合为一道。']
    ]
  };
  const seenKey='wuxia-fight-moves-arc-v2';
  let mobileSeen=false,firstVisit=false,paused=false,lastMode='',lastTouch=null,oldFocus=null;
  try{mobileSeen=localStorage.getItem(seenKey)==='1';}catch{}
  const pointers=new Map(), activeButtons=new Set(), elementButtons=new Map(buttons.map(b=>[b,b.dataset.button]));
  const trail = [];
  const trailContext = $('stick-ink').getContext('2d');
  function traceStick(x, y) {
    const last = trail.at(-1), now = performance.now();
    if (last && Math.hypot(x-last.x, y-last.y)<.045) return;
    trail.push({x,y,now});
    while (trail.length > 2 && (trail[0].now < now-750 || trail.length > 45)) trail.shift();
    const ink = trailContext;
    ink.clearRect(0,0,192,192);
    ink.beginPath();
    for (const [i,p] of trail.entries()) {
      const px = 96 + p.x*65, py = 96 + p.y*65;
      if (!i) ink.moveTo(px,py); else ink.lineTo(px,py);
    }
    ink.lineWidth=5; ink.lineCap='round'; ink.lineJoin='round';
    ink.strokeStyle='#efc97a'; ink.stroke();
  }
  let stickPointer=null;
  function clearTouches(){
    pointers.clear();activeButtons.clear();stickPointer=null;trail.length=0;
    thumb.style.transform='';stick.classList.remove('active');
    for(const b of buttons)b.classList.remove('pressed');
  }
  function setDirection(contact) {
    const r=stick.getBoundingClientRect();
    const radius=Math.max(1,(r.width-thumb.offsetWidth)/2);
    let x=(contact.clientX-r.left-r.width/2)/radius,y=(contact.clientY-r.top-r.height/2)/radius;
    const amount=Math.max(1,Math.hypot(x,y));x/=amount;y/=amount;
    thumb.style.transform='translate('+Math.round(x*radius)+'px,'+Math.round(y*radius)+'px)';
    traceStick(x,y);game.setStick(x,y);
  }
  // Process the entire touch list together so a simultaneous direction + button
  // uses the new stick sample regardless of which finger the browser reports first.
  function touchEvent(e){
    e.preventDefault();game.markTouch();
    if(paused||game.mode()!=='fight')return;
    const current=new Map(Array.from(e.touches,t=>[t.identifier,t]));
    const cancelled=e.type==='touchcancel';
    for(const t of e.changedTouches){
      if(e.type!=='touchstart')continue;
      const pad=t.target.closest?.('#fight-stick'), button=t.target.closest?.('[data-button]');
      if(pad&&stickPointer===null){trail.length=0;stickPointer=t.identifier;pointers.set(t.identifier,'stick');}
      else if(button&&elementButtons.has(button))pointers.set(t.identifier,elementButtons.get(button));
    }
    const stickTouch=current.get(stickPointer);
    if(stickTouch){stick.classList.add('active');setDirection(stickTouch);}
    else if(typeof stickPointer==='number'){game.setStick(0,0);thumb.style.transform='';stick.classList.remove('active');stickPointer=null;}
    for(const [id,action] of pointers){
      if(action==='stick'){if(!current.has(id))pointers.delete(id);continue;}
      const active=current.has(id);
      if(active!==activeButtons.has(id)){
        if(active){activeButtons.add(id);game.buttonEdge(action,true,id);}
        else{activeButtons.delete(id);game.buttonEdge(action,false,id,cancelled);}
      }
      if(!active)pointers.delete(id);
    }
    for(const b of buttons)b.classList.toggle('pressed',[...pointers.values()].includes(b.dataset.button));
  }
  for(const type of ['touchstart','touchmove','touchend','touchcancel'])controls.addEventListener(type,touchEvent,{passive:false});
  // Mouse and switch controls can also activate the displayed layout.
  stick.addEventListener('pointerdown',e=>{
    if(e.pointerType==='touch'||paused||game.mode()!=='fight'||stickPointer!==null)return;
    e.preventDefault();
    stickPointer='pointer'+e.pointerId;trail.length=0;
    stick.setPointerCapture(e.pointerId);stick.classList.add('active');setDirection(e);
  });
  stick.addEventListener('pointermove',e=>{
    if(stickPointer==='pointer'+e.pointerId)setDirection(e);
  });
  function releaseStick(e){
    if(stickPointer!=='pointer'+e.pointerId)return;
    stickPointer=null;game.setStick(0,0);thumb.style.transform='';stick.classList.remove('active');
  }
  for(const type of ['pointerup','pointercancel','lostpointercapture'])stick.addEventListener(type,releaseStick);
  for(const b of buttons){
    const name=b.dataset.button;
    b.addEventListener('pointerdown',e=>{
      if(e.pointerType==='touch'||paused||game.mode()!=='fight')return;
      e.preventDefault();b.setPointerCapture(e.pointerId);b.classList.add('pressed');game.buttonEdge(name,true,'pointer'+e.pointerId);
    });
    function release(e){if(e.pointerType==='touch')return;b.classList.remove('pressed');game.buttonEdge(name,false,'pointer'+e.pointerId,e.type!=='pointerup');}
    for(const type of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(type,release);
    b.addEventListener('click',e=>{if(e.detail===0&&!paused&&game.mode()==='fight'){game.buttonEdge(name,true,'switch');game.buttonEdge(name,false,'switch');}});
  }
  function showMoves(id){
    entry.hidden=true;list.hidden=false;title.textContent='出招表';
    for(const tab of tabs)tab.setAttribute('aria-pressed',String(tab.dataset.fighter===id));
    const left = game.facing?.() < 0;
    const example = $('motion-example');
    example.textContent = (left ? '→ ↘ ↓ ↙ ←' : '← ↙ ↓ ↘ →') + ' ＋ 拳';
    example.setAttribute('aria-label', '面朝' + (left?'左':'右') + '，从后方向下绕半圆到前方，再按拳');
    body.replaceChildren(...moves[id].map(row=>{
      const tr=document.createElement('tr');
      for(const value of row){const td=document.createElement('td');td.textContent=value;tr.append(td);}
      return tr;
    }));
    $('menu-scroll').scrollTop=0;
  }
  function showMenu(manual,first=false){
    if(paused)return;
    paused=true;firstVisit=first;game.resetControls();game.pausedChanged(true);oldFocus=document.activeElement;
    if(manual)showMoves(game.player());
    else{title.textContent='对决暂停';entry.hidden=false;list.hidden=true;$('menu-scroll').scrollTop=0;}
    $('return-fight').textContent=first?'开始对决':game.mode()==='select'?'返回选人':'继续对决';
    $('menu-back').hidden=first||!manual;
    overlay.showModal();
    $('return-fight').focus({preventScroll:true});
  }
  function restore(){
    if(!paused)return;
    paused=false;
    if(firstVisit){mobileSeen=true;try{localStorage.setItem(seenKey,'1');}catch{}}
    firstVisit=false;game.resetControls();game.pausedChanged(false);
    if(oldFocus?.isConnected)oldFocus.focus({preventScroll:true});
  }
  function close(){if(overlay.open)overlay.close();restore();}
  function togglePause(){if(paused)close();else showMenu(false);}
  overlay.addEventListener('close',restore);
  $('return-fight').onclick=close;
  pauseButton.onclick=()=>showMenu(game.mode()==='select');
  $('show-moves').onclick=()=>{showMoves(game.player());$('menu-back').hidden=false;};
  $('menu-back').onclick=()=>{entry.hidden=false;list.hidden=true;title.textContent='对决暂停';$('menu-back').hidden=true;};
  for(const tab of tabs)tab.onclick=()=>showMoves(tab.dataset.fighter);
  function padMenu(action){
    if (!paused) return false;
    if (action === 'back') {
      if (!$('menu-back').hidden) $('menu-back').click(); else close();
      return true;
    }
    if (action === 'confirm') {
      const button = overlay.contains(document.activeElement) ? document.activeElement : $('return-fight');
      if (button.tagName === 'BUTTON') button.click();
      return true;
    }
    if (!['up','down','left','right'].includes(action)) return false;
    const candidates = [...overlay.querySelectorAll('button')].filter(b => b.getClientRects().length && !b.disabled);
    if (candidates.length) {
      const index = candidates.indexOf(document.activeElement);
      const step = action === 'up' || action === 'left' ? -1 : 1;
      candidates[(index+step+candidates.length)%candidates.length].focus();
    }
    return true;
  }
  function sync(mode,touch){
    if(mode===lastMode&&touch===lastTouch)return;
    lastMode=mode;lastTouch=touch;controls.hidden=!touch||mode==='select'||mode==='over';
    pauseButton.hidden=false;
    pauseButton.setAttribute('aria-label',mode==='select'?'打开出招表':'暂停对决');
    pauseButton.dataset.select=String(mode==='select');
  }
  function onMatch(touch){if(touch&&!mobileSeen)showMenu(true,true);}
  const interrupt=()=>{game.resetControls();if(!paused&&['intro','fight','ko'].includes(game.mode()))showMenu(false);};
  window.addEventListener('blur',interrupt);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)interrupt();});
  return {clearTouches,sync,onMatch,togglePause,padMenu,get paused(){return paused;}};
};

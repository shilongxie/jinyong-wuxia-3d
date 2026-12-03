/* Anime controls adapt five touch buttons to the existing frame-based core. */
(function () {
const MAP = {KeyJ:'attack',KeyK:'heavy',KeyL:'skill',KeyU:'blink',KeyI:'ult',Space:'jump',ShiftLeft:'blink',ShiftRight:'blink'};
const DIRECT = {Digit1:0,Digit2:1,Digit3:2,Digit4:3,Digit5:4};
function relativeMove(camera,f,x,y) {
  const forward=camera.getWorldDirection(new THREE.Vector3()).setY(0).normalize();
  const right=new THREE.Vector3().crossVectors(forward,new THREE.Vector3(0,1,0));
  const wish=right.multiplyScalar(x).addScaledVector(forward,y);
  if(wish.lengthSq()>1)wish.normalize();
  const fd=WX.flatDir(f,f.opp), rt={x:-fd.z,z:fd.x};
  return {mx:wish.x*rt.x+wish.z*rt.z,my:wish.x*fd.x+wish.z*fd.z};
}
const SPECIAL_NAMES={
  qiaofeng:{neutral:'亢龙有悔',forward:'擒龙功',up:'见龙在田',down:'擒龙功',air:'飞龙在天'},
  duanyu:{neutral:'少商剑',forward:'商阳剑',up:'少泽剑',down:'北冥神功',air:'少商剑'}
};
class Controls {
  constructor() {
    this.keys=new Set();this.held=false;this.repeat=0;this.jumpFor=0;this.skillIndex=0;
    this.move={x:0,y:0};this.joy=null;this.pointers=new Map();this.swipe=null;this.lastJoyTap=null;
    this.touch=matchMedia('(pointer:coarse)').matches || 'ontouchstart' in window;
    document.body.classList.toggle('touch',this.touch);
    this.ui=document.getElementById('touch-ui');this.tip=document.getElementById('rotate-tip');
    this.base=document.getElementById('joy-base');this.knob=document.getElementById('joy-knob');
    this.zone=document.getElementById('joy-zone');
    this.buttons=Object.fromEntries([...document.querySelectorAll('.tbtn')].map(b=>[b.dataset.btn,b]));
    this.bindJoystick();this.bindButtons();this.bindKeyboard();this.bindSwipe();
    addEventListener('blur',()=>this.reset());
    document.addEventListener('visibilitychange',()=>{if(document.hidden)this.reset();});
    WX.EV.on('roundStart',()=>{this.reset();this.configure(WX.G.F[0].def);});
    WX.EV.on('matchEnd',()=>this.reset());
    const play=e=>e.target.closest?.('#touch-ui,#c3,#hud');
    ['gesturestart','gesturechange','gestureend'].forEach(t=>document.addEventListener(t,e=>e.preventDefault(),{passive:false}));
    ['touchstart','touchmove','touchend'].forEach(t=>document.addEventListener(t,e=>{if(play(e)||e.touches.length>1)e.preventDefault();},{passive:false}));
    document.addEventListener('dblclick',e=>{if(play(e))e.preventDefault();});
  }
  get active() {return ['intro','fight','ko'].includes(WX.G.phase);}
  get usable() {return WX.G.phase==='fight'&&!WX.G.paused&&!WX.G.orientationHold&&!WX.G.cine&&!WX.G.stageLoading;}
  configure(def) {if(this.def?.id!==def.id)this.skillIndex=0;this.def=def;this.showSkill();this.render();}
  direction() {
    const f=WX.G.F[0],i=WX.IN[0];
    if(f?.p.y>.08)return 'air';
    const y=this.joy?this.move.y:(this.keys.has('KeyW')||this.keys.has('ArrowUp')?1:0)-(this.keys.has('KeyS')||this.keys.has('ArrowDown')?1:0);
    if(y>.5)return 'up';if(y<-.5)return 'down';
    return i?.my>.35?'forward':'neutral';
  }
  selectedSkill() {
    const dir=this.direction(),name=SPECIAL_NAMES[this.def?.id]?.[dir];
    const index=name?this.def?.skills.findIndex(s=>s.name.includes(name)):this.skillIndex;
    return {dir,index:Math.max(0,index??0),skill:this.def?.skills[Math.max(0,index??0)],name};
  }
  showSkill() {
    const b=this.buttons.skill;if(!b||!this.def)return;
    const {skill,name}=this.selectedSkill();if(!skill)return;
    const stamp=this.def.id+':'+name+':'+skill.name;if(stamp===this.skillStamp)return;this.skillStamp=stamp;
    b.dataset.k='special';b.title=(name||skill.name)+' · 方向＋必杀';
    b.setAttribute('aria-label',b.title);document.getElementById('skill-name').textContent=name||skill.name;
    if(this.drawSkill)this.drawSkill(b.querySelector('canvas'),skill);
  }
  // Kept for the complete legacy roster; the anime pair choose moves with direction.
  cycle(dir) {if(!this.def)return;this.skillIndex=(this.skillIndex+dir+this.def.skills.length)%this.def.skills.length;this.showSkill();}
  fire(btn) {
    if(!this.usable)return;
    this.syncMove();
    const i=WX.IN[0],f=WX.G.F[0];
    if(btn==='jump'){this.jumpFor=.10;i.up=true;return;}
    if(btn==='ult'&&f.qi<100)return;
    if(btn==='attack')i.forwardAttack=i.my>.5;
    if(btn==='blink')i.dodgeDir=Math.hypot(i.mx,i.my)>.2?{mx:i.mx,my:i.my}:{mx:0,my:-1};
    if(btn==='skill'){
      const dir=this.direction();i.skillDir=dir;i.specialDir=dir;
      i.specialHeld=this.keys.has('KeyL')||this.pointers.has('skill');
    }
    const key={attack:'L',heavy:'H',skill:f.def.anime?'special':'S'+this.skillIndex,blink:f.def.anime?'blink':'D',ult:'U'}[btn];
    if(key)i.press[key]=WX.INPUT_BUFFER;
  }
  reset() {
    this.keys.clear();this.held=false;this.repeat=0;this.jumpFor=0;this.move.x=this.move.y=0;
    this.joy=null;this.swipe=null;this.lastJoyTap=null;this.pointers.clear();this.base.classList.remove('on');this.knob.style.transform='';
    Object.values(this.buttons).forEach(b=>b.classList.remove('down'));
    const i=WX.IN[0];if(i){i.mx=i.my=0;i.up=i.down=i.guard=i.autoGuard=i.specialHeld=false;i.press={};delete i.dodgeDir;delete i.forwardAttack;delete i.skillDir;delete i.specialDir;}
  }
  bindJoystick() {
    this.zone.addEventListener('pointerdown',e=>{
      if(!this.usable||this.joy)return;e.preventDefault();const r=this.zone.getBoundingClientRect(),now=performance.now();
      this.joy={id:e.pointerId,x:e.clientX,y:e.clientY,t:now,moved:false};this.zone.setPointerCapture(e.pointerId);
      this.base.style.left=(e.clientX-r.left)+'px';this.base.style.top=(e.clientY-r.top)+'px';this.base.classList.add('on');
      if(this.lastJoyTap&&now-this.lastJoyTap.t<320&&Math.hypot(e.clientX-this.lastJoyTap.x,e.clientY-this.lastJoyTap.y)<45){this.lastJoyTap=null;this.joy.blinked=true;this.joy.blinkQueued=true;}
    });
    this.zone.addEventListener('pointermove',e=>{
      if(this.joy?.id!==e.pointerId)return;const R=this.base.offsetWidth/2||40;
      let x=e.clientX-this.joy.x,y=e.clientY-this.joy.y;if(Math.hypot(x,y)>12)this.joy.moved=true;
      const k=Math.min(1,R/(Math.hypot(x,y)||1));x*=k;y*=k;
      this.move.x=x/R;this.move.y=-y/R;this.knob.style.transform=`translate(${x}px,${y}px)`;
    });
    const end=e=>{if(this.joy?.id!==e.pointerId)return;
      if(e.type==='pointerup'&&this.joy.blinkQueued)this.fire('blink');
      if(e.type==='pointerup'&&!this.joy.moved&&!this.joy.blinked&&performance.now()-this.joy.t<220)this.lastJoyTap={x:this.joy.x,y:this.joy.y,t:performance.now()};
      this.joy=null;this.move.x=this.move.y=0;this.base.classList.remove('on');this.knob.style.transform='';
    };
    ['pointerup','pointercancel','lostpointercapture'].forEach(t=>this.zone.addEventListener(t,end));
  }
  bindButtons() {
    for(const [name,b] of Object.entries(this.buttons)){
      b.addEventListener('pointerdown',e=>{
        if(!this.usable||b.disabled||this.pointers.has(name))return;e.preventDefault();b.setPointerCapture(e.pointerId);
        this.pointers.set(name,{id:e.pointerId,x:e.clientX,y:e.clientY});b.classList.add('down');
        if(name==='attack'){this.held=true;this.repeat=.22;}
        this.fire(name);
      });
      const end=e=>{
        if(this.pointers.get(name)?.id!==e.pointerId)return;
        this.pointers.delete(name);b.classList.remove('down');if(name==='attack')this.held=false;
        if(name==='skill'&&WX.IN[0])WX.IN[0].specialHeld=this.keys.has('KeyL');
      };
      ['pointerup','pointercancel','lostpointercapture'].forEach(t=>b.addEventListener(t,end));
      b.addEventListener('contextmenu',e=>e.preventDefault());
    }
  }
  bindKeyboard() {
    addEventListener('keydown',e=>{
      if(e.metaKey||e.ctrlKey||e.altKey)return;
      if(!this.active||WX.G.paused||WX.G.orientationHold)return;
      const watch=MAP[e.code]||DIRECT[e.code]!==undefined||['KeyW','KeyA','KeyS','KeyD','KeyF','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.code);
      if(!watch)return;e.preventDefault();if(e.repeat)return;this.keys.add(e.code);this.syncMove();
      if(DIRECT[e.code]!==undefined){if(this.usable&&this.def.skills[DIRECT[e.code]])WX.IN[0].press['S'+DIRECT[e.code]]=WX.INPUT_BUFFER;}
      else if(MAP[e.code]){this.fire(MAP[e.code]);if(e.code==='KeyJ'){this.held=true;this.repeat=.22;}}
    });
    addEventListener('keyup',e=>{this.keys.delete(e.code);if(e.code==='KeyJ')this.held=false;if(e.code==='KeyL'&&WX.IN[0])WX.IN[0].specialHeld=this.pointers.has('skill');});
  }
  bindSwipe() {
    // The explicit jump button is primary; retain the unobtrusive upward-swipe shortcut.
    addEventListener('pointerdown',e=>{
      if(!this.usable||e.clientX<innerWidth*.45||e.target.closest?.('button,#joy-zone,select,summary,.ov'))return;
      if(!this.swipe)this.swipe={id:e.pointerId,x:e.clientX,y:e.clientY};
    });
    addEventListener('pointerup',e=>{
      const s=this.swipe;if(s?.id!==e.pointerId)return;this.swipe=null;
      if(s.y-e.clientY>innerHeight*.08&&Math.abs(e.clientX-s.x)<innerWidth*.2)this.fire('jump');
    });
    addEventListener('pointercancel',e=>{if(this.swipe?.id===e.pointerId)this.swipe=null;});
  }
  syncMove() {
    const i=WX.IN[0],f=WX.G.F[0],camera=WX.V.camera;if(!f||!camera)return;
    const k=this.keys;
    const x=this.joy?this.move.x:(k.has('KeyD')||k.has('ArrowRight')?1:0)-(k.has('KeyA')||k.has('ArrowLeft')?1:0);
    const y=this.joy?this.move.y:(k.has('KeyW')||k.has('ArrowUp')?1:0)-(k.has('KeyS')||k.has('ArrowDown')?1:0);
    Object.assign(i,relativeMove(camera,f,x,y));
    i.up=k.has('Space')||this.jumpFor>0;i.guard=k.has('KeyF');i.down=false;i.back=i.my<-.5;
    i.autoGuard=Math.hypot(i.mx,i.my)>.3&&i.my<-.5&&!i.up&&f.p.y<.015;
    i.specialHeld=k.has('KeyL')||this.pointers.has('skill');
  }
  update(dt) {
    const active=this.active,portrait=this.touch&&innerHeight>innerWidth;
    const hold=active&&portrait;if(hold&&!WX.G.orientationHold)this.reset();
    WX.G.orientationHold=hold;document.body.classList.toggle('in-fight',active);
    const cine=WX.G.cine||WX.G.ultIntro;
    this.tip.hidden=!hold;this.ui.hidden=!this.touch||!active||WX.G.paused||hold||!!cine;
    ['energy-meter','energy-meter-p2'].forEach(id=>{const el=document.getElementById(id);if(el)el.hidden=!active||WX.G.paused||hold||!!cine;});
    if(!this.usable)return;
    this.syncMove();this.jumpFor=Math.max(0,this.jumpFor-dt);
    if(this.held){this.repeat-=dt;if(this.repeat<=0){this.fire('attack');this.repeat=.13;}}
    this.render();
  }
  render() {
    const f=WX.G.F[0];if(!f)return;
    const {skill,index}=this.selectedSkill(),cd=f.cd[index]||0;
    if(skill){this.buttons.skill.querySelector('.cd').style.setProperty('--p',Math.min(100,100*cd/(skill.cd*60||1)));this.buttons.skill.querySelector('.seconds').textContent=cd>0?Math.ceil(cd/60):'';}
    const ult=this.buttons.ult;ult.disabled=f.qi<100;ult.classList.toggle('ready',f.qi>=100);
    ult.querySelector('small').textContent=f.qi>=100?'三格已满':Math.min(3,Math.floor(f.qi/(100/3)))+' / 3 格';ult.querySelector('.cd').style.setProperty('--p',100-f.qi);
    WX.G.F.forEach((who,index)=>{const meter=document.getElementById(index?'energy-meter-p2':'energy-meter');if(!meter)return;meter.setAttribute('aria-label',who.def.name+'能量 '+Math.floor(who.qi)+'%，三格');meter.setAttribute('aria-valuenow',Math.floor(who.qi));meter.querySelectorAll('i').forEach((bar,n)=>bar.style.setProperty('--fill',Math.max(0,Math.min(100,(who.qi-n*100/3)*3))+'%'));});
    const hint=document.getElementById('move-hint');
    hint.textContent=f.state==='block'?'后拉防御':f.action?.pose==='charge'?'按住蓄力 · 满一格可出 EX':f.p.y>.08?'空中＋必杀':f.qi>=100?'大招就绪':f.qi>=100/3?'EX 已就绪':'';
    this.showSkill();
  }
}
WX.Controls=Controls;WX.relativeMove=relativeMove;
WX.tryLockLandscape=async function(){
  if(!matchMedia('(pointer:coarse)').matches)return;
  try{if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();if(screen.orientation?.lock)await screen.orientation.lock('landscape');}catch(_){}
};
})();

/* P2 input adapter. Writes the existing WX.IN frame buffers; AI stays compatible. */
(function () {
const MAP = {KeyJ:'attack',KeyK:'skill',KeyL:'dodge',KeyI:'ult',Space:'jump',KeyH:'heavy',KeyM:'mini',KeyN:'mini',ShiftLeft:'dodge',ShiftRight:'dodge'};
const DIRECT = {Digit1:0,Digit2:1,Digit3:2,Digit4:3,Digit5:4,KeyU:0,KeyO:2,KeyP:3,KeyY:4};
function relativeMove(camera,f,x,y) {
  const forward=camera.getWorldDirection(new THREE.Vector3()).setY(0).normalize();
  const right=new THREE.Vector3().crossVectors(forward,new THREE.Vector3(0,1,0));
  const wish=right.multiplyScalar(x).addScaledVector(forward,y);
  if(wish.lengthSq()>1)wish.normalize();
  const fd=WX.flatDir(f,f.opp), rt={x:-fd.z,z:fd.x};
  return {mx:wish.x*rt.x+wish.z*rt.z,my:wish.x*fd.x+wish.z*fd.z};
}
class Controls {
  constructor() {
    this.keys=new Set();this.held=false;this.repeat=0;this.jumpFor=0;this.skillIndex=0;
    this.move={x:0,y:0};this.joy=null;this.pointers=new Map();this.swipe=null;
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
  showSkill() {
    const skill=this.def?.skills[this.skillIndex],b=this.buttons.skill;if(!skill)return;
    b.dataset.k='S'+this.skillIndex;b.title=skill.name+' · 左右划换招，上划小绝';
    b.setAttribute('aria-label',b.title);document.getElementById('skill-name').textContent=Array.from(skill.name.split('·').at(-1)).slice(-4).join('');
    if(this.drawSkill)this.drawSkill(b.querySelector('canvas'),skill);
  }
  cycle(dir) {if(!this.def)return;this.skillIndex=(this.skillIndex+dir+this.def.skills.length)%this.def.skills.length;this.showSkill();}
  fire(btn) {
    if(!this.usable)return;
    this.syncMove();
    const i=WX.IN[0], f=WX.G.F[0];
    const key={attack:'L',heavy:'H',skill:'S'+this.skillIndex,mini:'M',dodge:'D',ult:'U'}[btn];
    if(btn==='jump'){this.jumpFor=.10;return;}
    if(btn==='ult'&&f.qi<100)return;
    if(btn==='mini'&&(!f.def.mini||f.sp<WX.SPCOST))return;
    if(btn==='attack')i.forwardAttack=i.my>.5;
    if(btn==='dodge')i.dodgeDir=Math.hypot(i.mx,i.my)>.2?{mx:i.mx,my:i.my}:{mx:0,my:-1};
    if(key)i.press[key]=btn==='heavy'?Math.max(WX.INPUT_BUFFER,(f.action?.dur||0)-(f.action?.t||0)+2):WX.INPUT_BUFFER;
  }
  reset() {
    this.keys.clear();this.held=false;this.repeat=0;this.jumpFor=0;this.move.x=this.move.y=0;
    this.joy=null;this.swipe=null;this.pointers.clear();this.base.classList.remove('on');this.knob.style.transform='';
    Object.values(this.buttons).forEach(b=>b.classList.remove('down'));
    const i=WX.IN[0];if(i){i.mx=i.my=0;i.up=i.down=i.guard=i.autoGuard=false;i.press={};delete i.dodgeDir;delete i.forwardAttack;}
  }
  bindJoystick() {
    this.zone.addEventListener('pointerdown',e=>{
      if(!this.usable||this.joy)return;e.preventDefault();const r=this.zone.getBoundingClientRect();
      this.joy={id:e.pointerId,x:e.clientX,y:e.clientY};this.zone.setPointerCapture(e.pointerId);
      this.base.style.left=(e.clientX-r.left)+'px';this.base.style.top=(e.clientY-r.top)+'px';this.base.classList.add('on');
    });
    this.zone.addEventListener('pointermove',e=>{
      if(this.joy?.id!==e.pointerId)return;const R=this.base.offsetWidth/2||40;
      let x=e.clientX-this.joy.x,y=e.clientY-this.joy.y;const k=Math.min(1,R/(Math.hypot(x,y)||1));x*=k;y*=k;
      this.move.x=x/R;this.move.y=-y/R;this.knob.style.transform=`translate(${x}px,${y}px)`;
    });
    const end=e=>{if(this.joy?.id!==e.pointerId)return;this.joy=null;this.move.x=this.move.y=0;this.base.classList.remove('on');this.knob.style.transform='';};
    ['pointerup','pointercancel','lostpointercapture'].forEach(t=>this.zone.addEventListener(t,end));
  }
  bindButtons() {
    for(const [name,b] of Object.entries(this.buttons)){
      b.addEventListener('pointerdown',e=>{
        if(!this.usable||b.disabled||this.pointers.has(name))return;e.preventDefault();b.setPointerCapture(e.pointerId);
        this.pointers.set(name,{id:e.pointerId,x:e.clientX,y:e.clientY});b.classList.add('down');
        if(name==='attack'){this.held=true;this.repeat=.22;this.fire(name);}else if(name!=='skill')this.fire(name);
      });
      b.addEventListener('pointerup',e=>{
        const p=this.pointers.get(name);if(p?.id!==e.pointerId)return;
        const dx=e.clientX-p.x,dy=e.clientY-p.y,threshold=Math.max(22,Math.min(innerWidth,innerHeight)*.06);
        if(name==='skill'){
          if(Math.abs(dx)>threshold&&Math.abs(dx)>Math.abs(dy))this.cycle(dx<0?1:-1);
          else this.fire(dy < -threshold?'mini':'skill');
        }else if(name==='attack'&&dy>threshold)this.fire('heavy');
        this.pointers.delete(name);b.classList.remove('down');if(name==='attack')this.held=false;
      });
      const cancel=e=>{if(this.pointers.get(name)?.id!==e.pointerId)return;this.pointers.delete(name);b.classList.remove('down');if(name==='attack')this.held=false;};
      ['pointercancel','lostpointercapture'].forEach(t=>b.addEventListener(t,cancel));
      b.addEventListener('contextmenu',e=>e.preventDefault());
    }
  }
  bindKeyboard() {
    addEventListener('keydown',e=>{
      if(e.metaKey||e.ctrlKey||e.altKey)return;
      if(!this.active||WX.G.paused||WX.G.orientationHold)return;
      const watch=MAP[e.code]||DIRECT[e.code]!==undefined||['KeyW','KeyA','KeyS','KeyD','KeyF','KeyQ','KeyE','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.code);
      if(!watch)return;e.preventDefault();if(e.repeat)return;this.keys.add(e.code);
      // Resolve directions now as well as every frame, so W+J in one event batch lunges.
      this.syncMove();
      if(e.code==='KeyQ'||e.code==='KeyE')this.cycle(e.code==='KeyQ'?-1:1);
      else if(DIRECT[e.code]!==undefined){if(this.usable&&this.def.skills[DIRECT[e.code]])WX.IN[0].press['S'+DIRECT[e.code]]=WX.INPUT_BUFFER;}
      else if(MAP[e.code]){this.fire(MAP[e.code]);if(e.code==='KeyJ'){this.held=true;this.repeat=.22;}}
    });
    addEventListener('keyup',e=>{this.keys.delete(e.code);if(e.code==='KeyJ')this.held=false;});
  }
  bindSwipe() {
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
    i.up=k.has('Space')||this.jumpFor>0;i.guard=k.has('KeyF');i.down=false;
    i.back=i.my<-.5;
    i.autoGuard=Math.hypot(i.mx,i.my)>.3&&i.my<-.5&&!i.up&&f.p.y<.015;
  }
  update(dt) {
    const active=this.active,portrait=this.touch&&innerHeight>innerWidth;
    const hold=active&&portrait;if(hold&&!WX.G.orientationHold)this.reset();
    WX.G.orientationHold=hold;document.body.classList.toggle('in-fight',active);
    this.tip.hidden=!hold;this.ui.hidden=!this.touch||!active||WX.G.paused||hold;
    if(!this.usable)return;
    this.syncMove();this.jumpFor=Math.max(0,this.jumpFor-dt);
    if(this.held){this.repeat-=dt;if(this.repeat<=0){this.fire('attack');this.repeat=.13;}}
    this.render();
  }
  render() {
    const f=WX.G.F[0];if(!f)return;
    const skill=f.def.skills[this.skillIndex],cd=f.cd[this.skillIndex]||0;
    this.buttons.skill.querySelector('.cd').style.setProperty('--p',100*cd/(skill.cd*60));
    this.buttons.skill.querySelector('.seconds').textContent=cd>0?Math.ceil(cd/60):'';
    this.buttons.dodge.querySelector('.cd').style.setProperty('--p',100*f.dashCd/24);
    this.buttons.dodge.querySelector('.seconds').textContent=f.dashCd>0?(f.dashCd/60).toFixed(1):'';
    const ult=this.buttons.ult;ult.disabled=f.qi<100;ult.classList.toggle('ready',f.qi>=100);
    ult.querySelector('small').textContent=f.qi>=100?'内力已满':Math.floor(f.qi)+'%';ult.querySelector('.cd').style.setProperty('--p',100-f.qi);
    document.getElementById('move-hint').textContent=f.state==='block'?'防御':(f.sp>=WX.SPCOST?'技键上划 · 小绝已就绪':'');
  }
}
WX.Controls=Controls;WX.relativeMove=relativeMove;
WX.tryLockLandscape=async function(){
  if(!matchMedia('(pointer:coarse)').matches)return;
  try{if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();if(screen.orientation?.lock)await screen.orientation.lock('landscape');}catch(_){}
};
})();

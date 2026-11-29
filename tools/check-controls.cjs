/* Exercise production event handlers in an isolated fake device, without a browser. */
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const listeners={},elements={};
class Element {
 constructor(id,btn){this.id=id;this.dataset=btn?{btn}:{};this.listeners={};this.disabled=false;this.hidden=false;this.style={setProperty(){}};this.children={};this.textContent='';this.offsetWidth=86;const set=new Set();this.classList={add:s=>set.add(s),remove:s=>set.delete(s),toggle:(s,on)=>on?set.add(s):set.delete(s)};}
 addEventListener(type,f){(this.listeners[type]??=[]).push(f);}
 setPointerCapture(){} setAttribute(){}
 getBoundingClientRect(){return {left:0,top:100,width:380,height:280};}
 querySelector(sel){return this.children[sel]??=new Element(sel);}
 closest(sel){return (this.dataset.btn&&sel.includes('button'))||(this.id==='joy-zone'&&sel.includes('#joy-zone'))?this:null;}
 emit(type,props={}){const e={target:this,pointerId:1,clientX:100,clientY:200,preventDefault(){},...props};for(const f of this.listeners[type]||[])f(e);return e;}
}
const buttons=['attack','skill','dodge','ult'].map(b=>new Element(b,b));
const ctx=vm.createContext({console,TextDecoder,URL,URLSearchParams,location:{search:''},navigator:{},innerWidth:844,innerHeight:390,screen:{},setTimeout,clearTimeout});ctx.window=ctx;
ctx.document={body:new Element('body'),hidden:false,documentElement:{},getElementById:id=>elements[id]??=new Element(id),querySelectorAll:()=>buttons,addEventListener:(t,f)=>(listeners[t]??=[]).push(f)};
ctx.matchMedia=()=>({matches:true});ctx.addEventListener=(t,f)=>(listeners[t]??=[]).push(f);
for(const p of ['lib/three-r161.bundle.js','js/core.js','js/chars.js','js/model-trials.js','js/input/touch.js'])vm.runInContext(fs.readFileSync(p,'utf8'),ctx);
const {WX,THREE:T}=ctx;
WX.V={camera:new T.PerspectiveCamera(40,844/390,.1,100)};WX.V.camera.position.set(0,2,5);WX.V.camera.lookAt(0,.6,0);WX.V.camera.updateMatrixWorld(true);
WX.G.sel=[0,6];WX.startMatch();WX.G.phase='fight';const c=new WX.Controls();c.configure(WX.G.F[0].def);
const f=WX.G.F[0],o=f.opp;f.p={x:0,y:0,z:1};o.p={x:0,y:0,z:-1};
const key=(code,type='keydown')=>{for(const h of listeners[type]||[])h({code,repeat:false,preventDefault(){}});};
const emit=(type,props)=>{for(const h of listeners[type]||[])h({target:new Element('c3'),pointerId:9,clientX:600,clientY:250,preventDefault(){},...props});};
// Camera-relative movement on either side, including backwards guard + retreat.
key('KeyS');c.update(.016);assert(f.input.autoGuard);const d0=WX.dist(f,o);f.update();assert.equal(f.state,'block');assert(WX.dist(f,o)>d0);key('KeyS','keyup');
c.reset();key('KeyW');key('KeyJ');assert(f.input.forwardAttack);f.action=null;f.update();assert(f.action);assert(f.action.move);key('KeyW','keyup');key('KeyJ','keyup');
// No-direction dodge stays backwards even if an input frame happens before core consumption.
c.reset();f.action=null;f.hitstun=f.blockstun=f.dashCd=0;key('KeyL');c.update(.016);f.update();assert.equal(f.action.pose,'dash');f.update();assert(f.v.z>0);
// Original 1..5 moves, mini and remapped ult remain available.
c.reset();key('Digit2');assert(f.input.press.S1>0);f.qi=0;key('KeyI');assert(!f.input.press.U);key('KeyI','keyup');f.qi=100;key('KeyI');assert(f.input.press.U>0);
// Independent pointer capture: skill cancellation cannot release joystick or attack.
c.reset();const joy=elements['joy-zone'];joy.emit('pointerdown',{pointerId:31,clientX:100,clientY:200});joy.emit('pointermove',{pointerId:31,clientX:145,clientY:200});
buttons[0].emit('pointerdown',{pointerId:32});buttons[1].emit('pointerdown',{pointerId:33});buttons[1].emit('pointercancel',{pointerId:33});assert(c.held);assert.equal(c.joy.id,31);
f.input.press={};c.update(.3);assert(f.input.press.L>0);buttons[0].emit('pointerup',{pointerId:32});assert(!c.held);joy.emit('lostpointercapture',{pointerId:31});assert(!c.joy);assert.equal(c.move.x,0);
// Every skill reachable by gesture; swipe only changes selection, never fires a move.
c.reset();const skill=buttons[1];for(let n=0;n<f.def.skills.length;n++){assert.equal(c.skillIndex,n);skill.emit('pointerdown');skill.emit('pointerup',{clientX:20});assert(!Object.keys(f.input.press).length);}assert.equal(c.skillIndex,0);
skill.emit('pointerdown');skill.emit('pointerup');assert(f.input.press.S0>0);
c.reset();f.sp=WX.SPCOST;skill.emit('pointerdown');skill.emit('pointerup',{clientY:100});assert(f.input.press.M>0);
// Heavy swipe can buffer through the gold warrior's longer animation.
c.reset();f.action={dur:63,t:1};buttons[0].emit('pointerdown');buttons[0].emit('pointerup',{clientY:280});assert(f.input.press.H>60);
// Jump gesture ignores controls and uses a single owned pointer.
c.reset();emit('pointerdown',{clientY:280});emit('pointerup',{clientY:180});c.update(.016);assert(f.input.up);
// Rotating or losing focus releases all captures/held input; landscape resumes.
ctx.innerWidth=390;ctx.innerHeight=844;c.update(.016);assert(WX.G.orientationHold);assert(!elements['rotate-tip'].hidden);assert(elements['touch-ui'].hidden);assert(!f.input.up);
ctx.innerWidth=844;ctx.innerHeight=390;c.update(.016);assert(!WX.G.orientationHold);assert(!elements['touch-ui'].hidden);
buttons[0].emit('pointerdown');emit('blur');assert(!c.held);assert(!Object.keys(f.input.press).length);
for(const h of listeners.keydown)h({code:'KeyL',metaKey:true,preventDefault(){throw Error('Browser shortcut swallowed');}});assert(!f.input.press.D);
WX.G.paused=true;c.update(.016);assert(elements['touch-ui'].hidden);
console.log('PASS: camera-relative directions, back guard, forward attack, default dodge, keyboard mapping, multi-pointer cancellation, held attack, all skill gestures, heavy buffer, jump, rotation, pause and blur');

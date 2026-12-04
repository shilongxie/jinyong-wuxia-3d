// Exercise the shipped handlers, including standard Gamepad API snapshots from
// successive animation frames. No connected controller or art assets required.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const src = fs.readFileSync(path.join(__dirname, '../game/game.js'), 'utf8');
const block = src.slice(src.indexOf('/* ---------------- 输入'), src.indexOf('/* ---------------- 战斗对象'));
const handlers = {}, canvasHandlers = {}, menuActions = [];
let now=0, pads=[], checks=0;
const env = {
  document:{hidden:false}, matchMedia:()=>({matches:false}), performance:{now:()=>now},
  navigator:{getGamepads:()=>pads}, cv:{addEventListener:(n,fn)=>canvasHandlers[n]=fn},
  addEventListener:(n,fn)=>handlers[n]=fn,
  F:[{face:1}], game:{mode:'fight'}, menuActions
};
vm.runInNewContext(block+`
  controls={paused:false, clearTouches(){}, togglePause(){this.paused=!this.paused;resetControls();},
    padMenu(action){menuActions.push(action);return true;}};
  globalThis.input={pollGamepad,buttonEdge,setStick,resetControls,gamepadActive,controls,
    commands:()=>readCombatCommands(F[0]),keys,pressed};
`,env);
const input=env.input;
function check(got,want,label){assert.deepEqual(got,want,label);checks++;}
function neutralPad(index=0,id='virtual controller'){
  return {index,id,mapping:'standard',connected:true,buttons:Array.from({length:17},()=>({pressed:false,value:0})),axes:[0,0]};
}
function poll(ms=16){now+=ms;input.pollGamepad(now);}
function setup(face=1){
  pads=[];poll();input.resetControls();env.game.mode='fight';env.F[0].face=face;
  env.document.hidden=false;input.controls.paused=false;menuActions.length=0;now+=1000;
  const p=neutralPad();pads=[p];poll();return p;
}
const key=(code,down)=>handlers[down?'keydown':'keyup']({code,preventDefault(){}});
function keyTap(code){key(code,true);key(code,false);}
function padButton(p,i,down){p.buttons[i]={pressed:down,value:Number(down)};}
function press(p,i){padButton(p,i,true);poll();padButton(p,i,false);poll();}
function setAxis(p,kind,x,y){
  if(kind==='stick'){p.axes=[x,y];}
  else for(const [i,v] of [[12,y<0],[13,y>0],[14,x<0],[15,x>0]])padButton(p,i,v);
}
function swipe(p,device,face,path){
  for(const [x,y] of path){
    if(device==='touch')input.setStick(x*face,y);
    else setAxis(p,device,x*face,y);
    poll(45);
  }
}
const half=[[-1,0],[-.7,.7],[0,1],[.7,.7],[1,0]];
const buttons=()=>Array.from(input.commands(),c=>c.button);
for(const face of [1,-1]){
  const back=face>0?'KeyA':'KeyD',forward=face>0?'KeyD':'KeyA';
  setup(face);
  for(const k of [back,'KeyS',forward]){key(k,true);poll(70);key(k,false);}
  keyTap('KeyJ');check(buttons(),['ult'],'keyboard cardinal half circle '+face);
  keyTap('KeyJ');check(buttons(),['punch'],'successful motion consumed');
  setup(face);keyTap(back);poll(60);key(forward,true);keyTap('KeyJ');
  let c=input.commands()[0];check([c.button,c.strong,c.dir],['punch',true,'forward'],'back forward strong');
  for(const kind of ['touch','stick','D-pad']){
    const punch=(p)=>{if(kind==='touch'){input.buttonEdge('punch',true,3);input.buttonEdge('punch',false,3);}else press(p,2);};
    for(const [name,route,want] of [
      ['full',half,'ult'],['sampled across bottom',[half[0],half[1],half[3],half[4]],'ult'],
      ['quarter circle',half.slice(2),'punch'],['skipped bottom',[half[0],half[3],half[4]],'punch'],
      ['upper arc',[[-1,0],[0,-1],[1,0]],'punch'],['reverse',[half[0],half[2],half[1],half[4]],'punch']
    ]){
      const p=setup(face);swipe(p,kind,face,route);punch(p);
      check(buttons(),[want],kind+' '+name+' facing '+face);
    }
  }
}
setup();keyTap('KeyA');poll(801);keyTap('KeyS');keyTap('KeyD');keyTap('KeyJ');
check(buttons(),['punch'],'expired back input cannot arm an ultimate');
setup();keyTap('KeyA');poll(30);keyTap('KeyS');poll(30);keyTap('KeyD');poll(150);keyTap('KeyJ');
check(buttons(),['ult'],'grace includes 150 ms');
setup();keyTap('KeyA');keyTap('KeyS');keyTap('KeyD');poll(151);keyTap('KeyJ');
check(buttons(),['punch'],'grace ends at 151 ms');
setup();keyTap('KeyA');keyTap('KeyS');keyTap('KeyD');env.F[0].face=-1;keyTap('KeyJ');
check(buttons(),['punch'],'turning interrupts the motion');
let p=setup();p.axes=[.24,.14];poll();check(!!input.keys.right,false,'resting drift');
p.axes=[.48,0];poll();check(input.keys.right,true,'deliberate motion');
p.axes=[.37,0];poll();check(input.keys.right,true,'dead zone hysteresis');
p.axes=[.23,0];poll();check(input.keys.right,false,'neutral after analog release');
for(const [index,label] of [[2,'punch'],[0,'kick'],[1,'dash'],[3,'jump'],[5,'jump']]){
  p=setup();padButton(p,index,true);poll();
  for(let n=0;n<50;n++)poll();
  check(buttons(),[label],'held controller '+label+' fires once');
}
p=setup();padButton(p,3,true);poll();padButton(p,3,false);padButton(p,5,true);poll();
check(buttons(),['jump'],'overlapping jump aliases do not trigger flight');
p=setup();press(p,3);press(p,3);check(Array.from(input.commands(),c=>c.doubleJump),[false,true],'two jump edges trigger flight');
p=setup();keyTap('KeyI');keyTap('KeyL');keyTap('Space');keyTap('KeyK');keyTap('KeyU');
check(buttons(),['ult','qi','qi','jump','kick','dash'],'compatibility keys');
p=setup();env.game.mode='select';setAxis(p,'D-pad',1,0);poll();check(input.pressed.right,true,'gamepad selects fighter');
press(p,0);check(input.pressed.start,true,'A enters match');
p=setup();press(p,9);check(input.controls.paused,true,'Start pauses');
setAxis(p,'D-pad',0,1);poll();poll();press(p,2);press(p,1);
check(menuActions,['down','confirm','back'],'paused navigation uses edges');
press(p,9);check(input.controls.paused,false,'Start resumes');
p=setup();p.axes=[-1,0];padButton(p,2,true);poll();input.commands();
check(input.gamepadActive(),true,'controller selects gamepad hints');
keyTap('KeyJ');check(input.gamepadActive(),false,'keyboard restores keyboard hints');
press(p,0);check(input.gamepadActive(),true,'controller regains hints');
canvasHandlers.touchstart();check(input.gamepadActive(),false,'tapping canvas restores touch controls');
pads=[];poll();check([!!input.keys.punch,!!input.keys.left],[false,false],'disconnect clears held controls');
p.axes=[.9,0];padButton(p,2,true);pads=[p];poll();poll();
check([buttons().includes('punch'),!!input.keys.right],[false,false],'held reconnect is baselined');
p.axes=[0,0];padButton(p,2,false);poll();press(p,2);check(buttons(),['punch'],'reconnected controller works');
p=setup();swipe(p,'stick',1,half.slice(0,3));
handlers.gamepaddisconnected({gamepad:p});pads=[neutralPad()];poll();p=pads[0];swipe(p,'stick',1,half.slice(3));press(p,2);
check(buttons(),['punch'],'quick swap with same ID discards partial motion');
p=setup();input.controls.togglePause();poll();setAxis(p,'stick',1,0);padButton(p,2,true);poll();
input.controls.togglePause();poll();poll();check([buttons(),!!input.keys.right],[[],false],'resume cannot replay paused input');
p=setup();p.mapping='';press(p,2);check(buttons(),[],'unmapped pads ignored');
for(const device of ['stick','touch']){
  const sample=(x,y)=>{
    if(device==='touch')input.setStick(x,y);
    else setAxis(p,'stick',x,y);
    poll();
  };
  function punch(){
    if(device==='touch'){
      input.buttonEdge('punch',true,3);input.buttonEdge('punch',false,3);
    }else press(p,2);
    return input.commands()[0];
  }
  p=setup();
  sample(.17,0);check(input.keys.axisX||0,0,device+' ignores drift under entry threshold');
  sample(.18,0);check(input.keys.axisX,.18,device+' low-throw fine movement');
  sample(.16,0);check(input.keys.axisX,.16,device+' preserves movement down to release threshold');
  sample(.14,0);check(input.keys.axisX,0,device+' returns to rest at 14%');
  sample(-.21,.19);check([input.keys.axisX,input.keys.axisY],[-.21,.19],device+' retains both flight axes');
  check([input.keys.left,punch().dir],[false,'neutral'],device+' micro-back does not guard or start back+punch');
  sample(.399,0);check([input.keys.axisX,punch().dir],[.399,'neutral'],device+' just under command threshold');
  sample(.401,0);check(punch().dir,'forward',device+' just over command threshold');
  p=setup();sample(-1,0);sample(0,.399);sample(1,0);
  check(punch().button,'punch',device+' micro-down cannot complete a half circle');
}
p=setup();setAxis(p,'D-pad',1,0);poll();check(input.keys.axisX,1,'D-pad movement stays digital full strength');
setup();key('KeyA',true);check(input.keys.axisX,-1,'keyboard movement stays digital full strength');
console.log(checks+' controller, motion and keyboard checks passed');

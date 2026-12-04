/* Run with node video2d/tools/test_air_combat.cjs from any checkout.
 * Feed the production keyboard handlers at 60 Hz. The second fighter remains
 * a controlled sparring partner. Only the browser renderer and asset download
 * are omitted; timing and contact use the shipped sprite metadata. */
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const dir=path.resolve(__dirname,'../game'),handlers={},metadata={};
let clock=0,simTick=0,seed=829;
const math=Object.create(Math);
math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/0x100000000);
function json(file){return JSON.parse(fs.readFileSync(file,'utf8'));}
for(const id of ['qiaofeng','duanyu']){
  const root=path.join(dir,'data/sprites',id);
  metadata[id]=Object.fromEntries(json(path.join(root,'index.json')).map(clip=>[clip,json(path.join(root,clip+'.json'))]));
}
const cv={getContext:()=>({}),addEventListener(){}};
const window={Math:math,document:{getElementById:()=>cv},innerWidth:1280,innerHeight:720,
  devicePixelRatio:1,performance:{now:()=>clock},location:{search:''},matchMedia:()=>({matches:false}),
  addEventListener:(id,fn)=>handlers[id]=fn,metadata};
window.window=window;
const box=vm.createContext(window);
vm.runInContext(fs.readFileSync(path.join(dir,'flight-scene.js'),'utf8'),box);
const marker='/* ---------------- 启动 ---------------- */';
const source=fs.readFileSync(path.join(dir,'game.js'),'utf8');
assert(source.includes(marker),'missing boot section');
const game=source.slice(0,source.indexOf(marker));
vm.runInContext(game+`
  Object.assign(SPR,globalThis.metadata);
  updateAI=f=>globalThis.opponentInput(f);
  globalThis.qa={
    start(id,gap,face){
      startMatch(id);game.mode='fight';game.cutin=null;game.msg=null;roundDelay=null;
      game.hitstop=game.slow=game.flash=game.shake=0;
      F[0].x=1100-face*gap/2;F[1].x=1100+face*gap/2;F[0].face=face;F[1].face=-face;
    },
    get actors(){return F},get missiles(){return projs},get volley(){return fiveDragons},
    get camera(){return camera},get messages(){return texts},step,takeOff,applyHit,executeCommand,setStick
  };
})();`,box);
const key=(code,on)=>handlers[on?'keydown':'keyup']({code,preventDefault(){}});
const tap=code=>{key(code,true);key(code,false);};
function push(dir,btn){
  const d={forward:'KeyD',back:'KeyA',up:'KeyW',down:'KeyS'}[dir],b={p:'KeyJ',k:'KeyK',j:'Space',u:'KeyU',q:'KeyL',i:'KeyI'}[btn];
  if(d)key(d,true);tap(b);if(d)key(d,false);
}
function step(){simTick++;clock=simTick*1000/60;window.qa.step();}
function wait(n){while(n--)step();}
function setup(id,gap=125,face=1){window.qa.start(id,gap,face);window.opponentInput=f=>{f.ai.commands=[];f.ai.keys={}};return window.qa.actors;}
function combo(){
  const [f,o]=setup('qiaofeng',116),q=window.qa;let stage=0,done=-1;
  const actions=new Set(),hits=[],trace=[];let last=o.hp;
  for(let n=0;n<430;n++){
    if(n===21){tap('KeyJ');stage++;}
    if(stage===1&&f.act?.key==='light1'&&f.t>f.act.len*.6){tap('KeyJ');stage++;}
    if(stage===2&&f.act?.key==='light2'&&f.t>f.act.len*.6){push('up','k');stage++;}
    if(stage===3&&f.chaseTicks>0&&o.y>35){tap('Space');stage++;}
    if(stage===4&&f.chase?.age>=8){tap('KeyJ');stage++;}
    if(stage===5&&f.act?.key==='airPunch'&&f.t>f.act.len*.66){tap('KeyK');stage++;}
    if(stage===6&&f.act?.key==='airKick'&&f.t>f.act.len*.66){push('down','p');stage++;}
    step();
    if(f.act)actions.add(f.act.key);if(f.chase)actions.add('chase');
    if(o.hp!==last){hits.push([n,last-o.hp,Math.round(f.y),Math.round(o.y)]);last=o.hp;}
    if(f.act?.key==='dive'&&o.fall?.phase==='air')trace.push(o.vy);
    if(stage===7&&!o.fall&&!f.act&&f.y===0&&done===-1)done=n;
    if(done>=0&&n-done>38)break;
  }
  console.log('combo',Array.from(actions),hits,done);
  assert.deepEqual(Array.from(actions),['light1','light2','launcher','chase','airPunch','airKick','dive']);
  assert(hits.length>=6);assert(trace.some(v=>v<-20));assert(done>0);
}
function duel(){
  const [f,o]=setup('qiaofeng',495),q=window.qa;let n=0,hasDuanAttack=false,hasQiaoAttack=false,maxH=0,minZoom=2;
  window.opponentInput=cpu=>{
    const k=cpu.ai.keys={},cmd=cpu.ai.commands=[];
    const press=(button,dir='neutral')=>cmd.push({button,dir,kind:'press'});
    if(n===29||n===550)press('jump','up');
    if(n>115&&n<240&&cpu.y<f.y-60)k.up=true;
    if(n>250 && Math.abs(cpu.y-f.y)>65){k.up=cpu.y<f.y;k.down=cpu.y>f.y;}
    if(n===136||n===270||n===425||n===590)press('punch','forward');
    if(n===306||n===396)press('dash');
    if(n===332||n===365)press('kick');
    if(n===479||n===510)press('punch');
  };
  for(n=0;n<677;n++){
    if(n===25){key('KeyW',true);tap('Space');}if(n===160)key('KeyW',false);
    if(n===192)push('forward','p');
    if(n===290)tap('KeyU');
    if(n===336)tap('KeyJ');if(n===357)tap('KeyK');
    if(n===389){key('KeyW',true);tap('Space');}if(n===423)key('KeyW',false);
    if(n===425)key('KeyS',true);if(n===524)key('KeyS',false);
    step();maxH=Math.max(maxH,f.y,o.y);minZoom=Math.min(minZoom,q.camera.zoom);
    if(f.act&&f.y>300&&f.act.key!=='dash')hasQiaoAttack=true;
    if(o.act&&o.y>300&&o.act.key!=='dash')hasDuanAttack=true;
  }
  console.log('duel',{maxH,minZoom,hasDuanAttack,hasQiaoAttack,damage:[f.d.hp-f.hp,o.d.hp-o.hp]});
  assert(maxH>1300);assert(minZoom<.8);assert(hasQiaoAttack&&hasDuanAttack);assert(f.hp<f.d.hp&&o.hp<o.d.hp);
}
function regress(){
  const q=window.qa;
  for(const id of ['qiaofeng','duanyu']){
    const ground=id==='qiaofeng'?['kanglong','qinlong','jianlong','quake']:['shaoshang','beiming','shaoze','shangyang'];
    const cases=[['forward','p',ground[0]],['back','p',ground[1]],['up','p',ground[2]],['down','p',ground[3]],['neutral','p','light1'],['neutral','k','kick'],['forward','k','knee'],['up','k','launcher'],['down','k','sweep'],['neutral','u','dash'],['neutral','i','ult']];
    for(const [d,b,act] of cases){
      const [f]=setup(id,300);f.qi=300;push(d,b);step();assert.equal(f.act?.key,act,id+' '+d+' '+b);
    }
    for(const face of [-1,1]){
      const [f]=setup(id,300,face),forward=face>0?'KeyD':'KeyA',back=face>0?'KeyA':'KeyD';
      key(back,true);wait(4);key(back,false);wait(2);key(forward,true);tap('KeyJ');key(forward,false);step();
      assert.equal(f.act?.key,ground[0]+'EX');assert.equal(f.qi,200);
    }
    const [f]=setup(id);f.qi=0;push('up','j');wait(10);assert(f.y>0||f.vy>0);assert(!f.flying);
    setup(id);tap('Space');wait(4);tap('Space');wait(39);assert(q.actors[0].flying&&q.actors[0].y>340);
    q.actors[0].qi=.05;wait(110);assert.equal(q.actors[0].y,0);assert(!q.actors[0].flying);
    setup(id);tap('KeyL');step();assert.equal(q.actors[0].act.key,'qiShot');
    setup(id);key('KeyL',true);wait(70);key('KeyL',false);step();assert(q.actors[0].qi>135&&!q.actors[0].act);
    setup(id);q.actors[0].qi=299;tap('KeyI');step();assert(!q.actors[0].act);
  }
  for(const id of ['qiaofeng','duanyu']){
    const [f,o]=setup(id,516);f.qi=300;const before=o.hp;tap('KeyI');
    let peak=0,col=new Set(),merged=false,hit=[],last=o.hp;
    for(let n=0;n<250;n++){
      step();peak=Math.max(peak,id==='qiaofeng'?q.volley.filter(d=>d.origin&&!d.end).length:q.missiles.filter(p=>p.group&&p.age>0).length);
      for(const m of q.missiles){if(m.group)col.add(m.color);if(m.merged)merged=true;}
      if(last!==o.hp){hit.push(last-o.hp);last=o.hp;}
    }
    console.log(id,'ult',{peak,merged,colors:col.size,hit});
    if(id==='qiaofeng'){assert.deepEqual(hit,[12,13,11,12,330]);assert.equal(peak,5);}
    else{assert.equal(col.size,6);assert(merged);assert.deepEqual(hit,[320]);assert.equal(peak,6);}
  }
  const [f,o]=setup('duanyu',215);const before=o.hp;push('forward','p');wait(17);
  o.inv=40;wait(85);assert.equal(o.hp,before);
  const [counter,att]=setup('duanyu');counter.qi=0;push('back','p');step();const h=counter.hp;q.applyHit(att,counter,{dmg:80});assert.equal(counter.hp,h);assert.equal(att.qi,206);assert(counter.qi>=100);
  for(const facing of [-1,1]){
    const forward=facing>0?'KeyD':'KeyA',back=facing>0?'KeyA':'KeyD';
    for(const ex of [false,true]){
      const [a,b]=setup('qiaofeng',600,facing),h=b.hp;
      if(ex){key(back,true);wait(3);key(back,false);}
      key(forward,true);tap('KeyJ');key(forward,false);
      let bounce=false,dist=9999;
      for(let n=0;n<155;n++){
        step();dist=Math.min(dist,facing>0?2080-b.x:b.x-120);
        if(b.fall?.bounce && !b.fall.wall && b.vx*facing<-6)bounce=true;
      }
      assert.equal(h-b.hp,ex?158:125);assert(dist<32);assert.equal(bounce,ex);
    }
    const [a,b]=setup('qiaofeng',610,facing);key(back,true);tap('KeyJ');key(back,false);wait(155);
    assert.equal(b.d.hp-b.hp,40);assert(Math.abs(b.x-a.x)<151);
  }
  for(const airborne of [false,true]){
    const [a,b]=setup('qiaofeng',430);if(airborne){q.takeOff(b);wait(32);}
    push('down','p');wait(145);assert.equal(b.d.hp-b.hp,airborne?0:85);
  }
  {
    const [a,b]=setup('duanyu',400);push('down','p');wait(160);assert.equal(b.d.hp-b.hp,3*28);
    const [s,t]=setup('duanyu',410);q.takeOff(t);wait(30);push('up','p');wait(100);assert.equal(t.d.hp-t.hp,80);
    const [u,v]=setup('duanyu',810);q.takeOff(u);wait(30);tap('KeyJ');wait(90);assert.equal(v.d.hp-v.hp,66);
  }
  {
    const [a,b]=setup('qiaofeng',90);let hits=[];
    let last=b.hp;let two=false,three=false;tap('KeyJ');
    for(let n=0;n<130;n++){
      if(a.act?.key==='light1'&&a.t>a.act.len*.62&&!two){tap('KeyJ');two=true;}
      if(a.act?.key==='light2'&&a.t>a.act.len*.62&&!three){tap('KeyJ');three=true;}
      step();if(b.hp!==last){hits.push(last-b.hp);last=b.hp;}
    }
    assert.deepEqual(hits,[34,37,42]);assert(b.x-a.x>135);
  }
  {
    const [a,b]=setup('duanyu',520);q.executeCommand(a,{button:'punch',dir:'forward',strong:true});q.executeCommand(b,{button:'qi',kind:'release',heldMs:1});wait(95);
    assert.equal(a.hp,a.d.hp);assert.equal(b.d.hp-b.hp,146);
    const [dodger,attacker]=setup('duanyu',110);push('back','u');step();
    assert.equal(q.applyHit(attacker,dodger,{dmg:45,reach:300}),false);
    for(let n=0;n<40;n++)step();assert(dodger.x<attacker.x-535);
  }
  console.log('moves, facing, EX, charge, minimum energy, ultimate damage, combo buffer, flight and dodge OK');
}
function halfInput(face){
  const back=face>0?'KeyA':'KeyD',forward=face>0?'KeyD':'KeyA';
  key(back,true);wait(2);key('KeyS',true);wait(2);key(back,false);wait(2);
  key(forward,true);wait(2);key('KeyS',false);wait(2);tap('KeyJ');key(forward,false);step();
}
function responsiveness(){
  const q=window.qa;
  {
    const [a,b]=setup('qiaofeng',135);for(let n=0;n<3;n++)tap('KeyJ');
    wait(90);assert.equal(b.d.hp-b.hp,34+37+42,'three fast key down/up pairs retain each stage');
    assert.equal(a.buffer.length,0);
  }
  {
    const [a]=setup('qiaofeng',500);tap('KeyJ');step();tap('KeyU');wait(4);
    assert.equal(a.act.key,'light1');assert.equal(a.inv,0);
    wait(4);assert.equal(a.act.key,'dash');assert(a.inv>0);
  }
  {
    const [a,b]=setup('qiaofeng',120);b.depth=165;b.depthHold=120;
    tap('KeyJ');wait(26);assert.equal(b.d.hp,b.hp,'punch on separate depth misses');
    b.depth=a.depth;tap('KeyK');wait(11);assert(b.fall&&a.chaseTicks>0);
  }
  {
    const [a,b]=setup('duanyu',608);push('forward','p');wait(23);
    assert(q.missiles.length);b.depth=155;b.depthHold=120;wait(78);
    assert.equal(b.hp,b.d.hp,'shot can pass on a separate lane without invincibility');
    push('forward','p');wait(65);assert.equal(b.d.hp-b.hp,110,'next shot aims at the new lane');
  }
  {
    const [a]=setup('qiaofeng');a.qi=100;wait(42);assert.equal(a.qi,100);
    wait(1);assert(a.qi>100);const before=a.qi;key('KeyD',true);wait(50);key('KeyD',false);
    assert.equal(a.qi,before,'walking cancels passive recovery');
    tap('KeyJ');wait(15);assert.equal(a.idleTicks,0);
  }
  {
    const [a]=setup('qiaofeng',540);a.qi=109;const at=a.x;
    q.setStick(.24,0);wait(80);q.setStick(0,0);
    assert(Math.abs(a.x-at-80*.24*a.d.walk)<.01,'quarter throw moves continuously');
    assert.equal(a.qi,109,'a moving thumb does not regenerate qi');
    const before=a.x;q.setStick(-.25,0);wait(8);q.setStick(0,0);
    assert(Math.abs(before-a.x-8*.25*.75*a.d.walk)<.01,'micro-retreat uses the backward speed');
  }
  for(const face of [-1,1]){
    const [a,b]=setup('qiaofeng',400,face);
    assert.equal(a.qi,300);assert.equal(b.qi,300);
    halfInput(face);assert.equal(a.act.key,'ult');assert.equal(a.qi,0);
    const [low]=setup('qiaofeng',400,face);low.qi=155;halfInput(face);
    assert.equal(low.act,null);assert(q.messages.some(m=>m.text.includes('三格')));
  }
  {
    const [a]=setup('qiaofeng',450);tap('Space');wait(15);assert(a.y>20);
    halfInput(1);assert(a.act?.airCast&&a.qi===0);const height=a.y;
    wait(14);assert.equal(a.y,height,'airborne ultimate holds its casting point');
  }
  console.log('fast press/release buffer, recovery cancel, depth dodge and reacquisition, passive energy and mirrored half circles OK');
}
function bufferedApproach(){
  {
    const [a,b]=setup('qiaofeng',90);
    push('down','u');wait(12);tap('KeyJ');
    wait(10);
    assert(a.x>b.x&&a.face===-1,'counter turns after the side switch');
    assert.equal(b.d.hp-b.hp,34,'explicit buffered punch steps back into its committed lane');
  }
  {
    const [a,b]=setup('qiaofeng',125);
    tap('KeyK');step();tap('Space');step();tap('KeyJ');
    wait(13);assert(a.chase,'buffered jump starts immediately on launch confirmation');
    wait(28);
    assert(b.d.hp-b.hp>=55+36,'next buffered punch survives the chase');
  }
  {
    const [a,b]=setup('qiaofeng',510);
    tap('KeyK');step();tap('Space');wait(30);
    assert(!a.chase&&!a.flying&&b.hp===b.d.hp,'whiffing the kick cannot start a super chase');
  }
}
bufferedApproach();
responsiveness();
regress();
combo();
duel();

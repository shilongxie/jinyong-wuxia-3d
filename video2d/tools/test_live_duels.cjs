/* Default CPU, opening positions, meter, intro and first ten seconds of each match.
 * Only player one receives keyboard input. No opponent override or state injection.
 * Run with node video2d/tools/test_live_duels.cjs. */
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../game');
const stageFile=path.join(root,'flight-scene.js'),marker='/* ---------------- 启动 ---------------- */';
const src=fs.readFileSync(path.join(root,'game.js'),'utf8');
const getJson=file=>JSON.parse(fs.readFileSync(file,'utf8'));
const metadata={};
for(const name of ['qiaofeng','duanyu']){
 const d=path.join(root,'data/sprites',name);metadata[name]=Object.fromEntries(getJson(path.join(d,'index.json')).map(k=>[k,getJson(path.join(d,k+'.json'))]));
}
let seedState=1, clock=0;const math=Object.create(Math);
math.random=()=>((seedState=(Math.imul(seedState,1664525)+1013904223)>>>0)/0x100000000);
const hooks={},sandbox={Math:math,metadata,document:{getElementById:()=>({getContext:()=>({}),addEventListener(){}})},innerWidth:844,innerHeight:390,devicePixelRatio:1,matchMedia:()=>({matches:false}),location:{search:''},performance:{now:()=>clock},addEventListener:(name,f)=>hooks[name]=f};
sandbox.window=sandbox;
const vmc=vm.createContext(sandbox);vm.runInContext(fs.readFileSync(stageFile,'utf8'),vmc);
vm.runInContext(src.slice(0,src.indexOf(marker))+`
Object.assign(SPR,globalThis.metadata);
globalThis.q={ startMatch,step,get mode(){return game.mode},get actors(){return F}, };
})();`,vmc);
const q=sandbox.q,per=36;
const input=(c,on)=>hooks[on?'keydown':'keyup']({code:c,preventDefault(){}});
const tap=c=>{input(c,true);input(c,false)};
function run(id,style,seed){
  seedState=seed;clock=0;
  q.startMatch(id);
  const [a,b]=q.actors;
  const step=()=>{clock+=1000/60;q.step()};
  while(q.mode==='intro')step();
  let toward=null,sinceLaunch=-999,lastChase=-999,lastPlayerAct=null,lastCpuAct=null;
  const v={style,first:'',earlyUlt:false,stunned:0,follow:false,playerAir:false,cpuAir:false,
    playerHit:false,cpuHit:false,half:false,halfHit:false};
  let leftHP=a.hp,rightHP=b.hp;
  const stopWalk=()=>{if(toward){input(toward,false);toward=null;}};
  const walk=where=>{if(toward!==where){stopWalk();toward=where;input(where,true);}};
  const rel=(dir,key)=>{const d=dir==='forward'?(a.face>0?'KeyD':'KeyA'):dir==='back'?(a.face>0?'KeyA':'KeyD'):dir==='up'?'KeyW':'KeyS';stopWalk();input(d,true);tap(key);input(d,false);};
  for(let t=0;t<600&&q.mode==='fight';t++){
   const sep=Math.abs(a.x-b.x),air=a.flying||a.y>0;
   if(style!=='idle'){
     // Normal T=0 starts for both competitors. Player starts after a human reaction delay.
     if(style==='retreat'&&t===16)walk(a.face>0?'KeyA':'KeyD');
     if(style==='retreat'&&t===57)stopWalk();
     if(style==='half'){
       if(t===20)input('KeyA',true);
       if(t===23)input('KeyS',true);
       if(t===26)input('KeyA',false);
       if(t===29)input('KeyD',true);
       if(t===32)input('KeyS',false);
       if(t===35){tap('KeyJ');input('KeyD',false);}
     }
     if(t===16 && style==='palm')rel('forward','KeyJ');
     if(t===18 && style==='flight')rel('up','Space');
     if(t>=20 && !(style==='palm'&&t<80) && !(style==='half'&&t<125) && !(style==='retreat'&&t<58)){
       // Over/undershoot spacing as a thumb user might: reevaluate every 12 frames.
       if(t%12===0){if(sep>174)walk(a.face>0?'KeyD':'KeyA');else stopWalk();}
       if(t%60===33 && sep<220){stopWalk();tap('KeyK');}
       if(t%60===10 && sep<183){stopWalk();tap('KeyJ');}
       if(t%60===22 && sep<183){stopWalk();tap('KeyJ');}
       if(style==='flight'&&t%150===46&&air&&sep>300)rel('forward','KeyU');
       if(style==='flight'&&t%180===54&&!air&&!a.fall)rel('up','Space');
       if(sinceLaunch>=0 && t-sinceLaunch===12){stopWalk();tap('Space');}
       if(lastChase>=0 && t-lastChase===19){stopWalk();tap('KeyJ');}
     }
   }
   step();
   const inAir=a.y>50&&b.y>50;
   if(b.act && b.act!==lastCpuAct){
     if(!v.first)v.first=b.act.key;
     if(inAir&&!b.act.m.ghosts)v.cpuAir=true;
     if(b.act.key==='ult'&&t<100)v.earlyUlt=true;
   }
   lastCpuAct=b.act;
   if(a.act&&a.act!==lastPlayerAct){
     if(a.act.key==='ult')v.half=true;
     if(inAir&&!a.act.m.ghosts)v.playerAir=true;
   }
   lastPlayerAct=a.act;
   if(t<180&&(a.fall||a.stun>0))v.stunned++;
   if(b.hp<rightHP){
     v.playerHit=true;
     if(v.half&&t<125)v.halfHit=true;
     if(t-lastChase<55&&a.y>75)v.follow=true;
   }
   if(a.hp<leftHP)v.cpuHit=true;
   if(a.chaseTicks>0&&b.fall?.phase==='air'&&t-sinceLaunch>70)sinceLaunch=t;
   if(a.chase?.age===1)lastChase=t;
   leftHP=a.hp;rightHP=b.hp;
  }
  stopWalk();return v;
}
const styles=['idle','walk','palm','flight','retreat','half'];
const results=[];
for(const style of styles){
  const matches=[];
  for(const id of ['qiaofeng','duanyu']){
    for(let i=1;i<=per;i++)matches.push(run(id,style,Math.imul(i,0x9e3779b9)>>>0));
  }
  const count=predicate=>matches.filter(predicate).length;
  const stats={style,matches:matches.length,earlyCPUUlt:count(r=>r.earlyUlt),
    lockedFrames:Math.round(matches.reduce((total,r)=>total+r.stunned,0)/matches.length),
    pursuitFollowup:count(r=>r.follow),bothAirAttacked:count(r=>r.playerAir&&r.cpuAir),
    bothDealtDamage:count(r=>r.playerHit&&r.cpuHit),playerUltimate:count(r=>r.half),
    ultimateConnected:count(r=>r.halfHit)};
  results.push(stats);
  if(style==='idle'||style==='walk')assert.equal(count(r=>r.first==='ult'),0);
  if(style==='walk'){
    assert(stats.earlyCPUUlt<matches.length/3,'the CPU should not habitually open with a super');
    assert(stats.pursuitFollowup>matches.length/2,'a natural approach should allow launch/jump/punch');
    assert(stats.bothDealtDamage>matches.length/2,'the live CPU must fight back');
  }
  if(style==='flight')assert(stats.bothAirAttacked>matches.length/2);
  if(style==='half'){
    assert(stats.playerUltimate>matches.length/2);
    assert(stats.ultimateConnected>0&&stats.ultimateConnected<matches.length,'the super can connect or miss');
  }
}
console.table(results);

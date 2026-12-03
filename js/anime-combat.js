/* Confirmed anime character release: deterministic moves on the existing WX engine.
 * All timing below is 60 Hz simulation frames. Renderers consume named clips/events;
 * there is no animation retargeting, renderer dependency or source-model mutation here. */
(function () {
'use strict';
const W=WX,{G,EV,v3,add,sub,mul,norm,cp,center,headP,dirTo,flatDir,act,melee,proj,beam,dist,clamp}=W;
const BAR=100/3, GOLD='#ffc65a', VIOLET='#dccbff';
const isQ=f=>f.def.id==='qiaofeng', color=f=>isQ(f)?GOLD:VIOLET;
const event=(f,id,ex=false)=>{f.moveSerial=(f.moveSerial||0)+1;EV.emit('animeMove',{f,id,ex});};
function action(f,id,pose,startup,total,fire,options={}){
  act(f,total,pose,fire?{[startup]:fire}:{},{startup,cancel:options.cancel??Math.max(startup+3,total-10),clip:id,move:options.move,end:options.end});
  f.action.anime=true;f.action.id=id;f.action.active=3;
  event(f,id,!!options.ex);return f.action;
}
const gain=(f,n)=>f.gainQi(n);
function hit(f,options={}){return melee(f,{life:3,reach:.74,r:.5,dmg:35,stun:24,kb:.04,cat:'fist',color:color(f),anime:true,noScale:true,...options});}
function shot(f,options={}){return proj(f,{speed:.56,r:.2,life:65,dmg:110,stun:28,kb:.12,cat:'qi',fx:'finger',color:VIOLET,anime:true,special:true,noScale:true,...options});}
function consume(f,key){if(!f.input.press[key])return false;delete f.input.press[key];return true;}
function light(f,stage=1){
  if(f.dead||stage<1||stage>3)return false;
  const clips=isQ(f)?['jab','hook','elbow']:['fan_poke','fan_sweep','spin_kick'];
  const damage=isQ(f)?[34,37,40]:[30,33,37],last=stage===3;let air=f.p.y>.15;
  // Forward light after a launcher follows the airborne opponent; gameplay still owns Y.
  if(f.opp.p.y>.5&&(f.input.my>.35||f.input.forwardAttack)){
    const d=flatDir(f,f.opp);f.p=add(f.opp.p,mul(d,-1.1));f.v=v3(0,.06,0);f.inv=Math.max(f.inv,5);f.ghostT=10;
    air=true;EV.emit('animeChase',{f,target:f.opp});
  }
  const a=action(f,clips[stage-1],last&&!isQ(f)?'kick':stage===2?'combo':'punch',last?10:6,last?31:23,()=>{
    hit(f,{dmg:damage[stage-1],stun:last?35:25,basic:1,kb:.045,animeRecoil:last?1.35:.15,react:last?'stagger_back':stage===1?'hit_head':'hit_body',reach:last?.9:.73,r:air?.62:.5});
  },{cancel:last?26:11,move:t=>{if(t<8&&dist(f,f.opp)>1.2){const d=dirTo(f,f.opp);f.v=mul(d,.09);if(air)f.v.y=.035;}else if(air)f.v.y=Math.max(f.v.y,-.025);}});
  a.rush=stage;a.air=air;delete f.input.forwardAttack;return true;
}
function heavy(f){
  if(f.dead)return false;
  action(f,'heavy_launch',isQ(f)?'palm':'kick',14,43,()=>{
    hit(f,{basic:2,dmg:isQ(f)?88:78,reach:.9,r:.68,stun:52,kb:.12,launch:.32,react:'knockdown',fx:'palmhit',heavy:true});
  },{cancel:27,move:t=>{if(t<12&&dist(f,f.opp)>1.25)f.v=mul(flatDir(f,f.opp),.085);}});
  return true;
}
function skillIndex(f){
 const tag=f.input.skillDir||f.input.specialDir||'neutral';
 if(f.p.y>.15||tag==='air')return isQ(f)?3:0;
 if(tag==='up')return 2;
 if(tag==='down')return isQ(f)?1:3;
 if(tag==='forward')return 1;
 return 0;
}
function special(f,index=skillIndex(f)){
  if(f.dead||f.cd[index]>0||f.b('noSkill'))return false;
  const o=f.opp,s=f.def.skills[index];if(!s)return false;
  f.cd[index]=Math.ceil(s.cd*60);W.callout(f,s.name,color(f));W.sfx('skill');
  if(isQ(f)){
    if(index===0){
      // Half-second tell, then release. Continuing to hold charges an EX guard break.
      const a=action(f,'kanglong','palm',30,69,null,{cancel:65});
      a.charge=true;a.fired=false;
      a.move=t=>{
        f.v.x*=.6;f.v.z*=.6;
        if(t>=30&&(!f.input.specialHeld||t>=51)&&!a.fired){
          a.fired=true;const ex=t>=51&&f.qi>=BAR;if(ex)f.qi-=BAR;
          a.ex=ex;a.startup=t;a.dur=t+22;a.cancel=t+19;
          EV.emit('animeRelease',{f,id:'kanglong',ex});
          const d=flatDir(f,o);f.v=mul(d,.26);
          proj(f,{dmg:ex?140:120,speed:.43,r:ex?.66:.5,life:15,stun:42,kb:.1,animeRecoil:ex?3.8:2.8,unblock:ex,cat:'palm',fx:'dragon',color:GOLD,anime:true,special:true,noScale:true,size:ex?1.5:1});
        }
        if(a.fired&&t<a.startup+5)f.v=mul(flatDir(f,o),.22);
      };
    }else if(index===1){
      action(f,'qinlong','palm',16,37,()=>{
        // Two body-width grab has a finite range and can whiff or be dodged.
        if(dist(f,o)<=3.1)hit(f,{dmg:100,reach:Math.min(2.5,dist(f,o)*.65),r:.74,stun:43,kb:0,pull:true,unblock:true,cat:'grab',special:true,react:'hit_body',fx:'absorb'});
      },{cancel:23});
    }else if(index===2){
      action(f,'jianlong','palm',13,42,()=>{
        hit(f,{dmg:125,reach:.55,r:1.04,dy:1.1,stun:58,kb:.12,launch:.35,special:true,react:'knockdown',fx:'dragon',noScale:true});
        EV.emit('animePillar',{f,p:cp(f.p),color:GOLD});
      },{cancel:27});
    }else{
      action(f,'feilong','palm',12,42,()=>{
        const d=flatDir(f,o),origin=add(center(f),v3(d.x*.45,.2,d.z*.45));
        const target=add(o.p,v3(0,.35,0));
        proj(f,{pos:origin,vel:mul(norm(sub(target,origin)),.5),speed:.5,dmg:130,r:.6,life:42,stun:42,kb:.15,animeRecoil:1.8,cat:'palm',fx:'dragon',color:GOLD,anime:true,special:true,noScale:true});
        f.v.y=-.12;
      });
    }
  }else{
    if(index===0){
      action(f,'shaoshang','finger',15,37,()=>shot(f,{dmg:125,speed:.45,r:.29,fx:'swordwave'}),{cancel:29});
    }else if(index===1){
      const a=action(f,'shangyang','finger',10,36,()=>shot(f,{dmg:36,speed:.94,r:.11,stun:18,kb:.025}),{cancel:29});
      a.ev[14]=()=>shot(f,{dmg:36,speed:.94,r:.11,stun:18,kb:.025});
      a.ev[18]=()=>shot(f,{dmg:38,speed:.94,r:.11,stun:25,kb:.09});
    }else if(index===2){
      action(f,'shaoze','finger',11,33,()=>{
        const fd=flatDir(f,o),d=norm(add(mul(fd,.82),v3(0,.58,0)));
        shot(f,{dmg:115,vel:mul(d,.8),r:.24,life:26,stun:42,launch:.25,fx:'swordwave'});
      });
    }else{
      action(f,'beiming','cast',1,35,()=>{f.setBuff('beiming',30,1);EV.emit('animeCounterStance',{f});},{cancel:33});
    }
  }
  return true;
}
function blink(f,mx=f.input.mx||0,my=f.input.my||0){
  const snapshot=f.input.dodgeDir;if(snapshot){mx=snapshot.mx;my=snapshot.my;delete f.input.dodgeDir;}
  const cost=isQ(f)?8:5;
  if(f.dead||f.dashCd>0||f.qi<cost)return false;
  f.qi-=cost;f.dashCd=isQ(f)?45:30;f.ghostT=15;const o=f.opp,fd=flatDir(f,o),start=cp(f.p);
  const right=v3(-fd.z,0,fd.x);
  let dest;
  if(isQ(f)||my>.45&&dist(f,o)<3.5)dest=add(o.p,mul(fd,1.15));
  else{const d=Math.abs(mx)>.45?mul(right,Math.sign(mx)):mul(fd,my<-.3?-1:1);dest=add(f.p,mul(d,3.4));}
  dest.y=Math.max(0,f.p.y);const r=Math.hypot(dest.x,dest.z);if(r>W.ARENA-.5){dest.x*=((W.ARENA-.5)/r);dest.z*=((W.ARENA-.5)/r);}
  for(let i=1;i<=3;i++)f.ghosts.push({def:f.def,p:add(start,mul(sub(dest,start),i/4)),yaw:f.yaw,scale:f.scale,state:'idle',flying:false,action:null,alpha:.5-i*.08});
  f.p=dest;f.v=v3(0,0,0);f.inv=6;
  action(f,'blink','dash',1,12,null,{cancel:9});W.sfx('dash');
  EV.emit('animeBlink',{f,from:start,to:cp(dest),count:3});return true;
}
function counter(t,h){
  if(!t.b('beiming')||h.kind!=='melee'||h.animeCine||h.ult||t.inv>0||t.dead)return false;
  t.buffs.beiming.t=0;const a=h.owner;
  action(t,'beiming_counter','palm',1,25,null,{cancel:23});
  const steal=Math.min(a.qi,BAR);a.qi-=steal;t.qi=Math.min(100,t.qi+steal);
  W.hurt(a,110,t,{stun:44,kb:0,color:VIOLET,anime:true,special:true,noScale:true,react:'hit_body',freeze:32,noBreak:true,noMeterTarget:true},center(a));
  W.callout(t,'北冥神功',VIOLET);EV.emit('animeCounter',{f:t,target:a,stolen:steal});return true;
}
function ultimate(f){
  if(f.dead||f.qi<100||G.cine||G.ultIntro)return false;
  f.qi=0;f.inv=25;f.ultToken={shown:false};
  G.ultIntro={f,t:24,max:24};W.sfx('ult');EV.emit('animeUltWindup',{f});EV.emit('ult',{f});
  const a=action(f,'ult_start',isQ(f)?'palm':'cast',18,59,()=>{
    if(isQ(f))hit(f,{dmg:0,reach:1.05,r:.85,stun:0,kb:0,ult:true,animeUltimate:true,ultToken:f.ultToken,special:true,noBreak:true});
    else beam(f,{dmg:0,len:7,r:.3,life:3,color:VIOLET,fx:'fingerbeam',cat:'qi',anime:true,ult:true,animeUltimate:true,ultToken:f.ultToken,noBreak:true});
  },{cancel:58,move:t=>{if(isQ(f)&&t<18&&dist(f,f.opp)>1.55)f.v=mul(flatDir(f,f.opp),.13);}});
  a.ult=true;return true;
}
function confirmUltimate(f,target,h,p){
  if(f.ultToken?.shown||G.cine)return;
  f.ultToken.shown=true;h.life=0;
  const c=G.cine={anime:true,f,target,name:f.def.ult.name,t:192,max:192,elapsed:0,stop:0,strike:0,total:isQ(f)?18:7,impact:()=>{},origin:cp(f.p),targetOrigin:cp(target.p)};
  G.hitstop=0;f.inv=target.inv=999;f.v=target.v=v3(0,0,0);f.action={anime:true,id:'ult_combo',clip:'ult_combo',pose:isQ(f)?'combo':'cast',t:0,dur:192,ult:true};
  target.action=null;target.state='hit';target.lastReact='hit_body';target.hitstun=250;
  target.recoil=null;target.tumble=0;
  EV.emit('cineStart',{f});EV.emit('animeUltConfirmed',{f,target});
}
function advanceCinematic(dt){
 const c=G.cine;if(!c?.anime)return;
 let raw=Math.min(Math.max(0,dt),.05);
 // Only the final strike stops this rapid multi-hit sequence: exactly 12/60 s
 // of real time. Camera movement continues in the view using its independent dt.
 if(c.stop>0){
   const consumed=Math.min(c.stop,raw);c.stop-=consumed;raw-=consumed;
   if(c.stop<1e-9)c.stop=0;
   G.hitstop=Math.max(0,Math.ceil(c.stop*60-1e-9));
   if(raw<1e-9)return;
 }
 G.hitstop=0;
 c.elapsed+=raw*60;c.t=Math.max(0,c.max-c.elapsed);
 const f=c.f,target=c.target;f.action.t=c.elapsed;
 // First two shots hold still for a face close-up and the full-body charge.
 if(!isQ(f)){f.p.y=Math.min(1.3,c.elapsed/90);}
 if(c.elapsed>=102){
   const span=isQ(f)?2.35:7,first=102;
   while(c.strike<c.total&&c.elapsed>=first+c.strike*span){
     const index=++c.strike,final=index===c.total;
     if(isQ(f)){
       const d=flatDir(f,target),side=v3(-d.z,0,d.x),offset=(index%2?1:-1)*.18;
       f.p=add(target.p,add(mul(d,-1.03),mul(side,offset)));f.p.y=final?.2:.45;
       f.action.clip=final?'ult_finish':index%2?'jab':'hook';f.action.pose=final?'palm':'combo';
     }else{f.action.clip=final?'ult_finish':'finger';f.action.pose='finger';}
     const dmg=final?(isQ(f)?184:188):(isQ(f)?8:22);
     const visual={anime:true,animeCine:true,cineFinal:final,ult:true,noScale:true,noBreak:true,stun:final?75:10,kb:final?.7:0,launch:final?.35:0,color:color(f),react:final?'knockdown':'hit_body',cat:isQ(f)?'palm':'qi'};
     // Cinematic damage uses the same hurt path, armour and meter accounting as play.
     W.hurt(target,dmg,f,visual,center(target));
     if(!final){target.hitstun=250;target.action=null;target.v=v3(0,0,0);target.p.y=.55;target.dead=false;}
     EV.emit('animeUltStrike',{f,target,index,total:c.total,final,p:cp(center(target)),color:color(f)});
     if(final){c.finalAt=c.elapsed;c.finalStart=cp(target.p);c.finalDir=flatDir(f,target);c.stop=12/60;G.hitstop=12;G.whiteFlash=(G.whiteFlash||0)+2;G.shake=14;}
   }
 }
 if(c.finalAt!=null){
   const age=c.elapsed-c.finalAt,q=Math.min(1,age/30),out=Math.sin(Math.min(1,q*1.3)*Math.PI*.5)*3.6;
   const bounce=q>.68?(q-.68)/.32*1.5:0;
   target.p=add(c.finalStart,mul(c.finalDir,out-bounce));target.p.y=Math.max(0,.6+Math.sin(q*Math.PI)*1.2-q*.6);
   target.state='tumble';target.lastReact='knockdown';target.tumble=75;
 }
 if(c.t<=0){
   f.inv=target.inv=0;f.action=null;f.p.y=0;f.v=v3(0,0,0);target.v=v3(0,-.04,0);target.hitstun=target.dead?0:48;target.tumble=target.dead?0:48;target.airKnock=true;
   G.hitstop=0;G.cine=null;EV.emit('cineEnd',{});
 }
}
function tryInputs(f,cancel){
 if(f.lockT>0||f.dead)return;
 const p=f.input.press,a=f.action;
 if(cancel){
   if(a?.ult)return;
   // Only a landed normal can cancel to a heavy, special, blink or ultimate.
   if(a?.confirmed){
     if(consume(f,'U')&&f.qi>=100&&!f.b('noSkill'))return ultimate(f);
     if(consume(f,'special'))return special(f);
     for(let i=0;i<f.cd.length;i++)if(consume(f,'S'+i))return special(f,i);
     if(consume(f,'H'))return heavy(f);
     if(consume(f,'blink'))return blink(f);
   }
   if(a?.rush&&a.rush<3&&consume(f,'L'))return light(f,a.rush+1);
   return;
 }
 if(consume(f,'U')&&f.qi>=100&&!f.b('noSkill'))return ultimate(f);
 if(consume(f,'blink')||consume(f,'D'))return blink(f);
 if(consume(f,'special'))return special(f);
 for(let i=0;i<f.cd.length;i++)if(consume(f,'S'+i))return special(f,i);
 if(consume(f,'H'))return heavy(f);
 if(consume(f,'L'))return light(f,1);
}
function ai(ai){
 const f=ai.f,o=f.opp,inp=f.input,D=clamp(Math.round(ai.diff),0,2),d=dist(f,o);
 if(ai.holdT>0)ai.holdT--;else{inp.mx=0;inp.my=0;inp.guard=false;inp.autoGuard=false;inp.up=false;}
 inp.specialHeld=false;
 if(f.action?.confirmed&&f.action.t>=f.action.cancel){
   if(f.action.rush<3&&Math.random()<[.45,.76,.97][D])inp.press.L=14;
   if(f.action.rush===2&&Math.random()<[.06,.22,.45][D]){inp.skillDir=isQ(f)?'up':'forward';inp.press.special=14;}
   return;
 }
 if(--ai.t>0)return;
 ai.t=[35,22,13][D]+Math.floor(Math.random()*7);ai.holdT=ai.t;
 if(f.action||f.hitstun>0)return;
 const press=k=>{inp.press[k]=16;};
 const projectile=G.hits.some(h=>h.owner===o&&h.kind==='proj'&&dist({p:h.pos,scale:0},f)<4.5);
 const threat=(o.action&&d<2.5)||projectile;
 if(threat&&Math.random()<[.25,.52,.8][D]){inp.guard=true;ai.holdT=[13,20,25][D];if(!isQ(f)&&d<2&&f.cd[3]<=0&&Math.random()<.4){inp.skillDir='down';press('special');}return;}
 if(o.p.y>.6&&d<3.6&&f.cd[2]<=0){inp.skillDir='up';press('special');return;}
 if(f.qi>=100&&(f.hp<400||o.hp<360)&&d<(isQ(f)?2.4:6)&&Math.random()<[.35,.68,.95][D]){press('U');return;}
 if(o.p.y>.5&&d<3.2&&Math.random()<[.25,.6,.9][D]){inp.my=1;press('L');return;}
 const target=isQ(f)?1.3:3.2;
 if(d>target+.4)inp.my=1;else if(!isQ(f)&&d<2)inp.my=-.8;
 if(d>5.5)inp.my=1;
 if(d<1.9&&Math.random()<[.55,.72,.87][D]){press(Math.random()<.28?'H':'L');return;}
 if(isQ(f)){
   const index=d>1.9&&d<3.2?1:d<2&&Math.random()<.2?2:0;
   if(f.cd[index]<=0&&d<3.4&&Math.random()<[.3,.48,.7][D]){inp.skillDir=index===1?'forward':index===2?'up':'neutral';press('special');return;}
 }else if(d>2&&d<6){const index=Math.random()<.6?0:1;if(f.cd[index]<=0&&Math.random()<[.35,.6,.8][D]){inp.skillDir=index?'forward':'neutral';press('special');return;}}
 if(threat&&f.qi>10&&Math.random()<.22){inp.my=-1;press('blink');}
 if(D>0&&d>2.5&&Math.random()<.06)inp.up=true;
}
const definitions={
 qiaofeng:{title:'丐帮帮主 · 力量压制',robe:'#684329',trim:GOLD,pants:'#34241b',spd:4.5,pow:1,hp:1000,weapon:null,desc:'金色掌劲、近身三连与空中追击。亢龙蓄满可用一格内力破防。',
 skills:[['亢龙有悔',1.2,'near','必杀：蓄力半秒突进推掌；按住至蓄满消耗一格，EX破防。'],['擒龙功',2.7,'mid','前＋必杀：两身位内隔空抓回身前，可以继续连打。'],['见龙在田',2.3,'near','上＋必杀：上升金龙气柱，击飞近身或跳来的对手。'],['飞龙在天',2.0,'mid','空中＋必杀：斜向下推出金龙掌劲，击中震退。']],ult:'降龙十八掌'},
 duanyu:{title:'大理世子 · 远程灵动',robe:'#b1d3d1',trim:VIOLET,pants:'#e7e8e0',spd:5.9,pow:1,hp:1000,weapon:null,desc:'紫白剑气远程牵制，凌波微步闪避反击；受到伤害增加10%。',
 skills:[['少商剑',.9,'far','必杀：拇指射出粗短紫白剑气，速度适中、伤害高。'],['商阳剑',1.5,'far','前＋必杀：食指连射三道快速细剑气。'],['少泽剑',1.5,'mid','上＋必杀：向斜上方出剑，截击空中对手。'],['北冥神功',3.1,'def','下＋必杀：半秒反击架势，接住近身攻击并吸取一格内力。']],ult:'六脉神剑'}
};
for(const def of W.CHARS){const value=definitions[def.id];if(!value)continue;
 def.legacyCombat={hp:def.hp,pow:def.pow,spd:def.spd,skills:def.skills,ult:def.ult,mini:def.mini,weapon:def.weapon};
 const skills=value.skills;Object.assign(def,value,{anime:true,scale:1});
 def.skills=skills.map(([name,cd,ai,desc],index)=>({name,cd,ai,desc,use:f=>special(f,index)}));
 def.ult={name:value.ult,desc:isQ({def})?'命中后瞬身连打十八掌，金龙光波终结；消耗三格内力。':'六道剑气交叉连击，最终合成贯穿全屏的紫白剑气；消耗三格内力。',use:f=>ultimate(f)};
 def.mini=null;
}
W.AnimeCombat={BAR,definitions,light,heavy,special,blink,ultimate,tryInputs,counter,confirmUltimate,advanceCinematic,ai,skillIndex};
})();

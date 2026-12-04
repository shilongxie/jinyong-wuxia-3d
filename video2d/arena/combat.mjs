import { support, resolveTerrain, CRAGS, cragRadius, top } from './terrain.mjs';
export const RADIUS = 22, CEILING = 17, QI_MAX = 90;
export const COST = { skill: 30, ult: 90 };
export const COLORS = ['#ff3542','#ffb425','#42e85c','#19e5ef','#397fff','#c052ff'];
export const NAMES = { qiaofeng: '乔峰', duanyu: '段誉' };
export const MOVE_NAMES = { qiaofeng: { skill:'亢龙有悔', ult:'降龙十八掌' }, duanyu: { skill:'少商剑', ult:'六脉神剑' } };
const clamp = (n,a,b) => Math.min(b,Math.max(a,n));
const motion = {
  punch: { wind:.15, time:.40, damage:7 }, heavy:{ wind:.31,time:.66,damage:12 },
  skill: { wind:.36,time:.77,damage:15 }, ult:{ wind:.53,time:1.04,damage:33 },
  dodge: { wind:0,time:.34 }
};
function fighter(id,z) {
  return {id,x:0,y:z>0?4.35:5.1,z,yaw:z>0?Math.PI:0,hp:100,qi:30,act:null,serial:0,
    dodgeCd:0,stun:0,kx:0,kz:0,lift:0,travel:0,pace:'idle_fight',combo:0,lastColor:null};
}
function constrain(f) {
  const r=Math.hypot(f.x,f.z);
  if(r>RADIUS){f.x*=RADIUS/r;f.z*=RADIUS/r;}
  f.y=Math.min(f.y,CEILING);
}
export function axes(f,o) {
  const dx=o.x-f.x,dz=o.z-f.z,n=Math.hypot(dx,dz);
  const x=n>.001?dx/n:Math.sin(f.yaw), z=n>.001?dz/n:Math.cos(f.yaw);
  return {x,z,rx:-z,rz:x};
}
function direction(f,o,input) {
  const a=axes(f,o), side=input.side||0, forward=input.forward||0;
  const mag=Math.max(1,Math.hypot(side,forward));
  return {x:(a.x*forward+a.rx*side)/mag,z:(a.z*forward+a.rz*side)/mag};
}
function segmentDistance(a,b,x,y,z) {
  const dx=b.x-a.x,dy=b.y-a.y,dz=b.z-a.z;
  const t=clamp(((x-a.x)*dx+(y-a.y)*dy+(z-a.z)*dz)/(dx*dx+dy*dy+dz*dz||1),0,1);
  return Math.hypot(a.x+t*dx-x,a.y+t*dy-y,a.z+t*dz-z);
}
export class Duel {
  constructor(id='qiaofeng',random=Math.random) {
    this.f=[fighter(id,4.2),fighter(id==='duanyu'?'qiaofeng':'duanyu',-4.2)];
    this.random=random;this.shots=[];this.events=[];this.time=0;this.winner=null;this.aiTime=.8;
  }
  event(type,f,extra={}) { this.events.push({type,f,...extra}); }
  tryMove(i,name,input={}) {
    const f=this.f[i],o=this.f[1-i];
    if(!motion[name]||this.winner!==null||f.stun>0) return false;
    if(f.act && !(name==='dodge' && f.act.fired && f.act.name!=='dodge')) return false;
    if(name==='dodge' && f.dodgeCd>0) return false;
    const cost=COST[name]||0;
    if(f.qi+.00001<cost){this.event('empty',f,{cost});return false;}
    f.qi=Math.max(0,f.qi-cost);
    const face=axes(f,o); f.yaw=Math.atan2(face.x,face.z);
    const a=f.act={name,t:0,serial:++f.serial,fired:false,yaw:f.yaw};
    if(name==='dodge') {
      let d=direction(f,o,input);
      if(Math.hypot(d.x,d.z)<.1) d={x:face.rx,z:face.rz};
      a.dx=d.x;a.dz=d.z;a.dy=input.vertical||0;f.dodgeCd=.82;
    }
    if(name==='punch') f.combo=(f.combo+1)%2;
    this.event('move',f,{name});return true;
  }
  strike(f,o,damage,hard,dir,color) {
    if(o.act?.name==='dodge' && o.act.t<.29) {
      if(!o.act.evaded){o.act.evaded=true;o.qi=Math.min(QI_MAX,o.qi+6);this.event('evade',o);}
      return false;
    }
    o.hp=Math.max(0,o.hp-damage);o.act=null;o.stun=hard?.55:.26;
    o.hitFloor=o.y; o.kx=dir.x*(hard?5.8:2);o.kz=dir.z*(hard?5.8:2);o.lift=hard?2.8:0;
    f.qi=Math.min(QI_MAX,f.qi+(color?0:10));o.qi=Math.min(QI_MAX,o.qi+3);
    this.event('hit',o,{hard,color:color||'#fff0c7',damage});
    if(o.hp===0){this.winner=this.f.indexOf(f);this.shots=[];this.event('end',f);}
    return true;
  }
  release(f,o,a) {
    a.fired=true;
    const dir={x:Math.sin(a.yaw),z:Math.cos(a.yaw)};
    if(a.name==='punch'||a.name==='heavy'){
      const dx=o.x-f.x,dz=o.z-f.z,along=dx*dir.x+dz*dir.z,cross=dx*dir.z-dz*dir.x;
      if(along>=-.18 && along<=(a.name==='heavy'?2.25:1.95) && Math.abs(cross)<.76 && Math.abs(o.y-f.y)<1.0)
        this.strike(f,o,motion[a.name].damage,a.name==='heavy',dir);
      return;
    }
    const ox=f.x+dir.x*.52,oy=f.y+1.22,oz=f.z+dir.z*.52;
    const dx=o.x-ox,dy=o.y+1.05-oy,dz=o.z-oz,dist=Math.max(.15,Math.hypot(dx,dy,dz));
    const v={x:dx/dist,y:dy/dist,z:dz/dist};
    const right=axes(f,o),isDragon=f.id==='qiaofeng',six=a.name==='ult'&&!isDragon;
    const count=isDragon?3:six?6:1, group={done:false}, colors=COLORS.filter(c=>count!==1||c!==f.lastColor);
    for(let j=0;j<count;j++) {
      const color=isDragon?'#ffc854':colors.splice(Math.floor(this.random()*colors.length),1)[0];
      if(count===1)f.lastColor=color;
      const angle=(j-1)*Math.PI*2/(count-1||1), width=isDragon?.38:.59;
      this.shots.push({f,group,x:ox,y:oy,z:oz,ox,oy,oz,v,right,dist,travel:0,age:0,
        side:j?Math.cos(angle)*width:0,rise:j?Math.sin(angle)*width+(isDragon?(j===1?.22:-.22):0):0,
        delay:j*(isDragon?.045:.018),speed:isDragon?14:18,color,dragon:isDragon,index:j,ult:a.name==='ult',
        damage:motion[a.name].damage});
    }
  }
  stepFighter(f,o,input,dt) {
    const beforeX=f.x,beforeZ=f.z,onGround=f.y<=support(f.x,f.z)+.025;
    f.dodgeCd=Math.max(0,f.dodgeCd-dt);f.qi=Math.min(QI_MAX,f.qi+dt*2.4);
    if(f.stun>0){
      f.stun=Math.max(0,f.stun-dt);f.x+=f.kx*dt;f.z+=f.kz*dt;
      f.kx*=Math.exp(-4*dt);f.kz*=Math.exp(-4*dt);f.y+=f.lift*dt;f.lift-=8*dt;
      if(f.y<f.hitFloor)f.y=f.hitFloor;
      f.pace='hit_body';constrain(f);resolveTerrain(f,beforeX,beforeZ,false);return;
    }
    const a=f.act;
    if(a) {
      a.t+=dt;
      if(a.name==='dodge'){
        const speed=14*(1-Math.min(1,a.t/motion.dodge.time))+.8;
        f.x+=a.dx*speed*dt;f.z+=a.dz*speed*dt;f.y+=a.dy*speed*.6*dt;
      } else {
        if((a.name==='punch'||a.name==='heavy') && a.t<motion[a.name].wind){
          const d=Math.hypot(o.x-f.x,o.z-f.z);
          if(d>1.15){f.x+=Math.sin(a.yaw)*dt*2.4;f.z+=Math.cos(a.yaw)*dt*2.4;}
        }
        if(!a.fired && a.t>=motion[a.name].wind)this.release(f,o,a);
      }
      if(a.t>=motion[a.name].time)f.act=null;
    } else {
      const d=direction(f,o,input),vx=input.vertical||0;
      f.x+=d.x*dt*4.7;f.z+=d.z*dt*4.7;f.y+=vx*dt*3.5;
      const face=axes(f,o);f.yaw=Math.atan2(face.x,face.z);
      f.travel=Math.hypot(d.x,d.z);
      f.pace=Math.abs(vx)>.05||f.y>support(f.x,f.z)+.12?'block':!f.travel?'idle_fight':Math.abs(input.side||0)>.65?'strafe':input.forward<0?'walk_back':'walk_fwd';
    }
    constrain(f);
    resolveTerrain(f,beforeX,beforeZ,onGround && !(input.vertical>0) && !(a?.dy>0));
  }
  computer(dt){
    const [o,f]=this.f,a=o.act,dist=Math.hypot(f.x-o.x,f.z-o.z);
    const flank=Math.sin(this.time*.85+1);
    const retreat=Math.sin(this.time*.94)<-.56 && dist<5;
    const goalHeight=Math.min(CEILING,Math.max(support(f.x,f.z),o.y+1.25*Math.sin(this.time*.96)));
    const input={forward:retreat?-.85:dist>3.8?.88:dist<1.5?-.23:0,side:.56*flank,
      vertical:clamp((goalHeight-f.y)*1.3,-.85,.85)};
    this.aiTime-=dt;
    if(!f.act && f.stun<=0 && this.aiTime<=0){
      const incoming=this.shots.some(p=>p.f===o&&!p.group.done&&Math.hypot(p.x-f.x,p.z-f.z)<3.1);
      if((incoming||a?.name==='heavy'&&dist<2.2)&&this.random()<.55)this.tryMove(1,'dodge',{side:this.random()<.5?-1:1});
      else if(dist<2.15)this.tryMove(1,this.random()<.7?'punch':'heavy');
      else if(f.qi>=30 && dist<13 && this.random()<.55)this.tryMove(1,f.qi>=90?'ult':'skill');
      else if(dist<4)input.forward=.95;
      this.aiTime=.32+this.random()*.44;
    }
    if(!retreat&&dist<3.9&&dist>1.65)input.forward=.48;
    return input;
  }
  step(dt,player={},enemy=null) {
    if(this.winner!==null)return;
    this.time+=dt;
    const ai=enemy||this.computer(dt);
    this.stepFighter(this.f[0],this.f[1],player,dt);
    if(this.winner!==null)return;
    this.stepFighter(this.f[1],this.f[0],ai,dt);
    const [a,b]=this.f,dist=Math.hypot(b.x-a.x,b.z-a.z);
    if(dist<.86 && Math.abs(a.y-b.y)<1.45){
      const n=axes(a,b),away=(.86-dist)*.5;
      a.x-=n.x*away;a.z-=n.z*away;b.x+=n.x*away;b.z+=n.z*away;constrain(a);constrain(b);
    }
    for(const p of this.shots) {
      if(this.winner!==null)break;
      p.delay-=dt;if(p.delay>0)continue;
      const prev={x:p.x,y:p.y,z:p.z};p.age+=dt;p.travel+=dt*p.speed;
      const arc=Math.sin(Math.PI*clamp(p.travel/p.dist,0,1));
      p.x=p.ox+p.v.x*p.travel+p.right.rx*p.side*arc;p.z=p.oz+p.v.z*p.travel+p.right.rz*p.side*arc;
      p.y=p.oy+p.v.y*p.travel+p.rise*arc;
      // Obelisks and cliff walls also provide physical cover.
      if(CRAGS.some(c=>p.y<top(c) && Math.hypot(p.x-c.x,p.z-c.z)<cragRadius(c,Math.atan2(p.z-c.z,p.x-c.x))*.88)){
        p.blocked=true;continue;
      }
      const o=p.f===a?b:a;
      if(!p.group.done && segmentDistance(prev,p,o.x,o.y+1.05,o.z)<(p.dragon?.65:.51)){
        p.group.done=true;this.strike(p.f,o,p.damage,p.ult,axes(p.f,o),p.color);
      }
    }
    this.shots=this.shots.filter(p=>!p.blocked && p.travel<Math.min(32,p.dist+5.5) && p.y>-.5);
  }
}

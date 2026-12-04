import { loadFighter,renderFighter } from './fighters.mjs';
import { support, CRAGS, cragRadius, top } from './terrain.mjs';
import { buildStage } from './stage.mjs';
const T=globalThis.THREE,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
const ease=(a,b,t)=>a+(b-a)*t;
const atlasBase='../game/data/fx/';
const vertex='varying vec2 st; void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}';
const fragment=`
uniform sampler2D sheet; uniform vec2 cell, grid; uniform vec3 tint;
uniform float power, dragon; varying vec2 st;
void main(){
  vec2 bounded=clamp(st,vec2(.002),vec2(.998));
  vec4 raw=texture2D(sheet,(vec2(cell.x,grid.y-1.-cell.y)+bounded)/grid);
  float core=smoothstep(.58,1.,raw.a*dot(raw.rgb,vec3(.25,.5,.25)));
  vec3 col=mix(tint,vec3(1.),core*.76);
  if(dragon>.5)col=raw.rgb;
  gl_FragColor=vec4(col,raw.a*power);
  #include <colorspace_fragment>
}`;
export class ArenaView {
  constructor(canvas){
    this.renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance',alpha:false});
    this.renderer.outputColorSpace=T.SRGBColorSpace;
    this.renderer.shadowMap.enabled=true;this.renderer.shadowMap.type=T.PCFSoftShadowMap;
    this.scene=new T.Scene(); this.scene.background=new T.Color(0x9daaa3);
    this.camera=new T.PerspectiveCamera(40,1,.1,160);
    this.aim=V();this.yawOffset=0;this.pitch=.19;this.autoYaw=0;this.distance=7;
    this.effects=new Map();this.sparkles=[];this.plane=new T.PlaneGeometry(1,1);
    this.flashShape=new T.IcosahedronGeometry(1,0);
  }
  async load(){
    const tex=new T.TextureLoader();
    const [stage,people,atlas]=await Promise.all([
      buildStage(this.scene,this.renderer),
      Promise.all(['qiaofeng','duanyu'].map(id=>loadFighter(id,this.scene))),
      Promise.all(['six-swords.webp',...[0,1,2,3].map(i=>'palm-flight/flight-'+i+'.webp')].map(p=>tex.loadAsync(atlasBase+p)))
    ]);
    this.wind=stage;this.people=Object.fromEntries(people.map(p=>[p.id,p]));this.atlas=atlas;
    for(const t of atlas){t.colorSpace=T.SRGBColorSpace;t.generateMipmaps=false;t.minFilter=T.LinearFilter;}
  }
  resize(){
    const el=this.renderer.domElement,w=el.clientWidth,h=el.clientHeight;
    if(w===this.w&&h===this.h)return;
    this.w=w;this.h=h;this.camera.aspect=w/h;this.camera.fov=w<h?55:44;
    this.camera.updateProjectionMatrix();this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,w<h?1.6:1.55));
    this.renderer.setSize(w,h,false);
  }
  reset(){
    for(const [p,m] of this.effects){this.scene.remove(m);m.material.dispose();}this.effects.clear();
    for(const s of this.sparkles){this.scene.remove(s.mesh);s.mesh.material.dispose();}this.sparkles=[];
    this.snap=true;this.yawOffset=0;this.pitch=.12;
    if(this.people)for(const p of Object.values(this.people)){p.pose=null;p.from=null;p.blend=1;}
  }
  orbit(dx,dy){this.yawOffset-=dx*.009;this.pitch=T.MathUtils.clamp(this.pitch+dy*.006,-.08,.96);}
  frameCamera(duel,dt,menu){
    const [p,o]=duel.f, desiredYaw=Math.atan2(p.x-o.x,p.z-o.z);
    const k=this.snap?1:1-Math.exp(-dt*11);
    this.autoYaw+=Math.atan2(Math.sin(desiredYaw-this.autoYaw),Math.cos(desiredYaw-this.autoYaw))*k;
    const wide=this.camera.aspect>=1, gap=Math.hypot(o.x-p.x,o.z-p.z);
    const angle=this.autoYaw+this.yawOffset+(wide?.22:.17);
    const back=V(Math.sin(angle),0,Math.cos(angle)),right=V(Math.cos(angle),0,-Math.sin(angle));
    const manual=(1-Math.cos(this.yawOffset))*.5, span=Math.min(.49,.07+manual*.44);
    const focus=V(ease(p.x,o.x,span),p.y+1.08,ease(p.z,o.z,span));
    const toward=V(o.x-p.x,0,o.z-p.z).normalize();
    // The camera follows the player's shoulder; a height difference actually
    // pitches the chase camera toward the opponent, including vertical pursuit.
    const heightAngle=Math.atan2(o.y-p.y,Math.max(2,gap));
    const pitch=T.MathUtils.clamp(this.pitch-heightAngle*.74,-.83,1.06);
    const dist=(wide?3.1:3.75)+Math.min(1.5,gap*.045)+manual*Math.min(6,gap*.48);
    const side=wide?.76:.48;
    const pos=focus.clone().addScaledVector(back,dist*Math.cos(pitch)).addScaledVector(right,side);
    pos.y+=dist*Math.sin(pitch)+.45;
    pos.y=Math.max(support(pos.x,pos.z)+.45,pos.y);
    // Shorten the camera boom against nearby pinnacles; never look out from inside rock.
    for(let j=1;j<=12;j++){
      const n=j/12,x=ease(focus.x,pos.x,n),z=ease(focus.z,pos.z,n),y=ease(focus.y,pos.y,n);
      if(CRAGS.some(c=>y<top(c)+.22 && Math.hypot(x-c.x,z-c.z)<cragRadius(c,Math.atan2(z-c.z,x-c.x))+.2)){
        pos.lerp(focus,1-Math.max(.12,(j-1)/12));break;
      }
    }
    const aim=focus.clone().addScaledVector(toward,Math.min(4,gap*.46)*(1-manual)).addScaledVector(right,side*.73);
    aim.y+=Math.sin(heightAngle)*Math.min(4,gap*.50)*(1-manual);
    // Fit head and feet even when close opponents cross or change altitude.
    const axis=pos.clone().sub(aim).normalize(),horiz=V(0,1,0).cross(axis).normalize(),up=axis.clone().cross(horiz);
    const tangent=Math.tan(T.MathUtils.degToRad(this.camera.fov*.5));
    let pull=0;
    for(const actor of duel.f)for(const h of [.03,2.02]){
      const r=V(actor.x,actor.y+h,actor.z).sub(pos);
      const depth=-r.dot(axis);
      pull=Math.max(pull,(Math.abs(r.dot(horiz))+.42)/(tangent*this.camera.aspect*.89)-depth,
        (Math.abs(r.dot(up))+.08)/(tangent*.83)-depth);
    }
    pos.addScaledVector(axis,pull);
    this.camera.position.lerp(pos,k);this.aim.lerp(aim,k);this.camera.lookAt(this.aim);
    this.snap=false;
  }
  projectile(p){
    const m=new T.ShaderMaterial({vertexShader:vertex,fragmentShader:fragment,transparent:true,depthWrite:false,
      side:T.DoubleSide,uniforms:{sheet:{value:this.atlas[0]},cell:{value:new T.Vector2()},grid:{value:new T.Vector2(p.dragon?4:6,p.dragon?3:4)},
      tint:{value:new T.Color(p.color)},power:{value:1},dragon:{value:Number(p.dragon)}}});
    const mesh=new T.Mesh(this.plane,m);mesh.renderOrder=3;this.scene.add(mesh);return mesh;
  }
  syncShots(shots){
    const live=new Set(shots);
    for(const [p,m] of this.effects)if(!live.has(p)){this.scene.remove(m);m.material.dispose();this.effects.delete(p);}
    for(const p of shots){
      if(p.delay>0)continue;
      let m=this.effects.get(p);if(!m){m=this.projectile(p);this.effects.set(p,m);}
      const u=m.material.uniforms,frame=p.dragon?Math.min(47,Math.floor(p.age*47)):Math.floor(p.age*35+p.index*3)%24;
      u.sheet.value=this.atlas[p.dragon?1+Math.floor(frame/12):0];
      u.cell.value.set(frame%(p.dragon?4:6),Math.floor((p.dragon?frame%12:frame)/(p.dragon?4:6)));
      u.power.value=p.dragon&&p.index?(p.index===1?.52:.35):1;
      const x=V(p.v.x,p.v.y,p.v.z).normalize(),head=V(p.x,p.y,p.z);
      const toCam=this.camera.position.clone().sub(head).normalize(),z=toCam.addScaledVector(x,-toCam.dot(x));
      if(z.lengthSq()<.0001)z.set(0,1,0).addScaledVector(x,-x.y);z.normalize();
      const y=z.clone().cross(x);m.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z));
      const len=Math.min((p.dragon?(p.index?2.35:3.55):1.75)*(p.ult?1.18:1),Math.max(.09,p.travel*1.15));
      m.position.copy(head).addScaledVector(x,-len*.43);m.scale.set(len,len*(p.dragon?.50:.25),1);
    }
  }
  burst(f,color){
    for(let i=0;i<12;i++){
      const angle=i*2.4,dir=V(Math.cos(angle),Math.sin(i*6.1+angle),Math.sin(angle)).multiplyScalar(2+i%4);
      const mesh=new T.Mesh(this.flashShape,new T.MeshBasicMaterial({color,transparent:true,depthWrite:false}));
      mesh.position.set(f.x,f.y+1.05,f.z);mesh.scale.set(.045,.078,.045);this.scene.add(mesh);
      this.sparkles.push({mesh,dir,life:.30});
    }
  }
  render(duel,dt,time,menu=false){
    this.resize();this.wind(time);this.frameCamera(duel,dt,menu);
    for(const f of duel.f)renderFighter(this.people[f.id],f,duel,this.camera,dt,time);
    this.syncShots(duel.shots);
    this.sparkles=this.sparkles.filter(s=>{
      s.life-=dt;s.mesh.position.addScaledVector(s.dir,dt);s.mesh.material.opacity=Math.max(0,s.life/.30);
      if(s.life>0)return true;this.scene.remove(s.mesh);s.mesh.material.dispose();return false;
    });
    this.renderer.render(this.scene,this.camera);
  }
}

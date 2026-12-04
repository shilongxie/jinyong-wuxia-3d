import { support } from './terrain.mjs';
const T=globalThis.THREE;
const clipTime={punch:.40,heavy:.66,skill:.77,ult:1.04,dodge:.34};
const vert=`uniform vec4 tile;uniform vec2 atlas,anchor;uniform float bodyH,face,clock,wind,back,lean,reach;
varying vec2 st;
void main(){
  vec2 p=uv*tile.zw;
  st=(tile.xy+vec2(p.x,tile.w-p.y))/atlas;
  st.y=1.-st.y;
  float h=(p.y-(tile.w-anchor.y))/bodyH, x=(p.x-anchor.x)/bodyH;
  float shoulder=smoothstep(.17,.84,h),hem=1.-smoothstep(.04,.47,h);
  x+=back*(shoulder*(.021*sin(clock*3.6)+lean+reach*.1)+hem*.028*sin(clock*5.1+uv.x*3.)*(.4+wind));
  h+=back*(.011*sin(clock*3.6)*shoulder+.022*wind*hem*sin(clock*5.1+uv.x*4.));
  float z=.105*max(0.,1.-abs(x)*2.7)*sin(clamp(h,0.,1.)*3.14159);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(1.91*x*face,1.91*h,z,1.);
}`;
const frag=`uniform sampler2D sheet;uniform float opacity,flash;varying vec2 st;
void main(){vec4 c=texture2D(sheet,st);if(c.a*opacity<.035)discard;
 gl_FragColor=vec4(mix(c.rgb,vec3(1.),flash),c.a*opacity);
 #include <colorspace_fragment>
}`;
const plane=new T.PlaneGeometry(1,1,12,14);
function layer(scene){
  const mat=new T.ShaderMaterial({uniforms:{
    tile:{value:new T.Vector4()},atlas:{value:new T.Vector2()},anchor:{value:new T.Vector2()},bodyH:{value:1},face:{value:1},
    clock:{value:0},wind:{value:0},back:{value:0},lean:{value:0},reach:{value:0},opacity:{value:1},flash:{value:0},sheet:{value:null}
  },vertexShader:vert,fragmentShader:frag,side:T.DoubleSide,transparent:true,depthWrite:false});
  const mesh=new T.Mesh(plane,mat);mesh.frustumCulled=false;scene.add(mesh);return mesh;
}
function artistFrame(person,f,duel,look,time){
  const a=f.act,air=f.y-support(f.x,f.z)>.13;
  const back=look<-.48;
  if(back){
    let j=air&&f.travel>.08?1:0;
    if(air&&!a)j=1;
    if(f.stun>0||duel.winner!==null&&duel.f[duel.winner]!==f)j=2;
    else if(a){
      const t=a.t/clipTime[a.name];
      if(a.name==='dodge')j=2;
      else if(t<.31)j=3;
      else if(t<.8)j=a.name==='punch'||a.name==='heavy'?4:5;
      else j=3;
    }
    return {key:'rear'+j,tile:person.clips.rear.frames[j],back:1};
  }
  let key='idle',fraction=null;
  if(f.stun>0){key='hit';fraction=Math.min(.78,1-f.stun/.55);}
  else if(duel.winner!==null && duel.f[duel.winner]!==f){key='hit';fraction=.77;}
  else if(a){
    key=a.name==='dodge'?'jump':a.name==='punch'?'light1':a.name==='heavy'?(f.id==='duanyu'?'heavy':'light1'):(f.id==='duanyu'?'ult':'kanglong');
    fraction=a.t/clipTime[a.name];
  }else if(f.travel>.1&&person.clips.walk)key='walk';
  else if(air && f.travel>.1)key='jump';
  const clip=person.clips[key];
  let frame=fraction==null?Math.floor(time*clip.fps)%clip.frames.length:Math.floor(Math.max(0,Math.min(.999,fraction))*clip.frames.length);
  if(!a&&air&&key==='jump')frame=Math.floor(clip.frames.length*(.37+.05*Math.sin(time*4)));
  return {key,tile:clip.frames[frame],back:0};
}
export async function loadFighter(id,scene){
  const response=await fetch(id+'.json');if(!response.ok)throw Error('人物动作载入失败');
  const {pages,clips}=await response.json(),ldr=new T.TextureLoader();
  const maps=await Promise.all(Array.from({length:pages},(_,i)=>ldr.loadAsync(id+'-'+i+'.webp')));
  for(const tex of maps){tex.colorSpace=T.SRGBColorSpace;tex.generateMipmaps=false;tex.minFilter=T.LinearFilter;}
  const ctx=document.createElement('canvas');ctx.width=ctx.height=64;const c=ctx.getContext('2d'),g=c.createRadialGradient(32,32,1,32,32,32);
  g.addColorStop(0,'rgba(12,30,30,.75)');g.addColorStop(.56,'rgba(18,35,32,.36)');g.addColorStop(1,'rgba(14,30,30,0)');c.fillStyle=g;c.fillRect(0,0,64,64);
  const shadow=new T.Mesh(new T.PlaneGeometry(1.42,.97),new T.MeshBasicMaterial({map:new T.CanvasTexture(ctx),transparent:true,depthWrite:false}));
  shadow.rotation.x=-Math.PI/2;scene.add(shadow);
  return {id,maps,clips,mesh:layer(scene),previous:layer(scene),shadow,pose:null,blend:1,sign:1,clock:0};
}
export function renderFighter(person,f,duel,camera,dt,time){
  const eye=camera.position.clone().sub(new T.Vector3(f.x,f.y+1,f.z));eye.y=0;eye.normalize();
  const dx=Math.sin(f.yaw),dz=Math.cos(f.yaw),look=eye.x*dx+eye.z*dz;
  const lateral=dx*eye.z-dz*eye.x;
  if(Math.abs(lateral)>.12)person.sign=Math.sign(lateral);
  const sample=artistFrame(person,f,duel,look,time);
  if(person.pose && (person.pose.key!==sample.key || person.pose.face!==person.sign)){
    person.from=person.pose;person.blend=0;
  }
  sample.face=person.sign;person.blend=Math.min(1,person.blend+dt*13);
  const height=f.y-support(f.x,f.z);
  const sway=height>.12?.042*Math.sin(time*3+duel.f.indexOf(f)):0;
  const roll=f.act?.name==='dodge'?Math.sin(Math.PI*f.act.t/.34)*.19:0;
  function paint(mesh,pose,opacity){
    mesh.visible=!!pose&&opacity>.01;if(!mesh.visible)return;
    mesh.position.set(f.x,f.y+sway,f.z);
    const tiltY=Math.atan2(eye.x,eye.z);mesh.rotation.set(0,tiltY,0,'YXZ');mesh.rotateZ(roll*pose.face);
    // A small pitch keeps the face readable when passing above a hovering foe.
    mesh.rotateX(-Math.max(-.42,Math.min(.42,Math.atan2(camera.position.y-f.y-1,Math.hypot(camera.position.x-f.x,camera.position.z-f.z))*.52)));
    const [x,y,w,h,ax,ay,bh,i]=pose.tile,tex=person.maps[i],u=mesh.material.uniforms;
    u.sheet.value=tex;u.tile.value.set(x,y,w,h);u.atlas.value.set(tex.image.width,tex.image.height);
    u.anchor.value.set(ax,ay);u.bodyH.value=bh;u.face.value=pose.face;u.opacity.value=opacity;
    u.back.value=pose.back;u.clock.value=time;u.wind.value=height>.12?1:0;
    u.lean.value=f.act?.name==='dodge'?.16*Math.sin(f.act.t/.34*Math.PI):0;
    u.reach.value=f.act&&f.act.name!=='dodge'?Math.sin(Math.PI*f.act.t/clipTime[f.act.name]):0;
    u.flash.value=f.stun>.20&&Math.sin(f.stun*65)>.4?.42:0;
  }
  paint(person.previous,person.from,1-person.blend);paint(person.mesh,sample,person.blend);
  person.pose=sample;person.shadow.position.set(f.x,support(f.x,f.z)+.025,f.z);person.shadow.scale.setScalar(1+Math.min(3,height)*.14);person.shadow.material.opacity=.7/(1+height*.45);
}

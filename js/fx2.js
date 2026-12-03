/* Shared GPU effects. Particle motion and fading run in a single instanced draw. */
(() => {
const { G, EV } = WX;
const T = THREE, vec = p => new T.Vector3(p.x,p.y,p.z);
const X = new T.Vector3(1,0,0);
const limit = () => WX.LOW ? 670 : 1340;
const bursts = [], particles = [];
const distort = new T.Vector4(-2,-2,0,1);
let V, cloud, depthTarget, depthMaterial, frame = -1, focus = null, refractionFrames = 0, distortionPoint;
const noise = `float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}`;
const blend = { transparent:true, depthWrite:false, blending:T.AdditiveBlending, side:T.DoubleSide };
function particleAtlas(){
 return WX.V.canvasTex(1280,256,g=>{for(let kind=0;kind<5;kind++)for(let f=0;f<16;f++){
  g.save();g.translate(kind*256+(f%4)*64,Math.floor(f/4)*64);const t=f/15,r=5+t*24;
  if(kind===0){const grad=g.createRadialGradient(32,32,0,32,32,r);grad.addColorStop(0,'rgba(255,255,255,1)');grad.addColorStop(.2,'rgba(255,240,190,.9)');grad.addColorStop(1,'rgba(255,180,100,0)');g.fillStyle=grad;g.fillRect(0,0,64,64);g.strokeStyle='rgba(255,255,255,'+(1-t)+')';g.lineWidth=1.5;for(let j=0;j<9;j++){const a=j*2.39996;g.beginPath();g.moveTo(32+Math.cos(a)*r*.4,32+Math.sin(a)*r*.4);g.lineTo(32+Math.cos(a)*r,32+Math.sin(a)*r);g.stroke();}}
  if(kind===1){g.translate(32,32);g.rotate(t*2);g.fillStyle='rgba(255,255,255,'+(1-t)+')';g.beginPath();g.moveTo(-5,-17);g.lineTo(8,-4);g.lineTo(3,18);g.lineTo(-8,3);g.fill();}
  if(kind===2||kind===3){for(let j=0;j<10;j++){const a=j*2.39996,rr=5+t*15,x=32+Math.cos(a)*rr*.5,y=32+Math.sin(a)*rr*.5-t*7,grad=g.createRadialGradient(x,y,0,x,y,rr);grad.addColorStop(0,'rgba(255,255,255,'+((1-t)*.35)+')');grad.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=grad;g.fillRect(0,0,64,64);}}
  if(kind===4){g.translate(32,32);g.rotate(t*5);g.fillStyle='rgba(255,240,248,'+(1-t)+')';g.beginPath();g.ellipse(0,0,8+Math.sin(t*6)*3,15,-.5,0,7);g.fill();}
  g.restore();}});
}
function init(view) {
  V = view;
  const g = new T.InstancedBufferGeometry();
  g.copy(new T.PlaneGeometry(1,1));
  g.instanceCount = 0;
  for (const [name,size] of [['origin',3],['velocity',3],['tint',3],['params',4]]) {
    g.setAttribute(name,new T.InstancedBufferAttribute(new Float32Array(limit()*size),size).setUsage(T.DynamicDrawUsage));
  }
  cloud = new T.Mesh(g,new T.ShaderMaterial({
    uniforms:{ clock:{value:0}, sceneDepth:{value:null}, useDepth:{value:false},
      atlas:{value:particleAtlas()},viewport:{value:new T.Vector2(1,1)}, clipPlanes:{value:new T.Vector2(.1,1200)} },
    transparent:true, depthWrite:false,
    vertexShader:`
      attribute vec3 origin,velocity,tint; attribute vec4 params; uniform float clock;
      varying vec2 st; varying vec3 rgb; varying float age,kind,viewZ;
      void main(){
        st=uv*2.-1.; rgb=tint; kind=params.w;
        float time=max(0.,clock-params.x); age=time/params.y;
        vec3 p=origin+velocity*time;
        p.y-=time*time*(kind<1.5?.0018:0.);
        vec4 mv=viewMatrix*vec4(p,1.);
        float scale=params.z*(kind>1.5?1.+age*2.:1.-.6*age);
        float a=time*.22+origin.x;
        vec2 q=mat2(cos(a),-sin(a),sin(a),cos(a))*position.xy;
        mv.xy+=q*scale;viewZ=mv.z; gl_Position=projectionMatrix*mv;
      }`,
    fragmentShader:`
      varying vec2 st; varying vec3 rgb; varying float age,kind,viewZ;
      uniform sampler2D sceneDepth,atlas;uniform bool useDepth;uniform vec2 viewport,clipPlanes;
      #include <packing>
      ${noise}
      void main(){
        float f=floor(clamp(age,0.,.999)*16.);vec2 uv=(vec2(mod(f,4.)+floor(kind)*4.,floor(f/4.))+(st*.5+.5))/vec2(20.,4.);
        vec4 sprite=texture2D(atlas,uv);float shape=sprite.a;
        if(kind>1.5&&kind<2.5&&useDepth){
          float z=unpackRGBAToDepth(texture2D(sceneDepth,gl_FragCoord.xy/viewport));
          float wall=perspectiveDepthToViewZ(z,clipPlanes.x,clipPlanes.y);
          shape*=smoothstep(0.,.42,viewZ-wall);
        }
        gl_FragColor=vec4(rgb*sprite.rgb,shape*max(0.,1.-age));
      }`
  }));
  cloud.frustumCulled = false;
  V.scene.add(cloud);
}
function emit(p,c,n,style=0,force=1) {
  if (!cloud) return;
  const tint = new T.Color(c).multiplyScalar(style===2 ? 1.1 : 2.8);
  const count = WX.LOW ? Math.ceil(n/2) : n;
  for (let i=0;i<count && particles.length<limit();i++) {
    const v = new T.Vector3(Math.random()-.5,Math.random()-.12,Math.random()-.5).multiplyScalar(.13*force);
    if (style===2||style===3) v.y = .023+Math.random()*.033;
    particles.push({ p:vec(p),v,tint,start:G.frame,life:18+Math.random()*(style>=2?42:17),
      size:(.15+Math.random()*.2)*(style===2?3:style===3?2:style===4?1.5:1),style });
  }
}
function depth(renderer,camera,enabled=true) {
  if(!cloud)return;
  const u=cloud.material.uniforms;
  u.useDepth.value=enabled&&particles.some(d=>d.style===2);
  if(!u.useDepth.value)return;
  renderer.getDrawingBufferSize(u.viewport.value);
  if(!depthTarget) {
    depthTarget=new T.WebGLRenderTarget(1,1,{minFilter:T.NearestFilter,magFilter:T.NearestFilter});
    depthMaterial=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,blending:T.NoBlending});
    u.sceneDepth.value=depthTarget.texture;
  }
  const w=Math.min(WX.LOW?256:512,u.viewport.value.x);
  depthTarget.setSize(w,Math.max(1,Math.round(w/camera.aspect)));
  u.clipPlanes.value.set(camera.near,camera.far);
  const prevShadow=renderer.shadowMap.enabled;renderer.shadowMap.enabled=false;
  const prevTarget=renderer.getRenderTarget(), priorOverride=V.scene.overrideMaterial;
  const prevBackground=V.scene.background, prevClear=renderer.getClearColor(new T.Color()), prevAlpha=renderer.getClearAlpha();
  const hidden=[];
  V.scene.traverseVisible(o=>{
    if(o.isSprite||o.isInstancedMesh||o.material&&[].concat(o.material).some(m=>m.transparent)){
      hidden.push(o);o.visible=false;
    }
  });
  V.scene.overrideMaterial=depthMaterial;V.scene.background=null;
  try {
    renderer.setRenderTarget(depthTarget);renderer.setClearColor('#fff',1);
    renderer.clear();renderer.render(V.scene,camera);
  } finally {
    for(const o of hidden)o.visible=true;
    renderer.shadowMap.enabled=prevShadow;V.scene.overrideMaterial=priorOverride;V.scene.background=prevBackground;
    renderer.setClearColor(prevClear,prevAlpha);renderer.setRenderTarget(prevTarget);
  }
}
function fillParticles() {
  const g = cloud.geometry, a=g.attributes;
  let index=0;
  for (let i=0;i<particles.length;i++) {
    const d=particles[i];
    if (G.frame-d.start>=d.life) continue;
    a.origin.setXYZ(index,d.p.x,d.p.y,d.p.z);
    a.velocity.setXYZ(index,d.v.x,d.v.y,d.v.z);
    a.tint.setXYZ(index,d.tint.r,d.tint.g,d.tint.b);
    a.params.setXYZW(index,d.start,d.life,d.size,d.style);
    particles[index++]=d;
  }
  particles.length=index; g.instanceCount=index;
  for (const name of ['origin','velocity','tint','params']) a[name].needsUpdate=true;
  cloud.material.uniforms.clock.value=G.frame;
}
const swordShape = new T.Shape();
for (const [i,[x,y]] of [[-.8,-.027],[-.53,-.027],[-.53,-.16],[-.45,-.16],[-.43,-.075],[.37,-.064],[.77,0],[.37,.064],[-.43,.075],[-.45,.16],[-.53,.16],[-.53,.027]].entries()) {
  if(i) swordShape.lineTo(x,y); else swordShape.moveTo(x,y);
}
swordShape.closePath();
function swordGeometry() {
  return new T.ExtrudeGeometry(swordShape,{depth:.035,bevelEnabled:true,bevelSize:.015,bevelThickness:.013,bevelSegments:1});
}
function sword(h,withTrail=true) {
  const group=new T.Group(), blade=new T.Mesh(swordGeometry(),new T.ShaderMaterial({
    ...blend, uniforms:{tint:{value:new T.Color(h.color||'#d6ecff')},reveal:{value:1},alpha:{value:1}},
    vertexShader:`varying vec3 eye,n; varying vec2 st;
      void main(){st=position.xy;vec4 p=modelViewMatrix*vec4(position,1.);
        eye=normalize(-p.xyz);n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*p;}`,
    fragmentShader:`uniform vec3 tint; uniform float reveal,alpha; varying vec3 eye,n; varying vec2 st;
      ${noise}
      void main(){float v=noise(st*vec2(20.,42.));if(v<reveal)discard;
        float rim=pow(1.-abs(dot(normalize(eye),normalize(n))),2.);
        gl_FragColor=vec4(tint*(1.25+2.4*rim+1.4*(1.-smoothstep(0.,.12,v-reveal))),alpha*(.7+.3*(1.-reveal)));}`
  }));
  blade.rotation.x=.55; group.add(blade);
  if(!withTrail)return group;
  const pos=[],uv=[],alpha=[],index=[];for(let i=0;i<14;i++){const x=-.37-i*.19,b=pos.length/3;for(const [dx,dy,u,v]of [[-.14,-.055,0,0],[.14,-.055,1,0],[.14,.055,1,1],[-.14,.055,0,1]]){pos.push(x+dx,dy,0);uv.push(u,v);alpha.push(.2*(1-i/14));}index.push(b,b+1,b+2,b,b+2,b+3);}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setAttribute('fade',new T.Float32BufferAttribute(alpha,1));g.setIndex(index);
  const trace=new T.Mesh(g,new T.ShaderMaterial({...blend,uniforms:{tint:{value:blade.material.uniforms.tint.value.clone().multiplyScalar(2)}},vertexShader:'attribute float fade;varying float a;varying vec2 st;void main(){a=fade;st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 tint;varying float a;varying vec2 st;void main(){gl_FragColor=vec4(tint,a*(1.-abs(st.y*2.-1.)));}'}));trace.rotation.x=.5;
  group.add(trace); return group;
}
function updateSword(o,h) {
  const beam=h.kind==='beam', travel=Math.min(Math.max(0,h.t-1)*.78,WX.dist(h.owner,h.owner.opp));
  const bearing=vec(beam?h.dir:h.vel).normalize();
  let origin=o.userData.start;
  if(!origin){
    origin=o.userData.start=h.owner.def.id==='duanyu'?V.fingertip(h.owner):vec(h.origin||h.pos);
    if(h.meridian!==undefined)origin.y+=(h.meridian-2.5)*.024;
  }
  const p=beam ? origin.clone().addScaledVector(bearing,travel) : vec(h.pos).lerp(origin,Math.max(0,1-h.t/4));
  o.position.copy(p); o.quaternion.setFromUnitVectors(X,bearing);
  o.children[0].material.uniforms.reveal.value=Math.max(0,1-h.t/7);
  o.children[0].material.uniforms.reveal.value*=o.userData.solid ? 0 : 1;
  if (h.fxImpact && !beam) o.children[0].material.uniforms.reveal.value=0;
  if (h.ult && h.t<=5) { focus=p.clone(); distortionPoint=p.clone(); refractionFrames=8; }
}
function dragon(h, old) {
  const o=new T.Group();
  const curve=new T.CatmullRomCurve3([
    new T.Vector3(-3.2,0,0),new T.Vector3(-2.6,.14,-.16),new T.Vector3(-1.9,.5,.23),
    new T.Vector3(-1.25,.45,-.17),new T.Vector3(-.65,.1,-.11),new T.Vector3(-.13,.03,0)
  ]);
  const scales=new T.ShaderMaterial({...blend,uniforms:{clock:{value:0}},
    vertexShader:`varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`uniform float clock;varying vec2 st;
    void main(){vec2 q=st*vec2(30.,8.);q.x+=.5*mod(floor(q.y),2.);
      vec2 f=fract(q)-.5;float scale=1.-smoothstep(.28,.52,length(vec2(f.x,f.y*.75)));
      float pulse=.7+.3*sin(st.x*22.-clock);
      gl_FragColor=vec4(mix(vec3(1.4,.18,.022),vec3(2.5,1.02,.13),scale)*pulse,smoothstep(0.,.25,st.x)*.86);}`});
  const body=new T.Mesh(new T.TubeGeometry(curve,WX.LOW?20:36,.155,8,false),scales);
  o.add(body);
  o.add(old.head());
  const halo=V.sprite('#ffa93b',1.45,.8);halo.position.x=.1;o.add(halo);
  o.scale.setScalar(h.size||1);
  return o;
}
function updateDragon(o,h) {
  o.position.copy(vec(h.pos));o.quaternion.setFromUnitVectors(X,vec(h.vel).normalize());
  o.children[0].material.uniforms.clock.value=G.frame*.2;
  if (h.t!==o.userData.emit) {
    o.userData.emit=h.t;
    emit(o.position,'#ff8c27',5,3);
  }
}
function aura(h) {
  const o=new T.Group(), mat=new T.MeshBasicMaterial({...blend,color:new T.Color(h.color||'#e7f3ff').multiplyScalar(2)});
  o.add(new T.Mesh(new T.SphereGeometry(.29,16,12),mat));
  const ring=new T.Mesh(new T.RingGeometry(.3,.78,36),new T.ShaderMaterial({...blend,uniforms:{tint:{value:mat.color}},
    vertexShader:`varying vec2 st;void main(){st=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`uniform vec3 tint;varying vec2 st;void main(){float r=length(st);
      float a=exp(-12.*abs(r-.48))*(1.-smoothstep(.55,.78,r));gl_FragColor=vec4(tint,a*.65);}`}));
  o.add(ring);return o;
}
function updateAura(o,h) {
  o.position.copy(vec(h.kind==='melee'?WX.meleeCenter(h):h.pos));
  o.lookAt(V.camera.position);
  o.scale.setScalar(Math.max(.55,h.r*1.7)*(1+.13*Math.sin(h.t*.7)));
  o.children[0].material.opacity=.55;
  if (h.fx==='poison' && o.userData.emit!==h.t) {o.userData.emit=h.t;emit(o.position,'#83d546',4,2);}
}
function decal(p,ice) {
  const tex=V.canvasTex(128,128,ctx=>{
    ctx.translate(64,64);
    for(let i=0;i<11;i++){
      const a=i*Math.PI*2/11, x=Math.cos(a), y=Math.sin(a);
      ctx.strokeStyle=ice?'#c6f4ff':'#34190d'; ctx.lineWidth=ice?2:3;
      ctx.beginPath();ctx.moveTo(x*3,y*3);ctx.lineTo(x*25-y*6,y*25+x*6);
      ctx.lineTo(x*43+y*5,y*43-x*5);ctx.lineTo(x*(52+i%4*3),y*(52+i%4*3));ctx.stroke();
      ctx.beginPath();ctx.moveTo(x*24,y*24);ctx.lineTo(x*34-y*14,y*34+x*14);ctx.stroke();
    }
  });
  const m=new T.Mesh(new T.PlaneGeometry(2.7,2.7),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));
  m.rotation.x=-Math.PI/2;m.position.set(p.x,.026,p.z); V.scene.add(m);bursts.push({m,max:115,life:115});
}
function impact({h,p}) {
  if(h.owner.def.anime)return;
  if (!V) return;
  const key=keyFor(h), ice=h.fx==='ice'||!!h.freeze, dragonHit=h.fx==='dragon';
  const color=ice?'#b7eaff':h.color||'#ffd69b';
  emit(p,color,dragonHit?45:20,key==='spiritSword'||ice?1:0,1.5);
  if(key==='spiritSword'){
    h.fxImpact=true;
    const obj=sword(h,false), blade=obj.children[0];
    obj.position.copy(vec(p));
    blade.material.uniforms.reveal.value=0;
    obj.quaternion.setFromUnitVectors(X,vec(h.dir||h.vel||WX.dirTo(h.owner,h.owner.opp)).normalize());
    obj.scale.setScalar(.68);
    V.scene.add(obj);bursts.push({m:obj,life:8,max:8,blade});
  }
  if (h.poison) emit(p,'#83d546',18,2);
  if (dragonHit||ice) decal(p,ice);
  if (h.finisher||h.ult||key==='spiritSword'||dragonHit||ice||h.cat==='palm'){
    const m=new T.Mesh(new T.RingGeometry(.84,1,42),new T.MeshBasicMaterial({...blend,color:new T.Color(color).multiplyScalar(2)}));
    m.position.copy(vec(p));m.lookAt(V.camera.position);V.scene.add(m);bursts.push({m,life:25,max:25,ring:true});
    distortionPoint=vec(p);refractionFrames=12;
  }
}
function keyFor(h) {
  if (h.fx==='spiritSword' || (h.owner.def.id==='duanyu' && ['finger','swordwave','beam'].includes(h.fx || h.kind)) ||
      (h.owner.def.id==='fengqingyang' && h.fx==='swordwave')) return 'spiritSword';
  return h.fx || (h.kind==='beam'?'beam':null);
}
function disposeBurst(m) {
  V.scene.remove(m);
  m.traverse(o=>{o.geometry?.dispose();o.material?.map?.dispose();o.material?.dispose();});
}
function tick() {
  if(!V||frame===G.frame)return;
  frame=G.frame;
  if(G.cine&&!G.cine.anime){
    const f=G.cine.f;
    emit({x:f.p.x+(Math.random()-.5)*.65,y:f.p.y+.1,z:f.p.z+(Math.random()-.5)*.65},'#ffbd52',7,3);
  }
  for(let i=bursts.length-1;i>=0;i--){
    const b=bursts[i],k=--b.life/b.max;
    if(b.life<=0){disposeBurst(b.m);bursts.splice(i,1);continue;}
    if(b.blade)b.blade.material.uniforms.alpha.value=k;
    else if(b.m.material)b.m.material.opacity=k*.85;else b.m.traverse(o=>{if(o.material)o.material.opacity=k*.85;});if(b.ring)b.m.scale.setScalar(.18+(1-k)*2.3);
  }
  if(refractionFrames>0)refractionFrames--;
  if(!refractionFrames)focus=null;
  fillParticles();
}
function post(camera) {
  shader.uniforms.radial.value=G.finisher?.16:G.cine&&G.cine.t<90&&G.cine.t>50?.12:0;
  distort.z=0;
  if(refractionFrames&&distortionPoint){
    const p=distortionPoint.clone().project(camera);
    distort.set(p.x*.5+.5,p.y*.5+.5,refractionFrames*.0015,camera.aspect);
  }
}
const shader={uniforms:{tDiffuse:{value:null},warp:{value:distort},radial:{value:0}},
  vertexShader:`varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform sampler2D tDiffuse;uniform vec4 warp;uniform float radial;varying vec2 st;
    void main(){vec2 d=st-warp.xy;float r=length(d*vec2(warp.w,1.));
      vec2 u=st+d/max(r,.02)*sin(r*65.)*exp(-r*15.)*warp.z;
      vec4 c=texture2D(tDiffuse,u);if(radial>0.){vec2 q=(u-.5)*radial;for(int i=1;i<5;i++)c+=texture2D(tDiffuse,u-q*float(i)*.16);c/=5.;}gl_FragColor=c;}`};
WX.FX2={init,emit,tick,post,depth,shader,keyFor,get focus(){return focus;},get count(){return particles.length;},distort,
  clear(){particles.length=0;focus=null;refractionFrames=0;if(cloud)cloud.geometry.instanceCount=0;bursts.splice(0).forEach(b=>disposeBurst(b.m));},
  install(types){const old=types.dragon;
    types.dragon={make:h=>dragon(h,old),upd:updateDragon};
    types.spiritSword={make:sword,upd:updateSword};
    types.qi={make:aura,upd:updateAura};
    const makePalm=types.palm.make;
    for(const key of ['palm','palmhit']){
      const upd=types[key].upd;
      types[key]={make:h=>{const group=new T.Group();group.add(makePalm(h),aura(h));return group;},
        upd:(g,h,k)=>{upd(g.children[0],h,k);updateAura(g.children[1],h);}};
    }
    types.poison={make:aura,upd:updateAura};
  }};
EV.on('impact',impact);
EV.on('land',({p})=>{if(!V)return;emit(p,'#b9ac91',12,2,1.8);decal(p,false);});
EV.on('cineStart',({f})=>{if(!V||f.def.anime)return;const p=vec(WX.center(f));if(f.def.id==='duanyu'){for(let i=0;i<6;i++){const h={owner:f,color:'#78dcff'},o=sword(h,false);o.position.copy(p).add(new T.Vector3(0,(i-2.5)*.12,0));o.quaternion.setFromUnitVectors(X,vec(WX.dirTo(f,f.opp)));o.children[0].material.uniforms.reveal.value=0;V.scene.add(o);bursts.push({m:o,life:90,max:90,blade:o.children[0]});}}
 else if(['linghuchong','fengqingyang'].includes(f.def.id)){for(let i=0;i<7;i++){const o=sword({color:'#e9f7ff'},false);o.position.copy(p).add(new T.Vector3(Math.sin(i)*.5,i*.15-.3,Math.cos(i)*.4));o.rotation.z=i*.4;o.children[0].material.uniforms.reveal.value=0;V.scene.add(o);bursts.push({m:o,life:90,max:90,blade:o.children[0]});}}
 else if(f.def.id==='xiaolongnv'){emit(p,'#ffb9d7',70,4,2);}
 else if(f.def.id==='qiaofeng'){const type=WX.FX.T.dragon,h={owner:f,pos:WX.center(f),vel:WX.dirTo(f,f.opp),size:.6,color:'#ffd46a'},o=type.make(h);o.position.copy(p);V.scene.add(o);bursts.push({m:o,life:90,max:90,theme:true});}
});
})();

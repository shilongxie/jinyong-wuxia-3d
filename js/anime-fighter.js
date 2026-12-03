/* Consistent 2D cutout animation in the existing Three.js world.
 * Every pose reuses the SAME user-approved artwork and joint hierarchy.
 * This is a cutout skeleton, not a remapped or generated-per-frame 3D mesh. */
(function (scope) {
 'use strict';
 const VERSION='20261203-anime1',BASE='assets/anime/',S=1.75/600;
 const loaded=new Map();let manifestPromise;
 const mix=(a,b,t)=>a+(b-a)*t,clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
 const radians=d=>d*Math.PI/180;
 const REST={fu:38,fl:121,bu:43,bl:132,lf:20,lk:-10,lb:-24,bk:24,lean:0,hip:-.05,head:0,bodyX:0,hand:'fist',fan:0,skirt:0};
 const pose=(a={})=>({...REST,...a});
 function tween(a,b,t){const o={};for(const k in REST)o[k]=typeof a[k]==='number'?mix(a[k],b[k],t):(t<.5?a[k]:b[k]);return o;}
 const MOVES={
  jab:[{fu:-18,fl:150,lean:-6},{fu:88,fl:0,bu:35,bl:135,lean:7,bodyX:.07}],
  hook:[{fu:-32,fl:127,bu:88,bl:47,lean:-12},{fu:117,fl:-42,bu:35,bl:143,lean:13,bodyX:.09}],
  elbow:[{fu:54,fl:151,bu:30,bl:142,lean:-8},{fu:112,fl:143,bu:71,bl:78,lean:16,bodyX:.12}],
  fan_poke:[{fu:5,fl:151,hand:'finger',fan:1,lean:-5},{fu:91,fl:-2,hand:'finger',fan:1,lean:7,bodyX:.08}],
  fan_sweep:[{fu:11,fl:126,fan:2,lean:-9},{fu:131,fl:-38,fan:2,lean:10,bodyX:.05}],
  spin_kick:[{fu:71,fl:91,bu:72,bl:100,lf:-29,lk:97,lean:9},{fu:45,fl:125,bu:145,bl:-20,lf:112,lk:-9,lb:10,bk:2,lean:-23,hip:.04,skirt:32}],
  finisher_kick:[{lf:-25,lk:98,lean:8},{lf:117,lk:-12,lb:0,bk:1,lean:-19,hip:.035,skirt:30}],
  heavy_launch:[{fu:-16,fl:125,bu:32,bl:148,hip:-.09,lean:16},{fu:168,fl:-16,bu:71,bl:76,lf:14,lk:5,lb:-24,bk:25,hip:.08,lean:-8,bodyX:.1,skirt:18}],
  qinlong:[{fu:104,fl:-2,bu:75,bl:52,hand:'palm',lean:9},{fu:12,fl:132,bu:42,bl:115,hand:'palm',lean:-6,bodyX:-.03}],
  jianlong:[{fu:23,fl:110,bu:17,bl:130,hand:'palm',hip:-.09,lean:14},{fu:171,fl:-7,bu:111,bl:-15,hand:'palm',hip:.1,lean:-5,bodyX:.03,skirt:18}],
  kanglong:[{fu:7,fl:142,bu:8,bl:135,hand:'palm',lean:-8,hip:-.04},{fu:90,fl:-5,bu:94,bl:-9,hand:'palm',lean:15,bodyX:.17,lf:-28,lk:12,lb:24,bk:10,skirt:16}],
  feilong:[{fu:149,fl:16,bu:135,bl:24,hand:'palm',lf:24,lk:80,lb:-20,bk:70},{fu:58,fl:-4,bu:63,bl:-9,hand:'palm',lean:27,lf:12,lk:35,lb:-31,bk:59,skirt:24}],
  shaoshang:[{fu:12,fl:149,bu:46,bl:118,hand:'finger',lean:-6},{fu:91,fl:0,bu:50,bl:115,hand:'finger',lean:7,bodyX:.06}],
  shangyang:[{fu:45,fl:118,bu:72,bl:70,hand:'finger',lean:-5},{fu:98,fl:-10,bu:78,bl:-1,hand:'finger',lean:6,bodyX:.045}],
  shaoze:[{fu:60,fl:105,hand:'finger',hip:-.03},{fu:132,fl:-5,bu:76,bl:50,hand:'finger',lean:-8,skirt:10}],
  beiming:[{fu:54,fl:112,bu:81,bl:77,hand:'palm',hip:-.035},{fu:95,fl:-6,bu:72,bl:44,hand:'palm',hip:-.025,lean:3}],
  ult_start:[{fu:19,fl:147,bu:15,bl:139,hand:'palm',hip:-.06,lean:-2},{fu:154,fl:-3,bu:142,bl:-5,hand:'palm',hip:.025,lean:-3,skirt:15}],
  ult_combo:[{fu:44,fl:127,bu:30,bl:135,hand:'palm'},{fu:101,fl:-8,bu:91,bl:0,hand:'palm',lean:12,bodyX:.14,skirt:17}],
  ult_finish:[{fu:7,fl:152,bu:8,bl:144,hand:'palm',hip:-.05},{fu:94,fl:-2,bu:91,bl:-5,hand:'palm',lean:17,bodyX:.19,lf:-28,lb:28,skirt:25}],
  palm:[{fu:10,fl:140,hand:'palm'},{fu:95,fl:0,hand:'palm',lean:10,bodyX:.12}],
  cast:[{fu:26,fl:136,hand:'finger'},{fu:98,fl:-6,hand:'finger',lean:6}],
  blink:[{fu:10,fl:149,bu:5,bl:144,lean:11,hip:-.05},{fu:-45,fl:20,bu:-30,bl:18,lean:22,lf:31,lk:40,lb:-42,bk:61,skirt:26}]
 };
 MOVES.finger=MOVES.shaoshang;
 MOVES.beiming_counter=MOVES.palm;
 function actionPose(f,t){
  let clip=f.action?.clip||f.action?.animeMove||f.action?.id;
  if(!clip&&f.action?.rush)clip=(f.def.id==='duanyu'?['fan_poke','fan_sweep','spin_kick']:['jab','hook','elbow'])[f.action.rush-1];
  if(!clip&&f.action)clip=f.action.pose==='ult'?'ult_start':f.action.pose;
  if(f.state==='dash'&&!f.action)clip='blink';
  const pair=MOVES[clip];
  if(!pair)return null;
  const a=f.action;
  const frame=a?.t||0,duration=Math.max(1,a?.dur||60),startup=clamp(a?.startup??duration*.3,1,duration-1);
  let p=a?clamp(frame/duration,0,1):((t*3)%1);
  const wind=pose(pair[0]),strike=pose(pair[1]);
  let result;
  if(a?.charge&&!a.fired)result=tween(REST,wind,clamp(frame/Math.max(1,startup-3),0,1));
  else if(a&&frame<startup-2)result=tween(REST,wind,clamp(frame/Math.max(1,startup-2),0,1));
  else if(a&&frame<startup+1)result=tween(wind,strike,clamp((frame-startup+2)/3,0,1));
  else if(a&&frame<startup+6)result=strike;
  else if(a)result=tween(strike,REST,clamp((frame-startup-6)/Math.max(1,duration-startup-6),0,1));
  else if(p<.27)result=tween(REST,wind,p/.27);
  else if(p<.35)result=tween(wind,strike,(p-.27)/.08);
  else if(p<.48)result=strike;
  else result=tween(strike,REST,clamp((p-.48)/.52,0,1));
  if(clip==='shangyang'&&p>.33&&p<.76)result.fu+=Math.sin(p*90)*4;
  if(clip==='ult_combo'||(scope.WX?.G?.cine?.anime&&['jab','hook'].includes(clip))){const beat=(t*9)%1;result=tween(wind,strike,beat<.2?beat/.2:Math.max(0,1-(beat-.2)/.8));}
  if(clip==='ult_start'&&f.def.id==='duanyu'){result.hand='finger';result.fu=153;result.fl=0;result.bu=145;result.bl=0;result.hip=.04;}
  result.clip=clip;return result;
 }
 class AnimeFighter {
  static async load(def){
   if(loaded.has(def.id))return loaded.get(def.id);
   if(!manifestPromise)manifestPromise=fetch(BASE+'rig.json?v='+VERSION,{priority:'high'}).then(r=>{if(!r.ok)throw Error('人物切片信息 HTTP '+r.status);return r.json();});
   const work=(async()=>{const manifest=await manifestPromise,entry=manifest.characters[def.id];if(!entry)throw Error('未制作的动漫人物：'+def.id);
    const textures={},loader=new THREE.TextureLoader();
    await Promise.all(Object.entries(entry.parts).filter(([name])=>!['full','bust','roar','injured'].includes(name)).map(async([name,p])=>{
     const texture=await loader.loadAsync(BASE+p.file+'?v='+VERSION);texture.colorSpace=THREE.SRGBColorSpace;texture.generateMipmaps=true;texture.anisotropy=2;textures[name]=texture;
    }));
    return {entry,textures};})();
   loaded.set(def.id,work);try{return await work;}catch(e){loaded.delete(def.id);throw e;}
  }
  constructor(def){
   const value=loaded.get(def.id);if(!value)throw Error('人物未预载：'+def.id);
   // load() places its resolved entry here; callers must await load first.
   const asset=AnimeFighter.ready.get(def.id);if(!asset)throw Error('人物仍在下载：'+def.id);
   this.def=def;this.asset=asset;this.time=0;this.height=1.75;this.technique='cutout-skeleton';this.disposed=false;
   this.root=new THREE.Group();this.root.name='anime-'+def.id;this.visual=new THREE.Group();this.body=this.visual;this.root.add(this.visual);
   this.hip=new THREE.Group();this.hip.position.y=.741;this.visual.add(this.hip);this.torso=new THREE.Group();this.torso.position.y=.308;this.hip.add(this.torso);
   this.materials=[];this.geometries=[];this.meshes=[];this.flash={value:0};
   this.legB=this.leg(-.105,-.018);this.legF=this.leg(.105,.025);
   if(def.id==='qiaofeng')this.part('pelvis',this.hip,{z:.035,squash:.78});
   if(def.id==='duanyu'){
    this.skirts=[];
    for(const [name,x,z]of [['skirtB',-.095,.04],['skirtC',-.035,.055],['skirtF',.02,.065]]){const g=new THREE.Group();g.position.set(x,.22,z);this.hip.add(g);this.part(name,g);this.skirts.push(g);}
   }
   this.armB=this.arm(-.20,.187,-.028);this.armB.lo.position.z=.10;
   this.part('torso',this.torso,{squash:asset.entry.parts.torso.squash||1,z:.022});
   this.coat=new THREE.Group();this.coat.position.set(0,.303,.073);this.hip.add(this.coat);this.part('coat',this.coat,{squash:asset.entry.parts.coat.squash||1});
   this.head=new THREE.Group();this.head.position.set(0,.39,.06);this.torso.add(this.head);this.part('head',this.head,{mirror:true});
   this.armF=this.arm(.17,.185,.10);
   this.bones={hips:this.hip,chest:this.torso,head:this.head,handR:this.armF.hand,handL:this.armB.hand};
   this.bones.mixamorigHips=this.hip;this.bones.mixamorigSpine2=this.torso;this.bones.mixamorigHead=this.head;this.bones.mixamorigRightHand=this.armF.hand;this.bones.mixamorigLeftHand=this.armB.hand;
   this.root.userData.animeFighter=this;
   this.applyPose(REST);
  }
  part(name,parent,{squash=1,mirror=false,z=0,align=false,scale=1}={}){
   const p=this.asset.entry.parts[name],texture=this.asset.textures[name];if(!p||!texture)return null;
   const geometry=new THREE.PlaneGeometry(p.width*S*scale,p.height*S*scale);
   geometry.translate((p.width/2-p.pivot[0])*S*scale,(-p.height/2+p.pivot[1])*S*scale,0);
   if(align&&p.end){const ang=-Math.PI/2-Math.atan2(-p.end[1],p.end[0]);geometry.rotateZ(ang);}
   if(squash!==1)geometry.scale(squash,1,1);if(mirror)geometry.scale(-1,1,1);
   const material=new THREE.MeshBasicMaterial({map:texture,transparent:true,alphaTest:.06,depthWrite:true,side:THREE.DoubleSide,toneMapped:false});
   material.onBeforeCompile=shader=>{shader.uniforms.uAnimeFlash=this.flash;shader.fragmentShader='uniform float uAnimeFlash;\n'+shader.fragmentShader;shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>','#include <opaque_fragment>\ngl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(1.0),uAnimeFlash);');};
   material.customProgramCacheKey=()=> 'anime-cutout-flash-v1';
   const mesh=new THREE.Mesh(geometry,material);mesh.position.z=z;mesh.name='part-'+name;mesh.frustumCulled=false;parent.add(mesh);
   this.geometries.push(geometry);this.materials.push(material);this.meshes.push(mesh);return mesh;
  }
  arm(x,y,z){
   const up=new THREE.Group();up.position.set(x,y,z);this.torso.add(up);if(this.def.id==='qiaofeng')this.part('joint',up,{scale:.7,z:-.002});this.part('upper',up,{align:true});
   const u=this.asset.entry.parts.upper.end,ul=Math.hypot(...u)*S;
   const lo=new THREE.Group();lo.position.y=-ul;up.add(lo);if(this.def.id==='qiaofeng')this.part('joint',lo,{scale:.58,z:.002});this.part('fore',lo,{align:true,z:.004});
   const l=this.asset.entry.parts.fore.end,ll=Math.hypot(...l)*S;
   const hand=new THREE.Group();hand.position.set(0,-ll,.015);lo.add(hand);
   const variants={};for(const n of ['fist','palm','finger']){variants[n]=this.part(n,hand,{scale:.72,z:.006});variants[n].rotation.z=Math.PI;}
   const fan=this.def.id==='duanyu'?this.part('fan',hand,{scale:.88,z:.016}):null;
   const fanOpen=this.def.id==='duanyu'?this.part('fanOpen',hand,{scale:.88,z:.02}):null;
   if(fan){fan.rotation.z=Math.PI;fanOpen.rotation.z=Math.PI;}
   return {up,lo,hand,variants,fan,fanOpen};
  }
  leg(x,z){
   const up=new THREE.Group();up.position.set(x,0,z);this.hip.add(up);this.part('thigh',up,{align:true,squash:this.def.id==='qiaofeng'?.75:1});
   const a=this.asset.entry.parts.thigh.end,al=Math.hypot(...a)*S;
   const lo=new THREE.Group();lo.position.y=-al;up.add(lo);this.part('calf',lo,{align:true,z:.003});
   const b=this.asset.entry.parts.calf.end,bl=Math.hypot(...b)*S;
   const foot=new THREE.Group();foot.position.set(0,-bl,.007);lo.add(foot);this.part('shoe',foot,{mirror:false});
   return {up,lo,foot};
  }
  applyPose(p){
   this.torso.rotation.z=radians(-p.lean);this.hip.position.y=.741+p.hip;this.hip.position.x=p.bodyX;
   this.head.rotation.z=radians(p.head+p.lean*.46);
   this.armF.up.rotation.z=radians(p.fu);this.armF.lo.rotation.z=radians(p.fl);
   this.armB.up.rotation.z=radians(p.bu);this.armB.lo.rotation.z=radians(p.bl);
   this.legF.up.rotation.z=radians(p.lf);this.legF.lo.rotation.z=radians(p.lk);
   this.legB.up.rotation.z=radians(p.lb);this.legB.lo.rotation.z=radians(p.bk);
   this.legF.foot.rotation.z=-this.legF.up.rotation.z-this.legF.lo.rotation.z;
   this.legB.foot.rotation.z=-this.legB.up.rotation.z-this.legB.lo.rotation.z;
   for(const [i,arm]of [this.armF,this.armB].entries()){
    for(const [name,mesh]of Object.entries(arm.variants))mesh.visible=name===(i?'fist':p.hand);
    if(arm.fan){arm.fan.visible=!i&&p.fan===1;arm.fanOpen.visible=!i&&p.fan===2;if(!i&&p.fan)arm.variants[p.hand].visible=false;}
   }
   if(this.skirts)this.skirts.forEach((g,i)=>{g.rotation.z=radians((i===0?-1:1)*(Math.sin(this.time*2+i)*1.3+p.skirt*(i===1?.16:.55)));});
   this.coat.rotation.z=radians(Math.sin(this.time*2)*1.2+p.skirt*.1);
  }
  update(f,dt,camera){
   if(this.disposed)return;this.time+=Math.max(0,dt||0);const t=this.time;
   this.root.position.set(f.p.x,f.p.y,f.p.z);
   if(camera){this.root.rotation.y=Math.atan2(camera.position.x-f.p.x,camera.position.z-f.p.z);const right=new THREE.Vector3(1,0,0).applyQuaternion(camera.quaternion);const other=f.opp?.p||{x:f.p.x+1,z:f.p.z};const sign=(other.x-f.p.x)*right.x+(other.z-f.p.z)*right.z;this.facing=sign>=0?1:-1;this.visual.scale.x=this.facing;}
   let p=actionPose(f,t);
   if(!p){
    if(f.dead||f.state==='dead'){p=pose({hip:-.43,lean:79,fu:2,fl:12,bu:-18,bl:16,lf:-62,lk:13,lb:-36,bk:45,head:-30});}
    else if(f.state==='tumble'){const air=f.p.y>.06;p=pose({hip:air?-.08:-.36,lean:air?-49:-71,fu:128,fl:35,bu:144,bl:20,lf:54,lk:71,lb:-30,bk:55,head:14,skirt:28});}
    else if(f.state==='hit'){
     if(f.lastReact==='get_up'){
      const q=clamp((f.reactT||0)/Math.max(1,f.reactDuration||48),0,1);
      const fallen=pose({hip:-.38,lean:-68,fu:98,fl:16,bu:132,bl:24,lf:61,lk:57,lb:-28,bk:66,head:18,skirt:19});
      const kneel=pose({hip:-.16,lean:29,fu:31,fl:104,bu:68,bl:57,lf:45,lk:-17,lb:-38,bk:85,head:-15,skirt:8});
      p=q<.48?tween(fallen,kneel,q/.48):tween(kneel,REST,(q-.48)/.52);
     }else if(f.lastReact==='stagger_back'||f.lastReact==='interrupted'){
      const step=Math.sin((f.reactT||0)*.27);p=pose({lean:-25,hip:-.07,fu:94,fl:46,bu:130,bl:12,lf:step*23,lk:12,lb:-step*23,bk:25,hand:'palm',head:19});
     }else{const body=f.lastReact==='hit_body';p=pose({lean:body?24:-18,hip:-.035,fu:body?55:21,fl:106,bu:31,bl:141,lf:-22,lk:24,lb:22,bk:22,head:body?-15:21});}
    }
    else if(f.state==='guard'||f.state==='block'||f.guarding||f.input?.guard){p=pose({fu:116,fl:26,bu:125,bl:15,hip:-.045,lean:-5,lf:-20,lk:28,lb:25,bk:15});}
    else if(f.p.y>.06||f.state==='jump'){p=pose({fu:82,fl:61,bu:83,bl:73,lf:42,lk:70,lb:-23,bk:84,lean:5,hip:.02,skirt:20});}
    else if(f.state==='walk'||f.state==='run'||f.moving>.05){const beat=Math.sin(t*10),amp=f.state==='run'?31:21;p=pose({lf:beat*amp,lk:Math.max(0,-beat)*33+8,lb:-beat*amp,bk:Math.max(0,beat)*33+8,fu:37+beat*10,fl:119,bu:40-beat*13,bl:124,hip:Math.abs(Math.sin(t*10))*.018,lean:f.state==='run'?8:3,skirt:Math.abs(beat)*7});}
    else {p=pose({hip:Math.sin(t*2.6)*.006,fu:38+Math.sin(t*2.6)*2,bu:43-Math.sin(t*2.6)*2,head:Math.sin(t*1.3)*.8});}
   }
   if(this.def.id==='duanyu'&&Math.abs(p.lf)<45&&Math.abs(p.lb)<45){p={...p,lf:p.lf*.55,lk:p.lk*.55,lb:p.lb*.55,bk:p.bk*.55};}
   this.applyPose(p);this.currentClip=p.clip||f.state||'idle';this.root.updateMatrixWorld(true);
   this.setFlash((f.whiteFlash||f.flashT||0)>0);
  }
  setFlash(value){this.flash.value=value?1:0;}
  bone(name){return this.bones[name]||this.bones[name.replace(/^mixamorig:?/,'').replace(/^./,s=>s.toLowerCase())]||null;}
  getBone(name){return this.bone(name);}
  dispose(){if(this.disposed)return;this.disposed=true;this.root.removeFromParent();for(const g of this.geometries)g.dispose();for(const m of this.materials)m.dispose();this.meshes.length=0;this.materials.length=0;this.geometries.length=0;}
 }
 AnimeFighter.ready=new Map();
 const originalLoad=AnimeFighter.load.bind(AnimeFighter);AnimeFighter.load=async def=>{const value=await originalLoad(def);AnimeFighter.ready.set(def.id,value);return value;};
 AnimeFighter.VERSION=VERSION;AnimeFighter.MOVES=MOVES;
 scope.AnimeFighter=AnimeFighter;
})(globalThis);

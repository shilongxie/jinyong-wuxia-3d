/* Original cel-painted effects: generated once, then reused as textured meshes.
 * No external show/game artwork or audio, and no AI-generated animation frames. */
(() => {
  const {G,EV}=WX,T=THREE,clouds=[],shots=new Map(),maps=new Map();
  const colors=['#d6beff','#aeeaff','#fff0bf','#b8ebdb','#edb8dc','#b7baff'];
  let V,time=0,streak=0,cine=null,swords=[];
  const point=p=>new T.Vector3(p.x,p.y,p.z);
  function texture(kind){
    if(maps.has(kind))return maps.get(kind);
    const cv=document.createElement('canvas');cv.width=kind==='dragon'?768:512;cv.height=256;
    const g=cv.getContext('2d'),W=cv.width;
    g.lineJoin='round';g.lineCap='round';
    const path=(pts,fill,stroke='#50311a',width=4)=>{g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fillStyle=fill;g.fill();if(stroke){g.strokeStyle=stroke;g.lineWidth=width;g.stroke();}};
    if(kind==='dragon'){
      // A distinct traditional Chinese dragon, with deer-like horns and long whiskers.
      const body=[];for(let i=0;i<35;i++)body.push([16+i*18,139+Math.sin(i*.36)*32]);
      g.strokeStyle='#71461d';g.lineWidth=46;g.beginPath();body.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke();
      g.strokeStyle='#e7a63c';g.lineWidth=37;g.stroke();g.strokeStyle='#ffe49b';g.lineWidth=14;g.stroke();
      for(let i=2;i<32;i++){const [x,y]=body[i];g.strokeStyle='#b87925';g.lineWidth=2;g.beginPath();g.arc(x,y+7,8,0,Math.PI);g.stroke();if(i%2===0)path([[x-7,y-20],[x+2,y-44],[x+10,y-19]],'#ffda71',null);}
      path([[586,132],[605,100],[632,88],[652,73],[687,94],[728,97],[749,118],[723,133],[690,137],[674,158],[648,158],[622,143]],'#ffdb74');
      path([[624,111],[648,95],[681,109],[707,109],[714,118],[680,124],[656,140]],'#fff0bd',null);
      path([[683,112],[701,110],[694,117]],'#3e1f16',null);
      path([[646,98],[656,93],[665,99],[656,105]],'#462411',null);
      path([[623,100],[611,68],[592,58],[608,58],[612,42],[624,70],[640,87]],'#fff2c0');
      path([[650,80],[647,49],[660,22],[662,50],[680,39],[672,60],[670,84]],'#ffe5a0');
      g.strokeStyle='#fff3cc';g.lineWidth=4;for(const side of[-1,1]){g.beginPath();g.moveTo(705,130);g.bezierCurveTo(736,143,732+side*16,171,691+side*20,184);g.stroke();}
      path([[630,139],[614,170],[634,159],[630,182],[648,163],[645,147]],'#e7a63c');
    }else if(kind==='beam'||kind==='sword'){
      path([[4,128],[84,96],[399,96],[509,128],[399,160],[84,160]],'#b49be7','#4c3973',4);
      path([[25,128],[104,110],[408,114],[494,128],[408,140],[104,146]],'#f6f0ff',null);
      path([[45,128],[407,124],[489,128],[407,132]],'#fff',null);
      if(kind==='sword'){path([[106,87],[114,169],[133,163],[123,93]],'#eee6ff');path([[50,117],[108,118],[111,139],[50,138]],'#8c75b7');}
    }else if(kind==='impact'){
      const p=[];for(let i=0;i<32;i++){const a=i*Math.PI/16,r=i%2?42:105+Math.sin(i*7)*17;p.push([256+Math.cos(a)*r,128+Math.sin(a)*r]);}path(p,'#fff3c4','#9c6c2c',3);
      const q=[];for(let i=0;i<16;i++){const a=i*Math.PI/8,r=i%2?22:75;q.push([256+Math.cos(a)*r,128+Math.sin(a)*r]);}path(q,'#fff',null);
    }else if(kind==='claw'){
      for(let i=0;i<3;i++)path([[140+i*73,38+i*8],[122+i*73,96],[112+i*73,205],[146+i*73,154],[164+i*73,73]],'#ffdf87','#795123',2);
    }else if(kind==='palm'){
      path([[205,214],[172,155],[174,114],[187,112],[202,141],[199,65],[211,53],[224,62],[228,124],[232,37],[247,30],[258,44],[257,121],[267,42],[281,40],[289,56],[281,132],[298,70],[313,69],[321,85],[302,167],[278,213]],'#ffdf88','#8f6029',4);
      path([[225,175],[240,143],[269,147],[284,173],[268,195],[243,196]],'#fff2c1',null);
    }else if(kind==='dust'){
      for(let i=0;i<8;i++){g.beginPath();g.ellipse(60+i*53,181-Math.sin(i*.7)*25,45,23+i%3*9,-.2,0,7);g.fillStyle=i%2?'#ac9b7e':'#d4c7ac';g.fill();}
    }else if(kind==='arc'){
      g.beginPath();g.arc(256,128,113,-1.9,1.9);g.arc(276,128,93,1.9,-1.9,true);g.closePath();g.fillStyle='#fff2c5';g.fill();g.lineWidth=3;g.strokeStyle='#cba056';g.stroke();
    }
    const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;maps.set(kind,tex);return tex;
  }
  function sprite(kind,p,w,h,color='#fff'){
    const m=new T.Sprite(new T.SpriteMaterial({map:texture(kind),color,transparent:true,depthWrite:false,depthTest:true,toneMapped:false}));
    m.userData.facing={value:1};m.material.onBeforeCompile=shader=>{shader.uniforms.uAnimeFacing=m.userData.facing;shader.vertexShader='uniform float uAnimeFacing;\n'+shader.vertexShader;shader.vertexShader=shader.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\n#ifdef USE_MAP\nif(uAnimeFacing<0.)vMapUv.x=1.-vMapUv.x;\n#endif');};m.material.customProgramCacheKey=()=> 'anime-effect-facing-v1';
    m.position.copy(point(p));m.scale.set(w,h,1);m.renderOrder=70;V.scene.add(m);return m;
  }
  function burst(kind,p,w,h,life=.22,color='#fff'){
    if(!V)return;
    const m=sprite(kind,p,w,h,color);clouds.push({m,age:0,life,w,h,kind});
    while(clouds.length>48)remove(clouds.shift().m);
    return m;
  }
  function ring(p,color='#ffe0a0',size=2.5){
    if(!V)return;
    const m=new T.Mesh(new T.RingGeometry(.88,1,48),new T.MeshBasicMaterial({color,transparent:true,opacity:.9,side:T.DoubleSide,depthWrite:false,toneMapped:false}));
    m.position.set(p.x,.018,p.z);m.rotation.x=-Math.PI/2;V.scene.add(m);clouds.push({m,age:0,life:.45,w:size,h:size,kind:'ring',own:true});
  }
  function remove(m){m.removeFromParent();m.material.dispose();if(m.isMesh)m.geometry.dispose();}
  function clear(){clouds.splice(0).forEach(o=>remove(o.m));shots.forEach(remove);shots.clear();swords.forEach(remove);swords=[];cine=null;streak=0;}
  function update(view,dt){
    V=view;time+=Math.min(dt,.05);
    const seen=new Set();
    for(const h of G.hits){
      if(!h.owner.def.anime||h.life<=0)continue;
      // Hit volumes are logic only; a short painted arc supplies the melee accent.
      if(h.kind==='melee')continue;
      seen.add(h.id);let m=shots.get(h.id);
      const dragon=h.fx==='dragon'||h.owner.def.id==='qiaofeng';
      if(!m){m=sprite(dragon?'dragon':'beam',h.pos||h.origin,1,1);shots.set(h.id,m);}
      const p=h.pos||h.origin,dir=h.vel||h.dir||WX.dirTo(h.owner,h.owner.opp);
      m.position.copy(point(p));
      if(h.kind==='beam')m.position.addScaledVector(point(dir),h.len*.5);
      const right=new T.Vector3(1,0,0).applyQuaternion(V.camera.quaternion),sx=point(dir).dot(right);
      m.userData.facing.value=sx<0?-1:1;
      m.scale.set((sx<0?-1:1)*(h.kind==='beam'?Math.min(18,h.len):dragon?Math.max(1.6,h.r*5):Math.max(.9,h.r*5)),h.kind==='beam'?Math.max(.35,h.r*3):dragon?Math.max(.6,h.r*2):Math.max(.16,h.r*1.8),1);
      m.material.rotation=Math.atan2(dir.y,Math.abs(sx)||.01)*(sx<0?-1:1);
      m.userData.last={x:m.position.x,y:m.position.y,z:m.position.z};m.userData.groundImpact=dragon&&h.owner.p.y>.15;
    }
    shots.forEach((m,id)=>{if(!seen.has(id)){if(m.userData.groundImpact&&m.userData.last?.y<.7){ring(m.userData.last,'#f1d086',3.4);burst('dust',{...m.userData.last,y:.15},2.2,.7,.5);}remove(m);shots.delete(id);}});
    for(let i=clouds.length-1;i>=0;i--){const o=clouds[i];o.age+=Math.min(dt,.05);const p=o.age/o.life;
      if(p>=1){remove(o.m);clouds.splice(i,1);continue;}
      o.m.material.opacity=Math.min(1,(1-p)*2.2);
      const s=o.kind==='ring'?.2+p*.8:o.kind==='dust'?.55+p*.6:1+p*.25;
      o.m.scale.set(o.w*s,o.h*s,1);
      if(o.kind==='ring')o.m.scale.z=1;
      if(o.kind==='dust')o.m.position.y+=dt*.15;
      if(o.orbit){const a=p*Math.PI*2,side=new T.Vector3(1,0,0).applyQuaternion(V.camera.quaternion);o.m.position.copy(o.orbit).addScaledVector(side,Math.cos(a)*1.1);o.m.position.y+=.25+Math.sin(a)*.45;o.m.material.rotation=Math.sin(a)*.35;o.m.userData.facing.value=Math.sin(a)>0?-1:1;}
    }
    if(G.cine!==cine){swords.forEach(remove);swords=[];cine=G.cine;
      if(cine?.anime&&cine.f.def.id==='duanyu')for(let i=0;i<6;i++)swords.push(sprite('sword',WX.center(cine.f),1.0,.24,colors[i]));
    }
    if(swords.length&&cine){const f=cine.f,p=WX.center(f),right=new T.Vector3(1,0,0).applyQuaternion(V.camera.quaternion);
      swords.forEach((m,i)=>{const a=(i-2.5)*.42;m.position.copy(point(p)).addScaledVector(right,Math.sin(a)*1.05);m.position.y=p.y+.45+Math.cos(a)*.35;m.material.rotation=Math.PI/2+a*.35;m.material.opacity=.9;});
    }
    streak=Math.max(0,streak-dt);
  }
  EV.on('impact',({h,p,heavy})=>{
    if(!h.owner.def.anime||!V)return;
    const gold=h.owner.def.id==='qiaofeng';
    burst('impact',p,heavy?.95:.55,heavy?.95:.55,.14,gold?'#fff1bd':'#e4d4ff');
    if(heavy||h.ult){ring(p,gold?'#efc567':'#cfb8ff',h.ult?4:2.3);streak=.16;}
  });
  EV.on('land',({f,p})=>{if(f?.def.anime){burst('dust',{...p,y:.13},1.8,.65,.55);ring(p,'#d3c4a5',1.8);}});
  EV.on('animeMove',({f,id,ex})=>{
    if(!V)return;const p=WX.hand(f);
    if(['jab','hook','elbow','fan_poke','fan_sweep','spin_kick','heavy_launch'].includes(id))burst('arc',p,.8,.8,.11,f.def.id==='duanyu'?'#dcd0ff':'#ffe5af');
    if(ex)ring(f.p,f.def.id==='qiaofeng'?'#ffd06b':'#c5b5ef',2);
  });
  EV.on('animePillar',({f,p})=>{if(!V)return;const dragon=burst('dragon',{...p,y:1.15},3.1,1.25,.43);if(dragon)dragon.material.rotation=Math.PI/2;ring(p,'#ffdc87',2.8);});
  EV.on('animeCounter',({f,target})=>{if(!V)return;burst('palm',WX.center(f),1,1.2,.45,'#ccddff');ring(target.p,'#bcaae5',2.2);});
  EV.on('animeRelease',({f,ex})=>{if(ex)ring(f.p,'#ffe699',3);});
  EV.on('animeUltStrike',({f,target,index,total,final,p})=>{
    if(!V)return;const pos=p||WX.center(target||f.opp);
    burst(f.def.id==='qiaofeng'?'claw':'sword',pos,final?2.7:1.15,final?2.1:.8,final?.5:.18,f.def.id==='qiaofeng'?'#ffe4aa':colors[(index||0)%6]);
    if(final){ring(pos,'#fff0d1',5);const gold=f.def.id==='qiaofeng',dir=point(WX.dirTo(f,f.opp)),beam=burst(gold?'dragon':'beam',pos,12,2.1,.65);if(beam){const right=new T.Vector3(1,0,0).applyQuaternion(V.camera.quaternion);beam.userData.facing.value=dir.dot(right)<0?-1:1;if(gold)beam.position.addScaledVector(dir,-4.9);}if(gold){const coil=burst('dragon',{...pos,y:pos.y+1},2.4,.9,.95);if(coil)clouds.find(o=>o.m===coil).orbit=point({...pos,y:pos.y+1});}streak=.45;}
  });
  function drawHUD(g,w,h){
    if(streak<=0)return;
    g.save();g.globalAlpha=Math.min(.3,streak*2);
    for(let i=0;i<28;i++){const a=i*Math.PI/14+time*.12,r=h*.32;g.strokeStyle=i%2?'#fff4d7':'#212030';g.lineWidth=1+i%3;g.beginPath();g.moveTo(w/2+Math.cos(a)*r,h/2+Math.sin(a)*r);g.lineTo(w/2+Math.cos(a)*w,h/2+Math.sin(a)*w);g.stroke();}g.restore();
  }
  WX.AnimeFX={update,clear,drawHUD,get count(){return clouds.length+shots.size+swords.length;}};
})();

/* Perspective stage for the filmed, side-facing fighters. X crosses the arena,
 * Y points down and positive Z comes towards the near edge of the terrace. */
(function (scope) {
'use strict';
const limit=(n,a,b)=>Math.max(a,Math.min(b,n));
const mix=(a,b,t)=>a+(b-a)*t;
const ease=x=>{x=limit(x,0,1);return x*x*(3-2*x);};
const tau=Math.PI*2;
const axis=offset=>({a:0,b:0,removed:0,offset});
function makeCamera(stageWidth,ground){
  return {ground,middle:stageWidth/2,x:stageWidth/2,cy:ground-200,cz:0,
    altitude:0,yaw:-.14,pitch:.11,side:1,flight:0,focus:1680,zoom:1,
    sy:Math.sin(-.14),cyaw:Math.cos(-.14),sp:Math.sin(.11),cp:Math.cos(.11),
    fx:axis(640-stageWidth/2),fy:axis(0)};
}
function compress(n,a){
  if (!a.removed || n<=a.a)return n;
  if(n>=a.b)return n-a.removed;
  return n-a.removed*(n-a.a)/(a.b-a.a);
}
function project(n,a,zoom){return compress(n,a)*zoom+a.offset;}
function lens(cam,x,y,z=0){
  const dx=x-cam.x,dy=y-cam.cy,dz=z-cam.cz;
  const right=dx*cam.cyaw-dz*cam.sy,forward=dx*cam.sy+dz*cam.cyaw;
  const down=dy*cam.cp+forward*cam.sp;
  const distance=cam.focus-forward*cam.cp+dy*cam.sp;
  const k=cam.focus/Math.max(cam.focus*.17,distance);
  return {x:cam.x+right*k,y:cam.cy+down*k,scale:k,distance};
}
function screen(cam,p){
  return {x:project(p.x,cam.fx,cam.zoom),y:project(p.y,cam.fy,cam.zoom),
    scale:p.scale*cam.zoom,distance:p.distance};
}
function point(cam,x,y,z=0){return screen(cam,lens(cam,x,y,z));}
function bodyBasis(cam,x,foot,z){
  // A tangent plane through the chest keeps a film cel intact when seen at
  // three quarters. Its right/up axes follow the real view and perspective.
  const height=210,cy=foot-height,c=lens(cam,x,cy,z);
  const right=lens(cam,x+1,cy,z),feet=lens(cam,x,foot,z);
  return {x,y:cy,c,xx:right.x-c.x,xy:right.y-c.y,yx:(feet.x-c.x)/height,yy:(feet.y-c.y)/height};
}
function bodyPoint(cam,b,x,y){
  const dx=x-b.x,dy=y-b.y;
  return screen(cam,{x:b.c.x+b.xx*dx+b.yx*dy,y:b.c.y+b.xy*dx+b.yy*dy,
    scale:b.c.scale,distance:b.c.distance});
}
function bodyBounds(cam,f){
  const b=bodyBasis(cam,f.footX,cam.ground-f.lift,f.depth||0);
  let l=Infinity,r=-Infinity,t=Infinity,bottom=-Infinity;
  for(const x of [f.l,f.r])for(const y of [f.t,f.b]){
    const dx=x-b.x,dy=y-b.y,px=b.c.x+b.xx*dx+b.yx*dy,py=b.c.y+b.xy*dx+b.yy*dy;
    l=Math.min(l,px);r=Math.max(r,px);t=Math.min(t,py);bottom=Math.max(bottom,py);
  }
  return {l,r,t,b:bottom,basis:b};
}
function track(cam,one,two,snap){
  const active=one.who||{}, airborne=Math.max(one.lift,two.lift);
  if(snap || (airborne<28 && !cam.flight))cam.side=(active.face||Math.sign(two.footX-one.footX)||1);
  const launch=active.state==='flyUp',dash=active.state==='chase'||active.airPose==='air_dash';
  cam.flight=mix(cam.flight,ease((airborne-15)/325),snap?1:.085);
  cam.x=mix(cam.x,(one.footX+two.footX)/2,snap?1:.14);
  cam.altitude=mix(cam.altitude,(one.lift+two.lift)/2,snap?1:.12);
  cam.cy=cam.ground-cam.altitude-185;
  cam.cz=mix(cam.cz,((one.depth||0)+(two.depth||0))*.23,snap?1:.10);
  // Dip to the foot of the launching fighter, then arc around their shoulder.
  const spread=Math.abs(one.footX-two.footX);
  // Pull the physical camera back with a longer lens for extreme splits so
  // the nearer fighter does not balloon across the other's available space.
  const tall=Math.abs(one.lift-two.lift);
  cam.focus=1680+4900*ease((spread-580)/1350)+5900*ease((tall-460)/960);
  const angle=(.145+cam.flight*.47+(dash?.15:0))*mix(1,.62,ease((spread-940)/1030));
  cam.yaw=mix(cam.yaw,-cam.side*angle,snap?1:dash?.09:.060);
  cam.pitch=mix(cam.pitch,launch?.027:mix(.118,.282,cam.flight)+(dash?.045:0),snap?1:launch?.16:.073);
  cam.sy=Math.sin(cam.yaw);cam.cyaw=Math.cos(cam.yaw);
  cam.sp=Math.sin(cam.pitch);cam.cp=Math.cos(cam.pitch);
}
function frameAxis(a,a0,a1,b0,b1,min,max,z,anchor,smoothing){
  const low=Math.min(a0,b0),high=Math.max(a1,b1);
  a.a=a0<b0?a1:b1;a.b=a0<b0?b0:a0;
  a.removed=limit(high-low-(max-min)/z,0,Math.max(0,a.b-a.a)*.998);
  const lo=min-compress(low,a)*z,hi=max-compress(high,a)*z;
  const preferred=anchor===null?(lo+hi)/2:anchor-compress(high,a)*z;
  a.offset=lo<=hi?limit(mix(a.offset,preferred,smoothing),lo,hi):(lo+hi)/2;
}
function fit(cam,world,one,two){
  const snap=cam.subject!==one.who||cam.width!==world.width||cam.height!==world.height;
  cam.subject=one.who;cam.width=world.width;cam.height=world.height;
  track(cam,one,two,snap);
  const p=bodyBounds(cam,one),q=bodyBounds(cam,two);
  const top=world.portrait?world.height*.12:75, bottom=world.portrait?world.height*.79:world.height-46;
  const portrait=world.portrait&&world.touch, ultrawide=world.touch&&!world.portrait?
    ease((world.width/world.height-1.78)/.57):0;
  const side=world.portrait?25:35+16*ultrawide;
  const spread=Math.abs(one.footX-two.footX),dy=Math.abs(one.lift-two.lift);
  const openGap=Math.max(0,Math.max(p.l,q.l)-Math.min(p.r,q.r));
  const occupied=Math.max(p.r,q.r)-Math.min(p.l,q.l);
  // In portrait the visible idle gap can consume an entire character width.
  // Spend the available screen on the fighters, preserving both silhouettes.
  const widthToFit=occupied-(portrait?.76:0)*openGap;
  const ceiling=portrait?1.76:1.25+.20*ultrawide;
  const desired=(portrait?1.80:1.28+.20*ultrawide)-(spread-245)/1730-dy/5500;
  const want=limit(Math.min(desired,(world.width-side*2)/widthToFit,
    (bottom-top)/(Math.max(p.b,q.b)-Math.min(p.t,q.t))),.65,ceiling);
  cam.zoom=snap||want<cam.zoom?want:mix(cam.zoom,want,.073);
  frameAxis(cam.fx,p.l,p.r,q.l,q.r,side,world.width-side,cam.zoom,null,snap?1:.14);
  const feet=world.height*(world.portrait?.65:.835)-(world.portrait?85:65)*ease(Math.min(one.lift,two.lift)/460);
  frameAxis(cam.fy,p.t,p.b,q.t,q.b,top,bottom,cam.zoom,feet,snap?1:.13);
}
function tint(a,b,t){return 'rgb('+a.map((v,i)=>Math.round(mix(v,b[i],t))).join(',')+')';}
function panoramaFrame(w,h,cam){
  const height=Math.max(h*.98,w*.59),width=height*2;
  return {height,width,y:h*.08+cam.altitude*.28-(cam.pitch-.118)*h*.75,
    cx:w*.5-(cam.x-cam.middle)*.12+Math.sin(cam.yaw)*width*.26};
}
// Heights of the painted mountain skyline at evenly spaced panorama U values.
// Fade a detached mid-distance crag when its foot would rise above this ridge.
const skyline=[.29,.29,.245,.196,.283,.253,.244,.277,.291,.227,.280,.298,
  .308,.307,.326,.317,.338,.331,.311,.317,.291,.308,.302,.276,.242,.284];
function paintedHorizon(frame,x){
  const u=(x-frame.cx)/frame.width+.5,tile=Math.floor(u);
  const frac=(tile%2?1-(u-tile):u-tile)*(skyline.length-1);
  const i=Math.floor(frac),j=Math.min(i+1,skyline.length-1);
  return frame.y+frame.height*mix(skyline[i],skyline[j],frac-i);
}
function panorama(ctx,img,w,h,cam){
  if(!img)return;
  const {height,width,y,cx}=panoramaFrame(w,h,cam);
  if(y>=h)return;
  // Mirror the extensions to avoid a seam if the lens is looking sideways.
  const start=Math.floor((-cx-width/2)/width);
  for(let i=start;i<=start+3;i++){
    const x=cx+(i-.5)*width;if(x+width<0||x>w)continue;
    ctx.save();ctx.translate(i%2?x+width:x,y);ctx.scale(i%2?-1:1,1);
    ctx.drawImage(img,0,0,width,height);ctx.restore();
  }
  if(y+height<h){ctx.fillStyle='#55776f';ctx.fillRect(0,y+height-1,w,h-y-height+1);}
}
function sky(ctx,w,h,cam,layers){
  const air=ease(cam.altitude/1190),g=ctx.createLinearGradient(0,0,0,h);
  g.addColorStop(0,tint([78,129,139],[43,80,120],air));g.addColorStop(.49,tint([171,203,187],[125,168,188],air));
  g.addColorStop(1,tint([243,202,158],[236,209,177],air));ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
  panorama(ctx,layers.valley,w,h,cam);
  if(air>.12 && layers.cloud){
    const baseline=h*(.81-air*.18),height=230,tw=height*layers.cloud.width/layers.cloud.height;
    const phase=(cam.x*.28-cam.yaw*590)%tw;
    ctx.save();ctx.globalAlpha=air*.60;
    for(let x=-tw-phase;x<w;x+=tw)ctx.drawImage(layers.cloud,x,baseline,tw+1,height);
    if(baseline+height<h){ctx.fillStyle='#b6c3c5';ctx.fillRect(0,baseline+height-1,w,h);}
    ctx.restore();
  }
}
function path(ctx,points){ctx.beginPath();ctx.moveTo(points[0].x,points[0].y);for(let i=1;i<points.length;i++)ctx.lineTo(points[i].x,points[i].y);ctx.closePath();}
function visible(w,h,p){return !(p.every(a=>a.x< -2)||p.every(a=>a.x>w+2)||p.every(a=>a.y< -2)||p.every(a=>a.y>h+2)||p.every(a=>a.distance<70));}
function tileHalf(ctx,img,a,b,c,u,v,sw,sh,reverse){
  if(sh<=0||sw<=0)return;
  ctx.save();
  const cx=(a.x+b.x+c.x)/3,cy=(a.y+b.y+c.y)/3;
  ctx.beginPath();
  for(const [i,p] of [a,b,c].entries()){
    const len=Math.hypot(p.x-cx,p.y-cy)||1;
    const x=p.x+(p.x-cx)*.50/len,y=p.y+(p.y-cy)*.50/len;
    if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
  }
  ctx.closePath();ctx.clip();
  if(reverse){
    ctx.transform((a.x-b.x)/sw,(a.y-b.y)/sw,(a.x-c.x)/sh,(a.y-c.y)/sh,b.x+c.x-a.x,b.y+c.y-a.y);
  }else ctx.transform((b.x-a.x)/sw,(b.y-a.y)/sw,(c.x-a.x)/sh,(c.y-a.y)/sh,a.x,a.y);
  ctx.drawImage(img,u,v,sw,sh,-.45,-.45,sw+.9,sh+.9);ctx.restore();
}
const floorX=[-520,-60,400,860,1320,1780,2240,2700];
const floorZ=[-530,-260,10,280,550];
function terrace(ctx,w,h,cam,layers){
  const rows=floorZ.map(z=>floorX.map(x=>point(cam,x,cam.ground,z)));
  if(!visible(w,h,rows.flat()))return;
  const tex=layers.floor,sx=tex?tex.width/(floorX.length-1):1,sy=tex?tex.height/(floorZ.length-1):1;
  // The training terrace has actual thickness. Its ochre lip and fractured
  // stone descend below the tiled top when it passes through the airborne view.
  const rim=[];
  for(let col=0;col<floorX.length-1;col++)rim.push([floorX[col],550,floorX[col+1],550]);
  const ledge=cam.sy<0?floorX[0]:floorX[floorX.length-1];
  for(let row=0;row<floorZ.length-1;row++)rim.push([ledge,floorZ[row],ledge,floorZ[row+1]]);
  for(let i=0;i<rim.length;i++){
    const [x,z,xx,zz]=rim[i],a=point(cam,x,cam.ground,z),b=point(cam,xx,cam.ground,zz);
    const c=point(cam,mix(x,cam.middle,.07),cam.ground+520,z*.91);
    const d=point(cam,mix(xx,cam.middle,.07),cam.ground+520,zz*.91);
    if(!visible(w,h,[a,b,c,d]))continue;
    if(layers.wall){
      const sw=layers.wall.width/4,sh=layers.wall.height,u=(i%4)*sw;
      tileHalf(ctx,layers.wall,a,b,c,u,0,sw,sh,false);tileHalf(ctx,layers.wall,d,c,b,u,0,sw,sh,true);
    }
    path(ctx,[a,b,d,c]);ctx.fillStyle=layers.wall?'rgba(37,48,46,.23)':'#637275';ctx.fill();
    const lowA=point(cam,x,cam.ground+13,z),lowB=point(cam,xx,cam.ground+13,zz);
    path(ctx,[a,b,lowB,lowA]);ctx.fillStyle='#766f62';ctx.fill();
  }
  for(let row=0;row<rows.length-1;row++)for(let col=0;col<floorX.length-1;col++){
    const a=rows[row][col],b=rows[row][col+1],c=rows[row+1][col],d=rows[row+1][col+1];
    if(!visible(w,h,[a,b,c,d]))continue;
    if(tex){tileHalf(ctx,tex,a,b,c,col*sx,row*sy,sx,sy,false);tileHalf(ctx,tex,d,c,b,col*sx,row*sy,sx,sy,true);}
    else{path(ctx,[a,b,d,c]);ctx.fillStyle=(row+col)%2?'#898274':'#8f8878';ctx.fill();}
  }
  const back=rows[0];ctx.strokeStyle='#a99f86';ctx.lineWidth=3;ctx.beginPath();
  back.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.stroke();
}
// Detached silhouettes are sampled from the same painted valley. Their roots
// sit at distinct world depths. The open centre keeps the aerial duel legible.
const ridges=[
  {art:'needle',x:-170,z:-1680,top:232,width:690}, {art:'spur',x:1420,z:-2420,top:377,width:720},
  {art:'needle',x:2710,z:-1390,top:185,width:529}, {art:'crag',x:-450,z:-650,top:288,width:570},
  {art:'crag',x:2890,z:-490,top:310,width:505,flip:true}
];
function ridgeCard(ctx,w,h,cam,layers,r){
  const img=layers[r.art];
  if(!img)return;
  const p=point(cam,r.x,r.top,r.z),width=r.width*p.scale,height=width*img.height/img.width;
  if(p.distance<180 || p.y>h || p.y+height<0 || p.x+width/2<0 || p.x-width/2>w)return;
  const frame=panoramaFrame(w,h,cam);
  const horizon=Math.max(paintedHorizon(frame,p.x-width*.25),paintedHorizon(frame,p.x),paintedHorizon(frame,p.x+width*.25));
  const join=ease((p.y+height*.62-horizon)/(height*.25));
  if(join<.012)return;
  ctx.save();ctx.globalAlpha=join*mix(.84,.45,ease((cam.altitude-450)/800));
  ctx.translate(p.x,p.y);ctx.scale(r.flip?-1:1,1);
  ctx.drawImage(img,-width/2,0,width,height);ctx.restore();
}
function backdrop(ctx,world,cam,layers){
  sky(ctx,world.width,world.height,cam,layers);
  for(const r of ridges)ridgeCard(ctx,world.width,world.height,cam,layers,r);
  terrace(ctx,world.width,world.height,cam,layers);
}
const clouds=[];
for(let row=0;row<6;row++)for(let c=0;c<5;c++){
  clouds.push({x:-770+c*1030+(row%2)*370,
    y:510-row*265+Math.sin(c*3.7+row)*62,z:-670+((c*349+row*493)%1190),
    width:490+(row*189+c*139)%555,phase:row*5+c});
}
function mistCards(world,cam,layers,time,faces=[]){
  if(!layers.mist)return [];
  const cards=[],w=world.width,h=world.height;
  for(const c of clouds){
    const x=c.x+Math.sin(time*.095+c.phase)*105+Math.sin(time*.018+c.phase)*130;
    const p=point(cam,x,c.y+Math.sin(time*.16+c.phase)*13,c.z);
    const width=c.width*p.scale,height=width*layers.mist.height/layers.mist.width;
    if(p.distance<210||p.x+width/2<0||p.x-width/2>w||p.y+height/2<0||p.y-height/2>h)continue;
    let alpha=mix(.65,.34,ease((c.z+115)/600));
    for(const face of faces){
      if(p.distance>=face.distance)continue;
      const x=ease((width*.55-Math.abs(face.x-p.x))/(width*.24));
      const y=ease((height*.54-Math.abs(face.y-p.y))/(height*.30));
      alpha*=1-.74*x*y;
    }
    cards.push({distance:p.distance,draw(ctx){
      ctx.save();ctx.globalAlpha=alpha;ctx.drawImage(layers.mist,p.x-width/2,p.y-height/2,width,height);ctx.restore();
    }});
  }
  return cards;
}
function foreground(ctx,world,cam,time){
  ctx.save();const w=world.width,h=world.height;
  for(let i=0;i<13;i++){
    const z=270+(i%4)*69,period=3500;
    const x=(i*628+time*(26+i%4*5))%period-550;
    const y=cam.ground-(i*287+time*13)%1690;
    const p=point(cam,x,y,z),r=(3.5+i%4)*p.scale;
    if(p.x<0||p.x>w||p.y<0||p.y>h)continue;
    ctx.save();ctx.translate(p.x,p.y);ctx.rotate(.4+Math.sin(time*.8+i)*.8);
    ctx.fillStyle=i%3?'rgba(248,230,196,.65)':'rgba(181,132,109,.78)';
    ctx.beginPath();ctx.ellipse(0,0,r,r*(.17+.20*Math.abs(Math.sin(i+time))),0,0,tau);ctx.fill();ctx.restore();
  }ctx.restore();
}
scope.WuxiaSky={makeCamera,fit,project,point,lens,screen,bodyBasis,bodyPoint,bodyBounds,backdrop,mistCards,foreground};
})(globalThis);

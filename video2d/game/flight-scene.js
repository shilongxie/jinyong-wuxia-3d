/* The fight uses world-space foot anchors. Portrait and landscape share the
 * same physics; only the visible camera aperture differs. */
(function (scope) {
'use strict';
const limit = (x,low,high) => Math.max(low,Math.min(high,x));
const mix = (a,b,t) => a+(b-a)*t;
const ease = x => {x=limit(x,0,1);return x*x*(3-2*x);};
const tau = Math.PI*2;

function makeCamera(stageWidth,ground) {
  return {x:stageWidth/2, altitude:0, zoom:1, ground, middle:stageWidth/2,
    fx:newAxis(640-stageWidth/2), fy:newAxis(0)};
}
function newAxis(offset) { return {a:0,b:0,removed:0,offset}; }
function compress(n,axis) {
  if (!axis.removed || n<=axis.a) return n;
  if (n>=axis.b) return n-axis.removed;
  return n-axis.removed*(n-axis.a)/(axis.b-axis.a);
}
function project(n,axis,zoom) { return compress(n,axis)*zoom+axis.offset; }

function frameAxis(axis,a0,a1,b0,b1,min,max,zoom,anchor,smooth) {
  const low=Math.min(a0,b0), high=Math.max(a1,b1);
  // A literal three-screen separation exceeds the available view at 0.65x.
  // Compress the empty interval only: fingers, hurtboxes and effects retain
  // the ordinary projection throughout either fighter's occupied region.
  axis.a=a0<b0?a1:b1;
  axis.b=a0<b0?b0:a0;
  axis.removed=limit(high-low-(max-min)/zoom,0,Math.max(0,axis.b-axis.a)*.995);
  const lo=min-compress(low,axis)*zoom, hi=max-compress(high,axis)*zoom;
  const preferred=anchor===null?(lo+hi)/2:anchor-compress(high,axis)*zoom;
  axis.offset=lo<=hi?limit(mix(axis.offset,preferred,smooth),lo,hi):(lo+hi)/2;
}
function fit(camera,world,one,two) {
  const snap=camera.subject!==one.who || world.width!==camera.width || world.height!==camera.height;
  camera.subject=one.who;camera.width=world.width;camera.height=world.height;
  const top=world.portrait?world.height*.116:72;
  const bottom=world.portrait?world.height*.795:world.height-48;
  const side=world.portrait?20:32;
  const gap=Math.abs(one.footX-two.footX),altGap=Math.abs(one.lift-two.lift);
  const gapZoom=1.25-(gap-250)/1700-altGap/5300;
  const wanted=limit(Math.min(gapZoom,(world.width-2*side)/(Math.max(one.r,two.r)-Math.min(one.l,two.l)),
    (bottom-top)/(Math.max(one.b,two.b)-Math.min(one.t,two.t))),.65,1.25);
  // Pull out immediately enough to avoid clipping during a teleport; returning
  // toward close range is intentionally slower.
  camera.zoom=snap||wanted<camera.zoom?wanted:mix(camera.zoom,wanted,.072);
  camera.x=mix(camera.x,(one.footX+two.footX)/2,snap?1:.16);
  camera.altitude=mix(camera.altitude,(one.lift+two.lift)/2,snap?1:.10);
  const groundLine=world.portrait?world.height*.65:world.height*.889;
  const footLine=groundLine-(world.portrait?world.height*.065:43)*ease(Math.min(one.lift,two.lift)/430);
  frameAxis(camera.fx,one.l,one.r,two.l,two.r,side,world.width-side,camera.zoom,null,snap?1:.14);
  frameAxis(camera.fy,one.t,one.b,two.t,two.b,top,bottom,camera.zoom,footLine,snap?1:.13);
}
function color(a,b,t){
  return 'rgb('+Math.round(mix(a[0],b[0],t))+','+Math.round(mix(a[1],b[1],t))+','+Math.round(mix(a[2],b[2],t))+')';
}
function band(ctx,img,width,y,h,shift,opacity=1,fillBottom=null,screenH=0) {
  if(!img||opacity<=.002||y>=screenH)return;
  const w=h*img.width/img.height;
  const start=-((shift%w+w)%w);
  ctx.save();ctx.globalAlpha=opacity;
  for(let x=start;x<width;x+=w)ctx.drawImage(img,x,y,w+.5,h);
  if(fillBottom&&y+h<screenH){ctx.fillStyle=fillBottom;ctx.fillRect(0,y+h-.6,width,screenH-y-h+1);}
  ctx.restore();
}
// Warm sunset at foot level, a pearl-grey cloud belt, then blue upper air.
function backdrop(ctx,world,cam,layers,time) {
  const w=world.width,h=world.height,alt=cam.altitude,scroll=cam.x-cam.middle;
  const air=ease((alt-50)/1350);
  const sky=ctx.createLinearGradient(0,0,0,h);
  sky.addColorStop(0,color([44,62,95],[33,62,103],air));
  sky.addColorStop(.49,color([173,151,150],[108,150,181],air));
  sky.addColorStop(.77,color([235,186,143],[195,210,215],air));
  sky.addColorStop(1,color([170,146,153],[216,206,199],air));
  ctx.fillStyle=sky;ctx.fillRect(0,0,w,h);
  const sunX=w*.73-scroll*.028,sunY=h*.29+alt*.046;
  const sunR=Math.min(w,h)*(.084-.018*air);
  const glow=ctx.createRadialGradient(sunX,sunY,sunR*.6,sunX,sunY,sunR*2.1);
  glow.addColorStop(0,'rgba(255,231,181,.24)');glow.addColorStop(1,'rgba(255,226,184,0)');
  ctx.fillStyle=glow;ctx.fillRect(sunX-sunR*2.1,sunY-sunR*2.1,sunR*4.2,sunR*4.2);
  ctx.fillStyle=color([255,234,198],[235,241,227],air);ctx.beginPath();ctx.arc(sunX,sunY,sunR,0,tau);ctx.fill();

  // Each belt has its own horizontal AND altitude response; the cloud sea
  // briefly passes in front of the nearest ridge, then settles below the duel.
  const size=Math.min(1.32,Math.max(.9,w/1280));
  band(ctx,layers.far,w,h*.41+alt*.32,376*size,scroll*.14+86,1,'#827e90',h);
  band(ctx,layers.cloud,w,h*.53+alt*.22,146*size,scroll*.20+time*1.75+412,.29*(1-air),null,h);
  band(ctx,layers.mid,w,h*.54+alt*.48,376*size,scroll*.34+333,1,'#576278',h);
  const sea=ease((alt-96)/510);
  band(ctx,layers.cloud,w,h*(.79-air*.18),211*size,scroll*.25+time*2.4+655,sea,'#a1adc1',h);
  band(ctx,layers.cloud,w,h*(.92-air*.16),246*size,scroll*.44-time*3.1+337,sea*.83,'#a2acbf',h);

  const floor=project(cam.ground,cam.fy,cam.zoom);
  if(floor<h+12)drawFloor(ctx,w,h,floor,scroll,cam.zoom);
}
function drawFloor(ctx,w,h,y,scroll,zoom) {
  const depth=Math.max(1,h-y),slab=ctx.createLinearGradient(0,y,0,h);
  slab.addColorStop(0,'#83736a');slab.addColorStop(.20,'#a18b78');slab.addColorStop(1,'#6a554c');
  ctx.fillStyle=slab;ctx.fillRect(0,y,w,depth+1);
  ctx.fillStyle='#c2a187';ctx.fillRect(0,y-2,w,3.5);
  // Offset seams in successive masonry courses; the diverging columns form
  // trapezoids whose near edge grows as the camera approaches the floor.
  const ceiling=y+depth+1,unit=230*zoom;
  const scale=t=>.43+.64*t;
  for(let row=0;row<5;row++){
    const near=(row+1)/5,far=row/5;
    const yn=y+depth*near**1.70,yf=y+depth*far**1.70;
    const phase=(row%2)*.5-scroll/unit*.68;
    const max=Math.ceil(w/(unit*.43))+4,center=Math.floor(-phase);
    for(let col=center-max;col<center+max;col++){
      const off=(col+phase)*unit, x0=w/2+off*scale(far), x1=w/2+off*scale(near);
      const next0=x0+unit*scale(far),next1=x1+unit*scale(near);
      if(Math.max(next0,next1)<0 || Math.min(x0,x1)>w)continue;
      ctx.fillStyle=(col+row)%3===0?'rgba(231,204,165,.068)':'rgba(31,32,40,.047)';
      ctx.beginPath();ctx.moveTo(x0,yf);ctx.lineTo(next0,yf);ctx.lineTo(next1,yn);ctx.lineTo(x1,yn);ctx.closePath();ctx.fill();
      ctx.strokeStyle='rgba(48,43,45,.39)';ctx.lineWidth=.7+near;ctx.beginPath();ctx.moveTo(x0,yf);ctx.lineTo(x1,yn);ctx.stroke();
    }
    ctx.fillStyle='rgba(56,48,48,.47)';ctx.fillRect(0,Math.min(ceiling,yf),w,.7+far*.85);
  }
}
function foreground(ctx,world,cam,time) {
  const w=world.width,h=world.height,shift=cam.x-cam.middle,air=ease(cam.altitude/650);
  // Drifting leaves turn edge-on close to the lens as the camera climbs.
  ctx.save();
  for(let i=0;i<11;i++){
    const cycle=(n,p)=>(n%p+p)%p;
    const x=cycle(i*341.23+Math.sin(i*19.4+time*.42)*21+time*(12+i%4*5)-shift*(.62+i%3*.11),w+88)-44;
    const y=cycle(i*164.3+time*(7+i%3*3)+cam.altitude*(.48+i%4*.12),h+84)-42;
    const r=(3.4+i%4)*(.91+.16*air);
    ctx.save();ctx.translate(x,y);ctx.rotate(.3+Math.sin(time*.69+i)*.71);
    ctx.scale(1,.30+Math.abs(Math.sin(time*1.2+i))*.42);
    ctx.fillStyle=i%3?'rgba(250,222,189,.49)':'rgba(199,151,130,.65)';
    ctx.beginPath();ctx.moveTo(-r,0);ctx.quadraticCurveTo(0,-r*.93,r*1.2,0);ctx.quadraticCurveTo(0,r*.8,-r,0);ctx.fill();ctx.restore();
  }
  ctx.restore();
}
scope.WuxiaSky={makeCamera,fit,project,backdrop,foreground};
})(globalThis);

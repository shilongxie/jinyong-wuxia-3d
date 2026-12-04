/* 华山论剑 · 动画版（视频帧精灵）
 * 角色动画全部来自 AI 视频生成后抠像的精灵图（data/sprites/<角色>/<动作>.webp/.json）。
 * 缺少动作视频时先显示 idle 动画，再回退到透明站姿图。
 * 逻辑固定 60Hz，画面按设备刷新率绘制。网址加 ?debug=1 显示判定范围。
 */
(() => {
'use strict';
const cv = document.getElementById('c'), ctx = cv.getContext('2d');
const VW = 1280, VH = 720, GROUND = 640, STAGE_W = 2200, CHAR_PX = 330; // 角色在画面里约 330px 高（占 46%）
const DEBUG = /debug=1/.test(location.search);
const PORTRAIT = id => `../../assets/anime/portraits/${id}-roar.webp`;
const BUST = id => `../../assets/anime/portraits/${id}-bust.webp`;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), rnd = (a, b) => a + Math.random() * (b - a);
const SWORD_COLORS = ['#ff3542', '#ffb425', '#42e85c', '#19e5ef', '#397fff', '#c052ff'];

/* ---------------- 角色与招式数据 ---------------- */
const AIR_CEILING = VH * 2, TAKEOFF_COST = 18, HOVER_DRAIN = .085;
const AIR_CLIPS = {fly_up:'jump', hover:'jump', air_dash:'jump', air_punch:'light1', air_kick:'heavy', dive:'jump', air_hit:'hit'};
const COMMON_MOVES = {
  airPunch:{clip:'air_punch',dmg:36,reach:202,stun:24,kb:3,juggle:true,len:300,wind:95},
  airKick:{clip:'air_kick',dmg:54,reach:238,stun:29,kb:7,juggle:true,len:400,wind:140},
  dive:{clip:'dive',dive:true,dmg:92,kb:11,knock:true,cd:64,wind:140,len:460},
  qiShot:{name:'气弹',clip:'cast',orb:true,dmg:45,cd:32,wind:160,len:430},
};
const CHARS = {
  qiaofeng:{name:'乔峰',title:'丐帮帮主',color:'#ffc04a',hp:1000,walk:5,jump:17,
    moves:{...COMMON_MOVES,
      light1:{clip:'light1',dmg:34,reach:170,stun:18,kb:1.5,len:285,wind:79},
      light2:{clip:'light2',dmg:37,reach:180,stun:21,kb:2,len:305,wind:95},
      light3:{clip:'light3',dmg:42,reach:195,stun:24,kb:12,len:390,wind:135},
      kick:{name:'正蹬',clip:'kick',dmg:55,reach:235,kb:7,stun:20,len:430,wind:148},
      kanglong:{name:'亢龙有悔',clip:'kanglong',dmg:125,dash:150,stun:30,kb:22,wall:true,knock:true,shake:12,cd:78,dragon:true},
      kanglongEX:{name:'亢龙有悔·强',clip:'kanglong',dmg:158,dash:215,stun:35,kb:32,wall:true,bounce:true,knock:true,shake:14,cd:100,cost:100,reach:1520,speed:32,dragon:true},
      qinlong:{name:'擒龙功',clip:'qinlong',dragon:true,grab:820,dmg:40,stun:58,cd:145},
      jianlong:{name:'见龙在田',clip:'jianlong',dmg:105,reach:640,high:true,launch:29,launcher:true,kb:3,stun:30,cd:95,dragon:true,shake:8},
      quake:{name:'震惊百里',clip:'quake',wave:true,dmg:85,knock:true,kb:12,cd:85,len:680,wind:240},
      knee:{name:'冲膝',clip:'knee',dash:150,breakGuard:true,dmg:75,reach:198,stun:28,kb:7,cd:48,len:460,wind:179},
      launcher:{name:'冲天腿',clip:'launcher',dmg:58,reach:218,launcher:true,launch:27,kb:3,stun:25,cd:48,len:425,wind:140},
      sweep:{name:'扫堂腿',clip:'sweep',dmg:48,reach:206,sweep:true,knock:true,kb:5,cd:43,len:410,wind:145},
      dive:{...COMMON_MOVES.dive,name:'飞龙在天'},
      dash:{name:'瞬身',clip:'dash',dash:260,inv:15,cd:35,len:267,wind:5,ghosts:true},
      ult:{name:'降龙十八掌',clip:'ult',dragon:true,volley:true,dmg:330,beam:'#ffcf4a',cost:300,cd:180}
    }},
  duanyu:{name:'段誉',title:'大理世子',color:'#cdb8ff',hp:950,walk:5.7,jump:18,
    moves:{...COMMON_MOVES,
      light1:{clip:'light1',dmg:30,reach:175,stun:17,kb:1.5,len:270,wind:80},
      light2:{clip:'light2',dmg:33,reach:185,stun:21,kb:2,len:300,wind:97},
      light3:{clip:'light3',dmg:38,reach:200,stun:24,kb:12,len:365,wind:130},
      kick:{name:'侧踢',clip:'kick',dmg:48,reach:211,stun:17,kb:6,len:340,wind:112},
      shaoshang:{name:'少商剑',clip:'shaoshang',proj:{speed:19,dmg:110,w:90,h:28},cd:66,len:750,wind:310},
      shaoshangEX:{name:'少商剑·强',clip:'shaoshang',proj:{speed:26,dmg:146,w:135,h:49,pierce:true},cost:100,cd:90,len:740,wind:300},
      shangyang:{name:'商阳剑',clip:'shangyang',proj:{speed:25,dmg:28,w:57,h:12,count:3,gap:6,low:true},cd:57,len:550,wind:182},
      shaoze:{name:'少泽剑',clip:'shaoze',proj:{speed:23,dmg:80,w:70,h:20,angle:-.67,launch:16},cd:60,len:570,wind:200},
      zhongchong:{name:'中冲剑',clip:'zhongchong',proj:{speed:23,dmg:66,w:68,h:18,angle:.56},cd:29,len:360,wind:113},
      beiming:{name:'北冥神功',clip:'beiming',counter:true,cd:125,len:620,wind:520},
      knee:{name:'凌波踢',clip:'knee',dash:195,dmg:68,reach:212,kb:7,stun:26,cd:43,len:410,wind:165},
      launcher:{name:'凌空飞踢',clip:'launcher',dmg:54,reach:225,kb:3,launch:27,launcher:true,cd:46,len:410,wind:132},
      sweep:{name:'低扫',clip:'sweep',dmg:43,reach:190,knock:true,sweep:true,kb:5,cd:37,len:345,wind:108},
      dive:{...COMMON_MOVES.dive,name:'俯冲下砸'},
      dash:{name:'凌波微步',clip:'lingbo',dash:480,inv:17,cd:44,ghosts:true,len:295,wind:5},
      ult:{name:'六脉神剑',clip:'ult',dmg:320,beam:'#d9c8ff',six:true,cost:300,cd:180}
    }}
};
const PUNCH_MOVES = {
  qiaofeng:{forward:'kanglong',back:'qinlong',up:'jianlong',down:'quake',strong:'kanglongEX'},
  duanyu:{forward:'shaoshang',back:'beiming',up:'shaoze',down:'shangyang',strong:'shaoshangEX'}
};
const KICK_MOVES = {forward:'knee',up:'launcher',down:'sweep'};

/* ---------------- 资源加载 ---------------- */
const SPR = {}; const IMG = {};
const loadImg = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; });

function shadowAtlas(img, color = '#190e12') {
  const mask = document.createElement('canvas');
  mask.width = Math.ceil(img.width / 4); mask.height = Math.ceil(img.height / 4);
  const ink = mask.getContext('2d');
  ink.drawImage(img, 0, 0, mask.width, mask.height);
  ink.globalCompositeOperation = 'source-in'; ink.fillStyle = color;
  ink.fillRect(0, 0, mask.width, mask.height);
  return mask;
}
// A tiny alpha thumbnail supplies the visual centre of each filmed pose.
// The transition can then carry the torso between clips even if one shot
// tucks both legs and the next leaves a foot hanging lower.
function motionCentres(img, meta) {
  if (!['idle','jump','fly_up','hover','air_dash'].includes(meta.id)) return null;
  const h=32, w=Math.max(8,Math.round(meta.fw*h/meta.fh));
  const thumb=document.createElement('canvas');
  thumb.width=w*meta.cols; thumb.height=h*Math.ceil(meta.frames/meta.cols);
  const paint=thumb.getContext('2d',{willReadFrequently:true});
  paint.drawImage(img,0,0,thumb.width,thumb.height);
  const rgba=paint.getImageData(0,0,thumb.width,thumb.height).data;
  const centres=[], unit=CHAR_PX/meta.charH;
  for (let frame=0;frame<meta.frames;frame++) {
    const left=frame%meta.cols*w,top=Math.floor(frame/meta.cols)*h;
    let mass=0,xMoment=0,yMoment=0;
    for(let y=0;y<h;y++) for(let x=0;x<w;x++) {
      const alpha=rgba[((top+y)*thumb.width+left+x)*4+3];
      mass+=alpha; xMoment+=(x+.5)*alpha; yMoment+=(y+.5)*alpha;
    }
    centres.push(mass?{x:(xMoment/mass*meta.fw/w-meta.anchor[0])*unit,
      y:(yMoment/mass*meta.fh/h-meta.anchor[1])*unit}:null);
  }
  thumb.width=thumb.height=1;
  return centres;
}
// Mobile only needs as many decoded pixels as the tallest visible fighter.
// Keep the original files for desktop and decode at most one sheet per fighter
// at a time so transient uploads cannot accumulate during first entry.
async function loadSpriteSheet(url, meta) {
  if (!isTouch) return {img:await loadImg(url),meta};
  const scale = Math.min(1,320/meta.charH);
  const fw = Math.max(1,Math.round(meta.fw*scale)), fh = Math.max(1,Math.round(meta.fh*scale));
  const width = fw*meta.cols, height = fh*Math.ceil(meta.frames/meta.cols);
  let source;
  if (typeof createImageBitmap === 'function' && scale < 1) {
    try {
      const response = await fetch(url);
      if (response.ok) source = await createImageBitmap(await response.blob(),{
        resizeWidth:width, resizeHeight:height, resizeQuality:'high'
      });
    } catch { /* Older WebKit decodes with HTMLImageElement below. */ }
  }
  if (!source) source = await loadImg(url);
  if (!source) return {img:null,meta};
  let img = source;
  if (source.width !== width || source.height !== height) {
    img = document.createElement('canvas'); img.width=width; img.height=height;
    const context=img.getContext('2d'); context.drawImage(source,0,0,width,height);
    if (typeof source.close === 'function') source.close();
  }
  const scalePoint = ([x,y]) => [x*fw/meta.fw,y*fh/meta.fh];
  const resized = {...meta,fw,fh,charH:meta.charH*fh/meta.fh,anchor:scalePoint(meta.anchor)};
  if (meta.finger) resized.finger = meta.finger.map(scalePoint);
  return {img,meta:resized};
}
async function loadChar(id) {
  SPR[id] = {};
  let list = [];
  try { list = await (await fetch('data/sprites/' + id + '/index.json?v=air-combat-1')).json(); } catch {}
  async function loadClip(clip) {
    try {
      const base = 'data/sprites/' + id + '/' + clip;
      const meta = await (await fetch(base + '.json')).json();
      const sheet = await loadSpriteSheet(base + '.webp',meta);
      if (sheet.img) SPR[id][clip] = {...sheet.meta, img:sheet.img, centres:motionCentres(sheet.img,sheet.meta), shadow:shadowAtlas(sheet.img),
        rim:shadowAtlas(sheet.img,id==='qiaofeng'?'#ffe5ad':'#d4ecff')};
    } catch {}
  }
  if (isTouch) { for (const clip of list) await loadClip(clip); }
  else await Promise.all(list.map(loadClip));
  await Promise.all(['jump', 'hit'].map(async key => {
    const sprite = SPR[id][key];
    if (sprite) sprite.portrait = await loadImg('data/faces/' + id + '-' + key + '.webp');
  }));
  IMG[id + '_roar'] = await loadImg(PORTRAIT(id));
  IMG[id + '_bust'] = await loadImg(BUST(id));
}
const stageLayers = {};
let cinematicClips = {};
async function loadStage() {
  const names = {far:'ridge-far', mid:'ridge-near', cloud:'cloud-bank'};
  await Promise.all(Object.entries(names).map(async ([key,name]) => {
    stageLayers[key] = await loadImg('data/stage/' + name + '.webp');
  }));
  try {
    const response = await fetch('data/cinematics/manifest.json');
    if (response.ok) cinematicClips = await response.json();
  } catch { /* The arena also runs with no approved cinematic installed. */ }
}

// Every flight frame has its live-action snout registered at (600, 154).
const flightSheets = [];
let dragons = [], fiveDragons = [], flightRig = [];

// Bake six tints once. The filmed transparency shapes the trails, and only
// the brightest photographed details come back as near-white highlights.
function tintSwordAtlas(img) {
  if (!img) return null;
  const width = img.width * .75, height = img.height * .75;
  function sheet() {
    const canvas = document.createElement('canvas');
    canvas.width = width; canvas.height = height;
    return canvas;
  }
  const source = sheet();
  const src = source.getContext('2d');
  src.drawImage(img, 0, 0, width, height);
  const highlights = sheet();
  const pixels = src.getImageData(0, 0, width, height);
  const data = pixels.data;
  for (let i = 0; i < data.length; i += 4) {
    const light = (data[i] + 2 * data[i + 1] + data[i + 2]) * data[i + 3] / (4 * 255 * 255);
    data[i + 3] = 210 * clamp((light - .62) / .38, 0, 1) ** 2;
    data[i] = data[i + 1] = data[i + 2] = 255;
  }
  highlights.getContext('2d').putImageData(pixels, 0, 0);
  const variants = {};
  for (const color of SWORD_COLORS) {
    const variant = sheet(), ink = variant.getContext('2d');
    ink.drawImage(source, 0, 0);
    ink.globalCompositeOperation = 'source-in';
    ink.fillStyle = color; ink.fillRect(0, 0, width, height);
    ink.globalCompositeOperation = 'source-atop';
    ink.drawImage(highlights, 0, 0);
    variants[color] = variant;
  }
  return variants;
}

async function loadSkillEffects() {
  const poses = [0, 1, 2, 3].map(async i => {
    flightSheets[i] = await loadImg('data/fx/palm-flight/flight-' + i + '.webp');
  });
  poses.push(loadImg('data/fx/sword-accents.webp').then(img=>{ IMG.swordAccents=tintSwordAtlas(img); }));
  poses.push(loadImg('data/fx/six-swords.webp').then(img=>{ IMG.swords=tintSwordAtlas(img); }));
  await Promise.all([...poses, fetch('data/fx/palm-flight/rig.json').then(r => r.json()).then(rig => { flightRig = rig; }).catch(() => {})]);
}

const ease = n => { const t = clamp(n, 0, 1); return t * t * (3 - 2 * t); };
// Palm centres traced against the crouch, initial feint, and second thrust.
// Units are world pixels relative to the planted foot, with positive height up.
const palmTrack = [[45,252],[63,207],[29,175],[32,192],[35,184],[23,176],[9,162],
  [0,154],[17,167],[38,195],[118,248],[112,248],[47,213],[151,246],[152,242],
  [155,231],[154,231],[155,230],[145,229],[146,229],[148,228],[142,227]];
function palmAt(f, ms = f.t) {
  const time = clamp(ms * .03, 0, palmTrack.length - 1);
  const i = Math.floor(time), a = palmTrack[i], b = palmTrack[Math.min(i + 1, palmTrack.length - 1)];
  const k = time - i;
  return { x: f.x + f.face * (a[0] + k * (b[0]-a[0])), y: GROUND - f.y - a[1] - k * (b[1]-a[1]) };
}

function launchDragon(f, move) {
  const target = opp(f), origin = palmAt(f, 400), dir = f.face;
  if(move.volley){launchFive(f,move);return;}
  const reach = move.grab || move.reach || 820;
  const aim = clamp(dir * (target.x - origin.x), 70, reach);
  const handRise = Math.min(28, aim * .20);
  const slope = clamp((GROUND - target.y - CHAR_PX * .64 - origin.y + handRise) / aim, move.high?-4:-.68, .55);
  dragons.push({ owner: f, target, move, origin, dir, age: 0, aim, slope, handRise,
    reach: Math.max(40, reach - dir*(origin.x-f.x)), speed: move.speed || (move.grab ? 23 : 21),
    x: origin.x, y: origin.y, previousTargetX: target.x, previousTargetY: target.y, touched: false, exit: null, fadeAt: null });
}

function dragonPoint(d, age, lane = 0) {
  const t = Math.max(0, age);
  const extend = ease(t / 5);
  const distance = Math.min(96, d.aim * .58) * extend + Math.max(0, t - 5) * d.speed;
  const travelled = clamp(distance / d.aim, 0, 1);
  const arc = Math.sin(travelled * Math.PI);
  const rise = d.move.high ? 125 * ease((distance-d.aim) / 270) : 0;
  const side = lane * (38 + (lane > 0 ? 22 : 11)) * ease(t/13) * Math.sin(.38 + t*.043);
  return { x: d.origin.x + d.dir * distance, y: d.origin.y + distance*d.slope -
    d.handRise*extend - arc * (d.move.high ? 45 : 12) - rise + side, distance };
}

function updateDragons() {
  for (const d of dragons) {
    const p = dragonPoint(d, ++d.age), o = d.target;
    // Sweep the nose through the moving torso in relative coordinates, including
    // point-blank casts. A dodge above or past the jaw stays a genuine miss.
    const before = d.dir * (d.x - d.previousTargetX), after = d.dir * (p.x-o.x);
    if (!d.touched && d.fadeAt === null && before <= 14 && after >= -10 && after >= before && game.mode === 'fight') {
      const u = clamp((-8-before)/Math.max(.001,after-before),0,1);
      const noseY = d.y + (p.y-d.y)*u;
      const targetY = d.previousTargetY*(1-u) + o.y*u;
      if (Math.abs(noseY-(GROUND-targetY-CHAR_PX*.64)) < 55) {
        d.touched = true;
        if (o.inv <= 0 && o.state !== 'ko') {
          const m = d.move;
          const hit = { ...m, hitstop: m.beam ? 5 : 3 };
          if (m.beam) Object.assign(hit, {kb: 26, launch: 16, knock: true, shake: 12});
          applyHit(d.owner, o, hit, {proj:true,unblockable: Boolean(m.grab || m.beam), contact: {x:d.x+(p.x-d.x)*u,y:noseY,dir:d.dir}});
          if (m.grab && o.state === 'hit') o.pullTo = d.owner.x + d.dir*140;
          d.exit = p.distance + (m.beam ? 520 : 390);
        }
      }
    }
    d.previousTargetX=o.x; d.previousTargetY=o.y;
    d.x=p.x; d.y=p.y;
    if (d.fadeAt === null && (p.distance >= (d.exit ?? d.reach) || p.x < -380 || p.x > STAGE_W+380)) d.fadeAt = d.age;
  }
  dragons = dragons.filter(d => d.fadeAt === null || d.age-d.fadeAt < 15);
}

// Durations are ticks at 60 Hz, measured from the same filmed palm thrust.
const flightRoutes = [
  {name:'main',   delay:6,   hit:51, size:1.05, opacity:1},
  {name:'upper',  delay:0,   hit:34, size:.80, opacity:.55, damage:12},
  {name:'low',    delay:2.4, hit:39, size:.85, opacity:1, damage:13},
  {name:'rear',   delay:1.2, hit:43, size:.70, opacity:.45, damage:11},
  {name:'spiral', delay:3.6, hit:47, size:.75, damage:12}
];
const dissolveTicks=15;
function chest(f) {
  const lean=f.fall ? ease(f.fall.frame/24)*(1-ease((f.fall.frame-30)/19)) : 0;
  return {x:f.x-f.face*91*lean,y:GROUND-f.y-CHAR_PX*(.64-.47*lean)};
}
function launchFive(owner,move) {
  const target=opp(owner),dir=owner.face;
  const reach=move.grab || (move.beam ? STAGE_W : move.high ? 530 : 820);
  const cast={owner,target,move,dir,reach,root:owner.x};
  for (const route of flightRoutes) {
    fiveDragons.push({cast,route,age:-1-route.delay,origin:null,end:null,contact:false});
  }
}
function updateFive() {
  for (const d of fiveDragons) {
    d.age++;
    if (d.age<0) continue;
    const {owner,target,move,dir,root,reach}=d.cast;
    if (!d.origin) {
      const p=palmAt(owner);
      d.origin={root:owner.x,offset:p.x-owner.x+dir*3,y:p.y};
    }
    const duration=d.route.hit-d.route.delay;
    if(!d.lock && d.age>=duration*.70)d.lock=flightTarget(d);
    if (!d.end && d.age>=duration) {
      const ahead=(target.x-root)*dir;
      d.end=flightTarget(d);
      if (game.mode!=='fight' || target.inv>0 || target.fall?.phase==='ground' || ahead<0 || ahead>reach || Math.hypot(chest(target).x-d.end.x,chest(target).y-d.end.y)>83) continue;
      d.contact=true;
      const opts={proj:true,unblockable:!!(move.beam||move.grab),contact:{...d.end,dir:dir*(d.route.name==='rear'?-1:1)}};
      if (d.route.damage) applyHit(owner,target,{dmg:d.route.damage},{...opts,dragonTap:true});
      else {game.flash=4;applyHit(owner,target,{...move,kb:21,launch:16,knock:true,hitstop:9,shake:13},opts);}
    }
  }
  fiveDragons=fiveDragons.filter(d=>d.age<d.route.hit-d.route.delay+dissolveTicks);
}
function flightTarget(d) {
  if (d.end || d.lock) return d.end || d.lock;
  const {root,dir,reach,target}=d.cast, p=chest(target);
  return {x:root+dir*clamp((p.x-root)*dir,0,reach),y:p.y};
}


/* ---------------- 输入 ---------------- */
const keys = {}, pressed = {};
const actionForKey = { KeyJ:'punch', KeyK:'kick', KeyL:'qi', Space:'jump', KeyU:'dash', KeyI:'ult' };
const axisForKey = { KeyA:'left', ArrowLeft:'left', KeyD:'right', ArrowRight:'right', KeyW:'up', ArrowUp:'up', KeyS:'down', ArrowDown:'down' };
const heldCodes = new Set(), downAt = new Map(), commands = [], history = [];
const stick = {x:0,y:0};
let direction = null, jumpAt = -Infinity, controls = null;
let isTouch = matchMedia('(pointer:coarse)').matches;
const inputFace = () => F[0]?.face || 1;
const relativeDirection = (axis,face) => axis==='left' ? (face<0?'forward':'back') : axis==='right' ? (face>0?'forward':'back') : axis || 'neutral';

function axisHeld(value) {
  for (const code of heldCodes) if(axisForKey[code]===value)return true;
  return false;
}
function updateDirections(now, preferred) {
  const kx=Number(axisHeld('right'))-Number(axisHeld('left'));
  const ky=Number(axisHeld('down'))-Number(axisHeld('up'));
  const useStick=Math.hypot(stick.x,stick.y)>.4;
  const x=useStick?stick.x:kx, y=useStick?stick.y:ky;
  keys.axisX=x; keys.axisY=y;
  keys.left=x<-.12; keys.right=x>.12; keys.up=y<-.12; keys.down=y>.12;
  let axis=null;
  if(x||y){
    const horizontal=x<0?'left':'right', vertical=y<0?'up':'down';
    axis=Math.abs(x)>Math.abs(y)?horizontal:vertical;
    if(!useStick && x && y && Math.abs(x)===Math.abs(y)){
      if(preferred===horizontal||preferred===vertical)axis=preferred;
      else if(direction?.axis===horizontal||direction?.axis===vertical)axis=direction.axis;
    }
  }
  if(axis===direction?.axis || (!axis&&!direction))return;
  if(direction){direction.end=now;history.push(direction);}
  direction=axis?{axis,face:inputFace(),start:now,end:Infinity}:null;
  while(history.length && history[0].end<now-400)history.shift();
}
function setStick(x,y) {
  const radius=Math.max(1,Math.hypot(x,y));
  stick.x=x/radius;stick.y=y/radius;
  updateDirections(performance.now());
}
function buttonEdge(button, down, source, cancelled=false) {
  const now=performance.now(), sources=downAt.get(button)||new Map();
  // The same button can be held by another finger or the keyboard.
  if(sources.has(source)===down)return;
  const held=sources.size>0, firstAt=sources.start;
  if(down){sources.set(source,true);if(!held)sources.start=now;downAt.set(button,sources);}
  else{sources.delete(source);if(!sources.size)downAt.delete(button);}
  const active=sources.size>0;
  if(held===active)return;
  keys[button]=active;
  if(button==='qi')keys.special=active;
  if(cancelled || game.mode!=='fight' || isGamePaused() || game.cutin)return;
  if(!active && button!=='qi')return;
  const last=history[history.length-1];
  const sample=direction || (last && now-last.end<=150 ? last : null);
  const face=inputFace(), dir=relativeDirection(sample?.axis,face);
  const before=direction?last:history[history.length-2];
  const strong=button==='punch' && dir==='forward' && sample?.face===face && before?.face===face &&
    relativeDirection(before.axis,face)==='back' && now-before.start<=400;
  const doubleJump=button==='jump' && active && now-jumpAt<=300;
  if(button==='jump' && active)jumpAt=doubleJump?-Infinity:now;
  commands.push({button,dir,strong:!!strong,doubleJump,kind:active?'press':'release',heldMs:active?0:now-firstAt});
}
function readCombatCommands(f) {
  return f===F[0] ? commands.splice(0) : [];
}
function resetControls(){
  heldCodes.clear();downAt.clear();commands.length=0;history.length=0;direction=null;jumpAt=-Infinity;
  stick.x=stick.y=0;
  for(const k in keys)delete keys[k];
  for(const k in pressed)delete pressed[k];
  controls?.clearTouches();
}
function isGamePaused(){return !!controls?.paused;}
function toView(t) {
  const r=cv.getBoundingClientRect();
  return {x:(t.clientX-r.left-view.ox)/view.s,y:(t.clientY-r.top-view.oy)/view.s};
}
addEventListener('keydown',e=>{
  if(e.code==='Escape'||e.code==='KeyP'){
    if(!e.repeat&&controls && (controls.paused||game.mode!=='select')){
      e.preventDefault();controls.togglePause();
    }
    return;
  }
  const axis=axisForKey[e.code],button=actionForKey[e.code];
  if((!axis&&!button&&e.code!=='Enter')||isGamePaused()||heldCodes.has(e.code)||e.repeat)return;
  e.preventDefault();heldCodes.add(e.code);
  if(axis){updateDirections(performance.now(),axis);pressed[axis]=true;}
  if(button){buttonEdge(button,true,e.code);if(button==='punch'&&game.mode==='select')pressed.light=true;}
  if(e.code==='Enter')pressed.start=true;
});
addEventListener('keyup',e=>{
  if(!heldCodes.delete(e.code))return;
  if(axisForKey[e.code])updateDirections(performance.now());
  if(actionForKey[e.code])buttonEdge(actionForKey[e.code],false,e.code);
});
cv.addEventListener('mousedown',e=>{
  if(isGamePaused())return;
  if(game.mode==='select'){
    const p=toView(e);
    if(p.y<170||p.y>570||Math.abs(p.x-VW/2)<60)return;
    game.pick=p.x>VW/2?1:0;pressed.start=true;
  }else if(game.mode==='over')pressed.start=true;
});

/* ---------------- 战斗对象 ---------------- */
let F = [], projs = [], parts = [], texts = [], ghosts = [];
let previewSixSwords=/(?:^|[?&])preview=liumai(?:&|$)/.test(location.search);
let game = { mode: 'select', pick: previewSixSwords ? 1 : 0, round: 1, wins: [0, 0], timer: 99 * 60, hitstop: 0, shake: 0, slow: 0, cutin: null, msg: null, flash: 0, diff: 1 };
const camera = WuxiaSky.makeCamera(STAGE_W, GROUND);

function makeFighter(id, side, cpu) {
  const d = CHARS[id];
  return { id, d, cpu, side, x: STAGE_W / 2 + (side ? 260 : -260), y: 0, vx: 0, vy: 0, face: side ? -1 : 1,
    hp: d.hp, qi: 100, flying:false, airPose:null, fall:null, chaseTicks:0, chain:0, chainTicks:0, chargeTime:0, state: 'idle', clip: 'idle', t: 0, act: null, hitDone: false, stun: 0, inv: 0, white: 0,
    combo: 0, cd: {}, buffer: null, ai: { t: 0, plan: null }, comboCount: 0, comboTimer: 0 };
}
const opp = f => F[f.side ? 0 : 1];
const spr = (f, clip) => SPR[f.id][clip];
function clipLen(f, clip) { const s = spr(f, clip); return s ? s.frames / s.fps * 1000 : 400; }
function frameOf(f) { const s = spr(f, f.clip); if (!s) return 0; const i = Math.floor(f.t / 1000 * s.fps); return s.loop ? i % s.frames : Math.min(i, s.frames - 1); }
function impactMs(f, clip) { const s = spr(f, clip); if (!s) return 150; const i = s.impact != null ? s.impact : Math.floor(s.frames * 0.4); return (i + 0.5) / s.fps * 1000; }
function setClip(f, clip, state) { f.clip = clip; f.t = 0; if (state) f.state = state; }

const alternateClips={
  light2:['light1'],light3:['heavy','light1'],kick:['heavy','jump'],knee:['heavy','jump'],
  launcher:['heavy','jump'],sweep:['heavy','jump'],air_kick:['heavy','jump'],dash:['walk'],
  ult:['kanglong'],quake:['kanglong'],qinlong:['kanglong'],jianlong:['kanglong'],
  shaoshang:['ult'],shangyang:['ult'],shaoze:['ult'],zhongchong:['ult'],lingbo:['dash','walk'],
  beiming:['idle']
};
function actionClip(f,clip){
  if(spr(f,clip))return clip;
  if(clip==='cast')return f.id==='qiaofeng'?'kanglong':'ult';
  const choices=alternateClips[clip];
  if(choices)return choices.find(id=>spr(f,id)) || 'idle';
  const airFallback=AIR_CLIPS[clip];
  return airFallback && spr(f,airFallback)?airFallback:'idle';
}
function startMove(f, key, command={dir:'neutral'}) {
  const m=f.d.moves[key];
  if(!m || f.cd[key]>0 || f.qi<(m.cost||0)) return false;
  if(m.cost)f.qi-=m.cost;
  if(m.cd)f.cd[key]=m.cd;
  const airborne=f.flying||f.y>0;
  const desired=key==='dash'&&airborne?'air_dash':m.clip;
  const pose=actionClip(f,desired);
  const a=f.act={key,m,pose,impactAt:m.wind??impactMs(f,pose),len:m.len??clipLen(f,pose),
    fired:false,dashLeft:m.dash||0,dir:f.face};
  f.airPose=airborne?desired:null;
  if(m.six || m.proj){
    const n=m.six?6:m.proj.count||1;
    const pool=SWORD_COLORS.filter(c=>n>1||c!==f.lastSingleColor);
    a.swordColors=Array.from({length:n},()=>pool.splice(Math.floor(Math.random()*pool.length),1)[0]);
  }
  if(m.dragon){
    a.impactAt=pose==='kanglong'?400:impactMs(f,pose);
    a.dashLeft=Math.min(a.dashLeft,Math.max(0,(opp(f).x-f.x)*f.face-330));
  }
  if(key==='dash'){
    const backward=command.dir==='back' && (!airborne||f.id==='duanyu');
    a.dir=f.face*(backward?-1:1);f.inv=m.inv;
    if(airborne && !backward){
      const o=opp(f),dx=o.x-f.x,dy=o.y-f.y,dist=Math.hypot(dx,dy)||1;
      a.unitX=dx/dist;a.unitY=dy/dist;a.dashLeft=Math.min(a.dashLeft,Math.max(0,dist-96));
    }
  }
  f.charging=false;f.chargeTime=0;setClip(f,pose,'attack');f.hitDone=false;
  if(m.name)callout(f,m.name);
  if(key==='ult')startCutin(f);
  return true;
}

function keysFor(f) { return f.cpu ? f.ai.keys || {} : keys; }

/* ---------------- 判定与受击 ---------------- */
function beginFall(f,att,m){
  f.flying=false;f.ascent=0;f.chase=null;f.charging=false;f.act=null;f.buffer=null;f.stun=0;
  f.y=Math.max(1,f.y);f.vy=m.slam?-33:m.launch??(m.juggle?4:m.knock?11:-1);
  const dir=Math.sign(f.x-att.x)||att.face;
  f.vx=dir*(m.kb??4);
  f.fall={frame:0,age:0,phase:'air',ground:0,start:f.y,peak:f.y,hold:m.juggle?11:0,
    wall:m.wall?dir:0,bounce:!!m.bounce,landBounce:false};
  f.airPose='air_hit';
  setClip(f,spr(f,'air_hit')?'air_hit':'fall','knock');
}
function tickFall(f){
  const a=f.fall;
  a.age++;
  if(a.phase==='air'){
    if(a.wall){
      const wall=a.wall>0?STAGE_W-120:120,dx=wall-f.x;
      f.vx=a.wall*Math.min(Math.abs(dx),Math.max(22,Math.abs(dx)*.13));f.vy=Math.max(f.vy,-1);
      if(Math.abs(dx)<24){f.x=wall;f.vx=-a.wall*(a.bounce?19:0);a.wall=0;
        if(a.bounce){f.vy=18;f.y=Math.max(12,f.y);a.hold=6;} game.shake=Math.max(game.shake,8);}
    }
    if(a.hold>0)a.hold--;else if(!a.wall)f.vy=Math.max(-30,f.vy-.80);
    f.y=clamp(f.y+f.vy,0,AIR_CEILING);f.x=clamp(f.x+f.vx,120,STAGE_W-120);
    if(!a.wall)f.vx*=.965;
    a.peak=Math.max(a.peak,f.y);
    a.frame=f.vy>0?Math.min(12,a.age*.65):12+12*ease(1-f.y/Math.max(1,a.peak));
    if(f.y===0&&!a.wall){
      if(!a.landBounce&&a.peak>90){a.landBounce=true;f.vy=3.4;f.vx*=.45;groundFX(f.x,16);}
      else{a.phase='ground';a.frame=24;f.vy=f.vx=0;f.airPose=null;setClip(f,'fall',f.hp<=0?'ko':'down');}
    }
  }else{
    a.ground++;a.frame=24;
    if(a.ground>36&&f.hp>0){
      f.state='rise';a.frame=24+29*ease((a.ground-36)/48);
      if(a.ground>=84){f.fall=null;f.inv=6;setClip(f,'idle','idle');}
    }
  }
}
function groundFX(x,n){
  for(let i=0;i<n;i++) parts.push({line:true,x,y:GROUND-4,vx:rnd(-10,10),vy:rnd(-7,-1),w:rnd(2,4),c:i%2?'#d9c192':'#ffdfa4',t:rnd(9,19)});
}
function applyHit(att,def,m,opts={}){
  if(def.inv>0||def.state==='ko'||game.mode!=='fight')return false;
  if(def.fall?.phase==='ground')return false;
  if(def.act?.m.counter && !opts.proj && !def.act.countered){
    def.act.countered=true;
    const stolen=Math.min(100,att.qi);att.qi-=stolen;def.qi=Math.min(300,def.qi+stolen);
    callout(def,'北冥神功·吸');applyHit(def,att,{dmg:80,kb:6,stun:35},{proj:true,unblockable:true});return false;
  }
  const k=keysFor(def);
  const blocked=def.y===0&&!def.flying&&!def.act&&!def.fall&&def.stun<=0&&(def.face>0?k.left:k.right)&&!opts.unblockable&&!m.breakGuard;
  if(blocked){
    def.hp=Math.max(0,def.hp-Math.round(m.dmg*.1));setClip(def,actionClip(def,'idle'),'block');
    def.stun=12;def.vx=-def.face*4;spawnSpark(def,'#eee3da',8,true,opts.contact);
    game.hitstop=3;if(!def.hp)ko(att,def);return false;
  }
  const tap=!!opts.dragonTap,dir=Math.sign(def.x-att.x)||att.face;
  def.hp=Math.max(0,def.hp-m.dmg);def.white=tap?2:5;
  def.qi=Math.min(300,def.qi+(tap?1:6));att.qi=Math.min(300,att.qi+(tap?0:10));
  if(tap){
    def.vx=dir*1.1;def.stun=Math.max(def.stun,4);game.shake=Math.max(2,game.shake);
  }else{
    def.act=null;def.buffer=null;def.chase=null;def.charging=false;def.pullTo=null;def.ascent=0;
    if(m.knock||m.launch||m.juggle||def.y>0||def.flying){
      beginFall(def,att,m);
      if(m.launcher||m.bounce){att.chaseTicks=65;}
    }else{
      def.vx=dir*(m.kb??4);def.stun=m.stun||17;def.reactionTicks=def.stun;setClip(def,'hit','hit');
    }
    game.hitstop=m.hitstop??(m.dmg>200?9:m.dmg>90?6:3);game.shake=Math.max(game.shake,m.shake||3);
    att.comboCount=att.comboTimer>0?att.comboCount+1:1;att.comboTimer=85;
    if(att.comboCount>=2)game.msg={t:40,text:att.comboCount+' 连击',side:att.side};
  }
  spawnSpark(def,opts.color||att.d.color,tap?6:m.dmg>60?20:10,false,opts.contact);
  texts.push({x:def.x,y:GROUND-def.y-CHAR_PX*.80,text:String(m.dmg),t:30,c:'#fff'});
  if(def.hp<=0)ko(att,def);return true;
}
function meleeCheck(f,m){
  const o=opp(f),dx=(o.x-f.x)*f.face,dy=o.y-f.y;
  if(dx>=-30 && dx<=m.reach && Math.abs(dy)<(m.sweep?72:m.launcher?235:168))
    return applyHit(f,o,m,{unblockable:!!m.breakGuard});
  return false;
}

/* ---------------- 特效 ---------------- */
function spawnSpark(f, color, n, small, contact) {
  const x = contact?.x ?? f.x, y = contact?.y ?? (GROUND - f.y - CHAR_PX * 0.6);
  if (contact) {
    parts.push({ x, y, glint: true, t: 11, dir: contact.dir, c: color });
    for (let i = 0; i < n; i++) {
      const angle = rnd(-1.15,1.15), speed = rnd(3,17);
      parts.push({x,y, vx:contact.dir*Math.cos(angle)*speed, vy:Math.sin(angle)*speed,
        t:rnd(10,20), c:i%3 ? '#ffbf62' : '#fff1bd', w:rnd(1,2.8), line:true});
    }
    return;
  }
  for (let i = 0; i < n; i++) { const a = rnd(0, Math.PI * 2), s = rnd(4, small ? 7 : 14);
    parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, t: rnd(14, 26), c: color, w: rnd(2, 5), line: true }); }
  parts.push({ x, y, r: 10, grow: small ? 6 : 12, t: 12, ring: true, c: color });
}
function callout(f, text) { texts.push({ x: f.x, y: GROUND - f.y - CHAR_PX * 1.15, text: '「' + text + '」', t: 60, c: f.d.color, big: true }); }

function startCutin(f) {
  const variant = innerWidth >= innerHeight ? 'landscape' : 'portrait';
  const filename = cinematicClips[f.id]?.[variant];
  if (!filename || game.cutin) return;
  const video = document.createElement('video');
  video.muted = true; video.playsInline = true; video.preload = 'auto';
  video.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;object-fit:contain;background:#070910;z-index:8;pointer-events:none;opacity:0';
  const cut = game.cutin = {f,video,time:0,stalled:0};
  video.onplaying = () => { video.style.opacity = '1'; };
  video.onended = video.onerror = () => finishCutin(cut);
  document.body.appendChild(video);
  video.src = 'data/cinematics/' + filename;
  const promise = video.play();
  if (promise) promise.catch(() => { if (!isGamePaused()) finishCutin(cut); });
}
function finishCutin(cut) {
  if (game.cutin !== cut) return;
  game.cutin = null;
  const video = cut.video;
  video.onended = video.onerror = video.onplaying = null;
  video.pause(); video.removeAttribute('src'); video.load(); video.remove();
}
function setCutinPaused(paused) {
  const cut = game.cutin;
  if (!cut) return;
  if (paused) cut.video.pause();
  else { const resume = cut.video.play(); if (resume) resume.catch(() => finishCutin(cut)); }
}
function advanceCutin(cut) {
  if (cut.video.ended) return finishCutin(cut);
  if (cut.video.currentTime !== cut.time) {
    cut.time = cut.video.currentTime; cut.stalled = 0;
  } else if (++cut.stalled >= 240) finishCutin(cut);
}
function swordHand(f) {
  const s=spr(f,f.clip);
  if (!s?.finger) return {x:f.x+f.face*105,y:GROUND-f.y-CHAR_PX*.65};
  const i=poseIndex(f,s,f.t);
  const [u,v]=s.finger[i];
  return {x:f.x+(u-s.anchor[0])*CHAR_PX/s.charH*f.face,y:GROUND-f.y+(v-s.anchor[1])*CHAR_PX/s.charH};
}
function fireSixSwords(f,m){
  const hand=swordHand(f),o=opp(f),dir=f.face;
  const group={age:0,owner:f,dir,colors:f.act.swordColors,origin:hand,damage:m.dmg};
  // The six filmed blades unfold first, join ahead of the target and continue
  // as one broad blade. Only the merged sword applies the ultimate's damage.
  const dist=Math.max(40,(o.x-hand.x)*dir);
  group.join={x:hand.x+dir*Math.min(465,dist*.61),y:hand.y+(GROUND-o.y-CHAR_PX*.64-hand.y)*.45};
  for(const [i,lane] of [-15,19,-42,48,-73,76].entries()){
    projs.push({owner:f,sword:true,group,dir,lane,index:i,delay:i*2,x:hand.x,y:hand.y,origin:hand,
      vx:dir,vy:0,w:90,h:28,life:32,age:0,color:group.colors[i]});
  }
  game.shake=Math.max(game.shake,3);
}

function drawSwordAccent(frame,x,y,size,dir,color,opacity=1) {
  const atlas=IMG.swordAccents?.[color];
  if (!atlas) return;
  const cell=atlas.width/6;
  ctx.save();ctx.translate(W2S(x),Y2S(y));ctx.scale(dir*camera.zoom,camera.zoom);
  ctx.globalCompositeOperation='screen';ctx.globalAlpha=opacity;
  ctx.drawImage(atlas,frame%6*cell,Math.floor(frame/6)*cell,cell,cell,-size/2,-size/2,size,size);
  ctx.restore();
}
function drawSwordCharge(f) {
  if (f.id!=='duanyu' || !f.act || !(f.act.m.six || f.act.m.proj) || f.act.fired) return;
  const t=clamp((f.t/f.act.impactAt-.55)/.45,0,1);
  if (t<=0) return;
  const hand=swordHand(f);
  drawSwordAccent(Math.min(7,Math.floor(t*8)),hand.x,hand.y,f.act.m.six?94:65,f.face,f.act.swordColors[0],t);
}
function drawSword(p) {
  const atlas=IMG.swords?.[p.color];
  if (!atlas) return false;
  const cellW=atlas.width/6, cellH=atlas.height/4;
  const age=p.age||0, idx=p.index||0;
  const frame=(Math.floor(age*.73)+idx*3)%24;
  const scale=camera.zoom;
  const length=(p.merged?400:p.pierce?275:p.group?200+idx%3*18:p.w>70?208:153)*scale;
  const height=(p.merged?93:p.pierce?67:p.group?38:p.w>70?49:38)*scale;
  const growth=ease((age+1)/7);
  const reach=Math.min(length*(.34+.66*growth),Math.max(2,Math.hypot(p.x-p.origin.x,p.y-p.origin.y)*scale+3));
  ctx.save();ctx.translate(W2S(p.x),Y2S(p.y));ctx.scale(Math.sign(p.vx),1);
  ctx.rotate(Math.atan2(p.vy,Math.abs(p.vx)));
  ctx.globalCompositeOperation='screen';ctx.globalAlpha=p.group ? .84+.16*(idx%2) : .97;
  if(p.merged){
    for(let i=0;i<p.colors.length;i++){
      const band=IMG.swords[p.colors[i]],offset=(i-2.5)*height*.07;
      ctx.globalAlpha=.49;ctx.drawImage(band,frame%6*cellW,Math.floor(frame/6)*cellH,cellW,cellH,-reach,-height*.36+offset,reach,height*.72);
    }
    ctx.globalAlpha=1;
  }
  ctx.drawImage(atlas,frame%6*cellW,Math.floor(frame/6)*cellH,cellW,cellH,-reach,-height*.5,reach,height);
  ctx.restore();return true;
}
function fireProj(f,m){
  const p=m.proj,n=p.count||1,hand=swordHand(f),o=opp(f);
  if(n===1)f.lastSingleColor=f.act.swordColors[0];
  const angle=p.angle??0;
  for(let i=0;i<n;i++)projs.push({owner:f,sword:true,origin:hand,age:0,x:hand.x,y:hand.y,
    vx:Math.cos(angle)*p.speed*f.face,vy:Math.sin(angle)*p.speed,w:p.w,h:p.h,color:f.act.swordColors[i],
    delay:i*(p.gap||0),life:115,low:!!p.low,pierce:!!p.pierce,
    m:{dmg:p.dmg,kb:6,stun:21,launch:p.launch,knock:!!p.launch}});
}
function stepProjectiles(){
  const joined=[];
  for(const p of projs){
    if(p.delay>0){p.delay--;continue;}
    const prev={x:p.x,y:p.y};p.previous=prev;p.life--;p.age++;
    if(p.group&&!p.merged){
      const g=p.group,end=g.join,t=clamp(p.age/(31-p.index*2),0,1);
      p.x=p.origin.x+(end.x-p.origin.x)*t;
      p.y=p.origin.y+(end.y-p.origin.y)*t+p.lane*Math.sin(Math.PI*t);
      p.vx=p.x-prev.x;p.vy=p.y-prev.y;
      if(t>=1){
        p.life=0;
        if(!g.merged){
          g.merged=true;const o=opp(p.owner),dx=o.x-end.x,dy=GROUND-o.y-CHAR_PX*.64-end.y;
          const length=Math.hypot(dx,dy)||1;
          joined.push({owner:p.owner,merged:true,sword:true,origin:end,age:0,delay:0,x:end.x,y:end.y,
            vx:dx/length*37,vy:dy/length*37,w:170,h:62,color:g.colors[0],colors:g.colors,life:90,
            pierce:true,m:{dmg:g.damage,knock:true,kb:24,launch:16,shake:12,hitstop:9}});
        }
      }continue;
    }
    p.x+=p.vx;p.y+=p.vy;
    if(p.low)p.y=p.origin.y+(GROUND-35-p.origin.y)*ease(Math.abs(p.x-p.origin.x)/120);
  }
  // Check opposing shot paths before character collisions. EX blades pass
  // through ordinary blades and cancel them even when both cross in one tick.
  for(let i=0;i<projs.length;i++){
    const a=projs[i];if(!(a.sword||a.orb)||a.group||a.life<=0||!a.previous)continue;
    for(let j=i+1;j<projs.length;j++){
      const b=projs[j];if(a.life<=0||b.owner===a.owner||!(b.sword||b.orb)||b.group||b.life<=0||!b.previous)continue;
      const before=a.previous.x-b.previous.x,after=a.x-b.x;
      if(before*after>0&&Math.abs(after)>18)continue;
      const t=clamp(before/(before-after||1),0,1);
      if(Math.abs(a.previous.y+(a.y-a.previous.y)*t-b.previous.y-(b.y-b.previous.y)*t)>36)continue;
      if(!!a.pierce===!!b.pierce)a.life=b.life=0;else (a.pierce?b:a).life=0;
    }
  }
  for(const p of projs){
    if(p.delay>0||p.group||p.life<=0||!p.previous||game.mode!=='fight')continue;
    const o=opp(p.owner),before=p.previous;
    const x0=p.age===1?p.owner.x:before.x;
    const near=o.x>=Math.min(x0,p.x)-28 && o.x<=Math.max(x0,p.x)+28;
    if(!near)continue;
    const t=clamp((o.x-x0)/(p.x-x0||1),0,1),y=before.y+(p.y-before.y)*t;
    const feet=GROUND-o.y;
    const hit=p.wave?o.y<47:p.low?y>=feet-110&&y<=feet+8:y>=feet-CHAR_PX*.93&&y<=feet+5;
    if(!hit||o.state==='ko')continue;
    // The projectile continues visually after a dodge, without hitting the
    // same fighter again when their invulnerability ends behind the tip.
    if(p.passed)continue;p.passed=true;
    if(o.inv>0||o.fall?.phase==='ground')continue;
    const success=applyHit(p.owner,o,p.m,{proj:true,unblockable:!!(p.wave||p.merged),color:p.color});
    if(success&&p.sword)parts.push({swordBurst:true,x:o.x,y:clamp(y,feet-CHAR_PX,feet-18),dir:Math.sign(p.vx),
      size:p.merged?232:p.pierce?167:122,color:p.color,t:16,max:16});
    if(!p.pierce)p.life=0;
  }
  projs=projs.filter(p=>p.life>0&&p.x>0&&p.x<STAGE_W&&p.y>-AIR_CEILING-CHAR_PX&&p.y<GROUND+25).concat(joined);
}

/* ---------------- 每帧逻辑 ---------------- */
function aerialPose(f,id,state){
  const clip=actionClip(f,id);
  if(f.clip!==clip||f.state!==state)setClip(f,clip,state);
  f.airPose=id;
}
function takeOff(f){
  if(f.qi<TAKEOFF_COST || f.flying)return false;
  f.qi-=TAKEOFF_COST;f.flying=true;f.ascent=24;f.vy=f.vx=0;
  aerialPose(f,'fly_up','flyUp');return true;
}
function startChase(f){
  const o=opp(f);
  if(!f.chaseTicks||!o.fall||o.y<=0)return false;
  f.chaseTicks=0;f.act=null;f.buffer=null;f.flying=true;f.vx=f.vy=0;
  f.chase={age:0,x:f.x,y:f.y};f.inv=12;f.ascent=0;
  aerialPose(f,'air_dash','chase');return true;
}
function advanceChase(f){
  const c=f.chase,o=opp(f),t=ease(++c.age/14);
  const x=clamp(o.x-f.face*126,120,STAGE_W-120);
  f.x=c.x+(x-c.x)*t;f.y=clamp(c.y+(o.y-c.y)*t,0,AIR_CEILING);
  if(c.age%3===0)ghosts.push({f,x:f.x,y:f.y,clip:f.clip,t:f.t,face:f.face,life:14});
  if(c.age>=14){f.chase=null;f.pursuit=58;aerialPose(f,'hover','hover');}
}
function executeCommand(f,c){
  const {button,dir}=c,air=f.y>0||f.flying;
  if(button==='qi'){
    if(c.kind==='release'){const short=(c.heldMs??0)<220;f.charging=false;f.chargeTime=0;return short&&startMove(f,'qiShot',c);}
    f.charging=true;f.chargeTime=0;return true;
  }
  if(c.kind==='release')return false;
  if(button==='jump'){
    if(startChase(f))return true;
    if((dir==='up'||c.doubleJump)&&takeOff(f))return true;
    if(!air&&f.state!=='jumpPrep'){
      const k=keysFor(f);f.jumpDrift=((k.right?1:0)-(k.left?1:0))*f.d.walk*1.1;
      f.airPose=null;setClip(f,'jump','jumpPrep');return true;
    }
    return false;
  }
  let move;
  if(button==='ult'||button==='dash')move=button;
  if(button==='punch'){
    if(air&&dir==='down')move='dive';
    else if(c.strong&&dir==='forward')move=PUNCH_MOVES[f.id].strong;
    else if(PUNCH_MOVES[f.id][dir])move=PUNCH_MOVES[f.id][dir];
    else if(air)move=f.id==='duanyu'?'zhongchong':'airPunch';
    else move='light'+(f.chainTicks&&f.chain<3?f.chain+1:1);
  }
  if(button==='kick')move=KICK_MOVES[dir]||(air?'airKick':'kick');
  if(!move||!startMove(f,move,c))return false;
  f.chain=/^light[123]$/.test(move)?Number(move.at(-1)):0;f.chainTicks=f.chain?50:0;
  return true;
}
function physics(f,o){
  const k=keysFor(f),grounded=f.y<=0;
  if(f.chase){advanceChase(f);return;}
  if(f.flying){
    f.qi=Math.max(0,f.qi-HOVER_DRAIN);
    if(f.qi===0){f.flying=false;f.ascent=0;f.vy=-1;f.airPose=null;}
  }
  if(f.pullTo!=null){
    const dx=f.pullTo-f.x;
    if(f.stun<=0||Math.abs(dx)<4){f.pullTo=null;f.vx=0;}else f.vx=clamp(dx*.25,-48,48);
  }
  if(f.flying){
    if(f.ascent>0){f.y+=7+14*Math.sin(Math.PI*(24-f.ascent)/24);f.ascent--;}
    else if(!f.act&&!f.stun){
      const dx=Number(k.axisX??((k.right?1:0)-(k.left?1:0))),dy=Number(k.axisY??((k.down?1:0)-(k.up?1:0)));
      const norm=Math.max(1,Math.hypot(dx,dy));f.x+=dx/norm*8.8;f.y-=dy/norm*9.8;
      if(f.y<=0&&dy>0){f.flying=false;f.vx=f.vy=0;f.airPose=null;setClip(f,'jump','land');}
    }
    if(f.pursuit>0 && o.fall?.phase==='air' && !f.act?.m.dive){
      f.pursuit--;f.y+=(o.y-f.y)*.38;
    }
  }else if(!grounded||f.vy>0){
    f.vy=Math.max(-28,f.vy-.85);f.y+=f.vy;
    if(f.y<=0){f.y=0;f.vy=0;if(!f.act && f.state==='jump')setClip(f,'jump','land');}
  }
  f.x+=f.vx;f.vx*=f.flying?.80:grounded?.75:.985;
  if(Math.abs(f.y-o.y)<118&&Math.abs(f.x-o.x)<70)f.x+=(70-Math.abs(f.x-o.x))*.48*(f.x===o.x?(f.side?1:-1):Math.sign(f.x-o.x));
  f.x=clamp(f.x,120,STAGE_W-120);f.y=clamp(f.y,0,AIR_CEILING);
}
function spawnWave(f,m,both=false,alreadyHit=false){
  for(const dir of both?[-1,1]:[f.face])
    projs.push({owner:f,wave:true,x:f.x+dir*32,y:GROUND-20,vx:dir*21,vy:0,w:80,h:24,
      life:both?14:105,age:0,delay:0,color:'#ffd477',passed:alreadyHit,m:{...m,knock:true}});
  groundFX(f.x,20);
}
function advanceAction(f,dt){
  const a=f.act,m=a.m,o=opp(f);
  if(a.dashLeft>0&&(!m.dragon||f.t>=200)){
    const speed=a.key==='dash'?(f.id==='duanyu'?85:37):16;
    const d=Math.min(a.dashLeft,speed);f.x=clamp(f.x+d*(a.unitX??a.dir),120,STAGE_W-120);
    f.y=clamp(f.y+d*(a.unitY||0),0,AIR_CEILING);a.dashLeft-=d;
    if(m.ghosts)ghosts.push({f,x:f.x,y:f.y,clip:f.clip,t:f.t,face:f.face,life:14});
  }
  if(m.dive && f.t>=a.impactAt && !a.fired){
    f.flying=false;f.vy=-31;const delta=o.x-f.x;
    f.x+=clamp(delta-f.face*113,-17,17);
    if(!a.smashed&&Math.abs(delta)<195&&Math.abs(f.y-o.y)<180){
      a.smashed=applyHit(f,o,{dmg:m.dmg,kb:1,slam:true,knock:true},{unblockable:true});
    }
    if(f.y>0){f.t=Math.min(f.t,a.impactAt+90);return;}
    a.fired=true;spawnWave(f,m,true,a.smashed);game.shake=12;
  }
  if(!a.fired&&f.t>=a.impactAt&&!game.cutin){
    a.fired=true;
    if(m.dragon)launchDragon(f,m);
    else if(m.proj)fireProj(f,m);
    else if(m.six)fireSixSwords(f,m);
    else if(m.wave)spawnWave(f,m);
    else if(m.orb){const h={x:f.x+f.face*95,y:GROUND-f.y-CHAR_PX*.64};projs.push({owner:f,orb:true,x:h.x,y:h.y,vx:f.face*18,vy:0,age:0,delay:0,life:78,w:33,h:20,color:f.d.color,m:{dmg:m.dmg,kb:4,stun:17}});}
    else if(m.reach)meleeCheck(f,m);
  }
  if(f.t<a.len)return;
  f.act=null;f.airPose=null;
  if(f.flying)aerialPose(f,'hover','hover');else setClip(f,f.y>0?'jump':'idle',f.y>0?'jump':'idle');
  if(f.buffer){const c=f.buffer;f.buffer=null;executeCommand(f,c);}
}
function updateFighter(f,dt){
  const o=opp(f),k=keysFor(f);
  for(const c of Object.keys(f.cd))if(f.cd[c]>0)f.cd[c]--;
  for(const key of ['inv','white','comboTimer','chainTicks','chaseTicks'])if(f[key]>0)f[key]--;
  f.t+=dt;
  const commands=f.cpu?(f.ai.commands||[]):readCombatCommands(f);
  if(f.fall){tickFall(f);return;}
  if(f.state==='ko'||game.mode!=='fight')return;
  if(!f.act&&!f.chase&&f.stun<=0)f.face=o.x>=f.x?1:-1;
  physics(f,o);
  if(f.stun>0){if(--f.stun===0)setClip(f,'idle','idle');return;}
  for(const c of commands){
    if(c.kind==='release'&&c.button==='qi'){f.charging=false;f.chargeTime=0;}
    if(c.button==='jump'&&c.kind!=='release'&&f.chaseTicks&&startChase(f))continue;
    if(f.chase){if(f.chase.age>=7)f.buffer=c;continue;}
    if(f.act){
      // Resolve direction at press time, but choose the combo stage on execution.
      if(f.t>=f.act.len*.5 && !(c.button==='qi'&&c.kind==='press'))f.buffer=c;
    }else executeCommand(f,c);
  }
  if(f.chase)return;
  if(!f.act&&f.buffer){const c=f.buffer;f.buffer=null;executeCommand(f,c);}
  if(f.act){advanceAction(f,dt);return;}
  if(f.state==='jumpPrep'){
    if(f.t>=90){f.vy=f.d.jump;f.vx=f.jumpDrift;setClip(f,'jump','jump');}return;
  }
  if(f.charging&&k.qi){
    f.chargeTime+=dt;
    if(f.chargeTime>=220){f.qi=Math.min(300,f.qi+.85);if(Math.floor(f.t/16)%5===0)parts.push({x:f.x+rnd(-48,48),y:GROUND-f.y-rnd(14,90),vx:0,vy:-3,t:15,c:f.d.color,w:2,line:true});}
  }
  if(f.flying){if(f.ascent>0)aerialPose(f,'fly_up','flyUp');else aerialPose(f,'hover','hover');return;}
  if(f.y>0){if(f.state!=='jump')setClip(f,'jump','jump');return;}
  if(f.state==='land'&&f.t<110)return;
  f.airPose=null;
  const mv=(k.right?1:0)-(k.left?1:0);
  if(mv){f.x=clamp(f.x+mv*f.d.walk*(mv===f.face?1:.75),120,STAGE_W-120);
    if(f.state!=='walk')setClip(f,spr(f,'walk')?'walk':'idle','walk');
  }else if(f.state!=='idle')setClip(f,'idle','idle');
}

/* ---------------- 电脑 AI ---------------- */
function updateAI(f){
  const a=f.ai,o=opp(f);a.commands=[];
  if(--a.t>0)return;
  a.t=[19,13,8][game.diff]+Math.floor(Math.random()*7);
  const k=a.keys={},dist=Math.abs(o.x-f.x),dy=o.y-f.y;
  const forward=o.x>f.x?'right':'left',back=forward==='right'?'left':'right';
  const press=(button,dir='neutral')=>a.commands.push({button,dir,kind:'press'});
  if(f.chaseTicks&&o.fall&&o.y>0){press('jump');return;}
  if((dy>145||o.flying&&!f.flying)&&!f.flying&&f.qi>=TAKEOFF_COST){press('jump','up');return;}
  if(f.flying){
    if(dy>55)k.up=true;else if(dy< -55)k.down=true;
    if(dist>175)k[forward]=true;
    if(dist>360&&Math.random()<.38)press('dash','forward');
    else if(dist<205&&Math.abs(dy)<160)press(Math.random()<.55?'punch':'kick');
    else if(f.id==='duanyu'&&dist<700)press('punch','forward');
    return;
  }
  if(f.qi>=300&&dist<760&&Math.random()<.48){press('ult');return;}
  if(o.act&&dist<215&&Math.random()<.33){if(Math.random()<.4)press('dash','back');else k[back]=true;return;}
  if(dist>200){k[forward]=true;if(dist<780&&Math.random()<.33)press('punch',dy>130?'up':'forward');return;}
  const choice=Math.random();
  if(choice<.23)press('kick','up');
  else if(choice<.44)press('kick');
  else{press('punch');a.chain=2;}
}
function aiCombo(f){
  const a=f.ai;
  if(a.chain>0&&f.act&&/^light[12]$/.test(f.act.key)&&f.t>=f.act.len*.54&&!f.buffer){
    a.commands.push({button:'punch',dir:'neutral',kind:'press'});a.chain--;
  }
}

/* ---------------- 回合流程 ---------------- */
function ko(att, def) {
  if(!def.fall)beginFall(def,att,{knock:true,launch:12});
  def.state='ko';def.hp=0;
  def.charging=false;def.act=null;game.slow = 70; game.msg = { t: 150, text: 'K.O.', big: true };
  att.act = null;
  game.mode = 'ko'; game.winner = att; game.koTicks = 144;
}
function endRound(winner) {
  game.wins[winner.side]++;
  setClip(winner, 'win', 'win');
  if (game.wins[winner.side] >= 2) { game.mode = 'over'; game.msg = { t: 99999, text: winner.d.name + ' 胜', big: true, sub: '点击 / 按回车 再来一局' }; return; }
  roundDelay={mode:'ko',frames:96,run(){game.round++;startRound();}};
}
function startRound() {
  resetControls();
  const ids = F.map(f => f.id); const cpu = F.map(f => f.cpu);
  F = [makeFighter(ids[0], 0, cpu[0]), makeFighter(ids[1], 1, cpu[1])];
  projs = []; parts = []; texts = []; ghosts = []; dragons = []; fiveDragons=[];game.koTicks = 0;
  game.timer = 99 * 60; game.mode = 'intro'; game.msg = { t: 90, text: '第 ' + game.round + ' 回合', big: true };
  roundDelay={mode:'intro',frames:90,run(){game.mode='fight';game.msg={t:50,text:'开 战',big:true};}};
}
function startMatch(pickId) {
  const other = pickId === 'qiaofeng' ? 'duanyu' : 'qiaofeng';
  F = [makeFighter(pickId, 0, false), makeFighter(other, 1, true)];
  game.round = 1; game.wins = [0, 0]; startRound();
  if (previewSixSwords && pickId==='duanyu') {
    F[0].qi=300;
    previewSixSwords=false;
  }
  controls?.onMatch(isTouch);
}

/* ---------------- 主循环 ---------------- */
let acc = 0, last = performance.now(),roundDelay=null;
// This measures visible animation frames, independently of the 60 Hz simulation.
function makeFrameMeter() {
  if (!/(?:^|[?&])fps=1(?:&|$)/.test(location.search)) return null;
  const label = document.getElementById('frame-meter');
  const seconds = [];
  let since = null, count = 0;
  return function sample(now, active) {
    label.hidden = !active;
    if (!active) {
      since = null; count = 0; seconds.length = 0;
      return;
    }
    if (since === null) {
      since = now;
      label.textContent = '帧率采样中';
      return;
    }
    count++;
    const span = now - since;
    if (span < 1000) return;
    seconds.push({count, span});
    if (seconds.length > 10) seconds.shift();
    const ms = seconds.reduce((n, s) => n + s.span, 0);
    const frames = seconds.reduce((n, s) => n + s.count, 0);
    const lowest = Math.min(...seconds.map(s => 1000 * s.count / s.span));
    label.textContent = (ms / 1000).toFixed(0) + '秒均值 ' + (1000 * frames / ms).toFixed(0) +
      ' FPS · 最低秒均 ' + lowest.toFixed(0);
    since = now; count = 0;
  };
}
const measureFrame = makeFrameMeter();
function tick(now) {
  controls?.sync(game.mode,isTouch);
  if (measureFrame) measureFrame(now, game.mode === 'fight' && !isGamePaused() && !document.hidden && !game.cutin?.video);
  if(isGamePaused()){last=now;acc=0;requestAnimationFrame(tick);return;}
  let dt = Math.min(100, now - last); last = now; acc += dt;
  while (acc >= 1000 / 60) { acc -= 1000 / 60; step(); }
  draw(); requestAnimationFrame(tick);
}
function step() {
  if(isGamePaused())return;
  if(roundDelay){
    if(roundDelay.mode!==game.mode)roundDelay=null;
    else if(--roundDelay.frames<=0){const next=roundDelay;roundDelay=null;next.run();}
  }
  if (game.koTicks > 0 && --game.koTicks === 0) endRound(game.winner);
  if (game.mode === 'select') {
    if (pressed.left || pressed.right) game.pick ^= 1;
    if (pressed.start || pressed.light) startMatch(['qiaofeng', 'duanyu'][game.pick]);
    for (const k in pressed) delete pressed[k]; return;
  }
  if (game.mode === 'over') { if (pressed.start) { game.mode = 'select'; } for (const k in pressed) delete pressed[k]; return; }
  if (game.cutin) { advanceCutin(game.cutin); for (const k in pressed) delete pressed[k]; return; }
  if (game.hitstop > 0) { game.hitstop--; for (const k in pressed) delete pressed[k]; return; }
  let dt = 1000 / 60; if (game.slow > 0) { game.slow--; dt *= 0.3; }
  for (const f of F) if (f.cpu && game.mode === 'fight') { updateAI(f); aiCombo(f); }
  for (const f of F) updateFighter(f, dt);
  updateDragons();updateFive();
  for (const f of F) if (f.cpu) f.ai.commands=[];
  for (const k in pressed) delete pressed[k];
  if (game.mode === 'fight' && --game.timer <= 0) { const w = F[0].hp >= F[1].hp ? F[0] : F[1]; game.mode = 'ko'; ko(w, opp(w)); }
  stepProjectiles();
  for (const p of parts) { if (p.delay > 0) { p.delay--; continue; } p.t--; if (p.line) { p.x += p.vx; p.y += p.vy; p.vx *= 0.9; p.vy *= 0.9; } if (p.ring) p.r += p.grow; }
  parts = parts.filter(p => p.t > 0); texts.forEach(t => { t.t--; t.y -= t.big ? 0.3 : 1; }); texts = texts.filter(t => t.t > 0);
  ghosts.forEach(g => g.life--); ghosts = ghosts.filter(g => g.life > 0);
  if (game.msg && --game.msg.t <= 0) game.msg = null;
  if (game.shake > 0) game.shake *= 0.85; if (game.shake < 0.5) game.shake = 0; if (game.flash > 0) game.flash--;
  updateFightCamera();
}

/* ---------------- 绘制 ---------------- */
const view = {s:1, ox:0, oy:0};
const worldView = {width:VW, height:VH, scale:1, portrait:false};
function alignAirPose(f) {
  const sprite=SPR[f.id]?.[f.clip], centres=sprite?.centres;
  const centre=centres?.[poseIndex(f,sprite,f.t)];
  if (!centre) { f.visualPose=null; return; }
  const phase=['flyUp','hover','chase'].includes(f.state)?f.state:f.airPose==='air_dash'?'airDash':'';
  const cx=centre.x*f.face,cy=centre.y;
  let pose=f.visualPose;
  if (!pose || pose.clip!==f.clip || pose.phase!==phase || f.t<pose.start) {
    const match=pose && (phase || pose.phase) && pose.face===f.face;
    pose=f.visualPose={clip:f.clip,phase,face:f.face,start:f.t,
      fromX:match?clamp(pose.cx-cx,-39,39):0,fromY:match?clamp(pose.cy-cy,-74,74):0};
  }
  const weight=1-ease((f.t-pose.start)/145);
  pose.x=pose.fromX*weight; pose.y=pose.fromY*weight;
  pose.cx=cx+pose.x; pose.cy=cy+pose.y; pose.face=f.face;
}
function frameBounds(f) {
  const sprite = SPR[f.id]?.[f.clip] || SPR[f.id]?.idle || SPR[f.id]?.stance;
  const k = sprite ? CHAR_PX / sprite.charH : 1;
  const left = sprite ? -sprite.anchor[0] * k : -CHAR_PX * .36;
  const right = sprite ? (sprite.fw - sprite.anchor[0]) * k : CHAR_PX * .36;
  const above = sprite ? sprite.anchor[1] * k : CHAR_PX * 1.12;
  const below = sprite ? (sprite.fh - sprite.anchor[1]) * k : 2;
  const foot = GROUND - f.y + (f.visualPose?.y || 0), x=f.x+(f.visualPose?.x || 0);
  return {who:f, footX:f.x, lift:f.y, l:x + (f.face>0?left:-right),
    r:x + (f.face>0?right:-left), t:foot-above, b:foot+below};
}
function updateFightCamera() {
  if (F.length !== 2) return;
  alignAirPose(F[0]); alignAirPose(F[1]);
  WuxiaSky.fit(camera,worldView,frameBounds(F[0]),frameBounds(F[1]));
}
function resize() {
  const dpr = Math.min(devicePixelRatio || 1, 1.5);
  cv.width = Math.round(innerWidth*dpr); cv.height = Math.round(innerHeight*dpr);
  view.s = Math.min(innerWidth/VW, innerHeight/VH); view.dpr = dpr;
  view.ox = (innerWidth - VW*view.s)/2; view.oy = (innerHeight - VH*view.s)/2;
  worldView.portrait = innerHeight > innerWidth;
  worldView.scale = worldView.portrait ? innerWidth/780 : view.s;
  worldView.width = innerWidth/worldView.scale; worldView.height = innerHeight/worldView.scale;
  updateFightCamera();
}
addEventListener('resize', resize); resize();
const W2S = x => WuxiaSky.project(x,camera.fx,camera.zoom);
const Y2S = y => WuxiaSky.project(y,camera.fy,camera.zoom);
function poseIndex(f, s, t) {
  if (s.id === 'fall' && f.fall) return clamp(Math.round(f.fall.frame),0,s.frames-1);
  let i = Math.floor(t / 1000 * s.fps); i = s.loop ? i % s.frames : Math.min(i, s.frames - 1);
  if (f.act?.pose === s.id && s.impact != null) {
    const release = f.act.impactAt, impact = s.impact;
    i = t < release ? Math.floor(impact*t/Math.max(1,release)) :
      impact + Math.floor((s.frames-1-impact)*clamp((t-release)/Math.max(1,f.act.len-release),0,1));
  }
  if (s.id==='walk' && f.id==='duanyu' && f.state==='walk') {
    const k=keysFor(f);
    if (f.face>0 ? k.left : k.right) i=s.frames-1-i;
  }
  if (s.id === 'jump' && s.phases) {
    const [lift, apex, land] = s.phases;
    // Fallbacks sample the airborne section of the approved jump footage.
    // Its final frame plants both feet and belongs to recovery on the ground.
    if (f.state === 'flyUp') i = Math.round(apex * ease(t/400));
    if (f.state === 'hover') i = Math.round(apex + 2*Math.sin(t*Math.PI/460));
    if (f.state === 'chase' || f.airPose === 'air_dash') i = Math.round(apex-3+2*ease(t/165));
    if (f.state === 'jumpPrep') i = Math.round(lift * clamp(t / 100, 0, 1));
    if (f.state === 'jump') {
      const q = clamp((f.d.jump - f.vy) / f.d.jump, 0, 2);
      i = Math.round(q < 1 ? lift + (apex - lift) * q : apex + (land - apex) * (q - 1));
    }
    if (f.state === 'land') i = Math.round(land + (s.frames - 1 - land) * clamp(t / 145, 0, 1));
  }
  if (s.id === 'hit' && f.reactionTicks) {
    const end = f.state === 'ko' ? Math.round(s.frames * 0.52) : s.frames - 1;
    i = Math.min(end, Math.floor(1 + (s.frames - 2) * clamp(1 - f.stun / f.reactionTicks, 0, 1)));
  }
  return i;
}
function drawSprite(f, clip, t, x, y, face, alpha, white, shadow = false) {
  // 站姿只负责显示，让未制作的招式继续使用原有的命中和收招时间。
  const s = spr(f, clip) || (clip === 'knockdown' && spr(f, 'hit')) || SPR[f.id].idle || SPR[f.id].stance;
  const current = !shadow && x===f.x && y===f.y ? f.visualPose : null;
  const sx = W2S(x+(current?.x || 0)), sy = Y2S(GROUND - y+(current?.y || 0));
  if (!s && shadow) return;
  if (!s) { // 占位剪影
    ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = white ? '#fff' : f.d.color; const h = CHAR_PX * camera.zoom;
    ctx.fillRect(sx - h * 0.15, sy - h, h * 0.3, h); ctx.beginPath(); ctx.arc(sx, sy - h * 1.05, h * 0.09, 0, 7); ctx.fill();
    ctx.fillStyle = '#000'; ctx.font = '20px serif'; ctx.textAlign = 'center'; ctx.fillText(f.d.name + '·' + clip, sx, sy - h - 40); ctx.restore(); return;
  }
  const i = poseIndex(f, s, t);
  const k = CHAR_PX / s.charH * camera.zoom;
  const cx = (i % s.cols) * s.fw, cy = Math.floor(i / s.cols) * s.fh;
  if (shadow) {
    const lift = clamp(y / 470, 0, 1), ground = Y2S(GROUND);
    if (lift >= 1 || ground > worldView.height + 15) return;
    ctx.save(); ctx.translate(sx - y * 0.14 * camera.zoom, ground + (3 + y * 0.095) * camera.zoom);
    ctx.transform(face * k * (1 - 0.54 * lift), 0, 0.52 * k, -0.135 * k, 0, 0);
    const rx = s.shadow.width / s.img.width, ry = s.shadow.height / s.img.height;
    ctx.globalAlpha = 0.67 * (1 - lift) ** 1.45;
    ctx.drawImage(s.shadow, cx * rx, cy * ry, s.fw * rx, s.fh * ry, -s.anchor[0], -s.anchor[1], s.fw, s.fh);
    ctx.restore();
    ctx.save(); ctx.translate(sx, ground + 4 * camera.zoom); ctx.scale(1, 0.17);
    const radius = (88 - 56 * lift) * camera.zoom;
    const contact = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
    contact.addColorStop(0, 'rgba(20,12,14,' + (0.58 * (1-lift) ** 1.7) + ')');
    contact.addColorStop(1, 'rgba(20,12,14,0)'); ctx.fillStyle = contact;
    ctx.fillRect(-radius, -radius, 2 * radius, 2 * radius); ctx.restore(); return;
  }
  ctx.save(); ctx.globalAlpha = alpha; ctx.translate(sx, sy); ctx.scale(face * k, k);
  if (s.rim && alpha > .85) {
    const rx=s.rim.width/s.img.width, ry=s.rim.height/s.img.height;
    ctx.globalAlpha=alpha*.49;
    ctx.drawImage(s.rim,cx*rx,cy*ry,s.fw*rx,s.fh*ry,-s.anchor[0]+face*1.7*camera.zoom/k,
      -s.anchor[1]-1.1*camera.zoom/k,s.fw,s.fh);
    ctx.globalAlpha=alpha;
  }
  ctx.drawImage(s.img, cx, cy, s.fw, s.fh, -s.anchor[0], -s.anchor[1], s.fw, s.fh);
  if (white) { ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = 0.32; ctx.drawImage(s.img, cx, cy, s.fw, s.fh, -s.anchor[0], -s.anchor[1], s.fw, s.fh); }
  ctx.restore();
}
function drawFighter(f) {
  drawSprite(f, f.clip, f.t, f.x, f.y, f.face, 1, f.white > 0);
  if (DEBUG && f.act && f.act.m.reach) { ctx.strokeStyle = 'red'; ctx.strokeRect(W2S(f.x), Y2S(GROUND - f.y) - 200, f.act.m.reach * f.face * camera.zoom, 150); }
}

function flightAlpha(d) {
  return d.fadeAt === null ? 1 : 1 - ease((d.age - d.fadeAt) / 15);
}
function drawFlightFrame(img, frame, palm, tether) {
  const srcX=frame%4*640, srcY=Math.floor(frame%12/4)*320;
  const rig=flightRig[frame];
  if (!rig || !tether) {
    ctx.drawImage(img,srcX,srcY,640,320,-600,-154,640,320); return;
  }
  const [rootX,rootY,neckX]=rig, joint=Math.max(rootX+22,Math.round(neckX));
  const span=joint-rootX;
  const dx=Math.min(span*.86,palm.x-(rootX-600))*tether, dy=(palm.y-(rootY-154))*tether;
  // Map tail sections continuously from wrist to nape; the face stays rigid.
  const bend=x=>clamp((joint-x)/span,0,1);
  for (let x=0;x<joint;) {
    const end=Math.min(joint,x+32), a=bend(x), b=bend(end);
    const ya=ease(a)*dy, yb=ease(b)*dy, stretch=1+(b-a)*dx/(end-x);
    ctx.save();
    ctx.translate(x-600+a*dx,ya-154);ctx.transform(stretch,(yb-ya)/(end-x),0,1,0,0);
    ctx.drawImage(img,srcX+x,srcY,end-x,320,0,0,end-x+.4,320);ctx.restore();
    x=end;
  }
  ctx.drawImage(img,srcX+joint,srcY,640-joint,320,joint-600,-154,640-joint,320);
}
function drawDragon(d, lane) {
  // The two afterimages have independent positions, scale and animation phases.
  const lag = lane > 0 ? 6 : lane < 0 ? 10 : 0, t = d.age - lag;
  if (t <= 0) return;
  const p = dragonPoint(d,t,lane), previous = dragonPoint(d,t-1,lane);
  const angle = Math.atan2(p.y-previous.y, Math.max(1, (p.x-previous.x)*d.dir));
  const depth = lane > 0 ? .65 : lane < 0 ? .48 : 1;
  const size = (.105 + .85*ease(t/18)) * depth * (d.move.beam ? 1.28 : d.move.grab ? .83 : 1);
  const fade = flightAlpha(d)*ease(t/6);
  const elapsedFrames = Math.floor(t*.9);
  const frame = elapsedFrames <= 47 ? elapsedFrames : 47 - Math.abs((elapsedFrames-32)%30-15);
  const texture = flightSheets[Math.floor(frame/12)];
  ctx.save();
  ctx.translate(W2S(p.x),Y2S(p.y)); ctx.scale(d.dir*camera.zoom,camera.zoom);
  const yaw=clamp(angle,-.66,.65);
  ctx.rotate(yaw); ctx.scale(size,size);
  ctx.globalAlpha=fade*(lane ? (lane>0 ? .54 : .34) : .97);
  if (texture) {
    const tether = ease((t-3)/6) * (1-ease((d.age-21)/16));
    const wrist = d.owner.act?.m === d.move ? palmAt(d.owner) : d.origin;
    const dx=(wrist.x-p.x)*d.dir, dy=wrist.y-p.y;
    const palm={x:(dx*Math.cos(yaw)+dy*Math.sin(yaw))/size,y:(dy*Math.cos(yaw)-dx*Math.sin(yaw))/size};
    drawFlightFrame(texture,frame,palm,tether);
  } else {
    const light=ctx.createRadialGradient(-16,0,0,-16,0,45);
    light.addColorStop(0,'#ffe9a5');light.addColorStop(1,'rgba(243,148,32,0)');
    ctx.fillStyle=light;ctx.fillRect(-61,-45,90,90);
  }
  ctx.restore();
}
function drawDragonLight(d) {
  const strength = flightAlpha(d) * ease(d.age/12);
  const radius = (140 + 50 * ease(d.age/22)) * camera.zoom;
  ctx.save(); ctx.globalCompositeOperation='screen';
  ctx.translate(W2S(d.x - d.dir*54), Y2S(GROUND) + 5); ctx.scale(1,.14);
  const g=ctx.createRadialGradient(0,0,0,0,0,radius);
  g.addColorStop(0,'rgba(255,170,58,' + (.31*strength) + ')');g.addColorStop(1,'rgba(255,155,55,0)');
  ctx.fillStyle=g;ctx.fillRect(-radius,-radius,2*radius,2*radius);ctx.restore();
}
function drawPalmCharge(f) {
  const a = f.act;
  if (!a?.m.dragon) return;
  const u = clamp(f.t / a.impactAt, 0, 1);
  const fade = 1 - ease((f.t - a.impactAt) / 180);
  if (fade <= 0) return;
  const palm = palmAt(f);
  ctx.save(); ctx.translate(W2S(palm.x),Y2S(palm.y)); ctx.scale(f.face * camera.zoom,camera.zoom);
  const radius = 17 + 31 * u;
  const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
  glow.addColorStop(0, 'rgba(255,253,196,0.92)'); glow.addColorStop(0.28, 'rgba(255,181,45,0.48)'); glow.addColorStop(1, 'rgba(251,127,26,0)');
  ctx.globalAlpha = fade * Math.min(1, u * 4); ctx.fillStyle = glow; ctx.fillRect(-radius, -radius, radius * 2, radius * 2);
  for (let i = 0; i < 11; i++) {
    const angle = 5.5 * u + i * 2.4;
    const r = (1 - u) * 53 + 8 + i % 3 * 5;
    const z = (1 + Math.sin(angle)) * 0.5;
    ctx.globalAlpha = fade * u * (0.28 + z * 0.72); ctx.fillStyle = z > 0.5 ? '#fff3b2' : '#e9953d';
    ctx.beginPath(); ctx.ellipse(Math.cos(angle) * r, Math.sin(angle) * r * 0.47, 1.8 + z * 2, 1 + z, angle, 0, 7); ctx.fill();
  }
  ctx.restore();
}
function volleyMix(a,b,t) {return a+(b-a)*t;}
function volleyAlpha(d) {
  const age=d.age, duration=d.route.hit-d.route.delay;
  const ink=d.route.opacity ?? (.60+.30*Math.sin(age*.36-.55));
  return ink*ease((age+.6)/4)*(1-ease((age-duration)/dissolveTicks));
}

// Use the fighter roots for the horizontal camera projection and the same
// local scale as the filmed hand. Rotating the phone keeps both contacts pinned.
function flightCurve(d) {
  const z=camera.zoom,dir=d.cast.dir,target=flightTarget(d);
  const start={x:W2S(d.origin.root)/z+d.origin.offset,y:Y2S(d.origin.y)/z};
  const end={x:W2S(target.x)/z,y:Y2S(target.y)/z};
  const span=(end.x-start.x)*dir;
  const crest=Math.max((worldView.portrait?worldView.height*.125:65)/z,Math.min(start.y,end.y)-CHAR_PX*.72);
  const groundLane=Math.min((worldView.height*(worldView.portrait?.86:1)-42)/z,Math.max(start.y,end.y)+CHAR_PX*.51);
  const beyond=Math.max(18,Math.min(111,(dir>0 ? worldView.width/z-end.x : end.x)-34));
  const point=(fraction,y,extra=0)=>({x:start.x+dir*(span*fraction+extra),y});
  let entry,c1,c2,mid,pre,post;
  const at=(x,y)=>({x,y});
  const blend=(a,b,t)=>at(volleyMix(a.x,b.x,t),volleyMix(a.y,b.y,t));
  const bez=(a,b,c,e,t)=>blend(blend(blend(a,b,t),blend(b,c,t),t),blend(blend(b,c,t),blend(c,e,t),t),t);
  switch(d.route.name) {
    case 'upper':
      mid=point(.37,crest); pre=[point(.05,start.y-40),point(.17,crest),mid];
      entry=point(.76,volleyMix(crest,end.y,.36));
      post=[point(.51,crest),blend(entry,end,-.32),entry]; break;
    case 'low':
      mid=point(.53,groundLane); pre=[point(.13,start.y+25),point(.23,groundLane),mid];
      entry=point(.86,volleyMix(groundLane,end.y,.19));
      post=[point(.67,groundLane),blend(entry,end,-.10),entry]; break;
    case 'rear':
      mid=point(1,Math.max(65/z,Math.min(start.y,end.y)-145),beyond*.42);
      pre=[point(.35,start.y-48),point(.85,mid.y-47),mid];
      entry=point(1,end.y-26,beyond*.88);
      post=[point(1,mid.y+25,beyond*1.20),blend(entry,end,-.34),entry];break;
    case 'spiral':
      entry=point(.81,end.y-53);
      break;
    default:
      entry=blend(start,end,.70);
  }
  const incoming=t=>{
    if (t>=.7) return blend(entry,end,(t-.7)/.3);
    if (pre) {
      const turn=d.route.name==='rear'?.48:.39;
      if (t<turn) return bez(start,...pre,t/turn);
      return bez(mid,...post,(t-turn)/(.7-turn));
    }
    if (d.route.name==='spiral') {
      const s=t/.70, a=s*Math.PI*2;
      const p=blend(start,entry,s), envelope=Math.sin(Math.PI*s)**1.5;
      p.x+=dir*36*Math.sin(a)*envelope;
      p.y+=143*Math.cos(a-Math.PI*.92)*envelope;
      return p;
    }
    return blend(start,end,t);
  };
  const entryDx=end.x-entry.x,entryDy=end.y-entry.y,len=Math.hypot(entryDx,entryDy)||1;
  return t=>{
    if (t<=1) return incoming(clamp(t,0,1));
    const outgoing=ease((t-1)*(d.route.hit-d.route.delay)/dissolveTicks)*70;
    return at(end.x+entryDx/len*outgoing,end.y+entryDy/len*outgoing);
  };
}
function drawFiveDragon(d) {
  if (!d.origin) return;
  const age=d.age, duration=d.route.hit-d.route.delay, t=age/duration;
  const alpha=volleyAlpha(d);
  if (alpha<.002) return;
  const curve=flightCurve(d), nose=curve(t), before=curve(Math.max(0,t-.012)), after=curve(t+.012);
  const unit=(a,b)=>{const dx=b.x-a.x,dy=b.y-a.y,h=Math.hypot(dx,dy);return h>.0001?{x:dx/h,y:dy/h}:{x:d.cast.dir,y:0};};
  const forward=unit(before,after);
  const frame=clamp(6+Math.floor(age*.56),0,45), tex=flightSheets[Math.floor(frame/12)];
  if (!tex) return;
  const [rootX,,joint]=flightRig[frame] || [32,154,440];
  const headX=Math.round(joint),sx=frame%4*640,sy=Math.floor(frame%12/4)*320;
  // Walk backwards along the actual travelled curve. Sample the neck and tail
  // by arc length so their thickness is independent of flight speed.
  const samples=[{...nose,s:0}];
  for (let i=1;i<=48;i++) {
    const p=curve(Math.max(0,t-i/48)),prev=samples[samples.length-1];
    samples.push({...p,s:prev.s+Math.hypot(p.x-prev.x,p.y-prev.y)});
    if (i/48>=t) break;
  }
  const length=samples[samples.length-1].s;
  const size=.955*d.route.size*Math.min(1,(length+1)/Math.max(1,(600-headX)*.955*d.route.size+6));
  if (size<.012) return;
  const neck=(600-headX)*size, tail=(headX-rootX)*size;
  const available=Math.max(0,Math.min(tail,length-neck));
  let cursor=0;
  function spine(x) {
    const back=(headX-x)/Math.max(1,headX-rootX),s=neck+available*back;
    while(cursor+1<samples.length-1 && samples[cursor+1].s<s) cursor++;
    const a=samples[cursor],b=samples[Math.min(cursor+1,samples.length-1)];
    const p=clamp((s-a.s)/Math.max(.001,b.s-a.s),0,1);
    // Match the tangent of the rigid jaw at the nape, relaxing onto its wake.
    const bend=ease(back/.52);
    return {x:volleyMix(nose.x-forward.x*s,volleyMix(a.x,b.x,p),bend),y:volleyMix(nose.y-forward.y*s,volleyMix(a.y,b.y,p),bend)};
  }
  const dir=d.cast.dir; // preserve the filmed dragon's handedness when the fighters switch sides
  const ghost=d.route.name==='upper'||d.route.name==='rear';
  const base=(ctx,from,to,ux,uy,sw,sh)=>{
    if (sw<=0) return;
    const w=(to.x-from.x)/sw,h=(to.y-from.y)/sw;
    ctx.save();ctx.transform(w,h,-uy*dir*size,ux*dir*size,from.x,from.y);
    ctx.drawImage(tex,sx+sh,sy,sw,320,0,-154,sw+.45,320);ctx.restore();
  };
  ctx.save();ctx.scale(camera.zoom,camera.zoom);
  ctx.globalAlpha=alpha;
  const strips=[];
  let b=spine(headX);
  for (let x=headX;x>rootX;) {
    const next=Math.max(rootX,x-16),a=spine(next),axis=unit(a,b);
    strips.push([a,b,axis.x,axis.y,x-next,next]);
    b=a;x=next;
  }
  const jaw={x:nose.x-forward.x*neck,y:nose.y-forward.y*neck};
  if (ghost) {
    ctx.save();ctx.globalCompositeOperation='screen';ctx.globalAlpha=alpha*.22;
    ctx.translate(-forward.x*7,-forward.y*7);
    for (const strip of strips) base(ctx,...strip);
    ctx.restore();ctx.globalCompositeOperation='screen';
  }
  for (const strip of strips) base(ctx,...strip);
  const drawHead=()=>{
    ctx.save();ctx.transform(forward.x*size,forward.y*size,-forward.y*dir*size,forward.x*dir*size,jaw.x,jaw.y);
    ctx.drawImage(tex,sx+headX,sy,640-headX,320,0,-154,640-headX,320);ctx.restore();
  };
  drawHead();
  if (d.route.name==='main') {
    ctx.globalCompositeOperation='screen';ctx.globalAlpha=alpha*.34;
    drawHead();
  }
  ctx.restore();
  if (d.end) drawVolleyEmbers(d,curve(1),forward,age-duration);
}
function drawVolleyEmbers(d,hit,axis,age) {
  const t=clamp(age/dissolveTicks,0,1), z=camera.zoom;
  ctx.save();ctx.translate(hit.x*z,hit.y*z);ctx.scale(z,z);
  ctx.globalCompositeOperation='lighter';ctx.globalAlpha=1-ease(t);
  for(let i=0;i<14;i++){
    const a=i*2.4+d.route.hit,r=(12+i%5*5)*Math.sin(t*Math.PI/2);
    const along=t*(24+i%6*10);
    ctx.fillStyle=i%3?'#ffbf57':'#fff4cb';ctx.beginPath();
    ctx.arc(axis.x*along+Math.cos(a)*r,axis.y*along+Math.sin(a)*r,1.3+i%3*.7,0,Math.PI*2);ctx.fill();
  }
  ctx.restore();
}

function drawWave(p){
  ctx.save();ctx.translate(W2S(p.x),Y2S(GROUND));ctx.scale(Math.sign(p.vx)*camera.zoom,camera.zoom);
  for(let i=0;i<3;i++){
    ctx.strokeStyle=['#e88329','#ffc452','#fff2c5'][i];ctx.lineWidth=11-i*3;
    ctx.globalAlpha=.36+i*.23;ctx.beginPath();ctx.moveTo(-132,0);
    ctx.quadraticCurveTo(-56,-12-i*2,11,-76+i*7);ctx.quadraticCurveTo(2,-27,23,0);ctx.stroke();
  }
  ctx.restore();
}
function drawFX() {
  for (const d of fiveDragons) drawFiveDragon(d);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (const g of ghosts) drawSprite(g.f, g.clip, g.t, g.x, g.y, g.face, g.life / 14 * 0.5, false);
  for (const f of F) { drawPalmCharge(f);drawSwordCharge(f); }
  for (const p of projs) { if (p.delay > 0) continue; if(p.wave){drawWave(p);continue;} if (p.sword && drawSword(p)) continue; const x = W2S(p.x), y = Y2S(p.y) ;
    const ang = Math.atan2(p.vy, p.vx); ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
    for (let i = 3; i >= 0; i--) { ctx.globalAlpha = 0.25 + (3 - i) * 0.2; ctx.fillStyle = i ? p.color : '#fff';
      const w = p.w * (1 + i * 0.35) * camera.zoom, h = p.h * (1 + i * 0.6) * camera.zoom; ctx.beginPath(); ctx.ellipse(-w * 0.3, 0, w, h / 2, 0, 0, 7); ctx.fill(); }
    ctx.restore(); }
  for (const p of parts) {
    if (p.swordBurst) {
      drawSwordAccent(8+Math.min(15,p.max-p.t),p.x,p.y,p.size,p.dir,p.color);
      continue;
    }
    const a = p.t / (p.max || 20);
    if (p.glint) {
      const strength = p.t/11, radius = (23 + 23*(1-strength))*camera.zoom;
      ctx.save(); ctx.translate(W2S(p.x),Y2S(p.y)); ctx.scale(1.32,.67);
      const g=ctx.createRadialGradient(0,0,0,0,0,radius);
      g.addColorStop(0,'rgba(255,248,195,'+(.84*strength)+')');
      g.addColorStop(.38,'rgba(255,177,61,'+(.48*strength)+')');g.addColorStop(1,'rgba(255,127,35,0)');
      ctx.globalAlpha=1;ctx.fillStyle=g;ctx.fillRect(-radius,-radius,radius*2,radius*2);ctx.restore();
    }
    if (p.line) { ctx.strokeStyle = p.c; ctx.globalAlpha = Math.min(1, p.t / 10); ctx.lineWidth = p.w; ctx.beginPath(); ctx.moveTo(W2S(p.x), Y2S(p.y)); ctx.lineTo(W2S(p.x - p.vx * 3), Y2S(p.y - p.vy * 3)); ctx.stroke(); }
    if (p.ring) { ctx.strokeStyle = p.c; ctx.globalAlpha = p.t / 12; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(W2S(p.x), Y2S(p.y), p.r * camera.zoom, 0, 7); ctx.stroke(); }
    if (p.beam) { const x = W2S(p.x), y = Y2S(p.y), len = 2600 * p.dir, e = Math.sin(Math.min(1, (p.max - p.t) / 6) * Math.PI / 2) * a;
      const rows = p.six ? [-50, -30, -10, 10, 30, 50] : [0];
      for (const r of rows) for (let i = 3; i >= 0; i--) { ctx.globalAlpha = (0.2 + (3 - i) * 0.22) * e; ctx.fillStyle = i ? p.c : '#fff';
        const h = (p.six ? 16 : 90) * (1 + i * 0.5) * camera.zoom; ctx.fillRect(Math.min(x, x + len), y + r * camera.zoom - h / 2, Math.abs(len), h); }
      if (!p.six) { ctx.globalAlpha = e; ctx.fillStyle = p.c; ctx.font = `bold ${120 * camera.zoom}px serif`; ctx.textAlign = 'center'; ctx.fillText('龍', x + p.dir * 160, y + 40); } }

  }
  ctx.restore();
}
function drawHUD() {
  const portrait = worldView.portrait, hudWidth = portrait ? worldView.width : VW;
  for (const f of F) {
    const L = f.side === 0, x = L ? 30 : hudWidth - 30, w = portrait ? hudWidth*.37 : 500;
    const hpw = w * f.hp / f.d.hp;
    ctx.fillStyle = '#1a1210'; ctx.fillRect(L ? x : x - w, 24, w, 26);
    const g = ctx.createLinearGradient(0, 24, 0, 50); g.addColorStop(0, '#ffde7a'); g.addColorStop(1, '#d8401c');
    ctx.fillStyle = g; ctx.fillRect(L ? x + (w - hpw) : x - w, 24, hpw, 26);
    ctx.strokeStyle = '#e8c98a'; ctx.lineWidth = 2; ctx.strokeRect(L ? x : x - w, 24, w, 26);
    const reaction = f.clip === 'hit' || f.clip === 'knockdown';
    const sprite = spr(f, reaction ? 'hit' : 'jump');
    const portraitX = L ? x + 33 : x - 33, portraitY = 88;
    let nameOffset = 0;
    if (sprite?.portrait) {
      const active = reaction || f.clip === 'jump';
      const frame = active ? poseIndex(f, sprite, f.t) : (f.act ? sprite.phases[1] : 0);
      ctx.save(); ctx.beginPath(); ctx.arc(portraitX, portraitY, 33, 0, Math.PI * 2); ctx.clip();
      ctx.fillStyle = '#49372d'; ctx.fillRect(portraitX-33, portraitY-33, 66, 66);
      ctx.translate(portraitX, portraitY); ctx.scale(L ? 1 : -1, 1);
      ctx.drawImage(sprite.portrait, frame % 8 * 128, Math.floor(frame / 8) * 128, 128, 128, -33, -33, 66, 66);
      ctx.restore(); ctx.lineWidth = 2; ctx.strokeStyle = '#d5b272';
      ctx.beginPath(); ctx.arc(portraitX, portraitY, 33, 0, Math.PI * 2); ctx.stroke(); nameOffset = 78;
    }
    ctx.fillStyle = '#fff'; ctx.font = 'bold 26px serif'; ctx.textAlign = L ? 'left' : 'right';
    ctx.fillText(f.d.name, x + (L ? nameOffset : -nameOffset), 83);
    const segment = portrait ? 54 : 71, qiY = 95;
    for (let i=0;i<3;i++) {
      const offset=82+i*(segment+4), bx=L ? x+offset : x-offset-segment;
      const fill=clamp(f.qi/100-i,0,1);
      ctx.fillStyle='#211b1f'; ctx.fillRect(bx,qiY,segment,11);
      ctx.fillStyle=fill>=1 ? f.d.color : '#ae9572'; ctx.fillRect(bx,qiY,segment*fill,11);
    }
    for (let i = 0; i < 2; i++) { ctx.fillStyle = game.wins[f.side] > i ? '#ffd45a' : '#333'; ctx.beginPath(); ctx.arc(L ? x + w - 20 - i * 22 : x - w + 20 + i * 22, 66, 7, 0, 7); ctx.fill(); }
  }
  ctx.fillStyle = '#fff'; ctx.font = 'bold 44px serif'; ctx.textAlign = 'center'; ctx.fillText(Math.ceil(game.timer / 60), hudWidth / 2, 56);
  if (!isTouch) { ctx.globalAlpha = 0.72; ctx.font = '16px sans-serif'; ctx.fillText('WASD 方向　J 拳　K 腿　L 气　空格 跳　U 闪　I 绝　Esc 暂停 / 出招表', hudWidth / 2, portrait ? worldView.height-98 : VH-10); ctx.globalAlpha = 1; }
}
function drawMsg() {
  for (const t of texts) { ctx.globalAlpha = Math.min(1, t.t / 15); ctx.fillStyle = t.c; ctx.font = t.big ? 'bold 34px serif' : 'bold 28px serif'; ctx.textAlign = 'center';
    ctx.strokeStyle = '#000'; ctx.lineWidth = 5; ctx.strokeText(t.text, W2S(t.x), Y2S(t.y)); ctx.fillText(t.text, W2S(t.x), Y2S(t.y)); }
  ctx.globalAlpha = 1;
  const m = game.msg; if (!m) return;
  ctx.textAlign = 'center'; ctx.font = m.big ? 'bold 110px serif' : 'bold 48px serif'; ctx.lineWidth = 10; ctx.strokeStyle = '#2a0a00'; ctx.fillStyle = '#ffd45a';
  const x = m.side == null ? worldView.width/2 : (m.side ? worldView.width-220 : 220);
  const y = m.big ? worldView.height*.47 : worldView.height*.28;
  ctx.strokeText(m.text, x, y); ctx.fillText(m.text, x, y);
  if (m.sub) { ctx.font = '28px serif'; ctx.fillStyle = '#fff'; ctx.fillText(m.sub, worldView.width/2, y+70); }
}
function drawSelect() {
  const g = ctx.createLinearGradient(0, 0, 0, VH); g.addColorStop(0, '#1b1410'); g.addColorStop(1, '#3a2418'); ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH);
  ctx.fillStyle = '#ffd45a'; ctx.font = 'bold 72px serif'; ctx.textAlign = 'center'; ctx.fillText('华山论剑', VW / 2, 110);
  ['qiaofeng', 'duanyu'].forEach((id, i) => {
    const x = VW / 2 + (i ? 230 : -230), sel = game.pick === i, img = IMG[id + '_bust'];
    ctx.fillStyle = sel ? '#6b3a1c' : '#2a1d16'; ctx.fillRect(x - 170, 170, 340, 400); ctx.strokeStyle = sel ? '#ffd45a' : '#5a4636'; ctx.lineWidth = 4; ctx.strokeRect(x - 170, 170, 340, 400);
    if (img) { const h = 330, w = img.width / img.height * h; ctx.drawImage(img, x - w / 2, 190, w, h); }
    else drawSprite({ id, d: CHARS[id] }, 'idle', performance.now(), 0, 0, i ? -1 : 1, 1, false);
    ctx.fillStyle = '#fff'; ctx.font = 'bold 40px serif'; ctx.fillText(CHARS[id].name, x, 555);
  });
  ctx.fillStyle = '#ddd'; ctx.font = '26px serif'; ctx.fillText(isTouch ? '点击开始（左右滑动换人）' : '← → 选人，回车开始', VW / 2, 650);
}
function draw() {
  ctx.save();
  if (game.mode === 'select') {
    ctx.setTransform(view.dpr,0,0,view.dpr,0,0); ctx.fillStyle='#18151b';ctx.fillRect(0,0,innerWidth,innerHeight);
    ctx.setTransform(view.dpr*view.s,0,0,view.dpr*view.s,view.dpr*view.ox,view.dpr*view.oy);
    drawSelect();ctx.restore();return;
  }
  if (camera.subject!==F[0]) updateFightCamera();
  const scale=view.dpr*worldView.scale;
  ctx.setTransform(scale,0,0,scale,0,0);
  const sceneTime=performance.now()/1000;
  WuxiaSky.backdrop(ctx,worldView,camera,stageLayers,sceneTime);
  ctx.save(); if (game.shake) ctx.translate(rnd(-1,1)*game.shake,rnd(-1,1)*game.shake);
  const order = dragons.length ? [dragons[0].owner, dragons[0].target] : [...F].sort((a, b) => Number(!!a.act) - Number(!!b.act));
  for (const f of order) drawSprite(f, f.clip, f.t, f.x, f.y, f.face, 1, false, true);
  for (const d of dragons) { drawDragonLight(d); drawDragon(d,-1); drawDragon(d,1); }
  // The jaw emerges from the palm in front of the caster and passes behind
  // the struck silhouette. It becomes visible on the far side of the body.
  for (const f of order) {
    for (const d of dragons) if (d.target === f) drawDragon(d,0);
    drawFighter(f);
  }
  drawFX(); WuxiaSky.foreground(ctx,worldView,camera,sceneTime); drawMsg(); ctx.restore();
  if (game.flash) { ctx.fillStyle = `rgba(255,255,255,${game.flash / 8})`; ctx.fillRect(0,0,worldView.width,worldView.height); }
  const hudScale=view.dpr*(worldView.portrait ? worldView.scale : view.s);
  const hudTop=worldView.portrait ? Math.max(42,innerHeight*.052) : view.oy;
  ctx.setTransform(hudScale,0,0,hudScale,worldView.portrait?0:view.dpr*view.ox,view.dpr*hudTop);
  drawHUD(); ctx.restore();
}

/* ---------------- 启动 ---------------- */
(async () => {
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, cv.width, cv.height);
  await Promise.all([loadChar('qiaofeng'), loadChar('duanyu'), loadStage(), loadSkillEffects()]);
  controls=globalThis.mountFightControls?.({
    setStick,buttonEdge,resetControls,player:()=>F[0]?.id||['qiaofeng','duanyu'][game.pick],
    markTouch(){isTouch=true;},mode:()=>game.mode,
    pausedChanged(active){if(typeof setCutinPaused==='function')setCutinPaused(active);}
  });
  let selection=null;
  cv.addEventListener('touchstart',e=>{
    e.preventDefault();isTouch=true;
    if(isGamePaused())return;
    if(game.mode==='over'){pressed.start=true;return;}
    if(game.mode==='select' && !selection){const t=e.changedTouches[0];selection={id:t.identifier,x:t.clientX};}
  },{passive:false});
  cv.addEventListener('touchend',e=>{
    e.preventDefault();if(!selection)return;
    const t=Array.from(e.changedTouches).find(t=>t.identifier===selection.id);
    if(!t)return;
    const delta=t.clientX-selection.x;selection=null;
    if(game.mode!=='select'||isGamePaused())return;
    const p=toView(t);
    if(Math.abs(delta)>40)game.pick^=1;
    else if(p.y>=170&&p.y<=570&&Math.abs(p.x-VW/2)>60){game.pick=p.x>VW/2?1:0;pressed.start=true;}
  },{passive:false});
  cv.addEventListener('touchcancel',()=>{selection=null;});
  requestAnimationFrame(tick);
})();
})();

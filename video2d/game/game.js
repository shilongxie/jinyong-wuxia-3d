/* 华山论剑 · 动画版（视频帧精灵）
 * 角色动画全部来自 AI 视频生成后抠像的精灵图（data/sprites/<角色>/<动作>.webp/.json）。
 * 缺少动作视频时先显示 idle 动画，再回退到透明站姿图。
 * 逻辑固定 60Hz，画面按设备刷新率绘制。网址加 ?debug=1 显示判定范围。
 */
(() => {
'use strict';
const cv = document.getElementById('c'), ctx = cv.getContext('2d');
let VW = 1280, VH = 720;
const GROUND=640, STAGE_W = 2200, CHAR_PX = 330; // 角色在画面里约 330px 高（占 46%）
const DEBUG = /debug=1/.test(location.search);
const PORTRAIT = id => `../../assets/anime/portraits/${id}-roar.webp`;
const BUST = id => `../../assets/anime/portraits/${id}-bust.webp`;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), rnd = (a, b) => a + Math.random() * (b - a);

/* ---------------- 角色与招式数据 ---------------- */
const CHARS = {
  qiaofeng: { name: '乔峰', title: '丐帮帮主', color: '#ffc04a', hp: 1000, walk: 3.4, jump: 15,
    moves: {
      light1: { clip: 'light1', dmg: 34, reach: 150, stun: 14, kb: 3 },
      light2: { clip: 'light2', dmg: 37, reach: 160, stun: 16, kb: 4 },
      light3: { clip: 'light3', dmg: 42, reach: 175, stun: 24, kb: 12, knock: true },
      heavy:  { clip: 'heavy', dmg: 85, reach: 170, stun: 30, kb: 6, launch: 17, knock: true, shake: 8 },
      kanglong: { name: '亢龙有悔', clip: 'kanglong', dmg: 125, reach: 230, dash: 150, stun: 30, kb: 22, knock: true, shake: 12, cd: 70, dragon: true },
      qinlong:  { name: '擒龙功', clip: 'kanglong', dragon: true, grab: 520, dmg: 40, stun: 40, cd: 160 },
      jianlong: { name: '见龙在田', clip: 'kanglong', dmg: 105, reach: 170, high: true, launch: 20, knock: true, stun: 30, cd: 140, dragon: true, shake: 10 },
      dash:     { name: '瞬身', clip: 'walk', dash: 260, cost: 50, inv: 14 },
      ult: { name: '降龙十八掌', clip: 'kanglong', dragon: true, dmg: 330, beam: '#ffcf4a', cost: 300 }
    },
    specials: { neutral: 'kanglong', forward: 'qinlong', up: 'jianlong', down: 'kanglong' } },
  duanyu: { name: '段誉', title: '大理世子', color: '#cdb8ff', hp: 950, walk: 4.2, jump: 16,
    moves: {
      light1: { clip: 'light1', dmg: 30, reach: 160, stun: 14, kb: 3 },
      light2: { clip: 'light2', dmg: 33, reach: 170, stun: 16, kb: 4 },
      light3: { clip: 'light3', dmg: 38, reach: 190, stun: 24, kb: 12, knock: true },
      heavy:  { clip: 'heavy', dmg: 78, reach: 175, stun: 30, kb: 6, launch: 18, knock: true, shake: 8 },
      shaoshang: { name: '少商剑', clip: 'shaoshang', proj: { speed: 14, dmg: 110, w: 90, h: 26, color: '#e8dcff' }, cd: 80 },
      shangyang: { name: '商阳剑', clip: 'shangyang', proj: { speed: 22, dmg: 28, w: 60, h: 10, color: '#d6c4ff', count: 3, gap: 6 }, cd: 60 },
      shaoze:    { name: '少泽剑', clip: 'shaoze', proj: { speed: 15, dmg: 80, w: 70, h: 18, color: '#f1e8ff', angle: -0.75, launch: 14 }, cd: 90 },
      beiming:   { name: '北冥神功', clip: 'beiming', counter: 32, cd: 150 },
      dash:      { name: '凌波微步', clip: 'lingbo', dash: 300, cost: 30, inv: 16, ghosts: true },
      ult: { name: '六脉神剑', clip: 'ult', dmg: 320, beam: '#d9c8ff', six: true, cost: 300 }
    },
    specials: { neutral: 'shaoshang', forward: 'shangyang', up: 'shaoze', down: 'beiming' } }
};

/* ---------------- 资源加载 ---------------- */
const SPR = {}; const IMG = {};
const loadImg = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; });

function shadowAtlas(img) {
  const mask = document.createElement('canvas');
  mask.width = Math.ceil(img.width / 4); mask.height = Math.ceil(img.height / 4);
  const ink = mask.getContext('2d');
  ink.drawImage(img, 0, 0, mask.width, mask.height);
  ink.globalCompositeOperation = 'source-in'; ink.fillStyle = '#190e12';
  ink.fillRect(0, 0, mask.width, mask.height);
  return mask;
}
async function loadChar(id) {
  SPR[id] = {};
  let list = [];
  try { list = await (await fetch(`data/sprites/${id}/index.json?v=7`)).json(); } catch (e) { }
  await Promise.all(list.map(async clip => {
    try {
      const meta = await (await fetch(`data/sprites/${id}/${clip}.json`)).json();
      const img = await loadImg(`data/sprites/${id}/${clip}.webp`);
      if (img) SPR[id][clip] = { ...meta, img, shadow: shadowAtlas(img) };
    } catch (e) { }
  }));
  await Promise.all(['jump', 'hit'].map(async key => {
    const sprite = SPR[id][key];
    if (sprite) sprite.portrait = await loadImg('data/faces/' + id + '-' + key + '.webp');
  }));
  IMG[id + '_roar'] = await loadImg(PORTRAIT(id));
  IMG[id + '_bust'] = await loadImg(BUST(id));
}
async function loadStage() {
  for (const k of ['far', 'mid', 'near']) IMG['stage_' + k] = await loadImg(`data/stage/${k}.webp`);
}

// Every flight frame has its live-action snout registered at (600, 154).
const flightSheets = [];
let dragons = [], flightRig = [];
async function loadSkillEffects() {
  const poses = [0, 1, 2, 3].map(async i => {
    flightSheets[i] = await loadImg('data/fx/palm-flight/flight-' + i + '.webp');
  });
  await Promise.all([...poses, fetch('data/fx/palm-flight/rig.json').then(r => r.json()).then(rig => { flightRig = rig; }).catch(() => {})]);
}

const ease = n => { const t = clamp(n, 0, 1); return t * t * (3 - 2 * t); };
// Palm centres traced against the crouch, initial feint, and second thrust.
// Units are world pixels relative to the planted foot, with positive height up.
const palmTrack = [[45,252],[63,207],[29,175],[32,192],[35,184],[23,176],[9,162],
  [0,154],[17,167],[38,195],[118,248],[112,248],[47,213],[151,246],[152,242],
  [155,231],[154,231],[155,230],[145,229],[146,229],[148,228],[142,227]];
function palmAt(f, ms = f.t) {
  const i=clamp(Math.floor(ms/1000*30),0,palmTrack.length-1);
  return {x:f.x+f.face*palmTrack[i][0],y:GROUND-f.y-palmTrack[i][1]};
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
function launchDragon(owner,move) {
  const target=opp(owner),dir=owner.face;
  const reach=move.grab || (move.beam ? STAGE_W : move.high ? 530 : 820);
  const cast={owner,target,move,dir,reach,root:owner.x};
  for (const route of flightRoutes) {
    dragons.push({cast,route,age:-1-route.delay,origin:null,end:null,contact:false});
  }
}
function updateDragons(paused=false) {
  for (const d of dragons) {
    if (paused && !d.end) continue;
    d.age++;
    if (d.age<0) continue;
    const {owner,target,move,dir,root,reach}=d.cast;
    if (!d.origin) {
      const p=palmAt(owner);
      d.origin={root:owner.x,offset:p.x-owner.x+dir*3,y:p.y};
    }
    if (!d.end && d.age>=d.route.hit-d.route.delay) {
      const ahead=(target.x-root)*dir;
      d.end=flightTarget(d);
      if (game.mode!=='fight' || target.inv>0 || target.fall || ahead<0 || ahead>reach) continue;
      d.contact=true;
      const opts={proj:true,unblockable:!!(move.beam||move.grab),contact:{...d.end,dir:dir*(d.route.name==='rear'?-1:1)}};
      if (d.route.damage) applyHit(owner,target,{dmg:d.route.damage},{...opts,dragonTap:true});
      else applyHit(owner,target,{...move,hitstop:9},opts);
    }
  }
  dragons=dragons.filter(d=>d.age<d.route.hit-d.route.delay+dissolveTicks);
}
function flightTarget(d) {
  if (d.end) return d.end;
  const {root,dir,reach,target}=d.cast, p=chest(target);
  return {x:root+dir*clamp((p.x-root)*dir,0,reach),y:p.y};
}

/* ---------------- 输入 ---------------- */
const keys = {}, pressed = {};
const KEYMAP = { KeyA: 'left', ArrowLeft: 'left', KeyD: 'right', ArrowRight: 'right', KeyW: 'up', ArrowUp: 'up', KeyS: 'down', ArrowDown: 'down',
  KeyJ: 'light', KeyK: 'heavy', KeyL: 'special', Space: 'jump', KeyU: 'dash', KeyI: 'ult', Enter: 'start' };
addEventListener('keydown', e => { const k = KEYMAP[e.code]; if (!k) return; e.preventDefault(); if (!keys[k]) pressed[k] = true; keys[k] = true; });
addEventListener('keyup', e => { const k = KEYMAP[e.code]; if (k) keys[k] = false; });

// 触屏：左半屏虚拟摇杆，右侧 6 个按钮
const touch = { stick: null, dx: 0, dy: 0, btn: {} };
const BTNS = [
  { k: 'light', t: '轻', x: 1080, y: 560, r: 54 }, { k: 'heavy', t: '重', x: 1190, y: 480, r: 54 },
  { k: 'special', t: '技', x: 970, y: 610, r: 50 }, { k: 'jump', t: '跳', x: 1190, y: 620, r: 46 },
  { k: 'dash', t: '闪', x: 1080, y: 420, r: 42 }, { k: 'ult', t: '绝', x: 1200, y: 340, r: 44 }];
let buttons = BTNS;
function controlStick() { return {x:143,y:VH-142,r:78}; }
let isTouch = matchMedia('(pointer:coarse)').matches;
function toView(t) { const r = cv.getBoundingClientRect(); return { x: (t.clientX - r.left - view.ox) / view.s, y: (t.clientY - r.top - view.oy) / view.s }; }
function handleTouches(e) {
  e.preventDefault(); isTouch = true;
  if (game.mode === 'select') return;
  const now = {}; let stick = null;
  for (const t of e.touches) {
    const p = toView(t);
    if (p.x < VW * 0.45 && (!view.portrait || p.y > view.floor+22)) { stick = stick || { id: t.identifier, p }; continue; }
    let nearest = null, distance = Infinity;
    for (const b of buttons) {
      const gap = Math.hypot(p.x-b.x,p.y-b.y);
      if (gap < distance && gap < b.r*1.17) { nearest=b; distance=gap; }
    }
    if (nearest) now[nearest.k]=true;
  }
  for (const b of buttons) { if (now[b.k] && !touch.btn[b.k]) pressed[b.k] = true; touch.btn[b.k] = !!now[b.k]; keys[b.k] = !!now[b.k]; }
  if (stick) {
    if (!touch.stick || touch.stick.id !== stick.id) touch.stick = { id: stick.id, ox: stick.p.x, oy: stick.p.y };
    touch.dx = clamp((stick.p.x - touch.stick.ox) / 60, -1, 1); touch.dy = clamp((stick.p.y - touch.stick.oy) / 60, -1, 1);
  } else { touch.stick = null; touch.dx = touch.dy = 0; }
  const L = touch.dx < -0.4, R = touch.dx > 0.4, U = touch.dy < -0.5, D = touch.dy > 0.5;
  if (U && !keys.up) pressed.jump = true;
  keys.left = L; keys.right = R; keys.up = U; keys.down = D;
  if (e.type === 'touchstart' && game.mode !== 'select') pressed.start = true;
}
['touchstart', 'touchmove', 'touchend', 'touchcancel'].forEach(ev => cv.addEventListener(ev, handleTouches, { passive: false }));
function pickAt(p) {
  for (const [i, box] of selectionBoxes().entries()) {
    if (p.x>=box.x && p.x<=box.x+box.w && p.y>=box.y && p.y<=box.y+box.h) game.pick=i;
  }
}
cv.addEventListener('mousedown', e => {
  if (game.mode === 'select') pickAt(toView(e));
  pressed.start = true;
});

/* ---------------- 战斗对象 ---------------- */
let F = [], projs = [], parts = [], texts = [], ghosts = [];
let game = { mode: 'select', pick: 0, round: 1, wins: [0, 0], timer: 99 * 60, hitstop: 0, shake: 0, slow: 0, cutin: null, msg: null, flash: 0, diff: 1 };
const camera = { x: STAGE_W / 2, zoom: 1, span:1 };

function makeFighter(id, side, cpu) {
  const d = CHARS[id];
  return { id, d, cpu, side, x: STAGE_W / 2 + (side ? 260 : -260), y: 0, vx: 0, vy: 0, face: side ? -1 : 1,
    hp: d.hp, qi: 0, state: 'idle', clip: 'idle', t: 0, act: null, hitDone: false, stun: 0, inv: 0, white: 0,
    combo: 0, cd: {}, buffer: null, ai: { t: 0, plan: null }, comboCount: 0, comboTimer: 0 };
}
const opp = f => F[f.side ? 0 : 1];
const spr = (f, clip) => SPR[f.id][clip];
function clipLen(f, clip) { const s = spr(f, clip); return s ? s.frames / s.fps * 1000 : 400; }
function frameOf(f) { const s = spr(f, f.clip); if (!s) return 0; const i = Math.floor(f.t / 1000 * s.fps); return s.loop ? i % s.frames : Math.min(i, s.frames - 1); }
function impactMs(f, clip) { const s = spr(f, clip); if (!s) return 150; const i = s.impact != null ? s.impact : Math.floor(s.frames * 0.4); return (i + 0.5) / s.fps * 1000; }
function setClip(f, clip, state) { f.clip = clip; f.t = 0; if (state) f.state = state; }

function startMove(f, key) {
  const m = f.d.moves[key]; if (!m) return false;
  if (m.dragon && dragons.some(d=>d.cast.owner===f)) return false;
  if (m.cd && (f.cd[key] || 0) > 0) return false;
  if (m.cost && f.qi < m.cost) return false;
  if (m.cost) f.qi -= m.cost;
  if (m.cd) f.cd[key] = m.cd;
  f.act = { key, m, impactAt: impactMs(f, m.clip), len: clipLen(f, m.clip), fired: false, dashLeft: m.dash || 0 };
  if (m.dragon) {
    f.act.impactAt = 13 / 30 * 1000;
    f.act.dashLeft = Math.min(m.dash || 0, Math.max(0, (opp(f).x-f.x)*f.face-550));
  }
  setClip(f, m.clip, 'attack'); f.hitDone = false;
  if (m.name) callout(f, m.name);
  if (key === 'ult' && !m.dragon) startCutin(f);
  if (key === 'dash') { const dir = (keysFor(f).left ? -1 : keysFor(f).right ? 1 : f.face); f.act.dir = dir; f.inv = m.inv; }
  return true;
}
function keysFor(f) { return f.cpu ? f.ai.keys || {} : keys; }

/* ---------------- 判定与受击 ---------------- */
function applyHit(att, def, m, opts = {}) {
  if (def.inv > 0 || def.state === 'ko' || def.fall) return;
  def.pullTo = null;
  // 北冥神功：架势中被近身攻击，自动反击并吸能量
  if (def.act && def.act.key === 'beiming' && def.t < 520 && !opts.proj) {
    def.act.countered = true; spawnSpark(def, '#b9a6ff', 26); callout(def, '北冥神功·吸');
    att.hp -= 80; att.white = 6; att.stun = 40; setClip(att, 'hit', 'hit'); att.act = null;
    const stolen = Math.min(100, att.qi); att.qi -= stolen; def.qi = Math.min(300, def.qi + stolen);
    game.hitstop = 10; game.shake = 8; return;
  }
  const blocking = def.y === 0 && !def.act && def.state !== 'hit' && def.state !== 'knock' &&
    ((def.face > 0 && keysFor(def).left) || (def.face < 0 && keysFor(def).right));
  if (opts.dragonTap) {
    const guarded=blocking && !opts.unblockable;
    const amount=guarded ? Math.round(m.dmg*.1) : m.dmg;
    def.hp=Math.max(0,def.hp-amount);def.white=3;def.flinch=4;def.flinchDir=opts.contact.dir;
    if (!guarded) {
      def.act=null;def.buffer=null;def.stun=4;def.reactionTicks=4;
      // Keep the chest planted under the oncoming jaws. Recoil lives in the sprite.
    } else { setClip(def,'block','block');def.stun=4; }
    att.comboCount=att.comboTimer>0 ? att.comboCount+1 : 1;att.comboTimer=60;
    if (!def.hp) ko(att,def);
    return;
  }
  if (blocking && !opts.unblockable) {
    def.hp -= Math.round(m.dmg * 0.1); setClip(def, 'block', 'block'); def.stun = 14; def.vx = -def.face * 5;
    if (!m.dragon) spawnSpark(def, '#ffffff', 8, true, opts.contact); game.hitstop = 4; att.qi = Math.min(300, att.qi + 4);
    if (def.hp<=0) {def.hp=0;ko(att,def);}
    return;
  }
  def.hp -= m.dmg; def.white = 5; def.qi = Math.min(300, def.qi + 6); att.qi = Math.min(300, att.qi + 10);
  const dir = Math.sign(def.x - att.x) || att.face;
  def.vx = dir * (m.kb || 4);
  if (!m.dragon && (m.launch || (m.knock && def.y > 0) || def.y > 0)) { def.vy = m.launch || 9; def.y = Math.max(def.y, 1); }
  if (m.dragon) beginFall(def,att,m);
  else if (m.knock || m.launch || def.hp <= 0) { setClip(def, 'knockdown', 'knock'); def.stun = 70; }
  else { setClip(def, 'hit', 'hit'); def.stun = m.stun || 16; }
  def.reactionTicks = def.stun; def.act = null;
  att.comboCount = att.comboTimer > 0 ? att.comboCount + 1 : 1; att.comboTimer = 60;
  if (att.comboCount >= 2) game.msg = { t: 50, text: att.comboCount + ' 连击', side: att.side };
  game.hitstop = m.hitstop || (m.dmg > 200 ? 16 : m.dmg > 90 ? 9 : 5);
  game.shake = Math.max(game.shake, m.shake || (m.dmg > 60 ? 6 : 2));
  if (m.dragon) game.flash=3;
  else spawnSpark(def, att.d.color, m.dmg > 60 ? 24 : 12, false, opts.contact);
  texts.push({ x: def.x, y: GROUND - CHAR_PX * 0.9, text: String(m.dmg), t: 40, c: '#fff' });
  if (def.hp <= 0) { def.hp = 0; ko(att, def); }
}
function meleeCheck(f, m) {
  const o = opp(f); const dx = (o.x - f.x) * f.face;
  const reachOK = dx > -20 && dx < m.reach;
  const heightOK = m.high ? o.y < 260 : o.y < 150;
  if (reachOK && heightOK) { applyHit(f, o, m); return true; }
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
function callout(f, text) { texts.push({ x: f.x, y: GROUND - CHAR_PX * 1.15, text: '「' + text + '」', t: 60, c: f.d.color, big: true }); }

function startCutin(f) { game.cutin = { f, t: 0, len: 48 }; game.flash = 0; }
function fireProj(f, m) {
  const p = m.proj, n = p.count || 1;
  for (let i = 0; i < n; i++) projs.push({ owner: f, x: f.x + f.face * 110, y: GROUND - CHAR_PX * 0.62, vx: Math.cos(p.angle || 0) * p.speed * f.face,
    vy: Math.sin(p.angle || 0) * p.speed, w: p.w, h: p.h, color: p.color, delay: i * (p.gap || 0), life: 90, m: { dmg: p.dmg, kb: 6, stun: 22, launch: p.launch, knock: !!p.launch } });
}
function fireBeam(f, m) {
  // 大招：全屏光波，正前方无视距离命中
  const o = opp(f); const inFront = (o.x - f.x) * f.face > 0;
  parts.push({ beam: true, x: f.x + f.face * 90, y: GROUND - CHAR_PX * 0.6, dir: f.face, t: 40, max: 40, c: m.beam, six: m.six });
  game.shake = 22; game.flash = 6;
  if (inFront) { o.inv = 0; applyHit(f, o, { dmg: m.dmg, kb: 26, launch: 16, knock: true, shake: 20, hitstop: 20 }, { unblockable: true }); }
}

/* ---------------- 每帧逻辑 ---------------- */
function beginFall(f, attacker, move) {
  const dir=Math.sign(f.x-attacker.x)||attacker.face;
  const travel=move.grab ? 90 : move.beam ? 315 : move.high ? 220 : 245;
  f.fall={age:0,frame:0,x:f.x,y:f.y,dir,travel,air:move.high?108:96,
    height:move.beam?180:move.high?206:137,bounce:12,hold:36,rise:48,
    pull:move.grab ? Math.min(178,Math.max(0,Math.abs(f.x-attacker.x)-145)) : 0};
  f.act=null;f.buffer=null;f.pullTo=null;f.vx=f.vy=0;f.face=-dir;
  f.stun=0;f.white=3;setClip(f,'fall','knock');
}
function advanceFall(f) {
  const a=f.fall, age=++a.age, u=clamp(age/a.air,0,1);
  const lying=f.hp<=0 || f.state==='ko';
  if (age<=a.air) {
    const crest=.41;
    const lift=u<crest ? Math.sin(u/crest*Math.PI/2) : Math.cos((u-crest)/(1-crest)*Math.PI/2);
    f.y=a.y*(1-ease(u))+a.height*lift;
    f.x=clamp(a.x+a.dir*(a.travel*(1-(1-u)**2)-a.pull*ease(u/.42)),120,STAGE_W-120);
    a.frame=u<.21 ? 8*ease(u/.21) : u<crest ? 8+5*ease((u-.21)/(crest-.21)) : 13+11*ease((u-crest)/(1-crest));
    if (age===a.air) {
      f.y=0;
      for (let i=0;i<9;i++) parts.push({dust:true,x:f.x+rnd(-54,54),y:GROUND-3,r:rnd(4,9),vx:a.dir*rnd(.2,1.3),t:24+i,max:24+i});
    }
  } else if (age<a.air+a.bounce) {
    const b=(age-a.air)/a.bounce;f.y=7*Math.sin(Math.PI*b);a.frame=24;
  } else if (lying || age<a.air+a.bounce+a.hold) {
    f.y=0;a.frame=24;
    if (!lying) f.state='down';
  } else {
    f.state='rise';
    const t=clamp((age-a.air-a.bounce-a.hold)/a.rise,0,1);
    // Sit, plant the hand, lift onto one knee, then take weight on both feet.
    a.frame=t<.34 ? 24+8*ease(t/.34) : t<.70 ? 32+9*ease((t-.34)/.36) : 41+12*ease((t-.70)/.30);
    if (t>=1) { f.fall=null;setClip(f,'idle','idle'); }
  }
}

function updateFighter(f, dt) {
  const o = opp(f), k = keysFor(f), pr = f.cpu ? (f.ai.pressed || {}) : pressed;
  if (f.cd) for (const c in f.cd) if (f.cd[c] > 0) f.cd[c]--;
  if (f.inv > 0) f.inv--; if (f.white > 0) f.white--; if (f.comboTimer > 0) f.comboTimer--;
  const extending=f.act?.m.dragon && f.t>=465 && f.t<635;
  f.t += dt*(extending ? .34 : 1);
  if (f.fall) {advanceFall(f);return;}
  if (f.flinch>0) f.flinch--;
  const grounded = f.y <= 0;
  if (f.state !== 'ko' && !f.act && grounded && f.state !== 'knock') f.face = o.x > f.x ? 1 : -1;

  // 物理
  if (f.pullTo != null) {
    const dx = f.pullTo-f.x;
    if (f.state !== 'hit') f.pullTo = null;
    else if (Math.abs(dx)<4) { f.pullTo = null; f.vx = 0; }
    else f.vx = clamp(dx*.21,-32,32);
  }
  f.vy -= 0.9; f.y += f.vy; f.x += f.vx;
  if (f.y <= 0) { f.y = 0; f.vy = 0; f.vx *= grounded ? 0.75 : 0.9; }
  f.x = clamp(f.x, 120, STAGE_W - 120);
  if (Math.abs(f.x - o.x) < 70 && f.y < 100 && o.y < 100) { const push = (70 - Math.abs(f.x - o.x)) / 2 * (f.x < o.x ? -1 : 1); f.x += push; }

  if (f.state === 'ko' || game.mode !== 'fight') return;
  if (f.stun > 0) { f.stun--; if (f.stun > 0 || (f.state === 'knock' && f.t < clipLen(f, 'knockdown') * 0.95)) return; setClip(f, 'idle', 'idle'); }

  if (f.state === 'jumpPrep') {
    if (f.t >= 100) { f.vy = f.d.jump; f.vx = f.jumpDrift; setClip(f, 'jump', 'jump'); }
    return;
  }
  if (f.state === 'jump' && !grounded && f.y === 0) setClip(f, 'jump', 'land');
  if (f.state === 'land' && f.t < 145 && !pr.light && !pr.special && !pr.jump) return;

  // 正在出招
  if (f.act) {
    const a = f.act, m = a.m;
    if (m.dragon && !a.fired && grounded && (o.x-f.x)*f.face<400) {
      // A short retreat during the wind-up gives the extended palm room, even at point blank.
      const distance=Math.min(14,400-(o.x-f.x)*f.face);
      const planted=clamp(f.x-distance*f.face,120,STAGE_W-120);
      o.x=clamp(o.x+f.face*(distance-Math.abs(planted-f.x)),120,STAGE_W-120);
      f.x=planted;
    }
    if (a.dashLeft > 0 && (!m.dragon || (f.t >= 210 && !a.fired))) { const step = Math.min(a.dashLeft, (a.key === 'dash' ? 28 : 18)); f.x += step * (a.dir || f.face); a.dashLeft -= step;
      if (m.ghosts || a.key === 'dash') ghosts.push({ f, x: f.x, y: f.y, clip: f.clip, t: f.t, face: f.face, life: 14 }); }
    if (!a.fired && f.t >= a.impactAt && !game.cutin) {
      a.fired = true;
      if (m.dragon) launchDragon(f, m);
      else if (m.proj) fireProj(f, m);
      else if (m.beam) fireBeam(f, m);
      else if (m.reach) meleeCheck(f, m);
    }
    // 连招：轻攻命中帧之后再按轻攻，接下一段
    if (pr.light && /^light[12]$/.test(a.key) && f.t > a.impactAt) f.buffer = 'light' + (+a.key[5] + 1);
    if (pr.special && /^light|heavy/.test(a.key) && f.t > a.impactAt) f.buffer = 'special';
    if (f.t >= a.len) {
      f.act = null; setClip(f, 'idle', 'idle');
      if (f.buffer) { const b = f.buffer; f.buffer = null; if (b === 'special') doSpecial(f, k); else startMove(f, b); }
    }
    return;
  }
  if (f.state === 'block' && f.t < clipLen(f, 'block')) return;

  // 自由状态：读输入
  if (pr.ult && f.qi >= 300 && grounded) { startMove(f, 'ult'); return; }
  if (pr.dash) { if (startMove(f, 'dash')) return; }
  if (pr.special) { if (doSpecial(f, k)) return; }
  if (pr.heavy) { startMove(f, 'heavy'); return; }
  if (pr.light) { startMove(f, 'light1'); return; }
  if ((pr.jump || pr.up) && f.y === 0) {
    f.jumpDrift = (k.left ? -1 : k.right ? 1 : 0) * f.d.walk * 1.4;
    setClip(f, 'jump', 'jumpPrep'); return;
  }
  if (f.y > 0) return;
  const mv = (k.right ? 1 : 0) - (k.left ? 1 : 0);
  if (mv) { f.x += mv * f.d.walk * (mv === f.face ? 1 : 0.75); if (f.clip !== 'walk') setClip(f, 'walk', 'walk'); }
  else if (f.clip !== 'idle') setClip(f, 'idle', 'idle');
}
function doSpecial(f, k) {
  const dir = k.up ? 'up' : k.down ? 'down' : ((k.right && f.face > 0) || (k.left && f.face < 0)) ? 'forward' : 'neutral';
  return startMove(f, f.d.specials[dir]);
}

/* ---------------- 电脑 AI ---------------- */
function updateAI(f) {
  const o = opp(f), a = f.ai; a.pressed = {};
  if (--a.t > 0) return; a.t = [18, 12, 7][game.diff] + (Math.random() * 8 | 0);
  const dist = Math.abs(o.x - f.x), toward = o.x > f.x ? 'right' : 'left', away = toward === 'right' ? 'left' : 'right';
  const k = a.keys = {};
  if (f.qi >= 300 && dist < 700 && Math.random() < 0.5) { a.pressed.ult = true; return; }
  if (o.act && dist < 260 && Math.random() < [0.15, 0.4, 0.65][game.diff]) { k[away] = true; return; } // 防御
  if (o.y > 80 && dist < 300 && Math.random() < 0.5) { k.up = true; a.pressed.special = true; return; } // 对空
  if (f.id === 'duanyu' && dist > 380) { if (Math.random() < 0.45) { a.pressed.special = true; if (Math.random() < 0.4) k[toward] = true; } else k[toward] = Math.random() < 0.5; return; }
  if (dist > 240) { k[toward] = true; if (f.id === 'qiaofeng' && dist < 420 && Math.random() < 0.25) a.pressed.special = true; if (Math.random() < 0.08) a.pressed.dash = true; return; }
  const r = Math.random();
  if (r < 0.45) { a.pressed.light = true; a.chain = 2; }
  else if (r < 0.65) a.pressed.heavy = true;
  else if (r < 0.8) { k[away] = true; }
  else if (r < 0.9 && f.id === 'qiaofeng') { k[toward] = true; a.pressed.special = true; }
  else a.pressed.light = true;
}
function aiCombo(f) { // 让电脑连招
  const a = f.ai; if (a.chain > 0 && f.act && /^light/.test(f.act.key) && f.t > f.act.impactAt) { a.pressed = { light: true }; a.chain--; }
}

/* ---------------- 回合流程 ---------------- */
function ko(att, def) {
  if (!def.fall) beginFall(def,att,{});
  def.state = 'ko';
  game.slow = 70; game.msg = { t: 150, text: 'K.O.', big: true };
  att.act = null;
  game.mode = 'ko'; game.winner = att; game.koTicks = Math.max(148,...dragons.map(d=>d.route.hit-d.route.delay+dissolveTicks-d.age+4));
}
function endRound(winner) {
  game.wins[winner.side]++;
  setClip(winner, 'win', 'win');
  if (game.wins[winner.side] >= 2) { game.mode = 'over'; game.msg = { t: 99999, text: winner.d.name + ' 胜', big: true, sub: '点击 / 按回车 再来一局' }; return; }
  setTimeout(() => { game.round++; startRound(); }, 1600);
}
function startRound() {
  const ids = F.map(f => f.id); const cpu = F.map(f => f.cpu);
  F = [makeFighter(ids[0], 0, cpu[0]), makeFighter(ids[1], 1, cpu[1])];
  projs = []; parts = []; texts = []; ghosts = []; dragons = []; game.koTicks = 0; frameCamera(true);
  game.timer = 99 * 60; game.mode = 'intro'; game.msg = { t: 90, text: '第 ' + game.round + ' 回合', big: true };
  setTimeout(() => { game.mode = 'fight'; game.msg = { t: 50, text: '开 战', big: true }; }, 1500);
}
function startMatch(pickId) {
  const other = pickId === 'qiaofeng' ? 'duanyu' : 'qiaofeng';
  F = [makeFighter(pickId, 0, false), makeFighter(other, 1, true)];
  game.round = 1; game.wins = [0, 0]; startRound();
}

/* ---------------- 主循环 ---------------- */
let acc = 0, last = performance.now();
function tick(now) {
  let dt = Math.min(100, now - last); last = now; acc += dt;
  while (acc >= 1000 / 60) { acc -= 1000 / 60; step(); }
  draw(); requestAnimationFrame(tick);
}
function step() {
  if (game.koTicks > 0 && --game.koTicks === 0) endRound(game.winner);
  if (game.mode === 'select') {
    if (pressed.left || pressed.right) game.pick ^= 1;
    if (pressed.start || pressed.light) startMatch(['qiaofeng', 'duanyu'][game.pick]);
    for (const k in pressed) delete pressed[k]; return;
  }
  if (game.mode === 'over') { if (pressed.start) { game.mode = 'select'; } for (const k in pressed) delete pressed[k]; return; }
  if (game.cutin) { game.cutin.t++; if (game.cutin.t >= game.cutin.len) game.cutin = null; for (const k in pressed) delete pressed[k]; return; }
  if (game.hitstop > 0) { game.hitstop--; updateDragons(true); if (game.flash>0) game.flash--; for (const k in pressed) delete pressed[k]; return; }
  let dt = 1000 / 60; if (game.slow > 0) { game.slow--; dt *= 0.3; }
  for (const f of F) if (f.cpu && game.mode === 'fight') { updateAI(f); aiCombo(f); }
  for (const f of F) updateFighter(f, dt);
  updateDragons();
  for (const f of F) if (f.cpu) f.ai.pressed = {};
  for (const k in pressed) delete pressed[k];
  if (game.mode === 'fight' && --game.timer <= 0) { const w = F[0].hp >= F[1].hp ? F[0] : F[1]; game.mode = 'ko'; ko(w, opp(w)); }
  // 飞行道具
  for (const p of projs) {
    if (p.delay > 0) { p.delay--; continue; }
    p.x += p.vx; p.y += p.vy; p.life--;
    const o = opp(p.owner); const oy = GROUND - o.y - CHAR_PX * 0.55;
    if (Math.abs(p.x - o.x) < p.w * 0.5 + 40 && Math.abs(p.y - oy) < CHAR_PX * 0.5 && o.state !== 'ko') { applyHit(p.owner, o, p.m, { proj: true }); p.life = 0; }
  }
  projs = projs.filter(p => p.life > 0 && p.x > 0 && p.x < STAGE_W);
  for (const p of parts) { if (p.delay > 0) { p.delay--; continue; } p.t--; if (p.dust) {p.x+=p.vx;p.y-=.23;p.r+=.38;} if (p.line) { p.x += p.vx; p.y += p.vy; p.vx *= 0.9; p.vy *= 0.9; } if (p.ring) p.r += p.grow; }
  parts = parts.filter(p => p.t > 0); texts.forEach(t => { t.t--; t.y -= t.big ? 0.3 : 1; }); texts = texts.filter(t => t.t > 0);
  ghosts.forEach(g => g.life--); ghosts = ghosts.filter(g => g.life > 0);
  if (game.msg && --game.msg.t <= 0) game.msg = null;
  if (game.shake > 0) game.shake *= 0.85; if (game.shake < 0.5) game.shake = 0; if (game.flash > 0) game.flash--;
  frameCamera();
}

/* ---------------- 绘制 ---------------- */
const view = {s:1, ox:0, oy:0, portrait:false};
function frameCamera(snap=false) {
  if (F.length!==2) return;
  const [left,right]=F[0].x<F[1].x ? F : [F[1],F[0]];
  const gap=Math.max(1,right.x-left.x);
  const zoom=view.portrait ? view.arenaHeight*.425/CHAR_PX : clamp(1.22-(gap-270)/1550,.84,1.19);
  const attacker=dragons[0]?.cast.owner || F.find(f=>f.act?.m.dragon);
  const margin=f=>(f.fall ? 186 : f===attacker ? 166 : attacker ? 139 : 97)*zoom+12;
  const lm=margin(left),rm=margin(right);
  const span=Math.min(zoom,(VW-lm-rm)/gap);
  const mid=(left.x+right.x)/2+(rm-lm)/(2*span);
  camera.zoom=zoom;
  camera.span=snap ? span : mix(camera.span,span,.16);
  camera.x=snap ? mid : mix(camera.x,mid,.16);
}
function resize() {
  const rect = cv.getBoundingClientRect();
  const width=rect.width || innerWidth, height=rect.height || innerHeight;
  const dpr=Math.min(devicePixelRatio || 1,2);
  cv.width=Math.round(width*dpr);cv.height=Math.round(height*dpr);
  view.portrait=height>width;
  VW=view.portrait ? 760 : 1280;
  view.s=view.portrait ? width/VW : Math.min(width/VW,height/720);
  VH=view.portrait ? height/view.s : 720;
  view.arenaTop=view.portrait ? 135 : 0;
  view.arenaHeight=view.portrait ? Math.min(1040,VH-view.arenaTop-276) : 720;
  view.floor=view.portrait ? view.arenaTop+view.arenaHeight*.64 : 640;
  view.ox=(width-VW*view.s)/2; view.oy=(height-VH*view.s)/2;view.dpr=dpr;
  if (view.portrait) {
    const positions={light:[.585,-221],heavy:[.755,-221],ult:[.925,-221],
      special:[.585,-101],jump:[.755,-101],dash:[.925,-101]};
    buttons=BTNS.map(b=>({...b,x:VW*positions[b.k][0],y:VH+positions[b.k][1],r:52}));
  } else buttons=BTNS;
  frameCamera(true);
  if (touch.stick || Object.values(touch.btn).some(Boolean)) {
    touch.stick=null; touch.dx=0; touch.dy=0; touch.btn={};
    for (const k of Object.keys(keys)) keys[k]=false;
    for (const k of Object.keys(pressed)) delete pressed[k];
  }
}
addEventListener('resize',resize);resize();
const W2S = x => (x - camera.x) * camera.span + VW / 2;
const Y2S = y => (y - GROUND) * camera.zoom + view.floor;

function drawStage() {
  const far = IMG.stage_far, mid = IMG.stage_mid, near = IMG.stage_near;
  if (far) drawLayer(far, 0.2, 0); else {
    const g = ctx.createLinearGradient(0, 0, 0, view.floor+80); g.addColorStop(0, '#2b3f63'); g.addColorStop(0.55, '#e7b98a'); g.addColorStop(1, '#6b4a3a');
    ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH);
    ctx.fillStyle = '#f6e3c4'; ctx.beginPath(); ctx.arc(VW * 0.17 - (camera.x - STAGE_W / 2) * 0.05, view.floor-430, 60, 0, 7); ctx.fill();
    mountains(0.15, view.floor-280, '#58607a', 7); mountains(0.35, view.floor-190, '#3e4459', 11);
  }
  if (mid) drawLayer(mid, 0.5, 0);
  ctx.fillStyle = '#3a2c24'; ctx.fillRect(0, Y2S(GROUND) - 2, VW, VH);
  const g2 = ctx.createLinearGradient(0, Y2S(GROUND), 0, VH); g2.addColorStop(0, '#947454'); g2.addColorStop(1, '#4c382b');
  ctx.fillStyle = g2; ctx.fillRect(0, Y2S(GROUND), VW, VH);
  if (near) drawLayer(near, 1.0, 0);
}
function drawLayer(img, par, yo) { const w = VW * 1.6, x = -((camera.x - STAGE_W / 2) * par) - (w - VW) / 2; ctx.drawImage(img, x, yo, w, VH); }
function mountains(par, base, color, seed) {
  ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(0, VH);
  for (let x = -50; x <= VW + 50; x += 40) { const wx = x + (camera.x - STAGE_W / 2) * par; const h = Math.sin(wx * 0.004 + seed) * 70 + Math.sin(wx * 0.011 + seed * 2) * 35; ctx.lineTo(x, base - h); }
  ctx.lineTo(VW, VH); ctx.fill();
}
function poseIndex(f, s, t) {
  let i = Math.floor(t / 1000 * s.fps); i = s.loop ? i % s.frames : Math.min(i, s.frames - 1);
  if (s.id === 'fall' && f.fall) return Math.min(s.frames-1, Math.round(f.fall.frame));
  if (s.id === 'hit' && f.fall) return Math.round((s.frames-1)*(.18+.57*Math.sin(Math.PI*Math.min(1,f.fall.frame/53))));
  if (s.id === 'jump' && s.phases) {
    const [lift, apex, land] = s.phases;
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
  const sx = W2S(x), sy = Y2S(GROUND - y);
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
    const lift = clamp(y / 240, 0, 1), ground = Y2S(GROUND);
    ctx.save(); ctx.translate(sx - y * 0.36 * camera.zoom, ground + (3 + y * 0.095) * camera.zoom);
    ctx.transform(face * k * (1 - 0.12 * lift), 0, 0.52 * k, -0.135 * k, 0, 0);
    const rx = s.shadow.width / s.img.width, ry = s.shadow.height / s.img.height;
    ctx.globalAlpha = 0.70 - 0.26 * lift;
    ctx.drawImage(s.shadow, cx * rx, cy * ry, s.fw * rx, s.fh * ry, -s.anchor[0], -s.anchor[1], s.fw, s.fh);
    ctx.restore();
    ctx.save(); ctx.translate(sx, ground + 4 * camera.zoom); ctx.scale(1, 0.17);
    const radius = (88 - 23 * lift) * camera.zoom;
    const contact = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
    contact.addColorStop(0, 'rgba(20,12,14,' + (0.58 - 0.39 * lift) + ')');
    contact.addColorStop(1, 'rgba(20,12,14,0)'); ctx.fillStyle = contact;
    ctx.fillRect(-radius, -radius, 2 * radius, 2 * radius); ctx.restore(); return;
  }
  ctx.save(); ctx.globalAlpha = alpha; ctx.translate(sx, sy); ctx.scale(face * k, k);
  ctx.drawImage(s.img, cx, cy, s.fw, s.fh, -s.anchor[0], -s.anchor[1], s.fw, s.fh);
  if (white) {
    if (!s.whiteMask) {
      const mask=document.createElement('canvas');mask.width=s.shadow.width;mask.height=s.shadow.height;
      const ink=mask.getContext('2d');ink.drawImage(s.shadow,0,0);ink.globalCompositeOperation='source-in';
      ink.fillStyle='#fff';ink.fillRect(0,0,mask.width,mask.height);s.whiteMask=mask;
    }
    const rx=s.whiteMask.width/s.img.width,ry=s.whiteMask.height/s.img.height;
    ctx.globalAlpha=Math.min(.72,.22+.12*f.white);
    ctx.drawImage(s.whiteMask,cx*rx,cy*ry,s.fw*rx,s.fh*ry,-s.anchor[0],-s.anchor[1],s.fw,s.fh);
  }
  ctx.restore();
}
function drawFighter(f) {
  const twitch=f.flinch ? f.flinchDir*Math.sin(f.flinch*1.8)*(f.flinch/4)*6 : 0;
  ctx.save();ctx.translate(twitch*camera.zoom,0);
  drawSprite(f, f.clip, f.t, f.x, f.y, f.face, 1, f.white > 0);
  ctx.restore();
  if (DEBUG && f.act && f.act.m.reach) { ctx.strokeStyle = 'red'; ctx.strokeRect(W2S(f.x), Y2S(GROUND - f.y) - 200, f.act.m.reach * f.face * camera.zoom, 150); }
}

function mix(a,b,t) {return a+(b-a)*t;}
function flightAlpha(d) {
  const age=d.age, duration=d.route.hit-d.route.delay;
  const ink=d.route.opacity ?? (.60+.30*Math.sin(age*.36+2.1));
  return ink*ease((age+.6)/4)*(1-ease((age-duration)/dissolveTicks));
}

// Use the fighter roots for the horizontal camera projection and the same
// local scale as the filmed hand. Rotating the phone keeps both contacts pinned.
function flightCurve(d) {
  const z=camera.zoom,dir=d.cast.dir,target=flightTarget(d);
  const start={x:W2S(d.origin.root)/z+d.origin.offset,y:d.origin.y-GROUND};
  const end={x:W2S(target.x)/z,y:target.y-GROUND};
  const span=(end.x-start.x)*dir;
  const top=(view.portrait?view.arenaTop:84)-view.floor;
  const crest=Math.max(-CHAR_PX*1.49,top/z+85);
  const backRoom=dir>0 ? VW/z-end.x : end.x;
  const beyond=clamp(backRoom-112,19,111);
  const point=(fraction,y,extra=0)=>({x:start.x+dir*(span*fraction+extra),y});
  let entry,mid,pre,post;
  const at=(x,y)=>({x,y});
  const blend=(a,b,t)=>at(mix(a.x,b.x,t),mix(a.y,b.y,t));
  const bez=(a,b,c,e,t)=>blend(blend(blend(a,b,t),blend(b,c,t),t),blend(blend(b,c,t),blend(c,e,t),t),t);
  switch(d.route.name) {
    case 'upper':
      mid=point(.23,crest); pre=[point(.025,start.y-40),point(.11,crest),mid];
      entry=point(.61,mix(crest,end.y,.31));
      post=[point(.38,crest),blend(entry,end,-.32),entry]; break;
    case 'low':
      mid=point(.55,-54); pre=[point(.13,start.y+25),point(.23,-54),mid];
      entry=point(.86,mix(-36,end.y,.19));
      post=[point(.67,-54),blend(entry,end,-.10),entry]; break;
    case 'rear':
      mid=point(1,Math.min(end.y-140,-362),beyond*.42);
      pre=[point(.35,start.y-48),point(.85,mid.y-47),mid];
      entry=point(1,end.y-26,beyond*.88);
      post=[point(1,mid.y+25,beyond*1.20),blend(entry,end,-.34),entry];break;
    case 'spiral':
      entry=point(.81,end.y-53);
      break;
    default:
      entry=blend(start,end,.84);
  }
  const incoming=t=>{
    if (t>=.7) return blend(entry,end,(t-.7)/.3);
    if (pre) {
      const turn=d.route.name==='rear' ? .48 : .39;
      if (t<turn) return bez(start,...pre,t/turn);
      return bez(mid,...post,(t-turn)/(.7-turn));
    }
    if (d.route.name==='spiral') {
      const s=t/.70, a=s*Math.PI*2;
      const p=blend(start,entry,s), envelope=Math.sin(Math.PI*s)**1.5;
      p.x+=dir*(span*.28+17*Math.sin(a))*envelope;
      p.y+=91*Math.cos(a-Math.PI*.70)*envelope;
      return p;
    }
    return blend(start,entry,1-(1-t/.70)**1.75);
  };
  const entryDx=end.x-entry.x,entryDy=end.y-entry.y,len=Math.hypot(entryDx,entryDy)||1;
  return t=>{
    if (t<=1) return incoming(clamp(t,0,1));
    const outgoing=ease((t-1)*(d.route.hit-d.route.delay)/dissolveTicks)*70;
    return at(end.x+entryDx/len*outgoing,end.y+entryDy/len*outgoing);
  };
}
function drawPalmWake(d,curve,t,alpha) {
  const duration=d.route.hit-d.route.delay;
  const from=Math.max(0,t-.48),to=Math.min(t,1.08);
  if (to<=from || d.age<2) return;
  const points=[];
  for(let i=0;i<=18;i++){
    const u=mix(from,to,i/18),p=curve(u),q=curve(u+.002);
    const length=Math.hypot(q.x-p.x,q.y-p.y)||1;
    const taper=Math.sin(Math.PI*i/18)**.8;
    points.push({x:p.x,y:p.y,nx:-(q.y-p.y)/length,ny:(q.x-p.x)/length,w:taper*d.route.size*(6+4*Math.sin(u*9)**2)});
  }
  ctx.save();ctx.translate(0,view.floor);ctx.scale(camera.zoom,camera.zoom);
  ctx.globalCompositeOperation='screen';
  // The translucent wake fades off the wrist as the filmed tail clears it.
  for (const [width,ink,color] of [[1.8,.11,'#eba54c'],[.86,.20,'#ffe195']]) {
    ctx.globalAlpha=alpha*ink*ease(d.age/9)*(1-ease((d.age-duration)/10));
    ctx.fillStyle=color;ctx.beginPath();
    for(let i=0;i<points.length;i++){
      const p=points[i];ctx[i?'lineTo':'moveTo'](p.x+p.nx*p.w*width,p.y+p.ny*p.w*width);
    }
    for(let i=points.length-1;i>=0;i--){
      const p=points[i];ctx.lineTo(p.x-p.nx*p.w*width,p.y-p.ny*p.w*width);
    }
    ctx.closePath();ctx.fill();
  }
  ctx.restore();
}
function drawDragon(d) {
  if (!d.origin) return;
  const age=d.age, duration=d.route.hit-d.route.delay, t=age/duration;
  const alpha=flightAlpha(d);
  if (alpha<.002) return;
  const curve=flightCurve(d), nose=curve(t), before=curve(Math.max(0,t-.014)), after=curve(t+.014);
  const unit=(a,b)=>{const dx=b.x-a.x,dy=b.y-a.y,h=Math.hypot(dx,dy);return h>.001?{x:dx/h,y:dy/h}:{x:d.cast.dir,y:0};};
  drawPalmWake(d,curve,t,alpha);
  const axis=unit(before,after),dir=d.cast.dir;
  const frame=clamp(4+Math.floor(age*.56),0,45),tex=flightSheets[Math.floor(frame/12)];
  if (!tex) return;
  const [tracedRoot,,neck]=flightRig[frame] || [40,154,440];
  const rootX=Math.max(0,tracedRoot-36);
  const joint=Math.max(rootX+1,Math.round(neck)-23),sx=frame%4*640,sy=Math.floor(frame%12/4)*320;
  const samples=[{...nose,s:0}];
  for (let i=1;i<=32;i++) {
    const p=curve(Math.max(0,t-i/40)),prev=samples[samples.length-1];
    samples.push({...p,s:prev.s+Math.hypot(p.x-prev.x,p.y-prev.y)});
    if (i/40>=t) break;
  }
  const distance=samples.at(-1).s;
  const natural=.955*d.route.size;
  const formation=d.route.name==='main' ? 1.20 : .90;
  const scale=natural*ease((age+1)/7)*Math.min(1,(distance+9)/((600-joint)*natural*formation));
  if (scale<.01) return;
  const ghost=d.route.name==='upper'||d.route.name==='rear';
  // Leave sufficient room behind the reversing head. This is foreshortening
  // along the direction of travel; the filmed head and neck retain their girth.
  const safeX=axis.x>0 ? nose.x : VW/camera.zoom-nose.x;
  const safeY=axis.y>0 ? nose.y+(view.floor-12)/camera.zoom : (VH-view.floor-12)/camera.zoom-nose.y;
  const room=Math.max(3,Math.min((safeX-25*scale)/Math.max(.01,Math.abs(axis.x)),(safeY-18*scale)/Math.max(.01,Math.abs(axis.y))));
  const axial=scale*clamp(room/((600-joint)*scale+8),.83,1);
  const nape=(600-joint)*axial;
  const tail=Math.max(.01,Math.min((joint-rootX)*scale*.80,Math.max(29*scale,distance-nape),Math.max(16*scale,room-nape),178*scale));
  const bank=d.route.name==='rear' ? 1-2*ease((t-.57)/.15) : 1;
  const normal={x:-axis.y*dir*bank,y:axis.x*dir*bank};
  function cross(u){
    const s=nape+tail*u;
    let i=0;while(i+2<samples.length && samples[i+1].s<s)i++;
    const a=samples[i],b=samples[i+1],k=clamp((s-a.s)/Math.max(.001,b.s-a.s),0,1);
    const px=mix(a.x,b.x,k)-nose.x,py=mix(a.y,b.y,k)-nose.y;
    return clamp(px*normal.x+py*normal.y,-tail*.48,tail*.48)*ease(u/.72);
  }
  // When the back-bite turns, keep the complete silhouette inside the arena.
  // The nose stays on its path while its trailing body recedes in perspective.
  const z=camera.zoom, noseX=nose.x*z, noseY=view.floor+nose.y*z;
  let perspective=1;
  if (d.route.name==='rear') {
    const pad=9;
    for (const along of [-nape-tail,-nape,40*axial]) {
      for (const across of [-154*scale-tail*.48,166*scale+tail*.48]) {
        const dx=(axis.x*along+normal.x*across)*z,dy=(axis.y*along+normal.y*across)*z;
        if (dx<0) perspective=Math.min(perspective,(noseX-pad)/-dx);
        if (dx>0) perspective=Math.min(perspective,(VW-noseX-pad)/dx);
        if (dy<0) perspective=Math.min(perspective,(noseY-pad)/-dy);
        if (dy>0) perspective=Math.min(perspective,(VH-noseY-pad)/dy);
      }
    }
  }
  ctx.save();
  ctx.translate(noseX,noseY);ctx.scale(perspective,perspective);
  ctx.transform(axis.x*camera.zoom,axis.y*camera.zoom,normal.x*camera.zoom,normal.y*camera.zoom,0,0);
  const tailWidth=Math.max(1,joint-rootX);
  function paint() {
    // All neighbouring strips use the same transverse axis. This keeps the
    // original scales, spines and whiskers continuous as the tail bends.
    let u=1,offset=cross(1);
    for(let x=rootX;x<joint;) {
      const next=Math.min(joint,x+10),v=(joint-next)/tailWidth,dy=cross(v);
      const w=next-x,dx=(u-v)*tail;
      ctx.save();ctx.translate(-nape-u*tail,offset);
      ctx.transform(dx/w,(dy-offset)/w,0,scale,0,0);
      ctx.drawImage(tex,sx+x,sy,w,320,0,-154,w+.18,320);ctx.restore();
      x=next;u=v;offset=dy;
    }
    ctx.drawImage(tex,sx+joint,sy,640-joint,320,-nape,-154*scale,(640-joint)*axial,320*scale);
  }
  if (ghost) {
    ctx.save();ctx.globalCompositeOperation='screen';ctx.globalAlpha=alpha*.16;ctx.translate(-6,-2);paint();ctx.restore();
  }
  ctx.globalAlpha=alpha;paint();
  if(d.route.name==='main' || ghost){
    ctx.globalCompositeOperation='screen';ctx.globalAlpha=alpha*(ghost ? .13 : .26);
    ctx.drawImage(tex,sx+joint,sy,640-joint,320,-nape,-154*scale,(640-joint)*axial,320*scale);
  }
  ctx.restore();
  if (d.end) drawDragonEmbers(d,curve(1),axis,age-duration);
}
function drawDragonEmbers(d,hit,axis,age) {
  const t=clamp(age/dissolveTicks,0,1), z=camera.zoom;
  ctx.save();ctx.translate(hit.x*z,view.floor+hit.y*z);ctx.scale(z,z);
  ctx.globalCompositeOperation='lighter';ctx.globalAlpha=1-ease(t);
  for(let i=0;i<14;i++){
    const a=i*2.4+d.route.hit,r=(12+i%5*5)*Math.sin(t*Math.PI/2);
    const along=t*(24+i%6*10);
    ctx.fillStyle=i%3?'#ffbf57':'#fff4cb';ctx.beginPath();
    ctx.arc(axis.x*along+Math.cos(a)*r,axis.y*along+Math.sin(a)*r,1.3+i%3*.7,0,Math.PI*2);ctx.fill();
  }
  ctx.restore();
}
function drawPalmCharge(f) {
  const a = f.act;
  if (!a?.m.dragon) return;
  const u = clamp(f.t / a.impactAt, 0, 1);
  const fade = 1 - ease((f.t - a.impactAt) / 180);
  if (fade <= 0) return;
  const palm = palmAt(f);
  ctx.save(); ctx.translate(W2S(f.x)+(palm.x-f.x)*camera.zoom,Y2S(palm.y)); ctx.scale(f.face * camera.zoom,camera.zoom);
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
function drawFX() {
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (const g of ghosts) drawSprite(g.f, g.clip, g.t, g.x, g.y, g.face, g.life / 14 * 0.5, false);
  for (const f of F) drawPalmCharge(f);
  for (const p of projs) { if (p.delay > 0) continue; const x = W2S(p.x), y = Y2S(p.y) ;
    const ang = Math.atan2(p.vy, p.vx); ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
    for (let i = 3; i >= 0; i--) { ctx.globalAlpha = 0.25 + (3 - i) * 0.2; ctx.fillStyle = i ? p.color : '#fff';
      const w = p.w * (1 + i * 0.35) * camera.zoom, h = p.h * (1 + i * 0.6) * camera.zoom; ctx.beginPath(); ctx.ellipse(-w * 0.3, 0, w, h / 2, 0, 0, 7); ctx.fill(); }
    ctx.restore(); }
  for (const p of parts) {
    const a = p.t / (p.max || 20);
    if (p.dust) {
      const r=p.r*camera.zoom;
      ctx.save();ctx.translate(W2S(p.x),Y2S(p.y));ctx.scale(1,.34);ctx.globalAlpha=.20*p.t/p.max;
      const dust=ctx.createRadialGradient(0,0,0,0,0,r);
      dust.addColorStop(0,'#e7c595');dust.addColorStop(1,'rgba(200,169,129,0)');
      ctx.fillStyle=dust;ctx.fillRect(-r,-r,2*r,2*r);ctx.restore();
    }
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
  for (const f of F) {
    const L = f.side === 0, x = L ? 26 : VW - 26, w = view.portrait ? VW/2-87 : 500;
    const hpw = w * f.hp / f.d.hp;
    ctx.fillStyle = '#1a1210'; ctx.fillRect(L ? x : x - w, 24, w, 26);
    const g = ctx.createLinearGradient(0, 24, 0, 50); g.addColorStop(0, '#ffde7a'); g.addColorStop(1, '#d8401c');
    ctx.fillStyle = g; ctx.fillRect(L ? x + (w - hpw) : x - w, 24, hpw, 26);
    ctx.strokeStyle = '#e8c98a'; ctx.lineWidth = 2; ctx.strokeRect(L ? x : x - w, 24, w, 26);
    const reaction = f.clip === 'hit' || f.clip === 'knockdown' || f.clip === 'fall';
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
    for (let i = 0; i < 3; i++) { const bar=view.portrait ? 62 : 88, by=view.portrait ? 116 : VH-40;
      const bx = L ? x+i*(bar+4) : x-bar-i*(bar+4), fill = clamp(f.qi / 100 - i, 0, 1);
      ctx.fillStyle = '#222'; ctx.fillRect(bx, by, bar, 14); ctx.fillStyle = fill >= 1 ? f.d.color : '#7a6a50'; ctx.fillRect(bx, by, bar*fill, 14); }
    for (let i = 0; i < 2; i++) { ctx.fillStyle = game.wins[f.side] > i ? '#ffd45a' : '#333'; ctx.beginPath(); ctx.arc(L ? x + w - 12 - i * 22 : x - w + 12 + i * 22, 66, 7, 0, 7); ctx.fill(); }
  }
  ctx.fillStyle = '#fff'; ctx.font = 'bold 44px serif'; ctx.textAlign = 'center'; ctx.fillText(Math.ceil(game.timer / 60), VW / 2, 56);
  if (view.portrait) {
    ctx.fillStyle='rgba(203,178,136,.22)';ctx.fillRect(0,view.arenaTop-1,VW,1);
  }
  if (isTouch && view.portrait) {
    const stick=controlStick(),deck=view.arenaTop+view.arenaHeight;
    const g=ctx.createLinearGradient(0,deck,0,VH);
    g.addColorStop(0,'#352d2c');g.addColorStop(1,'#211b1c');
    ctx.fillStyle=g;ctx.fillRect(0,deck,VW,VH-deck);
    ctx.fillStyle='#8e7659';ctx.fillRect(0,deck,VW,2);
    if (!touch.stick) {
      ctx.strokeStyle='#a48a65';ctx.lineWidth=2;ctx.fillStyle='#332d29';
      ctx.beginPath();ctx.arc(stick.x,stick.y,stick.r,0,7);ctx.fill();ctx.stroke();
      ctx.fillStyle='#685745';ctx.beginPath();ctx.arc(stick.x,stick.y,28,0,7);ctx.fill();
      ctx.fillStyle='#d9c2a1';ctx.font='22px serif';ctx.fillText('‹',stick.x-59,stick.y+6);ctx.fillText('›',stick.x+59,stick.y+6);
    }
  }
  if (isTouch) for (const b of buttons) { ctx.globalAlpha = view.portrait ? .95 : (keys[b.k] ? .55 : .28); ctx.fillStyle = view.portrait ? (keys[b.k] ? '#866033' : b.k==='special' ? '#65503a' : '#342f2d') : '#000'; ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, 7); ctx.fill();
    if (view.portrait) {ctx.strokeStyle=b.k==='special'?'#efc984':'#907c63';ctx.lineWidth=2;ctx.stroke();}
    ctx.globalAlpha = .94; ctx.fillStyle = '#fff'; ctx.font = view.portrait ? 'bold 33px serif' : 'bold 26px serif'; ctx.fillText(b.t, b.x, b.y + 9); ctx.globalAlpha = 1; }
  if (isTouch && touch.stick) { ctx.globalAlpha = 0.3; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(touch.stick.ox, touch.stick.oy, 60, 0, 7); ctx.fill();
    ctx.globalAlpha = 0.6; ctx.beginPath(); ctx.arc(touch.stick.ox + touch.dx * 50, touch.stick.oy + touch.dy * 50, 26, 0, 7); ctx.fill(); ctx.globalAlpha = 1; }
  if (!isTouch) { ctx.globalAlpha = 0.6; ctx.font = '16px sans-serif'; ctx.fillText('A/D 移动 · 按住后退=防御 · W/空格 跳 · J 轻(连按连招) · K 重 · L 技(配合方向) · U 闪身 · I 绝招', VW / 2, VH - 10); ctx.globalAlpha = 1; }
}
function drawCutin() {
  const c = game.cutin; if (!c) return; const f = c.f, p = Math.min(1, c.t / 8);
  ctx.fillStyle = `rgba(0,0,0,${0.65 * p})`; ctx.fillRect(0, 0, VW, VH);
  ctx.save(); ctx.translate(0, VH / 2); ctx.fillStyle = f.d.color; ctx.globalAlpha = 0.9; ctx.fillRect(0, -140 * p, VW, 280 * p); ctx.restore();
  const img = IMG[f.id + '_roar'], dir = f.side ? -1 : 1, slide = (1 - p) * 600 * dir;
  if (img) { const h = 520, w = img.width / img.height * h; ctx.drawImage(img, (f.side ? VW - w - 40 : 40) - slide, VH / 2 - h / 2, w, h); }
  ctx.fillStyle = '#1a0d05'; ctx.font = 'bold 96px serif'; ctx.textAlign = f.side ? 'left' : 'right'; ctx.fillText(f.d.moves.ult.name, f.side ? 80 : VW - 80, VH / 2 + 34);
}
function drawMsg() {
  for (const t of texts) { ctx.globalAlpha = Math.min(1, t.t / 15); ctx.fillStyle = t.c; ctx.font = t.big ? 'bold 34px serif' : 'bold 28px serif'; ctx.textAlign = 'center';
    ctx.strokeStyle = '#000'; ctx.lineWidth = 5; const margin=t.big ? 106 : 28, tx=clamp(W2S(t.x),margin,VW-margin);
    ctx.strokeText(t.text, tx, Y2S(t.y)); ctx.fillText(t.text, tx, Y2S(t.y)); }
  ctx.globalAlpha = 1;
  const m = game.msg; if (!m) return;
  ctx.textAlign = 'center'; ctx.font = m.big ? 'bold 110px serif' : 'bold 48px serif'; ctx.lineWidth = 10; ctx.strokeStyle = '#2a0a00'; ctx.fillStyle = '#ffd45a';
  const x = m.side == null ? VW / 2 : (m.side ? VW - 220 : 220), y = m.big ? VH / 2 : 200;
  ctx.strokeText(m.text, x, y); ctx.fillText(m.text, x, y);
  if (m.sub) { ctx.font = '28px serif'; ctx.fillStyle = '#fff'; ctx.fillText(m.sub, VW / 2, VH / 2 + 70); }
}
function selectionBoxes() {
  const portrait=view.portrait, w=portrait?306:340, h=portrait?462:400;
  const y=portrait ? VH*.48-h/2 : 170;
  return [-1,1].map(sign=>({x:VW/2+sign*(portrait?169:230)-w/2,y,w,h}));
}
function drawSelect() {
  const g=ctx.createLinearGradient(0,0,0,VH);g.addColorStop(0,'#1b1410');g.addColorStop(1,'#3a2418');
  ctx.fillStyle=g;ctx.fillRect(0,0,VW,VH);
  const boxes=selectionBoxes();
  ctx.fillStyle='#ffd45a';ctx.font='bold 72px serif';ctx.textAlign='center';
  ctx.fillText('华山论剑',VW/2,boxes[0].y-60);
  ['qiaofeng','duanyu'].forEach((id,i)=>{
    const {x,y,w,h}=boxes[i],sel=game.pick===i,img=IMG[id+'_bust'];
    ctx.fillStyle=sel?'#6b3a1c':'#2a1d16';ctx.fillRect(x,y,w,h);
    ctx.strokeStyle=sel?'#ffd45a':'#5a4636';ctx.lineWidth=4;ctx.strokeRect(x,y,w,h);
    if (img) {
      const k=Math.min((h-68)/img.height,(w-12)/img.width),iw=img.width*k,ih=img.height*k;
      ctx.drawImage(img,x+(w-iw)/2,y+(h-54-ih)/2,iw,ih);
    }
    ctx.fillStyle='#fff';ctx.font='bold 40px serif';ctx.fillText(CHARS[id].name,x+w/2,y+h-17);
  });
  ctx.fillStyle='#e6d7c1';ctx.font='28px serif';
  ctx.fillText(isTouch?'点选人物开始':'← → 选人，回车开始',VW/2,boxes[0].y+boxes[0].h+78);
}
function draw() {
  ctx.setTransform(view.dpr, 0, 0, view.dpr, 0, 0); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, innerWidth, innerHeight);
  ctx.save(); ctx.setTransform(view.dpr * view.s, 0, 0, view.dpr * view.s, view.dpr * view.ox, view.dpr * view.oy);
  ctx.beginPath(); ctx.rect(0, 0, VW, VH); ctx.clip();
  if (game.mode === 'select') { drawSelect(); ctx.restore(); return; }
  ctx.save(); if (game.shake) ctx.translate(rnd(-1, 1) * game.shake, rnd(-1, 1) * game.shake);
  drawStage();
  const order = dragons.length ? [dragons[0].cast.owner, dragons[0].cast.target] : [...F].sort((a, b) => Number(!!a.act) - Number(!!b.act));
  for (const f of order) drawSprite(f, f.clip, f.t, f.x, f.y, f.face, 1, false, true);
  for (const f of order) {
    // The palm and incoming jaws stay visible. At impact the torso occludes
    // the snout for a moment, then the gold emerges on the far side.
    for (const d of dragons) if (d.cast.target===f && d.end) drawDragon(d);
    drawFighter(f);
  }
  for (const name of ['rear','upper','low','spiral','main']) {
    for (const d of dragons) if (!d.end && d.route.name===name) drawDragon(d);
  }
  drawFX(); drawMsg(); ctx.restore();
  if (game.flash) { ctx.fillStyle = `rgba(255,255,255,${game.flash / 8})`; ctx.fillRect(0, 0, VW, VH); }
  drawHUD(); drawCutin(); ctx.restore();
}

/* ---------------- 启动 ---------------- */
(async () => {
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, cv.width, cv.height);
  await Promise.all([loadChar('qiaofeng'), loadChar('duanyu'), loadStage(), loadSkillEffects()]);
  // 选人界面左右滑动
  let sx = null; cv.addEventListener('touchstart', e => { if (game.mode === 'select') sx = e.touches[0].clientX; });
  cv.addEventListener('touchend', e => { if (game.mode === 'select' && sx != null) { const dx = (e.changedTouches[0].clientX - sx); if (Math.abs(dx) > 40) game.pick ^= 1; else {pickAt(toView(e.changedTouches[0])); pressed.start = true;} sx = null; } });
  requestAnimationFrame(tick);
})();
})();

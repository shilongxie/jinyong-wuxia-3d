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
      shaoshang: { name: '少商剑', clip: 'shaoshang', proj: { speed: 14, dmg: 110, w: 90, h: 26 }, cd: 80 },
      shangyang: { name: '商阳剑', clip: 'shangyang', proj: { speed: 22, dmg: 28, w: 60, h: 10, count: 3, gap: 6 }, cd: 60 },
      shaoze:    { name: '少泽剑', clip: 'shaoze', proj: { speed: 15, dmg: 80, w: 70, h: 18, angle: -0.75, launch: 14 }, cd: 90 },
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
  try { list = await (await fetch(`data/sprites/${id}/index.json?v=duan-swords-1`)).json(); } catch (e) { }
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
  const reach = move.grab || (move.beam ? STAGE_W : move.high ? 530 : 820);
  const aim = clamp(dir * (target.x - origin.x), 70, reach);
  const handRise = Math.min(28, aim * .20);
  const slope = clamp((GROUND - target.y - CHAR_PX * .64 - origin.y + handRise) / aim, -.68, .55);
  dragons.push({ owner: f, target, move, origin, dir, age: 0, aim, slope, handRise,
    reach: Math.max(40, reach - dir*(origin.x-f.x)), speed: move.beam ? 26 : move.grab ? 17 : 21,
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
          applyHit(d.owner, o, hit, {unblockable: Boolean(m.grab || m.beam), contact: {x:d.x+(p.x-d.x)*u,y:noseY,dir:d.dir}});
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
let isTouch = matchMedia('(pointer:coarse)').matches;
function toView(t) { const r = cv.getBoundingClientRect(); return { x: (t.clientX - r.left - view.ox) / view.s, y: (t.clientY - r.top - view.oy) / view.s }; }
function handleTouches(e) {
  e.preventDefault(); isTouch = true;
  const now = {}; let stick = null;
  for (const t of e.touches) {
    const p = toView(t);
    if (p.x < VW * 0.45) { stick = stick || { id: t.identifier, p }; continue; }
    for (const b of BTNS) if (Math.hypot(p.x - b.x, p.y - b.y) < b.r * 1.25) now[b.k] = true;
  }
  for (const b of BTNS) { if (now[b.k] && !touch.btn[b.k]) pressed[b.k] = true; touch.btn[b.k] = !!now[b.k]; keys[b.k] = !!now[b.k]; }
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
cv.addEventListener('mousedown', e => { if (game.mode === 'select') { const r = cv.getBoundingClientRect(), x = (e.clientX - r.left - view.ox) / view.s; if (x > 300 && x < 980 && Math.abs(x - VW / 2) > 60) game.pick = x > VW / 2 ? 1 : 0; } pressed.start = true; });

/* ---------------- 战斗对象 ---------------- */
let F = [], projs = [], parts = [], texts = [], ghosts = [];
let previewSixSwords=/(?:^|[?&])preview=liumai(?:&|$)/.test(location.search);
let game = { mode: 'select', pick: previewSixSwords ? 1 : 0, round: 1, wins: [0, 0], timer: 99 * 60, hitstop: 0, shake: 0, slow: 0, cutin: null, msg: null, flash: 0, diff: 1 };
const camera = { x: STAGE_W / 2, zoom: 1 };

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
  if (m.cd && (f.cd[key] || 0) > 0) return false;
  if (m.cost && f.qi < m.cost) return false;
  if (m.cost) f.qi -= m.cost;
  if (m.cd) f.cd[key] = m.cd;
  f.act = { key, m, impactAt: impactMs(f, m.clip), len: clipLen(f, m.clip), fired: false, dashLeft: m.dash || 0 };
  if (m.six || m.proj) {
    const count = m.six ? SWORD_COLORS.length : m.proj.count || 1;
    const pool = SWORD_COLORS.filter(color => count > 1 || color !== f.lastSingleColor);
    f.act.swordColors = Array.from({ length: count }, () => {
      const index = Math.floor(Math.random() * pool.length);
      return pool.splice(index, 1)[0];
    });
  }
  if (m.dragon) {
    f.act.impactAt = 12 / 30 * 1000;
    f.act.dashLeft = Math.min(m.dash || 0, Math.max(0, (opp(f).x-f.x)*f.face-345));
  }
  let pose=m.clip;
  if (f.id==='duanyu' && !spr(f,pose)) {
    if (m.proj) pose='ult';
    else if (key==='light2') pose='light1';
    else if (key==='light3') pose='heavy';
    else if (key==='dash') pose='walk';
  }
  setClip(f,pose,'attack'); f.hitDone = false;
  if (m.name) callout(f, m.name);
  if (key === 'ult' && !m.dragon && !m.six) startCutin(f);
  if (key === 'dash') { const dir = (keysFor(f).left ? -1 : keysFor(f).right ? 1 : f.face); f.act.dir = dir; f.inv = m.inv; }
  return true;
}
function keysFor(f) { return f.cpu ? f.ai.keys || {} : keys; }

/* ---------------- 判定与受击 ---------------- */
function applyHit(att, def, m, opts = {}) {
  if (def.inv > 0 || def.state === 'ko') return;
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
  if (blocking && !opts.unblockable) {
    def.hp -= Math.round(m.dmg * 0.1); setClip(def, 'block', 'block'); def.stun = 14; def.vx = -def.face * 5;
    spawnSpark(def, '#ffffff', 8, true, opts.contact); game.hitstop = 4; att.qi = Math.min(300, att.qi + 4); return;
  }
  def.hp -= m.dmg; def.white = 5; def.qi = Math.min(300, def.qi + 6); att.qi = Math.min(300, att.qi + 10);
  const dir = Math.sign(def.x - att.x) || att.face;
  def.vx = dir * (m.kb || 4);
  if (m.launch || (m.knock && def.y > 0) || def.y > 0) { def.vy = m.launch || 9; def.y = Math.max(def.y, 1); }
  if (m.knock || m.launch || def.hp <= 0) { setClip(def, 'knockdown', 'knock'); def.stun = 70; }
  else { setClip(def, 'hit', 'hit'); def.stun = m.stun || 16; }
  def.reactionTicks = def.stun; def.act = null;
  att.comboCount = att.comboTimer > 0 ? att.comboCount + 1 : 1; att.comboTimer = 60;
  if (att.comboCount >= 2) game.msg = { t: 50, text: att.comboCount + ' 连击', side: att.side };
  game.hitstop = m.hitstop || (m.dmg > 200 ? 16 : m.dmg > 90 ? 9 : 5);
  game.shake = Math.max(game.shake, m.shake || (m.dmg > 60 ? 6 : 2));
  spawnSpark(def, opts.color || att.d.color, m.dmg > 60 ? 24 : 12, false, opts.contact);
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
function swordHand(f) {
  const s=spr(f,'ult');
  if (!s?.finger) return {x:f.x+f.face*105,y:GROUND-f.y-CHAR_PX*.65};
  const i=poseIndex(f,s,f.t);
  const [u,v]=s.finger[i];
  return {x:f.x+(u-s.anchor[0])*CHAR_PX/s.charH*f.face,y:GROUND-f.y+(v-s.anchor[1])*CHAR_PX/s.charH};
}
function fireSixSwords(f,m) {
  const hand=swordHand(f), group={hit:false};
  const hit={dmg:m.dmg,kb:26,launch:16,knock:true,shake:12,hitstop:8};
  // Lanes open progressively from one fingertip; each blade stays in the side view.
  const offsets=[-10,13,-34,35,-58,58];
  for(const [i,lane] of offsets.entries()) {
    projs.push({owner:f,group,sword:true,dir:f.face,x:hand.x,y:hand.y,origin:hand,age:0,
      lane,delay:i*2,vx:(33-i*.6)*f.face,vy:0,w:18,h:12,life:78,m:hit,index:i,color:f.act.swordColors[i]});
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
  const length=(p.group ? 200+idx%3*18 : p.w>70 ? 208 : 153)*scale;
  const height=(p.group ? 38 : p.w>70 ? 49 : 38)*scale;
  const growth=ease((age+1)/7);
  const reach=Math.min(length*(.34+.66*growth),Math.max(2,Math.hypot(p.x-p.origin.x,p.y-p.origin.y)*scale+3));
  ctx.save();ctx.translate(W2S(p.x),Y2S(p.y));ctx.scale(Math.sign(p.vx),1);
  ctx.rotate(Math.atan2(p.vy,Math.abs(p.vx)));
  ctx.globalCompositeOperation='screen';ctx.globalAlpha=p.group ? .84+.16*(idx%2) : .97;
  ctx.drawImage(atlas,frame%6*cellW,Math.floor(frame/6)*cellH,cellW,cellH,-reach,-height*.5,reach,height);
  ctx.restore();return true;
}
function fireProj(f, m) {
  const p = m.proj, n = p.count || 1, hand=swordHand(f);
  if (n === 1) f.lastSingleColor = f.act.swordColors[0];
  for (let i = 0; i < n; i++) projs.push({ owner: f, sword:true, origin:hand, age:0, x:hand.x, y:hand.y, vx: Math.cos(p.angle || 0) * p.speed * f.face,
    vy: Math.sin(p.angle || 0) * p.speed, w: p.w, h: p.h, color: f.act.swordColors[i], delay: i * (p.gap || 0), life: 90, m: { dmg: p.dmg, kb: 6, stun: 22, launch: p.launch, knock: !!p.launch } });
}
function fireBeam(f, m) {
  if (m.six) { fireSixSwords(f,m); return; }
  // 大招：全屏光波，正前方无视距离命中
  const o = opp(f); const inFront = (o.x - f.x) * f.face > 0;
  parts.push({ beam: true, x: f.x + f.face * 90, y: GROUND - CHAR_PX * 0.6, dir: f.face, t: 40, max: 40, c: m.beam, six: m.six });
  game.shake = 22; game.flash = 6;
  if (inFront) { o.inv = 0; applyHit(f, o, { dmg: m.dmg, kb: 26, launch: 16, knock: true, shake: 20, hitstop: 20 }, { unblockable: true }); }
}

/* ---------------- 每帧逻辑 ---------------- */
function updateFighter(f, dt) {
  const o = opp(f), k = keysFor(f), pr = f.cpu ? (f.ai.pressed || {}) : pressed;
  if (f.cd) for (const c in f.cd) if (f.cd[c] > 0) f.cd[c]--;
  if (f.inv > 0) f.inv--; if (f.white > 0) f.white--; if (f.comboTimer > 0) f.comboTimer--;
  f.t += dt;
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
  def.state = 'ko'; setClip(def, 'knockdown'); def.vy = 14; def.vx = att.face * 10; def.y = 1;
  game.slow = 70; game.msg = { t: 150, text: 'K.O.', big: true };
  att.act = null;
  game.mode = 'ko'; game.winner = att; game.koTicks = 144;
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
  projs = []; parts = []; texts = []; ghosts = []; dragons = []; game.koTicks = 0;
  game.timer = 99 * 60; game.mode = 'intro'; game.msg = { t: 90, text: '第 ' + game.round + ' 回合', big: true };
  setTimeout(() => { game.mode = 'fight'; game.msg = { t: 50, text: '开 战', big: true }; }, 1500);
}
function startMatch(pickId) {
  const other = pickId === 'qiaofeng' ? 'duanyu' : 'qiaofeng';
  F = [makeFighter(pickId, 0, false), makeFighter(other, 1, true)];
  game.round = 1; game.wins = [0, 0]; startRound();
  if (previewSixSwords && pickId==='duanyu') {
    F[0].qi=300;
    previewSixSwords=false;
  }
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
  if (game.hitstop > 0) { game.hitstop--; for (const k in pressed) delete pressed[k]; return; }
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
    const previousX=p.age===0 && p.sword ? p.owner.x : p.x;
    p.x += p.vx; p.y += p.vy; p.life--;p.age++;
    if (p.group) p.y=p.origin.y+p.lane*ease(Math.abs(p.x-p.origin.x)/220);
    const o = opp(p.owner); const oy = GROUND - o.y - CHAR_PX * 0.55;
    const nearX=o.x>=Math.min(previousX,p.x)-28 && o.x<=Math.max(previousX,p.x)+28;
    if (nearX && Math.abs(p.y-oy)<CHAR_PX*.5 && o.state!=='ko' && o.inv<=0 && !p.group?.hit) {
      applyHit(p.owner,o,p.m,{proj:true,unblockable:!!p.group,color:p.color});
      if (p.sword) parts.push({swordBurst:true,x:o.x,y:clamp(p.y,GROUND-o.y-CHAR_PX,GROUND-o.y-18),
        dir:Math.sign(p.vx),size:p.group?210:130,t:16,max:16,color:p.color});
      if (p.group) p.group.hit=true;
      else p.life=0;
    }
  }
  projs = projs.filter(p => p.life > 0 && p.x > 0 && p.x < STAGE_W);
  for (const p of parts) { if (p.delay > 0) { p.delay--; continue; } p.t--; if (p.line) { p.x += p.vx; p.y += p.vy; p.vx *= 0.9; p.vy *= 0.9; } if (p.ring) p.r += p.grow; }
  parts = parts.filter(p => p.t > 0); texts.forEach(t => { t.t--; t.y -= t.big ? 0.3 : 1; }); texts = texts.filter(t => t.t > 0);
  ghosts.forEach(g => g.life--); ghosts = ghosts.filter(g => g.life > 0);
  if (game.msg && --game.msg.t <= 0) game.msg = null;
  if (game.shake > 0) game.shake *= 0.85; if (game.shake < 0.5) game.shake = 0; if (game.flash > 0) game.flash--;
  // 镜头：跟随两人中点，距离近时推近
  const mid = (F[0].x + F[1].x) / 2, gap = Math.abs(F[0].x - F[1].x);
  camera.x += (mid - camera.x) * 0.12;
  const wantZoom = clamp(1.25 - (gap - 250) / 1400, 0.95, 1.25);
  camera.zoom += (wantZoom - camera.zoom) * 0.06;
}

/* ---------------- 绘制 ---------------- */
const view = { s: 1, ox: 0, oy: 0 };
function resize() {
  const dpr = Math.min(devicePixelRatio || 1, 2); cv.width = innerWidth * dpr; cv.height = innerHeight * dpr;
  const s = Math.min(innerWidth / VW, innerHeight / VH); view.s = s; view.ox = (innerWidth - VW * s) / 2; view.oy = (innerHeight - VH * s) / 2; view.dpr = dpr;
}
addEventListener('resize', resize); resize();
const W2S = x => (x - camera.x) * camera.zoom + VW / 2;
const Y2S = y => (y - GROUND) * camera.zoom + GROUND;

function drawStage() {
  const far = IMG.stage_far, mid = IMG.stage_mid, near = IMG.stage_near;
  if (far) drawLayer(far, 0.2, 0); else {
    const g = ctx.createLinearGradient(0, 0, 0, VH); g.addColorStop(0, '#2b3f63'); g.addColorStop(0.55, '#e7b98a'); g.addColorStop(1, '#6b4a3a');
    ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH);
    ctx.fillStyle = '#f6e3c4'; ctx.beginPath(); ctx.arc(VW * 0.72 - (camera.x - STAGE_W / 2) * 0.05, 210, 60, 0, 7); ctx.fill();
    mountains(0.15, 360, '#58607a', 7); mountains(0.35, 450, '#3e4459', 11);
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
  if (f.act && s.id===f.clip && f.clip!==f.act.m.clip && s.impact!=null) {
    const release=f.act.impactAt;
    i=t<release ? Math.floor(s.impact*t/release) :
      s.impact+Math.floor((s.frames-1-s.impact)*clamp((t-release)/(f.act.len-release),0,1));
  }
  if (s.id==='walk' && f.id==='duanyu' && f.state==='walk') {
    const k=keysFor(f);
    if (f.face>0 ? k.left : k.right) i=s.frames-1-i;
  }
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
function drawFX() {
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (const g of ghosts) drawSprite(g.f, g.clip, g.t, g.x, g.y, g.face, g.life / 14 * 0.5, false);
  for (const f of F) { drawPalmCharge(f);drawSwordCharge(f); }
  for (const p of projs) { if (p.delay > 0) continue; if (p.sword && drawSword(p)) continue; const x = W2S(p.x), y = Y2S(p.y) ;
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
  for (const f of F) {
    const L = f.side === 0, x = L ? 30 : VW - 30, w = 500;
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
    for (let i = 0; i < 3; i++) { const bx = L ? x + i * 92 : x - 88 - i * 92, fill = clamp(f.qi / 100 - i, 0, 1);
      ctx.fillStyle = '#222'; ctx.fillRect(bx, VH - 40, 88, 14); ctx.fillStyle = fill >= 1 ? f.d.color : '#7a6a50'; ctx.fillRect(bx, VH - 40, 88 * fill, 14); }
    for (let i = 0; i < 2; i++) { ctx.fillStyle = game.wins[f.side] > i ? '#ffd45a' : '#333'; ctx.beginPath(); ctx.arc(L ? x + 480 - i * 22 : x - 480 + i * 22, 66, 7, 0, 7); ctx.fill(); }
  }
  ctx.fillStyle = '#fff'; ctx.font = 'bold 44px serif'; ctx.textAlign = 'center'; ctx.fillText(Math.ceil(game.timer / 60), VW / 2, 56);
  if (isTouch) for (const b of BTNS) { ctx.globalAlpha = keys[b.k] ? 0.55 : 0.28; ctx.fillStyle = '#000'; ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, 7); ctx.fill();
    ctx.globalAlpha = 0.8; ctx.fillStyle = '#fff'; ctx.font = 'bold 26px serif'; ctx.fillText(b.t, b.x, b.y + 9); ctx.globalAlpha = 1; }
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
    ctx.strokeStyle = '#000'; ctx.lineWidth = 5; ctx.strokeText(t.text, W2S(t.x), Y2S(t.y)); ctx.fillText(t.text, W2S(t.x), Y2S(t.y)); }
  ctx.globalAlpha = 1;
  const m = game.msg; if (!m) return;
  ctx.textAlign = 'center'; ctx.font = m.big ? 'bold 110px serif' : 'bold 48px serif'; ctx.lineWidth = 10; ctx.strokeStyle = '#2a0a00'; ctx.fillStyle = '#ffd45a';
  const x = m.side == null ? VW / 2 : (m.side ? VW - 220 : 220), y = m.big ? VH / 2 : 200;
  ctx.strokeText(m.text, x, y); ctx.fillText(m.text, x, y);
  if (m.sub) { ctx.font = '28px serif'; ctx.fillStyle = '#fff'; ctx.fillText(m.sub, VW / 2, VH / 2 + 70); }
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
  ctx.setTransform(view.dpr, 0, 0, view.dpr, 0, 0); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, innerWidth, innerHeight);
  ctx.save(); ctx.setTransform(view.dpr * view.s, 0, 0, view.dpr * view.s, view.dpr * view.ox, view.dpr * view.oy);
  ctx.beginPath(); ctx.rect(0, 0, VW, VH); ctx.clip();
  if (game.mode === 'select') { drawSelect(); ctx.restore(); return; }
  ctx.save(); if (game.shake) ctx.translate(rnd(-1, 1) * game.shake, rnd(-1, 1) * game.shake);
  drawStage();
  const order = dragons.length ? [dragons[0].owner, dragons[0].target] : [...F].sort((a, b) => Number(!!a.act) - Number(!!b.act));
  for (const f of order) drawSprite(f, f.clip, f.t, f.x, f.y, f.face, 1, false, true);
  for (const d of dragons) { drawDragonLight(d); drawDragon(d,-1); drawDragon(d,1); }
  // The jaw emerges from the palm in front of the caster and passes behind
  // the struck silhouette. It becomes visible on the far side of the body.
  for (const f of order) {
    for (const d of dragons) if (d.target === f) drawDragon(d,0);
    drawFighter(f);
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
  cv.addEventListener('touchend', e => { if (game.mode === 'select' && sx != null) { const dx = (e.changedTouches[0].clientX - sx); if (Math.abs(dx) > 40) game.pick ^= 1;
      else {const p=toView(e.changedTouches[0]);if(p.y>=170 && p.y<=570 && Math.abs(p.x-VW/2)>60) game.pick=p.x>VW/2?1:0;pressed.start=true;} sx = null; } });
  requestAnimationFrame(tick);
})();
})();

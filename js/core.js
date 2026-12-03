/* =====================================================================
 * core.js —— 飞天版游戏逻辑（纯逻辑，不含画面）
 * 单位：米、帧（60 帧 = 1 秒）。Y 向上，地面 y=0，擂场是半径 26 米的圆，高度上限 18 米。
 * 两人始终互相锁定：前后 = 靠近/远离对手，左右 = 绕着对手转圈，升/降 = 轻功飞行。
 * 画面层（view.js / fx.js）只读这里的状态，不改数值。
 * ===================================================================== */
'use strict';
window.WX = {};
(function () {
const GROUND = true, ARENA = 11, CEIL = 5; // 地面版：不能飞，只能跳；场地更小，镜头更近
const GAME_SPEED = 0.8, INPUT_BUFFER = 20, ACTION_SCALE = 1.3;
// Keep the longer reactions readable without making four health layers take several minutes.
const DAMAGE_SCALE = 2.55;
const HPX = 4, SPMAX = 100, SPCOST = 50; // 血量倍数：血条分四层，每层等于 chars.js 里写的 hp
const rand = (a, b) => a + Math.random() * (b - a), clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t, pick = a => a[Math.floor(Math.random() * a.length)];
// 向量小工具（普通对象 {x,y,z}）
const v3 = (x, y, z) => ({ x, y, z }), add = (a, b) => v3(a.x + b.x, a.y + b.y, a.z + b.z), sub = (a, b) => v3(a.x - b.x, a.y - b.y, a.z - b.z),
  mul = (a, s) => v3(a.x * s, a.y * s, a.z * s), dot = (a, b) => a.x * b.x + a.y * b.y + a.z * b.z, len = a => Math.hypot(a.x, a.y, a.z),
  norm = a => { const l = len(a) || 1; return v3(a.x / l, a.y / l, a.z / l); }, cp = a => v3(a.x, a.y, a.z), UP = v3(0, 1, 0);
function distPS(p, a, b) { const ab = sub(b, a), t = clamp(dot(sub(p, a), ab) / (dot(ab, ab) || 1), 0, 1); return len(sub(p, add(a, mul(ab, t)))); }

const G = { phase: 'select', diff: 1, F: [], hits: [], texts: [], shake: 0, cine: null, hitstop: 0, slow: 0, flash: 0, banner: null, bigText: null,
  round: 1, wins: [0, 0], bestCombo: [0, 0], timer: 0, frame: 0, introT: 0, koT: 0, winner: -1, sel: [0, 1] };
const EV = { h: {}, on(t, f) { (this.h[t] = this.h[t] || []).push(f); }, emit(t, d) { (this.h[t] || []).forEach(f => f(d)); } };
const burst = (p, c, n) => EV.emit('burst', { p: cp(p), c, n });
const sfx = t => EV.emit('sfx', t);

/* 身体位置 */
const center = f => v3(f.p.x, f.p.y + 0.62 * f.scale, f.p.z);
const headP = f => v3(f.p.x, f.p.y + 1.25 * f.scale, f.p.z);
const dirTo = (f, o) => norm(sub(center(o), center(f)));
const flatDir = (f, o) => { const d = v3(o.p.x - f.p.x, 0, o.p.z - f.p.z); return len(d) < 0.01 ? v3(Math.sin(f.yaw + Math.PI / 2), 0, Math.cos(f.yaw + Math.PI / 2)) : norm(d); };
const rightOf = fd => v3(-fd.z, 0, fd.x);
const hand = f => add(add(center(f), mul(dirTo(f, f.opp), 0.42 * f.scale)), v3(0, 0.3 * f.scale, 0));
const dist = (f, o) => len(sub(center(o), center(f)));
function floatText(p, text, c, size) { G.texts.push({ p: cp(p), text, c, size: size || 20, life: 50, max: 50 }); }
function callout(f, text, c) { floatText(add(headP(f), v3(0, 0.35, 0)), '「' + text + '」', c, 26); }

/* ---------------- 招式工具 ---------------- */
function act(f, dur, pose, ev = {}, opt = {}) {
  const scale = f.def.anime ? 1 : ACTION_SCALE;
  const frame = t => Math.ceil(t * scale);
  f.action = { hasActive:false,dur: frame(dur), t: 0, pose, clip: opt.clip, ult: f.castingUlt,
    ev: Object.fromEntries(Object.entries(ev).map(([t, fire]) => [frame(t), fire])),
    startup: frame(opt.startup ?? Math.min(...Object.keys(ev).map(Number),dur*.3)),cancel: frame(opt.cancel ?? dur * .65),
    move: opt.move && (t => opt.move(t / scale)), end: opt.end };
}
function addHit(h) { h.action=h.owner.action;if(h.action)h.action.hasActive=true;
 if(h.basic&&h.action?.rush&&!h.owner.def.anime){const st=h.action.rush;
  if(st<=2){h.stun=Math.max(h.stun||0,Math.ceil(h.action.dur*.75)+12);h.kb=.06;h.react=st===1?'hit_head':'hit_body';}
  else{const back=h.owner.input.back||h.owner.input.my<-.5;h.react=back?'stagger_back':'knockdown';h.kb=back?.22:.42;h.stun=back?40:70;h.finisher=true;}
 }
  h.ult = h.owner.castingUlt || h.owner.action?.ult; h.ultToken = h.owner.ultToken; h.hitList = new Set(); h.t = 0; h.max = h.life; h.trail = []; h.seed = Math.random() * 99; h.id = ++addHit.n; G.hits.push(h); return h; }
addHit.n = 0;
// melee：出招者面前的球形判定（自动对准对手）。reach 前伸距离、r 半径、dy 高度（按身高比例）
function melee(f, o) { return addHit(Object.assign({ owner: f, kind: 'melee', reach: 0.9, r: 0.6, dy: 0.62, life: 5, dmg: 30, stun: 16, kb: 0.08, cat: 'fist' }, o)); }
function meleeCenter(h) { const f = h.owner; return add(v3(f.p.x, f.p.y + h.dy * f.scale, f.p.z), mul(dirTo(f, f.opp), h.reach)); }
// proj：飞行气劲 / 暗器。speed 米/帧，homing 每帧最大转向（弧度）
function proj(f, o) {
  const h = Object.assign({ owner: f, kind: 'proj', speed: 0.5, r: 0.3, life: 150, stun: 18, kb: 0.15, grav: 0, cat: 'qi' }, o);
  h.pos = o.pos ? cp(o.pos) : hand(f);
  h.speed *= 0.8;
  h.vel = o.vel ? mul(o.vel, 0.8) : mul(norm(add(dirTo(f, f.opp), o.spread || v3(0, 0, 0))), h.speed);
  EV.emit('projectile', h);
  return addHit(h);
}
// beam：直线光束，track=true 时每帧重新对准对手
function beam(f, o) { const h = addHit(Object.assign({ owner: f, kind: 'beam', len: 30, r: 0.14, life: 10, stun: 12, kb: 0.04, color: '#fff', cat: 'qi' }, o)); h.origin = hand(f); h.dir = o.dir || dirTo(f, f.opp); return h; }
function teleportNear(f, o, offset) { burst(center(f), '#ffffff', 14); const c = center(o); f.p = sub(add(c, offset), v3(0, 0.62 * f.scale, 0)); if (f.p.y > 0.05) f.flying = true; f.p.y = Math.max(0, f.p.y); f.v = v3(0, 0, 0); f.inv = Math.max(f.inv, 6); burst(center(f), '#ffffff', 14); }
function teleportBehind(f, o) { const d = flatDir(f, o); teleportNear(f, o, mul(d, 1.2)); }
const lunge = (f, frames, sp) => t => { if (t < frames && dist(f, f.opp) > 1.1) f.v = mul(dirTo(f, f.opp), sp || 0.14); };
function combo(f, n, gap, dmg, last, col, cat, pose) {
  const ev = {}, sword = cat === 'sword';
  for (let i = 0; i < n; i++) ev[6 + i * gap] = () => melee(f, { dmg, r: 0.62, stun: 15, kb: 0.04, life: 4, cat, fx: sword ? 'slash' : null, color: col });
  ev[6 + n * gap] = () => melee(f, { dmg: last, r: 0.7, stun: 28, kb: 0.45, life: 5, cat, fx: sword ? 'slash' : 'palmhit', color: col });
  act(f, 10 + n * gap + 14, pose || (sword ? 'sword' : 'combo'), ev, { move: lunge(f, n * gap, 0.12) });
}
// 在对手四周 n 个方向生成向中心汇聚的气劲
function surround(f, o, n, R, opt) {
  const c = center(o);
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + rand(0, 0.5), e = rand(-0.3, 0.6), d = v3(Math.cos(a) * Math.cos(e), Math.sin(e), Math.sin(a) * Math.cos(e)), p = add(c, mul(d, R));
    p.y = Math.max(0.3, p.y); proj(f, Object.assign({}, opt, { pos: p, vel: mul(norm(sub(c, p)), opt.speed || 0.3), life: Math.ceil(R / (opt.speed || 0.3)) + 20, noGround: true })); }
}

/* ---------------- 独孤九剑：按来招类别破招反打 ----------------
 * 每个攻击带 cat 类别。被"破招"架势接住时，按类别换成对应的破法：
 * 飞来的东西（气劲、掌风、暗器）→ 原样打回去；近身招式 → 闪身反刺；光束 → 劈开并回敬一道剑气。 */
const BREAK = { sword: '破剑式', blade: '破刀式', staff: '破枪式', whip: '破鞭式', grab: '破索式', palm: '破掌式', fist: '破掌式', hidden: '破箭式', qi: '破气式' };
function doBreak(t, h) {
  const a = h.owner, form = BREAK[h.cat] || '破气式';
  if (t.buffs.parry) t.buffs.parry.t = 0;
  G.slow = 26; G.flash = 1; G.bigText = { text: form, sub: t.def.name + ' · 独孤九剑', t: 60, max: 60 }; sfx('break');
  t.inv = Math.max(t.inv, 22); t.gainQi(5); t.gainSp(20); // 破招成功还攒小绝技气
  const hp = h.kind === 'proj' ? h.pos : h.kind === 'melee' ? meleeCenter(h) : center(t);
  EV.emit('break', { p: cp(hp), form, f: t }); act(t, 18, 'counter', {});
  if (h.kind === 'proj') { // 打回去
    if (form === '破箭式') G.hits.forEach(x => { if (x !== h && x.owner === a && x.kind === 'proj' && x.cat === 'hidden' && len(sub(x.pos, center(t))) < 4) { x.owner = t; x.vel = mul(dirTo(t, a), Math.max(0.6, len(x.vel))); x.homing = 0.1; x.hitList = new Set(); x.unblock = true; x.cat = 'sword'; } }); // 破箭式：周围暗器一起打回去
    h.owner = t; const sp = Math.max(0.55, len(h.vel) * 1.5); h.vel = mul(dirTo(t, a), sp); h.homing = 0.12; h.dmg *= 1.0; h.hitList = new Set(); h.reflected = true; h.unblock = true; h.cat = 'sword';
    floatText(add(hp, v3(0, 0.4, 0)), '反打！', '#ffffff', 22); return 'reflect';
  }
  if (h.kind === 'beam') { h.life = 0; proj(t, { dmg: 70, speed: 0.7, r: 0.5, fx: 'swordwave', color: '#e8f4ff', stun: 30, kb: 0.4, cat: 'sword', breaker: true, unblock: true }); return 'break'; }
  // 近身：闪到对手面前反刺
  teleportNear(t, a, mul(dirTo(a, t), 1.0));
  hurt(a, 45 * t.mul(), t, { stun: 36, kb: 0.45, color: '#e8f4ff', cat: 'sword' }, center(a));
  if (form === '破剑式') { a.setBuff('noSkill', 120, 1); floatText(headP(a), '兵刃被破·2秒不能出招', '#e8f4ff', 18); }
  if (form === '破掌式') { a.setBuff('freeze', 45, 1); floatText(headP(a), '经脉被封', '#e8f4ff', 18); }
  if (form === '破索式') { const s = Math.min(a.qi, 30); a.qi -= s; t.qi = Math.min(100, t.qi + s); }
  return 'break';
}

/* ---------------- 角色实体 ---------------- */
class Fighter {
  constructor(def, side, input) {
    Object.assign(this, { def, side, input, p: v3(0, 0, side ? -.9 : .9), v: v3(0, 0, 0), yaw: 0, flying: false, maxHp: def.anime ? 1000 : def.hp * HPX, hp: def.anime ? 1000 : def.hp * HPX, hpLag: def.anime ? 1000 : def.hp * HPX, qi: G.round > 1 ? 15 : 0, sp: 0,
      state: 'idle', action: null, cd: def.skills.map(() => 0), guardT: 0, dodgeShown: 0, dashCd: 0, passiveCd: 0, buffs: {}, hitstun: 0, tumble: 0, blockstun: 0, inv: 0, combo: 0, comboT: 0,
      dead: false, ghostT: 0, ghosts: [], glow: null, scale: def.scale || 1, chain: 0, chainT: 0, moving: 0 });
  }
  setBuff(k, t, v, c) { const b = this.buffs[k]; this.buffs[k] = { t: Math.max(t, b && b.t > 0 ? b.t : 0), v: Math.max(v || 1, b && b.t > 0 ? b.v : 0), c }; }
  b(k) { const x = this.buffs[k]; return x && x.t > 0 ? x.v : 0; }
  mul() { return this.def.pow * (1 + this.b('power')); }
  gainQi(v) { if (!this.b('noQi') && !this.dead) this.qi = Math.min(100, this.qi + v); }
  gainSp(v) { if (!this.dead) this.sp = Math.min(SPMAX, this.sp + v); } // 小绝技气：只靠平A攒
  update() {
    const o = this.opp, inp = this.input, grounded = this.p.y <= 0.001;
    for (const k in this.buffs) if (this.buffs[k].t > 0) this.buffs[k].t--;
    if (!this.dead) {
      const rg = this.b('regen'); if (rg) this.hp = Math.min(this.maxHp, this.hp + rg / 60);
      const ps = this.b('poison'); if (ps) { this.hp -= ps / 60; if (G.frame % 9 === 0) burst(add(center(this), v3(rand(-0.2, 0.2), rand(-0.3, 0.5), rand(-0.2, 0.2))), this.buffs.poison.c || '#9be15d', 1); }
      const ss = this.b('shengsi'); if (ss) { this.hp -= ss / 60; if (this.buffs.shengsi.t % 110 === 55) { this.setBuff('freeze', 34, 1); this.action = null; floatText(headP(this), '生死符发作！', '#bfefff', 20); } }
      if (this.hp <= 0) ko(this, dirTo(o, this));
      if(!this.def.anime)this.gainQi(0.004);
    }
    ['inv', 'dashCd', 'passiveCd', 'chainT', 'lockT', 'whiteT'].forEach(k => { if (this[k] > 0) this[k]--; });
    for (let i = 0; i < this.cd.length; i++) if (this.cd[i] > 0) this.cd[i]--;
    if (this.dodgeShown > 0) this.dodgeShown--;
    if (this.comboT > 0 && --this.comboT === 0) this.combo = 0;
    if (this.glow && this.glow.t > 0) this.glow.t--;
    this.hpLag = this.hpLag > this.hp ? Math.max(this.hp, this.hpLag - 4) : this.hp;
    let free = false;
    if (this.dead) this.state = 'ko';
    else if (this.b('freeze')) { this.state = 'freeze'; this.action = null; this.v = mul(this.v, 0.8); }
    else if (this.hitstun > 0) { this.reactT=(this.reactT||0)+1;this.hitstun--; this.state = this.tumble > 0 ? 'tumble' : 'hit'; if (this.tumble > 0 && --this.tumble === 0 && this.p.y > 0.3) { this.flying = true; floatText(headP(this), '空中回身', '#cfe7ff', 16); } }
    else if (this.blockstun > 0) { this.blockstun--; this.state = 'block'; this.v = mul(this.v, 0.8); }
    else if (this.action) {
      const a = this.action; a.t++; this.state = 'act';
      if (a.ev[a.t]) a.ev[a.t]();
      if (this.action === a) {
        if (a.move) a.move(a.t); else this.v = v3(this.v.x * 0.8, this.flying ? this.v.y * 0.8 : this.v.y, this.v.z * 0.8);
        if (a.t >= a.cancel) this.tryInputs(true);
        if (this.action === a && a.t >= a.dur) { this.action = null; if (a.end) a.end(); }
      }
    } else free = true;
    if (free) {
      const fd = flatDir(this, o), rt = rightOf(fd), mx = clamp(inp.mx || 0, -1, 1), my = clamp(inp.my || 0, -1, 1);
      if ((inp.guard || inp.autoGuard) && !inp.up) { if (this.state !== 'block') this.guardT = 0; this.guardT++; this.state = 'block';
        if (inp.autoGuard && !inp.guard) {
          const spd=.04*this.def.spd/5*(this.b('slow')?.5:1);
          const tv=add(mul(fd,my*spd),mul(rt,mx*spd));this.v.x=lerp(this.v.x,tv.x,.25);this.v.z=lerp(this.v.z,tv.z,.25);
        } else this.v=mul(this.v,.7);
        if(inp.press.D){delete inp.press.D;const d=inp.dodgeDir||{mx,my};delete inp.dodgeDir;if(this.dashCd<=0)this.startDash(d.mx,d.my);}
        if(!this.action)this.tryInputs(false);
      }
      else {
        const spd = (this.flying ? 0.13 : 0.055) * this.def.spd / 5 * (this.b('haste') ? 1.35 : 1) * (this.b('slow') ? 0.5 : 1);
        let tv = add(mul(fd, my * spd), mul(rt, mx * spd));
        if (Math.abs(mx) > 0.2) tv = add(tv, mul(fd, Math.abs(mx) * spd * 0.12)); // 绕圈时略微向内，避免越转越远
        this.v.x = lerp(this.v.x, tv.x, 0.25); this.v.z = lerp(this.v.z, tv.z, 0.25);
        if (this.flying) { this.v.y = lerp(this.v.y, ((inp.up ? 1 : 0) - (inp.down ? 1 : 0)) * 0.1, 0.25); if (this.p.y <= 0.02 && inp.down) this.flying = false; }
        else if (inp.up && grounded && !this.jumpHeld) { if (!GROUND) this.flying = true; this.v.y = GROUND ? 0.17 : 0.22; this.jumpHeld = GROUND; }
        if (!inp.up) this.jumpHeld = false;
        this.moving = Math.hypot(mx, my);
        this.state = this.flying ? (this.moving > 0.2 ? 'flyMove' : 'fly') : (this.moving > 0.2 ? 'walk' : 'idle');
        if (inp.press.D) { delete inp.press.D; const d=inp.dodgeDir||{mx,my};delete inp.dodgeDir;if (this.dashCd <= 0) this.startDash(d.mx, d.my); }
        if (!this.action) this.tryInputs(false);
      }
    }
    if(this.recoil&&this.hitstun>0){const r=this.recoil;if(r.left<=.0001){this.recoil=null;this.v.x=this.v.z=0;}else{const d=Math.min(r.left,.12);this.v.x=r.dir.x*d;this.v.z=r.dir.z*d;this.v.y=0;r.left-=d;}}
    // Keep the fixed close camera useful: beyond six metres both free fighters
    // close the gap. Backward movement/dodges still work inside this boundary.
    if(!this.dead&&!this.action&&this.hitstun<=0&&dist(this,o)>6){const d=flatDir(this,o);this.v.x=lerp(this.v.x,d.x*.16,.3);this.v.z=lerp(this.v.z,d.z*.16,.3);}
    // 物理
    if (GROUND) this.flying = false;
    const fly = this.flying && !this.dead && this.tumble <= 0;
    if (!fly) this.v.y -= this.tumble > 0 ? 0.008 : 0.016; else if (this.state === 'hit' || this.state === 'freeze') this.v.y *= 0.9;
    if (this.state === 'tumble') this.v = v3(this.v.x * 0.95, this.v.y, this.v.z * 0.95);
    this.p = add(this.p, this.v);
    if (this.p.y < 0) { this.p.y = 0; if(this.airKnock&&this.v.y<-.1){this.airKnock=false;EV.emit('land',{f:this,p:cp(this.p)});this.getUpT=48;this.hitstun=Math.max(this.hitstun,48);this.tumble=0;this.lastReact='get_up';this.reactT=0;this.reactDuration=48;} if ((this.tumble > 0 || this.dead) && this.v.y < -0.12) { this.v.y *= -0.35; burst(this.p, '#c8b89a', 8); G.shake = Math.max(G.shake, 4); } else this.v.y = 0; if (this.flying && this.tumble <= 0 && this.v.y <= 0 && !free) this.flying = this.flying; if (!free) { this.v.x *= 0.85; this.v.z *= 0.85; } }
    if (this.p.y > CEIL) { this.p.y = CEIL; this.v.y = Math.min(0, this.v.y); }
    const hr = Math.hypot(this.p.x, this.p.z); if (hr > ARENA) { const k = ARENA / hr; this.p.x *= k; this.p.z *= k; if (this.tumble > 0) { this.v.x *= -0.5; this.v.z *= -0.5; G.shake = Math.max(G.shake, 6); } }
    if (!this.dead) { const d = sub(o.p, this.p); this.yaw = Math.atan2(-d.z, d.x); }
    if (this.ghostT > 0) { this.ghostT--; if (G.frame % 3 === 0) this.ghosts.push(snap(this)); }
    this.ghosts.forEach(g => g.alpha -= 0.05); this.ghosts = this.ghosts.filter(g => g.alpha > 0);
    for (const k in inp.press) if (--inp.press[k] <= 0) delete inp.press[k];
  }
  // 冲刺：推杆向前 = 疾冲到对手面前；左右 = 侧闪（短暂无敌）；向后 = 后撤
  startDash(mx, my) {
    if(this.def.anime&&WX.AnimeCombat)return WX.AnimeCombat.blink(this,mx,my);
    const f = this, o = this.opp, fd = flatDir(f, o); this.dashCd = 24; sfx('dash'); f.ghostT = 14;
    if (Math.abs(mx) > 0.5 && Math.abs(my) < 0.6) { const d = mul(rightOf(fd), Math.sign(mx)); f.inv = 12; act(f, 16, 'dash', {}, { move: t => { f.v = mul(d, 0.34 * (1 - t / 20)); }, cancel: 10 }); }
    else if (my < -0.5) { const d = mul(fd, -1); f.inv = 8; act(f, 16, 'dash', {}, { move: t => { f.v = mul(d, 0.32 * (1 - t / 20)); }, cancel: 10 }); }
    else act(f, 40, 'flyMove', {}, { cancel: 2, move: t => { if (dist(f, o) < 1.6) { f.action.t = f.action.dur; f.v = v3(0, 0, 0); return; } f.v = mul(dirTo(f, o), 0.42); if (dirTo(f, o).y > 0.3) f.flying = true; } });
  }
  tryInputs(cancel) {
    if(this.def.anime&&WX.AnimeCombat)return WX.AnimeCombat.tryInputs(this,cancel);
    if(this.lockT>0)return;
    const p = this.input.press, ns = this.b('noSkill');
    const current=this.action;
    if(cancel && !current?.confirmed) {
      if(p.L && current?.rush && current.rush<3){delete p.L;this.rush(current.rush+1);}
      return;
    }
    if(cancel && current?.ult)return;
    if (p.U) { delete p.U; if (this.qi >= 100 && !ns) { this.useUlt(); return; } }
    if (p.M) { delete p.M; if (this.sp >= SPCOST && !ns && this.def.mini) { this.useMini(); return; } }
    for (let i = 0; i < this.def.skills.length; i++) if (p['S' + i]) { delete p['S' + i]; if (this.cd[i] <= 0 && !ns) { this.useSkill(i); return; } }
    if(cancel){if(p.L && current?.rush && current.rush<3){delete p.L;this.rush(current.rush+1);}return;}
    if (p.H) { delete p.H; this.basic(true); return; }
    if (p.L) { delete p.L; this.rush(1);
      if(this.input.forwardAttack && this.action){const move=this.action.move,advance=lunge(this,10,.19);this.action.move=t=>{if(move)move(t);advance(t/1.3);};}
      delete this.input.forwardAttack;
    }
  }
  // Both players and AI enter exactly the same action/cancel path.
  rush(stage) {
    if(this.def.anime&&WX.AnimeCombat)return WX.AnimeCombat.light(this,stage);
    const f=this,weapon=f.def.weapon,armed=['sword','heavy','staff'].includes(weapon),last=stage===3;
    const family=weapon==='heavy'?'heavy':armed?'sword':'unarmed';
    const clips={unarmed:['jab','hook','finisher_kick'],sword:['slash_1','slash_2','slash_spin'],heavy:['great_slash_1','great_slash_2','great_slash_3']};
    act(f,last?40:26,armed?'sword':last?'kick':stage===2?'combo':'punch',{
      [last?12:7]:()=>melee(f,{basic:last?2:1,dmg:[0,24,32,58][stage],stun:last?70:32,kb:last?.42:.06,r:.65,reach:.7,life:4,cat:armed?'sword':'fist',fx:armed?'slash':null,finisher:last})
    },{clip:clips[family][stage-1],cancel:last?34:13,move:lunge(f,10,.14)});
    f.action.rush=stage;
  }

  basic(heavy) {
    if(this.def.anime&&WX.AnimeCombat)return heavy?WX.AnimeCombat.heavy(this):WX.AnimeCombat.light(this,1);
    if (this.def.basic) return this.def.basic(this, heavy);
    const f = this, wp = f.def.weapon, armed = wp === 'sword' || wp === 'heavy', cat = armed ? 'sword' : 'fist';
    if (!heavy) { const n = f.chainT > 0 ? (f.chain + 1) % 3 : 0, last = n === 2; f.chain = n; f.chainT = 40;
      act(f, 18, armed ? 'sword' : n === 1 ? 'kick' : 'punch', { 5: () => melee(f, { basic: last ? 1.5 : 1, dmg: last ? 34 : 24, r: 0.6, stun: last ? 24 : 14, kb: last ? 0.22 : 0.05, life: 4, cat, fx: armed ? 'slash' : null }) }, { cancel: 9, move: lunge(f, 6) }); }
    else act(f, 30, armed ? 'sword' : 'kick', { 11: () => melee(f, { basic: 2, dmg: 52, r: 0.72, reach: 0.95, stun: 30, kb: 0.55, life: 5, cat, fx: armed ? 'slash' : 'palmhit', color: '#ffe3a0' }) }, { cancel: 18, move: lunge(f, 8) });
  }
  useSkill(i) { if(this.def.anime&&WX.AnimeCombat)return WX.AnimeCombat.special(this,i);const s = this.def.skills[i]; this.cd[i] = Math.round(s.cd * 60); this.glow = { c: this.def.trim, t: 24 }; callout(this, s.name, this.side ? '#ffb3a0' : '#bfe0ff'); sfx('skill'); s.use(this, this.opp); }
  useMini() { this.sp -= SPCOST; this.inv = Math.max(this.inv, 8); this.glow = { c: '#7fe3ff', t: 36 }; G.hitstop = 4; floatText(add(headP(this), v3(0, 0.55, 0)), '小绝技', '#7fe3ff', 18); callout(this, this.def.mini.name, '#9ff0ff'); sfx('skill'); EV.emit('mini', { f: this }); this.def.mini.use(this, this.opp); }
  useUlt() {
    if(this.def.anime&&WX.AnimeCombat)return WX.AnimeCombat.ultimate(this);
    this.qi=0;this.inv=Math.max(this.inv,14);this.glow={c:'#ffd86b',t:60};
    this.ultToken={shown:false};sfx('ult');EV.emit('ult',{f:this});
    this.castingUlt=true;try{this.def.ult.use(this,this.opp);}finally{this.castingUlt=false;}
  }
}
function snap(f) { return { def: f.def, p: cp(f.p), yaw: f.yaw, scale: f.scale, state: f.state, flying: f.flying, action: f.action ? { pose: f.action.pose, t: f.action.t, dur: f.action.dur } : null, alpha: 0.55 }; }
function ko(t, dir) { if (t.dead) return; t.dead = true; t.hp = 0; t.state = 'ko'; t.action = null; t.flying = false; t.v = add(mul(dir, 0.3), v3(0, 0.25, 0)); t.buffs = {}; sfx('ko'); G.shake = 16; G.slow = 40; }

/* ---------------- 命中 ---------------- */
function hurtSeg(f) { return [add(f.p, v3(0, 0.15 * f.scale, 0)), add(f.p, v3(0, 1.1 * f.scale, 0)), 0.33 * f.scale]; }
function hitTest(h, t) {
  const [A, B, tr] = hurtSeg(t);
  if (h.kind === 'melee') return distPS(meleeCenter(h), A, B) < h.r + tr;
  if (h.kind === 'proj') return distPS(h.pos, A, B) < h.r + tr;
  const E = add(h.origin, mul(h.dir, h.len));
  for (let i = 0; i <= 4; i++) { const q = add(A, mul(sub(B, A), i / 4)); if (distPS(q, h.origin, E) < h.r + tr) return true; }
  return false;
}
function hitSource(h) { return h.kind === 'proj' ? h.pos : h.kind === 'beam' ? h.origin : center(h.owner); }
function applyHit(h, t) {
  const a = h.owner;
  if (t.dead) return 'miss';
  if(t.def.anime&&WX.AnimeCombat?.counter(t,h))return 'counter';
  if (t.inv > 0) { if (t.ghostT > 0 && t.dodgeShown <= 0 && h.owner !== t) { t.dodgeShown = 20; floatText(headP(t), '闪！', '#cfe7ff', 22); t.gainQi(1); sfx('dash'); } return 'miss'; } // 闪身躲过
  if (t.b('parry') && !h.noBreak) { // 独孤九剑：令狐冲的每一式只破对应类别；风清扬（parryCats 为空）样样都破
    if (!t.parryCats || t.parryCats.includes(h.cat)) return doBreak(t, h);
    if (t.missT !== G.frame) { t.missT = G.frame; floatText(headP(t), '破法不对路！', '#ff9a8a', 18); } }
  if (t.b('counter') && !h.noBreak) { // 斗转星移：飞来的打回去，近身的反震
    callout(t, '斗转星移', '#d9b8ff'); burst(center(t), '#c9a0ff', 20); sfx('block'); t.buffs.counter.t = 0;
    if (h.kind === 'proj') { h.owner = t; h.vel = mul(dirTo(t, a), Math.max(0.5, len(h.vel) * 1.2)); h.homing = 0.08; h.dmg *= 1.2; h.hitList = new Set(); return 'reflect'; }
    if (h.kind === 'beam') { h.life = 0; return 'block'; }
    hurt(a, h.dmg * a.mul() * 1.2, t, { stun: 26, kb: 0.35, color: '#c9a0ff' }, center(a)); return 'counter'; }
  if (h.kind === 'melee' && t.b('thorns')) { hurt(a, t.b('thorns'), t, { stun: 12, kb: 0.15, color: '#ffd56b' }, center(a)); floatText(headP(a), '软猬甲！', '#ffd56b', 18); }
  if (t.def.passive === 'wuzhao' && !t.action && t.passiveCd <= 0 && !h.noBreak && Math.random() < 0.25) { t.passiveCd = 480; floatText(headP(t), '剑意自生', '#e8f4ff', 18); return doBreak(t, h); }
  const hp = h.kind === 'melee' ? meleeCenter(h) : h.kind === 'proj' ? h.pos : center(t);
  const from = norm(sub(hitSource(h), center(t)));
  if (t.state === 'block' && t.guardT > 0 && t.guardT <= 10 && !h.unblock && h.kind !== 'beam' && dot(from, dirTo(t, t.opp)) > 0.2) { // 完美格挡：刚举防就挨打
    t.guardT = 99; floatText(headP(t), '格挡！', '#ffe9a0', 24); burst(hp, '#ffe9a0', 22); sfx('break'); t.gainQi(4); if (h.basic) t.gainSp(8); G.hitstop = 6;
    if (h.kind === 'proj') { h.life = 0; return 'block'; }
    if (!a.b('superArmor')) { a.hitstun = 28; a.action = null; a.v = mul(dirTo(t, a), 0.22); G.hits.forEach(x => { if (x.owner === a && x.kind !== 'proj') x.life = 0; }); }
    return 'block'; }
  if (t.state === 'block' && !h.unblock && dot(from, dirTo(t, t.opp)) > 0.2) {
    const d = h.dmg * a.mul() * (h.chip || 0.12); t.hp -= d; t.blockstun = 12; t.v = add(t.v, mul(from, -0.08)); t.gainQi(1.5); a.gainQi(0.5); if (h.basic) a.gainSp(h.basic * 3);
    burst(hp, '#9fd0ff', 8); sfx('block'); if (t.hp <= 0) ko(t, mul(from, -1)); return 'block';
  }
  if(h.action)h.action.confirmed=true;
  if(h.animeUltimate && WX.AnimeCombat){WX.AnimeCombat.confirmUltimate(a,t,h,hp);return 'hit';}
  if(h.ult && h.ultToken && !h.ultToken.shown){
    h.ultToken.shown=true;G.cine={t:192,max:192,f:a,name:a.def.ult.name,impact:()=>hurt(t,(h.pctCur?Math.min(t.hp*h.pctCur,h.pctMax?t.maxHp*h.pctMax:Infinity):h.dmg*a.mul()),a,h,hp)};
    EV.emit('cineStart',{f:a});return 'hit';
  }
  hurt(t, (h.pctCur ? Math.min(t.hp * h.pctCur, h.pctMax ? t.maxHp * h.pctMax : Infinity) : h.dmg * a.mul()), a, h, hp); return 'hit';
}
function hurt(t, dmg, a, h, hp) {
  // Counters and cinematic strikes call hurt directly instead of addHit.
  // Their visual/audio events need the same explicit owner as hit volumes.
  h.owner ||= a;
  dmg *= (h.pctCur || a.def.anime ? 1 : DAMAGE_SCALE) * (1 - t.b('armor')) * (t.def.anime&&t.def.id==='duanyu'?1.1:1); const away = norm(sub(center(t), hitSource(h.kind ? h : { kind: 'x', owner: a }) || center(a)));
  const wasStun = t.hitstun > 0 || t.b('freeze') > 0;
  if(!h.noScale)dmg*=Math.max(.4,1-.1*(wasStun?(a.combo||0):0));
  if(h.animeCine&&!h.cineFinal)dmg=Math.max(0,Math.min(dmg,t.hp-1));
  a.comboDmg=(wasStun?(a.comboDmg||0):0)+Math.round(dmg);
  t.hp -= dmg; a.gainQi(dmg * (a.def.anime?.12:.02)); if(!h.noMeterTarget)t.gainQi(dmg * (t.def.anime?.1:.018)); if (h.basic) a.gainSp(h.basic * 8);
  a.combo = wasStun ? a.combo + 1 : 1; a.comboT = 70; G.bestCombo[a.side] = Math.max(G.bestCombo[a.side], a.combo);
  floatText(add(hp, v3(0, 0.3, 0)), Math.round(dmg) + '', '#ffffff', dmg > 100 ? 26 : 18);
  burst(hp, h.color || '#ffe3a0', dmg > 80 ? 26 : 12);
  const heavy = a.def.anime ? (h.basic===2||!!h.heavy||!!h.cineFinal) : h.basic === 2 || (h.dmg ?? dmg / DAMAGE_SCALE) > 75;
  // A confirmed anime sequence owns its raw-time final impact stop. Its small
  // rapid hits must not leave the fixed-step hitstop latched for the whole movie.
  if(!h.animeCine)G.hitstop = Math.max(G.hitstop, a.def.anime ? (h.ult?12:h.special?8:heavy?6:3) : h.ult ? 12 : heavy ? 8 : 4);
  if(a.def.anime)t.hitFlash=(t.hitFlash||0)+1;
  if(h.finisher&&!a.def.anime){G.finisher={f:a,t:30,max:30};G.slow=Math.max(G.slow,30);G.hitstop=Math.max(G.hitstop,8);G.whiteFlash=(G.whiteFlash||0)+1;EV.emit('finisher',{a,t});}
  if (heavy && !h.ult) G.slow = Math.max(G.slow, Math.round(.15 * 60 * GAME_SPEED));
  if (h.cat === 'sword' || h.cat === 'staff') G.whiteFlash = (G.whiteFlash||0)+1;
  EV.emit('impact', { h, p: hp, target: t, heavy });
  if(!a.def.anime||heavy||h.ult||h.animeCine)G.shake = Math.max(G.shake, Math.min(14, dmg / 9)); sfx(dmg > 90 ? 'big' : 'hit');
  if (h.drain) { const v = dmg * h.drain; a.hp = Math.min(a.maxHp, a.hp + v); floatText(headP(a), '+' + Math.round(v), '#7bed9f', 20); }
  if (h.qiSteal) { const s = Math.min(t.qi, h.qiSteal); t.qi -= s; a.qi = Math.min(100, a.qi + s); }
  if (h.noQi) t.setBuff('noQi', h.noQi, 1);
  if (h.freeze) { t.setBuff('freeze', h.freeze, 1); t.action = null; }
  if (h.poison) t.setBuff('poison', h.poison.dur, h.poison.dps, h.poison.color);
  if (h.shengsi) t.setBuff('shengsi', h.shengsi.t, h.shengsi.v);
  if (h.slow) t.setBuff('slow', h.slow, 1);
  if (h.pull) { t.p = sub(add(center(a), mul(dirTo(a, t), 1.2)), v3(0, 0.62 * t.scale, 0)); t.p.y = Math.max(0, t.p.y); if (t.p.y > 0.05) t.flying = true; burst(center(t), '#ffd27a', 10); }
  const interrupted=!!(t.action&&!t.action.hasActive);
  t.lastReact=h.react||(t.lastReact==='hit_head'?'hit_body':'hit_head');t.reactSerial=(t.reactSerial||0)+1;t.reactT=0;t.reactDuration=h.stun||24;
  if (!t.b('superArmor') && h.stun) {
    t.hitstun = h.stun; t.action = null;
    G.hits.forEach(x => { if (x.owner === t && x.kind !== 'proj') x.life = 0; });
    const kb = h.kb || 0; t.v = add(mul(away, kb), v3(0, kb * 0.25, 0));
    if(h.launch){t.v.y=Math.max(t.v.y,h.launch);t.airKnock=true;t.tumble=h.stun;t.recoil=null;}
    if (kb >= 0.35) { t.recoil=null;t.tumble=h.stun;t.airKnock=true;if(t.p.y<.1)t.v.y=Math.max(t.v.y,.23); }
    if(interrupted){if(!h.finisher){t.lastReact='interrupted';t.v=add(mul(away,.18),v3(0,0,0));}t.lockT=24;t.hitstun=Math.max(24,t.hitstun);t.reactDuration=t.hitstun;floatText(headP(t),'破招','#ffd27a',18);}
    if(h.react==='stagger_back'){t.v=mul(away,.22);t.tumble=0;}
    if(h.action?.rush<=2)t.recoil={dir:cp(away),left:.15};
    if(h.animeRecoil)t.recoil={dir:cp(away),left:h.animeRecoil};
    if(h.launch){t.recoil=null;t.v.y=Math.max(t.v.y,h.launch);t.airKnock=true;t.tumble=h.stun;}
    if(h.react==='stagger_back')t.recoil={dir:cp(away),left:1.5};
    if(interrupted&&!h.finisher)t.recoil={dir:cp(away),left:.8};

  }
  if (t.hp <= 0) ko(t, away);
}
function updateHits() {
  for (const h of G.hits) {
    h.t++; h.life--;
    if (h.kind === 'proj') {
      if (h.homing) { const want = norm(sub(center(h.owner.opp), h.pos)), sp = len(h.vel), cur = norm(h.vel), nd = norm(add(cur, mul(want, h.homing * 2))); h.vel = mul(nd, sp); }
      if (h.grow) h.r += h.grow;
      h.vel.y -= h.grav; h.pos = add(h.pos, h.vel);
      h.trail.push(cp(h.pos)); if (h.trail.length > 14) h.trail.shift();
      if (!h.noGround && h.pos.y < 0.05) { h.life = 0; burst(h.pos, h.color || '#fff', 10); }
      if (Math.hypot(h.pos.x, h.pos.z) > ARENA + 6 || h.pos.y > CEIL + 6) h.life = 0;
    }
    if (h.kind === 'beam') { h.origin = hand(h.owner); if (h.track) h.dir = dirTo(h.owner, h.owner.opp); }
    if (h.interval && h.t % h.interval === 0) h.hitList.clear();
    const tg = h.owner.opp;
    if (h.life > 0 && tg && !h.hitList.has(tg) && hitTest(h, tg)) {
      h.hitList.add(tg); const r = applyHit(h, tg);
      if (h.kind === 'proj' && !h.pierce && r !== 'reflect' && r !== 'miss') h.life = 0;
      if(G.cine)break;
    }
  }
  const P = G.hits.filter(h => h.kind === 'proj' && h.life > 0 && !h.noClash);
  for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) {
    const a = P[i], b = P[j]; if (a.owner === b.owner || a.life <= 0 || b.life <= 0) continue;
    if (len(sub(a.pos, b.pos)) < a.r + b.r) {
      burst(mul(add(a.pos, b.pos), 0.5), '#ffffff', 18); sfx('block');
      if (a.breaker && !b.breaker) b.life = 0; else if (b.breaker && !a.breaker) a.life = 0;
      else if (a.dmg >= b.dmg * 2) b.life = 0; else if (b.dmg >= a.dmg * 2) a.life = 0; else { a.life = 0; b.life = 0; }
    }
  }
  G.hits = G.hits.filter(h => h.life > 0);
}

/* ---------------- 姿势（程序动画用） ---------------- */
function getPose(f) {
  const P = { lean: 0, bob: 0, fa: [0.7, 2.0], ba: [0.4, 1.6], fl: [0.28, 0.08], bl: [-0.28, -0.08], rot: 0 };
  const t = G.frame, st = f.state;
  if (st === 'idle') P.bob = Math.sin(t * 0.08) * 1.5;
  else if (st === 'walk') { const w = Math.sin(t * 0.28) * 0.45; P.fl = [0.1 + w, w - 0.15]; P.bl = [-0.1 - w, -w - 0.35]; P.bob = -Math.abs(Math.sin(t * 0.28)) * 2; P.lean = 0.06; }
  else if (st === 'fly') { P.bob = Math.sin(t * 0.06) * 3; P.fl = [0.3, -0.25]; P.bl = [0.05, -0.55]; P.fa = [0.35, 0.6]; P.ba = [0.25, 0.5]; P.lean = 0.1; }
  else if (st === 'flyMove') { P.lean = 0.75; P.fl = [-0.25, -0.45]; P.bl = [-0.45, -0.7]; P.fa = [-0.7, -0.4]; P.ba = [-0.9, -0.6]; }
  else if (st === 'block') { P.fa = [1.0, 2.7]; P.ba = [0.9, 2.5]; P.bob = 4; P.fl = [0.45, 0]; P.bl = [-0.4, -0.1]; P.lean = -0.05; }
  else if (st === 'hit' || st === 'freeze') { P.lean = -0.35; P.fa = [-0.4, 0.3]; P.ba = [-0.9, -0.3]; P.fl = [0.4, 0.2]; P.bl = [-0.2, 0]; }
  else if (st === 'tumble') { P.rot = -t * 0.35; P.fa = [-1.2, -0.8]; P.ba = [-1.6, -1.2]; P.fl = [0.9, 0.2]; P.bl = [0.6, 0.1]; }
  else if (st === 'ko') { P.rot = f.p.y > 0.05 ? -0.8 : -1.5; P.lean = -0.2; P.fa = [-1.4, -1.2]; P.ba = [-1.7, -1.4]; P.fl = [0.3, 0.2]; P.bl = [0.1, 0.1]; }
  if (f.action && st !== 'ko') {
    const a = f.action, p = a.t / a.dur, e = p < 0.3 ? p / 0.3 : p < 0.65 ? 1 : Math.max(0, 1 - (p - 0.65) / 0.35);
    const stance = () => { if (f.flying) { P.fl = [0.4, -0.2]; P.bl = [0, -0.5]; } else { P.fl = [0.5, 0.18]; P.bl = [-0.48, -0.22]; } };
    switch (a.pose) {
      case 'punch': P.fa = [lerp(0.7, 1.57, e), lerp(2.0, 1.57, e)]; P.ba = [lerp(0.4, -0.3, e), lerp(1.6, 0.8, e)]; P.lean = 0.12 * e; stance(); break;
      case 'combo': { const c = Math.abs(Math.sin(a.t * 0.4)), alt = Math.floor(a.t * 0.4 / Math.PI) % 2;
        if (alt) { P.fa = [lerp(0.7, 1.57, c), lerp(2.0, 1.57, c)]; P.ba = [0.3, 1.4]; } else { P.ba = [lerp(0.4, 1.5, c), lerp(1.6, 1.5, c)]; P.fa = [0.6, 2.1]; } P.lean = 0.15; stance(); break; }
      case 'kick': P.fl = [lerp(0.3, 1.6, e), lerp(0.1, 1.65, e)]; P.bl = [-0.15, -0.1]; P.lean = -0.2 * e; P.fa = [0.3, 1.2]; P.ba = [-0.6, 0]; break;
      case 'palm': P.fa = [lerp(0.6, 1.5, e), lerp(2.2, 1.45, e)]; P.ba = [lerp(0.4, 1.35, e), lerp(2.0, 1.35, e)]; P.lean = 0.15 * e; stance(); break;
      case 'finger': P.fa = [lerp(0.8, 1.6, e), lerp(2.2, 1.6, e)]; P.ba = [-0.4, 0.5]; P.lean = 0.05; stance(); break;
      case 'cast': P.fa = [lerp(0.5, 2.6, e), lerp(1.8, 3.0, e)]; P.ba = [lerp(0.4, 2.4, e), lerp(1.6, 2.9, e)]; break;
      case 'dash': P.lean = 0.4; P.fa = [-0.9, -0.6]; P.ba = [-1.1, -0.8]; P.fl = [0.9, 0.3]; P.bl = [-0.7, -0.9]; break;
      case 'flyMove': P.lean = 0.9; P.fl = [-0.25, -0.45]; P.bl = [-0.45, -0.7]; P.fa = [1.3, 1.4]; P.ba = [-0.9, -0.6]; break;
      case 'sword': P.fa = [lerp(2.7, 1.1, e), lerp(2.7, 1.3, e)]; P.ba = [-0.5, 0.3]; P.lean = 0.15 * e; stance(); break;
      case 'guardSword': P.fa = [1.2, 2.5]; P.ba = [0.6, 1.8]; P.lean = -0.05; P.bob = 3; stance(); break;
      case 'counter': { const q = Math.min(1, a.t / 4); P.fa = [lerp(2.6, 1.57, q), lerp(2.6, 1.57, q)]; P.ba = [-0.8, -0.2]; P.lean = 0.35 * q; stance(); break; }
      case 'toad': if (p < 0.6) { const q = Math.min(1, p / 0.3); P.bob = 22 * q; P.fl = [1.2 * q + 0.3 * (1 - q), 0]; P.bl = [-1.2 * q, -0.2]; P.fa = [0.9, 0.6]; P.ba = [0.7, 0.5]; P.lean = 0.35 * q; }
        else { P.fa = [1.5, 1.5]; P.ba = [1.4, 1.4]; P.lean = 0.2; stance(); } break;
    }
  }
  if(st==='hit'){
    if(f.lastReact==='hit_body'){P.lean=.32;P.fa=[1.1,2.2];P.ba=[1.0,2.0];P.bob=5;}
    if(['stagger_back','interrupted'].includes(f.lastReact)){P.lean=-.22;P.fa=[.3,1.3];P.ba=[.2,1.2];P.fl=[-.4,-.2];P.bl=[.5,.2];}
    if(f.lastReact==='get_up'){const q=Math.min(1,(f.reactT||0)/Math.max(1,f.reactDuration||48));P.rot=-1.5*(1-q);P.lean=.12*(1-q);}
  }
  if(f.action?.rush&&['sword','heavy','staff'].includes(f.def.weapon)){
    const a=f.action,p=a.t/a.dur,e=Math.sin(Math.PI*p);
    if(a.rush===1){P.twist=.25*e;}
    if(a.rush===2){P.fa=[2.1-1.0*e,2.6-1.6*e];P.ba=[.8,1.8];P.twist=-.75*e;P.lean=.06;}
    if(a.rush===3){P.fa=[2.9-2.1*p,2.9-1.9*p];P.ba=[2.4-1.3*p,2.8-1.7*p];P.twist=1.0*Math.sin(p*Math.PI*2);P.lean=.08;}
  }
  return P;
}

/* ---------------- 电脑 AI ---------------- */
class AI {
  constructor(f, diff) { this.f = f; this.diff = diff; this.t = 42; this.holdT = 0; this.rest = 0; this.lastSkill = null; }
  update() {
    if(this.f.def.anime&&WX.AnimeCombat)return WX.AnimeCombat.ai(this);
    const f = this.f, o = f.opp, inp = f.input;
    if (this.holdT > 0) this.holdT--; else { inp.mx = 0; inp.my = 0; inp.guard = false; }
    const dy = o.p.y - f.p.y; inp.up = GROUND ? false : dy > 0.8; inp.down = !GROUND && dy < -0.8 && f.flying;
    if (f.action) this.rest = 24; else if (this.rest > 0) this.rest--;
    if (--this.t > 0) return;
    const D = this.diff; this.t = Math.round(1.4 * ([24, 14, 8][D] + Math.floor(rand(0, 6))));
    const d = dist(f, o), canAttack = !f.action && this.rest === 0, desire = D === 1 ? .75 : 1;
    const press = k => { inp.press[k] = 8; if (k.startsWith('S')) this.lastSkill = k; };
    if(f.action?.confirmed && f.action.t>=f.action.cancel){
      if(f.qi>=100 && Math.random()<[.08,.3,.65][D])press('U');
      else if(Math.random()<[.12,.4,.7][D]){const i=f.cd.findIndex((cd,i)=>cd<=0&&f.def.skills[i].ai!=='def');if(i>=0)press('S'+i);}
      else if(f.action.rush<3 && Math.random()<[.4,.7,.95][D])press('L');
      return;
    }
    const threat = G.hits.some(h => h.owner === o && h.kind === 'proj' && len(sub(h.pos, center(f))) < 9 && dot(norm(h.vel), norm(sub(center(f), h.pos))) > 0.7) || (o.action && d < 2.6 && o.action.t < 12);
    if (threat && Math.random() < [0.25, 0.5, 0.78][D]) {
      // 判断来招类别，优先用对得上的破法；对不上就闪或挡
      const pj = G.hits.find(h => h.owner === o && h.kind === 'proj' && len(sub(h.pos, center(f))) < 9);
      const tc = pj ? pj.cat : (o.def.weapon === 'sword' || o.def.weapon === 'heavy') ? 'sword' : o.def.weapon === 'staff' ? 'staff' : 'fist';
      const ok = f.def.skills.map((s, i) => ({ s, i })).filter(x => x.s.ai === 'def' && 'S' + x.i !== this.lastSkill && f.cd[x.i] <= 0 && (!x.s.cats || x.s.cats.includes(tc)));
      const di = ok.length ? (ok.find(x => x.s.cats) || ok[0]).i : -1;
      if (canAttack && di >= 0 && Math.random() < 0.65 * desire) { inp.mx = pick([-1, 1]); this.holdT = 4; press('S' + di); }
      else if (Math.random() < 0.4) { inp.mx = pick([-1, 1]); inp.my = 0; this.holdT = 3; press('D'); }
      else { inp.guard = true; this.holdT = 22; }
      return;
    }
    if (canAttack && f.qi >= 100 && Math.random() < [0.3, 0.6, 0.85][D] * desire) { press('U'); return; }
    if (canAttack && f.sp >= SPCOST && f.def.mini && d < (f.def.mini.range || 6) && Math.random() < [0.15, 0.3, 0.5][D] * desire) { press('M'); return; }
    const avail = f.def.skills.map((s, i) => ({ s, i })).filter(x => f.cd[x.i] <= 0 && x.s.ai !== 'def' && 'S' + x.i !== this.lastSkill &&
      (x.s.ai === 'far' ? d > 4 : x.s.ai === 'near' ? d < 2.2 : x.s.ai === 'buff' ? !f.b('power') && !f.b('armor') : d < 9));
    if (canAttack && avail.length && Math.random() < [0.25, 0.42, 0.6][D] * desire) { press('S' + pick(avail).i); return; }
    if (d > 6 && Math.random() < 0.35) { inp.my = 1; this.holdT = 2; press('D'); return; }
    if (d > 2.2) { inp.my = 1; inp.mx = Math.random() < 0.4 ? pick([-1, 1]) * 0.7 : 0; this.holdT = this.t; if (!f.flying && Math.random() < 0.06) inp.up = true; }
    else { if (canAttack && Math.random() < desire) press(Math.random() < 0.65 ? 'L' : 'H'); if (Math.random() < 0.2) { inp.mx = pick([-1, 1]); this.holdT = 10; } }
  }
}

/* ---------------- 输入 / 流程 ---------------- */
const blank = () => ({ mx: 0, my: 0, up: false, down: false, guard: false, press: {} });
const IN = [blank()]; let ai = null;
function startMatch() { G.wins = [0, 0]; G.bestCombo = [0, 0]; G.round = 1; EV.emit('matchStart'); startRound(); }
function startRound() {
  IN[0] = blank();
  const C = WX.CHARS, a = new Fighter(C[G.sel[0]], 0, IN[0]), b = new Fighter(C[G.sel[1]], 1, blank());
  a.opp = b; b.opp = a; G.F = [a, b]; ai = new AI(b, G.diff);
  G.hits = []; G.texts = []; G.cine = null; G.ultIntro=null; G.finisher=null; G.bigText = null; G.slow = G.hitstop = 0; G.timer = 150 * 60; G.phase = 'intro'; G.introT = 110;
  G.banner = { text: '第' + '一二三四五'[G.round - 1] + '回合', sub: a.def.name + '　对　' + b.def.name, t: 60, max: 60 };
  EV.emit('roundStart');
}
function endRound() {
  if (G.winner >= 0) G.wins[G.winner]++;
  if (G.wins[0] >= 2 || G.wins[1] >= 2 || G.round >= 5) { G.phase = 'end'; EV.emit('matchEnd', { w: G.wins[0] > G.wins[1] ? 0 : G.wins[1] > G.wins[0] ? 1 : -1 }); }
  else { G.round++; startRound(); }
}
function separate() {
  const [a, b] = G.F; if (a.dead || b.dead || a.inv > 0 || b.inv > 0) return;
  const d = sub(center(b), center(a)), L = len(d), minD = (a.scale + b.scale) * 0.52;
  if (L < minD && L > 0.001) { const pu = mul(norm(d), (minD - L) / 2); a.p = sub(a.p, pu); b.p = add(b.p, pu); a.p.y = Math.max(0, a.p.y); b.p.y = Math.max(0, b.p.y); }
}
function step() {
  G.frame++;
  G.texts.forEach(t => { t.p.y += 0.008; t.life--; }); G.texts = G.texts.filter(t => t.life > 0);
  if (G.shake > 0) G.shake *= 0.86; if (G.shake < 0.3) G.shake = 0;
  if (G.flash > 0) G.flash = Math.max(0, G.flash - 0.06);
  if (G.banner && --G.banner.t <= 0) G.banner = null;
  if (G.bigText && --G.bigText.t <= 0) G.bigText = null;
  if (G.phase === 'select' || G.phase === 'end' || G.paused || G.stageLoading) return;
  if(G.ultIntro)return;
  if (G.cine) {
    if(G.cine.anime){if(!G.cine.stop)G.hitstop=0;}
    else if(!G.cine.impact && G.frame%4===0)G.cine.f.opp.update();
    return;
  }
  if (G.hitstop > 0) { G.hitstop--; return; }
  if (G.slow > 0) { G.slow--; if (G.finisher ? G.frame % 4 !== 0 : G.frame % 5 >= 2) return; }
  if (G.phase === 'intro') { if (--G.introT === 50) G.banner = { text: '开　战！', t: 50, max: 50 }; if (G.introT <= 0) G.phase = 'fight'; return; }
  if (ai && G.phase === 'fight') ai.update();
  if (G.phase === 'ko') { G.F[1].input = blank(); if (G.frame % 2) return; }
  G.F.forEach(f => f.update()); separate(); updateHits();
  if (G.phase === 'fight') {
    G.timer--; const [a, b] = G.F;
    if (a.dead || b.dead) { G.phase = 'ko'; G.koT = 120; G.winner = a.dead && b.dead ? -1 : a.dead ? 1 : 0; G.banner = { text: 'K.O.', t: 90, max: 90 }; }
    else if (G.timer <= 0) { G.phase = 'ko'; G.koT = 120; const ra = a.hp / a.maxHp, rb = b.hp / b.maxHp; G.winner = Math.abs(ra - rb) < 0.005 ? -1 : ra > rb ? 0 : 1; G.banner = { text: '时间到', t: 90, max: 90 }; }
  } else if (G.phase === 'ko' && --G.koT <= 0) endRound();
}
function advanceCinematic(dt){
  if(G.paused||G.orientationHold)return;
  if(G.ultIntro&&(G.ultIntro.t-=Math.min(dt,.05)*60)<=0)G.ultIntro=null;
  if(G.cine?.anime){WX.AnimeCombat.advanceCinematic(dt);return;}
  if(G.finisher && (G.finisher.t-=Math.min(dt,.05)*60)<=0)G.finisher=null;
  if(!G.cine)return;
  const c=G.cine;c.t-=Math.min(dt,.05)*60;
  if(c.t<=90 && c.impact){const impact=c.impact;c.impact=null;impact();if(!c.f.opp.dead){c.f.opp.state=c.f.opp.tumble?'tumble':'hit';c.f.opp.hitstun=Math.max(c.f.opp.hitstun,90);}}
  if(c.t<=0){G.cine=null;EV.emit('cineEnd',{});}
}
function toMenu() { G.ultIntro=null;G.finisher=null; G.phase = 'select'; G.F = []; G.hits = []; G.cine = null; G.banner = null; G.bigText = null; }

Object.assign(WX, { GROUND, GAME_SPEED, INPUT_BUFFER, HPX, SPMAX, SPCOST, ARENA, CEIL, G, EV, IN, blank, rand, clamp, lerp, pick, v3, add, sub, mul, dot, len, norm, cp, UP, center, headP, dirTo, flatDir, hand, dist,
  act, melee, meleeCenter, proj, beam, teleportNear, teleportBehind, lunge, combo, surround, floatText, callout, burst, sfx, BREAK,
  applyHit, hurt, hitTest, advanceCinematic, Fighter, AI, getPose, startMatch, startRound, step, toMenu });
})();

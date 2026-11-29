/* =====================================================================
 * fx.js —— 飞天版招式特效（3D）
 * 和横版一样：T 里每个条目 make(h) 创建物体、upd(obj, h, k) 每帧更新（k = 剩余寿命 0..1）。
 * h.pos / h.vel 是 3D 位置与速度（米）；近身招式用 WX.meleeCenter(h) 取位置；光束有 h.origin / h.dir / h.len。
 * 另有一次性特效 ONCE（不对应判定）：破招时的墨点飞溅、白光。
 * ===================================================================== */
(function () {
const { G, EV, meleeCenter } = WX;
let V;
const geoCache = {}, GEO = { cyl: () => new THREE.CylinderGeometry(1, 1, 1, 8), sph: () => new THREE.SphereGeometry(1, 14, 10), cone: () => new THREE.ConeGeometry(1, 1, 8), ico: () => new THREE.IcosahedronGeometry(1, 0),
  ring: () => new THREE.RingGeometry(0.85, 1, 48), arc: () => new THREE.TorusGeometry(1, 0.06, 6, 28, Math.PI), slash: () => new THREE.TorusGeometry(1, 0.035, 4, 24, 2.4) };
const geo = k => geoCache[k] || (geoCache[k] = GEO[k]());
const hdr = (c, k) => new THREE.Color(c).multiplyScalar(k || 2.2); // 超过 1 的亮度会被泛光捕捉，形成发光感
const add = (c, o, k) => new THREE.MeshBasicMaterial({ color: hdr(c, k), transparent: true, opacity: o ?? 1, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
const solid = c => new THREE.MeshBasicMaterial({ color: c });
const X = new THREE.Vector3(1, 0, 0), T3 = p => new THREE.Vector3(p.x, p.y, p.z);
const aim = (o, d) => o.quaternion.setFromUnitVectors(X, T3(d).normalize()); // 本地 +X 指向 d
let palmTex, inkTex, flameTex, crescentTex;
const fsprite = (c, size, op, k, map) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: map || flameTex, color: hdr(c, k || 2.5), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: op ?? 1 })); sp.scale.setScalar(size); return sp; };
function textures() {
  flameTex = V.canvasTex(128, 128, g => { for (let i = 0; i < 14; i++) { const x = 64 + (Math.random() - 0.5) * 40, y = 64 + (Math.random() - 0.5) * 50, r = 14 + Math.random() * 26, gr = g.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, 'rgba(255,255,255,.55)'); gr.addColorStop(0.5, 'rgba(255,255,255,.18)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); } });
  crescentTex = V.canvasTex(256, 256, g => { const gr = g.createRadialGradient(128, 128, 70, 128, 128, 126); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.75, 'rgba(255,255,255,.9)'); gr.addColorStop(0.86, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.beginPath(); g.arc(128, 128, 126, -1.3, 1.3); g.arc(128, 128, 60, 1.3, -1.3, true); g.fill(); });
  palmTex = V.canvasTex(128, 160, g => { g.fillStyle = '#fff'; g.beginPath(); g.ellipse(64, 108, 34, 40, 0, 0, 7); g.fill(); [[38, 52, 30], [55, 40, 38], [73, 42, 36], [90, 56, 28]].forEach(([x, y, l]) => { g.beginPath(); g.ellipse(x, y, 8, l / 2 + 6, 0, 0, 7); g.fill(); }); g.beginPath(); g.ellipse(104, 106, 8, 20, -0.9, 0, 7); g.fill(); });
  inkTex = V.canvasTex(128, 128, g => { g.fillStyle = '#111'; g.beginPath(); for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2, r = 30 + Math.random() * 28; i ? g.lineTo(64 + Math.cos(a) * r, 64 + Math.sin(a) * r) : g.moveTo(64 + Math.cos(a) * r, 64 + Math.sin(a) * r); } g.fill(); for (let i = 0; i < 10; i++) { g.beginPath(); g.arc(64 + (Math.random() - 0.5) * 120, 64 + (Math.random() - 0.5) * 120, 3 + Math.random() * 6, 0, 7); g.fill(); } });
}

const T = {
  finger: { make: h => { const g = new THREE.Group(), L = 1.4; const o1 = new THREE.Mesh(geo('cyl'), add(h.color, 0.55)); o1.scale.set(0.06, L, 0.06); o1.rotation.z = Math.PI / 2; o1.position.x = -L / 2; g.add(o1);
      const c1 = new THREE.Mesh(geo('cyl'), add('#ffffff')); c1.scale.set(0.02, L, 0.02); c1.rotation.z = Math.PI / 2; c1.position.x = -L / 2; g.add(c1); g.add(V.sprite(h.color, 0.5)); return g; },
    upd: (o, h) => { o.position.copy(T3(h.pos)); aim(o, h.vel); } },
  // 降龙十八掌：火焰金龙。全身由火焰团组成：身体沿飞行轨迹蜿蜒，龙头由火焰勾出吻部、下颚、龙角和鬃毛，两只发亮的眼睛
  dragon: { make: h => { const g = new THREE.Group(), body = [];
      for (let i = 0; i < 64; i++) { const k = i / 64, a = fsprite(new THREE.Color('#ffb436').lerp(new THREE.Color('#d9480c'), k), 1, 0.85 - k * 0.45, 1.6), b = fsprite('#fff0c8', 1, 0.6 - k * 0.45, 1.4), sc = fsprite('#ff8a20', 1, 0.5, 1.3); g.add(a, b, sc); body.push([a, b, sc, Math.random() * 6]); }
      const head = new THREE.Group(); g.add(head);
      // 头部轮廓：[x, y, 大小]（本地坐标，+X 朝前）
      [[0, 0, 0.7], [0.32, -0.02, 0.5], [0.55, -0.05, 0.36], [0.72, -0.07, 0.24], [0.3, -0.24, 0.34], [0.52, -0.28, 0.24], [-0.25, 0.12, 0.6], [-0.4, 0.3, 0.42], [-0.15, 0.3, 0.36]]
        .forEach(([x, y, r], i) => { const f = fsprite(i < 4 ? '#ffc060' : '#ff8a28', r * 1.3, 0.7, 1.25); f.position.set(x, y, 0); head.add(f); const c = fsprite('#ffe6b0', r * 0.55, 0.55, 1.1); c.position.set(x, y, 0.01); head.add(c); });
      [-1, 1].forEach(z => { const horn = new THREE.Mesh(geo('cone'), add('#ffe2a0', 0.95, 1.8)); horn.scale.set(0.035, 0.5, 0.035); horn.position.set(-0.32, 0.34, z * 0.12); horn.rotation.set(z * 0.25, 0, 1.15); head.add(horn);
        const eye = fsprite('#fff4c0', 0.13, 1, 3, V.GLOW); eye.position.set(0.22, 0.1, z * 0.12); head.add(eye);
        const wh = new THREE.Mesh(geo('cyl'), add('#ffd890', 0.8, 1.8)); wh.scale.set(0.01, 0.9, 0.01); wh.position.set(0.55, -0.1, z * 0.25); wh.rotation.set(z * 1.0, 0, 1.0); head.add(wh); });
      g.add(fsprite('#ff9a30', 3.2, 0.12, 1, V.GLOW));
      g.userData = { body, head, path: [] }; return g; },
    upd: (o, h) => { const u = o.userData, s = 1.25 * (h.size || 1), t = G.frame, P = T3(h.pos), dir = T3(h.vel).normalize();
      u.path.unshift(P.clone()); if (u.path.length > 120) u.path.pop();
      u.head.position.copy(P); u.head.quaternion.setFromUnitVectors(X, dir); u.head.scale.setScalar(s); u.head.rotateX(Math.sin(t * 0.25) * 0.25);
      o.children[o.children.length - 1].position.copy(P); o.children[o.children.length - 1].scale.setScalar(3.2 * s);
      const up = new THREE.Vector3(0, 1, 0), side = new THREE.Vector3().crossVectors(dir, up).normalize(), bodyLen = 2.8 * s;
      let acc = 0; const pts = [P.clone()]; for (let i = 1; i < u.path.length && acc < bodyLen; i++) { acc += u.path[i].distanceTo(u.path[i - 1]); pts.push(u.path[i]); }
      const back = P.clone().addScaledVector(dir, -bodyLen), grow = Math.min(1, acc / bodyLen + 0.25);
      u.body.forEach(([a, b, sc, ph], i) => { const k = (i + 1) / u.body.length * grow, q = k * (pts.length - 1), i0 = Math.floor(q), f = q - i0;
        const base = pts.length > 1 ? pts[i0].clone().lerp(pts[Math.min(pts.length - 1, i0 + 1)], f) : P.clone().lerp(back, k * 0.2);
        base.addScaledVector(up, Math.sin(t * 0.22 - k * 10) * 0.42 * s * Math.min(1, k * 3)).addScaledVector(side, Math.cos(t * 0.19 - k * 8) * 0.32 * s * Math.min(1, k * 3));
        const sz = (0.95 - k * 0.72) * s; a.position.copy(base); a.scale.setScalar(sz * (1 + Math.sin(t * 0.7 + ph) * 0.18)); a.material.rotation = t * 0.06 + ph;
        b.position.copy(base); b.scale.setScalar(sz * 0.42); sc.position.copy(base).addScaledVector(up, sz * 0.35); sc.scale.setScalar(sz * 0.5); sc.material.rotation = -t * 0.08 + ph; });
      if (G.frame % 2 === 0) spark(h.pos, '#ffb43a', 2, 0.6); } },
  qi: { make: h => { const g = new THREE.Group(); g.add(V.sprite(h.color, 1, 0.9)); g.add(V.sprite('#ffffff', 0.45, 1)); const r = new THREE.Mesh(geo('ring'), add(h.color, 0.6)); g.add(r); g.userData.r = r; return g; },
    upd: (o, h) => { o.position.copy(T3(h.pos)); o.scale.setScalar(h.r * 2.4); aim(o.userData.r, h.vel); o.userData.r.rotateY(Math.PI / 2); const q = (G.frame % 12) / 12; o.userData.r.scale.setScalar(0.5 + q * 0.6); o.userData.r.material.opacity = 1 - q; } },
  palm: { make: h => { const g = new THREE.Group(); g.add(new THREE.Sprite(new THREE.SpriteMaterial({ map: palmTex, color: h.color, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0.85 }))); g.children[0].scale.set(0.8, 1, 1); g.add(V.sprite(h.color, 1.6, 0.4)); return g; },
    upd: (o, h) => { o.position.copy(T3(h.pos)); o.scale.setScalar(h.r * 2.6 * (1 + Math.sin(G.frame * 0.4) * 0.04)); } },
  pebble: { make: h => { const g = new THREE.Group(); const m = new THREE.Mesh(geo('ico'), new THREE.MeshToonMaterial({ color: h.color })); m.scale.setScalar(0.06); g.add(m); g.add(V.sprite('#ffffff', 0.25, 0.5)); return g; },
    upd: (o, h) => { o.position.copy(T3(h.pos)); o.children[0].rotation.x += 0.4; } },
  swordwave: { make: h => { const g = new THREE.Group(), t = new THREE.Mesh(geo('arc'), add(h.color, 0.95)); t.rotation.z = -Math.PI / 2; g.add(t); g.add(V.sprite(h.color, 1.2, 0.4)); return g; },
    upd: (o, h) => { o.position.copy(T3(h.pos)); aim(o, h.vel); o.scale.set(0.4, h.r * 1.8, 1); } },
  beam: { make: h => { const g = new THREE.Group(); const o1 = new THREE.Mesh(geo('cyl'), add(h.color, 0.55)), c1 = new THREE.Mesh(geo('cyl'), add('#ffffff')); [o1, c1].forEach(m => { m.rotation.z = Math.PI / 2; g.add(m); }); g.add(V.sprite(h.color, 1, 0.9)); return g; },
    upd: (o, h, k) => { const L = h.len, rad = h.r * (0.6 + 0.4 * k); o.position.copy(T3(h.origin)); aim(o, h.dir);
      o.children[0].scale.set(rad, L, rad); o.children[0].position.x = L / 2; o.children[1].scale.set(rad * 0.3, L, rad * 0.3); o.children[1].position.x = L / 2; o.children[2].scale.setScalar(rad * 6);
      if (h.fx === 'drainbeam') o.children[0].rotation.x = G.frame * 0.3; } },
  // 剑光：月牙形发光弧，每一剑随机斜角
  slash: { make: h => { const g = new THREE.Group(), m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: crescentTex, color: hdr(h.color || '#dff0ff', 2.6), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
      g.add(m); g.userData.roll = (h.seed % 6.28); g.userData.m = m; return g; },
    upd: (o, h, k) => { const c = meleeCenter(h), f = h.owner, d = WX.dirTo(f, f.opp); o.position.copy(T3(c)); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), T3(d).normalize()); o.rotateZ(o.userData.roll);
      const sc = h.r * 2.6 * (1.25 - k * 0.25); o.scale.set(sc, sc, 1); o.userData.m.material.opacity = Math.min(1, 0.3 + k); } },
  absorb: { make: h => { const g = new THREE.Group(); for (let i = 0; i < 12; i++) g.add(V.sprite(h.color, 0.14, 0.9)); return g; },
    upd: (o, h) => { const c = T3(meleeCenter(h)), hd = T3(WX.hand(h.owner));
      o.children.forEach((s, i) => { const p = (h.t * 0.08 + i / 12) % 1, a = i * 2.3 + h.t * 0.4; s.position.copy(c).lerp(hd, p); s.position.x += Math.sin(a) * 0.25 * (1 - p); s.position.y += Math.cos(a) * 0.25 * (1 - p); }); } },
  palmhit: { make: h => T.palm.make(h), upd: (o, h, k) => { o.position.copy(T3(meleeCenter(h))); o.scale.setScalar(0.9 * (1.3 - k * 0.3)); o.children.forEach(c => c.material.opacity = k); } },
  wave: { make: h => { const g = new THREE.Group(), r1 = new THREE.Mesh(geo('ring'), add(h.color, 0.9)), r2 = new THREE.Mesh(geo('ring'), add(h.color, 0.7)); r2.rotation.x = -Math.PI / 2; g.add(r1, r2); return g; },
    upd: (o, h, k) => { const c = h.kind === 'melee' ? meleeCenter(h) : h.pos, R = h.r * (1.2 - k * 0.6); o.position.copy(T3(c)); o.children[0].lookAt(V.camera.position); o.scale.setScalar(R); o.children.forEach(m => m.material.opacity = k); } }
};
// ---- 以下为新增英雄用到的特效 ----
// 火焰刀：一团带尾焰的火
T.fire = { make: h => { const g = new THREE.Group(); for (let i = 0; i < 10; i++) { const k = i / 10, sp = fsprite(new THREE.Color('#ffc050').lerp(new THREE.Color('#e03a0a'), k), 1, 0.85 - k * 0.5, 1.6); g.add(sp); } g.userData.path = []; return g; },
  upd: (o, h) => { const P = T3(h.pos), u = o.userData; u.path.unshift(P.clone()); if (u.path.length > 12) u.path.pop(); o.children.forEach((sp, i) => { const p = u.path[Math.min(i, u.path.length - 1)]; sp.position.copy(p); sp.scale.setScalar(h.r * 2.2 * (1 - i / 12) * (1 + Math.sin(G.frame * 0.8 + i) * 0.12)); sp.material.rotation = G.frame * 0.1 + i; });
    if (G.frame % 2 === 0) spark(h.pos, '#ffb347', 1, 0.5); } };
// 冰晶：旋转的冰块 + 寒气
T.ice = { make: h => { const g = new THREE.Group(); g.add(new THREE.Mesh(geo('ico'), new THREE.MeshPhysicalMaterial({ color: '#cfefff', roughness: 0.05, metalness: 0, transparent: true, opacity: 0.75, emissive: '#5ab8ff', emissiveIntensity: 0.6 })));
    g.add(new THREE.Mesh(geo('ico'), new THREE.MeshBasicMaterial({ color: hdr('#ffffff', 1.6), wireframe: true, transparent: true, opacity: 0.6 }))); g.add(fsprite(h.color, 3, 0.45, 1.4, V.GLOW)); return g; },
  upd: (o, h) => { o.position.copy(T3(h.pos)); o.scale.setScalar(h.r); o.children[0].rotation.set(G.frame * 0.1, G.frame * 0.13, 0); o.children[1].rotation.copy(o.children[0].rotation); } };
// 毒：绿色毒液团
T.poison = { make: h => { const g = new THREE.Group(); g.add(new THREE.Mesh(geo('sph'), new THREE.MeshStandardMaterial({ color: '#3f8a22', roughness: 0.2, emissive: '#4fbf2a', emissiveIntensity: 0.6 }))); g.add(fsprite(h.color, 3, 0.5, 1.3, V.GLOW)); return g; },
  upd: (o, h) => { o.position.copy(T3(h.pos)); o.scale.setScalar(h.r); if (G.frame % 3 === 0) spark(h.pos, '#9be15d', 1, 0.3); } };
// 飞针 / 箭：细长发光的针，带拖影
T.needle = { make: h => { const g = new THREE.Group(), n = new THREE.Mesh(geo('cyl'), add(h.color, 1, 2.2)); n.scale.set(0.008, 0.36, 0.008); n.rotation.z = Math.PI / 2; g.add(n); const tr = new THREE.Mesh(geo('cyl'), add(h.color, 0.35, 1.5)); tr.scale.set(0.02, 0.9, 0.02); tr.rotation.z = Math.PI / 2; tr.position.x = -0.5; g.add(tr); g.add(fsprite(h.color, 0.2, 0.9, 2, V.GLOW)); return g; },
  upd: (o, h) => { o.position.copy(T3(h.pos)); aim(o, h.vel); } };
T.arrow = { make: h => { const g = new THREE.Group(), shaft = new THREE.Mesh(geo('cyl'), new THREE.MeshStandardMaterial({ color: '#8a6a3a', roughness: 0.6 })); shaft.scale.set(0.012, 0.9, 0.012); shaft.rotation.z = Math.PI / 2; g.add(shaft);
    const tip = new THREE.Mesh(geo('cone'), new THREE.MeshStandardMaterial({ color: '#cfd6de', metalness: 0.9, roughness: 0.2 })); tip.scale.set(0.03, 0.1, 0.03); tip.rotation.z = -Math.PI / 2; tip.position.x = 0.48; g.add(tip);
    const tr = new THREE.Mesh(geo('cyl'), add(h.color, 0.4, 1.6)); tr.scale.set(0.03, 1.6, 0.03); tr.rotation.z = Math.PI / 2; tr.position.x = -1; g.add(tr); return g; },
  upd: (o, h) => { o.position.copy(T3(h.pos)); aim(o, h.vel); } };
// 花瓣：落英神剑掌
let petalTex = null;
T.petal = { make: h => { if (!petalTex) petalTex = V.canvasTex(64, 64, g => { g.fillStyle = '#fff'; g.beginPath(); g.moveTo(32, 6); g.quadraticCurveTo(58, 30, 32, 58); g.quadraticCurveTo(6, 30, 32, 6); g.fill(); });
    const g = new THREE.Group(); for (let i = 0; i < 7; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: petalTex, color: hdr(h.color, 1.4), transparent: true, depthWrite: false })); s.userData.p = Math.random() * 6; g.add(s); } g.add(fsprite(h.color, 1, 0.35, 1.2, V.GLOW)); return g; },
  upd: (o, h) => { o.position.copy(T3(h.pos)); o.children.forEach((s, i) => { if (!s.userData.p && s.userData.p !== 0) return; const a = G.frame * 0.25 + i * 0.9; s.position.set(Math.cos(a) * h.r, Math.sin(a * 1.3) * h.r, Math.sin(a) * h.r); s.material.rotation = a + s.userData.p; s.scale.setScalar(0.13); }); } };
// 分身：用出招者自己的模型做半透明残影，从对手背后冲来
T.clone = { make: h => { const r = V.makeRig(h.owner.def, { ghost: true }); r.root.userData.rig = r; return r.root; },
  upd: (o, h) => { const p = h.pos, sc = h.owner.scale, v = h.vel; V.poseRig(o.userData.rig, { def: h.owner.def, p: { x: p.x, y: Math.max(0, p.y - 0.62 * sc), z: p.z }, yaw: Math.atan2(-v.z, v.x), state: 'act', action: { pose: h.pose || 'palm', t: h.t, dur: h.max }, scale: sc, v }); } };
T.drainbeam = T.beam;

/* ---------------- 粒子与一次性特效 ---------------- */
const pool = [], once = [];
let streak = null; const NS = 260;
function initStreaks() { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NS * 6), 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(NS * 6), 3));
  streak = { m: new THREE.LineSegments(g, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })), d: [] }; streak.m.frustumCulled = false; V.scene.add(streak.m);
  for (let i = 0; i < NS; i++) streak.d.push({ life: 0 }); }
// 命中火花：一部分是拉长的火星线（像刀剑相击），一部分是光点
function spark(p, c, n, spd) {
  if (!streak) initStreaks(); const cc = new THREE.Color(c).multiplyScalar(3);
  for (let i = 0; i < n; i++) {
    const v = new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.2, Math.random() - 0.5).normalize().multiplyScalar((0.04 + Math.random() * 0.1) * (spd ?? 1));
    if (i % 2 === 0) { const d = streak.d.find(x => x.life <= 0); if (d) { Object.assign(d, { p: T3(p), v, life: 12 + Math.random() * 14, max: 26, c: cc.clone() }); continue; } }
    let q = pool.find(x => x.life <= 0); if (!q) { if (pool.length > 260) continue; q = { s: V.sprite('#fff', 0.1) }; V.scene.add(q.s); pool.push(q); }
    q.v = v.multiplyScalar(0.5); q.life = q.max = 14 + Math.random() * 16; q.s.position.copy(T3(p)); q.s.material.color.copy(cc); q.s.visible = true; q.s.scale.setScalar(0.05 + Math.random() * 0.09);
  }
}
function tickStreaks() { if (!streak) return; const P = streak.m.geometry.attributes.position.array, C = streak.m.geometry.attributes.color.array;
  streak.d.forEach((d, i) => { const q = i * 6; if (d.life > 0) { d.life--; d.p.add(d.v); d.v.y -= 0.004; d.v.multiplyScalar(0.96); const k = d.life / d.max, tail = d.p.clone().addScaledVector(d.v, -2.5);
      P[q] = d.p.x; P[q + 1] = d.p.y; P[q + 2] = d.p.z; P[q + 3] = tail.x; P[q + 4] = tail.y; P[q + 5] = tail.z; C[q] = d.c.r * k; C[q + 1] = d.c.g * k; C[q + 2] = d.c.b * k; C[q + 3] = C[q + 4] = C[q + 5] = 0; }
    else { C[q] = C[q + 1] = C[q + 2] = 0; } });
  streak.m.geometry.attributes.position.needsUpdate = true; streak.m.geometry.attributes.color.needsUpdate = true; }
// 命中闪光
function flashFx(p, c, size) { const g = new THREE.Group(); g.position.copy(T3(p)); V.scene.add(g); const s1 = fsprite(c || '#fff3d0', size || 0.9, 1, 3, V.GLOW); g.add(s1); once.push({ g, life: 10, max: 10, flash: s1, size: size || 0.9 }); }
// 乔峰出降龙十八掌时，一条火龙先绕身盘旋一圈（参考图 4）
function coilFx(f) { const g = new THREE.Group(); V.scene.add(g); const parts = [];
  for (let i = 0; i < 40; i++) { const sp = fsprite(new THREE.Color('#ffb02a').lerp(new THREE.Color('#d8460a'), i / 40), 0.6, 0.6, 1.5); g.add(sp); parts.push(sp); }
  once.push({ g, life: 42, max: 42, coil: { f, parts } }); }
// 破招：墨点四溅 + 白色剑光十字 + 冲击环
function breakFx(p) {
  const g = new THREE.Group(); g.position.copy(T3(p)); V.scene.add(g);
  for (let i = 0; i < 10; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: inkTex, color: '#111', transparent: true, depthWrite: false })); s.userData.v = new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.3, Math.random() - 0.5).normalize().multiplyScalar(0.04 + Math.random() * 0.05); s.scale.setScalar(0.25 + Math.random() * 0.35); s.material.rotation = Math.random() * 6; g.add(s); }
  [0, Math.PI / 2].forEach(r => { const m = new THREE.Mesh(geo('cyl'), add('#ffffff')); m.scale.set(0.03, 3, 0.03); m.rotation.z = r + 0.6; m.userData.flash = true; g.add(m); });
  const ring = new THREE.Mesh(geo('ring'), add('#e8f4ff', 1)); ring.userData.ring = true; g.add(ring);
  once.push({ g, life: 36, max: 36 });
}
const map = new Map();
WX.FX = {
  T, spark,
  tick() {
    tickStreaks();
    pool.forEach(q => { if (q.life > 0) { q.life--; q.s.position.add(q.v); q.v.y -= 0.0012; q.s.material.opacity = q.life / q.max; if (q.life <= 0) q.s.visible = false; } });
    for (let i = once.length - 1; i >= 0; i--) { const o = once[i], k = --o.life / o.max;
      if (o.flash) o.flash.scale.setScalar(o.size * (1.6 - k * 0.6)), o.flash.material.opacity = k;
      if (o.coil) { const c = WX.center(o.coil.f), t = 1 - k; o.coil.parts.forEach((sp, j) => { const q = j / o.coil.parts.length, a = t * 9 + q * 5.5, rr = 0.9 + Math.sin(q * 3) * 0.15, y = c.y - 0.4 + q * 1.3 + Math.sin(t * 6) * 0.1;
        sp.position.set(c.x + Math.cos(a) * rr, y, c.z + Math.sin(a) * rr); sp.scale.setScalar((0.55 - q * 0.35) * (k < 0.3 ? k / 0.3 : 1)); sp.material.rotation = a; }); }
      o.g.children.forEach(c => { if (c.userData.v) { c.position.add(c.userData.v); c.material.opacity = k; } else if (c.userData.ring) { c.lookAt(V.camera.position); c.scale.setScalar(0.3 + (1 - k) * 2.5); c.material.opacity = k; } else if (c.userData.flash) c.material.opacity = Math.max(0, k * 2 - 1); });
      if (o.life <= 0) { V.scene.remove(o.g); o.g.traverse(x => { if (x.material) x.material.dispose(); }); once.splice(i, 1); } }
  },
  sync() {
    if (!V) { V = WX.V; textures(); }
    const seen = new Set();
    G.hits.forEach(h => { const key = h.kind === 'beam' ? (h.fx || 'beam') : h.fx; if (!key || !T[key]) return; seen.add(h.id);
      let o = map.get(h.id); if (!o) { o = T[key].make(h); V.scene.add(o); map.set(h.id, o); if (key === 'dragon' && h.t <= 2) coilFx(h.owner); } T[key].upd(o, h, Math.max(0, h.life / h.max)); });
    map.forEach((o, id) => { if (seen.has(id)) return; const u = o.userData; if (u.fade === undefined) u.fade = 8; u.fade--;
      o.traverse(x => { if (x.material) [].concat(x.material).forEach(m => { m.transparent = true; m.opacity *= 0.78; }); }); if (u.fade <= 0) { remove(o); map.delete(id); } });
  },
  clear() { map.forEach(remove); map.clear(); }
};
function remove(o) { V.scene.remove(o); o.traverse(x => { if (x.material) [].concat(x.material).forEach(m => m.dispose()); if (x.geometry && !Object.values(geoCache).includes(x.geometry)) x.geometry.dispose(); }); }
EV.on('burst', d => { if (V) { spark(d.p, d.c, d.n); if (d.n >= 12) flashFx(d.p, d.c, d.n >= 20 ? 1.4 : 0.8); } });
EV.on('break', d => { if (V) { breakFx(d.p); spark(d.p, '#ffffff', 30, 1.6); } });
})();

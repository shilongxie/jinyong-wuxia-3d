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
const X = new THREE.Vector3(1, 0, 0), T3 = p => new THREE.Vector3(p.x, p.y, p.z);
const aim = (o, d) => o.quaternion.setFromUnitVectors(X, T3(d).normalize()); // 本地 +X 指向 d
let palmTex, flameTex, crescentTex;
const fsprite = (c, size, op, k, map) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: map || flameTex, color: hdr(c, k || 2.5), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: op ?? 1 })); sp.scale.setScalar(size); return sp; };
function textures() {
  flameTex = V.canvasTex(128, 128, g => { for (let i = 0; i < 14; i++) { const x = 64 + (Math.random() - 0.5) * 40, y = 64 + (Math.random() - 0.5) * 50, r = 14 + Math.random() * 26, gr = g.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, 'rgba(255,255,255,.55)'); gr.addColorStop(0.5, 'rgba(255,255,255,.18)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); } });
  crescentTex = V.canvasTex(256, 256, g => { const gr = g.createRadialGradient(128, 128, 70, 128, 128, 126); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.75, 'rgba(255,255,255,.9)'); gr.addColorStop(0.86, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.beginPath(); g.arc(128, 128, 126, -1.3, 1.3); g.arc(128, 128, 60, 1.3, -1.3, true); g.fill(); });
  palmTex = V.canvasTex(128, 160, g => { g.fillStyle = '#fff'; g.beginPath(); g.ellipse(64, 108, 34, 40, 0, 0, 7); g.fill(); [[38, 52, 30], [55, 40, 38], [73, 42, 36], [90, 56, 28]].forEach(([x, y, l]) => { g.beginPath(); g.ellipse(x, y, 8, l / 2 + 6, 0, 0, 7); g.fill(); }); g.beginPath(); g.ellipse(104, 106, 8, 20, -0.9, 0, 7); g.fill(); });
}

const T = {
  finger: { make: h => { const g = new THREE.Group(), L = 1.4; const o1 = new THREE.Mesh(geo('cyl'), add(h.color, 0.55)); o1.scale.set(0.06, L, 0.06); o1.rotation.z = Math.PI / 2; o1.position.x = -L / 2; g.add(o1);
      const c1 = new THREE.Mesh(geo('cyl'), add('#ffffff')); c1.scale.set(0.02, L, 0.02); c1.rotation.z = Math.PI / 2; c1.position.x = -L / 2; g.add(c1); g.add(V.sprite(h.color, 0.5)); return g; },
    upd: (o, h) => { o.position.copy(T3(h.pos)); aim(o, h.vel); } },
  dragon: { head: () => {
      const head = new THREE.Group();
      // 头部轮廓：[x, y, 大小]（本地坐标，+X 朝前）
      [[0, 0, 0.7], [0.32, -0.02, 0.5], [0.55, -0.05, 0.36], [0.72, -0.07, 0.24], [0.3, -0.24, 0.34], [0.52, -0.28, 0.24], [-0.25, 0.12, 0.6], [-0.4, 0.3, 0.42], [-0.15, 0.3, 0.36]]
        .forEach(([x, y, r], i) => { const f = fsprite(i < 4 ? '#ffc060' : '#ff8a28', r * 1.3, 0.7, 1.25); f.position.set(x, y, 0); head.add(f); const c = fsprite('#ffe6b0', r * 0.55, 0.55, 1.1); c.position.set(x, y, 0.01); head.add(c); });
      [-1, 1].forEach(z => { const horn = new THREE.Mesh(geo('cone'), add('#ffe2a0', 0.95, 1.8)); horn.scale.set(0.035, 0.5, 0.035); horn.position.set(-0.32, 0.34, z * 0.12); horn.rotation.set(z * 0.25, 0, 1.15); head.add(horn);
        const eye = fsprite('#fff4c0', 0.13, 1, 3, V.GLOW); eye.position.set(0.22, 0.1, z * 0.12); head.add(eye);
        const wh = new THREE.Mesh(geo('cyl'), add('#ffd890', 0.8, 1.8)); wh.scale.set(0.01, 0.9, 0.01); wh.position.set(0.55, -0.1, z * 0.25); wh.rotation.set(z * 1.0, 0, 1.0); head.add(wh); });
    return head; } },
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
  absorb: { make: () => new THREE.Group(),
    upd: (o,h) => {
      if(o.userData.frame===h.t)return;
      o.userData.frame=h.t;
      const p=T3(meleeCenter(h)).lerp(T3(WX.hand(h.owner)),(h.t%7)/7);
      WX.FX2.emit(p,h.color,5,0,.55);
    } },
  palmhit: { make: h => T.palm.make(h), upd: (o, h, k) => { o.position.copy(T3(meleeCenter(h))); o.scale.setScalar(0.9 * (1.3 - k * 0.3)); o.children.forEach(c => c.material.opacity = k); } },
  wave: { make: h => { const g = new THREE.Group(), r1 = new THREE.Mesh(geo('ring'), add(h.color, 0.9)), r2 = new THREE.Mesh(geo('ring'), add(h.color, 0.7)); r2.rotation.x = -Math.PI / 2; g.add(r1, r2); return g; },
    upd: (o, h, k) => { const c = h.kind === 'melee' ? meleeCenter(h) : h.pos, R = h.r * (1.2 - k * 0.6); o.position.copy(T3(c)); o.children[0].lookAt(V.camera.position); o.scale.setScalar(R); o.children.forEach(m => m.material.opacity = k); } }
};
// ---- 以下为新增英雄用到的特效 ----
// 火焰刀：一团带尾焰的火
T.fire = { make: h => {
    const o=new THREE.Group();o.add(fsprite(h.color,1.25,.65,1.4));return o;
  }, upd: (o,h) => {
    o.position.copy(T3(h.pos));o.scale.setScalar(Math.max(.3,h.r*2));
    if(o.userData.frame===h.t)return;
    o.userData.frame=h.t;WX.FX2.emit(h.pos,'#ff9438',7,3,.8);
  } };
// 冰晶：旋转的冰块 + 寒气
T.ice = { make: h => { const g = new THREE.Group(); g.add(new THREE.Mesh(geo('ico'), new THREE.MeshPhysicalMaterial({ color: '#cfefff', roughness: 0.05, metalness: 0, transparent: true, opacity: 0.75, emissive: '#5ab8ff', emissiveIntensity: 0.6 })));
    g.add(new THREE.Mesh(geo('ico'), new THREE.MeshBasicMaterial({ color: hdr('#ffffff', 1.6), wireframe: true, transparent: true, opacity: 0.6 }))); g.add(fsprite(h.color, 3, 0.45, 1.4, V.GLOW)); return g; },
  upd: (o, h) => { o.position.copy(T3(h.pos)); o.scale.setScalar(h.r); o.children[0].rotation.set(G.frame * 0.1, G.frame * 0.13, 0); o.children[1].rotation.copy(o.children[0].rotation); } };
// 飞针 / 箭：细长发光的针，带拖影
T.needle = { make: h => { const g = new THREE.Group(), n = new THREE.Mesh(geo('cyl'), add(h.color, 1, 2.2)); n.scale.set(0.008, 0.36, 0.008); n.rotation.z = Math.PI / 2; g.add(n); const tr = new THREE.Mesh(geo('cyl'), add(h.color, 0.35, 1.5)); tr.scale.set(0.02, 0.9, 0.02); tr.rotation.z = Math.PI / 2; tr.position.x = -0.5; g.add(tr); g.add(fsprite(h.color, 0.2, 0.9, 2, V.GLOW)); return g; },
  upd: (o, h) => { o.position.copy(T3(h.pos)); aim(o, h.vel); } };
T.arrow = { make: h => { const g = new THREE.Group(), shaft = new THREE.Mesh(geo('cyl'), new THREE.MeshStandardMaterial({ color: '#8a6a3a', roughness: 0.6 })); shaft.scale.set(0.012, 0.9, 0.012); shaft.rotation.z = Math.PI / 2; g.add(shaft);
    const tip = new THREE.Mesh(geo('cone'), new THREE.MeshStandardMaterial({ color: '#cfd6de', metalness: 0.9, roughness: 0.2 })); tip.scale.set(0.03, 0.1, 0.03); tip.rotation.z = -Math.PI / 2; tip.position.x = 0.48; g.add(tip);
    const tr = new THREE.Mesh(geo('cyl'), add(h.color, 0.4, 1.6)); tr.scale.set(0.03, 1.6, 0.03); tr.rotation.z = Math.PI / 2; tr.position.x = -1; g.add(tr); return g; },
  upd: (o, h) => { o.position.copy(T3(h.pos)); aim(o, h.vel); } };
// 花瓣：落英神剑掌
T.petal = { make: h => {
    const o=new THREE.Group();o.add(fsprite(h.color,1,.35,1.2,V.GLOW));return o;
  }, upd: (o,h) => {
    o.position.copy(T3(h.pos));
    if(o.userData.frame===h.t)return;
    o.userData.frame=h.t;WX.FX2.emit(h.pos,h.color,4,4,.55);
  } };
// 分身：用出招者自己的模型做半透明残影，从对手背后冲来
T.clone = { make: h => { const r = V.makeRig(h.owner.def, { ghost: true }); r.root.userData.rig = r; return r.root; },
  upd: (o, h) => { const p = h.pos, sc = h.owner.scale, v = h.vel; V.poseRig(o.userData.rig, { def: h.owner.def, p: { x: p.x, y: Math.max(0, p.y - 0.62 * sc), z: p.z }, yaw: Math.atan2(-v.z, v.x), state: 'act', action: { pose: h.pose || 'palm', t: h.t, dur: h.max }, scale: sc, v }); } };
T.drainbeam = T.beam;

/* ---------------- 粒子与一次性特效 ---------------- */
const once = [];
const spark = (p,c,n,force) => WX.FX2.emit(p,c,n,0,force);
// 命中闪光
function flashFx(p, c, size) { const g = new THREE.Group(); g.position.copy(T3(p)); V.scene.add(g); const s1 = fsprite(c || '#fff3d0', size || 0.9, 1, 3, V.GLOW); g.add(s1); once.push({ g, life: 10, max: 10, flash: s1, size: size || 0.9 }); }
// 乔峰出降龙十八掌时，一条火龙先绕身盘旋一圈（参考图 4）
function coilFx(f) {
  const c = WX.center(f);
  for (let i=0;i<12;i++) {
    const a = i*Math.PI/6;
    WX.FX2.emit({x:c.x+Math.cos(a)*.8,y:c.y+i*.08,z:c.z+Math.sin(a)*.8},'#ff9a32',3,3);
  }
}
// 破招：墨点四溅 + 白色剑光十字 + 冲击环
function breakFx(p) {
  const g = new THREE.Group(); g.position.copy(T3(p)); V.scene.add(g);
  WX.FX2.emit(p,'#523e38',14,2);
  [0, Math.PI / 2].forEach(r => { const m = new THREE.Mesh(geo('cyl'), add('#ffffff')); m.scale.set(0.03, 3, 0.03); m.rotation.z = r + 0.6; m.userData.flash = true; g.add(m); });
  const ring = new THREE.Mesh(geo('ring'), add('#e8f4ff', 1)); ring.userData.ring = true; g.add(ring);
  once.push({ g, life: 36, max: 36 });
}
const map = new Map();
WX.FX = {
  T, spark,
  tick() {
    WX.FX2.tick();
    for (let i = once.length - 1; i >= 0; i--) { const o = once[i], k = --o.life / o.max;
      if (o.flash) o.flash.scale.setScalar(o.size * (1.6 - k * 0.6)), o.flash.material.opacity = k;
      o.g.children.forEach(c => { if (c.userData.v) { c.position.add(c.userData.v); c.material.opacity = k; } else if (c.userData.ring) { c.lookAt(V.camera.position); c.scale.setScalar(0.3 + (1 - k) * 2.5); c.material.opacity = k; } else if (c.userData.flash) c.material.opacity = Math.max(0, k * 2 - 1); });
      if (o.life <= 0) { V.scene.remove(o.g); o.g.traverse(x => { if (x.material) x.material.dispose(); }); once.splice(i, 1); } }
  },
  sync() {
    if (!V) { V = WX.V; textures(); WX.FX2.init(V); WX.FX2.install(T); }
    const seen = new Set();
    G.hits.forEach(h => { if(h.owner.def.anime)return;const key = WX.FX2.keyFor(h); if (!key || !T[key]) return; seen.add(h.id);
      let o = map.get(h.id); if (!o) { o = T[key].make(h); V.scene.add(o); map.set(h.id, o); if (key === 'dragon' && h.t <= 2) coilFx(h.owner); } T[key].upd(o, h, Math.max(0, h.life / h.max)); });
    map.forEach((o, id) => { if (seen.has(id)) return; const u = o.userData; if (u.fade === undefined) u.fade = 8; u.fade--;
      o.traverse(x => { if (x.material) [].concat(x.material).forEach(m => { m.transparent = true; m.opacity *= 0.78; }); }); if (u.fade <= 0) { remove(o); map.delete(id); } });
  },
  clear() { map.forEach(remove); map.clear(); once.splice(0).forEach(o=>remove(o.g)); WX.FX2.clear(); }
};
function remove(o) { V.scene.remove(o); o.traverse(x => { if (x.material) [].concat(x.material).forEach(m => m.dispose()); if (x.geometry && !Object.values(geoCache).includes(x.geometry)) x.geometry.dispose(); }); }
EV.on('burst', d => { if (V && !G.F.every(f=>f.def.anime)) { spark(d.p, d.c, d.n);  } });
EV.on('break', d => { if (V) { breakFx(d.p); spark(d.p, '#ffffff', 30, 1.6); } });
})();

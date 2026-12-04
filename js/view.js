/* =====================================================================
 * view.js —— 飞天版 3D 画面（Three.js r161，本地 lib/）
 * 人物读取各自离线合并的原生 GLB 动作；保留残影、剑光、镜头、HUD 与主循环。
 * 场景与后期在 world.js。只读 core.js 状态。
 * 未完成骨骼动作的人物不进入正式对战；加载失败明确报错，没有程序人物回退。
 * ===================================================================== */
(function () {
THREE.ColorManagement.enabled = true; // 颜色按 sRGB 正确换算（之前偏灰偏粉就是这个原因）
const { G, EV, getPose, clamp, lerp, center, ARENA } = WX;
const W = 960, H = 540, FONT = '"Ma Shan Zheng","STKaiti","KaiTi",serif';
const V = WX.V = {};
const stageEl = document.getElementById('stage'), hud = document.getElementById('hud'), hctx = hud.getContext('2d');
let R, scene, camera, sun, sunRig, post;
const T3 = p => new THREE.Vector3(p.x, p.y, p.z);
const LOW = WX.LOW = /iPhone|iPad|Android|Mobile/i.test(navigator.userAgent) || matchMedia('(pointer:coarse)').matches ||
  (navigator.deviceMemory || 8) <= 4 || (navigator.hardwareConcurrency || 8) <= 4; // 手机降一点画质保帧率

/* ---------------- 材质 ---------------- */
const col = (hex, amt) => { const c = new THREE.Color(hex); if (amt) c.offsetHSL(0, 0, amt); return c; };
const std = (c, o) => new THREE.MeshStandardMaterial(Object.assign({ color: col(c), roughness: 0.8, metalness: 0 }, o || {}));
const silk = c => new THREE.MeshPhysicalMaterial({ color: col(c), roughness: 0.6, sheen: 0.9, sheenRoughness: 0.45, sheenColor: col(c).lerp(new THREE.Color('#ffffff'), 0.45), side: THREE.DoubleSide });
const ghostMat = c => new THREE.MeshBasicMaterial({ color: col(c, 0.15), transparent: true, opacity: 0.35, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
V.canvasTex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
const GLOW = V.GLOW = V.canvasTex(128, 128, (g, w) => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.35, 'rgba(255,255,255,.55)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, w, w); });
V.sprite = (color, size, opacity, map, normal) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: map || GLOW, color: col(color), blending: normal ? THREE.NormalBlending : THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: opacity ?? 1 })); s.scale.set(size, size, 1); return s; };
V.col = col;

/* ---------------- 旧人物的程序头像工具（不用于正式对战模型） ----------------
 * root(脚底，本地 +X 朝前) > body > hip > [腿, 衣摆 skirt(12 片), torso > [头(发、飘带), 手臂(大袖) > 手 > 武器]]
 * chains：飘带 / 发带 / 长发，一节节随动作和风摆动。 */
const cap = (r, len, m, seg) => { const mesh = new THREE.Mesh(new THREE.CapsuleGeometry(r, Math.max(0.01, len - r * 2), 6, seg || 12), m); mesh.castShadow = true; return mesh; };
function limb(len, rad, m) { const g = new THREE.Group(), mesh = cap(rad, len, m); mesh.position.y = -len / 2; g.add(mesh); g.userData.len = len; return g; }
function chain(parent, n, seg, w, thick, m) { const segs = []; let p = parent; for (let i = 0; i < n; i++) { const g = new THREE.Group(); if (i) g.position.y = -seg; const b = new THREE.Mesh(new THREE.BoxGeometry(thick, seg, w), m); b.position.y = -seg / 2; b.castShadow = true; g.add(b); p.add(g); segs.push(g); p = g; } return segs; }
function instanceRigChains(r,ghost){
  const groups=new Map();for(const chain of r.chains)for(const seg of chain.segs){const mesh=seg.children.find(o=>o.isMesh);if(!mesh||mesh.geometry.type!=='BoxGeometry')continue;const key=mesh.material.uuid;if(!groups.has(key))groups.set(key,[]);mesh.updateMatrix();const p=mesh.geometry.parameters,local=mesh.matrix.clone().multiply(new THREE.Matrix4().makeScale(p.width,p.height,p.depth));groups.get(key).push({seg,local,material:mesh.material});mesh.removeFromParent();mesh.geometry.dispose();}
  r.instances=[];const geometry=new THREE.BoxGeometry(1,1,1);for(const entries of groups.values()){const mesh=new THREE.InstancedMesh(geometry,entries[0].material,entries.length);mesh.name='rig-ribbon-instances';mesh.castShadow=!ghost;mesh.frustumCulled=false;r.root.add(mesh);r.instances.push({mesh,entries});}if(!r.instances.length)geometry.dispose();
}
function updateRigInstances(r){
  if(!r.instances?.length)return;let hasVisible=false;
  for(const {mesh,entries}of r.instances){let any=false;for(const e of entries){e.visible=true;for(let p=e.seg;p&&p!==r.root;p=p.parent)if(!p.visible){e.visible=false;break;}any ||= e.visible;}mesh.visible=any;hasVisible ||= any;}
  if(!hasVisible)return;r.root.updateMatrixWorld(true);const inverse=r.root.matrixWorld.clone().invert(),matrix=new THREE.Matrix4();
  for(const {mesh,entries}of r.instances){if(!mesh.visible)continue;for(let i=0;i<entries.length;i++){const e=entries[i];if(e.visible)matrix.multiplyMatrices(inverse,e.seg.matrixWorld).multiply(e.local);else matrix.makeScale(0,0,0);mesh.setMatrixAt(i,matrix);}mesh.instanceMatrix.needsUpdate=true;}
}
function batchRigParts(r,ghost){
  if(!THREE.mergeGeometries)return;
  const parents=[];r.root.traverse(o=>{if(o.isMesh)o.castShadow=!ghost;if(o.children.length)parents.push(o);});
  for(const parent of parents){const groups=new Map();for(const o of parent.children){if(!o.isMesh||o.children.length||Array.isArray(o.material)||o.geometry===r.cloth?.g)continue;const key=o.material.uuid+':'+Object.keys(o.geometry.attributes).sort().join(',');if(!groups.has(key))groups.set(key,[]);groups.get(key).push(o);}
    for(const meshes of groups.values()){if(meshes.length<2)continue;const copies=meshes.map(o=>{o.updateMatrix();const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();g.applyMatrix4(o.matrix);return g;}),geometry=THREE.mergeGeometries(copies);copies.forEach(g=>g.dispose());if(!geometry)continue;const mesh=new THREE.Mesh(geometry,meshes[0].material);mesh.castShadow=!ghost;mesh.name='rig-static-parts';parent.add(mesh);meshes.forEach(o=>{o.removeFromParent();o.geometry.dispose();});}
  }
}
function makeRig(d, opt) {
  opt = opt || {}; const gh = opt.ghost, M = (c, o) => gh ? ghostMat(c) : std(c, o), S = c => gh ? ghostMat(c) : silk(c);
  const robe = S(d.robe), robeIn = S(col(d.robe, -0.12).getStyle()), trim = M(d.trim, { roughness: 0.5 }), pants = M(d.pants), pantsD = M(col(d.pants, -0.06).getStyle()), skin = M(d.skin, { roughness: 0.5 }),
    hair = M(d.hairC || '#111', { roughness: 0.4 }), boot = M('#1b1815', { roughness: 0.55 });
  const root = new THREE.Group(), body = new THREE.Group(), hip = new THREE.Group(); root.add(body); body.add(hip); hip.position.y = 0.52;
  const r = { root, body, hip, chains: [], panels: [] };
  const mkLeg = (m, z) => { const up = limb(0.27, 0.056, m), lo = limb(0.27, 0.047, m); up.position.z = z; lo.position.y = -0.27; up.add(lo);
    const ft = cap(0.045, 0.16, boot, 8); ft.rotation.z = Math.PI / 2; ft.position.set(0.04, -0.27, 0); lo.add(ft); hip.add(up); return { up, lo }; };
  r.legF = mkLeg(pants, 0.08); r.legB = mkLeg(pantsD, -0.08);
  // 衣摆：一整块长袍下摆（前面开衩露出裤腿），每帧按腿的动作、速度和风做布料变形
  const skirt = new THREE.Group(); skirt.position.y = 0.0; hip.add(skirt); r.skirt = skirt;
  { const len = 0.5, g = new THREE.CylinderGeometry(0.135, 0.25, len, 28, 8, true, Math.PI / 2 + 0.28, Math.PI * 2 - 0.56); g.translate(0, -len / 2, 0);
    const m = new THREE.Mesh(g, robe); m.castShadow = true; skirt.add(m); r.cloth = { g, base: Float32Array.from(g.attributes.position.array), len };
    const under = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.2, 0.36, 20, 1, true), robeIn); under.position.y = -0.18; skirt.add(under); }
  // 上身
  const torso = new THREE.Group(); hip.add(torso); r.torso = torso;
  const chest = new THREE.Mesh(new THREE.LatheGeometry([[0.125, 0], [0.135, 0.12], [0.155, 0.28], [0.165, 0.37], [0.12, 0.43], [0.05, 0.45]].map(p => new THREE.Vector2(p[0], p[1])), 16), robe);
  chest.scale.z = 0.8; chest.castShadow = true; torso.add(chest);
  const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.138, 0.134, 0.08, 18), trim); belt.scale.z = 0.82; belt.position.y = 0.05; torso.add(belt);
  if (!gh) {
    // 交领：右衽，一条镶边从左肩沿胸口斜到右腰，另一条短的在下面
    [[-1, 0.43, 0.1, 0.012, 0.17], [1, 0.42, 0.3, 0.01, 0.085]].forEach(([side, y0, y1, rad, span]) => { const pts = [];
      for (let k = 0; k <= 8; k++) { const q = k / 8, y = y0 + (y1 - y0) * q, rr = y > 0.37 ? 0.16 - (y - 0.37) * 0.6 : 0.15, zz = side * (0.085 - q * span), xx = Math.sqrt(Math.max(0.0001, rr * rr - (zz / 0.8) * (zz / 0.8))) + 0.004; pts.push(new THREE.Vector3(xx, y, zz)); }
      const tb = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, rad, 6), trim); torso.add(tb); });
    const knot = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.06, 0.07), trim); knot.position.set(0.14, 0.05, 0.03); torso.add(knot);
    [0.02, 0.055].forEach(z => { const base = new THREE.Group(); base.position.set(0.14, 0.03, z); torso.add(base); r.chains.push({ segs: chain(base, 5, 0.07, 0.035, 0.008, trim), k: 1.2, rest: 0.05 }); }); // 腰间飘带
  }
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.045, 0.08, 10), skin); neck.position.y = 0.47; torso.add(neck);
  // 头
  const head = new THREE.Group(); head.position.y = 0.58; torso.add(head); r.head = head;
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.1, 24, 18), skin); skull.scale.set(0.86, 1.12, 0.84); skull.castShadow = true; head.add(skull);
  if (!gh) {
    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.014, 0.04, 8), skin); nose.rotation.z = -Math.PI / 2; nose.position.set(0.09, -0.005, 0); head.add(nose);
    [-1, 1].forEach(z => { const ear = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), skin); ear.scale.set(0.5, 1, 0.4); ear.position.set(0, 0, z * 0.085); head.add(ear);
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.011, 8, 8), M('#14100c', { roughness: 0.2 })); eye.scale.set(0.5, 0.7, 1); eye.position.set(0.078, 0.02, z * 0.034); head.add(eye);
      const brow = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.007, 0.03), hair); brow.position.set(0.082, 0.045, z * 0.034); brow.rotation.x = z * 0.18; head.add(brow); });
    const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.004, 0.004, 0.028), M('#8a4a40')); mouth.position.set(0.083, -0.05, 0); head.add(mouth);
  }
  if (d.hair !== 'bald') {
    const capM = new THREE.Mesh(new THREE.SphereGeometry(0.108, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.58), hair); capM.scale.set(0.92, 1.12, 0.92); capM.rotation.z = 0.62; head.add(capM);
    if (d.hair === 'bun') { const bun = new THREE.Mesh(new THREE.SphereGeometry(0.05, 14, 10), hair); bun.position.set(-0.025, 0.125, 0); head.add(bun);
      const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.04, 10), trim); crown.position.set(-0.02, 0.165, 0); head.add(crown);
      if (!gh) [-0.02, 0.02].forEach(z => { const b = new THREE.Group(); b.position.set(-0.07, 0.13, z); head.add(b); r.chains.push({ segs: chain(b, 6, 0.06, 0.03, 0.006, trim), k: 1.6, rest: -0.3 }); }); }
    if (d.hair === 'long' || d.hair === 'white') { const b = new THREE.Group(); b.position.set(-0.075, 0.04, 0); head.add(b);
      if (!gh) r.chains.push({ segs: chain(b, 6, 0.065, 0.16, 0.03, hair), k: 0.8, rest: -0.12 }); else { const h2 = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.36, 0.16), hair); h2.position.set(-0.08, -0.14, 0); head.add(h2); } }
  } else if (d.monk) [-0.035, 0, 0.035].forEach(z => { const dot = new THREE.Mesh(new THREE.SphereGeometry(0.008, 6, 6), M('#8a5a3a')); dot.position.set(0.01, 0.11, z); head.add(dot); });
  if (d.beard) { const long = d.hair === 'white', bd = new THREE.Mesh(new THREE.ConeGeometry(0.04, long ? 0.22 : 0.12, 10), M(d.beard, { roughness: 0.4 })); bd.rotation.z = Math.PI; bd.position.set(0.07, long ? -0.17 : -0.12, 0); head.add(bd); }
  // 手臂：上臂 + 前臂 + 大袖
  const mkArm = (m, z, noHand) => { const sh = new THREE.Mesh(new THREE.SphereGeometry(0.07, 14, 10), m); sh.position.set(0, 0.39, z); torso.add(sh);
    const up = limb(0.23, 0.052, m), lo = limb(0.21, 0.044, m); up.position.set(0, 0.39, z); lo.position.y = -0.23; up.add(lo);
    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.085, 0.16, 16, 1, true), m); sleeve.position.y = -0.14; sleeve.castShadow = true; lo.add(sleeve);
    const wrist = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.05, 8), skin); wrist.position.y = -0.2; lo.add(wrist);
    const hand = new THREE.Group(); hand.position.y = -0.21; lo.add(hand);
    if (!noHand) { const hm = new THREE.Mesh(new THREE.SphereGeometry(0.038, 12, 10), skin); hm.scale.set(0.8, 1.2, 0.6); hand.add(hm); }
    torso.add(up); return { up, lo, hand, sleeve }; };
  r.armF = mkArm(robe, 0.19); r.armB = mkArm(robeIn, -0.19, d.oneArm);
  if (d.oneArm) { r.armB.lo.visible = false; if (!gh) { const b = new THREE.Group(); b.position.y = -0.2; r.armB.up.add(b); r.chains.push({ segs: chain(b, 5, 0.08, 0.14, 0.01, robeIn), k: 1.4, rest: 0 }); } } // 空袖随风
  if (d.weapon) {
    const w = new THREE.Group(); r.armF.hand.add(w); r.weapon = w; r.base = new THREE.Object3D(); w.add(r.base); r.tip = new THREE.Object3D(); w.add(r.tip);
    r.blade = gh ? ghostMat('#e0e8f0') : new THREE.MeshStandardMaterial({ color: '#d8e2ec', metalness: 0.9, roughness: 0.18, emissive: '#9fc8ff', emissiveIntensity: 0 });
    if (d.weapon === 'sword') { const bl = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.66, 0.008), r.blade); bl.position.y = -0.36; w.add(bl); const gd = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.022, 0.035), trim); gd.position.y = -0.03; w.add(gd);
      const tas = new THREE.Group(); tas.position.y = 0.04; w.add(tas); if (!gh) r.chains.push({ segs: chain(tas, 3, 0.05, 0.015, 0.008, M('#c8281e')), k: 1.5, rest: 0 }); r.base.position.y = -0.08; r.tip.position.y = -0.69; }
    if (d.weapon === 'heavy') { r.blade = gh ? ghostMat('#333') : new THREE.MeshStandardMaterial({ color: '#2a2a2e', metalness: 0.7, roughness: 0.45, emissive: '#5a6070', emissiveIntensity: 0 });
      const bl = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.82, 0.035), r.blade); bl.position.y = -0.46; w.add(bl); r.base.position.y = -0.1; r.tip.position.y = -0.86; }
    if (d.weapon === 'staff') { const jade = d.id === 'huangrong'; r.blade = gh ? ghostMat(jade ? '#5fc46a' : '#5a3a20') : new THREE.MeshStandardMaterial({ color: jade ? '#4fb860' : '#4a3020', roughness: jade ? 0.25 : 0.7, metalness: 0.1, emissive: jade ? '#4fdc70' : '#6a4a2a', emissiveIntensity: 0 });
      const st = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.02, 1.15, 10), r.blade); st.position.y = -0.25; w.add(st);
      if (d.id === 'ouyangfeng') { const sn = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.018, 8, 16, Math.PI * 1.5), M('#2f4a2a')); sn.position.y = 0.32; w.add(sn); }
      r.base.position.y = -0.1; r.tip.position.y = -0.82; }
    w.traverse(o => { if (o.isMesh) o.castShadow = true; });
  }
  batchRigParts(r,gh);instanceRigChains(r,gh);
  root.scale.setScalar(Math.max(.8,d.scale || 1)*1.25);
  return r;
}
function poseRig(r, f) {
  const P = getPose(f), t = G.frame;
  r.hip.position.y = 0.52 - P.bob * 0.01; r.body.rotation.z = -P.rot; r.torso.rotation.z = -P.lean;
  r.legF.up.rotation.z = P.fl[0]; r.legF.lo.rotation.z = P.fl[1] - P.fl[0]; r.legB.up.rotation.z = P.bl[0]; r.legB.lo.rotation.z = P.bl[1] - P.bl[0];
  r.armF.up.rotation.z = P.fa[0]; r.armF.lo.rotation.z = P.fa[1] - P.fa[0]; r.armB.up.rotation.z = P.ba[0]; r.armB.lo.rotation.z = P.ba[1] - P.ba[0];
  r.root.position.set(f.p.x, f.p.y, f.p.z); r.root.rotation.y = f.yaw || 0;
  // 动作带动上身扭转，出招更有力
  const a = f.action, p = a ? clamp(a.t / a.dur, 0, 1) : 0, swing = a ? Math.sin(Math.PI * p) : 0;
  r.torso.rotation.y = P.twist ?? (a ? Math.sin(p * Math.PI * 2) * 0.35 : Math.sin(t * 0.05) * 0.03); r.hip.rotation.y = r.torso.rotation.y * 0.3; r.head.rotation.y = -r.torso.rotation.y * 0.6;
  r.armF.up.rotation.x = -0.1 - swing * 0.2; r.armB.up.rotation.x = 0.1 + swing * 0.15;
  // 布料：速度越快越往后飘，腿迈开时衣摆被撑开
  const sp = f.v ? Math.min(1.4, Math.hypot(f.v.x, f.v.y, f.v.z) * 6) : 0, moving = ['flyMove', 'dash', 'walk', 'tumble'].includes(f.state) || (a && ['dash', 'flyMove'].includes(a.pose));
  const stream = moving ? sp : sp * 0.3, air = f.flying || (f.p && f.p.y > 0.05) ? 0.25 : 0;
  if (r.cloth && r.hip.visible) { const c = r.cloth, P2 = c.g.attributes.position.array, B = c.base, fl = Math.sin(P.fl[0]), bl = Math.sin(P.bl[0]);
    for (let i = 0; i < P2.length; i += 3) { const x = B[i], y = B[i + 1], z = B[i + 2], h = -y / c.len, th = Math.atan2(x, z), fx = Math.sin(th);
      const legPush = (fx > 0 ? fl : -bl) * Math.max(0, Math.abs(fx)) * 0.32 * h;           // 迈腿撑开前后摆
      const sideZ = Math.cos(th) > 0 ? Math.max(0, fl) * 0.05 : 0;
      const wave = Math.sin(t * 0.11 + th * 3 + h * 5) * (0.012 + stream * 0.03) * h;
      P2[i] = x + legPush * Math.sign(fx || 1) * Math.abs(fx) - (stream * 0.42 + air * 0.22) * Math.pow(h, 1.4) + wave;
      P2[i + 1] = y + (stream * 0.14 + air * 0.1) * Math.pow(h, 1.6) * c.len;
      P2[i + 2] = z + wave * 0.6 + sideZ * h; }
    c.g.attributes.position.needsUpdate = true; c.g.computeVertexNormals(); }
  r.chains.forEach(c => c.segs.forEach((s, i) => { s.rotation.z = (i === 0 ? c.rest : 0) - stream * 0.45 * c.k / c.segs.length * 2 + Math.sin(t * 0.13 - i * 0.7 + c.k) * 0.07 * c.k * (1 + stream); s.rotation.x = Math.sin(t * 0.07 - i * 0.5) * 0.05 * c.k; }));
  if(r.blade&&r.blade.emissiveIntensity!==undefined){r.blade.emissiveIntensity=0;r.blade.emissive?.set(0);}
  updateRigInstances(r);
}
V.makeRig = makeRig; V.poseRig = poseRig;

/* ---------------- Own-character native GLBs: direct playback, fixed author sockets ---------------- */
const loader = THREE.GLTFLoader ? new THREE.GLTFLoader() : null;
if (loader && window.MeshoptDecoder) loader.setMeshoptDecoder(MeshoptDecoder);
const Y = new THREE.Vector3(0, 1, 0);
const nativeAssets = new Map();
const COMMON_CLIPS = ['idle_fight','walk_fwd','walk_back','strafe','run','jump','palm','cast','hit_head','hit_body','stagger_back','interrupted','knockdown','get_up','block','dodge','ult_pose','victory','defeat'];
function assetError(d, error) {
  if (!(error instanceof Error)) error = new Error(String(error));
  error.characterId = d.id;
  EV.emit('assetError', { id: d.id, error });
  return error;
}
function nativeBones(root) {
  const bone = name => root.getObjectByName('mixamorig'+name) || root.getObjectByName('mixamorig:'+name);
  return {hips:bone('Hips'),spine:bone('Spine'),chest:bone('Spine2'),head:bone('Head'),handR:bone('RightHand'),handL:bone('LeftHand'),armR:bone('RightArm'),foreR:bone('RightForeArm'),thighR:bone('RightUpLeg'),shinR:bone('RightLeg')};
}
function nativeAsset(d) {
  if(d.model?.spriteRig){
    if(typeof ToonFighter!=='function')return Promise.reject(assetError(d,new Error('人物图集模块尚未加载，请刷新')));
    return ToonFighter.load(d).then(asset=>{EV.emit('assetProgress',{id:d.id,phase:'ready',done:true});return asset;}).catch(error=>{throw assetError(d,error);});
  }
  if (!d.model?.native || !loader) return Promise.reject(assetError(d,new Error('人物尚未完成自身原生动作：'+d.name)));
  if(typeof THREE.cloneSkeleton!=='function'||typeof NativeCharacterAnimation!=='function')return Promise.reject(assetError(d,new Error('人物引擎尚未更新，请刷新页面后重试')));
  const key=d.model.url+'|'+d.model.metadata;
  const progress=(phase,loaded=0,total=0,done=false)=>EV.emit('assetProgress',{id:d.id,loaded,total,phase,done});
  const ready=asset=>{progress('model',asset.metadata.bytes||0,asset.metadata.bytes||0,true);return asset;};
  if(nativeAssets.has(key))return nativeAssets.get(key).then(ready);
  const context={cancelled:false,scenes:new Set(),expected:{model:0,weapon:0},last:{}},controller=new AbortController();let timer;
  const release=gl=>{disposeModelTextures(gl.scene);disposeObj(gl.scene);};
  const sceneLoad=(url,phase)=>{
    progress(phase);
    return loader.loadAsync(url,event=>{if(!context.cancelled){const loaded=event.loaded||0,total=event.total||context.expected[phase]||0;context.last[phase]={loaded,total};progress(phase,loaded,total,false);}}).then(gl=>{
      if(context.cancelled){release(gl);throw new Error('人物加载已结束');}
      context.scenes.add(gl);const last=context.last[phase]||{},size=last.total||context.expected[phase]||last.loaded||0;progress(phase,size,size,false);return gl;
    });
  };
  const knownWeapon=d.model.weapon;
  // Start critical requests together. No GLB waits behind the JSON round trip.
  progress('metadata');
  const metadataLoad=fetch(d.model.metadata,{signal:controller.signal,priority:'high'}).then(async response=>{
    if(!response.ok)throw new Error('人物信息 HTTP '+response.status);
    const text=await response.text(),metadata=JSON.parse(text);
    if(metadata.id!==d.id||metadata.runtimeRetargeting!==false)throw new Error('人物原生动作信息不匹配');
    context.expected.model=metadata.bytes||0;context.expected.weapon=metadata.weaponBytes||0;
    if(!context.cancelled)progress('metadata',new TextEncoder().encode(text).length,new TextEncoder().encode(text).length,false);
    return metadata;
  });
  const modelLoad=sceneLoad(d.model.url,'model'),weaponLoad=knownWeapon?sceneLoad(knownWeapon.url,'weapon'):Promise.resolve(null);
  const work=(async()=>{
    const [metadata,gl,knownWeaponGL]=await Promise.all([metadataLoad,modelLoad,weaponLoad]);
    const names=new Set(gl.animations.map(c=>c.name)),style=d.model.animationSet||(d.weapon==='sword'?'sword':'unarmed');
    const attacks=style==='heavy'?['great_slash_1','great_slash_2','great_slash_3']:style==='sword'?['slash_1','slash_2','slash_spin']:['jab','hook','finisher_kick'];
    const missing=[...COMMON_CLIPS,...attacks].filter(n=>!names.has(n));
    if(names.size!==gl.animations.length||missing.length)throw new Error('缺少或重名原生动作：'+missing.join('、'));
    if(!Array.isArray(metadata.nativeAnimations)||metadata.nativeAnimations.length!==names.size||metadata.nativeAnimations.some(n=>!names.has(n)))throw new Error('人物动作版本与信息清单不一致');
    const B=nativeBones(gl.scene);if(!B.hips||!B.handR||!B.head)throw new Error('原生骨骼不完整');
    for(const clip of gl.animations)for(const track of clip.tracks){const path=THREE.PropertyBinding.parseTrackName(track.name);if(!THREE.PropertyBinding.findNode(gl.scene,path.nodeName))throw new Error('动作骨骼不存在：'+track.name);}
    const weapon=metadata.weapon||knownWeapon;let weaponGL=knownWeaponGL;
    if(weapon){
      if(weapon.bone!=='mixamorigRightHand'||!Array.isArray(weapon.pos)||!Array.isArray(weapon.rot)||weapon.scale==null||!B.handR)throw new Error('武器缺少固定右手挂点');
      if(knownWeapon){
        const path=url=>{const u=new URL(url,location.href);return u.origin+u.pathname;};
        if(path(weapon.url)!==path(knownWeapon.url)||['bone','pos','rot','scale'].some(k=>JSON.stringify(weapon[k])!==JSON.stringify(knownWeapon[k])))throw new Error('武器信息版本不一致，请刷新后重试');
      }else weaponGL=await sceneLoad(weapon.url,'weapon');
    }
    if(context.cancelled)throw new Error('人物加载已结束');
    characterMaterials(gl.scene);if(weaponGL)characterMaterials(weaponGL.scene);
    return {gl,metadata,weapon,weaponGL};
  })();
  const timeout=new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error('人物加载超时，请检查网络后刷新重试')),60000);});
  const promise=Promise.race([work,timeout]).then(asset=>{clearTimeout(timer);context.scenes.clear();return ready(asset);}).catch(error=>{
    clearTimeout(timer);context.cancelled=true;controller.abort();context.scenes.forEach(release);context.scenes.clear();nativeAssets.delete(key);throw assetError(d,error);
  });
  nativeAssets.set(key,promise);return promise;
}
V.prepareFighters=async entries=>{
  const definitions=entries.map(entry=>typeof entry==='number'?WX.CHARS[entry]:entry);
  if(definitions.some(d=>!d))throw new Error('人物选择无效');
  await Promise.all(definitions.map(nativeAsset));
  return true;
};
function cloneNative(root) {
  if(!THREE.cloneSkeleton)throw new Error('缺少原生骨骼克隆器');
  const copy=THREE.cloneSkeleton(root),materials=new Map();
  copy.traverse(o=>{if(!o.isMesh)return;o.userData.nativeSharedGeometry=true;o.frustumCulled=false;o.castShadow=true;o.receiveShadow=false;
    const material=m=>{if(!materials.has(m))materials.set(m,m.clone());return materials.get(m);};
    o.material=Array.isArray(o.material)?o.material.map(material):material(o.material);
  });
  characterMaterials(copy);return copy;
}
const POSE2CLIP={punch:'jab',punch2:'hook',kick:'finisher_kick',kick2:'finisher_kick',sword:'slash_1',swordLight:'slash_1',swordHeavy:'slash_2',guardSword:'block',combo:'slash_spin',counter:'block',palm:'palm',finger:'cast',cast:'cast',toad:'palm',dash:'dodge',flyMove:'run',win:'victory',ko:'defeat',idle:'idle_fight',walk:'walk_fwd',hit:'hit_head',hit2:'hit_body',tumble:'knockdown'};
function animKey(v,f) {
  const A=v.anim;
  if(f.dead)return 'defeat';
  if((G.phase==='ko'||G.phase==='end')&&G.winner===f.side)return 'victory';
  if(G.cine?.f===f)return 'ult_pose';
  if(f.action?.rush){const type=f.def.model.animationSet||(f.def.weapon==='sword'?'sword':'unarmed');return ({unarmed:['jab','hook','finisher_kick'],sword:['slash_1','slash_2','slash_spin'],heavy:['great_slash_1','great_slash_2','great_slash_3']})[type][f.action.rush-1];}
  if(f.state==='tumble')return f.p.y>.05?'knockdown':'get_up';
  if(f.state==='hit'||f.state==='freeze')return f.lastReact||'hit_head';
  if(f.state==='block'){
    const guard=v.model?.guardWalkAnimation;
    return guard&&Math.hypot(f.v.x,f.v.z)>.003&&A.acts[guard]?guard:'block';
  }
  if(f.state==='act'&&f.action){const raw=f.action.clip||f.action.pose;let key=POSE2CLIP[raw]||raw;
    if(raw==='combo')key=f.def.model.animationSet==='sword'?'slash_spin':'hook';
    if(raw==='punch')key=A.alt%2?'hook':'jab';
    if(raw==='sword')key=A.alt%2?'slash_2':'slash_1';
    if(raw==='dash')key=f.inv>0?'dodge':'run';
    return key;
  }
  if(f.p.y>.15)return 'jump';
  if(f.state==='walk'){if(f.input.my<-.3)return 'walk_back';if(Math.abs(f.input.mx)>.5)return f.input.mx<0&&A.acts.strafe_r?'strafe_r':'strafe';return Math.hypot(f.v.x,f.v.z)>.04?'run':'walk_fwd';}
  return 'idle_fight';
}
function updateAnim(v,f,dt) {
  const A=v.anim;if(!A)return false;
  if(f.action!==A.lastAct){if(f.action)A.alt++;A.lastAct=f.action;}
  const key=animKey(v,f),act=A.acts[key];
  if(!act){if(!v.animationFailed){v.animationFailed=true;v.model.holder.visible=false;assetError(f.def,new Error('人物缺少原生动作：'+key));}return false;}
  const restart=f.state==='act'&&f.action&&A.startedFor!==f.action||['hit','freeze'].includes(f.state)&&A.reactSerial!==f.reactSerial;
  if(key!==A.key||restart){
    const len=act.getClip().duration,speed=f.state==='act'&&f.action?len/Math.max(.15,f.action.dur/60):1;
    A.player.playAnim(key,{fade:['hit_head','hit_body','interrupted'].includes(key)?.08:.12,speed});
    A.cur=act;A.key=key;A.startedFor=f.action;A.reactSerial=f.reactSerial;
  }
  if(['walk_fwd','walk_back','strafe','strafe_r','run'].includes(key)||key===v.model?.guardWalkAnimation){
    const gaitKey=key===v.model?.guardWalkAnimation?'walk_back':key;
    const gait=v.model?.locomotion?.[key]??v.model?.locomotion?.[gaitKey],authoredSpeed=typeof gait==='number'?gait:gait?.speedMps;
    const speed=Number.isFinite(authoredSpeed)&&authoredSpeed>0?authoredSpeed:gaitKey==='run'?3:gaitKey==='walk_back'?1.3:1.5;
    const min=Number.isFinite(gait?.minRate)?Math.max(.05,gait.minRate):.45,max=Number.isFinite(gait?.maxRate)?Math.max(min,gait.maxRate):Math.max(min,2.2);
    act.setEffectiveTimeScale(THREE.MathUtils.clamp(Math.hypot(f.v.x,f.v.z)*60/speed,min,max));
  }
  const slow=G.cine?(G.cine.f===f?.2:G.cine.impact?0:.2):G.hitstop>0?0:G.finisher?.25:G.slow>0?.4:f.state==='freeze'?0:1;
  const timed=f.state==='act'&&f.action&&(!G.cine||f.action.clip);
  act.paused=!!timed;
  if(timed)act.time=Math.min(act.getClip().duration,f.action.t/f.action.dur*act.getClip().duration);
  if(['hit','tumble'].includes(f.state)&&f.reactDuration){act.paused=true;const progress=Math.min(1,(f.reactT||0)/f.reactDuration),lead=key==='knockdown'?.22:0;act.time=Math.min(act.getClip().duration,(lead+(1-lead)*progress)*act.getClip().duration);}
  A.visualDelta=dt*slow;A.player.update(A.visualDelta);return true;
}
function attachModel(v,d) {
  v.ready=false;
  if(d.model?.spriteRig){
    nativeAsset(d).then(async()=>{
      if(v.disposed)return;
    const actor=v.anime=new ToonFighter(d);
      actor.onError=error=>{if(!v.disposed){v.loadError=error;v.ready=false;assetError(d,error);}};
      v.rig.root.add(actor.root);
      const B=actor.bones;
      v.model={holder:actor.root,B,finger:B.handR,ok:true,anime:true};
      v.rig.base=B.handR;v.rig.tip=B.handR;v.rig.armF.hand=B.handR;
      B.handR.add(v.handGlow);v.handGlow.position.set(0,0,.015);
      const ghostMap=new THREE.TextureLoader().load(d.model.portraits.full);ghostMap.colorSpace=THREE.SRGBColorSpace;v.animeGhostMap=ghostMap;
      v.animeGhosts=Array.from({length:3},()=>{const sprite=new THREE.Sprite(new THREE.SpriteMaterial({map:ghostMap,color:d.id==='duanyu'?'#9fe5ee':'#edd1a1',transparent:true,opacity:0,depthWrite:false,toneMapped:false}));const frame=d.model.ghostFrame;sprite.scale.set(frame.scale[0],frame.scale[1],1);sprite.center.set(frame.center[0],frame.center[1]);sprite.visible=false;scene.add(sprite);return sprite;});
      await actor.whenReady;
      if(v.disposed)return;
      v.ready=true;
    }).catch(error=>{if(!v.disposed){v.loadError=error;assetError(d,error);}});
    return;
  }
  nativeAsset(d).then(asset=>{
    if(v.disposed)return;
    const m=cloneNative(asset.gl.scene),holder=new THREE.Group();holder.name='native_visual';holder.add(m);v.rig.root.add(holder);v.imported=m;
    const transform=d.model.transform||{pos:[0,0,0],rot:[0,90,0],scale:1};
    holder.position.fromArray(transform.pos);holder.rotation.set(...transform.rot.map(THREE.MathUtils.degToRad));holder.scale.setScalar(transform.scale);
    const B=nativeBones(m);v.model={holder,B,finger:m.getObjectByName('mixamorigRightHandIndex3')||B.handR,ok:true,native:true,locomotion:asset.metadata.locomotion||null,guardWalkAnimation:asset.metadata.guardWalkAnimation||null};
    WX.Shadows.enableShadows(m,{cast:true,receive:false});
    const player=new NativeCharacterAnimation(m,asset.gl.animations);
    v.anim={native:true,player,mixer:player.mixer,acts:Object.fromEntries(player.actions),rig:{root:m,bones:B},cur:player.current,key:'idle_fight',lastAct:null,alt:0};
    // Ground only the character. Authored weapon dimensions never enter shoe sampling.
    WX.Grounding.snapModelToGround(holder,v.f.p.y);
    v.grounder=new WX.Grounding.FootGrounder(holder,{height:asset.metadata.height||1.75});
    if(asset.metadata.secondaryMotion?.enabled===true){
      if(typeof WX.SecondaryMotion!=='function')throw new Error('衣物辅助骨模块未能加载，请刷新重试');
      v.secondary=new WX.SecondaryMotion(m,asset.metadata.secondaryMotion,{low:LOW});
    }
    if(asset.weaponGL){const weapon=cloneNative(asset.weaponGL.scene);weapon.userData.groundingIgnore=true;weapon.traverse(o=>o.userData.groundingIgnore=true);const socket=attachNativeWeapon(m,weapon,asset.weapon);v.weaponRoot=weapon;v.weaponSocket=socket;
      v.rig.base=new THREE.Object3D();v.rig.tip=new THREE.Object3D();v.rig.base.position.set(0,.18,0);v.rig.tip.position.set(0,.84,0);weapon.add(v.rig.base,v.rig.tip);
    }else{v.rig.base=B.handR;v.rig.tip=B.handR;}
    B.handR.add(v.handGlow);v.handGlow.position.set(0,0,0);
    // One afterimage per fighter, using the same mesh and identical skeleton.
    const ghostRoot=new THREE.Group(),ghostHolder=new THREE.Group(),ghost=cloneNative(m);ghostRoot.add(ghostHolder);ghostHolder.add(ghost);ghostHolder.rotation.copy(holder.rotation);ghostHolder.scale.copy(holder.scale);scene.add(ghostRoot);ghostRoot.visible=false;
    const ghostSprites=[];ghost.traverse(o=>{if(o.isSprite)ghostSprites.push(o);});ghostSprites.forEach(o=>o.removeFromParent());
    const ghostBones=new Map();ghost.traverse(o=>{if(o.isBone)ghostBones.set(o.name,o);if(o.isMesh){for(const mat of [].concat(o.material)){mat.transparent=true;mat.opacity=.18;mat.depthWrite=false;mat.color.set(d.robe);mat.emissive?.set(0);}o.castShadow=false;}});
    v.ghosts=[{root:ghostRoot,holder:ghostHolder,model:ghost,bones:ghostBones,native:true}];v.ready=true;
  }).catch(error=>{if(!v.disposed){v.loadError=error;v.ready=false;assetError(d,error);}});
}

/* ---------------- 角色视图：模型、残影、光环、冰冻、剑光拖尾 ---------------- */
let views = []; window.__getViews = () => views;
V.nativeStatus=()=>({cachedCharacters:nativeAssets.size,views:views.map(v=>({id:v.f.def.id,ready:!!v.ready,native:!!v.anim?.native,technique:v.anime?.technique||'native-glb',animation:v.anime?.currentClip||v.anim?.key,atlasFrame:v.anime?.frame??null,atlasCache:v.anime?.cacheStats||null,secondaryBones:v.secondary?.nodes.length||0,secondaryStats:v.secondary?{...v.secondary.stats}:null,secondarySkipped:v.secondary?.skipped||[],error:v.loadError?.message||null}))});
V.fingertip = f => {
  const v=views.find(view=>view.f===f);
  if (!v) return T3(WX.hand(f));
  const tip=v.model?.finger || v.model?.B.handR || v.rig.armF.hand;
  return tip.getWorldPosition(new THREE.Vector3());
};
const TRAIL_N = 18;
function makeTrail(c) {
  const pos = new Float32Array(TRAIL_N * 2 * 3), colr = new Float32Array(TRAIL_N * 2 * 3), idx = [];
  for (let i = 0; i < TRAIL_N - 1; i++) { const a = i * 2, b = a + 1, c2 = a + 2, d = a + 3; idx.push(a, b, c2, b, d, c2); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(colr, 3)); g.setIndex(idx);
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity:.55, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }));
  m.frustumCulled = false; scene.add(m); return { m, hist: [], c: new THREE.Color(c).multiplyScalar(2.2) };
}
function characterMaterials(root){root.traverse(o=>{if(!o.isMesh)return;for(const mat of [].concat(o.material||[])){if(!mat.isMeshStandardMaterial&&!mat.isMeshPhysicalMaterial)continue;mat.emissive?.set(0);mat.emissiveIntensity=0;mat.onBeforeCompile=shader=>{shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>','outgoingLight *= min(1.,.92 / max(.92,max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b))));\n#include <opaque_fragment>');};mat.customProgramCacheKey=()=> 'wx-character-no-bloom-v3';mat.needsUpdate=true;}});}
function makeView(f) {
  // Effect anchors have no geometry; loading/error states can never show a capsule.
  const root=new THREE.Group(),body=new THREE.Group(),hip=new THREE.Group(),hand=new THREE.Group();
  root.add(body,hand);body.add(hip);hip.visible=false;scene.add(root);
  const rig={root,body,hip,armF:{hand},tip:hand,base:hand};
  const v={f,rig,ghosts:[],mixer:null,native:true};
  v.contact=new WX.Shadows.ContactShadow(scene,.43*f.scale);
  v.aura=V.sprite('#ffffff',1.6,.6);v.aura.position.y=.9;v.aura.visible=false;root.add(v.aura);
  v.handGlow=V.sprite('#ffffff',.35,1);v.handGlow.visible=false;hand.add(v.handGlow);
  v.ice=new THREE.Mesh(new THREE.BoxGeometry(.65,1.8,.65),new THREE.MeshPhysicalMaterial({color:'#bfefff',transparent:true,opacity:.4,roughness:.05,transmission:0,depthWrite:false}));v.ice.position.y=.9;v.ice.visible=false;root.add(v.ice);
  v.trail=makeTrail(!f.def.weapon?'#ffd076':'#bfe0ff');
  attachModel(v,f.def);return v;
}
// Cached source geometry/maps are immutable and bounded to the playable roster.
// Each fighter/afterimage owns its cloned materials, bones and GPU bone texture.
function disposeModelTextures(root){
 const textures=new Set(),images=new Set(),skeletons=new Set();
 root.traverse(o=>{if(o.skeleton)skeletons.add(o.skeleton);if(!o.userData.nativeSharedGeometry)for(const m of [].concat(o.material||[]))for(const t of Object.values(m))if(t?.isTexture&&t!==GLOW)textures.add(t);});
 textures.forEach(t=>{if(t.image?.close)images.add(t.image);t.dispose();});images.forEach(i=>i.close());skeletons.forEach(s=>s.dispose());
}
function disposeObj(o) { o.removeFromParent(); const geometries=new Set(),materials=new Set();o.traverse(x=>{if(x.isInstancedMesh)x.dispose();if(x.geometry&&!x.userData.nativeSharedGeometry)geometries.add(x.geometry);if(x.material)[].concat(x.material).forEach(m=>materials.add(m));});geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose()); }
function clearViews() { views.forEach(v=>{v.disposed=true;v.handGlow?.removeFromParent();v.handGlow?.material.dispose();v.anime?.dispose();v.animeGhosts?.forEach(g=>disposeObj(g));v.animeGhostMap?.dispose();v.secondary?.dispose();v.contact.dispose();v.anim?.player?.dispose();if(v.imported)disposeModelTextures(v.imported);disposeObj(v.rig.root);v.ghosts.forEach(g=>{if(g.native)disposeModelTextures(g.model);disposeObj(g.root);});if(v.trail)disposeObj(v.trail.m);});views=[];WX.AnimeFX?.clear(); }
V.previewCharacter = index => {
  clearViews();const f=new WX.Fighter(WX.CHARS[index],0,WX.blank());f.p=WX.v3(0,0,0);f.opp=f;f.state='idle';f.inv=0;f.yaw=-Math.PI/2;
  V.previewActive=true;V.previewF=f;views=[makeView(f)];
};
V.stopPreview=()=>{V.previewActive=false;V.previewF=null;clearViews();};
V.previewSalute=()=>{if(V.previewF){V.previewF.state='act';V.previewF.action={clip:'win',pose:'cast',t:0,dur:48};}};
const AURA = [['parry', '#e8f4ff'], ['counter', '#c9a0ff'], ['superArmor', '#ffd56b'], ['armor', '#ffd56b'], ['thorns', '#ffe066'], ['power', '#ff5a3a'], ['shengsi', '#bfefff'], ['poison', '#9be15d'], ['noSkill', '#8a8a8a'], ['regen', '#7bed9f']];
const tmpA = new THREE.Vector3(), tmpB = new THREE.Vector3();
function syncViews(dt) {
  views.forEach(v => {
    const f=v.f;v.rig.root.position.set(f.p.x,f.p.y,f.p.z);v.rig.root.rotation.y=v.anime?0:f.yaw||0;
    if(v.anime){v.anime.update(f,G.paused||G.hitstop>0||G.ultIntro?0:dt,camera);v.anime.root.position.set(0,0,0);v.anime.root.updateMatrixWorld(true);const flash=!!f.hitFlash&&f.hitFlash!==v.lastFlash;v.anime.setFlash(flash);v.lastFlash=f.hitFlash;}
    else{v.secondary?.prepare();updateAnim(v,f,dt);}
    // After every animation/IK path; physics jumps and knockback retain their real height.
    if(v.grounder){const air=f.p.y>.015||f.v.y>.02||['jump','dodge','knockdown','get_up','defeat'].includes(v.anim?.key);v.grounder.update(dt,air,f.p.y);}
    v.secondary?.update(G.paused||G.hitstop>0?0:v.anim?.visualDelta??dt);
    v.contact.update(f.p, 0, f.yaw);
    v.rig.root.visible = v.anime ? true : G.cine ? (G.cine.t/G.cine.max<=.72 || G.cine.f===f) : !(f.inv > 0 && f.ghostT <= 0 && G.frame % 4 < 2 && !f.dead);
    const a = AURA.find(x => f.b(x[0])); v.aura.visible = !!a && !!G.cine; if (a) { v.aura.material.color.set(a[1]); const s = 1.5 + Math.sin(G.frame * 0.25) * 0.12; v.aura.scale.set(s * 0.8, s * 1.15, 1); }
    v.handGlow.visible = !!(f.glow && f.glow.t > 0); if (v.handGlow.visible) { v.handGlow.material.color.set(f.glow.c).multiplyScalar(2); v.handGlow.material.opacity = Math.min(.35, f.glow.t / 36); }
    v.ice.visible = !v.anime && f.b('freeze') > 0;
    v.animeGhosts?.forEach((sprite,i)=>{const snap=f.ghosts[i];sprite.visible=!!snap;if(snap){sprite.position.set(snap.p.x,snap.p.y,snap.p.z);sprite.scale.x=Math.abs(sprite.scale.x)*(v.anime.facing||1);sprite.material.opacity=Math.min(.33,snap.alpha*.6);}});
    v.ghosts.forEach(g=>{const snapshot=f.ghosts.at(-1);g.root.visible=!!snapshot&&!!v.ready;if(!snapshot||!v.ready)return;
      if(g.snapshot!==snapshot){g.snapshot=snapshot;g.root.position.set(snapshot.p.x,snapshot.p.y,snapshot.p.z);g.root.rotation.y=snapshot.yaw||0;g.holder.position.y=v.model.holder.position.y;v.imported.traverse(o=>{if(!o.isBone)return;const b=g.bones.get(o.name);if(b){b.position.copy(o.position);b.quaternion.copy(o.quaternion);b.scale.copy(o.scale);}});}
      g.root.traverse(o=>{if(o.isMesh)for(const m of [].concat(o.material))m.opacity=snapshot.alpha*.22;});
    });
    if (v.trail) {
      const tr = v.trail, swing = f.state === 'act' && f.action && ['sword','counter','punch','combo','palm','finger','kick'].includes(f.action.pose);
      v.rig.root.updateMatrixWorld(true);
      if (swing) {
        (v.rig.tip||v.model?.B.handR||v.rig.armF.hand).getWorldPosition(tmpA);v.rig.base.getWorldPosition(tmpB);if(!f.def.weapon)tmpB.copy(tmpA).add(new THREE.Vector3(0,-.2,0));
        const speed=tr.hist.length ? tmpA.distanceTo(tr.hist[0][1]) : .04;
        tr.hist.unshift([tmpA.clone().lerp(tmpB,clamp(speed*3,.12,.45)),tmpA.clone()]);
      } else if (tr.hist.length) tr.hist.pop();
      if (tr.hist.length > TRAIL_N) tr.hist.length = TRAIL_N;
      const P = tr.m.geometry.attributes.position.array, C = tr.m.geometry.attributes.color.array, cc = tr.c;
      for (let i = 0; i < TRAIL_N; i++) { const h = tr.hist[Math.min(i, tr.hist.length - 1)], k = tr.hist.length ? Math.pow(Math.max(0, 1 - i / Math.max(1, tr.hist.length)), 1.6) : 0;
        for (let j = 0; j < 2; j++) { const q = (i * 2 + j) * 3, p = h ? h[j] : tmpA, kk = k * (j ? 1 : 0.15); P[q] = p.x; P[q + 1] = p.y; P[q + 2] = p.z; C[q] = cc.r * kk; C[q + 1] = cc.g * kk; C[q + 2] = cc.b * kk; } }
      tr.m.geometry.attributes.position.needsUpdate = true; tr.m.geometry.attributes.color.needsUpdate = true; tr.m.visible = tr.hist.length > 1;
    }
  });
}

/* ---------------- 镜头（地面版）：侧面 3/4 跟拍两人，人物占满画面；放绝技时特写 ---------------- */
const cam = { p: new THREE.Vector3(0, 3, 14), l: new THREE.Vector3(0, 1, 0), side: 1, post: 0 };
function cineAnchor(f){const b=views.find(v=>v.f===f)?.model?.B,base=T3(center(f));if(b?.chest)b.chest.getWorldPosition(base);else if(b?.spine)b.spine.getWorldPosition(base);if(b?.head){const head=b.head.getWorldPosition(new THREE.Vector3());base.lerp(head,.45);}return base;}
function updateCamera() {
  if (window.__cam) { camera.position.copy(window.__cam.p); camera.lookAt(window.__cam.l); return; } // 调试用：固定机位
  const wantP = new THREE.Vector3(Math.sin(G.frame * 0.0015) * 9, 2.0 + Math.sin(G.frame * 0.003) * 0.4, Math.cos(G.frame * 0.0015) * 9), wantL = new THREE.Vector3(0, 1, 0);
  let k = 0.1, fov = 40;
  if (G.F.length && G.phase !== 'select') {
    const [f, o] = G.F, fc = T3(center(f)), oc = T3(center(o));
    const flat = oc.clone().sub(fc); flat.y = 0; let L = flat.length(); if (L < 1e-3) flat.set(1, 0, 0), L = 0.001; flat.normalize();
    const right = new THREE.Vector3(-flat.z, 0, flat.x), mid = fc.clone().lerp(oc, 0.5);
    // 保持在同一侧，不让镜头突然翻到另一边
    // v3: fixed combat lens. Never retreat to fit weapon/bone bounds.
    const D=clamp(L*.85+2.6,3.8,7);
    // At longer spacing orbit toward P1 instead of retreating: midpoint distance
    // still follows the fixed rule, while the nearer fighter stays readable.
    const orbit=clamp((L-2)*.55,0,1.4),orbitSign=!f.def.model&&(f.def.scale||1)<.9?1:-1;
    const cand=s=>mid.clone().addScaledVector(right,s*D*Math.cos(orbit)).addScaledVector(flat,orbitSign*D*Math.sin(orbit)).setY(1.35);
    const a=cand(cam.side),b=cand(-cam.side);if(b.distanceToSquared(cam.p)<a.distanceToSquared(cam.p)*.55)cam.side*=-1;
    wantP.copy(cand(cam.side));wantL.copy(mid).setY(1);
    const screenRight=mid.clone().sub(wantP).setY(0).normalize().cross(Y);wantL.addScaledVector(screenRight,.4);fov=35;
    const dead = G.F.find(x => x.dead);
    if (G.cine) { // 绝技特写：先正面怼脸，再绕到肩后看向对手
      const c = G.cine.f, cc = cineAnchor(c), tc = cineAnchor(c.opp), cd = tc.clone().sub(cc); cd.y = 0; cd.normalize();
      const cr = new THREE.Vector3(-cd.z, 0, cd.x).multiplyScalar(cam.side), q = 1 - G.cine.t / G.cine.max, head = cc.clone().add(new THREE.Vector3(0, 0.63 * c.scale, 0));
      const hb=views.find(v=>v.f===c)?.model?.B.head;if(hb){hb.getWorldPosition(head);head.y+=.10;}
      if (q < 0.28125) { const e = q / 0.28; wantP.copy(head).addScaledVector(cd, 1.05 - e * 0.25).addScaledVector(cr, 0.35 + e * 0.25).add(new THREE.Vector3(0, -0.12 + e * 0.05, 0)); wantL.copy(head).add(new THREE.Vector3(0,-.08,0));fov=28; }
      else if(q<.54){const e=(q-.28)/.26;wantP.copy(cc).addScaledVector(cd,1.6*Math.cos(e)).addScaledVector(cr,1.6*Math.sin(e)).add(new THREE.Vector3(0,.5,0));wantL.copy(cc);fov=28;} else if(q<.72){wantP.copy(tc).addScaledVector(cd,-1.5).addScaledVector(cr,-.8).add(new THREE.Vector3(0,.2,0));wantL.copy(tc);fov=26;k=.3;} else {const d=1.8;wantP.copy(tc).addScaledVector(cr,d).add(new THREE.Vector3(0,.2,0));wantL.copy(tc);fov=30;}
      k = q < 0.05 ? 1 : 0.18; cam.post = 70;
    } else if(G.finisher){const tc=cineAnchor(G.finisher.f.opp),q=1-G.finisher.t/G.finisher.max;wantP.copy(tc).addScaledVector(right,cam.side*(1.6-.3*q)).addScaledVector(flat,-.45).add(new THREE.Vector3(0,-.2,0));wantL.copy(tc);fov=28;k=G.finisher.t>29?1:.35;} else if (dead && G.phase === 'ko') { // KO：慢慢推近倒地的人
      const dc = T3(center(dead)); wantP.copy(dc).addScaledVector(right, cam.side * 2.0).addScaledVector(flat, dead === f ? -0.6 : 0.6).add(new THREE.Vector3(0, 0.9, 0)); wantL.copy(dc); k = 0.04; fov = 36;
    }
  }
  if(G.F.length&&G.phase!=='select'&&G.F.every(f=>f.def.model?.spriteRig)){
    const [a,b]=G.F,mid=T3(a.p).lerp(T3(b.p),.5),axis=T3(b.p).sub(T3(a.p)).setY(0).normalize();
    if(G.cine?.anime&&G.cine.finalAt!=null){mid.copy(T3(G.cine.origin)).lerp(T3(G.cine.targetOrigin),.5);axis.copy(T3(G.cine.targetOrigin).sub(T3(G.cine.origin))).setY(0).normalize();}
    if(axis.lengthSq()<.1)axis.set(1,0,0);
    const side=new THREE.Vector3(-axis.z,0,axis.x).multiplyScalar(cam.side);
    // 1.75m / (2 * 6.4m * tan(18deg)) = 42% of landscape height.
    const bottom=Math.min(a.p.y,b.p.y),top=Math.max(a.p.y,b.p.y)+1.75,eye=(bottom+top)/2+.05;
    const distance=G.cine?5.4:G.finisher?5.8:Math.max(6.4,(top-bottom+.2)/(2*Math.tan(Math.PI/10)*.88));
    wantP.copy(mid).addScaledVector(side,distance);wantP.y=eye+.35;
    wantL.copy(mid);wantL.y=eye;
    wantL.addScaledVector(axis,.3);fov=36;k=.16;
  }
  if(V.previewActive){wantP.set(0,1.25,3.9);wantL.set(-.1,1.08,0);fov=35;k=.12;}
  const now = performance.now(), fdt = Math.min(30, (now - (cam.t || now)) / 16.67) || 1; cam.t = now; k = 1 - Math.pow(1 - k, Math.max(1, fdt));
  cam.p.lerp(wantP,k);cam.l.lerp(wantL,k);
  if(G.F.length&&G.phase!=='select'&&!G.cine&&!G.finisher&&!G.F.every(f=>f.def.model?.spriteRig)){const m=T3(G.F[0].p).lerp(T3(G.F[1].p),.5);const away=cam.p.clone().sub(m).setY(0);if(away.length()>7){away.setLength(7);cam.p.x=m.x+away.x;cam.p.z=m.z+away.z;}cam.p.y=1.35;}
  if (Math.abs(camera.fov - fov) > 0.05) { camera.fov += (fov - camera.fov) * 0.15; camera.updateProjectionMatrix(); }
  const sh = G.shake * 0.004; camera.position.set(cam.p.x + (Math.random() - 0.5) * sh, Math.max(0.2, cam.p.y + (Math.random() - 0.5) * sh), cam.p.z + (Math.random() - 0.5) * sh);
  camera.lookAt(cam.l);
  camera.clearViewOffset();
  const mid = G.F.length ? T3(center(G.F[0])).lerp(T3(center(G.F[1])), 0.5) : new THREE.Vector3();
  sunRig.follow(mid.setY(0), G.F.length ? WX.dist(G.F[0], G.F[1]) : 0);
  const fl = V.world.fill; if (fl) { fl.position.copy(camera.position).add(new THREE.Vector3(0, 3, 0)); fl.target.position.copy(mid); fl.target.updateMatrixWorld(); }
}
function toScreen(p) { const v = T3(p).project(camera); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H, v.z < 1]; }

/* ---------------- HUD ---------------- */
function txt(s, x, y, size, c, align, stroke) { hctx.font = size + 'px ' + FONT; hctx.textAlign = align || 'center'; if (stroke) { hctx.lineWidth = stroke; hctx.strokeStyle = 'rgba(0,0,0,.85)'; hctx.strokeText(s, x, y); } hctx.fillStyle = c; hctx.fillText(s, x, y); }
const animePortraits=new Map();
function drawAnimeIntro(intro=G.ultIntro){
  if(!intro)return;
  const f=intro.f,c=f.def.id==='qiaofeng'?'#ffc64b':'#d9bbff',url=f.def.model.portraits.roar;
  let image=animePortraits.get(url);if(!image){image=new Image();image.src=url;animePortraits.set(url,image);}
  const progress=1-intro.t/intro.max;
  hctx.fillStyle='rgba(5,7,15,.86)';hctx.fillRect(0,0,W,H);
  hctx.save();hctx.beginPath();hctx.moveTo(0,0);hctx.lineTo(W*.65,0);hctx.lineTo(W*.5,H);hctx.lineTo(0,H);hctx.closePath();hctx.clip();
  hctx.fillStyle=f.def.id==='qiaofeng'?'#493014':'#253240';hctx.fillRect(0,0,W*.65,H);
  for(let i=0;i<24;i++){hctx.strokeStyle=i%2?c:'#fff';hctx.globalAlpha=.16;hctx.lineWidth=1+i%3;hctx.beginPath();hctx.moveTo(0,i*27-80);hctx.lineTo(W*.7,i*16-40);hctx.stroke();}
  hctx.globalAlpha=1;
  if(image.complete&&image.naturalWidth){const h=H*.97,w=h*image.naturalWidth/image.naturalHeight;hctx.drawImage(image,60+Math.max(0,1-progress*7)*-100,H-h,w,h);}
  hctx.restore();
  txt(f.def.name,W*.76,H*.34,38,'#fff',null,5);
  txt(f.def.ult.name,W*.73,H*.54,f.def.id==='qiaofeng'?58:64,c,null,8);
  txt('三格内力 · 绝招',W*.76,H*.68,19,'#fff',null,4);
}
function drawCinematicHUD(){
  if(G.cine?.anime){
    const c=G.cine,elapsed=c.elapsed||0,color=c.f.def.id==='qiaofeng'?'#ffe2a0':'#e1ccff';
    if(elapsed<54){drawAnimeIntro({f:c.f,t:54-elapsed,max:54});return;}
    hctx.save();hctx.fillStyle='rgba(7,9,15,.18)';hctx.fillRect(0,0,W,H);
    txt(c.name,W/2,88,36,color,null,5);
    if(c.strike>0){txt(c.strike+' / '+c.total,W*.12,H*.38,43,color,null,5);txt(c.f.def.id==='qiaofeng'?'降龙连掌':'六剑齐发',W*.12,H*.44,17,'#fff',null,3);}
    hctx.restore();return;
  }
  if (G.cine) { const c = G.cine, p = 1 - c.t / c.max, al = Math.min(1, .25 + p * 5, c.t / 8), bh = 55, by = H - bh - 15;
    hctx.save(); hctx.globalAlpha=al;hctx.fillStyle='#070503';
    hctx.fillRect(0,0,W,59);hctx.fillRect(0,H-59,W,59);
    for(let i=0;i<36;i++){
      const a=i*Math.PI/18+G.frame*.02, r=181+45*Math.sin(i*17+G.frame*.3);
      hctx.beginPath();hctx.moveTo(W/2+Math.cos(a)*r,H/2+Math.sin(a)*r);
      hctx.lineTo(W/2+Math.cos(a)*500,H/2+Math.sin(a)*500);
      hctx.lineWidth=1+(i%3);hctx.strokeStyle='rgba(255,200,115,.18)';hctx.stroke();
    }
    const vg = hctx.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, W * 0.7); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.7)'); hctx.fillStyle = vg; hctx.fillRect(0, 0, W, H);
    const g = hctx.createLinearGradient(0, by, 0, by + bh); g.addColorStop(0, 'rgba(120,20,15,0)'); g.addColorStop(0.5, 'rgba(150,25,18,.9)'); g.addColorStop(1, 'rgba(120,20,15,0)'); hctx.fillStyle = g; hctx.fillRect(0, by, W, bh);
    const sz=c.name.length>6?35:44; txt(c.name, W / 2 + (1 - Math.min(1, p * 4)) * 200 * (c.f.side ? -1 : 1), by + bh / 2 + sz * 0.35, sz, '#ffe9a8', null, 6); txt(c.f.def.name + ' · 绝技', 24, by - 7, 17, '#fff', null, 4); hctx.restore(); }
}
function drawHUD() {
  const dpr = hud.width / W; hctx.setTransform(dpr, 0, 0, dpr, 0, 0); hctx.clearRect(0, 0, W, H);
  WX.AnimeFX?.drawHUD(hctx,W,H);
  if (G.flash > 0 && !post) { hctx.fillStyle = 'rgba(255,255,255,' + G.flash * 0.7 + ')'; hctx.fillRect(0, 0, W, H); }
  if (!G.F.length || G.phase === 'select') return;
  if(G.ultIntro){drawAnimeIntro();return;}
  if(G.cine||G.finisher){if(G.cine)drawCinematicHUD();return;}
  const touch = document.body.classList.contains('touch'), [a, b] = G.F;
  [a, b].forEach((f, i) => {
    // 四层血条，打空一层就露出下一层的颜色。
    const bw = 380, bh = 30, x = i ? W - 22 - bw : 22, y = 12, L = f.def.anime?1:WX.HPX || 3, per = f.maxHp / L, sk = 14;
    const layer = Math.max(1, Math.ceil(f.hp / per - 1e-6)), fr = f.hp <= 0 ? 0 : (f.hp - (layer - 1) * per) / per, lagL = Math.ceil(f.hpLag / per - 1e-6), lagFr = lagL > layer ? 1 : Math.max(fr, (f.hpLag - (layer - 1) * per) / per);
    const COLS = [['#ff4a3a', '#b8140c'], ['#ffa030', '#e0600c'], ['#ffe44a', '#f0a81a'], ['#c8f89a', '#57a350']];
    const bar = (x0, w, c0, c1) => { if (w <= 0) return; const g = hctx.createLinearGradient(0, y, 0, y + bh); g.addColorStop(0, c0); g.addColorStop(0.5, c1); g.addColorStop(1, c0); hctx.fillStyle = g; hctx.fillRect(x0, y, w, bh); };
    hctx.save(); hctx.beginPath(); // 斜切角外框
    if (i) { hctx.moveTo(x, y); hctx.lineTo(x + bw, y); hctx.lineTo(x + bw - sk, y + bh); hctx.lineTo(x - sk, y + bh); } else { hctx.moveTo(x, y); hctx.lineTo(x + bw, y); hctx.lineTo(x + bw + sk, y + bh); hctx.lineTo(x + sk, y + bh); }
    hctx.closePath(); hctx.fillStyle = 'rgba(10,8,6,.75)'; hctx.fill(); hctx.clip();
    const X0 = i ? x - sk : x, BW = bw + sk, fill = w => i ? [X0 + BW * (1 - w), BW * w] : [X0, BW * w];
    if (layer > 1) { const c = COLS[layer - 2]; bar(X0, BW, c[0], c[1]); }               // 下一层的颜色垫底
    const [lx, lw] = fill(lagFr); hctx.fillStyle = '#ffffff'; hctx.fillRect(lx, y, lw, bh); // 白色掉血残影
    const cc = COLS[layer - 1], [fx, fw] = fill(fr); bar(fx, fw, cc[0], cc[1]);
    hctx.fillStyle = 'rgba(255,255,255,.35)'; hctx.fillRect(X0, y + 3, BW, 3);           // 高光
    hctx.restore();
    const metal=hctx.createLinearGradient(0,y,0,y+bh);
    metal.addColorStop(0,'#fff1c2');metal.addColorStop(.28,'#ac7e42');metal.addColorStop(.7,'#503021');metal.addColorStop(1,'#e7b569');
    hctx.lineWidth=4;hctx.strokeStyle=metal; hctx.beginPath();
    if (i) { hctx.moveTo(x, y); hctx.lineTo(x + bw, y); hctx.lineTo(x + bw - sk, y + bh); hctx.lineTo(x - sk, y + bh); } else { hctx.moveTo(x, y); hctx.lineTo(x + bw, y); hctx.lineTo(x + bw + sk, y + bh); hctx.lineTo(x + sk, y + bh); }
    hctx.closePath(); hctx.stroke();
    // 剩余层数：小菱形
    for (let k = 0; k < L; k++) { const cx = i ? x + bw - 14 - k * 18 : x + 14 + k * 18, cy = y + bh + 10, on = k < layer; hctx.beginPath(); hctx.moveTo(cx, cy - 6); hctx.lineTo(cx + 6, cy); hctx.lineTo(cx, cy + 6); hctx.lineTo(cx - 6, cy); hctx.closePath();
      hctx.fillStyle = on ? COLS[k][0] : 'rgba(40,30,20,.7)'; hctx.fill(); hctx.strokeStyle = '#1a120a'; hctx.lineWidth = 1.5; hctx.stroke(); }
    txt(f.def.name, i ? x + bw - 70 : x + 70, y + bh + 30, 24, '#fff', i ? 'right' : 'left', 4);
    hctx.font = '12px "Noto Serif SC",serif'; hctx.fillStyle = '#ffe9c0'; hctx.textAlign = i ? 'right' : 'left'; hctx.fillText(Math.ceil(f.hp) + ' / ' + f.maxHp, i ? x + bw - 70 - f.def.name.length * 25 - 8 : x + 70 + f.def.name.length * 25 + 8, y + bh + 28);
    if(!f.def.anime){
    const qw = 230, qx = i ? W - 22 - qw : 22, qy = y + bh + 40, full = f.qi >= 100;
    hctx.fillStyle='#16100e';hctx.fillRect(qx-2,qy-2,qw+4,12);
    hctx.strokeStyle='#aa7946';hctx.lineWidth=1;hctx.strokeRect(qx-2,qy-2,qw+4,12);
    hctx.save();hctx.shadowBlur=8;hctx.shadowColor=full?'#ffbb42':'#66d8ff';
    hctx.fillStyle = full ? (G.frame % 20 < 10 ? '#ffe38a' : '#ff9b3b') : '#4fb3ff'; hctx.fillRect(i ? qx + qw * (1 - f.qi / 100) : qx, qy, qw * f.qi / 100, 8);
    hctx.restore();
    hctx.font = '13px "Noto Serif SC",serif'; hctx.fillStyle = full ? '#ffe38a' : '#cfe7ff'; hctx.textAlign = i ? 'right' : 'left';
    hctx.fillText((full ? '内力已满 · ' + f.def.ult.name : '内力（绝技）') , i ? qx + qw : qx, qy + 24);
    // 小绝技气：两格，平A攒
    const sw = 150, sx0 = i ? W - 22 - sw : 22, sy0 = qy + 32, SM = WX.SPMAX || 100, SC = WX.SPCOST || 50, segs = Math.round(SM / SC);
    for (let k = 0; k < segs; k++) { const gx = i ? sx0 + sw - (k + 1) * (sw / segs) : sx0 + k * (sw / segs), gw = sw / segs - 4, fr = Math.max(0, Math.min(1, (f.sp - k * SC) / SC));
      hctx.fillStyle = 'rgba(0,0,0,.6)'; hctx.fillRect(gx - 1, sy0 - 1, gw + 2, 9);
      hctx.save();hctx.shadowBlur=6;hctx.shadowColor='#43d5ff';hctx.fillStyle = fr >= 1 ? (G.frame % 24 < 12 ? '#9ff0ff' : '#39c6ff') : '#2a7fa8'; hctx.fillRect(i ? gx + gw * (1 - fr) : gx, sy0, gw * fr, 7);hctx.restore(); }
    hctx.font = '12px "Noto Serif SC",serif'; hctx.fillStyle = f.sp >= SC ? '#9ff0ff' : '#8fb8c8'; hctx.textAlign = i ? 'right' : 'left';
    hctx.fillText('小绝技 ×' + Math.floor(f.sp / SC) + (f.def.mini ? ' · ' + f.def.mini.name : ''), i ? sx0 - 8 : sx0 + sw + 8, sy0 + 8);
    }
    for (let k = 0; k < G.wins[i]; k++) { hctx.fillStyle = '#c8312b'; hctx.beginPath(); hctx.arc(i ? W / 2 + 44 + k * 18 : W / 2 - 44 - k * 18, 62, 7, 0, 7); hctx.fill(); }
    if (f.combo >= 2 && f.comboT > 0) {
      txt(Math.round(f.comboDmg||0)+' 伤害',i?W-60:60,219,17,'#fff',i?'right':'left',3);
      const age=70-f.comboT, bounce=age<18 ? Math.sin(age/18*Math.PI)*12 : 0;
      txt(f.combo+' 连击',i?W-60:60,190-bounce,34+bounce*.6,'#ffd86b',i?'right':'left',5);
    }
    if(!touch&&i===0&&f.def.anime){hctx.save();hctx.font='12px system-ui';hctx.textAlign='center';hctx.strokeStyle='#111';hctx.lineWidth=3;const keys='WASD 移动 · J 轻 · K 重 · 方向+L 必杀 · U 瞬身 · I 绝 · 空格 跳';hctx.strokeText(keys,W/2,H-12);hctx.fillStyle='#f3e6ce';hctx.fillText(keys,W/2,H-12);hctx.restore();}
    if (!touch && i === 0 && !f.def.anime) {
      const selected=WX.controls?.skillIndex||0, items=f.def.skills.map((s,k)=>({label:(k===selected?'K / ':'')+(k+1)+' '+s.name,ratio:f.cd[k]/(s.cd*60),selected:k===selected}));
      if(f.def.mini)items.push({label:'M '+f.def.mini.name,ratio:Math.max(0,1-f.sp/WX.SPCOST)});
      items.push({label:'I '+f.def.ult.name,ratio:1-f.qi/100});let left=18;
      hctx.font='11px "Noto Serif SC",serif';hctx.textAlign='left';
      for(const it of items){const width=Math.min(140,hctx.measureText(it.label).width+14),by=H-46;
        hctx.fillStyle='#160e0cd9';hctx.fillRect(left,by,width,21);
        hctx.fillStyle='#0009';hctx.fillRect(left,by,width*clamp(it.ratio,0,1),21);
        if(it.selected){hctx.strokeStyle='#d4b36a';hctx.lineWidth=1;hctx.strokeRect(left,by,width,21);}
        hctx.fillStyle=it.ratio>0?'#b6a081':'#fff1c7';hctx.fillText(it.label,left+5,by+15,width-10);left+=width+5;
      }
      txt('J 攻 · K 技 · L 闪 · I 绝 · 空格 跳 · Q/E 换招 · 1–5 武功',W/2,H-10,12,'#ead5ac',null,3);
    }
  });
  hctx.beginPath();hctx.arc(W/2,39,33,0,Math.PI*2);
  hctx.fillStyle='#1d1510';hctx.fill();hctx.strokeStyle='#d2a460';hctx.lineWidth=3;hctx.stroke();
  txt(String(Math.ceil(Math.max(0,G.timer)/60)),W/2,51,33,'#ffebbc');
  // 锁定标记 + 距离
  const [sx, sy, ok] = toScreen(center(b));
  if (ok && !G.cine && !a.def.anime) { hctx.strokeStyle = 'rgba(255,90,60,.85)'; hctx.lineWidth = 2; hctx.beginPath(); hctx.arc(sx, sy, 22, 0, 7); hctx.stroke();
    [0, 1, 2, 3].forEach(k => { const an = k * Math.PI / 2 + G.frame * 0.03; hctx.beginPath(); hctx.moveTo(sx + Math.cos(an) * 16, sy + Math.sin(an) * 16); hctx.lineTo(sx + Math.cos(an) * 30, sy + Math.sin(an) * 30); hctx.stroke(); });
    hctx.font = '12px "Noto Serif SC",serif'; hctx.fillStyle = '#ffd0c0'; hctx.textAlign = 'center'; hctx.fillText(WX.dist(a, b).toFixed(1) + ' 米', sx, sy + 44); }
  G.texts.forEach(t => { const [x, y, vis] = toScreen(t.p); if (!vis) return; hctx.globalAlpha = Math.min(1, t.life / 15); txt(t.text, x, Math.max(134,y), t.size, t.c, null, 4); }); hctx.globalAlpha = 1;
  // 破招大字：朱砂印章 + 一道斜劈白光
  if (G.bigText) { const bt = G.bigText, p = 1 - bt.t / bt.max, al = Math.min(1, bt.t / 10);
    hctx.save(); hctx.globalAlpha = al;
    hctx.strokeStyle = '#ffffff'; hctx.lineWidth = 6 * (1 - p) + 1; hctx.beginPath(); const L = Math.min(1, p * 4); hctx.moveTo(W * 0.15, H * 0.75); hctx.lineTo(W * 0.15 + W * 0.7 * L, H * 0.75 - H * 0.5 * L); hctx.stroke();
    const sc = 1 + Math.max(0, 0.4 - p * 2); hctx.translate(W / 2, H / 2); hctx.scale(sc, sc);
    hctx.fillStyle = 'rgba(180,30,24,.9)'; hctx.fillRect(-130, -58, 260, 100); hctx.strokeStyle = '#f6e7c8'; hctx.lineWidth = 3; hctx.strokeRect(-122, -50, 244, 84);
    txt(bt.text, 0, 18, 70, '#f6e7c8'); txt(bt.sub, 0, 72, 20, '#ffffff', null, 4); hctx.restore(); }
  if (G.banner) { const bn = G.banner, al = Math.min(1, bn.t / 12, (bn.max - bn.t) / 8 + 0.2); hctx.globalAlpha = al; txt(bn.text, W / 2, H / 2 - 10, bn.text === 'K.O.' ? 110 : 80, bn.text === 'K.O.' ? '#ff4a3a' : '#fff4d6', null, 8); if (bn.sub) txt(bn.sub, W / 2, H / 2 + 44, 30, '#ffd86b', null, 5); hctx.globalAlpha = 1; }

}

/* ---------------- 选人头像 ---------------- */
V.renderPortraits = list => {
  const pr = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); pr.setSize(160, 160); pr.outputColorSpace = THREE.SRGBColorSpace;
  const sc = new THREE.Scene(); sc.add(new THREE.HemisphereLight('#fff6e6', '#6a5a4a', 0.8)); const dl = new THREE.DirectionalLight('#ffe2c0', 2.2); dl.position.set(2, 3, 4); sc.add(dl); const bl = new THREE.DirectionalLight('#9fc0ff', 1.6); bl.position.set(-3, 2, -3); sc.add(bl); pr.toneMapping = THREE.ACESFilmicToneMapping;
  const pc = new THREE.PerspectiveCamera(30, 1, 0.1, 20); pc.position.set(1.0, 0.95, 2.4); pc.lookAt(0, 0.68, 0);
  list.forEach(({ def, canvas }) => { const r = makeRig(def); sc.add(r.root); poseRig(r, { def, p: { x: 0, y: 0, z: 0 }, yaw: 0.5, state: 'idle', action: null, scale: def.scale });
    pr.render(sc, pc); const c = canvas.getContext('2d'); c.clearRect(0, 0, canvas.width, canvas.height); c.drawImage(pr.domElement, 0, 0, canvas.width, canvas.height);
    sc.remove(r.root); r.root.traverse(x => { if (x.geometry) x.geometry.dispose(); }); });
  pr.dispose();
};

/* ---------------- 初始化 / 主循环 ---------------- */
function resize() {
  const w = stageEl.clientWidth, h = stageEl.clientHeight, dpr = Math.min(WX.Quality.config.dpr, window.devicePixelRatio || 1);
  R.setPixelRatio(dpr); R.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); hud.width = W * dpr; hud.height = H * dpr; if (post) post.setSize(w, h, dpr);
}
V.init = () => {
  for(const d of WX.CHARS){if(d.model?.spriteRig){const image=new Image(),url=d.model.portraits.roar;image.src=url;animePortraits.set(url,image);}}
  R = new THREE.WebGLRenderer({ canvas: document.getElementById('c3'), antialias: !LOW, powerPreference: 'high-performance' }); WX.Shadows.setupRenderer(R); R.info.autoReset = false;
  scene = V.scene = new THREE.Scene(); camera = V.camera = new THREE.PerspectiveCamera(35, 16 / 9, 0.1, 1200);
  const lights=V.buildWorld(scene);sun=lights.sun;
  sunRig = WX.Shadows.configureSun(sun);
  const legacy=new THREE.Group();legacy.name='original-cloud-temple';
  const keep=new Set([lights.sun,lights.hemi,lights.fill,lights.sun.target,lights.fill.target]);
  [...scene.children].filter(o=>!keep.has(o)).forEach(o=>legacy.add(o));scene.add(legacy);
  V.stages=new WX.StageManager(R,scene,sunRig,lights,legacy);
  // Character requests take priority over the title's 8K panorama/environment.
  // Starting selection/VS cancels this optional title download.
  V.prepareFighters(WX.CHARS.map((_,i)=>i)).then(()=>{
    const title=document.getElementById('launch');
    if(title&&!title.hidden&&G.phase==='select'&&!V.previewActive&&!G.stageLoading&&V.stages.requested==='huashan')return V.stages.load('huashan');
  }).catch(()=>{}); // Native asset errors are already reported through assetError.
  try { if (THREE.EffectComposer && THREE.UnrealBloomPass) post = V.makePost(R, scene, camera, LOW); } catch (e) { console.warn('后期效果不可用，改用普通渲染', e); post = null; }
  if (!post) { R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = .9; }
  WX.Quality.onChange(() => { WX.Shadows.setupRenderer(R); if(post)R.toneMapping=THREE.NoToneMapping; resize(); });
  resize(); addEventListener('resize', resize); if (window.ResizeObserver) new ResizeObserver(resize).observe(stageEl);
  EV.on('cineStart',()=>WX.controls?.reset());
  EV.on('roundStart', () => { V.previewActive=false;V.previewF=null;clearViews(); views = G.F.map(makeView); WX.FX.clear(); });
  let last = performance.now(), acc = 0, fpsN = 0, fpsT = last;
  let whiteFrame=-1,whiteFrames=0;
  const loop = now => { const dt = Math.min(100, now - last),speed=WX.CHARS.every(d=>d.model?.spriteRig)?1:WX.GAME_SPEED; WX.controls?.update(dt/1000); WX.advanceCinematic(dt/1000); document.body.classList.toggle("cine",!!(G.cine||G.finisher||G.ultIntro)); acc += dt * speed; last = now;
    while (acc >= 1000 / 60) { if (!G.paused && !G.orientationHold) { WX.step(); WX.FX.tick(); if(V.stages.current?.id==='legacy'||!V.stages.current)V.tickWorld(G.frame);else V.stages.update(1/60); } acc -= 1000 / 60; }
    if (G.phase === 'select' && views.length && !V.previewActive) { clearViews(); WX.FX.clear(); }
    if(V.previewF){const f=V.previewF;f.p.x=camera.aspect>=1?-.55:0;f.yaw+=dt*.00025;if(f.action)f.action.t=Math.min(f.action.dur,f.action.t+dt*.06);}
    syncViews(G.paused || G.orientationHold ? 0 : dt/1000*speed);
    R.info.reset(); WX.FX.sync(); updateCamera();WX.AnimeFX?.update(V,dt/1000);
    const animeRelease=WX.CHARS.every(d=>d.model?.spriteRig);
    const renderPost=!animeRelease&&(WX.Quality.config.post||!!((G.cine||G.finisher)&&WX.Quality.value!=='low'));WX.FX2.depth(R,camera,renderPost);
    const white=!animeRelease&&G.whiteFlash!==undefined&&G.whiteFlash!==whiteFrame;
    if(white){whiteFrame=G.whiteFlash;whiteFrames=G.finisher?2:1;}
    if (post && renderPost) {
      R.toneMapping=THREE.NoToneMapping; WX.FX2.post(camera);post.refraction.uniforms.warp.value.copy(WX.FX2.distort);
      post.refraction.enabled=WX.FX2.distort.z>0||WX.FX2.shader.uniforms.radial.value>0;
      post.bloom.enabled=WX.Quality.value==='high';
      post.grade.uniforms.exposure.value=Math.min(.9,V.stages.current?.exposure||.9);
      post.grade.uniforms.flash.value=whiteFrames>0 ? .9 : G.flash*.6;
      post.composer.render();
    } else { R.toneMapping=THREE.ACESFilmicToneMapping; R.toneMappingExposure=Math.min(.9,V.stages.current?.exposure||.9); R.render(scene,camera); }
    if(post && renderPost)R.toneMapping=THREE.NoToneMapping;
    drawHUD();
    if(whiteFrames>0){if(!post||!renderPost){hctx.setTransform(hud.width/W,0,0,hud.width/W,0,0);hctx.fillStyle='rgba(255,255,255,.85)';hctx.fillRect(0,0,W,H);}whiteFrames--;}
    V.metrics = {fps: window.__fps || 0, calls: R.info.render.calls, triangles: R.info.render.triangles, quality: WX.Quality.value, geometries:R.info.memory.geometries,textures:R.info.memory.textures,programs:R.info.programs.length};
    if (V.onMetrics) V.onMetrics(V.metrics);
    fpsN++; if (now - fpsT > 1000) { window.__fps = fpsN; fpsN = 0; fpsT = now; } requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
};
})();

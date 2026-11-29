/* =====================================================================
 * world.js —— 飞天版场景与画面后期（华山之巅 · 云海寺院 · 秋枫）
 * buildWorld(scene)  搭场景：天空、云海、群山、殿宇、石栏、石灯、红枫、落叶
 * makePost(R,S,C)    后期：HDR 渲染 → 泛光 Bloom → ACES 调色 + 冷暖分离 + 暗角 → FXAA
 * 美术替换：任何一块都可以换成 GLB 模型 / 天空盒贴图，保持擂场半径 26 米、地面 y=0 即可。
 * ===================================================================== */
(function () {
const V = WX.V, ARENA = WX.ARENA;
const rnd = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })(); // 固定种子，每次场景一样
const std = (c, o) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.85, metalness: 0 }, o || {}));
const tex = (w, h, draw, rep) => { const t = V.canvasTex(w, h, draw); if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); } t.anisotropy = 4; return t; };
const W = {}; V.world = W;

/* ---------- 贴图（程序绘制，可换成真实照片贴图） ---------- */
function stoneTex() { // 青石板：不规则石板 + 色差 + 缝隙
  return tex(512, 512, (g, w, h) => {
    g.fillStyle = '#5b5750'; g.fillRect(0, 0, w, h);
    const rows = 6; for (let r = 0; r < rows; r++) { let x = -(r % 2) * 40; const y = r * h / rows;
      while (x < w) { const sw = 70 + rnd() * 70, v = 120 + rnd() * 40 | 0, wa = 0.9 + rnd() * 0.1;
        g.fillStyle = `rgb(${v + 8},${v + 4},${v - 6})`; g.fillRect(x + 3, y + 3, sw - 6, h / rows - 6);
        for (let k = 0; k < 60; k++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '0,0,0' : '255,250,240'},${rnd() * 0.07})`; g.fillRect(x + rnd() * sw, y + rnd() * h / rows, 2 + rnd() * 6, 2 + rnd() * 6); }
        g.fillStyle = `rgba(70,80,50,${rnd() * 0.25})`; g.fillRect(x + 3, y + h / rows - 10, sw * rnd(), 7); x += sw; void wa; } }
  }, [9, 9]);
}
function roofTex() { return tex(256, 256, (g, w, h) => { g.fillStyle = '#3c4247'; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 16) { g.fillStyle = '#2b3034'; g.fillRect(x, 0, 5, h); g.fillStyle = '#4d555b'; g.fillRect(x + 6, 0, 3, h); } for (let y = 0; y < h; y += 22) { g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(0, y, w, 2); } }, [6, 3]); }
function latticeTex() { return tex(128, 256, (g, w, h) => { g.fillStyle = '#3a1d12'; g.fillRect(0, 0, w, h); g.strokeStyle = '#8a4a2a'; g.lineWidth = 3; for (let x = 8; x < w; x += 16) { g.beginPath(); g.moveTo(x, 10); g.lineTo(x, h * 0.7); g.stroke(); } for (let y = 10; y < h * 0.7; y += 16) { g.beginPath(); g.moveTo(8, y); g.lineTo(w - 8, y); g.stroke(); } g.fillStyle = '#4a2515'; g.fillRect(0, h * 0.72, w, h * 0.28); }, [1, 1]); }
function rockTex() { return tex(256, 256, (g, w, h) => { g.fillStyle = '#6a665e'; g.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { const v = 70 + rnd() * 70 | 0; g.fillStyle = `rgba(${v},${v - 3},${v - 8},.5)`; g.fillRect(rnd() * w, rnd() * h, 2 + rnd() * 10, 1 + rnd() * 4); } }, [8, 2]); }
const cloudTex = () => tex(256, 256, (g, w, h) => { for (let i = 0; i < 26; i++) { const x = 40 + rnd() * 176, y = 90 + rnd() * 80, r = 30 + rnd() * 50, gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); } });
const leafTex = () => tex(64, 64, g => { g.fillStyle = '#fff'; g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i / 10 * Math.PI * 2, r = i % 2 ? 12 : 29; g.lineTo(32 + Math.cos(a) * r, 34 + Math.sin(a) * r); } g.closePath(); g.fill(); g.fillRect(31, 34, 2, 28); });

/* ---------- 天空：渐变 + 太阳光晕 ---------- */
const SUN_DIR = new THREE.Vector3(-0.55, 0.32, -0.77).normalize();
function sky() {
  const m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { sunDir: { value: SUN_DIR } },
    vertexShader: 'varying vec3 vW; void main(){ vW = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec3 vW; uniform vec3 sunDir;
      void main(){ float h = vW.y; vec3 top = vec3(.28,.42,.62), mid = vec3(.85,.80,.72), low = vec3(1.05,.82,.55);
        vec3 c = mix(low, mid, smoothstep(-.05,.18,h)); c = mix(c, top, smoothstep(.15,.75,h));
        float s = max(dot(normalize(vW), sunDir), 0.); c += vec3(1.6,1.0,.55)*pow(s,180.)*6. + vec3(1.,.65,.35)*pow(s,8.)*.55;
        gl_FragColor = vec4(c,1.); }` });
  const s = new THREE.Mesh(new THREE.SphereGeometry(480, 32, 16), m); s.renderOrder = -10; return s;
}
/* ---------- 云海：动态噪声 ---------- */
function cloudSea() {
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, fog: true, uniforms: Object.assign({ t: { value: 0 } }, THREE.UniformsLib.fog),
    vertexShader: '#include <fog_pars_vertex>\nvarying vec2 vUv; void main(){ vUv = uv; vec4 mvPosition = modelViewMatrix*vec4(position,1.); gl_Position = projectionMatrix*mvPosition; \n#include <fog_vertex>\n}',
    fragmentShader: `#include <fog_pars_fragment>
      varying vec2 vUv; uniform float t;
      float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
      float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
      float fbm(vec2 p){ float v=0., a=.5; for(int i=0;i<5;i++){ v+=a*n(p); p*=2.03; a*=.5; } return v; }
      void main(){ vec2 p = vUv*14.; float c = fbm(p + vec2(t*.02, t*.012)); c = smoothstep(.35,.85,c);
        float edge = smoothstep(.5,.35,length(vUv-.5)); vec3 col = mix(vec3(.78,.74,.70), vec3(1.15,1.05,.95), c);
        gl_FragColor = vec4(col, (.55+.45*c)*edge);
        #include <fog_fragment>
      }` });
  const p = new THREE.Mesh(new THREE.PlaneGeometry(1000, 1000), m); p.rotation.x = -Math.PI / 2; p.position.y = -16; W.cloudMat = m; return p;
}
/* ---------- 群山：程序生成的嶙峋山峰，由近到远一圈圈 ---------- */
function peak(r, h, col) {
  const g = new THREE.ConeGeometry(r, h, 14, 8, false), p = g.attributes.position, c = new THREE.Color(col), rock = new THREE.Color('#9a958b'), pine = new THREE.Color('#3f5a3a'), cols = [];
  const ph = rnd() * 6, ph2 = rnd() * 6;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), y = p.getY(i), k = 1 - (y / h + 0.5), ang = Math.atan2(z, x);
    const ridge = Math.sin(ang * 5 + ph) * 0.18 + Math.sin(ang * 11 + ph2) * 0.08 + Math.sin(y * 0.15 + ang * 3) * 0.06; // 山脊沟壑
    const s = 1 + ridge * k; p.setX(i, x * s); p.setZ(i, z * s);
    const hy = y / h + 0.5, green = hy < 0.55 && Math.sin(ang * 7 + y) > -0.2; const cc = (green ? pine.clone().lerp(c, 0.35) : rock.clone().lerp(c, 0.45)).multiplyScalar(0.85 + hy * 0.3);
    cols.push(cc.r, cc.g, cc.b); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3)); g.computeVertexNormals();
  const m = new THREE.Mesh(g, std('#ffffff', { vertexColors: true, roughness: 1 })); m.position.y = h / 2 - 22; return m;
}
function mountains(group) {
  [[72, 14, 14, 62, '#5e6658'], [120, 20, 22, 95, '#737a70'], [200, 24, 34, 140, '#8c9090'], [320, 22, 55, 190, '#a7a9ac']].forEach(([R, n, r, h, c]) => {
    for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + rnd() * 0.3, rr = R * (0.85 + rnd() * 0.3), m = peak(r * (0.6 + rnd() * 0.7), h * (0.55 + rnd() * 0.7), c);
      m.position.x = Math.cos(a) * rr; m.position.z = Math.sin(a) * rr; m.rotation.y = rnd() * 6; group.add(m); }
  });
  // 山腰缭绕的云雾
  const ct = cloudTex();
  for (let i = 0; i < 70; i++) { const a = rnd() * Math.PI * 2, rr = 45 + rnd() * 180, s = new THREE.Sprite(new THREE.SpriteMaterial({ map: ct, color: '#fff8ee', transparent: true, depthWrite: false, opacity: 0.55 + rnd() * 0.35 }));
    const sc = 30 + rnd() * 60; s.scale.set(sc, sc * 0.45, 1); s.position.set(Math.cos(a) * rr, -10 + rnd() * 22, Math.sin(a) * rr); group.add(s); }
}
/* ---------- 殿宇：台基、红柱、隔扇门、飞檐翘角屋顶 ---------- */
function roofGeo(L, D, rise, lift) { // 两坡屋面，四角起翘，正脊两端上扬
  const nu = 24, nv = 10, pos = [], uv = [], idx = [];
  for (const side of [1, -1]) { const base = pos.length / 3;
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const u = i / nu * 2 - 1, v = j / nv;
      const y = -Math.pow(v, 1.5) * rise + lift * Math.pow(Math.abs(u), 6) * v * v + 0.25 * Math.pow(Math.abs(u), 10) * (1 - v);
      pos.push(u * L / 2 * (1 + 0.05 * v), y, side * v * D / 2); uv.push(i / nu, j / nv); }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = base + j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1; side > 0 ? idx.push(a, c, b, b, c, d) : idx.push(a, b, c, b, d, c); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
function hall(w, d, h, mats) {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new THREE.BoxGeometry(w + 2.4, 1.4, d + 2.4), mats.stone); base.position.y = 0.7; base.receiveShadow = base.castShadow = true; g.add(base);
  const steps = new THREE.Mesh(new THREE.BoxGeometry(w * 0.4, 0.7, 1.6), mats.stone); steps.position.set(0, 0.35, d / 2 + 2); g.add(steps);
  const nc = Math.max(4, Math.round(w / 2.4)); for (let i = 0; i < nc; i++) for (const z of [d / 2, -d / 2]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, h, 12), mats.red); c.position.set(-w / 2 + i * w / (nc - 1), 1.4 + h / 2, z); c.castShadow = true; g.add(c); }
  const wall = new THREE.Mesh(new THREE.BoxGeometry(w - 0.8, h, d - 1.4), mats.lattice); wall.position.y = 1.4 + h / 2; g.add(wall);
  const beam = new THREE.Mesh(new THREE.BoxGeometry(w + 0.8, 0.7, d + 0.8), mats.beam); beam.position.y = 1.4 + h + 0.3; g.add(beam);
  const roof = new THREE.Mesh(roofGeo(w + 4.5, d + 5, h * 0.55, 1.1), mats.roof); roof.position.y = 1.4 + h + h * 0.62 + 0.4; roof.castShadow = true; g.add(roof);
  const ridge = new THREE.Mesh(new THREE.BoxGeometry(w + 3.2, 0.5, 0.5), mats.roofD); ridge.position.y = roof.position.y + 0.2; g.add(ridge);
  [-1, 1].forEach(s => { const orn = new THREE.Mesh(new THREE.ConeGeometry(0.35, 1.3, 6), mats.roofD); orn.position.set(s * (w / 2 + 1.7), ridge.position.y + 0.6, 0); orn.rotation.z = s * 0.4; g.add(orn); });
  // 屋檐下的红灯笼
  [-w / 3, w / 3].forEach(x => { const l = new THREE.Mesh(new THREE.SphereGeometry(0.42, 14, 10), new THREE.MeshStandardMaterial({ color: '#c8281e', emissive: '#ff4a20', emissiveIntensity: 1.6 })); l.scale.y = 1.25; l.position.set(x, 1.4 + h - 0.8, d / 2 + 1.2); g.add(l); });
  return g;
}
function pagoda(mats, tiers) {
  const g = new THREE.Group(); let y = 0;
  for (let i = 0; i < tiers; i++) { const s = 1 - i * 0.12, b = new THREE.Mesh(new THREE.CylinderGeometry(2.2 * s, 2.4 * s, 2.6, 8), mats.red); b.position.y = y + 1.3; g.add(b);
    const r = new THREE.Mesh(new THREE.ConeGeometry(4.2 * s, 1.4, 8, 1, true), mats.roof); r.position.y = y + 3.1; g.add(r); y += 3.2; }
  const sp = new THREE.Mesh(new THREE.ConeGeometry(0.4, 3, 8), std('#b8963a', { metalness: 0.6, roughness: 0.4 })); sp.position.y = y + 1.5; g.add(sp); return g;
}
/* ---------- 红枫 ---------- */
const LEAF_COLS = ['#b8401c', '#cf5a1c', '#dc7d24', '#a82e18', '#d99a30'];
const LEAF_GEO = new THREE.IcosahedronGeometry(1, 2);
function maple(mats) {
  const g = new THREE.Group(), h = 3.5 + rnd() * 2.5;
  const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.34, h, 7), mats.bark); tr.position.y = h / 2; tr.castShadow = true; g.add(tr);
  for (let i = 0; i < 4; i++) { const br = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.11, 2.2, 5), mats.bark); const a = i * 1.7; br.position.set(Math.cos(a) * 0.5, h - 0.3, Math.sin(a) * 0.5); br.rotation.set(Math.sin(a) * 0.7, 0, Math.cos(a) * 0.7); g.add(br); }
  for (let i = 0; i < 22; i++) { const r = 0.55 + rnd() * 0.65, m = new THREE.Mesh(LEAF_GEO, mats.leaves[Math.floor(rnd() * mats.leaves.length)]);
    const a = rnd() * 6.28, rr = rnd() * 2.1; m.position.set(Math.cos(a) * rr, h + 0.2 + (rnd() - 0.3) * 1.8 - rr * 0.25, Math.sin(a) * rr); m.scale.set(r, r * 0.7, r); m.rotation.y = rnd() * 6; m.castShadow = true; g.add(m); }
  return g;
}
function stoneLantern(mats) {
  const g = new THREE.Group(); [[0.5, 0.25, 0.12], [0.18, 1.1, 0.8], [0.45, 0.5, 1.55], [0.6, 0.25, 1.95]].forEach(([r, hh, y]) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.85, r, hh, 6), mats.stone); m.position.y = y; m.castShadow = true; g.add(m); });
  const lt = V.sprite('#ffb060', 1.6, 0.9); lt.position.y = 1.55; g.add(lt); return g;
}
/* ---------- 落叶：实例化小叶片 ---------- */
function leaves(n) {
  const geo = new THREE.PlaneGeometry(0.22, 0.22), mat = new THREE.MeshStandardMaterial({ map: leafTex(), alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.8 });
  const im = new THREE.InstancedMesh(geo, mat, n), data = [];
  for (let i = 0; i < n; i++) { data.push({ p: new THREE.Vector3((rnd() - 0.5) * 70, rnd() * 20, (rnd() - 0.5) * 70), r: new THREE.Euler(rnd() * 6, rnd() * 6, rnd() * 6), s: 0.6 + rnd() * 0.8, w: rnd() * 6 });
    im.setColorAt(i, new THREE.Color(LEAF_COLS[i % LEAF_COLS.length])); }
  W.leaves = { im, data, m: new THREE.Matrix4(), q: new THREE.Quaternion(), sc: new THREE.Vector3() }; return im;
}
function tickLeaves(t) {
  const L = W.leaves; if (!L) return;
  L.data.forEach((d, i) => { d.p.y -= 0.012 + Math.sin(t * 0.02 + d.w) * 0.004; d.p.x += Math.sin(t * 0.013 + d.w) * 0.02 + 0.008; d.p.z += Math.cos(t * 0.011 + d.w) * 0.015;
    d.r.x += 0.03; d.r.y += 0.02; if (d.p.y < 0.02) { d.p.y = 0.02; d.r.x = -Math.PI / 2; if (Math.random() < 0.004) { d.p.set((Math.random() - 0.5) * 70, 18 + Math.random() * 4, (Math.random() - 0.5) * 70); } }
    L.q.setFromEuler(d.r); L.sc.setScalar(d.s); L.m.compose(d.p, L.q, L.sc); L.im.setMatrixAt(i, L.m); });
  L.im.instanceMatrix.needsUpdate = true;
}

V.buildWorld = scene => {
  const mats = { stone: std('#8d877c', { map: rockTex(), roughness: 0.95 }), red: std('#8e2418', { roughness: 0.6 }), beam: std('#5a2616'), lattice: std('#ffffff', { map: latticeTex() }),
    roof: std('#ffffff', { map: roofTex(), side: THREE.DoubleSide, roughness: 0.7 }), roofD: std('#2b3034'), bark: std('#3b2a1e', { roughness: 1 }),
    leaves: LEAF_COLS.map(c => std(c, { roughness: 0.85 })) };
  scene.background = new THREE.Color('#d8cdb8');
  scene.fog = new THREE.Fog('#d9cbb2', 45, 330);
  scene.add(sky()); scene.add(cloudSea());
  const mt = new THREE.Group(); mountains(mt); scene.add(mt);
  // 擂场：青石板 + 悬崖石台
  const floor = new THREE.Mesh(new THREE.CircleGeometry(ARENA + 4, 96), std('#8f887d', { map: stoneTex(), roughness: 0.72 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  const cliff = new THREE.Mesh(new THREE.CylinderGeometry(ARENA + 4, ARENA - 6, 40, 48, 4), mats.stone); cliff.position.y = -20.02; scene.add(cliff);
  const ring = new THREE.Mesh(new THREE.RingGeometry(6, 6.4, 64), new THREE.MeshBasicMaterial({ color: '#6b5a3a', transparent: true, opacity: 0.5 })); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.012; scene.add(ring);
  // 石栏杆
  const postG = new THREE.BoxGeometry(0.35, 1.2, 0.35), np = 64, posts = new THREE.InstancedMesh(postG, mats.stone, np), m4 = new THREE.Matrix4();
  for (let i = 0; i < np; i++) { const a = i / np * Math.PI * 2; m4.makeRotationY(-a); m4.setPosition(Math.cos(a) * (ARENA + 3.4), 0.6, Math.sin(a) * (ARENA + 3.4)); posts.setMatrixAt(i, m4); }
  posts.castShadow = true; scene.add(posts);
  const rail = new THREE.Mesh(new THREE.TorusGeometry(ARENA + 3.4, 0.12, 6, 128), mats.stone); rail.rotation.x = Math.PI / 2; rail.position.y = 1.1; scene.add(rail);
  // 殿宇：正殿、两座偏殿、远处宝塔
  [[0, 44, 18, 10, 6], [2.1, 40, 12, 8, 5], [-2.1, 40, 12, 8, 5], [Math.PI, 46, 14, 8, 5]].forEach(([a, r, w, d, h]) => { const b = hall(w, d, h, mats); b.position.set(Math.cos(a) * r, -0.2, Math.sin(a) * r); b.lookAt(0, -0.2, 0); scene.add(b); });
  const pg = pagoda(mats, 7); pg.position.set(-60, 8, -70); scene.add(pg);
  const pk = peak(12, 30, '#5a6152'); pk.position.set(-60, -7, -70); scene.add(pk);
  // 红枫、石灯
  for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2 + rnd() * 0.2, r = ARENA + 6 + rnd() * 6, t = maple(mats); t.position.set(Math.cos(a) * r, 0, Math.sin(a) * r); scene.add(t); }
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2 + 0.2, l = stoneLantern(mats); l.position.set(Math.cos(a) * (ARENA + 2.2), 0, Math.sin(a) * (ARENA + 2.2)); scene.add(l); }
  scene.add(leaves(WX.LOW ? 80 : 160));
  // 地面外圈的地坪（栏杆外到殿宇）
  const yard = new THREE.Mesh(new THREE.RingGeometry(ARENA + 4, 60, 64), std('#6e675b', { roughness: 1 })); yard.rotation.x = -Math.PI / 2; yard.position.y = -0.21; yard.receiveShadow = true; scene.add(yard);
  // 光照：黄昏逆光 + 天空补光 + 镜头侧冷色补光
  const hemi = new THREE.HemisphereLight('#c4d4ea', '#6b5a44', 0.8); scene.add(hemi);
  const sun = new THREE.DirectionalLight('#ffd2a0', 2.1); sun.castShadow = true; scene.add(sun); scene.add(sun.target);
  const fill = new THREE.DirectionalLight('#dfe6f2', 1.1); scene.add(fill); scene.add(fill.target); // 补光跟着镜头，避免逆光时人物全黑
  // Distant scenery cannot cast a useful shadow into the active arena. Keep
  // the stone posts, and reserve the shadow pass for the fighters and weapons.
  scene.traverse(o => { if (o.isMesh && !o.isInstancedMesh) o.castShadow = false; });
  WX.batchScenery(scene);
  W.sun = sun; W.fill = fill; return { sun, hemi, fill };
};
V.SUN_DIR = SUN_DIR;
V.tickWorld = t => { if (W.cloudMat) W.cloudMat.uniforms.t.value = t; tickLeaves(t); };

/* ---------- 后期：HDR → Bloom → 调色 → FXAA ---------- */
const GradeShader = { uniforms: { tDiffuse: { value: null }, exposure: { value: 0.95 }, sat: { value: 1.12 }, vig: { value: 0.9 }, flash: { value: 0 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float exposure, sat, vig, flash; varying vec2 vUv;
    vec3 aces(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
    vec3 toSRGB(vec3 c){ return mix(c*12.92, 1.055*pow(c,vec3(1./2.4))-.055, step(.0031308,c)); }
    void main(){ vec3 c = texture2D(tDiffuse, vUv).rgb * exposure; c = aces(c);
      float l = dot(c, vec3(.2126,.7152,.0722)); c = mix(vec3(l), c, sat);
      c = mix(c * vec3(.92,.98,1.06), c * vec3(1.06,1.0,.9), smoothstep(.05,.6,l));   // 暗部偏冷、亮部偏暖
      c = toSRGB(c); c = (c - .5) * 1.06 + .5;
      float d = length((vUv - .5) * vec2(1.2, 1.)); c *= mix(1., smoothstep(.95, .3, d), vig);
      c = mix(c, vec3(1.), flash); gl_FragColor = vec4(c, 1.); }` };
V.makePost = (R, scene, camera, low) => {
  const P = {}; R.toneMapping = THREE.NoToneMapping; // 调色在后期里做
  const rt = new THREE.WebGLRenderTarget(2, 2, { type: THREE.HalfFloatType });
  P.composer = new THREE.EffectComposer(R, rt);
  P.composer.addPass(new THREE.RenderPass(scene, camera));
  P.refraction = new THREE.ShaderPass(WX.FX2.shader); P.refraction.enabled = false; P.composer.addPass(P.refraction);
  P.bloom = new THREE.UnrealBloomPass(new THREE.Vector2(512, 256), 0.5, 0.6, 0.92); P.composer.addPass(P.bloom);
  P.grade = new THREE.ShaderPass(GradeShader); P.composer.addPass(P.grade);
  if (!low && THREE.FXAAShader) { P.fxaa = new THREE.ShaderPass(THREE.FXAAShader); P.composer.addPass(P.fxaa); }
  P.setSize = (w, h, dpr) => { P.composer.setPixelRatio(dpr); P.composer.setSize(w, h); P.bloom.resolution.set(w / 2, h / 2); if (P.fxaa) P.fxaa.material.uniforms.resolution.value.set(1 / (w * dpr), 1 / (h * dpr)); };
  return P;
};
})();

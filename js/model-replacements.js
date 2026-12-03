/* Static replacement review only. No animation library, runtime retargeting or combat changes. */
(async function () {
'use strict';
const $ = id => document.getElementById(id), viewer = $('viewer');
const VERSION = '20261203-models', params = new URLSearchParams(location.search);
const scene = new THREE.Scene(); scene.background = new THREE.Color('#242b34');
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = .9;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
viewer.prepend(renderer.domElement);
const camera = new THREE.PerspectiveCamera(34, 1, .01, 50);
scene.add(new THREE.HemisphereLight(0xe9f1ff, 0x67605a, 1.65));
const sun = new THREE.DirectionalLight(0xffefdb, 2.1); sun.position.set(3, 5, 4); sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024); sun.shadow.camera.left = sun.shadow.camera.bottom = -3; sun.shadow.camera.right = sun.shadow.camera.top = 3;
sun.shadow.camera.near = .1; sun.shadow.camera.far = 14; sun.shadow.bias = -.0003; sun.shadow.normalBias = .02; scene.add(sun);
const fill = new THREE.DirectionalLight(0xc9dcff, .8); fill.position.set(-3, 2, -2); scene.add(fill);
const floor = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), new THREE.MeshStandardMaterial({ color: 0x363a40, roughness: 1 }));
floor.rotation.x = -Math.PI / 2; floor.position.y = -.005; floor.receiveShadow = true; scene.add(floor);
const cv = document.createElement('canvas'); cv.width = cv.height = 128;
const g = cv.getContext('2d'), gradient = g.createRadialGradient(64, 64, 0, 64, 64, 64);
gradient.addColorStop(0, 'rgba(0,0,0,.6)'); gradient.addColorStop(.5, 'rgba(0,0,0,.25)'); gradient.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gradient; g.fillRect(0, 0, 128, 128);
const contact = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv), transparent: true, depthWrite: false }));
contact.rotation.x = -Math.PI / 2; contact.position.y = .001; contact.visible = false; scene.add(contact);
const loader = new THREE.GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
let catalog = [], current = null, selected = null, mode = 'body', serial = 0, auto = false;
let yaw = 0, pitch = .08, distance = 4.2, fitDistance = 4.2, target = new THREE.Vector3(0, .875, 0), boundsSize = new THREE.Vector3(1, 1.75, 1);
const pointers = new Map(); let gesture = null;
const preview = window.replacementPreview = { renderer, scene, camera, root: null, readyId: null, mode, error: null, animationCount: 0, skinCount: 0 };
const assetURL = url => { const u = new URL(url, location.href); u.searchParams.set('v', VERSION); return u.href; };
function dispose(root) {
 const geometries = new Set(), materials = new Set(), textures = new Set(), images = new Set(), skeletons = new Set();
 root.traverse(o => { if (o.geometry) geometries.add(o.geometry); if (o.skeleton) skeletons.add(o.skeleton); for (const m of Array.isArray(o.material) ? o.material : o.material ? [o.material] : []) materials.add(m); });
 const boneTextures = new Set([...skeletons].map(s => s.boneTexture).filter(Boolean));
 for (const m of materials) for (const v of Object.values(m)) if (v?.isTexture && !boneTextures.has(v)) textures.add(v);
 for (const t of textures) { if (t.image?.close) images.add(t.image); t.dispose(); }
 skeletons.forEach(s => s.dispose()); images.forEach(i => i.close()); materials.forEach(m => m.dispose()); geometries.forEach(geo => geo.dispose());
}
function clear() {
 if (current) { scene.remove(current); dispose(current); current = null; }
 contact.visible = false; preview.root = null; preview.readyId = null; preview.error = null; preview.animationCount = 0; preview.skinCount = 0;
}
function message(text, error = false) { $('message').hidden = false; $('messageText').textContent = text; $('errorRetry').hidden = !error; }
function fit() {
 const v = THREE.MathUtils.degToRad(camera.fov), h = 2 * Math.atan(Math.tan(v / 2) * camera.aspect);
 // Fit the full T-pose in portrait as well as landscape; user may zoom further.
 const w = Math.max(boundsSize.x, boundsSize.z, .2), height = Math.max(boundsSize.y, .2);
 fitDistance = Math.max(height / (2 * Math.tan(v / 2)) / .76, w / (2 * Math.tan(h / 2)) / .84) + Math.min(boundsSize.z, .5) / 2;
 distance = fitDistance;
}
function resize() {
 const rect = viewer.getBoundingClientRect(); renderer.setSize(Math.max(1, rect.width), Math.max(1, rect.height), false);
 camera.aspect = Math.max(.1, rect.width / Math.max(1, rect.height)); camera.updateProjectionMatrix(); fit();
}
function view(angle) { auto = false; $('rotate').setAttribute('aria-pressed', 'false'); yaw = angle; pitch = .08; distance = fitDistance; }
function showInfo(def, asset) {
 $('modelName').textContent = def.name + (mode === 'weapon' ? ' · 独立武器' : '');
 $('modelInfo').textContent = (asset.bytes ? (asset.bytes / 1048576).toFixed(2) + ' MB' : '') + (asset.triangles ? ' · ' + asset.triangles.toLocaleString('zh-CN') + ' 面' : '') + (mode === 'weapon' ? ' · 挂点待校准' : ' · 骨骼和动作待完成');
 $('weapon').disabled = !def.weapon;
 $('weapon').textContent = mode === 'weapon' ? '返回人物' : '查看独立武器'; $('weapon').setAttribute('aria-pressed', String(mode === 'weapon'));
}
async function load(id, nextMode = 'body') {
 const def = catalog.find(c => c.id === id); if (!def) return;
 const token = ++serial; clear(); selected = def; mode = nextMode === 'weapon' && def.weapon ? 'weapon' : 'body'; preview.mode = mode;
 const asset = mode === 'weapon' ? def.weapon : def; showInfo(def, asset); message('正在加载' + def.name + (mode === 'weapon' ? '的独立武器…' : '…'));
 $('status').textContent = '只加载当前' + (mode === 'weapon' ? '武器' : '人物') + '，切换时释放上一模型';
 try {
  const gl = await loader.loadAsync(assetURL(asset.url), e => { if (token !== serial) return; const pct = e.total > 0 ? ' ' + Math.round(e.loaded / e.total * 100) + '%' : e.loaded > 0 ? ' ' + (e.loaded / 1048576).toFixed(1) + ' MB' : ''; message('正在加载' + def.name + pct + '…'); });
  if (token !== serial) { dispose(gl.scene); return; }
  const root = gl.scene;
  root.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; for (const m of Array.isArray(o.material) ? o.material : [o.material]) { if (m?.emissive) m.emissive.set(0); if (m && 'emissiveIntensity' in m) m.emissiveIntensity = 0; } } });
  root.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(root, true); if (box.isEmpty()) { dispose(root); throw new Error('模型没有可显示的网格'); }
  const center = box.getCenter(new THREE.Vector3()); root.position.x -= center.x; root.position.z -= center.z; root.position.y -= box.min.y;
  root.updateMatrixWorld(true); const aligned = new THREE.Box3().setFromObject(root, true); aligned.getSize(boundsSize); aligned.getCenter(target);
  if (![boundsSize.x, boundsSize.y, boundsSize.z].every(Number.isFinite) || boundsSize.y < .01) { dispose(root); throw new Error('模型尺寸异常'); }
  scene.add(root); current = root; preview.root = root; preview.readyId = id; preview.mode = mode; preview.error = null;
  preview.animationCount = gl.animations.length; root.traverse(o => { if (o.isSkinnedMesh) preview.skinCount++; });
  yaw = 0; pitch = .08; fit(); contact.visible = mode === 'body'; contact.scale.setScalar(THREE.MathUtils.clamp(boundsSize.x * .55, .55, 1));
  $('message').hidden = true; $('status').textContent = mode === 'body' ? '当前为替换后静态模型，尚未接入正式对战' : '独立武器展示，尚未挂载到手骨';
 } catch (error) {
  if (token !== serial) return;
  clear(); preview.mode = mode; preview.error = error.message; message('加载失败：' + error.message + '。可重试或切换其他人物。', true); $('status').textContent = '当前模型未加载';
 }
}
$('character').addEventListener('change', () => { const u = new URL(location.href); u.searchParams.set('character', $('character').value); history.replaceState(null, '', u); load($('character').value); });
$('front').addEventListener('click', () => view(0)); $('side').addEventListener('click', () => view(Math.PI / 2)); $('back').addEventListener('click', () => view(Math.PI));
$('rotate').addEventListener('click', () => { auto = !auto; $('rotate').setAttribute('aria-pressed', String(auto)); });
$('weapon').addEventListener('click', () => { if (selected) load(selected.id, mode === 'body' ? 'weapon' : 'body'); });
$('errorRetry').addEventListener('click', () => { if (selected) load(selected.id, mode); });
const canvas = renderer.domElement;
function resetGesture() { const pts = [...pointers.values()]; gesture = pts.length >= 2 ? { kind: 'pinch', span: Math.max(1, Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y)), distance } : pts.length === 1 ? { kind: 'drag', x: pts[0].x, y: pts[0].y, yaw, pitch } : null; }
canvas.addEventListener('pointerdown', e => { e.preventDefault(); canvas.setPointerCapture(e.pointerId); pointers.set(e.pointerId, { x: e.clientX, y: e.clientY }); resetGesture(); auto = false; $('rotate').setAttribute('aria-pressed', 'false'); });
canvas.addEventListener('pointermove', e => { if (!pointers.has(e.pointerId)) return; e.preventDefault(); pointers.set(e.pointerId, { x: e.clientX, y: e.clientY }); const pts = [...pointers.values()]; if (gesture?.kind === 'pinch' && pts.length >= 2) { const span = Math.max(1, Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y)); distance = THREE.MathUtils.clamp(gesture.distance * gesture.span / span, fitDistance * .35, fitDistance * 2.5); } else if (gesture?.kind === 'drag' && pts.length === 1) { yaw = gesture.yaw - (e.clientX - gesture.x) * .008; pitch = THREE.MathUtils.clamp(gesture.pitch + (e.clientY - gesture.y) * .006, -.35, 1.1); } });
for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) canvas.addEventListener(event, e => { pointers.delete(e.pointerId); resetGesture(); });
canvas.addEventListener('wheel', e => { e.preventDefault(); distance = THREE.MathUtils.clamp(distance * Math.exp(e.deltaY * .001), fitDistance * .35, fitDistance * 2.5); }, { passive: false });
canvas.addEventListener('contextmenu', e => e.preventDefault());
new ResizeObserver(resize).observe(viewer); resize();
let previous = performance.now(), tickStart = previous, frames = 0;
function frame(now) { requestAnimationFrame(frame); const dt = Math.min(.05, (now - previous) / 1000); previous = now; if (auto && current) yaw += dt * .32;
 const horizontal = distance * Math.cos(pitch); camera.position.set(target.x + Math.sin(yaw) * horizontal, target.y + Math.sin(pitch) * distance, target.z + Math.cos(yaw) * horizontal); camera.lookAt(target); renderer.render(scene, camera);
 frames++; if (now - tickStart > 1000) { $('fps').textContent = Math.round(frames * 1000 / (now - tickStart)) + ' FPS'; frames = 0; tickStart = now; }
}
requestAnimationFrame(frame);
try {
 const response = await fetch('assets/models/previews/catalog.json?v=' + VERSION); if (!response.ok) throw new Error('模型名单 HTTP ' + response.status);
 const data = await response.json(); catalog = Array.isArray(data) ? data : data.characters;
 if (!Array.isArray(catalog) || !catalog.length) throw new Error('没有可显示的模型');
 $('character').replaceChildren(...catalog.map(c => new Option(c.name, c.id))); $('character').disabled = false;
 const initial = catalog.some(c => c.id === params.get('character')) ? params.get('character') : catalog[0].id; $('character').value = initial; await load(initial);
} catch (error) { message('读取名单失败：' + error.message, true); $('status').textContent = '请稍后刷新重试'; }
})();

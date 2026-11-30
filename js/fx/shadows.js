/* P1. Shared by production and diagnostics; keeps the existing global-script API. */
(function () {
const mobile = /iPhone|iPad|Android|Mobile/i.test(navigator.userAgent) || matchMedia('(pointer:coarse)').matches;
const presets = { high: { dpr: mobile ? 1.5 : 2, shadow: mobile ? 1024 : 2048, post: true }, medium: { dpr: 1.5, shadow: 1024, post: false }, low: { dpr: 1, shadow: 0, post: false } };
let quality = mobile ? 'medium' : 'high';
try { const saved = localStorage.getItem('wuxia.quality'); if (presets[saved]) quality = saved; } catch (_) {}
const listeners = [];
const Quality = WX.Quality = {
  get value() { return quality; }, get config() { return presets[quality]; },
  set(value) { if (!presets[value]) return; quality = value; try { localStorage.setItem('wuxia.quality', value); } catch (_) {} listeners.forEach(f => f(value)); },
  onChange(fn) { listeners.push(fn); }
};
function setupRenderer(renderer) {
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, Quality.config.dpr));
  if (THREE.SRGBColorSpace) renderer.outputColorSpace = THREE.SRGBColorSpace;
  else renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.shadowMap.enabled = Quality.config.shadow > 0;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = .9;
}
function enableShadows(root, { cast = true, receive = false } = {}) {
  root.traverse(o => { if (!o.isMesh) return; o.castShadow = cast; o.receiveShadow = receive;
    for (const m of [].concat(o.material || [])) if (m.side === THREE.DoubleSide) m.shadowSide = THREE.BackSide;
  });
}
function configureSun(sun) {
  sun.castShadow = true;
  sun.shadow.bias = -0.0003; sun.shadow.normalBias = 0.015;
  const c = sun.shadow.camera;
  Object.assign(c, { left: -7, right: 7, top: 7, bottom: -7, near: .5, far: 45 }); c.updateProjectionMatrix();
  const apply = () => { const size = Quality.config.shadow || 1024;
    if (sun.shadow.mapSize.x !== size && sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; }
    sun.shadow.mapSize.set(size, size); sun.shadow.needsUpdate = true;
  };
  apply(); Quality.onChange(apply);
  const offset=new THREE.Vector3(-6,12,5);
  return {
    setDirection(dir){offset.set(...dir).normalize().multiplyScalar(14);},
    follow(center, separation = 0) {
      // Only cover the active fighters, including knockback near the arena edge.
      const extent = Math.max(7, Math.min(14, separation * .5 + 2));
      if (Math.abs(c.right - extent) > .25) { c.left = c.bottom = -extent; c.right = c.top = extent; c.updateProjectionMatrix(); }
      sun.position.copy(center).add(offset);
      sun.target.position.copy(center); sun.target.updateMatrixWorld();
    }
  };
}
let blob;
function texture() {
  if (blob) return blob;
  const cv = document.createElement('canvas'); cv.width = cv.height = 128;
  const g = cv.getContext('2d'), gradient = g.createRadialGradient(64,64,0,64,64,64);
  gradient.addColorStop(0,'rgba(0,0,0,.72)'); gradient.addColorStop(.45,'rgba(0,0,0,.32)'); gradient.addColorStop(1,'rgba(0,0,0,0)');
  g.fillStyle = gradient; g.fillRect(0,0,128,128); blob = new THREE.CanvasTexture(cv); return blob;
}
class ContactShadow {
  constructor(scene, radius = .38) {
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(radius*2.7,radius*2), new THREE.MeshBasicMaterial({map:texture(),transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-1}));
    this.mesh.rotation.x = -Math.PI/2; this.mesh.renderOrder = 1; scene.add(this.mesh);
  }
  update(rootPos, groundY = 0, yaw = 0) {
    const k = THREE.MathUtils.clamp(1-Math.max(0,rootPos.y-groundY)/3,.18,1);
    this.mesh.position.set(rootPos.x,groundY+.008,rootPos.z); this.mesh.rotation.z = -yaw;
    this.mesh.scale.setScalar(k); this.mesh.material.opacity = k;
  }
  dispose() { this.mesh.removeFromParent(); this.mesh.geometry.dispose(); this.mesh.material.dispose(); }
}
WX.Shadows = { setupRenderer, enableShadows, configureSun, ContactShadow };
})();

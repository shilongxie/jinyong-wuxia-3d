/* Shared rest-pose animation retargeter for game and model preview. */
window.createRigAnimation = function(loader, alt) {
window.__ANIM = null; const ANIM = window.__ANIM = { url: 'models/duanyu_anim.glb', alt: alt, src: null, rest: {}, wait: [], loading: false };
const CLIPS = {
  idle: ['idle', 0, 15.3, 1], walk: ['walk', 0, 2.33, 1], run: ['run', 0, 1.25, 1], jump: ['jump', 0.2, 1.6],
  punch: ['box_03', 0.15, 1.15], punch2: ['box_02', 1.05, 2.2], kick: ['front_kick_01', 0.05, 1.3], kick2: ['front_kick_02', 0, 1.2],
  swordLight: ['slash', 1.55, 2.65], swordHeavy: ['slash', 1.15, 2.8],
  sword: ['slash', 1.15, 2.6], dodge: ['flip', 1.4, 2.8], hit: ['hit_to_body_01', 0, 0.9], hit2: ['hit_to_head', 0, 1.0],
  tumble: ['fall', 0.8, 3.0], ko: ['defeat_02', 1.2, 8.4], win: ['cheer', 6.5, 10.5, 1], cast: ['cheer', 9.4, 10.6], palm: ['box_02', 1.05, 2.2], finger: ['box_03', 0.15, 1.15], block: ['box_03', 0, 0.3]
};
const BONE_ALIAS = { pelvis: 'hips', spine01: 'spine', spine02: 'spine1', spine03: 'spine2', lclavicle: 'leftshoulder', rclavicle: 'rightshoulder', lupperarm: 'leftarm', rupperarm: 'rightarm', lforearm: 'leftforearm', rforearm: 'rightforearm', lhand: 'lefthand', rhand: 'righthand', lthigh: 'leftupleg', rthigh: 'rightupleg', lcalf: 'leftleg', rcalf: 'rightleg', lfoot: 'leftfoot', rfoot: 'rightfoot', neck01: 'neck' };
const boneKey = n => { const k = n.toLowerCase().replace(/mixamorig\d*[:_]?/, '').replace(/[\s:._\-]/g, ''); return BONE_ALIAS[k] || k; };
function loadAnimLib(cb) { THREE.Cache.enabled = true;
  if (ANIM.src) return cb(); ANIM.wait.push(cb); if (ANIM.loading || !loader) return; ANIM.loading = true;
  const urls = [ANIM.url, ANIM.alt].filter(Boolean); let i = 0;
  const go = () => loader.load(urls[i], gl => {
    gl.scene.traverse(o => { if (o.isBone) ANIM.rest[boneKey(o.name)] = { q: o.quaternion.clone(), p: o.position.clone() }; });
    const by = {}; gl.animations.forEach(c => by[c.name] = c); ANIM.src = by; ANIM.wait.splice(0).forEach(f => f());
  }, undefined, () => { if (++i < urls.length) go(); else console.warn('动作库加载失败，改用程序动作'); });
  go();
}
// 把源动画重定向到目标骨架：旋转用「相对静止姿势的增量」，只保留胯部位移（按身高比例缩放）
function retargetClip(src, key, tgtBones) {
  const tracks = [];
  src.tracks.forEach(t => {
    const dot = t.name.lastIndexOf('.'), bn = t.name.slice(0, dot), prop = t.name.slice(dot + 1), k = boneKey(bn), tb = tgtBones[k], rs = ANIM.rest[k];
    if (!tb || !rs) return;
    if (prop === 'quaternion') {
      const v = t.values.slice(), qs = new THREE.Quaternion(), d = rs.q.clone().invert(), out = new THREE.Quaternion();
      for (let i = 0; i < v.length; i += 4) { qs.fromArray(v, i); out.copy(tb.userData.rq).multiply(d.clone().multiply(qs)); out.toArray(v, i); }
      tracks.push(new THREE.QuaternionKeyframeTrack(tb.name + '.quaternion', t.times.slice(), v));
    } else if (prop === 'position' && k === 'hips') {
      const v = t.values.slice(), r = tb.userData.rp.length() / (rs.p.length() || 1);
      for (let i = 0; i < v.length; i += 3) { v[i] = tb.userData.rp.x + (v[i] - rs.p.x) * r; v[i + 1] = tb.userData.rp.y + (v[i + 1] - rs.p.y) * r; v[i + 2] = tb.userData.rp.z + (v[i + 2] - rs.p.z) * r; }
      tracks.push(new THREE.VectorKeyframeTrack(tb.name + '.position', t.times.slice(), v));
    }
  });
  return new THREE.AnimationClip(key, -1, tracks);
}
function setupAnim(v, root) {
  loadAnimLib(() => {
    const bones = {}; root.traverse(o => { if (o.isBone) { const k = boneKey(o.name); if (!bones[k]) { bones[k] = o; o.userData.rq = o.quaternion.clone(); o.userData.rp = o.position.clone(); } } });
    if (!bones.hips || !bones.leftupleg || !bones.rightarm) { console.warn('动作库：骨骼对不上', Object.keys(bones).slice(0, 12).join(',')); return; } // 骨骼不认识，留给程序动作
    const mixer = new THREE.AnimationMixer(root), acts = {};
    for (const key in CLIPS) { const [nm, a, b, loop] = CLIPS[key], src = ANIM.src[nm]; if (!src) continue;
      const sub = THREE.AnimationUtils.subclip(src, key, Math.round(a * 24), Math.round(b * 24), 24), clip = retargetClip(sub, key, bones);
      if (!clip.tracks.length) continue; const act = mixer.clipAction(clip); act.loop = loop ? THREE.LoopRepeat : THREE.LoopOnce; act.clampWhenFinished = !loop; acts[key] = act; }
    if (!acts.idle) return;
    v.anim = { mixer, acts, cur: null, key: '', lastAct: null, alt: 0 }; acts.idle.play(); v.anim.cur = acts.idle; v.anim.key = 'idle';
  });
}
return { setupAnim, loadAnimLib };
};

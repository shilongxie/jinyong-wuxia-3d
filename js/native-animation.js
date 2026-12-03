/* Native, own-character clips only. No retargeting or bone pose corrections. */
(function (scope) {
  const LOOP = new Set(['idle_fight', 'walk_fwd', 'walk_back', 'guard_walk_back', 'strafe', 'strafe_r', 'run', 'block']);
  class NativeCharacterAnimation {
    constructor(root, clips) {
      if (!clips.some(c => c.name === 'idle_fight')) throw new Error('人物缺少原生 idle_fight 动作');
      this.root = root;
      this.mixer = new THREE.AnimationMixer(root);
      this.actions = new Map();
      this.current = null;
      this.paused = false;
      this.disposed = false;
      for (const clip of clips) {
        if (this.actions.has(clip.name)) throw new Error('动作重名：' + clip.name);
        for (const track of clip.tracks) {
          const path = THREE.PropertyBinding.parseTrackName(track.name);
          if (!THREE.PropertyBinding.findNode(root, path.nodeName)) throw new Error('动作骨骼不存在：' + track.name);
        }
        const action = this.mixer.clipAction(clip);
        action.setLoop(LOOP.has(clip.name) ? THREE.LoopRepeat : THREE.LoopOnce, LOOP.has(clip.name) ? Infinity : 1);
        action.clampWhenFinished = !LOOP.has(clip.name);
        this.actions.set(clip.name, action);
      }
      this.playAnim('idle_fight', { fade: 0 });
    }
    playAnim(name, { fade = 0.1, speed = 1 } = {}) {
      if (this.disposed) throw new Error('动画实例已释放');
      const next = this.actions.get(name);
      if (!next) throw new Error('人物缺少原生动作：' + name);
      const prev = this.current;
      next.reset().setEffectiveWeight(1).setEffectiveTimeScale(speed).play();
      if (prev && prev !== next) prev.crossFadeTo(next, THREE.MathUtils.clamp(fade, 0.08, 0.15), false);
      this.current = next;
      this.name = name;
      this.paused = false;
      this.mixer.update(0);
      return next;
    }
    update(dt) { if (!this.disposed && !this.paused) this.mixer.update(dt); }
    seek(seconds) {
      if (this.disposed || !this.current) return;
      this.paused = true;
      // Stop any outgoing crossfade before inspecting one exact source frame.
      for (const action of this.actions.values()) if (action !== this.current) action.stop();
      this.current.stopFading().setEffectiveWeight(1);
      this.current.time = THREE.MathUtils.clamp(seconds, 0, this.current.getClip().duration);
      this.mixer.update(0);
      this.root.updateMatrixWorld(true);
    }
    step(frames = 1) { this.seek(this.current.time + frames / 30); }
    dispose() {
      if (this.disposed) return;
      this.mixer.stopAllAction();
      this.mixer.uncacheRoot(this.root);
      this.actions.clear();
      this.current = null;
      this.disposed = true;
    }
  }
  // All placement values are authored per character, never inferred from vertices.
  function attachNativeWeapon(root, weapon, definition) {
    const { bone: name, pos, rot, scale } = definition;
    if (!name || !pos || !rot || scale == null) throw new Error('缺少已校准的武器挂点参数');
    const bone = root.getObjectByName(name);
    if (!bone?.isBone) throw new Error('武器挂点骨骼不存在：' + name);
    const socket = new THREE.Group();
    socket.name = 'native_weapon_socket';
    socket.position.fromArray(pos);
    socket.rotation.set(...rot.map(THREE.MathUtils.degToRad));
    if (Array.isArray(scale)) socket.scale.fromArray(scale); else socket.scale.setScalar(scale);
    socket.add(weapon);
    bone.add(socket);
    return socket;
  }
  scope.NativeCharacterAnimation = NativeCharacterAnimation;
  scope.attachNativeWeapon = attachNativeWeapon;
})(globalThis);

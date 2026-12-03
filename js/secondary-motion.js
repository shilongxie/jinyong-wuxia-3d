/* Authored auxiliary bones only. Call prepare() before the AnimationMixer and
 * update(dt) after it. Distances/capsule radii are in metres at model scale 1.
 * This is a bounded spring-bone solver, not runtime animation retargeting.
 */
(function (scope) {
  'use strict';
  const T = scope.THREE;
  const UP = new T.Vector3(0, 1, 0);
  const MAIN_BONE = /^(?:mixamorig[:_]?)(?:Hips|Spine\d*|Neck\d*|Head(?:Top_End)?|(?:Left|Right)(?:Shoulder|Arm|ForeArm|Hand(?:Thumb|Index|Middle|Ring|Pinky)?\d*|UpLeg|Leg|Foot|ToeBase|Toe_End))$/i;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const finite = (x, fallback) => Number.isFinite(x) ? x : fallback;

  class SecondaryMotion {
    constructor(root, definition = {}, { low = false } = {}) {
      if (!root?.isObject3D) throw new Error('SecondaryMotion needs a model Object3D');
      this.root = root;
      this.enabled = definition.enabled !== false;
      this.disposed = false;
      this.low = !!low;
      this.fixedStep = clamp(finite(definition.fixedStep, 1 / 90), 1 / 180, 1 / 30);
      if (this.low) this.fixedStep = Math.max(1 / 60, this.fixedStep);
      this.maxSubsteps = clamp(Math.floor(finite(definition.maxSubsteps, this.low ? 2 : 4)), 1, this.low ? 2 : 6);
      this.maxFrame = clamp(finite(definition.maxFrame, 1 / 15), this.fixedStep, 0.1);
      this.teleportDistance = Math.max(0.1, finite(definition.teleportDistance, 0.6));
      this.teleportAngle = T.MathUtils.degToRad(clamp(finite(definition.teleportAngleDeg, 90), 15, 180));
      this.nodes = [];
      this.chains = [];
      this.colliders = [];
      this.skipped = [];
      this._acc = 0;
      this._time = 0;
      this._prepared = false;
      this._hasPose = false;
      this._lastRootPosition = new T.Vector3();
      this._lastRootQuaternion = new T.Quaternion();
      this._rootPosition = new T.Vector3();
      this._rootQuaternion = new T.Quaternion();
      this._rootScale = new T.Vector3();
      this._head = new T.Vector3();
      this._ideal = new T.Vector3();
      this._direction = new T.Vector3();
      this._restDirection = new T.Vector3();
      this._closest = new T.Vector3();
      this._axis = new T.Vector3();
      this._separation = new T.Vector3();
      this._sample = new T.Vector3();
      this._parentQuaternion = new T.Quaternion();
      this._worldQuaternion = new T.Quaternion();
      this._deltaQuaternion = new T.Quaternion();
      this._rotation = new T.Quaternion();
      this._identityQuaternion = new T.Quaternion();
      this.stats = { steps: 0, collisionProjections: 0, droppedSeconds: 0 };
      const taken = new Set();
      const allowed = definition.auxiliaryBones ? new Set(definition.auxiliaryBones) : null;
      const protectedBones = new Set(definition.protectedBones || []);

      for (const chain of definition.chains || []) {
        const nodes = [];
        for (const [i, item] of (chain.bones || []).entries()) {
          const name = item.name;
          const bone = typeof name === 'string' && root.getObjectByName(name);
          // The allow-list is authored metadata. Standard Mixamo deformation
          // bones are rejected even if a malformed file puts one on that list.
          if (!bone?.isBone || taken.has(bone) || MAIN_BONE.test(name) || protectedBones.has(name) || (allowed && !allowed.has(name))) {
            this.skipped.push({ chain: chain.id || '', bone: name, reason: !bone?.isBone ? 'missing bone' : 'not an allowed auxiliary bone' });
            continue;
          }
          const tip = item.tip;
          if (!Array.isArray(tip) || tip.length !== 3 || !tip.every(Number.isFinite) || Math.hypot(...tip) < 1e-7) {
            this.skipped.push({ chain: chain.id || '', bone: name, reason: 'missing authored local tip' });
            continue;
          }
          const stiffness = finite(item.stiffness, finite(chain.stiffness, 95) * Math.pow(finite(chain.softness, 0.78), i));
          const node = {
            bone, tip: new T.Vector3(...tip), base: bone.quaternion.clone(), output: bone.quaternion.clone(),
            tail: new T.Vector3(), velocity: new T.Vector3(),
            stiffness: clamp(stiffness, 1, 500),
            damping: clamp(finite(item.damping, finite(chain.damping, 11)), 0.5, 60),
            maxAngle: T.MathUtils.degToRad(clamp(finite(item.maxAngleDeg, finite(chain.maxAngleDeg, 35)), 0, 85)),
            radius: Math.max(0, finite(item.radius, finite(chain.radius, 0.015))),
            gravity: new T.Vector3(...(item.gravity || chain.gravity || definition.gravity || [0, -0.35, 0])),
            wind: new T.Vector3(...(item.wind || chain.wind || definition.wind || [0, 0, 0])),
            phase: this.nodes.length * 1.618, hasOutput: false,
          };
          taken.add(bone); nodes.push(node); this.nodes.push(node);
        }
        if (nodes.length) this.chains.push({ id: chain.id || '', nodes });
      }
      for (const item of definition.colliders || []) {
        const a = root.getObjectByName(item.startBone), b = root.getObjectByName(item.endBone);
        if (!a?.isBone || !b?.isBone || !(item.radius > 0)) {
          this.skipped.push({ collider: item.id || '', reason: 'missing authored capsule endpoints/radius' });
          continue;
        }
        this.colliders.push({ a, b, pa: new T.Vector3(), pb: new T.Vector3(), radius: item.radius,
          worldRadius: item.radius, start: new T.Vector3(...(item.startOffset || [0, 0, 0])),
          end: new T.Vector3(...(item.endOffset || [0, 0, 0])), padding: Math.max(0, finite(item.padding, 0.005)) });
      }
      this.reset();
    }

    // Restore last frame's unmodified animation basis before the mixer writes.
    // Only authored auxiliary quaternions are ever changed by this class.
    prepare() {
      if (this.disposed) return;
      for (const n of this.nodes) n.bone.quaternion.copy(n.base);
      this._prepared = true;
    }

    _capture() {
      for (const n of this.nodes) {
        // Support unanimated auxiliary bones when callers omit prepare().
        if (!this._prepared && n.hasOutput && Math.abs(n.bone.quaternion.dot(n.output)) > 1 - 1e-8) n.bone.quaternion.copy(n.base);
        n.base.copy(n.bone.quaternion);
      }
      this._prepared = false;
      this.root.updateWorldMatrix(true, true);
      this.root.getWorldPosition(this._rootPosition);
      this.root.getWorldQuaternion(this._rootQuaternion);
      this.root.getWorldScale(this._rootScale);
      const scale = Math.max(Math.abs(this._rootScale.x), Math.abs(this._rootScale.y), Math.abs(this._rootScale.z));
      for (const c of this.colliders) {
        c.pa.copy(c.start).applyMatrix4(c.a.matrixWorld);
        c.pb.copy(c.end).applyMatrix4(c.b.matrixWorld);
        c.worldRadius = (c.radius + c.padding) * scale;
      }
    }

    _updateBoneMatrix(bone) {
      bone.updateMatrix();
      if (bone.parent) bone.matrixWorld.multiplyMatrices(bone.parent.matrixWorld, bone.matrix);
      else bone.matrixWorld.copy(bone.matrix);
      bone.matrixWorldNeedsUpdate = false;
    }

    reset() {
      if (this.disposed) return;
      this.prepare(); this._capture();
      for (const n of this.nodes) {
        n.tail.copy(n.tip).applyMatrix4(n.bone.matrixWorld);
        n.velocity.set(0, 0, 0); n.output.copy(n.base); n.hasOutput = false;
      }
      this._lastRootPosition.copy(this._rootPosition);
      this._lastRootQuaternion.copy(this._rootQuaternion);
      this._acc = 0; this._hasPose = true;
    }

    _limit(n, length) {
      this._direction.subVectors(n.tail, this._head);
      if (this._direction.lengthSq() < 1e-14) this._direction.copy(this._restDirection);
      else this._direction.normalize();
      const dot = clamp(this._restDirection.dot(this._direction), -1, 1);
      const angle = Math.acos(dot);
      if (angle > n.maxAngle && angle > 1e-7) {
        this._rotation.setFromUnitVectors(this._restDirection, this._direction);
        this._rotation.slerp(this._identityQuaternion, 1 - n.maxAngle / angle);
        this._direction.copy(this._restDirection).applyQuaternion(this._rotation);
      }
      n.tail.copy(this._head).addScaledVector(this._direction, length);
    }

    _collide(n, scale) {
      // Tip + midpoint checks protect each cloth bone segment, not just a point.
      // This remains a coarse cloth proxy, not per-triangle cloth collision.
      for (const c of this.colliders) for (let sample = 1; sample >= 0.5; sample -= 0.5) {
        this._sample.copy(this._head).lerp(n.tail, sample);
        this._axis.subVectors(c.pb, c.pa);
        const axisLengthSq = this._axis.lengthSq();
        const alpha = axisLengthSq > 1e-12 ? clamp(this._separation.subVectors(this._sample, c.pa).dot(this._axis) / axisLengthSq, 0, 1) : 0;
        this._closest.copy(c.pa).addScaledVector(this._axis, alpha);
        this._separation.subVectors(this._sample, this._closest);
        const distance = this._separation.length(), radius = c.worldRadius + n.radius * scale;
        if (distance >= radius) continue;
        if (distance > 1e-8) this._separation.multiplyScalar(1 / distance);
        else {
          this._separation.copy(this._restDirection).cross(this._axis);
          if (this._separation.lengthSq() < 1e-12) this._separation.copy(UP).cross(this._axis);
          if (this._separation.lengthSq() < 1e-12) this._separation.set(1, 0, 0);
          this._separation.normalize();
        }
        const push = radius - distance;
        n.tail.addScaledVector(this._separation, push / sample);
        const inward = n.velocity.dot(this._separation);
        if (inward < 0) n.velocity.addScaledVector(this._separation, -inward);
        this.stats.collisionProjections++;
      }
    }

    _solve(step) {
      const scale = Math.max(Math.abs(this._rootScale.x), Math.abs(this._rootScale.y), Math.abs(this._rootScale.z));
      for (const chain of this.chains) for (const n of chain.nodes) {
        const bone = n.bone;
        bone.quaternion.copy(n.base);
        // Chains must be supplied parent first. updateWorldMatrix also supports
        // an authored intermediate helper between two simulated bones.
        bone.updateWorldMatrix(true, false);
        this._head.setFromMatrixPosition(bone.matrixWorld);
        this._ideal.copy(n.tip).applyMatrix4(bone.matrixWorld);
        this._restDirection.subVectors(this._ideal, this._head);
        const length = this._restDirection.length();
        if (length < 1e-8) continue;
        this._restDirection.multiplyScalar(1 / length);
        if (step > 0) {
          const wind = Math.sin(this._time * 1.7 + n.phase);
          n.velocity.addScaledVector(this._ideal.sub(n.tail), n.stiffness * step)
            .addScaledVector(n.gravity, step).addScaledVector(n.wind, wind * step)
            .multiplyScalar(Math.exp(-n.damping * step));
          n.tail.addScaledVector(n.velocity, step);
        }
        this._limit(n, length);
        const collisionPasses = this.low ? 1 : 2;
        for (let j = 0; j < collisionPasses; j++) { this._collide(n, scale); this._limit(n, length); }
        this._direction.subVectors(n.tail, this._head).normalize();
        this._deltaQuaternion.setFromUnitVectors(this._restDirection, this._direction);
        bone.getWorldQuaternion(this._worldQuaternion);
        this._worldQuaternion.premultiply(this._deltaQuaternion);
        if (bone.parent) {
          bone.parent.getWorldQuaternion(this._parentQuaternion).invert();
          bone.quaternion.copy(this._parentQuaternion).multiply(this._worldQuaternion).normalize();
        } else bone.quaternion.copy(this._worldQuaternion);
        this._updateBoneMatrix(bone);
        n.output.copy(bone.quaternion); n.hasOutput = true;
      }
    }

    update(dt) {
      if (this.disposed || !this.nodes.length) return;
      this._capture();
      this.stats.steps = 0; this.stats.collisionProjections = 0;
      if (!this.enabled) { this._hasPose = false; return; }
      if (!this._hasPose || this._rootPosition.distanceToSquared(this._lastRootPosition) > this.teleportDistance ** 2 || this._rootQuaternion.angleTo(this._lastRootQuaternion) > this.teleportAngle) {
        this.reset();
      }
      this._lastRootPosition.copy(this._rootPosition); this._lastRootQuaternion.copy(this._rootQuaternion);
      const raw = Math.max(0, finite(dt, 0)), frame = Math.min(raw, this.maxFrame);
      this.stats.droppedSeconds += raw - frame;
      this._acc += frame;
      const steps = Math.min(this.maxSubsteps, Math.floor((this._acc + 1e-9) / this.fixedStep));
      for (let i = 0; i < steps; i++) { this._time += this.fixedStep; this._solve(this.fixedStep); this._acc -= this.fixedStep; }
      this.stats.steps = steps;
      if (this._acc >= this.fixedStep) { this.stats.droppedSeconds += this._acc; this._acc = 0; }
      if (!steps) this._solve(0);
    }

    setEnabled(enabled) { this.enabled = !!enabled; this.reset(); }
    dispose() {
      if (this.disposed) return;
      this.prepare(); this.disposed = true;
      this.nodes.length = this.chains.length = this.colliders.length = 0;
      this.root = null;
    }
  }
  scope.WX = scope.WX || {};
  scope.WX.SecondaryMotion = SecondaryMotion;
})(globalThis);

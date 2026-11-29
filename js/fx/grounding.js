/* Correct visuals only. Physics f.p and the retargeted bone transforms are untouched. */
(function () {
const vec = () => new THREE.Vector3();
function vertex(mesh,index,out) {
  if (mesh.getVertexPosition) mesh.getVertexPosition(index,out);
  else { out.fromBufferAttribute(mesh.geometry.attributes.position,index); if(mesh.isSkinnedMesh)mesh.boneTransform(index,out); }
  return out.applyMatrix4(mesh.matrixWorld);
}
function prepare(visual) { visual.updateWorldMatrix(true,false); visual.updateMatrixWorld(true); const skins = new Set(); visual.traverse(o => { if(o.isSkinnedMesh)skins.add(o.skeleton); }); skins.forEach(s => s.update()); }
function snapModelToGround(visual, groundY = 0) {
  prepare(visual); let min = Infinity; const p = vec();
  // Evaluate skinning: raw GLB position bounds can be in a different bind space.
  visual.traverse(o => { if(!o.isMesh || !o.geometry.attributes.position || o.userData.groundingIgnore)return;
    for(let i=0;i<o.geometry.attributes.position.count;i++)min=Math.min(min,vertex(o,i,p).y);
  });
  if(Number.isFinite(min))visual.position.y+=(groundY-min)/(visual.parent?.getWorldScale(vec()).y || 1);
  visual.updateWorldMatrix(true,false); visual.updateMatrixWorld(true); return visual.position.y;
}
class FootGrounder {
  constructor(visual, { height = 1.15, maxFix = height*.5 } = {}) {
    this.visual=visual; this.base=visual.position.y; this.fix=0; this.maxFix=maxFix;
    this.bones=[]; this.samples=[]; this._p=vec(); this._scale=vec(); this.error=0;
    visual.traverse(o=>{if(o.isBone && /(?:left|right|[lr])(?:toe(?:base)?|foot)(?:\d*)$/i.test(o.name.replace(/[_.:\-]/g,'')))this.bones.push(o);});
    prepare(visual);
    const feet=this.bones.map(b=>b.getWorldPosition(vec()));
    const candidates=[]; const p=this._p;
    visual.traverse(mesh=>{if(!mesh.isSkinnedMesh)return;
      for(let i=0;i<mesh.geometry.attributes.position.count;i++){
        vertex(mesh,i,p);
        if(feet.some(f=>Math.abs(p.y-f.y)<height*.13 && Math.hypot(p.x-f.x,p.z-f.z)<height*.13))candidates.push({mesh,index:i,y:p.y});
      }
    });
    // Keep shoe soles, not the entire leg or skirt. Bounded CPU cost per frame.
    const low=candidates.reduce((min,c)=>Math.min(min,c.y),Infinity);
    const sole=candidates.filter(c=>c.y<=low+height*.035);
    for(let i=0;i<sole.length;i+=Math.max(1,Math.ceil(sole.length/96)))this.samples.push(sole[i]);
    this.skins=[...new Set(this.samples.map(s=>s.mesh.skeleton))];
    this.sole = feet.length ? Math.min(...feet.map(f=>f.y))-(Number.isFinite(low)?low:0) : 0;
  }
  minY() {
    let min=Infinity; this.visual.updateWorldMatrix(true,false); this.visual.updateMatrixWorld(true); this.skins.forEach(s=>s.update());
    if(this.samples.length)for(const s of this.samples)min=Math.min(min,vertex(s.mesh,s.index,this._p).y);
    else for(const b of this.bones)min=Math.min(min,b.getWorldPosition(this._p).y-this.sole);
    return min;
  }
  update(dt, airborne, groundY=0) {
    if(dt<=0)return;
    const scale=this.visual.parent?.getWorldScale(this._scale).y || 1;
    if(airborne)this.fix*=Math.exp(-dt*12);
    else {
      const min=this.minY(); if(!Number.isFinite(min))return;
      this.error=groundY-min;
      const amount=Math.max(Math.abs(this.error)*(1-Math.exp(-dt*25)),Math.abs(this.error)-.008);
      this.fix=THREE.MathUtils.clamp(this.fix+Math.sign(this.error)*amount/scale,-this.maxFix,this.maxFix);
    }
    this.visual.position.y=this.base+this.fix; this.visual.updateWorldMatrix(true,false); this.visual.updateMatrixWorld(true);
  }
}
WX.Grounding={snapModelToGround,FootGrounder};
})();

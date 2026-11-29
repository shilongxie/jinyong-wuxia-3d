/* Projection fitting with a reserved control strip. No gameplay positions change. */
(function () {
const T=THREE;
function safeRect(width,height,touch,clusterLeft) {
  return {left:-.92,right:touch&&width>=height?Math.max(-.05,2*(clusterLeft??width-height*.35)/width-1)-.035:.92,top:.46,bottom:-.82};
}
class Bounds {
  constructor(root) {
    this.root=root;this.groups=[];root.updateMatrixWorld(true);
    const p=new T.Vector3();
    root.traverse(mesh=>{
      if(!mesh.isSkinnedMesh||!mesh.geometry.attributes.skinIndex)return;
      const a=mesh.geometry.attributes, boxes=new Map();
      for(let i=0;i<a.position.count;i++){
        p.fromBufferAttribute(a.position,i).applyMatrix4(mesh.bindMatrix);
        for(let j=0;j<4;j++){
          if(a.skinWeight.getComponent(i,j)<1e-5)continue;
          const index=a.skinIndex.getComponent(i,j),bone=mesh.skeleton.bones[index];if(!bone)continue;
          if(!boxes.has(index))boxes.set(index,new T.Box3());
          boxes.get(index).expandByPoint(p.clone().applyMatrix4(mesh.skeleton.boneInverses[index]));
        }
      }
      for(const [index,box] of boxes){const corners=[];
        for(const x of [box.min.x,box.max.x])for(const y of [box.min.y,box.max.y])for(const z of [box.min.z,box.max.z])corners.push(new T.Vector3(x,y,z));
        this.groups.push({mesh,bone:mesh.skeleton.bones[index],corners});
      }
    });
    this.points=Array.from({length:this.groups.length*8},()=>new T.Vector3());
  }
  update() {
    this.root.updateMatrixWorld(true);let i=0;const matrix=new T.Matrix4();
    for(const g of this.groups){
      matrix.multiplyMatrices(g.mesh.matrixWorld,g.mesh.bindMatrixInverse).multiply(g.bone.matrixWorld);
      for(const p of g.corners)this.points[i++].copy(p).applyMatrix4(matrix);
    }
    return this.points;
  }
}
class Framer {
  constructor(camera){this.camera=camera;this.distance=0;this._point=new T.Vector3();this._away=new T.Vector3();}
  fit(points,target,dt,rect,width,height) {
    const c=this.camera, cx=(rect.left+rect.right)/2,cy=(rect.top+rect.bottom)/2;
    c.setViewOffset(width,height,-cx*width/2,cy*height/2,width,height);
    c.updateMatrixWorld(true);
    const e=c.projectionMatrix.elements, centerX=-e[8],centerY=-e[9];let retreat=0;
    for(const p of points){
      this._point.copy(p).applyMatrix4(c.matrixWorldInverse);const {x,y,z}=this._point;
      const needX=e[0]*Math.abs(x)/(x>=0?rect.right-centerX:centerX-rect.left);
      const needY=e[5]*Math.abs(y)/(y>=0?rect.top-centerY:centerY-rect.bottom);
      retreat=Math.max(retreat,Math.max(needX,needY,c.near+.05)+z);
    }
    const distance=c.position.distanceTo(target),required=distance+retreat+.035;
    // Zoom out immediately to avoid clipping; ease back in after a jump or slash.
    this.distance=required>this.distance?required:T.MathUtils.lerp(this.distance,required,1-Math.exp(-dt*3));
    this._away.copy(c.position).sub(target).normalize();c.position.addScaledVector(this._away,Math.max(0,this.distance-distance));
    c.updateMatrixWorld(true);
  }
}
class RigidBounds {
  constructor(root){this.root=root;this.entries=[];root.traverse(mesh=>{if(mesh.isMesh&&!mesh.isSkinnedMesh)this.entries.push({mesh,version:-1,corners:[]});});this.points=this.entries.flatMap(()=>Array.from({length:8},()=>new T.Vector3()));}
  update(){
    this.root.updateMatrixWorld(true);let i=0;
    for(const e of this.entries){const g=e.mesh.geometry;
      if(e.version!==g.attributes.position.version){g.computeBoundingBox();const b=g.boundingBox;e.corners=[];
        for(const x of [b.min.x,b.max.x])for(const y of [b.min.y,b.max.y])for(const z of [b.min.z,b.max.z])e.corners.push(new T.Vector3(x,y,z));
        e.version=g.attributes.position.version;
      }
      for(const p of e.corners)this.points[i++].copy(p).applyMatrix4(e.mesh.matrixWorld);
    }return this.points;
  }
}
WX.Framing={safeRect,Bounds,RigidBounds,Framer};
})();

/* Shared post-animation constraints. Run once after the mixer, including in previews. */
window.RigConstraints=(()=>{
const V=()=>new THREE.Vector3(),Q=()=>new THREE.Quaternion(),UP=new THREE.Vector3(0,1,0);
function worldRotate(b,q){const w=q.clone().multiply(b.getWorldQuaternion(Q()));b.quaternion.copy(b.parent.getWorldQuaternion(Q()).invert().multiply(w));b.updateMatrixWorld(true);}
function palm(hand){const a=hand.children.filter(b=>b.isBone&&/hand(?:index|middle|ring)1$/i.test(b.name));return a.length?a.reduce((v,b)=>v.add(b.position),V()).multiplyScalar(.55/a.length):V();}
function skinPalm(root,hand,points){
 // The Tripo warrior's hand skin is largely weighted to the forearm. Select
 // actual palm surface landmarks in its authored rest mesh, not bone weights.
 const sum=V();let count=0;const side=/Left/i.test(hand.name)?1:-1;root.updateMatrixWorld(true);
 root.traverse(mesh=>{if(!mesh.isSkinnedMesh)return;mesh.skeleton.update();for(let i=0;i<mesh.geometry.attributes.position.count;i++){const p=V().fromBufferAttribute(mesh.geometry.attributes.position,i);mesh.applyBoneTransform(i,p).applyMatrix4(mesh.matrixWorld);const local=root.worldToLocal(p.clone());if(local.x*side<.175||local.x*side>.235||local.y<.425||local.y>.493||local.z<.015||local.z>.095)continue;sum.add(hand.worldToLocal(p));count++;if(points)points.push({mesh,index:i});}});
 return count?sum.multiplyScalar(1/count):palm(hand);
}
function surface(points){const sum=V(); // applyBoneTransform reads current bone matrixWorld directly.
for(const {mesh,index} of points){const p=V().fromBufferAttribute(mesh.geometry.attributes.position,index);mesh.applyBoneTransform(index,p).applyMatrix4(mesh.matrixWorld);sum.add(p);}return sum.multiplyScalar(1/points.length);}

function attach(v,root){
 const b={};root.traverse(o=>{if(o.isBone)b[o.name.toLowerCase().replace(/mixamorig\d*[:_]?/,'')]=o;});
 const right=b.righthand,left=b.lefthand;if(!right||!left)return;
 root.updateMatrixWorld(true);const height=b.head.getWorldPosition(V()).y-b.leftfoot.getWorldPosition(V()).y,unit=height/right.getWorldScale(V()).x;
 const socket=new THREE.Group();socket.name='greatSwordSocket';right.add(socket);socket.position.copy(skinPalm(root,right));
 const metal=new THREE.MeshStandardMaterial({color:0xc3d2dd,metalness:.88,roughness:.24});const gold=new THREE.MeshStandardMaterial({color:0xb99548,metalness:.8,roughness:.32});const wrap=new THREE.MeshStandardMaterial({color:0x342321,roughness:.7});
 const add=(g,m,y)=>{const o=new THREE.Mesh(g,m);o.position.y=y*unit;o.castShadow=true;socket.add(o);return o;};
 add(new THREE.CylinderGeometry(.013*unit,.013*unit,.19*unit,10),wrap,-.035);
 add(new THREE.SphereGeometry(.022*unit,10,8),gold,-.14);
 add(new THREE.BoxGeometry(.17*unit,.025*unit,.04*unit),gold,.075);
 const shape=new THREE.Shape();shape.moveTo(-.033*unit,0);shape.lineTo(-.043*unit,.45*unit);shape.lineTo(0,.65*unit);shape.lineTo(.043*unit,.45*unit);shape.lineTo(.033*unit,0);shape.closePath();
 const blade=add(new THREE.ExtrudeGeometry(shape,{depth:.014*unit,bevelEnabled:true,bevelThickness:.003*unit,bevelSize:.003*unit,bevelSegments:1,steps:1}),metal,.09);blade.position.z=-.007*unit;
 const tip=new THREE.Object3D(),base=new THREE.Object3D();tip.position.y=.74*unit;base.position.y=.09*unit;socket.add(tip,base);
 const points=[],rightPoints=[];skinPalm(root,left,points);skinPalm(root,right,rightPoints);const rightSamples=rightPoints.filter((_,i)=>i%Math.max(1,Math.ceil(rightPoints.length/32))===0);const samples=points.filter((_,i)=>i%Math.max(1,Math.ceil(points.length/32))===0);
 v.twoHand={samples,rightSamples,socket,right,left,upper:b.leftarm,fore:b.leftforearm,unit,leftPalm:skinPalm(root,left),rightPalm:socket.position.clone(),root,tip,base,other:b.rightarm,rightUpper:b.rightarm,rightFore:b.rightforearm};
 return v.twoHand;
}
function upright(R){const b=R.bones;if(!b.spine||!b.neck)return;
 for(let n=0;n<3;n++){R.root.updateMatrixWorld(true);const d=b.neck.getWorldPosition(V()).sub(b.hips.getWorldPosition(V())).normalize(),angle=Math.acos(THREE.MathUtils.clamp(d.dot(UP),-1,1));if(angle<12*Math.PI/180)break;
  const desired=d.clone();desired.y=0;desired.normalize().multiplyScalar(Math.sin(11*Math.PI/180));desired.y=Math.cos(11*Math.PI/180);worldRotate(b.spine,Q().setFromUnitVectors(d,desired));}
}
function gripOne(H){const {socket,left,upper,fore}=H;socket.updateWorldMatrix(true,true);const goal=socket.localToWorld(new THREE.Vector3(0,-.095*H.unit,0)),orientation=left.getWorldQuaternion(Q());
 const center=()=>surface(H.samples);
 for(let pass=0;pass<2;pass++){
 const wrist=goal;
 const shoulder=upper.getWorldPosition(V()),elbow=fore.getWorldPosition(V()),hand=center(),l1=shoulder.distanceTo(elbow),l2=elbow.distanceTo(hand),dir=wrist.clone().sub(shoulder),dist=THREE.MathUtils.clamp(dir.length(),.0001,(l1+l2)*.9999);dir.normalize();
 const outward=shoulder.clone().sub(H.other.getWorldPosition(V())).normalize(),forward=outward.clone().cross(UP).normalize(),pole=outward.multiplyScalar(.9).addScaledVector(forward,.6);pole.addScaledVector(dir,-pole.dot(dir)).normalize();
 const along=(l1*l1-l2*l2+dist*dist)/(2*dist),height=Math.sqrt(Math.max(0,l1*l1-along*along)),wanted=shoulder.clone().addScaledVector(dir,along).addScaledVector(pole,height);
 worldRotate(upper,Q().setFromUnitVectors(elbow.sub(shoulder).normalize(),wanted.sub(shoulder).normalize()));
 const ep=fore.getWorldPosition(V());worldRotate(fore,Q().setFromUnitVectors(center().sub(ep).normalize(),wrist.clone().sub(ep).normalize()));
 left.quaternion.copy(left.parent.getWorldQuaternion(Q()).invert().multiply(orientation));left.updateMatrixWorld(true);
 }
 for(let n=0;n<24;n++){
 for(const joint of [fore,upper]){const p=joint.getWorldPosition(V()),from=center().sub(p),to=goal.clone().sub(p);if(from.lengthSq()<1e-9||to.lengthSq()<1e-9)continue;worldRotate(joint,Q().setFromUnitVectors(from.normalize(),to.normalize()));left.quaternion.copy(left.parent.getWorldQuaternion(Q()).invert().multiply(orientation));left.updateMatrixWorld(true);}
 if(center().distanceTo(goal)<.0005)break;
 }
 H.center=center();H.goal=goal;H.error=H.center.distanceTo(goal);
}
function grip(H){if(!H.samples.length||!H.rightSamples.length)return;H.socket.position.copy(H.right.worldToLocal(surface(H.rightSamples)));H.socket.updateMatrixWorld(true);for(let pass=0;pass<8;pass++){gripOne(H);if(H.error<.0008)break;const q=H.socket.getWorldQuaternion(Q()),delta=H.center.clone().sub(H.goal).multiplyScalar(.8);for(const joint of [H.rightFore,H.rightUpper]){const p=joint.getWorldPosition(V()),a=H.socket.getWorldPosition(V()).sub(p),b=a.clone().add(delta);worldRotate(joint,Q().setFromUnitVectors(a.normalize(),b.normalize()));}H.socket.quaternion.copy(H.right.getWorldQuaternion(Q()).invert().multiply(q));H.socket.updateMatrixWorld(true);}}

function apply(v){if(!v.anim)return;const key=v.anim.key;
 if(v.twoHand&&v.anim.baked&&!['ko','tumble','hit','hit2','knockdown','get_up','hit_head','hit_body','stagger_back','interrupted','defeat'].includes(key)){const H=v.twoHand;H.root.updateMatrixWorld(true);const axis=H.right.getWorldPosition(V()).sub(H.left.getWorldPosition(V()));if(axis.lengthSq()>1e-8)H.socket.quaternion.copy(H.right.getWorldQuaternion(Q()).invert().multiply(Q().setFromUnitVectors(UP,axis.normalize())));H.socket.updateMatrixWorld(true);}
if(/sword|slash/.test(key)||v.twoHand&&['walk','walk_fwd','walk_back','strafe','run','jump','block','victory'].includes(key))upright(v.anim.rig);
 if(v.twoHand&&!['ko','tumble','hit','hit2','knockdown','get_up','hit_head','hit_body','stagger_back','interrupted','defeat'].includes(key))grip(v.twoHand);
}
return {attach,apply,upright,grip};
})();

import { bed, CRAGS, cragRadius, top, riverX } from './terrain.mjs';
const T=globalThis.THREE, TAU=2*Math.PI;
const v=(x,y,z)=>new T.Vector3(x,y,z);
const matte=(color,opts={})=>new T.MeshStandardMaterial({color,roughness:.94,...opts});
export async function buildStage(scene,renderer) {
  const loader=new T.TextureLoader();
  const [sky,rock,cliff,pineMap]=await Promise.all(['gorge-sky.webp','../../assets/stages/huashan/rock.webp','painted-karst.webp','pine-tips.webp'].map(p=>loader.loadAsync(p)));
  for(const t of [sky,rock,cliff,pineMap]){t.colorSpace=T.SRGBColorSpace;t.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());}
  rock.wrapS=rock.wrapT=T.RepeatWrapping;cliff.wrapS=T.RepeatWrapping;
  const dome=new T.Mesh(new T.SphereGeometry(135,64,40),new T.MeshBasicMaterial({map:sky,side:T.BackSide,fog:false,toneMapped:false}));
  dome.scale.x=-1;dome.rotation.y=-.44;scene.add(dome);
  scene.fog=new T.FogExp2(0x9bc4c0,.021);
  scene.add(new T.HemisphereLight(0xffebd0,0x8cbbbc,1.65));
  const sun=new T.DirectionalLight(0xffdaa8,2.06);sun.position.set(-15,24,-8);sun.castShadow=true;
  Object.assign(sun.shadow.camera,{left:-26,right:26,top:26,bottom:-26,near:1,far:72});
  sun.shadow.mapSize.set(1024,1024);sun.shadow.normalBias=.025;sun.shadow.bias=-.0004;scene.add(sun);
  const cragMat=matte(0xf8f3dc,{map:cliff,vertexColors:true}),bedMat=matte(0xbacdb1,{map:rock,vertexColors:true});
  const pine=matte(0x235952),needles=matte(0x396c5e),bark=matte(0x53392c),iron=matte(0x584c36),red=matte(0xa74131,{side:T.DoubleSide});
  const foliage=new T.MeshBasicMaterial({map:pineMap,alphaTest:.42,side:T.DoubleSide,color:0xcbdfc8});
  const batches=new Map(),dummy=new T.Object3D();
  function add(geo,mat,x,y,z,sx=1,sy=1,sz=1,rot=0){
    dummy.position.set(x,y,z);dummy.scale.set(sx,sy,sz);dummy.rotation.set(0,rot,0);dummy.updateMatrix();
    geo.applyMatrix4(dummy.matrix);const g=geo.index?geo.toNonIndexed():geo;
    if(g!==geo)geo.dispose();if(!batches.has(mat))batches.set(mat,[]);batches.get(mat).push(g);
  }
  function limb(a,b,thick,mat,r2=thick){
    const u=b.clone().sub(a),mid=a.clone().add(b).multiplyScalar(.5);
    const g=new T.CylinderGeometry(r2,thick,u.length(),6);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(v(0,1,0),u.normalize()));
    add(g,mat,mid.x,mid.y,mid.z);
  }
  function tree(x,y,z,h,salt){
    const start=v(x,y,z),bend=v(x+h*.13,y+h*.55,z+.06*h),end=v(x-.06*h,y+h,z+.12*h);
    limb(start,bend,h*.058,bark,h*.044);limb(bend,end,h*.045,bark,h*.014);
    for(let k=0;k<7;k++){
      const a=salt+k*2.39,b=.37+(k/8)*.56,r=(1.08-b)*.71*h;
      const joint=v(x+h*.08,y+b*h,z),tip=v(joint.x+r*Math.cos(a),joint.y+h*.12,joint.z+r*Math.sin(a));
      limb(joint,tip,h*.025,bark,h*.009);
      add(new T.IcosahedronGeometry(1,1),k%2?pine:needles,tip.x,tip.y,tip.z,r*.73+.10,h*.043,r*.63+.11,a);
      for(let n=0;n<3;n++){
        const tw=a+n*2.17,rad=r*.29;
        add(new T.PlaneGeometry(1,1),foliage,tip.x+Math.cos(tw)*rad,tip.y+h*.022,tip.z+Math.sin(tw)*rad,r*2.1+.42,r*.78+.22,1,tw);
      }
    }
  }
  const ground=new T.PlaneGeometry(116,116,128,128);ground.rotateX(-Math.PI/2);
  const pos=ground.attributes.position,uv=ground.attributes.uv,colors=[];
  for(let i=0;i<pos.count;i++){const x=pos.getX(i),z=pos.getZ(i),y=bed(x,z);pos.setY(i,y);uv.setXY(i,x*.32,z*.32);
    const c=new T.Color(y<.04?0x687f75:0xa2b59b).multiplyScalar(.92+.08*Math.sin(x*1.8+z));colors.push(c.r,c.g,c.b);}
  ground.setAttribute('color',new T.Float32BufferAttribute(colors,3));ground.computeVertexNormals();
  const bottom=new T.Mesh(ground,bedMat);bottom.receiveShadow=true;scene.add(bottom);
  const ringFactors=[1.14,1.02,.96,.89,.84];
  function pillar(c){
    const n=27,positions=[],colors=[],uv=[],indices=[];
    const y0=bed(c.x,c.z)-.15;
    for(let j=0;j<5;j++){
      for(let i=0;i<=n;i++){
        const a=i*TAU/n,w=cragRadius(c,a)*ringFactors[j]*(1+.035*Math.sin(a*4+j));
        const h=[0,.23,.52,.86,1][j],y=y0+(c.h+.15)*h;
        positions.push(c.x+w*Math.cos(a),y,c.z+w*Math.sin(a));uv.push(i/n*2,h);
        const tone=new T.Color([0x9eb6b7,0xc0cec8,0xd8dbcb,0xfff3ce,0xa2bf88][j]).multiplyScalar(.87+.12*Math.sin(4*a+c.x)+.09*Math.sin(9*a));colors.push(tone.r,tone.g,tone.b);
        if(i<n&&j<4){const k=j*(n+1)+i;indices.push(k,k+n+1,k+1,k+1,k+n+1,k+n+2);}
      }
    }
    positions.push(c.x,top(c)+.015,c.z);uv.push(.5,.5);const col=new T.Color(0x86a077);colors.push(col.r,col.g,col.b);
    for(let i=0;i<n;i++)indices.push(4*(n+1)+i,5*(n+1),4*(n+1)+i+1);
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(positions,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setIndex(indices);g.computeVertexNormals();add(g,cragMat,0,0,0);
    tree(c.x+.25*c.r,top(c),c.z-.22*c.r,Math.min(4,c.r*.94),c.z);
    if(c.r>2.7)tree(c.x-.44*c.r,top(c),c.z+.18*c.r,c.r*.66,c.x);
  }
  for(const c of CRAGS)pillar(c);
  for(let i=0;i<14;i++){const a=i*TAU/14+.21,r=39+4*Math.sin(i*8.3);pillar({x:r*Math.cos(a),z:r*Math.sin(a),r:3+1.6*Math.sin(i*8.2)**2,h:4.2+8.5*Math.sin(2+i*9.2)**2});}
  for(let i=0;i<58;i++){
    const z=(i*7.39)%60-30,bank=(i%2?1:-1)*(3.7+3.5*Math.sin(i*2.37)**2),x=riverX(z)+bank,r=.18+.42*Math.sin(i*4.31)**2;
    const g=new T.IcosahedronGeometry(1,0);add(g,iron,x,bed(x,z)+.03,z,r*1.6,r*.6,r,.31*i);
  }
  // A narrow rope bridge spans two unequal summits. Sagging ropes and
  // individual planks make the height difference legible in near fly-bys.
  const a=CRAGS[0],b=CRAGS[1];
  function bridge(t,side=0){return v(a.x+(b.x-a.x)*t,top(a)+(top(b)-top(a))*t-1.55*Math.sin(t*Math.PI),a.z+(b.z-a.z)*t+side);}
  const planks=matte(0xb68a57);
  for(let i=0;i<44;i++){
    const t=i/43,p=bridge(t);add(new T.BoxGeometry(.28,.095,1.15),planks,p.x,p.y+.05,p.z,1,1,1,.18+.035*Math.sin(i*8));
    if(i%4===0||i===43)for(const side of [-.54,.54]){const base=bridge(t,side);limb(base,base.clone().add(v(0,.7,0)),.026,iron);}
    if(i<43)for(const side of [-.56,.56]){const p=bridge(t,side),q=bridge((i+1)/43,side);p.y+=.73;q.y+=.73;limb(p,q,.031,iron);}
    if(i%7===1){const base=bridge(t,.59);add(new T.PlaneGeometry(.18,.56),red,base.x,base.y+.41,base.z,1,1,1,.18);}
  }
  for(const [mat,list] of batches){
    const merged=T.mergeGeometries(list),mesh=new T.Mesh(merged,mat);
    mesh.castShadow=true;mesh.receiveShadow=true;scene.add(mesh);for(const g of list)g.dispose();
  }
  const water=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{time:{value:0}},vertexShader:
    'varying vec3 world; void main(){vec4 p=modelMatrix*vec4(position,1.);world=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
    fragmentShader:`varying vec3 world;uniform float time;void main(){
      vec2 p=world.xz;float wave=sin(p.y*4.3+sin(p.x*3.5)+time*1.6)*.55+sin(p.y*6.6-p.x*.95+time*1.3)*.45;
      float ripple=smoothstep(.65,1.,wave)*(.35+.4*sin(p.x*1.6+p.y*.42)*sin(p.x*1.6+p.y*.42));
      vec3 col=mix(vec3(.048,.36,.355),vec3(.49,.83,.76),ripple);
      gl_FragColor=vec4(col,.81); #include <colorspace_fragment>
    }`.replace('; #include',';\n#include')});
  const river=new T.Mesh(new T.PlaneGeometry(115,115),water);river.rotation.x=-Math.PI/2;river.position.y=-.16;scene.add(river);
  const streams=[];
  for(const c of [CRAGS[0],CRAGS[1],CRAGS[4],CRAGS[6]]){
    const dx=-c.x||1,dz=-c.z,len=Math.hypot(dx,dz),angle=Math.atan2(dz,dx),r=cragRadius(c,angle)*.97;
    const waterfall=new T.ShaderMaterial({side:T.DoubleSide,transparent:true,depthWrite:false,uniforms:{time:{value:0}},vertexShader:'varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:`varying vec2 st;uniform float time;void main(){float x=st.x+.05*sin(st.y*7.+time*1.2)+.025*sin(st.y*18.-time*2.);float w=.5+.5*sin(x*27.+sin(st.y*8.+time*3.)*1.7);float fine=.5+.5*sin(x*81.+st.y*14.+time*7.);float edge=smoothstep(.04,.23,x)*(1.-smoothstep(.77,.98,x));float alpha=edge*(.30+.34*w+.15*fine)*smoothstep(0.,.09,st.y);gl_FragColor=vec4(.55+.40*w,.83+.14*w,.84+.14*w,alpha);}`});
    const h=top(c)-.05,geo=new T.PlaneGeometry(c.r*.51,h,4,12);
    const mesh=new T.Mesh(geo,waterfall);mesh.position.set(c.x+r*dx/len,h*.5,c.z+r*dz/len);mesh.rotation.y=Math.atan2(dx,dz);scene.add(mesh);streams.push(waterfall);
  }
  return time=>{water.uniforms.time.value=time;for(const s of streams)s.uniforms.time.value=time;};
}

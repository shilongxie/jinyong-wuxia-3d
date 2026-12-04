// Shared by the visible river bed, the summit meshes and flight collisions.
export const CRAGS=[
  {x:-6.7,z:-7.2,r:2.5,h:5.3}, {x:7.6,z:-9.8,r:3.1,h:8.2},
  {x:-12.8,z:5.5,r:3.2,h:9.3}, {x:14,z:4.6,r:3.6,h:10.1},
  {x:1.5,z:15.9,r:3,h:6.4}, {x:-17.7,z:-15.8,r:3.4,h:11},
  {x:18.6,z:-19,r:4.6,h:14.2}, {x:-23,z:19,r:4.5,h:11.8}, {x:25,z:21,r:4,h:13.4}
];
export const riverX=z=>1.8*Math.sin(z*.13)-.9*Math.cos(z*.26);
export function bed(x,z){
  const bank=Math.min(1,Math.max(0,(Math.abs(x-riverX(z))-2.7)/4.5));
  return -.52+bank*(1.35+.55*Math.sin(x*.41+z*.25)+.35*Math.cos(z*.44))+.06*Math.sin(z*.84+x*.24);
}
export function cragRadius(c,angle){
  return c.r*(1+.10*Math.sin(angle*3+c.x)+.065*Math.sin(angle*5+c.z));
}
export function top(c){return bed(c.x,c.z)+c.h;}
export function surface(x,z){
  return Math.max(-.27,bed(x,z));
}
export function support(x,z){
  let ground=surface(x,z);
  for(const c of CRAGS){const dx=x-c.x,dz=z-c.z;
    if(Math.hypot(dx,dz)<cragRadius(c,Math.atan2(dz,dx))*.84)ground=Math.max(ground,top(c));
  }
  return ground;
}
export function resolveTerrain(f,prevX,prevZ,grounded){
  for(const c of CRAGS){
    const dx=f.x-c.x,dz=f.z-c.z,dist=Math.hypot(dx,dz);
    if(dist>c.r*1.5 || f.y>=top(c)-.06)continue;
    const a=Math.atan2(dz,dx),radius=cragRadius(c,a)*(.87+.16*Math.max(0,1-(f.y-bed(c.x,c.z))/c.h))+.24;
    if(dist<radius){
      if(Math.hypot(prevX-c.x,prevZ-c.z)<cragRadius(c,a)*.84 && grounded){f.y=top(c);continue;}
      f.x=c.x+Math.cos(a)*radius;f.z=c.z+Math.sin(a)*radius;
    }
  }
  f.y=grounded?support(f.x,f.z):Math.max(support(f.x,f.z),f.y);
}

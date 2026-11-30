/* Analytic GPU weather: immutable instance data, one time uniform per frame. */
(function(){
class Weather {
 constructor(type){
  this.time=0;const snow=type==='snow',n=WX.LOW?150:300,colors={snow:0xe5efff,leaves:0x9cba61,dust:0xe4d3af,embers:0xff9b48,petals:0xffbbd1};
  const positions=new Float32Array(n*3),seed=new Float32Array(n);
  for(let i=0;i<n;i++){positions[i*3]=(Math.random()-.5)*48;positions[i*3+1]=Math.random()*12;positions[i*3+2]=(Math.random()-.5)*48;seed[i]=Math.random();}
  const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.BufferAttribute(positions,3));geometry.setAttribute('seed',new THREE.BufferAttribute(seed,1));
  const material=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{time:{value:0},color:{value:new THREE.Color(colors[type]||colors.dust)},size:{value:snow?3:5},fall:{value:type==='embers'?-.45:type==='dust'?.07:snow?.65:.4}},
   vertexShader:`attribute float seed;uniform float time,size,fall;varying float vSeed;void main(){vSeed=seed;vec3 p=position;p.y=mod(p.y-time*fall*(.6+seed),12.);p.x+=sin(time*.7+seed*60.)*.9;p.z+=cos(time*.5+seed*50.)*.7;vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;gl_PointSize=clamp(size*18./max(1.,-mv.z),1.,10.);}`,
   fragmentShader:`uniform vec3 color;varying float vSeed;void main(){vec2 uv=gl_PointCoord-.5;float d=length(uv*vec2(1.,${snow?'1.':'2.'}));float a=1.-smoothstep(.18,.5,d);if(a<.02)discard;gl_FragColor=vec4(color,a*.7);#include <tonemapping_fragment>\n#include <colorspace_fragment>}`.replace(';#include',';\n#include')});
  this.points=new THREE.Points(geometry,material);this.points.frustumCulled=false;
 }
 update(dt){this.time+=dt;this.points.material.uniforms.time.value=this.time;}
}
WX.StageWeather=Weather;
})();

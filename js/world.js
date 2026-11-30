/* Lighting and restrained HDR postprocessing. Photographic arenas live in stage/. */
(function(){
const V=WX.V,W=V.world={};
V.buildWorld=scene=>{
 const hemi=new THREE.HemisphereLight('#cad7e4','#6b6254',.6),sun=new THREE.DirectionalLight('#fff1db',1.7),fill=new THREE.DirectionalLight('#e6edf5',.3);sun.castShadow=true;scene.add(hemi,sun,sun.target,fill,fill.target);W.sun=sun;W.fill=fill;return {hemi,sun,fill};
};
V.tickWorld=()=>{};
/* ---------- 后期：HDR → Bloom → 调色 → FXAA ---------- */
const GradeShader = { uniforms: { tDiffuse: { value: null }, exposure: { value: 0.9 }, sat: { value: 1.12 }, vig: { value: 0.9 }, flash: { value: 0 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float exposure, sat, vig, flash; varying vec2 vUv;
    vec3 aces(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
    vec3 toSRGB(vec3 c){ return mix(c*12.92, 1.055*pow(c,vec3(1./2.4))-.055, step(.0031308,c)); }
    void main(){ vec3 c = texture2D(tDiffuse, vUv).rgb * exposure; c = aces(c);
      float l = dot(c, vec3(.2126,.7152,.0722)); c = mix(vec3(l), c, sat);
      c = mix(c * vec3(.92,.98,1.06), c * vec3(1.06,1.0,.9), smoothstep(.05,.6,l));   // 暗部偏冷、亮部偏暖
      c = toSRGB(c); c = (c - .5) * 1.06 + .5;
      float d = length((vUv - .5) * vec2(1.2, 1.)); c *= mix(1., smoothstep(.95, .3, d), vig);
      c = mix(c, vec3(1.), flash); gl_FragColor = vec4(c, 1.); }` };
V.makePost = (R, scene, camera, low) => {
  const P = {}; R.toneMapping = THREE.NoToneMapping; // 调色在后期里做
  const rt = new THREE.WebGLRenderTarget(2, 2, { type: THREE.HalfFloatType });
  P.composer = new THREE.EffectComposer(R, rt);
  P.composer.addPass(new THREE.RenderPass(scene, camera));
  P.refraction = new THREE.ShaderPass(WX.FX2.shader); P.refraction.enabled = false; P.composer.addPass(P.refraction);
  P.bloom = new THREE.UnrealBloomPass(new THREE.Vector2(512, 256), 0.35, 0.4, 1.0); P.composer.addPass(P.bloom);
  P.grade = new THREE.ShaderPass(GradeShader); P.composer.addPass(P.grade);
  if (!low && THREE.FXAAShader) { P.fxaa = new THREE.ShaderPass(THREE.FXAAShader); P.composer.addPass(P.fxaa); }
  P.setSize = (w, h, dpr) => { P.composer.setPixelRatio(dpr); P.composer.setSize(w, h); P.bloom.resolution.set(w / 2, h / 2); if (P.fxaa) P.fxaa.material.uniforms.resolution.value.set(1 / (w * dpr), 1 / (h * dpr)); };
  return P;
};
})();

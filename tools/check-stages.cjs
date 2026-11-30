// Production scene manager against actual Three geometry/HDR parsing, fake GPU only.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
let openImages=0,liveEnvs=0,fetches=0;
const c=vm.createContext({console,Blob,AbortController,setTimeout,clearTimeout,fetch:async url=>{fetches++;const b=fs.readFileSync(url);return {ok:true,arrayBuffer:async()=>b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength)};},createImageBitmap:async()=>{openImages++;let closed=false;return {width:4096,height:2048,close(){assert(!closed,'bitmap closed twice');closed=true;openImages--;}};}});c.window=c;
for(const f of ['lib/three-r161.bundle.js','js/core.js','js/stage/stages.js','js/stage/particles.js','js/stage/props.js','js/stage/StageManager.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c);
const T=c.THREE,W=c.WX;W.LOW=false;T.PMREMGenerator=class{compileEquirectangularShader(){}fromEquirectangular(){liveEnvs++;return {texture:new T.Texture(),dispose(){liveEnvs--;}};}dispose(){}};
const scene=new T.Scene(),legacy=new T.Group(),marker=new T.Mesh(new T.BoxGeometry(),new T.MeshBasicMaterial());legacy.add(marker);scene.add(legacy);
const lights={sun:new T.DirectionalLight(),hemi:new T.HemisphereLight(),fill:new T.DirectionalLight()};Object.values(lights).forEach(l=>scene.add(l));
const manager=new W.StageManager({capabilities:{getMaxAnisotropy:()=>4}},scene,{setDirection(){}},lights,legacy);
let errors=0;W.EV.on('stageError',()=>errors++);
function triangles(group){let n=0;group.traverse(o=>{if(o.geometry)n+=(o.geometry.index?o.geometry.index.count:o.geometry.attributes.position.count)/3*(o.isInstancedMesh?o.count:1);});return n;}
(async()=>{
 for(const id of ['huashan','bamboo','shaolin','xiangyang','heimuya','taohua']){const files=fs.readdirSync('assets/stages/'+id).filter(f=>/\.(jpg|webp|hdr)$/.test(f));const bytes=files.reduce((n,f)=>n+fs.statSync('assets/stages/'+id+'/'+f).size,0);assert(bytes<=4e6,id+' exceeds 4MB');console.log(id+' '+(bytes/1e6).toFixed(2)+' MB');}
 for(let i=0;i<24;i++){const id=['huashan','bamboo','shaolin','xiangyang','heimuya','taohua'][i%6];await manager.load(id);assert.equal(manager.current.id,id);assert.equal(liveEnvs,1);assert.equal(openImages,manager.def(id).mode==='pbr'?4:2);assert(!legacy.visible);assert(triangles(manager.group)<100000);manager.update(1/60);assert(manager.weather.time>0);assert.equal(scene.children.length,5);}
 assert.equal(fetches,26,'compressed-byte cache should avoid repeat downloads');
 const a=manager.load('huashan'),b=manager.load('bamboo');await Promise.all([a,b]);assert.equal(manager.current.id,'bamboo');assert.equal(liveEnvs,1);
 await manager.load('legacy');assert(legacy.visible);assert.equal(liveEnvs,0);assert.equal(openImages,0);assert.equal(marker.geometry.attributes.position.count,24,'original scene remains intact');
 // Failed network must preserve the currently playable arena, then permit retry.
 manager.cache.clear();const fetch=c.fetch;c.fetch=async()=>({ok:false,status:503});assert.equal(await manager.load('huashan'),null);assert.equal(manager.current.id,'legacy');assert.equal(errors,1);c.fetch=fetch;await manager.load('huashan');assert.equal(manager.current.id,'huashan');
 W.LOW=true;const weather=new W.StageWeather('leaves');assert.equal(weather.points.geometry.attributes.position.count,150);weather.points.geometry.dispose();weather.points.material.dispose();
 manager.dispose();assert.equal(liveEnvs,0);assert.equal(openImages,0);assert.equal(scene.environment,null);assert.equal(scene.background,null);
 console.log('PASS: 24 arena swaps, bounded bitmap/environment ownership, cached bytes, latest-request race, legacy preservation, failure/retry, low-tier weather and disposal');
})().catch(e=>{console.error(e);process.exitCode=1;});

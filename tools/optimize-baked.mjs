/* Run after build_shared_animations.py. Raw bakes remain gitignored. */
import fs from 'node:fs';
import {NodeIO} from '@gltf-transform/core';
import {ALL_EXTENSIONS} from '@gltf-transform/extensions';
import {dedup,weld,simplify,textureCompress,prune,meshopt} from '@gltf-transform/functions';
import {MeshoptSimplifier,MeshoptEncoder,MeshoptDecoder} from 'meshoptimizer';
import sharp from 'sharp';
await Promise.all([MeshoptSimplifier.ready,MeshoptEncoder.ready,MeshoptDecoder.ready]);
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.encoder':MeshoptEncoder,'meshopt.decoder':MeshoptDecoder});
const list=JSON.parse(fs.readFileSync('tools/animation-models.json'));
const triangles=d=>d.getRoot().listMeshes().reduce((n,m)=>n+m.listPrimitives().reduce((n,p)=>n+(p.getIndices()?.getCount()||p.getAttribute('POSITION').getCount())/3,0),0);
const only=process.argv.find(a=>a.startsWith('--model='))?.slice(8);
fs.mkdirSync('assets/models/game/v3',{recursive:true});const report=only?JSON.parse(fs.readFileSync('assets/anim/baked-models.json')).filter(m=>m.id!==only):[];
for(const m of (process.argv.includes('--libraries-only')?[]:list.filter(m=>!only||m.id===only))){
 const raw='assets/models/source/v3-baked/'+m.id+'.glb',d=await io.read(raw),before=triangles(d);
 await d.transform(dedup(),weld());
 if(before>80000)await d.transform(simplify({simplifier:MeshoptSimplifier,ratio:79000/before,error:.001}));
 await d.transform(prune(),textureCompress({encoder:sharp,targetFormat:'webp',resize:[2048,2048]}),meshopt({encoder:MeshoptEncoder,level:'medium'}));
 const file='assets/models/game/v3/'+m.id+'.glb';await io.write(file,d);
 report.push({id:m.id,file,source:fs.statSync(raw).size,bytes:fs.statSync(file).size,animations:d.getRoot().listAnimations().map(a=>a.getName()),triangles:triangles(d)});
 console.log(m.id,report.at(-1).bytes,'bytes',report.at(-1).animations.length,'clips');
}
if(report.length)fs.writeFileSync('assets/anim/baked-models.json',JSON.stringify(report,null,2));
for(const kind of ['unarmed','sword']){
 const d=await io.read('assets/models/source/mixamo/shared_all.glb');
 for(const a of d.getRoot().listAnimations()){const n=a.getName(),weapon=/slash|swordIdle|ult_pose_golden/.test(n),unarmedOnly=/^(jab|hook|finisher_kick|palm)$/.test(n);if(kind==='unarmed'?weapon:unarmedOnly)a.dispose();}
 await d.transform(prune(),meshopt({encoder:MeshoptEncoder,level:'medium'}));
 await io.write('assets/anim/shared_'+kind+'.glb',d);console.log('shared_'+kind,d.getRoot().listAnimations().map(a=>a.getName()).join(','));
}

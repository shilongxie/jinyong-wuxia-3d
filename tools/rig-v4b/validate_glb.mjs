import {NodeIO} from '@gltf-transform/core';
import {ALL_EXTENSIONS} from '@gltf-transform/extensions';
import {MeshoptDecoder} from 'meshoptimizer';
import fs from 'node:fs/promises';import sharp from 'sharp';import assert from 'node:assert/strict';
const file=process.argv[2];await MeshoptDecoder.ready;
const bytes=await fs.readFile(file),gltf=JSON.parse(bytes.subarray(20,20+bytes.readUInt32LE(12)).toString());
assert(!gltf.extensionsUsed?.includes('KHR_mesh_quantization'));assert(bytes.length<=8*1024*1024);
const doc=await new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.decoder':MeshoptDecoder}).read(file);
const root=doc.getRoot(),jointNames=new Set(root.listSkins().flatMap(s=>s.listJoints().map(j=>j.getName())));let triangles=0,vertices=0,maxError=0,maxInfluences=0;
for(const mesh of root.listMeshes())for(const p of mesh.listPrimitives()){
const positions=p.getAttribute('POSITION');assert(positions.getArray() instanceof Float32Array);vertices+=positions.getCount();triangles+=(p.getIndices()?.getCount()||positions.getCount())/3;
const w=p.getAttribute('WEIGHTS_0'),j=p.getAttribute('JOINTS_0');assert(w&&j);const arr=w.getArray();
for(let i=0;i<arr.length;i+=4){const row=arr.subarray(i,i+4),sum=row.reduce((a,b)=>a+b,0);maxError=Math.max(maxError,Math.abs(sum-1));maxInfluences=Math.max(maxInfluences,[...row].filter(v=>v>1e-7).length);}
assert(!p.getAttribute('WEIGHTS_1'),'More than four bone weights exported');
}
assert(triangles>=25000&&triangles<=40000);assert.equal(jointNames.size,88);assert(maxError<1e-5);
const textures=[];for(const t of root.listTextures()){assert.equal(t.getMimeType(),'image/webp');const m=await sharp(t.getImage()).metadata();assert(m.width<=2048&&m.height<=2048);textures.push({name:t.getName(),width:m.width,height:m.height,bytes:t.getImage().length});}
const names=root.listAnimations().map(a=>a.getName());assert.equal(new Set(names).size,names.length);assert(names.includes('idle_fight')&&names.includes('jab')&&names.includes('hook')&&names.includes('jump'));
const result={passed:true,file,bytes:bytes.length,triangles,vertices,joints:jointNames.size,secondaryBones:[...jointNames].filter(n=>/^(cloth_|sleeve_|hair_)/.test(n)).length,maxInfluences,maxNormalizationError:maxError,quantization:false,floatPositions:true,animations:names,textures};
await fs.writeFile('qa/rig/v4b/qiaofeng/glb-validation.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));

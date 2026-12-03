/* Lossless meshopt floats: no KHR_mesh_quantization, including skinned positions. */
import {NodeIO} from '@gltf-transform/core';
import {ALL_EXTENSIONS,EXTMeshoptCompression} from '@gltf-transform/extensions';
import {textureCompress,reorder,prune,dedup} from '@gltf-transform/functions';
import {MeshoptEncoder,MeshoptDecoder} from 'meshoptimizer';
import sharp from 'sharp';
import fs from 'node:fs/promises';
const [input,output]=process.argv.slice(2);
if(!input||!output)throw Error('Usage: node optimize.mjs input.glb output.glb');
await Promise.all([MeshoptEncoder.ready,MeshoptDecoder.ready]);
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.encoder':MeshoptEncoder,'meshopt.decoder':MeshoptDecoder});
const doc=await io.read(input);
if(doc.getRoot().listExtensionsUsed().some(e=>e.extensionName==='KHR_mesh_quantization'))throw Error('Input was quantized; re-export float vertex positions');
await doc.transform(dedup(),prune(),reorder({encoder:MeshoptEncoder,target:'size'}),textureCompress({encoder:sharp,targetFormat:'webp',resize:[2048,2048]}));
// QUANTIZE here means the meshopt extension uses no decoder filter. No
// glTF-Transform quantize()/meshopt() transform is run, and FLOAT arrays stay FLOAT.
doc.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({method:EXTMeshoptCompression.EncoderMethod.QUANTIZE});
await io.write(output,doc);
const data=await fs.readFile(output),json=JSON.parse(data.subarray(20,20+data.readUInt32LE(12)).toString());
if(json.extensionsUsed?.includes('KHR_mesh_quantization'))throw Error('Forbidden KHR_mesh_quantization');
for(const mesh of json.meshes||[])for(const p of mesh.primitives)if(json.accessors[p.attributes.POSITION].componentType!==5126)throw Error('Skinned positions must be float32');
const result={input,output,bytes:data.length,positionComponentType:'FLOAT',quantization:false,extensions:json.extensionsUsed,animations:doc.getRoot().listAnimations().map(a=>a.getName()),triangles:doc.getRoot().listMeshes().reduce((n,m)=>n+m.listPrimitives().reduce((s,p)=>s+(p.getIndices()?.getCount()||p.getAttribute('POSITION').getCount())/3,0),0)};
console.log(JSON.stringify(result));
if(data.length>8*1024*1024)throw Error('Character exceeds 8 MiB');
await fs.writeFile(output.replace(/\.glb$/,'.build.json'),JSON.stringify(result,null,2)+'\n');

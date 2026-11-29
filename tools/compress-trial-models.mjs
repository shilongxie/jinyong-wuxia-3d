import {NodeIO} from '@gltf-transform/core';
import {ALL_EXTENSIONS,EXTMeshoptCompression} from '@gltf-transform/extensions';
import {dedup,weld,prune,reorder,textureCompress} from '@gltf-transform/functions';
import {MeshoptEncoder,MeshoptDecoder} from 'meshoptimizer';
import sharp from 'sharp';
import {fileURLToPath} from 'node:url';
await MeshoptEncoder.ready;
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.encoder':MeshoptEncoder,'meshopt.decoder':MeshoptDecoder});
// Requires @gltf-transform/core, extensions, functions, meshoptimizer and sharp.
// Preserve float positions: older Three.js skinning misreads quantization transforms.
const dir=fileURLToPath(new URL('../assets/models/',import.meta.url));
for(const id of ['hooded_knight','golden_warrior']){
 const d=await io.read(dir+'source/'+id+'_rig.glb');
 await d.transform(dedup(),weld(),prune(),textureCompress({encoder:sharp,targetFormat:'webp',resize:[2048,2048]}),reorder({encoder:MeshoptEncoder,target:'size'}));
 d.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({method:EXTMeshoptCompression.EncoderMethod.QUANTIZE});
 await io.write(dir+'game/'+id+'.glb',d);console.log(id,'saved');
}

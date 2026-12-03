/* Lower texture decode cost BEFORE Blender imports a multi-million-poly GLB.
 * Original geometry BIN bytes are retained byte-for-byte; only embedded image
 * references point at appended, resized images. Source file is never modified. */
const fs=require('node:fs/promises'),path=require('node:path'),crypto=require('node:crypto'),sharp=require('sharp');
sharp.concurrency(1);sharp.cache({memory:32,files:4,items:16});
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
function readGlb(b){
 if(b.readUInt32LE(0)!==0x46546c67||b.readUInt32LE(4)!==2)throw Error('Expected glTF2 GLB');
 let doc,bin;for(let o=12;o<b.length;){const n=b.readUInt32LE(o),type=b.readUInt32LE(o+4),data=b.subarray(o+8,o+8+n);if(type===0x4e4f534a)doc=JSON.parse(data.toString());else if(type===0x004e4942)bin=data;o+=8+n;}
 if(!doc||!bin||doc.buffers.length!==1)throw Error('Expected one embedded geometry buffer');return{doc,bin};
}
function glb(doc,bin){const json=Buffer.from(JSON.stringify(doc)),jpad=Buffer.alloc((4-json.length%4)%4,32),bpad=Buffer.alloc((4-bin.length%4)%4),head=Buffer.alloc(12),jhead=Buffer.alloc(8),bhead=Buffer.alloc(8);head.writeUInt32LE(0x46546c67);head.writeUInt32LE(2,4);head.writeUInt32LE(12+8+json.length+jpad.length+8+bin.length+bpad.length,8);jhead.writeUInt32LE(json.length+jpad.length);jhead.writeUInt32LE(0x4e4f534a,4);bhead.writeUInt32LE(bin.length+bpad.length);bhead.writeUInt32LE(0x004e4942,4);return Buffer.concat([head,jhead,json,jpad,bhead,bin,bpad]);}
(async()=>{
 const[input,output,limitArg]=process.argv.slice(2),limit=Number(limitArg||2048);if(!input||!output||path.resolve(input)===path.resolve(output))throw Error('input output [2048], output must differ');
 const original=await fs.readFile(input),sourceHash=sha(original),{doc,bin}=readGlb(original),pieces=[bin],images=[];let length=bin.length;
 for(let i=0;i<(doc.images||[]).length;i++){
  const image=doc.images[i];if(image.bufferView==null||image.uri)throw Error('Only embedded GLB images supported');const view=doc.bufferViews[image.bufferView],bytes=bin.subarray(view.byteOffset||0,(view.byteOffset||0)+view.byteLength),before=await sharp(bytes).metadata();
  const row={index:i,name:image.name||null,before:[before.width,before.height],sourceBytes:bytes.length};
  if(Math.max(before.width,before.height)>limit){let resize=sharp(bytes).resize({width:limit,height:limit,fit:'inside',withoutEnlargement:true});
   if(image.mimeType==='image/jpeg')resize=resize.jpeg({quality:94});else if(image.mimeType==='image/webp')resize=resize.webp({lossless:true,effort:4});else if(image.mimeType==='image/png')resize=resize.png({compressionLevel:9});else throw Error('Unsupported image mime '+image.mimeType);
   const resized=await resize.toBuffer(),after=await sharp(resized).metadata(),pad=Buffer.alloc((4-resized.length%4)%4);doc.bufferViews.push({buffer:0,byteOffset:length,byteLength:resized.length});image.bufferView=doc.bufferViews.length-1;pieces.push(resized,pad);length+=resized.length+pad.length;row.after=[after.width,after.height];row.outputBytes=resized.length;
  }else{row.after=row.before;row.outputBytes=bytes.length;}
  images.push(row);console.log('TOON_TEXTURE',JSON.stringify(row));
 }
 doc.buffers[0].byteLength=length;const nextBin=Buffer.concat(pieces);if(!nextBin.subarray(0,bin.length).equals(bin))throw Error('Original BIN changed');const result=glb(doc,nextBin);await fs.mkdir(path.dirname(output),{recursive:true});await fs.writeFile(output,result);
 const report={source:input,output,sourceSHA256:sourceHash,sourceUnchanged:sha(await fs.readFile(input))===sourceHash,originalBinUnchanged:true,geometryBytesRewritten:false,bytes:result.length,images};await fs.writeFile(output.replace(/\.glb$/i,'')+'.textures.json',JSON.stringify(report,null,2)+'\n');console.log('TOON_TEXTURE_STAGE',JSON.stringify({sourceUnchanged:report.sourceUnchanged,images:images.length,bytes:result.length}));
})().catch(e=>{console.error(e);process.exit(1);});

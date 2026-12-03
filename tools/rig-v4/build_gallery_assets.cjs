/* Processed, explicitly unrigged model gallery assets; never publishes source files.
 * node tools/rig-v4/build_gallery_assets.cjs [--skip-export]
 */
const fs=require('node:fs/promises');const path=require('node:path');const {spawnSync}=require('node:child_process');const crypto=require('node:crypto');const sharp=require('sharp');
const ROOT=path.resolve(__dirname,'../..'),PRIVATE=path.join(ROOT,'assets/models/source/v4'),OUT=path.join(ROOT,'assets/models/previews');
const ids=['duanyu','duanyanqing','liqiushui','daiqisi','jinlun','golden_warrior','hooded_knight'];
function run(bin,args){const r=spawnSync(bin,args,{cwd:ROOT,encoding:'utf8',maxBuffer:8*1024*1024});if(r.status!==0||/Traceback|AssertionError/.test(r.stdout+r.stderr))throw Error((r.stdout+r.stderr).slice(-6000));return r.stdout;}
async function inspect(io,file,id,kind){
 const data=await fs.readFile(file),doc=await io.readBinary(data),root=doc.getRoot();
 if(root.listSkins().length||root.listAnimations().length)throw Error(id+': gallery asset must be static/unrigged');
 let triangles=0;const lo=[Infinity,Infinity,Infinity],hi=[-Infinity,-Infinity,-Infinity];
 for(const node of root.listNodes()){
  const mesh=node.getMesh();if(!mesh)continue;const m=node.getWorldMatrix();
  for(const primitive of mesh.listPrimitives()){
   if(primitive.getMode()!==4)throw Error(id+': unsupported primitive mode');
   const p=primitive.getAttribute('POSITION'),ix=primitive.getIndices();if(!p)throw Error(id+': missing positions');
   triangles+=(ix?ix.getCount():p.getCount())/3;
   const used=ix?new Set(ix.getArray()):Array.from({length:p.getCount()},(_,i)=>i);const xyz=[];
   for(const index of used){p.getElement(index,xyz);const [x,y,z]=xyz;const pt=[m[0]*x+m[4]*y+m[8]*z+m[12],m[1]*x+m[5]*y+m[9]*z+m[13],m[2]*x+m[6]*y+m[10]*z+m[14]];for(let k=0;k<3;k++){if(!Number.isFinite(pt[k]))throw Error(id+': nonfinite position');lo[k]=Math.min(lo[k],pt[k]);hi[k]=Math.max(hi[k],pt[k]);}}
  }
 }
 const textures=[];for(const tex of root.listTextures()){const image=tex.getImage();if(!image)continue;const md=await sharp(image).metadata();if(md.width>2048||md.height>2048)throw Error(id+': texture over2K');textures.push({mime:tex.getMimeType(),width:md.width,height:md.height});}
 if(data.length>8*1024*1024||triangles>80000||!triangles)throw Error(id+': asset budget exceeded');
 const size=hi.map((v,i)=>v-lo[i]);if(kind==='body'&&Math.abs(size[1]-1.75)>.01)throw Error(id+': height differs from1.75m: '+size[1]);
 return {id,kind,file:path.relative(ROOT,file).split(path.sep).join('/'),bytes:data.length,sha256:crypto.createHash('sha256').update(data).digest('hex'),triangles,height:size[1],bounds:{min:lo,max:hi,size},textures,skins:0,animations:[],status:kind==='body'?'static_unrigged':'standalone_weapon_socket_not_calibrated'};
}
(async()=>{
 await fs.mkdir(OUT,{recursive:true});
 if(!process.argv.includes('--skip-export')){const stdout=run('/Applications/Blender.app/Contents/MacOS/Blender',['-b','--python','tools/rig-v4/export_gallery.py','--',ROOT]);await fs.mkdir(path.join(PRIVATE,'gallery-export'),{recursive:true});await fs.writeFile(path.join(PRIVATE,'gallery-export/export.log'),stdout);}
 const {NodeIO}=await import('@gltf-transform/core'),{ALL_EXTENSIONS}=await import('@gltf-transform/extensions'),{MeshoptDecoder}=await import('meshoptimizer');await MeshoptDecoder.ready;
 const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.decoder':MeshoptDecoder});const assets=[];
 for(const id of ids){const dest=path.join(OUT,id+'.glb');run(process.execPath,['tools/rig-v4/optimize.mjs',path.join(PRIVATE,'gallery-export',id+'.glb'),dest]);assets.push(await inspect(io,dest,id,'body'));console.log(id,assets.at(-1).bytes,assets.at(-1).triangles);}
 for(const id of ['duanyanqing','daiqisi','golden_warrior']){const src=path.join(PRIVATE,'regenerated',id+'_weapon_game.glb'),dest=path.join(OUT,id+'_weapon.glb');await fs.copyFile(src,dest);assets.push(await inspect(io,dest,id+'_weapon','weapon'));console.log(id+'_weapon',assets.at(-1).bytes,assets.at(-1).triangles);}
 await fs.writeFile(path.join(OUT,'build-info.json'),JSON.stringify({version:'20261203-replacements',status:'Gallery-only processed copies. New native skeleton/actions and game integration pending.',assets},null,2)+'\n');
})().catch(e=>{console.error(e);process.exit(1)});

/* Full-frame atlases keep the same ground pivot across every rendered pose. */
const fs=require('node:fs/promises'),path=require('node:path'),sharp=require('sharp');
sharp.concurrency(2);sharp.cache({memory:32});
(async()=>{
 const args=process.argv.slice(2),[input,output,idArg]=args;if(!input||!output)throw Error('node pack_atlas.cjs render-output output-directory [id] [--max-size 2048]');
 const sizeAt=args.indexOf('--max-size'),maxSize=sizeAt>=0?Number(args[sizeAt+1]):2048,pad=2;
 if(!Number.isInteger(maxSize)||maxSize<256||maxSize>4096)throw Error('max-size must be 256..4096');
 const report=JSON.parse(await fs.readFile(path.join(input,'render-manifest.json'),'utf8')),id=idArg||report.id;
 if(id!==report.id)throw Error('Character identity must match rendered source');
 if(!report.technicalTestOnly){const bad=Object.entries(report.clips).filter(([,c])=>c.invalidFrames?.length);if(bad.length)throw Error('Repair clipped/ungrounded rendered frames before packing: '+bad.map(([n,c])=>n+':'+c.invalidFrames.join(',')).join('; '));}
 const folder=path.join(output,id);await fs.mkdir(folder,{recursive:true});
 const w=report.sourceW,h=report.sourceH,cellW=w+pad*2,cellH=h+pad*2;
 if(cellW>maxSize||cellH>maxSize)throw Error('Full frame does not fit atlas limit with 2px gutter');
 const cols=Math.floor(maxSize/cellW),rows=Math.floor(maxSize/cellH),per=cols*rows;
 const entry={name:report.name,height:report.height,spriteHeightPixels:report.camera.spriteHeightPixels,camera:report.camera,alphaMode:'straight',status:report.technicalTestOnly?'technical_test_only':'awaiting_review',technicalTestOnly:!!report.technicalTestOnly,clips:{}};
 for(const[name,clip]of Object.entries(report.clips)){
  const frames=[];
  for(let offset=0,page=0;offset<clip.frames.length;offset+=per,page++){
   const list=clip.frames.slice(offset,offset+per),usedRows=Math.ceil(list.length/cols),usedCols=Math.min(cols,list.length),atlas=path.join(id,name+'-'+page+'.webp');
   await sharp({create:{width:usedCols*cellW,height:usedRows*cellH,channels:4,background:{r:0,g:0,b:0,alpha:0}}}).composite(list.map((f,i)=>({input:path.join(input,f.file),left:i%cols*cellW+pad,top:Math.floor(i/cols)*cellH+pad}))).webp({lossless:true,effort:4}).toFile(path.join(output,atlas));
   for(let i=0;i<list.length;i++)frames.push({atlas:atlas.split(path.sep).join('/'),x:i%cols*cellW+pad,y:Math.floor(i/cols)*cellH+pad,w,h,sourceW:w,sourceH:h,pivot:report.pivot,duration:1/24});
  }
  entry.clips[name]={fps:24,frames,loop:clip.loop,duration:clip.duration,frameCount:frames.length,...(clip.peakFrame!=null?{peakFrame:clip.peakFrame}:{})};
 }
 const manifestPath=path.join(output,'manifest.json');let manifest;
 try{manifest=JSON.parse(await fs.readFile(manifestPath,'utf8'));}catch{manifest={version:'20261203-toon-b1',fps:24,status:report.technicalTestOnly?'technical_test_only':'awaiting_review',characters:{}};}
 if(manifest.status==='technical_test_only')for(const old of Object.values(manifest.characters))if(old.technicalTestOnly===undefined){old.technicalTestOnly=true;old.status='technical_test_only';}
 manifest.characters[id]=entry;manifest.status=Object.values(manifest.characters).some(c=>c.technicalTestOnly)?'technical_test_only':'awaiting_review';
 await fs.writeFile(manifestPath,JSON.stringify(manifest,null,2)+'\n');
 console.log(JSON.stringify({id,clips:Object.keys(entry.clips),frames:Object.values(entry.clips).reduce((n,c)=>n+c.frameCount,0),status:manifest.status}));
})().catch(e=>{console.error(e);process.exit(1);});

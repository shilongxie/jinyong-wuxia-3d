/* Mechanical QA sheets from actual rendered frames; no pose or image synthesis. */
const fs=require('node:fs/promises'),path=require('node:path'),sharp=require('sharp');
(async()=>{
 const [input,output]=process.argv.slice(2);if(!input||!output)throw Error('node contact_sheets.cjs render-output review-output');
 const report=JSON.parse(await fs.readFile(path.join(input,'render-manifest.json'),'utf8'));
 await fs.mkdir(output,{recursive:true});sharp.cache({memory:32});sharp.concurrency(1);
 const cols=4,size=320,labelH=42,summary={id:report.id,status:'awaiting_continuity_review',generatedFromActualFrames:true,poseCertified:false,clips:{}};
 const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
 for(const[name,clip]of Object.entries(report.clips)){
  const n=clip.frames.length,indices=new Set(Array.from({length:Math.min(12,n)},(_,i)=>Math.round(i*(n-1)/Math.max(1,Math.min(12,n)-1))));
  if(clip.peakFrame!=null&&clip.peakFrame<n)indices.add(clip.peakFrame);
  if(name==='light_combo')for(const i of[6,12,18])if(i<n)indices.add(i);
  const selected=[...indices].sort((a,b)=>a-b),rows=Math.ceil(selected.length/cols),layers=[];
  for(let cell=0;cell<selected.length;cell++){
   const index=selected[cell],frame=clip.frames[index],left=cell%cols*size,top=Math.floor(cell/cols)*(size+labelH);
   const png=await sharp(path.join(input,frame.file)).resize(size,size,{fit:'contain',background:{r:0,g:0,b:0,alpha:0}}).png().toBuffer();
   layers.push({input:png,left,top});
   const label=Buffer.from(`<svg width="${size}" height="${labelH}"><rect width="100%" height="100%" fill="#111111"/><text x="8" y="16" fill="#e8d8b8" font-family="sans-serif" font-size="12">${escape(name)} out ${index} / ${(index/24).toFixed(3)}s</text><text x="8" y="33" fill="#eeeeee" font-family="sans-serif" font-size="11">${escape(frame.sourceAction)} source ${Number(frame.sourceFrame).toFixed(2)}</text></svg>`);
   layers.push({input:label,left,top:top+size});
  }
  const sheet=path.join(output,name+'-contact.jpg');
  await sharp({create:{width:cols*size,height:rows*(size+labelH),channels:3,background:'#333332'}}).composite(layers).jpeg({quality:92}).toFile(sheet);
  const endpoints=[0,n-1,...(clip.peakFrame!=null?[clip.peakFrame]:[])];
  for(const index of new Set(endpoints)){const frame=clip.frames[index];await fs.copyFile(path.join(input,frame.file),path.join(output,`${name}-${index===0?'first':index===n-1?'last':'peak'}-${String(index).padStart(4,'0')}.png`));}
  summary.clips[name]={frameCount:n,fps:clip.fps,duration:clip.duration,invalidFrames:clip.invalidFrames,selectedOutputFrames:selected,sheet:path.basename(sheet),firstSourceFrame:clip.frames[0].sourceFrame,lastSourceFrame:clip.frames[n-1].sourceFrame,...(clip.peakFrame!=null?{peakFrame:clip.peakFrame}:{})};
 }
 await fs.writeFile(path.join(output,'continuity-review.json'),JSON.stringify(summary,null,2)+'\n');console.log(JSON.stringify(summary));
})().catch(e=>{console.error(e);process.exit(1);});

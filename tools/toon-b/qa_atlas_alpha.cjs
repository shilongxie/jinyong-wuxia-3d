/* Read actual Blender atlas pixels; never creates or substitutes character frames. */
const fs=require('node:fs/promises'),path=require('node:path'),sharp=require('sharp'),assert=require('node:assert/strict');
const [manifestPath,id='qiaofeng',output='qa/toon-b/'+id+'-candidate']=process.argv.slice(2);
if(!manifestPath)throw Error('node qa_atlas_alpha.cjs manifest.json [character] [qa-output]');
function analyze(data,w,h){
 const mask=new Uint8Array(w*h),queue=new Int32Array(w*h);let count=0,partial=0,bright=0,minX=w,minY=h,maxX=-1,maxY=-1;
 for(let i=0;i<w*h;i++){const p=i*4,a=data[p+3];if(a>0&&a<255)partial++;if(a>=250&&data[p]>=235&&data[p+1]>=235&&data[p+2]>=235)bright++;if(a<32)continue;mask[i]=1;count++;const x=i%w,y=(i/w)|0;minX=Math.min(minX,x);maxX=Math.max(maxX,x);minY=Math.min(minY,y);maxY=Math.max(maxY,y);}
 const components=[];
 for(let i=0;i<w*h;i++){if(mask[i]!==1)continue;let begin=0,end=1,area=0;queue[0]=i;mask[i]=2;while(begin<end){const p=queue[begin++],x=p%w,y=(p/w)|0;area++;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if((!dx&&!dy)||x+dx<0||x+dx>=w||y+dy<0||y+dy>=h)continue;const n=(y+dy)*w+x+dx;if(mask[n]===1){mask[n]=2;queue[end++]=n;}}}components.push(area);}
 components.sort((a,b)=>b-a);return{opaquePixels:count,partialAlphaPixels:partial,brightOpaquePixels:bright,components:components.slice(0,8),largeDetachedComponents:components.slice(1).filter(n=>n>=Math.max(64,count*.01)).length,bounds:{minX,minY,maxX,maxY},borderClear:minX>1&&minY>1&&maxX<w-2&&maxY<h-2};
}
function loopDiff(a,b){let intersection=0,union=0,rgbDiff=0,n=0;for(let i=0;i<a.length;i+=4){const aa=a[i+3]>=32,bb=b[i+3]>=32;if(aa&&bb)intersection++;if(aa||bb){union++;for(let k=0;k<3;k++)rgbDiff+=Math.abs(a[i+k]-b[i+k]);n+=3;}}return{alphaIoU:intersection/Math.max(1,union),meanAbsoluteColorDifference:rgbDiff/Math.max(1,n)};}
(async()=>{const manifest=JSON.parse(await fs.readFile(manifestPath,'utf8')),entry=manifest.characters[id];assert(entry&&!entry.technicalTestOnly&&!/technical/i.test(entry.status||''),'Final candidate is required; technical placeholders rejected');const samples=[],loops={},warnings=[];
 for(const[clip,definition]of Object.entries(entry.clips)){
  const byPage=new Map();definition.frames.forEach((frame,index)=>{const list=byPage.get(frame.atlas)||[];list.push({frame,index});byPage.set(frame.atlas,list);});let first,last;
  for(const[atlas,frames]of byPage){const {data,info}=await sharp(path.join(path.dirname(manifestPath),atlas)).ensureAlpha().raw().toBuffer({resolveWithObject:true});assert(info.width<=2048&&info.height<=2048,'Oversized atlas');
   for(const{frame:f,index}of frames){const rgba=Buffer.alloc(f.w*f.h*4);for(let y=0;y<f.h;y++)data.copy(rgba,y*f.w*4,((f.y+y)*info.width+f.x)*4,((f.y+y)*info.width+f.x+f.w)*4);const metrics=analyze(rgba,f.w,f.h);assert(metrics.opaquePixels>0,'Empty rendered frame');samples.push({clip,index,...metrics});if(index===0)first=rgba;if(index===definition.frames.length-1)last=rgba;}
  }
  if(definition.loop&&first&&last){loops[clip]=loopDiff(first,last);if(loops[clip].alphaIoU<.85)warnings.push(clip+' wrap changes silhouette substantially; inspect original source timing before accepting the loop.');}
 }
 const detached=samples.filter(s=>s.largeDetachedComponents),clipped=samples.filter(s=>!s.borderClear),report={character:id,route:'B',technicalTestOnly:false,frameCount:samples.length,alphaPresent:true,largeDetachedComponentFrames:detached.map(({clip,index,components})=>({clip,index,components})),borderClippedFrames:clipped.map(({clip,index,bounds})=>({clip,index,bounds})),maximumBrightOpaquePixels:Math.max(...samples.map(s=>s.brightOpaquePixels)),loops,warnings,automatedPixelChecksPassed:!detached.length&&!clipped.length,requiresHumanPoseApproval:true,samples};
 await fs.mkdir(output,{recursive:true});await fs.writeFile(path.join(output,'atlas-alpha-review.json'),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({frames:report.frameCount,largeDetachedComponentFrames:detached.length,borderClippedFrames:clipped.length,maximumBrightOpaquePixels:report.maximumBrightOpaquePixels,loops,warnings},null,2));
})().catch(error=>{console.error(error);process.exit(1);});

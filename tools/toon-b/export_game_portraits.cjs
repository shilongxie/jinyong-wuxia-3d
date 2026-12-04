/* Crop actual cel-rendered native idle frames; no redraw, new pose, or retarget. */
const fs=require('node:fs/promises'),path=require('node:path'),crypto=require('node:crypto'),sharp=require('sharp');
const ROOT=path.resolve(__dirname,'../..'),OUT=path.join(ROOT,'assets/toon-b/portraits');
const sources={
 qiaofeng:{frame:'assets/models/source/toon-b/qiaofeng/game-portrait-review/idle/0000.png',blend:'assets/models/source/toon-b/qiaofeng/native-obj-v2-four-actions.blend'},
 duanyu:{frame:'assets/models/source/toon-b/duanyu/game-portrait-review/idle/0000.png',blend:'assets/models/source/toon-b/duanyu/native-obj-v2-reviewed-candidate.blend'}
};
const sha=bytes=>crypto.createHash('sha256').update(bytes).digest('hex');
function bounds(data,width,height,maxY=height,alphaThreshold=16){
 let left=width,top=height,right=-1,bottom=-1;
 for(let y=0;y<maxY;y++)for(let x=0;x<width;x++)if(data[(y*width+x)*4+3]>=alphaThreshold){left=Math.min(left,x);top=Math.min(top,y);right=Math.max(right,x);bottom=Math.max(bottom,y);}
 if(right<left)throw Error('Rendered portrait frame has no opaque character');
 return{left,top,width:right-left+1,height:bottom-top+1};
}
function padded(box,width,height,pad=4){const left=Math.max(0,box.left-pad),top=Math.max(0,box.top-pad);return{left,top,width:Math.min(width,box.left+box.width+pad)-left,height:Math.min(height,box.top+box.height+pad)-top};}
(async()=>{
 await fs.mkdir(OUT,{recursive:true});const provenance={version:'20261203-toon-game1',technique:'Blender native-model idle frame, three_quarter orthographic, transparent crop',independentAIGeneration:false,characters:{}};
 for(const[id,source]of Object.entries(sources)){
  const input=await fs.readFile(path.join(ROOT,source.frame)),{data,info}=await sharp(input).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  const body=bounds(data,info.width,info.height),upper=bounds(data,info.width,info.height,Math.ceil(body.top+body.height*.58));
  const entry={sourceFrame:source.frame,sourceFrameSHA256:sha(input),sourceBlend:source.blend,sourceBlendSHA256:sha(await fs.readFile(path.join(ROOT,source.blend))),sourceAction:'idle',outputFrameZeroBased:0,sourceFrameOneBased:1,view:'three_quarter',opaqueBounds:body,outputs:{}};
  for(const[type,box,width,height,pad]of [['full',body,480,900,24],['bust',upper,360,450,10]]){
   const crop=padded(box,info.width,info.height),filename=id+'-'+type+'.webp',output=await sharp(input).extract(crop).resize(width-pad*2,height-pad*2,{fit:'contain',background:{r:0,g:0,b:0,alpha:0}}).extend({top:pad,bottom:pad,left:pad,right:pad,background:{r:0,g:0,b:0,alpha:0}}).webp({lossless:true}).toBuffer();
   await fs.writeFile(path.join(OUT,filename),output);entry.outputs[type]={file:'assets/toon-b/portraits/'+filename,width,height,crop,bytes:output.length,sha256:sha(output),transparent:true,aspectRatioPreserved:true};
   if(type==='full'){
    const decoded=await sharp(output).ensureAlpha().raw().toBuffer({resolveWithObject:true});
    const alphaBounds=bounds(decoded.data,width,height,height,1),innerWidth=width-pad*2,innerHeight=height-pad*2;
    const resized=await sharp(input).extract(crop).resize(innerWidth,innerHeight,{fit:'inside'}).raw().toBuffer({resolveWithObject:true});
    const fitOffset=[pad+Math.floor((innerWidth-resized.info.width)/2),pad+Math.floor((innerHeight-resized.info.height)/2)];
    const sourcePivot=[320,590],sourcePivotInOutput=[fitOffset[0]+(sourcePivot[0]-crop.left)*resized.info.width/crop.width,fitOffset[1]+(sourcePivot[1]-crop.top)*resized.info.height/crop.height];
    // Ground to the rendered opaque sole edge, while retaining the exact
    // original world-root X anchor. The source-pivot transform is also recorded.
    const footPivot=[sourcePivotInOutput[0],alphaBounds.top+alphaBounds.height],scaleY=1.75*height/alphaBounds.height;
    entry.outputs[type].framing={alphaThreshold:1,alphaBounds,maximumAlphaHeightPixels:alphaBounds.height,sourcePivotPixels:sourcePivot,fitResizedPixels:[resized.info.width,resized.info.height],fitOffsetPixels:fitOffset,sourcePivotInOutputPixels:sourcePivotInOutput,footPivotPixels:footPivot,recommendedSprite:{targetVisibleHeightMetres:1.75,scale:[scaleY*width/height,scaleY,1],center:[footPivot[0]/width,1-footPivot[1]/height],note:'Three.Sprite center uses lower-left coordinates. Fixed visible-height normalization; no runtime pixel segmentation.'}};
   }
  }
  provenance.characters[id]=entry;
 }
 await fs.writeFile(path.join(OUT,'provenance.json'),JSON.stringify(provenance,null,2)+'\n');
 console.log(JSON.stringify(Object.fromEntries(Object.entries(provenance.characters).map(([id,e])=>[id,e.outputs]))));
})().catch(error=>{console.error(error);process.exit(1)});

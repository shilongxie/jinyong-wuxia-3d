/* Review-only acceptance tooling; no old-body fallback and no game deployment. */
const fs=require('node:fs/promises'),path=require('node:path'),assert=require('node:assert/strict'),{chromium}=require('playwright');
const IDS=['qiaofeng','duanyu'],CLIPS=['idle','walk','light_combo','high_kick'],args=process.argv.slice(2);
if(args.includes('--help')){console.log('node tools/toon-b/qa_preview.cjs [--character qiaofeng|duanyu|both] [--clips idle,walk,light_combo,high_kick] [--record] [--manifest path/to/manifest.json] [--kick-frame N] [--out qa/toon-b] [--expect-missing]\n--kick-frame uses a zero-based atlas frame index; otherwise high_kick.peakFrame is required. Single-character/subset runs are always reported as partial.');process.exit(0);}
function option(name,fallback){const exact=args.indexOf('--'+name);if(exact>=0){if(!args[exact+1]||args[exact+1].startsWith('--'))throw Error('Missing value for --'+name);return args[exact+1];}const prefix='--'+name+'=',found=args.find(a=>a.startsWith(prefix));return found?found.slice(prefix.length):fallback;}
const characters=option('character','both')==='both'?IDS:option('character','both').split(','),clips=option('clips','all')==='all'?CLIPS:option('clips','all').split(',');
if(characters.some(id=>!IDS.includes(id))||new Set(characters).size!==characters.length)throw Error('--character must be qiaofeng, duanyu, or both');
if(clips.some(clip=>!CLIPS.includes(clip))||new Set(clips).size!==clips.length)throw Error('--clips must be all or a comma-separated subset of idle,walk,light_combo,high_kick');
const rawKickFrame=option('kick-frame',null),kickFrame=rawKickFrame===null?null:Number(rawKickFrame);if(kickFrame!==null&&(!Number.isInteger(kickFrame)||kickFrame<0))throw Error('--kick-frame must be a zero-based nonnegative frame index');
const url=new URL(process.env.QA_URL||'http://localhost:8766/toon-review.html');url.searchParams.set('character',characters[0]);url.searchParams.set('action',clips[0]);if(option('manifest',null))url.searchParams.set('manifest',option('manifest',null));
const out=option('out',process.env.QA_OUT||'qa/toon-b'),expectMissing=args.includes('--expect-missing'),record=args.includes('--record'),completeSet=characters.length===2&&clips.length===4;
const suffix=completeSet?'':'-'+characters.join('-')+(clips.length===4?'':'-'+clips.join('-'));
const technical=(entry,manifest)=>entry?.technicalTestOnly===true||/technical|test.only|diagnostic/i.test(entry?.status||'')||(entry?.technicalTestOnly!==false&&/technical|test.only|diagnostic/i.test(manifest.status||''));
async function previewLayout(page){
 await page.evaluate(()=>scrollTo(0,0));
 return page.evaluate(()=>{
  const canvas=document.getElementById('stage'),r=canvas.getBoundingClientRect(),data=canvas.getContext('2d').getImageData(0,0,canvas.width,canvas.height).data;
  let minY=canvas.height,maxY=-1,minX=canvas.width,maxX=-1;
  for(let y=0;y<canvas.height;y++)for(let x=0;x<canvas.width;x++)if(data[(y*canvas.width+x)*4+3]>=200){minX=Math.min(minX,x);maxX=Math.max(maxX,x);minY=Math.min(minY,y);maxY=Math.max(maxY,y);}
  const nominalHeight=Math.min(r.height*.77,innerHeight*.45),opaqueHeight=maxY>=minY?(maxY-minY+1)*r.height/canvas.height:0;
  return{viewport:{width:innerWidth,height:innerHeight},canvas:{left:r.left,top:r.top,right:r.right,bottom:r.bottom,width:r.width,height:r.height},canvasFullyInFirstScreen:r.left>=-1&&r.top>=-1&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1,nominalCharacterHeightCSS:nominalHeight,nominalCharacterViewportRatio:nominalHeight/innerHeight,opaqueCharacterHeightCSS:opaqueHeight,opaqueCharacterViewportRatio:opaqueHeight/innerHeight,opaqueBoundsPixels:maxY>=minY?{minX,minY,maxX,maxY}:null,physicalIPhoneTested:false};
 });
}
(async()=>{
 await fs.mkdir(out,{recursive:true});const browser=await chromium.launch({channel:'chrome',headless:!args.includes('--headed')});
 try{const page=await browser.newPage({viewport:{width:1280,height:720}}),errors=[];page.on('pageerror',e=>errors.push(e.stack||e.message));
  await page.goto(url.href,{waitUntil:'domcontentloaded'});await page.waitForFunction(()=>window.ToonReview);const initial=await page.evaluate(()=>ToonReview.ready);
  if(expectMissing){assert.equal(initial.ready,false);assert.equal(await page.locator('#empty-note').isVisible(),true);assert.match(await page.locator('#status').textContent(),/未完成|尚未|尚无|等待/);assert.equal(await page.locator('#toggle').isEnabled(),false);assert.deepEqual(errors,[]);await page.screenshot({path:path.join(out,'not-ready'+suffix+'.png')});await fs.writeFile(path.join(out,'status'+suffix+'.json'),JSON.stringify({ready:false,phase:'missing-assets',scope:{characters,clips},message:initial.error,noFallbackUsed:true,errors},null,2)+'\n');console.log('PASS: missing new sprite assets are reported, old characters are not substituted.');return;}
  assert(initial.ready,'New character atlases are not ready: '+initial.error);
  const manifest=await page.evaluate(()=>ToonReview.manifest);
  for(const character of characters){const entry=manifest.characters[character];assert(entry,character+' has no new character atlas');assert(!technical(entry,manifest),character+' only has technical-test assets; final character not completed');}
  const samples=[];
  for(const character of characters)for(const clip of clips){
   await page.evaluate(async({character,clip})=>{await ToonReview.select(character,clip);},{character,clip});const info=await page.evaluate(()=>({ready:ToonReview.state.ready,error:ToonReview.state.error,fps:ToonReview.state.fps,frames:ToonReview.state.frames.length,duration:ToonReview.state.duration,source:ToonReview.state.entry?.source||null,build:ToonReview.state.entry?.build||null,clipSource:ToonReview.state.clipDefinition?.source||null}));
   assert(info.ready,character+' '+clip+' missing: '+info.error);assert.equal(info.fps,24);assert(info.frames>=2);
   const pageSamples=await page.evaluate(async()=>{const seen=new Set(),samples=[];for(let index=0;index<ToonReview.state.frames.length;index++){const atlas=ToonReview.state.frames[index].atlas;if(seen.has(atlas))continue;seen.add(atlas);const ok=await ToonReview.seek(index);if(!ok)throw Error(ToonReview.state.error||'Atlas page not ready');samples.push({...ToonReview.cacheStats});}return samples;});
   assert(pageSamples.every(s=>s.pages<=2&&s.decodedPages<=2&&s.decodedBytes<=2*2048*2048*4),'atlas cache exceeds two decoded pages');info.atlasPages=pageSamples.length;info.peakCachedPages=Math.max(...pageSamples.map(s=>s.pages));
   const frame=clip==='high_kick'?(kickFrame??manifest.characters[character].clips.high_kick.peakFrame):Math.floor(info.frames*.45);
   assert(Number.isInteger(frame)&&frame>=0&&frame<info.frames,character+' high-kick comparison requires a valid peakFrame in the manifest, or explicit --kick-frame after visual inspection');
   assert(await page.evaluate(frame=>ToonReview.seek(frame),frame));await page.screenshot({path:path.join(out,character+'-'+clip+'.png')});info.reviewFrame=frame;
   const expectedNext=Math.min(frame+1,info.frames-1);await page.locator('#next').click();await page.waitForFunction(index=>ToonReview.state.frame===index&&!ToonReview.state.buffering,expectedNext);
   const expectedPrevious=Math.max(0,expectedNext-1);await page.locator('#previous').click();await page.waitForFunction(index=>ToonReview.state.frame===index&&!ToonReview.state.buffering,expectedPrevious);
   if(record){const result=await page.evaluate(()=>ToonReview.recordCurrent({seconds:Math.max(2.5,ToonReview.state.duration+.75)}));assert.equal(await page.evaluate(()=>ToonReview.state.error),null);assert.equal(result.lastObservedFrame,info.frames-1,'recording ended before the whole source motion was shown');const file=character+'-'+clip+(result.mime.includes('mp4')?'.mp4':'.webm'),data=Buffer.from(result.dataURL.split(',')[1],'base64');if(result.mime.includes('mp4')){assert.equal(data.toString('ascii',4,8),'ftyp','Recorded MP4 must have a real ISO BMFF header');assert(data.includes(Buffer.from('avc1'))&&data.includes(Buffer.from('avcC')),'Mobile MP4 must contain real H.264 AVC data');info.h264ContainerVerified=true;}await fs.writeFile(path.join(out,file),data);info.recording=file;info.recordingMime=result.mime;info.recordingSeconds=result.seconds;info.observedFrames=result.observedFrames;}
   samples.push({character,clip,...info});
  }
  const mobileSamples=[];
  await page.setViewportSize({width:844,height:390});
  for(const sample of samples){
   await page.evaluate(async({character,clip,reviewFrame})=>{await ToonReview.select(character,clip);if(!await ToonReview.seek(reviewFrame))throw Error(ToonReview.state.error||'Mobile review frame not ready');},{character:sample.character,clip:sample.clip,reviewFrame:sample.reviewFrame});
   await page.waitForFunction(()=>{const c=document.getElementById('stage'),r=c.getBoundingClientRect();return c.width===Math.round(r.width*Math.min(2,devicePixelRatio||1))&&c.height===Math.round(r.height*Math.min(2,devicePixelRatio||1));});
   const layout=await previewLayout(page);assert(layout.canvasFullyInFirstScreen,sample.character+' '+sample.clip+' canvas is outside the 844×390 first screen');assert(layout.opaqueCharacterHeightCSS>0,'Mobile review must contain the real new sprite');assert(layout.nominalCharacterViewportRatio>=.40&&layout.nominalCharacterViewportRatio<=.46,'Mobile character scale must remain approximately 40–45% of viewport height');
   const screenshot=sample.character+'-'+sample.clip+'-mobile-844x390.png';await page.screenshot({path:path.join(out,screenshot)});mobileSamples.push({character:sample.character,clip:sample.clip,reviewFrame:sample.reviewFrame,screenshot,...layout});
  }
  await page.setViewportSize({width:1280,height:720});
  let comparison=null;
  let recordingLinks=null;
  if(record&&completeSet&&path.resolve(out)===path.resolve('qa/toon-b/review')){recordingLinks=await page.evaluate(()=>ToonReview.refreshRecordings());assert.equal(recordingLinks.ready,8,'The eight final recordings must be available before their links are enabled');}
  if(clips.includes('high_kick')){const ok=await page.evaluate(options=>ToonReview.compare(options),{characters,...(kickFrame===null?{}:{frame:kickFrame})});assert(ok,'High-kick comparison could not load the requested real characters/frames');comparison=await page.evaluate(()=>ToonReview.state.comparison);assert.deepEqual(comparison.characters,characters);await page.locator('#comparison').screenshot({path:path.join(out,'high-kick-before-after'+suffix+'.png')});}
  assert.deepEqual(errors,[]);
  const report={passed:true,status:completeSet?'awaiting-user-review':'partial-awaiting-user-review',completeEightClipSet:completeSet,scope:{characters,clips},route:'B',samples,mobileViewport:{browser:'Chrome headless',viewport:{width:844,height:390},samples:mobileSamples,physicalIPhoneTested:false},comparison,recordingLinks,errors,physicalIPhoneTested:false,framesIndependentlyGenerated:false,productionGameReplaced:false};
  await fs.writeFile(path.join(out,'preview-result'+suffix+'.json'),JSON.stringify(report,null,2)+'\n');console.log('PASS: '+characters.length+' character(s) × '+clips.length+' Blender-rendered clip(s), 24 fps, two-page cache, pause/frame-step'+(comparison?', fixed-pose high-kick comparison':'')+'.'+(completeSet?'':' Partial scope only; other requested character/actions have not been accepted.'));
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1);});

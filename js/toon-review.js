/* Review only: plays Blender-rendered frames, never generates or retargets poses. */
(() => {
 'use strict';
 const IDS=['qiaofeng','duanyu'],CLIPS=['idle','walk','light_combo','high_kick'];
 const NAMES={qiaofeng:'乔峰',duanyu:'段誉',idle:'站立呼吸',walk:'前走',light_combo:'轻拳三连',high_kick:'高踢腿'};
 const $=id=>document.getElementById(id),canvas=$('stage'),ctx=canvas.getContext('2d'),after=$('after'),afterCtx=after.getContext('2d'),before=$('before'),beforeCtx=before.getContext('2d');
 const params=new URLSearchParams(location.search),manifestURL=new URL(params.get('manifest')||'assets/toon-b/manifest.json',location.href);
 let manifest=null,selection=0,elapsed=0,last=0,recording=false,frameRequest=0,resourceEpoch=Date.now(),recordingCheck=0;
 const cache=new ToonAtlasCache({maxAtlasSize:2048}),prefetchFailed=new Set(),state={ready:false,phase:'loading',character:IDS.includes(params.get('character'))?params.get('character'):'qiaofeng',clip:CLIPS.includes(params.get('action'))?params.get('action'):'idle',frame:0,playing:false,buffering:false,frames:[],fps:24,error:null,technical:false};
 const controls=['toggle','previous','next','timeline'];
 function announce(message,phase=state.phase){state.phase=phase;$('status').dataset.state=phase;$('status').textContent=message;}
 function updateControls(){
  for(const id of controls)$(id).disabled=!state.ready||recording;
  for(const id of ['character','action','retry'])$(id).disabled=recording;
  $('compare-current').disabled=!state.ready||state.clip!=='high_kick'||recording||state.buffering;
  $('toggle').textContent=state.playing?'暂停':'播放';$('timeline').max=Math.max(0,state.frames.length-1);$('timeline').value=state.frame;
  $('frame-readout').textContent=state.ready?`${state.frame+1} / ${state.frames.length} 帧 · ${state.fps} fps${state.buffering?' · 读取图集':''}`:'0 / 0 帧';
  $('empty-note').hidden=state.ready;
  if(state.ready)$('render-meta').textContent=`${NAMES[state.character]} · ${NAMES[state.clip]} · 1.75 米标尺 · ${state.fps} fps · ${state.frames.length} 帧`;
 }
 function frameURL(frame){const url=new URL(frame.atlas||frame.image,manifestURL);url.searchParams.set('_review',String(resourceEpoch));if(manifest?.version)url.searchParams.set('v',manifest.version);return url.href;}
 function isTechnical(entry){return entry?.technicalTestOnly===true||/technical|test.only|diagnostic/i.test(entry?.status||'')||(entry?.technicalTestOnly!==false&&/technical|test.only|diagnostic/i.test(manifest?.status||''));}
 async function refreshRecordings(){
  const token=++recordingCheck,list=$('recording-list');list.replaceChildren();const rows=[];
  for(const id of IDS){const article=document.createElement('article');article.className='recording-character';article.dataset.character=id;const heading=document.createElement('h3');heading.textContent=NAMES[id];article.append(heading);const ul=document.createElement('ul');article.append(ul);list.append(article);
   for(const clip of CLIPS){const row=document.createElement('li'),name=document.createElement('span'),availability=document.createElement('span');row.dataset.clip=clip;name.textContent=NAMES[clip];availability.className='recording-pending';availability.textContent='待完成';availability.setAttribute('aria-disabled','true');row.append(name,availability);ul.append(row);rows.push({id,clip,availability});}}
  await Promise.all(rows.map(async({id,clip,availability})=>{const entry=manifest?.characters?.[id],move=entry?.clips?.[clip];if(!entry||entry.ready===false||isTechnical(entry)||/pending|missing|failed/i.test(entry.status||'')||!move||move.ready===false||/pending|missing|failed/i.test(move.status||'')||!Array.isArray(move.frames)||move.frames.length<2||(move.fps||manifest.fps||24)!==24)return;
   for(const extension of ['mp4','webm']){
    const url=new URL('qa/toon-b/review/'+id+'-'+clip+'.'+extension,location.href);url.searchParams.set('_review',String(resourceEpoch));if(manifest.version)url.searchParams.set('v',manifest.version);
    try{const response=await fetch(url,{method:'HEAD',cache:'no-store'});if(token!==recordingCheck)return;if(!response.ok)continue;const link=document.createElement('a');link.href=url.href;link.target='_blank';link.rel='noopener';link.type='video/'+extension;link.dataset.recording=id+'-'+clip;link.textContent='查看录屏（'+extension.toUpperCase()+'）↗';link.setAttribute('aria-label',NAMES[id]+' · '+NAMES[clip]+' · '+extension.toUpperCase()+'录屏');availability.replaceWith(link);break;}catch(_){/* Not yet delivered: retain the truthful pending state. */}
   }
  }));
  return{ready:list.querySelectorAll('a[data-recording]').length,total:8};
 }
 const oldScreenshot=new Image(),oldScreenshotReady=new Promise((resolve,reject)=>{oldScreenshot.onload=resolve;oldScreenshot.onerror=()=>reject(Error('修正前截图下载失败'));});oldScreenshot.src='qa/anime/rig/spin_kick.png';
 async function drawBefore(characters=IDS){await oldScreenshotReady;beforeCtx.fillStyle='#d8d0c0';beforeCtx.fillRect(0,0,before.width,before.height);if(characters.length===2){beforeCtx.drawImage(oldScreenshot,0,0,before.width,before.height);$('before-label').textContent='修正前 · 上一版 2D 骨骼切片';return;}const id=characters[0],crop=id==='qiaofeng'?[170,40,470,620,640-350,9]:[630,40,500,620,640-930,-1];beforeCtx.drawImage(oldScreenshot,crop[0],crop[1],crop[2],crop[3],crop[0]+crop[4],crop[1]+crop[5],crop[2],crop[3]);$('before-label').textContent='修正前 · '+NAMES[id]+' · 原始高踢腿截图';}
 function pagePair(index){const first=frameURL(state.frames[index]);let next=first;for(let i=index+1;i<state.frames.length;i++){const url=frameURL(state.frames[i]);if(url!==first){next=url;break;}}if(next===first&&state.loop)next=frameURL(state.frames[0]);return [...new Set([first,next])];}
 function prefetchURL(url){if(!url||cache.has(url)||prefetchFailed.has(url))return;cache.load(url).catch(error=>{if(error.name!=='AbortError')prefetchFailed.add(url);});}
 function prefetch(index){const urls=cache.retain(pagePair(index));for(const url of urls)prefetchURL(url);}
 async function loadFrame(index){const urls=cache.retain(pagePair(index)),url=urls[0],image=await cache.load(url);for(const frame of state.frames)if(frameURL(frame)===url&&(frame.x+frame.w>image.width||frame.y+frame.h>image.height))throw Error('图集裁切越界，请重新导出：'+new URL(url).pathname);prefetchURL(urls[1]);return image;}
 function normalizeClip(entry,clip,id){
  if(!clip)throw Error(NAMES[id]+'的“'+NAMES[state.clip]+'”尚未制作完成。');
  const fps=clip.fps||manifest.fps||24;if(fps!==24)throw Error('本轮要求 24 fps，当前图集标记为 '+fps+' fps。');
  if(!Array.isArray(clip.frames)||clip.frames.length<2)throw Error('尚无完整的逐帧图集。');
  const frames=clip.frames.map((f,i)=>{
   if(typeof f!=='object'||!f.atlas&&!f.image)throw Error('第 '+(i+1)+' 帧缺少图集路径。');
   const sourceW=f.sourceW||clip.sourceW||entry.sourceW||512,sourceH=f.sourceH||clip.sourceH||entry.sourceH||768;
   const w=f.w||sourceW,h=f.h||sourceH,pivot=f.pivot||clip.pivot||entry.pivot||[sourceW/2,sourceH*.9375];
   const out={...f,x:f.x||0,y:f.y||0,w,h,sourceW,sourceH,pivot,duration:f.duration||1/fps,offsetX:f.offsetX||0,offsetY:f.offsetY||0};
   if(![out.x,out.y,w,h,sourceW,sourceH,...pivot,out.duration].every(Number.isFinite)||w<=0||h<=0||pivot.length!==2||out.duration<=0)throw Error('第 '+(i+1)+' 帧的尺寸或脚底锚点无效。');
   return out;
  });
  if(clip.frameCount&&clip.frameCount!==frames.length)throw Error('动作帧数与清单不一致。');
  return {frames,fps,loop:clip.loop!==false,duration:frames.reduce((n,f)=>n+f.duration,0)};
 }
 function resize(){const dpr=Math.min(2,devicePixelRatio||1),rect=canvas.getBoundingClientRect();canvas.width=Math.round(rect.width*dpr);canvas.height=Math.round(rect.height*dpr);draw();}
 function drawFrame(target,character,frame,image,footX,footY,height){
  const entry=manifest.characters[character],nativeHeight=entry.spriteHeightPixels||entry.pixelsPerMeter*(entry.height||1.75)||frame.sourceH;
  const scale=height/nativeHeight;
  target.drawImage(image,frame.x,frame.y,frame.w,frame.h,footX+(frame.offsetX-frame.pivot[0])*scale,footY+(frame.offsetY-frame.pivot[1])*scale,frame.w*scale,frame.h*scale);
 }
 function draw(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  if(!state.ready)return;
  const frame=state.frames[state.frame],image=cache.get(frameURL(frame));if(!image)return;
  const dpr=canvas.width/Math.max(1,canvas.getBoundingClientRect().width),height=Math.min(canvas.height*.77,innerHeight*.45*dpr),footY=canvas.height*.88;
  ctx.save();ctx.strokeStyle='#ffffff35';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(canvas.width*.2,footY+1);ctx.lineTo(canvas.width*.8,footY+1);ctx.stroke();
  drawFrame(ctx,state.character,frame,image,canvas.width/2,footY,height);ctx.restore();
 }
 async function seek(index){if(!state.ready)return false;const request=++frameRequest,ticket=selection;state.playing=false;state.buffering=true;const frame=Math.max(0,Math.min(state.frames.length-1,Math.round(index)));try{await loadFrame(frame);if(request!==frameRequest||ticket!==selection)return false;state.frame=frame;elapsed=state.frames.slice(0,frame).reduce((n,f)=>n+f.duration,0);state.buffering=false;updateControls();draw();return true;}catch(error){if(request!==frameRequest||ticket!==selection||error.name==='AbortError')return false;state.buffering=false;state.error=error.message;announce(error.message,'error');updateControls();return false;}}
 async function select(character=state.character,clip=state.clip){
  const ticket=++selection;++frameRequest;cache.clear();prefetchFailed.clear();state.ready=false;state.playing=false;state.buffering=false;state.character=character;state.clip=clip;state.frame=0;state.error=null;state.frames=[];state.entry=null;state.clipDefinition=null;elapsed=0;
  $('character').value=character;$('action').value=clip;updateControls();draw();announce('正在检查'+NAMES[character]+' · '+NAMES[clip]+'……','loading');
  try{
   if(!manifest?.characters)throw Error('新 3D 动作图集尚未完成。缺少 assets/toon-b/manifest.json。');
   const entry=manifest.characters[character];if(!entry||entry.ready===false||/pending|missing|failed/i.test(entry.status||''))throw Error(NAMES[character]+'的新 3D 模型／图集尚未完成。');
   state.technical=isTechnical(entry);$('technical').hidden=!state.technical;
   const source=entry.clips?.[clip],data=normalizeClip(entry,source,character);Object.assign(state,data,{clipDefinition:source,entry,frame:0});
   await loadFrame(0);if(ticket!==selection)return;
   Object.assign(state,{ready:true,phase:state.technical?'technical-test':'ready'});
   announce((state.technical?'技术验证素材 · ':'待验收 · ')+NAMES[character]+' / '+NAMES[clip]+'，'+data.frames.length+' 帧，24 fps。'+(state.technical?'尚不能作为最终人物交付。':'请检查关节、手型、重心和衣服。'),state.phase);
   updateControls();draw();
  }catch(error){if(ticket!==selection)return;state.error=error.message;announce(error.message+'\n本页不回退使用旧 2D 切片或旧 3D 模型。','missing');$('render-meta').textContent='尚无可验收图集';updateControls();draw();}
 }
 async function compare(options={}){
  if(typeof options==='boolean')options={useCurrent:options};
  const {useCurrent=false,characters=[state.character],frame:fixedFrame}=options;
  if(!Array.isArray(characters)||characters.length<1||characters.length>2||characters.some(id=>!IDS.includes(id)))throw Error('比对人物必须为乔峰或段誉。');
  state.comparison=null;await drawBefore(characters);
  afterCtx.clearRect(0,0,after.width,after.height);afterCtx.fillStyle='#777';afterCtx.fillRect(0,0,after.width,after.height);
  if(!manifest?.characters){$('after-label').textContent='修正后 · 等待新 3D 渲染图集';return false;}
  const ticket=selection,requestedFrame=state.frame;state.playing=false;state.buffering=false;++frameRequest;cache.clear();updateControls();
  try{
   const selected=[];
   for(const [i,id]of characters.entries()){const entry=manifest.characters[id],clip=entry?.clips?.high_kick;if(!entry||!clip||entry.ready===false)throw Error(NAMES[id]+'高踢腿尚未完成');if(isTechnical(entry)&&!params.has('technical'))throw Error(NAMES[id]+'仅有技术样片，不能标为最终修正结果');
    const data=normalizeClip(entry,clip,id),requested=Number.isInteger(fixedFrame)?fixedFrame:useCurrent?requestedFrame:clip.peakFrame;if(!Number.isInteger(requested))throw Error(NAMES[id]+'的高踢对比帧尚未确认，请暂停到目标姿势后使用当前帧');if(requested<0||requested>=data.frames.length)throw Error(NAMES[id]+'的对比帧越界');const index=requested,f=data.frames[index],url=frameURL(f);cache.retain([url]);const image=await cache.load(url);if(ticket!==selection)return false;drawFrame(afterCtx,id,f,image,after.width*(characters.length===1?.5:i?.74:.3),after.height*.86,after.height*.72);selected.push({id,index});cache.clear();}
   state.comparison={characters:characters.slice(),frames:selected.map(s=>({character:s.id,frame:s.index})),selection:Number.isInteger(fixedFrame)?'explicit-fixed-frame':useCurrent?'current-paused-frame':'clip-peak-or-review-candidate'};
   $('after-label').textContent='修正后 · 新 3D 渲染高踢腿 · '+selected.map(s=>NAMES[s.id]+'第 '+(s.index+1)+' 帧').join('／');return true;
  }catch(error){if(ticket===selection)$('after-label').textContent='修正后 · '+error.message;return false;}
  finally{if(ticket===selection&&state.ready){try{await loadFrame(state.frame);draw();}catch(error){state.error=error.message;announce(error.message,'error');}}}
 }
 async function reload(){
  ++selection;++frameRequest;resourceEpoch=Date.now();manifest=null;refreshRecordings();cache.clear();prefetchFailed.clear();state.ready=false;state.playing=false;state.buffering=false;state.frames=[];state.error=null;updateControls();draw();announce('正在检查新图集……','loading');
  try{
   const response=await fetch(manifestURL,{cache:'no-store'});if(!response.ok)throw Error('新 3D 动作图集尚未完成：资源清单 HTTP '+response.status+'。');manifest=await response.json();
   if(!manifest.characters||!IDS.some(id=>manifest.characters[id]))throw Error('资源清单尚未包含乔峰或段誉的新图集。');
   state.technical=isTechnical(manifest.characters[state.character]);$('technical').hidden=!state.technical;
   await select();await refreshRecordings();
  }catch(error){state.error=error.message;announce(error.message+'\n等待新动作资源；当前没有可验收的新动作。','missing');updateControls();draw();await compare();}
  return {ready:state.ready,error:state.error,phase:state.phase};
 }
 async function recordCurrent({seconds=Math.max(2.5,state.duration||0),fps=24}={}){
  if(!state.ready)throw Error('图集尚未就绪，无法录屏。');if(recording)throw Error('已有录屏进行中。');if(state.technical&&!params.has('technical'))throw Error('当前仅技术验证素材，需显式 technical 参数方可录制技术样片。');
  if(!HTMLCanvasElement.prototype.captureStream||typeof MediaRecorder==='undefined')throw Error('当前浏览器不支持 Canvas 录屏。');
  const recordingCanvas=document.createElement('canvas');recordingCanvas.width=1280;recordingCanvas.height=720;const rg=recordingCanvas.getContext('2d');
  const mime=['video/mp4;codecs=avc1.42E01F','video/mp4;codecs=avc1.4D401F','video/webm;codecs=vp9','video/webm;codecs=vp8'].find(t=>MediaRecorder.isTypeSupported(t));if(!mime)throw Error('当前浏览器无可用录屏编码器。');
  if(!await seek(0))throw Error(state.error||'首帧图集尚未就绪，无法录屏。');recording=true;state.playing=true;updateControls();
  const observed=new Set();let drawId;const render=()=>{rg.fillStyle='#777';rg.fillRect(0,0,1280,720);const f=state.frames[state.frame],image=cache.get(frameURL(f));if(image){drawFrame(rg,state.character,f,image,640,590,324);observed.add(state.frame);}rg.fillStyle='#fff2d8';rg.font='20px system-ui';rg.fillText((state.technical?'技术验证 · ':'')+NAMES[state.character]+' · '+NAMES[state.clip],24,38);drawId=requestAnimationFrame(render);};render();
  const stream=recordingCanvas.captureStream(fps);let recorder;
  try{recorder=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:4000000});const chunks=[];
   const finished=new Promise((resolve,reject)=>{recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};recorder.onerror=()=>reject(Error('录屏失败'));recorder.onstop=()=>resolve(new Blob(chunks,{type:mime}));});
   recorder.start();await new Promise(resolve=>setTimeout(resolve,Math.max(.1,seconds)*1000));if(recorder.state!=='inactive')recorder.stop();
   const blob=await finished;return await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve({dataURL:reader.result,mime,seconds,fps,character:state.character,clip:state.clip,frames:state.frames.length,observedFrames:observed.size,lastObservedFrame:Math.max(...observed)});reader.onerror=reject;reader.readAsDataURL(blob);});}
  finally{cancelAnimationFrame(drawId);stream.getTracks().forEach(track=>track.stop());recording=false;state.playing=false;updateControls();}
 }
 $('character').onchange=()=>select($('character').value,$('action').value);$('action').onchange=()=>select($('character').value,$('action').value);
 $('toggle').onclick=()=>{if(!state.ready)return;if(!state.playing&&state.frame===state.frames.length-1)seek(0);state.playing=!state.playing;updateControls();};$('previous').onclick=()=>seek(state.frame-1);$('next').onclick=()=>seek(state.frame+1);$('timeline').oninput=()=>seek(+$('timeline').value);
 $('background').onchange=()=>{$('viewer').dataset.background=$('background').value;};$('retry').onclick=reload;$('compare-current').onclick=()=>compare(true);
 addEventListener('keydown',e=>{if(e.target.closest('select,input')||recording)return;if(e.code==='Space'){e.preventDefault();$('toggle').click();}if(e.code==='ArrowLeft'){e.preventDefault();seek(state.frame-1);}if(e.code==='ArrowRight'){e.preventDefault();seek(state.frame+1);}});
 function loop(now){const dt=last?Math.min(.1,(now-last)/1000):0;last=now;if(state.ready&&state.playing&&!state.buffering){elapsed+=dt;if(elapsed>=state.duration){if(state.loop)elapsed%=state.duration;else{elapsed=state.duration-1e-8;state.playing=false;}}
  let t=elapsed,index=0;for(;index<state.frames.length-1&&t>=state.frames[index].duration;index++)t-=state.frames[index].duration;
  if(cache.get(frameURL(state.frames[index]))){state.frame=index;prefetch(index);updateControls();draw();}
  else{const request=++frameRequest,ticket=selection;state.buffering=true;elapsed=state.frames.slice(0,index).reduce((n,f)=>n+f.duration,0);loadFrame(index).then(()=>{if(request!==frameRequest||ticket!==selection)return;state.frame=index;state.buffering=false;updateControls();draw();}).catch(error=>{if(request!==frameRequest||ticket!==selection||error.name==='AbortError')return;state.buffering=false;state.playing=false;state.error=error.message;announce(error.message,'error');updateControls();});}
 }requestAnimationFrame(loop);}
 const api=window.ToonReview={state,select,seek,compare,reload,recordCurrent,refreshRecordings,manifestURL:manifestURL.href,get manifest(){return manifest;},get cacheStats(){return cache.stats;}};
 addEventListener('pagehide',()=>{++selection;++frameRequest;cache.clear();state.ready=false;});
 api.ready=reload();drawBefore().catch(error=>{$('before-label').textContent=error.message;});resize();addEventListener('resize',resize);if(window.ResizeObserver)new ResizeObserver(resize).observe(canvas);requestAnimationFrame(loop);
})();

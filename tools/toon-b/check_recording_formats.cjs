/* A one-second synthetic codec probe. It never loads or records a character. */
const fs=require('node:fs/promises'),path=require('node:path'),assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
  const page=await browser.newPage();
  const result=await page.evaluate(async()=>{
   const candidates=['video/mp4;codecs=avc1.42E01F','video/mp4;codecs=avc1.4D401F'],mime=candidates.find(t=>MediaRecorder.isTypeSupported(t));if(!mime)throw Error('No native H.264 MP4 recorder');
   const canvas=document.createElement('canvas');canvas.width=1280;canvas.height=720;const ctx=canvas.getContext('2d');let drawId,start=performance.now();
   const draw=()=>{const x=((performance.now()-start)*.65)%1000;ctx.fillStyle='#777';ctx.fillRect(0,0,1280,720);ctx.fillStyle='#ffd27a';ctx.fillRect(x,200,180,180);drawId=requestAnimationFrame(draw);};draw();
   const stream=canvas.captureStream(24),recorder=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:4000000}),chunks=[];
   const stopped=new Promise((resolve,reject)=>{recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};recorder.onstop=resolve;recorder.onerror=()=>reject(Error('Native H.264 recording failed'));});
   recorder.start();await new Promise(r=>setTimeout(r,1100));recorder.stop();await stopped;cancelAnimationFrame(drawId);stream.getTracks().forEach(t=>t.stop());
   const blob=new Blob(chunks,{type:mime}),url=URL.createObjectURL(blob),video=document.createElement('video');video.muted=true;video.playsInline=true;
   try{
    const loaded=new Promise((resolve,reject)=>{video.onloadeddata=resolve;video.onerror=()=>reject(Error('Recorded MP4 could not be decoded'));});video.src=url;await loaded;await video.play();
    const sample=document.createElement('canvas');sample.width=160;sample.height=90;const g=sample.getContext('2d');
    const hash=()=>{g.drawImage(video,0,0,160,90);return [...g.getImageData(0,0,160,90).data].reduce((h,v,i)=>(h+v*(i%251+1))%2147483647,0);};
    await new Promise(r=>setTimeout(r,100));const firstHash=hash();await new Promise(r=>setTimeout(r,650));const secondHash=hash();
    const bytes=await blob.arrayBuffer(),dataURL=await new Promise(resolve=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.readAsDataURL(blob);});
    return {mime,bytes:bytes.byteLength,width:video.videoWidth,height:video.videoHeight,duration:Number.isFinite(video.duration)?video.duration:null,firstHash,secondHash,motionDecoded:firstHash!==secondHash,playbackTime:video.currentTime,userAgent:navigator.userAgent,dataURL};
   }finally{video.pause();video.removeAttribute('src');video.load();URL.revokeObjectURL(url);}
  });
  const data=Buffer.from(result.dataURL.split(',')[1],'base64');delete result.dataURL;
  const boxes=[];for(let at=0;at+8<=data.length;){let size=data.readUInt32BE(at),header=8;const type=data.toString('ascii',at+4,at+8);if(size===1){assert(at+16<=data.length);size=Number(data.readBigUInt64BE(at+8));header=16;}if(size===0)size=data.length-at;assert(size>=header&&at+size<=data.length,'Malformed MP4 box');boxes.push({type,size});at+=size;}
  assert(boxes.some(b=>b.type==='ftyp'));assert(boxes.some(b=>b.type==='moov'));assert(boxes.some(b=>b.type==='mdat'));assert(data.includes(Buffer.from('avc1'))&&data.includes(Buffer.from('avcC')),'MP4 must contain an H.264 AVC sample entry');assert.equal(result.width,1280);assert.equal(result.height,720);assert(result.motionDecoded,'Synthetic MP4 motion did not decode');
  const report={passed:true,technicalTestOnly:true,finalCharacterRecordingsVerified:false,physicalIPhoneTested:false,...result,topLevelBoxes:boxes,containsH264AVC:true};
  const out='qa/toon-b/recording-format-check.json';await fs.mkdir(path.dirname(out),{recursive:true});await fs.writeFile(out,JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2));
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exit(1);});

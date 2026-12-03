/* Real decoding of the explicitly technical Blender sample; not character QA. */
const {chromium}=require('playwright'),fs=require('node:fs/promises'),assert=require('node:assert/strict');
(async()=>{const browser=await chromium.launch({channel:'chrome',headless:true});try{
 const page=await browser.newPage({viewport:{width:844,height:390}}),errors=[];page.on('pageerror',error=>errors.push(error.message));
 const url=new URL(process.env.QA_URL||'http://localhost:8766/toon-review.html');url.searchParams.set('manifest','assets/toon-b/__missing-cache-check__.json');
 await page.goto(url.href);await page.waitForFunction(()=>window.ToonAtlasCache&&window.ToonReview);
 const missing=await page.evaluate(()=>ToonReview.ready);assert.equal(missing.ready,false,'The explicit missing-manifest fixture must not fall back to character assets');
 const result=await page.evaluate(async()=>{
  const base=new URL('assets/models/source/toon-b/technical-atlases-qa/qiaofeng/idle-0.webp',location.href).href;
  const cache=new ToonAtlasCache(),a=base+'?cache-test=a',b=base+'?cache-test=b',c=base+'?cache-test=c';cache.retain([a,b]);
  const[first,second]=await Promise.all([cache.load(a),cache.load(b)]),canvas=document.createElement('canvas');canvas.width=first.width;canvas.height=first.height;
  const ctx=canvas.getContext('2d');ctx.drawImage(first,0,0);const pixels=ctx.getImageData(0,0,canvas.width,canvas.height).data;let opaque=0,transparent=0,partial=0;
  for(let i=3;i<pixels.length;i+=4){if(pixels[i]>0)opaque++;else transparent++;if(pixels[i]>0&&pixels[i]<255)partial++;}
  const peak=cache.stats,isBitmap=typeof ImageBitmap==='function'&&first instanceof ImageBitmap;cache.retain([b,c]);const firstClosed=first.width===0;await cache.load(c);const afterEviction=cache.stats;cache.clear();
  return{technicalTestOnly:true,finalCharactersVerified:false,width:canvas.width,height:canvas.height,opaquePixels:opaque,transparentPixels:transparent,partialAlphaPixels:partial,isBitmap,peak,firstClosed,afterEviction,cleared:cache.stats,secondClosed:second.width===0};
 });
 assert(result.opaquePixels>0&&result.transparentPixels>0);assert(result.peak.pages<=2);assert(result.peak.decodedBytes<=32*1024*1024);assert(result.firstClosed&&result.secondClosed);assert.equal(result.cleared.pages,0);assert.deepEqual(errors,[]);
 await fs.mkdir('qa/toon-b',{recursive:true});await fs.writeFile('qa/toon-b/cache-browser.json',JSON.stringify({passed:true,errors,...result},null,2)+'\n');
 console.log('PASS: real technical Blender atlas preserves alpha; only two pages decoded; evicted and cleared ImageBitmaps close. Final characters remain unverified.');
}finally{await browser.close();}})().catch(error=>{console.error(error);process.exit(1);});

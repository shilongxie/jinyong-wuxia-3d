/* Two decoded atlas pages only. The review player never decodes a whole clip. */
(function(scope){
 'use strict';
 const aborted=()=>{const error=new Error('Atlas request cancelled');error.name='AbortError';return error;};
 async function browserLoader(url,signal){
  const response=await fetch(url,{signal});if(!response.ok)throw Error('图集下载 HTTP '+response.status+'：'+new URL(url).pathname);
  const blob=await response.blob();if(signal.aborted)throw aborted();
  if(typeof createImageBitmap==='function'){
   try{const image=await createImageBitmap(blob,{premultiplyAlpha:'premultiply',colorSpaceConversion:'default'});return{image,dispose:()=>image.close()};}
   catch(error){if(signal.aborted)throw aborted();}
  }
  // Safari fallback owns its object URL and releases both it and the image.
  const objectURL=URL.createObjectURL(blob),image=new Image();let released=false;
  const dispose=()=>{image.onload=image.onerror=null;image.src='';if(!released){released=true;URL.revokeObjectURL(objectURL);}};
  try{await new Promise((resolve,reject)=>{const abort=()=>{signal.removeEventListener('abort',abort);dispose();reject(aborted());};const finish=callback=>{signal.removeEventListener('abort',abort);image.onload=image.onerror=null;callback();};image.onload=()=>finish(resolve);image.onerror=()=>finish(()=>reject(Error('图集解码失败')));signal.addEventListener('abort',abort,{once:true});if(signal.aborted){abort();return;}image.src=objectURL;});return{image,dispose};}
  catch(error){dispose();throw error;}
 }
 class ToonAtlasCache {
  constructor({loader=browserLoader,maxAtlasSize=2048}={}){this.loader=loader;this.maxPages=2;this.maxAtlasSize=maxAtlasSize;this.entries=new Map();this.retained=new Set();this.serial=0;}
  retain(urls){
   const keep=new Set([...new Set(urls.filter(Boolean))].slice(0,this.maxPages));this.retained=keep;
   for(const[url,entry]of this.entries)if(!keep.has(url))this.release(url,entry);
   return [...keep];
  }
  release(url,entry=this.entries.get(url)){
   if(!entry)return;entry.cancelled=true;entry.controller.abort();entry.resource?.dispose();entry.resource=null;
   if(this.entries.get(url)===entry)this.entries.delete(url);
  }
  clear(){this.retained.clear();for(const[url,entry]of this.entries)this.release(url,entry);}
  has(url){return this.entries.has(url);}
  get(url){return this.entries.get(url)?.resource?.image||null;}
  async load(url){
   if(!this.retained.has(url))throw aborted();
   const cached=this.entries.get(url);if(cached)return cached.promise;
   const entry={url,controller:new AbortController(),resource:null,cancelled:false};this.entries.set(url,entry);
   entry.promise=(async()=>{
    const resource=await this.loader(url,entry.controller.signal);
    if(entry.cancelled||entry.controller.signal.aborted||this.entries.get(url)!==entry){resource.dispose();throw aborted();}
    const width=resource.image.naturalWidth||resource.image.width,height=resource.image.naturalHeight||resource.image.height;
    if(!(width>0&&height>0)||width>this.maxAtlasSize||height>this.maxAtlasSize){resource.dispose();throw Error('图集尺寸超过 '+this.maxAtlasSize+' 像素，请按手机规格重新打包。');}
    entry.resource=resource;entry.bytes=width*height*4;return resource.image;
   })().catch(error=>{if(this.entries.get(url)===entry)this.release(url,entry);throw error;});
   return entry.promise;
  }
  get stats(){const entries=[...this.entries.values()];return{maxPages:this.maxPages,maxAtlasSize:this.maxAtlasSize,pages:entries.length,decodedPages:entries.filter(e=>e.resource).length,loadingPages:entries.filter(e=>!e.resource).length,decodedBytes:entries.reduce((n,e)=>n+(e.resource?e.bytes:0),0),urls:entries.map(e=>e.url)};}
 }
 if(typeof module==='object'&&module.exports)module.exports=ToonAtlasCache;else scope.ToonAtlasCache=ToonAtlasCache;
})(globalThis);

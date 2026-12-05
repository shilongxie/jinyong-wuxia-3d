if(!window.__hooked){window.__hooked=1;window.__resp=[];const of=window.fetch;window.fetch=async function(...a){const r=await of.apply(this,a);try{const u=(a[0]&&a[0].url)||String(a[0]);if(/download_with_name|progress|export/.test(u)){r.clone().text().then(t=>window.__resp.push({u,t}))}}catch(e){}return r};
const oo=XMLHttpRequest.prototype.open,os=XMLHttpRequest.prototype.send;XMLHttpRequest.prototype.open=function(m,u,...r){this.__u=u;return oo.call(this,m,u,...r)};XMLHttpRequest.prototype.send=function(...a){this.addEventListener('load',()=>{try{if(/download_with_name|progress|export/.test(this.__u))window.__resp.push({u:String(this.__u),t:this.responseText})}catch(e){}});return os.apply(this,a)};}
window.__prepGLB=async (url)=>{
 const ab=await (await fetch(url)).arrayBuffer(); const dv=new DataView(ab);
 let off=12, json, bin; while(off<ab.byteLength){const len=dv.getUint32(off,true), type=dv.getUint32(off+4,true); const data=new Uint8Array(ab,off+8,len); if(type===0x4E4F534A) json=JSON.parse(new TextDecoder().decode(data)); else bin=data; off+=8+len;}
 const normImgs=new Set(); (json.materials||[]).forEach(m=>{if(m.normalTexture){normImgs.add(json.textures[m.normalTexture.index].source)}});
 const mrImgs=new Set(); (json.materials||[]).forEach(m=>{const p=m.pbrMetallicRoughness; if(p&&p.metallicRoughnessTexture){mrImgs.add(json.textures[p.metallicRoughnessTexture.index].source)}});
 const imgViews=new Map(); (json.images||[]).forEach((im,i)=>{if(im.bufferView!==undefined) imgViews.set(im.bufferView,i)});
 const enc=async(bytes,mime,maxS,q)=>{const bm=await createImageBitmap(new Blob([bytes],{type:mime}));const sc=Math.min(1,maxS/Math.max(bm.width,bm.height));const w=Math.round(bm.width*sc),h=Math.round(bm.height*sc);const c=new OffscreenCanvas(w,h);c.getContext('2d').drawImage(bm,0,0,w,h);const b=await c.convertToBlob({type:'image/jpeg',quality:q});return [new Uint8Array(await b.arrayBuffer()),bm.width+'->'+w]};
 const parts=[]; let pos=0; const info=[];
 for(let v=0; v<json.bufferViews.length; v++){const bvw=json.bufferViews[v]; let bytes=bin.subarray(bvw.byteOffset||0,(bvw.byteOffset||0)+bvw.byteLength);
  if(imgViews.has(v)){const ii=imgViews.get(v), im=json.images[ii]; const isN=normImgs.has(ii), isMR=mrImgs.has(ii);
    const [nb,dim]=await enc(bytes,im.mimeType||'image/png', isN?2048: isMR?256:4096, isN?.88:.9); info.push((isN?'N':isMR?'MR':'C')+' '+dim+' '+bytes.length+'->'+nb.length); bytes=nb; im.mimeType='image/jpeg';}
  const pad=(4-(pos%4))%4; if(pad){parts.push(new Uint8Array(pad)); pos+=pad;}
  bvw.byteOffset=pos; bvw.byteLength=bytes.length; parts.push(bytes); pos+=bytes.length;}
 const pad=(4-(pos%4))%4; if(pad){parts.push(new Uint8Array(pad));pos+=pad}
 json.buffers=[{byteLength:pos}];
 let js=new TextEncoder().encode(JSON.stringify(json)); const jp=(4-(js.length%4))%4; const js2=new Uint8Array(js.length+jp).fill(0x20); js2.set(js);
 const total=12+8+js2.length+8+pos; const out=new Uint8Array(total); const o=new DataView(out.buffer);
 o.setUint32(0,0x46546C67,true);o.setUint32(4,2,true);o.setUint32(8,total,true);o.setUint32(12,js2.length,true);o.setUint32(16,0x4E4F534A,true);out.set(js2,20);
 let p=20+js2.length; o.setUint32(p,pos,true);o.setUint32(p+4,0x004E4942,true);p+=8; for(const pt of parts){out.set(pt,p);p+=pt.length}
 const cs=new Blob([out]).stream().pipeThrough(new CompressionStream('gzip')); window.__gzb=new Uint8Array(await new Response(cs).arrayBuffer());
 return JSON.stringify([info, total, __gzb.length, Math.ceil(__gzb.length/(window.__CS||180000)), json.animations.length]);};
window.__gzc=i=>{const s=__gzb.subarray(i*(window.__CS||180000),(i+1)*(window.__CS||180000));let b='';for(let k=0;k<s.length;k+=8192)b+=String.fromCharCode.apply(null,s.subarray(k,k+8192));return 'GZ'+i+':'+btoa(b)+'"'+'x'.repeat(Math.max(0,200000-s.length))};
window.__exportReady=async()=>{ const d=window.__resp.filter(r=>/download_with_name/.test(r.u)).pop(); if(!d) return 'not yet '+((window.__resp.filter(r=>/progress/.test(r.u)).pop()||{t:''}).t.match(/"progress":\d+/)||[''])[0]; window.__mu=JSON.parse(d.t).data.model_url; return await __prepGLB(window.__mu); };
'xok'

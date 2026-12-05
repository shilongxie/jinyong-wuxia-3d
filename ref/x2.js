if(!window.__hooked){window.__hooked=1;window.__resp=[];const of=window.fetch;window.fetch=async function(...a){const r=await of.apply(this,a);try{const u=(a[0]&&a[0].url)||String(a[0]);if(/download_with_name|progress|export/.test(u)){r.clone().text().then(t=>window.__resp.push({u,t}))}}catch(e){}return r};
const oo=XMLHttpRequest.prototype.open,os=XMLHttpRequest.prototype.send;XMLHttpRequest.prototype.open=function(m,u,...r){this.__u=u;return oo.call(this,m,u,...r)};XMLHttpRequest.prototype.send=function(...a){this.addEventListener('load',()=>{try{if(/download_with_name|progress|export/.test(this.__u))window.__resp.push({u:String(this.__u),t:this.responseText})}catch(e){}});return os.apply(this,a)};}
// 只取出 wpn 开头的动作：按骨骼名存关键帧
window.__animOnly=async(url,prefix='wpn')=>{
 const ab=await (await fetch(url)).arrayBuffer(); const dv=new DataView(ab);
 let off=12,json,bin; while(off<ab.byteLength){const len=dv.getUint32(off,true),type=dv.getUint32(off+4,true);const data=new Uint8Array(ab,off+8,len); if(type===0x4E4F534A) json=JSON.parse(new TextDecoder().decode(data)); else bin=data; off+=8+len;}
 const acc=i=>{const a=json.accessors[i],bv=json.bufferViews[a.bufferView];const n={SCALAR:1,VEC3:3,VEC4:4}[a.type];const o=(bv.byteOffset||0)+(a.byteOffset||0);return new Float32Array(bin.buffer.slice(bin.byteOffset+o,bin.byteOffset+o+a.count*n*4));};
 const b64=f=>{const u=new Uint8Array(f.buffer);let s='';for(let k=0;k<u.length;k+=8192)s+=String.fromCharCode.apply(null,u.subarray(k,k+8192));return btoa(s)};
 const out=[];
 for(const an of json.animations){ if(!an.name.toLowerCase().startsWith(prefix)) continue;
   out.push({name:an.name,ch:an.channels.map(c=>{const sm=an.samplers[c.sampler];return {node:json.nodes[c.target.node].name,path:c.target.path,interp:sm.interpolation||'LINEAR',t:b64(acc(sm.input)),v:b64(acc(sm.output))}})}); }
 const txt=JSON.stringify(out); const cs=new Blob([txt]).stream().pipeThrough(new CompressionStream('gzip')); window.__gzb=new Uint8Array(await new Response(cs).arrayBuffer());
 return JSON.stringify([out.map(o=>o.name.slice(0,30)), txt.length, __gzb.length, Math.ceil(__gzb.length/180000)]);};
window.__gzc=i=>{const S=180000;const s=__gzb.subarray(i*S,(i+1)*S);let b='';for(let k=0;k<s.length;k+=8192)b+=String.fromCharCode.apply(null,s.subarray(k,k+8192));return 'GZ'+i+':'+btoa(b)+'"'+'x'.repeat(Math.max(0,200000-s.length))};
window.__ready=async(p)=>{const d=__resp.filter(r=>/download_with_name/.test(r.u)).pop(); if(!d) return 'not yet '+((__resp.filter(r=>/progress/.test(r.u)).pop()||{t:''}).t.match(/"progress":\d+/)||[''])[0]; return await __animOnly(JSON.parse(d.t).data.model_url,p)};
'x2ok'

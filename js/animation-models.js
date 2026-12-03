/* Approved anime roster: the same artwork is driven by a cutout skeleton.
 * Keep every original fighter/skill definition for later model completion. */
(function () {
 const version='20261203-anime1';
 const originals=WX.CHARS.slice();
 WX.ALL_CHARS=originals;
 const native={
  qiaofeng:{animationSet:'anime'},
  duanyu:{animationSet:'anime'}
 };
 WX.ANIM_MODELS={};
 WX.CHARS=Object.keys(native).map(id=>{
  const def=originals.find(d=>d.id===id);
  if(!def)throw Error('缺少原生人物技能数据：'+id);
  const entry=native[id],url='assets/anime/rig.json?v='+version;
  WX.ANIM_MODELS[id]=url;
  return {...def,model:{spriteRig:true,runtimeRetargeting:false,url,
   metadata:url,
   portraits:{bust:'assets/anime/portraits/'+id+'-bust.webp?v='+version,full:'assets/anime/portraits/'+id+'-full.webp?v='+version,roar:'assets/anime/portraits/'+id+'-roar.webp?v='+version},
   height:1.75,forward:'+z',transform:{pos:[0,0,0],rot:[0,90,0],scale:1},
   ...entry}};
 });
 WX.UNAVAILABLE_CHARS=originals.filter(d=>!native[d.id]);
 WX.NATIVE_RELEASE={version,playable:WX.CHARS.map(d=>d.id),pending:WX.UNAVAILABLE_CHARS.map(d=>d.id)};
})();

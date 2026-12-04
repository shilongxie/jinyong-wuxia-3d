/* Playable anime roster: each character uses its own Blender-rendered atlas.
 * Keep every original fighter/skill definition for later model completion. */
(function () {
 const version='20261203-toon-game1';
 const originals=WX.CHARS.slice();
 WX.ALL_CHARS=originals;
 const native={
  qiaofeng:{animationSet:'toon-native-4',ghostFrame:{scale:[1.0011918951,1.8772348033],center:[.4742432735,.0333333333]}},
  duanyu:{animationSet:'toon-native-4',ghostFrame:{scale:[1.2631578947,2.3684210526],center:[.5149446494,.13]}}
 };
 WX.ANIM_MODELS={};
 WX.CHARS=Object.keys(native).map(id=>{
  const def=originals.find(d=>d.id===id);
  if(!def)throw Error('缺少原生人物技能数据：'+id);
  const entry=native[id],url='assets/toon-b/manifest.json?v='+version;
  WX.ANIM_MODELS[id]=url;
  return {...def,model:{spriteRig:true,spriteAtlas:true,runtimeRetargeting:false,url,
   metadata:url,
   portraits:{bust:'assets/toon-b/portraits/'+id+'-bust.webp?v='+version,full:'assets/toon-b/portraits/'+id+'-full.webp?v='+version,roar:'assets/anime/portraits/'+id+'-roar.webp?v='+version},
   height:1.75,forward:'+z',transform:{pos:[0,0,0],rot:[0,90,0],scale:1},
   ...entry}};
 });
 WX.UNAVAILABLE_CHARS=originals.filter(d=>!native[d.id]);
 WX.NATIVE_RELEASE={version,playable:WX.CHARS.map(d=>d.id),pending:WX.UNAVAILABLE_CHARS.map(d=>d.id)};
})();

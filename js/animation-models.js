/* Native character release: only own-model, offline-merged motions are playable.
 * Keep every original fighter/skill definition for later model completion. */
(function () {
 const version='20261203-nativegame';
 const originals=WX.CHARS.slice();
 WX.ALL_CHARS=originals;
 const native={
  qiaofeng:{animationSet:'unarmed'},
  limochou:{animationSet:'sword',weapon:{url:'assets/models/weapons/limochou_weapon.glb?v=20261202-rig4',bone:'mixamorigRightHand',pos:[0,7,0],rot:[0,30,-90],scale:100}}
 };
 WX.ANIM_MODELS={};
 WX.CHARS=Object.keys(native).map(id=>{
  const def=originals.find(d=>d.id===id);
  if(!def)throw Error('缺少原生人物技能数据：'+id);
  const entry=native[id],url='assets/models/chars/'+id+'.glb?v='+version;
  WX.ANIM_MODELS[id]=url;
  return {...def,model:{native:true,runtimeRetargeting:false,url,
   metadata:'assets/models/chars/'+id+'.json?v='+version,
   portraits:{bust:'assets/portraits/native-'+id+'.webp?v=20261203-nativegame',full:'assets/portraits/native-'+id+'-full.webp?v=20261203-nativegame'},
   height:1.75,forward:'+z',transform:{pos:[0,0,0],rot:[0,90,0],scale:1},
   ...entry}};
 });
 WX.UNAVAILABLE_CHARS=originals.filter(d=>!native[d.id]);
 WX.NATIVE_RELEASE={version,playable:WX.CHARS.map(d=>d.id),pending:WX.UNAVAILABLE_CHARS.map(d=>d.id)};
})();

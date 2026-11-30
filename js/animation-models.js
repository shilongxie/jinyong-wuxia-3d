/* Blender-baked Mixamo clips. Authored meshes/weights remain unchanged. */
(function(){
WX.ANIM_MODELS={};
for(const id of ['duanyu','duanyanqing','limochou','liqiushui','daiqisi','jinlun','qiaofeng','meichaofeng','hooded_knight','golden_warrior'])WX.ANIM_MODELS[id]='assets/models/game/v3/'+id+'.glb';
for(const d of WX.CHARS)if(d.model&&WX.ANIM_MODELS[d.id])d.model={...d.model,url:WX.ANIM_MODELS[d.id],baked:true,useClips:false};
})();

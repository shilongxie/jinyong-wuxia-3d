/* Local trial skins: no permanent Jin Yong character assignment. */
if (new URLSearchParams(location.search).get('modelTrial') === '1') {
  [['hooded_knight','兜帽骑士',false],['golden_warrior','金甲战士',true]].forEach(([id,name,ownWeapon],i)=>{
    WX.CHARS[i] = {...WX.CHARS[i], name, model:{url:'assets/models/game/'+id+'.glb',ownWeapon,height:1.15}};
  });
  addEventListener('load',()=>{
    document.getElementById('enterBtn').click();
    const first=new URLSearchParams(location.search).get('modelFirst')==='1'?1:0;
    document.querySelector('#grid [data-i="'+first+'"]').click();
    document.querySelector('#grid [data-i="'+(1-first)+'"]').click();
    document.getElementById('startBtn').click();
  });
}

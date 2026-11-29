/* Additional playable fighters. Original Jin Yong roster remains available. */
(function(){
const extras=[['hooded_knight','兜帽骑士',0],['golden_warrior','金甲武士',1]];
extras.forEach(([id,name,base])=>WX.CHARS.push({...WX.CHARS[base],id,name,book:'new',title:base?'双手大剑':'幽影骑士',model:{url:'assets/models/game/'+(base?'golden_warrior_grounded':'hooded_knight')+'.glb',ownWeapon:!!base,twoHand:!!base,height:1.15}}));
  // The trial warrior uses his swords, rather than Duan Yanqing's staff/finger moves.
  const gold = WX.CHARS.at(-1);
  const cut = (f, heavy, opts={}) => {
    const dur=heavy?48:36, contact=heavy?33:25;
    WX.act(f,dur,'sword',{[contact]:()=>WX.melee(f,{
      basic:heavy?2:1, dmg:heavy?52:27, reach:heavy?1.3:1.15,
      r:heavy?.82:.65, stun:heavy?30:16, kb:heavy?.4:.08,
      life:5,cat:'sword',fx:'slash',color:'#ffe3a0',...opts
    })},{clip:heavy?'swordHeavy':'swordLight',cancel:dur-2,move:WX.lunge(f,10,.12)});
  };
  Object.assign(gold,{
    weapon:'sword',title:'双手大剑',desc:'双手握持大剑，蓄势下劈与突进斩。',
    quote:'重剑在手，破阵而出。',basicLabels:['轻斩','重斩'],basic:(f,heavy)=>cut(f,heavy),
    skills:[
      {name:'大剑横斩',cd:2.6,ai:'near',desc:'近身大剑挥砍',use:f=>cut(f,false,{dmg:58,reach:1.35,r:.85})},
      {name:'破阵重斩',cd:4,ai:'near',desc:'蓄势劈斩，命中击退',use:f=>cut(f,true,{dmg:85,kb:.5})},
      {name:'突进斩',cd:3.9,ai:'mid',desc:'踏步接近，挥剑斩击',use:f=>{cut(f,false,{dmg:62,reach:1.45});f.action.move=WX.lunge(f,16,.24);}},
      {name:'大剑招架',cd:6,ai:'def',desc:'大剑护身，暂时减伤',use:f=>{f.setBuff('armor',150,.4);cut(f,false,{dmg:32,kb:.2});}}
    ],
    mini:{name:'破甲斩',desc:'一记强力挥砍',use:f=>cut(f,true,{dmg:110,reach:1.5,r:.95})},
    ult:{name:'金甲破军',desc:'蓄力挥剑，斩出金色剑气',use:f=>{
      cut(f,true,{dmg:130,reach:1.55,r:1,unblock:true});
      const hit=Math.ceil(33*1.3),old=f.action.ev[hit];
      f.action.ev[hit]=()=>{old();WX.proj(f,{dmg:95,speed:.48,r:.5,fx:'swordwave',color:'#ffd875',cat:'sword',stun:28,kb:.3});};
    }}
  });
if(new URLSearchParams(location.search).get('modelTrial')==='1'){
  addEventListener('load',()=>{
    document.getElementById('enterBtn').click();
    const first=WX.CHARS.length-2+(new URLSearchParams(location.search).get('modelFirst')==='1'?1:0);const other=first===WX.CHARS.length-1?first-1:first+1;
    document.querySelector('#grid [data-i="'+first+'"]').click();
    document.querySelector('#grid [data-i="'+other+'"]').click();
    document.getElementById('startBtn').click();
  });
}
})();

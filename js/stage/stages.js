/* P4: only the two finished arenas are selectable. Other four follow P5. */
(function(){
WX.STAGES=[
 {id:'huashan',name:'华山之巅',subtitle:'长空万里 · 剑问青山',mode:'grounded',height:12,radius:180,exposure:1,
  fog:0xc6d4df,density:.004,sun:0xfff2de,intensity:2.4,dir:[-.6,1,-.4],particles:'snow',home:['fengqingyang','linghuchong','yangguo','golden_warrior']},
 {id:'bamboo',name:'竹林幽径',subtitle:'风过竹海 · 掌落无声',mode:'pbr',exposure:.95,
  fog:0x789786,density:.018,sun:0xe7ffd7,intensity:1.8,dir:[.4,1,-.2],particles:'leaves',home:['duanyu','qiaofeng','xuzhu','hooded_knight']},
 {id:'legacy',name:'云海寺院',subtitle:'旧日擂台 · 秋枫依旧',mode:'legacy',exposure:.95}
];
})();

/* Real Chrome rendering and recordings of the production game, not generated frames. */
const {chromium}=require('playwright'),fs=require('node:fs/promises'),path=require('node:path'),assert=require('node:assert/strict'),{spawn}=require('node:child_process'),sharp=require('sharp');
const OUT='qa/anime',RAW='assets/models/source/anime-recordings',VERSION='20261203-anime1';
const FF='/Users/i9527/Library/Caches/ms-playwright/ffmpeg-1013/ffmpeg-mac';
const moves=[
 ['qiaofeng','light','轻拳三连','J 连按／按住',2.8],['qiaofeng','heavy','重掌浮空与追击','K → 前＋J',2.8],
 ['qiaofeng','qinlong','擒龙功','前＋L',2.6],['qiaofeng','jianlong','见龙在田','W＋L',2.8],
 ['qiaofeng','kanglong','亢龙有悔','L',2.6],['qiaofeng','kanglong_ex','亢龙有悔·EX','按住 L 至蓄满',3.2],
 ['qiaofeng','feilong','飞龙在天','空中＋L',2.8],['qiaofeng','blink','瞬身','U／摇杆双击',2.4],['qiaofeng','ult','降龙十八掌','三格内力＋I',6.0],
 ['duanyu','light','折扇三连','J 连按／按住',2.8],['duanyu','heavy','重击浮空与追击','K → 前＋J',2.8],
 ['duanyu','shaoshang','少商剑','L',2.6],['duanyu','shangyang','商阳剑','前＋L',2.8],
 ['duanyu','shaoze','少泽剑','W＋L',2.8],['duanyu','beiming','北冥神功','S＋L 迎击近身攻击',2.8],
 ['duanyu','blink','凌波微步','方向＋U／摇杆双击',2.4],['duanyu','ult','六脉神剑','三格内力＋I',6.0]
];
function run(args){return new Promise((resolve,reject)=>{const p=spawn(FF,args);let err='';p.stderr.on('data',b=>err+=b);p.on('exit',c=>c?reject(Error(err)):resolve());});}
function encode(input,out,start,duration){return run(['-hide_banner','-loglevel','error','-y','-i',input,'-ss',String(Math.max(0,start)),'-t',String(duration),'-an','-r','25','-vf','scale=960:540','-c:v','libvpx-vp9','-deadline','realtime','-cpu-used','8','-threads','2','-b:v','850k',out]);}
const markerColors=Array.from({length:18},(_,i)=>[40+(i%3)*90,40+(Math.floor(i/3)%3)*90,40+Math.floor(i/9)*90]);
const only=process.env.QA_ONLY_MOVES?new Set(process.env.QA_ONLY_MOVES.split(',')):null;
async function timeline(input){
 const dir=path.join(RAW,'markers-'+Date.now());await fs.mkdir(dir,{recursive:true});
 await run(['-hide_banner','-loglevel','error','-y','-i',input,'-vf','crop=12:12:0:0','-r','25',path.join(dir,'%06d.png')]);
 const bounds={};let frame=0;
 for(const file of (await fs.readdir(dir)).sort()){
  const {data,info}=await sharp(path.join(dir,file)).removeAlpha().raw().toBuffer({resolveWithObject:true});
  const rgb=(x,y)=>[...data.subarray((y*info.width+x)*3,(y*info.width+x)*3+3)];
  const border=[[0,0],[11,0],[0,11],[11,11]].every(([x,y])=>rgb(x,y).every(c=>c>205));
  if(border){const p=rgb(6,6),dist=markerColors.map(c=>c.reduce((sum,n,j)=>sum+(n-p[j])**2,0)),code=dist.indexOf(Math.min(...dist));if(dist[code]<1800){bounds[code]??={start:frame/25,end:frame/25};bounds[code].end=(frame+1)/25;}}
  frame++;
 }
 return bounds;
}
(async()=>{
 await fs.mkdir(OUT,{recursive:true});await fs.mkdir(RAW,{recursive:true});
 const browser=await chromium.launch({channel:'chrome',headless:true});let context;
 try{
  context=await browser.newContext({viewport:{width:1280,height:720},recordVideo:{dir:RAW,size:{width:1280,height:720}}});
  await context.addInitScript(()=>{try{localStorage.setItem('wuxia.quality','medium');localStorage.setItem('wuxia.stage','bamboo');}catch{}});
  const epoch=Date.now(),page=await context.newPage(),errors=[],segments=[];page.on('pageerror',e=>{errors.push(e.stack||e.message);console.error(e.stack||e.message);});
  await page.goto('http://localhost:8766/?v='+VERSION);await page.waitForFunction(()=>window.AnimeFighter&&WX.V?.stages);await page.evaluate(()=>WX.V.prepareFighters([0,1]));
  await page.locator('#enterBtn').click();await page.locator('#stageSelect').selectOption('bamboo');await page.locator('#startBtn').click();await page.waitForFunction(()=>WX.G.phase==='fight'&&__getViews().every(v=>v.ready),{timeout:60000});
  await page.locator('#muteBtn').click();
  await page.evaluate(()=>{document.getElementById('stage-caption').style.display='none';document.getElementById('arcade-progress').hidden=true;
   window.__normalAnimeAI=WX.AnimeCombat.ai;WX.AnimeCombat.ai=function(ai){if(ai.f.side===1){ai.f.input.mx=ai.f.input.my=0;ai.f.input.press={};ai.f.input.guard=ai.f.input.autoGuard=false;return;}return window.__normalAnimeAI(ai);};
   WX.EV.on('animeUltStrike',()=>{window.__demoStrikes=(window.__demoStrikes||0)+1;});
  });
  for(const [character,id,label,input,duration] of moves.filter(([character,id])=>!only||only.has(character+'-'+id))){
   await page.evaluate(({character,id})=>{
    WX.controls.reset();const G=WX.G;G.sel=character==='qiaofeng'?[0,1]:[1,0];WX.startMatch();G.phase='fight';G.banner=null;G.paused=false;G.stageLoading=false;G.ultIntro=G.cine=G.finisher=null;G.slow=G.hitstop=G.shake=G.flash=0;
    const [f,o]=G.F;f.p={x:-.65,y:0,z:0};o.p={x:.65,y:0,z:0};f.v=o.v={x:0,y:0,z:0};f.qi=100;o.qi=65;o.hitstun=10000;o.lastReact='hit_body';f.input=WX.IN[0];
    if(['shaoshang','shangyang','shaoze','feilong','blink'].includes(id)){f.p.x=-1.2;o.p.x=1.2;}
    if(['jianlong','shaoze'].includes(id)){o.p.y=.65;o.v={x:0,y:.06,z:0};}
    if(id==='feilong'){f.p.y=1.5;f.v={x:0,y:.025,z:0};}
    window.__demoId=id;window.__demoStart=performance.now();window.__demoStrikes=0;
   },{character,id});
   await page.waitForFunction(()=>__getViews().every(v=>v.ready));await page.waitForTimeout(180);
   const start=(Date.now()-epoch)/1000;
   await page.evaluate(({id,label,input,marker})=>{
    let mark=document.getElementById('qa-video-marker');if(!mark){mark=document.createElement('div');mark.id='qa-video-marker';Object.assign(mark.style,{position:'fixed',left:'0',top:'0',width:'12px',height:'12px',boxSizing:'border-box',border:'2px solid white',zIndex:999999,pointerEvents:'none'});document.body.append(mark);}mark.style.background='rgb('+marker.join(',')+')';
    const [f,o]=WX.G.F,A=WX.AnimeCombat;let title=document.getElementById('qa-demo-label');if(!title){title=document.createElement('div');title.id='qa-demo-label';Object.assign(title.style,{position:'fixed',left:'50%',bottom:'7%',transform:'translateX(-50%)',zIndex:25,color:'#fff3d3',background:'#100f17da',padding:'8px 18px',border:'1px solid #af945c',borderRadius:'8px',font:'18px serif',pointerEvents:'none'});document.body.append(title);}title.textContent=label+' · '+input;
    title.style.display=id==='ult'?'none':'';
    if(['jianlong','shaoze'].includes(id)){o.p.y=.8;o.v={x:0,y:.2,z:0};}
    if(id==='feilong'){f.p.y=1.8;f.v={x:0,y:.14,z:0};}
    if(id==='light'){WX.controls.held=true;WX.controls.fire('attack');}
    else if(id==='heavy'){A.heavy(f);setTimeout(()=>{f.input.forwardAttack=true;f.input.press.L=20;},480);}
    else if(id==='blink'){f.input.my=1;A.blink(f);}
    else if(id==='ult')A.ultimate(f);
    else if(id==='beiming'){A.special(f,3);setTimeout(()=>{WX.melee(o,{dmg:34,life:3,reach:.8,r:.7,stun:20,anime:true,noScale:true});},120);}
    else {const indices={qinlong:1,jianlong:2,kanglong:0,kanglong_ex:0,feilong:3,shaoshang:0,shangyang:1,shaoze:2};f.input.specialHeld=id==='kanglong_ex';if(id==='kanglong_ex')WX.controls.keys.add('KeyL');A.special(f,indices[id]);if(id==='kanglong_ex')setTimeout(()=>{WX.controls.keys.delete('KeyL');f.input.specialHeld=false;},1000);}
   },{id,label,input,marker:markerColors[segments.length]});
   const moment=({light:.45,heavy:.5,qinlong:.3,jianlong:.33,kanglong:.65,kanglong_ex:.98,feilong:.33,blink:.10,ult:1.5,shaoshang:.35,shangyang:.38,shaoze:.36,beiming:.25})[id]||.4;
   await page.waitForTimeout(moment*1000);await page.screenshot({path:`${OUT}/${character}-${id}.png`});
   await page.waitForTimeout(Math.max(0,duration-moment)*1000);await page.keyboard.up('KeyJ');await page.evaluate(()=>WX.controls.reset());
   const result=await page.evaluate(()=>({enemyHP:WX.G.F[1].hp,playerHP:WX.G.F[0].hp,strikes:window.__demoStrikes,frame:WX.G.frame}));
   if(id!=='blink')assert(result.enemyHP<1000,character+' '+id+' demo failed to connect');
   if(id==='ult')assert.equal(result.strikes,character==='qiaofeng'?18:7);
   segments.push({character,id,label,input,start,duration,result,file:`${character}-${id}.webm`,poster:`${character}-${id}.png`});console.log('Recorded',character,id,result.enemyHP);
  }
  await page.evaluate(()=>{
   document.getElementById('qa-demo-label')?.remove();document.getElementById('qa-video-marker').style.background='rgb(220,220,130)';WX.AnimeCombat.ai=window.__normalAnimeAI;WX.controls.reset();const G=WX.G;G.sel=[0,1];G.diff=0;WX.startMatch();G.phase='fight';G.banner=null;G.F[0].p={x:-1.2,y:0,z:0};G.F[1].p={x:1.2,y:0,z:0};
   window.__manualUpdate=WX.controls.update;WX.controls.update=function(){this.render();};
   window.__recordAI=new WX.AI(G.F[0],0);window.__recordTimer=setInterval(()=>{if(G.phase==='fight'&&!G.paused&&!G.cine&&!G.ultIntro)window.__recordAI.update();},1000/60);
  });await page.waitForFunction(()=>__getViews().every(v=>v.ready));await page.waitForTimeout(180);
  const fightStart=(Date.now()-epoch)/1000;await page.waitForTimeout(20000);await page.evaluate(()=>{clearInterval(window.__recordTimer);WX.controls.update=window.__manualUpdate;});
  await page.screenshot({path:OUT+'/fight-20s-end.png'});
  const status=await page.evaluate(()=>({metrics:WX.V.metrics,roster:WX.CHARS.map(d=>d.id),techniques:__getViews().map(v=>v.anime.technique),physicalIPhoneTested:false}));
  assert.deepEqual(errors,[]);const recording=await page.video().path();await context.close();context=null;
  const boundaries=await timeline(recording);for(let i=0;i<segments.length;i++){assert(boundaries[i],'missing video marker '+i);segments[i].wallStart=segments[i].start;segments[i].start=boundaries[i].start;}
  assert(boundaries[17],'missing fight recording marker');
  let allSegments=segments;if(only){const previous=JSON.parse(await fs.readFile(OUT+'/media.json','utf8'));const byId=new Map(previous.segments.map(s=>[s.character+'-'+s.id,s]));for(const s of segments)byId.set(s.character+'-'+s.id,s);allSegments=moves.map(([character,id])=>byId.get(character+'-'+id)).filter(Boolean);}
  const manifest={version:VERSION,technique:'same-artwork-cutout-skeleton',framesIndependentlyGenerated:false,errors,status,segments:allSegments,fight:{file:'fight-20s.webm',seconds:20,start:boundaries[17].start},rawRecording:recording,encoded:false};
  await fs.writeFile(OUT+'/media.json',JSON.stringify(manifest,null,2)+'\n');
  for(const seg of segments)await encode(recording,path.join(OUT,seg.file),seg.start,seg.duration);
  await encode(recording,OUT+'/fight-20s.webm',boundaries[17].start,20);
  manifest.encoded=true;delete manifest.rawRecording;await fs.writeFile(OUT+'/media.json',JSON.stringify(manifest,null,2)+'\n');
  console.log('PASS',segments.length,'move recordings and 20s real game fight',status);
 }finally{await context?.close();await browser.close();}
})().catch(e=>{console.error(e);process.exit(1);});

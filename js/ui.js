/* =====================================================================
 * ui.js —— 地面版：选人、键盘、触屏摇杆
 * ===================================================================== */
(function () {
const { G, EV, CHARS } = WX;
const $ = id => document.getElementById(id);
const inp = () => WX.IN[0];

/* 音乐和音效在 audio.js */

/* Five-button adapter keeps the existing frame-based core and match flow. */
const controls = WX.controls = new WX.Controls();
controls.drawSkill=icon;

/* 选人 */
const sel = [null, null]; let picking = 0;
const failedModels=new Set();
const nativeProgress=new Map();let arenaReady=false,arenaStarted=false;
const modeSelect=$('modeSelect');
const grid = $('grid');
const portrait=(d,mode)=>'<img src="'+(d.model?.portraits?.[mode]||(mode==='bust'?'assets/portraits/'+d.id+'.png':'img/'+d.id+'_full.webp'))+'" alt="'+d.name+'"'+(!d.model?.portraits&&mode==='bust'?' onerror="this.onerror=null;this.src=\'img/'+d.id+'_bust.webp\'"':'')+'>';
grid.innerHTML = CHARS.map((d, i) => '<button type="button" class="card" data-i="' + i + '"><span class="who"></span>' +
  (d.hidden ? '<span class="tag">隐世高手</span>' : '') + '<div class="face">' +
  (d.model ? portrait(d, 'bust') : '<img src="assets/portraits/'+d.id+'.png" alt="'+d.name+'" onload="this.nextElementSibling.hidden=true" onerror="this.remove()"><canvas width="160" height="160"></canvas>') +
  '</div><div class="n">' + d.name + '</div><div class="t">' + d.title + '</div><div class="st">' + '★'.repeat(d.stars) + '</div></button>').join('');
function skillArt(skill) {
  const name = skill.name;
  if (/龙/.test(name)) return ['dragon','#ffab60'];
  if (/剑|斩|刀/.test(name)) return ['sword','#b9e6ff'];
  if (/指|脉|针/.test(name)) return ['finger','#ffe095'];
  if (/冰|寒|雪|霜|生死/.test(name)) return ['ice','#9deeff'];
  if (/毒|蛇|蛛/.test(name)) return ['poison','#b6e58a'];
  return ['palm','#e8b7ff'];
}
function icon(canvas, skill) {
  const [shape,color] = skillArt(skill), c=canvas.getContext('2d');
  c.clearRect(0,0,32,32); c.strokeStyle=color;c.lineWidth=2;c.lineJoin='round';c.lineCap='round';
  const line=(...pts)=>{c.beginPath();c.moveTo(...pts[0]);for(const pt of pts.slice(1)) c.lineTo(...pt);c.stroke();};
  if (shape==='sword') {line([8,24],[22,7],[27,5],[26,11],[11,25]);line([7,20],[15,27]);line([10,24],[5,29]);}
  else if (shape==='finger') {line([8,28],[8,19],[16,13],[16,5],[19,4],[21,7],[21,15],[25,16],[25,23],[19,28],[8,28]);line([25,8],[29,6]);}
  else if (shape==='dragon') {line([5,26],[10,22],[18,24],[23,20],[20,15],[14,16],[10,13],[11,8],[16,5],[25,9],[28,7],[27,13],[20,12]);line([16,6],[15,3]);}
  else if (shape==='ice') {line([16,3],[23,13],[18,29],[9,17],[16,3],[16,24]);line([16,12],[26,15],[24,22],[18,29]);}
  else if (shape==='poison') {c.beginPath();c.arc(16,20,7,0,7);c.stroke();line([12,10],[16,5],[20,10]);}
  else {line([10,28],[5,17],[8,15],[12,20],[12,8],[15,6],[16,17],[18,5],[21,6],[20,17],[24,9],[27,11],[24,24],[19,28],[10,28]);}
}
function skillLabel(skill,prefix='') {
  return '<b><canvas class="skillIcon" width="32" height="32"></canvas>'+prefix+skill.name+'</b>';
}
function shortName(name) {
  const parts=name.split('·');
  return Array.from(parts.at(-1).replace(/[^\p{Script=Han}]/gu,'')).slice(0,2).join('') || '武功';
}
function padSkill(button,skill,label) {
  if (!skill) return;
  let art=button.querySelector('canvas');
  if (!art) { art=document.createElement('canvas');art.width=art.height=32;button.prepend(art); }
  icon(art,skill);
  button.querySelector('span').textContent=label||shortName(skill.name);
  button.title=skill.name;
  if (button.querySelector('.cd') && !button.querySelector('.seconds')) {
    const seconds=document.createElement('output');seconds.className='seconds';button.append(seconds);
  }
}
const schools={duanyu:'大理段氏',duanyanqing:'大理段氏',qiaofeng:'丐帮',xuzhu:'逍遥派',murong:'姑苏慕容',jiumozhi:'大轮寺',tonglao:'灵鹫宫',saodiseng:'少林寺',linghuchong:'华山派',fengqingyang:'华山剑宗',renwoxing:'日月神教',dongfang:'日月神教',yangguo:'古墓派',xiaolongnv:'古墓派',guojing:'丐帮',huangrong:'桃花岛',ouyangfeng:'白驼山',meichaofeng:'桃花岛',limochou:'古墓派',liqiushui:'逍遥派',daiqisi:'明教',jinlun:'密宗'};
function attributes(d){return '<div class="attributes">'+[['攻',d.pow/2.4],['速',d.spd/8],['防',d.hp/1800],['气',(d.stars||3)/5]].map(([n,v])=>'<span>'+n+'</span><i><em style="width:'+Math.round(Math.min(1,v)*100)+'%"></em></i>').join('')+'</div>';}
function showDetail(i) {
  const d = CHARS[i], detail = $('detail');
  if(!d||failedModels.has(d.id))return;
  $('selection-hero').innerHTML='<div class="hero-school">'+(schools[d.id]||d.title)+'</div><h2 class="hero-title cal">'+d.name+'</h2>'+attributes(d)+'<div class="hero-ult cal">'+d.ult.name+'</div>';
  if($('launch').hidden)WX.V.previewCharacter(i);
  detail.innerHTML = '<div class="figure">' + (d.model ? portrait(d, 'full') : '<canvas width="160" height="160"></canvas>') +
    '</div><div class="profile"><h3>' + d.name + ' <span class="sub">' + d.title + (d.hidden ? ' · 隐世高手' : '') +
    '</span></h3><div>' + d.desc + '</div><div class="stat">体力 ' + d.hp + ' · 力量 ' + Math.round(d.pow * 100) +
    ' · 速度 ' + d.spd + '</div>'+attributes(d)+'<div class="sk">' +
    d.skills.map(s => skillLabel(s) + '<span>' + s.desc + '（冷却 ' + s.cd + ' 秒）</span>').join('') +
    (d.mini ? skillLabel(d.mini,'小·') + '<span>' + d.mini.desc + '（一格能量）</span>' : '') +
    skillLabel(d.ult,'绝·') + '<span>' + d.ult.desc + '（消耗三格能量）</span></div></div>';
  const moves=d.skills.concat(d.mini ? [d.mini,d.ult] : [d.ult]);
  detail.querySelectorAll('.skillIcon').forEach((canvas,i)=>icon(canvas,moves[i]));
  if (!d.model) {
    const source = grid.querySelector('[data-i="' + i + '"] canvas');
    detail.querySelector('canvas').getContext('2d').drawImage(source, 0, 0);
  }
}
$('enterBtn').onclick = () => {
  WX.V.stages.cancelPending();
  $('launch').hidden = true;
  $('menu').classList.remove('hide');
  if(sel[0]===null)sel[0]=0;showDetail(sel[0]);refresh();
  $('menu').querySelector('button.on')?.focus({ preventScroll: true });
};
function refresh() {
  grid.querySelectorAll('.card').forEach(el => { const i = +el.dataset.i; el.classList.toggle('p1', sel[0] === i); el.classList.toggle('p2', sel[1] === i); const w = el.querySelector('.who'); w.textContent = sel[0] === i && sel[1] === i ? '1P·电脑' : sel[0] === i ? '1P' : sel[1] === i ? '电脑' : ''; el.setAttribute('aria-pressed', String(sel.includes(i))); });
  $('s0').textContent = sel[0] == null ? '未选' : CHARS[sel[0]].name; $('s1').textContent = sel[1] == null ? '未选' : CHARS[sel[1]].name;
  document.querySelectorAll('.slot').forEach(s => s.classList.toggle('cur', +s.dataset.s === picking)); $('startBtn').disabled = sel[0] == null || failedModels.has(CHARS[sel[0]]?.id) || (modeSelect.value==='duel'&&(sel[1]==null||failedModels.has(CHARS[sel[1]]?.id))) || (modeSelect.value==='arcade'&&CHARS.filter(d=>!failedModels.has(d.id)).length<2);
}
function assetError({id,error}={}){
 if(id){failedModels.add(id);const index=CHARS.findIndex(d=>d.id===id);if(index>=0){CHARS[index].available=false;const card=grid.querySelector('[data-i="'+index+'"]');if(card){card.disabled=true;card.hidden=true;card.style.display='none';card.setAttribute('aria-disabled','true');}for(let s=0;s<sel.length;s++)if(sel[s]===index)sel[s]=null;}}
 const output=$('assetError'),reason=/超时|timeout/i.test(error?.message||'')?'资源下载超时，请检查网络后刷新重试。':/404|Not Found/i.test(error?.message||'')?'模型文件暂不可用，请刷新后重试。':/fetch|network|HTTP/i.test(error?.message||'')?'模型下载未完成，请检查网络后刷新重试。':'模型或动作尚未准备好，请稍后重试。';
 output.hidden=false;output.textContent='人物加载失败：'+(CHARS.find(d=>d.id===id)?.name||'侠客')+'。'+reason;refresh();
}
EV.on('assetError',assetError);
function sceneError(id){
 const output=$('assetError');output.hidden=false;output.textContent='场景下载失败：'+WX.V.stages.def(id).name+'。请检查网络后重试，或选择其他场景。';refresh();
}
function showNativeProgress(){
 const output=$('vs-status');if(!output||$('vs-screen').hidden)return;
 const labels={metadata:'人物信息',model:'人物',gltf:'人物',weapon:'兵器',validate:'动作校验',validating:'动作校验'};
 output.textContent=G.sel.map(index=>{
  const d=CHARS[index],p=nativeProgress.get(d?.id);if(!d)return '';
  if(p?.done||p?.phase==='ready')return d.name+' 已就绪';
  const label=labels[p?.phase]||'准备中';
  if(p?.total>0)return d.name+' '+label+' '+Math.min(100,Math.round(p.loaded/p.total*100))+'%';
  if(p?.loaded>0)return d.name+' '+label+' '+(p.loaded/1048576).toFixed(1)+' MB';
  return d.name+' '+label+'…';
 }).filter(Boolean).join(' · ')+(arenaReady?'':arenaStarted?' · 场景加载中':' · 随后加载场景');
}
EV.on('assetProgress',progress=>{if(progress?.id){nativeProgress.set(progress.id,progress);showNativeProgress();}});
for(const [button,id]of [['newGold','golden_warrior'],['newHood','hooded_knight']]){
 const index=CHARS.findIndex(d=>d.id===id);$(button).hidden=index<0;$(button).style.display=index<0?'none':'';
 $(button).onclick=()=>{const card=grid.querySelector('[data-i="'+index+'"]');if(!card||card.disabled)return;picking=0;card.click();$('detail').scrollIntoView({block:'nearest',behavior:'smooth'});};
}
grid.addEventListener('click', e => { const c = e.target.closest('.card'); if (!c||c.disabled) return; const i = +c.dataset.i;if(failedModels.has(CHARS[i].id))return; sel[modeSelect.value==='arcade'?0:picking] = i; showDetail(i); if (modeSelect.value==='duel' && picking === 0 && sel[1] == null) picking = 1; refresh(); });
document.querySelectorAll('.slot').forEach(s => s.addEventListener('click', () => { picking = +s.dataset.s; refresh(); }));
$('rndBtn').onclick=()=>{const choices=CHARS.map((d,i)=>failedModels.has(d.id)?-1:i).filter(i=>i>=0);if(!choices.length)return;const slot=modeSelect.value==='arcade'?0:1;sel[slot]=choices[Math.floor(Math.random()*choices.length)];showDetail(sel[slot]);refresh();};
modeSelect.onchange=()=>{$('roster-note').textContent=CHARS.map(d=>d.name).join(' · ')+(modeSelect.value==='arcade'?'｜三场递进挑战，每场三局两胜':'｜自由对决，三局两胜');if(arcade.state!=='select'&&Number.isFinite(arcade.baseDiff))G.diff=arcade.baseDiff;arcade.cancel();picking=0;$('menu').classList.toggle('mode-arcade',modeSelect.value==='arcade');$('menu').classList.toggle('mode-duel',modeSelect.value==='duel');$('rndBtn').textContent=modeSelect.value==='arcade'?'随机侠客':'随机对手';refresh();};
document.querySelectorAll('#diffRow .b').forEach(b => b.onclick = () => { G.diff = +b.dataset.d; document.querySelectorAll('#diffRow .b').forEach(x => x.classList.toggle('on', x === b)); });
let matchRequest=0,lastOpponent=null,lastArena=null;
const stageSelect=$('stageSelect'),pauseStageSelect=$('pauseStageSelect');
const stageOptions=WX.STAGES.map(d=>'<option value="'+d.id+'">'+d.name+'</option>').join('');stageSelect.innerHTML='<option value="auto">随对手变化</option>'+stageOptions;pauseStageSelect.innerHTML=stageOptions;
try{const saved=localStorage.getItem('wuxia.stage');if(['auto',...WX.STAGES.map(d=>d.id)].includes(saved))stageSelect.value=saved;}catch(_){}
stageSelect.onchange=()=>{try{localStorage.setItem('wuxia.stage',stageSelect.value);}catch(_){}};
let arenaRequest=0;
async function loadArena(id,silent=false){
  const request=++arenaRequest;
  G.stageLoading=true;controls.reset();$('stage-loading').hidden=silent;$('stage-load-text').textContent='正在前往'+WX.V.stages.def(id).name+'…';
  try{return await WX.V.stages.load(id);}finally{if(request===arenaRequest){G.stageLoading=false;$('stage-loading').hidden=true;}}
}
function caption(){
 const d=WX.V.stages.current||WX.STAGES[0],el=$('stage-caption');
 el.querySelector('b').textContent=d.name;el.querySelector('small').textContent=d.subtitle;el.classList.remove('show');void el.offsetWidth;el.classList.add('show');pauseStageSelect.value=d.id;
}
pauseStageSelect.onchange=async()=>{await loadArena(pauseStageSelect.value);caption();};
EV.on('roundStart',()=>{if(G.round===1)caption();});
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
function fighterArt(i,mode='full'){
 const d=CHARS[i];if(d.model)return portrait(d,mode);
 const source=grid.querySelector('[data-i="'+i+'"] canvas');return '<img alt="'+d.name+'" src="'+source.toDataURL('image/png')+'">';
}
async function launchMatch(config){
 const request=++matchRequest,{p1,p2,difficulty}=config,d=CHARS[p1];
 if(!d||!CHARS[p2]||failedModels.has(d.id)||failedModels.has(CHARS[p2].id)){assetError({error:Error('请选择可用侠客。')});return false;}
 sel[0]=p1;sel[1]=p2;G.sel=[p1,p2];G.diff=difficulty;G.paused=false;$('assetError').hidden=true;
 for(const id of ['menu','endOv','pauseOv','endingOv'])$(id).classList.add('hide');
 WX.V.stopPreview();WX.toMenu();controls.skillIndex=0;controls.configure(d);$('menuBtn').style.display='none';
 const opp=CHARS[p2].id;let id=stageSelect.value;
 if(id==='auto'){
  if(config.total){if(config.index===0||!arcade.arenas){const used=new Set();arcade.arenas=arcade.ladder.map(i=>{const home=WX.V.stages.homeStageOf(CHARS[i].id);const chosen=!used.has(home)?home:(WX.STAGES.find(s=>s.id!=='legacy'&&!used.has(s.id))?.id||home);used.add(chosen);return chosen;});}id=arcade.arenas[config.index];}
  else{id=WX.V.stages.homeStageOf(opp);if(lastOpponent!==null&&lastOpponent!==opp&&id===lastArena)id=WX.STAGES.find(s=>s.id!=='legacy'&&s.id!==lastArena).id;}
 }
 const stage=WX.V.stages.def(id),vs=$('vs-screen');
 vs.innerHTML='<article class="vs-fighter">'+fighterArt(p1)+'<h2 class="cal">'+d.name+'</h2></article><article class="vs-fighter">'+fighterArt(p2)+'<h2 class="cal">'+CHARS[p2].name+'</h2></article><b class="vs-mark">VS</b><div class="vs-stage"><b class="cal">'+stage.name+'</b><small>'+(config.total?'第 '+(config.index+1)+' / '+config.total+' 战'+(config.boss?' · 最终决战':''):'三局两胜 · 自由对决')+'</small><small id="vs-status">正在准备双方侠客与场景…</small></div>';vs.hidden=false;
 arenaReady=false;arenaStarted=false;showNativeProgress();let deadline,loadingPhase='characters';
 try{
  const ready=(async()=>{
   await WX.V.prepareFighters([p1,p2]);
   if(request!==matchRequest)return;
   loadingPhase='scene';arenaStarted=true;showNativeProgress();
   const loaded=await loadArena(id,true);
   if(loaded?.id!==stage.id)throw Object.assign(Error('场景下载失败'),{stageId:id});
   if(request===matchRequest){arenaReady=true;showNativeProgress();}
  })();
  await Promise.race([Promise.all([ready,sleep(2000)]),new Promise((_,reject)=>{deadline=setTimeout(()=>reject(Object.assign(Error('对战资源加载超时，请检查网络后刷新重试。'),loadingPhase==='scene'?{stageId:id}:{})),90000);})]);
 }catch(error){
  if(request!==matchRequest)return false;
  ++matchRequest;++arenaRequest;WX.V.stages.cancelPending();
  vs.hidden=true;WX.toMenu();controls.reset();$('menu').classList.remove('hide');$('menuBtn').style.display='none';G.stageLoading=false;$('stage-loading').hidden=true;if(error.stageId)sceneError(error.stageId);else assetError({id:error.characterId,error});return false;
 }finally{clearTimeout(deadline);}
 if(request!==matchRequest)return false;
 $('vs-status').textContent='即将交锋';
 lastOpponent=opp;lastArena=WX.V.stages.current?.id||'legacy';vs.hidden=true;$('menuBtn').style.display='block';
 const progress=$('arcade-progress');progress.hidden=!config.total;progress.textContent=config.total?'江湖闯关 '+(config.index+1)+' / '+config.total+(config.boss?' · 最终决战':''):'';
 EV.emit('sfx','skill');WX.startMatch();return true;
}
const arcade=WX.arcade=new WX.ArcadeFlow({
 startMatch:launchMatch,
 win:async({index,total})=>{$('endT').textContent='胜！下一战 · '+(index+1)+' / '+total;$('endQ').textContent='「'+CHARS[sel[0]].quote+'」';$('endOv').classList.remove('hide');$('nextBtn').hidden=true;$('againBtn').hidden=true;await sleep(2500);},
 lose:({draw})=>{$('againBtn').hidden=false;$('againBtn').textContent=draw?'再分高下':'继续挑战';$('nextBtn').hidden=true;},
 ending:({player,bestCombo,total})=>{$('endOv').classList.add('hide');$('endingArt').innerHTML=fighterArt(player);$('endingArt').querySelector('img').className='ending-portrait';$('endingName').textContent=CHARS[player].name;$('endingText').textContent='连胜 '+total+' 场对决 · 最高 '+bestCombo+' 连击。山河远阔，江湖因你再起传说。';$('endingOv').classList.remove('hide');$('arcade-progress').hidden=true;}
},CHARS);
async function go(){
 if(sel[0]===null||failedModels.has(CHARS[sel[0]]?.id)||(modeSelect.value==='duel'&&sel[1]===null))return;const confirm=++matchRequest;$('startBtn').disabled=true;WX.tryLockLandscape();WX.V.previewSalute();await sleep(800);if(confirm!==matchRequest)return;
 $('againBtn').hidden=false;$('againBtn').textContent='再 战';
 if(modeSelect.value==='arcade'){try{return await arcade.begin(sel[0],G.diff);}catch(error){assetError({error});return false;}}
 arcade.cancel();return launchMatch({p1:sel[0],p2:sel[1],difficulty:G.diff});
}
$('startBtn').onclick=go;
$('againBtn').onclick=()=>arcade.active?arcade.play():go();
$('nextBtn').onclick=()=>{sel[1]=(sel[1]+1)%CHARS.length;if(sel[1]===sel[0])sel[1]=(sel[1]+1)%CHARS.length;go();};
function toMenu() {
  if(arcade.state!=='select'&&Number.isFinite(arcade.baseDiff))G.diff=arcade.baseDiff;arcade.cancel();WX.V.stopPreview();$('vs-screen').hidden=true;$('arcade-progress').hidden=true;$('endingOv').classList.add('hide');
  ++matchRequest;G.stageLoading=false;$('stage-loading').hidden=true;
  G.paused=false;controls.reset(); WX.toMenu();
  for (const id of ['endOv','pauseOv']) $(id).classList.add('hide');
  $('menu').classList.remove('hide'); $('menuBtn').style.display = 'none';showDetail(sel[0]??0);refresh();
}

const moveLists={
 qiaofeng:[
 ['轻拳三连','J × 3／按住 J','连按或按住轻攻衔接三段；第三下击退'],
 ['重攻','K','上挑击飞；前＋轻攻或瞬身追上空中连打'],
 ['亢龙有悔','L（不推方向）','蓄力半秒突进推掌；持续按住 0.85 秒且有一格能量＝EX 破防'],
 ['擒龙功','前＋L／下＋L','两身位内隔空吸到身前，可接轻拳'],
 ['见龙在田','上＋L','上升掌法，金龙气柱对空'],
 ['飞龙在天','空中＋L','斜下方掌法，落地爆开冲击波'],
 ['瞬身','U／双击摇杆','消耗少量能量，闪至对手身后；第二次松手触发，空中可追击'],
 ['降龙十八掌','I／大招键','三格能量；首掌命中后连续十八掌演出，最后金龙合推']
 ],
 duanyu:[
 ['轻攻三连','J × 3／按住 J','近身两击 → 高踢；第三下击退'],
 ['重攻','K','上挑击飞；前＋轻攻或凌波微步追击'],
 ['少商剑','L／空中＋L','拇指射出粗短紫白剑气，中速高伤'],
 ['商阳剑','前＋L','食指快速连射三道剑气'],
 ['少泽剑','上＋L','斜向上剑气，对空拦截'],
 ['北冥神功','下＋L','半秒反击架势；近身命中触发反击，吸走一格能量'],
 ['凌波微步','方向＋U／双击摇杆','第二次拖动后松手定向；瞬移三个身位，三道淡青残影、六帧无敌'],
 ['六脉神剑','I／大招键','三格能量；六剑交叉连击，最后合一贯穿全屏']
 ]
};
function renderMoveList(){
 const current=G.F[0]?.def.id||CHARS[sel[0]??0]?.id;
 $('move-list').innerHTML=CHARS.filter(d=>moveLists[d.id]).map(d=>'<details class="move-character"'+(d.id===current?' open':'')+'><summary>'+d.name+' · 出招表</summary><table><tbody>'+moveLists[d.id].map(([name,input,desc])=>'<tr><th>'+name+'</th><td>'+input+'<span>'+desc+'</span></td></tr>').join('')+'</tbody></table></details>').join('');
}

function pause(value) {
  G.paused=value;controls.reset();if(value)renderMoveList();
  Object.keys(inp().press).forEach(k=>delete inp().press[k]);
  $('pauseOv').classList.toggle('hide',!value);
  $('menuBtn').style.display=value?'none':'block';
}
const qualitySelect = $('qualitySelect'); qualitySelect.value = WX.Quality.value;
qualitySelect.onchange = () => WX.Quality.set(qualitySelect.value);
$('showFPS').onchange=()=>{ $('perfBadge').hidden=!$('showFPS').checked; };
WX.V.onMetrics = m => {
  if(G.paused) $('renderStats').textContent = m.fps+' FPS · '+m.calls+' 绘制 · '+Math.round(m.triangles/1000)+' 千面';
  if(!$('perfBadge').hidden) $('perfBadge').textContent=m.fps+' FPS';
};
$('reselBtn').onclick=toMenu; $('pauseResel').onclick=toMenu;
$('menuBtn').onclick=()=>pause(true); $('resumeBtn').onclick=()=>pause(false);
addEventListener('keydown',e=>{
  if(e.code==='Escape' && !G.stageLoading && !e.repeat && ['intro','fight','ko'].includes(G.phase)) pause(!G.paused);
});
EV.on('matchEnd',({w})=>{
  WX.G.paused=false;
  $('nextBtn').hidden=w!==0;
  $('endT').textContent=w<0?'平　局':(w===0?'胜！ ':'败…… ')+G.F[w].def.name+' 胜出';
  $('endQ').textContent=w<0?'不分高下，改日再战。':'「'+G.F[w].def.quote+'」';
  $('endFighters').innerHTML=G.F.map((f,i)=>'<article class="resultCard">'+
    (f.def.model?portrait(f.def,'bust'):'<canvas width="160" height="160"></canvas>')+
    '<h3 class="cal">'+f.def.name+' · '+(w<0?'平':w===i?'胜':'负')+'</h3><p>'+
    G.wins[i]+' 回合胜 · 最高 '+G.bestCombo[i]+' 连击</p></article>').join('');
  G.F.forEach((f,i)=>{
    const canvas=$('endFighters').children[i].querySelector('canvas');
    if(canvas)canvas.getContext('2d').drawImage(grid.querySelector('[data-i="'+G.sel[i]+'"] canvas'),0,0);
  });
  $('endOv').classList.remove('hide');$('menuBtn').style.display='none';
  if(arcade.active)arcade.result(w,G.bestCombo[0]);
});
function title(){toMenu();$('menu').classList.add('hide');WX.V.stopPreview();$('launch').hidden=false;}
$('titleBtn').onclick=title;$('endingTitle').onclick=title;$('endingSelect').onclick=toMenu;$('endingAgain').onclick=()=>{G.diff=arcade.baseDiff??1;arcade.begin(sel[0],G.diff);};
$('rndBtn').textContent='随机侠客';
renderMoveList();
refresh();
if (!window.THREE) { $('detail').innerHTML = '<b style="color:#ff8a6a">3D 引擎没能加载（需要联网加载 three.js），请刷新重试。</b>'; return; }
WX.V.init();
// Start the small native release while the title is visible, before first-click audio.
WX.V.prepareFighters(CHARS.map((_,index)=>index)).catch(error=>assetError({id:error.characterId,error}));
const procedural = [...grid.querySelectorAll('.card canvas')].map(canvas => ({
  def: CHARS[+canvas.closest('.card').dataset.i], canvas
}));
WX.V.renderPortraits(procedural);
showDetail(0);
})();

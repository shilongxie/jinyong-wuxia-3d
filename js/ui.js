/* =====================================================================
 * ui.js —— 地面版：选人、键盘、触屏摇杆
 * ===================================================================== */
(function () {
const { G, EV, CHARS } = WX;
const $ = id => document.getElementById(id);
const inp = () => WX.IN[0];

/* 音乐和音效在 audio.js */

/* 键盘：WASD 移动（W 靠近、S 远离、A/D 绕圈）· 空格 升 · C 降 · Shift 冲刺 · F 防御 · J 拳 · K 腿 · U/I/O 武功 · L 绝技 */
const keys = new Set();
const PRESS = { KeyJ: 'L', KeyK: 'H', KeyU: 'S0', KeyI: 'S1', KeyO: 'S2', KeyP: 'S3', KeyY: 'S4', KeyL: 'U', KeyM: 'M', KeyN: 'M', ShiftLeft: 'D', ShiftRight: 'D' };
function syncKeys() { const i = inp(); if (joy.active) return; i.mx = (keys.has('KeyD') || keys.has('ArrowRight') ? 1 : 0) - (keys.has('KeyA') || keys.has('ArrowLeft') ? 1 : 0); i.my = (keys.has('KeyW') || keys.has('ArrowUp') ? 1 : 0) - (keys.has('KeyS') || keys.has('ArrowDown') ? 1 : 0); i.up = keys.has('Space'); i.down = keys.has('KeyC'); i.guard = keys.has('KeyF'); }
addEventListener('keydown', e => { if (G.phase === 'select' || G.paused) return; const watched = PRESS[e.code] || ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'Space', 'KeyC', 'KeyF', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code); if (!watched) return; e.preventDefault(); keys.add(e.code); if (PRESS[e.code] && !e.repeat) inp().press[PRESS[e.code]] = WX.INPUT_BUFFER; syncKeys(); });
addEventListener('keyup', e => { keys.delete(e.code); syncKeys(); });
addEventListener('blur', () => { keys.clear(); syncKeys(); });

/* 触屏：左边浮动摇杆，右边按键 */
if (matchMedia('(pointer:coarse)').matches || 'ontouchstart' in window) document.body.classList.add('touch');
const joy = { active: false, id: null, x: 0, y: 0 }, jz = $('joy'), knob = $('knob');
jz.addEventListener('pointerdown', e => { e.preventDefault(); joy.active = true; joy.id = e.pointerId; const r = jz.getBoundingClientRect(); joy.x = e.clientX; joy.y = e.clientY; try { jz.setPointerCapture(e.pointerId); } catch (_) { }
  knob.style.left = (e.clientX - r.left) + 'px'; knob.style.top = (e.clientY - r.top) + 'px'; knob.classList.add('on'); });
jz.addEventListener('pointermove', e => { if (!joy.active || e.pointerId !== joy.id) return; const dx = e.clientX - joy.x, dy = e.clientY - joy.y, L = Math.hypot(dx, dy), m = Math.min(1, L / 48), a = Math.atan2(dy, dx);
  const i = inp(); i.mx = Math.cos(a) * m; i.my = -Math.sin(a) * m; knob.style.transform = 'translate(-50%,-50%) translate(' + Math.cos(a) * m * 40 + 'px,' + Math.sin(a) * m * 40 + 'px)'; });
const joyEnd = () => { joy.active = false; const i = inp(); i.mx = 0; i.my = 0; knob.style.transform = 'translate(-50%,-50%)'; knob.classList.remove('on'); };
['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => jz.addEventListener(t, joyEnd));
document.querySelectorAll('#pad .k').forEach(el => {
  const h = el.dataset.h, k = el.dataset.k;
  el.addEventListener('pointerdown', e => { e.preventDefault(); try { el.setPointerCapture(e.pointerId); } catch (_) { } el.classList.add('pressed'); if (h) inp()[h] = true; else inp().press[k] = WX.INPUT_BUFFER; });
  const up = () => { el.classList.remove('pressed'); if (h) inp()[h] = false; };
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => el.addEventListener(t, up)); el.addEventListener('contextmenu', e => e.preventDefault());
});

/* iPhone Safari 会无视 user-scalable=no：摇杆+按键两指同按被当成"双指缩放"，连点被当成"双击放大"，
   页面一放大就触发 pointercancel，按键全部失灵。这里把这些系统手势全部拦掉（菜单 .ov 里仍可上下滚动） */
const inPlay = e => !!(e.target.closest && e.target.closest('#pad, #c3, #hud'));
['gesturestart', 'gesturechange', 'gestureend'].forEach(t => document.addEventListener(t, e => e.preventDefault(), { passive: false }));
document.addEventListener('touchstart', e => { if (e.touches.length > 1 || inPlay(e)) e.preventDefault(); }, { passive: false });
document.addEventListener('touchmove', e => { if (e.touches.length > 1 || inPlay(e)) e.preventDefault(); }, { passive: false });
document.addEventListener('touchend', e => { if (inPlay(e)) e.preventDefault(); }, { passive: false });
document.addEventListener('dblclick', e => e.preventDefault(), { passive: false });

/* 选人 */
const sel = [null, null]; let picking = 0;
const grid = $('grid');
const portrait = (d, mode) => '<img src="img/' + d.id + '_' + mode + '.webp" alt="">';
grid.innerHTML = CHARS.map((d, i) => '<button type="button" class="card" data-i="' + i + '"><span class="who"></span>' +
  (d.hidden ? '<span class="tag">隐世高手</span>' : '') + '<div class="face">' +
  (d.model ? portrait(d, 'bust') : '<canvas width="160" height="160"></canvas>') +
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
function showDetail(i) {
  const d = CHARS[i], detail = $('detail');
  detail.innerHTML = '<div class="figure">' + (d.model ? portrait(d, 'full') : '<canvas width="160" height="160"></canvas>') +
    '</div><div class="profile"><h3>' + d.name + ' <span class="sub">' + d.title + (d.hidden ? ' · 隐世高手' : '') +
    '</span></h3><div>' + d.desc + '</div><div class="stat">体力 ' + d.hp + ' · 力量 ' + Math.round(d.pow * 100) +
    ' · 速度 ' + d.spd + '</div><div class="sk">' +
    d.skills.map(s => skillLabel(s) + '<span>' + s.desc + '（冷却 ' + s.cd + ' 秒）</span>').join('') +
    (d.mini ? skillLabel(d.mini,'小·') + '<span>' + d.mini.desc + '（平A攒满一格）</span>' : '') +
    skillLabel(d.ult,'绝·') + '<span>' + d.ult.desc + '（内力满）</span></div></div>';
  const moves=d.skills.concat(d.mini ? [d.mini,d.ult] : [d.ult]);
  detail.querySelectorAll('.skillIcon').forEach((canvas,i)=>icon(canvas,moves[i]));
  if (!d.model) {
    const source = grid.querySelector('[data-i="' + i + '"] canvas');
    detail.querySelector('canvas').getContext('2d').drawImage(source, 0, 0);
  }
}
$('enterBtn').onclick = () => {
  $('launch').hidden = true;
  $('menu').classList.remove('hide');
  $('menu').querySelector('button.on').focus({ preventScroll: true });
};
function refresh() {
  grid.querySelectorAll('.card').forEach(el => { const i = +el.dataset.i; el.classList.toggle('p1', sel[0] === i); el.classList.toggle('p2', sel[1] === i); const w = el.querySelector('.who'); w.textContent = sel[0] === i && sel[1] === i ? '1P·电脑' : sel[0] === i ? '1P' : sel[1] === i ? '电脑' : ''; el.setAttribute('aria-pressed', String(sel.includes(i))); });
  $('s0').textContent = sel[0] == null ? '未选' : CHARS[sel[0]].name; $('s1').textContent = sel[1] == null ? '未选' : CHARS[sel[1]].name;
  document.querySelectorAll('.slot').forEach(s => s.classList.toggle('cur', +s.dataset.s === picking)); $('startBtn').disabled = sel[0] == null || sel[1] == null;
}
$('newGold').onclick=()=>{picking=0;grid.querySelector('[data-i="'+CHARS.findIndex(d=>d.id==='golden_warrior')+'"]').click();$('detail').scrollIntoView({block:'nearest',behavior:'smooth'});};
$('newHood').onclick=()=>{picking=0;grid.querySelector('[data-i="'+CHARS.findIndex(d=>d.id==='hooded_knight')+'"]').click();$('detail').scrollIntoView({block:'nearest',behavior:'smooth'});};
grid.addEventListener('click', e => { const c = e.target.closest('.card'); if (!c) return; const i = +c.dataset.i; sel[picking] = i; showDetail(i); if (picking === 0 && sel[1] == null) picking = 1; refresh(); });
document.querySelectorAll('.slot').forEach(s => s.addEventListener('click', () => { picking = +s.dataset.s; refresh(); }));
$('rndBtn').onclick = () => { sel[1] = Math.floor(Math.random() * CHARS.length); showDetail(sel[1]); refresh(); };
document.querySelectorAll('#diffRow .b').forEach(b => b.onclick = () => { G.diff = +b.dataset.d; document.querySelectorAll('#diffRow .b').forEach(x => x.classList.toggle('on', x === b)); });
function go() {
  const d=CHARS[sel[0]];
  G.sel = [...sel]; G.paused=false;
  ['L','H'].forEach((key,i)=>{const b=document.querySelector('#pad [data-k="'+key+'"]');if(d.basicLabels)padSkill(b,{name:'剑斩'},d.basicLabels[i]);else{b.querySelector('canvas')?.remove();b.querySelector('span').textContent=i?'腿':'拳';}});
  for (const id of ['menu','endOv','pauseOv']) $(id).classList.add('hide');
  $('menuBtn').style.display = 'block';
  for (let i=0;i<5;i++) {
    const skill=d.skills[i], button=document.querySelector('[data-k="S'+i+'"]');
    button.style.visibility=skill?'visible':'hidden';
    padSkill(button,skill);
  }
  padSkill($('kU'),d.ult,'绝技');padSkill($('kM'),d.mini,'小绝');
  EV.emit('sfx','skill');WX.startMatch();
}
$('nextBtn').onclick=()=>{sel[1]=(sel[1]+1)%CHARS.length;if(sel[1]===sel[0])sel[1]=(sel[1]+1)%CHARS.length;refresh();go();};
$('startBtn').onclick = go; $('againBtn').onclick = go;
function toMenu() {
  G.paused=false; WX.toMenu();
  for (const id of ['endOv','pauseOv']) $(id).classList.add('hide');
  $('menu').classList.remove('hide'); $('menuBtn').style.display = 'none';
}
function pause(value) {
  G.paused=value;keys.clear();joyEnd();syncKeys();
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
  if(e.code==='Escape' && !e.repeat && ['intro','fight','ko'].includes(G.phase)) pause(!G.paused);
});
EV.on('matchEnd',({w})=>{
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
});
refresh();
if (!window.THREE) { $('detail').innerHTML = '<b style="color:#ff8a6a">3D 引擎没能加载（需要联网加载 three.js），请刷新重试。</b>'; return; }
WX.V.init();
const procedural = [...grid.querySelectorAll('.card canvas')].map(canvas => ({
  def: CHARS[+canvas.closest('.card').dataset.i], canvas
}));
WX.V.renderPortraits(procedural);
showDetail(0);
})();

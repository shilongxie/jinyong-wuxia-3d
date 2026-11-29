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
addEventListener('keydown', e => { if (G.phase === 'select') return; const watched = PRESS[e.code] || ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'Space', 'KeyC', 'KeyF', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code); if (!watched) return; e.preventDefault(); keys.add(e.code); if (PRESS[e.code] && !e.repeat) inp().press[PRESS[e.code]] = 8; syncKeys(); });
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
  el.addEventListener('pointerdown', e => { e.preventDefault(); try { el.setPointerCapture(e.pointerId); } catch (_) { } el.classList.add('pressed'); if (h) inp()[h] = true; else inp().press[k] = 8; });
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
function showDetail(i) {
  const d = CHARS[i], detail = $('detail');
  detail.innerHTML = '<div class="figure">' + (d.model ? portrait(d, 'full') : '<canvas width="160" height="160"></canvas>') +
    '</div><div class="profile"><h3>' + d.name + ' <span class="sub">' + d.title + (d.hidden ? ' · 隐世高手' : '') +
    '</span></h3><div>' + d.desc + '</div><div class="stat">体力 ' + d.hp + ' · 力量 ' + Math.round(d.pow * 100) +
    ' · 速度 ' + d.spd + '</div><div class="sk">' +
    d.skills.map(s => '<b>' + s.name + '</b><span>' + s.desc + '（冷却 ' + s.cd + ' 秒）</span>').join('') +
    (d.mini ? '<b>小·' + d.mini.name + '</b><span>' + d.mini.desc + '（平A攒满一格）</span>' : '') +
    '<b class="u">绝·' + d.ult.name + '</b><span>' + d.ult.desc + '（内力满）</span></div></div>';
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
grid.addEventListener('click', e => { const c = e.target.closest('.card'); if (!c) return; const i = +c.dataset.i; sel[picking] = i; showDetail(i); if (picking === 0 && sel[1] == null) picking = 1; refresh(); });
document.querySelectorAll('.slot').forEach(s => s.addEventListener('click', () => { picking = +s.dataset.s; refresh(); }));
$('rndBtn').onclick = () => { sel[1] = Math.floor(Math.random() * CHARS.length); showDetail(sel[1]); refresh(); };
document.querySelectorAll('#diffRow .b').forEach(b => b.onclick = () => { G.diff = +b.dataset.d; document.querySelectorAll('#diffRow .b').forEach(x => x.classList.toggle('on', x === b)); });
function go() { G.sel = [sel[0], sel[1]]; $('menu').classList.add('hide'); $('endOv').classList.add('hide'); $('menuBtn').style.display = 'block'; for (let i = 0; i < 5; i++) { const s = CHARS[sel[0]].skills[i], b = document.querySelector('[data-k="S' + i + '"]'); if (b) { b.style.visibility = s ? 'visible' : 'hidden'; if (s) $('kS' + i).textContent = s.name; } } EV.emit('sfx', 'skill'); WX.startMatch(); }
$('startBtn').onclick = go; $('againBtn').onclick = go;
const toMenu = () => { WX.toMenu(); $('endOv').classList.add('hide'); $('menu').classList.remove('hide'); $('menuBtn').style.display = 'none'; };
$('reselBtn').onclick = toMenu; $('menuBtn').onclick = toMenu;
EV.on('matchEnd', ({ w }) => { $('endT').textContent = w < 0 ? '平　局' : (w === 0 ? '胜！ ' : '败…… ') + G.F[w].def.name + ' 胜出'; $('endQ').textContent = w < 0 ? '不分高下，改日再战。' : '「' + G.F[w].def.quote + '」'; $('endOv').classList.remove('hide'); $('menuBtn').style.display = 'none'; });
refresh();
if (!window.THREE) { $('detail').innerHTML = '<b style="color:#ff8a6a">3D 引擎没能加载（需要联网加载 three.js），请刷新重试。</b>'; return; }
WX.V.init();
const procedural = [...grid.querySelectorAll('.card canvas')].map(canvas => ({
  def: CHARS[+canvas.closest('.card').dataset.i], canvas
}));
WX.V.renderPortraits(procedural);
showDetail(0);
})();

/* =====================================================================
 * audio.js —— 飞天版音乐与音效（全部现场合成，不用任何音频文件）
 *
 * 背景音乐：古筝 + 笛子 + 战鼓，羽调式五声音阶（A C D E G），每小节随机生成旋律，不会循环重复。
 *   随战况自动变化（0~3 级）：选人/开场 = 古筝慢拨；交手 = 加笛子旋律；有人血少或连击 = 加战鼓、提速；
 *   放绝技 = 锣声 + 鼓点密集。
 * 音效：拳脚闷响、刀剑破风、金铁交鸣（格挡/破招）、龙吟（降龙十八掌）、光束、锣（绝技）、倒地。
 *
 * 换成真实音乐：在 index.html 里、audio.js 之前定义 window.AUDIO_FILES，例如
 *   window.AUDIO_FILES = { bgm: ['audio/bgm_battle1.mp3', 'audio/bgm_battle2.mp3'], menu: 'audio/bgm_menu.mp3',
 *                          ult: 'audio/ult.mp3', ko: 'audio/ko.mp3', hit: 'audio/hit.mp3', ... };
 *   有文件就用文件，没有的仍用合成音。注意：只能用有授权的音乐（原创、买断、免版税），不能用电视剧原声。
 * ===================================================================== */
(function () {
const { G, EV } = WX;
let AC = null, master, musicBus, sfxBus, noiseBuf, muted = false, started = false;
const FILES = window.AUDIO_FILES || {}, buffers = {};
function init() {
  if (AC) { if (AC.state === 'suspended') AC.resume(); return; }
  try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
  master = AC.createGain(); master.gain.value = 0.9; master.connect(AC.destination);
  const comp = AC.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4; comp.connect(master);
  musicBus = AC.createGain(); musicBus.gain.value = 0.42; musicBus.connect(comp);
  sfxBus = AC.createGain(); sfxBus.gain.value = 0.85; sfxBus.connect(comp);
  // 简易混响：给古筝和笛子加一点空间感
  const conv = AC.createConvolver(), len = AC.sampleRate * 2.2, ir = AC.createBuffer(2, len, AC.sampleRate);
  for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.8); }
  conv.buffer = ir; const wet = AC.createGain(); wet.gain.value = 0.32; conv.connect(wet); wet.connect(comp); musicBus.reverb = conv;
  noiseBuf = AC.createBuffer(1, AC.sampleRate, AC.sampleRate); const nd = noiseBuf.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
  Object.entries(FILES).forEach(([k, v]) => [].concat(v).forEach((url, i) => fetch(url).then(r => r.arrayBuffer()).then(b => AC.decodeAudioData(b)).then(buf => { (buffers[k] = buffers[k] || [])[i] = buf; }).catch(() => {})));
  if (!started) { started = true; setInterval(schedule, 25); }
}
['pointerdown', 'keydown', 'touchend'].forEach(t => addEventListener(t, init, { passive: true }));

/* ---------------- 乐器 ---------------- */
const out = (bus, t, vol) => { const g = AC.createGain(); g.gain.setValueAtTime(vol, t); g.connect(bus); return g; };
function zheng(f, t, vol, dur) { // 古筝：拨弦（三角波 + 泛音，快速衰减，滤波逐渐变暗）
  const g = out(musicBus, t, 0), lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(f * 8, t); lp.frequency.exponentialRampToValueAtTime(f * 1.5, t + dur);
  lp.connect(g); g.connect(musicBus.reverb);
  [[1, 'triangle', 1], [2, 'sine', 0.35], [3.01, 'sine', 0.12]].forEach(([m, type, a]) => { const o = AC.createOscillator(); o.type = type; o.frequency.setValueAtTime(f * m, t); o.frequency.exponentialRampToValueAtTime(f * m * 0.997, t + dur); const og = AC.createGain(); og.gain.value = a; o.connect(og); og.connect(lp); o.start(t); o.stop(t + dur + 0.05); });
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
}
function dizi(f, t, vol, dur) { // 笛子：正弦 + 颤音 + 气声
  const g = out(musicBus, t, 0); g.connect(musicBus.reverb);
  const o = AC.createOscillator(); o.type = 'sine'; o.frequency.setValueAtTime(f * 0.985, t); o.frequency.linearRampToValueAtTime(f, t + 0.06);
  const lfo = AC.createOscillator(), lg = AC.createGain(); lfo.frequency.value = 5.2; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(f * 0.012, t + dur * 0.5); lfo.connect(lg); lg.connect(o.frequency);
  const o2 = AC.createOscillator(); o2.type = 'triangle'; o2.frequency.value = f * 2; const g2 = AC.createGain(); g2.gain.value = 0.08; o2.connect(g2); g2.connect(g);
  const n = AC.createBufferSource(); n.buffer = noiseBuf; const bp = AC.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = f * 2; bp.Q.value = 6; const ng = AC.createGain(); ng.gain.value = 0.18; n.connect(bp); bp.connect(ng); ng.connect(g);
  o.connect(g); [o, o2, lfo, n].forEach(x => { x.start(t); x.stop(t + dur + 0.1); });
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.07); g.gain.setValueAtTime(vol * 0.85, t + dur * 0.7); g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
}
function drum(t, big, vol) { // 战鼓：大鼓（低频下滑）/ 小鼓（高、短）
  const g = out(musicBus, t, vol), o = AC.createOscillator(); o.type = 'sine';
  o.frequency.setValueAtTime(big ? 110 : 220, t); o.frequency.exponentialRampToValueAtTime(big ? 42 : 120, t + (big ? 0.35 : 0.12)); o.connect(g);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0008, t + (big ? 0.6 : 0.18)); o.start(t); o.stop(t + 0.7);
  const n = AC.createBufferSource(); n.buffer = noiseBuf; const lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = big ? 600 : 2200; const ng = out(musicBus, t, vol * 0.35);
  n.connect(lp); lp.connect(ng); ng.gain.exponentialRampToValueAtTime(0.0008, t + 0.12); n.start(t); n.stop(t + 0.2);
}
function gong(t, vol, bus) { // 锣：一组不和谐泛音，长尾
  const g = out(bus || musicBus, t, vol); g.connect(musicBus.reverb);
  [[1, 1], [1.48, 0.6], [2.06, 0.45], [2.74, 0.3], [3.7, 0.2]].forEach(([m, a]) => { const o = AC.createOscillator(); o.type = 'sine'; o.frequency.setValueAtTime(92 * m, t); o.frequency.exponentialRampToValueAtTime(88 * m, t + 3); const og = AC.createGain(); og.gain.value = a; o.connect(og); og.connect(g); o.start(t); o.stop(t + 3.2); });
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0008, t + 3);
}

/* ---------------- 随机作曲：羽调式五声音阶 ---------------- */
const SCALE = [0, 3, 5, 7, 10], ROOT = 220; // A C D E G（以 A3 为主音）
const note = deg => { const o = Math.floor(deg / 5), i = ((deg % 5) + 5) % 5; return ROOT * Math.pow(2, o + SCALE[i] / 12); };
const CHORDS = [[0, 2, 4], [-1, 1, 3], [-2, 0, 2], [1, 3, 5], [0, 2, 4]]; // 以五声音阶度数表示的和弦根音组
let nextT = 0, step = 0, bar = 0, mel = 7, chord = 0, level = 0, levelSmooth = 0, override = 0;
function intensity() {
  if (G.phase === 'select' || G.phase === 'end' || !G.F.length) return 0;
  if (G.phase === 'intro') return 1;
  const [a, b] = G.F, low = Math.min(a.hp / a.maxHp, b.hp / b.maxHp), combo = Math.max(a.combo, b.combo);
  let l = 1.4; if (low < 0.5) l += 0.8; if (low < 0.25) l += 0.6; if (combo >= 3) l += 0.5; if (G.cine) l = 3;
  return Math.min(3, l);
}
function schedule() {
  if (!AC || muted) return;
  if (buffers.bgm && buffers.bgm.length && G.phase !== 'select') return fileBgm();
  const target = Math.max(intensity(), override > AC.currentTime ? 3 : 0); levelSmooth += (target - levelSmooth) * 0.05; level = Math.round(levelSmooth);
  const bpm = 84 + level * 14, sixteenth = 60 / bpm / 4;
  if (nextT < AC.currentTime) nextT = AC.currentTime + 0.05;
  while (nextT < AC.currentTime + 0.12) {
    const t = nextT, s = step % 16;
    if (s === 0) { bar++; if (Math.random() < 0.6) chord = Math.floor(Math.random() * CHORDS.length); }
    const ch = CHORDS[chord];
    // 古筝：分解和弦，节奏型每小节随机，偶尔来一串刮奏
    const pat = level >= 2 ? [0, 2, 3, 6, 8, 10, 11, 14] : [0, 3, 6, 8, 11, 14];
    if (pat.includes(s) && Math.random() < 0.9) zheng(note(ch[(s / 2 | 0) % 3] + (s > 7 ? 5 : 0)), t, 0.16 + level * 0.02, 1.4);
    if (s === 0) zheng(note(ch[0] - 5), t, 0.2, 2.2);
    if (level >= 2 && s === 12 && Math.random() < 0.3) for (let k = 0; k < 6; k++) zheng(note(ch[0] + k + 3), t + k * 0.035, 0.1, 0.8);
    // 笛子：随机游走的旋律，长短音交错
    if (level >= 1 && (s === 0 || s === 4 || s === 8 || s === 12 || (level >= 2 && s % 2 === 0 && Math.random() < 0.35))) {
      if (Math.random() < 0.78) { mel += [-2, -1, -1, 1, 1, 2, 0][Math.floor(Math.random() * 7)]; mel = Math.max(4, Math.min(13, mel));
        const len = (Math.random() < 0.4 ? 4 : Math.random() < 0.5 ? 2 : 8) * sixteenth; dizi(note(mel), t, 0.12 + level * 0.015, len * 0.95); } }
    // 战鼓
    if (level >= 2) { if (s === 0 || s === 8 || (s === 10 && Math.random() < 0.5)) drum(t, true, 0.5); if (s === 4 || s === 12) drum(t, false, 0.25); }
    if (level >= 3 && s % 2 === 1 && Math.random() < 0.6) drum(t, false, 0.18);
    nextT += sixteenth; step++;
  }
}
let bgmNode = null;
function fileBgm() { if (bgmNode) return; const list = buffers.bgm.filter(Boolean); if (!list.length) return; const src = AC.createBufferSource(); src.buffer = list[Math.floor(Math.random() * list.length)]; src.connect(musicBus); src.onended = () => { bgmNode = null; }; src.start(); bgmNode = src; }
function playFile(k) { const b = buffers[k] && buffers[k].filter(Boolean); if (!b || !b.length) return false; const s = AC.createBufferSource(); s.buffer = b[Math.floor(Math.random() * b.length)]; s.connect(sfxBus); s.start(); return true; }

/* ---------------- 音效 ---------------- */
function noise(t, dur, type, f0, f1, vol, q) { const n = AC.createBufferSource(); n.buffer = noiseBuf; const fl = AC.createBiquadFilter(); fl.type = type; fl.frequency.setValueAtTime(f0, t); fl.frequency.exponentialRampToValueAtTime(f1, t + dur); fl.Q.value = q || 1;
  const g = out(sfxBus, t, vol); g.gain.exponentialRampToValueAtTime(0.0008, t + dur); n.connect(fl); fl.connect(g); n.start(t); n.stop(t + dur + 0.05); }
function tone(t, type, f0, f1, dur, vol, bus) { const o = AC.createOscillator(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur); const g = out(bus || sfxBus, t, vol); g.gain.exponentialRampToValueAtTime(0.0008, t + dur); o.connect(g); o.start(t); o.stop(t + dur + 0.05); }
function clang(t, vol) { [1, 2.76, 5.4, 8.9].forEach((m, i) => tone(t, 'sine', 1250 * m, 1240 * m, 0.5 - i * 0.08, vol / (i + 1))); noise(t, 0.05, 'highpass', 4000, 6000, vol * 0.6); }
const SFX = {
  hit: t => { tone(t, 'sine', 140, 60, 0.14, 0.5); noise(t, 0.09, 'lowpass', 2400, 400, 0.4); },
  big: t => { tone(t, 'sine', 90, 35, 0.4, 0.8); noise(t, 0.3, 'lowpass', 1600, 150, 0.6); },
  block: t => clang(t, 0.25),
  skill: t => noise(t, 0.22, 'bandpass', 600, 2600, 0.35, 2),   // 破风声
  dash: t => noise(t, 0.18, 'bandpass', 1800, 500, 0.25, 1.5),
  break: t => { clang(t, 0.45); setTimeout(() => AC && zhengGliss(AC.currentTime), 30); },
  ult: t => { gong(t, 0.55, sfxBus); drum(t, true, 0.7); override = t + 4; },
  ko: t => { gong(t, 0.45, sfxBus); tone(t, 'sawtooth', 160, 40, 0.9, 0.18); },
  roar: t => { tone(t, 'sawtooth', 120, 70, 0.8, 0.22); tone(t, 'square', 180, 90, 0.7, 0.08); noise(t, 0.8, 'lowpass', 900, 200, 0.3); }
};
function zhengGliss(t) { for (let k = 0; k < 8; k++) zheng(note(14 - k), t + k * 0.03, 0.12, 0.9); }
EV.on('sfx', type => { init(); if (!AC || muted) return; if (playFile(type)) return; const f = SFX[type]; if (f) f(AC.currentTime); });
// 降龙十八掌：出掌时一声龙吟
EV.on('ult', () => {});
const seen = new Set();
setInterval(() => { if (!AC || muted) return; G.hits.forEach(h => { if (h.fx === 'dragon' && !seen.has(h.id)) { seen.add(h.id); SFX.roar(AC.currentTime); } }); if (seen.size > 200) seen.clear(); }, 50);
EV.on('roundStart', () => { if (!AC) return; const t = AC.currentTime + 0.05; drum(t, true, 0.6); drum(t + 0.35, true, 0.6); drum(t + 0.6, false, 0.4); });

/* ---------------- 静音按钮 ---------------- */
const btn = document.getElementById('muteBtn');
if (btn) btn.onclick = e => { e.stopPropagation(); init(); muted = !muted; if (master) master.gain.value = muted ? 0 : 0.9; btn.textContent = muted ? '🔇' : '🔊'; if (bgmNode && muted) { try { bgmNode.stop(); } catch (_) { } bgmNode = null; } };
WX.audio = { init, get muted() { return muted; } };
})();

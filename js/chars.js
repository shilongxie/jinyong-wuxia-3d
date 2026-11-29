/* =====================================================================
 * chars.js —— 飞天版角色数据（16 人）
 * 外观字段：robe trim pants skin hair(bun/bald/long/white) hairC beard weapon(sword/heavy/staff) oneArm scale；可加 model 换成 GLB 模型（见交接说明）。
 * 每人 4~5 门武功 + 1 个绝技。每门武功：{ name, cd 冷却秒, ai: far 远 | near 近 | mid 中 | def 防守 | buff 增益, desc, use(f, o) }
 * 攻击带 cat 类别（独孤九剑据此选破法）：sword 剑 | staff 棍 | palm 掌 | fist 拳脚 | hidden 暗器 | qi 气劲 | grab 擒拿吸功
 * 距离单位米；speed 米/帧；60 帧 = 1 秒。所有攻击都能被闪身躲开；没写 unblock 的都能防住，刚举防时挨打是「完美格挡」。
 * 招名后注（自拟）的是游戏里起的名字。
 * ===================================================================== */
(function () {
const { act, melee, proj, beam, teleportNear, teleportBehind, lunge, combo, surround, floatText, sfx, rand, v3, add, mul, norm, sub, center, dirTo, flatDir, G } = WX;
const pick = WX.pick, shake = v => { G.shake = Math.max(G.shake, v); };
const grab = (f, o) => melee(f, Object.assign({ reach: 0.8, r: 0.7, unblock: true, fx: 'absorb', color: '#7fdcff', stun: 32, kb: 0.02, cat: 'grab' }, o));
const slash = (f, o) => melee(f, Object.assign({ r: 0.72, reach: 0.95, fx: 'slash', color: '#e8f4ff', stun: 18, kb: 0.08, cat: 'sword', life: 4 }, o));
const palmHit = (f, o) => melee(f, Object.assign({ r: 0.7, reach: 0.9, fx: 'palmhit', stun: 22, kb: 0.2, cat: 'palm' }, o));
const orbit = (f, o, ang, el, R) => { const d = flatDir(o, f), c = Math.cos(ang), s = Math.sin(ang), dx = d.x * c - d.z * s, dz = d.x * s + d.z * c; teleportNear(f, o, mul(norm(v3(dx, el, dz)), R || 1.3)); };
const top = f => add(center(f), v3(0, 1.1, 0));
// 闪身：推杆方向决定去向（不推就侧闪），全程无敌
function evade(f, sp, dur, up) {
  const fd = flatDir(f, f.opp), r = v3(-fd.z, 0, fd.x), mx = f.input.mx || 0, my = f.input.my || 0;
  const d = Math.abs(mx) > 0.3 ? mul(r, Math.sign(mx)) : my < -0.3 ? mul(fd, -1) : my > 0.3 ? fd : mul(r, Math.random() < 0.5 ? -1 : 1);
  if (up) f.flying = true; f.inv = dur + 2; f.ghostT = dur + 2;
  act(f, dur, 'dash', {}, { move: t => { f.v = add(mul(d, sp * (1 - t / (dur * 1.3))), v3(0, up ? 0.12 * (1 - t / dur) : f.flying ? (f.input.up ? 0.08 : f.input.down ? -0.08 : 0) : 0, 0)); } });
}
const fingerP = (f, o) => proj(f, Object.assign({ speed: 0.95, r: 0.18, fx: 'finger', color: '#ffe066', stun: 16, kb: 0.1, cat: 'qi' }, o));
const dragon = (f, o) => proj(f, Object.assign({ speed: 0.42, r: 0.6, homing: 0.03, fx: 'dragon', color: '#ffb22e', stun: 28, kb: 0.42, cat: 'palm', size: 1 }, o));
const LM = ['少商剑', '商阳剑', '中冲剑', '关冲剑', '少冲剑', '少泽剑'], LC = ['#ff6b6b', '#ffb347', '#ffe66d', '#7bed9f', '#70a1ff', '#d980fa'];

WX.CHARS = [
/* ============================ 天龙八部 ============================ */
{ id: 'duanyu', model: { url: 'models/duanyu_anim.glb' }, book: 'tlbb', name: '段誉', title: '大理世子', robe: '#ece6d4', trim: '#3a6ea5', pants: '#3b4a5e', skin: '#f3d5b2', hair: 'bun', hairC: '#1b1612', hp: 1060, spd: 5.5, pow: 1.2, stars: 3,
  desc: '一阳指连发；六脉单剑每次随机出一剑，五剑各有特点。绝技六脉神剑一半机会六剑齐发。', quote: '承让承让，在下本不想动手的。',
  skills: [
    { name: '一阳指', cd: 0.5, ai: 'far', desc: '极快的指力，冷却很短，可以连发', use: f => act(f, 16, 'finger', { 5: () => fingerP(f, { dmg: 24 }) }, { cancel: 10 }) },
    { name: '六脉·随心一剑', cd: 2.2, ai: 'far', desc: '随机出一剑：商阳（巧）、中冲（猛）、关冲（拙重穿透）、少冲（快双剑）、少泽（追人）', use: f => {
      const k = 1 + Math.floor(Math.random() * 5), n = LM[k], c = LC[k], ev = {};
      ev[4] = () => floatText(top(f), n, c, 22);
      if (k === 1) ev[8] = () => beam(f, { dmg: 34, color: c, r: 0.12, stun: 16, kb: 0.05, life: 8 });
      if (k === 2) ev[10] = () => { beam(f, { dmg: 58, color: c, r: 0.3, stun: 26, kb: 0.38, life: 12 }); shake(6); };
      if (k === 3) ev[10] = () => proj(f, { dmg: 52, speed: 0.4, r: 0.55, fx: 'swordwave', color: c, stun: 26, kb: 0.3, pierce: true, cat: 'qi' });
      if (k === 4) { ev[7] = () => beam(f, { dmg: 26, color: c, r: 0.1, stun: 12, kb: 0.02, life: 6 }); ev[13] = () => beam(f, { dmg: 26, color: c, r: 0.1, stun: 14, kb: 0.05, life: 6 }); }
      if (k === 5) ev[9] = () => fingerP(f, { dmg: 48, speed: 0.55, homing: 0.08, color: c, life: 180 });
      act(f, 24, 'finger', ev); } },
    { name: '凌波微步', cd: 2.2, ai: 'def', desc: '无敌闪身，推杆方向决定闪去哪（不推就侧闪），空中也能闪', use: f => evade(f, 0.34, 22) },
    { name: '北冥神功', cd: 4, ai: 'near', desc: '向前一扑吸住对手：吸走对方当前三分之一的血（最多一层血的三分之一），全部补给自己，再吸内力；防不住，但能被闪开', use: f => act(f, 32, 'palm', { 10: () => grab(f, { dmg: 60, pctCur: 1 / 3, pctMax: 1 / 9, drain: 1, qiSteal: 20, reach: 0.9, r: 0.85 }) }, { move: lunge(f, 14, 0.22) }) }],
  ult: { name: '六脉神剑', desc: '一半机会六剑齐发（防不住，全中至少打掉对方一层血的一半）；否则只出二到三脉，每脉威力三分之一', use: f => {
    const o = f.opp, ev = {}, per = o.maxHp / (WX.HPX || 3) * 0.5 / 6 / f.mul() * 1.06; // 六剑全中 ≈ 对方一层血的一半多（相当于原来一整条血的一半）
    if (Math.random() < 0.5) {
      ev[2] = () => floatText(top(f), '六脉神剑·灵！', '#ffe066', 30);
      LM.forEach((n, i) => { ev[10 + i * 9] = () => { beam(f, { dmg: per, meridian: i, color: LC[i], r: 0.18, stun: 16, kb: 0.04, unblock: true, life: 10 }); floatText(add(center(f), v3(0, 0.9 + i * 0.08, 0)), n, LC[i], 20); sfx('skill'); }; });
      act(f, 70, 'finger', ev);
    } else {
      const n = Math.random() < 0.5 ? 2 : 3, ks = [0, 1, 2, 3, 4, 5].sort(() => Math.random() - 0.5).slice(0, n);
      ev[2] = () => floatText(top(f), '时灵时不灵……只出了' + '二三'[n - 2] + '脉', '#d0d0d0', 24);
      ks.forEach((k, i) => { ev[12 + i * 10] = () => { beam(f, { dmg: per / 3, meridian: k, color: LC[k], r: 0.12, stun: 14, kb: 0.04, chip: 0.25, life: 10 }); floatText(add(center(f), v3(0, 0.9 + i * 0.08, 0)), LM[k], LC[k], 20); sfx('skill'); }; });
      act(f, 24 + n * 10, 'finger', ev);
    } } } },
{ id: 'duanyanqing', book: 'tlbb', name: '段延庆', title: '恶贯满盈', model: { url: 'models/duanyanqing.glb', alt: '/_blob/82a32dc4980c764a711c4fa2f0a8e90a' }, robe: '#6b4a2a', trim: '#c8312b', pants: '#3a2a1a', skin: '#b8a070', hair: 'long', hairC: '#2a2018', hp: 1240, spd: 4.8, pow: 1.59, stars: 4,
  desc: '四大恶人之首。铁杖代指使出一阳指，腹语术乱人心神，杖法阴狠。', quote: '老夫恶贯满盈，还怕多杀一个？',
  skills: [
    { name: '铁杖一阳指', cd: 1.2, ai: 'far', desc: '铁杖一点，指力从杖头射出', use: f => act(f, 20, 'sword', { 8: () => proj(f, { dmg: 40, speed: 1, r: 0.2, fx: 'finger', color: '#e0b84a', stun: 18, kb: 0.12, cat: 'staff' }) }) },
    { name: '腹语术', cd: 9, ai: 'mid', desc: '不开口说话扰乱对手，对方 2 秒不能出招（自拟效果）', use: (f, o) => act(f, 24, 'cast', { 10: () => { if (WX.dist(f, o) < 10) { o.setBuff('noSkill', 120, 1); floatText(add(center(o), v3(0, 1, 0)), '心神大乱！', '#e0b84a', 22); } } }) },
    { name: '铁杖横扫', cd: 3, ai: 'near', desc: '长杖横扫一大片，打中击飞', use: f => act(f, 30, 'sword', { 12: () => { slash(f, { dmg: 70, reach: 1.6, r: 1.1, stun: 30, kb: 0.55, cat: 'staff', color: '#c89a5a' }); shake(6); } }, { move: lunge(f, 10) }) },
    { name: '杖点穴道', cd: 4, ai: 'near', desc: '杖头连点三下，最后一下封住经脉', use: f => { const ev = {}; [28, 28, 40].forEach((d, i) => ev[6 + i * 6] = () => melee(f, { dmg: d, reach: 1.3, r: 0.5, stun: 14, kb: 0.03, cat: 'staff', fx: 'slash', color: '#e0b84a', freeze: i === 2 ? 40 : 0 })); act(f, 28, 'sword', ev, { move: lunge(f, 10) }); } }],
  ult: { name: '恶贯满盈', desc: '铁杖插地，四周十道指力齐射，防不住（自拟招名）', use: (f, o) => act(f, 50, 'cast', { 14: () => { surround(f, o, 10, 5, { dmg: 34, speed: 0.4, r: 0.25, fx: 'finger', color: '#e0b84a', stun: 16, kb: 0.05, unblock: true, cat: 'staff' }); shake(12); sfx('big'); } }) } },
{ id: 'limochou', book: 'sdxl', name: '李莫愁', title: '赤练仙子', model: { url: 'models/limochou.glb', ownWeapon: true }, robe: '#3a3a48', trim: '#8a8aa0', pants: '#2a2a33', skin: '#c9c9d6', hair: 'long', hairC: '#1a1a22', weapon: 'sword', hp: 1270, spd: 5.7, pow: 1.7, stars: 4,
  desc: '冰魄银针见血封喉，赤练神掌掌中带毒，剑法阴狠。', quote: '问世间，情是何物？',
  skills: [
    { name: '冰魄银针', cd: 1.6, ai: 'far', cats: [], desc: '扇形三针，中针中毒', use: f => act(f, 20, 'finger', { 8: () => fan(f, 3, 0.35, { dmg: 22, speed: 0.95, r: 0.15, fx: 'needle', color: '#d8e8ff', stun: 10, kb: 0.02, cat: 'hidden', poison: { dur: 180, dps: 12, color: '#9fd7ff' } }) }) },
    { name: '赤练神掌', cd: 2.6, ai: 'near', desc: '一掌拍出，掌毒入体', use: f => act(f, 26, 'palm', { 11: () => palmHit(f, { dmg: 58, stun: 24, kb: 0.35, color: '#ff4a5a', poison: { dur: 200, dps: 14, color: '#ff4a5a' } }) }, { move: lunge(f, 12) }) },
    { name: '古墓剑法·连环', cd: 3, ai: 'mid', desc: '突进三剑', use: (f, o) => { const ev = { 2: () => teleportNear(f, o, mul(flatDir(o, f), 1.2)) }; [32, 32, 52].forEach((d, i) => ev[8 + i * 7] = () => slash(f, { dmg: d, stun: 16, kb: i === 2 ? 0.4 : 0.04, color: '#c9d8ff' })); act(f, 36, 'sword', ev); } },
    { name: '五毒秘雾', cd: 7, ai: 'mid', desc: '周身毒雾，靠近的人持续中毒', use: (f, o) => act(f, 24, 'cast', { 10: () => { if (WX.dist(f, o) < 3.5) { o.setBuff('poison', 240, 16, '#9fe870'); floatText(add(center(o), v3(0, 1, 0)), '中毒！', '#9fe870', 20); } f.setBuff('thorns', 240, 20); } }) }],
  ult: { name: '情为何物', desc: '银针如雨，八方齐至，防不住（自拟招名）', use: (f, o) => act(f, 50, 'cast', { 14: () => { surround(f, o, 12, 5, { dmg: 26, speed: 0.5, r: 0.16, fx: 'needle', color: '#d8e8ff', stun: 12, kb: 0.03, unblock: true, cat: 'hidden', poison: { dur: 200, dps: 14, color: '#9fd7ff' } }); shake(10); sfx('big'); } }) } },
{ id: 'liqiushui', book: 'tlbb', name: '李秋水', title: '逍遥派', model: { url: 'models/liqiushui.glb' }, robe: '#f2ead8', trim: '#c8a84a', pants: '#2a3048', skin: '#f3e2d2', hair: 'long', hairC: '#d8d8d8', hp: 1220, spd: 5.6, pow: 1.96, stars: 5, hidden: true,
  desc: '逍遥派高手。白虹掌力远远打来能拐弯，小无相功什么武功都使得出。', quote: '师姊，你还是这般性急。',
  skills: [
    { name: '白虹掌力', cd: 1.8, ai: 'far', desc: '一道白虹，半路会拐弯追人', use: f => act(f, 22, 'palm', { 9: () => proj(f, { dmg: 46, speed: 0.6, r: 0.35, homing: 0.06, fx: 'qi', color: '#f4f0ff', stun: 18, kb: 0.2, cat: 'palm' }) }) },
    { name: '小无相功', cd: 8, ai: 'def', cats: ['palm', 'fist', 'qi'], desc: '护体真气，减伤并反弹一部分', use: f => act(f, 20, 'cast', { 6: () => { f.setBuff('armor', 300, 0.35); f.setBuff('thorns', 300, 25); } }) },
    { name: '寒袖拂穴', cd: 3.2, ai: 'near', desc: '长袖一拂，点中穴道定住对手（自拟）', use: f => act(f, 24, 'palm', { 10: () => melee(f, { dmg: 40, reach: 1.2, r: 0.7, stun: 20, kb: 0.05, freeze: 45, cat: 'palm', fx: 'slash', color: '#e8f0ff' }) }, { move: lunge(f, 8) }) },
    { name: '凌虚步', cd: 3, ai: 'def', cats: ['sword', 'blade', 'staff', 'hidden'], desc: '身法飘忽闪开，再闪到背后', use: (f, o) => { evade(f, 0.42, 16); f.action.ev[13] = () => teleportBehind(f, o); } }],
  ult: { name: '白虹贯日', desc: '三道白虹交错贯穿，防不住（自拟招名）', use: (f, o) => act(f, 48, 'cast', { 12: () => { fan(f, 3, 0.5, { dmg: 70, speed: 0.75, r: 0.45, homing: 0.05, fx: 'qi', color: '#ffffff', stun: 30, kb: 0.4, unblock: true, cat: 'palm' }); shake(10); sfx('big'); } }) } },
{ id: 'daiqisi', book: 'yttl', name: '黛绮丝', title: '紫衫龙王', model: { url: 'models/daiqisi.glb', ownWeapon: true }, robe: '#222', trim: '#e88aa8', pants: '#2a1a1a', skin: '#f6e3d6', hair: 'long', hairC: '#e8d8a8', weapon: 'sword', scale: 0.96, hp: 1180, spd: 6.1, pow: 1.9, stars: 4,
  desc: '明教四大护教法王之首，波斯混血。刀快如电，水性天下第一。', quote: '紫衫龙王在此。',
  skills: [
    { name: '龙王刀·一闪', cd: 2.2, ai: 'mid', desc: '拔刀突进一斩（自拟）', use: f => act(f, 22, 'sword', { 9: () => { slash(f, { dmg: 60, reach: 1.2, r: 0.8, stun: 24, kb: 0.35, color: '#ffd0e0' }); } }, { move: lunge(f, 10, 0.32) }) },
    { name: '圣火令·乾坤', cd: 4, ai: 'mid', desc: '怪异身法转到身后连斩两刀', use: (f, o) => { const ev = { 2: () => teleportBehind(f, o) }; [36, 46].forEach((d, i) => ev[8 + i * 7] = () => slash(f, { dmg: d, stun: 18, kb: 0.15, color: '#ffb0c8' })); act(f, 26, 'sword', ev); } },
    { name: '寒潭水影', cd: 2.6, ai: 'far', desc: '刀气卷起寒水，冻住对手（自拟）', use: f => act(f, 24, 'sword', { 10: () => proj(f, { dmg: 44, speed: 0.6, r: 0.4, fx: 'ice', color: '#bfefff', stun: 18, kb: 0.1, freeze: 30, cat: 'blade' }) }) },
    { name: '波斯迷踪步', cd: 2.6, ai: 'def', cats: ['qi', 'palm', 'hidden', 'sword'], desc: '侧身闪开', use: f => evade(f, 0.48, 14) }],
  ult: { name: '紫衫龙吟', desc: '绕身七刀，刀光成龙，防不住（自拟招名）', use: (f, o) => { const ev = {}; for (let i = 0; i < 7; i++) { ev[3 + i * 7] = () => orbit(f, o, i * 2.6, ((i % 3) - 1) * 0.3, 1.25); ev[5 + i * 7] = () => slash(f, { dmg: i === 6 ? 80 : 30, stun: i === 6 ? 40 : 12, kb: i === 6 ? 0.6 : 0.02, unblock: true, noBreak: true, color: '#ffb0c8' }); } act(f, 56, 'sword', ev); } } },
{ id: 'jinlun', book: 'sdxl', name: '金轮法王', title: '蒙古国师', model: { url: 'models/jinlun.glb' }, robe: '#c8202a', trim: '#e8d8b0', pants: '#5a5a5a', skin: '#d8b89a', hair: 'short', hairC: '#dcdcdc', scale: 1.08, hp: 1500, spd: 4.6, pow: 1.85, stars: 5,
  desc: '龙象般若功练到第十层，五只金轮飞出会拐弯，近身一掌开碑裂石。', quote: '本座的金轮，还没人接得住五只。',
  skills: [
    { name: '金轮飞旋', cd: 1.8, ai: 'far', desc: '飞出一只金轮，绕回来追人', use: f => act(f, 22, 'cast', { 9: () => proj(f, { dmg: 48, speed: 0.55, r: 0.45, homing: 0.07, fx: 'qi', color: '#ffd24a', stun: 20, kb: 0.25, cat: 'hidden' }) }) },
    { name: '五轮齐发', cd: 5, ai: 'far', desc: '金银铜铁铅五轮扇形飞出', use: f => act(f, 30, 'cast', { 12: () => { fan(f, 5, 0.9, { dmg: 30, speed: 0.6, r: 0.4, homing: 0.02, fx: 'qi', color: '#ffd24a', stun: 16, kb: 0.15, cat: 'hidden' }); shake(6); } }) },
    { name: '龙象般若掌', cd: 3, ai: 'near', desc: '一掌开碑，挡住也会被震退', use: f => act(f, 32, 'palm', { 14: () => { palmHit(f, { dmg: 90, stun: 34, kb: 0.8, chip: 0.3, color: '#ffd24a' }); shake(10); sfx('big'); } }, { move: lunge(f, 12) }) },
    { name: '龙象护体', cd: 9, ai: 'def', cats: ['sword', 'blade', 'palm', 'fist', 'staff'], desc: '霸体 4 秒，减伤', use: f => act(f, 20, 'cast', { 6: () => { f.setBuff('superArmor', 240, 1); f.setBuff('armor', 240, 0.3); } }) }],
  ult: { name: '龙象般若·十层', desc: '十层功力合身一撞，再震地一圈，防不住', use: (f, o) => act(f, 52, 'palm', { 18: () => { palmHit(f, { dmg: 140, reach: 1.4, r: 1.1, stun: 40, kb: 0.9, unblock: true, color: '#ffd24a' }); shake(16); sfx('big'); }, 30: () => { if (WX.dist(f, o) < 4.5) { o.hp -= 90; floatText(add(center(o), v3(0, 1, 0)), '90', '#ffd24a', 24); } } }, { move: lunge(f, 18, 0.34) }) } },
{ id: 'qiaofeng', model: { url: 'models/qiaofeng.glb', alt: '/_blob/efc572ec397d5bf3946eeada9d02e253' }, book: 'tlbb', name: '乔峰', title: '丐帮帮主', robe: '#6e7276', trim: '#3d6ea0', pants: '#3a3530', skin: '#d9ab82', hair: 'long', hairC: '#140f0b', beard: '#140f0b', hp: 1300, spd: 5, pow: 1.46, stars: 4,
  desc: '降龙十八掌的金龙会追人；擒龙功隔空抓人；见龙在田一掌砸地震飞对手。', quote: '痛快！再来喝上十八碗！',
  skills: [
    { name: '降龙十八掌', cd: 2.2, ai: 'far', desc: '会追人的火焰金龙（掌类）', use: f => act(f, 32, 'palm', { 12: () => { dragon(f, { dmg: 95 }); shake(6); } }) },
    { name: '擒龙功', cd: 6, ai: 'far', desc: '隔空把对手吸到身前，防不住，但能被闪开', use: f => act(f, 28, 'palm', { 10: () => proj(f, { dmg: 25, speed: 0.9, r: 0.45, fx: 'qi', color: '#ffd27a', stun: 46, kb: 0, pull: true, unblock: true, cat: 'grab' }) }) },
    { name: '太祖长拳', cd: 4, ai: 'near', desc: '四连拳，最后一拳打飞', use: f => combo(f, 3, 8, 20, 46, '#ffcf6b', 'fist') },
    { name: '见龙在田', cd: 6, ai: 'mid', desc: '腾空一掌砸向地面，周围一圈都被震飞', use: f => act(f, 40, 'palm', { 2: () => { f.v.y = 0.2; }, 22: () => { melee(f, { dmg: 70, reach: 0, r: 2.6, dy: 0, fx: 'wave', color: '#ffb22e', stun: 30, kb: 0.45, cat: 'palm' }); shake(12); sfx('big'); } }, { move: t => { if (t > 12 && t < 22) f.v = add(mul(dirTo(f, f.opp), 0.25), v3(0, -0.3, 0)); } }) }],
  ult: { name: '亢龙有悔', desc: '一条巨龙盘旋追击，防住也要掉不少血', use: f => act(f, 60, 'palm', { 18: () => { dragon(f, { dmg: 280, speed: 0.4, r: 1.3, homing: 0.05, stun: 50, kb: 0.7, pierce: true, chip: 0.3, life: 170, size: 2.4 }); shake(18); sfx('big'); } }) } },
{ id: 'xuzhu', book: 'tlbb', name: '虚竹', title: '逍遥派掌门', robe: '#c9a46a', trim: '#7a4b2a', pants: '#5a4027', skin: '#f1d0a8', hair: 'bald', monk: true, hp: 1100, spd: 5, pow: 1.04, stars: 4,
  desc: '七十年逍遥派内力。生死符种上会定期发作定身。', quote: '阿弥陀佛，小僧得罪了。',
  skills: [
    { name: '天山六阳掌', cd: 1.8, ai: 'far', desc: '寒冰掌力，命中冻住片刻', use: f => act(f, 26, 'palm', { 9: () => proj(f, { dmg: 58, speed: 0.5, r: 0.5, fx: 'ice', color: '#bfefff', stun: 20, kb: 0.2, freeze: 6, cat: 'palm' }) }) },
    { name: '天山折梅手', cd: 4, ai: 'near', desc: '变化无穷的近身连打', use: f => combo(f, 3, 8, 24, 42, '#bfefff', 'palm') },
    { name: '北冥神功', cd: 8, ai: 'near', desc: '近身吸血吸内力，防不住', use: f => act(f, 34, 'palm', { 10: () => grab(f, { dmg: 70, drain: 1, qiSteal: 40 }) }, { move: lunge(f, 10, 0.18) }) },
    { name: '生死符', cd: 8, ai: 'far', desc: '一片冰符入体：持续掉血，不时定身', use: f => act(f, 22, 'finger', { 7: () => proj(f, { dmg: 28, speed: 0.8, r: 0.22, fx: 'ice', color: '#e0f7ff', stun: 14, kb: 0.04, shengsi: { t: 420, v: 26 }, cat: 'hidden' }) }) }],
  ult: { name: '生死符·满天', desc: '六片冰符从四面八方飞来', use: (f, o) => act(f, 40, 'cast', { 12: () => surround(f, o, 6, 4.5, { dmg: 30, speed: 0.35, r: 0.25, fx: 'ice', color: '#e0f7ff', stun: 16, kb: 0.04, shengsi: { t: 420, v: 20 }, cat: 'hidden' }) }) } },
{ id: 'murong', book: 'tlbb', name: '慕容复', title: '姑苏慕容', robe: '#2f4f6f', trim: '#d8c38a', pants: '#1f3247', skin: '#f3d5b2', hair: 'bun', hairC: '#15110d', weapon: 'sword', hp: 1320, spd: 5.3, pow: 1.67, stars: 3,
  desc: '斗转星移把飞来的气劲原样打回去，近身招式反震。绝技借用对手的绝技。', quote: '姑苏慕容，岂是浪得虚名。',
  skills: [
    { name: '参合指', cd: 1.2, ai: 'far', desc: '快速指劲', use: f => act(f, 20, 'finger', { 7: () => fingerP(f, { dmg: 46, color: '#c9a0ff' }) }) },
    { name: '斗转星移', cd: 4, ai: 'def', desc: '架势期间：飞来的打回去，近身攻击反震', use: f => { act(f, 30, 'cast', {}); f.setBuff('counter', 40, 1); } },
    { name: '慕容剑法', cd: 3.5, ai: 'mid', desc: '突进两剑', use: f => act(f, 28, 'sword', { 8: () => slash(f, { dmg: 36 }), 16: () => slash(f, { dmg: 40, stun: 24, kb: 0.3 }) }, { move: t => { if (t < 14 && WX.dist(f, f.opp) > 1.1) f.v = mul(dirTo(f, f.opp), 0.3); } }) },
    { name: '参合指·连环', cd: 4, ai: 'far', desc: '三道指劲连发（自拟招名）', use: f => act(f, 30, 'finger', { 6: () => fingerP(f, { dmg: 28, color: '#c9a0ff' }), 12: () => fingerP(f, { dmg: 28, color: '#c9a0ff', spread: v3(0, 0.08, 0) }), 18: () => fingerP(f, { dmg: 28, color: '#c9a0ff', spread: v3(0, -0.08, 0) }) }) }],
  ult: { name: '以彼之道·还施彼身', desc: '用对手的绝技打对手', use: (f, o) => { if (o.def.id === 'murong') { f.setBuff('counter', 60, 1); const ev = {}; for (let i = 0; i < 6; i++) ev[6 + i * 6] = () => fingerP(f, { dmg: 40, color: '#c9a0ff' }); act(f, 46, 'finger', ev); } else { floatText(top(f), '借·' + o.def.ult.name, '#c9a0ff', 24); o.def.ult.use(f, o); } } } },
{ id: 'jiumozhi', book: 'tlbb', name: '鸠摩智', title: '吐蕃国师', robe: '#b0302a', trim: '#e9b84a', pants: '#5e1a16', skin: '#d9a57a', hair: 'bald', hp: 1240, spd: 4.9, pow: 1.49, stars: 4,
  desc: '火焰刀灼伤持续掉血，防住也要掉血；小无相功开启后攻防一起提升。', quote: '中原武学，不过尔尔。',
  skills: [
    { name: '火焰刀', cd: 1.4, ai: 'far', desc: '无形刀气，命中后灼烧', use: f => act(f, 26, 'palm', { 9: () => proj(f, { dmg: 56, speed: 0.55, r: 0.45, fx: 'fire', color: '#ff8a3d', stun: 18, kb: 0.2, chip: 0.3, poison: { dur: 120, dps: 12, color: '#ff8a3d' }, cat: 'palm' }) }) },
    { name: '小无相功', cd: 12, ai: 'buff', desc: '6 秒内伤害 +30%、减伤 20%', use: f => act(f, 24, 'cast', { 6: () => { f.setBuff('power', 360, 0.3); f.setBuff('armor', 360, 0.2); } }) },
    { name: '大金刚拳', cd: 3.5, ai: 'near', desc: '少林七十二绝技之一：刚猛三连拳', use: f => combo(f, 2, 9, 32, 58, '#ffcf6b', 'fist') },
    { name: '拈花指', cd: 2.5, ai: 'far', desc: '两道指劲', use: f => act(f, 26, 'finger', { 7: () => fingerP(f, { dmg: 34, color: '#ffd0a0' }), 15: () => fingerP(f, { dmg: 34, color: '#ffd0a0', spread: v3(0, 0.06, 0) }) }) }],
  ult: { name: '火焰刀阵', desc: '五道火焰刀从天而降（自拟招名）', use: (f, o) => { const ev = {}; for (let k = 0; k < 5; k++) ev[10 + k * 6] = () => { const c = center(o), p = add(c, v3(rand(-1.2, 1.2), 7, rand(-1.2, 1.2))); proj(f, { pos: p, vel: mul(norm(sub(c, p)), 0.4), dmg: 56, r: 0.5, fx: 'fire', color: '#ff8a3d', stun: 22, kb: 0.15, life: 60, poison: { dur: 120, dps: 12, color: '#ff8a3d' }, cat: 'palm' }); }; act(f, 56, 'cast', ev); } } },
{ id: 'tonglao', book: 'tlbb', name: '天山童姥', title: '灵鹫宫主', hidden: true, robe: '#7b2d4f', trim: '#f0c2d6', pants: '#4a1b30', skin: '#f6dcc0', hair: 'long', hairC: '#141010', scale: 0.78, hp: 1150, spd: 5.8, pow: 1.5, stars: 5,
  desc: '身形矮小难打中，速度极快。绝技回血、加攻、冰封四周。', quote: '姥姥练功九十年，你还嫩着呢！',
  skills: [
    { name: '天山六阳掌', cd: 1.4, ai: 'far', desc: '寒冰掌力，冻住对手', use: f => act(f, 24, 'palm', { 8: () => proj(f, { dmg: 58, speed: 0.55, r: 0.45, fx: 'ice', color: '#bfefff', stun: 20, kb: 0.2, freeze: 20, cat: 'palm' }) }) },
    { name: '生死符', cd: 6, ai: 'far', desc: '持续掉血并不时定身', use: f => act(f, 22, 'finger', { 7: () => proj(f, { dmg: 28, speed: 0.85, r: 0.22, fx: 'ice', color: '#e0f7ff', stun: 14, kb: 0.04, shengsi: { t: 420, v: 25 }, cat: 'hidden' }) }) },
    { name: '天山折梅手', cd: 3, ai: 'near', desc: '近身四连', use: f => combo(f, 3, 7, 26, 44, '#f0c2d6', 'palm') },
    { name: '灵鹫踏雪', cd: 2.4, ai: 'def', desc: '无敌闪身，顺势腾空（自拟招名）', use: f => evade(f, 0.38, 20, true) }],
  ult: { name: '八荒六合唯我独尊功', desc: '回 10% 血、8 秒攻击 +40%、冰封冲击波', use: f => act(f, 40, 'cast', { 12: () => {
    f.hp = Math.min(f.maxHp, f.hp + f.maxHp * 0.1); floatText(top(f), '+' + Math.round(f.maxHp * 0.1), '#7bed9f', 24); f.setBuff('power', 480, 0.4);
    melee(f, { dmg: 100, reach: 0, r: 4, fx: 'wave', color: '#bfefff', freeze: 80, stun: 0, kb: 0, unblock: true, noBreak: true, cat: 'qi' }); shake(14); sfx('big'); } }) } },
{ id: 'saodiseng', book: 'tlbb', name: '扫地僧', title: '少林藏经阁', hidden: true, robe: '#6d6457', trim: '#a8946f', pants: '#3d362c', skin: '#e7c49d', hair: 'bald', monk: true, beard: '#eeeeee', hp: 1350, spd: 4.6, pow: 1.27, stars: 5,
  desc: '藏经阁里扫地几十年的无名老僧。血最厚、力最大；狮子吼一声震住四周。', quote: '施主，放下吧。',
  skills: [
    { name: '般若掌', cd: 2, ai: 'far', desc: '巨大佛掌推出', use: f => act(f, 30, 'palm', { 11: () => proj(f, { dmg: 72, speed: 0.4, r: 0.7, fx: 'palm', color: '#ffd56b', stun: 24, kb: 0.35, cat: 'palm' }) }) },
    { name: '金刚不坏体', cd: 12, ai: 'buff', desc: '6 秒减伤 55% 且不会被打断', use: f => act(f, 24, 'cast', { 6: () => { f.setBuff('armor', 360, 0.55); f.setBuff('superArmor', 360, 1); } }) },
    { name: '一苇渡江', cd: 4, ai: 'mid', desc: '瞬间闪到对手身后出掌', use: (f, o) => act(f, 30, 'palm', { 3: () => teleportBehind(f, o), 12: () => palmHit(f, { dmg: 65, stun: 30, kb: 0.3, color: '#ffd56b' }) }) },
    { name: '狮子吼', cd: 8, ai: 'near', desc: '佛门狮子吼：周围一圈震住 1 秒，防不住', use: f => act(f, 30, 'cast', { 10: () => { melee(f, { dmg: 30, reach: 0, r: 3.5, fx: 'wave', color: '#ffe9a8', freeze: 60, stun: 0, kb: 0, unblock: true, cat: 'qi' }); shake(10); sfx('ult'); } }) }],
  ult: { name: '一掌生死', desc: '闪到身后一掌，防不住（自拟招名）', use: (f, o) => act(f, 50, 'palm', { 4: () => teleportBehind(f, o), 16: () => { palmHit(f, { dmg: 330, r: 1, stun: 70, kb: 0.8, unblock: true, color: '#ffe9a8', fx: 'palmhit' }); shake(22); sfx('big'); } }) } },

/* ============================ 笑傲江湖 ============================ */
{ id: 'linghuchong', book: 'xajh', name: '令狐冲', title: '华山大弟子', robe: '#56708a', trim: '#e8e2d0', pants: '#2c3a48', skin: '#efcfae', hair: 'long', hairC: '#16120e', weapon: 'sword', hp: 1310, spd: 5.4, pow: 1.73, stars: 4,
  desc: '独孤九剑四式各破一类：破剑式破兵刃，破掌式破拳掌，破气式破气劲光束，破箭式·破索式破暗器擒拿。用对了才破得了，用错照样挨打。', quote: '喝酒喝酒，打完再喝！',
  skills: [
    { name: '冲灵剑法', cd: 2, ai: 'mid', desc: '突进两剑', use: f => act(f, 28, 'sword', { 8: () => slash(f, { dmg: 46 }), 16: () => slash(f, { dmg: 58, stun: 24, kb: 0.3 }) }, { move: t => { if (t < 14 && WX.dist(f, f.opp) > 1.1) f.v = mul(dirTo(f, f.opp), 0.3); } }) },
    { name: '破剑式', cd: 2.5, ai: 'def', cats: ['sword', 'staff'], desc: '专破刀剑棍杖：闪身反刺，对手兵刃被破，2 秒不能出招', use: f => { act(f, 30, 'guardSword', {}); f.setBuff('parry', 32, 1); f.parryCats = ['sword', 'staff']; } },
    { name: '破掌式', cd: 2.5, ai: 'def', cats: ['palm', 'fist'], desc: '专破拳脚掌法：飞来的掌劲（如降龙十八掌）原样打回去，近身拳掌则反刺并封住对手经脉', use: f => { act(f, 30, 'guardSword', {}); f.setBuff('parry', 32, 1); f.parryCats = ['palm', 'fist']; } },
    { name: '破气式', cd: 2.5, ai: 'def', cats: ['qi'], desc: '专破气劲：气弹打回去，光束（如六脉神剑）一剑劈开再回敬一道剑气', use: f => { act(f, 30, 'guardSword', {}); f.setBuff('parry', 32, 1); f.parryCats = ['qi']; } },
    { name: '破箭式·破索式', cd: 2.5, ai: 'def', cats: ['hidden', 'grab'], desc: '专破暗器和擒拿：身边的飞针、石子、箭一起打回去；被擒拿吸功时反刺并抢回内力', use: f => { act(f, 30, 'guardSword', {}); f.setBuff('parry', 32, 1); f.parryCats = ['hidden', 'grab']; } }],
  ult: { name: '独孤九剑', desc: '九式连环：每一剑从不同方位刺来，防不住', use: (f, o) => {
    const ev = {}, N = ['总诀式', '破剑式', '破刀式', '破枪式', '破鞭式', '破索式', '破掌式', '破箭式', '破气式'];
    N.forEach((n, i) => { ev[4 + i * 7] = () => orbit(f, o, i * 2.1, ((i % 3) - 1) * 0.7); ev[6 + i * 7] = () => { const last = i === 8; slash(f, { dmg: last ? 80 : 32, stun: last ? 36 : 12, kb: last ? 0.6 : 0.02, unblock: true, noBreak: true }); floatText(add(center(o), v3(0, 0.8, 0)), n, '#e8f4ff', 20); }; });
    act(f, 72, 'sword', ev); } } },
{ id: 'fengqingyang', book: 'xajh', name: '风清扬', title: '华山隐士', hidden: true, passive: 'wuzhao', robe: '#e3e6e8', trim: '#6d7f8c', pants: '#4c5862', skin: '#eccaa6', hair: 'white', hairC: '#e8e8e8', beard: '#eeeeee', weapon: 'sword', hp: 1120, spd: 5.2, pow: 1.38, stars: 5,
  desc: '被动「剑意自生」：不出招时挨打，四分之一几率自动破招（8 秒一次）。剑气能破掉任何气劲。', quote: '无招，便破不了。',
  skills: [
    { name: '破气式', cd: 1.8, ai: 'far', desc: '月牙剑气，撞上任何气劲都能破掉', use: f => act(f, 26, 'sword', { 9: () => proj(f, { dmg: 62, speed: 0.6, r: 0.5, fx: 'swordwave', color: '#e8f4ff', stun: 22, kb: 0.25, breaker: true, cat: 'sword' }) }) },
    { name: '独孤九剑·无招', cd: 4.5, ai: 'def', desc: '0.85 秒架势，不分来招类别，样样都破', use: f => { act(f, 40, 'guardSword', {}); f.setBuff('parry', 50, 1); f.parryCats = null; } },
    { name: '无招', cd: 4, ai: 'mid', desc: '闪到对手身后一剑', use: (f, o) => act(f, 28, 'sword', { 3: () => teleportBehind(f, o), 11: () => slash(f, { dmg: 70, stun: 28, kb: 0.35 }) }) },
    { name: '破箭式', cd: 3.5, ai: 'far', desc: '三道剑气扇形射出，专破暗器', use: f => act(f, 26, 'sword', { 9: () => [-0.25, 0, 0.25].forEach(a => { const d = dirTo(f, f.opp), c = Math.cos(a), s = Math.sin(a); proj(f, { vel: mul(norm(v3(d.x * c - d.z * s, d.y, d.x * s + d.z * c)), 0.6), dmg: 30, r: 0.35, fx: 'swordwave', color: '#e8f4ff', stun: 16, kb: 0.1, breaker: true, cat: 'sword' }); }) }) }],
  ult: { name: '无招胜有招', desc: '剑意定住对手，再从四面八方连斩', use: (f, o) => { const ev = { 4: () => melee(f, { dmg: 40, reach: 0, r: 4.5, fx: 'wave', color: '#ffffff', freeze: 60, stun: 0, kb: 0, unblock: true, noBreak: true, cat: 'sword' }) };
    [0, 1, 2, 3].forEach(i => { ev[16 + i * 12] = () => orbit(f, o, i * 1.9 + 0.6, i % 2 ? 0.8 : -0.2); ev[20 + i * 12] = () => { slash(f, { dmg: i === 3 ? 70 : 35, stun: i === 3 ? 40 : 12, kb: i === 3 ? 0.7 : 0, unblock: true, noBreak: true }); if (i === 3) shake(16); }; });
    act(f, 72, 'sword', ev); } } },
{ id: 'renwoxing', book: 'xajh', name: '任我行', title: '日月神教前教主', robe: '#2a2a2a', trim: '#c8312b', pants: '#1a1a1a', skin: '#e4bf98', hair: 'long', hairC: '#1d1d1d', beard: '#1d1d1d', hp: 1150, spd: 4.8, pow: 1.45, stars: 4,
  desc: '吸星大法的正主。隔空把人摄过来，再一口吸光内力。', quote: '老夫纵横天下，岂惧你这后生！',
  skills: [
    { name: '隔空摄物', cd: 8, ai: 'far', desc: '把对手吸到身前并吸一口血（自拟招名）', use: f => act(f, 28, 'palm', { 9: () => proj(f, { dmg: 30, speed: 0.9, r: 0.45, fx: 'qi', color: '#a04aff', stun: 46, kb: 0, pull: true, unblock: true, drain: 0.6, qiSteal: 20, cat: 'grab' }) }) },
    { name: '日月神掌', cd: 2.2, ai: 'far', desc: '沉重掌风（自拟招名）', use: f => act(f, 30, 'palm', { 11: () => proj(f, { dmg: 75, speed: 0.42, r: 0.6, fx: 'palm', color: '#ff5a4a', stun: 24, kb: 0.38, cat: 'palm' }) }) },
    { name: '吸星大法', cd: 7, ai: 'near', desc: '近身吸光对方内力，大量回血', use: f => act(f, 32, 'palm', { 10: () => grab(f, { dmg: 56, drain: 0.5, qiSteal: 100, color: '#a04aff', stun: 34 }) }, { move: lunge(f, 10, 0.16) }) },
    { name: '黑木崖·横扫', cd: 4, ai: 'near', desc: '大开大合一掌扫开四周（自拟招名）', use: f => act(f, 30, 'palm', { 12: () => { melee(f, { dmg: 58, reach: 0.4, r: 1.6, fx: 'wave', color: '#ff5a4a', stun: 26, kb: 0.45, cat: 'palm' }); shake(8); } }) }],
  ult: { name: '吸星大法·百川归海', desc: '持续追着对手吸取的光柱（自拟招名）', use: f => act(f, 96, 'palm', { 6: () => beam(f, { dmg: 10, r: 0.32, life: 90, interval: 10, drain: 1, qiSteal: 4, unblock: true, stun: 14, kb: 0, color: '#a04aff', fx: 'drainbeam', track: true, cat: 'grab' }) }) } },
{ id: 'dongfang', book: 'xajh', name: '东方不败', title: '日月神教教主', robe: '#b8213a', trim: '#f3d27a', pants: '#5a0f1d', skin: '#f6dcc8', hair: 'long', hairC: '#120c0c', scale: 0.96, hp: 1240, spd: 6.4, pow: 1.68, stars: 5,
  desc: '全场最快，绣花针神出鬼没。血薄，被抓住就危险。', quote: '天下英雄，不过如此。',
  skills: [
    { name: '绣花针', cd: 1.1, ai: 'far', desc: '三枚飞针扇形射出（暗器）', use: f => act(f, 18, 'finger', { 5: () => [-0.15, 0, 0.15].forEach(a => { const d = dirTo(f, f.opp), c = Math.cos(a), s = Math.sin(a); proj(f, { vel: mul(norm(v3(d.x * c - d.z * s, d.y, d.x * s + d.z * c)), 1.05), dmg: 22, r: 0.12, fx: 'needle', color: '#f0f0ff', stun: 10, kb: 0.03, cat: 'hidden' }); }) }) },
    { name: '葵花身法', cd: 2.6, ai: 'def', desc: '一闪就到对手身后', use: (f, o) => act(f, 14, 'dash', { 2: () => { teleportBehind(f, o); f.inv = 18; f.ghostT = 12; } }) },
    { name: '一针定穴', cd: 5, ai: 'mid', desc: '疾冲一针，对手定住（自拟招名）', use: f => { f.ghostT = 12; act(f, 22, 'finger', { 7: () => melee(f, { dmg: 40, r: 0.6, freeze: 50, stun: 0, kb: 0, fx: 'palmhit', color: '#ff8aa0', cat: 'hidden' }) }, { move: t => { if (t < 9 && WX.dist(f, f.opp) > 0.9) f.v = mul(dirTo(f, f.opp), 0.5); } }); } },
    { name: '葵花·连刺', cd: 3, ai: 'near', desc: '快到看不清的五连刺（自拟招名）', use: f => { const ev = {}; for (let i = 0; i < 5; i++) ev[4 + i * 4] = () => melee(f, { dmg: i === 4 ? 30 : 14, r: 0.6, stun: i === 4 ? 24 : 8, kb: i === 4 ? 0.3 : 0.02, life: 3, fx: 'palmhit', color: '#ff9ab0', cat: 'hidden' }); f.ghostT = 20; act(f, 30, 'combo', ev, { move: lunge(f, 18, 0.14) }); } }],
  ult: { name: '葵花宝典·万针归宗', desc: '十四枚针从四面八方射向对手（自拟招名）', use: (f, o) => act(f, 40, 'cast', { 10: () => surround(f, o, 14, 5, { dmg: 20, speed: 0.4, r: 0.15, fx: 'needle', color: '#ff9ab0', stun: 12, kb: 0.02, cat: 'hidden' }) }) } },

/* ============================ 神雕侠侣 ============================ */
{ id: 'yangguo', book: 'sdxl', name: '杨过', title: '西狂', robe: '#3d3d46', trim: '#9aa0a8', pants: '#26262c', skin: '#eccaa6', hair: 'long', hairC: '#16120e', weapon: 'heavy', oneArm: true, hp: 1310, spd: 5.2, pow: 1.71, stars: 4,
  desc: '独臂、玄铁重剑，出剑时打不断。黯然销魂掌四面合围，血越少越强。', quote: '十六年都等了，还怕你这一招？',
  skills: [
    { name: '玄铁重剑', cd: 2.6, ai: 'mid', desc: '重剑无锋：出剑时不会被打断，一剑劈飞', use: f => { f.setBuff('superArmor', 22, 1); act(f, 36, 'sword', { 16: () => { slash(f, { dmg: 95, r: 0.95, reach: 1.1, stun: 32, kb: 0.62, color: '#c8ccd4' }); shake(8); } }, { move: lunge(f, 12, 0.18) }); } },
    { name: '弹指神通', cd: 1.2, ai: 'far', desc: '弹出石子，又快又准（暗器）', use: f => act(f, 18, 'finger', { 6: () => proj(f, { dmg: 40, speed: 1.1, r: 0.12, fx: 'pebble', color: '#d8d2c4', stun: 14, kb: 0.06, cat: 'hidden' }) }) },
    { name: '蛤蟆功', cd: 6, ai: 'mid', desc: '蹲下蓄力，猛推一掌', use: f => act(f, 40, 'toad', { 26: () => proj(f, { dmg: 100, speed: 0.32, r: 0.85, life: 32, fx: 'qi', color: '#9fe870', stun: 30, kb: 0.55, cat: 'palm' }) }) },
    { name: '古墓轻功', cd: 2.4, ai: 'def', desc: '无敌闪身，顺势腾空', use: f => evade(f, 0.36, 20, true) }],
  ult: { name: '黯然销魂掌', desc: '四道掌劲从四面合围，血越少伤害越高（最高 2.5 倍）', use: (f, o) => { const rage = 1 + (1 - f.hp / f.maxHp) * 1.5;
    act(f, 46, 'palm', { 12: () => { surround(f, o, 4, 4.5, { dmg: 52 * rage, speed: 0.3, r: 0.6, fx: 'palm', color: '#8fb3ff', stun: 26, kb: 0.3, cat: 'palm', pierce: true }); floatText(top(f), '越伤心越强 ×' + rage.toFixed(1), '#c6d6ff', 20); } }); } } },
{ id: 'xiaolongnv', book: 'sdxl', name: '小龙女', title: '古墓派传人', robe: '#f7f7fb', trim: '#9fc3e6', pants: '#d7dbe6', skin: '#fbe9dc', hair: 'long', hairC: '#141414', weapon: 'sword', scale: 0.95, hp: 1250, spd: 5.8, pow: 1.75, stars: 4,
  desc: '玉蜂针带毒，天罗地网势把人困住。绝技用左右互搏一人使双剑。', quote: '过儿，我们走罢。',
  skills: [
    { name: '玉蜂针', cd: 1.6, ai: 'far', desc: '两枚带毒的金针', use: f => act(f, 20, 'finger', { 6: () => [-0.08, 0.08].forEach(a => { const d = dirTo(f, f.opp), c = Math.cos(a), s = Math.sin(a); proj(f, { vel: mul(norm(v3(d.x * c - d.z * s, d.y, d.x * s + d.z * c)), 1.0), dmg: 22, r: 0.12, fx: 'needle', color: '#ffe066', stun: 10, kb: 0.03, poison: { dur: 180, dps: 10, color: '#ffe066' }, cat: 'hidden' }); }) }) },
    { name: '天罗地网势', cd: 6, ai: 'near', desc: '身周一圈掌网，困住对手', use: f => act(f, 28, 'cast', { 8: () => melee(f, { dmg: 40, reach: 0, r: 2.6, fx: 'wave', color: '#dfefff', freeze: 45, stun: 0, kb: 0, unblock: true, cat: 'palm' }) }) },
    { name: '玉女素心剑', cd: 3.5, ai: 'mid', desc: '突进三剑', use: f => combo(f, 2, 8, 26, 42, '#cfe6ff', 'sword') },
    { name: '古墓轻功', cd: 2.2, ai: 'def', desc: '无敌闪身，顺势腾空', use: f => evade(f, 0.38, 20, true) }],
  ult: { name: '玉女素心·双剑合璧', desc: '分身从背后夹击，本体正面连斩', use: (f, o) => act(f, 50, 'sword', {
    6: () => { const d = flatDir(f, o), p = add(center(o), mul(d, 1.6)); proj(f, { pos: p, vel: mul(d, -0.12), dmg: 70, r: 0.6, fx: 'clone', pose: 'sword', life: 30, pierce: true, noGround: true, stun: 24, kb: 0.1, unblock: true, cat: 'sword' }); },
    12: () => slash(f, { dmg: 40, stun: 16 }), 22: () => slash(f, { dmg: 40, stun: 16 }), 32: () => slash(f, { dmg: 60, stun: 30, kb: 0.5 }) }, { move: lunge(f, 34, 0.12) }) } },

/* ============================ 射雕英雄传 ============================ */
{ id: 'guojing', book: 'sdyx', name: '郭靖', title: '北侠', robe: '#7a5a3a', trim: '#c99a3a', pants: '#3e2e20', skin: '#e0b48a', hair: 'bun', hairC: '#16120e', hp: 1420, spd: 4.8, pow: 1.68, stars: 4,
  desc: '降龙十八掌加左右互搏，可以同时打出两条龙；大漠射雕练出的箭法又快又准。', quote: '为国为民，侠之大者。',
  skills: [
    { name: '降龙十八掌', cd: 2.2, ai: 'far', desc: '火焰金龙掌劲', use: f => act(f, 32, 'palm', { 12: () => { dragon(f, { dmg: 88 }); shake(6); } }) },
    { name: '左右互搏', cd: 5, ai: 'far', desc: '双手各一掌：一高一低两条龙', use: f => act(f, 32, 'palm', { 12: () => { dragon(f, { dmg: 52, spread: v3(0, 0.12, 0), size: 0.7 }); dragon(f, { dmg: 52, spread: v3(0, -0.12, 0), size: 0.7, speed: 0.36 }); shake(8); } }) },
    { name: '易筋锻骨篇', cd: 12, ai: 'buff', desc: '6 秒减伤 35%，并持续回血', use: f => act(f, 24, 'cast', { 6: () => { f.setBuff('armor', 360, 0.35); f.setBuff('regen', 360, 14); } }) },
    { name: '射雕神箭', cd: 2.5, ai: 'far', desc: '大漠射雕的箭法：一支极快的箭（自拟招名）', use: f => act(f, 26, 'finger', { 14: () => proj(f, { dmg: 58, speed: 1.4, r: 0.15, fx: 'arrow', color: '#ffe9c0', stun: 18, kb: 0.15, cat: 'hidden' }) }) }],
  ult: { name: '飞龙在天', desc: '腾空而起，一条巨龙俯冲落地', use: (f, o) => act(f, 52, 'palm', { 1: () => { f.flying = true; f.v.y = 0.3; }, 18: () => { const c = center(o), p = add(center(f), v3(0, 0.5, 0)); dragon(f, { pos: p, vel: mul(norm(sub(c, p)), 0.42), dmg: 240, r: 1.1, size: 2, stun: 50, kb: 0.7, pierce: true, chip: 0.3, homing: 0.04 }); sfx('big'); shake(12); } }) } },
{ id: 'huangrong', book: 'sdyx', name: '黄蓉', title: '丐帮帮主', robe: '#f2c6d0', trim: '#5a9a6a', pants: '#a86a7a', skin: '#fbe6d6', hair: 'bun', hairC: '#141010', weapon: 'staff', scale: 0.92, hp: 1210, spd: 5.7, pow: 1.76, stars: 4,
  desc: '打狗棒绊人，兰花拂穴手点人，落英神剑掌漫天花瓣。软猬甲让近身打她的人自己扎手。', quote: '靖哥哥，这人好笨。',
  skills: [
    { name: '落英神剑掌', cd: 2, ai: 'far', desc: '三片掌风如花瓣飘出', use: f => act(f, 24, 'palm', { 8: () => [-0.2, 0, 0.2].forEach(a => { const d = dirTo(f, f.opp), c = Math.cos(a), s = Math.sin(a); proj(f, { vel: mul(norm(v3(d.x * c - d.z * s, d.y, d.x * s + d.z * c)), 0.45), dmg: 24, r: 0.3, fx: 'petal', color: '#ffb6c8', stun: 12, kb: 0.08, cat: 'palm' }); }) }) },
    { name: '打狗棒法·绊字诀', cd: 4, ai: 'mid', desc: '低扫一棒把人绊倒', use: f => act(f, 28, 'sword', { 9: () => slash(f, { dmg: 42, dy: 0.2, r: 0.8, stun: 40, kb: 0.2, color: '#7dd87d', cat: 'staff' }) }, { move: lunge(f, 9, 0.22) }) },
    { name: '软猬甲', cd: 12, ai: 'buff', desc: '6 秒减伤 25%，近身打她的人反被扎伤', use: f => act(f, 22, 'cast', { 6: () => { f.setBuff('armor', 360, 0.25); f.setBuff('thorns', 360, 40); } }) },
    { name: '兰花拂穴手', cd: 5, ai: 'near', desc: '点穴手法，对手定住 1 秒', use: f => act(f, 22, 'palm', { 7: () => palmHit(f, { dmg: 30, freeze: 60, stun: 0, kb: 0, color: '#ffd1ec' }) }, { move: lunge(f, 8, 0.2) }) }],
  ult: { name: '打狗棒法·天下无狗', desc: '棒影四面八方，八连击防不住', use: f => { const ev = {}; for (let i = 0; i < 8; i++) ev[6 + i * 6] = () => slash(f, { dmg: i === 7 ? 60 : 28, r: 0.9, stun: i === 7 ? 34 : 10, kb: i === 7 ? 0.5 : 0.02, unblock: true, color: '#7dd87d', cat: 'staff' }); act(f, 62, 'sword', ev, { move: lunge(f, 48, 0.1) }); } } },
{ id: 'ouyangfeng', book: 'sdyx', name: '欧阳锋', title: '西毒', robe: '#efe9dc', trim: '#3d6b3a', pants: '#4a4a3a', skin: '#dcb48c', hair: 'long', hairC: '#8a8a8a', beard: '#8a8a8a', weapon: 'staff', hp: 1370, spd: 4.9, pow: 1.55, stars: 4,
  desc: '蛤蟆功一推石破天惊。逆练九阴力量暴涨，但可能走火入魔。', quote: '天下第一，舍我其谁！',
  skills: [
    { name: '蛤蟆功', cd: 2.4, ai: 'mid', desc: '蹲身蓄力，猛推一掌', use: f => act(f, 40, 'toad', { 26: () => { proj(f, { dmg: 105, speed: 0.34, r: 0.85, life: 34, fx: 'qi', color: '#9fe870', stun: 30, kb: 0.55, cat: 'palm' }); shake(8); } }) },
    { name: '蛇杖毒牙', cd: 2, ai: 'far', desc: '蛇杖喷出毒液（自拟招名）', use: f => act(f, 24, 'sword', { 9: () => proj(f, { dmg: 36, speed: 0.5, r: 0.3, fx: 'poison', color: '#7fd15a', stun: 16, kb: 0.1, poison: { dur: 180, dps: 18, color: '#7fd15a' }, cat: 'staff' }) }) },
    { name: '逆练九阴', cd: 10, ai: 'buff', desc: '6 秒伤害 +50%；四分之一几率走火入魔，自己定住', use: f => act(f, 24, 'cast', { 6: () => { f.setBuff('power', 360, 0.5); if (Math.random() < 0.25) { f.setBuff('freeze', 40, 1); floatText(top(f), '走火入魔！', '#ff6a6a', 22); } } }) },
    { name: '灵蛇拳', cd: 3.5, ai: 'near', desc: '手臂像蛇一样拐弯，三连拳', use: f => combo(f, 2, 8, 26, 44, '#9fe870', 'fist') }],
  ult: { name: '蛤蟆功·万钧', desc: '蓄满全力的蛤蟆功（自拟招名）', use: f => act(f, 58, 'toad', { 36: () => { proj(f, { dmg: 290, speed: 0.38, r: 1.3, life: 60, fx: 'qi', color: '#9fe870', stun: 50, kb: 0.7, chip: 0.35, pierce: true, cat: 'palm' }); shake(20); sfx('big'); } }) } },
{ id: 'meichaofeng', book: 'sdyx', name: '梅超风', title: '铁尸', hidden: false, model: { url: 'models/meichaofeng.glb', alt: '/_blob/35ced2b605faee8ba36c04fa4f0aef77' }, robe: '#e8e2d6', trim: '#2a2a2a', pants: '#3a3430', skin: '#d9a982', hair: 'long', hairC: '#141010', scale: 0.96, hp: 1180, spd: 5.9, pow: 1.65, stars: 4,
  desc: '九阴白骨爪近身撕抓，摧心掌隔空伤人，鬼影步来去如风。', quote: '贼汉子，你在哪里？',
  skills: [
    { name: '九阴白骨爪', cd: 2.2, ai: 'near', desc: '扑上去连抓三下，最后一爪抓伤经脉（中毒）', use: f => { const ev = {}; [26, 26, 44].forEach((d, i) => ev[6 + i * 7] = () => melee(f, { dmg: d, r: 0.62, stun: i === 2 ? 26 : 12, kb: i === 2 ? 0.3 : 0.03, cat: 'grab', fx: 'slash', color: '#d9d2ff', poison: i === 2 ? { dur: 150, dps: 14, color: '#b9a6ff' } : null })); act(f, 30, 'palm', ev, { move: lunge(f, 14, 0.24) }); } },
    { name: '摧心掌', cd: 2.6, ai: 'far', desc: '一掌阴劲隔空打出，中掌短暂僵住', use: f => act(f, 24, 'palm', { 9: () => proj(f, { dmg: 58, speed: 0.55, r: 0.4, fx: 'palm', color: '#a99cff', stun: 22, kb: 0.15, freeze: 18, cat: 'palm' }) }) },
    { name: '鬼影步', cd: 3, ai: 'def', cats: ['qi', 'palm', 'hidden', 'sword'], desc: '鬼魅般闪开，再闪到对手背后', use: (f, o) => { evade(f, 0.46, 16); f.action.ev[13] = () => teleportBehind(f, o); } },
    { name: '白蟒鞭', cd: 4, ai: 'mid', desc: '长鞭横扫，远远抽中（自拟）', use: f => act(f, 30, 'sword', { 12: () => melee(f, { dmg: 62, reach: 2.2, r: 0.9, stun: 24, kb: 0.35, cat: 'whip', fx: 'slash', color: '#e8e2d6' }) }) }],
  ult: { name: '九阴白骨爪·千爪', desc: '绕着对手连抓八爪，防不住（自拟招名）', use: (f, o) => { const ev = {}; for (let i = 0; i < 8; i++) { ev[3 + i * 7] = () => orbit(f, o, i * 2.3, ((i % 3) - 1) * 0.5, 1.2); ev[5 + i * 7] = () => melee(f, { dmg: i === 7 ? 70 : 30, r: 0.7, stun: i === 7 ? 40 : 12, kb: i === 7 ? 0.6 : 0.02, unblock: true, cat: 'grab', fx: 'slash', color: '#d9d2ff' }); } act(f, 64, 'palm', ev); } }
}
];

/* ===== 小绝技：平A攒「小绝技气」，攒满一格（50）可放一次，最多存两格。按 M（触屏「技」）=====
 * 威力介于武功和绝技之间，都能被闪、能被挡、能被独孤九剑破。招名后注（自拟）的是游戏里起的名字。 */
const fan = (f, n, spread, o) => { const d = dirTo(f, f.opp), r = norm(v3(-d.z, 0, d.x)); for (let i = 0; i < n; i++) { const k = n > 1 ? (i / (n - 1) - 0.5) * spread : 0; proj(f, Object.assign({}, o, { vel: mul(norm(add(d, mul(r, k))), o.speed || 0.5) })); } };
const MINI = {
  duanyu: { name: '一阳指·连珠', range: 12, desc: '五指连点，后两指会追人（自拟）', use: f => { const ev = {}; for (let i = 0; i < 5; i++) ev[4 + i * 5] = () => fingerP(f, { dmg: 28, homing: i > 2 ? 0.04 : 0, color: '#ffe066' }); act(f, 34, 'finger', ev); } },
  qiaofeng: { name: '降龙·双龙取水', range: 10, desc: '一左一右两条小龙夹击', use: f => act(f, 30, 'palm', { 10: () => { fan(f, 2, 0.9, { dmg: 70, speed: 0.42, r: 0.5, homing: 0.04, fx: 'dragon', color: '#ffb22e', stun: 24, kb: 0.35, cat: 'palm', size: 0.8 }); shake(6); sfx('roar'); } }) },
  xuzhu: { name: '天山折梅手', range: 4, desc: '闪到身前，掌、抓、拂四连', use: (f, o) => { const ev = { 2: () => teleportNear(f, o, mul(flatDir(o, f), 1.2)) }; [30, 30, 30, 50].forEach((d, i) => ev[8 + i * 6] = () => palmHit(f, { dmg: d, stun: i === 3 ? 30 : 14, kb: i === 3 ? 0.4 : 0.03, color: '#bfefff', freeze: i === 3 ? 20 : 0 })); act(f, 40, 'palm', ev); } },
  murong: { name: '慕容剑法·连环', range: 4, desc: '闪身近前三剑（自拟）', use: (f, o) => { const ev = { 2: () => teleportNear(f, o, mul(flatDir(o, f), 1.2)) }; [36, 36, 60].forEach((d, i) => ev[8 + i * 7] = () => slash(f, { dmg: d, stun: i === 2 ? 28 : 14, kb: i === 2 ? 0.4 : 0.04, color: '#d8c38a' })); act(f, 36, 'sword', ev); } },
  jiumozhi: { name: '火焰刀·三焰', range: 12, desc: '三道火焰刀扇形劈出', use: f => act(f, 28, 'palm', { 10: () => fan(f, 3, 0.6, { dmg: 46, speed: 0.55, r: 0.45, fx: 'fire', color: '#ff8a3d', stun: 18, kb: 0.15, cat: 'palm', poison: { dur: 60, dps: 10, color: '#ff8a3d' } }) }) },
  tonglao: { name: '天山六阳掌·寒', range: 10, desc: '一掌寒劲，打中冻住对手', use: f => act(f, 26, 'palm', { 9: () => proj(f, { dmg: 90, speed: 0.5, r: 0.5, fx: 'ice', color: '#bfefff', stun: 20, kb: 0.1, freeze: 40, cat: 'palm' }) }) },
  saodiseng: { name: '般若掌', range: 9, desc: '一掌推出，掌劲越走越大', use: f => act(f, 30, 'palm', { 12: () => { proj(f, { dmg: 130, speed: 0.36, r: 0.5, grow: 0.02, life: 50, fx: 'qi', color: '#ffe9a8', stun: 30, kb: 0.55, cat: 'palm' }); shake(8); } }) },
  linghuchong: { name: '华山剑法·有凤来仪', range: 4, desc: '飞身近前，一剑挑起再追两剑', use: (f, o) => { const ev = { 2: () => teleportNear(f, o, mul(flatDir(o, f), 1.25)) }; [44, 32, 52].forEach((d, i) => ev[8 + i * 7] = () => slash(f, { dmg: d, stun: 18, kb: i === 0 ? 0.3 : 0.08, color: '#e8f4ff' })); act(f, 36, 'sword', ev); } },
  fengqingyang: { name: '独孤九剑·总诀式', range: 12, desc: '三道剑气扇形斩出', use: f => act(f, 26, 'sword', { 9: () => fan(f, 3, 0.7, { dmg: 46, speed: 0.6, r: 0.5, fx: 'swordwave', color: '#ffffff', stun: 18, kb: 0.15, cat: 'sword' }) }) },
  renwoxing: { name: '吸星大法·擒', range: 3, desc: '近身擒住，吸血吸内力', use: f => act(f, 30, 'palm', { 10: () => grab(f, { dmg: 80, drain: 0.6, qiSteal: 8, color: '#a04aff', reach: 0.95, r: 0.9 }) }, { move: lunge(f, 10) }) },
  dongfang: { name: '葵花点穴手', range: 6, desc: '闪到背后，四下飞针点穴（自拟）', use: (f, o) => { const ev = { 2: () => teleportBehind(f, o) }; for (let i = 0; i < 4; i++) ev[8 + i * 4] = () => melee(f, { dmg: 30, r: 0.6, stun: i === 3 ? 40 : 12, kb: 0.03, fx: 'slash', color: '#ff9ab0', cat: 'hidden', life: 3 }); act(f, 30, 'sword', ev); } },
  yangguo: { name: '玄铁剑·重剑无锋', range: 3.5, desc: '一记重劈，挡住也会被震退', use: f => act(f, 34, 'sword', { 16: () => { slash(f, { dmg: 140, r: 0.95, reach: 1.05, stun: 34, kb: 0.7, chip: 0.25, color: '#cfd6e0' }); shake(10); sfx('big'); } }, { move: lunge(f, 14) }) },
  xiaolongnv: { name: '玉女剑法', range: 4, desc: '绕身四剑，每剑换一个方位', use: (f, o) => { const ev = {}; for (let i = 0; i < 4; i++) { ev[2 + i * 8] = () => orbit(f, o, i * 1.6, 0.15, 1.25); ev[5 + i * 8] = () => slash(f, { dmg: i === 3 ? 44 : 28, stun: 16, kb: i === 3 ? 0.35 : 0.04, color: '#cfe6ff' }); } act(f, 38, 'sword', ev); } },
  guojing: { name: '降龙·震惊百里', range: 9, desc: '一掌巨力，打中击飞', use: f => act(f, 32, 'palm', { 12: () => { dragon(f, { dmg: 120, speed: 0.48, r: 0.7, size: 1.1, stun: 34, kb: 0.6 }); shake(8); sfx('roar'); } }) },
  huangrong: { name: '打狗棒·缠字诀', range: 4, desc: '棒影缠身三连，打中会被拖慢', use: f => { const ev = {}; [30, 30, 44].forEach((d, i) => ev[6 + i * 7] = () => slash(f, { dmg: d, stun: 16, kb: 0.04, slow: i === 2 ? 120 : 0, color: '#7dd87d', cat: 'staff' })); act(f, 30, 'sword', ev, { move: lunge(f, 12, 0.1) }); } },
  meichaofeng: { name: '白骨阴风爪', range: 4, desc: '闪到身前，一爪接一爪撕下去（自拟）', use: (f, o) => { const ev = { 2: () => teleportNear(f, o, mul(flatDir(o, f), 1.1)) }; [30, 30, 30, 50].forEach((d, k) => ev[7 + k * 5] = () => melee(f, { dmg: d, r: 0.62, stun: k === 3 ? 28 : 12, kb: k === 3 ? 0.4 : 0.03, cat: 'grab', fx: 'slash', color: '#d9d2ff' })); act(f, 34, 'palm', ev); } },
  duanyanqing: { name: '铁杖连珠指', range: 12, desc: '杖头连发四道指力，后两道追人（自拟）', use: f => { const ev = {}; for (let k = 0; k < 4; k++) ev[5 + k * 5] = () => proj(f, { dmg: 34, speed: 0.95, r: 0.2, fx: 'finger', color: '#e0b84a', stun: 14, kb: 0.08, homing: k > 1 ? 0.04 : 0, cat: 'staff' }); act(f, 30, 'sword', ev); } },
  limochou: { name: '赤练银针', range: 12, desc: '连发五针，后两针追人（自拟）', use: f => { const ev = {}; for (let k = 0; k < 5; k++) ev[4 + k * 4] = () => proj(f, { dmg: 22, speed: 1, r: 0.15, fx: 'needle', color: '#d8e8ff', stun: 10, kb: 0.02, homing: k > 2 ? 0.05 : 0, cat: 'hidden', poison: { dur: 120, dps: 10, color: '#9fd7ff' } }); act(f, 28, 'finger', ev); } },
  liqiushui: { name: '白虹三叠', range: 12, desc: '三道白虹接连打出（自拟）', use: f => { const ev = {}; for (let k = 0; k < 3; k++) ev[6 + k * 7] = () => proj(f, { dmg: 40, speed: 0.65, r: 0.35, homing: 0.05, fx: 'qi', color: '#f4f0ff', stun: 16, kb: 0.15, cat: 'palm' }); act(f, 30, 'palm', ev); } },
  daiqisi: { name: '龙王三连斩', range: 4, desc: '闪到身前三刀（自拟）', use: (f, o) => { const ev = { 2: () => teleportNear(f, o, mul(flatDir(o, f), 1.2)) }; [40, 40, 60].forEach((d, k) => ev[8 + k * 6] = () => slash(f, { dmg: d, stun: 16, kb: k === 2 ? 0.45 : 0.04, color: '#ffb0c8' })); act(f, 30, 'sword', ev); } },
  jinlun: { name: '双轮夹击', range: 10, desc: '两只金轮左右夹击（自拟）', use: f => act(f, 26, 'cast', { 10: () => fan(f, 2, 1.0, { dmg: 60, speed: 0.5, r: 0.45, homing: 0.06, fx: 'qi', color: '#ffd24a', stun: 22, kb: 0.3, cat: 'hidden' }) }) },
  ouyangfeng: { name: '灵蛇杖法', range: 12, desc: '蛇杖甩出两条追人的毒蛇', use: f => act(f, 28, 'sword', { 10: () => fan(f, 2, 0.8, { dmg: 44, speed: 0.42, r: 0.35, homing: 0.05, fx: 'poison', color: '#7fd15a', stun: 18, kb: 0.1, poison: { dur: 150, dps: 16, color: '#7fd15a' }, cat: 'staff' }) }) },
};
WX.BOOKS = { tlbb: '天龙八部', xajh: '笑傲江湖', sdxl: '神雕侠侣', sdyx: '射雕英雄传', yttl: '倚天屠龙记' };
WX.CHARS.forEach(d => { d.scale = d.scale || 1; d.skills.forEach(s => { s.cd = Number((s.cd * 1.3).toFixed(2)); }); d.mini = d.mini || MINI[d.id]; });
})();

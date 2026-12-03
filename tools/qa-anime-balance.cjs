'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const out=process.argv[2]||'qa/anime/balance.json';
const rows=[];
for(let difficulty=0;difficulty<3;difficulty++)for(let match=0;match<20;match++){
 let seed=(0x51977+match*7919+difficulty*877)>>>0;
 const math=Object.create(Math);math.random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 const c={console,Math:math};c.window=c;vm.createContext(c);
 for(const f of ['core','chars','anime-combat'])vm.runInContext(fs.readFileSync('js/'+f+'.js','utf8'),c);
 const W=c.WX,G=W.G,first=match%2?'duanyu':'qiaofeng',other=first==='qiaofeng'?'duanyu':'qiaofeng';
 G.sel=[W.CHARS.findIndex(d=>d.id===first),W.CHARS.findIndex(d=>d.id===other)];G.diff=difficulty;W.startMatch();G.phase='fight';
 const[a,b]=G.F;a.p={x:0,y:0,z:0};b.p={x:0,y:0,z:3.2};
 const playerAI=new W.AI(a,difficulty),moves={},guardFrames=[0,0],ultimates=[0,0];let strikes=0,launches=0,blocked=0;
 W.EV.on('animeMove',({f,id})=>{moves[id]=(moves[id]||0)+1;});
 W.EV.on('animeUltConfirmed',({f})=>{ultimates[f.side]++;});
 W.EV.on('animeUltStrike',()=>strikes++);W.EV.on('impact',({h})=>{if(h.launch)launches++;});
 let frame=0;
 for(;frame<60*180&&G.phase==='fight';frame++){
  // Match exactly the simulation gate used by core for its built-in opponent AI.
  const next=G.frame+1;
  if(!G.cine&&!G.ultIntro&&G.hitstop<=0&&(!G.slow||(G.finisher?next%4===0:next%5<2)))playerAI.update();
  W.advanceCinematic(1/60);W.step();
  G.F.forEach((f,i)=>{if(f.state==='block')guardFrames[i]++;});
 }
 assert.notEqual(G.phase,'fight','AI round must end before test deadline');
 assert(G.F.every(f=>Number.isFinite(f.hp)&&Number.isFinite(f.p.x)&&Number.isFinite(f.p.y)&&Number.isFinite(f.p.z)),'finite state');
 rows.push({difficulty,match,first,winner:G.winner<0?'draw':G.F[G.winner].def.id,seconds:Number((frame/60).toFixed(3)),health:G.F.map(f=>Math.round(f.hp)),guardFrames,ultimates,strikes,launches,moves});
}
const median=a=>{a=a.slice().sort((a,b)=>a-b);return(a[(a.length-1)>>1]+a[a.length>>1])/2;};
const summary=[0,1,2].map(difficulty=>{const list=rows.filter(r=>r.difficulty===difficulty);return{difficulty,matches:list.length,wins:{qiaofeng:list.filter(r=>r.winner==='qiaofeng').length,duanyu:list.filter(r=>r.winner==='duanyu').length,draw:list.filter(r=>r.winner==='draw').length},medianSeconds:median(list.map(r=>r.seconds)),minSeconds:Math.min(...list.map(r=>r.seconds)),maxSeconds:Math.max(...list.map(r=>r.seconds)),guardFrames:list.reduce((n,r)=>n+r.guardFrames[0]+r.guardFrames[1],0),confirmedUltimates:list.reduce((n,r)=>n+r.ultimates[0]+r.ultimates[1],0),launches:list.reduce((n,r)=>n+r.launches,0),antiAirUses:list.reduce((n,r)=>n+(r.moves.jianlong||0)+(r.moves.shaoze||0),0)};});
for(const s of summary){assert(s.wins.qiaofeng>0&&s.wins.duanyu>0,'both fighters must win some seeded matches at difficulty '+s.difficulty);assert(s.guardFrames>0,'AI defends');assert(s.antiAirUses>0,'AI uses anti-air');assert(s.confirmedUltimates>0,'AI can confirm low-health ultimate');}
const report={note:'60 deterministic actual AI-versus-AI rounds; 20 each difficulty, alternating player side; timings use real 60Hz anime simulation. This is combat logic QA, not a physical iPhone performance measurement.',summary,rows};
fs.mkdirSync(require('node:path').dirname(out),{recursive:true});fs.writeFileSync(out,JSON.stringify(report,null,2));console.log(JSON.stringify(summary,null,2));

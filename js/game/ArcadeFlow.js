/* Flow controller. Core owns each best-of-three match; indices stay stable. */
(function(){
class ArcadeFlow {
 constructor(game,roster,{ladderSize=6,bosses=['fengqingyang','renwoxing'],smallRosterBattles=3}={}){
  Object.assign(this,{game,roster,ladderSize,bosses,smallRosterBattles});this.serial=0;this.active=false;this.state='select';
 }
 begin(player,difficulty){
  this.cancel();
  if(!this.roster[player]||this.roster[player].available===false)throw Error('请选择可用侠客。');
  const available=this.roster.map((d,i)=>d.available===false?-1:i).filter(i=>i>=0&&i!==player);
  if(!available.length)throw Error('没有可用对手，请刷新后重试。');
  this.active=true;this.player=player;this.baseDiff=difficulty;this.index=0;this.bestCombo=0;this.arenas=null;
  this.rematches=available.length===1;
  if(this.rematches){
   // Two finished characters: three increasingly difficult duels across arenas.
   this.ladder=Array.from({length:this.smallRosterBattles},()=>available[0]);
  }else{
   let boss=available.find(i=>this.bosses.includes(this.roster[i].id));
   if(boss===undefined)boss=available.slice().sort((a,b)=>(this.roster[b].stars||0)-(this.roster[a].stars||0))[0];
   const pool=available.filter(i=>i!==boss);
   for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]];}
   this.ladder=[...pool.slice(0,Math.min(this.ladderSize-1,pool.length)),boss];
  }
  return this.play();
 }
 config(){return {p1:this.player,p2:this.ladder[this.index],difficulty:Math.min(2,this.baseDiff+(this.rematches?this.index:Math.floor(this.index/2))),index:this.index,total:this.ladder.length,boss:this.index===this.ladder.length-1,rematch:this.rematches};}
 async play(){
  if(!this.active)return false;const ticket=++this.serial;this.state='vs';
  const started=await this.game.startMatch(this.config());
  if(ticket!==this.serial||!this.active)return false;
  if(started===false){this.cancel();return false;}
  this.state='fight';return true;
 }
 async result(winner,bestCombo=0){if(!this.active||this.state!=='fight')return;this.bestCombo=Math.max(this.bestCombo,bestCombo);const ticket=this.serial;
  if(winner===0){this.index++;if(this.index===this.ladder.length){this.active=false;this.state='ending';this.game.ending({player:this.player,bestCombo:this.bestCombo,total:this.ladder.length});return;}this.state='win';await this.game.win({player:this.player,index:this.index,total:this.ladder.length});if(this.active&&ticket===this.serial)return this.play();}
  else {this.state='lose';this.game.lose({draw:winner<0,onContinue:()=>this.play()});}
 }
 cancel(){this.serial++;this.active=false;this.state='select';}
}
WX.ArcadeFlow=ArcadeFlow;
})();

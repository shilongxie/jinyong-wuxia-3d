/* Pure flow controller. Existing core still owns rounds, damage and matchEnd. */
(function(){
class ArcadeFlow {
 constructor(game,roster,{ladderSize=6,bosses=['fengqingyang','renwoxing']}={}){Object.assign(this,{game,roster,ladderSize,bosses});this.serial=0;this.active=false;this.state='select';}
 begin(player,difficulty){this.cancel();this.active=true;this.player=player;this.baseDiff=difficulty;this.index=0;this.bestCombo=0;const boss=this.roster.findIndex(c=>this.bosses.includes(c.id)&&c.id!==this.roster[player].id);const pool=this.roster.map((_,i)=>i).filter(i=>i!==player&&i!==boss);for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]];}this.ladder=[...pool.slice(0,Math.min(this.ladderSize-1,pool.length)),boss].filter(i=>i>=0);return this.play();}
 config(){return {p1:this.player,p2:this.ladder[this.index],difficulty:Math.min(2,this.baseDiff+Math.floor(this.index/2)),index:this.index,total:this.ladder.length,boss:this.index===this.ladder.length-1};}
 async play(){if(!this.active)return;const ticket=++this.serial;this.state='vs';await this.game.startMatch(this.config());if(ticket!==this.serial||!this.active)return;this.state='fight';}
 async result(winner,bestCombo=0){if(!this.active||this.state!=='fight')return;this.bestCombo=Math.max(this.bestCombo,bestCombo);const ticket=this.serial;
  if(winner===0){this.index++;if(this.index===this.ladder.length){this.active=false;this.state='ending';this.game.ending({player:this.player,bestCombo:this.bestCombo,total:this.ladder.length});return;}this.state='win';await this.game.win({player:this.player,index:this.index,total:this.ladder.length});if(this.active&&ticket===this.serial)return this.play();}
  else {this.state='lose';this.game.lose({draw:winner<0,onContinue:()=>this.play()});}
 }
 cancel(){this.serial++;this.active=false;this.state='select';}
}
WX.ArcadeFlow=ArcadeFlow;
})();

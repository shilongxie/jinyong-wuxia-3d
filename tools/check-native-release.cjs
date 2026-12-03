/* Native main-release roster and small-roster arcade behavior. */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const c={console,URLSearchParams,location:{search:''}};c.window=c;vm.createContext(c);
for(const file of ['core','chars','model-trials'])vm.runInContext(fs.readFileSync('js/'+file+'.js','utf8'),c);
const originals=c.WX.CHARS.slice();
vm.runInContext(fs.readFileSync('js/animation-models.js','utf8'),c);
assert.deepEqual(Array.from(c.WX.CHARS,d=>d.id),['qiaofeng','limochou']);
assert.equal(c.WX.ALL_CHARS.length,24);assert.equal(c.WX.UNAVAILABLE_CHARS.length,22);
for(const d of c.WX.ALL_CHARS){const source=originals.find(x=>x.id===d.id);assert.strictEqual(d.skills,source.skills);assert.strictEqual(d.ult,source.ult);}
for(const d of c.WX.CHARS){assert(d.model.native);assert.equal(d.model.runtimeRetargeting,false);assert(!d.model.url.includes('/v3/'));assert.equal(d.model.height,1.75);assert.deepEqual(Array.from(d.model.transform.rot),[0,90,0]);}
const weapon=JSON.parse(fs.readFileSync('assets/models/chars/limochou.json','utf8')).weapon;
assert.equal(JSON.stringify(c.WX.CHARS[1].model.weapon),JSON.stringify(weapon));
vm.runInContext(fs.readFileSync('js/game/ArcadeFlow.js','utf8'),c);
(async()=>{
 const starts=[],wins=[],losses=[];let ending;
 const flow=new c.WX.ArcadeFlow({startMatch:async config=>{starts.push(config);return true;},win:async data=>wins.push(data),lose:data=>losses.push(data),ending:data=>ending=data},c.WX.CHARS);
 await flow.begin(0,0);assert.equal(flow.state,'fight');assert.deepEqual(Array.from(flow.ladder),[1,1,1]);assert.equal(starts[0].difficulty,0);
 await flow.result(1,2);assert.equal(flow.index,0);assert.equal(flow.state,'lose');await losses[0].onContinue();assert.equal(flow.state,'fight');
 await flow.result(0,3);assert.equal(flow.index,1);assert.equal(starts.at(-1).difficulty,1);
 await flow.result(0,6);assert.equal(flow.index,2);assert.equal(starts.at(-1).difficulty,2);
 await flow.result(0,4);assert.equal(flow.state,'ending');assert.equal(flow.active,false);assert.equal(ending.total,3);assert.equal(ending.bestCombo,6);assert.equal(wins.length,2);
 const blocked=new c.WX.ArcadeFlow({startMatch:async()=>false},c.WX.CHARS);assert.equal(await blocked.begin(1,1),false);assert.equal(blocked.state,'select');assert.equal(blocked.active,false);
 c.WX.CHARS[1].available=false;assert.throws(()=>blocked.begin(0,0),/没有可用对手/);assert.throws(()=>blocked.begin(1,0),/可用侠客/);
 console.log('PASS: two native playable fighters, all24 skill definitions preserved, fixed weapon, three progressive duels, retry, ending, failed preload gate');
})().catch(e=>{console.error(e);process.exitCode=1;});

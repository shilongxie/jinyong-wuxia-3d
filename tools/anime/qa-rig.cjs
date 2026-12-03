/* Direct screenshots of the shipped cutout module, not image composites. */
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const out=path.resolve('qa/anime/rig');fs.mkdirSync(out,{recursive:true});
(async()=>{const b=await chromium.launch({headless:true,channel:'chrome'}),p=await b.newPage({viewport:{width:1280,height:720}}),errors=[];p.on('pageerror',e=>errors.push(e.message));
try{await p.goto('http://localhost:8766/tools/anime/preview.html');await p.evaluate(()=>ready);
const clips=['idle','jab','hook','elbow','fan_poke','fan_sweep','spin_kick','heavy_launch','qinlong','jianlong','kanglong','feilong','shaoshang','shangyang','shaoze','beiming','blink','ult_start','ult_combo','ult_finish'];
const report={technique:'deterministic-cutout-skeleton',independentAIAnimationFrames:false,errors,poses:[]};
for(const clip of clips){await p.evaluate(c=>draw(c==='idle'?'':c,.4),clip);await p.screenshot({path:path.join(out,clip+'.png')});report.poses.push(await p.evaluate(c=>({clip:c,drawCalls:renderer.info.render.calls,triangles:renderer.info.render.triangles,characters:rigs.map(r=>({id:r.def.id,meshes:r.meshes.length,height:r.height,currentClip:r.currentClip,finite:r.meshes.every(m=>m.matrixWorld.elements.every(Number.isFinite))}))}),clip));}
const pre=await p.evaluate(()=>({geometries:renderer.info.memory.geometries,textures:renderer.info.memory.textures}));
await p.evaluate(()=>{rigs.forEach(r=>r.dispose());renderer.render(scene,camera);});const post=await p.evaluate(()=>({geometries:renderer.info.memory.geometries,textures:renderer.info.memory.textures}));report.memory={pre,post,sharedTexturesCached:true};report.passed=!errors.length&&report.poses.every(p=>p.characters.every(c=>c.finite))&&post.geometries===0;
fs.writeFileSync(path.join(out,'report.json'),JSON.stringify(report,null,2));console.log(JSON.stringify({passed:report.passed,poses:report.poses.length,errors,memory:report.memory}));if(!report.passed)process.exitCode=1;
}finally{await b.close();}})().catch(e=>{console.error(e);process.exitCode=1;});

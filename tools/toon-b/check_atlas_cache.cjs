/* Memory ownership regression, independent of final character artwork. */
const assert=require('node:assert/strict'),Cache=require('../../js/toon-atlas-cache.js');
(async()=>{
 const disposed=[],cache=new Cache({loader:async url=>({image:{width:2048,height:2048},dispose:()=>disposed.push(url)})});
 cache.retain(['a','b','not-retained']);await Promise.all([cache.load('a'),cache.load('b')]);assert.equal(cache.stats.pages,2);assert.equal(cache.stats.decodedBytes,32*1024*1024);assert.equal(cache.get('not-retained'),null);
 cache.retain(['b','c']);assert.deepEqual(disposed,['a']);await cache.load('c');assert.equal(cache.stats.pages,2);assert.deepEqual(cache.stats.urls,['b','c']);cache.clear();assert.equal(cache.stats.pages,0);assert.deepEqual(disposed,['a','b','c']);
 let finish,staleClosed=0;const pending=new Cache({loader:()=>new Promise(resolve=>{finish=resolve;})});pending.retain(['old']);const work=pending.load('old');pending.clear();finish({image:{width:512,height:768},dispose:()=>staleClosed++});await assert.rejects(work,{name:'AbortError'});assert.equal(staleClosed,1);assert.equal(pending.stats.pages,0);
 let oversizeClosed=0;const oversized=new Cache({loader:async()=>({image:{width:4096,height:2048},dispose:()=>oversizeClosed++})});oversized.retain(['huge']);await assert.rejects(oversized.load('huge'),/2048/);assert.equal(oversizeClosed,1);assert.equal(oversized.stats.pages,0);
 console.log('PASS: at most two 2048 atlas pages / 32 MiB RGBA; eviction, clip reset, stale decode and oversized resources release their bitmaps.');
})().catch(error=>{console.error(error);process.exit(1);});

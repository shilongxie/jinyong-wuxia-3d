// Local race fixture: production StageManager.load/cancelPending and UI functions.
// No network or renderer; only the 90s outer deadline is shortened to 25ms.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const stageCode=fs.readFileSync('js/stage/StageManager.js','utf8'),uiCode=fs.readFileSync('js/ui.js','utf8');
const nodes=new Map(),get=id=>{if(!nodes.has(id))nodes.set(id,{hidden:false,textContent:'',innerHTML:'',style:{},classList:{add(){},remove(){}}});return nodes.get(id);};
const context={console,AbortController,Map,Set,URL,Error,Blob,clearTimeout,setTimeout:(fn,ms)=>setTimeout(fn,ms===90000?25:ms),THREE:{FogExp2:class{},Fog:class{}},$ :get,
 G:{phase:'select',stageLoading:false,sel:[0,1]},CHARS:[{id:'qiaofeng',name:'乔峰'},{id:'limochou',name:'李莫愁'}],sel:[null,null],failedModels:new Set(),
 controls:{reset(){},configure(){}},fighterArt:()=>'',showNativeProgress(){},sleep:async()=>{},stageSelect:{value:'huashan'},arcade:{},stageErrors:[],modelErrors:[],starts:0,WX:{EV:{emit(){}},STAGES:[]},EV:{emit(){}}};
context.sceneError=id=>context.stageErrors.push(id);context.assetError=e=>context.modelErrors.push(e);context.WX.toMenu=()=>{context.G.phase='select';};context.WX.startMatch=()=>{context.starts++;context.G.phase='fight';};vm.createContext(context);vm.runInContext(stageCode,context);
const ST=context.WX.StageManager,st=Object.create(ST.prototype),defs={huashan:{id:'huashan',name:'华山'},bamboo:{id:'bamboo',name:'竹林'}};
Object.assign(st,{generation:0,current:null,requested:'huashan',scene:{},legacy:{visible:false},group:{add(){}},lights:{hemi:{color:{setHex(){}}},sun:{color:{setHex(){}}},fill:{}},sun:{setDirection(){}},release(){this.active=null;}});st.def=id=>defs[id];st.preload=async()=>({});const pending=new Map(),disposed=[];
st.prepare=d=>new Promise(resolve=>pending.set(d.id,resolve));
const bundle=id=>({group:{traverse(){},clear(){disposed.push(id);},removeFromParent(){}},owned:[],env:{texture:{},dispose(){}},weather:{}});
context.WX.V={stages:st,prepareFighters:async()=>true,stopPreview(){}};
vm.runInContext('let matchRequest=0,lastOpponent=null,lastArena=null,arenaRequest=0,arenaReady=false,arenaStarted=false;\n'+uiCode.slice(uiCode.indexOf('async function loadArena('),uiCode.indexOf('function caption('))+'\n'+uiCode.slice(uiCode.indexOf('async function launchMatch('),uiCode.indexOf('const arcade=WX.arcade=')),context);
const flush=()=>new Promise(resolve=>setImmediate(resolve));
(async()=>{
 const first=context.launchMatch({p1:0,p2:1,difficulty:1});await flush();assert(pending.has('huashan'));
 assert.equal(await first,false,'first request must return to menu on its deadline');assert.equal(context.G.stageLoading,false);assert.deepEqual(context.stageErrors,['huashan']);
 context.stageSelect.value='bamboo';const second=context.launchMatch({p1:0,p2:1,difficulty:1});await flush();assert(pending.has('bamboo'));assert.equal(context.G.stageLoading,true);
 pending.get('huashan')(bundle('old-huashan'));await flush();await flush();
 assert.equal(context.G.stageLoading,true,'late old finally must not clear the new loading flag');assert.equal(st.current,null,'late cancelled stage must not activate');assert(disposed.includes('old-huashan'),'late prepared GPU bundle must be disposed');assert.equal(context.starts,0);
 pending.get('bamboo')(bundle('new-bamboo'));assert.equal(await second,true);assert.equal(st.current.id,'bamboo');assert.equal(context.G.stageLoading,false);assert.equal(context.starts,1);
 // An existing good scene cannot make a mismatched target load count as success.
 context.stageSelect.value='huashan';st.load=async()=>defs.bamboo;
 const mismatch=await context.launchMatch({p1:0,p2:1,difficulty:1});assert.equal(mismatch,false);assert.equal(context.starts,1,'target mismatch must not start another fight');assert.equal(context.stageErrors.at(-1),'huashan');
 const report={passed:true,shortenedDeadlineMs:25,oldLateStageActivated:false,newLoadingFlagPreserved:true,stalePreparedBundleDisposed:true,matchingNewStageStarted:true,mismatchedTargetBlocked:true,networkRequests:0};
 fs.writeFileSync('qa/native-game/stage-late-request-result.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report));
})().catch(e=>{console.error(e);process.exit(1)});

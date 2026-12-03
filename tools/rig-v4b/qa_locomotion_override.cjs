/* Execute the formal view's actual animation update with a small action stub. */
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),THREE=require('three');
const root=path.resolve(__dirname,'../..'),source=fs.readFileSync(path.join(root,'js/view.js'),'utf8');
const code=source.slice(source.indexOf('function updateAnim('),source.indexOf('function attachModel('));
const G={cine:null,hitstop:0,finisher:null,slow:0},context={THREE,G,animKey:(_v,f)=>f.qaKey,assetError:()=>{throw Error('unexpected missing clip');}};
vm.createContext(context);vm.runInContext(code,context);
function sample(key,metresPerSecond,locomotion,guardWalkAnimation){
 let rate,delta;
 const action={getClip:()=>({duration:1}),setEffectiveTimeScale:r=>rate=r};
 const v={anim:{acts:{[key]:action},key,lastAct:null,player:{update:d=>delta=d}},model:{locomotion,guardWalkAnimation}};
 const f={qaKey:key,state:'walk',action:null,v:{x:metresPerSecond/60,z:0}};
 context.updateAnim(v,f,1/60);return {rate,delta,visualDelta:v.anim.visualDelta};
}
const numeric=sample('walk_fwd',1.5,{walk_fwd:.862});assert(Math.abs(numeric.rate-1.5/.862)<1e-10);
const object=sample('walk_fwd',1.5,{walk_fwd:{speedMps:2,minRate:.1,maxRate:3}});assert.equal(object.rate,.75);
const defaults={};for(const [clip,speed]of Object.entries({walk_fwd:1.5,walk_back:1.3,strafe:1.5,strafe_r:1.5,run:3})){defaults[clip]=sample(clip,speed).rate;assert.equal(defaults[clip],1);}
assert.equal(sample('walk_fwd',1.5,{walk_fwd:0}).rate,1);
G.hitstop=8;const stopped=sample('walk_fwd',1.5);assert.equal(stopped.delta,0);assert.equal(stopped.visualDelta,0);
G.hitstop=0;const guardRate=sample('guard_walk_back',1.3,{walk_back:1.3},'guard_walk_back');assert.equal(guardRate.rate,1);
const guardContext={G:{phase:'fight',cine:null}};vm.createContext(guardContext);vm.runInContext(source.slice(source.indexOf('function animKey('),source.indexOf('function updateAnim(')),guardContext);
const guardView={anim:{acts:{block:{},guard_walk_back:{}}},model:{guardWalkAnimation:'guard_walk_back'}},guardFighter={state:'block',v:{x:.02,z:0}};
assert.equal(guardContext.animKey(guardView,guardFighter),'guard_walk_back');guardFighter.v.x=0;assert.equal(guardContext.animKey(guardView,guardFighter),'block');guardFighter.v.x=.02;delete guardView.anim.acts.guard_walk_back;assert.equal(guardContext.animKey(guardView,guardFighter),'block');delete guardView.model.guardWalkAnimation;assert.equal(guardContext.animKey(guardView,guardFighter),'block');
const nativeContext={THREE};vm.createContext(nativeContext);vm.runInContext(fs.readFileSync(path.join(root,'js/native-animation.js'),'utf8'),nativeContext);const rig=new THREE.Group(),bone=new THREE.Bone();bone.name='mixamorigHips';rig.add(bone);const clip=name=>new THREE.AnimationClip(name,1,[new THREE.QuaternionKeyframeTrack('mixamorigHips.quaternion',[0,1],[0,0,0,1,0,0,0,1])]);const player=new nativeContext.NativeCharacterAnimation(rig,[clip('idle_fight'),clip('guard_walk_back')]);player.playAnim('guard_walk_back');player.update(3.5);assert.equal(player.current.loop,THREE.LoopRepeat);assert(Math.abs(player.current.time-.5)<1e-6);player.dispose();
const result={passed:true,numericMetadataRate:numeric.rate,objectMetadataRate:object.rate,unchangedDefaultRates:defaults,invalidMetadataFallsBack:true,hitstopAnimationDelta:stopped.delta,guardWalkRate:guardRate.rate,guardWalkSelectionAndFallback:true,guardWalkRepeatsAcrossLoops:true,realIPhoneSafariTested:false};
const out=path.join(root,'qa/rig/v4b/locomotion-override-result.json');fs.mkdirSync(path.dirname(out),{recursive:true});fs.writeFileSync(out,JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result,null,2));

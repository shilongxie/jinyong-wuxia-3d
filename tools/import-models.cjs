/* Validate and preview a Mixamo GLB before installing it in this game. */
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const vm = require('node:vm');
const { execFileSync } = require('node:child_process');
const root = path.join(__dirname, '..');
const modelDir = process.env.JINYONG_MODELS || path.join(os.homedir(), 'Downloads', 'jinyong_models');
const url = process.env.JINYONG_URL || 'http://localhost:8766/';
const charsFile = path.join(root, 'js', 'chars.js');
const charsSource = fs.readFileSync(charsFile, 'utf8');
const roster = vm.createContext({});
roster.window = roster;
for (const name of ['core.js','chars.js']) vm.runInContext(fs.readFileSync(path.join(root,'js',name),'utf8'),roster);

function glbJson(file) {
  const b = fs.readFileSync(file);
  if (b.length < 20 || b.toString('ascii',0,4) !== 'glTF' || b.readUInt32LE(4)!==2 ||
      b.readUInt32LE(8)!==b.length || b.toString('ascii',16,20)!=='JSON')
    throw Error('GLB v2 文件头无效');
  return JSON.parse(b.toString('utf8',20,20+b.readUInt32LE(12)));
}
function inspect(file) {
  const doc = glbJson(file);
  const context = vm.createContext({console});
  const THREE = vm.runInContext(fs.readFileSync(path.join(root,'lib','three.min.js'),'utf8')+'\nTHREE;',context);
  const nodes = doc.nodes || [];
  const joints = new Set((doc.skins || []).flatMap(s=>s.joints||[]));
  if (!joints.size || !nodes.some(n=>Number.isInteger(n.skin)&&Number.isInteger(n.mesh) && doc.meshes?.[n.mesh]?.primitives.some(p=>p.attributes?.JOINTS_0!==undefined&&p.attributes?.WEIGHTS_0!==undefined)))
    throw Error('没有找到蒙皮网格');
  const bones = {};
  for (const i of joints) {
    const name = nodes[i]?.name || '';
    const key = name.match(/^mixamorig\d*[:_]?(.+)$/i)?.[1].toLowerCase();
    if (!key) throw Error('蒙皮骨骼名不以 mixamorig 开头：'+name);
    bones[key]=i;
  }
  for (const key of ['hips','leftupleg','rightarm','leftarm','leftforearm','rightforearm','leftleg','rightleg'])
    if (!(key in bones)) throw Error('缺少 Mixamo 骨骼 '+key);
  const objects = nodes.map(n=>{
    const o = new THREE.Object3D();
    if(n.matrix) o.matrix.fromArray(n.matrix).decompose(o.position,o.quaternion,o.scale);
    else {
      if(n.translation)o.position.fromArray(n.translation);
      if(n.rotation)o.quaternion.fromArray(n.rotation);
      if(n.scale)o.scale.fromArray(n.scale);
    }
    return o;
  });
  nodes.forEach((n,i)=>(n.children||[]).forEach(j=>objects[i].add(objects[j])));
  const position=key=>objects[bones[key]].getWorldPosition(new THREE.Vector3());
  const lateral=position('leftarm').sub(position('rightarm')).normalize();
  const angles=['left','right'].map((side,i)=>{
    const arm=position(side+'forearm').sub(position(side+'arm')).normalize();
    return Math.acos(THREE.MathUtils.clamp(arm.dot(lateral)*(i?-1:1),-1,1))*180/Math.PI;
  });
  if (angles.some(a=>a>53) || Math.abs(angles[0]-angles[1])>16)
    throw Error('不是对称的 T/A 字站姿，手臂与水平线夹角 '+angles.map(a=>a.toFixed(0)).join('/'));
  for(const side of ['left','right']) {
    if(position(side+'leg').y>=position(side+'upleg').y) throw Error('腿部姿势不符合 Y 轴向上的站姿');
  }
  return { joints:[...Object.keys(bones)].sort(), angles:angles.map(a=>Math.round(a)),
    weapons:nodes.filter(n=>/sword|weapon|blade|staff|jian|刀|剑|武器/i.test(n.name||'')).map(n=>n.name) };
}
function candidates() {
  if(!fs.existsSync(modelDir))return [];
  return fs.readdirSync(modelDir).filter(f=>f.endsWith('.glb')&&!fs.existsSync(path.join(root,'models',f)));
}
async function preview(file,id,source) {
  const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
  const browser=await chromium.launch({executablePath:process.env.CHROME_PATH,args:['--enable-unsafe-swiftshader']});
  try {
    const page=await browser.newPage({viewport:{width:1100,height:700}});
    await page.route('**/models/'+id+'.glb',route=>route.fulfill({path:file,contentType:'model/gltf-binary'}));
    await page.route('**/js/chars.js',route=>route.fulfill({body:source,contentType:'application/javascript'}));
    const errors=[];page.on('pageerror',e=>errors.push(e.message));
    await page.goto(new URL('tools/portrait.html',url).href);
    const portraits={};
    for (const [mode,w,h] of [['bust',360,450],['full',480,900]]) {
      const encoded=await page.evaluate(async ({id,mode,w,h})=>{
        const uri=await shoot('../models/'+id+'.glb',mode,w,h);
        if(!uri.startsWith('data:image/png'))throw Error(uri);
        const c=document.querySelector('canvas'),g=c.getContext('webgl2')||c.getContext('webgl');
        const pixels=new Uint8Array(w*h*4);g.readPixels(0,0,w,h,g.RGBA,g.UNSIGNED_BYTE,pixels);
        if(!pixels.some((v,i)=>i%4===3&&v>128))throw Error('头像没有渲染出模型');
        return c.toDataURL('image/webp',.9).split(',')[1];
      },{id,mode,w,h});
      portraits[mode]=Buffer.from(encoded,'base64');
    }
    await page.goto(url);await page.locator('#enterBtn').click();
    const side=index=>page.locator('.card[data-i="'+index+'"]');
    await side(roster.WX.CHARS.findIndex(d=>d.id===id)).click();
    await side(roster.WX.CHARS.findIndex(d=>d.id==='duanyu')).click();
    await page.locator('#startBtn').click();
    await page.waitForFunction(()=>window.__getViews?.()[0]?.anim, null, {timeout:90000});
    const rig=await page.evaluate(()=>{
      const v=__getViews()[0];
      const keys=['idle','walk','punch','kick','sword','cast','hit','ko'];
      return {missing:keys.filter(k=>!v.anim.acts[k]), size:v.model.holder.scale.y};
    });
    if(rig.missing.length||!(rig.size>0)||errors.length)
      throw Error('对战预检失败 '+JSON.stringify({rig,errors}));
    return portraits;
  } finally { await browser.close(); }
}
async function main() {
  const [id,...options]=process.argv.slice(2);
  if(!id || id==='--scan') {
    const files=candidates();
    if(!files.length)console.log('没有待导入模型：'+modelDir);
    for(const file of files) {
      const name=path.basename(file,'.glb');
      try {
        if(!roster.WX.CHARS.some(d=>d.id===name))throw Error('未知英雄 id');
        const {joints,angles,weapons}=inspect(path.join(modelDir,file));
        console.log(file,{bones:joints.length,angles,weapons});
      } catch(e) { console.error(file,e.message);process.exitCode=1; }
    }
    return;
  }
  const hero=roster.WX.CHARS.find(d=>d.id===id);
  if(!hero||hero.model)throw Error('英雄 id 不存在，或已配置模型：'+id);
  if(options.some(o=>!/^--(?:own-weapon|yaw=(?:90|180|-90)|height=\d+(?:\.\d+)?)$/.test(o)))
    throw Error('可用选项：--own-weapon --yaw=90 --height=1.15');
  const entry=path.join(modelDir,id+'.glb'), edited=inspect(entry);
  const asset=path.join(root,'models',id+'.glb');
  if(fs.existsSync(asset))throw Error('模型文件已经存在：'+asset);
  const own=options.includes('--own-weapon')||edited.weapons.length>0;
  const yaw=Number(options.find(o=>o.startsWith('--yaw='))?.split('=')[1]||0);
  const height=Number(options.find(o=>o.startsWith('--height='))?.split('=')[1]||0);
  const config="model: { url: 'models/"+id+".glb'"+(own?', ownWeapon: true':'')+(yaw?', yaw: '+yaw:'')+
    (height?', height: '+height:'')+' }, ';
  const source=charsSource.replace("id: '"+id+"', ","id: '"+id+"', "+config);
  const temp=fs.mkdtempSync(path.join(os.tmpdir(),'jinyong-model-'));
  try {
    let file=entry;
    if(fs.statSync(entry).size>8*1024*1024) {
      file=path.join(temp,id+'.glb');
      execFileSync('gltf-transform',['optimize',entry,file,'--compress','false','--texture-compress','webp','--texture-size','2048',
        '--flatten','false','--join','false','--simplify','false','--palette','false','--prune','false'],{stdio:'inherit'});
      if(JSON.stringify(inspect(file).joints)!==JSON.stringify(edited.joints))
        throw Error('压缩改变了蒙皮骨骼');
    }
    const portraits=await preview(file,id,source);
    fs.copyFileSync(file,asset,fs.constants.COPYFILE_EXCL);
    for(const [mode,bytes] of Object.entries(portraits))fs.writeFileSync(path.join(root,'img',id+'_'+mode+'.webp'),bytes);
    fs.writeFileSync(charsFile,source);
    console.log(id,'模型和头像已导入，完成骨骼、渲染和动画片段预检。');
  } finally { fs.rmSync(temp,{recursive:true,force:true}); }
}
main().catch(e=>{ console.error(e.stack||e);process.exitCode=1; });

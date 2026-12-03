/* Deterministic cutout preparation from the two user-approved character sheets.
 * No generated animation frames: the same RGBA parts are reused by the bone rig. */
const sharp = require('sharp');
const fs = require('fs/promises');
const path = require('path');
const ROOT = path.resolve(__dirname, '../..');
const OUT = path.join(ROOT, 'assets/anime');
const manifest = { version: '20261203-anime1', technique: 'approved-sheet-cutout-skeleton', characters: {} };
const cleaned=new Map();
async function transparentSheet(id){
 if(cleaned.has(id))return cleaned.get(id);
 const {data,info}=await sharp(path.join(ROOT,`assets/concepts/anime-v1/${id}-sheet-v1.png`)).ensureAlpha().raw().toBuffer({resolveWithObject:true});
 const {width:w,height:h}=info,n=w*h,seen=new Uint8Array(n),queue=new Int32Array(n);let head=0,tail=0;
 const candidate=p=>{const i=p*4,r=data[i],g=data[i+1],b=data[i+2];return Math.min(r,g,b)>146&&Math.max(r,g,b)<241&&Math.max(r,g,b)-Math.min(r,g,b)<23;};
 const add=p=>{if(p>=0&&p<n&&!seen[p]&&candidate(p)){seen[p]=1;queue[tail++]=p;}};
 for(let x=0;x<w;x++){add(x);add((h-1)*w+x);}for(let y=0;y<h;y++){add(y*w);add(y*w+w-1);}
 while(head<tail){const p=queue[head++],x=p%w;data[p*4+3]=0;if(x)add(p-1);if(x<w-1)add(p+1);add(p-w);add(p+w);}
 const result=await sharp(data,{raw:{width:w,height:h,channels:4}}).png().toBuffer();cleaned.set(id,result);return result;
}
async function removeSpecks(input,id,name){
 const {data,info}=await sharp(input).ensureAlpha().raw().toBuffer({resolveWithObject:true});const w=info.width,h=info.height,n=w*h,seen=new Uint8Array(n),queue=new Int32Array(n);
 // Closed pockets between a shoe and the printed baseline are not exterior-flood
 // reachable. Paper is neutral warm gray; garment whites are distinctly ivory
 // and the cel shadows are cool, so remove those residual paper pixels too.
 if(!['full','bust','roar','injured'].includes(name))for(let p=0;p<n;p++){const i=p*4,r=data[i],g=data[i+1],b=data[i+2];if(r>=g&&g>=b&&Math.min(r,g,b)>143&&r-b<(id==='qiaofeng'?27:12))data[i+3]=0;}
 for(let start=0;start<n;start++){if(seen[start]||data[start*4+3]<16)continue;let head=0,tail=1;queue[0]=start;seen[start]=1;while(head<tail){const p=queue[head++],x=p%w;for(const q of [x?p-1:-1,x<w-1?p+1:-1,p-w,p+w])if(q>=0&&q<n&&!seen[q]&&data[q*4+3]>=16){seen[q]=1;queue[tail++]=q;}}
 if(tail<45)for(let i=0;i<tail;i++)data[queue[i]*4+3]=0;
 }
 return sharp(data,{raw:{width:w,height:h,channels:4}}).png().toBuffer();
}
async function cut(id, name, pts, pivot, end, options = {}) {
  const minX = Math.max(0, Math.floor(Math.min(...pts.map(p=>p[0])))-1), minY = Math.max(0, Math.floor(Math.min(...pts.map(p=>p[1])))-1);
  const width = Math.ceil(Math.max(...pts.map(p=>p[0])))-minX+2, height = Math.ceil(Math.max(...pts.map(p=>p[1])))-minY+2;
  const polygon = pts.map(([x,y])=>`${x-minX},${y-minY}`).join(' ');
  const mask = Buffer.from(`<svg width="${width}" height="${height}"><polygon points="${polygon}" fill="white"/></svg>`);
  const file = `parts/${id}-${name}.webp`;
  const crop=await sharp(await transparentSheet(id)).extract({left:minX,top:minY,width,height}).ensureAlpha().composite([{input:mask,blend:'dest-in'}]).png().toBuffer();
  await sharp(await removeSpecks(crop,id,name)).webp({lossless:true}).toFile(path.join(OUT,file));
  const entry = { file, width, height, pivot: [pivot[0]-minX,pivot[1]-minY], ...(end?{end:[end[0]-pivot[0],end[1]-pivot[1]]}:{}), ...options };
  manifest.characters[id].parts[name]=entry;
  return entry;
}
async function vector(id,name,svg,width,height,pivot,end){
  const file=`parts/${id}-${name}.webp`;
  await sharp(Buffer.from(svg)).webp({lossless:true}).toFile(path.join(OUT,file));
  manifest.characters[id].parts[name]={file,width,height,pivot,...(end?{end}:{}),authored:true};
}
const svg=(w,h,body)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`;
async function hands(id){
 const skin='#e1af7f',shadow='#ac754f',line='#231e1d';
 await vector(id,'joint',svg(58,58,`<path d="M14 4Q31 0 46 11Q57 28 46 46Q29 58 11 44Q0 28 14 4Z" fill="${skin}"/><path d="M39 7Q57 26 46 46Q32 57 19 49L30 39 36 23Z" fill="${shadow}"/>`),58,58,[29,29]);
 await vector(id,'fist',svg(64,68,`<path d="M20 6 L39 6 51 17 54 38 44 55 18 59 7 47 9 25Z" fill="${skin}" stroke="${line}" stroke-width="3" stroke-linejoin="round"/><path d="M41 15L46 37 36 50 17 51 18 59 44 55 54 38 51 17Z" fill="${shadow}"/><path d="M12 28L23 24 29 31 30 46M25 11L26 24M35 12L37 25M45 21L46 31" fill="none" stroke="${line}" stroke-width="2.2" stroke-linecap="round"/>`),64,68,[29,53]);
 await vector(id,'palm',svg(75,103,`<path d="M25 91L19 75 9 56Q5 46 12 44L28 58 25 20Q25 11 31 13L36 46 36 10Q38 2 43 9L45 44 48 14Q51 8 55 16L54 48 60 28Q65 23 66 32L62 64 53 89 45 98Z" fill="${skin}" stroke="${line}" stroke-width="3" stroke-linejoin="round"/><path d="M55 49L61 36 58 66 49 87 45 98 33 94 40 78Z" fill="${shadow}"/><path d="M29 61L38 71 38 85M37 46L37 61M45 44L45 60M54 48L51 62" fill="none" stroke="${line}" stroke-width="2"/>`),75,103,[37,94]);
 await vector(id,'finger',svg(66,109,`<path d="M17 95L13 76 15 55 23 50 26 16Q28 4 34 11L35 51 43 49 54 57 57 79 48 99 29 104Z" fill="${skin}" stroke="${line}" stroke-width="3" stroke-linejoin="round"/><path d="M45 55L48 79 40 96 29 104 48 99 57 79 54 57Z" fill="${shadow}"/><path d="M24 56L28 77M35 54L39 76M44 60L48 73" fill="none" stroke="${line}" stroke-width="2"/>`),66,109,[33,99]);
}
async function portraits(id){
 const q=id==='qiaofeng';
 const full=q?[[378,8],[394,11],[400,22],[414,27],[427,53],[429,80],[443,98],[470,111],[486,132],[497,159],[497,181],[505,209],[508,229],[520,259],[522,285],[535,307],[539,328],[526,350],[517,353],[510,335],[501,344],[495,330],[493,310],[483,294],[477,274],[472,299],[472,321],[463,353],[474,391],[483,430],[483,464],[475,493],[474,522],[473,550],[489,576],[501,595],[499,600],[429,600],[415,589],[415,575],[427,551],[421,522],[426,495],[413,456],[397,422],[379,403],[363,436],[354,479],[345,509],[336,535],[323,565],[320,582],[315,598],[256,600],[253,591],[267,570],[273,543],[283,518],[286,494],[286,470],[281,439],[291,407],[295,376],[302,348],[297,320],[294,289],[284,270],[276,293],[267,312],[263,341],[254,354],[244,344],[232,340],[221,327],[223,306],[237,287],[243,259],[252,233],[258,211],[260,184],[256,167],[266,142],[281,116],[309,101],[339,91],[345,69],[337,54],[346,34],[357,27],[362,15]]: [[376,8],[390,9],[393,24],[412,37],[426,61],[426,84],[422,99],[443,111],[457,125],[466,143],[470,173],[482,201],[498,230],[518,265],[516,289],[511,316],[502,341],[494,361],[481,370],[467,361],[452,340],[447,322],[443,343],[445,379],[460,426],[480,478],[490,500],[477,513],[472,545],[462,571],[468,583],[474,596],[471,600],[415,600],[405,585],[379,582],[350,583],[334,599],[288,600],[285,591],[297,575],[291,559],[282,553],[274,528],[278,506],[264,499],[270,476],[280,444],[292,409],[302,368],[305,340],[302,321],[297,341],[285,360],[273,367],[262,361],[249,344],[241,318],[236,291],[230,274],[236,258],[254,231],[269,207],[281,182],[287,162],[297,139],[309,119],[333,108],[343,99],[345,76],[340,63],[347,42],[360,30],[363,16]];
 await cut(id,'full',full,[378,600]);
 for(const [name,pts,pivot] of q?[
 ['bust',[[269,644],[298,647],[314,667],[340,679],[363,694],[384,711],[400,737],[408,765],[411,798],[403,831],[390,860],[402,887],[427,902],[474,942],[468,965],[129,965],[147,942],[183,918],[214,893],[223,865],[216,833],[205,814],[199,782],[183,772],[199,752],[203,728],[218,715],[230,691],[252,686]],[300,953]],
 ['roar',[[679,650],[704,658],[723,678],[752,687],[780,705],[807,729],[825,760],[833,794],[825,817],[811,845],[798,870],[819,894],[856,921],[878,950],[869,964],[523,964],[556,943],[595,914],[615,891],[618,862],[607,838],[600,809],[586,785],[589,757],[600,731],[615,708],[643,686],[665,679]],[709,956]],
 ['injured',[[1098,651],[1121,660],[1143,686],[1170,701],[1190,730],[1201,760],[1211,793],[1202,825],[1185,855],[1191,887],[1214,905],[1273,943],[1270,965],[928,965],[958,946],[986,915],[1015,892],[1029,866],[1026,839],[1012,814],[1015,782],[1001,763],[1015,731],[1030,705],[1063,689],[1088,674]],[1101,955]]
 ]:[
 ['bust',[[260,646],[286,644],[306,660],[315,681],[340,699],[361,723],[376,753],[379,785],[378,818],[365,848],[362,876],[383,902],[417,922],[446,951],[441,966],[126,966],[158,944],[185,922],[208,902],[215,875],[211,851],[199,825],[185,810],[181,780],[191,755],[185,737],[209,718],[225,695],[237,677],[249,676]],[288,957]],
 ['roar',[[608,645],[633,647],[649,665],[663,687],[690,705],[712,730],[727,760],[731,793],[725,820],[712,845],[706,872],[729,902],[759,925],[782,953],[775,965],[459,965],[479,944],[514,919],[539,893],[547,865],[537,840],[524,815],[512,791],[514,766],[505,745],[526,725],[541,703],[569,687],[592,680]],[624,955]],
 ['injured',[[947,646],[972,650],[988,672],[1007,693],[1025,714],[1047,740],[1057,771],[1053,801],[1043,832],[1029,853],[1032,879],[1058,904],[1085,927],[1106,955],[1100,965],[799,965],[823,944],[848,923],[875,895],[884,870],[877,841],[863,815],[857,786],[845,768],[852,744],[873,722],[885,698],[911,681],[929,675]],[962,957]]
 ]) {const part=await cut(id,name,pts,pivot);await fs.copyFile(path.join(OUT,part.file),path.join(OUT,'portraits',id+'-'+name+'.webp'));}
 await fs.copyFile(path.join(OUT,manifest.characters[id].parts.full.file),path.join(OUT,'portraits',id+'-full.webp'));
}
async function main(){
 await fs.mkdir(path.join(OUT,'parts'),{recursive:true});await fs.mkdir(path.join(OUT,'portraits'),{recursive:true});
 for(const id of ['qiaofeng','duanyu'])manifest.characters[id]={height:1.75,source:`assets/concepts/anime-v1/${id}-sheet-v1.png`,parts:{}};
 const q='qiaofeng',d='duanyu';
 await cut(q,'head',[[775,9],[791,10],[805,19],[811,29],[804,40],[817,53],[823,70],[827,94],[814,101],[806,123],[771,119],[762,106],[746,99],[742,91],[737,88],[735,81],[741,74],[739,63],[727,69],[718,65],[721,49],[738,36],[759,29],[768,26]],[781,115],null,{mirror:true});
 await cut(q,'torso',[[338,94],[353,100],[376,111],[394,99],[412,102],[441,114],[461,137],[474,163],[466,182],[449,181],[445,211],[437,234],[442,250],[417,259],[324,258],[302,245],[301,220],[291,197],[279,181],[264,179],[260,166],[274,136],[289,116],[314,105]],[377,249],null,{squash:0.78});
 await cut(q,'coat',[[317,247],[360,250],[399,247],[432,247],[446,265],[456,302],[470,336],[465,352],[436,350],[410,336],[383,331],[355,344],[315,352],[298,339],[305,306],[302,277]],[377,251],null,{squash:0.78});
 await cut(q,'upper',[[470,176],[489,178],[499,190],[501,211],[508,229],[506,244],[490,251],[481,236],[474,216],[466,201],[462,187]],[480,185],[502,244]);
 await cut(q,'fore',[[491,238],[506,238],[509,257],[517,279],[522,299],[515,313],[500,310],[496,293],[488,273],[480,255]],[499,244],[512,304]);
 await vector(q,'pelvis',svg(170,94,'<path d="M14 3L151 3 164 41 150 91 105 92 84 66 65 92 20 91 5 45Z" fill="#4b3225" stroke="#251e19" stroke-width="3"/><path d="M85 6L113 41 105 92 150 91 164 41 151 3Z" fill="#30231f"/><path d="M24 17L47 45 25 70M85 16L84 56M123 20L113 41" fill="none" stroke="#211c18" stroke-width="2.5"/>'),170,94,[85,27]);
 await vector(q,'thigh',svg(101,165,'<path d="M11 5L83 4 94 45 83 85 92 117 76 157 30 161 13 125 18 83 4 43Z" fill="#523727" stroke="#231c18" stroke-width="3.5"/><path d="M64 7L77 46 59 82 76 119 59 158 76 157 92 117 83 85 94 45 83 4Z" fill="#30221f"/><path d="M16 40L42 65 22 84M21 112L48 130 33 149M66 88L77 102" stroke="#251c18" stroke-width="2.6" fill="none"/>'),101,165,[48,9],[10,139]);
 await cut(q,'calf',[[435,491],[473,491],[472,511],[471,535],[466,555],[473,573],[465,583],[434,583],[425,566],[429,548],[421,527],[425,508]],[451,496],[451,575]);
 await cut(q,'shoe',[[435,568],[463,568],[476,578],[489,584],[501,595],[499,600],[431,601],[416,591],[420,579]],[452,575]);
 await cut(d,'head',[[775,9],[787,10],[799,22],[799,30],[793,39],[806,50],[812,69],[815,87],[821,109],[820,140],[806,151],[788,132],[775,116],[763,106],[751,101],[747,95],[741,89],[738,82],[741,77],[741,65],[729,67],[718,60],[723,47],[744,37],[766,30]],[780,111],null,{mirror:true});
 await cut(d,'torso',[[345,103],[358,106],[377,116],[394,103],[412,108],[438,118],[452,137],[464,160],[470,176],[449,184],[439,174],[432,202],[436,226],[426,248],[324,248],[312,230],[310,201],[301,179],[287,177],[286,162],[298,137],[314,119],[335,110]],[378,239],null,{squash:0.78});
 await cut(d,'coat',[[319,235],[350,237],[382,241],[415,235],[437,248],[435,278],[427,300],[399,304],[371,293],[342,304],[312,293],[308,264]],[378,241],null,{squash:0.8});
 await cut(d,'upper',[[442,154],[458,164],[467,182],[481,204],[487,225],[472,238],[455,227],[447,207],[439,183],[432,171]],[447,169],[475,228]);
 await cut(d,'fore',[[457,207],[477,217],[491,239],[505,255],[518,270],[515,293],[506,321],[494,349],[481,365],[469,359],[459,345],[453,320],[448,296],[444,267],[447,241]],[472,224],[493,303]);
 // Three continuous robe panels. Source-sheet cast shadows and overlapping sash
 // fragments are deliberately not copied across moving panel boundaries.
 await vector(d,'skirtF',svg(117,307,'<path d="M19 4L66 4 69 70 78 136 92 205 112 289 78 301 53 224 38 164 26 94Z" fill="#adc7c7" stroke="#263638" stroke-width="2.8" stroke-linejoin="round"/><path d="M51 7L53 91 65 159 82 225 97 294 112 289 92 205 78 136 69 70 66 4Z" fill="#6e8a8e"/><path d="M26 8L33 87 46 154 59 224 81 297 88 295 65 219 52 150 39 83 34 7Z" fill="#cad9d7"/><path d="M45 59L49 99 60 140M70 190L82 225" stroke="#486366" stroke-width="1.7" fill="none"/>'),117,307,[28,8]);
 await vector(d,'skirtB',svg(112,301,'<path d="M45 4L90 4 83 73 69 139 49 211 28 296 4 286 22 206 33 135 39 69Z" fill="#a9c2c4" stroke="#263638" stroke-width="2.8" stroke-linejoin="round"/><path d="M45 4L39 69 33 135 22 206 4 286 17 292 35 208 49 137 58 69 63 5Z" fill="#708d91"/><path d="M77 5L71 74 59 139 42 210 23 294 28 296 49 211 69 139 83 73 90 4Z" fill="#ccdbd9"/><path d="M68 54L62 95 52 128M37 207L28 251" stroke="#486366" stroke-width="1.7" fill="none"/>'),112,301,[78,8]);
 await vector(d,'skirtC',svg(143,317,'<path d="M44 4L99 4 102 70 109 135 120 205 139 307 104 313 77 308 49 314 5 307 21 215 33 139 39 73Z" fill="#e9e5da" stroke="#323b3b" stroke-width="2.8" stroke-linejoin="round"/><path d="M84 7L83 75 88 142 96 211 109 312 128 309 111 208 101 138 97 71 99 4Z" fill="#8f9e9d"/><path d="M45 8L40 77 31 145 20 217 6 305 19 308 36 215 47 143 54 75 56 6Z" fill="#bdc7c2"/><path d="M69 28L66 107 68 192 59 286M84 151L80 202 85 279M40 221L32 280" stroke="#707e7a" stroke-width="1.5" fill="none"/>'),143,317,[71,8]);
 await vector(d,'thigh',svg(91,165,'<path d="M12 4L74 4 83 56 72 99 78 145 64 161 21 157 10 115 16 78 4 38Z" fill="#e8e5d9" stroke="#28292a" stroke-width="3"/><path d="M59 8L72 54 59 98 65 148 45 157 64 161 78 145 72 99 83 56 74 4Z" fill="#a4adab"/><path d="M20 49L41 67 23 91M33 116L52 137" stroke="#484d4b" stroke-width="2" fill="none"/>'),91,165,[43,7],[7,142]);
 await vector(d,'calf',svg(75,109,'<path d="M12 4L61 5 67 41 58 70 65 97 48 105 17 100 7 73 13 43Z" fill="#e8e5d9" stroke="#28292a" stroke-width="3"/><path d="M51 7L53 44 44 76 48 105 65 97 58 70 67 41 61 5Z" fill="#a4adab"/><path d="M14 34L39 43 17 52M14 74L35 79" stroke="#484d4b" stroke-width="2" fill="none"/>'),75,109,[35,7],[3,91]);
 await cut(d,'shoe',[[425,565],[445,569],[459,574],[465,584],[474,595],[472,600],[418,601],[405,591],[411,578]],[433,575]);
 await cut(d,'fan',[[1149,711],[1168,709],[1188,713],[1190,737],[1184,781],[1182,827],[1181,870],[1170,873],[1160,867],[1157,833],[1154,791],[1151,749]],[1172,862],null,{scale:0.85});
 await cut(d,'fanOpen',[[1317,706],[1334,700],[1352,697],[1372,699],[1391,709],[1411,719],[1432,733],[1451,753],[1467,775],[1483,801],[1494,822],[1494,830],[1454,849],[1427,860],[1407,870],[1380,878],[1368,881],[1352,875],[1348,868],[1360,856],[1334,851],[1305,842],[1275,829],[1245,814],[1237,805],[1248,780],[1267,755],[1287,730]],[1368,868],null,{scale:0.65});
 for(const id of [q,d]){await hands(id);await portraits(id);}
 await fs.writeFile(path.join(OUT,'rig.json'),JSON.stringify(manifest,null,2)+'\n');
 console.log(JSON.stringify({characters:Object.keys(manifest.characters),parts:Object.fromEntries(Object.entries(manifest.characters).map(([id,v])=>[id,Object.keys(v.parts).length]))}));
}
main().catch(e=>{console.error(e);process.exitCode=1;});

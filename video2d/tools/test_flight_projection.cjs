/* Run node video2d/tools/test_flight_projection.cjs with no browser installed. */
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const gameDir = path.join(__dirname, '../game');
require(path.join(gameDir, 'flight-scene.js'));
const sky = globalThis.WuxiaSky;
const ground = 640;
function readJson(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}
function poses(id) {
  const dir = path.join(gameDir, 'data/sprites', id);
  return readJson(path.join(dir, 'index.json')).map(name => readJson(path.join(dir, name + '.json')));
}
function fighter(sprite, x, altitude, depth, face) {
  const k = 330 / sprite.charH;
  const left = -sprite.anchor[0] * k, right = (sprite.fw - sprite.anchor[0]) * k;
  return {
    who: {face, state:altitude ? 'hover' : 'idle'}, footX:x, lift:altitude, depth,
    l:x + (face === 1 ? left : -right), r:x + (face === 1 ? right : -left),
    t:ground - altitude - sprite.anchor[1] * k,
    b:ground - altitude + (sprite.fh - sprite.anchor[1]) * k
  };
}
let smallestMargin = Infinity;
function assertFramed(camera, world, fighter) {
  const foot = ground - fighter.lift;
  const basis = sky.bodyBasis(camera, fighter.footX, foot, fighter.depth);
  for (const x of [fighter.l, fighter.r]) for (const y of [fighter.t, fighter.b]) {
    const p = sky.bodyPoint(camera, basis, x, y);
    const margin = Math.min(p.x, p.y, world.width - p.x, world.height - p.y);
    smallestMargin = Math.min(smallestMargin, margin);
    assert(margin >= -.01, 'projected sprite corner outside the camera');
  }
  const physicalFoot = sky.point(camera, fighter.footX, foot, fighter.depth);
  const drawnFoot = sky.bodyPoint(camera, basis, fighter.footX, foot);
  assert(Math.hypot(drawnFoot.x-physicalFoot.x, drawnFoot.y-physicalFoot.y) < .001, 'foot detached from ground');
  const chest = sky.point(camera, fighter.footX, foot-210, fighter.depth);
  const drawnChest = sky.bodyPoint(camera, basis, fighter.footX, foot-210);
  assert(Math.hypot(drawnChest.x-chest.x, drawnChest.y-chest.y) < .001, 'impact detached from chest');
}
const poseA = poses('qiaofeng'), poseB = poses('duanyu');
const devices = [[390,844],[342,760],[1024,1366],[844,390],[960,640],[1280,720],[660,659]];
const heights = [[0,0],[720,0],[1440,0],[0,1440],[995,950],[1440,1440]];
const depths = [[0,0],[-200,200],[200,-200],[200,200]];
let frames = 0;
for (const [w,h] of devices) {
  const portrait = h>w, scale = portrait ? w/780 : Math.min(w/1280,h/720);
  const world = {width:w/scale, height:h/scale, portrait, touch:w!==1280};
  for (const a of poseA) for (const b of poseB) {
    for (const side of [-1,1]) for (const gap of [0,180,550,1960]) {
      for (const [y1,y2] of heights) for (const [z1,z2] of depths) {
        const camera = sky.makeCamera(2200,ground);
        const p = fighter(a,1100-side*gap/2,y1,z1,side);
        const q = fighter(b,1100+side*gap/2,y2,z2,-side);
        sky.fit(camera,world,p,q);
        assert(camera.zoom>=.65 && camera.zoom<=(world.touch ? portrait ? 1.76 : 1.45 : 1.25));
        assertFramed(camera,world,p);
        assertFramed(camera,world,q);
        frames++;
      }
    }
  }
}
const cam = sky.makeCamera(2200,ground), world = {width:1280,height:720,portrait:false};
const a = fighter(poseA[0],970,0,0,1), b = fighter(poseB[0],1390,0,0,-1);
sky.fit(cam,world,a,b);
const startingYaw = cam.yaw;
for (const f of [a,b]) {f.lift=850; f.t-=850; f.b-=850;}
a.who.state='chase';
for(let i=0;i<80;i++) sky.fit(cam,world,a,b);
const near=sky.point(cam,1100,-210,180), far=sky.point(cam,1100,-210,-180);
assert(Math.abs(cam.yaw-startingYaw)>.34, 'camera did not orbit during pursuit');
assert(near.scale/far.scale>1.13 && near.distance<far.distance, 'depth did not affect scale/order');
assert(Math.abs(near.x-far.x)>105, 'side dash did not displace the projected silhouette');
console.log(frames+' fighter/viewport combinations, minimum margin '+smallestMargin.toFixed(1)+' logical pixels');

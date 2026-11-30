# v3 milestone: mechanics and two photographic arena candidates

Local implementation: 2026-11-29. Official game entry remains `index.html`.
This is not the six-arena art completion: the requested first-two-arena style checkpoint
comes before replacing the remaining four location-specific environments.

## Implemented

- Fixed 35° camera, height 1.35m, target height 1m and right offset 0.4m.
  Midpoint distance is `clamp(distance * .85 + 2.6, 3.8, 7)`; no bone-box fitting.
  Above 2m spacing, the camera orbits toward the player (toward the adult opponent for the small procedural child) instead of moving farther
  from the midpoint. This keeps the nearer fighter large without changing projectile
  ranges. Free fighters close gaps beyond 6m. Portrait touch screens show the rotate tip.
- Bloom strength .35 / radius .4 / threshold 1; exposure .9. Character materials have
  black emission and zero intensity; their lighting is bounded below the FX bloom
  threshold. White-cloth maps remain present. Persistent character aura is disabled.
- Three different basic attacks, head/body reactions, .15m early recoil, forward
  launch or back-input 1.5m finisher recoil, startup interruption and .8m counter recoil,
  24-frame lockout and `破招` text. Third-hit movie is .5 real seconds; confirmed
  ultimate movie is 3.2 seconds. Whiffs do not start it. Jump, all skills, mini-ult,
  heavy attack, guard, dodge, difficulty, best-of-three and arcade progression remain.
- Real Mixamo sources downloaded through the logged-in UI. Blender bakes body and
  finger animation using A/T reference and bind-space compensation. Ten skinned
  models each contain 30 runtime clips; no source meshes or weights were changed.
  Files are Meshopt + <=2K WebP, under 4MB and <=80k triangles each. Characters without
  an imported model retain their original procedural visuals, with distinct three-hit
  poses and reactions; no replacement character identities were invented.
- Golden warrior uses the Great Sword family, a right-hand socket and two-hand IK;
  blade orientation follows the authored hand axis. Upper body is constrained to
  <=12° while slashing and in its armed locomotion. Finger tracks close the grip.
- Instanced GPU flipbook particles, velocity-width hand/blade ribbons, sword trails,
  shock rings, landing dust/cracks, themed ult effects, two-frame finisher flash and
  impact-only radial effect. Cinematics use actual chest/head bones, 26–30° FOV,
  letterbox and hidden HUD/controls.
- Primitive scenery builders disabled in all six arenas. Huashan/Bamboo use native
  8K photographic panoramas (4K on mobile), 1K lighting HDR and licensed scanned
  rocks/logs. Bamboo has an 8m feathered scanned ground decal. Replaced scene
  resources have explicit ownership/disposal; compressed downloads are cached.

## Art scope still incomplete

Huashan is currently an alpine **summit photographic candidate**, not snowy peaks
above a cloud sea. Bamboo is a dry dense grove, not a lush Chinese bamboo illustration.
The other four have natural photographic panorama fallbacks, without the removed
primitive structures; their Chinese temple/wall/island-specific art and scan dressing
are not finished. No AI tool was falsely credited with native 8K output, and no paid
Tripo operation was used. Please review the first two candidates before the other four,
as required by the v3 task order.

## Verification and limits

- `npm test`: combat/cancel/whiff/interrupt, all 24 ultimates, AI best-of-three,
  controls, arcade advancement and imported resource disposal.
- `npm run test:rigs`: actual compressed GLBs sampled over 17 clips/model, 61 samples
  per clip. Finger/body tracks are included; great-sword lean and hand reach checked.
- `npm run qa:v3`: **actual headless installed Chrome**, 1280×720 and 844×390 touch
  contexts; six arenas × opening/combo/confirmed-ultimate = 36 PNGs. Fixtures fix the
  simulation frame; screenshots come directly from the production renderer, not image
  composites. Performance is measured during active held attacks, before freezing.
- `node tools/qa-v3-range.cjs`: rendered vertex projections at 1.7/3/4.5/6m spacing.
- `node tools/qa-v3-roster.cjs`: all 24 opening views, including the procedural child.
- `node tools/qa-v3-webkit-performance.cjs`: four fixed model/procedural/two-hand pairs;
  54.7–60 FPS in desktop WebKit touch emulation, 25–137 peak calls and <360k triangles.
  Medium quality retains radial/refraction grading but omits the expensive bloom pyramid.
  Static pieces are batched within each moving joint; ribbons/hair chains are GPU instances.
  Hidden fallback cloth is not updated.
- `node tools/qa-v3-poses.cjs`: extra distinct attacks, real launch/back recoil/counter.
- `npm run test:stages`: 24 real WebGL arena swaps, warm geometry/texture counts bounded.
- `node tools/qa-v3-flow.cjs` and `--webkit`: title → select → VS → battle → next rival.
  Round-end fixtures accelerate the result; they do not replace game UI or match logic.

**There was no connected physical iPhone.** Chrome touch emulation and desktop WebKit
are not physical iPhone Safari FPS measurements. Reports explicitly record
`physicalIPhoneTested: false`. Device FPS and thermal stability remain unverified.
Read exact measured numbers and browser errors in `qa/v3/*.json`.

Long robes still use the supplied skeletal skinning; extreme kicks can stretch cloth.
There is no new cloth simulation or repainting of skin weights in this milestone.

## Reproduce animation builds

1. `npm ci`. Install Blender 5.x separately.
2. Place the licensed source FBXs at the filenames in `tools/animation-sources.json`
   under **gitignored** `assets/models/source/mixamo/`.
3. `Blender --background --python tools/build_shared_animations.py -- --project "$PWD"`
4. `npm run optimize:animations`. An individual re-export can use
   `node tools/optimize-baked.mjs --model=duanyanqing`.
5. `python3 -m http.server 8766 --bind 127.0.0.1`, then the QA commands above.

Golden-warrior idle / highest and lowest sword positions have six front/side diagnostic
views in `qa/v3/greatsword/`. These inspection views isolate the actor and change only
the diagnostic camera; the 36 gameplay images use the actual fight camera.

Runtime/source licensing and unused generated concept are documented in `CREDITS.md`.
Original FBX/GLB sources stay out of Git; only compressed runtime assets are published.

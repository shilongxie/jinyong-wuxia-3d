# v2 implementation and acceptance

The complete working Git checkout is `Documents/New project/江湖对决地面版`.
The Downloads folder currently contains source assets only. Publish from this checkout.

## Existing API mapping

| Task interface | Existing implementation |
| --- | --- |
| fighter position / opponent | `f.p` (plain xyz), `f.opp` |
| fighter root / visual | `v.rig.root`, `v.model.holder` under `v.rig.body` |
| playAnim / mixer | `animKey` + `updateAnim`, `v.anim.mixer` |
| skeletal constraints | `RigConstraints.apply(v)` after shared mixer |
| airborne | `f.p.y`, vertical velocity, tumble/dead state |
| stage / camera | `WX.V.buildWorld` + `tickWorld`, `updateCamera` + `fitFighters` |
| input | `WX.IN[0]`, frame buffers in `input.press` |
| match / rounds | `WX.startMatch`, `startRound`, `endRound`, `WX.EV` |
| meter / skills | `f.qi`, `f.sp`, `f.cd`, character-specific `use` functions |

Existing IIFEs and `WX` interfaces are preserved. The new shadow/grounding modules use
the same script-loading convention. Three.js r161 and its matching addons are bundled
locally into the existing `THREE` global. `tools/three-entry.js` uses official addon
imports; rebuild with `npm ci && npm run build:three`. No CDN is required at runtime.
Source: [Three migration guide](https://github.com/mrdoob/three.js/wiki/Migration-Guide).

## P1: published; user authorized the next phase

- Real-time directional shadows follow the fighter midpoint; adaptive 7–14m shadow
  bounds cover knockback at arena edges. Phone map limit 1024 and DPR limit 1.5.
- Every fighter, including procedural fallbacks, has a separately owned contact
  shadow. Low quality retains it while disabling real-time shadows/postprocessing.
- Skinned vertices are evaluated at load to snap actual soles to the ground.
  FootGrounder samples at most 96 shoe vertices per fighter after animation/IK;
  it changes only the visual container Y. Grounded residual is capped at 8mm.
  Jump/knockback physics remain independent. Existing Hips XZ suppression remains.
- High/medium/low quality persists in localStorage with guarded access. Pause menu
  includes quality, full-frame draw/triangle counts, and an optional live FPS badge.
- Static scenery is batched by material. Far mountain mesh resolution is reduced;
  distant props no longer consume the arena shadow pass. Existing scene retained.
- Golden warrior game copy: 88,377 → 71,585 triangles, 3,491,128 → 3,140,824 bytes.
  Meshopt simplification ratio .81, error .0005, border locks; source files retained.
  Rechecked sword grip, torso cone and grounded soles.
- Shared animation time now receives game speed once, matching simulation time.
- Late model/animation callbacks ignore disposed round views.

Validation:

- `node tools/check-rigs.cjs`: 10 rigs, 22 action mappings; sword lean/grip checks pass.
- `node tools/check-grounding.cjs`: 10 rigs, idle/walk/punch/sword/hit poses; <=8mm
  sampled grounded error, converged stationary soles, and airborne-height assertions.
- Desktop Chrome: official start/selection/fight path, new gold warrior and original
  Duan Yu/Qiao Feng, movement, attacks, jump, quality switching and persistence checked.
  Observed approximately 120 FPS. Duan Yu vs Qiao Feng high-quality sample: 93 draws,
  392k triangles including shadow and post passes. Gold/Qiao Feng after simplification: 105 draws, 384k triangles. These are samples, not maxima
  across every move or a claim about phone performance.
- `p1/chrome-battle.webp`: cropped real Chrome screenshot, no browser chrome.
- **Physical iPhone Safari landscape: NOT TESTED.** No usable phone connection is
  available in this session. No measured phone FPS was provided. The user explicitly authorized starting P2 after the P1 handoff.

Phone check: open the versioned full game, rotate landscape, choose two fighters,
check idle/walk/attack/hit/jump soles, then pause → enable FPS → resume. Try medium
and low quality. Record device, iOS, FPS, any floating/clipping or crash.

## P2: implemented; iPhone Safari acceptance pending

- Four touch buttons: attack (hold to repeat), skill, directional dodge, ultimate.
  All original skills retained: swipe skill horizontally to select (no cast), tap to
  cast, swipe up for mini; swipe attack down for heavy. Desktop 1–5/M/H retain direct
  access. J/K/L/I/Space follow the requested mapping; Q/E selects the skill shown in HUD.
- Floating joystick starts wherever a finger lands in the lower left 45% zone.
  Camera-relative movement maps to the existing opponent-relative core input.
  Retreat direction guards while moving slowly; attack/jump/dodge can leave guard.
  Forward attack lunges; dodge without direction backsteps. Right blank-area swipe jumps.
- Pointer IDs/capture are independent. Cancellation, blur, pause, round change and
  portrait rotation clear held inputs. Command/Ctrl/Alt browser shortcuts pass through.
- Landscape fills the phone viewport, with safe-area inset padding. Portrait shows
  a rotate prompt and suspends simulation; Android attempts landscape/fullscreen
  from the start gesture. iOS uses the prompt if orientation lock is unavailable.
- Framing accounts for horizontal FOV/aspect, both characters, and weapon tips.
  The entire right control strip is excluded from fighter projections. Model bounds
  use per-bone bind-space boxes (conservative under weighted skinning), rather than
  one stale rest AABB. Procedural characters use animated mesh/cloth boxes.
  Zoom-out is immediate; zoom-in is smoothed. Normal look target is body midpoint.
  Far-apart/airborne fighters necessarily appear smaller to keep both fully visible.
- The original roster, best-of-three rounds, win/next-opponent button, effects,
  shared animations, quality setting, music/mute and original character abilities remain.

Validation:

- `node tools/check-controls.cjs`: production input handlers exercised in a fake
  device: movement/guard, lunge, no-direction dodge, keyboard, independent pointers,
  held attack/release, all skill gestures, heavy buffer, jump, rotation, pause and blur.
- `node tools/check-framing.cjs`: 10 imported rigs × 5 actions × 5 time samples ×
  5 viewport ratios = 1,250 projection checks, plus actual animated skin sample containment.
- `node tools/check-procedural-framing.cjs`: all 24 procedural/fallback rigs,
  360 poses including cloth, weapon, kicks and airborne tumble.
- Desktop Chrome: main menu → selection → full match checked using gold/hood and
  Duan Yu/procedural Xu Zhu. Held J, K, Q/E, L, jump, guard and HUD tested; about 120 FPS
  observed locally. This is not an iPhone FPS measurement.
- Chrome device toolbar, iPhone 16 size: portrait rotate prompt → landscape four
  buttons → joystick drag/held attack → skill swipe changed 大剑横斩 to 破阵重斩 →
  rotate back to portrait verified. `p2/chrome-portrait.webp` is a cropped real Chrome
  emulator screenshot, **not physical Safari**. No new test-only game page was added.
- Physical iPhone Safari remains unavailable to the agent (the P1 mirror connection
  attempt failed). Publish P2 for user phone testing; wait for that acceptance before P3.

## Next phases

P3 combos/cinematics → P4 Huashan+bamboo → P5 selection/arcade → P4 remaining four
stages. Each gets its own commit/push and desktop plus user phone acceptance before
advancing. No Tripo credits spent in P1 or P2.


## P3 — Rush combos and hit-confirm cinematics (2026-11-29)

P2 accepted by user before starting this phase. Integrated into the existing
classic-script WX combat/view APIs; no replacement engine or test-only entry.

- `Fighter.rush`: four stages shared by human and AI input; stages 1–3 may link
  on whiff, stage 4 requires stage 3 to connect. Gold keeps its constrained
  two-hand Great Sword clips. Longer sword clips receive enough hitstun for
  the next strike; the full roster passes four successive actual-hit checks.
- Hits retain their originating action, so old projectiles cannot incorrectly
  confirm a newly started action. Hit confirmation unlocks skill/mini/ultimate
  cancels; blocks/parries/misses do not. Original character skills remain.
- Per-combo damage scales by 10% each additional hit, floor 40%; HUD shows
  accumulated damage. Stage 4 triggers a 0.45-second quarter-speed camera shot.
- Ultimate meter spends on input, but its first successful unblocked hit starts
  one 3.15-second cinematic. That hit's original damage/effects are deferred to
  the impact shot; remaining original multi-hit behavior resumes afterward.
  Four shots: head-bone closeup, orbit, defender reaction, wide pullback.
  Battle HUD/controls hide, letterbox/name/speed lines appear. The defender is
  hidden only for the opening closeup to prevent near-range occlusion.
- Cinematic clock uses real delta with pause/orientation guards. Simulation is
  frozen until impact, then defender reaction/physics runs at quarter speed.
  Round/menu reset clears the sequence; no temporary invincibility flags leak.
- Existing KO slow motion, best-of-three, roster, skills and arcade handoff kept.

Validation:
- `node tools/check-combat.cjs`: whiff/confirm/cancel, fourth-stage gate, deferred
  damage exactly once, invulnerability, pause/timer/menu behavior; all 24 ults;
  all 24 held-input four-hit chains; complete AI best-of-three with one matchEnd.
- `node tools/check-controls.cjs`: existing touch/keyboard/rotation regressions.
- `node tools/check-rigs.cjs`: all 10 rigs/shared clips, sword lean and hand grip.
- `node tools/check-framing.cjs`: 1,250 imported-rig projection/skin checks.
- `node tools/check-procedural-framing.cjs`: 360 fallback projection checks.
- Native desktop Chrome: title/select/fight, held J produced 4 hits/336 damage;
  cinematic keyframe seeded through DevTools for reproducible closeup/HUD checks.
  First-frame occlusion and HUD visibility issues were corrected.
- Chrome iPhone 16 emulation (852×393): full title/select/fight using gold/hood;
  held touch Attack produced 4 hits/444 damage; controls remain operable.
- **Physical iPhone Safari is not available to the agent.** Publish for user
  landscape acceptance; do not claim real-phone FPS or advance to P4 yet.

Release: `?v=20261129-p3` on the official full-game main URL.
No new music/assets, Tripo credits or model generation in this phase.

## P4a — Huashan and bamboo arenas (2026-11-29)

User authorized continuation after the P3 release. This phase adds only the first
P4 pair; P5 and the other four arenas remain separate phases.

Implementation:
- `js/stage/stages.js`, `StageManager.js`, `particles.js` use the existing global
  WX/Three r161 bundle and its matching GroundedSkybox/RGBELoader exports.
- Huashan: 4K CC0 rocky hill panorama projected onto the ground, transparent
  shadow receiver, HDR environment, stone props/inscribed marker, drifting snow.
  The reference photograph is Gamrig, not a claim of a real Mount Hua photograph.
- Bamboo: photographed forest backdrop/HDR, 1K PBR diffuse/OpenGL normal and
  512px roughness, 300 instanced bamboo stalks with nodes, branches and leaf
  clusters; fog and analytic GPU leaf weather. Foreground props dither out close
  to the camera to avoid obstructing fighters. The playable radius stays 11m.
- Mobile decodes only 2K panorama bitmaps, halves weather to 150 points; desktop
  uses 4K. First-load deployed bytes: Huashan 2.29 MB, bamboo 3.80 MB (decimal),
  including HDR and all associated maps, below 4 MB each.
- Select screen: `对决场景` → automatic/home arena or any finished arena.
  Automatic mode alternates when a different next opponent has the same home.
  Pause: `切换场景`, which preserves fighters, health, round and cooldown state.
  Original cloud temple is kept under `云海寺院（原场景）`; no scenery deleted.
- Async loading keeps the last playable arena until ready; latest request wins,
  failed loads preserve it and can retry, requests time out after 15 seconds.
  Input/simulation freeze while changing arenas. Scene title/subtitle appears
  when a new match begins. Stage preference uses guarded localStorage.
- One persistent PMREM generator, cached compressed bytes only; decoded bitmaps,
  environment render targets, materials and geometry are released on swap.
  Light direction follows the selected arena and the existing fighter midpoint.
- Licenses, original download URLs, deployed sizes and hashes live in
  `assets/stages/LICENSES.md` and `manifest.json`. No paid assets/music changes.

Verification:
- `node tools/check-stages.cjs`: real Three geometry/HDR parsing with fake GPU;
  budgets, 20 alternating loads, bitmap/RT ownership, cached requests, stale-load
  cancellation, failure/retry, legacy preservation and disposal. Its HTTP 503
  console warning is intentional fault injection.
- Existing combat/controls and 1,250 imported-rig + 360 procedural framing checks
  pass. Full 24-character Rush/ultimate and best-of-three checks still pass.
- Native desktop Chrome: title → selection → full fight; both arenas switched
  via pause menu; J attacks, four-hit combo and shadow/ground behavior observed.
  Around 120 FPS observed during play. One 20-swap diagnostic recorded stable
  per-arena geometry/textures/programs: Huashan 193/37/40, bamboo 194/39/39.
  Measured full-frame draws/triangles: 28/~311k and 30/~385k with postprocessing.
- Chrome iPhone 16 **emulation**, 852×393: normal selection/start, joystick,
  held Attack, pause/arena switching and medium quality checked. Twenty further
  swaps completed; panorama width always 2048; bounded geometry 292/295 and
  textures 40/43 with a different fighter pair. No WebGL compile/context error
  observed. This does not establish real iPhone performance or crash resistance.
- Original cloud temple was restored and gameplay continued after those swaps.
- Screenshots in `docs/screenshots/p4a/` are actual game captures cropped only
  to remove browser/DevTools UI; `*-mobile.webp` are Chrome emulation, not Safari.

Release entry: official full game `?v=20261129-p4a`, no new test-only page.
Physical iPhone Safari acceptance remains pending with the user before P5.

## P5 and P4b — 2026-11-29

User authorized finishing the remaining phases without intermediate approval.
P5 commit `f7acf53` is published. It adds the existing renderer's animated
selection turntable, 24 cached portrait PNGs (existing model busts plus preserved
procedural Three.js portraits), sect/move/stat display, two-second VS entry,
six unique opponents with an alternate final boss, best-of-three matches,
automatic advancement, retry/reselection/title actions and a campaign ending.
The original free-duel mode and every existing skill/input remain available.

P4b completes Shaolin, Xiangyang, Heimuya and Taohua, plus Huashan and bamboo;
the original cloud courtyard remains selectable. Campaign auto scenery assigns
six different stages, preferring each opponent's home. New art combines CC0
photographic panoramas/HDR with original instanced temple/fort/tree/rock props,
stone paving and GPU dust/embers/petals. Source records and hashes are in
`assets/stages/LICENSES.md` and `manifest.json`. No credits or music were used.
New arena first-load totals are 2.18 / 1.98 / 2.37 / 3.45 MB respectively.

Validation:
- Node arcade checks cover unique ladder, both boss cases, difficulty scaling,
  retries, automatic next, ending stats and cancellation.
- All existing controls and 24-character Rush/ultimate/best-of-three checks pass.
- Scene checks now cover 24 swaps among all six arenas, ownership, cached bytes,
  concurrent load cancellation, legacy restoration, failure/retry and low tier.
- Native desktop Chrome selection/start/fight and victory-to-next observed.
- Chrome iPhone 16 landscape emulation: compact selection, normal VS/fight,
  held attack, full six-stage route, loss/retry and final ending checked.
  Campaign result branches were accelerated using diagnostic matchEnd events;
  this was not six manually won matches. Actual combat is covered by the
  separate best-of-three simulation and interactive controls checks.
- A native Chrome 24-swap diagnostic recorded stable per-stage geometry/texture
  counts across four cycles (194–196 geometries, 21–24 textures in that run).
  Scene performance numbers are hardware/quality/character dependent.
- Physical iPhone Safari remains unavailable in this session. Emulation does
  not prove Safari frame rate, thermal behavior or crash resistance; those
  acceptance requirements cannot honestly be marked passed.

Entry: the official full game `?v=20261129-p4b2` → 点击开始 → 江湖闯关 →
choose hero → 开战. Choose “随对手变化” for six different campaign arenas;
free duel and explicit stage choices remain in the mode/arena selectors.

A second 24-swap run under iPhone emulation used the final blossom atlas:
per-stage steady counts repeated exactly across all four cycles, 193–197
geometries / 61–65 textures (character textures already loaded in that run). Panoramas
were 2048 pixels wide throughout. Steady draw calls were 131–145 for that
Duan Yu/Huang Rong pair at medium quality; this does not establish a worst-case
limit for every pair/effect. Portrait rotation prompt blocked play and resumed
on returning to landscape. No WebGL compilation or context-loss error observed.

Final memory follow-up: GLTFLoader's model textures were not owned by a shared
cache. Repeated character changes exposed an existing omission: geometry and
materials were freed, but imported image/bone textures were not. `view.js` now
releases each imported texture, shared ImageBitmap once, and each skeleton;
it also cleans up assets whose asynchronous load finishes after leaving a
character. Procedural shared glow stays alive. The regression test
`tools/check-model-disposal.cjs` passes. Native Chrome iPhone emulation repeated
Duan Yu selection/load 20 times after the fix: **132 geometries / 18 textures on
every iteration**, with no render errors. Final version: `20261129-p4b2`.

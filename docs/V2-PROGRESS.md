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

## P1: implemented, phone acceptance pending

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
  available in this session. The 50 FPS phone requirement is not yet accepted.

Phone check: open the versioned full game, rotate landscape, choose two fighters,
check idle/walk/attack/hit/jump soles, then pause → enable FPS → resume. Try medium
and low quality. Record device, iOS, FPS, any floating/clipping or crash.

## Next phases (not implemented in this change)

P2 landscape/four buttons → P3 combos/cinematics → P4 Huashan+bamboo →
P5 selection/arcade → P4 remaining four stages. Each phase gets its own commit/push
and requires desktop Chrome plus physical iPhone Safari landscape acceptance before
the next phase, as requested. No Tripo credits spent in P1.

# v4 native character samples — 20261202-rig4

The first two samples are ready for user acceptance. Main game, scenes, HUD and
combat remain unchanged. Per v4, accept these samples before processing the other
eight characters and reconnecting the full roster.

Open `model-preview.html?character=limochou&v=20261202-rig4`.
The preview supports character/action selection, 360-degree dragging, pinch or
wheel zoom, pause, timeline and 30fps frame stepping. Failed assets are hidden
with an explicit error; no capsule fallback is used.

## Assets and provenance

QiaoFeng: original user-provided Tripo mesh, fresh own-model Mixamo 65-bone rig,
23 native clips, 73,324 triangles, 2,994,908 bytes compressed.
LiMochou: the original mesh has extra fused arms and was rejected. Built-in
imagegen references were used for a new weapon-free Tripo body and independent
jian: asset IDs f2d5d343-6b81-4966-a5a7-74f9ba7e7bd2 and
11924a15-bc47-4ec7-87cf-16072674e796, 60 credits each, 120 total.
The replacement has a fresh own-model Mixamo 65-bone rig and 26 native clips.
Body: 57,972 triangles / 2,690,316 bytes. Sword: 15,692 triangles / 951,496 bytes.
Combined triangles: 73,664. Original downloads remain untouched.

Sources, reference prompts, FBXs, Blender files and rejected diagnostics are
preserved under ignored `assets/models/source/v4/`. Only compressed game assets
and QA images are published. Licensing and provenance are in CREDITS.md.

## Offline pipeline

`prepare_static_upload.py` exports static 1.75m FBX with embedded textures;
`validate_upload.py` verifies reimport. Mixamo Standard skeleton must pass
`validate_native.py` (65 bones including fingers).
`ingest.py` backs up each own-character native FBX and records its hash.
`merge_native.py` rejects mismatched names, hierarchy or bind matrices. Every
accepted motion was downloaded With Skin because Without Skin imports had
incompatible bind matrices. Duplicate meshes are discarded. Hips horizontal
translation is pinned; vertical motion is retained; weights are normalized and
limited to four. `optimize.mjs` uses <=2K WebP and Meshopt, rejects >8MiB.

LiMochou uses offline native right-finger grip keys and a right-arm guard layer
on generic locomotion, reactions and non-sword actions, authored from her own
idle pose. Sword attacks retain native arm motion. Victory has a left-arm guard
layer. QiaoFeng interrupted motion is trimmed to 0.65s. No Hips/Spine corrective
rotations are applied. These edits are baked into GLB clips, not runtime retargets.

`prepare_weapon.py` corrects the generated sword's excessive depth and authors
the grip origin offline. Fixed socket in character JSON: mixamorigRightHand,
pos [0,7,0], rot [0,30,-90] degrees, scale 100 (centimeter rig). No palm guessing.
`js/native-animation.js` plays own GLB clips directly with AnimationMixer and
0.08–0.15s crossfades. Only foot grounding remains as a runtime correction in
this sample viewer. Legacy main-game retargeting is not used by these pages;
its replacement is deferred to the later full-game integration checkpoint.

## Verification

- `node tools/rig-v4/qa_preview.cjs`: desktop interactions, 844x390 layout,
  exact frame stepping, explicit load failure without capsule, no JS errors.
- `node tools/rig-v4/qa_native_actions.cjs --public`: 49 actions sampled,
  finite bounds/unit rotations, 98 front/side screenshots under qa/rig/.
- `node tools/rig-v4/qa_weapon_clearance.cjs`: 442 sampled poses, zero blade
  centerline intersections. This does not prove continuous full-volume clearance.
- `node tools/rig-v4/review_sheets.cjs`: four current action contact sheets.

All four current sheets and selected individual frames were visually reviewed.
Actual iPhone Safari and continuous cloth/weapon clearance are not certified;
Chrome mobile-sized layout is not a physical-device test. User sample acceptance
and remaining eight characters are pending. The diagnostic catalog is local-only
and ignored; use the normal preview URL online.

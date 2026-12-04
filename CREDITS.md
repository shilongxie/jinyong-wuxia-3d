# Art, animation and sound credits

## v3 runtime art (2026-11-29)

The fictional arenas use licensed photographic references. They are not documentary
photographs of the named Chinese locations. This milestone replaces **Huashan and
Bamboo**; the other four location-specific art replacements await the requested style review.

| Runtime files | Source / author | License and processing |
|---|---|---|
| `assets/stages/huashan/bg-{8k,4k}.jpg`, `env.hdr` | [Pizzo Pernice](https://polyhaven.com/a/pizzo_pernice), Andreas Mischok | CC0; native 8192×4096 tonemapped panorama, 4096×2048 mobile derivative; unchanged 1K HDR |
| `assets/stages/bamboo/bg-{8k,4k}.jpg`, `env.hdr` | [Spooky Bamboo Morning](https://polyhaven.com/a/spooky_bamboo_morning), Dimitrios Savva (photo), Jarod Guest (processing) | CC0; native 8K panorama, 4K mobile derivative; unchanged 1K HDR |
| `assets/stages/scans/rock_moss_set_01.glb` | [Rock Moss Set 01](https://polyhaven.com/a/rock_moss_set_01), Kless Gyzen | CC0; scanned rock set, simplified, 1K WebP textures, Meshopt |
| `assets/stages/scans/dead_tree_trunk.glb` | [Dead Tree Trunk](https://polyhaven.com/a/dead_tree_trunk), Rob Tuytel | CC0; scanned fallen log, simplified, 1K WebP textures, Meshopt |
| Bamboo feathered ground disk textures | [Forest Ground 04](https://polyhaven.com/a/forest_ground_04), Rob Tuytel; Rico Cilliers | CC0; see historical stage license record |

[Poly Haven license](https://polyhaven.com/license) permits commercial use and redistribution under CC0.
The HDR's brightest upper-hemisphere direction determines the direct-light direction,
with the same yaw as the panorama. Compressed asset hashes and download URLs are in
[`assets/stages/manifest.json`](assets/stages/manifest.json).

Huashan's current candidate is a real mountain summit, **not yet the requested snowy
peaks/cloud-sea illustration**. Bamboo is a dry, dense photographic grove, not an AI
painting of green Chinese bamboo. These differences are recorded for the style review.
The generated bamboo composition reference under `assets/stages/concepts/` is **unused**
in the game. It was generated with OpenAI imagegen; its original resolution is 1774×887,
not native 8K. Prompt: “A true 2:1 full 360-degree equirectangular photographic panorama
of a morning Chinese bamboo grove, a flat ten-metre clearing, gentle mist, natural stone
and earth, no people, weapons, buildings, text or UI; seamless left/right edges and a
midpoint horizon.”

## Real Mixamo animation sources

`assets/anim/shared_unarmed.glb` and `shared_sword.glb` contain skeletal game animation
clips from Adobe Mixamo. The ten skinned character GLBs in `assets/models/game/v3/`
include the Blender-retargeted versions. Each character has 29 common clips and its
own ultimate pose; source filenames, frame ranges, loop flags and SHA-256 hashes are
in [`assets/anim/sources.json`](assets/anim/sources.json) and
[`tools/animation-sources.json`](tools/animation-sources.json).

Downloaded sources: MMA Idle, Lead Jab, Hook Punch, MMA Kick, Head Hit, Stomach Hit,
Standing React Large From Front, Knocked Down, Getting Up, Walking Backwards,
Dodging Back, Victory, and the Locomotion / Great Sword / Sword and Shield / Pro Magic
packs. Individual locomotion downloads used In Place where available. Pack motions
have horizontal Hips displacement removed in Blender, retaining vertical motion.

[Adobe Mixamo FAQ](https://helpx.adobe.com/creative-cloud/faq/mixamo-faq.html) permits
royalty-free incorporation into personal and commercial games. **These are not CC0
assets or a grant to redistribute standalone animation stock.** The original FBXs and
packs stay in gitignored `assets/models/source/mixamo/`; only game runtime clips ship.
The tiny reference triangle in the shared libraries is an original helper mesh.
No Tripo generic `box_02`, `box_03`, `hug` or `cheer` action is used by the runtime library.
The character meshes are the user's supplied Tripo/Mixamo assets; source meshes and
skin weights were preserved, not reauthored or relicensed here.

## Effects and older assets

The 4×4 effect flipbook atlas, shader sword dissolves, ribbons, impact rings, cracks,
particle instances, cinematic graphics and procedural fallback character art are
original project code, drawn/generated at runtime. No third-party particle texture
or Kenney pack was downloaded. No paid generation or Tripo credits were spent for v3.
Historical photographic resources: [`assets/stages/LICENSES.md`](assets/stages/LICENSES.md).
Existing music/sample credits remain in [`audio/LICENSES.md`](audio/LICENSES.md); v3
adds no soundtrack or television recording.

## v4 native character samples (2026-12-02)

The QiaoFeng sample uses the user's original supplied character and animations
individually downloaded on that character from Adobe Mixamo. The LiMochou
replacement body and its separate jian were generated from new built-in imagegen
reference renders, using the user's Tripo account (H3.5, 60 credits per model).
Tripo asset IDs: `f2d5d343-6b81-4966-a5a7-74f9ba7e7bd2` (body),
`11924a15-bc47-4ec7-87cf-16072674e796` (jian).
See [Tripo content terms](https://www.tripo3d.ai/terms) and
[commercial use rights](https://www.tripo3d.ai/help/privacy-policy/how-to-use-tripo-models-commercially)
for paid-content usage rights. These generated assets are not represented as CC0.

LiMochou's own Mixamo clips were merged offline with an exact bind-matrix check.
Closed right-hand finger grip and selected weapon-ready arm layers were authored
on her own skeleton in Blender. No wrist, spine or shoulder retargeting runs in
the native sample viewer. Weapon thickness and its fixed right-hand socket were
authored offline. The viewer only plays the character GLB clips and adjusts foot
grounding. The original source GLBs/FBXs and reference renders stay in the ignored
source directory; the bundled character GLBs are game runtime assets, not an
animation stock library. Existing v3 game assets remain unchanged pending sample
acceptance and the subsequent eight-character batch.

## Replacement model gallery (2026-12-03)

At the user's request, `model-replacements.html` publishes processed static
previews of seven replacement character designs: DuanYu, DuanYanQing, LiQiuShui,
DaiQiSi, JinLun, Golden Warrior and Hooded Knight. These are explicitly unrigged
previews, not completed combat characters. The main game is unchanged.

References were created with built-in imagegen, then generated in the user's
existing paid Tripo account using H3.5, 2K PBR textures and 60 credits per asset.
Body asset IDs, in the order above: `2d5f9426-8d0b-407c-bea9-23fe7db8e637`,
`14fb329d-63e2-4f24-915d-d520e4a291d8`, `635fa95e-b510-41d3-b0ca-2d63701d1939`,
`3d3df064-0eb7-49cb-824e-66f46023293a`, `96972cb9-db2b-4333-95ea-712f441d4570`,
`79460e1a-885c-4a9a-a767-ed9809780eea`, `64c1903b-a4f2-4e79-943d-0e8ea5078108`.
Separate staff, katana and greatsword IDs: `ff8df97a-74cb-458c-961c-cd7689ad190b`,
`d1cc268c-6037-4faa-b2bf-78952b80c663`, `e997acaa-08cc-42c6-b079-c26749f7f0a7`.
Weapon geometry was cleaned and its dimensions authored offline; hand sockets
and animated clearance are pending. The gallery displays weapons separately.

[Tripo terms](https://www.tripo3d.ai/terms) and
[paid-content commercial rights](https://www.tripo3d.ai/help/privacy-policy/how-to-use-tripo-models-commercially)
apply; these assets are not labeled CC0. Only normalized, WebP/Meshopt processed
preview GLBs ship. Raw GLBs, reference prompts, FBXs and Blender sources remain
in the gitignored source directory. This gallery adds no shared animations,
film soundtrack or third-party scanned environment assets.

## Native playable release (2026-12-03)

The main game now uses only the verified QiaoFeng and regenerated LiMochou
own-character native animation sets. All 24 skill definitions are retained;
unverified models are not offered as combat fighters. The seven replacement
static designs remain separately accessible in the model gallery.
The legacy runtime retargeting and hand-guessing scripts are no longer loaded.
Three.js SkeletonUtils clones independent skeletons for each fighter and native
afterimage; meshes and maps are shared through a bounded character cache.
Current selection artwork is rendered from these same native GLBs.
This release does not certify physical iPhone Safari performance.

## Confirmed anime character release (2026-12-03)

The user approved the original Qiao Feng and Duan Yu concept sheets in
`assets/concepts/anime-v1/`. They were produced with built-in imagegen; prompts
are preserved alongside the sheets. The runtime uses the user's permitted
2D cutout-skeleton approach in the existing Three.js arena. Each character's
head, clothing and limb images are reused for every pose; animation frames are
not independently generated. `tools/anime/build-parts.cjs` records the source
cuts, transparency masks and small authored fan/hand parts.

The cel-painted dragon, sword energy, palm prints, dust, impact flashes and
speed lines are original Canvas/Three.js artwork in `js/anime-fx.js`.
No Dragon Ball characters, costume assets, logos, aura artwork, move names,
music or sound samples were imported. Music and sampled audio retain their
existing attributions in `audio/LICENSES.md`; this release adds no audio files.
The main roster is Qiao Feng and Duan Yu. Prior character skill definitions are
preserved for later releases, and prior scene assets remain unchanged.

## Four-action 3D-rendered character review (2026-12-03)

The new Qiao Feng and Duan Yu bodies were generated from the approved original
anime designs in the user's paid Tripo account. [Tripo's paid-content commercial
rights](https://www.tripo3d.ai/help/privacy-policy/how-to-use-tripo-models-commercially)
apply; these generated models are not labeled CC0. Their original exports and
generation records remain in the ignored source directory.

Fighting Idle, Mma Idle (Mma Standing Idle), Walking (Male Standard Walk),
Punch Combo (Four Punch Combo), and Kicking (Male Thrust Kick With The Lead Foot)
were downloaded from Adobe Mixamo
on each new character's own rig, with skin. The light combo uses the first three
strikes and a transition to that same character's idle. [Adobe's Mixamo FAQ](https://helpx.adobe.com/creative-cloud/faq/mixamo-faq.html)
permits use in illustrations, films and games, including commercial projects.
Source FBXs are not distributed as an animation stock pack.

The review uses Blender cel rendering at 24 fps, with the same mesh, UVs,
materials and camera for every frame. Cloth and hand corrections are authored
offline on the character asset; animation frames are not generated separately
with AI. Only rendered review atlases and recordings ship. Raw models, FBXs,
Blender files and failed candidates remain in `assets/models/source/toon-b/`.
This review adds no music, audio samples or assets from another fighting game.

The formal game subsequently integrates these same atlases in `js/toon-fighter.js`.
Idle, walk, three punch segments and the high kick replace the cutout body.
Existing combat rules, skills and effects remain; skills without a dedicated
rendered clip reuse a matching punch or kick from the same character. These
representative poses are not additional bespoke animations.

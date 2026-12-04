# Route B: own-model Mixamo → Blender cel render → sprite atlas

The source render scope is `idle`, `walk`, `light_combo`, and `high_kick`.
After the samples were published, the user explicitly requested integration
into the formal game. `js/toon-fighter.js` plays these same frames in the
existing Three.js arena; other skills retain their combat rules and use
representative native punch/kick poses until dedicated clips are made.

The game preloads only each character's first idle page. During a slow page
download it keeps the last complete body and pauses the visual clock, allowing
the pending page to finish instead of canceling it every nine animation frames.
Gameplay time stays in the existing combat core. Atlas URLs use their own asset
version so a game-code update does not invalidate unchanged artwork. Entering
selection cancels unfinished title-scene downloads; scene scans also have
timeouts and participate in cancellation.

All raw GLBs, FBXs, Blender files, PNG sequences and technical renders belong in
the gitignored `assets/models/source/toon-b/` directory. Never publish the old
blue-costume Qiao Feng technical test as the approved new character.

## 0. Multi-million-poly inputs

For the new high-quality Tripo export, first downsize embedded images before
Blender decodes them. The texture staging GLB keeps the original geometry BIN
byte-for-byte and appends new 2K image data. The original export is untouched.

```sh
node tools/toon-b/downsize_embedded_textures.cjs \
  assets/models/source/toon-b/qiaofeng/raw.glb \
  assets/models/source/toon-b/qiaofeng/texture-stage.glb 2048
BLENDER=/tmp/codex-blender45/Blender.app/Contents/MacOS/Blender
"$BLENDER" -b -t 2 --python-exit-code 1 --python tools/toon-b/prepare_lod.py -- \
  assets/models/source/toon-b/qiaofeng/texture-stage.glb \
  assets/models/source/toon-b/qiaofeng/lod.glb --target 70000
"$BLENDER" -b -t 2 --python-exit-code 1 --python tools/toon-b/audit_components.py -- \
  assets/models/source/toon-b/qiaofeng/lod.glb \
  assets/models/source/toon-b/qiaofeng/components.json
"$BLENDER" -b -t 2 --python-exit-code 1 --python tools/toon-b/render_static.py -- \
  assets/models/source/toon-b/qiaofeng/lod.glb \
  assets/models/source/toon-b/qiaofeng/static-review
```

The Decimate head density group is a soft weight (default .2), inverted in the
modifier; weight 1 would pin all original head vertices and miss the target.
This is density allocation, not anatomical repositioning. Inspect the actual
face and silhouette after reduction. The component audit only flags candidates
by connectivity, normalized bounds and PCA thickness. It does not delete
anything: genuine cloth strips can also be thin. Remove only a reviewed,
explicit artifact component, or report that it cannot yet be separated safely.
Never run the component audit or long renders on the four-million-face raw mesh.

## 1. Static upload

The first Z-up FBX upload produced backwards-facing mesh/motion on the new Qiao
and Duan, including in Mixamo's own viewer. Those original downloads are retained
as failed-direction evidence and must not be used for final atlases. The
reversible OBJ candidate below has actual Y-up, +Z-front vertex coordinates,
MTL and a 2K basecolor PNG, without FBX axis metadata:

```sh
"$BLENDER" -b -t 2 --python-exit-code 1 --python tools/toon-b/prepare_mixamo_obj.py -- \
  assets/models/source/toon-b/qiaofeng/cleaned.glb \
  assets/models/source/toon-b/qiaofeng/upload-yup-obj --id qiaofeng
```

The explicit vertex map is `(x,y,z) → (x,z,-y)` from the reviewed Z-up/-Y-front
source, followed by a raw OBJ round-trip and inverse-map geometry check. This
is a static upload candidate; it does not claim the new Mixamo rig is accepted.
First confirm face/chest/foot direction on one native punch before downloading
the remaining motions. Save the candidate's own native downloads separately in
`mixamo-obj-v2/`; do not combine its bind identity with the failed FBX downloads.

The earlier FBX export command remains available for diagnosis:

```sh
/tmp/codex-blender45/Blender.app/Contents/MacOS/Blender -b -t 2 --python-exit-code 1 \
  --python tools/toon-b/static_to_mixamo.py -- \
  assets/models/source/toon-b/qiaofeng/cleaned.glb \
  assets/models/source/toon-b/qiaofeng/upload.fbx --id qiaofeng --yaw 0
```

This copies evaluated rest geometry, clears generated animation/rig data,
normalizes the intact body to 1.75 m, sets the sole to Z=0, and embeds textures.
It does not guess clothing/weapon vertices, alter proportions, or overwrite the
source. `--yaw` is an explicit reviewed Z rotation: inspect the front and A/T
stance before uploading. The target FBX front is Blender -Y, Z-up.

Long robes require real trouser/leg geometry inside the robe, and clothing parts
that can be skinned or simulated independently. A closed garment shell cannot
become a natural high kick by changing an animation. Detect this before rigging.

## 2. Own-character downloads

Use the exact OBJ-upload character on Mixamo for **every** FBX. Select Standard
fingers, download With Skin, 30 fps, Keyframe Reduction None. Enable In Place
when offered; otherwise record it as unknown and remove measured horizontal
Hips translation offline. The current four source files are Fighting Idle,
Walking, Four Punch Combo and Kicking. Only the first three actual strikes of
the combo may enter `light_combo`; the fourth is not counted as a three-hit chain.
The existing generic
33-bone library and old 65-bone character downloads are not new-character native
motions. No runtime or guessed bind-space retargeting is permitted here.

Archive each **explicitly identified, fully downloaded** new FBX; never pick an
old same-name file by convenience or poll browser/download databases:

```sh
node tools/toon-b/intake_native.cjs --id qiaofeng --role high_kick \
  --file /Users/i9527/Downloads/Kicking-2.fbx --filename high_kick.fbx \
  --native-dir mixamo-obj-v2 \
  --source-upload assets/models/source/toon-b/qiaofeng/upload-yup-obj/qiaofeng_yup_mixamo.zip \
  --mixamo-name Kicking --fps 30 --in-place unknown
```

The filename above is the **explicitly confirmed Qiao OBJ-v2 download in this
session**, not a filename to assume for a later download or another character.
Require the actual completed path, role, new mtime and source-upload provenance.
The private `<id>/mixamo-obj-v2/intake.json` records original filename, file hash,
exact OBJ ZIP upload hash and declared settings; `downloads/` retains a hash-named
archive. A conflicting canonical file is never replaced. Use `--candidate`
for another motion candidate. Record unknown In Place settings as unknown,
rather than inferring them from the filename. The current Qiao canonical files
are `qiaofeng/mixamo-obj-v2/{idle,walk,punch_combo,high_kick}.fbx`. Old
`qiaofeng/mixamo/` and `duanyu/failed-zup-fbx/` are failed-direction diagnosis
only. `--native-dir mixamo-obj-v2` is an alias of `--batch mixamo-obj-v2`;
keep its reference and ledger separate from every previous auto-rig.

The first file must have browser provenance from this exact new uploaded
character. Establish its reference once, then audit every further With Skin
file against it (2 threads; run Blender sequentially):

```sh
"$BLENDER" -b -t 2 --python-exit-code 1 --python tools/toon-b/audit_native.py -- \
  assets/models/source/toon-b/qiaofeng/mixamo-obj-v2/punch_combo.fbx \
  assets/models/source/toon-b/qiaofeng/mixamo-obj-v2/audits/punch-combo-native.json \
  --id qiaofeng --native-dir mixamo-obj-v2 \
  --reference assets/models/source/toon-b/qiaofeng/mixamo-obj-v2/native-reference.json \
  --establish-reference
"$BLENDER" -b -t 2 --python-exit-code 1 --python tools/toon-b/audit_native.py -- \
  assets/models/source/toon-b/qiaofeng/mixamo-obj-v2/idle.fbx \
  assets/models/source/toon-b/qiaofeng/mixamo-obj-v2/audits/idle-native.json \
  --id qiaofeng --native-dir mixamo-obj-v2 \
  --reference assets/models/source/toon-b/qiaofeng/mixamo-obj-v2/native-reference.json
```

Checks cover complete rest mesh/topology/UV/skin weights, live base-colour
texture, every bone bind matrix and armature/mesh transforms. Establish a
reference only once; the first command refuses to overwrite an existing one.
OBJ UV/vertex reordering is not compared to the failed FBX batch: verify the
uploaded geometry's triangle count, then match all new native files within
their own new identity. Missing finger chains are reported truthfully.
Current Qiao OBJ-v2 has **41 actual bones**, despite Standard 65 being selected
in the UI; both Middle/Ring/Pinky chains are absent. Its rest up-axis is correct.
Identity matching does not certify
natural hands, cloth collision or deformation; inspect native rendered poses.
No missing finger bones are invented. The **failed Z-up FBX-upload batch only**
had lying -Y bind geometry but Z-up animated poses (Qiao 41 bones; Duan 33).
Do not describe that old axis defect as current OBJ-v2 behavior. Normalization
uses measured bind-axis projection and the native standing sole, preserving
every native bind/action matrix; the OBJ-v2 source's 0.01 unit scale is handled
uniformly offline.

Current Duan OBJ-v2 has 33 actual bones and only the Index chains. Native punch
close-ups showed a raised thumb and hooked fingers, so a separately reviewed
offline corrective uses the original hand mesh, UVs and texture. Its private
patch is `duanyu/hand-fix-v1/hand-corrective-v1.json`; the loader is
`apply_hand_correctives.py`. Install on the original body **before** garment
separation, or retain its `nativeVertexId` POINT/INT attribute. The loader checks
the source topology, selected hand Basis coordinates and native Hand binds,
then applies explicit rest-object-local deltas. Both fist keys must be created
with `from_mix=False`, so creating the right key cannot capture an already
active left fist. No hand geometry or runtime finger-guessing code is added.
Call `set_hand_correctives(scene, source_action, source_frame)` before rendering,
including outline copies: idle/punch use the closed fist; walk/kick use a relaxed
value. Matched hand close-ups are only an internal candidate check; full-body
hand/face proportions, cloth, transitions and all four actions still need QA.

Create a spec (paths may be absolute):

```json
{
  "id": "qiaofeng",
  "name": "乔峰",
  "status": "awaiting_review",
  "sourceOwnership": "same_character_native",
  "skin": "assets/models/source/toon-b/qiaofeng/mixamo-obj-v2/idle.fbx",
  "height": 1.75,
  "forward": [0, -1, 0],
  "render": {
    "width": 768, "height": 768,
    "orthoScale": 2.5, "pivot": [384, 720],
    "outlineWidth": 0.006, "samples": 16
  },
  "clips": {
    "idle": {"file": ".../mixamo-obj-v2/idle.fbx"},
    "walk": {"file": ".../mixamo-obj-v2/walk.fbx"},
    "punch_combo": {"file": ".../mixamo-obj-v2/punch_combo.fbx"},
    "high_kick": {"file": ".../mixamo-obj-v2/high_kick.fbx"}
  },
  "outputs": {
    "idle": {"source": "idle", "loop": true},
    "walk": {"source": "walk", "loop": true},
    "light_combo": {
      "loop": false, "blendFrames": 3,
      "segments": [
        {"source": "punch_combo", "start": 0.375, "end": 1.2083333333},
        {"source": "idle", "start": 0, "end": 0.125}
      ]
    },
    "high_kick": {"source": "high_kick", "loop": false, "peakFrame": 24}
  }
}
```

The shown three-punch trim is a measured **candidate**, with a short recovery
blend to the same actor's native idle; visually confirm the third recovery and
absence of the fourth windup before packing it. The shown `peakFrame` is
illustrative, not a claim about an unexamined new FBX.
Measure it on the actual own-character motion. Segment `start`/`end` are source
seconds. Optional `phases` are `[outputSeconds, sourceSeconds]` time landmarks;
e.g. compressing a reviewed active interval into `2/24` seconds preserves real
motion while giving a two-frame strike. No joint angles are hand-authored.

For a newly downloaded native kick, a lightweight skeleton-only audit is:

```sh
"$BLENDER" -b -t 1 --python-exit-code 1 --python tools/toon-b/audit_motion.py -- \
  --out assets/models/source/toon-b/qiaofeng/mixamo-obj-v2/audits/high-kick-motion.json \
  --sample-fps 24 assets/models/source/toon-b/qiaofeng/mixamo-obj-v2/high_kick.fbx
```

`highKickApex` reports ankle rise, supporting-knee flex, torso lean and whether
both hands cover the head. Negative torso lean means away from the raised leg.
`highKickRenderReview.unretimedRenderPeakFrame` is the zero-based 24 fps output
index only for the complete source at speed 1. Trims or phase maps require an
explicit inverse time mapping. Passing these skeleton bands cannot certify
robe collision, skin deformation, shoe contact or a natural rendered silhouette.

## 3. Merge, render and pack

`clean_derived_pants.clean_pants_mesh(body, pants_native_ids,
protected_native_ids=...)` is restricted to reviewed true trouser components
on the derived metre-normalized mesh. It welds only pants boundary points
within 1–1.5 mm, preserves canonical weights/positions, removes collapsed or
certain zero-area faces, and fills only small oriented holes. It reports every
native-ID alias; added faces have `nativeFaceId=-1`. Rebuilt topology keeps
original UV loops and all protected Basis/fist-key coordinates and weights by
`nativeVertexId`. No original FBX or source blend is written.

The real derived validation welded 818 boundary aliases, removed 8 degenerate
faces and filled 14 small holes, while checking 47,558 protected points and
181,944 original UV loops. The public record is
`qa/rig-fix-20261203/derived-pants-cleanup.json`. These are topology/data checks,
not final garment acceptance: inspect the latest merged walking/kick frames,
seam intersections, patch UVs and full-body hand/face proportions separately.

```sh
BLENDER=/tmp/codex-blender45/Blender.app/Contents/MacOS/Blender
"$BLENDER" -b -t 2 --python-exit-code 1 --python tools/toon-b/import_native.py -- \
  assets/models/source/toon-b/qiaofeng/spec.json \
  assets/models/source/toon-b/qiaofeng/prepared.blend
"$BLENDER" -b assets/models/source/toon-b/qiaofeng/prepared.blend -t 2 --python-exit-code 1 \
  --python tools/toon-b/render_frames.py -- \
  assets/models/source/toon-b/qiaofeng/frames --test-frame
```

First inspect the single technical frame. Remove `--test-frame` for the full
24 fps render. Eevee uses three hard light levels, texture-preserving cel colour,
black inverted outer hulls, transparent PNG, and one orthographic camera for all
poses. No per-pose camera fitting or image warping is applied. Horizontal Hips
motion is canceled in world XY, retaining vertical motion; this avoids assuming
Mixamo's local axes are the same as Blender's world axes. Transitions between
own-native combo actions blend for two frames. Sole correction is limited to
12 cm; larger corrections are reported as invalid, not silently applied.

`render-manifest.json` records source hashes, exact source frames, projected
bounds, foot correction and invalid-frame indices. These are geometry/contact
checks, **not** proof that sleeves and robes do not intersect the body. Visually
inspect the kick peak, support knee, torso, palms, cloth opening and every
transition. Repair problem frames/weights before approval.

Pose channels are reset to the bind pose before rest measurement and before
each native sample. Rest height uses the mesh projection along its 3D
head/ankle axis, which need not be world Z in imported FBXs. Ground offset comes
from an actual native idle reference frame that is validated as Z-up; no bind
or action transform is rotated to compensate. Keyed finger/cloth motion is then restored by the action;
unkeyed channels do not retain a previous action's pose. The exact imported
Blender action slot is recorded and assigned explicitly. `render.threads`
defaults to 2. The tiny synthetic check below verifies these mechanisms without
importing or rendering character assets, and is explicitly not final motion QA:

```sh
"$BLENDER" -b -t 1 --python-exit-code 1 --python tools/toon-b/check_native_sampling.py -- \
  assets/models/source/toon-b/pipeline-check/native-sampling.json
```

```sh
node tools/toon-b/pack_atlas.cjs \
  assets/models/source/toon-b/qiaofeng/frames \
  assets/models/source/toon-b/atlases qiaofeng
```

Packing refuses clipped/ungrounded frames for final samples. Technical tests are
marked `technical_test_only`; production candidates remain `awaiting_review`.
Full-frame WebP pages default to at most 2048×2048 (`--max-size` can set a
reviewed limit up to 4096). Cells have a 2 px transparent gutter; valid renders
also keep the silhouette clear of all frame edges. Every frame keeps its fixed
`sourceW/sourceH/pivot`, so limbs do not jitter when pose bounds change. Manifest
camera metadata includes pixels per meter and standing sprite height. The
reviewer keeps only the current and following atlas bitmap resident; loading all
pages of a long clip at once would defeat the phone memory limit.

After visual QA, root may copy just the selected atlases and manifest to
`assets/toon-b/`. Sources and technical tests remain private. The new review page
must identify technical tests and must never fall back to the rejected 2D rig.

## 4. Review delivery

The Duan candidate replaces the face-obscuring Fighting Idle with that same
character's own `mixamo-obj-v2/idle_mma.fbx` (Mma Standing Idle). Do not substitute
the unrelated generic `assets/models/source/mixamo/Mma Idle.fbx`. Original native
inputs remain unchanged. `duanyu_panels.py`, `clean_cloth_panels.py`, and
`clean_derived_pants.py` operate on derived garment/pants copies; they preserve
native vertex IDs for the separately authored hand correction. Semantic garment
selection, seam repair, and weight normalization do not alone prove good motion:
review the actual rendered kick, punch, walk and idle frames.

Only after both candidates pass frame review, copy their WebP pages and final
manifest to `assets/toon-b/`, then record the complete eight-action set once:

```sh
python3 -m http.server 8766
# In another terminal, from this repository:
node tools/toon-b/qa_preview.cjs --record --out qa/toon-b/review
```

`toon-review.html` opens the public manifest by default. Its recordings use
Chrome's H.264 MP4 encoder where available; recording links check for MP4 first
and retain compatibility with existing WebM. The QA verifies all source frames
were observed, pause/step controls, two decoded atlas pages, a fixed high-kick
comparison, and an 844×390 Chrome viewport. This viewport is not an iPhone device
test or a physical-device frame-rate claim. Verify final playback in native
Safari as well. Keep the review labeled as a test. The user subsequently
authorized formal-game integration; further animation work follows the user's
next requested scope.

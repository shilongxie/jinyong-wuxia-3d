# Shared animation sources

- `great_sword_moves.glb`: Mixamo **Great Sword Downward Slash** (shown as Great Sword Slash) and **Great Sword Idle**, downloaded from the user's signed-in Mixamo account on 2026-11-29. Source: https://www.mixamo.com/ (search “great sword”). FBX Binary, Without Skin, 30 FPS, no keyframe reduction; converted to a shared skeleton-only GLB in Blender. The stationary slash/idle selections do not expose an In Place checkbox after loading; the runtime explicitly removes horizontal Hips translation for in-place gameplay.
- The other actions retain the existing Tripo animation library in `models/duanyu_anim.glb`.
- `golden_warrior_unarmed.glb`: game-only derivative of the user's Tripo golden warrior. Integrated short-sword volumes were removed in a copy; source GLB and skin weights are preserved. Its new procedural great sword is parented to RightHand. Palm surface calibration and two-arm IK live in `js/rig-constraints.js`.

Raw FBX and source model backups stay outside the published repository.

- `golden_warrior_grounded.glb`: P1 production derivative of the unarmed game copy, Meshopt simplification ratio 0.81, error 0.0005, lockBorder enabled. 71,585 triangles; 3,140,824 bytes. Bone hierarchy, shared retargeting and right-hand sword socket retained; palm IK and ground sampling revalidated. Original source and previous game copies retained.

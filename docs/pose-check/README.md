# Pose acceptance, 2026-11-29

The production roster contains all original 22 heroes plus hooded knight and golden warrior. Open the main menu, click Start, choose “新侠 · 金甲武士”, choose an opponent, and fight. After winning, “挑战下一位” starts the next match while keeping the player fighter.

Approach B: shared Three.js world-space retargeting with anatomical virtual T reference frames, including source/target bind-axis compensation. Source meshes and skin weights are not edited. Remove the procedural body lean when a skeletal mixer is active. Great-sword attacks constrain the Hips-to-neck vector to a cone below 15 degrees (target 11–12 degrees). Gold's left hand uses a pole-guided two-bone solve plus palm-surface correction. Right arm makes a small reach correction when required. Integrated short swords are removed only in the game copy.

`rig-audit.jsonl`: 10 model rigs, 22 action mappings each; 61 time samples per checked clip. Assert finite rotations, great-sword torso angle <15°, and gold palm contact error <1% of rig height. Run `node tools/check-rigs.cjs`.

`idle-pair.webp`, `high-pair.webp`, `low-pair.webp`: actual Chrome screenshots, cropped and placed side by side; no generated imagery. Fixed world front/side cameras, so waist turns change the character's visible facing direction. Runtime source shared with production. Full raw captures are kept local and excluded from Git because they include browser chrome.

Desktop Chrome tested locally. No connected physical iPhone; do not interpret desktop FPS as an iPhone measurement. Existing hooded long-skirt stretching during kicks remains outside this fix.

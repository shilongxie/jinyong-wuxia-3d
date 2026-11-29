# models/ —— 角色模型（AI 建模生成）

放 GLB 文件，文件名用角色 id，例如 `duanyu.glb`。chars.js 里给对应角色加 `model: { url: 'models/duanyu.glb' }` 就会替换程序人物。

## 生成要求（Tripo / Meshy 通用）
- 全身、**T 字或 A 字站姿**（双臂平伸或微张），双脚分开，正面，手里不拿武器（武器由游戏添加）
- 生成后用「自动绑骨」（Tripo 选 Mixamo 骨骼命名最稳），导出 **GLB**；不需要做动画，游戏会用骨骼驱动套上每一招的姿势
- 面数建议 2 万三角面以内，贴图 1024~2048
- 风格：每个提示词后面加统一的风格词，例如 `, stylized anime game character, cel shaded, full body, T-pose, clean topology`

## 16 人提示词

| id | 角色 | 提示词 |
|---|---|---|
| duanyu | 段誉 | young Chinese scholar prince, white hanfu robe with blue patterns, jade hair crown, slender, handsome, holding nothing |
| qiaofeng | 乔峰 | muscular Chinese martial arts hero, grey-blue rough cloth short robe, torn cape, beard, long hair tied with cloth, wine gourd on belt |
| xuzhu | 虚竹 | young Chinese monk, bald head, round kind face, yellow monk robe under white and gold wide robe, prayer beads |
| murong | 慕容复 | arrogant Chinese noble swordsman, dark blue brocade robe with gold cloud patterns, tall hair crown, long cape |
| jiumozhi | 鸠摩智 | Tibetan monk master, bald, hawk nose, dark red kasaya with golden shawl, right shoulder bare, large prayer beads necklace |
| tonglao | 天山童姥 | small child-sized old martial arts mistress, twin hair buns, purple-red palace dress with white fur collar, fierce eyes |
| saodiseng | 扫地僧 | old humble sweeping monk, long white eyebrows and white beard, patched grey monk robe, slightly hunched |
| linghuchong | 令狐冲 | carefree Chinese swordsman, cyan-blue martial outfit with rolled sleeves, half-tied loose hair, smiling, wine gourd on belt |
| fengqingyang | 风清扬 | old Chinese sword master, white hair and long white beard, grey-white long robe with wide sleeves, calm |
| renwoxing | 任我行 | domineering old Chinese cult leader, black robe with red trim, big cape, long beard, wild hair |
| dongfang | 东方不败 | androgynous Chinese martial arts master, long black hair, elegant makeup, bright red embroidered long robe with wide sleeves |
| yangguo | 杨过 | one-armed Chinese swordsman, black-grey martial outfit, empty left sleeve, old cape, loose long hair, melancholic |
| xiaolongnv | 小龙女 | cold beautiful Chinese swordswoman, long straight black hair, pure white flowing dress, long white silk ribbons |
| guojing | 郭靖 | honest strong Chinese hero, thick eyebrows, square face, hair bun, earth-yellow martial outfit, leather bracers, Mongolian belt |
| huangrong | 黄蓉 | clever young Chinese heroine, big lively eyes, hair bun with pearl flowers, pink and white dress, green belt |
| ouyangfeng | 欧阳锋 | sinister old western-region martial master, messy grey hair, high cheekbones, white robe with dark green trim |

## 授权
Tripo 免费版生成的模型不能商用（以 Tripo 官网条款为准），公开发布或商用前要开付费版，或换成有商用授权的模型。

## 地面版导入

把自带 Mixamo 蒙皮的 GLB 放到 `~/Downloads/jinyong_models/<英雄 id>.glb`。运行 `node tools/import-models.cjs --scan` 检查待导入文件和 T/A 站姿。已有模型不会被批量覆盖。

运行本地服务器后，可以用 `node tools/import-models.cjs xuzhu` 导入。此命令需要 Playwright，默认访问 `http://localhost:8766/`。可用 `PLAYWRIGHT_MODULE` 指定模块路径，用 `CHROME_PATH` 指定 Chrome 可执行文件。大于 8 MiB 的模型需要 glTF Transform CLI，转换为最大 2048 像素的 WebP 贴图，并检查蒙皮骨骼仍在。模型自带武器可以加 `--own-weapon`，朝向可加 `--yaw=90`、`--yaw=180` 或 `--yaw=-90`，高度可加 `--height=1.15`。命令先预览候选模型、生成头像并检查对战动画片段，全部通过才写入项目。

导入后用 Chrome 检查角色脚底、朝向、身高和武器。实测待机、步行、拳、腿、挥砍、施法、受击、倒地。武器和身体同属一个网格时，以实际对战画面判断是否需要 `ownWeapon`。

有新的 `~/Downloads/jinyong_anims/anims_mixamo.glb` 时，将文件复制到 `models/`，更新 `js/view.js` 的 `ANIM.url` 和 `CLIPS`。按实际导出名称与片段时长绑定，核对 24 fps 的取帧边界，再用段誉和乔峰测试各动作。

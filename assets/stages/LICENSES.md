# Current v3 resources

See [CREDITS.md](../../CREDITS.md) for the active Huashan/Bamboo photos, scanned
models, authors, resolutions and licenses. The records below describe historical
v2 assets still retained for compatibility. Their old procedural scenery is disabled.

---

# Stage art licenses

Verified 2026-11-29. These photographs are visual references for fictional game
arenas; they are **not photographs of Mount Hua or of a Chinese bamboo forest**.
Only the original downloadable assets are redistributed, not Poly Haven's
thumbnail/comparison renders or website graphics.

All three asset sets are **CC0 1.0**, including commercial use and redistribution:
[Poly Haven license](https://polyhaven.com/license),
[CC0 deed](https://creativecommons.org/publicdomain/zero/1.0/).

| Game files | Original asset | Artist | Conversion |
|---|---|---|---|
| `huashan/bg.jpg`, `huashan/env.hdr`, `huashan/rock.webp` | [Gamrig](https://polyhaven.com/a/gamrig) | Andreas Mischok | Original tonemapped panorama resized to 4096×2048 JPEG, quality 60; original 1K RGBE HDR unchanged; rock texture cropped from the same panorama, 512² WebP |
| `bamboo/bg.jpg`, `bamboo/env.hdr` | [Forest Slope](https://polyhaven.com/a/forest_slope) | Andreas Mischok | Original tonemapped panorama resized to 4096×2048 JPEG, quality 52; original 1K RGBE HDR unchanged |
| `bamboo/ground_diff.webp`, `ground_nor.webp`, `ground_rough.webp` | [Forest Ground 04](https://polyhaven.com/a/forest_ground_04) | Rob Tuytel; minor adjustment by Rico Cilliers | Original 1K diffuse and OpenGL normal converted to WebP at 1024² (quality 75/85); roughness reduced to 512², quality 75 |

Bamboo stalks, branch/leaf meshes, rocks, stone marker and analytic weather are
original procedural game code; they use no external model asset or Tripo credit.
On mobile, the panorama decodes to a 2048×1024 bitmap to reduce GPU memory.
The full original panoramas downloaded for conversion remain outside the repo.

`manifest.json` records download URLs, deployed file sizes and SHA-256 hashes.
No music was added or changed in P4a.

P4b additions (2026-11-29), also CC0 from Poly Haven:

| Game files | Source / artist | Conversion |
|---|---|---|
| `shaolin/bg.jpg`, `env.hdr` | Gamrig / Andreas Mischok (above) | 4096×2048 JPEG quality 55; unchanged 1K HDR |
| `xiangyang/bg.jpg`, `env.hdr` | [Kiara 1 Dawn](https://polyhaven.com/a/kiara_1_dawn) / Greg Zaal | 4096×2048 JPEG quality 55; unchanged 1K HDR |
| `heimuya/bg.jpg`, `env.hdr` | [Rogland Clear Night](https://polyhaven.com/a/rogland_clear_night) / Greg Zaal | 4096×2048 JPEG quality 55; unchanged 1K HDR; background darkened in rendering |
| `heimuya/rock.webp` | Gamrig / Andreas Mischok | Same rock crop as Huashan |
| `taohua/bg.jpg` | Forest Slope / Andreas Mischok | 4096×2048 JPEG quality 55 |
| `taohua/env.hdr` | [Spruit Sunrise](https://polyhaven.com/a/spruit_sunrise) / Greg Zaal | Unchanged 1K HDR, lighting only |
| `taohua/ground_*.webp` | Forest Ground 04 / Rob Tuytel; Rico Cilliers | Same conversions as bamboo |

Temple, battlements, flags, lanterns, flowering trees, blossom atlas and stone
paving in `shaolin/ground_*.webp` and `xiangyang/ground_*.webp` are original
procedural project assets. No Tripo credits or third-party models were used.
The fictional locations use photographic natural backgrounds, not documentary
images of the named Chinese locations. No music was changed in P4b.

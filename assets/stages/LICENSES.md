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

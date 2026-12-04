"""Build full-HD game frames from the original dragon film, preserving its black levels."""
import argparse
from pathlib import Path

import cv2
import numpy as np

WIDTH, HEIGHT = 1920, 1080
COUNT = 120
SMALL = (768, 432)


def smooth(value):
    v = np.clip(value, 0, 1)
    return v * v * (3 - 2 * v)


def add_echo(scene, frames, t, upper):
    # Each echo follows a different arc and is at another point in the turn.
    src_t = t * (0.85 if upper else 0.72) + (0.13 if upper else 0.08)
    opacity = (0.65 if upper else 0.48) * smooth((t - 0.035) / 0.18) * (1 - smooth((t - 0.58) / 0.23))
    if opacity <= 0:
        return
    img = frames[min(len(frames) - 1, round(src_t * (len(frames) - 1)))]
    progress = smooth((t - 0.13) / 0.60)
    x = WIDTH * ((0.49 if upper else 0.36) + (0.36 if upper else 0.41) * progress)
    y = HEIGHT * ((0.29 if upper else 0.82) + (-0.13 if upper else 0.03) * progress)
    scale = (0.74 if upper else 0.89) + 0.35 * progress
    mat = cv2.getRotationMatrix2D((SMALL[0] / 2, SMALL[1] / 2), (12 if upper else -10), scale)
    mat[:, 2] += (x - SMALL[0] / 2, y - SMALL[1] / 2)
    echo = cv2.warpAffine(img, mat, (WIDTH, HEIGHT))
    # Optical screen blend keeps the main dragon's lit scales intact.
    echo = cv2.convertScaleAbs(echo, alpha=opacity)
    scene[:] = 255 - cv2.multiply(255 - scene, 255 - echo, scale=1 / 255)


def build(source, target):
    cap = cv2.VideoCapture(str(source))
    if not cap.isOpened():
        raise ValueError(source)
    small_frames = []
    ys, xs = np.indices((SMALL[1], SMALL[0]))
    edge = np.minimum(np.minimum(xs, SMALL[0] - 1 - xs) / 65, np.minimum(ys, SMALL[1] - 1 - ys) / 47)
    taper = smooth(edge)[:, :, None]
    while True:
        ok, img = cap.read()
        if not ok:
            break
        small = cv2.resize(img, SMALL, interpolation=cv2.INTER_AREA)
        small_frames.append(np.uint8(cv2.GaussianBlur(small, (0, 0), 0.85) * taper))
    cap.set(cv2.CAP_PROP_POS_FRAMES, 0)
    indices = np.rint(np.linspace(0, len(small_frames) - 1, COUNT)).astype(int)
    sheet = np.empty((HEIGHT * 2, WIDTH * 2, 3), np.uint8)
    target.mkdir(exist_ok=True, parents=True)
    source_index = -1
    for i, idx in enumerate(indices):
        while source_index < idx:
            ok, frame = cap.read()
            if not ok:
                raise ValueError(f'Missing source frame {idx}')
            source_index += 1
        scene = frame.copy()
        add_echo(scene, small_frames, i / (COUNT - 1), True)
        add_echo(scene, small_frames, i / (COUNT - 1), False)
        x, y = i % 2 * WIDTH, i % 4 // 2 * HEIGHT
        sheet[y:y + HEIGHT, x:x + WIDTH] = scene
        if i % 4 == 3:
            name = target / f'{i // 4:02}.webp'
            if not cv2.imwrite(str(name), sheet, [cv2.IMWRITE_WEBP_QUALITY, 90]):
                raise OSError(name)
    cap.release()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('source', type=Path)
    parser.add_argument('target', type=Path)
    args = parser.parse_args()
    build(args.source, args.target)

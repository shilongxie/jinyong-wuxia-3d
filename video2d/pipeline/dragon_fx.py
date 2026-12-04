"""Convert the black-background Seedance dragon clip to a mobile-sized RGBA atlas."""
import argparse
from pathlib import Path

import cv2
import numpy as np
from PIL import Image


def extract_rgba(bgr, size):
    rgb = cv2.cvtColor(cv2.resize(bgr, size, interpolation=cv2.INTER_AREA), cv2.COLOR_BGR2RGB)
    peak = np.max(rgb, axis=2).astype(np.float32) / 255
    opacity = np.clip((peak - 0.018) / 0.86, 0, 1) ** 0.74
    # Infer soft coverage inside the lit scales to retain their shaded side.
    interior = cv2.GaussianBlur(np.uint8(peak > 0.20) * 255, (0, 0), 2) / 255
    opacity = np.maximum(opacity, 0.82 * interior)
    straight_rgb = np.uint8(np.clip(rgb / np.maximum(opacity[:, :, None], 1 / 255), 0, 255))
    # Dissolve the edges where the source camera passes close to the dragon.
    ys, xs = np.indices(peak.shape)
    edge_x = np.minimum(xs, size[0] - 1 - xs) / (size[0] * 0.095)
    edge_y = np.minimum(ys, size[1] - 1 - ys) / (size[1] * 0.13)
    edge = np.clip(np.minimum(edge_x, edge_y), 0, 1)
    alpha = np.uint8(np.round(opacity * edge * edge * (3 - 2 * edge) * 255))
    return Image.fromarray(np.dstack((straight_rgb, alpha)))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    parser.add_argument("target", type=Path)
    parser.add_argument("--start", type=float, default=0.0)
    parser.add_argument("--end", type=float)
    args = parser.parse_args()
    width, height, frames, columns = 512, 288, 42, 7
    cap = cv2.VideoCapture(str(args.source))
    if not cap.isOpened():
        raise SystemExit("Could not decode dragon video")
    fps = cap.get(cv2.CAP_PROP_FPS)
    last = int(cap.get(cv2.CAP_PROP_FRAME_COUNT)) - 1
    first = round(args.start * fps)
    if args.end is not None:
        last = min(last, round(args.end * fps))
    if not 0 <= first < last:
        raise SystemExit("Invalid source time range")
    atlas = Image.new("RGBA", (width * columns, height * ((frames + columns - 1) // columns)))
    selected = np.rint(np.linspace(first, last, frames)).astype(int)
    cap.set(cv2.CAP_PROP_POS_FRAMES, first)
    for i in range(first, last + 1):
        ok, frame = cap.read()
        if not ok:
            raise SystemExit(f"Missing video frame {i}")
        for slot in np.flatnonzero(selected == i):
            atlas.paste(extract_rgba(frame, (width, height)), (int(slot % columns) * width, int(slot // columns) * height))
    cap.release()
    args.target.parent.mkdir(parents=True, exist_ok=True)
    atlas.save(args.target, quality=89, method=5)


if __name__ == "__main__":
    main()

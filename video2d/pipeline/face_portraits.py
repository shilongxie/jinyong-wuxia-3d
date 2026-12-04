"""Extract expression close-ups from the same generated frames as the body."""
import json
from pathlib import Path

import cv2
import numpy as np
from PIL import Image
from video_to_sprites import key_green

ROOT = Path(__file__).resolve().parent.parent
# Face centres marked on 192x108 review images (frame, x, y).
TRACKS = {
    ('qiaofeng','jump'): [(0,96,27),(1,100,42),(2,104,42),(3,101,31),(4,98,10),(7,99,10),(10,99,12),(12,98,15),(13,99,12),(16,99,15),(18,99,16),(20,99,20),(22,100,24),(23,101,32),(24,102,45),(26,104,46),(27,102,39),(28,100,31),(29,96,25)],
    ('qiaofeng','hit'): [(0,96,28),(1,91,29),(2,89,29),(3,88,29),(4,85,29),(6,82,28),(8,84,29),(10,86,28),(11,88,28),(12,91,28),(14,93,27),(17,96,26)],
    ('duanyu','jump'): [(0,97,28),(1,102,32),(2,106,36),(3,107,40),(4,105,31),(5,106,23),(6,106,18),(8,106,14),(10,106,13),(13,107,15),(16,107,16),(19,108,21),(22,108,23),(23,110,32),(24,108,37),(25,107,38),(26,107,37),(27,106,35),(28,100,29),(29,97,26)],
    ('duanyu','hit'): [(0,97,28),(1,83,28),(2,83,28),(3,77,32),(4,76,32),(5,76,32),(7,76,32),(9,77,32),(10,81,32),(11,84,31),(12,88,31),(13,89,30),(14,91,30),(15,94,29),(17,97,27)]
}

for (char, move), marks in TRACKS.items():
    cap = cv2.VideoCapture(str(ROOT / f'videos/{char}/{move}.mp4'))
    meta = json.loads((ROOT / f'game/data/sprites/{char}/{move}.json').read_text())
    frames = meta['sourceFrames30']
    coords = np.array(marks).T
    tile, cols = 128, 8
    atlas = Image.new('RGBA', (cols * tile, ((len(frames) + cols - 1) // cols) * tile))
    for i, source in enumerate(frames):
        cap.set(cv2.CAP_PROP_POS_MSEC, 1000 * source / 30)
        success, frame = cap.read()
        if not success:
            cap.set(cv2.CAP_PROP_POS_FRAMES, cap.get(cv2.CAP_PROP_FRAME_COUNT) - 1)
            success, frame = cap.read()
        if not success:
            raise RuntimeError(f'Cannot read frame {source}')
        x = round(np.interp(i, coords[0], coords[1]) * frame.shape[1] / 192)
        y = round(np.interp(i, coords[0], coords[2]) * frame.shape[0] / 108)
        half = 84
        y = max(half, min(frame.shape[0] - half, y))
        crop = frame[y-half:y+half, x-half:x+half]
        rgba = cv2.cvtColor(key_green(crop),cv2.COLOR_BGRA2RGBA)
        avatar = Image.fromarray(rgba).resize((tile,tile), Image.Resampling.LANCZOS)
        atlas.paste(avatar, (i % cols * tile,i // cols * tile))
    cap.release()
    dest = ROOT / 'game/data/faces'
    dest.mkdir(parents=True,exist_ok=True)
    atlas.save(dest / f'{char}-{move}.webp', quality=94,method=4)

#!/usr/bin/env python3
"""把 AI 生成的绿幕动作视频，转成游戏用的透明精灵图集（webp）+ 帧数据（json）。

流程：抽帧 → 绿幕抠像（去绿边）→ 找出真正在动的片段 → 找命中帧 → 按 moves.json 的节奏重新调速
      → 统一裁切并以脚底为锚点 → 打包图集 → 生成审片用的缩略总览图

用法：
  python3 pipeline/video_to_sprites.py --char qiaofeng            # 处理该角色 videos/ 下全部视频
  python3 pipeline/video_to_sprites.py --char qiaofeng --only light1
输出：game/data/sprites/<角色>/<动作>.webp + .json，review/<角色>/<动作>.png（审片用）
依赖：ffmpeg、opencv-python、numpy、pillow
"""
import argparse, json, math, pathlib, shutil, subprocess, tempfile
import cv2
import numpy as np
from PIL import Image
try:
    from .mobile_atlases import build as build_mobile_atlas
except ImportError:
    from mobile_atlases import build as build_mobile_atlas

ROOT = pathlib.Path(__file__).resolve().parent.parent
MOVES = json.loads((ROOT / 'pipeline/moves.json').read_text(encoding='utf-8'))
OUT_FPS = 30          # 游戏里动画的帧率
CHAR_H = 520          # 站姿时角色的像素高度（所有动作统一）
MAX_ATLAS_W = 4096


def extract_frames(video, tmp, flight=False):
    filters = 'fps=30,scale=min(1440\\,iw):-2' if flight else 'fps=30'
    subprocess.run(['ffmpeg', '-v', 'error', '-i', str(video), '-vf', filters, str(tmp / '%04d.png')], check=True)
    return sorted(tmp.glob('*.png'))


def key_green(bgr):
    """绿幕抠像，返回 BGRA。"""
    hsv = cv2.cvtColor(bgr, cv2.COLOR_BGR2HSV)
    h, s, v = cv2.split(hsv)
    b, g, r = [c.astype(np.int16) for c in cv2.split(bgr)]
    green_dom = (g - np.maximum(r, b))
    bg = ((h >= 35) & (h <= 90) & (s >= 60) & (v >= 50)) | (green_dom > 60)
    alpha = np.where(bg, 0, 255).astype(np.uint8)
    # 去掉噪点，平滑边缘
    alpha = cv2.morphologyEx(alpha, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
    n, lab, stats, _ = cv2.connectedComponentsWithStats((alpha > 0).astype(np.uint8))
    if n > 1:  # 只保留大块（角色），删掉零碎杂点
        keep = np.zeros_like(alpha)
        big = max(stats[1:, cv2.CC_STAT_AREA])
        for i in range(1, n):
            if stats[i, cv2.CC_STAT_AREA] > big * 0.02: keep[lab == i] = 255
        alpha = keep
    alpha = cv2.GaussianBlur(alpha, (3, 3), 0)
    # 去绿边：绿色通道不允许超过红蓝的较大者
    g2 = np.minimum(g, np.maximum(r, b) + 8).astype(np.uint8)
    out = cv2.merge([b.astype(np.uint8), g2, r.astype(np.uint8), alpha])
    return out


def green_ratio(bgr):
    b = np.concatenate([bgr[:8].reshape(-1, 3), bgr[-8:].reshape(-1, 3), bgr[:, :8].reshape(-1, 3), bgr[:, -8:].reshape(-1, 3)])
    g = b[:, 1].astype(int) - np.maximum(b[:, 0], b[:, 2]).astype(int)
    return float((g > 40).mean())


def bbox(a):
    ys, xs = np.where(a[:, :, 3] > 40)
    if len(xs) == 0: return None
    return xs.min(), ys.min(), xs.max(), ys.max()


def find_active(frames, loop):
    m0 = frames[0][:, :, 3] > 40
    diffs = []
    for f in frames:
        m = f[:, :, 3] > 40
        inter = (m & m0).sum(); uni = (m | m0).sum() or 1
        diffs.append(1 - inter / uni)
    diffs = np.array(diffs)
    if loop:
        # 找到 0.7 秒之后最接近第 0 帧的那一帧，作为循环终点
        start = int(0.7 * 30)
        if len(diffs) <= start + 2: return 0, len(frames) - 1, diffs
        end = start + int(np.argmin(diffs[start:min(len(diffs), 4 * 30)]))
        return 0, max(end - 1, 1), diffs
    act = np.where(diffs > 0.05)[0]
    if len(act) == 0: return 0, len(frames) - 1, diffs
    return max(0, act[0] - 2), min(len(frames) - 1, act[-1] + 3), diffs


def find_impact(frames, a, b, mode):
    if mode == 'none': return None
    best, val = a, None
    for i in range(a, b + 1):
        bb = bbox(frames[i])
        if not bb: continue
        x0, y0, x1, y1 = bb
        score = {'reach_right': x1, 'reach_up': -y0, 'lowest': y0}[mode]
        if val is None or score > val: best, val = i, score
    return best


def resample(idx_from, idx_to, n):
    if n <= 1: return [idx_to]
    return [round(idx_from + (idx_to - idx_from) * k / (n - 1)) for k in range(n)]


def resample_motion(frames, start, end, count):
    """按轮廓的实际移动量选取原片帧，源视频里的静止段不占用出拳和收拳帧。"""
    distances = [0.0]
    previous = None
    for i in range(start, end + 1):
        mask = cv2.resize(frames[i][:, :, 3], (240, 135), interpolation=cv2.INTER_AREA)
        if previous is not None:
            change = cv2.absdiff(previous, mask)
            distances.append(distances[-1] + float(change[change > 18].sum()))
        previous = mask
    if distances[-1] == 0:
        return resample(start, end, count)
    distance = np.array(distances)
    targets = np.linspace(0, distances[-1], count)
    return [start] + [start + int(np.argmin(abs(distance - t))) for t in targets[1:-1]] + [end]


def build(char, clip):
    vid = ROOT / f'videos/{char}/{clip["id"]}.mp4'
    if not vid.exists(): print('  跳过（没有视频）', vid); return
    with tempfile.TemporaryDirectory() as t:
        paths = extract_frames(vid, pathlib.Path(t), flight='reference' in clip)
        first = cv2.imread(str(paths[0]))
        if green_ratio(first) < 0.6:
            print(f'警告：{vid.name} 首帧背景不是纯绿')
        frames = [key_green(cv2.imread(str(p))) for p in paths]
    a, b, diffs = find_active(frames, clip.get('loop'))
    if 'source_window' in clip:
        start_s, end_s = clip['source_window']
        a, b = max(0, round(start_s * 30)), min(len(frames)-1, round(end_s * 30))
        if b <= a:
            raise ValueError(f'原片不含标注的动作区间 {vid}')

    # 重新调速：起手段压到 pre_ms，命中后压到 post_ms，命中帧额外停留 hold 帧
    imp = None if clip.get('loop') else find_impact(frames, a, b, clip.get('impact', 'none'))
    phases = None
    if clip['id'] == 'jump':
        foot = np.array([bbox(frame)[3] for frame in frames])
        airborne = foot[0] - foot
        peak = int(np.argmax(airborne[a:b + 1])) + a
        threshold = max(5, 0.04 * airborne[peak])
        above = np.flatnonzero(airborne[a:peak + 1] > threshold)
        below = np.flatnonzero(airborne[peak:b + 1] <= threshold)
        lift = max(a, a + int(above[0]) - 1) if len(above) else a
        land = peak + int(below[0]) if len(below) else b
        order = resample_motion(frames, a, lift, 5)
        order += resample_motion(frames, lift, peak, 10)[1:]
        order += resample_motion(frames, peak, land, 10)[1:]
        order += resample_motion(frames, land, b, 8)[1:]
        phases = [4, 13, 22]
        imp = None
    elif clip['id'] == 'hit':
        peak = a + int(np.argmax(diffs[a:b + 1]))
        order = resample_motion(frames, a, peak, 7) + resample_motion(frames, peak, b, 12)[1:]
        imp = None
    elif clip.get('loop') and clip.get('source_window'):
        # Retain the airborne hold. Ground preparation/recovery at either end of the film
        # must not replay in the middle of a long hover. Pick the closest matching contour.
        first_mask = frames[a][:, :, 3]
        candidates = range(a + (b - a) // 2, b + 1)
        end = min(candidates, key=lambda i: cv2.norm(first_mask, frames[i][:, :, 3], cv2.NORM_L1))
        n = max(4, round(clip['target_ms'] / 1000 * OUT_FPS))
        order = resample(a, end, n + 1)[:-1]
    elif clip.get('loop'):
        n = max(4, round(clip['target_ms'] / 1000 * OUT_FPS))
        order = resample(a, b, n)
    elif imp is None:
        n = max(3, round(clip['target_ms'] / 1000 * OUT_FPS))
        order = resample_motion(frames, a, b, n) if clip.get('source_window') else resample(a, b, n)
    else:
        n1 = max(2, round(clip.get('pre_ms', 150) / 1000 * OUT_FPS))
        n2 = max(2, round(clip.get('post_ms', 250) / 1000 * OUT_FPS))
        order = resample_motion(frames, a, imp, n1) + [imp] * clip.get('hold', 0) + resample_motion(frames, imp, b, n2)[1:]
    impact_out = None if imp is None else order.index(imp)
    sel = [frames[i] for i in order]

    # 以第 0 帧（站姿）的身高统一缩放；脚底中心为锚点
    bb0 = bbox(frames[0]); scale = CHAR_H / max(1, (bb0[3] - bb0[1]))
    a0 = frames[0][:, :, 3] > 40
    foot_y = bb0[3]
    rows = np.where(a0[max(0, foot_y - 12):foot_y + 1].any(axis=0))[0]
    foot_x = int(rows.mean()) if len(rows) else (bb0[0] + bb0[2]) // 2
    if clip.get('lock_ground') or clip['id'] in ('jump', 'hit'):
        # 横版场景共用一条地线。保留迈步时两只脚的相对高度。
        for i, frame in enumerate(sel):
            bounds = bbox(frame)
            if bounds and bounds[3] != foot_y:
                offset = int(foot_y - bounds[3])
                transform = np.float32([[1, 0, 0], [0, 1, offset]])
                sel[i] = cv2.warpAffine(frame, transform, (frame.shape[1], frame.shape[0]),
                                        flags=cv2.INTER_NEAREST)
    ub = [bbox(f) for f in sel]; ub = [u for u in ub if u]
    x0 = min(u[0] for u in ub) - 6; y0 = min(u[1] for u in ub) - 6
    x1 = max(u[2] for u in ub) + 6; y1 = max(u[3] for u in ub) + 6
    H0, W0 = sel[0].shape[:2]
    x0, y0, x1, y1 = max(0, x0), max(0, y0), min(W0 - 1, x1), min(H0 - 1, y1)
    fw = math.ceil((x1 - x0) * scale); fh = math.ceil((y1 - y0) * scale)
    ims = []
    for f in sel:
        crop = f[y0:y1, x0:x1]
        rgba = cv2.cvtColor(crop, cv2.COLOR_BGRA2RGBA)
        ims.append(Image.fromarray(rgba).resize((fw, fh), Image.LANCZOS))
    cols = max(1, min(len(ims), MAX_ATLAS_W // fw))
    rows_n = math.ceil(len(ims) / cols)
    atlas = Image.new('RGBA', (cols * fw, rows_n * fh), (0, 0, 0, 0))
    for i, im in enumerate(ims): atlas.paste(im, ((i % cols) * fw, (i // cols) * fh))
    outdir = ROOT / f'game/data/sprites/{char}'; outdir.mkdir(parents=True, exist_ok=True)
    atlas.save(outdir / f'{clip["id"]}.webp', 'WEBP', quality=88, method=6)
    meta = {
        'id': clip['id'], 'fps': OUT_FPS, 'frames': len(ims), 'cols': cols, 'fw': fw, 'fh': fh,
        'anchor': [round((foot_x - x0) * scale), round((foot_y - y0) * scale)],
        'charH': CHAR_H, 'loop': bool(clip.get('loop')), 'impact': impact_out,
    }
    if clip['id'] in ('jump', 'hit'):
        meta['sourceFrames30'] = [int(i) for i in order]
    if phases:
        meta['phases'] = phases
    (outdir / f'{clip["id"]}.json').write_text(json.dumps(meta), encoding='utf-8')
    build_mobile_atlas(outdir, clip['id'])

    # 审片总览图：每帧缩略 + 命中帧红框
    rv = ROOT / f'review/{char}'; rv.mkdir(parents=True, exist_ok=True)
    th = 160; tw = max(1, round(fw * th / fh)); c2 = min(len(ims), 12)
    sheet = Image.new('RGB', (c2 * tw, math.ceil(len(ims) / c2) * th), (60, 60, 70))
    for i, im in enumerate(ims):
        s = im.resize((tw, th)); bgc = Image.new('RGB', s.size, (200, 60, 60) if i == impact_out else (90, 90, 100))
        bgc.paste(s, (0, 0), s); sheet.paste(bgc, ((i % c2) * tw, (i // c2) * th))
    sheet.save(rv / f'{clip["id"]}.png')
    print(f'  {char}/{clip["id"]}: {len(ims)} 帧, 命中帧 {impact_out}, 单帧 {fw}x{fh}')


def main():
    ap = argparse.ArgumentParser(); ap.add_argument('--char', default='all'); ap.add_argument('--only', default='')
    a = ap.parse_args()
    if not shutil.which('ffmpeg'): raise SystemExit('需要先安装 ffmpeg（brew install ffmpeg）')
    chars = list(MOVES['characters']) if a.char == 'all' else [a.char]
    only = set(filter(None, a.only.split(',')))
    for c in chars:
        clips = MOVES['characters'][c]['clips']
        for clip in clips:
            if only and clip['id'] not in only: continue
            build(c, clip)
        idx = [p.stem for p in (ROOT / f'game/data/sprites/{c}').glob('*.json')] if (ROOT / f'game/data/sprites/{c}').exists() else []
        if idx: (ROOT / f'game/data/sprites/{c}/index.json').write_text(json.dumps(sorted(i for i in idx if i != 'index')), encoding='utf-8')


if __name__ == '__main__':
    main()

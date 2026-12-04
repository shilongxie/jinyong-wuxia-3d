#!/usr/bin/env python3
"""用即梦/豆包 Seedance 图生视频 API，按 moves.json 批量生成动作视频（首尾使用同一参考图）。

用法：
  export ARK_API_KEY=你的火山方舟密钥
  export SEEDANCE_MODEL=控制台里能用的最新 Seedance 模型 ID（支持首尾帧的）
  python3 pipeline/gen_videos.py --char qiaofeng --only idle,light1,heavy     # 先试 3 个
  python3 pipeline/gen_videos.py --char qiaofeng --only fly_up,hover,air_dash --dry-run
  python3 pipeline/gen_videos.py --manual                                     # 不调 API，只输出提示词给人手动去即梦网页生成

规则：已存在的视频会跳过；--dry-run 只打印要生成多少条，不花钱。
注意：API 字段请先对照火山方舟官方文档核对（模型 ID、首尾帧 role 字段、duration/ratio 写法可能随版本变化）。
"""
import argparse, base64, json, os, sys, time, pathlib, subprocess, urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
MOVES = json.loads((ROOT / 'pipeline/moves.json').read_text(encoding='utf-8'))
API = os.environ.get('ARK_BASE', 'https://ark.cn-beijing.volces.com/api/v3') + '/contents/generations/tasks'


def prompt_for(clip):
    if clip.get('prompt'):
        return clip['prompt']
    p = MOVES['style_prompt'] + ' 动作：' + clip['action'] + ' '
    if clip.get('reference') == 'hover':
        return p + ' 保持悬空，动作结束时回到参考图的姿态，停在原位。'
    p += MOVES['loop_suffix'] if clip.get('loop') else MOVES['action_suffix']
    return p


def reference_for(char, clip):
    if clip.get('reference') == 'hover':
        return ROOT / f'videos/{char}/hover_first.png'
    return ROOT / f'ref/{char}_idle.png'


def ensure_reference(char, clip):
    ref = reference_for(char, clip)
    if clip.get('reference') == 'hover':
        source = ref.with_name('hover.mp4')
        if not source.is_file():
            sys.exit(f'先完成并保存 {source}，再生成 {clip["id"]}')
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', str(source),
                        '-frames:v', '1', str(ref)], check=True)
    if not ref.is_file():
        sys.exit(f'缺少参考图 {ref}')
    return ref


def data_uri(path):
    mime = 'image/png' if path.suffix.lower() == '.png' else 'image/jpeg'
    return f'data:{mime};base64,' + base64.b64encode(path.read_bytes()).decode()


def req(method, url, body=None):
    r = urllib.request.Request(url, method=method, data=json.dumps(body).encode() if body else None,
                               headers={'Content-Type': 'application/json',
                                        'Authorization': 'Bearer ' + os.environ['ARK_API_KEY']})
    with urllib.request.urlopen(r, timeout=120) as resp:
        return json.loads(resp.read())


def generate(char, clip, ref, out):
    img = data_uri(ref)
    body = {
        'model': os.environ.get('SEEDANCE_MODEL') or 'doubao-seedance-2-0-260128',
        'content': [
            {'type': 'text', 'text': prompt_for(clip)},
            {'type': 'image_url', 'image_url': {'url': img}, 'role': 'first_frame'},
            {'type': 'image_url', 'image_url': {'url': img}, 'role': 'last_frame'},
        ],
        'ratio': 'adaptive', 'duration': 5, 'watermark': False,
        'resolution': os.environ.get('SEEDANCE_RES', '1080p'),
    }
    task = req('POST', API, body)
    tid = task['id']
    print(f'  [{char}/{clip["id"]}] 任务 {tid} 已提交')
    while True:
        time.sleep(10)
        st = req('GET', f'{API}/{tid}')
        s = st.get('status')
        if s == 'succeeded':
            url = st['content']['video_url']
            partial = out.with_suffix('.mp4.part')
            urllib.request.urlretrieve(url, partial)
            partial.replace(out)
            print(f'  [{char}/{clip["id"]}] 完成 -> {out}')
            return True
        if s in ('failed', 'cancelled', 'expired'):
            print(f'  [{char}/{clip["id"]}] 失败: {json.dumps(st, ensure_ascii=False)[:400]}')
            return False


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--char', default='all')
    ap.add_argument('--only', default='')
    ap.add_argument('--dry-run', action='store_true')
    ap.add_argument('--manual', action='store_true')
    a = ap.parse_args()
    chars = list(MOVES['characters']) if a.char == 'all' else [a.char]
    only = set(filter(None, a.only.split(',')))

    if a.manual:
        lines = ['# 手动在即梦网页生成：每条都用“首尾帧”模式，首帧和尾帧都上传每条列出的同一张参考图，时长5秒，16:9，生成后按文件名保存到 videos/<角色>/\n']
        for c in chars:
            for clip in MOVES['characters'][c]['clips']:
                if only and clip['id'] not in only: continue
                lines += [f'## videos/{c}/{clip["id"]}.mp4', '', f'首尾帧：{reference_for(c, clip).relative_to(ROOT)}', prompt_for(clip), '']
        out = ROOT / 'videos/手动生成提示词.md'; out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text('\n'.join(lines), encoding='utf-8'); print('已写出', out); return

    todo = []
    for c in chars:
        for clip in MOVES['characters'][c]['clips']:
            if only and clip['id'] not in only: continue
            out = ROOT / f'videos/{c}/{clip["id"]}.mp4'
            if out.exists(): continue
            todo.append((c, clip, out))
    print(f'需要生成 {len(todo)} 条视频')
    if a.dry_run or not todo: return
    if not only:
        sys.exit('请用 --only 指定本次确认生成的动作。')
    if not os.environ.get('ARK_API_KEY'):
        sys.exit('当前环境未配置 ARK_API_KEY；可使用 --manual 导出即梦首尾帧提示词。')
    for c, clip, out in todo:
        ref = ensure_reference(c, clip)
        out.parent.mkdir(parents=True, exist_ok=True)
        if not generate(c, clip, ref, out):
            sys.exit(f'{c}/{clip["id"]} 生成失败。')



if __name__ == '__main__':
    main()

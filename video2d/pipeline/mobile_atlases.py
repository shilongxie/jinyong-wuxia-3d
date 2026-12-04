"""Build sharper, tightly packed mobile atlases from the accepted gameplay frames."""
import argparse
import json
import hashlib
import io
import os
import tempfile
from pathlib import Path
from PIL import Image


def target_height(clip):
    if clip in {'idle', 'hover', 'air_dash', 'fly_up', 'kanglong', 'ult'}:
        return 432
    return 352 if clip == 'hit' else 400


def pack(items):
    """Try shelf widths and keep the smallest decoded rectangle."""
    order = sorted(range(len(items)), key=lambda i: -items[i][0].height)
    min_width = max(image.width + 4 for image, _, _ in items)
    best = None
    for width in range((min_width + 63) // 64 * 64, 3073, 64):
        shelves, cells = [], [None] * len(items)
        for i in order:
            img = items[i][0]
            w, h = img.width + 4, img.height + 4
            eligible = [r for r in shelves if r[0]+w <= width]
            if eligible:
                row = min(eligible, key=lambda r: width-r[0]-w)
            else:
                row = [0, shelves[-1][1]+shelves[-1][2] if shelves else 0, h]
                shelves.append(row)
            cells[i] = (row[0]+2,row[1]+2)
            row[0] += w
        used_width = max(r[0] for r in shelves)
        height = shelves[-1][1]+shelves[-1][2]
        if height <= 4096 and (best is None or used_width*height < best[0]*best[1]):
            best = (used_width,height,cells)
    if best is None:
        raise ValueError('Clip exceeds supported texture dimensions')
    return best


def write_atomic(path, data):
    with tempfile.NamedTemporaryFile(dir=path.parent, delete=False) as file:
        try:
            file.write(data)
            file.close()
            os.chmod(file.name, 0o644)
            os.replace(file.name, path)
        finally:
            Path(file.name).unlink(missing_ok=True)


def store(folder, name, meta, layout, encoded):
    # The gameplay metadata and its exact image form one pair. A browser that
    # retains old metadata asks for the corresponding old atlas by its hash.
    signature = hashlib.sha256(encoded).hexdigest()[:16]
    filename = name + '-' + signature + '.webp'
    directory = folder / 'phone'
    directory.mkdir(exist_ok=True)
    target = directory / filename
    if not target.exists():
        write_atomic(target, encoded)
    layout['image'] = filename
    layout['source'] = hashlib.sha256((folder/(name+'.webp')).read_bytes()).hexdigest()[:16]
    meta['phoneAtlas'] = layout
    write_atomic(folder/(name+'.json'), (json.dumps(meta, separators=(',',':'))+'\n').encode())


def build(folder, name):
    meta = json.loads((folder / (name+'.json')).read_text())
    atlas = Image.open(folder / (name+'.webp')).convert('RGBA')
    ratio = min(1, target_height(name)/meta['charH'])
    fw, fh = round(meta['fw']*ratio), round(meta['fh']*ratio)
    tiles = []
    for i in range(meta['frames']):
        x = i % meta['cols'] * meta['fw']
        y = i // meta['cols'] * meta['fh']
        frame = atlas.crop((x,y,x+meta['fw'],y+meta['fh']))
        if frame.size != (fw,fh):
            frame = frame.resize((fw,fh), Image.Resampling.LANCZOS)
        box = frame.getchannel('A').getbbox() or (0,0,1,1)
        tiles.append((frame.crop(box),box[0],box[1]))
    width,height,points = pack(tiles)
    compact = Image.new('RGBA',(width,height))
    cells = []
    for (tile,dx,dy),(x,y) in zip(tiles,points):
        compact.paste(tile,(x,y))
        cells.append([x,y,tile.width,tile.height,dx,dy])
    output = io.BytesIO()
    compact.save(output, format='WEBP', quality=90, method=4)
    store(folder, name, meta, {'fw':fw,'fh':fh,'cells':cells}, output.getvalue())


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--char',choices=['qiaofeng','duanyu','all'],default='all')
    args = parser.parse_args()
    base = Path(__file__).resolve().parents[1]/'game/data/sprites'
    for char in (['qiaofeng','duanyu'] if args.char=='all' else [args.char]):
        folder = base/char
        clips = json.loads((folder/'index.json').read_text())
        for name in clips:
            build(folder, name)


if __name__ == '__main__':
    main()

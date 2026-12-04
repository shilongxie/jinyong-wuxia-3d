"""Bake transparent, muzzle-registered game sprites from the palm dragon film."""
import argparse
import json
from pathlib import Path

import cv2
import numpy as np

WIDTH, HEIGHT = 640, 320
NOSE = (600, 154)
# Snout and nape traced in a 320 x 180 proxy of the original. Interpolation
# preserves the original head turn while keeping the nose on the gameplay path.
TRACK = np.array([
    [50, 103, 132, 37, 91], [52, 122, 128, 37, 91],
    [54, 141, 119, 38, 88], [56, 159, 111, 38, 88],
    [58, 176, 101, 38, 87], [60, 191, 94, 38, 86],
    [62, 207, 88, 38, 84], [64, 223, 82, 38, 81]
])
Y, X = np.mgrid[:HEIGHT, :WIDTH].astype(np.float32)


def smooth(x):
    v = np.clip(x, 0, 1)
    return v * v * (3 - 2 * v)


def body_plate(nape_x, nape_y, age, hide):
    # A spine with two travelling bends. Gold filaments follow its changing
    # cross-section and narrow continuously all the way to the tail tip.
    u = np.clip((X - 8) / (nape_x + 14 - 8), 0, 1)
    phase = age * .145
    envelope = np.maximum(0,np.sin(np.pi * u)) ** .85
    spine = nape_y + (1-u)*17 + envelope * (
        43*np.sin(u*2.75*np.pi - phase) + 12*np.sin(u*4.3*np.pi - phase*.52))
    radius = 1 + 20*u**.81 + 12*u**4 + 5*np.sin(np.pi*u)
    v = (Y-spine)/radius
    core = np.maximum(0, 1-v*v)**.64
    density = np.maximum(0, 1-np.abs(v)*.78)
    edge = np.exp(-((np.abs(v)-.85)/.095)**2)
    strands = np.zeros_like(u)
    for k in range(12):
        lane = -.82+1.64*k/11 + .13*np.sin(u*(15+k*.35)-phase*.65+k*1.78)
        strands += np.exp(-((v-lane)/(.028+.012*(k%3)))**2) * (.40+.44*np.cos(u*13-phase+k)**2)
    # Sample the original moving gilded neck for the scale texture.
    tx = (np.mod(u*4.5 - age*.006, 1)*126).astype(np.float32)
    ty = np.clip((v*.45+.5)*94,0,94).astype(np.float32)
    tex = cv2.remap(hide,tx,ty,cv2.INTER_LINEAR).astype(np.float32)/255
    sheen = .36*edge + .33*np.minimum(strands, 1.8) + .26*np.exp(-((v+.43)/.33)**2)
    bgr = (np.array([.045,.17,.40],np.float32) + tex*.47) * (.64+.42*core[:,:,None])
    # Staggered, overlapping scale edges bend with the same spine as the silk.
    rows = (v+1)*3.3
    row = np.floor(rows)
    tile = (u*44 + .5*(row%2) - .18*np.sin(phase+u*8)) % 1
    crescent = np.exp(-((rows-row - (.16+.60*(2*tile-1)**2))/.12)**2)*core
    bgr *= (1-.23*crescent)[:,:,None]
    sheen += .25*crescent*(.6+.4*np.cos(u*16+v*4))
    bgr += sheen[:,:,None]*np.array([.58,.83,.93],np.float32)
    alpha = (core*.80+.23*density + .14*edge) * smooth(u/.13) * (X>=8) * (X<nape_x+14)
    alpha *= smooth((nape_x+14-X)/24)
    # Fine wisps carry the motion beyond the bright central spine.
    for k in range(4):
        side = (-1)**k
        wisp = spine + side*radius*(1.05+.21*k+.46*np.sin(u*11-phase+k))
        glow = np.exp(-((Y-wisp)/(1.05+.55*u))**2)*envelope
        bgr += glow[:,:,None]*np.array([.21,.39,.56],np.float32)
        alpha += glow*.58
    # Swept dorsal fins silhouette the winding back, with a warm thin outer rim.
    tooth = (u*20 + .24*np.sin(phase+u*8))%1
    fin_h = (4+17*u)*np.maximum(0,1-np.abs(tooth-.18)/.55)**1.55
    dorsal = spine-radius*.86 - fin_h
    fin = smooth((Y-dorsal)/2)*smooth((spine-radius*.73-Y)/2)*smooth(u/.18)*smooth((1-u)/.08)
    rim = np.exp(-((Y-dorsal)/1.35)**2)
    fin_color = np.array([.16,.42,.67])+rim[:,:,None]*np.array([.40,.42,.31])
    bgr = bgr*(1-fin[:,:,None]) + fin_color*fin[:,:,None]
    alpha = np.maximum(alpha,.73*fin)
    return np.clip(bgr,0,1),np.clip(alpha,0,1)


def build(source, destination):
    cap = cv2.VideoCapture(str(source))
    if not cap.isOpened():
        raise OSError(source)
    destination.mkdir(parents=True,exist_ok=True)
    sheet = np.zeros((HEIGHT*3,WIDTH*4,4),np.uint8)
    rig = []
    for i in range(48):
        frame = round(50+14*smooth(i/34))
        cap.set(cv2.CAP_PROP_POS_FRAMES, int(frame))
        ok, bgr = cap.read()
        if not ok:
            raise ValueError(f'Missing frame {frame}')
        nx,ny,bx,by = (np.interp(frame, TRACK[:,0], col) for col in TRACK[:,1:].T)
        k = 1.13
        source_x = (X-NOSE[0])/k + nx
        source_y = (Y-NOSE[1])/k + ny
        sampled = cv2.remap(bgr,(source_x*(bgr.shape[1]/320)).astype(np.float32),(source_y*(bgr.shape[0]/180)).astype(np.float32),cv2.INTER_LINEAR)
        light = sampled.astype(np.float32)/255
        peak = light.max(axis=2)
        # A black video plate contains emitted light. Unpremultiply the halo
        # independently of dense scales so no dark fringe floats over the sunset.
        strong = np.uint8(peak>.33)
        _, labels, stats, _ = cv2.connectedComponentsWithStats(strong)
        core = np.uint8(labels == (1+np.argmax(stats[1:,cv2.CC_STAT_AREA])))
        contours, _ = cv2.findContours(core,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_SIMPLE)
        cv2.drawContours(core,contours,-1,1,cv2.FILLED)
        ink = cv2.GaussianBlur(core.astype(np.float32),(0,0),2.7)
        vicinity = cv2.GaussianBlur(cv2.dilate(core,np.ones((19,19),np.uint8)).astype(np.float32),(0,0),4)
        coverage = np.maximum(peak,ink*.90)
        head_a = coverage*smooth((peak-.017)/.065)*vicinity
        head_a *= smooth((180-source_y)/12)*smooth(source_y/7)*smooth((source_x-8)/16)
        head_rgb = np.clip(light/np.maximum(.005,coverage)[:,:,None],0,1)
        nape_x,nape_y = NOSE[0]+(bx-nx)*k,NOSE[1]+(by-ny)*k
        blend = np.exp(-((Y-nape_y)/38)**4)
        head_a *= 1-blend*(1-smooth((X-nape_x+18)/42))
        hide = cv2.resize(bgr[430:650,195:445],(128,96))
        body_rgb,body_a = body_plate(nape_x,nape_y,i,hide)
        alpha = head_a+body_a*(1-head_a)
        rgb = (head_rgb*head_a[:,:,None]+body_rgb*(body_a*(1-head_a))[:,:,None])/np.maximum(alpha,.001)[:,:,None]
        # The first curl unrolls out of the palm; no tail can appear behind it at ignition.
        reveal = smooth((X-(NOSE[0]-52-i*23))/54)
        alpha *= reveal
        # A tail root inside the emergence feather plus the start of the solid
        # head. The renderer can bend the tail to the moving wrist independently.
        root_x = int(max(11, NOSE[0]-52-i*23+12))
        weights = alpha[:,root_x]**2
        root_y = float(np.average(np.arange(HEIGHT),weights=weights)) if weights.sum()>1e-8 else float(nape_y)
        rig.append([root_x, round(root_y,1), round(nape_x+6,1)])
        rgba = np.uint8(np.clip(np.dstack([rgb,alpha])*255,0,255))
        col,row=i%4,i%12//4
        sheet[row*HEIGHT:(row+1)*HEIGHT,col*WIDTH:(col+1)*WIDTH]=rgba
        if i%12==11:
            path=destination/f'flight-{i//12}.webp'
            if not cv2.imwrite(str(path),sheet,[cv2.IMWRITE_WEBP_QUALITY,92]):
                raise OSError(path)
    cap.release()
    (destination/"rig.json").write_text(json.dumps(rig,separators=(",",":"))+"\n")


if __name__ == '__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('source',type=Path)
    parser.add_argument('destination',type=Path)
    args=parser.parse_args()
    build(args.source,args.destination)

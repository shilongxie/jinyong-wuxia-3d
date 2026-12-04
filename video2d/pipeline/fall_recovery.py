"""Build a registered knockdown and get-up from six transparent action drawings and the game's idle frame."""
import argparse
import json
from pathlib import Path

import cv2
import numpy as np

W, H, AX, AY = 400, 320, 197, 311
# Bun, eye, chin, near shoulder, near hand, far hand, belt, two knees and shoes.
# Correspondences are in original sheet coordinates; they preserve the face,
# the weight-bearing hand and the folded legs between drawings.
MARKS = {
    'duanyu': [
        [(240,48),(280,81),(272,102),(224,145),(215,282),(294,147),(272,202),(220,348),(197,462),(292,353),(310,462)],
        [(68,103),(129,112),(136,139),(126,189),(208,231),(248,136),(215,213),(329,268),(400,404),(376,230),(418,327)],
        [(541,279),(602,259),(619,279),(631,315),(778,254),(733,205),(739,319),(856,286),(945,370),(851,245),(954,296)],
        [(1066,399),(1122,365),(1143,375),(1167,395),(1330,424),(1287,349),(1274,367),(1386,355),(1477,419),(1389,290),(1473,402)],
        [(134,705),(199,743),(198,768),(137,834),(144,945),(335,783),(246,854),(364,893),(415,933),(338,801),(437,923)],
        [(802,654),(856,706),(854,732),(755,769),(688,941),(871,779),(789,814),(767,917),(668,936),(874,795),(901,939)],
        [(1266,541),(1316,576),(1314,605),(1218,656),(1245,736),(1371,653),(1286,708),(1200,838),(1184,943),(1355,843),(1374,941)],
    ],
    'qiaofeng': [
        [(241,48),(274,81),(271,103),(199,155),(263,163),(332,139),(256,220),(179,353),(142,464),(339,346),(353,464)],
        [(88,118),(146,131),(153,156),(144,190),(300,205),(308,126),(245,267),(275,340),(375,435),(369,254),(431,362)],
        [(543,230),(593,236),(606,261),(598,297),(735,289),(752,214),(714,334),(830,316),(937,393),(821,242),(941,298)],
        [(1044,405),(1104,382),(1129,398),(1144,427),(1296,456),(1250,389),(1254,402),(1383,390),(1419,451),(1364,326),(1462,442)],
        [(128,737),(181,761),(187,792),(122,862),(176,944),(336,810),(242,890),(345,917),(404,949),(340,831),(415,935)],
        [(785,657),(825,696),(818,732),(714,747),(619,947),(858,786),(747,819),(753,927),(672,943),(863,814),(878,944)],
        [(1235,540),(1273,573),(1274,601),(1184,642),(1254,669),(1335,630),(1264,723),(1167,861),(1138,949),(1345,855),(1363,951)],
    ],
}
KEYS = [0, 8, 17, 24, 32, 41, 48, 53]


def idle_key(folder):
    clip = 'idle' if (folder/'idle.webp').exists() else 'stance'
    meta = json.loads((folder/(clip+'.json')).read_text())
    first = cv2.imread(str(folder/(clip+'.webp')), -1)[:meta['fh'], :meta['fw']]
    ys, xs = np.where(first[:,:,3]>36)
    cropped = first[ys.min():ys.max()+1,xs.min():xs.max()+1]
    w = round(cropped.shape[1]*440/cropped.shape[0])
    image = np.zeros((512,512,4),np.uint8)
    image[38:478,256-w//2:256-w//2+w] = cv2.resize(cropped,(w,440),interpolation=cv2.INTER_AREA)
    return image


def registered(sheet, folder):
    images, markers = [], []
    for i, points in enumerate(MARKS[folder.name]):
        ox, oy = ((i-1)%3*512, (i-1)//3*512) if i else (0,0)
        im = sheet[oy:oy+512,ox:ox+512].copy() if i else idle_key(folder)
        # Drop very low-alpha generation noise without cutting actual hair or silk.
        im[:,:,3]=np.uint8(np.clip((im[:,:,3].astype(float)-7)*255/247,0,255))
        contours, lab, stats, _ = cv2.connectedComponentsWithStats(np.uint8(im[:,:,3]>20))
        mask = np.uint8(lab==1+np.argmax(stats[1:,cv2.CC_STAT_AREA]))
        im[:,:,3] *= cv2.dilate(mask,np.ones((7,7),np.uint8))
        im[im[:,:,3]==0,:3]=0
        points=np.array(points,np.float32)-[ox,oy]
        bottom=np.where(im[:,:,3]>42)[0].max()
        scale=.641
        offset=np.array([AX-points[6,0]*scale, AY-bottom*scale])
        matrix=np.float32([[scale,0,offset[0]],[0,scale,offset[1]]])
        im=cv2.warpAffine(im,matrix,(W,H),flags=cv2.INTER_AREA)
        images.append(im);markers.append(np.float32(points*scale+offset))
    return images+[images[0]], markers+[markers[0]]


def pose_map(dest, src):
    # Locally rigid 2D skinning, fitted around the moving joints on a coarse grid.
    gh,gw=H//3+1,W//3+1
    y,x=np.mgrid[:gh,:gw].astype(np.float32)
    grid=np.stack((x*(W-1)/(gw-1),y*(H-1)/(gh-1)),axis=-1)
    vec=dest-grid[:,:,None,:]
    w=1/(np.sum(vec*vec,axis=-1)+11)**1.32
    w/=w.sum(axis=-1,keepdims=True)
    a=np.einsum('ijk,kl->ijl',w,dest); b=np.einsum('ijk,kl->ijl',w,src)
    u=dest-a[:,:,None,:];v=src-b[:,:,None,:]
    den=np.maximum(.01,(w*np.sum(u*u,axis=-1)).sum(axis=-1))
    cos=(w*np.sum(u*v,axis=-1)).sum(axis=-1)/den
    sin=(w*(u[:,:,:,0]*v[:,:,:,1]-u[:,:,:,1]*v[:,:,:,0])).sum(axis=-1)/den
    gx,gy=(grid-a).transpose(2,0,1)
    projection=b+np.stack((cos*gx-sin*gy,sin*gx+cos*gy),axis=-1)
    return cv2.resize(projection,(W,H))


def tween(a,b,pa,pb,t):
    if t<=0:return a
    if t>=1:return b
    smooth=t*t*(3-2*t)
    pose=pa*(1-smooth)+pb*smooth
    ma,mb=pose_map(pose,pa),pose_map(pose,pb)
    a=cv2.remap(a,ma,None,cv2.INTER_LINEAR); b=cv2.remap(b,mb,None,cv2.INTER_LINEAR)
    # Refine correspondences along sleeve/robe edges after joint registration.
    # A signed-distance matte makes each in-between a single, opaque drawing.
    def gray(tile):
        alpha=tile[:,:,3].astype(np.float32)/255
        mono=cv2.cvtColor(tile[:,:,:3],cv2.COLOR_BGR2GRAY)
        return np.uint8(mono*alpha+145*(1-alpha))
    ga,gb=gray(a),gray(b)
    flow=cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM)
    flow.setFinestScale(0)
    ab=flow.calc(ga,gb,None);ba=flow.calc(gb,ga,None)
    yy,xx=np.indices((H,W),dtype=np.float32)
    grid=np.dstack((xx,yy))
    def advect(tile,field,amount):
        field=np.clip(field,-42,42)
        source=grid-amount*field
        for _ in range(2):
            source=grid-amount*cv2.remap(field,source,None,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
        return cv2.remap(tile,source,None,cv2.INTER_LINEAR)
    a=advect(a,ab,smooth);b=advect(b,ba,1-smooth)
    def sdf(tile):
        mask=np.uint8(tile[:,:,3]>94)
        return cv2.distanceTransform(mask,cv2.DIST_L2,3)-cv2.distanceTransform(1-mask,cv2.DIST_L2,3)
    da,db=sdf(a),sdf(b)
    silhouette=da*(1-smooth)+db*smooth
    alpha=np.clip(silhouette+.5,0,1)[:,:,None]
    # Ink coverage selects the nearer drawing where the two poses self-occlude.
    choose_b=(smooth**2)*np.clip(db+1,.001,4)
    choose_a=((1-smooth)**2)*np.clip(da+1,.001,4)
    mix=(choose_b/(choose_a+choose_b))[:,:,None]
    rgb=a[:,:,:3]*(1-mix)+b[:,:,:3]*mix
    im=np.uint8(np.clip(np.concatenate((rgb,alpha*255),axis=2),0,255))
    rows=np.where(im[:,:,3]>54)[0]
    if rows.size and rows.max()!=AY:
        im=cv2.warpAffine(im,np.float32([[1,0,0],[0,1,AY-rows.max()]]),(W,H))
    return im


def bake(folder, source):
    sheet=cv2.imread(str(source),-1)
    if sheet is None or sheet.shape!=(1024,1536,4):raise ValueError(source)
    images,markers=registered(sheet,folder)
    atlas=np.zeros((7*H,8*W,4),np.uint8)
    for i in range(KEYS[-1]+1):
        k=min(len(KEYS)-2,np.searchsorted(KEYS[1:],i,side='right'))
        t=(i-KEYS[k])/(KEYS[k+1]-KEYS[k])
        tile=tween(images[k],images[k+1],markers[k],markers[k+1],t)
        x=i%8*W;y=i//8*H;atlas[y:y+H,x:x+W]=tile
    if not cv2.imwrite(str(folder/'fall.webp'),atlas,[cv2.IMWRITE_WEBP_QUALITY,90]):raise OSError(folder)
    meta=dict(id='fall',fps=24,frames=54,cols=8,fw=W,fh=H,anchor=[AX,AY],charH=282,loop=False,impact=None,keys=KEYS)
    (folder/'fall.json').write_text(json.dumps(meta,separators=(',',':'))+'\n')
    index=folder/'index.json';clips=json.loads(index.read_text())
    if 'fall' not in clips:index.write_text(json.dumps(clips+['fall'],separators=(',',':'))+'\n')


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('sprites',type=Path);parser.add_argument('source',type=Path)
    args=parser.parse_args();bake(args.sprites,args.source)

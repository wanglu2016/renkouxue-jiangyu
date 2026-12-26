"""跨省流动：普查年鉴表 7-3 是图片，用等宽数字的模板匹配识别，再拿男加女、行合计、列合计核对。"""
from lu import *
os.chdir(RAW)
import numpy as np, cv2, json
im=255-cv2.imread('act/out/nbs-A0703.jpg',0).astype(np.float32)
H,W=im.shape
rows_txt="全国 北京 天津 河北 山西 内蒙古 辽宁 吉林 黑龙江 上海 江苏 浙江 安徽 福建 江西 山东 河南 湖北 湖南 广东 广西 海南 重庆 四川 贵州 云南 西藏 陕西 甘肃 青海 宁夏 新疆".split()
gap={'北京','辽宁','上海','河南','重庆','陕西'}
# 行基线：从左栏外的数字列找
sub=im[170:,75:160].max(1); ys=[];on=False
for y,v in enumerate(sub):
    if v>90 and not on: s=y;on=True
    if v<=90 and on: ys.append((s+170,y+170)); on=False
ys=[a for a in ys if 6<a[1]-a[0]<16]; print(len(ys),ys[:4],ys[-2:])
rows=[(a+b)//2 for a,b in ys][:32]
def cell(r,c):
    x1=72+88*(c+1); y=rows[r]; return im[y-7:y+7, x1-88+3:x1]
def digits(cl):
    col=cl.max(0); xs=np.where(col>110)[0]
    if len(xs)==0: return []
    right=xs[-1]+1; left=xs[0]; n=int(np.ceil((right-left)/7-0.05)); out=[]
    for i in range(n):
        b=right-7*(n-1-i); a=b-7; out.append(cl[:, max(a-1,0):b+1] if a>=1 else np.pad(cl[:,max(a-1,0):b+1],((0,0),(9-(b+1-max(a-1,0)),0))))
    return out
lab={(1,0):8418418,(1,1):4545480,(1,2):3872938,(2,0):3534816,(2,1):2022009,(3,0):3155272,(3,1):1764927,(9,0):10479652,(10,0):10308610,(11,0):16186454,(15,0):4129007,(15,1):2379476,(14,2):547479,(13,2):2041757,(12,2):678012}
T={}
for (r,c),v in lab.items():
    d=digits(cell(r,c)); s=str(v); assert len(d)==len(s),(r,c,len(d),s)
    for g,ch in zip(d,s): T.setdefault(ch,[]).append(g[:, :9])
T={k:np.mean([x for x in v if x.shape==(14,9)],0) for k,v in T.items()}; print(sorted(T))
def read(r,c):
    ds=digits(cell(r,c)); s=''
    for g in ds:
        best=None
        for k,t in T.items():
            for dx in(-1,0,1):
                for dy in(-1,0,1):
                    gg=np.roll(np.roll(g[:, :9],dx,1),dy,0)
                    if gg.shape!=t.shape: continue
                    e=((gg-t)**2).sum()
                    if best is None or e<best[0]: best=(e,k)
        s+=best[1]
    return int(s) if s else 0
M=np.array([[read(r,c) for c in range(96)] for r in range(32)]).reshape(32,32,3)
bad=[(r,c) for r in range(1,32) for c in range(32) if M[r,c,0]!=M[r,c,1]+M[r,c,2]]
print('男+女不合',len(bad),bad[:20])
print('列合计不合',[(rows_txt[c],int(M[1:,c,0].sum()-M[0,c,0])) for c in range(32) if M[1:,c,0].sum()!=M[0,c,0]])
print('行合计不合',[(rows_txt[r],int(M[r,1:,0].sum()-M[r,0,0])) for r in range(32) if M[r,1:,0].sum()!=M[r,0,0]])
print(M[0,0],M[0,:,0])
np.save('prov.npy',M); json.dump({'prov':rows_txt[1:],'M':M[1:,1:,:].tolist()},open('prov.json','w'))

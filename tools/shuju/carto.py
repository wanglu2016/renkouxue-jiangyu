"""等密度变形地图：Gastner、Seguy、More 2018 的流体法。每个年代从真实地图出发，反复推到各国面积与人口成正比。
1950 年以前人少，陆地总面积停在 1950 年的大小：目标面积 = 人口 + 按真实面积分摊的空地。"""
from lu import *
import numpy as np, pickle, json, cv2, sys, time, shapely
from shapely.geometry import Polygon, Point
from shapely.ops import unary_union
from scipy.fft import dctn, idctn
from scipy.spatial import cKDTree
from names import NAME
codes,raw,_,en,area,regn=pickle.load(open('geo.pkl','rb'))
P=np.load('P.npy'); TY=json.load(open('TY.json'))
KEY=[-10000,-5000,-3000,-1000,1,500,1000,1300,1500,1700,1800,1850,1900,1930]+list(range(1950,2101,10))
SC=430.; W0,H1=-2.04,1.338; PADX,PADY=190,190
LX,LY=int(4.58*SC)+2*PADX,int(2.453*SC)+2*PADY; LX+=LX%2; LY+=LY%2; print('格',LX,LY)
def topx(xy): return np.c_[(xy[:,0]-W0)*SC+PADX,(H1-xy[:,1])*SC+PADY]
# 太小而人多的地方（新加坡、香港……）先放成一个小圆，不然栅格上看不见；太碎的岛去掉
AMIN=14.; polys={}; small=[]
mx=P.max(1)
for i,c in enumerate(codes):
    g=shapely.transform(raw[c],topx); ps=[p for p in (g.geoms if hasattr(g,'geoms') else [g]) if p.geom_type=='Polygon' and p.area>0]
    ps.sort(key=lambda p:-p.area); tot=sum(p.area for p in ps)
    if tot<AMIN:
        if mx[i]<300: continue
        q=ps[0].centroid; r=(AMIN/np.pi)**.5; ps=[Point(q.x,q.y).buffer(r,quad_segs=5)]; small.append(c)
    else: ps=[ps[0]]+[p for p in ps[1:] if p.area>max(1.6,tot*.004)][:14]
    polys[c]=ps
print('小圆',[NAME[c] for c in small]); use=[i for i,c in enumerate(codes) if c in polys]; print('入图',len(use))
# 化简时保住公共边
big=[c for c in polys if c not in small]; flat=[(c,p) for c in big for p in polys[c]]
sm=shapely.coverage_simplify([p for _,p in flat],2.6); out={c:[] for c in polys}
for (c,_),p in zip(flat,sm): out[c]+= [q for q in (p.geoms if hasattr(p,'geoms') else [p]) if q.geom_type=='Polygon']
for c in small: out[c]=polys[c]
ENC=[426]+small   # 莱索托、圣马力诺这样被别国包着的，和小圆，都排在后面
rings=[];ridx=[]
for i in sorted(use,key=lambda i:codes[i] in ENC):
    for p in out[codes[i]]:
        r=np.array(p.segmentize(5.).exterior.coords)[:-1]; rings.append(r); ridx.append(i)
off=np.r_[0,np.cumsum([len(r) for r in rings])]; V0=np.vstack(rings); ridx=np.array(ridx); print('环',len(rings),'顶点',len(V0))
order=range(len(rings))
def raster(V,s=1.,sh=None):
    im=np.full(sh or (LY,LX),-1,np.int16)
    for k in order:
        r=V[off[k]:off[k+1]]*s; cv2.fillPoly(im,[np.round(r*16).astype(np.int32)],int(ridx[k]),shift=4)
    return im
def areas(V):
    a=np.zeros(len(codes))
    for k in range(len(rings)):
        r=V[off[k]:off[k+1]]; x,y=r[:,0],r[:,1]; a[ridx[k]]+=abs(np.dot(x,np.roll(y,-1))-np.dot(y,np.roll(x,-1)))/2
    for i,j in SUB.items(): a[j]-=a[i]
    return a
im0=raster(V0); SUB={}
nat=V0.copy()
for i in use:        # 被别国包着的小圆，从外面那国扣面积
    if codes[i] in ENC:
        k=[k for k in range(len(rings)) if ridx[k]==i][0]; c=rings[k].mean(0)
        for k2 in range(len(rings)):
            if ridx[k2]!=i and codes[ridx[k2]] not in ENC and Polygon(rings[k2]).contains(Point(c)): SUB[i]=int(ridx[k2])
G0=areas(V0); LAND=G0.sum(); print('陆地占',LAND/LX/LY)
kx=np.pi*np.arange(LX)/LX; ky=np.pi*np.arange(LY)/LY; K2=kx[None,:]**2+ky[:,None]**2; K2[0,0]=1
def bl(F,p): return cv2.remap(F,(p[:,0]-.5).astype(np.float32)[None],(p[:,1]-.5).astype(np.float32)[None],cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)[0]
def flow(rho,pts,h0=.02):
    h=dctn(rho,type=2,norm='ortho',workers=2); h=h/K2; h[0,0]=0; ph=idctn(h,type=2,norm='ortho',workers=2)
    Jy,Jx=np.gradient(ph); Jx=(-Jx).astype(np.float32); Jy=(-Jy).astype(np.float32); r0=rho.astype(np.float32); m=float(rho.mean()); p=pts.copy(); t=0.
    def vel(q,t): d=(1-t)*bl(r0,q)+t*m; return np.c_[bl(Jx,q)/d,bl(Jy,q)/d]
    dt=h0
    while t<1-1e-9:
        dt=min(dt,1-t); v=vel(p,t); mid=vel(p+v*dt/2,t+dt/2); a=p+v*dt; b=p+mid*dt; e=np.abs(a-b).max()
        if e>1.2 and dt>1e-4: dt*=.6; continue
        p=b; t+=dt
        if e<.5: dt*=1.4
    return p
def solve(T,V,X,it=24):
    for k in range(it):
        a=areas(V); im=raster(V); r=np.ones(len(codes)); u=a>0; r[u]=np.clip(T[u]/np.maximum(a[u],.5),.06,30)
        rho=np.ones((LY,LX)); m=im>=0; rho[m]=r[im[m]]; rho[~m]=(rho[m].sum()/m.sum() if 0 else 1.)
        s=max(.6,9*.62**k); rho=cv2.GaussianBlur(rho,(0,0),s)
        n=len(V); Q=flow(rho,np.vstack([V,X])); V,X=Q[:n],Q[n:]
    a=areas(V); ok=T>LAND/3000; err=np.abs(a[ok]/T[ok]-1); return V,X,err.max(),np.median(err)
if __name__=='__main__':
    # 每国的人要站的位置：先在真实地图上撒好，前 n 个总是均匀的
    rng=np.random.default_rng(3); NM=np.round(P/1000).max(1).astype(int); XY=[];XI=[]
    for i in use:
        n=NM[i]
        if n<1: continue
        ps=out[codes[i]]; A=np.array([p.area for p in ps]); cand=[]
        need=max(400,n*18)
        for p,a in zip(ps,A):
            k=int(need*a/A.sum())+3; b=p.bounds; c=[]
            while len(c)<k:
                q=rng.uniform((b[0],b[1]),(b[2],b[3]),(k*3,2)); q=q[shapely.contains_xy(p,q[:,0],q[:,1])]; c+=list(q)
            cand+=c[:k]
        C=np.array(cand); d=np.full(len(C),1e9); j=int(np.argmin(((C-C.mean(0))**2).sum(1))); sel=[]
        for _ in range(n): sel.append(j); d=np.minimum(d,((C-C[j])**2).sum(1)); j=int(np.argmax(d))
        XY.append(C[sel]); XI+= [i]*n
    X0=np.vstack(XY); XI=np.array(XI); print('小人位',len(X0))
    t0=time.time(); VS=[];XS=[]; LB=[]
    s1950=P[:,TY.index(1950)].sum()
    for y in KEY:
        yi=TY.index(y) if y in TY else None
        p=P[:,yi] if yi is not None else np.array([np.interp(y,TY,P[i]) for i in range(len(codes))])
        p=np.where(G0>0,p,0); tot=p.sum(); T=p+G0/LAND*max(0,s1950-tot); T=T/T.sum()*LAND
        V,X,e,em=solve(T,V0,X0)
        # 在变形后的地图上把每国的人挪匀（保持编号）
        S=2.; im=raster(V,S,(int(LY*S),int(LX*S))); n=np.round(p/1000).astype(int); ys,xs=np.nonzero(im>=0); lab=im[ys,xs]; o=np.argsort(lab,kind='stable'); ys,xs,lab=ys[o],xs[o],lab[o]
        st=np.searchsorted(lab,np.arange(len(codes))); en_=np.searchsorted(lab,np.arange(len(codes)),side='right')
        for i in use:
            ix=np.where(XI==i)[0]; m=n[i]
            if m<1 or en_[i]-st[i]<m*2: continue
            px=np.c_[xs[st[i]:en_[i]]+.5,ys[st[i]:en_[i]]+.5]/S; q=X[ix[:m]].copy()
            if len(px)>60*m+3000: px=px[rng.choice(len(px),60*m+3000,replace=False)]
            for _ in range(14):
                _,w=cKDTree(q).query(px); cnt=np.bincount(w,minlength=m); nq=np.c_[np.bincount(w,px[:,0],m),np.bincount(w,px[:,1],m)]/np.maximum(cnt,1)[:,None]; q=np.where(cnt[:,None]>0,nq,q+(px[rng.integers(len(px),size=m)]-q)*.7)
            X[ix[:m]]=q
        # 标签位置：离边最远处
        lbs=[]
        for i in use:
            ii=(slice(None),slice(None)); k=slice(st[i],en_[i])
            if en_[i]-st[i]<8: continue
            y0,y1,x0,x1=ys[k].min(),ys[k].max()+1,xs[k].min(),xs[k].max()+1; b=np.pad((im[y0:y1,x0:x1]==i).astype(np.uint8),1); d=cv2.distanceTransform(b,cv2.DIST_L2,5); yy,xx=np.unravel_index(np.argmax(d-.15*np.hypot(*(np.indices(b.shape)-np.array([[[ys[k].mean()-y0]],[[xs[k].mean()-x0]]])))),b.shape); lbs.append((i,(xx-1+x0)/S,(yy-1+y0)/S,float(d.max())/S))
        VS.append(V);XS.append(X);LB.append(lbs); print(y,'总',round(tot/1000),'最大误差%.3f 中位%.4f'%(e,em),round(time.time()-t0),flush=True)
    pickle.dump(dict(KEY=KEY,V=np.array(VS),X=np.array(XS),XI=XI,off=off,ridx=ridx,LB=LB,LX=LX,LY=LY,LAND=LAND,V0=V0,codes=codes,small=small,SUB=SUB),open('carto.pkl','wb'))

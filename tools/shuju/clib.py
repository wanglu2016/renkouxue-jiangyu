"""等密度变形的通用版：给一组多边形和目标面积。"""
import numpy as np, cv2, shapely
from shapely.geometry import Polygon, Point
from scipy.fft import dctn, idctn
from scipy.spatial import cKDTree
class Map:
    def __init__(s,polys,LX,LY,small=(),seg=5.):
        s.LX,s.LY=LX,LY; s.ids=list(polys); s.rings=[];s.ri=[]
        for i,k in enumerate(s.ids):
            for p in polys[k]: s.rings.append(np.array(p.segmentize(seg).exterior.coords)[:-1]); s.ri.append(i)
        s.ri=np.array(s.ri); s.off=np.r_[0,np.cumsum([len(r) for r in s.rings])]; s.V0=np.vstack(s.rings); s.small={s.ids.index(k) for k in small}
        s.order=range(len(s.rings)); s.sub={}
        for i in s.small:
            k=np.where(s.ri==i)[0][0]; c=Point(s.rings[k].mean(0))
            for k2 in range(len(s.rings)):
                if s.ri[k2] not in s.small and Polygon(s.rings[k2]).contains(c): s.sub[i]=int(s.ri[k2])
        s.G0=s.areas(s.V0); s.LAND=s.G0.sum(); kx=np.pi*np.arange(LX)/LX; ky=np.pi*np.arange(LY)/LY; s.K2=kx[None]**2+ky[:,None]**2; s.K2[0,0]=1
    def raster(s,V,z=1.):
        im=np.full((int(s.LY*z),int(s.LX*z)),-1,np.int16)
        for k in s.order: cv2.fillPoly(im,[np.round(V[s.off[k]:s.off[k+1]]*z*16).astype(np.int32)],int(s.ri[k]),shift=4)
        return im
    def areas(s,V):
        a=np.zeros(len(s.ids))
        for k in range(len(s.rings)):
            r=V[s.off[k]:s.off[k+1]]; x,y=r.T; a[s.ri[k]]+=abs(np.dot(x,np.roll(y,-1))-np.dot(y,np.roll(x,-1)))/2
        for i,j in s.sub.items(): a[j]-=a[i]
        return a
    def flow(s,rho,p,dt=.02):
        h=dctn(rho,type=2,norm='ortho',workers=2)/s.K2; h[0,0]=0; ph=idctn(h,type=2,norm='ortho',workers=2); Jy,Jx=np.gradient(ph); Jx=(-Jx).astype(np.float32);Jy=(-Jy).astype(np.float32); r0=rho.astype(np.float32); m=float(rho.mean()); t=0.
        bl=lambda F,q: cv2.remap(F,(q[:,0]-.5).astype(np.float32)[None],(q[:,1]-.5).astype(np.float32)[None],cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)[0]
        def vel(q,t): d=(1-t)*bl(r0,q)+t*m; return np.c_[bl(Jx,q)/d,bl(Jy,q)/d]
        p=p.copy()
        while t<1-1e-9:
            dt=min(dt,1-t); v=vel(p,t); a=p+v*dt; b=p+vel(p+v*dt/2,t+dt/2)*dt; e=np.abs(a-b).max()
            if e>1.2 and dt>1e-4: dt*=.6; continue
            p=b; t+=dt
            if e<.5: dt*=1.4
        return p
    def solve(s,T,it=18):
        T=T/T.sum()*s.LAND; V=s.V0
        for k in range(it):
            a=s.areas(V); im=s.raster(V); r=np.clip(T/np.maximum(a,.5),.06,30); rho=np.ones((s.LY,s.LX)); m=im>=0; rho[m]=r[im[m]]; V=s.flow(cv2.GaussianBlur(rho,(0,0),max(.6,9*.62**k)),V)
        a=s.areas(V); ok=T>s.LAND/2000; print('误差最大 %.4f 中位 %.5f'%(np.abs(a/T-1)[ok].max(),np.median(np.abs(a/T-1)[ok]))); return V
    def spots(s,V,n,z=2.,it=30,seed=5):
        rng=np.random.default_rng(seed); im=s.raster(V,z); out={}
        for i,k in enumerate(s.ids):
            m=n.get(k,0)
            if m<1: continue
            y,x=np.nonzero(im==i)
            if len(x)<3: c=s.rings[np.where(s.ri==i)[0][0]]; c=V[s.off[np.where(s.ri==i)[0][0]]:s.off[np.where(s.ri==i)[0][0]+1]].mean(0); out[k]=c+rng.normal(0,1.5,(m,2)); continue
            px=np.c_[x+.5,y+.5]/z; q=px[rng.choice(len(px),m,replace=len(px)<m)]+rng.normal(0,.1,(m,2))
            for _ in range(it):
                _,w=cKDTree(q).query(px); c=np.bincount(w,minlength=m); q=np.where(c[:,None]>0,np.c_[np.bincount(w,px[:,0],m),np.bincount(w,px[:,1],m)]/np.maximum(c,1)[:,None],q)
            out[k]=q
        return out
    def label(s,V,z=2.):
        im=s.raster(V,z); r={}
        for i,k in enumerate(s.ids):
            y,x=np.nonzero(im==i)
            if len(x)<4: continue
            b=np.pad((im[y.min():y.max()+1,x.min():x.max()+1]==i).astype(np.uint8),1); d=cv2.distanceTransform(b,cv2.DIST_L2,5); g=np.indices(b.shape); dd=d-.15*np.hypot(g[0]-(y.mean()-y.min()),g[1]-(x.mean()-x.min())); yy,xx=np.unravel_index(np.argmax(dd),b.shape); r[k]=((xx-1+x.min())/z,(yy-1+y.min())/z,float(d.max())/z)
        return r

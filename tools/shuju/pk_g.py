"""逐国细数据：每一岁、每一年、男女。人口沿“同年生”的斜线差分，死亡率取对数量化，都很好压。"""
from lu import *
import numpy as np, pandas as pd, json, os, sys
from bao import pack; from names import NAME
R=RAW; rd=lambda n: pd.read_pickle(R+n+'.pkl'); OUT=ASSETS+'g/'; os.makedirs(OUT,exist_ok=True)
codes=json.load(open('codesA.json')); A=np.load('popA.npy').astype(float); ci={c:i for i,c in enumerate(codes)}
def cube(df,col,y0,y1,na,a0=0):
    o=np.zeros((len(codes),y1-y0+1,na)); d=df[df.country_code.isin(codes)&(df.year>=y0)&(df.year<=y1)&(df.age>=a0)&(df.age<a0+na)]; o[d.country_code.map(ci).values,d.year.values-y0,d.age.values-a0]=d[col].values; return o
mx=rd('mx1dt'); mM=cube(mx,'mxM',1950,2100,101); mF=cube(mx,'mxF',1950,2100,101); del mx
pf=rd('percentASFR1dt'); print(pf.year.min(),pf.year.max(),pf.age.min(),pf.age.max()); F=cube(pf,'pasfr',1950,2100,45,10); F/=np.maximum(F.sum(2,keepdims=True),1e-9)
g=rd('migprojAge1dt'); gM=cube(g,'migM',2023,2100,101); gF=cube(g,'migF',2023,2100,101)
sr=rd('sexRatio1dt'); srb=np.zeros((len(codes),151)); d=sr[sr.country_code.isin(codes)&(sr.year>=1950)]; srb[d.country_code.map(ci).values,d.year.values-1950]=d.srb.values
np.savez('fine.npz',mM=mM,mF=mF,F=F,gM=gM,gF=gF,srb=srb)
tot=0
for c,i in ci.items():
    P=A[i]                                  # 152 年 × 2 × 101
    L=np.round(np.log(P+.001)*1024).astype(np.int32); D=L.copy(); D[1:,:,1:]=L[1:,:,1:]-L[:-1,:,:-1]; D[1:,:,0]=L[1:,:,0]-L[:-1,:,0]; D[0,:,1:]=L[0,:,1:]-L[0,:,:-1]
    M=np.stack([mM[i],mF[i]],1); Q=np.round(np.log(np.maximum(M,1e-6))*128).astype(np.int32); E=Q.copy(); E[1:]=Q[1:]-Q[:-1]; E[0,:,1:]=Q[0,:,1:]-Q[0,:,:-1]
    f=np.round(F[i]*20000).astype(np.int32); f[1:]=f[1:]-f[:-1].copy() if 0 else np.diff(np.round(F[i]*20000).astype(np.int32),axis=0)
    ms=np.stack([gM[i].sum(1),gF[i].sum(1)],1).astype(np.float32)          # 每年净迁入
    ks=[1,2,3,4,5]+list(range(7,78,5)); Z=np.stack([[gM[i][k],gF[i][k]] for k in ks]); zq=max(abs(Z).max()/32000,1e-9); pr=np.round(Z/zq).astype(np.int16)   # 2024、2025、2030……2095、2100 的分年龄净迁入
    for a in(D,E,f): assert abs(a).max()<32768
    n=pack(OUT+f'{c}.js','g'+str(c),dict(p=D.astype(np.int16),m=E.astype(np.int16),f=f.astype(np.int16),ms=ms,pr=pr,srb=np.round(srb[i]*1000).astype(np.int16)),{'code':c,'zq':zq,'ks':[2023+k for k in ks]}); tot+=n
print(len(codes),tot/1e6,n)

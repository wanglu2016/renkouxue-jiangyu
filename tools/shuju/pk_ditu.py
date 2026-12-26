from lu import *
import pickle, numpy as np, json
from bao import pack; from names import NAME
C=pickle.load(open('carto.pkl','rb')); P=np.load('P.npy'); TY=json.load(open('TY.json')); codes=C['codes']
KEY=C['KEY']; V,X=C['V'],C['X']; XI=C['XI']; Q=8
nk=np.array([[np.interp(y,TY,P[i]) for i in range(len(codes))] for y in KEY]); n=np.round(nk/1000).astype(int)
rk=np.zeros(len(XI),int)
for i in np.unique(XI): ix=np.where(XI==i)[0]; rk[ix]=np.arange(len(ix))
X=X.copy()
# 还没出生（或已经不在）的位置：向后借最近的一帧，免得乱跳
for k in range(len(KEY)-2,-1,-1):
    m=rk>=n[k][XI]; X[k][m]=X[k+1][m]
for k in range(1,len(KEY)):
    m=rk>=n[k][XI]; X[k][m]=X[k-1][m]
def dl(A): q=np.round(A*Q).astype(np.int32); d=q.copy(); d[1:]=q[1:]-q[:-1]; assert abs(d).max()<32768,abs(d).max(); return np.moveaxis(d,2,0).astype(np.int16)
use=sorted(set(C['ridx'])); loc={i:j for j,i in enumerate(use)}
LB=np.zeros((len(KEY),len(use),3),np.uint16)
for k,l in enumerate(C['LB']):
    for i,x,y,r in l: LB[k,loc[i]]=[round(x*Q),round(y*Q),round(r*Q)]
hist=[y for y in TY if y<=1950]
H=np.array([[P[i][TY.index(y)] for y in hist] for i in use]).astype(np.float32)
z=pack(ASSETS+'d-ditu.js','ditu',dict(V=dl(V),X=dl(X),xi=np.array([loc[i] for i in XI]).astype(np.uint8 if len(use)<256 else np.uint16),off=C['off'].astype(np.uint16),ri=np.array([loc[i] for i in C['ridx']]).astype(np.uint8),lb=LB,H=H),
 dict(Q=Q,key=KEY,W=C['LX'],Ht=C['LY'],code=[codes[i] for i in use],small=[codes.index(c) in loc and loc[codes.index(c)] for c in C['small']],hist=hist,land=C['LAND']))
print('ditu',z,len(use),len(XI))

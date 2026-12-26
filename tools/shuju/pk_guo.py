"""各国各年的大数，和五年一档的年龄性别构成。"""
from lu import *
import numpy as np, pandas as pd, json, pickle
from bao import pack; from names import NAME
R=RAW; rd=lambda n: pd.read_pickle(R+n+'.pkl')
from names import NAME
REG={900:'全世界',903:'非洲',935:'亚洲',908:'欧洲',904:'拉丁美洲和加勒比',905:'北美洲',909:'大洋洲'}
p1=rd('popAge1dt')[['country_code','year','age','popM','popF']]; p2=rd('popprojAge1dt')[['country_code','year','age','popM','popF']]
pp=pd.concat([p1,p2]); have=set(pp.country_code.unique()); codes=list(REG)+[c for c in NAME if c in have]; print('没有',[NAME[c] for c in NAME if c not in have])
pp=pp[pp.country_code.isin(codes)].copy(); ci={c:i for i,c in enumerate(codes)}; Y=np.arange(1949,2101)
A=np.zeros((len(codes),152,2,101)); ii=pp.country_code.map(ci).values; yy=pp.year.values-1949; aa=pp.age.values
A[ii,yy,0,aa]=pp.popM.values; A[ii,yy,1,aa]=pp.popF.values; np.save('popA.npy',A.astype(np.float32)); json.dump(codes,open('codesA.json','w'))
def series(a,b,col):
    d=pd.concat([rd(a)[['country_code','year',col]],rd(b)[['country_code','year',col]]]); d=d[d.country_code.isin(codes)&(d.year>=1950)]; o=np.zeros((len(codes),151)); o[d.country_code.map(ci).values,d.year.values-1950]=d[col].values; return o
births=series('misc1dt','miscproj1dt','births'); deaths=series('misc1dt','miscproj1dt','deaths'); tfr=series('tfr1dt','tfrproj1dt','tfr'); e0=series('e01dt','e0proj1dt','e0B'); e0m=series('e01dt','e0proj1dt','e0M'); e0f=series('e01dt','e0proj1dt','e0F'); mig=series('mig1dt','migproj1dt','mig')
B=A[:,1:]; pop=B.sum((2,3)); both=B.sum(2); cum=np.cumsum(both,2); tot=cum[:,:,-1:]
med=np.zeros(pop.shape)
for i in range(len(codes)):
    for y in range(151):
        k=np.searchsorted(cum[i,y],tot[i,y,0]/2); lo=cum[i,y,k-1] if k else 0; med[i,y]=k+(tot[i,y,0]/2-lo)/max(both[i,y,k],1e-9)
yng=both[:,:,:15].sum(2)/tot[:,:,0]; old=both[:,:,65:].sum(2)/tot[:,:,0]
np.savez('series.npz',births=births,deaths=deaths,tfr=tfr,e0=e0,e0m=e0m,e0f=e0f,mig=mig,pop=pop,med=med,yng=yng,old=old)
q=lambda a,s:np.round(a*s).astype(np.int16)
area={int(a):int(b) for a,b in zip(*pd.read_csv(R+'wpp2024/data/UNlocations.txt',sep='\t')[['country_code','area_code']].values.T)}
print(tfr.max(),pop.max(),births.max())
z=pack(ASSETS+'d-guo.js','guo',dict(pop=pop.astype(np.float32),births=births.astype(np.float32),deaths=deaths.astype(np.float32),mig=mig.astype(np.float32),tfr=q(tfr,1000),e0=q(e0,100),e0m=q(e0m,100),e0f=q(e0f,100),med=q(med,100),yng=q(yng,10000),old=q(old,10000)),dict(code=codes,name=[REG.get(c) or NAME[c] for c in codes],area=[c if c in REG else area[c] for c in codes]))
print('guo',z)
# 年龄构成：每五年一帧，21 档×男女，占全国的份额累计
G=np.add.reduceat(A,np.arange(0,101,5),axis=3); K=[1949]+list(range(1955,2101,5)); S=G[:,[k-1949 for k in K]].reshape(len(codes),len(K),42); S=np.cumsum(S,2)/S.sum(2,keepdims=True)
z=pack(ASSETS+'d-nianling.js','nianling',dict(cum=np.round(S*65535).astype(np.uint16)),dict(code=codes,key=[1950]+K[1:])); print('nianling',z)

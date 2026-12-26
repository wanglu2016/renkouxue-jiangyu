"""把联合国 R 数据包里的表读出来。需要 pyreadr。"""
from lu import *
import pyreadr, numpy as np, pandas as pd, time
t=time.time()
D=RAW+'wpp2024/data/'
def rd(n):
    d=pyreadr.read_r(D+n+'.rda'); k=list(d)[0]; return d[k]
for n in ['popAge1dt','popprojAge1dt','misc1dt','miscproj1dt','percentASFR1dt','tfr1dt','tfrproj1dt','e01dt','e0proj1dt','mig1dt','migproj1dt','migprojAge1dt','sexRatio1dt','popproj1dt','mx1dt']:
    d=rd(n); d['year']=d['year'].astype(int) if 'year' in d else 0; d.to_pickle(RAW+f'{n}.pkl'); print(n,d.shape,list(d.columns),round(time.time()-t)); print(d.head(2).to_string())

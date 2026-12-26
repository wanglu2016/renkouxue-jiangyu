from lu import *
import pandas as pd, numpy as np, json
from bao import pack
codes=json.load(open('codesA.json')); ci={c:i for i,c in enumerate(codes)}; R=RAW
d=pd.read_pickle(R+'popproj1dt.pkl'); d=d[d.country_code.isin(codes)&(d.year>=2024)]
def g(c): o=np.zeros((len(codes),77),np.float32); o[d.country_code.map(ci).values,d.year.values-2024]=d[c].values; return o
lo,hi,L,H=[g(c) for c in('pop_95l','pop_95u','pop_low','pop_high')]; print('世界 2100 低',L[0,-1]/1e6,'高',H[0,-1]/1e6,'95%',lo[0,-1]/1e6,hi[0,-1]/1e6,'中国',L[ci[156],-1]/1e6,H[ci[156],-1]/1e6,lo[ci[156],-1]/1e6,hi[ci[156],-1]/1e6)
t=pd.read_pickle(R+'tfrproj1dt.pkl'); t=t[t.country_code.isin(codes)&(t.year>=2024)]
print(pack(ASSETS+'d-qujian.js','qujian',dict(lo=lo,hi=hi),{'code':codes}))

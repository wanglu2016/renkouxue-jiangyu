"""瑞典：1860–2024 瑞典统计局逐岁人数，2025 起接联合国推算。佩罗佐 1880 年画的就是瑞典。"""
from lu import *
import pandas as pd, numpy as np, json
from bao import pack
d=pd.read_csv(RAW+'act/out/se-pop.csv',encoding='latin1'); print(d.shape,list(d.columns)[:4],d.iloc[:3,:4].to_string())
d=d[~d.age.str.contains('tot')]; a=d.age.str.extract(r'(\d+)')[0].astype(int).clip(upper=100).values; s=(d.sex=='women').astype(int).values
Y=np.arange(1860,2101); P=np.zeros((len(Y),2,101)); V=d.iloc[:,2:].astype(float).values
for k in range(V.shape[1]): np.add.at(P[k],(s,a),V[:,k]/1000)
codes=json.load(open('codesA.json')); U=np.load('popA.npy')[codes.index(752)]   # 1949..2100
P[165:]=U[2025-1949:]; print('接缝 2024 瑞典局',P[164].sum(),'联合国',U[75].sum(), '1860',P[0].sum())
L=np.round(np.log(P+.001)*1024).astype(np.int32); D=L.copy(); D[1:,:,1:]=L[1:,:,1:]-L[:-1,:,:-1]; D[1:,:,0]=L[1:,:,0]-L[:-1,:,0]; D[0,:,1:]=L[0,:,1:]-L[0,:,:-1]
print(pack(ASSETS+'g/752c.js','g752c',dict(p=D.astype(np.int16)),{'y0':1860})); np.save('se.npy',P)

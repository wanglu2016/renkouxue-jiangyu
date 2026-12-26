"""每个统计单位每年多少人（千人）。1950 起：联合国 WPP2024（年底数）；此前：OWID 合编（HYDE 3.3、Gapminder），中国换成《中国人口史》等的约数。"""
from lu import *
import numpy as np, pandas as pd, json, pickle
R=RAW
codes,raw,zh,en,area,regn=pickle.load(open('geo.pkl','rb'))
from names import NAME as zh
o=pd.read_csv(R+'act/out/owid-population.csv')
A=json.load(open(R+'ne/geojson/ne_10m_admin_0_countries.geojson')); i3={}
for f in A['features']:
    p=f['properties']
    for k in('ISO_N3_EH','ISO_N3'):
        if p.get(k) not in(None,'-99'): i3.setdefault(int(p[k]),p['ISO_A3_EH'] if p['ISO_A3_EH']!='-99' else p['ADM0_A3']); break
i3.update({412:'OWID_KOS',175:'MYT',638:'REU',312:'GLP',474:'MTQ',254:'GUF',535:'BES',772:'TKL',578:'NOR',250:'FRA'})
CN={-221:4000,2:6000,157:6000,265:3000,300:3500,400:2800,520:4000,609:5700,639:2500,755:7500,955:2600,980:3540,1109:12600,1215:14000,1290:7500,1341:8800,1393:7270,1630:19250,1644:15250,1679:16000,1776:31150,1820:38310,1851:43610,1880:36450,1910:43600,1949:54167}
old={}
for c in codes:
    d=o[(o.code==i3.get(c))&(o.year<1950)]
    if len(d): old[c]=(d.year.values.astype(float),d.population_historical.values/1000)
miss=[zh[c] for c in codes if c not in old]; print('没有长程数据',miss,'起点晚',[(zh[c],int(old[c][0][0])) for c in old if old[c][0][0]>-10000])
IE={-3000:.04,1:.2,1000:.5,1500:.8,1700:2.0,1821:5.42,1841:6.53,1851:5.11,1861:4.40,1881:3.87,1901:3.22,1926:2.97}
old[372]=(np.array(list(IE),float),np.array(list(IE.values()))*1000)
h=old[156]; m=h[0]<=-1000
old[156]=(np.r_[h[0][m],np.array(list(CN))],np.r_[h[1][m],np.array(list(CN.values()))*10.])
p1=pd.read_pickle(R+'popAge1dt.pkl'); p2=pd.read_pickle(R+'popprojAge1dt.pkl')
new=pd.concat([p1.groupby(['country_code','year'])['pop'].sum().reset_index(), p2.assign(pop=p2.popM+p2.popF).groupby(['country_code','year'])['pop'].sum().reset_index()])
new=new.pivot(index='country_code',columns='year',values='pop')
YN=np.arange(1950,2101)
no=[c for c in codes if c not in new.index]; print('联合国表里没有逐岁数据',[zh[c] for c in no])
for c in no: new.loc[c]=0.5
full=[c for c in codes if c in old and old[c][0][0]<=-10000]
def base(c,y):
    ys,v=old[c]; ys=np.r_[ys,1950]; v=np.r_[v,new.loc[c,1950]]
    return float(np.exp(np.interp(y,ys,np.log(np.maximum(v,1e-3)))))
def reg(c,y):
    s=[k for k in full if regn[k][0]==regn[c][0]] or [k for k in full if area[k][0]==area[c][0]]
    return sum(base(k,y) for k in s)
def at(c,y):
    if y>=1950: return float(new.loc[c,int(y)]) if y==int(y) else float(np.interp(y,YN,new.loc[c,YN]))
    if c not in old: return float(new.loc[c,1950]*reg(c,y)/reg(c,1950))
    y0=old[c][0][0]
    return base(c,y) if y>=y0 else base(c,y0)*reg(c,y)/reg(c,y0)
TY=[-10000,-8000,-6000,-5000,-4000,-3000,-2000,-1000,-500,-221,1]+list(range(50,1500,50))+list(range(1500,1800,10))+list(range(1800,1950,2))+list(range(1950,2101))
if __name__=='__main__':
    P=np.array([[at(c,y) for y in TY] for c in codes])
    np.save('P.npy',P); json.dump(TY,open('TY.json','w'))
    for y in(-10000,-3000,1,1000,1300,1500,1700,1800,1900,1950,2026,2084,2100): 
        i=TY.index(y); s=P[:,i]; top=np.argsort(-s)[:6]; print(y,round(s.sum()/1000,1),[(zh[codes[k]],round(s[k]/1000,1)) for k in top])

"""去来：世界移民存量（联合国 2024）和中国跨省流动（七普），各解一张按来去人数变形的地图。"""
from lu import *
import numpy as np, pandas as pd, json, pickle, shapely
from shapely.geometry import shape, Point; from shapely.ops import unary_union; from shapely import make_valid
from clib import Map; from bao import pack; from names import NAME
R=RAW
codes,raw,_,en,area,regn=pickle.load(open('geo.pkl','rb'))
d=pd.read_csv(R+'ims/data/destination-origin.csv',dtype={'destination_is_aggregate':str,'origin_is_aggregate':str}); d=d[(d.destination_is_aggregate=='false')&(d.origin_is_aggregate=='false')]; print(d.year.unique(), d[d.year==2024].migrants.sum()/1e6, d[(d.year==2024)&(d.origin_code==2003)].migrants.sum()/1e6)
d['migrants']=d.migrants.fillna(0); YR=sorted(d.year.unique()); k=d[d.origin_code!=2003]
print([c for c in set(k.destination_code)|set(k.origin_code) if c not in NAME])
U=1e5; F={}  # (去, 来自) → 每年几个小人：按目的地配平
for yi,y in enumerate(YR):
    for c,g in k[k.year==y].groupby('destination_code'):
        t=g.migrants.values/U; n=int(round(t.sum()))
        if not n: continue
        f=np.floor(t).astype(int); r=n-f.sum(); o=np.argsort(-(t-f))[:r]; f[o]+=1
        for oc,v in zip(g.origin_code.values,f):
            if v: F.setdefault((int(c),int(oc)),[0]*len(YR))[yi]=int(v)
print('走廊',len(F),'最多小人',sum(max(v) for v in F.values()),'2024',sum(v[-1] for v in F.values()))
inn={};out={}
for (c,o),v in F.items():
    for t in range(len(YR)): inn.setdefault(c,[0]*8)[t]+=v[t]; out.setdefault(o,[0]*8)[t]+=v[t]
need={c:max(max(inn.get(c,[0])),max(out.get(c,[0]))) for c in codes}
SC=430.; W0,H1=-2.04,1.338; PX,PY=190,190; LX,LY=int(4.58*SC)+2*PX,int(2.453*SC)+2*PY; LX+=LX%2; LY+=LY%2
tp=lambda xy: np.c_[(xy[:,0]-W0)*SC+PX,(H1-xy[:,1])*SC+PY]
polys={};small=[];AM=14.
for c in codes:
    g=shapely.transform(raw[c],tp); ps=sorted([p for p in (g.geoms if hasattr(g,'geoms') else [g]) if p.geom_type=='Polygon' and p.area>0],key=lambda p:-p.area); tot=sum(p.area for p in ps)
    if tot<AM:
        if need[c]<1: continue
        q=ps[0].centroid; ps=[Point(q.x,q.y).buffer((AM/np.pi)**.5,quad_segs=5)]; small.append(c)
    else: ps=[ps[0]]+[p for p in ps[1:] if p.area>max(1.6,tot*.004)][:14]
    polys[c]=ps
big=[c for c in polys if c not in small]; fl=[(c,p) for c in big for p in polys[c]]; sm=shapely.coverage_simplify([p for _,p in fl],2.6); o2={c:[] for c in polys}
for (c,_),p in zip(fl,sm): o2[c]+=[q for q in (p.geoms if hasattr(p,'geoms') else [p]) if q.geom_type=='Polygon']
for c in small: o2[c]=polys[c]
enc=[426]+small; o2={c:o2[c] for c in sorted(o2,key=lambda c:c in enc)}; M=Map(o2,LX,LY,enc); T=np.array([need[c] for c in M.ids],float); T=T+M.G0/M.LAND*T.sum()*.22+.25; V=M.solve(T)
sp=M.spots(V,{c:need[c] for c in M.ids}); lb=M.label(V)
def put(path,name,M,V,sp,lb,F,meta,n):
    ids=M.ids; loc={c:i for i,c in enumerate(ids)}; miss=[k for k in F if k[0] not in loc or k[1] not in loc]; print('不在图上',len(miss),sum(max(F[k]) for k in miss))
    K=[k for k in F if k not in miss]; Q=8; pts=np.vstack([sp[c] for c in ids if c in sp]); po=np.r_[0,np.cumsum([len(sp.get(c,[])) for c in ids])]
    z=pack(ASSETS+path,name,dict(V=np.round(V*Q).astype(np.int16),off=M.off.astype(np.uint16),ri=M.ri.astype(np.uint8),P=np.round(pts*Q).astype(np.int16),po=po.astype(np.uint16),lb=np.array([[round(v*Q) for v in lb.get(c,(0,0,0))] for c in ids]).astype(np.uint16),
       c=np.array([[loc[a],loc[b]] for a,b in K]).astype(np.uint8),f=np.array([F[k] for k in K]).astype(np.uint16),**n),dict(Q=Q,W=M.LX,H=M.LY,id=ids,**meta)); print(name,z,len(pts))
ids=M.ids; loc={c:i for i,c in enumerate(ids)}
t=k[k.destination_code.isin(loc)&k.origin_code.isin(loc)]; pv=np.zeros((8,len(ids),2),np.float32)
for r in t.itertuples(): pv[YR.index(r.year),loc[r.destination_code],0]+=r.migrants/1000; pv[YR.index(r.year),loc[r.origin_code],1]+=r.migrants/1000
# 单列每条走廊的真数（千人），给右栏用；一万人以上
ex=t.groupby(['destination_code','origin_code']).migrants.max(); ex=ex[ex>=10000].index; ei={k_:i for i,k_ in enumerate(ex)}; EV=np.zeros((len(ex),8),np.float32)
for r in t.itertuples():
    j=ei.get((r.destination_code,r.origin_code))
    if j is not None: EV[j,YR.index(r.year)]=r.migrants/1000
wd0=pd.read_csv(R+'ims/data/by-destination.csv')
for r in wd0.itertuples():
    if r.location_code in loc: pv[YR.index(r.year),loc[r.location_code],0]=r.migrants/1000   # 含来处不明的
print('真数走廊',len(ex)); wd=pd.read_csv(R+'ims/data/by-destination.csv'); wd=wd[wd.location_code==900]
put('d-qushi.js','qushi',M,V,sp,lb,F,dict(yr=[int(y) for y in YR],name=[NAME[c] for c in ids],area=[area[c][0] for c in ids],small=[c in small for c in ids],world=[float(v)/1e6 for v in wd.migrants]),dict(tot=pv,ec=np.array([[loc[a],loc[b]] for a,b in ex]).astype(np.uint8),ev=EV))
# —— 中国
Z=json.load(open(R+'prov.json')); pn=Z['prov']; X=np.array(Z['M'])[:,:,0]   # 现住地 × 户口所在
A=json.load(open(R+'ne/geojson/ne_10m_admin_1_states_provinces.geojson')); pg={}
al={'内蒙古自治区':'内蒙古','广西壮族自治区':'广西','西藏自治区':'西藏','宁夏回族自治区':'宁夏','新疆维吾尔自治区':'新疆'}
for f in A['features']:
    p=f['properties']
    if p['adm0_a3'] in('CHN',):
        nm=(p.get('name_zh') or p.get('name_local') or p['name']); nm=al.get(nm,nm).replace('省','').replace('市','').replace('壮族自治区','').replace('回族自治区','').replace('维吾尔自治区','').replace('自治区',''); pg[nm]=make_valid(shape(f['geometry']))
print(sorted(pg), [n for n in pn if n not in pg])
C=json.load(open(R+'ne/geojson/ne_10m_admin_0_countries_chn.geojson')); cn=unary_union([make_valid(shape(f['geometry'])) for f in C['features'] if f['properties']['NAME']=='China']); B=json.load(open(R+'ne/geojson/ne_10m_admin_0_countries.geojson')); tw=make_valid([shape(f['geometry']) for f in B['features'] if f['properties']['NAME']=='Taiwan'][0]).buffer(.05)
pr={n:pg[n].intersection(cn) for n in pn}; rest=cn.difference(tw).difference(unary_union(list(pr.values())))
for q in (rest.geoms if hasattr(rest,'geoms') else [rest]):
    if q.area<1e-4: continue
    n=min(pr,key=lambda n:pr[n].distance(q)); pr[n]=unary_union([pr[n],q.buffer(.003)])
pr['台湾']=cn.intersection(tw)
import math
def pj(xy):  # 阿尔伯斯等积圆锥，中国常用的 25、47 两条标准纬线
    a,b,lo,la=map(math.radians,(25,47,105,0)); n=(math.sin(a)+math.sin(b))/2; c=math.cos(a)**2+2*n*math.sin(a); r=lambda f:np.sqrt(c-2*n*np.sin(f))/n; f=np.radians(xy[:,1]); t=n*(np.radians(xy[:,0])-lo); return np.c_[r(f)*np.sin(t),r(0)-r(f)*np.cos(t)]
pr={n:shapely.transform(g.segmentize(.3),pj) for n,g in pr.items()}; b=unary_union(list(pr.values())).bounds; S=1000/(b[2]-b[0]); PD=170; LX=int((b[2]-b[0])*S)+2*PD; LY=int((b[3]-b[1])*S)+2*PD; LX+=LX%2; LY+=LY%2
tp=lambda xy: np.c_[(xy[:,0]-b[0])*S+PD,(b[3]-xy[:,1])*S+PD]
fl=[]
for n,g in pr.items():
    g=make_valid(shapely.transform(g,tp)); ps=sorted([p for p in (g.geoms if hasattr(g,'geoms') else [g]) if p.geom_type=='Polygon'],key=lambda p:-p.area); fl+= [(n,Polygon) if 0 else (n,p) for p in ps[:1]+[p for p in ps[1:] if p.area>30][:4]]
fl=[(n,shapely.Polygon(p.exterior)) if n not in('河北','甘肃','内蒙古') else (n,p) for n,p in fl]
sm=[p.simplify(1.8) for _,p in fl]; o3={}
for (n,_),p in zip(fl,sm): o3.setdefault(n,[]).append(p if p.geom_type=='Polygon' else max(p.geoms,key=lambda q:q.area))
F={(a_,b_):[int(round(X[i,j]/U))] for i,a_ in enumerate(pn) for j,b_ in enumerate(pn) if i!=j}
F={}
for i,a_ in enumerate(pn):
    t=X[i]/U; t[i]=0; n=int(round(t.sum())); f=np.floor(t).astype(int); r=n-f.sum(); o=np.argsort(-(t-f))[:r]; f[o]+=1
    for j,b_ in enumerate(pn):
        if f[j]: F[(a_,b_)]=[int(f[j])]
print('中国小人',sum(v[0] for v in F.values()),X.sum()/1e8)
need={n:max(sum(v[0] for (a,b_),v in F.items() if a==n),sum(v[0] for (a,b_),v in F.items() if b_==n)) for n in o3}; print(need)
MC=Map(o3,LX,LY,small=[],seg=4.); T=np.array([need[n] for n in MC.ids],float); T=T+MC.G0/MC.LAND*T.sum()*.30+2; T[MC.ids.index('台湾')]=26; V=MC.solve(T); sp=MC.spots(V,need); lb=MC.label(V)
put('d-quzhong.js','quzhong',MC,V,sp,lb,F,dict(yr=[2020],name=MC.ids,area=[0]*len(MC.ids)),dict(X=np.round(X/10).astype(np.int32)))

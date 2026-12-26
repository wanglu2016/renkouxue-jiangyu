"""底图：自然地球（中国视角国界）→ 237 个统计单位的多边形；圆柱等积投影，把美洲往东挪，省掉一截大西洋。"""
from lu import *
import shapely, json, numpy as np, pandas as pd, pickle, math
from shapely.geometry import shape, Polygon, MultiPolygon, Point, box
from shapely.ops import unary_union, transform
from shapely import make_valid
R=RAW
u=pd.read_csv(R+'wpp2024/data/UNlocations.txt',sep='\t'); u=u[u.location_type==4]
A=json.load(open(R+'ne/geojson/ne_10m_admin_0_countries_chn.geojson')); B=json.load(open(R+'ne/geojson/ne_10m_admin_0_countries.geojson'))
def code(p):
    for k in('ISO_N3_EH','ISO_N3'):
        if p.get(k) not in(None,'-99'): return int(p[k])
G={}; zh={}
for f in A['features']:
    c=code(f['properties'])
    if c is None: continue
    g=make_valid(shape(f['geometry'])); G[c]=unary_union([G[c],g]) if c in G else g; zh[c]=f['properties']['NAME_ZH']
bn={f['properties']['NAME']:make_valid(shape(f['geometry'])) for f in B['features']}
tw=bn['Taiwan']; 
G[158]=G[156].intersection(tw.buffer(.15)); G[156]=G[156].difference(tw.buffer(.15)); zh[158]='中国台湾'
ks=bn['Kosovo']; G[412]=G[688].intersection(ks.buffer(.01)); G[688]=G[688].difference(ks.buffer(.01)); zh[412]='科索沃地区'
fr=G[250]
for c,(b,n) in {175:((44,-14,46,-12),'马约特'),638:((55,-22,56.5,-20),'留尼汪'),312:((-62.3,15.7,-60.8,16.7),'瓜德罗普'),474:((-61.4,14.2,-60.6,15),'马提尼克'),254:((-55,2,-51,6),'法属圭亚那')}.items():
    bb=box(*b); G[c]=fr.intersection(bb); fr=fr.difference(bb); zh[c]=n
G[250]=fr
for c in (535,772): G[c]=Point(*{535:(-68.26,12.2),772:(-171.8,-9.2)}[c]).buffer(.05)
zh[535]='荷属加勒比区'; zh[772]='托克劳'
codes=[int(c) for c in u.country_code]
assert all(c in G for c in codes)
P0=math.radians(42); 
reg={int(a):int(b) for a,b in zip(u.country_code,u.area_code)}
def proj_c(c):
    ar=reg[c]
    def f(xy):
        x=xy[:,0].copy(); y=xy[:,1]
        if ar in(904,905) or c==304: x=np.where(x>100,x-360,x)+22      # 美洲东移
        elif ar==909: x=np.where(x<0,x+360,x); x=np.where(x>180,180+(x-180)*.35,x)   # 太平洋诸岛往里收
        elif c==643: x=np.where(x<-100,x+360,x)
        return np.c_[np.radians(x)*math.cos(P0), np.sin(np.radians(np.clip(y,-58,84)))/math.cos(P0)]
    return f
def clean(c,g):
    ps=[p for p in (g.geoms if hasattr(g,'geoms') else [g]) if p.geom_type=='Polygon'] if g.geom_type!='Polygon' else [g]
    if c==840: ps=[p for p in ps if p.centroid.x<-40]     # 阿留申群岛西端
    if c==643: # 楚科奇跨日界线
        ps=[p for p in ps]
    if c==528: ps=[p for p in ps if p.centroid.y>40]
    if c==578: ps=[p for p in ps if p.centroid.y>50 and p.centroid.y<72.5]
    if c==152: ps=[p for p in ps if p.centroid.x>-78]
    if c==554: ps=[p for p in ps if p.centroid.x>160]
    return ps
def densify(r,mx=.35):
    out=[]
    for (x0,y0),(x1,y1) in zip(r[:-1],r[1:]):
        n=max(1,int(math.hypot(x1-x0,y1-y0)/mx))
        for i in range(n): out.append((x0+(x1-x0)*i/n,y0+(y1-y0)*i/n))
    return out
raw={}
for c in codes:
    ps=clean(c,G[c]); q=[make_valid(shapely.transform(p.segmentize(.6),proj_c(c))) for p in ps]
    m=make_valid(unary_union(q)); raw[c]=m
W0=min(g.bounds[0] for g in raw.values()); W1=max(g.bounds[2] for g in raw.values())
H0=min(g.bounds[1] for g in raw.values()); H1=max(g.bounds[3] for g in raw.values())
print('范围',W0,W1,H0,H1,(W1-W0)/(H1-H0))
pickle.dump((codes,raw,zh,{int(a):b for a,b in zip(u.country_code,u.name)},{int(a):(int(b),str(n)) for a,b,n in zip(u.country_code,u.area_code,u.area_name)},{int(a):(int(b),str(n)) for a,b,n in zip(u.country_code,u.reg_code,u.reg_name)}),open('geo.pkl','wb'))
print(len(codes),sum(g.area for g in raw.values())/((W1-W0)*(H1-H0)))

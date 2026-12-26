"""读图：页面里引用的数，全部从这里算出来，打印并存成 assets/d-dutu.js。
用法：python3 tools/dutu.py <build 目录>（里面有 popA.npy、series.npz、fine.npz、codesA.json）和取来的移民、跨省表。"""
import numpy as np, json, sys, os
B=sys.argv[1].rstrip('/')+'/'; R=sys.argv[2].rstrip('/')+'/'; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'shuju'))
from names import NAME
A=np.load(B+'popA.npy').astype(float); C=json.load(open(B+'codesA.json')); z=np.load(B+'series.npz'); f=np.load(B+'fine.npz'); ix={c:i for i,c in enumerate(C)}; I={v:ix[k] for k,v in NAME.items() if k in ix}; Y=lambda y:y-1950
nm=lambda i:'全世界' if i==0 else NAME.get(C[i],str(C[i])); ctry=[i for i in range(7,len(C))]; P=z['pop']; out={}
# 1 末日曲线
hy=lambda t:1.79e11/(2026.87-t)**.99/1e9
w=P[0]/1e6; t=[y for y in range(1950,2027)]; d=[(y,round(hy(y+.99),2),round(w[Y(y)],2)) for y in (1960,1970,1975,1980,1990,1995,1999,2000,2010,2020)]; print('末日',d); cross=[y for y in range(1960,2020) if hy(y+.99)>w[Y(y)]][0]; print('被末日曲线追上',cross)
out['mori']=dict(w=[round(v,3) for v in w[:77]],cross=cross)
# 2 日本
out['bingwu']=[round(v) for v in z['births'][I['日本'],:75]]
# 3 每分钟、转折年份
u15=A[0,1:,:,:15].sum((1,2)); o65=A[0,1:,:,65:].sum((1,2)); u5=A[0,1:,:,:5].sum((1,2)); u18=A[0,1:,:,:18].sum((1,2)); fst=lambda m:1950+int(np.argmax(m)); print('65+>5岁以下',fst(o65>u5),'65+>15岁以下',fst(o65>u15),'65+>18岁以下',fst(o65>u18),'出生顶点',1950+int(z['births'][0].argmax()),z['births'][0].max()/1000,'5岁以下顶点',1950+int(u5.argmax()),'总顶点',1950+int(P[0].argmax()),P[0].max()/1e6)
out['laoshao']=dict(u15=[round(v/1e6,3) for v in u15],o65=[round(v/1e6,3) for v in o65],y=fst(o65>u15))
g=z['births'][0]-z['deaths'][0]; print('增长最快',1950+int((g/P[0]).argmax()),(g/P[0]).max(),'每年净增最多',1950+int(g.argmax()),g.max()/1000)
cn=I['中国']; print('中国年龄中位 2026/2050',z['med'][cn,Y(2026)],z['med'][cn,Y(2050)],'中国 65+ 2026',z['old'][cn,Y(2026)]); mo=sum(z['old'][i,Y(2050)]>z['yng'][i,Y(2050)] for i in ctry if P[i,Y(2050)]>300); print('2050 老多于少的国家',mo,'/',sum(P[i,Y(2050)]>300 for i in ctry)); lo=sum(P[i,Y(2026)] for i in ctry if z['tfr'][i,Y(2026)]<2.1)/P[0,Y(2026)]; print('住在低于2.1的',lo)
print('非洲占比 1950 2026 2100',[round(P[1,Y(y)]/P[0,Y(y)],3) for y in (1950,2026,2100)],C[1]); 
# 4 尼日利亚与欧洲
ng=I['尼日利亚']; e=[1950+k for k in range(151) if z['births'][ng,k]>z['births'][ix[908],k]][0]; print('尼日利亚生的孩子超过整个欧洲',e,z['births'][ng,Y(2026)],z['births'][ix[908],Y(2026)]); out['niri']=dict(ng=[round(v/1000,3) for v in z['births'][ng,:101]],eu=[round(v/1000,3) for v in z['births'][ix[908],:101]],cn=[round(v/1000,3) for v in z['births'][cn,:101]],y=e)
b=[(nm(i),z['births'][i,Y(2026)]) for i in ctry]; b.sort(key=lambda x:-x[1]); s=0; T=z['births'][0,Y(2026)]
for k,(n,v) in enumerate(b):
    s+=v
    if s>T/2: print('一半的孩子生在',k+1,'国',[x[0] for x in b[:k+1]]); break
# 5 岁数从哪几岁省出来
def lx(m):
    l=[1.]; 
    for a in range(101): h=m[a]; ax=.12 if a==0 else .5; l.append(l[-1]*(1-min(1,h/(1+(1-ax)*h))))
    return np.array(l[:101])
def Tx(l): L=(l+np.r_[l[1:],0])/2; L[0]=l[0]-.88*(l[0]-l[1]); L[100]=l[100]*2; return L[::-1].cumsum()[::-1]
GR=[(0,1),(1,5),(5,15),(15,40),(40,65),(65,101)]
def both(i,y): return (f['mM'][i,Y(y)]*1.05+f['mF'][i,Y(y)])/2.05
def arr(i,y0,y1):
    a,b_=lx(both(i,y0)),lx(both(i,y1)); S,U=Tx(a),Tx(b_); r=[]
    for k,(x,e_) in enumerate(GR):
        la=S[x]-(S[e_] if e_<101 else 0); lb=U[x]-(U[e_] if e_<101 else 0); v=a[x]*(lb/b_[x]-la/a[x]); v+=0 if e_>=101 else U[e_]*(a[x]/b_[x]-a[e_]/b_[e_]); r.append(v)
    return r
out['sui']=[]
for n,y0,y1 in [('中国',1950,1990),('中国',1990,2026),('日本',1950,1990),('日本',1990,2026),('美国',1950,1990),('美国',1990,2026),('印度',1950,1990),('印度',1990,2026)]:
    r=arr(I[n],y0,y1); print(n,y0,y1,'多活',round(sum(r),1),'五岁前占',round((r[0]+r[1])/sum(r),2),'六十五后占',round(r[5]/sum(r),2)); out['sui'].append([n,y0,y1,[round(v,2) for v in r]])
# 6 寿命的坑
e0=z['e0']; H=[]
for i in ctry:
    if P[i,0:74].max()<1500: continue
    for k in range(4,73):
        base=min(np.median(e0[i,k-4:k]),np.median(e0[i,k+1:min(74,k+5)])) ; H.append((base-e0[i,k],nm(i),1950+k,e0[i,k],i))
H.sort(reverse=True); seen=set(); top=[]
for h in H:
    if h[1] in seen: continue
    seen.add(h[1]); top.append(h)
    if len(top)>=14: break
print('坑',[(h[1],h[2],round(h[0],1),round(h[3],1)) for h in top]); out['keng']=[[h[1],h[2],round(h[0],1),round(h[3],1)] for h in top[:12]]
out['kengx']={n:[round(v,1) for v in e0[I[n],:77]] for n in('卢旺达','柬埔寨','中国','俄罗斯')}
# 7 出生的陡坎
J=[]
for i in ctry:
    if P[i,:74].min()<3000: continue
    b_=z['births'][i]
    for k in range(1,74): J.append((b_[k]/b_[k-1]-1,nm(i),1950+k,b_[k-1],b_[k]))
J.sort(); print('跌',[(j[1],j[2],round(j[0],2)) for j in J[:12]]); print('涨',[(j[1],j[2],round(j[0],2)) for j in J[::-1][:12]])
# 8 几岁起女多男少
def cr(i,y):
    m,w_=A[i,y-1949]; r=w_>m
    for a in range(100,0,-1):
        if not r[a-1] and r[a]: return a
    return 0
print('几岁起女比男多',{n:cr(I[n],2026) for n in('中国','印度','美国','日本','俄罗斯','韩国','法国')},'世界',cr(0,2026)); i=I['中国']; print('中国 2026 二三十岁男女比',A[i,77,0,20:30].sum()/A[i,77,1,20:30].sum(),'十几岁',A[i,77,0,10:20].sum()/A[i,77,1,10:20].sum(),'多出来的男 20-39 (万)',(A[i,77,0,20:40].sum()-A[i,77,1,20:40].sum())/10)
# 9 都回家
import pandas as pd
m=pd.read_csv(R+'ims/data/by-destination.csv'); o=pd.read_csv(R+'ims/data/by-origin.csv'); m=m[(m.year==2024)&(m.location_code<900)]; o=o[(o.year==2024)&(o.location_code<900)]; q=m.merge(o[['location_code','migrants']],on='location_code',suffixes=('_in','_out')); q=q[q.population>1e6].copy(); q['n']=q.location_code.map(NAME); q['lose']=q.migrants_in/q.population; q['gain']=q.migrants_out/q.population; q['net']=(q.migrants_out-q.migrants_in)/q.population
a=q.sort_values('net'); print('回家后少掉',[(r.n,round(r.net,3)) for r in a.head(10).itertuples()]); print('多出',[(r.n,round(r.net,3)) for r in a.tail(12).iloc[::-1].itertuples()]); out['huijia']=[[r.n,round(r.net,4)] for r in a.head(8).itertuples()]+[[r.n,round(r.net,4)] for r in a.tail(8).iloc[::-1].itertuples()]
# 10 跨省
X=json.load(open(R+'prov.json')); pn=X['prov']; Q=np.array(X['M']); tt=Q[:,:,0]; ins=tt.sum(1); ous=tt.sum(0); print('四处占',ins[[pn.index(n) for n in('广东','浙江','上海','江苏')]].sum()/tt.sum(),'男女比',Q[:,:,1].sum()/Q[:,:,2].sum()); net=sorted(((n,(ins[k]-ous[k])/1e4) for k,n in enumerate(pn)),key=lambda v:v[1]); print(net); out['sheng']=[[n,round(v)] for n,v in net]
# 11 你比谁大
def yng(i,y,a): c=A[i,y-1949].sum(0); return c[:a].sum()/c.sum()
print('比 36 岁小的：世界、中国、尼日利亚、日本',[round(yng(i,2026,37),2) for i in(0,cn,ng,I['日本'])]); out['bi']={n:[round(yng(i,2026,a)*100,1) for a in range(0,101)] for n,i in(('全世界',0),('中国',cn),('尼日利亚',ng),('日本',I['日本']),('印度',I['印度']))}
# 12 寿命涨得最多
r=sorted(((e0[i,Y(2026)]-e0[i,0],nm(i),e0[i,0],e0[i,Y(2026)]) for i in ctry if P[i,Y(2026)]>1000),reverse=True); print('寿命涨最多',[(x[1],round(x[0],1),round(x[2],1),round(x[3],1)) for x in r[:8]]); print('全世界',e0[0,0],e0[0,Y(2026)])
r=sorted(((z['tfr'][i,Y(1970)]-z['tfr'][i,Y(1990)],nm(i),z['tfr'][i,Y(1970)],z['tfr'][i,Y(1990)]) for i in ctry if P[i,Y(1970)]>5000),reverse=True); print('1970→1990 生育率降得最多',[(x[1],round(x[2],2),round(x[3],2)) for x in r[:8]]); k80=z['tfr'][cn]; print('中国 tfr',{y:round(k80[Y(y)],2) for y in(1965,1970,1975,1979,1980,1990,2000,2010,2020,2026)})
open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../assets/d-dutu.js'),'w').write('window.DUTU='+json.dumps(out,ensure_ascii=False)+';\n')

"""众家：检查 data/zhongjia/ 的底本，排位置，写出 assets/d-zhongjia.js 和 data/zhongjia.csv。"""
import glob, json, csv, math, os, sys, random
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
# 地盘在图上的位置：东边是生，西边是死；上面是天下，下面是一个人
POS={'天地':(23,9),'钱':(38,8),'人多人少':(54,9),'推算':(71,10),'数人':(88,13),'灾':(9,26),'旧账':(27,25),'转变':(47,26),'中国':(67,26),'节育与政策':(88,30),'死亡':(8,43),'生命表':(26,41),'城':(43,42),'迁徙':(60,43),'族群':(75,44),'生育':(92,48),'长寿':(11,60),'老龄':(28,58),'读书':(45,59),'男女':(60,60),'家':(73,62),'婚姻':(85,63),'头几年':(97,64)}
E=[];T=[];bad=[]
for f in sorted(glob.glob('data/zhongjia/[0-2]*.txt')):
    if '00-' in f: continue
    L=open(f,encoding='utf8').read().strip().split('\n'); n,d=[x.strip() for x in L[0].lstrip('# ').split('|')]; T.append(dict(n=n,d=d))
    for l in L[1:]:
        p=l.split('|')
        if len(p)!=9: bad.append((f,l[:30],len(p))); continue
        E.append(dict(id=p[0],n=p[1],y=-int(p[2][1:]) if p[2][0]=='前' else int(p[2]),a=p[3],g=p[4],k=p[5],c=[x for x in p[6].split(',') if x],b=[x for x in p[7].split(',') if x],t=p[8],r=len(T)-1))
ix={e['id']:i for i,e in enumerate(E)}
if len(ix)!=len(E): bad.append('代号重复')
for e in E:
    if e['g'] not in '中美英法德北俄日印际他' or e['k'] not in '论证法数策': bad.append((e['id'],e['g'],e['k']))
    for x in e['c']+e['b']:
        if x not in ix: bad.append((e['id'],'没有',x))
        elif E[ix[x]]['y']>e['y']: bad.append((e['id'],'比自己晚',x))
W=[]
for l in open('data/zhongjia/99-luxian.txt',encoding='utf8').read().strip().split('\n'):
    n,d,s=l.split('|'); s=s.split(','); bad+=[('路线',n,x) for x in s if x not in ix]; W.append(dict(n=n,d=d,s=[ix[x] for x in s if x in ix]))
if bad: print(*bad,sep='\n'); sys.exit(1)
# 每块地盘：从里往外按年代站；地盘之间推开
S=37.; G=math.pi*(3-5**.5); R=[]
for i,t in enumerate(T):
    m=[e for e in E if e['r']==i]; m.sort(key=lambda e:e['y']); rad=S*.60*math.sqrt(len(m)+.5)+22; x,y=POS[t['n']]; R.append([x*17.2,y*17.2,rad])
    for j,e in enumerate(m): r=S*.60*math.sqrt(j+.5); e['dx']=r*math.cos(j*G)*1.06; e['dy']=r*math.sin(j*G)*.98
for _ in range(600):
    for i in range(len(R)):
        for j in range(i):
            dx,dy=R[i][0]-R[j][0],(R[i][1]-R[j][1])*.94; d=math.hypot(dx,dy) or 1; o=R[i][2]+R[j][2]+30-d
            if o>0: k=o/d*.25; R[i][0]+=dx*k; R[i][1]+=dy*k; R[j][0]-=dx*k; R[j][1]-=dy*k
    for i,t in enumerate(T): x,y=POS[t['n']]; R[i][0]+=(x*17.2-R[i][0])*.012; R[i][1]+=(y*17.2-R[i][1])*.012
for e in E: e['x']=round(R[e['r']][0]+e.pop('dx'),1); e['yy']=round(R[e['r']][1]+e.pop('dy'),1)
for t,r in zip(T,R): t['x'],t['y'],t['R']=[round(v,1) for v in r]
out=dict(T=T,W=W,E=[[e['id'],e['n'],e['y'],e['a'],e['g'],e['k'],[ix[x] for x in e['c']],[ix[x] for x in e['b']],e['t'],e['r'],e['x'],e['yy']] for e in E])
open('assets/d-zhongjia.js','w',encoding='utf8').write('window.ZHONGJIA='+json.dumps(out,ensure_ascii=False,separators=(',',':'))+';\n')
with open('data/zhongjia.csv','w',encoding='utf-8-sig',newline='') as f:
    w=csv.writer(f); w.writerow('代号 名 年 谁 哪里 哪类 地盘 接着谁做 反驳谁 说明'.split())
    for e in E: w.writerow([e['id'],e['n'],e['y'],e['a'],e['g'],e['k'],T[e['r']]['n'],'、'.join(E[ix[x]]['n'] for x in e['c']),'、'.join(E[ix[x]]['n'] for x in e['b']),e['t']])
xs=[e['x'] for e in E]; ys=[e['yy'] for e in E]
print(len(E),'条',len(T),'处地盘；承',sum(len(e['c']) for e in E),'驳',sum(len(e['b']) for e in E),'；范围',min(xs),max(xs),min(ys),max(ys))

/* 疆域：全世界的人，一个小人一百万，站成地图、金字塔、柱子 */
(async function(){
'use strict';
const {$,$$,Me,unbao,nf,ren,yr,tip,seg,press,esc,panzoom,spark,lerp,clamp}=S,PLAY='<svg viewBox="0 0 16 16"><path d="M3 1l12 7-12 7z"/></svg>',STOP='<svg viewBox="0 0 16 16"><path d="M2 1h4v14H2zM10 1h4v14h-4z"/></svg>';
const SHI=[
[-10000,'四百六十万人','最后一次冰期刚过，地球上的人加起来还没有今天的厦门市多。五个小人，站在整个世界上。人人打猎采集，少数几处开始种东西。'],
[-7000,'住下来','种麦、种稻的人不再搬家。日子未必更好，孩子却生得密了。人从此开始成倍地添。'],
[-3000,'文字是用来记账的','两河和尼罗河边有了城，最早的文字多半是账：多少粮、多少羊、多少人。数人这件事，和写字一样老。'],
[-1000,'过了一亿','铁器传开，印度和中国的平原上聚起了大群的人。'],
[1,'五千九百五十九万口','公元 2 年，西汉的户口册记下 12,233,062 户、59,594,978 口，这是现在能看到的最早的一份全国户口数。'],
[200,'人会变少','汉末、罗马晚期，战乱和疫病一起来。以后的一千多年，人口涨上去又跌下来，总数长得极慢。'],
[700,'唐的户口，拜占庭的疫病','安史之乱前，唐朝户部登记到近五千三百万口，几年以后只剩一千七百万。少掉的人一部分死了，更多的是不在册了。'],
[1050,'宋人过亿','占城稻一年两熟，江南水田越开越多，中国第一次有了一亿多人。'],
[1300,'黑死病','1347 年起，几年之内欧洲死掉三分之一以上的人。活下来的人工钱涨了，马尔萨斯后来的道理，在这里先演了一遍。'],
[1500,'美洲空了','船带来了天花和麻疹。一百年里，美洲原住民减少了大半，有人估计是十分之九。'],
[1630,'明清之际','战乱、饥荒、鼠疫。照《中国人口史》的估计，十几年里中国少了四千万人。'],
[1700,'玉米和红薯','美洲的作物进了山地，康熙又“滋生人丁，永不加赋”。一百年里，中国的人口翻了一倍。'],
[1798,'十亿','人类走了几十万年才凑满第一个十亿。1798 年，马尔萨斯出书说，粮食追不上人。书刚出来，情况就开始变了。'],
[1850,'死得少了','干净的水、隔离、牛痘、更多的粮食。欧洲人先是死得少了，几十年后才生得少了。中间这段差，就是人口猛涨的来由。'],
[1900,'欧洲人满世界走','几千万欧洲人坐船去了美洲。这一年，每四个人里有一个是欧洲人，此前此后都没有这么多。'],
[1927,'二十亿','第二个十亿只用了一百二十来年。欧洲已经在担心人不够，东方还没有开始涨。'],
[1950,'从这一年起，人有了年纪','联合国从 1950 年起给每个国家估了年龄，所以小人在这一年有了颜色。红的是孩子：三个人里有一个不满十五岁。'],
[1958,'三年困难','中国 1959 到 1961 年死亡陡增、出生锐减，总人口停住不长，1960 年还少了一点。在“山河”那一页，它是一道一直走到今天的沟。'],
[1963,'长得最快的几年','六十年代中，全世界一年长 2% 以上，三十五年翻一番。1968 年《人口炸弹》出版，说几亿人就要饿死。后来没有。'],
[1974,'四十亿','布加勒斯特开世界人口大会，穷国说：发展才是最好的避孕药。中国已经在推行“晚、稀、少”。'],
[1980,'一胎','中国城里的夫妻大多只准生一个。其实在这之前，一个妇女平均生的孩子已经从六个掉到了三个不到。'],
[1987,'五十亿','十亿一回，来得越来越快：第三个用了三十三年，第四个十四年，第五个十三年。'],
[1999,'六十亿','欧洲和东亚的生育率一个接一个跌破 2.1，这是一代人刚好补上一代人的数。'],
[2011,'七十亿，孩子到顶','2012 年前后，全世界一年生下的孩子到了最高处，一亿四千多万。以后总数还在涨，靠的是人活得长。'],
[2020,'八十亿','2022 年 11 月，联合国说地球上有了八十亿人。第二年，印度的人口超过了中国。'],
[2026,'今天','十个人里有七个，住在生育率低于 2.1 的国家。中国 2025 年只生了 792 万个孩子，走了 1,131 万人。韩国跌到 0.72 以后，连着两年回升到 0.80。'],
[2030,'非洲登场','以后添的人，一半以上在非洲。蓝色和墨色在东亚、欧洲漫开，红色留在非洲。'],
[2050,'九十多亿','差不多一半的国家，六十五岁以上的人比十五岁以下的多。中国有一半人在五十三岁以上。'],
[2070,'人口不再是红的','照联合国的中方案，全世界 65 岁以上的人在 2063 年前后超过 15 岁以下的，2078 年前后超过 18 岁以下的。'],
[2084,'顶点','联合国估计世界人口在 2084 年前后到顶，将近一百零三亿，然后慢慢下降。上一次全世界的人一代比一代少，要追到黑死病。'],
[2095,'三个人里有一个非洲人','1950 年是十一个人里有一个。那时候的事谁也说不准：把生育率往上往下各拨半个孩子，2100 年的总数能差出七十多亿。']];
const D=await unbao('ditu'),G=await unbao('guo'),N=await unbao('nianling');
const Q=D.meta.Q,KEY=D.meta.key,NK=KEY.length,W0=D.meta.W/2,H0=700,nV=D.V.shape[2],nX=D.X.shape[2],xi=D.xi,off=D.off,ri=D.ri,CODE=D.meta.code,NC=CODE.length,HY=D.meta.hist;
// 差分还原
function und(A,n){const o=new Float32Array(A.length);for(let c=0;c<2;c++)for(let i=0;i<n;i++){let s=0;for(let k=0;k<NK;k++){const p=(c*NK+k)*n+i;s+=A[p];o[p]=s/Q}}return o}
const V=und(D.V,nV),X=und(D.X,nX);D.V=D.X=null;
const gi=CODE.map(c=>G.meta.code.indexOf(c)),ni=CODE.map(c=>N.meta.code.indexOf(c)),NAME=gi.map(i=>G.meta.name[i]),AREA=gi.map(i=>G.meta.area[i]),NY=151;
const RG=[['中国','#e4432b'],['印度','#f08a24'],['亚洲其他','#f1bd36'],['欧洲','#2c68ae'],['拉丁美洲','#3ea48f'],['北美洲','#8e5ba6'],['大洋洲','#d9729b'],['非洲','#1e2540']],RGC=RG.map(r=>Ren.hex(r[1]));
const RI=CODE.map((c,j)=>c===156||c===158||c===344||c===446?0:c===356?1:AREA[j]===935?2:AREA[j]===908?3:AREA[j]===904?4:AREA[j]===905?5:AREA[j]===909?6:7);
const TB=[[1.3,'不到 1.3','#1e2540'],[1.7,'1.3–1.7','#2c68ae'],[2.1,'1.7–2.1','#3ea48f'],[3,'2.1–3','#f1bd36'],[5,'3–5','#f08a24'],[99,'5 个以上','#e4432b']],TBC=TB.map(t=>Ren.hex(t[2]));
const GREY=Ren.hex('#7a7f8e'),RED=Ren.hex('#e4432b'),BLU=Ren.hex('#2c68ae');
const lgH=new Float32Array(D.H.length);for(let i=0;i<lgH.length;i++)lgH[i]=Math.log(Math.max(D.H[i],1e-3));
function popJ(j,y){if(y>=1950){const f=Math.min(y,2100)-1950,a=f|0,t=f-a,o=gi[j]*NY;return a>=150?G.pop[o+150]:lerp(G.pop[o+a],G.pop[o+a+1],t)}
  let k=0;while(HY[k+1]<=y&&k<HY.length-2)k++;const t=clamp((y-HY[k])/(HY[k+1]-HY[k]),0,1),o=j*HY.length+k;return Math.exp(lerp(lgH[o],lgH[o+1],t))}
const gv=(A,i,y)=>{const f=clamp(y,1950,2100)-1950,a=Math.min(149,f|0);return lerp(A[i*NY+a],A[i*NY+a+1],f-a)};
let cur={y:-1};const nJ=new Int32Array(NC),pJ=new Float32Array(NC);
function total(y){if(y>=1950)return gv(G.pop,0,y);let s=0;for(let j=0;j<NC;j++)s+=popJ(j,y);return s}
const TMAX=total(2084),sc=y=>Math.sqrt(Math.max(total(1950),total(y))/TMAX);
// 小人
const cv={di:$('#di'),ren:$('#ren'),zi:$('#zi')};let CR;try{CR=new Ren.Crowd(cv.ren,nX,[.985,.98,.965,1])}catch(e){$('#wait').textContent='这个浏览器不支持 WebGL2，画不出小人。请换用近几年的 Chrome、Edge、Safari 或 Firefox。';return}
$('#wait').remove();
const rk=new Uint16Array(nX);{const c=new Int32Array(NC);for(let i=0;i<nX;i++)rk[i]=c[xi[i]]++}
const PHI=.6180339887498949,SK=new Float64Array(2048);
const age=new Float32Array(nX).fill(-1),fem=new Uint8Array(nX),tx=new Float32Array(nX),ty=new Float32Array(nX),ta=new Float32Array(nX),byR=[...Array(nX).keys()].sort((a,b)=>RI[xi[a]]-RI[xi[b]]||xi[a]-xi[b]||a-b);
const FH=17;for(let i=0;i<nX;i++){CR.h[i]=FH;CR.a[i]=0;CR.flip[i]=(i*7919)%2?1:-1}
let Y=2026,mode='tu',tint='age',sel=-1,only=false,play=false,tr=null,dirty=true,hov=-1;const cam={x:0,y:0,z:1};let W=1,H=1,fit=1,k0=1;
const NKk=N.meta.key,cum=new Float32Array(43);
function cumAt(ci,y){let k=0;while(k<NKk.length-2&&NKk[k+1]<=y)k++;const t=clamp((y-NKk[k])/(NKk[k+1]-NKk[k]),0,1),n=NKk.length,o=(ci*n+k)*42;for(let g=0;g<42;g++)cum[g+1]=lerp(N.cum[o+g],N.cum[o+42+g],t)/65535;cum[0]=0;cum[42]=1}
function kf(y){let k=0;while(k<NK-2&&KEY[k+1]<=y)k++;return[k,clamp((y-KEY[k])/(KEY[k+1]-KEY[k]),0,1)]}
const COLW=22;
function layout(){ // 算每个小人在这一年：在不在、几岁、站哪里
  const y=Y,[k,t]=kf(y),s=sc(y),o0=k*nX,o1=(k+1)*nX,oy=NK*nX;const known=y>=1950;
  for(let j=0;j<NC;j++){pJ[j]=popJ(j,y);nJ[j]=Math.round(pJ[j]/1000)}
  // 合影的站法：每个国家里，孩子在前排（南），老人在后排（北）
  let i=0;
  for(let j=0;j<NC;j++){const i0=i;let m=0;
    for(;i<nX&&xi[i]===j;i++){const on=rk[i]<nJ[j];ta[i]=on?1:0;if(!on)continue;
      const x=W0+(lerp(X[o0+i],X[o1+i],t)-W0)*s,yy=H0+(lerp(X[oy+o0+i],X[oy+o1+i],t)-H0)*s;if(mode==='tu'){tx[i]=x;ty[i]=yy}SK[m++]=Math.round((4000-yy)*1024)*4096+(i-i0)}
    if(!m)continue;
    if(known){cumAt(ni[j],y);const tf=gv(G.tfr,gi[j],y)/1000,tb=TBC[TB.findIndex(b=>tf<b[0])],K=SK.subarray(0,m);K.sort();let g=0,acc=0;const n21=v=>cum[v+1]-cum[v]+cum[v+22]-cum[v+21];
      for(let r=0;r<m;r++){const k=i0+K[r]%4096,q=(r+.5)/m;while(g<20&&acc+n21(g)<=q)acc+=n21(g++);const w=n21(g);age[k]=(g+(w>0?clamp((q-acc)/w,0,.999):.5))*5;fem[k]=((r+.5)*PHI)%1<(cum[g+22]-cum[g+21])/(w||1)?1:0;CR.t[k]=Ren.kind(age[k],fem[k]);
        CR.color(k,tint==='reg'?RGC[RI[j]]:tint==='age'?Ren.AGER[Ren.band(age[k])]:tint==='sex'?(fem[k]?RED:BLU):tb);if(only&&Me.year&&Math.floor(age[k])!==Math.floor(y)-Me.year)ta[k]=.13}}
    else for(let k=i0;k<i;k++)if(ta[k]){age[k]=-1;CR.t[k]=9;CR.color(k,tint==='reg'?RGC[RI[j]]:GREY)}}
  if(mode==='ta'){const c=new Int32Array(204);for(let q=0;q<nX;q++){const i=byR[q];if(!ta[i]||age[i]<0)continue;const a=Math.min(100,age[i]|0),f=fem[i],n=c[a*2+f]++;tx[i]=W0+(f?1:-1)*(n*6.6+7);ty[i]=H0+400-a*8}}
  if(mode==='zhu'){const L=[[],[],[],[],[],[],[],[]];for(let i=0;i<nX;i++)if(ta[i])L[RI[xi[i]]].push(i);
    ZH.forEach((r,b)=>{const l=L[r];if(known)l.sort((a,c)=>age[a]-age[c]);l.forEach((i,n)=>{tx[i]=ZX(b)+(n%COLW)*6.1;ty[i]=H0+390-((n/COLW)|0)*6.7})})}
  cur={y,k,t,s,known}}
const ZH=[7,2,1,0,4,3,5,6],ZX=b=>W0-716+b*180+8;
function target(){return mode==='tu'?Math.min(W/1560,(H-20)/985)*Math.pow(sc(Y),-.45):mode==='ta'?Math.min(W/1080,(H-20)/985):Math.min(W/1480,(H-185)/(zhMax()*6.7+110))}
function zhMax(){const c=new Int32Array(8);for(let j=0;j<NC;j++)c[RI[j]]+=nJ[j];return Math.ceil(Math.max(...c)/COLW)}
function resize(){const r=cv.di.getBoundingClientRect(),d=S.dpr();W=r.width;H=r.height;for(const c of [cv.di,cv.zi]){c.width=W*d;c.height=H*d}CR.resize(W,H,d);const T=$('#track canvas'),q=T.getBoundingClientRect();T.width=q.width*d;T.height=q.height*d;k0=target();dirty=true}
const M0={tu:[52,-72],ta:[0,28],zhu:[0,0]};
function view(){const m=mode==='zhu'?[0,390+(-(H/2-100))/k0]:M0[mode],s=mode==='tu'?sc(Y):1;return[W0+(m[0]+cam.x)*s,H0+(m[1]+cam.y)*s,k0*cam.z]}
const verts=new Float32Array(nV*2);let boxes=[];
function drawLand(cx,cy,z){const g=cv.di.getContext('2d'),d=S.dpr();g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,W,H);const al=mode==='tu'?1:0;const f=tr&&tr.land?tr.land():al;if(f<=0)return;g.globalAlpha=f;
  const {k,t,s}=cur,a=k*nV,b=(k+1)*nV,c=NK*nV;for(let i=0;i<nV;i++){verts[i*2]=(W0+(lerp(V[a+i],V[b+i],t)-W0)*s-cx)*z+W/2;verts[i*2+1]=(H0+(lerp(V[c+a+i],V[c+b+i],t)-H0)*s-cy)*z+H/2}
  g.lineJoin='round';const p=new Path2D(),pick=new Path2D();boxes=[];
  for(let r=0;r<ri.length;r++){const q=ri[r]===sel||ri[r]===hov?pick:p;let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(let i=off[r];i<off[r+1];i++){const x=verts[i*2],y=verts[i*2+1];i===off[r]?q.moveTo(x,y):q.lineTo(x,y);if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}q.closePath();boxes.push([x0,y0,x1,y1])}
  g.lineWidth=5;g.strokeStyle='#b4c4ca';g.stroke(p);g.stroke(pick);g.fillStyle='#fbfaf6';g.fill(p);g.lineWidth=.8;g.strokeStyle='#c9cbc4';g.stroke(p);g.fillStyle='#fbdf9d';g.fill(pick);g.strokeStyle='#1e2540';g.lineWidth=1.2;g.stroke(pick);g.globalAlpha=1}
function hitC(px,py){if(mode!=='tu')return-1;for(let r=ri.length-1;r>=0;r--){const b=boxes[r];if(!b||px<b[0]||px>b[2]||py<b[1]||py>b[3])continue;let c=false;for(let i=off[r],j=off[r+1]-1;i<off[r+1];j=i++){const xi_=verts[i*2],yi=verts[i*2+1],xj=verts[j*2],yj=verts[j*2+1];if((yi>py)!==(yj>py)&&px<(xj-xi_)*(py-yi)/(yj-yi)+xi_)c=!c}if(c)return ri[r]}return-1}
const FZ=(g,px)=>g.font=`${px}px Manhei,"PingFang SC","Microsoft YaHei",sans-serif`;
function label(g,s,x,y,px,col,w){FZ(g,px);g.lineJoin='round';g.lineWidth=w||Math.max(3.5,px*.24);g.strokeStyle='rgba(251,250,246,.94)';g.strokeText(s,x,y);g.fillStyle=col||'#1e2540';g.fillText(s,x,y);g.lineWidth=px*.022;g.strokeStyle=col||'#1e2540';g.stroke;}
function drawText(cx,cy,z){const g=cv.zi.getContext('2d'),d=S.dpr();g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,W,H);if(tr&&performance.now()-tr.t0<1500)return;const SX=x=>(x-cx)*z+W/2,SY=y=>(y-cy)*z+H/2;g.textAlign='center';g.textBaseline='middle';
  if(mode==='tu'){const {k,t,s}=cur,L=D.lb,used=[],o=[...Array(NC).keys()].sort((a,b)=>pJ[b]-pJ[a]);
    for(const j of o){const p=(k*NC+j)*3,q=((k+1)*NC+j)*3;if(!L[p+2]&&!L[q+2])continue;const f=L[p+2]?(L[q+2]?t:0):1,x=SX(W0+(lerp(L[p],L[q],f)/Q-W0)*s),yy=SY(H0+(lerp(L[p+1],L[q+1],f)/Q-H0)*s),r=lerp(L[p+2],L[q+2],f)/Q*s*z;if(x<-40||x>W+40||yy<-20||yy>H+20)continue;
      let px=clamp(r*.62,0,34);const force=j===sel;if(px<9.5&&!force)continue;px=Math.max(12,px);FZ(g,px);const nm=NAME[j],w=g.measureText(nm).width/2+3,sub=px>=17;if(w>r*2.1&&!force&&px>13){px=Math.max(12,px*r*2.1/w);FZ(g,px)}
      const w2=g.measureText(nm).width/2+4,h2=px*(sub?1.15:.62);if(!force&&used.some(u=>Math.abs(u[0]-x)<u[2]+w2&&Math.abs(u[1]-yy)<u[3]+h2))continue;used.push([x,yy,w2,h2]);
      label(g,nm,x,yy-(sub?px*.42:0),px,'#1e2540');if(sub)label(g,ren(pJ[j]).replace(/[ ,]/g,''),x,yy+px*.55,px*.66,'#1e2540')}}
  else if(mode==='ta'){for(let a=0;a<=100;a+=10){const y=SY(H0+400-a*8);g.fillStyle='#5b6277';g.textAlign='left';FZ(g,15);g.fillText(a+(a===0?' 岁':''),SX(W0-490)-2,y);g.strokeStyle='rgba(30,37,64,.16)';g.lineWidth=1;g.setLineDash([2,4]);g.beginPath();g.moveTo(SX(W0-462),y+1);g.lineTo(SX(W0+490),y+1);g.stroke();g.setLineDash([])}
    g.textAlign='center';label(g,'男',SX(W0-240),SY(H0+400)+24,22);label(g,'女',SX(W0+240),SY(H0+400)+24,22)}
  else{const c=RG.map(()=>0);for(let j=0;j<NC;j++)c[RI[j]]+=pJ[j];ZH.forEach((r,b)=>{const x=SX(ZX(b)+COLW*3.05),y=SY(H0+390);label(g,RG[r][0],x,y+20,clamp(z*30,12,24));label(g,ren(c[r],c[r]>1e6?1:undefined),x,y+20+clamp(z*30,12,24)*1.15,clamp(z*24,11,18),'#5b6277')})}}
function step(now){let mv=false;const kt=target();if(Math.abs(kt-k0)>kt*.002){k0+=(kt-k0)*(tr?.09:.25);mv=true}else k0=kt;
  if(tr){const T=(now-tr.t0)/1000;let live=false;for(let i=0;i<nX;i++){if(!ta[i]&&CR.a[i]<.01){CR.x[i]=tx[i];CR.y[i]=ty[i];continue}const u=clamp((T-tr.d[i])/1.9,0,1),e=u<.5?2*u*u:1-2*(1-u)*(1-u);if(u<1)live=true;CR.x[i]=lerp(tr.x[i],tx[i],e);CR.y[i]=lerp(tr.y[i],ty[i],e);CR.f[i]=u>0&&u<1?1+(((T*7+i*.37)|0)%2):0;if(u>0&&u<1)CR.flip[i]=tx[i]<tr.x[i]?-1:1}if(!live){tr=null;CR.f.fill(0);textDirty=true}mv=true}
  else{const ez=mode==='tu'?1:.2;for(let i=0;i<nX;i++){if(ez===1||CR.a[i]<.02){CR.x[i]=tx[i];CR.y[i]=ty[i]}else{const dx=tx[i]-CR.x[i],dy=ty[i]-CR.y[i];if(dx*dx+dy*dy>.05){CR.x[i]+=dx*ez;CR.y[i]+=dy*ez;mv=true}else{CR.x[i]=tx[i];CR.y[i]=ty[i]}}}}
  for(let i=0;i<nX;i++){const e=ta[i]-CR.a[i];if(e>.01||e<-.01){CR.a[i]+=e*.22;mv=true}else CR.a[i]=ta[i];CR.h[i]=FH*(.45+.55*Math.min(1,CR.a[i]*3))}
  return mv}
let textDirty=true,last=0,need=true;
function frame(now){const dt=Math.min(60,now-last);last=now;
  if(play){const u=toU(Y)+dt/62000;if(u>=1){setPlay(false);setY(2100)}else setY(fromU(u))}
  if(dirty||need||tr){if(dirty){layout();hud()}dirty=false;const mv=step(now);need=mv;const v=view();CR.cam=v;drawLand(...v);CR.draw();drawText(...v)}
  requestAnimationFrame(frame)}
// 时间轴
const AX=[[-10000,0],[0,.11],[1000,.185],[1800,.31],[1950,.47],[2026,.745],[2100,1]];
const toU=y=>{let k=0;while(k<AX.length-2&&AX[k+1][0]<=y)k++;return lerp(AX[k][1],AX[k+1][1],(y-AX[k][0])/(AX[k+1][0]-AX[k][0]))},fromU=u=>{u=clamp(u,0,1);let k=0;while(k<AX.length-2&&AX[k+1][1]<=u)k++;return lerp(AX[k][0],AX[k+1][0],(u-AX[k][1])/(AX[k+1][1]-AX[k][1]))};
let trk=null;function drawTrack(){const c=$('#track canvas'),g=c.getContext('2d'),d=S.dpr(),w=c.width/d,h=c.height/d,P=8,ww=w-P*2,base=h-19;
  if(!trk||trk.w!==c.width){trk=document.createElement('canvas');trk.width=c.width;trk.height=c.height;trk.w=c.width;const q=trk.getContext('2d');q.scale(d,d);const n=Math.floor(ww/2),R=RG.map(()=>new Float32Array(n+1));for(let i=0;i<=n;i++){const y=fromU(i/n);for(let j=0;j<NC;j++)R[RI[j]][i]+=popJ(j,y)}const ac=new Float32Array(n+1),top=h<70?10:20,k=(base-top)/1.04e7;
    ZH.forEach(r=>{q.beginPath();for(let i=0;i<=n;i++)q.lineTo(P+i/n*ww,base-ac[i]*k);for(let i=0;i<=n;i++)ac[i]+=R[r][i];for(let i=n;i>=0;i--)q.lineTo(P+i/n*ww,base-ac[i]*k);q.fillStyle=RG[r][1];q.fill()});
    q.fillStyle='rgba(236,238,236,.42)';q.fillRect(P+toU(2026)*ww,0,w,base);q.fillStyle='#1e2540';q.fillRect(P,base,ww,1.2);q.font='12px "Noto Sans SC",sans-serif';q.textAlign='center';q.fillStyle='#4b5268';
    (w<560?[-10000,1000,1800,1950,2026,2100]:[-10000,0,1000,1500,1800,1900,1950,1975,2000,2026,2050,2075,2100]).forEach(y=>{const x=P+toU(y)*ww;q.fillRect(x-.5,base,1,4);q.textAlign=y===2100?'right':y===-10000?'left':'center';q.fillText(y===-10000?'前10000':y===-5000?'前5000':y===0?'公元1':y===2026?'今天':y,x+(y===2100?6:y===-10000?-6:0),h-3)});
    if(h>=70){q.textAlign='center';q.fillStyle='#1e2540';[[1,'西汉户口'],[1348,'黑死病'],[1798,'十亿'],[1927,'二十亿'],[1960,'三十亿'],[1987,'五十亿'],[2011,'七十亿'],[2037,'九十亿'],[2084,'顶点']].forEach(([y,s])=>q.fillText(s,P+toU(y)*ww,12))}}
  g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);g.drawImage(trk,0,0);g.scale(d,d);const x=P+toU(Y)*ww;g.fillStyle='#1e2540';g.fillRect(x-1,h<70?6:16,2,base-(h<70?6:16));Ren.figure(g,Y<1950?9:5,x,base+1,h<70?17:22,'#e4432b',play?1+((performance.now()/160|0)%2):0,'#eceeec')}
const show=y=>y<0?Math.round(y/100)*100:y<1500?Math.round(y/10)*10||1:Math.round(y);
let hudY=null;function hud(){const y=show(Y);if(play&&hudY===y){drawTrack();return}hudY=y;$('#yy').innerHTML=y<0?`前${-y}<small>年</small>`:`${y}<small>年</small>`;
  const T=total(Y);$('#yp').innerHTML=`<em>${ren(T,T>=1e6?1:2)}人</em><br>一个小人是一百万人${y>2026?'，这里是联合国的推算':''}`;drawTrack();if(tab==='now')now();else if(tab==='one')one();else if(tab==='all')all();legend();
  $$('#tint button').forEach(b=>b.disabled=Y<1950&&b.dataset.v!=='reg'&&b.dataset.v!=='age')}
function setY(y){Y=clamp(y,-10000,2100);if(mode==='ta'&&Y<1950){Y=1950}dirty=true}
function setPlay(p){play=p;$('#play').innerHTML=p?STOP:PLAY;$('#play').setAttribute('aria-label',p?'停':'播放');last=performance.now();if(!p){Y=show(Y);hudY=null;dirty=true;hash()}}
function setMode(m){if(m===mode)return;if(m==='ta'&&Y<1950){Y=1950}mode=m;press($('#mode'),m);cam.x=cam.y=0;cam.z=1;const now=performance.now();tr={t0:now,x:CR.x.slice(),y:CR.y.slice(),d:Float32Array.from({length:nX},(_,i)=>((i*PHI)%1)*.9)};if(m!=='tu')tr.land=()=>clamp(1-(performance.now()-now)/500,0,1);else tr.land=()=>clamp((performance.now()-now-1300)/900,0,1);hov=-1;dirty=true;hash()}
// 右栏
let tab='now';const body=$('#body');
function setTab(t){tab=t;$$('#tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.t===t));body.scrollTop=0;({now,all,one,how})[t]()}
$('#tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(b)setTab(b.dataset.t)});
function younger(y,a){cumAt(0,y);const f=Math.floor(a/5),r=a/5-f;let s=0;for(const b of [0,21]){const c0=cum[b];s+=cum[b+f]-c0+(cum[b+f+1]-cum[b+f])*r}return s}
function now(){const y=show(Y),e=SHI.filter(s=>s[0]<=Math.max(y,-10000)).pop();let h=`<p class="q">${yr(e[0])}${SHI[SHI.indexOf(e)+1]?'–'+yr(SHI[SHI.indexOf(e)+1][0]).replace('公元前 ','前 '):''}</p><h2>${e[1]}</h2><p class="big">${e[2]}</p>`;
  if(Y>=1950){const b=gv(G.births,0,Y),d=gv(G.deaths,0,Y);
    if(Me.year){const a=y-Me.year;h+=a<0?`<div class="card"><p>${y} 年，你还没有出生。</p></div>`:`<div class="card"><p>${y} 年，你 <b>${a}</b> 岁。全世界每一百个人里，<b>${nf(younger(Y,a+.5)*100)}</b> 个比你小。</p><p><label class="ck"><input type="checkbox" id="only"${only?' checked':''}>只看和你同岁的人</label></p></div>`}
    h+=`<div class="nums"><div><b>${nf(b/525.6)}</b><span>每分钟出生</span></div><div><b>${nf(d/525.6)}</b><span>每分钟死去</span></div><div><b>${(gv(G.tfr,0,Y)/1000).toFixed(2)}</b><span>一个妇女平均生几个</span></div><div><b>${(gv(G.e0,0,Y)/100).toFixed(1)}<small>岁</small></b><span>平均能活到</span></div><div><b>${(gv(G.med,0,Y)/100).toFixed(1)}<small>岁</small></b><span>一半人比这个年轻</span></div><div><b>${nf(gv(G.old,0,Y)/100,1)}<small>%</small></b><span>65 岁以上</span></div></div>`}
  else if(Me.year)h+=`<p class="q">你还要等 ${Me.year-y} 年才出生。</p>`;
  const o=[...Array(NC).keys()].sort((a,b)=>pJ[b]-pJ[a]).slice(0,12),mx=pJ[o[0]];h+=`<h3>人最多的十二处 <span class="q">按今天的国界</span></h3><div class="bars">`+o.map(j=>`<button data-j="${j}">${NAME[j]}</button><i style="width:${pJ[j]/mx*100}%;background:${RG[RI[j]][1]}"></i><s>${ren(pJ[j])}</s>`).join('')+'</div>';
  if(Y<1950)h+='<p class="q">1950 年以前的数是后人估的，越早越粗。中国取自《中国人口史》各卷和相关研究的约数，别处取自 HYDE 与 Gapminder。</p>';
  body.innerHTML=h;const c=$('#only');if(c)c.onchange=()=>{only=c.checked;dirty=true}}
let sortK='pop';function all(){const y=clamp(show(Y),1950,2100),K={pop:['人口',j=>popJ(j,y),v=>ren(v)],med:['年龄中位',j=>gv(G.med,gi[j],y)/100,v=>v.toFixed(1)+' 岁'],tfr:['生育率',j=>gv(G.tfr,gi[j],y)/1000,v=>v.toFixed(2)],e0:['寿命',j=>gv(G.e0,gi[j],y)/100,v=>v.toFixed(1)+' 岁'],gr:['一年涨落',j=>(gv(G.births,gi[j],y)-gv(G.deaths,gi[j],y)+gv(G.mig,gi[j],y))/popJ(j,y)*100,v=>(v>0?'+':'')+v.toFixed(2)+'%'],mig:['迁入迁出',j=>gv(G.mig,gi[j],y),v=>(v>0?'+':'−')+ren(Math.abs(v))]};
  const k=K[sortK],l=[...Array(NC).keys()].map(j=>[j,k[1](j)]).sort((a,b)=>b[1]-a[1]);
  body.innerHTML=`<div class="seg" style="flex-wrap:wrap;margin-bottom:10px">${Object.entries(K).map(([a,b])=>`<button data-k="${a}" aria-pressed="${a===sortK}">${b[0]}</button>`).join('')}</div><p class="q">${y} 年，${NC} 个国家和地区，从大到小。人口不到三十万的没有画。</p><ul class="list">${l.map(([j,v],n)=>`<li${j===sel?' class="now"':''}><button data-j="${j}"><i style="background:${RG[RI[j]][1]}"></i><em style="width:2.2em">${n+1}</em><b>${NAME[j]}</b><s>${k[2](v)}</s></button></li>`).join('')}</ul>`}
function pyr(ci,y){cumAt(ci,y);let mx=0;const v=[];for(let g=0;g<42;g++){v.push(cum[g+1]-cum[g]);mx=Math.max(mx,v[g])}let h='';for(let g=0;g<21;g++){const Yy=(20-g)*8,c=Ren.AGE[Ren.band(g*5+2)];h+=`<rect x="${172-v[g]/mx*150}" y="${Yy}" width="${v[g]/mx*150}" height="7" fill="${c}"/><rect x="${188}" y="${Yy}" width="${v[21+g]/mx*150}" height="7" fill="${c}"/>`;if(g%4===0)h+=`<text x="180" y="${Yy+7}" text-anchor="middle">${g*5}</text>`}return`<svg viewBox="0 0 360 172" style="display:block;width:100%;font:9.5px var(--sans);fill:#5b6277">${h}<text x="30" y="12" style="font-size:12px">男</text><text x="318" y="12" style="font-size:12px">女</text></svg>`}
function one(){if(sel<0){body.innerHTML='<h2>点一个国家</h2><p>在地图上点一下，或者在上面的框里找。放大以后，可以把指针停在一个小人身上，看这一百万人是谁。</p>';return}
  const j=sel,g=gi[j],y=show(Y),k=Y>=1950;let h=`<h2>${NAME[j]}</h2>`;const p=popJ(j,Y),o=[...Array(NC).keys()].filter(a=>popJ(a,Y)>p).length+1;
  h+=`<p>${y<0?'公元前 '+(-y):y} 年，<b>${ren(p)}</b> 人，排第 ${o}${p<500?'。不到五十万，画不出一个小人':`，站着 ${nJ[j]} 个小人`}。</p>`;
  if(k){const f=(A,s)=>gv(A,g,Y)/(s||1),b=f(G.births),d=f(G.deaths),m=f(G.mig);h+=`<div class="nums"><div><b>${ren(b)}</b><span>这一年出生</span></div><div><b>${ren(d)}</b><span>这一年死去</span></div><div><b>${m>=0?'+':'−'}${ren(Math.abs(m))}</b><span>净迁入</span></div><div><b>${f(G.tfr,1000).toFixed(2)}</b><span>一个妇女平均生几个</span></div><div><b>${f(G.e0,100).toFixed(1)}<small>岁</small></b><span>平均能活到</span></div><div><b>${f(G.med,100).toFixed(1)}<small>岁</small></b><span>一半人比这个年轻</span></div></div>`;
    const r=(A,s)=>Array.from(A.subarray(g*NY,g*NY+NY),v=>v/(s||1)),u=Math.max(...r(G.pop))>1e5?[1e5,'亿']:[10,'万'],q=Math.max(...r(G.births),...r(G.deaths))>=30?[10,'万']:[1,'千'];
    h+=`<h3>年龄</h3>${pyr(ni[j],Y)}<h3>人口 <span class="q">${u[1]}</span></h3>${spark([{v:r(G.pop,u[0]),c:RG[RI[j]][1],w:2.6}],{x0:1950,x1:2100,now:y,split:2026})}<h3><span style="color:var(--red)">出生</span>与死亡 <span class="q">${q[1]}</span></h3>${spark([{v:r(G.births,q[0]),c:'#e4432b'},{v:r(G.deaths,q[0]),c:'#1e2540'}],{x0:1950,x1:2100,now:y,split:2026})}<h3>一个妇女平均生几个</h3>${spark([{v:r(G.tfr,1000),c:'#e4432b'}],{x0:1950,x1:2100,now:y,split:2026})}<h3>平均能活到</h3>${spark([{v:r(G.e0,100),c:'#2c68ae'}],{x0:1950,x1:2100,now:y,split:2026,min:Math.max(0,Math.min(40,Math.min(...r(G.e0,100))-3)),max:95})}<p style="margin-top:14px"><a class="btn" href="shanhe.html#g=${CODE[j]}">看它的山河</a><a class="btn" href="tuiyan.html#g=${CODE[j]}">推演它的将来</a></p>`}
  else{const v=[];for(let i=0;i<=120;i++)v.push(popJ(j,lerp(0,1950,i/120))/1e4);h+=`<h3>公元以来的人口 <span class="q">千万</span></h3>${spark([{v,c:RG[RI[j]][1],w:2.6,st:1950/120}],{x0:0,x1:1950,tx:[0,500,1000,1500,1950],now:y>=0?y:null})}<p class="q">1950 年以后才有年龄、出生和死亡。</p>`}
  body.innerHTML=h}
function how(){body.innerHTML=`<h2>怎么看这张图</h2><p>人口学的疆域就是人。这里把全世界的人缩小一百万倍，请他们站到地图上：<b>一个小人是一百万人</b>，男女、年纪都照当年的比例。</p><p><b>陆地的大小就是人数。</b>1950 年以后，每个国家的面积严格等于它的人口，陆地随总人口长大；1950 年以前人太少，陆地停在 1950 年的大小，空出来的地方就是空着。</p><p><b>站法像照合影：</b>每个国家里，孩子站前排，老人站后排。站在哪一排只说明年纪，和他住在南边北边没有关系。</p><p>拖下面的时间轴，或者按播放。滚轮、双指放大，看清一个个人；点一个国家看它的来龙去脉。右上角可以让所有人重新站队：站成一座金字塔，或者按地方站成柱子。</p><p>顶上填进你哪年生，后面几页都会认得你。</p><h3>别的几页</h3><p><a href="zhongjia.html">众家</a>：研究人口的人和他们的想法，也站成一群。<br><a href="shanhe.html">山河</a>：每个国家的人口都是一座山，灾荒是沟，婴儿潮是岭。<br><a href="yisheng.html">一生</a>：一千个同一年生的人，一起往前走。<br><a href="qulai.html">去来</a>：三亿移民，一键回家。<br><a href="tuiyan.html">推演</a>：自己定生育率，看一百年后。<br><a href="dutu.html">读图</a>：从这些数据里算出来的事，和这套图怎么做的。</p><h3>当心</h3><p class="q">1950 年起的数来自联合国《世界人口展望 2024》，指当年年底；2024 年以后是中方案推算，不是预言。1950 年以前是历史学家估的，误差可以到三成以上。国界一律按今天的，变形以后不能用来认边界，也不表示对任何争议的看法。香港、澳门、台湾在联合国的表里单列。</p>`}
body.addEventListener('click',e=>{const b=e.target.closest('[data-j]'),k=e.target.closest('[data-k]');if(b)pick(+b.dataset.j);else if(k){sortK=k.dataset.k;all()}});
function pick(j){sel=j;dirty=true;if(j>=0)setTab('one');hash()}
function legend(){const L=$('#legend');if(tint==='age'){if(Y<1950){L.innerHTML='<span class="k"><i style="background:#7a7f8e"></i>1950 年以前，没有各国的年龄</span>';return}cumAt(0,Y);const s=Array(6).fill(0);for(let g=0;g<42;g++)s[Ren.band((g%21)*5+2)]+=cum[g+1]-cum[g];L.innerHTML=Ren.AGEN.map((n,i)=>`<span class="k" data-f="${i}">${n}<b style="font-weight:700">${Math.round(s[i]*100)}%</b></span>`).join('');$$('[data-f]',L).forEach(e=>{const i=+e.dataset.f;e.prepend(Ren.svgFigure([1,4,5,6,7,8][i],25,Ren.AGE[i],0))})}
  else if(tint==='reg'){L.innerHTML=RG.map(r=>`<span class="k"><i style="background:${r[1]}"></i>${r[0]}</span>`).join('')}
  else if(tint==='tfr'){L.innerHTML=(Y<1950?'':TB.map(r=>`<span class="k"><i style="background:${r[2]}"></i>${r[1]}</span>`).join(''))}
  else L.innerHTML='<span class="k"><i style="background:#2c68ae"></i>男</span><span class="k"><i style="background:#e4432b"></i>女</span>'}
// 操作
const PZ=panzoom(cv.zi,cam,{min:.8,max:26,scale:()=>k0*(mode==='tu'?sc(Y):1),change:()=>{need=true},clamp:c=>{c.x=clamp(c.x,-900,900);c.y=clamp(c.y,-560,560)},
  hover:(p,e)=>{const px=p[0]+W/2,py=p[1]+H/2,v=view(),z=v[2];let f=-1;if(FH*z>=24){let bd=1e9;const wx=(p[0])/z+v[0],wy=p[1]/z+v[1];for(let i=0;i<nX;i++){if(CR.a[i]<.5)continue;const dx=Math.abs(CR.x[i]-wx),dy=CR.y[i]-wy;if(dx<4&&dy>-1&&dy<FH*.98&&dy+dx*2<bd){bd=dy+dx*2;f=i}}}
    if(f>=0){const j=xi[f],a=age[f]|0;tip(a>=0&&Y>=1950?`<b>一百万个${a<100?a:'百'}岁上下的${NAME[j]}${a<15?(fem[f]?'女孩':'男孩'):fem[f]?'女人':'男人'}</b><br><em>${show(Y)} 年</em>`:`<b>一百万个住在今天${NAME[j]}一带的人</b>`,e);cv.zi.classList.add('on');if(hov!==-1){hov=-1;need=true}return}
    const j=tr?-1:hitC(px,py);cv.zi.classList.toggle('on',j>=0);if(j!==hov){hov=j;need=true}if(j<0)return tip();const g=gi[j];tip(`<b>${NAME[j]}</b>　${ren(pJ[j])}人${Y>=1950?`<br><em>生育率 ${(gv(G.tfr,g,Y)/1000).toFixed(2)}，一半人不到 ${(gv(G.med,g,Y)/100).toFixed(0)} 岁</em>`:''}`,e)},
  leave:()=>{tip();if(hov>=0){hov=-1;need=true}},tap:p=>{const j=hitC(p[0]+W/2,p[1]+H/2);pick(j===sel?-1:j)}});
$('#zoom').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const z=+b.dataset.z;if(z)PZ.zoom(z);else{cam.x=cam.y=0;cam.z=1;need=true}});
seg($('#mode'),setMode);seg($('#tint'),v=>{tint=v;dirty=true;hudY=null;hash()});
const tk=$('#track');let td=false;const tu=e=>{const r=tk.getBoundingClientRect();setY(show(fromU((e.clientX-r.left-8)/(r.width-16))))};tk.addEventListener('pointerdown',e=>{td=true;tk.setPointerCapture(e.pointerId);if(play)setPlay(false);tu(e)});tk.addEventListener('pointermove',e=>td&&tu(e));tk.addEventListener('pointerup',()=>{td=false;hash()});tk.addEventListener('pointercancel',()=>td=false);
$('#play').onclick=()=>{if(!play&&Y>=2099)Y=mode==='ta'?1950:-10000;setPlay(!play)};
addEventListener('keydown',e=>{if(/INPUT|SELECT/.test(e.target.tagName))return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){const s=e.key==='ArrowRight'?1:-1,q=Y<0?500:Y<1500?50:Y<1950?10:1;setY(show(Y+s*q));hash();e.preventDefault()}else if(e.key===' '&&e.target.tagName!=='BUTTON'){$('#play').click();e.preventDefault()}});
const q=$('#q'),sug=$('#sug');q.oninput=()=>{const s=q.value.trim();if(!s){sug.hidden=true;return}const l=[...Array(NC).keys()].filter(j=>NAME[j].includes(s)).sort((a,b)=>(NAME[a].startsWith(s)?0:1)-(NAME[b].startsWith(s)?0:1)||popJ(b,2026)-popJ(a,2026)).slice(0,10);sug.innerHTML=l.map((j,i)=>`<button data-j="${j}" class="${i?'':'on'}">${NAME[j]}<span>${ren(popJ(j,Y))}</span></button>`).join('')||'<button disabled>没有找到</button>';sug.hidden=false};
sug.onclick=e=>{const b=e.target.closest('[data-j]');if(b){pick(+b.dataset.j);sug.hidden=true;q.value=''}};q.onkeydown=e=>{if(e.key==='Enter'){const b=$('.on',sug);b&&b.click()}else if(e.key==='Escape')sug.hidden=true};document.addEventListener('click',e=>{if(!e.target.closest('.find'))sug.hidden=true});
function hash(){const p=[];if(show(Y)!==2026)p.push('y='+show(Y));if(mode!=='tu')p.push('m='+mode);if(tint!=='age')p.push('c='+tint);if(sel>=0)p.push('g='+CODE[sel]);history.replaceState(null,'',p.length?'#'+p.join('&'):location.pathname+location.search)}
function read(){const p=new URLSearchParams(location.hash.slice(1));if(p.get('y'))Y=clamp(+p.get('y')||2026,-10000,2100);if(['ta','zhu'].includes(p.get('m'))){mode=p.get('m');if(mode==='ta')Y=Math.max(1950,Y);press($('#mode'),mode)}if(p.get('c')){tint=p.get('c');press($('#tint'),tint)}if(p.get('g')){const j=CODE.indexOf(+p.get('g'));if(j>=0){sel=j;tab='one'}}}
Me.on.push(()=>{hudY=null;dirty=true});read();$('#play').innerHTML=PLAY;addEventListener('resize',resize);resize();k0=target();setTab(tab);requestAnimationFrame(frame);document.fonts.ready.then(()=>{trk=null;hudY=null;dirty=true});document.fonts.load('20px Manhei','人').then(()=>{need=true});
window.J={setY,setMode,setPlay,cam,go(o){Object.assign(cam,o);need=true},get Y(){return Y},pick,CODE,busy:()=>!!tr||need,bench(){const o={},t=(k,f)=>{const a=performance.now();for(let i=0;i<10;i++)f();o[k]=+((performance.now()-a)/10).toFixed(2)};const v=view();t('排',()=>{Y+=.01;layout()});t('走',()=>step(performance.now()));t('地',()=>drawLand(...v));t('画人',()=>CR.draw());t('字',()=>drawText(...v));t('右栏',()=>{hudY=null;hud()});t('轴',drawTrack);return o}};
})();

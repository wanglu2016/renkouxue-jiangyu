/* 推演：队列要素法，在浏览器里现算 */
(async function(){
'use strict';
const {$,$$,Me,unbao,script,nf,ren,panzoom,lerp,clamp}=S,A=101,T0=2026,T1=2200;
const G=await unbao('guo'),QJ=await unbao('qujian'),NY=151,PLAY='<svg viewBox="0 0 16 16"><path d="M3 1l12 7-12 7z"/></svg>',STOP='<svg viewBox="0 0 16 16"><path d="M2 1h4v14H2zM10 1h4v14h-4z"/></svg>';
let gi=G.meta.code.indexOf(156),d=null,Y=2026,play=false,un=null,mine=null,kept=[],unit=200,need=true,last=0,dirty=true;
const o={pre:'un',tfr:1.02,yrs:0,mort:1,add:0,noM:false,ret:60};
const KM=84,SL=102*2*KM,cR=$('#ren'),cZ=$('#zi');let CR;try{CR=new Ren.Crowd(cR,SL,[.975,.97,.95,1])}catch(e){$('main').insertAdjacentHTML('beforeend','<div class="wait">这个浏览器不支持 WebGL2</div>');return}
CR.a.fill(0);const cam={x:0,y:0,z:1};let W=1,H=1;
const gt=y=>G.tfr[gi*NY+clamp(y,1950,2100)-1950]/1000,U=[.02,.05,.1,.2,.5,1,2,5,10,20,50,100,200,500,1000,2000];
const UNo={from:T0,to:T1,tfr:y=>gt(y),mort:y=>y,mig:()=>({k:1})};
function opts(){const base=gt(T0),t=y=>o.pre==='un'?gt(y):o.yrs<=0||y-T0>=o.yrs?o.tfr:lerp(base,o.tfr,(y-T0)/o.yrs);return{from:T0,to:T1,tfr:t,mort:y=>T0+(y-T0)*o.mort,mig:()=>({k:o.noM?0:1,add:o.add*10}),fert:y=>y}}
const PRE=[['un','照联合国',()=>({})],['bu','明天起每家正好补上',()=>({tfr:2.1})],['ting','生育率停在今天',()=>({tfr:+gt(T0).toFixed(2)})],['han','像 2023 年的韩国',()=>({tfr:.72})],['san','家家三个孩子',()=>({tfr:3})],['70','回到 1970 年的生法',()=>({tfr:+gt(1970).toFixed(1)})],['guan','没有人进出',()=>({noM:true,keep:1})],['shou','寿命不再变长',()=>({mort:0,keep:1})],['chang','寿命长得快一倍',()=>({mort:2,keep:1})]];
function pre(k){const p=PRE.find(q=>q[0]===k)[2]();o.pre=k==='un'||p.keep?'un':'my';o.on=k;o.tfr=p.tfr??+gt(T0).toFixed(2);o.yrs=0;o.mort=p.mort??1;o.add=0;o.noM=!!p.noM;calc();panel()}
// 任一年的分年龄人数：历史用联合国的，以后用推算
function P(r,y,s,a){if(a<0||a>100)return 0;if(y<=T0)return y<1949?0:d.P[((y-1949)*2+s)*A+a];return r.P[y-T0][s][a]}
function calc(){mine=Suan.run(d,opts());dirty=need=true}
async function load(i){gi=i;const c=G.meta.code[i];if(!BAO['g'+c]&&!load[c])await script(`assets/g/${c}.js`);d=load[c]||(load[c]=Suan.open(await unbao('g'+c)));un=Suan.run(d,UNo);kept=[];
  let mx=0;for(let y=1950;y<=2100;y+=2)for(let s=0;s<2;s++)for(let a=0;a<100;a++)mx=Math.max(mx,P(un,y,s,a));unit=U.find(u=>mx/u<=79)||2000;if(!o.on||o.on==='un')pre('un');else pre(o.on);hash()}
// 小人：按出生年编号，一岁一层往上走
function people(){const y0=Math.min(T1-1,Math.floor(Y)),f=Y-y0;let w=0;for(let k=0;k<102;k++){ // 每个槽固定对应一代人
    let c=y0+1-((y0+1-k)%102+102)%102;const a=y0-c;for(let s=0;s<2;s++){const n0=P(mine,y0,s,a)/unit,n1=P(mine,y0+1,s,a+1)/unit,n=(a<0?n1:a>=100?n0*(1-f):lerp(n0,n1,f)),ag=a+f,b=Math.max(0,ag);const o_=(k*2+s)*KM,kd=Ren.kind(b,s),cl=Ren.AGER[Ren.band(b)],yy=400-(ag)*8;
      for(let j=0;j<KM;j++){const i=o_+j,v=clamp(n-j,0,1);CR.a[i]=v<.5?(v<.02?0:v*.5):1;if(!v){continue}CR.a[i]*=a<0?f:1;CR.x[i]=(s?1:-1)*(j*6.6+7);CR.y[i]=yy;CR.h[i]=15;CR.t[i]=kd;CR.f[i]=play?1+(((Y*3.2+(k+j)*.5)|0)%2):0;CR.color(i,cl);CR.flip[i]=s?1:-1;w++}}}}
const FZ=(g,p)=>g.font=`${p}px Manhei,"PingFang SC","Microsoft YaHei",sans-serif`;
function view(){const k=Math.min(W/1090,(H-10)/1000);return[cam.x,cam.y+28,k*cam.z]}
function over(v){const g=cZ.getContext('2d'),D=S.dpr();g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,W,H);const X=x=>(x-v[0])*v[2]+W/2,YY=y=>(y-v[1])*v[2]+H/2;
  for(let a=0;a<=100;a+=10){const y=YY(400-a*8);g.fillStyle='#5b6277';FZ(g,W<600?12:15);g.textAlign=W<600?'right':'left';g.textBaseline='middle';g.fillText(a+(a||W<600?'':' 岁'),W<600?W-4:X(516),y);g.strokeStyle='rgba(30,37,64,.17)';g.setLineDash([2,4]);g.beginPath();g.moveTo(X(-488),y+1);g.lineTo(X(510),y+1);g.stroke();g.setLineDash([])}
  // 联合国中方案的轮廓
  if(o.on!=='un'&&Y>T0){const y0=Math.round(Y);g.strokeStyle='#1e2540';g.lineWidth=1.6;for(let s=0;s<2;s++){g.beginPath();for(let a=0;a<=100;a++){const x=(s?1:-1)*(P(un,y0,s,a)/unit*6.6+4);g.lineTo(X(x),YY(400-(a-.45)*8));g.lineTo(X(x),YY(400-(a+.55)*8))}g.stroke()}g.textAlign='left';g.fillStyle='#1e2540';FZ(g,15);const xx=P(un,y0,1,38)/unit*6.6+12;g.lineWidth=4;g.strokeStyle='#cbd8dc';g.strokeText('照联合国',X(xx),YY(400-38*8));g.fillText('照联合国',X(xx),YY(400-38*8))}
  const yr=YY(400-(o.ret-.45)*8);g.strokeStyle='#e4432b';g.lineWidth=1.5;g.beginPath();g.moveTo(X(-488),yr);g.lineTo(X(510),yr);g.stroke();g.fillStyle='#e4432b';g.textAlign='left';FZ(g,W<600?13:16);g.lineWidth=4;g.strokeStyle='#cbd8dc';g.strokeText(`${o.ret} 岁退休`,W<600?5:X(-488),yr-11);g.fillText(`${o.ret} 岁退休`,W<600?5:X(-488),yr-11);
  g.textAlign='center';FZ(g,20);g.fillStyle='#1e2540';g.fillText('男',X(-250),YY(400)+20);g.fillText('女',X(250),YY(400)+20);
  if(Me.year){const a=Y-Me.year;if(a>=0&&a<=100){const y=YY(400-a*8)-4;for(const s of[-1,1]){const n=P(mine,Math.floor(Y),s>0?1:0,Math.floor(a))/unit,x=X(s*(n*6.6+16));g.fillStyle='#1e2540';g.beginPath();g.moveTo(x,y);g.lineTo(x+s*10,y-6);g.lineTo(x+s*10,y+6);g.fill();g.textAlign=s>0?'left':'right';FZ(g,17);g.fillText('你这一代',x+s*15,y)}}}}
// 下面的人口曲线
const X0=1950;let mxP=1;function chart(){const c=$('#track canvas'),g=c.getContext('2d'),D=S.dpr(),w=c.width/D,h=c.height/D,L=44,R=12,T=10,B=h-20;g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,w,h);const pop=r=>y=>y<=T0?G.pop[gi*NY+y-1950]:r.pop[y-T0];
  let m=0;for(let y=X0;y<=T1;y++)m=Math.max(m,pop(un)(y),Math.min(pop(mine)(y),pop(un)(2026)*3.2),y<=2100&&y>=2024?QJ.hi[gi*77+y-2024]:0);kept.forEach(k=>k.v.forEach(v=>m=Math.max(m,Math.min(v,pop(un)(2026)*3.2))));mxP=m*1.05;
  const X=y=>L+(y-X0)/(T1-X0)*(w-L-R),V=v=>T+(1-v/mxP)*(B-T),big=mxP>1e5,st=[1,2,5,10].map(k=>k*10**Math.floor(Math.log10(mxP/3))).find(k=>mxP/k<=4)||mxP/3;g.font='12px "Noto Sans SC",sans-serif';g.textBaseline='middle';
  for(let v=0;v<=mxP;v+=st){g.strokeStyle='#d3d7d6';g.lineWidth=1;g.beginPath();g.moveTo(L,V(v));g.lineTo(w-R,V(v));g.stroke();g.fillStyle='#5b6277';g.textAlign='right';g.fillText(v?ren(v,v>=1e6?0:big?1:undefined).replace(/\.0(?= )/,'').replace(' ',''):'0',L-5,V(v))}
  g.textBaseline='alphabetic';[1950,2000,2026,2050,2100,2150,2200].forEach(y=>{g.textAlign=y===1950?'left':y===2200?'right':'center';g.fillStyle='#4b5268';g.fillText(y===2026?'今天':y,X(y),h-4)});
  g.fillStyle='rgba(44,104,174,.17)';g.beginPath();for(let y=2024;y<=2100;y++)g.lineTo(X(y),V(QJ.hi[gi*77+y-2024]));for(let y=2100;y>=2024;y--)g.lineTo(X(y),V(QJ.lo[gi*77+y-2024]));g.fill();
  const line=(f,a,b,col,lw,ds)=>{g.beginPath();for(let y=a;y<=b;y++)g.lineTo(X(y),V(Math.min(f(y),mxP*1.2)));g.strokeStyle=col;g.lineWidth=lw;g.setLineDash(ds||[]);g.stroke();g.setLineDash([])};g.save();g.beginPath();g.rect(L,T-6,w-L-R+2,B-T+7);g.clip();
  line(pop(un),2100,T1,'#2c68ae',1.4,[2,4]);line(pop(un),T0,2100,'#2c68ae',1.8);kept.forEach(k=>line(y=>k.v[y-T0],T0,T1,k.c,1.8));if(o.on!=='un')line(pop(mine),T0,T1,'#e4432b',3);line(pop(un),X0,T0,'#1e2540',2.8);g.restore();
  g.textAlign='right';kept.forEach((k,i)=>{g.fillStyle=k.c;g.fillText(k.n,w-R-4,clamp(V(Math.min(k.v[T1-T0],mxP)),T+10,B-6)-5)});
  const y=Math.round(Y);g.fillStyle='#1e2540';g.fillRect(X(Y)-.8,T-4,1.6,B-T+4);g.beginPath();g.arc(X(Y),V(Math.min(pop(mine)(y),mxP)),5,0,7);g.fillStyle='#e4432b';g.fill();g.strokeStyle='#fff';g.lineWidth=1.5;g.stroke();
  chart.X=X;chart.inv=x=>clamp(X0+(x-L)/(w-L-R)*(T1-X0),X0,T1)}
function resize(){const r=$('main').getBoundingClientRect(),D=S.dpr();W=r.width;H=r.height;cZ.width=W*D;cZ.height=H*D;CR.resize(W,H,D);const t=$('#track'),c=$('canvas',t);c.width=t.clientWidth*D;c.height=t.clientHeight*D;dirty=need=true}
const stat=(r,y)=>{let t=0,k=0,w=0,o_=0,m=0;for(let s=0;s<2;s++)for(let a=0;a<A;a++){const v=P(r,y,s,a);t+=v;if(a<15)k+=v;else if(a>=20&&a<o.ret)w+=v;if(a>=o.ret)o_+=v}let c=0,md=0;for(let a=0;a<A;a++){const v=P(r,y,0,a)+P(r,y,1,a);if(c+v>=t/2){md=a+(t/2-c)/v;break}c+=v}return{t,k:k/t,r:w/o_,o:o_/t,med:md}};
function hud(){const y=Math.round(Y),s=stat(mine,y),n=G.meta.name[gi];$('#yy').innerHTML=`${y}<small>年</small>`;$('#yp').innerHTML=`${n}　<em>${ren(s.t)}人</em><br>一个小人是 ${unit*1000>=1e4?nf(unit/10,unit<100&&unit%10?1:0)+' 万':nf(unit*1000)}人`;
  const e=$('#res');if(!e)return;const u=stat(un,y),b=y>T0?mine.births[y-T0-1]:y>=1950?G.births[gi*NY+y-1950]:0,q=y>T0?mine.deaths[y-T0-1]:G.deaths[gi*NY+y-1950],e0=y>T0?mine.e0[y-T0-1]:G.e0[gi*NY+y-1950]/100;
  e.innerHTML=`<div class="nums"><div><b>${ren(s.t)}</b><span>${y} 年的人口${y>T0&&o.on!=='un'?`，照联合国是 ${ren(u.t)}`:''}</span></div><div><b>${s.r.toFixed(1)}<small>个</small></b><span>20 到 ${o.ret-1} 岁的人，对一个退休的</span></div><div><b>${ren(b)}</b><span>这一年出生</span></div><div><b>${ren(q)}</b><span>这一年死去</span></div><div><b>${s.med.toFixed(1)}<small>岁</small></b><span>一半人比这个年轻</span></div><div><b>${e0.toFixed(1)}<small>岁</small></b><span>平均能活到</span></div></div>`}
// 找出人口涨落的拐点（起伏不到千分之六的不算）
function turns(p){const T=[0];let dir=0,ext=0;for(let i=1;i<p.length;i++){if(!dir){if(Math.abs(p[i]/p[0]-1)>.006){dir=p[i]>p[0]?1:-1;ext=i}}else if((p[i]-p[ext])*dir>0)ext=i;else if(Math.abs(p[i]/p[ext]-1)>.006){T.push(ext);dir=-dir;ext=i}}T.push(p.length-1);return[T,dir]}
function say(){const p=mine.pop,n=G.meta.name[gi],L=[],y=i=>T0+i,F=v=>'<b>'+ren(v)+'人</b>',[T]=turns(p),up=(a,b)=>p[b]>p[a],k=T.length;
  if(k===2)L.push(Math.abs(p[p.length-1]/p[0]-1)<.03?`${n}的人口差不多就停在今天的样子。`:`${n}的人口从今天起一直往${up(0,1)?'上':'下'}走，2100 年${up(0,1)?'到':'剩'} ${F(p[74])}，2200 年${up(0,1)?'到':'剩'} ${F(p[174])}。`);
  else if(k===3)L.push(up(0,T[1])?`人口再长 ${T[1]} 年，<b>${y(T[1])}</b> 年到顶，${F(p[T[1]])}；然后往下走，2200 年是 ${F(p[174])}。`:`人口先往下走，到 <b>${y(T[1])}</b> 年落到 ${F(p[T[1]])} 才掉头。`);
  else L.push(up(0,T[1])?`人口先涨到 <b>${y(T[1])}</b> 年的 ${F(p[T[1]])}，再落到 <b>${y(T[2])}</b> 年的 ${F(p[T[2]])}，然后又回头。`:`人口先落到 <b>${y(T[1])}</b> 年的 ${F(p[T[1]])}，再涨到 <b>${y(T[2])}</b> 年，然后又回头。`);
  if(o.on==='bu'){const t=gt(T0);if(t<1.9)L.push('一代人正好补上一代人，人口也不会马上站稳：从前哪几年生得多、哪几年生得少，都还刻在今天的年龄里，要晃上几十年。人口学管这叫<b>惯性</b>。');else if(t>2.4)L.push(`每家明天就只生 2.1 个，人口还是要再长 ${T[1]} 年，比今天多 ${nf((p[T[1]]/p[0]-1)*100)}%：以后二十年的父母，今天都已经出生了。人口学管这叫<b>惯性</b>。`)}
  if(o.on==='chang')L.push('人活得长，总数多一些，老人多得更多。寿命再怎么长，也改不了一代比一代少这个走向。');
  if(o.on==='guan'){const u=un.pop[74],m=p[74];L.push(`关上门，2100 年比照联合国的算法${m<u?'少':'多'} ${F(Math.abs(u-m))}。`)}
  if(o.on==='han'&&gt(T0)>.8)L.push('生育率 0.72，意思是每一代大约只有上一代的三分之一多一点。');
  return L.map(t=>`<p>${t}</p>`).join('')}
function panel(){const M=Math.max(1,Math.round(G.pop[gi*NY+76]/10*.012)),b=$('#body');b.innerHTML=`<h2>${G.meta.name[gi]}的将来</h2><div class="pre">${PRE.map(p=>`<button data-p="${p[0]}" aria-pressed="${o.on===p[0]}">${p[1]}</button>`).join('')}</div><div class="card" id="say">${say()}</div><div id="res"></div>
 <h3>自己来定</h3><div class="ro"><label for="r1">一个妇女平均生几个</label><b id="v1"></b><input id="r1" type="range" min=".3" max="7" step=".05"></div><div class="ro"><label for="r2">用多少年走到这个数</label><b id="v2"></b><input id="r2" type="range" min="0" max="60" step="1"></div><div class="ro"><label for="r3">寿命变长的快慢，联合国是 1</label><b id="v3"></b><input id="r3" type="range" min="0" max="3" step=".1"></div><div class="ro"><label for="r4">每年多进来（或少进来）的人</label><b id="v4"></b><input id="r4" type="range" min="${-M}" max="${M}" step="${Math.max(.1,+(M/60).toPrecision(1))}"></div><div class="ro"><label for="r5">多大年纪退休</label><b id="v5"></b><input id="r5" type="range" min="50" max="80" step="1"></div>
 <p style="margin-top:14px"><button class="btn" id="keep">留下这条线</button><button class="btn" id="copy">复制链接</button></p>
 <h3>算得准吗</h3><p class="q">用联合国自己的生育率、死亡率和迁移，照这里的算法从 2023 年推到 2100 年，175 个五十万人以上的国家和地区，总人口和联合国公布的中方案相差的中位数是 0.12%，中国是 0.04%。算法叫队列要素法：每一岁的人，每年长一岁，照死亡率减掉一些，照生育率添一些孩子，再加上进出的人。核对的程序在 <a href="https://github.com/wanglu2016/renkouxue-jiangyu/blob/main/tools/hedui.mjs">tools/hedui.mjs</a>。</p><p class="q">算得准，不等于料得准。推算只说“照这样下去会怎样”。蓝色的带子是联合国给的 95% 区间；2100 年以后是本图照原来的走势接着算的。${G.meta.code[gi]===156?'中国 2025 年实际出生 792 万，比联合国 2024 年版估计的少，所以“照联合国”偏乐观。':''}</p>`;
 vals();hud()}
function vals(){const mode=o.pre!=='un',t=mode?o.tfr:gt(T0);const s=(i,v,x)=>{$('#r'+i).value=v;$('#v'+i).textContent=x};s(1,t,mode?t.toFixed(2):'照联合国');s(2,o.yrs,o.yrs?o.yrs+' 年':'明天');s(3,o.mort,o.mort.toFixed(1)+' 倍');s(4,o.add,o.noM?'门关着':o.add?(o.add>0?'+':'−')+nf(Math.abs(o.add),Math.abs(o.add)<10?1:0)+' 万':'照联合国');s(5,o.ret,o.ret+' 岁')}
$('#body').addEventListener('input',e=>{const i=e.target.id,v=+e.target.value;if(i==='r1'){o.tfr=v;o.pre='my';o.on='my'}else if(i==='r2'){o.yrs=v;if(o.pre==='un'){o.pre='my';o.tfr=+$('#r1').value}o.on='my'}else if(i==='r3'){o.mort=v;o.on='my'}else if(i==='r4'){o.add=v;o.noM=false;o.on='my'}else if(i==='r5'){o.ret=v}else return;if(i!=='r5')calc();dirty=need=true;$('#say').innerHTML=say();$$('[data-p]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.p===o.on));vals();hash()});
const KC=['#3ea48f','#8e5ba6','#f08a24','#d9729b'];
$('#body').addEventListener('click',e=>{const p=e.target.closest('[data-p]');if(p){pre(p.dataset.p);hash();if(Y<=T0&&!play){Y=T0;setPlay(true)}}else if(e.target.id==='keep'){const n=PRE.find(q=>q[0]===o.on);kept.push({v:mine.pop.slice(),c:KC[kept.length%4],n:n?n[1]:`生 ${o.tfr.toFixed(2)} 个`});if(kept.length>4)kept.shift();dirty=need=true}else if(e.target.id==='copy'){hash();navigator.clipboard&&navigator.clipboard.writeText(location.href).then(()=>{e.target.textContent='复制好了'})}});
function setPlay(p){play=p;$('#play').innerHTML=p?STOP:PLAY;if(!p){Y=Math.round(Y);dirty=need=true;hash()}}
$('#play').onclick=()=>{if(!play&&Y>=T1-1)Y=1950;setPlay(!play)};
const tk=$('#track');let td=false;const mv=e=>{Y=Math.round(chart.inv(e.clientX-tk.getBoundingClientRect().left));dirty=need=true};tk.addEventListener('pointerdown',e=>{td=true;tk.setPointerCapture(e.pointerId);if(play)setPlay(false);mv(e)});tk.addEventListener('pointermove',e=>td&&mv(e));tk.addEventListener('pointerup',()=>{td=false;hash()});tk.addEventListener('pointercancel',()=>td=false);
panzoom(cZ,cam,{min:.9,max:14,scale:()=>Math.min(W/1090,(H-10)/1000),change:()=>need=true,clamp:c=>{c.x=clamp(c.x,-500,500);c.y=clamp(c.y,-420,420)},hover:(p,e)=>{const v=view(),x=p[0]/v[2]+v[0],y=p[1]/v[2]+v[1],a=Math.floor((400-y)/8+Y%1+.9);if(a<0||a>100||Math.abs(x)>500)return S.tip();const yy=Math.round(Y),m=P(mine,yy,0,a),f=P(mine,yy,1,a);S.tip(`<b>${yy} 年，${a===100?'100 岁以上':a+' 岁'}</b>　${yy-a} 年生<br>男 ${ren(m)}，女 ${ren(f)}`,e)},leave:()=>S.tip()});
addEventListener('keydown',e=>{if(/INPUT/.test(e.target.tagName))return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){Y=clamp(Math.round(Y)+(e.key==='ArrowRight'?1:-1),1950,T1);dirty=need=true;e.preventDefault()}else if(e.key===' '&&e.target.tagName!=='BUTTON'){$('#play').click();e.preventDefault()}});
const q=$('#q'),sug=$('#sug'),nm=G.meta.name;q.oninput=()=>{const s=q.value.trim();if(!s){sug.hidden=true;return}const l=nm.map((n,i)=>i).filter(i=>nm[i].includes(s)).sort((a,b)=>(nm[a].startsWith(s)?0:1)-(nm[b].startsWith(s)?0:1)||G.pop[b*NY+76]-G.pop[a*NY+76]).slice(0,10);sug.innerHTML=l.map((i,k)=>`<button data-i="${i}" class="${k?'':'on'}">${nm[i]}<span>生育率 ${(G.tfr[i*NY+76]/1000).toFixed(2)}</span></button>`).join('')||'<button disabled>没有找到</button>';sug.hidden=false};
sug.onclick=e=>{const b=e.target.closest('[data-i]');if(b){load(+b.dataset.i);sug.hidden=true;q.value=''}};q.onkeydown=e=>{if(e.key==='Enter'){const b=$('.on',sug);b&&b.click()}};document.addEventListener('click',e=>{if(!e.target.closest('.find'))sug.hidden=true});
function hash(){const p=['g='+G.meta.code[gi]];if(o.on&&o.on!=='un')p.push(o.on==='my'?`t=${o.tfr}&n=${o.yrs}&s=${o.mort}&a=${o.add}${o.pre==='un'?'&u=1':''}`:'p='+o.on);if(Math.round(Y)!==2026)p.push('y='+Math.round(Y));history.replaceState(null,'','#'+p.join('&'))}
$('#legend').innerHTML=Ren.AGEN.map((n,i)=>`<span class="k" data-f="${i}">${n}</span>`).join('');$$('#legend [data-f]').forEach(e=>{const i=+e.dataset.f;e.prepend(Ren.svgFigure([1,4,5,6,7,8][i],24,Ren.AGE[i],0))});
let hy=null;function frame(now){const dt=Math.min(60,now-last);last=now;if(play){Y=Math.min(T1,Y+dt/1000*7);if(Y>=T1){setPlay(false)}dirty=need=true}
  if(need&&d){if(dirty){people();chart();const y=Math.round(Y);if(y!==hy||!play){hy=y;hud()}}dirty=need=false;const v=view();CR.cam=v;CR.draw();over(v)}requestAnimationFrame(frame)}
const h=new URLSearchParams(location.hash.slice(1));const g0=G.meta.code.indexOf(+(h.get('g')||156));if(h.get('p')&&PRE.some(p=>p[0]===h.get('p')))o.on=h.get('p');$('#play').innerHTML=PLAY;addEventListener('resize',resize);resize();await load(g0<0?7:g0);
if(h.get('t')){o.tfr=+h.get('t');o.yrs=+h.get('n')||0;o.mort=+(h.get('s')||1);o.add=+h.get('a')||0;o.pre=h.get('u')?'un':'my';o.on='my';calc();panel()}if(h.get('y'))Y=clamp(+h.get('y'),1950,T1);dirty=need=true;Me.on.push(()=>need=true);requestAnimationFrame(frame);document.fonts.load('20px Manhei','人').then(()=>{need=true});
window.J={pre,load,set(y){Y=y;dirty=need=true},o,get mine(){return mine},get un(){return un},panel,calc,G};
})();

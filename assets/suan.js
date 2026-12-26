/* 逐国细数据的还原，和队列要素法推算。网页和 tools/ 里的核对脚本共用。 */
(function(root){
'use strict';
const A=101;
// 还原一国：P[(年-1949)*202+性别*101+岁] 年底人数（千人）；M 死亡率（1950 起）；F 生育的年龄分布（10–54 岁）
function open(D){const ny=D.p.shape[0],P=new Float32Array(ny*2*A),L=new Int32Array(ny*2*A);
  for(let y=0;y<ny;y++)for(let s=0;s<2;s++)for(let a=0;a<A;a++){const o=(y*2+s)*A+a;L[o]=D.p[o]+(y===0?(a?L[o-1]:0):a?L[o-2*A-1]:L[o-2*A]);P[o]=Math.max(0,Math.exp(L[o]/1024)-.001)}
  const nm=D.m.shape[0],M=new Float32Array(nm*2*A),K=new Int32Array(nm*2*A);for(let y=0;y<nm;y++)for(let s=0;s<2;s++)for(let a=0;a<A;a++){const o=(y*2+s)*A+a;K[o]=D.m[o]+(y?K[o-2*A]:a?K[o-1]:0);M[o]=Math.exp(K[o]/128)}
  const nf=D.f.shape[0],F=new Float32Array(nf*45),G=new Int32Array(nf*45);for(let y=0;y<nf;y++)for(let a=0;a<45;a++){const o=y*45+a;G[o]=D.f[o]+(y?G[o-45]:0);F[o]=G[o]/20000}
  const pr=Float32Array.from(D.pr,v=>v*D.meta.zq);return{P,M,F,pr,ks:D.meta.ks,srb:Float32Array.from(D.srb,v=>v/1000),y0:1949}}
// 生命表：由分年龄死亡率得到 L 和平均寿命。婴儿死得早，在头一岁里平均只活了 a0
function life(m,sex,L){let l=1,T=0;for(let a=0;a<A;a++){const r=m[a];if(a===A-1){L[a]=l/Math.max(r,.05);T+=L[a];break}const ax=a===0?(r<.01724?.14903-2.05527*r:r<.06891?.04667+3.88089*r:.31411):.5,q=Math.min(1,r/(1+(1-ax)*r)),n=l*(1-q);L[a]=n+ax*(l-n);T+=L[a];l=n}return T}
/* 推算。o：{from:起始年底, to, tfr(y), mort(y)→“照联合国走到哪一年”, mig(y)→{k,add}, srb} */
function run(d,o){const N0=o.from,n=o.to-N0,out={y0:N0,P:[],births:[],deaths:[],tfr:[],e0:[],e0m:[],e0f:[],pop:[],mig:[]};let cur=[Float64Array.from(d.P.subarray((N0-1949)*2*A,(N0-1949)*2*A+A)),Float64Array.from(d.P.subarray((N0-1949)*2*A+A,(N0-1949)*2*A+2*A))];out.P.push(cur);out.pop.push(sum(cur));
  const L=[new Float64Array(A),new Float64Array(A)],m=[new Float64Array(A),new Float64Array(A)];
  for(let k=1;k<=n;k++){const y=N0+k,ey=o.mort(y),nx=[new Float64Array(A),new Float64Array(A)];let e=[0,0];
    for(let s=0;s<2;s++){rates(d,ey,s,m[s]);e[s]=life(m[s],s,L[s])}
    const g=mig(d,y,o.mig(y));let dead=0;
    for(let s=0;s<2;s++){const p=cur[s],q=nx[s],l=L[s];for(let a=0;a<A;a++){const st=p[a]+g[s][a]/2;if(a<A-2)q[a+1]+=st*l[a+1]/l[a];else if(a===A-2)q[A-1]+=st*l[A-1]/(l[A-2]+l[A-1]);else q[A-1]+=st*l[A-1]/(l[A-2]+l[A-1])}}
    // 出生：年初年末妇女的平均
    const t=o.tfr(y),fy=Math.min(150,Math.max(0,(o.fert?o.fert(y):y)-1950))|0;let b=0;for(let a=0;a<45;a++){const c=a+10;b+=(cur[1][c]+nx[1][c])/2*t*d.F[fy*45+a]}
    const sr=d.srb[Math.min(150,y-1950)]||1.05,bs=[b*sr/(1+sr),b/(1+sr)];
    for(let s=0;s<2;s++){nx[s][0]+=(bs[s])*L[s][0];for(let a=0;a<A;a++){nx[s][a]=Math.max(0,nx[s][a]+g[s][a]/2)}}
    const p0=sum(cur),p1=sum(nx);const G=sum(g);dead=p0+b+G-p1;cur=nx;out.P.push(cur);out.pop.push(p1);out.births.push(b);out.deaths.push(dead);out.tfr.push(t);out.e0m.push(e[0]);out.e0f.push(e[1]);out.e0.push((e[0]*1.05+e[1])/2.05);out.mig.push(G)}
  return out}
const sum=c=>{let s=0;for(let a=0;a<A;a++)s+=c[0][a]+c[1][a];return s};
// 2100 年以后，照 2070–2100 的速度往下走
function rates(d,ey,s,out){const o=y=>((y-1950)*2+s)*A;if(ey<=2100){const y=Math.max(1950,ey),a0=Math.floor(y),f=y-a0,i=o(a0),j=o(Math.min(2100,a0+1));for(let a=0;a<A;a++)out[a]=d.M[i+a]*(1-f)+d.M[j+a]*f}else{const i=o(2100),j=o(2070),k=(ey-2100)/30;for(let a=0;a<A;a++)out[a]=d.M[i+a]*Math.pow(d.M[i+a]/d.M[j+a],k)}}
// 这一年的分年龄净迁入：联合国的数乘 k，再加 add 千人（以青年为主的样子）
let YOUNG=null;function mig(d,y,q){const ks=d.ks,n=ks.length;let i=0;while(i<n-2&&ks[i+1]<=y)i++;const t=Math.min(1,Math.max(0,(y-ks[i])/(ks[i+1]-ks[i]))),r=[new Float64Array(A),new Float64Array(A)];
  if(!YOUNG){YOUNG=new Float64Array(A);let z=0;for(let a=0;a<A;a++){YOUNG[a]=a<18?.22:Math.exp(-Math.pow((a-25)/9,2)/2)+.08*Math.exp(-(a-18)/30);z+=YOUNG[a]}for(let a=0;a<A;a++)YOUNG[a]/=2*z}
  for(let s=0;s<2;s++)for(let a=0;a<A;a++)r[s][a]=(d.pr[(i*2+s)*A+a]*(1-t)+d.pr[((i+1)*2+s)*A+a]*t)*q.k+(q.add||0)*YOUNG[a];return r}
root.Suan={open,life,run,rates,mig,A,sum};
if(typeof module!=='undefined')module.exports=root.Suan;
})(typeof window!=='undefined'?window:globalThis);

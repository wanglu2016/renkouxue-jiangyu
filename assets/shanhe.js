/* 山河：一国的人口曲面。横是年份，纵深是年纪，高是人数。1880 年佩罗佐用瑞典的册子画过第一张。 */
(async function(){
'use strict';
const {$,$$,Me,unbao,script,nf,ren,lerp,clamp}=S,A=101,G=await unbao('guo'),NY=151,NM=G.meta.name,CD=G.meta.code;
const cG=$('#gl'),cZ=$('#zi'),gl=cG.getContext('webgl2',{antialias:true,alpha:true,premultipliedAlpha:true});if(!gl||!gl.getExtension('EXT_color_buffer_float')&&!gl.getExtension('OES_texture_float_linear')&&0){$('main').insertAdjacentHTML('beforeend','<div class="wait">这个浏览器不支持 WebGL2</div>');return}
const VS=`#version 300 es
layout(location=0) in vec4 p; // 年序, 岁, 顶(1)底(0), 面：0 曲面 1 前后墙 2 侧墙
uniform sampler2D H;uniform mat4 M;uniform vec4 D; // ny, max, 高, 年宽
out vec3 v;out vec3 n;out float wall;out float hh;
float g(vec2 q){q=clamp(q,vec2(0),vec2(D.x-1.,100.));return texelFetch(H,ivec2(q),0).r;}
void main(){float h=g(p.xy);float x=(p.x-(D.x-1.)*.5)*D.w/(D.x-1.);float z=(50.-p.y)*.0105;float y=p.z*h/D.y*D.z;
 // 沿一代人的方向和横切一代人的方向取坡度，棱线才干净
 float s=D.z/D.y,u=(g(p.xy+vec2(1,1))-g(p.xy-vec2(1,1)))*.5,w=(g(p.xy+vec2(1,0))+g(p.xy-vec2(0,1))-g(p.xy-vec2(1,0))-g(p.xy+vec2(0,1)))*.5;float dy=(u+w)*.5,da=(u-w)*.5;
 float dx=dy*s/(D.w/(D.x-1.)),dz=-da*s/.0105;
 n=p.w<.5?normalize(vec3(-dx,1.,-dz)):p.w<1.5?vec3(0,.25,1):vec3(1,.25,0);v=vec3(p.xy,h);wall=p.w;hh=p.z*h;gl_Position=M*vec4(x,y,z,1);}`;
const FS=`#version 300 es
precision highp float;precision highp sampler2D;in vec3 v;in vec3 n;in float wall;in float hh;uniform sampler2D H;uniform vec4 D;uniform vec4 Q; // 起年, 等高距, 今年, 层
uniform vec3 R[8];uniform float coh;uniform float px;out vec4 o;
float ln(float x,float w){float f=abs(fract(x-.5)-.5)/max(fwidth(x),1e-5);return clamp(w+.5-f,0.,1.);}
vec3 ramp(float t){t=clamp(t,0.,.9999)*7.;int i=int(t);return mix(R[i],R[i+1],fract(t));}
void main(){float yr=Q.x+v.x,h=wall<.5?v.z:hh;float b=floor(h/Q.y),N=floor(D.y/Q.y)+1.;vec3 c=ramp((b+.5)/N);
 if(Q.w>.5&&wall<.5){vec2 a=texture(H,(v.xy+.5)/vec2(D.x,101.)).gb;
  if(Q.w<1.5){float r=clamp(log(max(a.x,1e-4))*2.3*smoothstep(0.,.012,v.z/D.y),-1.,1.);r=floor(r*6.+.5)/6.;c=r>0.?mix(vec3(.985,.98,.965),vec3(.10,.30,.58),pow(r,.8)):mix(vec3(.985,.98,.965),vec3(.89,.20,.12),pow(-r,.8));}
  else{float t=a.y;c=t<0.?vec3(.93,.93,.91):ramp(floor(t*14.)/14.);}}
 float L=dot(normalize(n),normalize(vec3(-.55,.75,.38)));c*=wall<.5?.70+.38*L:(wall<1.5?.86:.74);
 if(wall<.5){float k=ln(v.z/Q.y,.55);c=mix(c,vec3(.12,.145,.25),k*.55);
  c=mix(c,vec3(.12,.145,.25),max(ln(yr/10.,.5),ln(v.y/10.,.5))*.38);c=mix(c,vec3(.12,.145,.25),ln((yr-v.y)/10.,.4)*.26);
  if(coh>0.){float d=abs(yr-v.y-coh);float w=max(fwidth(yr-v.y)*2.2,.5);c=mix(c,vec3(.12,.145,.25),(1.-smoothstep(w*.75,w,d)));}}
 else{float k=ln(h/Q.y,.55);c=mix(c,vec3(.12,.145,.25),k*.5);}
 if(yr>Q.z){c=mix(c,vec3(.80,.85,.865),.42);}
 o=vec4(c,1);}`;
const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(x));return x},PR=gl.createProgram();gl.attachShader(PR,sh(gl.VERTEX_SHADER,VS));gl.attachShader(PR,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(PR);if(!gl.getProgramParameter(PR,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(PR));
const U={};['H','M','D','Q','R','coh','px'].forEach(k=>U[k]=gl.getUniformLocation(PR,k));
const RAMP=['#d5e3d6','#9fcdbb','#57ab98','#c9c462','#f1bd36','#f08a24','#e4432b','#a02341'].map(Ren.hex);
let gi=7,d=null,ny=NY,y0=1950,P=null,Mx=null,Fr=null,mxH=1,ci=1,lay=0,sx='b',coh=0,see=-1,need=true,nIdx=0,W=1,H=1,wx=1.5;const cam={az:-33,el:40,z:1,x:0,y:0},to={...cam};const va=gl.createVertexArray(),vb=gl.createBuffer(),ib=gl.createBuffer(),tx=gl.createTexture(),HG=.46;
function mesh(){const v=[],ix=[];for(let y=0;y<ny;y++)for(let a=0;a<A;a++)v.push(y,a,1,0);for(let y=0;y<ny-1;y++)for(let a=0;a<A-1;a++){const o=y*A+a;ix.push(o,o+A,o+A+1,o,o+A+1,o+1)}
  const wall=(pts,w)=>{const b=v.length/4;pts.forEach(([y,a])=>{v.push(y,a,0,w,y,a,1,w)});for(let i=0;i<pts.length-1;i++){const o=b+i*2;ix.push(o,o+2,o+1,o+1,o+2,o+3)}};const R=(n,f)=>Array.from({length:n},(_,i)=>f(i));wall(R(ny,i=>[i,0]),1);wall(R(ny,i=>[i,100]),1);wall(R(A,i=>[0,i]),2);wall(R(A,i=>[ny-1,i]),2);
  gl.bindVertexArray(va);gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,4,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(ix),gl.STATIC_DRAW);nIdx=ix.length}
const at=(y,s,a)=>P[(y*2+s)*A+a],val=(y,a)=>sx==='m'?at(y,0,a):sx==='f'?at(y,1,a):at(y,0,a)+at(y,1,a);
function tex(){const t=new Float32Array(ny*A*4);mxH=0;for(let y=0;y<ny;y++)for(let a=0;a<A;a++){const o=(a*ny+y)*4,m=at(y,0,a),f=at(y,1,a),v=val(y,a);t[o]=v;mxH=Math.max(mxH,v);t[o+1]=f>.02?m/f:1;const k=y0+y-1950;let q=-1;if(k>=0&&lay===2){const r=(d.M[(k*2)*A+a]+d.M[(k*2+1)*A+a])/2;q=clamp((Math.log10(r)+4)/3.4,0,.999)}else if(k>=0&&lay===3){const r=a>=10&&a<55?d.F[k*45+a-10]*G.tfr[gi*NY+k]/1000:0;q=r>.002?clamp(Math.sqrt(r/.3),0,.999):-1}t[o+2]=q}
  gl.bindTexture(gl.TEXTURE_2D,tx);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA32F,ny,A,0,gl.RGBA,gl.FLOAT,t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  const r=mxH/11,e=10**Math.floor(Math.log10(r));ci=[1,2,2.5,5,10].map(k=>k*e).find(k=>k>=r)}
async function load(i,keep){gi=i;const c=CD[i];if(!BAO['g'+c]&&!load[c])await script(`assets/g/${c}.js`);d=load[c]||(load[c]=Suan.open(await unbao('g'+c)));
  if(c===752){if(!load.se){await script('assets/g/752c.js');const D=await unbao('g752c'),n=D.p.shape[0],Q=new Float32Array(n*2*A),L=new Int32Array(n*2*A);for(let y=0;y<n;y++)for(let s=0;s<2;s++)for(let a=0;a<A;a++){const o=(y*2+s)*A+a;L[o]=D.p[o]+(y===0?(a?L[o-1]:0):a?L[o-2*A-1]:L[o-2*A]);Q[o]=Math.exp(L[o]/1024)}load.se=Q}P=load.se;y0=1860;ny=241;wx=2.1}else{P=d.P.subarray(2*A);y0=1950;ny=NY;wx=1.52}
  mesh();tex();if(!keep){see=-1;coh=Me.year&&Me.year>y0-90?Me.year:0;const s=SHANHE[c];if(!coh&&s)coh=s[1][0][2];Object.assign(to,{az:-33,el:40,z:1,x:0,y:0})}need=true;panel();hud();strip();hash()}
// 投影：正交
function basis(){const a=cam.az*Math.PI/180,e=cam.el*Math.PI/180;return[Math.cos(a),Math.sin(a),Math.cos(e),Math.sin(e)]}
const unit=()=>Math.min(W/(wx*.93+(W<600?.8:.62)),H/1.42)*cam.z;
function proj(x,y,z){const [ca,sa,ce,se]=basis(),X=x*ca+z*sa,Z=-x*sa+z*ca,k=unit();return[W/2+(X-cam.x)*k,H/2+14-(y*ce-Z*se-cam.y)*k,y*se+Z*ce]}
const wX=y=>(y-(ny-1)/2)*wx/(ny-1),wZ=a=>(50-a)*.0105,wY=v=>v/mxH*HG;
function surf(yr,a){const y=clamp(yr-y0,0,ny-1),i=Math.min(ny-2,Math.floor(y)),j=Math.min(99,Math.floor(a)),f=y-i,g=a-j;return lerp(lerp(val(i,j),val(i+1,j),f),lerp(val(i,j+1),val(i+1,j+1),f),g)}
const pt=(yr,a,up)=>proj(wX(yr-y0),wY(surf(yr,a))+(up||0),wZ(a));
function draw(){const D=S.dpr();gl.viewport(0,0,cG.width,cG.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.useProgram(PR);gl.bindVertexArray(va);const [ca,sa,ce,se]=basis(),k=unit(),kx=2*k/W,ky=2*k/H,oy=-28/H;
  gl.uniformMatrix4fv(U.M,false,[ca*kx,sa*se*ky,-(-sa*ce)*.25,0, 0,ce*ky,-se*.25,0, sa*kx,-ca*se*ky,-ca*ce*.25,0, -cam.x*kx,-cam.y*ky+oy,0,1]);
  gl.uniform4f(U.D,ny,mxH,HG,wx);gl.uniform4f(U.Q,y0,ci,2025,lay);gl.uniform1f(U.coh,coh||-9999);gl.uniform3fv(U.R,new Float32Array(RAMP.flatMap(c=>c.map(v=>v/255))));gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tx);gl.uniform1i(U.H,0);gl.drawElements(gl.TRIANGLES,nIdx,gl.UNSIGNED_INT,0);over()}
const FZ=(g,p)=>g.font=`${p}px Manhei,"PingFang SC","Microsoft YaHei",sans-serif`;
function txt(g,s,x,y,col,hw){g.lineJoin='round';g.lineWidth=hw||4;g.strokeStyle='rgba(203,216,220,.92)';g.strokeText(s,x,y);g.fillStyle=col||'#1e2540';g.fillText(s,x,y)}
let anim=0;function over(){const g=cZ.getContext('2d'),D=S.dpr();g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,W,H);g.textBaseline='middle';const base=(yr,a)=>proj(wX(yr-y0),0,wZ(a)),end=y0+ny-1,ph=W<600;
  // 年份刻在前沿，年纪刻在侧沿
  const fr=Math.cos(cam.az*Math.PI/180)>=0?0:100;g.textAlign='center';FZ(g,ph?13:17);for(let y=Math.ceil(y0/10)*10;y<=end;y+=(ph||ny>200)?50:25){const p=base(y,fr),q=base(y,fr?106:-6);g.strokeStyle='#1e2540';g.lineWidth=1;g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(lerp(p[0],q[0],.5),lerp(p[1],q[1],.5));g.stroke();txt(g,y,q[0],q[1]+4)}
  const sd=cam.az<0?end:y0,ds=cam.az<0?5:-5;for(let a=0;a<=100;a+=20){const p=base(sd,a),q=base(sd+ds,a);g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(lerp(p[0],q[0],.5),lerp(p[1],q[1],.5));g.stroke();g.textAlign=q[0]>=p[0]?'left':'right';txt(g,a+(a?'':' 岁'),q[0],q[1])}
  // 这一代人，从小走到老
  if(coh){const S0=[0,8,20,33,47,62,75,88],an=(anim*.012)%1;let lastX=null;for(const a0 of S0){const a=clamp(a0+an*0,0,99),yr=coh+a;if(yr<y0||yr>end)continue;const p=pt(yr,a);if(p[0]<-20||p[0]>W+20)continue;const n=surf(yr,a);if(n<mxH*.0015)continue;const h=clamp(26*Math.sqrt(cam.z),20,46)*(ph?.8:1);Ren.figure(g,Ren.kind(a,a0%2===0?sx!=='m':sx==='f'),p[0],p[1]+1,h,yr>2026?'#5b6277':'#1e2540',a0%3?1:0,'#fbfaf6');lastX=p}
    const a1=clamp(2026-coh,0,100);if(coh+a1>=y0&&coh<=2026&&a1<100){const p=pt(coh+a1,a1),q=[p[0],p[1]-(ph?64:88)];g.strokeStyle='#1e2540';g.lineWidth=1.5;g.beginPath();g.moveTo(p[0],p[1]-30);g.lineTo(q[0],q[1]+12);g.stroke();g.textAlign='center';FZ(g,ph?16:21);txt(g,`${coh} 年生的人，今天 ${a1} 岁`,clamp(q[0],110,W-110),q[1],'#e4432b',5)}}}
function resize(){const r=$('main').getBoundingClientRect(),D=S.dpr();W=r.width;H=r.height;for(const c of[cG,cZ]){c.width=Math.round(W*D);c.height=Math.round(H*D)}const t=$('#track'),c=$('canvas',t);c.width=t.clientWidth*D;c.height=t.clientHeight*D;need=true;if(d)strip()}
function pick(px,py){ // 沿视线往下找第一处碰到山的地方
  const [ca,sa,ce,se]=basis(),k=unit(),X=(px-W/2)/k+cam.x,Y=-(py-H/2-14)/k+cam.y;for(let i=0;i<=420;i++){const y=HG*1.02*(1-i/420),Z=(y*ce-Y)/se,x=X*ca-Z*sa,z=X*sa+Z*ca,yr=x/wx*(ny-1)+(ny-1)/2+y0,a=50-z/.0105;if(yr<y0||yr>y0+ny-1||a<0||a>100)continue;if(wY(surf(yr,a))>=y)return[yr,a]}return null}
function hud(){$('#yy').textContent=NM[gi];$('#yp').innerHTML=`横着是年份，往里是年纪，高低是人数<br>每走一年长一岁，所以一代人走斜线`;
  const L=$('#legend');if(lay===0){const n=Math.floor(mxH/ci)+1;const s=[];const st=Math.max(1,Math.round(n/5));for(let i=0;i<n;i+=st){const t=(i+.5)/n*7,j=Math.min(6,Math.floor(t)),f=t-j,c=RAMP[j].map((v,k)=>Math.round(lerp(v,RAMP[j+1][k],f)));s.push(`<span class="k"><i style="background:rgb(${c})"></i>${i?ren(i*ci).replace(' ',''):'0'}</span>`)}L.innerHTML=s.join('')+`<span class="k">一条线差 ${ren(ci).replace(' ','')}</span>`}
  else if(lay===1)L.innerHTML='<span class="k"><i style="background:#1a4d94"></i>男多</span><span class="k"><i style="background:#fbfaf6;box-shadow:0 0 0 1px #aaa"></i>一样多</span><span class="k"><i style="background:#e4432b"></i>女多</span>';
  else{const nm=lay===2?['一年死万分之一','千分之一','百分之一','十分之一以上']:['没有','千人生几十个','一二百个','三百个'];L.innerHTML=[.02,.32,.62,.98].map((t,i)=>{t*=7;const j=Math.min(6,Math.floor(t)),f=t-j,c=RAMP[j].map((v,k)=>Math.round(lerp(v,RAMP[j+1][k],f)));return`<span class="k"><i style="background:${lay===3&&!i?'#edede8':`rgb(${c})`}"></i>${nm[i]}</span>`}).join('')+(CD[gi]===752?'<span class="k">1950 年以前没有收</span>':'')}}
// 下面一条：这一代人还剩多少
let sI=null;function strip(){const c=$('#track canvas'),g=c.getContext('2d'),D=S.dpr(),w=c.width/D,h=c.height/D,L=54,R=14,T=22,B=h-20;g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,w,h);if(!coh)return;const X=a=>L+a/100*(w-L-R);const V=[];let m=0;for(let a=0;a<100;a++){const y=coh+a-y0;if(y<0||y>=ny){V.push(null);continue}const v=[at(y,0,a),at(y,1,a)];V.push(v);m=Math.max(m,v[0]+v[1])}m*=1.06;const Yv=v=>T+(1-v/m)*(B-T);
  const st=[1,2,5,10].map(k=>k*10**Math.floor(Math.log10(m/2.5))).find(k=>m/k<=3)||m/2;g.font='12px "Noto Sans SC",sans-serif';g.textBaseline='middle';for(let v=0;v<=m;v+=st){g.strokeStyle='#d3d7d6';g.beginPath();g.moveTo(L,Yv(v));g.lineTo(w-R,Yv(v));g.stroke();g.fillStyle='#5b6277';g.textAlign='right';g.fillText(v?ren(v).replace(' ',''):'0',L-6,Yv(v))}
  const area=(f0,f1,col)=>{g.beginPath();let on=[];V.forEach((v,a)=>{if(v)on.push(a)});on.forEach(a=>g.lineTo(X(a),Yv(f1(V[a]))));on.reverse().forEach(a=>g.lineTo(X(a),Yv(f0(V[a]))));g.fillStyle=col;g.fill()};area(()=>0,v=>v[0],'#2c68ae');area(v=>v[0],v=>v[0]+v[1],'#e4432b');
  const a1=2026-coh;if(a1<100){g.fillStyle='rgba(236,238,236,.5)';g.fillRect(X(Math.max(0,a1)),T,w-R-X(Math.max(0,a1)),B-T);g.fillStyle='#1e2540';if(a1>=0){g.fillRect(X(a1)-.7,T-4,1.4,B-T+4);g.textAlign=a1>80?'right':'left';g.fillText('今天',X(a1)+(a1>80?-5:5),T+4)}}
  g.textBaseline='alphabetic';g.fillStyle='#4b5268';for(let a=0;a<=100;a+=w<560?20:10){g.textAlign=a===100?'right':a?'center':'left';g.fillText(a+(a?'':' 岁'),X(a),h-4)}g.textAlign='left';FZ(g,17);g.fillStyle='#1e2540';g.fillText(`${NM[gi]} ${coh} 年生的人，一年一年还剩多少`,L,14);g.font='12px "Noto Sans SC",sans-serif';if(w>560){g.textAlign='right';g.fillStyle='#e4432b';g.fillText('女',w-R-34,13);g.fillStyle='#2c68ae';g.fillText('男',w-R-14,13)}sI={X,V,L,R,w}}
$('#track').addEventListener('pointermove',e=>{if(!sI)return;const x=e.clientX-$('#track').getBoundingClientRect().left,a=Math.round((x-sI.L)/(sI.w-sI.L-sI.R)*100),v=sI.V[a];if(!v)return S.tip();S.tip(`<b>${a} 岁</b>　${coh+a} 年${coh+a>2026?'（推算）':''}<br>男 ${ren(v[0])}，女 ${ren(v[1])}`,e)});$('#track').addEventListener('pointerleave',()=>S.tip());
function gen(){if(!coh)return'';const v=y=>{const a=y-coh,k=y-y0;return a<0||a>100||k<0||k>=ny?null:at(k,0,a)+at(k,1,a)},b=v(coh),now=v(2026),me=coh===Me.year,who=me?'和你同一年生的人':`${coh} 年生的人`;let t='';
  if(coh>2026)t=`${coh} 年要生的孩子，联合国估计有 ${ren(b)}。`;else if(b){t=`${who}，${coh} 年底有 <b>${ren(b)}</b>${now!=null&&coh<2026?`，今天是 <b>${ren(now)}</b>，${now>=b*.995?`比刚生下时${now>b*1.03?'还多，多出来的是外面来的人':'几乎没少'}`:`一百个里还剩 ${nf(now/b*100)} 个`}`:''}。`;if(now){let h=null;for(let a=2026-coh;a<=100;a++){const q=v(coh+a);if(q!=null&&q<b/2){h=a;break}}if(h!=null)t+=h===2026-coh?'现在剩下的已经不到一半。':`到 ${coh+h} 年，${h} 岁的时候，就只剩一半了。`}}
  else{const f=v(y0);if(f)t=`${who}，${y0} 年 ${y0-coh} 岁，有 <b>${ren(f)}</b>${now!=null?`；今天还有 <b>${ren(now)}</b>`:''}。`}return t?`<div class="card"><p>${t}</p></div>`:''}
const FAM=[156,392,410,356,840,643,276,250,642,804,752,116,646,634,364,566];
function panel(){const c=CD[gi],s=SHANHE[c];$('#body').innerHTML=`<h2>${NM[gi]}</h2>${s?`<p class="big">${s[0]}</p>`:`<p class="big">拖着转，滚轮放大。点山上任何一处，就沿斜线画出那一代人的一生。</p>`}${s?`<ul class="see">${s[1].map((q,i)=>`<li class="${i===see?'now':''}"><button data-s="${i}"><b>${q[0]}</b><span>${q[1]}</span></button></li>`).join('')}</ul>`:''}<div id="gen">${gen()}</div>
 <h3>有故事的山</h3><div class="pre" style="display:flex;flex-wrap:wrap;gap:6px">${FAM.map(k=>`<button class="btn${k===c?' on':''}" style="margin:0;padding:3px 10px" data-g="${k}">${NM[CD.indexOf(k)]}</button>`).join('')}</div>
 <h3>这种图的来历</h3><p class="q">把年份和年纪摆成两个方向，人的一生就是一条四十五度的斜线。德国人莱克西斯 1875 年想明白了这件事，所以叫莱克西斯图。1880 年，意大利人佩罗佐用瑞典的册子，第一次把它立起来，印成一座彩色的山。</p><p class="q">颜色和线：深色横线是一样多的人连成的等高线，细格子每格十年或十岁。2025 年以后发白的部分，是联合国的推算。山的高低每国各自定标，不能拿两座山比大小。数据是联合国《世界人口展望 2024》，指年底；100 岁以上并在一起。瑞典 2024 年以前用瑞典统计局的原始册子。</p>`}
$('#body').addEventListener('click',e=>{const s=e.target.closest('[data-s]'),g=e.target.closest('[data-g]');if(s){go(+s.dataset.s)}else if(g)load(CD.indexOf(+g.dataset.g))});
function go(i){see=i;const q=SHANHE[CD[gi]][1][i];coh=q[2];lay=q[6]||0;S.press($('#lay'),''+lay);tex();const zz=1+(q[5]-1)*.72;Object.assign(to,{az:q[3],el:q[4],z:zz});const a=clamp(2026-coh,8,70),yr=clamp(coh+a*.45,y0+12,2090);const [ca,sa,ce,se]=[Math.cos(q[3]*Math.PI/180),Math.sin(q[3]*Math.PI/180),Math.cos(q[4]*Math.PI/180),Math.sin(q[4]*Math.PI/180)];const x=wX(yr-y0),z=wZ(yr-coh),y=wY(surf(yr,clamp(yr-coh,0,100))),k=(zz-1)/zz*1.5;to.x=(x*ca+z*sa)*Math.min(1,k);to.y=(y*ce-(-x*sa+z*ca)*se)*Math.min(1,k);need=true;panel();hud();strip();hash()}
function setC(c){coh=c;need=true;strip();$('#gen').innerHTML=gen();hash()}
// 转动
{const P_=new Map();let mv=0;const L=e=>{const r=cZ.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};cZ.addEventListener('pointerdown',e=>{cZ.setPointerCapture(e.pointerId);P_.set(e.pointerId,L(e));mv=0});
cZ.addEventListener('pointermove',e=>{if(!P_.has(e.pointerId)){const p=pick(...L(e));cZ.classList.toggle('on',!!p);if(!p)return S.tip();const yr=clamp(Math.round(p[0]),y0,y0+ny-1),a=clamp(Math.round(p[1]),0,100),k=yr-y0,m=at(k,0,a),f=at(k,1,a);S.tip(`<b>${yr} 年，${a} 岁</b>　${yr-a} 年生<br>${ren(m+f)}人，男 ${ren(m)}，女 ${ren(f)}`+(lay===2&&yr>=1950?`<br><em>一年里每千个死 ${nf((d.M[(yr-1950)*2*A+a]+d.M[((yr-1950)*2+1)*A+a])*500,1)} 个</em>`:lay===3&&a>=10&&a<55&&yr>=1950?`<br><em>每千个妇女生 ${nf(d.F[(yr-1950)*45+a-10]*G.tfr[gi*NY+yr-1950])} 个</em>`:''),e);return}
  const a=P_.get(e.pointerId),b=L(e),dx=b[0]-a[0],dy=b[1]-a[1];mv+=Math.abs(dx)+Math.abs(dy);if(P_.size===1){if(mv>4){if(e.shiftKey||e.buttons===2){const k=unit();cam.x-=dx/k;cam.y+=dy/k}else{cam.az=clamp(cam.az+dx*.3,-175,175);cam.el=clamp(cam.el+dy*.3,8,90)}Object.assign(to,cam);need=true;S.tip()}}
  else{const q=[...P_.entries()].find(k=>k[0]!==e.pointerId)[1],d0=Math.hypot(a[0]-q[0],a[1]-q[1]),d1=Math.hypot(b[0]-q[0],b[1]-q[1]),k=unit();cam.z=clamp(cam.z*d1/Math.max(8,d0),.7,8);cam.x-=dx/2/k;cam.y+=dy/2/k;Object.assign(to,cam);need=true}P_.set(e.pointerId,b)});
const up=e=>{if(!P_.has(e.pointerId))return;P_.delete(e.pointerId);if(e.type==='pointerup'&&mv<=5&&!P_.size){const p=pick(...L(e));if(p){see=-1;$$('.see li').forEach(l=>l.className='');setC(Math.round(p[0]-p[1]))}}};cZ.addEventListener('pointerup',up);cZ.addEventListener('pointercancel',up);cZ.addEventListener('pointerleave',()=>S.tip());cZ.addEventListener('contextmenu',e=>e.preventDefault());
cZ.addEventListener('wheel',e=>{e.preventDefault();const f=Math.exp(-e.deltaY*(e.ctrlKey?.01:.0015)),[px,py]=L(e),k0=unit(),z=clamp(cam.z*f,.7,8),r=z/cam.z;const X=(px-W/2)/k0,Y=-(py-H/2-14)/k0;cam.x+=X*(1-1/r);cam.y+=Y*(1-1/r);cam.z=z;Object.assign(to,cam);need=true},{passive:false})}
S.seg($('#lay'),v=>{lay=+v;tex();need=true;hud()});S.seg($('#sx'),v=>{sx=v;tex();need=true;hud()});$('#vw').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const z=b.dataset.z;if(z==='t')Object.assign(to,{az:0,el:90,x:0,y:0,z:1});else if(z==='0')Object.assign(to,{az:-33,el:40,z:1,x:0,y:0});else to.z=clamp(cam.z*+z,.7,8);need=true});
const q=$('#q'),sug=$('#sug');q.oninput=()=>{const s=q.value.trim();if(!s){sug.hidden=true;return}const l=NM.map((n,i)=>i).filter(i=>NM[i].includes(s)).sort((a,b)=>(NM[a].startsWith(s)?0:1)-(NM[b].startsWith(s)?0:1)||G.pop[b*NY+76]-G.pop[a*NY+76]).slice(0,10);sug.innerHTML=l.map((i,k)=>`<button data-i="${i}" class="${k?'':'on'}">${NM[i]}<span>${SHANHE[CD[i]]?'有看点':ren(G.pop[i*NY+76])}</span></button>`).join('')||'<button disabled>没有找到</button>';sug.hidden=false};sug.onclick=e=>{const b=e.target.closest('[data-i]');if(b){load(+b.dataset.i);sug.hidden=true;q.value=''}};q.onkeydown=e=>{if(e.key==='Enter'){const b=$('.on',sug);b&&b.click()}};document.addEventListener('click',e=>{if(!e.target.closest('.find'))sug.hidden=true});
function hash(){history.replaceState(null,'',`#g=${CD[gi]}${coh?'&b='+coh:''}${see>=0?'&s='+see:''}`)}
function frame(){let m=false;for(const k of['az','el','z','x','y']){const e=to[k]-cam[k];if(Math.abs(e)>(k==='az'||k==='el'?.05:.0006)){cam[k]+=e*.13;m=true}else cam[k]=to[k]}if(m)need=true;if(need&&d){need=m;draw()}requestAnimationFrame(frame)}
const h=new URLSearchParams(location.hash.slice(1)),g0=CD.indexOf(+(h.get('g')||156));addEventListener('resize',resize);resize();await load(g0<0?7:g0);if(h.get('b'))setC(+h.get('b'));if(h.get('s')&&SHANHE[CD[gi]]&&SHANHE[CD[gi]][1][+h.get('s')])go(+h.get('s'));Me.on.push(y=>{if(y)setC(y)});requestAnimationFrame(frame);document.fonts.load('20px Manhei','人').then(()=>{need=true;strip()});
window.J={load,go,cam,to,snap(){Object.assign(cam,to);need=true},CD};
})();

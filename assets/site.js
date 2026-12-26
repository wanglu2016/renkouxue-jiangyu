/* 各页共用：导航、读数据、小工具 */
(function(){
'use strict';
const PAGES=[['index.html','疆域',0],['zhongjia.html','众家',2],['shanhe.html','山河',3],['yisheng.html','一生',4],['qulai.html','去来',5],['tuiyan.html','推演',6],['dutu.html','读图',7]];
const $=(s,e)=>(e||document).querySelector(s),$$=(s,e)=>[...(e||document).querySelectorAll(s)];
const here=(location.pathname.split('/').pop()||'index.html');
const h=document.createElement('header');h.className='top';
h.innerHTML='<h1><a href="index.html">人口学疆域图</a></h1><nav>'+PAGES.map(p=>`<a href="${p[0]}"${p[0]===here?' aria-current="page"':''}><span>${p[1]}</span></a>`).join('')+'</nav><label class="me">你哪年生 <input id="me" inputmode="numeric" maxlength="4" placeholder="年份" autocomplete="off"></label><a class="src" href="https://github.com/wanglu2016/renkouxue-jiangyu">源码与数据</a>';
document.body.prepend(h);
$$('header.top nav a').forEach((a,i)=>a.prepend(Ren.svgFigure(PAGES[i][2],38,'#fff',0)));
const cur=$('header.top nav a[aria-current]');if(cur&&innerWidth<860){const n=$('header.top nav');n.scrollLeft=cur.offsetLeft-n.clientWidth/2+30}
// 你：生年，记在自己的浏览器里
const Me={year:0,on:[]};try{Me.year=+localStorage.getItem('renkou-me')||0}catch(e){}
const mi=$('#me');if(Me.year)mi.value=Me.year;
mi.addEventListener('input',()=>{const v=+mi.value.replace(/\D/g,'');const ok=v>=1900&&v<=2026;Me.year=ok?v:0;if(ok||!mi.value){try{localStorage.setItem('renkou-me',Me.year||'')}catch(e){}Me.on.forEach(f=>f(Me.year))}});
// 解开打包的数据
const TA={u1:Uint8Array,i1:Int8Array,u2:Uint16Array,i2:Int16Array,i4:Int32Array,u4:Uint32Array,f4:Float32Array};
async function unbao(name){const s=BAO[name];const b=Uint8Array.from(atob(s),c=>c.charCodeAt(0));const st=new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate-raw'));const u=new Uint8Array(await new Response(st).arrayBuffer());BAO[name]=null;
  const n=new DataView(u.buffer).getUint32(0,true),hd=JSON.parse(new TextDecoder().decode(u.subarray(4,4+n)));let o=4+n;const r={meta:hd.meta};
  for(const [k,t,sh] of hd.arr){const A=TA[t],z=A.BYTES_PER_ELEMENT,m=sh.reduce((a,b)=>a*b,1),out=new Uint8Array(m*z);if(z===1)out.set(u.subarray(o,o+m));else for(let j=0;j<z;j++){const p=o+j*m;for(let i=0;i<m;i++)out[i*z+j]=u[p+i]}r[k]=new A(out.buffer);r[k].shape=sh;o+=m*z}return r}
const loaded={};function script(src){return loaded[src]||(loaded[src]=new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>no(new Error('读不到 '+src));document.head.append(s)}))}
const nf=(v,d)=>v.toLocaleString('zh-CN',{maximumFractionDigits:d||0,minimumFractionDigits:d||0});
// 千人 → 中文大数
function ren(k,d){const v=k*1e3;if(v>=1e8)return nf(v/1e8,d??(v>=1e10?1:2))+' 亿';if(v>=1e6)return nf(v/1e4)+' 万';if(v>=1e5)return nf(v/1e4,1).replace(/\.0$/,'')+' 万';return nf(v)}
const yr=y=>y<0?'公元前 '+(-y):(y<1000?'公元 '+y:''+y);
function tip(html,e){let t=$('#tip');if(!html){if(t)t.hidden=true;return}if(!t){t=document.createElement('div');t.id='tip';document.body.append(t)}t.hidden=false;t.innerHTML=html;const w=t.offsetWidth,H=t.offsetHeight;t.style.left=Math.max(6,Math.min(innerWidth-w-8,e.clientX+16))+'px';t.style.top=(e.clientY+20+H>innerHeight?e.clientY-H-14:e.clientY+18)+'px'}
function seg(el,cb){el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;$$('button[data-v]',el).forEach(x=>x.setAttribute('aria-pressed',x===b));cb(b.dataset.v)})}
function press(el,v){$$('button[data-v]',el).forEach(x=>x.setAttribute('aria-pressed',x.dataset.v===v))}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// 平移缩放
function panzoom(el,cam,o){const P=new Map();let mv=0,last=null;const at=(e)=>{const r=el.getBoundingClientRect();return[e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2]};
  const zoomAt=(px,py,f)=>{const z=Math.max(o.min||1,Math.min(o.max||20,cam.z*f)),k=o.scale();cam.x+=px/k/cam.z-px/k/z;cam.y+=py/k/cam.z-py/k/z;cam.z=z;clamp();o.change()};
  const clamp=()=>{if(o.clamp)o.clamp(cam)};
  el.addEventListener('wheel',e=>{e.preventDefault();zoomAt(...at(e),Math.exp(-e.deltaY*(e.ctrlKey?.01:.0016)))},{passive:false});
  el.addEventListener('pointerdown',e=>{el.setPointerCapture(e.pointerId);P.set(e.pointerId,at(e));mv=0;last=null});
  el.addEventListener('pointermove',e=>{if(!P.has(e.pointerId)){o.hover&&e.pointerType==='mouse'&&o.hover(at(e),e);return}const a=P.get(e.pointerId),b=at(e);mv+=Math.abs(b[0]-a[0])+Math.abs(b[1]-a[1]);
    if(P.size===1){if(mv>4){const k=o.scale()*cam.z;cam.x-=(b[0]-a[0])/k;cam.y-=(b[1]-a[1])/k;clamp();o.change()}}
    else{const q=[...P.entries()].find(k=>k[0]!==e.pointerId)[1],d0=Math.hypot(a[0]-q[0],a[1]-q[1]),d1=Math.hypot(b[0]-q[0],b[1]-q[1]),mx=(b[0]+q[0])/2,my=(b[1]+q[1])/2,k=o.scale()*cam.z;cam.x-=((b[0]-a[0])/2)/k;cam.y-=((b[1]-a[1])/2)/k;if(d0>8)zoomAt(mx,my,d1/d0)}P.set(e.pointerId,b)});
  const up=e=>{if(!P.has(e.pointerId))return;P.delete(e.pointerId);if(e.type==='pointerup'&&mv<=6&&!P.size)o.tap&&o.tap(at(e),e);if(P.size)mv=99};el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);el.addEventListener('pointerleave',()=>o.leave&&o.leave());
  return{zoom:f=>zoomAt(0,0,f)}}
// 小折线图
function spark(ser,o){o=o||{};const W=o.w||350,H=o.h||96,L=34,R=8,T=8,B=18,x0=o.x0,x1=o.x1;let mx=o.max||0,mn=o.min??0;if(!o.max)ser.forEach(s=>s.v.forEach(v=>mx=Math.max(mx,v)));const X=y=>L+(y-x0)/(x1-x0)*(W-L-R),Y=v=>T+(1-(v-mn)/(mx-mn))*(H-T-B);
  const st=[1,2,2.5,5,10].map(k=>k*10**Math.floor(Math.log10((mx-mn)/2||1))).find(k=>(mx-mn)/k<=3.2)||(mx-mn)/2;let g='';for(let v=Math.ceil(mn/st)*st;v<=mx+1e-9;v+=st)g+=`<line x1="${L}" x2="${W-R}" y1="${Y(v)}" y2="${Y(v)}" stroke="#dcded9"/><text x="${L-5}" y="${Y(v)+4}" text-anchor="end">${o.f?o.f(v):+v.toFixed(2)}</text>`;
  (o.tx||[1950,2000,2050,2100]).forEach(t=>{if(t>=x0&&t<=x1)g+=`<text x="${X(t)}" y="${H-4}" text-anchor="${t===x0?'start':t===x1?'end':'middle'}">${t}</text>`});
  if(o.split)g+=`<rect x="${X(o.split)}" y="${T}" width="${W-R-X(o.split)}" height="${H-T-B}" fill="#1e2540" opacity=".045"/>`;
  ser.forEach(s=>{g+=`<path fill="none" stroke="${s.c}" stroke-width="${s.w||2}" ${s.d?`stroke-dasharray="${s.d}"`:''} d="M${Array.from(s.v,(v,i)=>`${X((s.x0??x0)+i*(s.st||1)).toFixed(1)} ${Y(v).toFixed(1)}`).join('L')}"/>`});
  if(o.now!=null)g+=`<line x1="${X(o.now)}" x2="${X(o.now)}" y1="${T}" y2="${H-B}" stroke="#1e2540"/>`+ser.map(s=>{const v=s.v[Math.round((o.now-(s.x0??x0))/(s.st||1))];return v==null?'':`<circle cx="${X(o.now)}" cy="${Y(v)}" r="3.4" fill="${s.c}"/>`}).join('');
  return`<svg viewBox="0 0 ${W} ${H}" style="display:block;width:100%;font:11px var(--sans);fill:#5b6277" role="img">${g}</svg>`}
window.S={$,$$,Me,unbao,script,nf,ren,yr,tip,seg,press,esc,panzoom,spark,dpr:()=>Math.min(2,devicePixelRatio||1),lerp:(a,b,t)=>a+(b-a)*t,clamp:(v,a,b)=>v<a?a:v>b?b:v};
})();

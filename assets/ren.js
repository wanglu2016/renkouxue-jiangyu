/* 小人：图形统计用的人形，全部由下面的路径画出来；Crowd 用 WebGL2 一次画上万个。 */
(function(){
'use strict';
// 每个小人站在 (0,0)，身高约 100。f：0 站着，1 迈开，2 并拢
const TAU=Math.PI*2;
function circ(p,x,y,r){p.moveTo(x+r,y);p.arc(x,y,r,0,TAU)}
function rr(p,x,y,w,h,r){p.moveTo(x+r,y);p.arcTo(x+w,y,x+w,y+h,r);p.arcTo(x+w,y+h,x,y+h,r);p.arcTo(x,y+h,x,y,r);p.arcTo(x,y,x+w,y,r);p.closePath()}
function limb(p,x0,y0,x1,y1,w0,w1){const a=Math.atan2(y1-y0,x1-x0),s=Math.sin(a),c=Math.cos(a);p.moveTo(x0+s*w0/2,y0-c*w0/2);p.lineTo(x1+s*w1/2,y1-c*w1/2);p.lineTo(x1-s*w1/2,y1+c*w1/2);p.lineTo(x0-s*w0/2,y0+c*w0/2);p.closePath()}
function poly(p,a){p.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)p.lineTo(a[i],a[i+1]);p.closePath()}
function legs(p,g,y,w,L,f,sp){ // 两条腿，从 y 到 0
  if(f===1){limb(p,-w*.45,y,-w*sp,0,w,w*.78);limb(p,w*.45,y,w*sp,0,w,w*.78);rr(p,-w*sp-w*.2,-4,w*1.05,4,1.2);rr(p,w*sp-w*.55,-4,w*1.15,4,1.2)}
  else if(f===2){limb(p,0,y,1,0,w*1.5,w*.9);rr(p,-w*.4,-4,w*1.25,4,1.2)}
  else{rr(p,-w-.9,y,w,-y,1.6);rr(p,.9,y,w,-y,1.6)}}
const T=[]; // 每种：画身体 b(p,f)，画缝 g(p,f)，高度 h
// 0 婴幼儿
T.push({h:40,b(p,f){circ(p,0,-30,10);rr(p,-8.5,-21,17,15,6);limb(p,-6,-17,-15,-25,5,4.2);limb(p,6,-17,15,-25,5,4.2);legs(p,0,-9,6.4,0,f,1.05)},g(g){}});
// 1 男孩
T.push({h:66,b(p,f){circ(p,0,-57,9.2);rr(p,-13,-46.5,26,24,5);rr(p,-10.5,-28,21,13,1.5);legs(p,0,-18,7.2,0,f,1.25)},g(g){g.moveTo(-7.9,-37);g.lineTo(-7.9,-22);g.moveTo(7.9,-37);g.lineTo(7.9,-22)}});
// 2 女孩
T.push({h:66,b(p,f){circ(p,0,-57,9.2);circ(p,-11.5,-58,3.6);circ(p,11.5,-58,3.6);poly(p,[-6.5,-46.5,6.5,-46.5,16,-16,-16,-16]);limb(p,-6,-44,-15,-28,5,4.2);limb(p,6,-44,15,-28,5,4.2);legs(p,0,-17,5,0,f,1.5)},g(g){}});
// 3 青年男
T.push({h:100,b(p,f){circ(p,0,-90,9);rr(p,-15.5,-79,31,41,6.5);rr(p,-11.5,-46,23,12,2);legs(p,0,-40,10.4,0,f,1.25)},g(g){g.moveTo(-9.6,-66);g.lineTo(-9.6,-37);g.moveTo(9.6,-66);g.lineTo(9.6,-37)}});
// 4 青年女
T.push({h:96,b(p,f){circ(p,0,-86.5,8.4);poly(p,[4,-94,12.5,-93,15.5,-80,11,-83]);rr(p,-9.5,-76.5,19,24,5);poly(p,[-8,-58,8,-58,14.5,-33,-14.5,-33]);limb(p,-8.6,-73,-15.5,-44,5,4);limb(p,8.6,-73,15.5,-44,5,4);legs(p,0,-34,6.4,0,f,1.55)},g(g){}});
// 5 中年男，戴帽
T.push({h:104,b(p,f){circ(p,0,-88.5,9);rr(p,-15,-96.5,30,3.6,1.6);rr(p,-9.2,-104,18.4,9,3);rr(p,-17,-78,34,45,7);legs(p,0,-37,11,0,f,1.2)},g(g){g.moveTo(-11,-64);g.lineTo(-11,-33);g.moveTo(11,-64);g.lineTo(11,-33);g.moveTo(0,-54);g.lineTo(0,-33)}});
// 6 中年女，长裙
T.push({h:97,b(p,f){circ(p,0,-87,8.6);circ(p,0,-96.3,4.4);rr(p,-11,-77,22,25,5.5);poly(p,[-8.6,-56,8.6,-56,17.5,-19,-17.5,-19]);limb(p,-9.8,-73,-16.8,-43,5.6,4.4);limb(p,9.8,-73,16.8,-43,5.6,4.4);legs(p,0,-20,6.6,0,f,1.5)},g(g){}});
// 7 老年男，拄杖弯腰
T.push({h:88,b(p,f){circ(p,-9.5,-78,8.8);rr(p,-20,-86.3,20,3.6,1.6);p.moveTo(-3,-70);p.bezierCurveTo(12,-70,15,-52,13,-36);p.lineTo(-10,-36);p.lineTo(-11,-62);p.bezierCurveTo(-10,-68,-7,-70,-3,-70);p.closePath();limb(p,-4,-63,-20,-43,6,4.6);limb(p,-20.5,-45,-23,0,3,3);if(f===2)limb(p,1,-40,1,0,16,9);else{limb(p,-4,-40,f?-9:-5,0,10,8.4);limb(p,7,-40,f?13:8,0,10,8.4)}},g(g,f){if(!f){g.moveTo(1.4,-36);g.lineTo(1.4,0)}}});
// 8 老年女
T.push({h:84,b(p,f){circ(p,-8,-74.5,8.6);circ(p,2.2,-79,4.2);p.moveTo(-3,-67);p.bezierCurveTo(10,-67,11,-54,10,-46);p.lineTo(17,-13);p.lineTo(-15,-13);p.lineTo(-9,-48);p.lineTo(-10,-60);p.closePath();limb(p,-4,-60,-19,-42,5.6,4.4);limb(p,-19.5,-44,-22,0,3,3);legs(p,0,-14,6.6,0,f,1.5)},g(g){}});
// 9 年纪没有记载的人
T.push({h:92,b(p,f){circ(p,0,-83,8.6);p.moveTo(0,-74);p.bezierCurveTo(13,-74,14.5,-60,16,-20);p.lineTo(-16,-20);p.bezierCurveTo(-14.5,-60,-13,-74,0,-74);p.closePath();legs(p,0,-21,7.4,0,f,1.3)},g(g){}});
const NT=T.length,CW=160,CH=272,SC=2.18,FX=CW/2,FY=CH-14;
function atlas(){const c=document.createElement('canvas');c.width=CW*NT;c.height=CH*3;const g=c.getContext('2d');
  for(let t=0;t<NT;t++)for(let f=0;f<3;f++){g.save();g.translate(t*CW+FX,f*CH+FY-(f===2?4:0));g.scale(SC,SC);const p=new Path2D();T[t].b(p,f);
    g.lineJoin='round';g.lineWidth=6.4;g.strokeStyle='#000';g.fillStyle='#000';g.stroke(p);g.fill(p);g.fillStyle='#fff';g.fill(p);
    const q=new Path2D();T[t].g(q,f);g.strokeStyle='#000';g.lineWidth=1.7;g.stroke(q);g.restore()}
  return c}
// 画一个小人到普通画布上（图例、说明、标题用）
function figure(g,t,x,y,h,col,f,halo){g.save();g.translate(x,y);const s=h/100;g.scale(s,s);const p=new Path2D();T[t].b(p,f|0);if(halo){g.lineJoin='round';g.lineWidth=6;g.strokeStyle=halo;g.stroke(p)}g.fillStyle=col;g.fill(p);const q=new Path2D();T[t].g(q,f|0);g.strokeStyle=halo||'#fff';g.lineWidth=1.7;g.stroke(q);g.restore()}
function svgFigure(t,h,col,f){const c=document.createElement('canvas'),k=2;c.width=h*.62*k;c.height=h*1.1*k;const g=c.getContext('2d');g.scale(k,k);figure(g,t,h*.31,h*1.06,h,col,f);c.style.width=h*.62+'px';c.style.height=h*1.1+'px';return c}
const VS=`#version 300 es
layout(location=0) in vec2 q;layout(location=1) in vec4 a;layout(location=2) in vec4 c;layout(location=3) in vec2 k;
uniform vec4 cam;uniform vec2 res;out vec2 uv;out vec4 vc;
void main(){float h=a.z*cam.z*${(CH/(100*SC)).toFixed(4)};float w=h*${(CW/CH).toFixed(4)};
 vec2 s=(a.xy-cam.xy)*cam.z+res*.5;vec2 p=s+vec2((q.x-.5)*w*(k.y<0.?-1.:1.),(q.y-1.)*h+h*${(14/CH).toFixed(4)});
 gl_Position=vec4(p.x/res.x*2.-1.,1.-p.y/res.y*2.,0,1);
 float t=mod(k.x,16.),f=floor(k.x/16.);uv=vec2((t+q.x)/${NT}.,(f+q.y)/3.);vc=vec4(c.rgb,c.a*a.w);}`;
const FS=`#version 300 es
precision mediump float;in vec2 uv;in vec4 vc;uniform sampler2D tx;uniform vec4 halo;out vec4 o;
void main(){vec4 s=texture(tx,uv);if(s.a<.02)discard;float b=s.r;o=vec4(vc.rgb*b+halo.rgb*halo.a*(s.a-b),b+(s.a-b)*halo.a)*vc.a;}`;
class Crowd{
  constructor(canvas,max,halo){this.cv=canvas;const gl=this.gl=canvas.getContext('webgl2',{alpha:true,antialias:false,premultipliedAlpha:true,preserveDrawingBuffer:false});if(!gl)throw new Error('WebGL2');
    this.max=max;this.x=new Float32Array(max);this.y=new Float32Array(max);this.h=new Float32Array(max);this.a=new Float32Array(max);this.t=new Uint8Array(max);this.f=new Uint8Array(max);this.flip=new Int8Array(max).fill(1);this.col=new Uint8Array(max*4).fill(255);this.n=max;this.halo=halo||[1,1,1,1];this.cam=[0,0,1];
    const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));return o};
    const P=this.P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,VS));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(P));
    this.u={cam:gl.getUniformLocation(P,'cam'),res:gl.getUniformLocation(P,'res'),halo:gl.getUniformLocation(P,'halo')};
    this.va=gl.createVertexArray();gl.bindVertexArray(this.va);const qb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,qb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
    this.stride=28;this.buf=new ArrayBuffer(max*this.stride);this.bf=new Float32Array(this.buf);this.bu=new Uint32Array(this.buf);this.ib=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,this.ib);gl.bufferData(gl.ARRAY_BUFFER,max*this.stride,gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,4,gl.FLOAT,false,28,0);gl.vertexAttribDivisor(1,1);gl.enableVertexAttribArray(2);gl.vertexAttribPointer(2,4,gl.UNSIGNED_BYTE,true,28,16);gl.vertexAttribDivisor(2,1);gl.enableVertexAttribArray(3);gl.vertexAttribPointer(3,2,gl.FLOAT,false,28,20);gl.vertexAttribDivisor(3,1);
    const tx=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tx);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,atlas());gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    const ax=gl.getExtension('EXT_texture_filter_anisotropic');void ax;
    this.key=new Float64Array(max);this.u32=new Uint32Array(this.col.buffer)}
  resize(w,h,d){this.dpr=d;this.cv.width=Math.round(w*d);this.cv.height=Math.round(h*d);this.w=w;this.hh=h}
  draw(){const gl=this.gl,{x,y,h,a,t,f,flip,u32,bf,bu,key}=this,[cx,cy,z]=this.cam,d=this.dpr,W=this.w,H=this.hh;
    let m=0;const x0=cx-W/2/z,x1=cx+W/2/z,y0=cy-H/2/z,y1=cy+H/2/z;
    for(let i=0;i<this.n;i++){if(a[i]<=.004)continue;const s=h[i];if(x[i]<x0-s||x[i]>x1+s||y[i]<y0||y[i]-s*1.2>y1)continue;key[m++]=Math.round((y[i]+4e4)*64)*131072+i}
    const K=key.subarray(0,m);K.sort();
    for(let j=0,o=0;j<m;j++,o+=7){const i=K[j]%131072;bf[o]=x[i];bf[o+1]=y[i];bf[o+2]=h[i];bf[o+3]=a[i];bu[o+4]=u32[i];bf[o+5]=t[i]+16*f[i];bf[o+6]=flip[i]}
    gl.viewport(0,0,this.cv.width,this.cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);if(!m)return;
    gl.useProgram(this.P);gl.bindVertexArray(this.va);gl.bindBuffer(gl.ARRAY_BUFFER,this.ib);gl.bufferSubData(gl.ARRAY_BUFFER,0,new Uint8Array(this.buf,0,m*28));
    gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.uniform4f(this.u.cam,cx,cy,z*d,0);gl.uniform2f(this.u.res,this.cv.width,this.cv.height);gl.uniform4fv(this.u.halo,this.halo);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,m)}
  color(i,c){const o=i*4,k=this.col;k[o]=c[0];k[o+1]=c[1];k[o+2]=c[2];k[o+3]=255}
}
// 几岁、男女 → 用哪个小人
function kind(age,female){if(age<5)return 0;if(age<15)return female?2:1;if(age<30)return female?4:3;if(age<65)return female?6:5;return female?8:7}
const AGE=['#e4432b','#f08a24','#f1bd36','#3ea48f','#2c68ae','#1e2540'],AGEN=['0–14 岁','15–29','30–44','45–59','60–74','75 以上'];
const hex=s=>[parseInt(s.slice(1,3),16),parseInt(s.slice(3,5),16),parseInt(s.slice(5,7),16)];
const AGER=AGE.map(hex),band=a=>a<15?0:a<30?1:a<45?2:a<60?3:a<75?4:5;
window.Ren={T,Crowd,figure,svgFigure,kind,AGE,AGEN,AGER,band,hex};
})();

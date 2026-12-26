// 核对：用联合国自己的生育率、死亡率、迁移，照本项目的算法从 2023 年底推到 2100，和联合国公布的中方案比。
import fs from 'node:fs';import zlib from 'node:zlib';import {createRequire} from 'node:module';const require=createRequire(import.meta.url);
const Suan=require('../assets/suan.js');const R=new URL('../assets/',import.meta.url);
const TA={u1:Uint8Array,i1:Int8Array,u2:Uint16Array,i2:Int16Array,i4:Int32Array,u4:Uint32Array,f4:Float32Array};
export function un(f){const s=fs.readFileSync(new URL(f,R),'utf8'),b=Buffer.from(s.slice(s.indexOf(']="')+3,s.lastIndexOf('"')),'base64'),u=zlib.inflateRawSync(b),n=u.readUInt32LE(0),hd=JSON.parse(u.subarray(4,4+n));let o=4+n;const r={meta:hd.meta};for(const [k,t,sh] of hd.arr){const T=TA[t],z=T.BYTES_PER_ELEMENT,m=sh.reduce((a,b)=>a*b,1),q=new Uint8Array(m*z);if(z===1)q.set(u.subarray(o,o+m));else for(let j=0;j<z;j++)for(let i=0;i<m;i++)q[i*z+j]=u[o+j*m+i];r[k]=new T(q.buffer);r[k].shape=sh;o+=m*z}return r}
if(process.argv[1]&&process.argv[1].endsWith('hedui.mjs')){const G=un('d-guo.js'),out=[];
for(let i=7;i<G.meta.code.length;i++){const c=G.meta.code[i];if(G.pop[i*151+76]<500)continue;const d=Suan.open(un(`g/${c}.js`));const r=Suan.run(d,{from:2023,to:2100,tfr:y=>G.tfr[i*151+y-1950]/1000,mort:y=>y,mig:y=>({k:1})});
  const e=y=>r.pop[y-2023]/G.pop[i*151+y-1950]-1;out.push([G.meta.name[i],e(2030),e(2050),e(2100),r.births[1]/G.births[i*151+75]-1,r.e0[1]-G.e0[i*151+75]/100])}
const med=a=>{a=a.map(Math.abs).sort((x,y)=>x-y);return a[a.length>>1]},p=(a,q)=>{a=a.map(Math.abs).sort((x,y)=>x-y);return a[Math.floor(a.length*q)]};
console.log('国家数',out.length);['2030','2050','2100','2025 出生','2025 寿命(岁)'].forEach((n,k)=>console.log(n,'误差中位',med(out.map(o=>o[k+1])).toFixed(4),'九成以内',p(out.map(o=>o[k+1]),.9).toFixed(4),'最大',p(out.map(o=>o[k+1]),.999).toFixed(4)));
for(const n of['中国','印度','美国','日本','韩国','尼日利亚','德国','俄罗斯'])console.log(n,out.find(o=>o[0]===n).slice(1).map(v=>+v.toFixed(4)).join('  '));
console.log('最差',out.sort((a,b)=>Math.abs(b[3])-Math.abs(a[3])).slice(0,8).map(o=>o[0]+' '+o[3].toFixed(3)).join('，'))}

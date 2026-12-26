// 读图第三条：中国的三种将来，和“惯性”。把结果并进 assets/d-dutu.js
import fs from 'node:fs';import {un} from './hedui.mjs';import {createRequire} from 'node:module';const require=createRequire(import.meta.url);const Suan=require('../assets/suan.js');
const G=un('d-guo.js'),i=G.meta.code.indexOf(156),d=Suan.open(un('g/156.js')),go=o=>Suan.run(d,Object.assign({from:2026,to:2200,tfr:y=>G.tfr[i*151+Math.min(150,y-1950)]/1000,mort:y=>y,mig:()=>({k:1})},o)).pop.map(v=>+(v/1e5).toFixed(3));
const f=new URL('../assets/d-dutu.js',import.meta.url),s=fs.readFileSync(f,'utf8'),D=JSON.parse(s.slice(s.indexOf('=')+1,s.lastIndexOf(';')));
D.guan={his:Array.from({length:77},(_,k)=>+(G.pop[i*151+k]/1e5).toFixed(3)),un:go({}),bu:go({tfr:()=>2.1}),ting:go({tfr:()=>G.tfr[i*151+76]/1000})};fs.writeFileSync(f,'window.DUTU='+JSON.stringify(D)+';\n');console.log(D.guan.bu.filter((_,k)=>k%20===0),D.guan.ting.filter((_,k)=>k%20===0));

const {mk}=require('./bench.cjs')
const fs=require('fs'),html=fs.readFileSync('../../sonnet/LAB-PS6.html','utf8');
const {makeSynth,def,F}=Function(html.slice(html.indexOf('function makeSynth'),html.indexOf('/* ===== INTERFAZ'))+html.slice(html.indexOf('const pc='),html.indexOf('const val='))+html.slice(html.indexOf('const F='),html.indexOf('const PERF='))+
'return {makeSynth,F,def:Object.fromEntries(MODS.flatMap(m=>m[1].map(c=>[c[0],Array.isArray(c[2])?c[3]:c[4]])))}')();
let seed=936;Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const c=[48,55,60,64,67,71],l=new Float32Array(128),r=new Float32Array(128);
function cost(i,astra){
 let run;
 if(astra){
 const a=mk(i);a.on(...c);run=()=>a.e.render(l,r)
 }else{
 const s=makeSynth(48000,()=>{});Object.entries({...def,...Object.values(F)[i]}).forEach(([k,v])=>s.msg(['p',k,v]));c.forEach(n=>s.msg(['on',n]));run=()=>s.run(l,r)
 }
 for(let j=0;j<375;j++)run()
 const t=performance.now();for(let j=0;j<1500;j++)run();
 return (performance.now()-t)/4
}
for(let i of [1,2,7]){
 let d=[[],[]];for(let j=0;j<8;j++)for(let k of [j%2,1-j%2])d[k].push(cost(i,k))
 console.log(i,d.map(a=>a.slice(1).sort((a,b)=>a-b).map(v=>+v.toFixed(2))))
}

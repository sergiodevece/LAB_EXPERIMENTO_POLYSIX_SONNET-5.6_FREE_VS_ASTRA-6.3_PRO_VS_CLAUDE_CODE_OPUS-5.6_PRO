const {mk}=require('../astra/bench.cjs')
const fs=require('fs'),html=fs.readFileSync('../../sonnet/LAB-PS6.html','utf8');
const {makeSynth,def,F}=Function(html.slice(html.indexOf('function makeSynth'),html.indexOf('/* ===== INTERFAZ'))+html.slice(html.indexOf('const pc='),html.indexOf('const val='))+html.slice(html.indexOf('const F='),html.indexOf('const PERF='))+
'return {makeSynth,F,def:Object.fromEntries(MODS.flatMap(m=>m[1].map(c=>[c[0],Array.isArray(c[2])?c[3]:c[4]])))}')();
let seed=936;Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const {make,chord}=require('./bench.cjs')
const sr=48000, l=new Float32Array(128),r=new Float32Array(128);
function instrument(id,i,wave,drive){
 const dry=i===-1;
 if(id===0){
 const s=makeSynth(sr,()=>{});Object.entries({...def,...(dry?{wave,a:.002,cutoff:Math.log2(18000/20)/9.8,sat:drive,drift:0,kbd:0,env:0,res:0,s:1,vol:.25}:Object.values(F)[i])}).forEach(([k,v])=>s.msg(['p',k,v]));(dry?[103]:chord).forEach(n=>s.msg(['on',n]));return ()=>s.run(l,r)}
 if(id===1){
 let a=mk(dry?0:i,dry?{drive,env:0,track:0,res:0,cutoff:18000,fx:'off',volume:.25,sustain:1,attack:.002,lfoDepth:0,wave:wave?'pulse':'saw',width:.5}:{});
 a.on(...(dry?[103]:chord));return ()=>a.e.render(l,r)}
 const o=make(i);o.on(...chord);return ()=>o.e.render(l,r,128)
}
for(let id of [0,1])for(let wave of [0,1])for(let drive of [0,1]){
 const render=instrument(id,-1,wave,drive)
 const out=new Float32Array(120064)
 for(let j=0;j<out.length;j+=128){render();out.set(l,j)}
 fs.writeFileSync('g'+id+drive+wave+'.raw',Buffer.from(out.slice(24000,120000).buffer))
}
for(let i of [1,2,7,5]){
 let results=[[],[],[]]
 for(let j=0;j<8;j++)for(let k=0;k<3;k++){
 const id=(k+j)%3,render=instrument(id,i)
 for(let n=0;n<375;n++)render()
 const t=performance.now();for(let n=0;n<1500;n++)render()
 if(j)results[id].push((performance.now()-t)/4)
 }
 console.log('ms per second',i,results.map(a=>a.sort((x,y)=>x-y)[3].toFixed(2)))
}

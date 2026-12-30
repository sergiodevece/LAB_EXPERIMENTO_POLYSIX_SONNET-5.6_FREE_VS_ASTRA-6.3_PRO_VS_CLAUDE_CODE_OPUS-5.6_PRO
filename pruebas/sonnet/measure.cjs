const fs=require('fs'),html=fs.readFileSync('../../sonnet/LAB-PS6.html','utf8');
const {makeSynth,def,F}=Function(html.slice(html.indexOf('function makeSynth'),html.indexOf('/* ===== INTERFAZ'))+html.slice(html.indexOf('const pc='),html.indexOf('const val='))+html.slice(html.indexOf('const F='),html.indexOf('const PERF='))+
'return {makeSynth,F,def:Object.fromEntries(MODS.flatMap(m=>m[1].map(c=>[c[0],Array.isArray(c[2])?c[3]:c[4]])))}')();
let seed=936;Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
function synth(p={},sr=48000){
 let live=[],s=makeSynth(sr,l=>live=l),set=(k,v)=>s.msg(['p',k,v]),on=(...ns)=>ns.forEach(n=>s.msg(['on',n])),off=(...ns)=>ns.forEach(n=>s.msg(['off',n]));
 Object.entries({...def,...p}).forEach(([k,v])=>set(k,v));
 let run=(secs,file)=>{
 let n=Math.round(sr*secs),l=new Float32Array(n),r=new Float32Array(n);
 for(let i=0;i<n;i+=128)s.run(l.subarray(i,i+128),r.subarray(i,i+128))
 if(file)fs.writeFileSync(file+'.raw',Buffer.concat([Buffer.from(l.buffer),Buffer.from(r.buffer)]))
 let pk=0,sum=0,tail=0;for(let a of [l,r])for(let i=0;i<n;i++){pk=Math.max(pk,Math.abs(a[i]));sum+=a[i]*a[i];if(i>n-sr*.05)tail=Math.max(tail,Math.abs(a[i]))}
 return {pk:+pk.toFixed(5),rms:+Math.sqrt(sum/(2*n)).toFixed(6),tail:+tail.toFixed(8),live}}
 return {run,set,on,off,panic:()=>s.msg(['panic'])}}
let c=[48,55,60,64,67,71]
for(let sr of [44100,48000,96000])for(let [n,p] of Object.entries(F)){
 let a=synth(p,sr);a.on(...c);let v=a.run(4,sr==48000&&n==='Dream Ensemble'?'ens':null);a.panic();console.log(sr,n,v.pk,v.rms,'panic tail',a.run(.15).tail)}
let a=synth({drift:0,env:0,kbd:0,res:0,cutoff:1,sat:0,s:1});a.on(69);a.run(.5);a.run(2,'la')
a=synth(F['Poly Brass']);a.on(60,64,67);a.run(.3);a.set('hold',1);a.off(60,64,67);a.set('hold',0);a.run(2);console.log('hold stuck',a.run(1));a.panic();console.log('panic',a.run(.15))
for(let arp of [0,1])for(let first of [true,false]){
 a=synth({...F['Poly Brass'],arp});if(first)a.set('hold',1);a.on(60,64,67);a.run(.2);if(!first)a.set('hold',1);a.off(60,64,67);let seq=[];for(let i=0;i<6;i++)seq.push(a.run(.25).live);a.set('hold',0);a.run(2);console.log({arp,first,seq,after:a.run(.5).pk})}
a=synth({r:4});a.on(...c);console.log(a.run(.3));a.on(72);console.log('steal',a.run(.1));a.off(55);a.run(.1);a.on(73);console.log('release steal',a.run(.1));
for(let amode of [0,1,2]){
a=synth({arp:1,hold:1,amode,arange:1});a.on(60,64,67);a.off(60,64,67);let seq=[];for(let i=0;i<8;i++){seq.push(a.run(.1).live);a.run(.15)}console.log('pattern',amode,seq.flat());}
for(let n of [69,81,93])for(let filt of [0,1]){
 a=synth({drift:0,env:0,kbd:0,res:0,cutoff:filt?Math.log2(110/20)/9.8:1,sat:0,s:1,vol:.1},96000);a.on(n);a.run(.25);a.run(1,'f'+n+filt)}
for(let first of [true,false]){
 a=synth({...F['Poly Brass'],arp:1,arange:1});if(first)a.set('hold',1);a.on(60,64,67);a.run(.2);if(!first)a.set('hold',1);a.off(60,64,67);a.run(1);console.log('arp hold first?',first,a.run(1));a.set('hold',0);a.run(1);console.log('off',a.run(.5))}

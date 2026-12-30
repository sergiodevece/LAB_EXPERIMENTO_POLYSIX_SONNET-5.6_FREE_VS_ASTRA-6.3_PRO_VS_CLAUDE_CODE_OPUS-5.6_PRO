const fs=require('fs'),h=fs.readFileSync(process.env.OPUS||'../../opus/LAB-PS6.html','utf8');
const {PS6Core,P,FACTORY}=Function(h.split('<script id="ps6-dsp">')[1].split('</script>')[0]+h.slice(h.indexOf('const pct ='),h.indexOf('const val = Object.fromEntries'))+';return {PS6Core,P,FACTORY}')();
const chord=[48,55,60,64,67,71],tri=[60,64,67];
function make(i=-1,params={},sr=48000){
 const e=new PS6Core(sr);
 const set=p=>e.msg({t:'all',p}),on=(...ns)=>ns.forEach(n=>e.msg({t:'on',n,v:.8})),off=(...ns)=>ns.forEach(n=>e.msg({t:'off',n}));
 set({...FACTORY[i]?.p,...params});
 function run(t,f){
 const n=Math.round(sr*t),L=new Float32Array(n),R=new Float32Array(n);
 for(let j=0;j<n;j+=128)e.render(L.subarray(j,j+128),R.subarray(j,j+128),Math.min(128,n-j));
 if(f)fs.writeFileSync(f+'.raw',Buffer.concat([Buffer.from(L.buffer),Buffer.from(R.buffer)]));
 let pk=0,tail=0,pl=0,pr=0,cross=0;
 for(let j=0;j<n;j++){let l=L[j],r=R[j],m=Math.max(Math.abs(l),Math.abs(r));pk=Math.max(pk,m);if(j>=n-sr*.05)tail=Math.max(tail,m);pl+=l*l;pr+=r*r;cross+=l*r}
 if(!isFinite(pk))throw Error('nonfinite')
 return {pk,rms:Math.sqrt((pl+pr)/(2*n)),tail,corr:cross/Math.sqrt(pl*pr)}}
 return {e,set,on,off,run,notes:()=>e.V.filter(v=>v.on).map(v=>v.note),panic:()=>e.msg({t:'panic'})}
}
module.exports={make,PS6Core,P,FACTORY,chord};if(require.main!==module)return;
for(let vol of [.7,.6])for(let sr of [44100,48000,96000])for(let i=0;i<8;i++){
 const a=make(i,{vol},sr);a.on(...chord);const {pk,rms,corr}=a.run(4);a.panic();console.log('preset',vol,sr,i,pk.toFixed(5),rms.toFixed(6),corr.toFixed(4),a.run(.15).tail,a.notes().length)}
for(let arpOn of [0,1])for(let first of [1,0]){
 let a=make(2,{arpOn,hold:first});a.on(...tri);a.run(.2);if(!first)a.set({hold:1});a.off(...tri);let b=a.run(1.5);let h=Array.from(a.e.act.keys());a.set({hold:0});a.run(2);console.log('hold',arpOn,first,h,b.rms,a.run(.5).pk,a.notes())}
let a=make(0);a.on(...chord);a.run(.3);a.on(72);a.run(.005);console.log('steal',a.notes());a.off(60);a.run(.1);a.on(73);a.run(.1);console.log('steal release',a.notes())
for(let arpMode of [0,1,2])for(let arpRange of [0,1,2]){
 let a=make(2,{arpOn:1,hold:1,arpRange,arpMode,bpm:121}),e=a.e; a.on(...tri);a.off(...tri);
 const x=[],tick=e.arpTick.bind(e),play=e.play.bind(e);let frame=0;
 e.arpTick=()=>{tick();frame+=8};e.play=(n,v)=>{x.push([frame,n]);play(n,v)};
 a.run(20);console.log('arp',arpRange+1,arpMode,x.slice(0,17).map(t=>t[1]).join(','),x.length,Math.max(...x.map(([n],i)=>Math.abs(n-i*48000*15/121))))}
for(let n of [69,81,93])for(let cut of [110,18000]){
 let a=make(-1,{drive:0,eg:0,kbd:0,res:0,cut,fx:0,vol:.1,s:1,a:.002,mgInt:0},96000);a.on(n);a.run(.25);a.run(1,'f'+n+'-'+cut)}
for(let fx of [0,1,2,3]){let a=make(5,{vol:.6,fx});a.on(...chord);console.log('fx',fx,a.run(4))}
let b=make(0,{vol:1});b.on(...chord);let max=0;
for(let i=0;i<1000;i++){
 b.set({...FACTORY[i%8].p,drive:i%3?1:0,res:1,fxInt:1,fxRate:1,cut:i%2?18000:24,arpOn:+!!(i%5),bpm:240,arpRange:2});
 max=Math.max(max,b.run(.02).pk)
}
b.off(...chord);console.log('stress',max,b.run(7).tail,b.notes());

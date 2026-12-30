const fs=require('fs'),h=fs.readFileSync(process.argv[2]||'../../astra/LAB-PS6.html','utf8');
const {PS6Engine,PS6FX,p,factory}=Function(h.split('<script id="engine">')[1].split('</script>')[0]+h.slice(h.indexOf('const base={'),h.indexOf('let index=0,edited'))+';return {PS6Engine,PS6FX,p,factory}')();
function mk(i=0,opts={},sr=48000){
 const hits=[];let e=new PS6Engine(sr,{...p,...factory[i].patch,...opts},()=>{});
 const hit=e.hit.bind(e);e.hit=()=>{hit();hits.push([e.sample,e.arpNote])}
 function run(t,f){
 let n=Math.round(sr*t),L=new Float32Array(n),R=new Float32Array(n),pk=0,tail=0,pow=0,cross=0,pl=0,pr=0;
 for(let j=0;j<n;j+=128)e.render(L.subarray(j,j+128),R.subarray(j,j+128));
 if(f)fs.writeFileSync(f+'.raw',Buffer.concat([Buffer.from(L.buffer),Buffer.from(R.buffer)]));
 for(let j=0;j<n;j++){
 let l=L[j],r=R[j],m=Math.max(Math.abs(l),Math.abs(r));pk=Math.max(pk,m);if(j>=n-sr*.05)tail=Math.max(tail,m);pl+=l*l;pr+=r*r;cross+=l*r}
 if(!isFinite(pk))throw Error('nonfinite');
 return {pk,rms:Math.sqrt((pl+pr)/(2*n)),tail,corr:cross/Math.sqrt(pl*pr)}}
 return {e,hits,run,on:(...ns)=>ns.forEach(note=>e.receive({type:'on',id:note,note,vel:.84})),off:(...ns)=>ns.forEach(id=>e.receive({type:'off',id})),set:patch=>e.receive({type:'set',patch}),panic:()=>e.receive({type:'panic'}),notes:()=>e.synth.voices.filter(v=>v.active).map(v=>v.note)}
}
module.exports={mk,factory,PS6FX};if(require.main!==module)return;
const c=[48,55,60,64,67,71],tri=[60,64,67];
for(let vol of [.6,.77])for(let sr of [44100,48000,96000])for(let i=0;i<8;i++){
 const a=mk(i,{volume:vol},sr);a.on(...c);const {pk,rms,corr}=a.run(4);a.panic();console.log('preset',vol,sr,i,pk.toFixed(5),rms.toFixed(6),corr.toFixed(4),a.run(.15).tail,a.e.synth.mask())}
for(let arp of [false,true])for(let first of [true,false]){
 let a=mk(2,{arp,hold:first});a.on(...tri);a.run(.2);if(!first)a.set({hold:true});a.off(...tri);let b=a.run(1.5);a.set({hold:false});a.run(2);console.log('hold',arp,first,b.rms,a.hits.map(t=>t[1]),a.run(.5).pk,a.notes())}
let a=mk();a.on(...c);a.run(.3);a.on(72);a.run(.002);console.log('steal2ms',a.notes());a.run(.003);console.log('steal5ms',a.notes());a.off(55);a.run(.1);a.on(73);a.run(.1);console.log('steal release',a.notes())
for(let direction of ['up','down','both'])for(let range of [1,2,3]){
 let a=mk(2,{arp:true,hold:true,range,direction,bpm:121});a.on(...tri);a.off(...tri);a.run(10);console.log('arp',range,direction,a.hits.slice(0,17).map(t=>t[1]).join(','),Math.max(...a.hits.map(([n],i)=>Math.abs(n-i*48000*30/121))))}
for(let note of [69,81,93])for(let cutoff of [110,18000]){
 let a=mk(0,{drive:0,env:0,track:0,res:0,cutoff,fx:'off',volume:.1,sustain:1,attack:.002,lfoDepth:0},96000);a.on(note);a.run(.25);a.run(1,'f'+note+'-'+cutoff)}
for(let fx of ['off','ensemble','phaser','chorus']){
 let a=mk(5,{volume:.6,fx});a.on(...c);console.log('fx',fx,a.run(4))}
let b=mk(0,{volume:1});b.on(...c);let max=0;
for(let i=0;i<1000;i++){
 b.set({...factory[i%8].patch,drive:i%3?1:0,res:1,intensity:1,speed:6,cutoff:i%2?18000:24,arp:!!(i%5),bpm:260,range:3});
 max=Math.max(max,b.run(.02).pk)
}
b.off(...c);console.log('stress',max,b.run(7).tail,b.notes());

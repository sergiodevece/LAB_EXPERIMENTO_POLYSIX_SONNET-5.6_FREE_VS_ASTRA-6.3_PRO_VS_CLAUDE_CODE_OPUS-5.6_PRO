const {make,PS6Core,P,FACTORY,chord}=require('./bench.cjs');
const params={drive:0,eg:0,kbd:0,res:0,cut:18000,fx:0,vol:.25,s:1,a:.002,mgInt:0};
for(let n of [69,103])for(let drive of n===69?[0]:[0,1])for(let wave of n===69?[0]:[0,1]){
 const a=make(-1,{...params,drive,wave});a.on(n);a.run(.5);a.run(2,'s'+n+drive+wave);
}
let seed=936;const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296),a=make(2),keys=Object.keys(P),down=new Set();
let pk=0,reset=0;const fallback=a.e.reset.bind(a.e);a.e.reset=()=>{reset++;fallback()};
for(let i=0;i<12000;i++){
 const v=rnd();
 if(v<.40){
 const n=Math.floor(rnd()*84)+24;
 if(down.has(n)){down.delete(n);a.off(n)}else{down.add(n);a.on(n)}
 }else{
 const k=keys[Math.floor(rnd()*keys.length)],p=P[k],b=p.k;
 const x=b?(b[2]?b[0]*(b[1]/b[0])**rnd():b[0]+(b[1]-b[0])*rnd()):Math.floor(rnd()*(p.s?.length||2));
 a.set({[k]:x})
 }
 pk=Math.max(pk,a.run(128/48000).pk)
}
a.set({hold:0});a.off(...down);console.log('random',pk,reset,a.run(42).tail,a.notes(),a.e.phys.size,a.e.act.size);
for(let event of ['wave','fx','vol','steal','panic','oct']){
 let peak=0,step=0,ratio=0;
 for(let j=0;j<20;j++){
 let a=make(2);a.on(...chord);a.run(.25+j*.007);
 let L=new Float32Array(128),R=new Float32Array(128);
 a.e.render(L,R,128);
 let d=0;for(let i=1;i<128;i++) d=Math.max(d,Math.abs(L[i]-L[i-1]),Math.abs(R[i]-R[i-1]));
 const l=L[127],r=R[127];
 if(event==='steal')a.on(72);else if(event==='panic')a.panic();else a.set({[event]:({wave:2,fx:3,vol:0,oct:2})[event]});
 a.e.render(L,R,128);let jump=Math.max(Math.abs(L[0]-l),Math.abs(R[0]-r));step=Math.max(step,jump);peak=Math.max(peak,d);ratio=Math.max(ratio,jump/d)
 } console.log('transition',event,step,peak,ratio)
}
let u=make(4);u.e.keyDown(60,.1);u.run(.4);u.e.keyDown(72,1);u.run(.4);u.off(72);u.run(.4);console.log('unison',u.e.ust,u.e.V.map(v=>[v.note,v.velT]));
let v=make(2,{r:1});v.on(60);v.run(.2);v.off(60);for(let t of [1,2,3,4]) console.log('release',t,v.run(1).tail,v.e.V[0].e,v.notes())

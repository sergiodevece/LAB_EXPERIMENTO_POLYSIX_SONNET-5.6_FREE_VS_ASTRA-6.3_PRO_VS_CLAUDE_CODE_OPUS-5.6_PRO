const {make,FACTORY,chord}=require('./bench.cjs')
let b=make(0,{vol:1});b.on(...chord);let max=0;
for(let i=0;i<1000;i++){
 b.set({...FACTORY[i%8].p,drive:i%3?1:0,res:1,fxInt:1,fxRate:1,cut:i%2?18000:24,arpOn:+!!(i%5),bpm:240,arpRange:2});
 max=Math.max(max,b.run(.02).pk)
}
b.off(...chord);for(let t=1;t<=18;t++) {const y=b.run(1);console.log('t',t,y.tail,b.notes(),b.e.status().nt)}

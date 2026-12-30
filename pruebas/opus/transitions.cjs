const {make,chord}=require('./bench.cjs')
const sr=48000
for(let event of ['wave','fx','vol','steal','panic','oct']){
 let maxRatio=0,bMax=0,aMax=0
 for(let j=0;j<20;j++){
 const a=make(2);a.on(...chord);a.run(.25+j*.007)
 let l=0,r=0
 function measure(first){
 const L=new Float32Array(128),R=new Float32Array(128)
 let max=0
 for(let block=0;block<15;block++){
  a.e.render(L,R,128)
  for(let i=0;i<128;i++){
   if(!first||block||i)max=Math.max(max,Math.abs(L[i]-l),Math.abs(R[i]-r))
   l=L[i];r=R[i]
  }
 }
 return max
 }
 const before=measure(true)
 if(event==='steal')a.on(72);else if(event==='panic')a.panic();else a.set({[event]:({wave:2,fx:3,vol:0,oct:2})[event]})
 const after=measure(false)
 maxRatio=Math.max(maxRatio,after/before);bMax=Math.max(bMax,before);aMax=Math.max(aMax,after)
 }
 console.log(event,bMax,aMax,maxRatio)
}

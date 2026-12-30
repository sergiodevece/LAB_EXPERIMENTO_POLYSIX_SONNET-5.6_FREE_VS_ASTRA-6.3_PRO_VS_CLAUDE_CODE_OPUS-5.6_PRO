const {make}=require('./bench.cjs')
for(let wave of [0,1])for(let drive of [0,1]){
 const a=make(-1,{drive,eg:0,kbd:0,res:0,cut:18000,fx:0,vol:.25,s:1,a:.002,mgInt:0,wave})
 // Control de laboratorio. Únicamente en esta instancia aislada se fuerza la ruta 1x.
 a.e.os=1
 a.on(103);a.run(.5);a.run(2,'base'+drive+wave)
}

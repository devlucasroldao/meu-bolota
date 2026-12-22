import assert from'assert';import*as L from'../site/logica.js';const F={modo:'ferias'},D=(d,h,m)=>new Date(2026,11,d,h,m);
let a=L.avisos({},F,D(22,21,51));assert.equal(a[0].titulo,'Cama em 10 minutos');assert(/treino A/.test(a[0].corpo));assert.equal(L.avisos({},F,D(22,21,55)).length,0);
assert.equal(L.avisos({},F,D(22,12,0))[0].titulo,'Almoço');assert.equal(L.avisos({'2026-12-22':{ref:{almoco:{ok:true}}}},F,D(22,12,0)).length,0);
assert.equal(L.avisos({},F,D(22,20,0))[0].tipo,'cobra');assert.equal(L.avisos({'2026-12-22':{treino:{st:'feito',letra:'A'}}},F,D(22,20,0)).length,0);
assert.equal(L.avisos({},{...F,avisos:{cama:false}},D(22,21,51)).length,0);
const N={modo:'ferias',horarios:{ferias:{dormir:'00:30'}}};assert.equal(L.avisos({},N,D(23,0,20))[0].dia,'2026-12-22');assert.equal(L.agenda(N,'2026-12-22',true).at(-1)[1],'Dormir');console.log('logica ok');

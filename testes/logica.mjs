import assert from'assert';import*as L from'../site/logica.js';const F={modo:'ferias'},D=(d,h,m)=>new Date(2026,11,d,h,m);
let a=L.avisos({},F,D(22,21,51));assert.equal(a[0].titulo,'A cama está te chamando');assert(/treino A/.test(a[0].corpo));assert.equal(L.avisos({},F,D(22,21,55)).length,0);
assert.equal(L.avisos({},F,D(22,12,0))[0].titulo,'Almoço: ouvi dizer que tem comida');assert.equal(L.avisos({'2026-12-22':{ref:{almoco:{ok:true}}}},F,D(22,12,0)).length,0);
assert.equal(L.avisos({},F,D(22,20,0))[0].tipo,'cobra');assert.equal(L.avisos({'2026-12-22':{treino:{st:'feito',letra:'A'}}},F,D(22,20,0)).length,0);
assert.equal(L.avisos({},{...F,avisos:{cama:false}},D(22,21,51)).length,0);
const N={modo:'ferias',horarios:{ferias:{dormir:'00:30'}}};assert.equal(L.avisos({},N,D(23,0,20))[0].dia,'2026-12-22');assert.equal(L.agenda(N,'2026-12-22',true).at(-1)[1],'Dormir');
assert.equal(L.avisos({},F,D(22,23,31))[0].tipo,'acabado');
const h=(d,H,M)=>L.humor({},F,D(d,H,M));assert.equal(h(22,4,0),'dormindo');assert.equal(h(22,7,40),'fome');assert.equal(h(22,13,10),'bravo');assert.equal(h(22,21,20),'sono');assert.equal(h(23,0,10),'acabado');
const E={modo:'faculdade',aulasDe:'2027-02-22',aulasAte:'2027-07-01'};assert.equal(L.modoDe(E,'2026-12-22'),'ferias');assert.equal(L.modoDe(E,'2027-03-01'),'faculdade');assert.equal(L.modoDe(E,'2027-07-02'),'ferias');assert.equal(L.modoDe({modo:'faculdade'},'2026-12-22'),'faculdade');
assert(L.ler('{"aulasDe":"22/02/2027"}').erro);assert.equal(L.ler('{"aulasDe":"2027-02-22"}').plano.aulasDe,'2027-02-22');
assert.equal(L.milhar('7400'),'7.400');assert.equal(L.milhar('7.400,'),'7.400');assert.equal(L.milhar('abc'),'');
const M={...F,...L.migra(F)};for(let i=0;i<1440;i+=5)assert.deepEqual(L.avisos({},M,D(22,0,i)),L.avisos({},F,D(22,0,i)));
const N0={...L.COMECO,horarios:{ferias:{...L.COMECO.horarios.ferias,dias:[]}}};assert.equal(L.treino({},N0,'2026-12-22').dia,false);assert(L.humor({},N0,D(22,12,40)));
// treino em dias que variam (22/12/2026 é terça)
const X={...F,vezes:3},tx=(dd,k)=>L.treino(dd,X,k),fe={treino:{st:'feito',letra:'A'}};assert(tx({},'2026-12-22').talvez);assert(!tx({},'2026-12-22').dia);assert(tx({'2026-12-22':{vai:true}},'2026-12-22').dia);assert(!tx({'2026-12-22':{vai:false}},'2026-12-22').talvez);
assert(tx({},'2026-12-25').dia);assert(!tx({},'2026-12-25').talvez);assert.equal(tx({'2026-12-21':fe,'2026-12-22':fe,'2026-12-23':fe},'2026-12-24').dia,false);
assert.equal(L.avisos({},X,D(22,6,0)).find(a=>a.tipo==='talvez').titulo,'Vai treinar hoje?');assert(!L.avisos({'2026-12-22':{vai:false}},X,D(22,6,0)).some(a=>a.tipo==='talvez'));assert(!L.avisos({},X,D(22,20,0)).some(a=>a.tipo==='cobra'));
assert.equal(L.ler('{"vezes":4}').plano.vezes,4);assert(L.ler('{"vezes":9}').erro);console.log('logica ok');

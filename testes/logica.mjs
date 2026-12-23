import assert from'assert';import*as L from'../site/logica.js';const F={modo:'ferias'},D=(d,h,m)=>new Date(2026,11,d,h,m);
let a=L.avisos({},F,D(22,21,51));assert.equal(a[0].tipo,'cama');assert(/treino A/.test(a[0].corpo));assert.equal(L.avisos({},F,D(22,21,55)).length,0);
assert.equal(L.avisos({},F,D(22,12,0))[0].tipo,'r-almoco');assert.equal(L.avisos({'2026-12-22':{ref:{almoco:{ok:true}}}},F,D(22,12,0)).length,0);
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
assert.equal(L.avisos({},X,D(22,6,0)).find(a=>a.tipo==='talvez').tipo,'talvez');assert(!L.avisos({'2026-12-22':{vai:false}},X,D(22,6,0)).some(a=>a.tipo==='talvez'));assert(!L.avisos({},X,D(22,20,0)).some(a=>a.tipo==='cobra'));
assert.equal(L.ler('{"vezes":4}').plano.vezes,4);assert(L.ler('{"vezes":9}').erro);console.log('logica ok');
// a cara do dia
{const L=await import('../site/logica.js'),c={v:2},r=n=>Object.fromEntries(L.REF.slice(0,n).map(x=>[L.slug(x.nome),{ok:true}])),D={
 '2026-12-14':{dormiu:'02:00',acordou:'05:00',treino:{st:'nao',letra:'A'}},'2026-12-15':{dormiu:'22:00',acordou:'06:00',ref:r(5),treino:{st:'feito',letra:'A'}},
 '2026-12-16':{ref:r(1)},'2026-12-17':{dormiu:'22:00',acordou:'06:00',ref:r(7),treino:{st:'feito',letra:'B'}},'2026-12-18':{treino:{st:'feito',letra:'C'},ativ:{a:{tipo:'Pedal',min:40}}}};
 const g=k=>L.dia(D,c,k,'2026-12-20')?.h??null,e=(a,b)=>{if(a!==b)throw Error('dia: '+a+' != '+b)};
 e(g('2026-12-14'),'caveira');e(g('2026-12-15'),'oculos');e(g('2026-12-16'),'pensativo');e(g('2026-12-17'),'estrela');e(g('2026-12-18'),'forte');e(g('2026-12-19'),null);console.log('dia ok')}

// duas animações com o mesmo nome: a segunda atropela a primeira em silêncio
{const fs=await import('node:fs'),css=fs.readFileSync(new URL('../site/estilo.css',import.meta.url),'utf8'),n=[...css.matchAll(/@keyframes\s+([\w-]+)/g)].map(x=>x[1]),d=n.filter((x,i)=>n.indexOf(x)!==i);if(d.length)throw Error('animação repetida: '+[...new Set(d)]);console.log('animações ok',n.length)}
// opções da refeição vindas da IA
{const L=await import('../site/logica.js'),p=L.ler('{"refeicoes":[{"hora":"07:30","nome":"Café","itens":"2 ovos","outras":["pão com queijo","",5,"iogurte"]},{"hora":"12:00","nome":"Almoço","itens":"arroz"}]}').plano.refeicoes;
 if(JSON.stringify(p[0].outras)!=='["pão com queijo","iogurte"]'||'outras'in p[1])throw Error('opções: '+JSON.stringify(p));console.log('opções ok')}
{ // cada refeição com o seu desenho
 const fs=await import('node:fs'),t=fs.readFileSync(new URL('../site/app.js',import.meta.url),'utf8'),{slug}=await import('../site/logica.js');
 const f=new Function('slug',t.match(/^const icR=.*$/m)[0]+';return icR')(slug);
 for(const[n,h,q]of[['Café da manhã','07:30','cafe'],['Lanche da manhã','10:00','lanche'],['Almoço','12:00','comida'],['Lanche da tarde','15:30','lanche'],['Café da tarde','16:00','lanche'],['Jantar','19:00','jantar'],['Janta','20:00','jantar'],['Ceia','22:00','ceia'],['Pré-treino','05:30','lanche'],['Refeição 2','12:30','comida'],['','','cafe']])if(f(n,h)!==q)throw Error('ícone '+n+': '+f(n,h));
 console.log('ícones ok')}
{const{totA,litro,durS,sonecas}=await import('../site/logica.js');const d={agua:{b:{ml:500},a:{ml:1000},c:null},soneca:{x:{de:'13:00',ate:'14:20'},y:null}};
 if(totA(d)!==1500||litro(1500)!=='1,5 L'||litro(250)!=='250 ml'||litro(3000)!=='3 L'||sonecas(d).length!==1||durS(sonecas(d)[0][1])!==80||durS({de:'23:50',ate:'00:10'})!==20)throw Error('água ou soneca');console.log('água e soneca ok')}
{const L=await import('../site/logica.js'),c={modo:'ferias'},ref=(...q)=>Object.fromEntries(['cafedamanha','almoco','lanchedatarde','jantar'].map((k,i)=>[k,{ok:!!q[i],txt:q[i]==='sim'?'':'pão',q:q[i]}])),e=(a,b)=>{if(a!==b)throw Error('nota: '+a+' != '+b)};
 e(L.qualR(c,'almoco',{ok:true,txt:''}),'sim');e(L.qualR(c,'almoco',{ok:true,txt:'pizza'}),'');e(L.qualR(c,'almoco',{ok:false,q:'fora'}),'');e(L.atraso('08:05','05:20'),165);e(L.atraso('00:20','23:45'),35);e(L.atraso('05:00','05:20'),-20);
 const v=(a,q)=>L.dia({'2026-12-10':{acordou:a,ref:ref(...q),treino:{st:'nao'}},'2026-12-09':{},'2026-12-10b':{}},c,'2026-12-10','2026-12-20').t.join('|');
 if(!/1 fora do plano, 1 pulada/.test(v('08:05',['fora','sim','pulou','sim'])))throw Error(v('08:05',['fora','sim','pulou','sim']));
 const h=q=>L.dia({'2026-12-10':{dormiu:'22:00',acordou:'05:20',ref:ref(...q)}},c,'2026-12-10','2026-12-20').h;e(h(['sim','sim','sim','sim'])==='estrela'||h(['sim','sim','sim','sim'])==='feliz',true);if(h(['fora','fora','pulou','pulou'])===h(['sim','sim','sim','sim']))throw Error('nota não muda a cara');console.log('notas das refeições ok')}
{const L=await import('../site/logica.js'),c={modo:'ferias'},h=x=>L.astral({'2026-12-23':x},c,new Date(2026,11,23,16)).h,e=(a,b)=>{if(a!==b)throw Error('astral: '+a+' != '+b)};
 e(h({}),'');e(h({acordou:'08:05',ref:{cafedamanha:{ok:true,txt:'pão',h:'10:30',q:'fora'},almoco:{ok:true,txt:'x',q:'meio'},lanchedatarde:{ok:true,q:'pulou'}}}),L.numD('2026-12-23')%7===0?'drama':L.numD('2026-12-23')%2?'poca':'preocupado');e(h({acordou:'08:05'}),'preocupado');e(h({acordou:'05:20',treino:{st:'feito'},ref:{cafedamanha:{ok:true,txt:''},almoco:{ok:true,txt:''}}}),'oculos');
 const{bicho,NOME,CHAPEUS}=await import('../site/bicho.js');for(const n of Object.keys(NOME))for(const q of Object.keys(CHAPEUS))if(/NaN|undefined/.test(bicho(n,'',q)))throw Error('desenho '+n+' '+q);const{frase}=await import('../site/bicho.js');for(const n of Object.keys(NOME))if(!frase(n,1))throw Error('sem fala '+n);console.log('mascote e astral ok')}
{const L=await import('../site/logica.js'),{NOME}=await import('../site/bicho.js'),fs=await import('fs');for(const g in L.FALAS)for(let i=0;i<L.FALAS[g].length;i++){const x=L.falaA(g,'2026-12-23',i,{R:'Almoço',L:'A',Q:'1 L',M:'3 L',F:'2 L',X:'Falta 1.',A:'Amanhã.'});if(/[{}]|undefined/.test(x.titulo+x.corpo)||!NOME[x.cara]||!fs.existsSync(new URL('../site/caras/'+x.cara+'.png',import.meta.url))||x.titulo.length>42||x.corpo.length>125)throw Error('fala '+g+' '+JSON.stringify(x))}
 const c={modo:'ferias',agua:{meta:3000},avisos:{nivel:'medio',agua:true}},g=(agua,h,m)=>L.avisos({'2026-12-22':{agua}},c,new Date(2026,11,22,h,m)).find(a=>/^agua/.test(a.tipo));
 const p=g({a:{ml:500,h:'09:00'}},14,30),n=g({a:{ml:500,h:'09:00'},b:{ml:500,h:'13:00'}},14,30),em=(x,k)=>L.FALAS[k].some(f=>f[2]===x.cara&&x.titulo===f[0]);if(!em(p,'aguaParou')||!em(n,'agua')||!em(g({},14,30),'aguaNada')||!em(g({},10,30),'aguaZero'))throw Error('agua '+JSON.stringify([p,n]));if(!/500 ml/.test(p.corpo))throw Error(p.corpo);console.log('falas ok')}

const DS=['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'],DL=['domingo','segunda','terça','quarta','quinta','sexta','sábado'];
const TR={A:'peito, ombro e tríceps',B:'costas e bíceps',C:'pernas e abdômen'};
const DEF={ferias:{acordar:'05:20',dormir:'22:00',dias:[2,3,4]},faculdade:{acordar:'05:20',dormir:'22:00',acordarAula:'07:00',dormirAula:'23:45',dias:[1,5,6],aulas:[1,2,3]}};
const REF=[['05:40','Pré-treino','60 g de aveia + 1 banana','treino'],['07:30','Café da manhã','2 ovos + 3 claras, 2 fatias de pão integral, 80 g de cottage','sempre'],['12:00','Almoço','180 g de frango (cru), 150 g de arroz, 1 concha de feijão, salada','sempre'],['15:30','Lanche da tarde','1 iogurte grego (170 g), 1 fruta, 20 g de castanhas','sempre'],['17:50','Lanche da mochila','1 banana + 2 ovos cozidos','aula'],['19:00','Jantar','160 g de frango ou peixe (cru), 100 g de batata-doce, salada','sem aula'],['23:15','Chegada da faculdade','Omelete de 3 ovos com cottage','aula']].map(([hora,nome,itens,quando])=>({hora,nome,itens,quando}));
const cama=b=>{const d=min(b.dormir);return d<min(b.acordar)?d+1440:d};
const slug=t=>t.normalize('NFD').replace(/[^a-zA-Z0-9]+/g,'').toLowerCase()||'x';
const pad=n=>String(n).padStart(2,'0'),key=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const D=k=>{const[a,b,c]=k.split('-');return new Date(+a,b-1,+c,12)},add=(k,n)=>{const d=D(k);d.setDate(d.getDate()+n);return key(d)},dow=k=>D(k).getDay();
const min=t=>{const[a,b]=t.split(':');return a*60+ +b},hm=m=>pad(Math.floor(m/60))+':'+pad(m%60);
const dur=m=>m<60?m+' min':Math.floor(m/60)+'h'+(m%60?pad(m%60):'');
const todayKey=n=>key(new Date(n.getTime()-4*36e5));
const conf=(c,m)=>({...DEF[m],...(c.horarios?.[m]||{})});
const sono=d=>{if(!d?.dormiu||!d?.acordou)return null;return (min(d.acordou)-min(d.dormiu)+1440)%1440};
const modoDe=(c,k)=>c.aulasDe?(k>=c.aulasDe&&(!c.aulasAte||k<=c.aulasAte)?'faculdade':'ferias'):c.modo||'ferias';
function base(c,k){const m=modoDe(c,k),f=conf(c,m),w=dow(k),fac=m==='faculdade',aula=fac&&f.aulas.includes(w),pos=fac&&f.aulas.includes((w+6)%7);
 return{m,f,w,aula,pos,plan:f.dias.includes(w),acordar:pos?f.acordarAula:f.acordar,dormir:aula?f.dormirAula:f.dormir}}
function treino(days,c,k){
 const seg=add(k,-((dow(k)+6)%7)),wk=[...Array(7)].map((_,i)=>add(seg,i)),t=x=>days[x]?.treino;
 const feitos=wk.filter(x=>t(x)?.st==='feito').length;
 const last=Object.keys(days).filter(x=>x<k&&t(x)?.st==='feito').sort().pop();
 const nx=l=>({A:'B',B:'C',C:'A'})[l]||'A',hoje=t(k)?.st?t(k):null,letra=hoje?.letra||nx(last&&t(last).letra),vz=c?.vezes||0,meta=vz||c&&base(c,k).f.dias.length;
 const falta=x=>wk.filter(y=>y<x&&['nao','minimo'].includes(t(y)?.st)&&base(c,y).plan).length-wk.filter(y=>y<x&&t(y)?.st==='feito'&&!base(c,y).plan).length;
 const treina=x=>{const b=base(c,x);return b.plan||(wk.includes(x)&&b.w!==0&&!b.pos&&falta(x)>0)};
 if(vz){ // dias que variam: a pessoa decide no dia, até bater a meta da semana
  const antes=wk.filter(x=>x<k&&t(x)?.st==='feito').length,resta=vz-antes,dias=7-((dow(k)+6)%7),folga=resta<dias,vai=days[k]?.vai;
  return{seg,wk,feitos,meta,letra,hoje,resta,talvez:resta>0&&folga&&vai==null&&!hoje,dia:resta>0&&(vai===true||!folga&&vai!==false),repo:false,prox:vz>feitos&&dias>1?add(k,1):add(seg,7),proxLetra:hoje?.st==='feito'?nx(letra):letra,pouco:(sono(days[k])??999)<300}}
 let prox=add(k,1);for(let i=0;i<13&&!treina(prox);i++)prox=add(prox,1);
 return{seg,wk,feitos,meta,letra,hoje,dia:treina(k),repo:treina(k)&&!base(c,k).plan,prox,proxLetra:hoje?.st==='feito'?nx(letra):letra,pouco:(sono(days[k])??999)<300}}
// livre: mostra a linha do treino mesmo em dia de descanso, sem o pré-treino
function agenda(c,k,tr,livre){const b=base(c,k),a=[];
 a.push([b.acordar,'Acordar',c.aoAcordar??'Água e creatina']);
 if(tr||livre)a.push([b.pos?hm(min(b.acordar)+15):hm(min(b.acordar)+40),'Treino','']);
 for(const x of c.refeicoes||REF){const q=x.quando;if(q==='treino'&&(!tr||b.pos)||q==='aula'&&!b.aula||q==='sem aula'&&b.aula)continue;a.push([x.hora,x.nome,x.itens,slug(x.nome)])}
 a.push([b.dormir,'Dormir','']);const o=x=>x[1]==='Dormir'?cama(b):min(x[0]);return a.sort((x,y)=>o(x)-o(y))}
const num=t=>{const x=parseFloat(String(t).replace(',','.'));return x>0&&x<100000?Math.round(x*100)/100:null};
const br=x=>x.toLocaleString('pt-BR',{maximumFractionDigits:2});
// sonecas ficam fora do sono da noite: cada uma tem começo e, quando termina, fim
const sonecas=d=>Object.entries(d?.soneca||{}).filter(x=>x[1]?.de).sort((a,b)=>a[1].de<b[1].de?-1:1),durS=x=>x.de&&x.ate?(min(x.ate)-min(x.de)+1440)%1440:0;
// água: cada gole anotado é um item com os ml
const aguas=d=>Object.entries(d?.agua||{}).filter(x=>x[1]?.ml>0).sort((a,b)=>a[0]<b[0]?-1:1),totA=d=>aguas(d).reduce((q,x)=>q+x[1].ml,0);
const litro=ml=>ml>=1000?String(Math.round(ml/10)/100).replace('.',',')+' L':ml+' ml';
const ativs=d=>Object.entries(d?.ativ||{}).filter(x=>x[1]).sort((a,b)=>a[0]<b[0]?-1:1);
const atxt=a=>[a.dist?br(a.dist)+' '+a.un:'',a.min?dur(Math.round(a.min)):'',a.dist&&a.min&&a.un==='km'?'média de '+br(Math.round(a.dist/a.min*600)/10)+' km/h':'',a.nota].filter(Boolean).join(', ');
function somas(days,wk){const o={};for(const k of wk)for(const[,a]of ativs(days[k])){const t=o[a.tipo]??={dist:0,min:0,un:a.un};t.dist+=a.dist||0;t.min+=a.min||0}return Object.entries(o).map(([n,t])=>n+': '+([t.dist?br(t.dist)+' '+t.un:'',t.min?dur(Math.round(t.min)):''].filter(Boolean).join(' em ')||'feito'))}
const hora=t=>typeof t==='string'&&/^([01]\d|2[0-3]):[0-5]\d$/.test(t);
// ponto de partida de quem cria conta agora
const COMECO={v:2,modo:'ferias',aoAcordar:'Um copo de água',treinos:TR,horarios:{ferias:{acordar:'07:00',dormir:'23:00',dias:[1,3,5]},faculdade:{acordar:'07:00',dormir:'23:00',acordarAula:'07:30',dormirAula:'23:45',dias:[2,4,6],aulas:[1,2,3]}},refeicoes:[['08:00','Café da manhã'],['12:30','Almoço'],['16:00','Lanche da tarde'],['20:00','Jantar']].map(([hora,nome])=>({hora,nome,itens:'',quando:'sempre'}))};
// contas antigas: grava no perfil o plano que antes vinha pronto no código, para poder ser editado
const migra=c=>({v:2,aoAcordar:'Água e creatina',treinos:{...TR,...c.treinos},horarios:{ferias:conf(c,'ferias'),faculdade:conf(c,'faculdade')},refeicoes:c.refeicoes||REF});
const milhar=t=>{const x=String(t??'').replace(/\D/g,'').slice(0,6);return x?(+x).toLocaleString('pt-BR'):''};
function ler(txt){let j;try{j=JSON.parse(txt.slice(txt.indexOf('{'),txt.lastIndexOf('}')+1))}catch{return{erro:'Não achei um plano nesse texto. Copie a resposta inteira da IA e cole de novo.'}}
 const p={},E=e=>({erro:e}),tx=(v,n)=>typeof v==='string'&&v.trim()?v.trim().slice(0,n):null;
 if(j.metaProteina!=null){if(!(j.metaProteina>=30&&j.metaProteina<=300))return E('A meta de proteína veio fora do normal. Peça para a IA corrigir.');p.metaProteina=Math.round(j.metaProteina)}
 if(j.vezes!=null){if(!Number.isInteger(j.vezes)||j.vezes<0||j.vezes>7)return E('O número de treinos por semana veio errado. Precisa ser de 0 a 7.');p.vezes=j.vezes}
 for(const k of['aulasDe','aulasAte'])if(j[k]!=null){if(j[k]!==''&&!/^\d{4}-\d{2}-\d{2}$/.test(j[k]))return E('A data das aulas veio errada. Precisa ser como 2027-02-22.');p[k]=j[k]}
 if(j.treinos){p.treinos={};for(const l of'ABC'){const v=tx(j.treinos[l],200);if(v)p.treinos[l]=v}}
 if(j.horarios){p.horarios={};for(const m of['ferias','faculdade']){const h=j.horarios[m];if(!h)continue;const o=p.horarios[m]={};
  for(const k of Object.keys(DEF[m])){if(h[k]==null)continue;if(Array.isArray(DEF[m][k])){if(!Array.isArray(h[k])||h[k].some(x=>!Number.isInteger(x)||x<0||x>6)||k==='dias'&&!h[k].length)return E('Os dias da semana vieram errados. Peça para a IA usar números de 0 a 6.');o[k]=[...new Set(h[k])]}
   else{if(!hora(h[k]))return E('Um horário veio errado: '+String(h[k]).slice(0,20)+'. Precisa ser como 22:00.');o[k]=h[k]}}}}
 if(j.refeicoes){if(!Array.isArray(j.refeicoes)||!j.refeicoes.length||j.refeicoes.length>10)return E('O plano precisa ter de 1 a 10 refeições.');p.refeicoes=[];const v={};
  for(const x of j.refeicoes){const nome=tx(x?.nome,40),itens=tx(x?.itens,300);if(!nome||!hora(x.hora))return E('Uma refeição veio incompleta. Cada uma precisa de hora e nome.');if(v[slug(nome)])return E('Duas refeições têm o mesmo nome: '+nome+'.');v[slug(nome)]=1;
   const ou=(Array.isArray(x.outras)?x.outras:[]).map(y=>tx(y,300)).filter(Boolean).slice(0,4);p.refeicoes.push({hora:x.hora,nome,itens:itens||ou.shift()||'',...(ou.length?{outras:ou}:{}),quando:['treino','aula','sem aula'].includes(x.quando)?x.quando:'sempre'})}}
 return Object.keys(p).length?{plano:p}:E('Esse texto não tem nada que o painel use.')}
function minutos(n){return n.getHours()*60+n.getMinutes()+(key(n)!==todayKey(n)?1440:0)}
function amanha(days,c,K,T){const A=treino(days,c,add(K,1));if(A.talvez)return'Amanhã você decide se treina.';return A.dia?'Amanhã tem treino '+T.proxLetra+'.':'Amanhã é dia de descansar.'}
// As falas dos avisos: [título, texto, cara do Bolota]. {R} é a refeição, {L} a letra do treino, {Q} a água de hoje, {M} a meta e {F} o que falta.
// Cada dia usa uma fala diferente, em rodízio. Diga o que fazer, com humor, e nunca o cardápio: ele já está no app.
const FALAS={
 // quando a pessoa já pulou refeição hoje: o Bolota perde a compostura
 fomeAntes:[['Já vai separando o prato','Você pulou comida hoje. {R} em 30 minutos e dessa vez não tem perdão.','olhao'],['Contagem regressiva','{R} em meia hora. Depois do que eu passei hoje, eu mereço.','drama']],
 fome:[['PELO AMOR DE DEUS, COME','Você pulou comida hoje. {R} agora, antes que eu desmaie em cima do teclado.','chorao'],['Você quer me matar?','Pulou comida e agora {R}. Vai comer ou eu chamo sua mãe.','drama'],['Socorro, estou derretendo','Nada no estômago faz tempo. {R} agora. Qualquer coisa. Um pão. Uma fruta.','poca'],['Isso é um sequestro','Ou você come {R} agora ou eu não respondo por mim.','susto']],
 fome20:[['EU AINDA ESTOU ESPERANDO','{R} era há 20 minutos e você já pulou comida hoje. Come. Agora. Por favor.','chorao'],['Vou fazer greve de fome','Ah não, espera. Quem está em greve é você. {R}, já!','drama']],
 antes:[['Falta meia hora para a boia','{R} vem aí. Já vai vendo isso.','assobio'],['Aviso de pré-fome','{R} em 30 minutos. Eu já estou pronto desde ontem.','fome'],['Vai esquentando a panela','{R} em 30 minutos. O cheiro eu imagino.','assobio'],['Se organiza aí','{R} em meia hora. Depois não diz que eu não avisei.','oculos']],
 comida:[['Tá na hora de rangar!','{R}. Larga tudo e vai comer, vai.','fome'],['Vai lá comer','{R} chamando. Eu seguro as pontas aqui.','sonhador'],['Minha barriga roncou','E eu nem tenho barriga. Bora: {R}.','fome'],['Ei. Comida.','{R}. O mundo espera vinte minutos.','oculos'],['Levanta daí','{R}. A comida não anda até você. Eu já pedi.','fome'],['Pausa obrigatória','{R}. Ordens da bolota.','bigode'],['Bora encher o tanque','{R}. Ninguém vai longe na reserva.','feliz'],['Solta esse celular','Mas primeiro lê isto: {R}. Agora sim, vai.','vesgo'],['Tem alguém com fome aqui','Sou eu. Mas quem come é você. {R}!','olhao']],
 c20:[['Comeu ou tá me enrolando?','{R} foi há 20 minutos. Comeu? Marca. Não comeu? Corre.','fiscal'],['Tô de olho','{R}: cadê? Se já comeu, só me conta.','desconfiado'],['Esqueceu de comer ou de marcar?','{R}, 20 minutos atrás. Uma das duas foi.','fiscal'],['Alô? Mesa um?','{R} esfriando. Marca aqui quando for.','preocupado'],['Vai ou não vai?','{R}. Eu não almocei, não jantei, só esperei.','bravo']],
 c60:[['Uma hora. UMA HORA.','{R} já virou história. Comeu outra coisa? Também conta.','bravo'],['Estou murchando','{R}, uma hora atrás. Comeu, pulou, trocou? Só me fala.','chorao'],['Sigo aqui, plantado','{R} sem notícia. Qualquer resposta serve, até "comi pastel".','poca'],['Vou registrar um boletim','{R} desapareceu há uma hora. Você viu?','fiscal'],['Não esqueci não','{R}. Você achou que eu ia esquecer? Bonito.','bravo'],['Era uma vez uma refeição','{R}. Ela esperou. Você não veio. Fim.','drama']],
 tAntes:[['Separa a roupa do treino','Treino {L} em 30 minutos. Garrafa cheia e nenhuma desculpa nova.','oculos'],['Vai aquecendo','Treino {L} em meia hora. Eu já alonguei. Não ajudou.','assobio'],['Cadê o tênis?','Treino {L} em 30 minutos. Procura agora, não na hora.','pensativo']],
 treino:[['Bora suar!','Treino {L} agora. Eu conto as repetições. Só sei até três.','foco'],['O peso não se levanta sozinho','Treino {L}. Eu tentei convencer ele.','forte'],['É agora. Treino {L}.','Vai cansado mesmo. Volta se achando.','foco'],['Cinco minutos e você engrena','Treino {L}. O difícil é calçar o tênis.','oculos'],['Seu sofá mandou um beijo','E eu mandei ele ficar quieto. Treino {L}, bora.','dentuco']],
 tLeve:[['Hoje pode pegar leve','Você dormiu pouco. Troca o treino {L} por 20 minutos de caminhada, que conta.','sono']],
 t60:[['Treinou ou deitou?','Se foi, marca aqui. Se não foi, ainda dá tempo.','desconfiado'],['E o treino {L}?','Eu suei só de esperar. Foi ou não foi?','calor']],
 cobra:[['E o treino, saiu?','Se não deu, 10 minutos já contam. Se nem isso, ele espera até outro dia.','pensativo'],['Ainda dá para salvar o dia','Dez minutinhos de qualquer coisa. Eu finjo que foi uma hora.','oculos'],['O tênis perguntou de você','Dez minutos já contam. Se não der, fica para outro dia, sem drama. Quase.','preocupado']],
 talvez:[['Vai treinar hoje?','{X} Responde aí para eu me preparar.','pensativo'],['Hoje tem suor?','{X} Sem pressão. Um pouquinho de pressão.','foco']],
 agua:[['Hora de um gole','Você já bebeu {Q} de {M}. Faltam {F}.','feliz'],['Glub, glub, glub','{Q} para dentro, {F} na fila.','assobio'],['Cadê a garrafa?','Foram {Q}. Faltam {F} para a meta de {M}.','pensativo'],['Brinde à sua saúde','Faltam {F}. Você já bebeu {Q}. Tim-tim.','amor']],
 aguaZero:[['Bora começar pela água?','Hoje ainda está em zero. A meta é {M}. Um copo já muda isso.','pensativo'],['Primeiro gole do dia','A meta é {M} e o placar está zerado. Vai lá.','assobio']],
 aguaParou:[['Esqueceu ou tá se fazendo de louco?','A água parou em {Q}. Bebeu e não anotou? Faltam {F}.','desconfiado'],['A água não subiu','Continua em {Q} de {M}. Eu tenho contador, sabia?','bravo'],['Você é um cacto?','Parado em {Q} desde o último aviso. Faltam {F}. Cacto não usa celular.','vesgo'],['Investigação aberta','{Q} de {M}, e nem um gole novo. Ou bebeu escondido?','fiscal']],
 aguaNada:[['Zero. Eu contei duas vezes.','Nada de água até agora. Esqueceu de anotar ou tá se fazendo de louco? A meta é {M}.','olhao'],['Estou ressecando aqui','Nenhum gole anotado hoje. A meta é {M}. Me salva.','acabado']],
 camaAntes:[['Falta 1 hora para a cama','Vai desacelerando. Eu já estou bocejando.','sono'],['Modo soninho em 1 hora','Só mais um episódio. UM.','sono']],
 cama:[['A cama está te chamando','Faltam 10 minutos. {A}','sono'],['Vai escovar os dentes','Eu não tenho, vai por mim: faz falta. 10 minutos. {A}','sono'],['Pijama, já','10 minutos para deitar. {A}','sono']],
 cama30:[['Você ainda está aí?','Já passou meia hora. O celular fica, você vai.','desconfiado'],['Eu vi você online','Era para estar dormindo há meia hora. Vai.','olhao']],
 cama90:[['Olha o meu estado','Já passou 1h30 da hora de dormir. Larga o celular, vai.','acabado'],['Foram quantos vídeos?','1h30 depois da hora. Eu já estou vendo dobrado.','tonto']]};
const numD=k=>{const[a,b,d]=k.split('-').map(Number);return Math.round(Date.UTC(a,b-1,d)/864e5)};
const falaA=(g,K,s,v)=>{const l=FALAS[g],[t,c,cara]=l[(numD(K)+s)%l.length],f=x=>x.replace(/\{(\w)\}/g,(_,k)=>v?.[k]??'');return{titulo:f(t),corpo:f(c),cara}};
function avisos(days,c,n){const K=todayKey(n),m=minutos(n),d=days[K]||{},T=treino(days,c,K),b=base(c,K),p={cama:true,comida:true,treino:true,agua:false,...c.avisos},l=[],A=amanha(days,c,K,T),L=T.letra;
 // nivel: pouco avisa na hora; medio também cobra uma vez; muito avisa antes, na hora e cobra duas vezes
 const N={pouco:0,medio:1,muito:2}[c.avisos?.nivel]??1,por=(q,t,tipo,g,v,s=0)=>{if(p[q]&&m>=t&&m-t<4)l.push({dia:K,tipo,...falaA(g,K,s,v)})};
 if(days[add(K,1)]?.dormiu||Object.values(d.soneca||{}).some(x=>x?.de&&!x.ate&&(m-min(x.de)+1440)%1440<300))return l;
 if(N>1)por('cama',cama(b)-60,'cama-antes','camaAntes');
 por('cama',cama(b)-10,'cama','cama',{A});
 if(N>1)por('cama',cama(b)+30,'cama-30','cama30');
 if(N)por('cama',cama(b)+90,'acabado','cama90');
 let i=0;for(const x of agenda(c,K,T.dia)){const t=min(x[0]);if(x[3]){const s='r-'+x[3],v={R:x[1]},z=2*i++;if(d.ref?.[x[3]]?.ok)continue;
   const fo=Object.values(d.ref||{}).some(r=>r?.ok&&r.q==='pulou');
   if(N>1)por('comida',t-30,s+'-antes',fo?'fomeAntes':'antes',v,z);
   por('comida',t,s,fo?'fome':'comida',v,z);
   if(N)por('comida',t+20,s+'-20',fo?'fome20':'c20',v,z);
   if(N>1)por('comida',t+60,s+'-60','c60',v,z)}
  if(x[1]==='Treino'&&!d.treino?.st){if(N>1)por('treino',t-30,'treino-antes','tAntes',{L});
   por('treino',t,'treino',T.pouco?'tLeve':'treino',{L});
   if(N>1)por('treino',t+60,'treino-60','t60',{L})}}
 if(T.talvez)por('treino',min(b.acordar)+40,'talvez','talvez',{X:T.resta===1?'Falta 1 treino nesta semana.':'Faltam '+T.resta+' treinos nesta semana.'});
 if(N&&T.dia&&!d.treino?.st)por('treino',1200,'cobra','cobra');
 const M=c.agua?.meta||0;if(M>0){const J=q=>q>=1000?String(Math.round(q/10)/100).replace('.',',')+' L':q+' ml',a=min(b.acordar)+60,z=cama(b)-90,g=Object.values(d.agua||{}).filter(x=>x?.ml>0),q=g.reduce((s,x)=>s+x.ml,0),hs=N>1?Array.from({length:12},(_,i)=>a+i*120).filter(t=>t<=z):N?[630,870,1050].filter(t=>t>=a&&t<=z):[900];
  // do segundo aviso em diante, ele percebe se nada foi anotado desde o anterior
  hs.forEach((t,i)=>{if(q>=M*Math.min(1,(t-a+90)/(z-a+90))*(N?1:.6))return;const parou=i>0&&g.every(x=>x.h&&min(x.h)<hs[i-1]);por('agua',t,'agua-'+t,parou?q?'aguaParou':'aguaNada':q?'agua':'aguaZero',{Q:J(q),M:J(M),F:J(M-q)},i)})}
 return l}
function proximo(days,c,n){const K=todayKey(n),m=minutos(n),d=days[K]||{},T=treino(days,c,K),b=base(c,K),fim=cama(b);
 if(m<min(b.acordar)-60)return{tipo:'dormindo',falta:min(b.acordar)-m,hora:b.acordar};
 if(m>=fim-60)return{tipo:'cama',falta:fim-m,hora:b.dormir};
 for(const x of agenda(c,K,T.dia)){const t=min(x[0]);if(x[1]==='Dormir'||t<m-90)continue;
  if(x[3]?d.ref?.[x[3]]?.ok:x[1]==='Treino'?d.treino?.st:d.acordou)continue;
  return{tipo:x[3]?'comida':x[1]==='Treino'?'treino':'acordar',slug:x[3],nome:x[1],itens:x[2],hora:x[0],falta:t-m}}
 return{tipo:'cama',falta:fim-m,hora:b.dormir}}
// como o dia está indo até agora: o que pesa contra, o que pesa a favor, e o que o Bolota tem a dizer sobre isso
function astral(days,c,n){const K=todayKey(n),d=days[K]||{},q=contaR(c,d),at=atraso(d.acordou,base(c,K).acordar),f=[];let r=q.fora+q.pulou+q.meio*.25,b=q.sim;
 if(at>=60){r+=at>=120?2:1;f.push('Você acordou '+dur(at)+' depois. Eu já estava de pé. E olha que nem pé eu tenho.')}else if(d.acordou&&at<=15)b++;
 for(const[s,x]of Object.entries(d.ref||{}))if(x?.ok&&x.h&&atraso(x.h,(c.refeicoes||REF).find(y=>slug(y.nome)===s)?.hora)>=60)r+=.5;
 if(q.fora)f.push(q.fora>1?q.fora+' refeições fora do plano. Eu contei nos dedos. Que eu não tenho.':'Uma refeição fora do plano. Tudo bem. Respira. Eu respiro por nós dois.');
 if(q.pulou)f.push(q.pulou>1?q.pulou+' refeições puladas. Elas te esperaram a tarde toda.':'Você pulou uma refeição. Ela ficou te esperando.');
 const st=d.treino?.st;b+=(st==='feito'?2:st==='minimo'?1:0)+(ativs(d).length?1:0);if(f.length)f.push('Ainda dá tempo. Uma coisa certa agora e eu paro de chorar.');
 // a cara de novela é surpresa: num dia ruim ela só aparece de vez em quando
 return{h:r-b>=4?numD(K)%7===0?'drama':numD(K)%2?'poca':'preocupado':r-b>=1.5?'preocupado':b-r>=4?'oculos':b-r>=2.5?'feliz':'',f}}
// fome e sede de verdade: pulou refeição, horas sem comer, água muito atrás do que já devia ter
function aperto(days,c,n){const K=todayKey(n),d=days[K]||{},b=base(c,K),m=minutos(n),ac=d.acordou?min(d.acordou):min(b.acordar),q=contaR(c,d);
 if(m<ac)return{fome:0,sede:false};
 const hs=agenda(c,K,treino(days,c,K).dia).filter(x=>x[3]&&!(d.ref?.[x[3]]?.ok&&qualR(c,x[3],d.ref[x[3]])==='pulou')).map(x=>d.ref?.[x[3]]?.ok&&d.ref[x[3]].h||x[0]).map(min).filter(t=>t>=ac-30&&t<=m),ult=hs.length?Math.max(...hs):ac,sem=m-ult;
 const fome=(q.pulou?1:0)+(sem>=300?1:0)+(sem>=420?1:0);
 const M=c.agua?.meta||0,fim=cama(b),esp=M&&m-ac>=150?M*Math.min(1,(m-ac)/Math.max(60,fim-ac)):0,sede=!!esp&&totA(d)<esp*.35;
 return{fome,sede,sem}}
function humor(days,c,n){const p=proximo(days,c,n),K=todayKey(n),T=treino(days,c,K),ap=aperto(days,c,n);
 if(p.tipo==='dormindo')return'dormindo';if(p.tipo==='cama'&&p.falta<=-90)return p.falta<=-150?'monstro':'acabado';if(p.tipo==='cama'&&p.falta<=60)return'sono';
 if(p.tipo==='comida'&&p.falta<=-45)return ap.fome?'chorao':'bravo';if(p.tipo==='comida'&&p.falta<=-20)return'fiscal';if(T.dia&&!T.hoje&&minutos(n)>=1200)return'bravo';
 if(p.falta<=30){if(p.tipo==='comida')return ap.fome?'chorao':'fome';if(p.tipo==='treino')return'foco'}
 return ap.fome>=2?'chorao':astral(days,c,n).h||(ap.fome?'preocupado':ap.sede?'desconfiado':'acordado')}
// Como foi o dia, para dar a cara do Bolota. Falta de anotação não vira nota ruim: sem duas áreas anotadas, o dia fica "pouco anotado".
// como foi a refeição: sim (no plano), meio, fora, pulou ou '' (a pessoa ainda não disse)
const qualR=(c,s,r)=>{if(!r?.ok)return'';if(r.q)return r.q;const p=(c.refeicoes||REF).find(x=>slug(x.nome)===s);return!r.txt||p&&[p.itens,...(p.outras||[])].includes(r.txt)?'sim':''};
const PESO={sim:1,meio:.6,fora:.25,pulou:0,'':.6},contaR=(c,d)=>{const n={sim:0,meio:0,fora:0,pulou:0,'':0};for(const[s,r]of Object.entries(d?.ref||{}))if(r?.ok)n[qualR(c,s,r)]++;return n};
// quanto a hora real passou da meta, em minutos (negativo é antes)
const atraso=(real,meta)=>real&&meta?(min(real)-min(meta)+2160)%1440-720:0;
function dia(days,c,k,hoje){const d=days[k],calc=k=>{const d=days[k];if(!d)return null;const z=sono(d),ok=Object.values(d.ref||{}).filter(x=>x?.ok).length,T=treino(days,c,k),st=d.treino?.st,al=ativs(d),p=[],t=[];
  const n=Math.max(ok,agenda(c,k,T.dia||st==='feito').filter(x=>x[3]).length);
  if(z!=null){const at=atraso(d.acordou,base(c,k).acordar);p.push(Math.max(0,(z>=420?1:z>=360?.6:z>=300?.3:0)-(at<=30?0:at<=60?.1:at<=120?.25:.4)));t.push('dormiu '+dur(z));if(at>=60)t.push('acordou '+dur(at)+' depois da meta')}
  if(ok){const q=contaR(c,d);p.push(Object.entries(q).reduce((s,[g,v])=>s+PESO[g]*v,0)/n);t.push('marcou '+ok+' de '+n+' refeições'+(q.fora||q.pulou?' ('+[q.sim&&q.sim+' no plano',q.meio&&q.meio+' em parte',q.fora&&q.fora+' fora do plano',q.pulou&&q.pulou+(q.pulou>1?' puladas':' pulada')].filter(Boolean).join(', ')+')':''))}
  if(st){p.push({feito:1,minimo:.6,nao:0}[st]);t.push({feito:'treinou',minimo:'fez o treino mínimo',nao:'não treinou'}[st])}
  if(al.length){if(!st)p.push(1);t.push('fez '+al.map(x=>String(x[1].tipo||'esporte').toLowerCase()).join(' e '))}
  return p.length||num(d.passos)?{p,t,v:p.length?p.reduce((a,b)=>a+b)/p.length:null,forte:st==='feito'&&al.length>0,z,ok:(q=>q.sim+q.meio+q[''])(contaR(c,d)),falha:(q=>q.fora+q.pulou)(contaR(c,d)),st,al}:null};
 const a=calc(k);if(!a)return null;const f=(h,n,m)=>({h,n,m,t:a.t});
 if(a.forte)return f('forte','Dia de monstro','Treino e esporte no mesmo dia. Agora descansa, que músculo cresce dormindo.');
 if(k===hoje){const[Y,M,D]=k.split('-').map(Number),x=astral(days,c,new Date(Y,M-1,D,12)).h;if(x==='drama'||x==='preocupado'||x==='poca')a.torto=x}
 if(k===hoje)return a.torto?f(a.torto,a.torto==='drama'?'Dia de novela':'Dia puxado','Hoje ainda não acabou. Uma coisa certa agora já muda a minha cara.'):a.st==='feito'||a.ok>=3||a.al.length?f('feliz','Indo bem','Hoje ainda não acabou. Continua assim.'):a.z!=null&&a.z<300?f('acabado','Começou difícil','Você dormiu pouco. Pega leve hoje e deita mais cedo.'):f('acordado','Em andamento','Hoje ainda não acabou. A cara muda conforme você marca.');
 if(a.p.length<2)return f('pensativo','Pouco anotado','Faltou anotação para eu saber como foi. Isso não quer dizer que foi ruim.');
 const o=calc(add(k,-1));if(a.v>=.6&&o?.p.length>1&&o.v<.35)return f('oculos','Virou o jogo','O dia anterior foi difícil e você voltou bem.');
 if(a.v>=.85&&!a.falha)return f('estrela','Dia perfeito','Deu tudo certo. Guarda esse na memória.');
 if(a.v>=.6)return f('feliz','Dia bom','Mais acertos que tropeços.');
 if(a.v>=.35)return f('acordado','Dia mais ou menos','Deu para o gasto. Uma coisa a mais já muda a cara.');
 if(a.v>=.15)return f('poca','Dia difícil','Acontece. O próximo começa do zero.');
 return f('caveira','Dia de caveira','Foi o fundo do poço, e passou. Não precisa treinar em dobro nem comer menos para compensar: só volte ao plano.')}
// Números do período, para a pessoa ver o que vai bem e o que melhorar
function resumo(days,c,ks,hoje,aberta){const md=l=>l.length?Math.round(l.reduce((a,b)=>a+b)/l.length):null,sn=[],me=[],ps=[];let ok=0,tot=0,tr=0,at=0,reg=0;const qs={sim:0,meio:0,fora:0,pulou:0,'':0};
 for(const k of ks){const d=days[k];if(!d)continue;const z=sono(d),rs=Object.values(d.ref||{}).filter(x=>x?.ok).length,al=ativs(d);if(z==null&&!rs&&!d.treino?.st&&!al.length&&!num(d.passos))continue;reg++;
  if(z!=null){sn.push(z);const o=base(c,add(k,-1)),b=base(c,k);me.push((min(b.acordar)-min(o.dormir)+1440)%1440)}
  if(rs){const q=contaR(c,d);for(const g in q)qs[g]+=q[g];ok+=rs;tot+=k===hoje?rs:Math.max(rs,agenda(c,k,treino(days,c,k).dia||d.treino?.st==='feito').filter(x=>x[3]).length)}
  if(d.treino?.st==='feito')tr++;for(const[,a]of al)at+=a.min||0;const p=num(d.passos);if(p)ps.push(p)}
 const S=md(sn),Mt=md(me),semanas=ks.length/7,meta=c.vezes||base(c,ks.at(-1)).f.dias.length,alvo=aberta?meta:Math.round(meta*semanas),l=[];
 if(reg>=2){if(sn.length>=2)l.push(S>=Mt-20?{bom:1,t:'Seu sono está no plano: '+dur(S)+' por noite.'}:{bom:0,t:'Você dorme '+dur(S)+' por noite. O plano é '+dur(Mt)+'.'});
  if(tot&&ok/tot>=.75&&qs.fora+qs.pulou>=2)l.push({bom:0,t:[qs.fora&&qs.fora+(qs.fora>1?' refeições ficaram':' refeição ficou')+' fora do plano',qs.pulou&&(qs.fora?'':'Você não comeu em ')+qs.pulou+(qs.fora?(qs.pulou>1?' foram puladas':' foi pulada'):(qs.pulou>1?' refeições':' refeição'))].filter(Boolean).join(' e ')+'. Tente deixar uma pronta na véspera.'});
  else if(tot)l.push(ok/tot>=.75?{bom:1,t:'Você marcou '+ok+' de '+tot+' refeições.'}:{bom:0,t:'Faltou marcar '+(tot-ok)+' de '+tot+' refeições.'});
  if(alvo&&(tr>=alvo||!aberta))l.push(tr>=alvo?{bom:1,t:'Meta de treinos batida: '+tr+' de '+alvo+'.'}:{bom:0,t:'Treinos feitos: '+tr+' de '+alvo+'.'})}
 return{reg,qs,sono:S,sonoMeta:Mt,ok,tot,treinos:tr,alvo,ativMin:at,passos:md(ps),dicas:l}}
export{aperto,FALAS,falaA,numD,resumo,astral,qualR,contaR,atraso,DS,DL,TR,DEF,REF,slug,pad,key,add,dow,min,hm,dur,cama,todayKey,conf,sono,base,treino,agenda,num,br,ativs,aguas,totA,litro,sonecas,durS,atxt,somas,ler,minutos,amanha,avisos,modoDe,proximo,humor,dia,COMECO,migra,milhar};

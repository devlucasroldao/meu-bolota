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
function base(c,k){const m=c.modo||'ferias',f=conf(c,m),w=dow(k),fac=m==='faculdade',aula=fac&&f.aulas.includes(w),pos=fac&&f.aulas.includes((w+6)%7);
 return{m,f,w,aula,pos,plan:f.dias.includes(w),acordar:pos?f.acordarAula:f.acordar,dormir:aula?f.dormirAula:f.dormir}}
function treino(days,c,k){
 const seg=add(k,-((dow(k)+6)%7)),wk=[...Array(7)].map((_,i)=>add(seg,i)),t=x=>days[x]?.treino;
 const feitos=wk.filter(x=>t(x)?.st==='feito').length;
 const last=Object.keys(days).filter(x=>x<k&&t(x)?.st==='feito').sort().pop();
 const nx=l=>({A:'B',B:'C',C:'A'})[l]||'A',hoje=t(k)?.st?t(k):null,letra=hoje?.letra||nx(last&&t(last).letra),meta=c&&base(c,k).f.dias.length;
 const falta=x=>wk.filter(y=>y<x&&['nao','minimo'].includes(t(y)?.st)&&base(c,y).plan).length-wk.filter(y=>y<x&&t(y)?.st==='feito'&&!base(c,y).plan).length;
 const treina=x=>{const b=base(c,x);return b.plan||(wk.includes(x)&&b.w!==0&&!b.pos&&falta(x)>0)};
 let prox=add(k,1);for(let i=0;i<13&&!treina(prox);i++)prox=add(prox,1);
 return{seg,wk,feitos,meta,letra,hoje,dia:treina(k),repo:treina(k)&&!base(c,k).plan,prox,proxLetra:hoje?.st==='feito'?nx(letra):letra,pouco:(sono(days[k])??999)<300}}
function agenda(c,k,tr){const b=base(c,k),a=[];
 a.push([b.acordar,'Acordar','Água e creatina']);
 if(tr)a.push([b.pos?hm(min(b.acordar)+15):hm(min(b.acordar)+40),'Treino','']);
 for(const x of c.refeicoes||REF){const q=x.quando;if(q==='treino'&&(!tr||b.pos)||q==='aula'&&!b.aula||q==='sem aula'&&b.aula)continue;a.push([x.hora,x.nome,x.itens,slug(x.nome)])}
 a.push([b.dormir,'Dormir','']);const o=x=>x[1]==='Dormir'?cama(b):min(x[0]);return a.sort((x,y)=>o(x)-o(y))}
const num=t=>{const x=parseFloat(String(t).replace(',','.'));return x>0&&x<100000?Math.round(x*100)/100:null};
const br=x=>x.toLocaleString('pt-BR',{maximumFractionDigits:2});
const ativs=d=>Object.entries(d?.ativ||{}).filter(x=>x[1]).sort((a,b)=>a[0]<b[0]?-1:1);
const atxt=a=>[a.dist?br(a.dist)+' '+a.un:'',a.min?dur(Math.round(a.min)):'',a.dist&&a.min&&a.un==='km'?'média de '+br(Math.round(a.dist/a.min*600)/10)+' km/h':'',a.nota].filter(Boolean).join(', ');
function somas(days,wk){const o={};for(const k of wk)for(const[,a]of ativs(days[k])){const t=o[a.tipo]??={dist:0,min:0,un:a.un};t.dist+=a.dist||0;t.min+=a.min||0}return Object.entries(o).map(([n,t])=>n+': '+([t.dist?br(t.dist)+' '+t.un:'',t.min?dur(Math.round(t.min)):''].filter(Boolean).join(' em ')||'feito'))}
const hora=t=>typeof t==='string'&&/^([01]\d|2[0-3]):[0-5]\d$/.test(t);
function ler(txt){let j;try{j=JSON.parse(txt.slice(txt.indexOf('{'),txt.lastIndexOf('}')+1))}catch{return{erro:'Não achei um plano nesse texto. Copie a resposta inteira da IA e cole de novo.'}}
 const p={},E=e=>({erro:e}),tx=(v,n)=>typeof v==='string'&&v.trim()?v.trim().slice(0,n):null;
 if(j.metaProteina!=null){if(!(j.metaProteina>=30&&j.metaProteina<=300))return E('A meta de proteína veio fora do normal. Peça para a IA corrigir.');p.metaProteina=Math.round(j.metaProteina)}
 if(j.treinos){p.treinos={};for(const l of'ABC'){const v=tx(j.treinos[l],200);if(v)p.treinos[l]=v}}
 if(j.horarios){p.horarios={};for(const m of['ferias','faculdade']){const h=j.horarios[m];if(!h)continue;const o=p.horarios[m]={};
  for(const k of Object.keys(DEF[m])){if(h[k]==null)continue;if(Array.isArray(DEF[m][k])){if(!Array.isArray(h[k])||h[k].some(x=>!Number.isInteger(x)||x<0||x>6)||k==='dias'&&!h[k].length)return E('Os dias da semana vieram errados. Peça para a IA usar números de 0 a 6.');o[k]=[...new Set(h[k])]}
   else{if(!hora(h[k]))return E('Um horário veio errado: '+String(h[k]).slice(0,20)+'. Precisa ser como 22:00.');o[k]=h[k]}}}}
 if(j.refeicoes){if(!Array.isArray(j.refeicoes)||!j.refeicoes.length||j.refeicoes.length>10)return E('O plano precisa ter de 1 a 10 refeições.');p.refeicoes=[];const v={};
  for(const x of j.refeicoes){const nome=tx(x?.nome,40),itens=tx(x?.itens,300);if(!nome||!itens||!hora(x.hora))return E('Uma refeição veio incompleta. Cada uma precisa de hora, nome e itens.');if(v[slug(nome)])return E('Duas refeições têm o mesmo nome: '+nome+'.');v[slug(nome)]=1;
   p.refeicoes.push({hora:x.hora,nome,itens,quando:['treino','aula','sem aula'].includes(x.quando)?x.quando:'sempre'})}}
 return Object.keys(p).length?{plano:p}:E('Esse texto não tem nada que o painel use.')}
function minutos(n){return n.getHours()*60+n.getMinutes()+(key(n)!==todayKey(n)?1440:0)}
function amanha(days,c,K,T){return treino(days,c,add(K,1)).dia?'Amanhã tem treino '+T.proxLetra+'.':'Amanhã é dia de descansar.'}
function avisos(days,c,n){const K=todayKey(n),m=minutos(n),d=days[K]||{},T=treino(days,c,K),b=base(c,K),p={cama:true,comida:true,treino:true,...c.avisos},l=[];
 const por=(q,t,tipo,titulo,corpo)=>{if(p[q]&&m>=t&&m-t<4)l.push({dia:K,tipo,titulo,corpo})};
 por('cama',cama(b)-10,'cama','Cama em 10 minutos',amanha(days,c,K,T));
 for(const x of agenda(c,K,T.dia)){if(x[3]&&!d.ref?.[x[3]]?.ok)por('comida',min(x[0]),'r-'+x[3],x[1],x[2]);
  if(x[1]==='Treino'&&!d.treino?.st)por('treino',min(x[0]),'treino','Hora do treino '+T.letra,T.pouco?'Você dormiu pouco. Vale trocar por uma caminhada de 20 min.':(c.treinos?.[T.letra]||TR[T.letra]))}
 if(T.dia&&!d.treino?.st)por('treino',1200,'cobra','Treinou hoje?','Se não deu, faça o mínimo de 10 minutos. O treino passa para outro dia.');
 return l}
export{DS,DL,TR,DEF,REF,slug,pad,key,add,dow,min,hm,dur,cama,todayKey,conf,sono,base,treino,agenda,num,br,ativs,atxt,somas,ler,minutos,amanha,avisos};

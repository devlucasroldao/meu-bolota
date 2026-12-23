// Página de apresentação. Usa o mesmo desenho do app, então cara e chapéu novos aparecem aqui sozinhos.
import{bicho,icone,frase,NOME,CHAPEUS,vestir,remexe}from'./bicho.js';
const $=i=>document.getElementById(i),calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
const B={};let chapeu='nenhum';
const poe=(id,h)=>{B[id]=h;const e=$(id);if(e)e.innerHTML=bicho(h)};
const pula=(e,alto)=>{if(calmo||!e)return;e.classList.remove('pulo','pulao');void e.offsetWidth;e.classList.add(alto?'pulao':'pulo')};
const troca=(id,h,alto)=>{poe(id,h);pula($(id),alto)};

/* Topo: ele olha para onde você está e reage ao toque */
const CUT=['susto','rindo','vesgo','bravo','amor','bigode','tonto','estrela','desconfiado','assobio'];let c=0,volta;
poe('h-b','acordado');
$('h-b').onclick=()=>{const h=CUT[c++%CUT.length];troca('h-b',h,c%4===0);$('h-fala').textContent=frase(h,c);clearTimeout(volta);volta=setTimeout(()=>{poe('h-b','acordado');$('h-fala').textContent='Pode de novo. Eu aguento.'},4200)};
if(!calmo)addEventListener('pointermove',e=>{for(const b of document.querySelectorAll('.bola')){const r=b.getBoundingClientRect();if(!r.width||r.bottom<0||r.top>innerHeight)continue;const x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height*.55,h=Math.hypot(x,y)||1,k=Math.min(1,h/r.width);b.style.setProperty('--ox',(x/h*k*12).toFixed(1)+'px');b.style.setProperty('--oy',(y/h*k*9).toFixed(1)+'px')}},{passive:true});

/* Um dia com o Bolota */
const D=[
 ['06:00','acordar','Acordar','O despertador tocou.','dormindo','Só mais cinco minutinhos.',[['Levantei','feliz','Já? Você é de verdade?',1],['Dormi até as oito','preocupado','Eu já estava de pé. E olha que nem pé eu tenho.',-1]]],
 ['12:00','comida','Almoço','Arroz, feijão, frango e salada.','fome','Ouvi dizer que tem comida.',[['Comi isso','cheio','Aquele último pedaço falou comigo.',1],['Comi um pastel','desconfiado','Pastel. Tudo bem. Anotado. Com carinho.',0],['Esqueci de comer','drama','Fecha a cortina. Preciso de um momento.',-1]]],
 ['15:00','agua','Água','Uma garrafa de 1 litro.','pensativo','Você bebeu água hoje?',[['Bebi','amor','Eu sou 90% água. Obrigado.',1],['Café conta?','desconfiado','Não. Mas eu respeito a tentativa.',-1]]],
 ['18:00','treino','Treino','Costas e bíceps.','foco','É agora. Bora.',[['Treinei','calor','Você treinou. Eu suei. Alguém liga o ventilador.',1],['Fiz só 10 minutos','oculos','Dez é muito mais que zero.',1],['Hoje não','poca','Me deixa aqui. Amanhã eu viro bolota de novo.',-1]]],
 ['22:00','sono','Dormir','A meta é agora.','sono','Meus olhos estão fechando sozinhos.',[['Fui dormir','dormindo','Boa noite. Amanhã eu te chamo.',1],['Só mais um vídeo','acabado','Foram dezessete vídeos.',-1]]]];
let n=0,pts=0,feitos=[];
function horas(){$('d-h').innerHTML=D.map((d,i)=>`<li class="${i<n?'foi':i===n?'agora':''}" ${i===n?'aria-current="step"':''}><i>${i<n?bicho(feitos[i]):icone(d[1])}</i><span>${d[0]}</span></li>`).join('')}
function passo(foco){$('dia').dataset.ceu=Math.min(n,4);horas();
 if(n>=D.length){const f=pts>=4?['estrela','Dia perfeito','Guarda esse na memória. Vou enquadrar.']:pts>=2?['feliz','Dia bom','Mais acertos que tropeços. Tô orgulhoso, não espalha.']:pts>=-1?['oculos','Dia mais ou menos','Deu para o gasto. Amanhã a gente capricha.']:['caveira','Dia de caveira','Acontece. O próximo começa do zero, e eu volto junto.'];
  troca('d-b',f[0],1);$('d-fala').textContent=f[2];$('d-c').innerHTML=`<h3 tabindex="-1">${f[1]}</h3><p>É assim que funciona: você toca, ele reage, e no fim do dia tem um retrato de como foi.</p><div class="ops"><a class="bt gr" href="/app#criar">Fazer isso de verdade</a><button data-de="1" class="bt gr vaz2">Viver outro dia</button></div>`}
 else{const d=D[n];poe('d-b',d[4]);$('d-fala').textContent=d[5];$('d-c').innerHTML=`<p class="hr">${icone(d[1])}<b>${d[0]}</b></p><h3 tabindex="-1">${d[2]}</h3><p>${d[3]}</p><div class="ops">${d[6].map((o,i)=>`<button class="bt gr ${i?'vaz2':''}" data-o="${i}">${o[0]}</button>`).join('')}</div>`}
 if(foco)$('d-c').querySelector('h3').focus({preventScroll:true})}
let preso=0;
$('d-c').onclick=e=>{const b=e.target.closest('button');if(!b||preso)return;if(b.dataset.de){n=pts=0;feitos=[];return passo(1)}const o=D[n][6][b.dataset.o];pts+=o[3];feitos[n]=o[1];preso=1;b.classList.add('foi');for(const x of $('d-c').querySelectorAll('button'))if(x!==b)x.disabled=true;troca('d-b',o[1],o[3]>0);$('d-fala').textContent=o[2];setTimeout(()=>{n++;preso=0;passo(1)},2300)};
passo();

/* Telas: um Bolota pendurado em cada celular */
const pend=()=>{for(const e of document.querySelectorAll('.em'))e.innerHTML=bicho(e.dataset.b)};pend();

/* Armário */
const caras=Object.keys(NOME).filter(x=>x!=='icone');let cara='rindo';
const prova=()=>{troca('a-b',cara);$('a-n').textContent='Bolota '+NOME[cara]+(chapeu==='nenhum'?'':', de '+CHAPEUS[chapeu][0].toLowerCase())};
function armario(){$('a-f').innerHTML=caras.map(h=>`<button data-f="${h}" aria-pressed="${h===cara}" aria-label="Bolota ${NOME[h]}">${bicho(h)}</button>`).join('');$('a-c').innerHTML=Object.entries(CHAPEUS).map(([k,x])=>`<button data-c="${k}" aria-pressed="${k===chapeu}">${bicho('acordado','',k)}<span>${x[0]}</span></button>`).join('')}
const marca=(p,b)=>{for(const x of p.children)x.setAttribute('aria-pressed',x===b)};
$('a-f').onclick=e=>{const b=e.target.closest('button');if(!b)return;cara=b.dataset.f;marca($('a-f'),b);prova();const r=$('a-b').getBoundingClientRect();if(r.bottom<60||r.top>innerHeight-80)$('a-b').scrollIntoView({block:'center',behavior:calmo?'auto':'smooth'})};
$('a-c').onclick=e=>{const b=e.target.closest('button');if(!b)return;chapeu=b.dataset.c;vestir(chapeu);marca($('a-c'),b);prova();for(const id in B)if(id!=='a-b')poe(id,B[id]);pend();horas();for(const x of $('a-f').children)x.innerHTML=bicho(x.dataset.f)};
armario();prova();

$('m-l').innerHTML=[['aviso','Avisos do seu jeito','Poucos, médio ou bastante. Ele chama na hora e cobra se você sumir.'],['agua','Água por garrafa','Escolha a meta e some um copo ou uma garrafa por toque.'],['sono','Sono e soneca','A meta, o que você dorme de verdade e a soneca separada.'],['esporte','Esporte também conta','Pedal, corrida, natação, futebol e o que você inventar.'],['copiar','Resumo para IA','Sete, catorze ou trinta dias em um texto pronto para pedir ajuda.'],['troca','Tudo tem volta','Marcou errado? Desfaz. Trocou o plano? Recupera o anterior.']].map(([i,t,p])=>`<li>${icone(i)}<div><b>${t}</b><p>${p}</p></div></li>`).join('');

/* Instalar */
const ab=[...document.querySelectorAll('[role=tab]')],abre=t=>{for(const x of ab){const s=x===t;x.setAttribute('aria-selected',s);x.tabIndex=s?0:-1;$(x.getAttribute('aria-controls')).hidden=!s}};
ab.forEach((t,i)=>{t.onclick=()=>abre(t);t.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){const x=ab[(i+d+ab.length)%ab.length];abre(x);x.focus()}}});
const ua=navigator.userAgent;abre($(/iPhone|iPad/.test(ua)?'t-ios':/Android/.test(ua)?'t-and':matchMedia('(pointer:fine)').matches?'t-pc':'t-ios'));
poe('i-b','assobio');poe('f-b','fome');
for(const id of['i-b','f-b'])$(id).onclick=()=>pula($(id));

/* O traço treme de leve, só em quem está na tela */
const vis=new Set(),io=new IntersectionObserver(l=>{for(const x of l)x.isIntersecting?vis.add(x.target):vis.delete(x.target)});for(const e of document.querySelectorAll('.bola,.em'))io.observe(e);
if(!calmo)setInterval(()=>{if(!document.hidden)for(const e of vis)if(e.firstElementChild)remexe(e.firstElementChild)},170);

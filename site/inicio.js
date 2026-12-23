// Página de apresentação. Um Bolota só, que desce da capa e pula de seção em seção, trocando de cara e de chapéu.
import{bicho,icone,frase,NOME,remexe}from'./bicho.js';
const $=i=>document.getElementById(i),calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
const guia=document.createElement('button'),voo=$('voo'),canto=$('canto'),docas=[...document.querySelectorAll('.doca')].filter(x=>x!==canto);
guia.className='guia';guia.type='button';
let cara='',onde=null,indo=0,volta;
const veste=(h,q)=>{if(cara===h+q)return;cara=h+q;guia.innerHTML=bicho(h,'',q);guia.setAttribute('aria-label','Cutucar o Bolota, que está '+NOME[h])};
const pula=alto=>{if(calmo)return;guia.classList.remove('pulo','pulao');void guia.offsetWidth;guia.classList.add(alto?'pulao':'pulo')};
const roupa=d=>veste(d.dataset.h,d.dataset.q);

/* O pulo de uma doca para outra acontece numa camada por cima de tudo, seguindo o destino enquanto a página rola */
function vai(d){if(onde===d)return;const a=guia.isConnected&&guia.getBoundingClientRect();onde=d;clearTimeout(volta);canto.dataset.h=canto.dataset.h||'acordado';
 if(!a||!a.width||calmo){d.append(guia);if(d!==canto)roupa(d);return}
 const t0=performance.now(),n=++indo,T=d===canto?460:600;let trocou=d===canto;voo.append(guia);guia.classList.remove('pulo','pulao');
 const f=t=>{if(n!==indo)return;const p=Math.min(1,Math.max(0,(t-t0)/T)),e=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2,r=d.getBoundingClientRect(),w=a.width+(r.width-a.width)*e,x=a.left+(r.left-a.left)*e,y=a.top+(r.top-a.top)*e-Math.sin(Math.PI*p)*Math.min(90,innerHeight*.1),s=1+Math.sin(Math.PI*p)*.06;
  guia.style.width=r.width+'px';guia.style.transform=`translate(${x}px,${y}px) scale(${w/r.width/s},${w/r.width*s})`;if(!trocou&&p>.5){trocou=true;roupa(d)}
  if(p<1)return requestAnimationFrame(f);guia.style.width=guia.style.transform='';d.append(guia);pula()};requestAnimationFrame(f)}
// fica na doca que está à vista; entre uma e outra, vai junto no canto da tela
let quadro=0;function escolhe(){quadro=0;const H=innerHeight;let m=canto,md=1e9;for(const d of docas){const r=d.getBoundingClientRect(),c=(r.top+r.height/2)/H,k=d===onde;if(c<(k?.04:.16)||c>(k?.97:.84))continue;const q=Math.abs(c-.5)-(k?.12:0);if(q<md){md=q;m=d}}vai(m)}
const pede=()=>{quadro=quadro||requestAnimationFrame(escolhe)};addEventListener('scroll',pede,{passive:true});addEventListener('resize',pede);

const CUT=['susto','rindo','vesgo','bravo','amor','bigode','tonto','estrela'];let c=0;
guia.onclick=()=>{const d=onde,h=CUT[c++%CUT.length];veste(h,d.dataset.q||docas[0].dataset.q);pula(c%4===0);const f=d===docas[0]?$('h-fala'):d===$('d-b')?$('d-fala'):null,antes=f?.textContent;if(f)f.textContent=frase(h,c);clearTimeout(volta);volta=setTimeout(()=>{if(onde!==d)return;d===canto?0:roupa(d);if(f&&d===docas[0])f.textContent='Pode de novo. Eu aguento.';else if(f)f.textContent=falaD||antes},2600)};
if(!calmo)addEventListener('pointermove',e=>{const r=guia.getBoundingClientRect();if(!r.width)return;const x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height*.55,h=Math.hypot(x,y)||1,k=Math.min(1,h/r.width);guia.style.setProperty('--ox',(x/h*k*12).toFixed(1)+'px');guia.style.setProperty('--oy',(y/h*k*9).toFixed(1)+'px')},{passive:true});

/* O celular: um dia em cinco toques */
const D=[
 ['06:00','acordar','Hora de acordar','Água antes do café.','dormindo','touca','Só mais cinco minutinhos.',[['Levantei','feliz','Já? Você é de verdade?',1],['Dormi até as oito','preocupado','Eu já estava de pé. E olha que nem pé eu tenho.',-1]]],
 ['12:00','comida','Almoço agora','Arroz, feijão, frango e salada.','fome','chef','Ouvi dizer que tem comida.',[['Comi isso','cheio','Aquele último pedaço falou comigo.',1],['Comi um pastel','desconfiado','Pastel. Anotado. Com carinho.',0],['Esqueci de comer','drama','Fecha a cortina. Preciso de um momento.',-1]]],
 ['15:00','agua','Faltam 2 litros','A sua meta de água é 3.','pensativo','aquario','O Jorge está preocupado com você.',[['Bebi uma garrafa','amor','O Jorge mandou um beijo.',1],['Café conta?','desconfiado','Não. Mas respeito a tentativa.',-1]]],
 ['18:00','treino','Treino B','Costas e bíceps.','foco','faixa','É agora. Bora.',[['Treinei','calor','Você treinou. Eu suei.',1],['Fiz só 10 minutos','oculos','Dez é muito mais que zero.',1],['Hoje não','poca','Me deixa aqui. Amanhã eu viro bolota.',-1]]],
 ['22:00','sono','Hora de dormir','A meta é agora.','sono','touca','Meus olhos estão fechando sozinhos.',[['Fui dormir','dormindo','Boa noite. Amanhã eu te chamo.',1],['Só mais um vídeo','acabado','Foram dezessete vídeos.',-1]]]];
const db=$('d-b');let n=0,pts=0,feitos=[],falaD='',preso=0;
const poe=(h,q,t,alto)=>{db.dataset.h=h;db.dataset.q=q;falaD=t;$('d-fala').textContent=t;clearTimeout(volta);if(onde===db){roupa(db);if(alto!=null)pula(alto)}};
function passo(foco){$('teste').dataset.ceu=Math.min(n,4);$('d-t').textContent=n<5?D[n][0]:'Domingo';
 $('d-h').hidden=n>4;$('d-h').innerHTML=D.map((d,i)=>`<li ${i===n?'class="agora" aria-current="step"':''}><i>${i<n?bicho(feitos[i],'',d[5]):icone(d[1])}</i>${d[0]}</li>`).join('');
 if(n>4){const f=pts>=4?['estrela','coroa','Dia perfeito','Vou enquadrar.']:pts>=2?['feliz','ovo','Dia bom','Tô orgulhoso. Não espalha.']:pts>=-1?['oculos','bone','Dia mais ou menos','Deu para o gasto.']:['caveira','bruxa','Dia de caveira','Acontece. O próximo começa do zero.'];poe(f[0],f[1],f[3],1);
  const S=[['Seg','feliz','bone'],['Ter','forte','faixa'],['Qua','poca','cone'],['Qui','oculos','pato'],['Sex','estrela','festa'],['Sáb','cheio','chef']];
  $('d-c').innerHTML=`<h3 tabindex="-1">${f[2]}</h3><p>Todo dia vira uma cara. A sua semana fica assim:</p><ul class="sema">${S.map(x=>`<li>${x[0]}${bicho(x[1],'',x[2])}</li>`).join('')}<li class="hj">Dom${bicho(f[0],'',f[1])}</li></ul><div class="ops"><a class="bt" href="/app#criar">Fazer isso de verdade</a><button data-de="1" class="bt vaz2">Viver outro dia</button></div>`}
 else{const d=D[n];poe(d[4],d[5],d[6]);$('d-c').innerHTML=`<h3 tabindex="-1">${d[2]}</h3><p>${d[3]}</p><div class="ops">${d[7].map((o,i)=>`<button class="bt ${i?'vaz2':''}" data-o="${i}">${o[0]}</button>`).join('')}</div>`}
 if(foco)$('d-c').querySelector('h3').focus({preventScroll:true})}
$('d-c').onclick=e=>{const b=e.target.closest('button');if(!b||preso)return;if(b.dataset.de){n=pts=0;feitos=[];return passo(1)}const d=D[n],o=d[7][b.dataset.o];pts+=o[3];feitos[n]=o[1];preso=1;b.classList.add('foi');for(const x of $('d-c').querySelectorAll('button'))if(x!==b)x.disabled=true;if(onde!==db)vai(db);poe(o[1],d[5],o[2],o[3]>0);setTimeout(()=>{n++;preso=0;passo(1)},2200)};
passo();

$('m-l').innerHTML=[['aviso','Avisos do seu jeito','Poucos, médio ou bastante. Você manda.'],['agua','Água por garrafa','Um toque soma um copo ou uma garrafa.'],['sono','Sono e soneca','A meta e o que você dorme de verdade.'],['esporte','Esporte também conta','Pedal, corrida, futebol e o que mais tiver.'],['semana','Calendário','Abra qualquer dia, copie ou repita.'],['ia','Plano com IA','Um pedido pronto para colar na IA que você usa.']].map(([i,t,p])=>`<li>${icone(i)}<div><b>${t}</b><p>${p}</p></div></li>`).join('');

/* Instalar */
const ab=[...document.querySelectorAll('[role=tab]')],abre=t=>{for(const x of ab){const s=x===t;x.setAttribute('aria-selected',s);x.tabIndex=s?0:-1;$(x.getAttribute('aria-controls')).hidden=!s}};
ab.forEach((t,i)=>{t.onclick=()=>abre(t);t.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){const x=ab[(i+d+ab.length)%ab.length];abre(x);x.focus()}}});
const ua=navigator.userAgent;abre($(/iPhone|iPad/.test(ua)?'t-ios':/Android/.test(ua)?'t-and':matchMedia('(pointer:fine)').matches?'t-pc':'t-ios'));

docas[0].append(guia);onde=docas[0];roupa(onde);escolhe();
// o traço treme de leve
if(!calmo)setInterval(()=>{if(!document.hidden&&guia.firstElementChild)remexe(guia.firstElementChild)},170);

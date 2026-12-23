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
function vai(d){if(onde===d)return;const a=guia.isConnected&&guia.getBoundingClientRect();if(onde===db)sai();onde=d;clearTimeout(volta);canto.dataset.h=canto.dataset.h||'acordado';
 if(!a||!a.width||calmo){d.append(guia);if(d!==canto)roupa(d);if(d===db)entra();return}
 const t0=performance.now(),n=++indo,T=d===canto?460:600;let trocou=d===canto;voo.append(guia);guia.classList.remove('pulo','pulao');
 const f=t=>{if(n!==indo)return;const p=Math.min(1,Math.max(0,(t-t0)/T)),e=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2,r=d.getBoundingClientRect(),w=a.width+(r.width-a.width)*e,x=a.left+(r.left-a.left)*e,y=a.top+(r.top-a.top)*e-Math.sin(Math.PI*p)*Math.min(90,innerHeight*.1),s=1+Math.sin(Math.PI*p)*.06;
  guia.style.width=r.width+'px';guia.style.transform=`translate(${x}px,${y}px) scale(${w/r.width/s},${w/r.width*s})`;if(!trocou&&p>.5){trocou=true;roupa(d)}
  if(p<1)return requestAnimationFrame(f);guia.style.width=guia.style.transform='';d.append(guia);if(d===db)entra();else pula()};f(t0)}
// fica na doca que está à vista; entre uma e outra, vai junto no canto da tela
let quadro=0;function escolhe(){quadro=0;const H=innerHeight;let m=canto,md=1e9;for(const d of docas){const r=d.getBoundingClientRect(),c=(r.top+r.height/2)/H,k=d===onde;if(c<(k?.04:.16)||c>(k?.97:.84))continue;const q=Math.abs(c-.5)-(k?.12:0);if(q<md){md=q;m=d}}vai(m)}
const pede=()=>{quadro=quadro||requestAnimationFrame(escolhe)};addEventListener('scroll',pede,{passive:true});addEventListener('resize',pede);

const CUT=['susto','rindo','vesgo','bravo','amor','bigode','tonto','estrela'];let c=0;
guia.onclick=()=>{const d=onde,h=CUT[c++%CUT.length];veste(h,d.dataset.q||docas[0].dataset.q);pula(c%4===0);const f=d===docas[0]?$('h-fala'):null,antes=f?.textContent;if(f)f.textContent=frase(h,c);clearTimeout(volta);volta=setTimeout(()=>{if(onde!==d)return;d===canto?0:roupa(d);if(f&&d===docas[0])f.textContent='Pode de novo. Eu aguento.';else if(f)f.textContent=falaD||antes},2600)};
if(!calmo)addEventListener('pointermove',e=>{const r=guia.getBoundingClientRect();if(!r.width)return;const x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height*.55,h=Math.hypot(x,y)||1,k=Math.min(1,h/r.width);guia.style.setProperty('--ox',(x/h*k*12).toFixed(1)+'px');guia.style.setProperty('--oy',(y/h*k*9).toFixed(1)+'px')},{passive:true});

/* O celular tem o app de verdade (demo.html e demo.js). O Bolota da página pula para dentro dele e vira o Bolota do app. */
const db=$('d-b'),fr=$('d-f'),tela=$('d-t');let falaD='',demo=null,larg=375,esc=1;
const mede=()=>{const w=tela.clientWidth;esc=w/larg;fr.style.width=larg+'px';fr.style.height=tela.clientHeight/esc+'px';fr.style.transform=`scale(${esc})`;alvoD()};
// a doca fica em cima do Bolota do app
function alvoD(){const b=demo?.bolota();if(!b)return false;const k=268/262,w=Math.min(b.w,b.h*k),h=w/k;db.style.cssText=`left:${(b.x+(b.w-w)/2)*esc}px;top:${(b.y+(b.h-h)/2)*esc}px;width:${w*esc}px`;db.dataset.h=b.k[0];db.dataset.q=b.k[1];return true}
const entra=()=>{if(demo?.bolota())guia.style.visibility='hidden';demo?.vazio(false)},sai=()=>{guia.style.visibility='';if(alvoD())demo.vazio(true)};
const liga=()=>{let n=0;const v=setInterval(()=>{demo=fr.contentWindow?.demo||null;if(demo&&alvoD()||++n>80){clearInterval(v);mede();if(onde===db)entra();else demo?.vazio(true)}},100)};
fr.addEventListener('load',liga);addEventListener('resize',mede);new ResizeObserver(mede).observe(tela);setInterval(()=>{if(onde!==db&&!guia.closest('#voo'))alvoD()},900);
const HR=[[7,'cafe',0],[12,'comida',1],[16,'agua',2],[18,'treino',3],[22,'sono',4]];
$('d-h').innerHTML=HR.map(([h,i,c],n)=>`<button data-n="${n}" aria-pressed="${h===12}" aria-label="Ver o app às ${h} horas">${icone(i)}<span>${h}h</span></button>`).join('');
$('d-h').onclick=e=>{const b=e.target.closest('button');if(!b)return;const[h,,c]=HR[b.dataset.n];for(const x of $('d-h').children)x.setAttribute('aria-pressed',x===b);$('teste').dataset.ceu=c;demo?.hora(h,h===22?6:h===7?34:h===18?8:4)};
$('d-e').innerHTML=[['comida','comida','Marcar o almoço','Um toque, e ele reage.'],['agua','agua','Somar água','Uma garrafa por toque.'],['semana','semana','Ver a semana','Cada dia vira uma cara.'],['dia','denovo','Abrir ontem','Copie, ou repita o que comeu.'],['refeicoes','jantar','Mudar o cardápio','Suas comidas, suas horas.'],['visual','chapeu','Trocar o visual','Tem vocalista de forró.'],['ia','ia','Pedir ajuda a uma IA','Ela monta o plano com você.']].map(([k,i,t,p])=>`<button data-k="${k}" aria-pressed="false"><i>${icone(i)}</i><span><b>${t}</b><small>${p}</small></span></button>`).join('');
const usa=()=>tela.classList.add('uso');
$('d-e').onclick=e=>{const b=e.target.closest('button');if(!b)return;for(const x of $('d-e').children)x.setAttribute('aria-pressed',x===b);usa();const r=tela.getBoundingClientRect();if(r.top<0||r.bottom>innerHeight)tela.scrollIntoView({block:'center',behavior:calmo?'auto':'smooth'});demo?.mostra(b.dataset.k)};
// no celular, o app só recebe o dedo depois de um toque: assim ele não prende a rolagem da página
if(matchMedia('(pointer:fine)').matches)usa();$('d-a').onclick=usa;new IntersectionObserver(l=>{if(!l[0].isIntersecting&&!matchMedia('(pointer:fine)').matches)tela.classList.remove('uso')}).observe(tela);

for(const d of document.querySelectorAll('.prob [data-i]'))d.insertAdjacentHTML('afterbegin',`<i>${icone(d.dataset.i)}</i>`);
$('m-l').innerHTML=[['aviso','Avisos com humor'],['soneca','Soneca separada'],['esporte','Pedal, corrida e mais'],['passos','Passos e calorias'],['troca','Desfazer em tudo'],['sol','Tela clara e escura'],['baixar','Abre sem internet'],['copiar','Resumo para IA']].map(([i,t])=>`<li>${icone(i)}${t}</li>`).join('');
$('q-t').innerHTML=[['suporte','Ideia'],['fecha','Problema'],['chapeu','Visual novo']].map(([i,t])=>`<li>${icone(i)}${t}</li>`).join('');

/* Instalar */
const ab=[...document.querySelectorAll('[role=tab]')],pn=$('i-p'),abre=(t,ja)=>{const a=pn.offsetHeight;for(const x of ab){const s=x===t;x.setAttribute('aria-selected',s);x.tabIndex=s?0:-1;$(x.getAttribute('aria-controls')).hidden=!s}
 const p=$(t.getAttribute('aria-controls')),b=p.offsetHeight;t.parentNode.style.setProperty('--i',ab.indexOf(t));if(ja||calmo)return;pn.animate([{height:a+'px'},{height:b+'px'}],{duration:340,easing:'cubic-bezier(.3,.8,.3,1)'});[...p.children].forEach((l,i)=>l.animate([{opacity:0,transform:'translateX(18px)'},{opacity:1,transform:'none'}],{duration:380,delay:i*70,easing:'cubic-bezier(.2,.8,.3,1)',fill:'backwards'}))};
ab.forEach((t,i)=>{t.onclick=()=>abre(t);t.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){const x=ab[(i+d+ab.length)%ab.length];abre(x);x.focus()}}});
const ua=navigator.userAgent;abre($(/iPhone|iPad/.test(ua)?'t-ios':/Android/.test(ua)?'t-and':matchMedia('(pointer:fine)').matches?'t-pc':'t-ios'),1);

docas[0].append(guia);onde=docas[0];roupa(onde);escolhe();
// o traço treme de leve
if(!calmo)setInterval(()=>{if(!document.hidden&&guia.firstElementChild)remexe(guia.firstElementChild)},170);

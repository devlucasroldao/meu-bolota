import{DS,DL,TR,DEF,REF,slug,pad,key,add,dow,min,dur,cama,todayKey,conf,sono,base,treino,agenda,num,ativs,atxt,somas,ler,minutos,amanha,modoDe,proximo,humor,rosto,br,COMECO,migra,milhar}from'./logica.js';
import{URL_BANCO,CHAVE}from'./config.js';
import{bicho,icone,frase,CHAPEUS,vestir}from'./bicho.js';
const sb=supabase.createClient(URL_BANCO,CHAVE);
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,x=>'&#'+x.charCodeAt()+';');
let recem='',bv=null,cutu=[],tontoAte=0,sustoAte=0,espT='Pedal',ia=1;let days={},cfg={modo:'ferias'},uid=null,mail='',ready=false,K='',aba='hoje',sem=0,toque=0,festa=0,novo=null,fila=[],indo=false,folha=null,avisoOn=null;
let some;const say=(t,fica)=>{const e=$('st');e.textContent=t;e.classList.add('on');clearTimeout(some);if(!fica)some=setTimeout(()=>e.classList.remove('on'),2600)};
const LS={get:k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}},del:k=>{try{localStorage.removeItem(k)}catch{}}};
const guardaLocal=()=>uid&&LS.set('md-'+uid,{days,cfg,fila});
let semRede=false;
function save(id,patch){fila.push({id,patch});guardaLocal();envia()}
async function envia(){if(indo||!uid||!fila.length)return;indo=true;const dono=uid;
 while(fila.length&&uid===dono){const x=fila[0],{error}=await Promise.resolve(sb.rpc('gravar',{p_id:x.id,p_patch:x.patch})).catch(e=>({error:e}));if(uid!==dono)break;
  if(error){indo=false;if(error.code&&/^(22|23)/.test(error.code)){fila.shift();guardaLocal();say('Uma anotação não foi aceita. Confira e marque de novo.');return envia()}
   if(!semRede){semRede=true;say('Sem conexão. Guardei aqui e envio quando voltar.')}return}
  fila.shift();guardaLocal();if(semRede){semRede=false;say('Voltou a conexão. Tudo salvo.')}}
 indo=false}
const merge=(a,b)=>{const o={...a};for(const k in b)o[k]=b[k]&&typeof b[k]==='object'&&!Array.isArray(b[k])?merge(o[k]||{},b[k]):b[k];return o};
const put=(k,p)=>{if(!ready)return say('Espere seus registros abrirem.');days[k]=merge(days[k]||{},p);save(k,p);draw()};
const setc=p=>{if(!ready)return say('Espere seus registros abrirem.');cfg=merge(cfg,p);save('config',p);draw()};
const quando=(k,x)=>x===add(k,1)?'amanhã':DL[dow(x)];
const agoraHM=()=>{const n=new Date();return pad(n.getHours())+':'+pad(n.getMinutes())};
const nomeTreino=l=>cfg.treinos?.[l]||TR[l];
const cru=()=>{const x=REF.concat(cfg.refeicoes||[]);return Object.fromEntries(x.map(r=>[slug(r.nome),r]))};
const bt=(a,t,c='b',d='')=>`<button class="${c}" data-a="${a}" ${d}>${t}</button>`;
// Atualiza só o que mudou, sem recarregar a tela: o mascote e as animações continuam de onde estavam
function morfa(a,b){const x=[...a.childNodes],y=[...b.childNodes];
 y.forEach((n,i)=>{const o=x[i];if(!o)return a.append(n);
  if(o.nodeType!==n.nodeType||o.nodeName!==n.nodeName||o.nodeType===1&&(o.dataset.k!==n.dataset.k))return o.replaceWith(n);
  if(o.nodeType!==1){if(o.data!==n.data)o.data=n.data;return}
  if(o.dataset.k&&o.matches('svg'))return;
  const vivo=o.classList.contains('entra');for(const t of[...o.attributes])if(!n.hasAttribute(t.name))o.removeAttribute(t.name);
  for(const t of n.attributes)if(o.getAttribute(t.name)!==t.value)o.setAttribute(t.name,t.value);if(vivo)o.classList.add('entra');
  if(o.matches('input,textarea')){if(o!==document.activeElement&&o.value!==n.value)o.value=n.value;return}
  morfa(o,n)});
 for(const o of x.slice(y.length))o.remove()}
const monta=h=>{const t=document.createElement('template');t.innerHTML=h;return t.content};
function troca(e,h,anima){if(e._h===h)return;e._h=h;if(anima||!h){e.innerHTML=h;e.firstElementChild?.classList.add('entra')}else morfa(e,monta(h))}
// A tela que sai escorrega para um lado e a nova entra pelo outro
const curva='cubic-bezier(.22,.9,.3,1)';
function desliza(velho,novo,dir,eixo='X'){if(calmo||!velho||!novo)return;const r=velho.getBoundingClientRect(),f=velho.cloneNode(true);f.inert=true;f.removeAttribute('id');f.querySelectorAll('[id]').forEach(x=>{if(!x.closest('svg'))x.removeAttribute('id')});
 Object.assign(f.style,{position:'fixed',left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px',margin:0,overflow:'hidden',pointerEvents:'none',zIndex:1});
 return()=>{(novo.closest('dialog')||novo.parentNode).append(f);f.animate([{opacity:1,transform:'none'},{opacity:0,transform:`translate${eixo}(${-dir*70}px)`}],{duration:170,easing:'ease-in',fill:'forwards'}).onfinish=()=>f.remove();
  novo.animate([{opacity:0,transform:`translate${eixo}(${dir*90}px)`},{opacity:1,transform:'none'}],{duration:440,delay:130,easing:curva,fill:'backwards'})}}

/* Hoje */
function linhas(){const d=days[K]||{},T=treino(days,cfg,K),n=new Date(),m=minutos(n),P=proximo(days,cfg,n);let ok=0,tot=0,tr='';
 const l=agenda(cfg,K,T.dia||T.hoje?.st==='feito').map(([h,nome,it,s])=>{const tp=s?'comida':nome==='Treino'?'treino':nome==='Dormir'?'sono':'acordar';
  const r=d.ref?.[s],pulou=tp==='treino'&&T.hoje?.st==='nao',f=s?!!r?.ok:tp==='treino'?!!T.hoje&&!pulou:tp==='sono'?!!days[add(K,1)]?.dormiu:!!d.acordou;if(!pulou)tot++;if(f)ok++;
  const ja=!f&&!pulou&&(s?P.slug===s:P.tipo===({sono:'cama'}[tp]||tp)&&!P.slug)&&P.falta<=30;
  const det=s?(r?.txt||it||'Toque para anotar o que comeu'):tp==='treino'?(T.hoje?({feito:'Feito',minimo:'Mínimo feito',nao:'Ficou para '+quando(K,T.prox)}[T.hoje.st]):'Treino '+T.letra+': '+nomeTreino(T.letra)):tp==='sono'?(f?'Foi para a cama às '+days[add(K,1)].dormiu:'Meta de sono'):(f?'Acordou às '+d.acordou:it);
  const dd=`data-a="abre" data-t="${tp==='acordar'?'sono':tp}" data-s="${s||''}"`;tr+=`<button class="pt ${f?'feito':''} ${ja?'ja':''} ${recem===(s||tp)?'recem':''}" ${dd} aria-label="${esc(nome)}, ${h}${f?', feito':''}"><span class="q">${icone(f?'ok':pulou?'seta':tp)}</span><b>${esc(nome.replace(/ da .*/,''))}</b><time>${h}</time></button>`;
  return`<button class="it ${f?'feito':''} ${recem===(s||tp)?'recem':''} ${ja?'ja':''}" data-a="abre" data-t="${tp==='acordar'?'sono':tp}" data-s="${s||''}" data-f="l-${s||tp}"><span class="q">${icone(f?'ok':pulou?'seta':tp)}</span><span><b>${esc(nome)}</b><small>${esc(det)}</small></span><time>${ja?`<span class="selo">${P.falta>0?'a seguir':'agora'}</span>`:''}${h}</time></button>`}).join('');
 return{l,ok,tot,tr}}
const chave=()=>{const p=proximo(days,cfg,new Date());return p.tipo+(p.slug||'')};
function hoje(){const n=new Date(),P=proximo(days,cfg,n),h=Date.now()<sustoAte?'susto':Date.now()<tontoAte?'tonto':Date.now()<festa?'feliz':humor(days,cfg,n),T=treino(days,cfg,K),H=n.getHours();
 const oi=(H>=5&&H<12?'Bom dia':H>=12&&H<18?'Boa tarde':'Boa noite')+(cfg.nome?', '+esc(cfg.nome):'');
 const L=linhas();let t,s,a,at=amanha(days,cfg,K,T);if(H<4)at=at.replace('Amanhã','Hoje');
 if(P.tipo==='dormindo'){t='Ainda é cedo';s='Você acorda às '+P.hora+'.';a=bt('acordei','Já acordei','p')}
 else if(P.tipo==='cama'){t=P.falta>60?(L.ok>=L.tot-1?'Tudo feito':'Livre até '+P.hora):P.falta>0?'Cama em '+dur(P.falta):P.falta>-90?'Hora de dormir':'Vai dormir, vai';s=P.falta>60?'Cama às '+P.hora+'. '+at:at;a=bt('dormir','Vou dormir agora','p')}
 else{t=esc(P.nome)+(P.falta>0?' em '+dur(P.falta):' agora');
  if(P.tipo==='comida'){s=esc(P.itens)||'Coma algo bom e me conta.';a=bt('comi','Comi isso','p',`data-s="${P.slug}"`)+bt('abre','Outra coisa','b',`data-t="comida" data-s="${P.slug}"`)}
  else if(P.tipo==='treino'){s=T.pouco?'Você dormiu menos de 5 horas. Vale uma caminhada de 20 min no lugar.':'Treino '+T.letra+': '+esc(nomeTreino(T.letra))+'.';a=bt('treinei','Treinei','p')+bt('minimo','Não deu')}
  else{s=esc(P.itens);a=bt('acordei','Acordei','p')}}
 return`<div class="hoje"><section class="esq"><p class="data"><span>${esc(n.toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'}))}</span>${luz()}</p>
<div class="palco"><p class="oi">${oi}</p><p class="balao">${frase(h,toque+H)}</p><button class="toque" data-a="cutuca" data-f="bicho" aria-label="Cutucar o mascote">${bicho(h)}</button><h1 class="agora" aria-live="polite">${t}</h1><p class="det">${s}</p><div class="acoes">${a}</div></div></section>
<section>${T.talvez?`<div class="aviso tv">${icone('treino')}<p>Vai treinar hoje?<small>${T.resta===1?'Falta 1 treino':'Faltam '+T.resta+' treinos'} nesta semana</small></p>${bt('vaiT','Vou','p','data-v="1"')}${bt('vaiT','Não','b','data-v="0"')}</div>`:''}${avisoOn===false&&cfg.nome&&!T.talvez&&!LS.get('md-depois')?`<div class="aviso">${icone('aviso')}<p>Quer que eu te chame na hora certa?</p>${bt('abre','Ligar','p','data-t="avisos"')}</div>`:''}
<div class="cab"><h3>Seu dia</h3><b>${L.ok} de ${L.tot}</b></div><div class="prog" aria-hidden="true"><i style="width:${Math.round(L.ok/L.tot*100)}%"></i></div><div class="trilha" style="--n:${Math.ceil((L.l.split('class="it ').length-1)/2)}">${L.tr}</div><div class="lista">${L.l}</div><div class="so-pc"><div class="cab" style="margin-top:28px"><h3>Sua semana</h3></div>${caras(K)}</div></section></div>`}

/* Semana */
function caras(k0){const wk=treino(days,cfg,k0).wk;return`<div class="caras">${wk.map(k=>{const r=k>K?null:rosto(days[k]);return`<div class="${k===K?'h':''}"><span>${DS[dow(k)]}</span>${r?bicho(r):'<div class="vz"></div>'}</div>`}).join('')}</div>`}
function semana(){const k0=add(K,-7*sem),T=treino(days,cfg,k0),z=T.wk.map(k=>sono(days[k])),zz=z.filter(x=>x!=null),S=somas(days,T.wk);
 const f=k=>D(k).toLocaleDateString('pt-BR',{day:'numeric',month:'short'}).replace('.','');function D(k){const[a,b,c]=k.split('-');return new Date(+a,b-1,+c,12)}
 const ps=T.wk.map(k=>num(days[k]?.passos)).filter(Boolean);
 return`<div><div class="topo"><div><h2>${sem?'Semana':'Sua semana'}</h2><p class="fr">${f(T.wk[0])} a ${f(T.wk[6])}</p></div><div class="setas"><button data-a="antes" aria-label="Semana anterior">${icone('volta')}</button><button data-a="depois" aria-label="Próxima semana" ${sem?'':'disabled'}>${icone('seta')}</button></div></div>
<div class="sem"><section class="cx larga">${caras(k0)}</section>
<section class="cx cheia"><h3>Treinos</h3><p class="num">${T.feitos}<small>${T.meta?' de '+T.meta:''}</small></p><div class="bol" aria-hidden="true">${Array.from({length:Math.max(T.meta,T.feitos)},(_,i)=>`<i class="${i<T.feitos?'on':''}"></i>`).join('')}</div><p style="margin-top:12px;font-weight:600">${!T.meta?'Você ainda não escolheu dias de treino.':T.feitos>=T.meta?'Meta batida. Olha só você.':sem?'Semana encerrada.':'Próximo: treino '+(T.hoje?T.proxLetra:T.letra)+(cfg.vezes?', no dia que você quiser':', '+(T.dia&&!T.hoje?'hoje':quando(K,T.prox)))+'.'}</p></section>
<section class="cx sono"><h3>Sono</h3><p class="num">${zz.length?dur(Math.round(zz.reduce((a,b)=>a+b)/zz.length)):'–'}<small>${zz.length?' por noite':''}</small></p><div class="noites">${T.wk.map((k,i)=>`<div><div class="bar"><i style="height:${z[i]?Math.min(100,z[i]/5.4):0}%"></i></div>${z[i]==null?'–':dur(z[i])}</div>`).join('')}</div></section>
<section class="cx"><h3>Esportes</h3>${S.length?`<ul class="lim">${S.map(x=>`<li>${icone('esporte')}<b>${esc(x)}</b></li>`).join('')}</ul>`:'<p class="fr" style="margin:8px 0">Nada anotado nesta semana.</p>'}${sem?'':bt('abre','Anotar esporte','b','data-t="esporte"')}</section>
<section class="cx"><h3>Passos</h3><p class="num">${ps.length?br(Math.round(ps.reduce((a,b)=>a+b)/ps.length)):'–'}<small>${ps.length?' por dia':''}</small></p>${sem?'':bt('abre','Anotar passos','b','data-t="relogio" style="margin-top:14px"')}</section></div></div>`}

/* Você */
const escuro=()=>{const t=temaAtual();return t==='escuro'||t!=='claro'&&matchMedia('(prefers-color-scheme:dark)').matches};
const luz=()=>`<button class="luz" data-a="luz" data-f="luz" aria-label="${escuro()?'Usar tela clara':'Usar tela escura'}">${icone(escuro()?'sol':'sono')}</button>`;
const avatar=()=>/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(cfg.foto||'')?`<img src="${cfg.foto}" alt="">`:bicho('feliz','quieto');
const linhaOp=(t,ic,b,s)=>`<button class="op" data-a="abre" data-t="${t}" data-f="o-${t}"><span class="q">${icone(ic)}</span><span><b>${b}</b><small>${s}</small></span>${icone('seta')}</button>`;
const temaAtual=()=>{try{return localStorage.getItem('tema')||'sistema'}catch{return'sistema'}};
function voce(){const b=base(cfg,K),f=b.f,M=b.m,l=(cfg.refeicoes||REF).slice().sort((a,b)=>a.hora<b.hora?-1:1),nf=Object.values(days).filter(d=>d.treino?.st==='feito').length;
 const cartao=(t,ic,n,corpo,x='')=>`<button class="cx card ${x}" data-a="abre" data-t="${t}" data-f="o-${t}"><span class="ct"><span class="q">${icone(ic)}</span><b>${n}</b>${icone('seta')}</span>${corpo}</button>`;
 return`<div class="vocep"><header class="perfil"><button class="foto" data-a="abre" data-t="nome" aria-label="Mudar foto e nome">${avatar()}</button><div><h2>${cfg.nome?esc(cfg.nome):'Oi, você'}</h2><p class="fr">${esc(mail)}</p><button class="lk" data-a="abre" data-t="nome">${cfg.nome?'Mudar foto ou nome':'Colocar nome e foto'}</button></div>${luz()}</header>
<div class="sem"><button class="cx cheia larga ia" data-a="abre" data-t="ia"><span><b class="gr1">Monte seu plano com uma IA</b><span>Você conta sua rotina e ela devolve horários, refeições e treinos prontos. Serve qualquer IA, até as versões grátis.</span><span class="vai">Ver como funciona ${icone('seta')}</span></span><span class="iab">${bicho('fome')}</span></button>
<button class="cx larga chc" data-a="abre" data-t="chapeus" data-f="o-chapeus"><span class="mc">${bicho('acordado')}</span><span><b>Chapéu do Bolota</b><small>${CHAPEUS[cfg.chapeu||'nenhum'][0]}. Toque para trocar.</small></span>${icone('seta')}</button>
${cartao('refeicoes','comida','Refeições',`<small class="res">${l.length} por dia, das ${l[0].hora} às ${l.at(-1).hora}</small><ul class="mini">${l.slice(0,5).map(x=>`<li><time>${x.hora}</time><span>${esc(x.nome)}</span></li>`).join('')}</ul>${l.length>5?`<small class="pcs">e mais ${l.length-5}</small>`:''}`)}
${cartao('treinos','treino','Treinos',`<small class="res">${cfg.vezes?'Em dias que variam':[1,2,3,4,5,6,0].filter(x=>f.dias.includes(x)).map(x=>DS[x]).join(', ')||'Sem dias escolhidos'}</small>${cfg.vezes?`<span class="hs um"><span><b>${cfg.vezes}x</b><small>por semana, em dias que variam</small></span></span>`:`<span class="bols">${[1,2,3,4,5,6,0].map(i=>`<i class="${f.dias.includes(i)?'on':''}">${DS[i].slice(0,1)}</i>`).join('')}</span>`}<ul class="mini">${['A','B','C'].map(x=>`<li><time>${x}</time><span>${esc(nomeTreino(x))}</span></li>`).join('')}</ul>${nf?`<small>${nf===1?'1 treino feito':nf+' treinos feitos'} até hoje</small>`:''}`)}
${cartao('rotina','acordar','Horários e aulas',`<span class="hs"><span>${icone('acordar')}<b>${f.acordar}</b><small>acordar</small></span><span>${icone('sono')}<b>${f.dormir}</b><small>dormir</small></span></span><small>${M==='faculdade'?'Com aulas: '+[1,2,3,4,5,6,0].filter(x=>f.aulas.includes(x)).map(x=>DS[x]).join(', '):cfg.aulasDe>K?'Aulas a partir de '+cfg.aulasDe.split('-').reverse().join('/'):'Sem aulas à noite'}</small>`)}
${cartao('avisos','aviso','Avisos',`<span class="est ${avisoOn?'on':''}">${icone(avisoOn?'ok':'fecha')}${avisoOn?'Ligados aqui':'Desligados aqui'}</span><small>Eu te chamo na hora de comer, treinar e dormir.</small>`)}</div>
<div class="pe2">${bt('tour','Ver as boas-vindas de novo','lk')}${bt('sair','Sair da conta','lk')}</div></div>`}

/* Folhas */
const CARA={chapeus:'feliz',comida:'fome',refeicoes:'fome',refeicao:'fome',treino:'foco',treinos:'foco',minimo:'foco',esporte:'foco',sono:'sono',rotina:'sono',avisos:'susto',ia:'feliz',anotar:'feliz'};
const SUB={chapeus:'Escolhe aí. Eu fico bem em tudo.',anotar:'O que você fez?',refeicoes:'O que você come e a que horas.',refeicao:'Do seu jeito. Dá para mudar quando quiser.',treinos:'Quais dias e o que treinar.',rotina:'Quando você acorda, dorme e estuda.',ia:'Você conversa, ela monta, eu organizo.',avisos:'Eu chamo. Você decide.',esporte:'Tudo que mexe o corpo conta.',relogio:'Direto do seu relógio.',sono:'Minha matéria preferida.',nome:'Quem é você na fila do pão?',minimo:'Pouco ainda é muito mais que nada.',comida:'Me conta o que foi.',treino:'Bora ver isso.'};
const volta={refeicao:'refeicoes',minimo:'treino'};
const cab=t=>`<div class="fc"><button data-a="${volta[folha.t]&&bv==null&&folha.de===volta[folha.t]?'abre':'fecha'}" data-t="${volta[folha.t]||''}" aria-label="Voltar">${icone('volta')}</button><div><h2 id="ft">${t}</h2><p>${SUB[folha.t]||''}</p></div><div class="fbicho">${bicho(CARA[folha.t]||'acordado')}</div></div>`;
const uni=(id,l,v,u,dica,x='inputmode="numeric"')=>`<div><label for="${id}">${l}</label><div class="uni"><input id="${id}" value="${esc(v)}" ${x} aria-describedby="${id}-d" autocomplete="off"><span>${u}</span></div><p class="dica" id="${id}-d">${dica}</p></div>`;
const mm=n=>n?[Math.floor(n/60)||'',Math.round(n%60)||'']:['',''];
const tempo=n=>{const[h,m]=mm(n);return`<h3 class="tt">Quanto tempo?</h3><div class="esc chips">${[20,30,45,60,90].map(x=>`<button data-a="chip" data-v="${x}">${dur(x)}</button>`).join('')}</div><div class="lado">${uni('f-h','Horas',h,'h','Vazio se não deu 1 hora')}${uni('f-m','Minutos',m,'min','Só o número, como 40')}</div>`};
const lerTempo=()=>(+V('f-h')||0)*60+(+V('f-m')||0);
const ESP=[['Pedal','pedal'],['Corrida','corrida'],['Caminhada','caminhada'],['Natação','natacao'],['Futebol','futebol'],['Outro','outro']],icEsp=t=>(ESP.find(x=>x[0]===t)||ESP[5])[1];
const meusEsp=()=>(cfg.esportes||[]).slice(0,6),IDEIAS=['Vôlei','Basquete','Dança','Trilha','Luta','Yoga','Skate','Surfe'];
const QD=[['sempre','Todo dia'],['treino','Dia de treino'],['aula','Dia de aula'],['sem aula','Dia sem aula']];
const campo=(id,l,v='',x='')=>`<div><label for="${id}">${l}</label><input id="${id}" value="${esc(v)}" ${x}></div>`;
const FO={
 anotar:()=>cab('Anotar')+`<div class="fb"><div class="gr">${[['comida','comida','Comida'],['treino','treino','Treino'],['sono','sono','Sono'],['esporte','esporte','Esporte'],['relogio','passos','Passos e calorias']].map(([t,i,n])=>`<button data-a="abre" data-t="${t}">${icone(i)}${n}</button>`).join('')}</div></div>`,
 comida:s=>{const d=days[K]||{},l=agenda(cfg,K,treino(days,cfg,K).dia).filter(x=>x[3]);
  if(!s)return cab('Qual refeição?')+`<div class="fb"><div class="lista">${l.map(x=>`<button class="it ${d.ref?.[x[3]]?.ok?'feito':''}" data-a="abre" data-t="comida" data-s="${x[3]}"><span class="q">${icone(d.ref?.[x[3]]?.ok?'ok':'comida')}</span><span><b>${esc(x[1])}</b><small>${esc(d.ref?.[x[3]]?.txt||x[2])}</small></span><time>${x[0]}</time></button>`).join('')}</div></div>`;
  const x=l.find(x=>x[3]===s)||['', cru()[s]?.nome||'Refeição',cru()[s]?.itens||'',s],r=d.ref?.[s];
  return cab(esc(x[1]))+`<div class="fb"><div class="nota"><b>${x[0]?'No plano, '+x[0]:'No plano'}</b><p>${esc(x[2])||'Você ainda não escolheu o que comer aqui.'}</p>${bt('abre',x[2]?'Mudar o plano':'Escolher','lk',`data-t="refeicao" data-s="${s}"`)}</div>${bt('comi','Comi isso','p',`data-s="${s}"`)}<label for="f-txt">Comi outra coisa</label><textarea id="f-txt" rows="3" placeholder="O quê e quanto">${esc(r?.txt)}</textarea>${bt('comitxt','Salvar o que comi','b',`data-s="${s}"`)}${r?.ok?bt('descomi','Desmarcar','lk',`data-s="${s}"`):''}</div>`},
 treino:()=>{const T=treino(days,cfg,K),H=T.hoje;if(H)return cab(H.st==='feito'?'Treino '+H.letra+' feito':H.st==='minimo'?'Mínimo feito':'Hoje não deu')+`<div class="fb"><p>${H.st==='feito'?'Próximo: treino '+T.proxLetra+', ':'O treino '+T.letra+' passou para '}${quando(K,T.prox)}.</p>${H.st==='feito'?tempo(num(H.min))+`<label for="f-nota">O que treinei</label><textarea id="f-nota" rows="3" placeholder="Supino 40 kg, 4 x 10">${esc(H.nota)}</textarea>`+bt('salvatreino','Salvar','p'):''}${bt('destreino','Desmarcar','lk')}</div>`;
  return cab('Treino '+T.letra)+`<div class="fb"><div class="nota"><b>${esc(nomeTreino(T.letra))}</b><p>${T.dia?(T.repo?'Reposição do dia que faltou. Academia ou barra em casa.':'Sem academia? Vale a barra e o colchonete.'):'Hoje é descanso, mas se treinou, conta.'}</p></div>${bt('treinei','Treinei','p')}${bt('minimo','Não deu hoje')}</div>`},
 minimo:()=>{const T=treino(days,cfg,K);return cab('Escolha o mínimo')+`<div class="fb"><p>O treino ${T.letra} passa para outro dia. Nada de treinar em dobro.</p>${bt('min','10 min de bike leve','p','data-v="bike"')}${bt('min','Caminhada de 20 min','b','data-v="caminhada"')}${bt('min','Circuito de 8 min','b','data-v="circuito"')}<p class="fr" style="margin-top:8px">Circuito: 3 voltas de flexão, agachamento e prancha, 30 s cada.</p>${bt('naotreino','Só descansar','lk')}</div>`},
 sono:()=>{const d=days[K]||{},z=sono(d),b=base(cfg,K);return cab('Sono')+`<div class="fb"><p>${z==null?'Hoje, cama às '+b.dormir+'.':'Você dormiu '+dur(z)+'. Hoje, cama às '+b.dormir+'.'}</p>${bt('dormir','Vou dormir agora','p')}${bt('acordei','Acordei agora')}<h3 style="margin-top:24px">Noite passada</h3><div class="lado">${campo('f-dormiu','Dormi às',d.dormiu,'type="time"')}${campo('f-acordou','Acordei às',d.acordou,'type="time"')}</div>${bt('salvasono','Salvar')}</div>`},
 esporte:()=>{const l=ativs(days[K]),n=espT==='Natação';return cab('Atividade')+`<div class="fb">${l.length?`<ul class="lim">${l.map(([i,a])=>`<li>${icone(icEsp(a.tipo))}<span style="flex:1"><b>${esc(a.tipo)}</b><br>${esc(atxt(a))}</span>${bt('tiraesp','Apagar','lk',`data-s="${esc(i)}" aria-label="Apagar ${esc(a.tipo)}"`)}</li>`).join('')}</ul>`:''}<div class="esps" role="group" aria-label="Qual atividade?">${[...ESP.slice(0,5),...meusEsp().map(t=>[t,'outro']),['Outro','mais2']].map(([t,i])=>`<button data-a="esp" data-v="${esc(t)}" aria-pressed="${t===espT}">${icone(i)}<span>${t==='Outro'?'Novo':esc(t)}</span></button>`).join('')}</div>${meusEsp().includes(espT)?bt('tiraMeu','Tirar '+esc(espT)+' da lista','lk'):''}
${espT==='Outro'?`<div class="esc chips ideias">${IDEIAS.filter(x=>!meusEsp().includes(x)).map(x=>`<button data-a="ideia" data-v="${x}">${x}</button>`).join('')}</div>`+campo('f-qual','Ou escreva o nome','','maxlength="24" placeholder="Ex.: patins"')+'<p class="dica">Ela fica salva na lista para a próxima vez.</p>':''}${['Futebol','Outro'].includes(espT)?'':uni('f-dist','Qual distância?','',n?'metros':'km',n?'Ex.: 800':'Ex.: 5 ou 12,5. Pode usar vírgula ou ponto.','inputmode="decimal" placeholder="0"')}${tempo(0)}${espT==='Outro'?'<input id="f-nota" type="hidden" value="">':campo('f-nota','Quer contar mais?','','maxlength="200" placeholder="Ex.: fui até a praia"')}<p class="previa" id="f-prev" aria-live="polite"></p>${bt('salvaesp','Anotar '+(espT==='Outro'?'atividade':esc(espT.toLowerCase())),'p')}</div>`},
 relogio:()=>{const d=days[K]||{};return cab('Passos e calorias')+`<div class="fb"><p>Abra o app do seu relógio e copie os números de hoje. Pode anotar só um deles.</p>${uni('f-passos','Passos de hoje',milhar(d.passos),'passos','Digite só os números. O ponto aparece sozinho: 7400 vira 7.400.','inputmode="numeric" data-mil placeholder="0"')}${uni('f-kcal','Calorias gastas',milhar(d.kcal),'kcal','É o total de calorias ativas do relógio. Ex.: 450','inputmode="numeric" data-mil placeholder="0"')}${bt('salvarel','Salvar','p')}</div>`},
 refeicoes:()=>cab('Refeições')+`<div class="fb"><p>Toque em uma para mudar a hora, o nome ou o que comer.</p><div class="lista" style="margin-top:14px">${listaRef()}</div>${bt('abre',icone('mais2')+'Nova refeição','b ci','data-t="refeicao"')}<p class="fr" style="margin-top:16px">Sem ideia do que comer?</p>${bt('abre','Montar com IA','lk','data-t="ia"')}</div>`,
 refeicao:s=>{const x=(cfg.refeicoes||REF).find(x=>slug(x.nome)===s)||{hora:'10:00',nome:'',itens:'',quando:'sempre'};return cab(s?'Mudar refeição':'Nova refeição')+`<div class="fb"><div class="lado">${campo('r-nome','Nome',x.nome,'maxlength="40" placeholder="Ex.: Ceia"')}${campo('r-hora','Hora',x.hora,'type="time"')}</div><label for="r-itens">O que comer</label><textarea id="r-itens" rows="3" maxlength="300" placeholder="Ex.: 2 ovos, pão e café. Pode deixar vazio.">${esc(x.itens)}</textarea><h3 class="tt">Quando?</h3><div class="esc dois" id="r-qd">${QD.map(([v,t])=>`<button data-a="qd" data-v="${v}" aria-pressed="${v===x.quando}">${t}</button>`).join('')}</div>${bt('salvaref','Salvar refeição','p',`data-s="${s||''}"`)}${s?bt('tiraref','Apagar do plano','lk',`data-s="${s}"`):''}</div>`},
 treinos:()=>{const M=modoDe(cfg,K);return cab('Treinos')+`<div class="fb"><p>Os treinos vão se revezando: A, depois B, depois C. Se um dia falhar, ele passa para o próximo.</p><h3 class="tt">Quando você treina?</h3>${diasT(M)}${['A','B','C'].map(l=>campo('t-'+l,'Treino '+l,nomeTreino(l),'maxlength="200"')).join('')}${bt('salvatreinos','Salvar treinos','p')}</div>`},
 chapeus:()=>cab('Meu chapéu')+`<div class="fb"><div class="chs">${Object.entries(CHAPEUS).map(([k,x])=>`<button data-a="chapeu" data-v="${k}" aria-pressed="${k===(cfg.chapeu||'nenhum')}">${bicho('acordado','quieto',k)}<span>${x[0]}</span></button>`).join('')}</div></div>`,
 nome:()=>cab('Seu perfil')+`<div class="fb"><div class="pf"><button class="foto gd" data-a="foto" aria-label="Escolher foto">${avatar()}</button><div>${bt('foto',cfg.foto?'Trocar foto':'Colocar foto','b')}${cfg.foto?bt('semfoto','Tirar foto','lk'):''}<input id="p-foto" type="file" accept="image/*" hidden></div></div>${campo('f-nome','Como posso te chamar?',cfg.nome,'autocomplete="nickname" maxlength="24"')}${bt('salvanome','Salvar','p')}<p class="fr" style="margin-top:22px">Conta: ${esc(mail)}</p>${bt('sair','Sair da conta')}</div>`,
 avisos:()=>{const p={cama:true,treino:true,comida:true,...cfg.avisos},on='Notification'in window&&'PushManager'in window,neg=on&&Notification.permission==='denied',b=base(cfg,K),T=treino(days,cfg,K),hs=(cfg.refeicoes||REF).map(x=>x.hora).sort();
  const it=(k,ic,n,s)=>`<label class="av"><span class="q">${icone(ic)}</span><span><b>${n}</b><small>${s}</small></span><input type="checkbox" role="switch" class="chv" data-av="${k}" ${p[k]?'checked':''}></label>`;
  return cab('Avisos')+`<div class="fb"><div class="avt ${avisoOn?'on':''}"><span class="q">${icone(avisoOn?'ok':'aviso')}</span><div><h3>${avisoOn?'Avisos ligados':neg?'Avisos bloqueados':!on?'Falta instalar o app':'Avisos desligados'}</h3><p>${avisoOn?'Eu te chamo neste aparelho.':neg?'O aparelho não deixa. Libere nas configurações do navegador e volte aqui.':!on?(instalado()?'Este aparelho não aceita avisos.':'No iPhone, abra no Safari, toque em Compartilhar e em Adicionar à Tela de Início. Depois abra pelo ícone.'):'Ligue e eu te chamo na hora certa.'}</p></div></div>
<div class="acoes">${avisoOn?bt('avteste','Mandar um teste','p')+bt('avdesliga','Desligar aqui'):on&&!neg?bt('avdepois','Agora não')+bt('avliga','Ligar avisos','p'):''}</div>
<h3 class="tt">Quando eu devo te chamar?</h3><div class="avs">${it('comida','comida','Refeições',hs.length+(hs.length===1?' aviso':' avisos')+', das '+hs[0]+' às '+hs.at(-1))}${it('treino','treino','Treino',cfg.vezes?'De manhã eu pergunto se você vai':'Nos dias de treino, na hora de ir')}${it('cama','sono','Hora de dormir','Às '+pad(Math.floor((min(b.dormir)+1430)%1440/60))+':'+pad((min(b.dormir)+1430)%60)+', 10 minutos antes da cama')}</div>
<h3 class="tt">Vai chegar assim</h3><div class="exe"><img src="/bolota-192.png" alt="" width="44" height="44"><span><b>Almoço: ouvi dizer que tem comida</b><small>${esc((cfg.refeicoes||REF).find(x=>/almo/i.test(x.nome))?.itens||'E eu estou com fome.')}</small></span></div></div>`},
 rotina:()=>{const m=modoDe(cfg,K),fe=conf(cfg,'ferias'),aula=folha.v??(!!cfg.aulasDe||cfg.modo==='faculdade'),M=aula?'faculdade':'ferias',f=conf(cfg,M),g=(id,l,M_=M,f_=f)=>`<h3 style="margin-top:22px">${l}</h3><div class="dias" style="margin-top:10px">${[1,2,3,4,5,6,0].map(i=>`<button data-a="dia" data-k="${id}" data-m="${M_}" data-v="${i}" aria-pressed="${f_[id].includes(i)}">${DS[i]}</button>`).join('')}</div>`,h=(k,l,M_=M,f_=f)=>campo('h-'+M_+k,l,f_[k],`type="time" data-h="${k}" data-m="${M_}"`);
  return cab('Horários e aulas')+`<div class="fb"><h3 class="tt" style="margin-top:4px">Você estuda à noite?</h3><div class="esc"><button data-a="aula" data-v="0" aria-pressed="${!aula}">Não</button><button data-a="aula" data-v="1" aria-pressed="${aula}">Sim</button></div>
${aula?`<div class="lado">${campo('d-aulasDe','Aulas começam',cfg.aulasDe,'type="date" data-d="aulasDe"')}${campo('d-aulasAte','Aulas terminam',cfg.aulasAte,'type="date" data-d="aulasAte"')}</div><p class="fr" style="margin-top:8px">Com as datas, eu troco a rotina sozinho. ${cfg.aulasDe?(m==='faculdade'?'Hoje vale a rotina com aulas.':'Hoje vale a rotina sem aulas.'):'Sem data, ela vale desde já.'}</p>${g('aulas','Dias de aula')}<div class="lado">${h('dormirAula','Durmo, em dia de aula')}${h('acordarAula','Acordo, no dia seguinte')}</div><h3 class="tt">Nos outros dias</h3><div class="lado">${h('acordar','Acordo às')}${h('dormir','Durmo às')}</div>`:`<h3 class="tt">Seus horários</h3><div class="lado">${h('acordar','Acordo às')}${h('dormir','Durmo às')}</div>`}${cfg.vezes?'':g('dias','Dias de treino')}${aula&&cfg.aulasDe?`<h3 style="margin-top:30px">Fora do período de aulas</h3><div class="lado">${h('acordar','Acordar','ferias',fe)}${h('dormir','Dormir','ferias',fe)}</div>${cfg.vezes?'':g('dias','Dias de treino','ferias',fe)}`:''}<p class="dica" style="margin-top:20px">Tudo é salvo na hora.</p>${bt('fecha','Pronto','p')}</div>`},
 ia:()=>cab('Plano com IA')+`<div class="fb"><div class="nota"><b>O que a IA faz por você</b><p>Ela pergunta sobre sua rotina, seu objetivo e o que você gosta de comer. Depois monta seus horários, refeições e treinos. Eu coloco tudo no seu dia.</p></div>
<ol class="passos"><li class="${ia===1?'ab':''}"><button data-a="iaP" data-v="1">Copie o pedido</button><div><p>É um texto pronto, que explica para a IA o que fazer. Você não precisa entender nem mudar nada.</p>${bt('copia',icone('copiar')+'<span>Copiar pedido</span>','p ci')}<textarea id="f-ped" readonly rows="5" hidden aria-label="Pedido para a IA"></textarea></div></li>
<li class="${ia===2?'ab':''}"><button data-a="iaP" data-v="2">Cole em uma IA e responda</button><div><p>Abra a que você já usa, cole e envie. Ela vai perguntar coisas assim:</p><p class="fala">“Qual é o seu objetivo? Que horas você trabalha? Tem alguma alergia?”</p><div class="esc">${[['ChatGPT','https://chatgpt.com/'],['Claude','https://claude.ai/new'],['Gemini','https://gemini.google.com/app']].map(([n,u])=>`<a class="b" href="${u}" target="_blank" rel="noopener noreferrer"><i>${n[0]}</i>Abrir ${n}</a>`).join('')}</div>${bt('iaP','Já tenho a resposta','p','data-v="3" style="margin-top:14px"')}</div></li>
<li class="${ia===3?'ab':''}"><button data-a="iaP" data-v="3">Traga a resposta para cá</button><div><p>No fim ela manda um bloco cheio de chaves e aspas. É estranho mesmo. Copie a resposta inteira e cole aqui.</p><textarea id="f-ia" rows="4" aria-label="Resposta da IA" placeholder="Cole a resposta aqui"></textarea>${bt('confere','Ver como fica','b')}<div id="f-pv" aria-live="polite"></div></div></li></ol>
<p class="fr">Nada muda antes de você ver e aceitar. Se não gostar, dá para voltar ao plano anterior. A IA pode errar: se você tem algum problema de saúde, confirme com um profissional.</p>${cfg.anterior?bt('voltaplano','Voltar ao plano anterior','lk'):''}</div>`};
const listaRef=()=>(cfg.refeicoes||REF).slice().sort((a,b)=>a.hora<b.hora?-1:1).map(x=>`<button class="it" data-a="abre" data-t="refeicao" data-s="${slug(x.nome)}"><span class="q">${icone('comida')}</span><span><b>${esc(x.nome)}</b><small>${esc(x.itens)||'Sem cardápio'}${x.quando!=='sempre'?' · '+QD.find(q=>q[0]===x.quando)?.[1]:''}</small></span><time>${x.hora}</time></button>`).join('');
const diasT=M=>`<div class="esc"><button data-a="modoT" data-v="0" aria-pressed="${!cfg.vezes}">Dias certos</button><button data-a="modoT" data-v="1" aria-pressed="${!!cfg.vezes}">Varia</button></div>${cfg.vezes?`<div class="vezes"><button data-a="vez" data-v="-1" aria-label="Menos">${icone('menos')}</button><p><b>${cfg.vezes}</b> ${cfg.vezes===1?'vez':'vezes'} por semana</p><button data-a="vez" data-v="1" aria-label="Mais">${icone('mais2')}</button></div><p class="dica">Você treina no dia que der. De manhã eu pergunto: vai treinar hoje? Se disser que não, tudo bem.</p>`:diasS(M)+'<p class="dica">Precisou trocar um dia? Sem problema: marque o treino no dia em que fizer.</p>'}`;
const diasS=M=>`<div class="dias" style="margin-top:12px" role="group" aria-label="Dias de treino">${[1,2,3,4,5,6,0].map(i=>`<button data-a="diat" data-m="${M}" data-v="${i}" aria-pressed="${conf(cfg,M).dias.includes(i)}">${DS[i]}</button>`).join('')}</div>`;
const FUNDO={refeicao:2,minimo:2};
function abre(t,s,v,volta){if(t!=='anotar'&&!ready)return say('Espere seus registros abrirem.');const era=folha;folha={t,s,v,de:era?.t===t?era.de:era?.t};const e=$('folha');e.classList.remove('sai');const h=FO[t](s);
 if(!era){e.innerHTML=h;e.scrollTop=0;e.showModal();const q=e.querySelector('#ft');q.tabIndex=-1;q.focus();return olharJa()}
 if(era.t===t&&era.s===s){morfa(e,monta(h));return}
 const velho=e.querySelector('.fb');e.scrollTop=0;const m=monta(h);morfa(e.querySelector('.fc'),m.querySelector('.fc'));const novo=m.querySelector('.fb');const ir=desliza(velho,novo,(FUNDO[t]||(era.t==='anotar'?2:1))<(FUNDO[era.t]||1)?-1:1);velho.replaceWith(novo);ir?.();olharJa()}
const fecha=()=>{const e=$('folha');if(!e.open)return;if(calmo)return e.close();e.classList.add('sai');setTimeout(()=>{e.classList.remove('sai');e.close()},190)};
$('folha').addEventListener('close',()=>{folha=null;novo=null;$('folha').innerHTML='';draw()});
$('folha').addEventListener('click',e=>{if(e.target===$('folha'))fecha()});
const V=i=>$(i)?.value.trim()??'';

/* Desenho */
const ABAS=[['hoje','hoje','Hoje'],['anotar','mais','Anotar'],['semana','semana','Semana'],['voce','voce','Você']];
let ultH='';
function draw(anima){K=todayKey(new Date());if(!uid)return;
 const boas=ready&&!cfg.boas||bv!=null;$('boas').hidden=!boas;$('app').hidden=boas;if(boas){if(bv==null)bv=0;return pintaBoas()}troca($('boas'),'');
 const nav=$('nav');if(!nav.firstChild)nav.innerHTML='<i class="pil"></i><span class="marca">meu bolota</span>'+ABAS.map(([a,i,t])=>`<button data-a="aba" data-v="${a}" class="${a==='anotar'?'add':''}">${icone(i)}${t}</button>`).join('');
 for(const b of nav.querySelectorAll('button'))b.dataset.v===aba?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current');pilula();
 const velhas=$('tela').querySelector('.balao')?.textContent,cx=$('tela').firstElementChild,ir=typeof anima==='number'&&cx?desliza(cx,$('tela'),anima):null;vestir(cfg.chapeu);troca($('tela'),{hoje,semana,voce}[aba](),!!anima);if(ir){$('tela').firstElementChild.classList.remove('entra');ir()}
 const s=$('tela').querySelector('.toque .bicho'),hh=s?.classList[1];if(s){if(ultH&&hh!==ultH){M.sq[1]-=5;acorda()}ultH=hh;pinta();const b=$('tela').querySelector('.balao');if(velhas&&b.textContent!==velhas)b.animate([{transform:'scale(.7)'},{transform:'none'}],{duration:350,easing:'cubic-bezier(.3,1.7,.5,1)'})}
 if(anima)conta()}
function pilula(){const b=$('nav').querySelector('[aria-current]'),p=$('nav').querySelector('.pil');if(b&&b.offsetWidth)p.style.cssText=`width:${b.offsetWidth}px;height:${b.offsetHeight}px;transform:translate(${b.offsetLeft}px,${b.offsetTop}px)`}
addEventListener('resize',()=>uid&&pilula());
function conta(){if(calmo)return;for(const e of $('tela').querySelectorAll('.num')){const n=e.firstChild;if(n?.nodeType!==3||!/^[\d.]+$/.test(n.data))continue;const fim=+n.data.replace(/\./g,''),t0=performance.now();const f=t=>{if(!n.isConnected)return;const k=Math.min(1,(t-t0)/700);n.data=br(Math.round(fim*(1-(1-k)**3)));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}}
function confete(){if(calmo)return;const r=($(bv!=null?'boas':'tela').querySelector('.toque')||$('tela')).getBoundingClientRect(),c=document.createElement('div');c.className='confete';c.style.left=r.left+r.width/2+'px';c.style.top=r.top+r.height/2+'px';c.innerHTML=Array.from({length:22},(_,i)=>{const g=i/22*6.28+Math.random()*.3,d=110+Math.random()*110;return`<i style="--x:${Math.cos(g)*d|0}px;--y:${Math.sin(g)*d-70|0}px;--g:${Math.random()*720-360|0}deg;background:${['#ffc93c','#1b7441','#8a4b22','#ff9440'][i%4]};border-radius:${i%3?'50%':'3px'};animation-delay:${Math.random()*80|0}ms"></i>`}).join('');document.body.append(c);setTimeout(()=>c.remove(),1300)}

/* Boas-vindas */
const PASSOS=6;let demo=0,bdir=1;
const refsC=()=>`<div class="refc">${(cfg.refeicoes||REF).slice().sort((a,b)=>a.hora<b.hora?-1:1).map(x=>`<button data-a="abre" data-t="refeicao" data-s="${slug(x.nome)}"><time>${x.hora}</time><b>${esc(x.nome)}</b></button>`).join('')}${(cfg.refeicoes||REF).length<10?`<button class="nv" data-a="abre" data-t="refeicao">${icone('mais2')}<b>Nova</b></button>`:''}</div>`;
function passo(){const M=modoDe(cfg,K),f=conf(cfg,M),n=esc(cfg.nome||'');
 return[
  ['acordado','Oi! Que bom que você veio.','Eu sou o Bolota',`<p>Todo dia eu cuido de três coisas com você: <b>alimentação, treino e sono</b>. Você não precisa lembrar de tudo. Eu lembro.</p>${campo('b-nome','Como posso te chamar?',cfg.nome,'autocomplete="nickname" maxlength="24" placeholder="Seu nome ou apelido"')}<button class="lk" data-a="abre" data-t="chapeus">Escolher meu chapéu</button>`],
  [demo?'feliz':'bravo',demo?'Ufa! Obrigado!':'Você esqueceu o almoço!',demo?'Viu? É só isso.':'Me ajuda aqui',`<p>${demo?'Fez, marcou, acabou. No seu dia é igualzinho: eu mostro o próximo passo e você marca.':'Já passou da hora do almoço e eu estou bravo. <b>Toque no almoço para marcar que você comeu.</b>'}</p><div class="treino-t"><button class="it ${demo?'feito':'ja'}" data-a="demo"><span class="q">${icone(demo?'ok':'comida')}</span><span><b>Almoço</b><small>${demo?'Marcado!':'Toque aqui'}</small></span><time>${demo?'':'<span class="selo">agora</span>'}12:30</time></button>${demo?'':`<span class="dedo" aria-hidden="true">${icone('dedo')}</span>`}</div><div class="prog" style="margin:14px 0 0" aria-hidden="true"><i style="width:${demo?60:40}%"></i></div><p class="fr" style="margin-top:6px">${demo?'3 de 5 coisas feitas':'2 de 5 coisas feitas'}</p>`],
  ['sono','Eu também preciso dormir.','Que horas você dorme e acorda?',`<div class="lado">${campo('b-ac','Acordo às',f.acordar,`type="time" data-h="acordar" data-m="${M}"`)}${campo('b-do','Durmo às',f.dormir,`type="time" data-h="dormir" data-m="${M}"`)}</div><p class="fr" style="margin-top:14px">Estuda à noite? Depois dá para ter outro horário nos dias de aula.</p>`],
  ['foco','Eu treino junto. Do sofá.','Quando você treina?',diasT(M)+(cfg.vezes?'':'<p class="dica">Não treina? Deixe tudo desmarcado.</p>')],
  ['fome','Minha parte favorita.','O que você come no dia?',`<p>Toque em uma para mudar a hora ou o cardápio.</p>${refsC()}`],
  ['feliz','Agora é com a gente!','Tudo pronto'+(n?', '+n:''),`<p>Quer que eu te chame na hora de comer, treinar e dormir?</p>${avisoOn?'<p class="nota"><b>Avisos ligados neste aparelho.</b></p>':bt('abre',icone('aviso')+'Ligar avisos','b ci','data-t="avisos"')}<p class="fr" style="margin-top:14px">Para mudar qualquer coisa, entre em <b>Você</b>. Lá também dá para montar um plano com ajuda de uma IA.</p>`]][bv]}
function pintaBoas(){vestir(cfg.chapeu);const P=passo(),e=$('boas'),h=`<div class="bv"><div class="capa"><p class="marca">meu bolota</p><p class="balao">${P[1]}</p><button class="toque" data-a="pulinho" aria-label="Cutucar o Bolota">${bicho(P[0])}</button></div><div class="porta"><div class="pontos" role="img" aria-label="Passo ${bv+1} de ${PASSOS}">${Array.from({length:PASSOS},(_,i)=>`<i class="${i===bv?'on':i<bv?'foi':''}"></i>`).join('')}</div><div class="passo" data-k="p${bv}"><h2>${P[2]}</h2>${P[3]}</div><div class="acoes">${bt('bvolta','Voltar','b',bv?'':'hidden')}${bt('bvai',bv===PASSOS-1?'Começar':'Continuar',bv===1&&!demo?'b':'p')}</div><button class="lk" data-a="bfim" ${bv<PASSOS-1?'':'style="visibility:hidden"'}>Pular e ajustar depois</button></div></div>`;
 if(e._h===h)return;const era=e.querySelector('.passo'),fala=e.querySelector('.balao')?.textContent,cara=e.querySelector('.bicho')?.dataset.k;
 if(!era){e._h=h;e.innerHTML=h;return olharJa()}
 e._h=h;const m=monta(h),nv=m.querySelector('.passo'),ir=era.dataset.k!==nv.dataset.k?desliza(era,nv,bdir):null;morfa(e,m);ir?.();
 const b=e.querySelector('.balao');if(b.textContent!==fala&&!calmo)b.animate([{transform:'scale(.6) translateY(14px)',opacity:0},{transform:'none',opacity:1}],{duration:380,easing:'cubic-bezier(.3,1.7,.5,1)'});
 if(e.querySelector('.bicho').dataset.k!==cara){M.sq[1]-=6;M.hat[1]+=130;pinta();acorda()}}
function comemora(t){festa=Date.now()+5000;toque++;fecha();if(aba!=='hoje'){aba='hoje';}scrollTo({top:0,behavior:calmo?'auto':'smooth'});draw();pula();setTimeout(confete,120);say(t);setTimeout(()=>{recem='';draw()},5100)}
const atual=()=>({nome:undefined,metaProteina:cfg.metaProteina||155,vezes:cfg.vezes||0,treinos:{...TR,...cfg.treinos},horarios:{ferias:conf(cfg,'ferias'),faculdade:conf(cfg,'faculdade')},aulasDe:cfg.aulasDe||'',aulasAte:cfg.aulasAte||'',refeicoes:cfg.refeicoes||REF});
const pedido=()=>`Me ajude a montar meu plano de rotina, comida e treino. Antes de responder, me pergunte, em uma mensagem só: objetivo, peso e altura, horários de trabalho e estudo, se vou ter aulas à noite e em que datas, dias em que posso treinar, o que gosto e não gosto de comer, alergias ou problemas de saúde e lesões. Seja realista: comida simples e barata, pelo menos 7 horas de sono, sem dieta radical. Se eu contar algum problema de saúde, sugira falar com um profissional.

Depois das minhas respostas, devolva só um bloco JSON, exatamente neste formato. Dias da semana: 0 é domingo e 6 é sábado. Horas como "07:30" e datas como "2027-02-22". Em "quando", use "sempre", "treino", "aula" ou "sem aula". "ferias" é a rotina sem aulas e "vezes" é quantos treinos por semana quando os dias variam; use 0 se os dias são sempre os mesmos, e aí valem os "dias". "faculdade" é a rotina com aulas à noite, que vale entre "aulasDe" e "aulasAte". Meu plano de hoje, para usar de modelo:

`+JSON.stringify(atual(),null,1);
const A={
 aba:t=>{const v=t.dataset.v;if(v==='anotar')return abre('anotar');if(v===aba)return;const O=['hoje','semana','voce'],d=O.indexOf(v)>O.indexOf(aba)?1:-1;aba=v;sem=0;draw(d);scrollTo(0,0)},abre:t=>abre(t.dataset.t,t.dataset.s),fecha,
 cutuca:()=>{const n=Date.now();cutu=[...cutu.filter(x=>n-x<2500),n];if(cutu.length>=6){cutu=[];tontoAte=n+3000;sustoAte=0;setTimeout(draw,3100)}else if(n>tontoAte){sustoAte=n+800;setTimeout(draw,850)}toque++;draw();aperta();pula(.55)},
 pulinho:()=>{aperta();pula(.7)},
 demo:()=>{demo=demo?0:1;draw();if(demo){pula();setTimeout(confete,100);const b=$('boas').querySelector('.it');b.classList.add('recem')}},tour:()=>{demo=0;bv=0;bdir=1;draw();scrollTo(0,0)},
 bvai:()=>{if(bv===0&&V('b-nome')!==(cfg.nome||''))setc({nome:V('b-nome').slice(0,24)});if(bv===PASSOS-1)return A.bfim();bdir=1;bv++;draw()},bvolta:()=>{bdir=-1;bv--;draw()},
 bfim:()=>{bv=null;aba='hoje';cfg.boas?draw(true):setc({boas:1});scrollTo(0,0);comemora(cfg.nome?'Prazer, '+cfg.nome+'!':'Vamos nessa!')},
 esp:t=>{const n=V('f-nota'),d=lerTempo();espT=t.dataset.v;abre('esporte');$('f-nota').value=n;const[h,m]=mm(d);$('f-h').value=h;$('f-m').value=m;previa()},
 chip:t=>{const[h,m]=mm(+t.dataset.v);$('f-h').value=h;$('f-m').value=m;previa()},
 qd:t=>{for(const b of $('r-qd').children)b.setAttribute('aria-pressed',b===t)},
 modoT:t=>{setc({vezes:t.dataset.v==='1'?conf(cfg,modoDe(cfg,K)).dias.length||3:0});if(folha)abre(folha.t,folha.s,folha.v)},
 vez:t=>{setc({vezes:Math.max(1,Math.min(7,cfg.vezes+ +t.dataset.v))});if(folha)abre(folha.t,folha.s,folha.v)},
 vaiT:t=>{const v=t.dataset.v==='1';put(K,{vai:v});say(v?'Fechado! Coloquei o treino no seu dia.':'Tudo bem. Descansar também conta.');if(v)pula()},
 iaP:t=>{ia=+t.dataset.v;[...$('folha').querySelectorAll('.passos li')].forEach((l,i)=>l.classList.toggle('ab',i+1===ia))},
 chapeu:t=>{cfg={...cfg,chapeu:t.dataset.v};vestir(cfg.chapeu);setc({chapeu:t.dataset.v});if(folha)abre('chapeus');pula(.8)},
 diat:t=>{const{m}=t.dataset,i=+t.dataset.v,s=conf(cfg,m).dias,z=s.includes(i)?s.filter(x=>x!==i):[...s,i];setc({horarios:{[m]:{dias:z}}});if(folha?.t==='treinos')for(const b of $('folha').querySelectorAll('[data-a=diat]'))b.setAttribute('aria-pressed',z.includes(+b.dataset.v))},
 salvatreinos:()=>{const o={};for(const l of'ABC')o[l]=V('t-'+l)||TR[l];setc({treinos:o});fecha();say('Treinos salvos.')},
 salvaref:t=>{const s=t.dataset.s,nome=V('r-nome').slice(0,40),hora=V('r-hora'),l=(cfg.refeicoes||REF).filter(x=>slug(x.nome)!==s);if(!nome||!hora)return say('Coloque o nome e a hora.');if(l.some(x=>slug(x.nome)===slug(nome)))return say('Já existe uma refeição com esse nome.');if(l.length>9)return say('O limite é de 10 refeições.');setc({refeicoes:[...l,{hora,nome,itens:V('r-itens').slice(0,300),quando:$('r-qd').querySelector('[aria-pressed=true]').dataset.v}].sort((a,b)=>a.hora<b.hora?-1:1)});depoisRef('Refeição salva.')},
 tiraref:t=>{const l=(cfg.refeicoes||REF).filter(x=>slug(x.nome)!==t.dataset.s);if(!l.length)return say('Deixe pelo menos uma refeição.');setc({refeicoes:l});depoisRef('Refeição apagada.')},
 comi:t=>{recem=t.dataset.s;put(K,{ref:{[t.dataset.s]:{ok:true,txt:''}}});comemora('Marcado. Boa!')},
 comitxt:t=>{const x=V('f-txt').slice(0,400);if(!x)return say('Escreva o que comeu.');recem=t.dataset.s;put(K,{ref:{[t.dataset.s]:{ok:true,txt:x}}});comemora('Anotado.')},
 descomi:t=>{put(K,{ref:{[t.dataset.s]:{ok:false,txt:''}}});fecha()},
 treinei:()=>{recem='treino';put(K,{treino:{letra:treino(days,cfg,K).letra,st:'feito',tipo:''}});comemora('Treino feito!')},minimo:()=>abre('minimo'),
 min:t=>{recem='treino';put(K,{treino:{letra:treino(days,cfg,K).letra,st:'minimo',tipo:t.dataset.v}});comemora('Mínimo feito. Conta sim!')},
 naotreino:()=>{put(K,{treino:{letra:treino(days,cfg,K).letra,st:'nao',tipo:''}});fecha();say('Descansa. O treino passou para '+quando(K,treino(days,cfg,K).prox)+'.')},
 destreino:()=>{put(K,{treino:{st:'',tipo:'',letra:'',min:'',nota:''}});fecha()},salvatreino:()=>{put(K,{treino:{min:lerTempo()||'',nota:V('f-nota').slice(0,600)}});fecha();say('Salvo.')},
 dormir:()=>{put(add(K,1),{dormiu:agoraHM()});fecha();say('Boa noite. Larga o celular.')},acordei:()=>{recem='acordar';put(K,{acordou:agoraHM()});comemora('Bom dia!')},
 salvasono:()=>{put(K,{dormiu:V('f-dormiu'),acordou:V('f-acordou')});fecha();say('Salvo.')},
 salvaesp:()=>{const e=lerEsp();if(e.erro)return say(e.erro);if(espT==='Outro'&&!V('f-qual'))return say('Escreva qual foi a atividade.');if(!e.dist&&!e.min&&!e.nota)return say('Preencha a distância ou o tempo.');const L=meusEsp();if(espT==='Outro'&&!L.some(x=>slug(x)===slug(e.tipo))&&!ESP.some(x=>slug(x[0])===slug(e.tipo))){setc({esportes:[...L,e.tipo].slice(-6)});espT=e.tipo}put(K,{ativ:{['a'+Date.now()]:e}});comemora(e.tipo+' na conta!')},
 ideia:t=>{$('f-qual').value=t.dataset.v;for(const b of t.parentNode.children)b.setAttribute('aria-pressed',b===t);previa()},tiraMeu:()=>{setc({esportes:meusEsp().filter(x=>x!==espT)});espT='Pedal';abre('esporte')},
 foto:()=>$('p-foto').click(),semfoto:()=>{setc({foto:''});abre('nome')},
 tiraesp:t=>{put(K,{ativ:{[t.dataset.s]:null}});abre('esporte')},salvarel:()=>{put(K,{passos:V('f-passos').replace(/\D/g,''),kcal:V('f-kcal').replace(/\D/g,'')});fecha();say('Salvo.')},
 salvanome:()=>{setc({nome:V('f-nome').slice(0,24)});fecha();if(cfg.nome)say('Prazer, '+cfg.nome+'!')},
 luz:()=>{const v=escuro()?'claro':'escuro',f=()=>{try{localStorage.setItem('tema',v)}catch{}tema(v);draw()};document.startViewTransition&&!calmo?document.startViewTransition(f):f()},
 aula:t=>{const v=t.dataset.v==='1';setc(v?{modo:'faculdade'}:{modo:'ferias',aulasDe:'',aulasAte:''});abre('rotina',null,v)},
 dia:t=>{const{k,m}=t.dataset,i=+t.dataset.v,s=conf(cfg,m)[k],z=s.includes(i)?s.filter(x=>x!==i):[...s,i];if(!z.length)return say('Deixe pelo menos um dia.');setc({horarios:{[m]:{[k]:z}}});abre('rotina')},
 antes:()=>{sem=Math.min(sem+1,50);draw(-1)},depois:()=>{sem=Math.max(0,sem-1);draw(1)},
 copia:async t=>{const p=pedido();try{await navigator.clipboard.writeText(p);t.querySelector('span').textContent='Copiado! Agora cole na IA';say('Pedido copiado.');setTimeout(()=>{if(folha?.t==='ia'&&ia===1)A.iaP({dataset:{v:'2'}})},900)}catch{$('f-ped').value=p;$('f-ped').hidden=false;$('f-ped').select()}},
 confere:()=>{const r=ler(V('f-ia'));novo=r.plano||null;if(r.erro)return $('f-pv').innerHTML='<div class="nota">'+esc(r.erro)+'</div>';const p=novo,l=[];
  if(p.metaProteina)l.push('Proteína: '+p.metaProteina+' g por dia');for(const m in p.horarios||{}){const h={...conf(cfg,m),...p.horarios[m]};l.push((m==='ferias'?'Sem aulas':'Com aulas')+': acorda '+h.acordar+', dorme '+h.dormir+', treina '+h.dias.map(x=>DS[x]).join(', '))}
  if(p.vezes)l.push(p.vezes+' treinos por semana, em dias que variam');if(p.aulasDe)l.push('Aulas a partir de '+p.aulasDe.split('-').reverse().join('/'));for(const k in p.treinos||{})l.push('Treino '+k+': '+p.treinos[k]);for(const x of p.refeicoes||[])l.push(x.hora+' '+x.nome+': '+x.itens);
  $('f-pv').innerHTML='<div class="nota"><b>Vai ficar assim</b><ul class="lim">'+l.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div>'+bt('usa','Usar este plano','p','style="width:100%"')},
 usa:()=>{if(!novo)return;setc({...novo,anterior:JSON.stringify(atual())});comemora('Plano novo no ar!')},voltaplano:()=>{setc({...JSON.parse(cfg.anterior),anterior:''});fecha();say('Voltou o plano anterior.')},
 avliga,avdesliga:async()=>{await desliga();await estadoAvisos();abre('avisos')},avdepois:()=>{LS.set('md-depois',1);fecha()},
 avteste:async()=>{say('Enviando…',1);const{data,error}=await fn('teste');say(error||!data?.enviados?'O teste não saiu. Desligue, ligue de novo e tente outra vez.':'Teste enviado. Chega em segundos.')},sair};
const depoisRef=t=>{bv!=null?fecha():abre('refeicoes');say(t)};
const lerEsp=()=>{const D=V('f-dist'),dist=num(D),min=lerTempo();return{tipo:espT==='Outro'?V('f-qual').slice(0,30)||'Atividade':espT,dist,min:min||null,un:espT==='Natação'?'m':'km',nota:V('f-nota').slice(0,200),erro:D&&!/^\d+([.,]\d+)?$/.test(D)?'Na distância, use só números, como 12,5.':min>1440?'Esse tempo passou de um dia. Confira.':undefined}};
function previa(){const p=$('f-prev');if(!p)return;const e=lerEsp();p.textContent=e.erro||(e.dist||e.min?'Vai ficar: '+e.tipo+', '+atxt({...e,nota:''})+'.':'');p.classList.toggle('on',!e.erro&&!!(e.dist||e.min))}
document.addEventListener('input',e=>{const t=e.target;if('mil'in t.dataset)t.value=milhar(t.value);if(t.id==='f-h'||t.id==='f-m')t.value=t.value.replace(/\D/g,'').slice(0,3);if(t.closest?.('#folha'))previa();if(t.id==='le'){ultMov=Date.now();alvo(Math.min(.8,t.value.length/14-.8),.8);acorda()}});
document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(t&&A[t.dataset.a])A[t.dataset.a](t)});
// a foto é cortada em quadrado e reduzida no aparelho antes de salvar
async function novaFoto(f){try{const im=await createImageBitmap(f),l=Math.min(im.width,im.height),c=document.createElement('canvas');c.width=c.height=200;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,200,200);x.drawImage(im,(im.width-l)/2,(im.height-l)/2,l,l,0,0,200,200);let q=.85,d;do{d=c.toDataURL('image/jpeg',q);q-=.15}while(d.length>30000&&q>.2);setc({foto:d});abre('nome');say('Que gato!')}catch{say('Não consegui abrir essa foto. Tente outra.')}}
document.addEventListener('change',e=>{const t=e.target,d=t.dataset;if(t.id==='p-foto'){if(t.files[0])novaFoto(t.files[0]);return}if(d.av)setc({avisos:{[d.av]:t.checked}});else if(d.h&&t.value)setc({horarios:{[d.m]:{[d.h]:t.value}}});else if(d.d){if(d.d==='aulasAte'&&t.value&&cfg.aulasDe&&t.value<cfg.aulasDe)return say('O fim precisa ser depois do começo.');setc({[d.d]:t.value,modo:'faculdade'});abre('rotina')}});
/* O corpo do Bolota: molas de verdade. Olhos, corpo e chapéu têm pesos diferentes, por isso um puxa o outro. */
const M={ox:[0,0,0],oy:[0,0,0],inc:[0,0,0],tx:[0,0,0],hat:[0,0,0],sq:[0,0,0],ty:[0,0,0]}; // [posição, velocidade, alvo]
const RIG={ox:[420,30],oy:[420,30],inc:[170,15],tx:[170,17],hat:[110,8.5],sq:[330,12]};
const vivos=()=>document.querySelectorAll('.toque .bicho,#lbicho .bicho,.fbicho .bicho');let ultMov=0,rodando=0,mouse=null,tAnt=0;
function passoFisico(t){const dt=Math.min(.032,(t-tAnt)/1000||.016);tAnt=t;let mexe=0;
 if(mouse){let perto=null;for(const b of vivos()){const r=b.getBoundingClientRect();if(r.width)perto=r}if(perto){const x=mouse[0]-perto.left-perto.width/2,y=mouse[1]-perto.top-perto.height*.55,h=Math.hypot(x,y)||1,k=Math.min(1,h/(perto.width*.7));alvo(x/h*k,y/h*k)}mouse=null}
 M.hat[2]=-M.inc[1]*.05;
 for(let n=0;n<2;n++){const d=dt/2;for(const k in RIG){const m=M[k],[f,a]=RIG[k];m[1]+=(f*(m[2]-m[0])-a*m[1])*d;m[0]+=m[1]*d;mexe+=Math.abs(m[1])+Math.abs(m[2]-m[0])*4}
  const y=M.ty;if(y[0]<0||y[1]){y[1]+=2300*d;y[0]+=y[1]*d;if(y[0]>=0){const v=y[1];y[0]=0;y[1]=v>330?-v*.32:0;M.sq[1]-=v*.0085;M.hat[1]+=v*.16}mexe+=1}}
 pinta();rodando=mexe>.05?requestAnimationFrame(passoFisico):0}
function pinta(){const sq=Math.max(-.32,Math.min(.3,M.sq[0]));for(const b of vivos()){const c=b.querySelector('.inclina'),h=b.querySelector('.hat');
 c.style.transform=`translate(${M.tx[0].toFixed(2)}px,${(M.ty[0]).toFixed(2)}px) rotate(${M.inc[0].toFixed(2)}deg) scale(${(1-sq*.7).toFixed(3)},${(1+sq).toFixed(3)})`;
 h.style.transform=`translateY(${(Math.min(0,M.ty[0]*.16-Math.max(0,M.hat[0])*.25)).toFixed(2)}px) rotate(${(M.hat[0]).toFixed(2)}deg)`;for(const p of b.querySelectorAll('.pup'))p.style.transform=`translate(${M.ox[0].toFixed(2)}px,${M.oy[0].toFixed(2)}px)`}}
const acorda=()=>{if(!rodando&&!calmo){tAnt=performance.now();rodando=requestAnimationFrame(passoFisico)}};
function alvo(x,y){M.ox[2]=x*12;M.oy[2]=y*11;M.inc[2]=x*7;M.tx[2]=x*7}
const olharJa=()=>{pinta();acorda()};
const pula=(f=1)=>{M.ty[1]=-620*f;M.sq[1]+=4.2*f;M.hat[1]-=120*f;acorda()},aperta=()=>{M.sq[1]-=6.500;M.hat[1]+=(Math.random()<.5?-1:1)*170;acorda()};
const segue=e=>{ultMov=Date.now();mouse=[e.clientX,e.clientY];acorda()};
document.addEventListener('pointermove',segue,{passive:true});document.addEventListener('pointerdown',segue,{passive:true});
document.addEventListener('pointerleave',()=>{alvo(0,0);acorda()});
// parado, ele olha em volta, se ajeita e às vezes dá um pulinho
(function vida(){setTimeout(()=>{if(!calmo&&!document.hidden&&Date.now()-ultMov>2200&&!document.activeElement?.matches('#login input')){const c=Math.random();if(c<.3)alvo(0,0);else if(c<.9)alvo(Math.random()*1.8-.9,Math.random()*1.2-.5);else pula(.4);acorda()}vida()},900+Math.random()*1900)})();

/* Avisos */
const instalado=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const fn=acao=>sb.functions.invoke('avisos',{body:{acao}});
async function estadoAvisos(){try{const on='Notification'in window&&'PushManager'in window,s=on&&await(await navigator.serviceWorker.ready).pushManager.getSubscription();avisoOn=!!s&&Notification.permission==='granted'}catch{avisoOn=false}draw()}
async function avliga(){try{if(await Notification.requestPermission()!=='granted')return abre('avisos');say('Ligando…',1);
 const{data,error}=await fn('chave');if(error)throw error;const b=atob(data.chave.replace(/-/g,'+').replace(/_/g,'/')),k=Uint8Array.from(b,c=>c.charCodeAt());
 const s=await(await navigator.serviceWorker.ready).pushManager.subscribe({userVisibleOnly:true,applicationServerKey:k});
 const r=await sb.rpc('ligar_aparelho',{p_endpoint:s.endpoint,p_dados:s.toJSON()});if(r.error){await s.unsubscribe();throw r.error}await estadoAvisos();say('Avisos ligados.');abre('avisos')}catch{say('Não consegui ligar. Confira a internet e tente de novo.')}}
async function desliga(){const s=await(await navigator.serviceWorker?.getRegistration())?.pushManager?.getSubscription();if(s){await sb.from('aparelhos').delete().eq('endpoint',s.endpoint);await s.unsubscribe()}}

/* Conta */
async function carrega(){const dono=uid;if(fila.length){await envia();if(fila.length)return}
 const{data,error}=await sb.from('registros').select('id,dados').order('id',{ascending:false}).limit(400);if(uid!==dono||fila.length)return;
 if(error){if(!ready)say('Não abri seus registros. Confira a internet.');return}
 const o=Object.fromEntries(data.map(x=>[x.id,x.dados])),c=o.config||{};const nova=!o.config&&!Object.keys(o).length;delete o.config;cfg=c;days=o;ready=true;guardaLocal();
 const fz=Intl.DateTimeFormat().resolvedOptions().timeZone;if(cfg.v!==2)setc(nova?{...COMECO,fuso:fz}:{...migra(cfg),fuso:fz});else if(cfg.fuso!==fz)setc({fuso:fz});draw()}
function mostra(on){$('login').hidden=on;$('app').hidden=!on;$('boas').hidden=true;if(on){$('lbicho').innerHTML='';$('lbicho')._k=null}}
function entra(s){const id=s?.user?.id||null;mostra(!!id);if(id===uid)return;uid=id;mail=s?.user?.email||'';ready=false;days={};cfg={modo:'ferias'};fila=[];indo=false;aba='hoje';bv=null;ultH='';if($('folha').open)$('folha').close();$('tela')._h=$('boas')._h=null;
 if(!id)return telaLogin();const l=LS.get('md-'+id);if(l){days=l.days;cfg=l.cfg;fila=l.fila;ready=true}scrollTo(0,0);draw(true);setTimeout(()=>{carrega();estadoAvisos()},0)}
async function sair(){if(fila.length){await envia();if(fila.length)return say('Ainda há anotações para enviar. Conecte à internet antes de sair.')}const id=uid;try{await desliga()}catch{}await sb.auth.signOut({scope:'local'});LS.del('md-'+id)}
const lm=t=>$('lm').textContent=t;let modoL='entrar';
const erros=e=>e.code==='invalid_credentials'?'E-mail ou senha não conferem.':e.code==='email_not_confirmed'?'Confirme pelo link que chegou no seu e-mail.':e.code==='weak_password'?'Senha fraca. Use 8 letras ou mais, com números.':e.status===429||/rate_limit/.test(e.code||'')?'Muitas tentativas. Espere um pouco.':/email_address/.test(e.code||'')?'Ainda não consigo mandar e-mail para esse endereço.':'Não deu certo. Confira a internet e tente de novo.';
function rostoL(){const s=document.activeElement===$('lp')&&$('lp').type==='password';const h=s?'tampado':modoL==='criar'?'feliz':'acordado';if($('lbicho')._k!==h){$('lbicho')._k=h;$('lbicho').innerHTML=bicho(h);M.sq[1]-=4;pinta();acorda()}}
function telaLogin(){const n=modoL==='nova',c=modoL==='criar';$('lt').textContent=n?'Senha nova':c?'Criar conta':'Entrar';$('ls').textContent=n?'Escolha uma senha com 8 letras ou mais.':c?'É de graça. Só e-mail e senha.':'Eu estava te esperando.';$('lew').hidden=n;$('le').required=!n;$('lb').textContent=n?'Trocar senha':c?'Criar conta':'Entrar';$('lc').textContent=c?'Já tenho conta':'Criar uma conta';$('lc').hidden=n;$('lr').hidden=n||c;$('lp').autocomplete=n||c?'new-password':'current-password';lm('');rostoL()}
$('lc').onclick=()=>{modoL=modoL==='criar'?'entrar':'criar';telaLogin()};$('lp').onfocus=$('lp').onblur=()=>setTimeout(rostoL,0);
$('lv').onclick=()=>{const s=$('lp').type==='password';$('lp').type=s?'text':'password';$('lv').textContent=s?'Esconder':'Mostrar';rostoL()};
$('lf').onsubmit=async e=>{e.preventDefault();const email=$('le').value.trim(),password=$('lp').value;if(modoL!=='entrar'&&password.length<8)return lm('Use pelo menos 8 letras ou números na senha.');lm('Um instante…');
 if(modoL==='nova'){const{error}=await sb.auth.updateUser({password});if(error)return lm(erros(error));modoL='entrar';$('lp').value='';const{data}=await sb.auth.getSession();telaLogin();return entra(data.session)}
 const{data,error}=modoL==='criar'?await sb.auth.signUp({email,password,options:{emailRedirectTo:location.origin}}):await sb.auth.signInWithPassword({email,password});
 if(error)return lm(erros(error));$('lp').value='';if(!data.session){modoL='entrar';telaLogin();lm('Mandei um link para '+email+'. Toque nele e depois entre aqui.')}else lm('')};
$('lr').onclick=async()=>{const email=$('le').value.trim();if(!email)return lm('Escreva seu e-mail primeiro.');const{error}=await sb.auth.resetPasswordForEmail(email,{redirectTo:location.origin});lm(error?erros(error):'Se esse e-mail tem conta, o link para trocar a senha está chegando.')};
sb.auth.onAuthStateChange((ev,s)=>{if(ev==='PASSWORD_RECOVERY'){modoL='nova';telaLogin();return mostra(false)}if(modoL!=='nova')entra(s);if(!s&&$('login').hidden){mostra(false)}if(!s)telaLogin()});
navigator.serviceWorker?.register('/sw.js');setInterval(()=>draw(),20000);setInterval(()=>uid&&!document.hidden&&carrega(),60000);
addEventListener('online',()=>uid&&carrega());document.addEventListener('visibilitychange',()=>{if(!document.hidden&&uid){draw();carrega()}});

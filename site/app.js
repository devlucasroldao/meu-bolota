import{DS,DL,TR,DEF,REF,slug,pad,key,add,dow,min,dur,cama,todayKey,conf,sono,base,treino,agenda,num,ativs,atxt,somas,ler,minutos,amanha,modoDe,proximo,humor,rosto,br}from'./logica.js';
import{URL_BANCO,CHAVE}from'./config.js';
import{bicho,icone,frase}from'./bicho.js';
const sb=supabase.createClient(URL_BANCO,CHAVE);
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,x=>'&#'+x.charCodeAt()+';');
let days={},cfg={modo:'ferias'},uid=null,mail='',ready=false,K='',aba='hoje',sem=0,toque=0,festa=0,novo=null,fila=[],indo=false,folha=null,avisoOn=null;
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
function troca(e,h,anima){if(e._h===h)return;e._h=h;const f=document.activeElement?.dataset?.f;e.innerHTML=h;if(f&&!folha)e.querySelector(`[data-f="${f}"]`)?.focus();if(anima)e.firstElementChild?.classList.add('entra')}

/* Hoje */
function linhas(){const d=days[K]||{},T=treino(days,cfg,K),n=new Date(),m=minutos(n),P=proximo(days,cfg,n);let ok=0,tot=0;
 const l=agenda(cfg,K,T.dia||T.hoje?.st==='feito').map(([h,nome,it,s])=>{const tp=s?'comida':nome==='Treino'?'treino':nome==='Dormir'?'sono':'acordar';
  const r=d.ref?.[s],pulou=tp==='treino'&&T.hoje?.st==='nao',f=s?!!r?.ok:tp==='treino'?!!T.hoje&&!pulou:tp==='sono'?!!days[add(K,1)]?.dormiu:!!d.acordou;if(!pulou)tot++;if(f)ok++;
  const ja=!f&&!pulou&&(s?P.slug===s:P.tipo===({sono:'cama'}[tp]||tp)&&!P.slug)&&P.falta<=30;
  const det=s?(r?.txt||it):tp==='treino'?(T.hoje?({feito:'Feito',minimo:'Mínimo feito',nao:'Ficou para '+quando(K,T.prox)}[T.hoje.st]):'Treino '+T.letra+': '+nomeTreino(T.letra)):tp==='sono'?(f?'Foi para a cama às '+days[add(K,1)].dormiu:'Meta de sono'):(f?'Acordou às '+d.acordou:it);
  return`<button class="it ${f?'feito':''} ${ja?'ja':''}" data-a="abre" data-t="${tp==='acordar'?'sono':tp}" data-s="${s||''}" data-f="l-${s||tp}"><span class="q">${icone(f?'ok':pulou?'seta':tp)}</span><span><b>${esc(nome)}</b><small>${esc(det)}</small></span><time>${ja?`<span class="selo">${P.falta>0?'a seguir':'agora'}</span>`:''}${h}</time></button>`}).join('');
 return{l,ok,tot}}
const chave=()=>{const p=proximo(days,cfg,new Date());return p.tipo+(p.slug||'')};
function hoje(){const n=new Date(),P=proximo(days,cfg,n),h=Date.now()<festa?'feliz':humor(days,cfg,n),T=treino(days,cfg,K),H=n.getHours();
 const oi=(H>=5&&H<12?'Bom dia':H>=12&&H<18?'Boa tarde':'Boa noite')+(cfg.nome?', '+esc(cfg.nome):'');
 const L=linhas();let t,s,a,at=amanha(days,cfg,K,T);if(H<4)at=at.replace('Amanhã','Hoje');
 if(P.tipo==='dormindo'){t='Ainda é cedo';s='Você acorda às '+P.hora+'.';a=bt('acordei','Já acordei','p')}
 else if(P.tipo==='cama'){t=P.falta>60?(L.ok>=L.tot-1?'Tudo feito':'Livre até '+P.hora):P.falta>0?'Cama em '+dur(P.falta):P.falta>-90?'Hora de dormir':'Vai dormir, vai';s=P.falta>60?'Cama às '+P.hora+'. '+at:at;a=bt('dormir','Vou dormir agora','p')}
 else{t=esc(P.nome)+(P.falta>0?' em '+dur(P.falta):' agora');
  if(P.tipo==='comida'){s=esc(P.itens);a=bt('comi','Comi isso','p',`data-s="${P.slug}"`)+bt('abre','Outra coisa','b',`data-t="comida" data-s="${P.slug}"`)}
  else if(P.tipo==='treino'){s=T.pouco?'Você dormiu menos de 5 horas. Vale uma caminhada de 20 min no lugar.':'Treino '+T.letra+': '+esc(nomeTreino(T.letra))+'.';a=bt('treinei','Treinei','p')+bt('minimo','Não deu')}
  else{s=esc(P.itens);a=bt('acordei','Acordei','p')}}
 return`<div class="hoje"><section class="esq"><p class="data"><span>${esc(n.toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'}))}</span></p>
<div class="palco"><p class="oi">${oi}</p><p class="balao">${frase(h,toque+H)}</p><button class="toque" data-a="cutuca" data-f="bicho" aria-label="Cutucar o mascote">${bicho(h)}</button><h1 class="agora" aria-live="polite">${t}</h1><p class="det">${s}</p><div class="acoes">${a}</div></div></section>
<section>${cfg.nome?'':`<div class="aviso">${icone('voce')}<p>Como posso te chamar?</p>${bt('abre','Dizer','p','data-t="nome"')}</div>`}${avisoOn===false&&cfg.nome&&!LS.get('md-depois')?`<div class="aviso">${icone('aviso')}<p>Quer que eu te chame na hora certa?</p>${bt('abre','Ligar','p','data-t="avisos"')}</div>`:''}
<div class="cab"><h3>Seu dia</h3><b>${L.ok} de ${L.tot}</b></div><div class="lista">${L.l}</div><div class="so-pc"><div class="cab" style="margin-top:28px"><h3>Sua semana</h3></div>${caras(K)}</div></section></div>`}

/* Semana */
function caras(k0){const wk=treino(days,cfg,k0).wk;return`<div class="caras">${wk.map(k=>{const r=k>K?null:rosto(days[k]);return`<div class="${k===K?'h':''}"><span>${DS[dow(k)]}</span>${r?bicho(r):'<div class="vz"></div>'}</div>`}).join('')}</div>`}
function semana(){const k0=add(K,-7*sem),T=treino(days,cfg,k0),z=T.wk.map(k=>sono(days[k])),zz=z.filter(x=>x!=null),S=somas(days,T.wk);
 const f=k=>D(k).toLocaleDateString('pt-BR',{day:'numeric',month:'short'}).replace('.','');function D(k){const[a,b,c]=k.split('-');return new Date(+a,b-1,+c,12)}
 const ps=T.wk.map(k=>num(days[k]?.passos)).filter(Boolean);
 return`<div><div class="topo"><div><h2>${sem?'Semana':'Sua semana'}</h2><p class="fr">${f(T.wk[0])} a ${f(T.wk[6])}</p></div><div class="setas"><button data-a="antes" aria-label="Semana anterior">${icone('volta')}</button><button data-a="depois" aria-label="Próxima semana" ${sem?'':'disabled'}>${icone('seta')}</button></div></div>
<div class="sem"><section class="cx larga">${caras(k0)}</section>
<section class="cx cheia"><h3>Treinos</h3><p class="num">${T.feitos}<small> de ${T.meta}</small></p><div class="bol" aria-hidden="true">${Array.from({length:Math.max(T.meta,T.feitos)},(_,i)=>`<i class="${i<T.feitos?'on':''}"></i>`).join('')}</div><p style="margin-top:12px;font-weight:600">${T.feitos>=T.meta?'Meta batida. Olha só você.':sem?'Semana encerrada.':'Próximo: treino '+(T.hoje?T.proxLetra:T.letra)+', '+(T.dia&&!T.hoje?'hoje':quando(K,T.prox))+'.'}</p></section>
<section class="cx"><h3>Sono</h3><p class="num">${zz.length?dur(Math.round(zz.reduce((a,b)=>a+b)/zz.length)):'–'}<small>${zz.length?' por noite':''}</small></p><div class="noites">${T.wk.map((k,i)=>`<div><div class="bar"><i style="height:${z[i]?Math.min(100,z[i]/5.4):0}%"></i></div>${z[i]==null?'–':dur(z[i])}</div>`).join('')}</div></section>
<section class="cx"><h3>Esportes</h3>${S.length?`<ul class="lim">${S.map(x=>`<li>${icone('esporte')}<b>${esc(x)}</b></li>`).join('')}</ul>`:'<p class="fr" style="margin:8px 0">Nada anotado nesta semana.</p>'}${sem?'':bt('abre','Anotar esporte','b','data-t="esporte"')}</section>
<section class="cx"><h3>Passos</h3><p class="num">${ps.length?br(Math.round(ps.reduce((a,b)=>a+b)/ps.length)):'–'}<small>${ps.length?' por dia':''}</small></p>${sem?'':bt('abre','Anotar do relógio','b','data-t="relogio" style="margin-top:14px"')}</section></div></div>`}

/* Você */
const linhaOp=(t,ic,b,s)=>`<button class="op" data-a="abre" data-t="${t}" data-f="o-${t}"><span class="q">${icone(ic)}</span><span><b>${b}</b><small>${s}</small></span>${icone('seta')}</button>`;
const temaAtual=()=>{try{return localStorage.getItem('tema')||'sistema'}catch{return'sistema'}};
function voce(){const b=base(cfg,K),f=b.f;return`<div class="vocep"><div class="topo"><h2>${cfg.nome?esc(cfg.nome):'Você'}</h2><div style="width:76px">${bicho('feliz')}</div></div>
${linhaOp('rotina','acordar','Minha rotina',(b.m==='faculdade'?'Com aulas':'Sem aulas')+', cama às '+f.dormir)}${linhaOp('ia','ia','Montar plano com IA','Comida, treino e horários do seu jeito')}${linhaOp('avisos','aviso','Avisos',avisoOn?'Ligados neste aparelho':'Desligados neste aparelho')}${linhaOp('tema','tema','Aparência',{sistema:'Igual ao aparelho',claro:'Clara',escuro:'Escura'}[temaAtual()])}${linhaOp('nome','voce','Nome e conta',esc(mail))}</div>`}

/* Folhas */
const cab=t=>`<div class="fc"><h2 id="ft">${t}</h2><button data-a="fecha" aria-label="Fechar">${icone('fecha')}</button></div>`;
const campo=(id,l,v='',x='')=>`<div><label for="${id}">${l}</label><input id="${id}" value="${esc(v)}" ${x}></div>`;
const FO={
 anotar:()=>cab('Anotar')+`<div class="fb"><div class="gr">${[['comida','comida','Comida'],['treino','treino','Treino'],['sono','sono','Sono'],['esporte','esporte','Esporte'],['relogio','relogio','Do relógio']].map(([t,i,n])=>`<button data-a="abre" data-t="${t}">${icone(i)}${n}</button>`).join('')}</div></div>`,
 comida:s=>{const d=days[K]||{},l=agenda(cfg,K,treino(days,cfg,K).dia).filter(x=>x[3]);
  if(!s)return cab('Qual refeição?')+`<div class="fb"><div class="lista">${l.map(x=>`<button class="it ${d.ref?.[x[3]]?.ok?'feito':''}" data-a="abre" data-t="comida" data-s="${x[3]}"><span class="q">${icone(d.ref?.[x[3]]?.ok?'ok':'comida')}</span><span><b>${esc(x[1])}</b><small>${esc(d.ref?.[x[3]]?.txt||x[2])}</small></span><time>${x[0]}</time></button>`).join('')}</div></div>`;
  const x=l.find(x=>x[3]===s)||['', cru()[s]?.nome||'Refeição',cru()[s]?.itens||'',s],r=d.ref?.[s];
  return cab(esc(x[1]))+`<div class="fb"><div class="nota"><b>No plano, ${x[0]}</b><p>${esc(x[2])}</p></div>${bt('comi','Comi isso','p',`data-s="${s}"`)}<label for="f-txt">Comi outra coisa</label><textarea id="f-txt" rows="3" placeholder="O quê e quanto">${esc(r?.txt)}</textarea>${bt('comitxt','Salvar o que comi','b',`data-s="${s}"`)}${r?.ok?bt('descomi','Desmarcar','lk',`data-s="${s}"`):''}</div>`},
 treino:()=>{const T=treino(days,cfg,K),H=T.hoje;if(H)return cab(H.st==='feito'?'Treino '+H.letra+' feito':H.st==='minimo'?'Mínimo feito':'Hoje não deu')+`<div class="fb"><p>${H.st==='feito'?'Próximo: treino '+T.proxLetra+', ':'O treino '+T.letra+' passou para '}${quando(K,T.prox)}.</p>${H.st==='feito'?campo('f-min','Quantos minutos',H.min,'inputmode="numeric"')+`<label for="f-nota">O que treinei</label><textarea id="f-nota" rows="3" placeholder="Supino 40 kg, 4 x 10">${esc(H.nota)}</textarea>`+bt('salvatreino','Salvar','p'):''}${bt('destreino','Desmarcar','lk')}</div>`;
  return cab('Treino '+T.letra)+`<div class="fb"><div class="nota"><b>${esc(nomeTreino(T.letra))}</b><p>${T.dia?(T.repo?'Reposição do dia que faltou. Academia ou barra em casa.':'Sem academia? Vale a barra e o colchonete.'):'Hoje é descanso, mas se treinou, conta.'}</p></div>${bt('treinei','Treinei','p')}${bt('minimo','Não deu hoje')}</div>`},
 minimo:()=>{const T=treino(days,cfg,K);return cab('Escolha o mínimo')+`<div class="fb"><p>O treino ${T.letra} passa para outro dia. Nada de treinar em dobro.</p>${bt('min','10 min de bike leve','p','data-v="bike"')}${bt('min','Caminhada de 20 min','b','data-v="caminhada"')}${bt('min','Circuito de 8 min','b','data-v="circuito"')}<p class="fr" style="margin-top:8px">Circuito: 3 voltas de flexão, agachamento e prancha, 30 s cada.</p>${bt('naotreino','Só descansar','lk')}</div>`},
 sono:()=>{const d=days[K]||{},z=sono(d),b=base(cfg,K);return cab('Sono')+`<div class="fb"><p>${z==null?'Hoje, cama às '+b.dormir+'.':'Você dormiu '+dur(z)+'. Hoje, cama às '+b.dormir+'.'}</p>${bt('dormir','Vou dormir agora','p')}${bt('acordei','Acordei agora')}<h3 style="margin-top:24px">Noite passada</h3><div class="lado">${campo('f-dormiu','Dormi às',d.dormiu,'type="time"')}${campo('f-acordou','Acordei às',d.acordou,'type="time"')}</div>${bt('salvasono','Salvar')}</div>`},
 esporte:()=>{const l=ativs(days[K]);return cab('Esporte')+`<div class="fb">${l.length?`<ul class="lim">${l.map(([i,a])=>`<li>${icone('esporte')}<span style="flex:1"><b>${esc(a.tipo)}</b><br>${esc(atxt(a))}</span>${bt('tiraesp','Apagar','lk',`data-s="${esc(i)}" aria-label="Apagar ${esc(a.tipo)}"`)}</li>`).join('')}</ul>`:''}<label for="f-tipo">Atividade</label><select id="f-tipo">${['Pedal','Corrida','Caminhada','Natação','Futebol','Outro'].map(x=>`<option>${x}</option>`).join('')}</select><div class="lado">${campo('f-dist','<span id="f-un">Distância (km)</span>','','inputmode="decimal"')}${campo('f-min','Minutos','','inputmode="numeric"')}</div>${campo('f-nota','Detalhe, se quiser')}${bt('salvaesp','Anotar','p')}</div>`},
 relogio:()=>{const d=days[K]||{};return cab('Do relógio')+`<div class="fb"><p>Copie do seu relógio os números de hoje.</p><div class="lado">${campo('f-passos','Passos',d.passos,'inputmode="numeric"')}${campo('f-kcal','Calorias gastas',d.kcal,'inputmode="numeric"')}</div>${bt('salvarel','Salvar','p')}</div>`},
 nome:()=>cab('Nome e conta')+`<div class="fb">${campo('f-nome','Como posso te chamar?',cfg.nome,'autocomplete="nickname" maxlength="24"')}${bt('salvanome','Salvar','p')}<p class="fr" style="margin-top:26px">Conta: ${esc(mail)}</p>${bt('sair','Sair da conta')}</div>`,
 tema:()=>cab('Aparência')+`<div class="fb"><div class="esc">${[['sistema','Igual ao aparelho'],['claro','Clara'],['escuro','Escura']].map(([v,t])=>`<button data-a="tema" data-v="${v}" aria-pressed="${temaAtual()===v}">${t}</button>`).join('')}</div></div>`,
 avisos:()=>{const p={cama:true,treino:true,comida:true,...cfg.avisos},on='Notification'in window&&'PushManager'in window;return cab('Avisos')+`<div class="fb"><p>${avisoOn?'Ligados neste aparelho.':!on?(instalado()?'Este aparelho não aceita avisos.':'No iPhone, abra no Safari, toque em Compartilhar e em Adicionar à Tela de Início. Depois abra pelo ícone e ligue aqui.'):Notification.permission==='denied'?'Os avisos estão bloqueados. Libere nos ajustes do aparelho.':'Eu te chamo na hora de comer, treinar e dormir.'}</p>${avisoOn?bt('avteste','Mandar um teste')+bt('avdesliga','Desligar neste aparelho','lk'):on&&Notification.permission!=='denied'?bt('avliga','Ligar avisos','p')+bt('avdepois','Agora não','lk'):''}<h3 style="margin-top:22px">O que avisar</h3>${[['cama','Hora de dormir'],['treino','Treino'],['comida','Refeições']].map(([k,t])=>`<label class="sw">${t}<input type="checkbox" data-av="${k}" ${p[k]?'checked':''}></label>`).join('')}</div>`},
 rotina:()=>{const m=modoDe(cfg,K),fe=conf(cfg,'ferias'),aula=folha.v??(!!cfg.aulasDe||cfg.modo==='faculdade'),M=aula?'faculdade':'ferias',f=conf(cfg,M),g=(id,l,M_=M,f_=f)=>`<h3 style="margin-top:22px">${l}</h3><div class="dias" style="margin-top:10px">${[1,2,3,4,5,6,0].map(i=>`<button data-a="dia" data-k="${id}" data-m="${M_}" data-v="${i}" aria-pressed="${f_[id].includes(i)}">${DS[i]}</button>`).join('')}</div>`,h=(k,l,M_=M,f_=f)=>campo('h-'+M_+k,l,f_[k],`type="time" data-h="${k}" data-m="${M_}"`);
  return cab('Minha rotina')+`<div class="fb"><div class="esc"><button data-a="aula" data-v="0" aria-pressed="${!aula}">Sem aulas</button><button data-a="aula" data-v="1" aria-pressed="${aula}">Com aulas à noite</button></div>
${aula?`<div class="lado">${campo('d-aulasDe','Aulas começam',cfg.aulasDe,'type="date" data-d="aulasDe"')}${campo('d-aulasAte','Aulas terminam',cfg.aulasAte,'type="date" data-d="aulasAte"')}</div><p class="fr" style="margin-top:8px">Com as datas, eu troco a rotina sozinho. ${cfg.aulasDe?(m==='faculdade'?'Hoje vale a rotina com aulas.':'Hoje vale a rotina sem aulas.'):'Sem data, ela vale desde já.'}</p>${g('aulas','Dias de aula')}<div class="lado">${h('acordar','Acordar')}${h('dormir','Dormir')}${h('acordarAula','Acordar, dia seguinte')}${h('dormirAula','Dormir, dia de aula')}</div>`:`<div class="lado">${h('acordar','Acordar')}${h('dormir','Dormir')}</div>`}${g('dias','Dias de treino')}${aula&&cfg.aulasDe?`<h3 style="margin-top:30px">Fora do período de aulas</h3><div class="lado">${h('acordar','Acordar','ferias',fe)}${h('dormir','Dormir','ferias',fe)}</div>${g('dias','Dias de treino','ferias',fe)}`:''}</div>`},
 ia:()=>cab('Plano com IA')+`<div class="fb"><p>Copie o pedido, cole na IA que você usa e conte sua rotina. Depois traga a resposta para cá.</p>${bt('copia','Copiar pedido','p')}<textarea id="f-ped" readonly rows="5" hidden aria-label="Pedido para a IA"></textarea><label for="f-ia">Resposta da IA</label><textarea id="f-ia" rows="5" placeholder="Cole aqui"></textarea>${bt('confere','Conferir plano')}<div id="f-pv" aria-live="polite"></div>${cfg.anterior?bt('voltaplano','Voltar ao plano anterior','lk'):''}</div>`};
function abre(t,s,v){if(t!=='anotar'&&!ready&&t!=='tema')return say('Espere seus registros abrirem.');const era=folha;folha={t,s,v};const e=$('folha');e.innerHTML=FO[t](s);e.scrollTop=0;if(!e.open)e.showModal();if(!era)e.querySelector('#ft').tabIndex=-1,e.querySelector('#ft').focus()}
const fecha=()=>$('folha').open&&$('folha').close();
$('folha').addEventListener('close',()=>{folha=null;novo=null;draw()});
$('folha').addEventListener('click',e=>{if(e.target===$('folha'))fecha()});
const V=i=>$(i)?.value.trim()??'';

/* Desenho */
const ABAS=[['hoje','hoje','Hoje'],['anotar','mais','Anotar'],['semana','semana','Semana'],['voce','voce','Você']];
function draw(anima){K=todayKey(new Date());if(!uid)return;
 troca($('nav'),'<span class="marca">bolota</span>'+ABAS.map(([a,i,t])=>`<button data-a="aba" data-v="${a}" class="${a==='anotar'?'add':''}" ${a===aba?'aria-current="page"':''} data-f="n-${a}">${icone(i)}${t}</button>`).join(''));
 troca($('tela'),{hoje,semana,voce}[aba](),anima===true)}
function comemora(t){festa=Date.now()+5000;toque++;fecha();if(aba!=='hoje'){aba='hoje';scrollTo(0,0)}draw();$('tela').querySelector('.toque .bicho')?.classList.add('pula');say(t);setTimeout(draw,5100)}
const atual=()=>({nome:undefined,metaProteina:cfg.metaProteina||155,treinos:{...TR,...cfg.treinos},horarios:{ferias:conf(cfg,'ferias'),faculdade:conf(cfg,'faculdade')},aulasDe:cfg.aulasDe||'',aulasAte:cfg.aulasAte||'',refeicoes:cfg.refeicoes||REF});
const pedido=()=>`Me ajude a montar meu plano de rotina, comida e treino. Antes de responder, me pergunte, em uma mensagem só: objetivo, peso e altura, horários de trabalho e estudo, se vou ter aulas à noite e em que datas, dias em que posso treinar, o que gosto e não gosto de comer, alergias ou problemas de saúde e lesões. Seja realista: comida simples e barata, pelo menos 7 horas de sono, sem dieta radical. Se eu contar algum problema de saúde, sugira falar com um profissional.

Depois das minhas respostas, devolva só um bloco JSON, exatamente neste formato. Dias da semana: 0 é domingo e 6 é sábado. Horas como "07:30" e datas como "2027-02-22". Em "quando", use "sempre", "treino", "aula" ou "sem aula". "ferias" é a rotina sem aulas e "faculdade" é a rotina com aulas à noite, que vale entre "aulasDe" e "aulasAte". Meu plano de hoje, para usar de modelo:

`+JSON.stringify(atual(),null,1);
const A={
 aba:t=>{const v=t.dataset.v;if(v==='anotar')return abre('anotar');aba=v;sem=0;scrollTo(0,0);draw(true)},abre:t=>abre(t.dataset.t,t.dataset.s),fecha,
 cutuca:()=>{toque++;draw();const b=$('tela').querySelector('.toque .bicho');b?.classList.remove('pula');requestAnimationFrame(()=>b?.classList.add('pula'))},
 comi:t=>{put(K,{ref:{[t.dataset.s]:{ok:true,txt:''}}});comemora('Marcado. Boa!')},
 comitxt:t=>{const x=V('f-txt').slice(0,400);if(!x)return say('Escreva o que comeu.');put(K,{ref:{[t.dataset.s]:{ok:true,txt:x}}});comemora('Anotado.')},
 descomi:t=>{put(K,{ref:{[t.dataset.s]:{ok:false,txt:''}}});fecha()},
 treinei:()=>{put(K,{treino:{letra:treino(days,cfg,K).letra,st:'feito',tipo:''}});comemora('Treino feito!')},minimo:()=>abre('minimo'),
 min:t=>{put(K,{treino:{letra:treino(days,cfg,K).letra,st:'minimo',tipo:t.dataset.v}});comemora('Mínimo feito. Conta sim!')},
 naotreino:()=>{put(K,{treino:{letra:treino(days,cfg,K).letra,st:'nao',tipo:''}});fecha();say('Descansa. O treino passou para '+quando(K,treino(days,cfg,K).prox)+'.')},
 destreino:()=>{put(K,{treino:{st:'',tipo:'',letra:'',min:'',nota:''}});fecha()},salvatreino:()=>{put(K,{treino:{min:V('f-min'),nota:V('f-nota').slice(0,600)}});fecha();say('Salvo.')},
 dormir:()=>{put(add(K,1),{dormiu:agoraHM()});fecha();say('Boa noite. Larga o celular.')},acordei:()=>{put(K,{acordou:agoraHM()});comemora('Bom dia!')},
 salvasono:()=>{put(K,{dormiu:V('f-dormiu'),acordou:V('f-acordou')});fecha();say('Salvo.')},
 salvaesp:()=>{const D=V('f-dist'),M=V('f-min'),dist=num(D),m=num(M),nota=V('f-nota').slice(0,200),tipo=V('f-tipo');if(D&&!dist||M&&!m)return say('Use só números, como 12,5.');if(!dist&&!m&&!nota)return say('Preencha a distância, os minutos ou o detalhe.');put(K,{ativ:{['a'+Date.now()]:{tipo,dist,min:m,un:tipo==='Natação'?'m':'km',nota}}});comemora(tipo+' na conta!')},
 tiraesp:t=>{put(K,{ativ:{[t.dataset.s]:null}});abre('esporte')},salvarel:()=>{put(K,{passos:V('f-passos'),kcal:V('f-kcal')});fecha();say('Salvo.')},
 salvanome:()=>{setc({nome:V('f-nome').slice(0,24)});fecha();if(cfg.nome)say('Prazer, '+cfg.nome+'!')},
 tema:t=>{const v=t.dataset.v;try{v==='sistema'?localStorage.removeItem('tema'):localStorage.setItem('tema',v)}catch{}tema(v);abre('tema')},
 aula:t=>{const v=t.dataset.v==='1';setc(v?{modo:'faculdade'}:{modo:'ferias',aulasDe:'',aulasAte:''});const y=$('folha').scrollTop;abre('rotina',null,v);$('folha').scrollTop=y},
 dia:t=>{const{k,m}=t.dataset,i=+t.dataset.v,s=conf(cfg,m)[k],z=s.includes(i)?s.filter(x=>x!==i):[...s,i];if(!z.length)return say('Deixe pelo menos um dia.');setc({horarios:{[m]:{[k]:z}}});const y=$('folha').scrollTop;abre('rotina');$('folha').scrollTop=y},
 antes:()=>{sem=Math.min(sem+1,50);draw()},depois:()=>{sem=Math.max(0,sem-1);draw()},
 copia:async t=>{const p=pedido();try{await navigator.clipboard.writeText(p);t.textContent='Copiado'}catch{$('f-ped').value=p;$('f-ped').hidden=false;$('f-ped').select()}},
 confere:()=>{const r=ler(V('f-ia'));novo=r.plano||null;if(r.erro)return $('f-pv').innerHTML='<div class="nota">'+esc(r.erro)+'</div>';const p=novo,l=[];
  if(p.metaProteina)l.push('Proteína: '+p.metaProteina+' g por dia');for(const m in p.horarios||{}){const h={...conf(cfg,m),...p.horarios[m]};l.push((m==='ferias'?'Sem aulas':'Com aulas')+': acorda '+h.acordar+', dorme '+h.dormir+', treina '+h.dias.map(x=>DS[x]).join(', '))}
  if(p.aulasDe)l.push('Aulas a partir de '+p.aulasDe.split('-').reverse().join('/'));for(const k in p.treinos||{})l.push('Treino '+k+': '+p.treinos[k]);for(const x of p.refeicoes||[])l.push(x.hora+' '+x.nome+': '+x.itens);
  $('f-pv').innerHTML='<div class="nota"><b>Vai ficar assim</b><ul class="lim">'+l.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div>'+bt('usa','Usar este plano','p','style="width:100%"')},
 usa:()=>{if(!novo)return;setc({...novo,anterior:JSON.stringify(atual())});comemora('Plano novo no ar!')},voltaplano:()=>{setc({...JSON.parse(cfg.anterior),anterior:''});fecha();say('Voltou o plano anterior.')},
 avliga,avdesliga:async()=>{await desliga();await estadoAvisos();abre('avisos')},avdepois:()=>{LS.set('md-depois',1);fecha()},
 avteste:async()=>{say('Enviando…',1);const{data,error}=await fn('teste');say(error||!data?.enviados?'O teste não saiu. Desligue, ligue de novo e tente outra vez.':'Teste enviado. Chega em segundos.')},sair};
document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(t&&A[t.dataset.a])A[t.dataset.a](t)});
document.addEventListener('change',e=>{const t=e.target,d=t.dataset;if(d.av)setc({avisos:{[d.av]:t.checked}});else if(d.h&&t.value)setc({horarios:{[d.m]:{[d.h]:t.value}}});else if(d.d){if(d.d==='aulasAte'&&t.value&&cfg.aulasDe&&t.value<cfg.aulasDe)return say('O fim precisa ser depois do começo.');setc({[d.d]:t.value,modo:'faculdade'});const y=$('folha').scrollTop;abre('rotina');$('folha').scrollTop=y}else if(t.id==='f-tipo')$('f-un').textContent=t.value==='Natação'?'Distância (metros)':'Distância (km)'});
document.addEventListener('pointermove',e=>{for(const b of document.querySelectorAll('.toque .bicho,#lbicho .bicho')){const r=b.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2,h=Math.hypot(x,y)||1,k=Math.min(1,h/120);b.style.setProperty('--ox',x/h*7*k+'px');b.style.setProperty('--oy',y/h*6*k+'px')}},{passive:true});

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
 const o=Object.fromEntries(data.map(x=>[x.id,x.dados])),c=o.config||{modo:'ferias'};delete o.config;cfg=c;days=o;ready=true;guardaLocal();
 const fz=Intl.DateTimeFormat().resolvedOptions().timeZone;if(cfg.fuso!==fz)setc({fuso:fz});draw()}
function mostra(on){$('login').hidden=on;$('app').hidden=!on}
function entra(s){const id=s?.user?.id||null;mostra(!!id);if(id===uid)return;uid=id;mail=s?.user?.email||'';ready=false;days={};cfg={modo:'ferias'};fila=[];indo=false;aba='hoje';fecha();$('tela')._h=null;
 if(!id)return telaLogin();const l=LS.get('md-'+id);if(l){days=l.days;cfg=l.cfg;fila=l.fila;ready=true}scrollTo(0,0);draw(true);setTimeout(()=>{carrega();estadoAvisos()},0)}
async function sair(){if(fila.length){await envia();if(fila.length)return say('Ainda há anotações para enviar. Conecte à internet antes de sair.')}const id=uid;try{await desliga()}catch{}await sb.auth.signOut({scope:'local'});LS.del('md-'+id)}
const lm=t=>$('lm').textContent=t;let modoL='entrar';
const erros=e=>e.code==='invalid_credentials'?'E-mail ou senha não conferem.':e.code==='email_not_confirmed'?'Confirme pelo link que chegou no seu e-mail.':e.code==='weak_password'?'Senha fraca. Use 8 letras ou mais, com números.':e.status===429||/rate_limit/.test(e.code||'')?'Muitas tentativas. Espere um pouco.':/email_address/.test(e.code||'')?'Ainda não consigo mandar e-mail para esse endereço.':'Não deu certo. Confira a internet e tente de novo.';
function rostoL(){const s=document.activeElement===$('lp')&&$('lp').type==='password';const h=s?'tampado':modoL==='criar'?'feliz':'acordado';if($('lbicho')._k!==h){$('lbicho')._k=h;$('lbicho').innerHTML=bicho(h)}}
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

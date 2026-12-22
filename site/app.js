import{DS,DL,TR,DEF,REF,slug,pad,add,dow,min,dur,cama,todayKey,conf,sono,base,treino,agenda,num,ativs,atxt,somas,ler,minutos,amanha}from'./logica.js';
import{URL_BANCO,CHAVE}from'./config.js';
const sb=supabase.createClient(URL_BANCO,CHAVE);
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,x=>'&#'+x.charCodeAt()+';');
let days={},cfg={modo:'ferias'},uid=null,ready=false,K='',sig='',opt=false,novo=null,fila=[],indo=false;
const say=t=>$('st').textContent=t;
const LS={get:k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}},del:k=>{try{localStorage.removeItem(k)}catch{}}};
const guardaLocal=()=>uid&&LS.set('md-'+uid,{days,cfg,fila});
function save(id,patch){fila.push({id,patch});guardaLocal();envia()}
async function envia(){if(indo||!uid||!fila.length)return;indo=true;const dono=uid;say('Salvando…');
 while(fila.length&&uid===dono){const x=fila[0],{error}=await Promise.resolve(sb.rpc('gravar',{p_id:x.id,p_patch:x.patch})).catch(e=>({error:e}));if(uid!==dono)break;
  if(error){indo=false;if(error.code&&/^(22|23)/.test(error.code)){fila.shift();guardaLocal();say('Uma anotação não foi aceita. Confira e marque de novo.');return envia()}return say('Sem conexão. Está guardado aqui e envio quando voltar.')}
  fila.shift();guardaLocal()}
 indo=false;if(uid===dono)say('Salvo.')}
const merge=(a,b)=>{const o={...a};for(const k in b)o[k]=b[k]&&typeof b[k]==='object'&&!Array.isArray(b[k])?merge(o[k]||{},b[k]):b[k];return o};
const put=(k,p)=>{if(!ready)return say('Espere os registros abrirem.');days[k]=merge(days[k]||{},p);save(k,p);draw()};
const setc=p=>{if(!ready)return say('Espere os registros abrirem.');cfg=merge(cfg,p);save('config',p);sig='';draw()};
const val=(id,v)=>{const e=$(id);if(e&&e!==document.activeElement&&e.value!==String(v??''))e.value=v??''};
const quando=(k,x)=>x===add(k,1)?'amanhã':DL[dow(x)];
function draw(){
 const n=new Date();K=todayKey(n);const m=minutos(n),d=days[K]||{},T=treino(days,cfg,K),b=base(cfg,K),A=agenda(cfg,K,T.dia);
 $('date').textContent=n.toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'});
 for(const x of['ferias','faculdade'])$('m-'+x).setAttribute('aria-pressed',b.m===x);
 const h=n.getHours();$('hero').dataset.p=h>=5&&h<9?'manha':h>=9&&h<17?'dia':h>=17&&h<20?'tarde':'noite';
 const ini=min(b.acordar),fim=cama(b),p=Math.min(1,Math.max(0,(m-ini)/(fim-ini)));$('orb').style.left=(56+p*36)+'%';$('orb').style.top=(56-Math.sin(p*Math.PI)*26)+'%';
 const at=amanha(days,cfg,K,T),f=fim-m;
 let a,s;
 if(f<=0){a='Já passou da hora da cama';s='Larga o celular. '+at}
 else if(f<=60){a='Cama em '+dur(f);s=(f<=10?'Escova os dentes e deita. ':'Vai fechando o dia. ')+at}
 else{const x=A.find(x=>min(x[0])>=m-20&&!(x[3]&&d.ref?.[x[3]]?.ok)&&!(x[1]==='Treino'&&d.treino?.st)&&!(x[1]==='Acordar'&&d.acordou))||A[A.length-1],g=min(x[0])-m;
  a=x[1]+(g>0?' em '+dur(g):' agora');s=(x[2]?x[2]+'. ':'')+'Cama às '+b.dormir+'.'}
 $('now').textContent=a;$('sub').textContent=s;
 // treino
 const L=T.letra,H=T.hoje,bt=(i,t,c)=>`<button data-a="${i}" class="${c||''}">${t}</button>`;let t,x,y='';
 if(H?.st==='feito'){t='Treino '+H.letra+' feito';x='Próximo: treino '+T.proxLetra+', '+quando(K,T.prox)+'.';y=bt('limpar','Desfazer')}
 else if(H){t=H.st==='minimo'?'Mínimo feito, valeu':'Hoje não deu, tudo bem';x='O treino '+L+' passou para '+quando(K,T.prox)+'. Nada de treinar em dobro.';y=bt('limpar','Desfazer')}
 else if(opt){t='Escolha o mínimo de hoje';x='Bike leve por 10 min, ou o circuito de 8 min: 3 voltas de flexão, agachamento e prancha, 30 s cada. O treino '+L+' passa para outro dia.';y=bt('bike','Fiz 10 min de bike','p')+bt('circuito','Fiz o circuito')+bt('nada','Só descansar')+bt('volta','Voltar')}
 else if(T.dia&&T.pouco){t='Dormiu pouco: hoje é leve';x='Menos de 5 horas de sono. Troque o treino '+L+' por uma caminhada de 20 min.';y=bt('leve','Caminhei','p')+bt('feito','Treinei mesmo assim')+bt('nada','Só descansar')}
 else if(T.dia){t='Treino '+L+': '+(cfg.treinos?.[L]||TR[L]);x=T.repo?'Reposição do dia que faltou. Academia ou barra em casa.':'Na academia. Sem academia, faça com a barra e o colchonete.';y=bt('feito','Treinei','p')+bt('naodeu','Não deu hoje')}
 else{t='Hoje é descanso';x='Próximo: treino '+T.letra+', '+quando(K,T.prox)+'. Se quiser se mexer, bike leve ou caminhada.';y=bt('feito','Treinei mesmo assim')}
 $('tt').textContent=t;$('td').textContent=x;if($('tb').dataset.h!==y){$('tb').innerHTML=y;$('tb').dataset.h=y}
 $('tx').hidden=H?.st!=='feito';val('tmin',H?.min);val('tnota',H?.nota);
 const ah=ativs(d).map(([i,a])=>`<div class="act"><div><b>${esc(a.tipo)}</b><small>${esc(atxt(a))}</small></div><button data-x="${esc(i)}" aria-label="Apagar ${esc(a.tipo)}">Apagar</button></div>`).join('');if($('al').dataset.h!==ah){$('al').innerHTML=ah;$('al').dataset.h=ah}
 // sono
 const z=sono(d);$('sl').textContent=z==null?'Hoje, cama às '+b.dormir+'. Anote a noite passada:':'Você dormiu '+dur(z)+'. Hoje, cama às '+b.dormir+'.';
 val('dormiu',d.dormiu);val('acordou',d.acordou);val('passos',d.passos);val('kcal',d.kcal);
 const am1=days[add(K,1)]?.dormiu;$('bn').textContent=am1?'Anotado: cama às '+am1+'. Boa noite.':'';
 // comida
 $('mp').textContent=cfg.metaProteina||155;
 const M=A.filter(x=>x[3]),ns=K+b.m+JSON.stringify(M);
 if(ns!==sig){sig=ns;$('meals').innerHTML=M.map(x=>`<div class="meal"><time>${x[0]}</time><div><b>${esc(x[1])}</b><small>${esc(x[2])}</small></div><button class="ok" id="ok-${x[3]}" data-r="${x[3]}" aria-label="Comi: ${esc(x[1])}">✓</button><input id="in-${x[3]}" data-r="${x[3]}" aria-label="O que comi: ${esc(x[1])}" placeholder="Comi outra coisa: o quê e quanto"></div>`).join('');
  const F=[['acordar','Acordar'],['dormir','Dormir']].concat(b.m==='faculdade'?[['acordarAula','Acordar depois de aula'],['dormirAula','Dormir em dia de aula']]:[]);
  $('cfg').innerHTML='<p class="mut">Vale para o modo '+(b.m==='ferias'?'férias':'faculdade')+'.</p><div class="row">'+F.map(([i,l])=>`<div><label for="c-${i}">${l}</label><input type="time" id="c-${i}" data-c="${i}" value="${esc(b.f[i])}"></div>`).join('')+'</div><div class="row">'+[1,2,3,4,5,6,0].map(i=>`<button class="ok" data-w="${i}" aria-pressed="${b.f.dias.includes(i)}">${DS[i]}</button>`).join('')+'</div>'}
 for(const x of M){$('ok-'+x[3]).setAttribute('aria-pressed',!!d.ref?.[x[3]]?.ok);val('in-'+x[3],d.ref?.[x[3]]?.txt)}
 $('un').hidden=!cfg.anterior;for(const x of['cama','comida','treino'])$('av-'+x).checked=cfg.avisos?.[x]??true;
 // semana
 const zs=T.wk.map(k=>sono(days[k])),zz=zs.filter(x=>x!=null);
 $('ws').textContent=T.feitos+' de '+T.meta+' treinos'+(zz.length?'. Média de sono: '+dur(Math.round(zz.reduce((a,b)=>a+b)/zz.length)):'. Sem noites anotadas ainda')+'. '+somas(days,T.wk).map(x=>x+'.').join(' ');
 $('week').innerHTML=T.wk.map((k,i)=>{const r=days[k]?.treino;return`<div class="${k===K?'h':''}"><div>${DS[dow(k)]}</div><div class="bar"><i style="height:${zs[i]?Math.min(100,zs[i]/5.4):0}%"></i></div><div>${zs[i]==null?'–':dur(zs[i])}</div><div class="t">${r?.st==='feito'?esc(r.letra):r?.st==='minimo'?'mín.':r?.st?'não':''}</div></div>`}).join('');
}
const atual=()=>({metaProteina:cfg.metaProteina||155,treinos:{...TR,...cfg.treinos},horarios:{ferias:conf(cfg,'ferias'),faculdade:conf(cfg,'faculdade')},refeicoes:cfg.refeicoes||REF});
const pedido=()=>`Me ajude a montar meu plano de rotina, comida e treino. Antes de responder, me pergunte, em uma mensagem só: objetivo, peso e altura, horários de trabalho e estudo, dias em que posso treinar, o que gosto e não gosto de comer, alergias ou problemas de saúde e lesões. Seja realista: comida simples e barata, pelo menos 7 horas de sono, sem dieta radical. Se eu contar algum problema de saúde, sugira falar com um profissional.

Depois das minhas respostas, devolva só um bloco JSON, exatamente neste formato. Dias da semana: 0 é domingo e 6 é sábado. Horas como "07:30". Em "quando", use "sempre", "treino", "aula" ou "sem aula". "ferias" é a rotina sem aula e "faculdade" é a rotina com aula à noite. Meu plano de hoje, para usar de modelo:

`+JSON.stringify(atual(),null,1);
const guarda=()=>JSON.stringify(atual());
document.addEventListener('click',async e=>{const i=e.target.id;
 if(i==='cp'){$('pr').value=pedido();try{await navigator.clipboard.writeText($('pr').value);e.target.textContent='Copiado';setTimeout(()=>$('cp').textContent='Copiar pedido',2500)}catch{$('pr').hidden=false;$('pr').select()}}
 if(i==='ve'){const r=ler($('ia').value);novo=r.plano||null;if(r.erro)return $('pv').textContent=r.erro;const p=novo,l=[];
  if(p.metaProteina)l.push('Proteína: '+p.metaProteina+' g por dia');for(const m in p.horarios||{}){const h={...conf(cfg,m),...p.horarios[m]};l.push((m==='ferias'?'Férias':'Faculdade')+': acorda '+h.acordar+', dorme '+h.dormir+', treina '+h.dias.map(x=>DS[x]).join(', '))}
  for(const k in p.treinos||{})l.push('Treino '+k+': '+p.treinos[k]);for(const x of p.refeicoes||[])l.push(x.hora+' '+x.nome+': '+x.itens);
  $('pv').innerHTML='<b>Vai ficar assim:</b><ul>'+l.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul><button class="p" id="ap">Usar este plano</button>'}
 if(i==='ap'&&novo&&ready){setc({...novo,anterior:guarda()});novo=null;$('ia').value='';$('pv').textContent='Plano trocado.'}
 if(i==='un'&&cfg.anterior){const a=JSON.parse(cfg.anterior);setc({...a,anterior:''});$('pv').textContent='Voltou o plano anterior.'}});
document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const a=t.dataset.a,l=treino(days,cfg,K).letra;
 if(t.id==='m-ferias'||t.id==='m-faculdade')return setc({modo:t.id.slice(2)});
 const n=new Date(),h=pad(n.getHours())+':'+pad(n.getMinutes());
 if(t.id==='bed')return put(add(K,1),{dormiu:h});if(t.id==='wake')return put(K,{acordou:h});
 if(t.dataset.x)return put(K,{ativ:{[t.dataset.x]:null}});
 if(t.dataset.w){const m=cfg.modo||'ferias',w=+t.dataset.w,s=conf(cfg,m).dias,z=s.includes(w)?s.filter(x=>x!==w):[...s,w];if(!z.length)return say('Deixe pelo menos um dia de treino.');return setc({horarios:{[m]:{dias:z}}})}
 if(t.dataset.r)return put(K,{ref:{[t.dataset.r]:{ok:!days[K]?.ref?.[t.dataset.r]?.ok}}});
 if(a==='naodeu'){opt=true;return draw()}if(a==='volta'){opt=false;return draw()}
 if(a){opt=false;const S={feito:{st:'feito',tipo:''},bike:{st:'minimo',tipo:'bike'},circuito:{st:'minimo',tipo:'circuito'},leve:{st:'minimo',tipo:'caminhada'},nada:{st:'nao',tipo:''},limpar:{st:'',tipo:'',letra:'',min:'',nota:''}}[a];put(K,{treino:{letra:l,...S}})}});
$('atipo').onchange=()=>$('adl').textContent=$('atipo').value==='Natação'?'Distância (metros)':'Distância (km)';
$('af').onsubmit=e=>{e.preventDefault();if(!ready)return $('ae').textContent='Espere os registros abrirem.';const D=$('adist').value.trim(),M=$('amin').value.trim(),dist=num(D),m=num(M),nota=$('anota').value.trim().slice(0,200);
 if(D&&!dist||M&&!m)return $('ae').textContent='Use só números, como 12,5.';if(!dist&&!m&&!nota)return $('ae').textContent='Preencha a distância, os minutos ou o detalhe.';
 const tipo=$('atipo').value;put(K,{ativ:{['a'+Date.now()]:{tipo,dist,min:m,un:tipo==='Natação'?'m':'km',nota}}});for(const i of['adist','amin','anota'])$(i).value='';$('ae').textContent='Anotado.'};
document.addEventListener('change',e=>{const t=e.target,v=t.value.trim();if(t.id.startsWith('av-'))return setc({avisos:{[t.id.slice(3)]:t.checked}});if(t.id==='tmin'||t.id==='tnota')return put(K,{treino:{[t.id==='tmin'?'min':'nota']:v}});if(t.dataset.c){if(v)setc({horarios:{[cfg.modo||'ferias']:{[t.dataset.c]:v}}})}
 else if(t.dataset.r)put(K,{ref:{[t.dataset.r]:{txt:v,ok:!!v}}});else if(['dormiu','acordou','passos','kcal'].includes(t.id))put(K,{[t.id]:v})});
const avs=t=>$('avt').textContent=t;
const instalado=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const fn=acao=>sb.functions.invoke('avisos',{body:{acao}});
async function estadoAvisos(){const on='Notification'in window&&'PushManager'in window,sub=on&&(await(await navigator.serviceWorker.ready).pushManager.getSubscription());
 const ligado=!!sub&&Notification.permission==='granted';$('avl').hidden=ligado||!on;$('avb').hidden=$('avd').hidden=!ligado;
 avs(ligado?'Avisos ligados neste aparelho.':!on?(instalado()?'Este aparelho não aceita avisos.':'No iPhone, abra no Safari, toque em Compartilhar e em Adicionar à Tela de Início. Depois abra pelo ícone e ligue aqui.'):Notification.permission==='denied'?'Os avisos estão bloqueados. Libere nos ajustes do aparelho.':'Desligados neste aparelho.')}
$('avl').onclick=async()=>{try{if(await Notification.requestPermission()!=='granted')return estadoAvisos();avs('Ligando…');
 const{data,error}=await fn('chave');if(error)throw error;const b=atob(data.chave.replace(/-/g,'+').replace(/_/g,'/')),k=Uint8Array.from(b,c=>c.charCodeAt());
 const s=await(await navigator.serviceWorker.ready).pushManager.subscribe({userVisibleOnly:true,applicationServerKey:k});
 const r=await sb.rpc('ligar_aparelho',{p_endpoint:s.endpoint,p_dados:s.toJSON()});if(r.error){await s.unsubscribe();throw r.error}await estadoAvisos()}catch{avs('Não consegui ligar. Confira a internet e tente de novo.')}};
async function desliga(){const s=await(await navigator.serviceWorker?.ready)?.pushManager?.getSubscription();if(s){await sb.from('aparelhos').delete().eq('endpoint',s.endpoint);await s.unsubscribe()}}
$('avd').onclick=async()=>{await desliga();estadoAvisos()};
$('avb').onclick=async()=>{avs('Enviando…');const{data,error}=await fn('teste');avs(error||!data?.enviados?'O teste não saiu. Desligue, ligue de novo e tente outra vez.':'Teste enviado. Deve aparecer em segundos.')};
async function carrega(){const dono=uid;if(fila.length){await envia();if(fila.length)return}
 const{data,error}=await sb.from('registros').select('id,dados').order('id',{ascending:false}).limit(400);if(uid!==dono||fila.length)return;
 if(error){if(!ready)say('Não abri seus registros. Confira a internet.');return}
 const o=Object.fromEntries(data.map(x=>[x.id,x.dados])),c=o.config||{modo:'ferias'};delete o.config;if(JSON.stringify(c)!==JSON.stringify(cfg))sig='';cfg=c;days=o;const novoAqui=!ready;ready=true;guardaLocal();if(novoAqui)say('Tudo em dia.');
 const fz=Intl.DateTimeFormat().resolvedOptions().timeZone;if(cfg.fuso!==fz)setc({fuso:fz});draw()}
function entra(s){const id=s?.user?.id||null;$('login').hidden=!!id;$('app').hidden=!id;$('nav').hidden=!id;if(id===uid)return;uid=id;ready=false;days={};cfg={modo:'ferias'};fila=[];sig='';indo=false;
 if(!id)return;$('quem').textContent=s.user.email;const l=LS.get('md-'+id);if(l){days=l.days;cfg=l.cfg;fila=l.fila;ready=true;say('Atualizando…')}draw();setTimeout(()=>{carrega();estadoAvisos()},0)}
const lm=t=>$('lm').textContent=t;let trocando=false;
const erros=e=>e.code==='invalid_credentials'?'E-mail ou senha não conferem.':e.code==='email_not_confirmed'?'Confirme pelo link que chegou no seu e-mail.':e.code==='weak_password'?'Senha fraca. Use 8 letras ou mais, com números.':e.status===429||/rate_limit/.test(e.code||'')?'Muitas tentativas. Espere um pouco.':/email_address/.test(e.code||'')?'Ainda não consigo mandar e-mail para esse endereço.':'Não deu certo. Confira a internet e tente de novo.';
$('lf').onsubmit=async e=>{e.preventDefault();const email=$('le').value.trim(),password=$('lp').value,novaConta=e.submitter?.id==='lc';
 if(trocando){if(password.length<8)return lm('Use pelo menos 8 letras ou números.');const{error}=await sb.auth.updateUser({password});if(error)return lm(erros(error));trocando=false;$('lp').value='';const{data}=await sb.auth.getSession();telaLogin();return entra(data.session)}
 if(novaConta&&password.length<8)return lm('Use pelo menos 8 letras ou números na senha.');lm('Um instante…');
 const{data,error}=novaConta?await sb.auth.signUp({email,password,options:{emailRedirectTo:location.origin}}):await sb.auth.signInWithPassword({email,password});
 if(error)return lm(erros(error));$('lp').value='';lm(data.session?'':'Mandei um link para '+email+'. Toque nele e depois entre aqui.')};
$('lr').onclick=async()=>{const email=$('le').value.trim();if(!email)return lm('Escreva seu e-mail primeiro.');const{error}=await sb.auth.resetPasswordForEmail(email,{redirectTo:location.origin});lm(error?erros(error):'Se esse e-mail tem conta, o link para trocar a senha está chegando.')};
function telaLogin(){$('lt').textContent=trocando?'Escolha a senha nova':'Entre no seu dia';$('lew').hidden=$('lc').hidden=$('lr').hidden=trocando;$('le').required=!trocando;$('lb').textContent=trocando?'Trocar senha':'Entrar';$('lp').autocomplete=trocando?'new-password':'current-password';lm('')}
$('sair').onclick=async()=>{if(fila.length){await envia();if(fila.length)return say('Ainda há anotações para enviar. Conecte à internet antes de sair.')}const id=uid;try{await desliga()}catch{}await sb.auth.signOut({scope:'local'});LS.del('md-'+id)};
sb.auth.onAuthStateChange((ev,s)=>{if(ev==='PASSWORD_RECOVERY'){trocando=true;telaLogin();$('login').hidden=false;$('app').hidden=$('nav').hidden=true;return}if(!trocando)entra(s)});
navigator.serviceWorker?.register('/sw.js');draw();setInterval(draw,20000);setInterval(()=>uid&&!document.hidden&&carrega(),60000);
addEventListener('online',()=>uid&&carrega());document.addEventListener('visibilitychange',()=>{if(!document.hidden){draw();if(uid)carrega()}});

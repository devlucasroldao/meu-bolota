// @ts-nocheck
import webpush from "npm:web-push@3.6.7";
import { createClient } from "npm:@supabase/supabase-js@2.49.4";
// Copiado de site/logica.js
const TR={A:'peito, ombro e tríceps',B:'costas e bíceps',C:'pernas e abdômen'};
const DEF={ferias:{acordar:'05:20',dormir:'22:00',dias:[2,3,4]},faculdade:{acordar:'05:20',dormir:'22:00',acordarAula:'07:00',dormirAula:'23:45',dias:[1,5,6],aulas:[1,2,3]}};
const REF=[['05:40','Pré-treino','60 g de aveia + 1 banana','treino'],['07:30','Café da manhã','2 ovos + 3 claras, 2 fatias de pão integral, 80 g de cottage','sempre'],['12:00','Almoço','180 g de frango (cru), 150 g de arroz, 1 concha de feijão, salada','sempre'],['15:30','Lanche da tarde','1 iogurte grego (170 g), 1 fruta, 20 g de castanhas','sempre'],['17:50','Lanche da mochila','1 banana + 2 ovos cozidos','aula'],['19:00','Jantar','160 g de frango ou peixe (cru), 100 g de batata-doce, salada','sem aula'],['23:15','Chegada da faculdade','Omelete de 3 ovos com cottage','aula']].map(([hora,nome,itens,quando])=>({hora,nome,itens,quando}));
const cama=b=>{const d=min(b.dormir);return d<min(b.acordar)?d+1440:d};
const slug=t=>t.normalize('NFD').replace(/[^a-zA-Z0-9]+/g,'').toLowerCase()||'x';
const pad=n=>String(n).padStart(2,'0'),key=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const D=k=>{const[a,b,c]=k.split('-');return new Date(+a,b-1,+c,12)},add=(k,n)=>{const d=D(k);d.setDate(d.getDate()+n);return key(d)},dow=k=>D(k).getDay();
const min=t=>{const[a,b]=t.split(':');return a*60+ +b},hm=m=>pad(Math.floor(m/60))+':'+pad(m%60);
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
function agenda(c,k,tr){const b=base(c,k),a=[];
 a.push([b.acordar,'Acordar','Água e creatina']);
 if(tr)a.push([b.pos?hm(min(b.acordar)+15):hm(min(b.acordar)+40),'Treino','']);
 for(const x of c.refeicoes||REF){const q=x.quando;if(q==='treino'&&(!tr||b.pos)||q==='aula'&&!b.aula||q==='sem aula'&&b.aula)continue;a.push([x.hora,x.nome,x.itens,slug(x.nome)])}
 a.push([b.dormir,'Dormir','']);const o=x=>x[1]==='Dormir'?cama(b):min(x[0]);return a.sort((x,y)=>o(x)-o(y))}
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
   const fo=Object.values(d.ref||{}).some((r:any)=>r?.ok&&r.q==='pulou');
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
const url = Deno.env.get("SUPABASE_URL")!;
const chave = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? Object.values(JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") ?? "{}"))[0] as string;
const db = createClient(url, chave, { auth: { persistSession: false } });
const H = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization,apikey,content-type,x-client-info", "Content-Type": "application/json" };
const ok = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status, headers: H });
async function segredo(nome: string) {
  const { data, error } = await db.from("segredos").select("valor").eq("nome", nome).maybeSingle();
  if (error) throw error;
  return data?.valor as string | undefined;
}
async function vapid() {
  let v = await segredo("vapid");
  if (!v) {
    await db.from("segredos").upsert({ nome: "vapid", valor: JSON.stringify(webpush.generateVAPIDKeys()) }, { onConflict: "nome", ignoreDuplicates: true });
    v = await segredo("vapid");
  }
  return JSON.parse(v!);
}
// Por quanto tempo o aviso espera se o aparelho estiver sem internet, em segundos
// aviso velho não serve: refeição vale 45 minutos, o resto 2 horas. Assim o notebook ligado de manhã não recebe a madrugada inteira
const validade = (t: string) => /^(suporte|resposta)-/.test(t) ? 172800 : /-antes$/.test(t) ? 1800 : t === "teste" ? 600 : /^r-/.test(t) ? 2700 : 7200;
// Só fala com os serviços de aviso dos navegadores (Google, Mozilla, Apple, Microsoft). Endereço estranho é ignorado.
const SERVICOS = /(^|\.)(fcm\.googleapis\.com|push\.services\.mozilla\.com|push\.apple\.com|notify\.windows\.com)$/;
const servicoOk = (u: string) => { try { const x = new URL(u); return x.protocol === "https:" && SERVICOS.test(x.hostname); } catch { return false; } };
async function manda(aps: any[], aviso: unknown, v: any) {
  let n = 0;
  for (const a of aps) {
    if (!servicoOk(a.endpoint)) { console.log("push ignorado: endereço fora dos serviços de aviso"); continue; }
    try {
      const r = webpush.generateRequestDetails(a.dados, JSON.stringify(aviso), { TTL: validade(String((aviso as any).tipo)), urgency: "high", vapidDetails: { subject: "https://meubolota.vercel.app", publicKey: v.publicKey, privateKey: v.privateKey } } as any);
      const x = await fetch(a.endpoint, { method: "POST", headers: r.headers as any, body: r.body as any, redirect: "error" });
      if (x.ok) n++;
      else { console.log("push", x.status, await x.text()); if (x.status === 404 || x.status === 410) await db.from("aparelhos").delete().eq("endpoint", a.endpoint); }
    } catch (e) { console.log("push", String(e)); }
  }
  return n;
}
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: H });
  try {
    const { acao } = await req.json();
    if (acao === "chave") return ok({ chave: (await vapid()).publicKey });
    if (acao === "teste") {
      const { data: { user } } = await db.auth.getUser((req.headers.get("authorization") ?? "").replace("Bearer ", ""));
      if (!user) return ok({ erro: "login" }, 401);
      const { data } = await db.from("aparelhos").select("endpoint,dados").eq("user_id", user.id);
      return ok({ enviados: await manda(data ?? [], { tipo: "teste", titulo: "Oi, sou o Bolota!", corpo: "Os avisos estão funcionando. Pode ficar tranquilo. Eu não vou.", cara: ["feliz", "bigode", "vesgo", "oculos", "rindo"][Math.floor(Math.random() * 5)] }, await vapid()) });
    }
    if (acao === "rodar") {
      const s = await segredo("cron");
      if (!s || req.headers.get("x-cron") !== s) return ok({ erro: "negado" }, 401);
      // Lê os aparelhos em blocos de 1000, para ninguém ficar de fora quando passar disso.
      const aps: any[] = [];
      for (let de = 0; ; de += 1000) {
        const { data, error } = await db.from("aparelhos").select("endpoint,user_id,dados").order("endpoint").range(de, de + 999);
        if (error) throw error;
        aps.push(...(data ?? []));
        if ((data ?? []).length < 1000) break;
      }
      const v = await vapid(), agora = new Date(), desde = new Date(+agora - 30 * 864e5).toISOString().slice(0, 10);
      let n = 0;
      for (const id of new Set(aps.map((a) => a.user_id))) {
        const { data } = await db.from("registros").select("id,dados").eq("user_id", id).gte("id", desde);
        const days = Object.fromEntries((data ?? []).map((x) => [x.id, x.dados])), cfg = days.config ?? { modo: "ferias" };
        delete days.config;
        let local: Date;
        try { local = new Date(agora.toLocaleString("sv-SE", { timeZone: cfg.fuso ?? "America/Sao_Paulo" }).replace(" ", "T")); } catch { continue; }
        for (const a of avisos(days, cfg, local)) {
          const { error: ja } = await db.from("avisos_enviados").insert({ user_id: id, dia: a.dia, tipo: a.tipo });
          if (!ja) n += await manda(aps.filter((x) => x.user_id === id), a, v);
        }
      }
      const { data: donos } = await db.from("donos").select("user_id");
      const { data: novas } = await db.from("mensagens").select("id,nome,texto").eq("avisada", false).order("id").limit(20);
      for (const m of novas ?? []) {
        const { data: minha } = await db.from("mensagens").update({ avisada: true }).eq("id", m.id).eq("avisada", false).select("id");
        if (minha?.length) n += await manda(aps.filter((x) => (donos ?? []).some((d) => d.user_id === x.user_id)), { tipo: "suporte-" + m.id, titulo: "Mensagem de " + (m.nome || "alguém"), corpo: m.texto.slice(0, 140), cara: "susto" }, v);
      }
      const { data: resp } = await db.from("mensagens").select("id,user_id,resposta").not("resposta", "is", null).eq("resposta_avisada", false).order("id").limit(20);
      for (const m of resp ?? []) {
        const { data: minha } = await db.from("mensagens").update({ resposta_avisada: true }).eq("id", m.id).eq("resposta_avisada", false).select("id");
        if (minha?.length) n += await manda(aps.filter((x) => x.user_id === m.user_id), { tipo: "resposta-" + m.id, titulo: "O Lucas respondeu você", corpo: m.resposta.slice(0, 140), cara: "amor" }, v);
      }
      return ok({ enviados: n });
    }
    return ok({ erro: "ação" }, 400);
  } catch (e) { console.log(String((e as any)?.message ?? e)); return ok({ erro: "falhou" }, 500); }
});

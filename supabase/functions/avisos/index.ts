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
function avisos(days,c,n){const K=todayKey(n),m=minutos(n),d=days[K]||{},T=treino(days,c,K),b=base(c,K),p={cama:true,comida:true,treino:true,agua:false,...c.avisos},l=[],am=amanha(days,c,K,T);
 // nivel: pouco avisa na hora; medio também cobra uma vez; muito avisa antes, na hora e cobra duas vezes
 const N={pouco:0,medio:1,muito:2}[c.avisos?.nivel]??1,fr=a=>a[dow(K)%a.length],por=(q,t,tipo,titulo,corpo)=>{if(p[q]&&m>=t&&m-t<4)l.push({dia:K,tipo,titulo,corpo})};
 if(days[add(K,1)]?.dormiu||Object.values(d.soneca||{}).some(x=>x?.de&&!x.ate&&(m-min(x.de)+1440)%1440<300))return l;
 if(N>1)por('cama',cama(b)-60,'cama-antes','Falta 1 hora para a cama','Vai desacelerando. Eu já estou bocejando.');
 por('cama',cama(b)-10,'cama','A cama está te chamando','Faltam 10 minutos. '+am);
 if(N>1)por('cama',cama(b)+30,'cama-30','Você ainda está aí?','Já passou meia hora. O celular fica, você vai.');
 if(N)por('cama',cama(b)+90,'acabado','Olha o meu estado','Já passou 1h30 da hora de dormir. Larga o celular, vai.');
 for(const x of agenda(c,K,T.dia)){const t=min(x[0]);if(x[3]&&!d.ref?.[x[3]]?.ok){const s='r-'+x[3];
   if(N>1)por('comida',t-30,s+'-antes',x[1]+fr([': em 30 minutos sai a boia',': falta meia hora',': já vai preparando']),x[2]);
   por('comida',t,s,x[1]+': ouvi dizer que tem comida',x[2]);
   if(N)por('comida',t+20,s+'-20',x[1]+fr([': vai ou não vai?',': e aí, já comeu?',': estou esperando']),'Se já comeu, marca aqui. Se não, corre que esfria.');
   if(N>1)por('comida',t+60,s+'-60',x[1]+fr([': passou 1 hora',': não esqueci não']),'Comeu outra coisa? Também conta. Só me fala.')}
  if(x[1]==='Treino'&&!d.treino?.st){if(N>1)por('treino',t-30,'treino-antes','Treino '+T.letra+' em 30 minutos','Separa a roupa e enche a garrafa.');
   por('treino',t,'treino','Hora do treino '+T.letra+'. Bora?',T.pouco?'Você dormiu pouco. Vale trocar por uma caminhada de 20 min.':(c.treinos?.[T.letra]||TR[T.letra]));
   if(N>1)por('treino',t+60,'treino-60','Treinou?','Se foi, marca aqui. Se não, ainda dá tempo.')}}
 if(T.talvez)por('treino',min(b.acordar)+40,'talvez','Vai treinar hoje?',T.resta===1?'Falta 1 treino nesta semana.':'Faltam '+T.resta+' treinos nesta semana.');
 if(N&&T.dia&&!d.treino?.st)por('treino',1200,'cobra','E o treino, saiu?','Se não deu, 10 minutos já contam. O treino passa para outro dia.');
 const M=c.agua?.meta||0;if(M>0){const L=q=>q>=1000?String(Math.round(q/10)/100).replace('.',',')+' L':q+' ml',a=min(b.acordar)+60,z=cama(b)-90,q=Object.values(d.agua||{}).reduce((s,x)=>s+(x?.ml>0?x.ml:0),0);
  for(const t of N>1?Array.from({length:12},(_,i)=>a+i*120).filter(t=>t<=z):N?[630,870,1050].filter(t=>t>=a&&t<=z):[900])if(q<M*Math.min(1,(t-a+90)/(z-a+90))*(N?1:.6))por('agua',t,'agua-'+t,fr(['Hora de um gole','Glub, glub?','Cadê a garrafa?']),q?'Foram '+L(q)+' de '+L(M)+'. Faltam '+L(M-q)+'.':'Você ainda não anotou água hoje. A meta é '+L(M)+'.')}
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
const validade = (t: string) => /^(suporte|resposta)-/.test(t) ? 172800 : /-antes$/.test(t) ? 1800 : t === "teste" ? 600 : 7200;
async function manda(aps: any[], aviso: unknown, v: any) {
  let n = 0;
  for (const a of aps) {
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
      return ok({ enviados: await manda(data ?? [], { tipo: "teste", titulo: "Oi, sou o Bolota!", corpo: "Os avisos estão funcionando." }, await vapid()) });
    }
    if (acao === "rodar") {
      const s = await segredo("cron");
      if (!s || req.headers.get("x-cron") !== s) return ok({ erro: "negado" }, 401);
      const { data: aps, error } = await db.from("aparelhos").select("endpoint,user_id,dados").limit(1000);
      if (error) throw error;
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
        if (minha?.length) n += await manda(aps.filter((x) => (donos ?? []).some((d) => d.user_id === x.user_id)), { tipo: "suporte-" + m.id, titulo: "Mensagem de " + (m.nome || "alguém"), corpo: m.texto.slice(0, 140) }, v);
      }
      const { data: resp } = await db.from("mensagens").select("id,user_id,resposta").not("resposta", "is", null).eq("resposta_avisada", false).order("id").limit(20);
      for (const m of resp ?? []) {
        const { data: minha } = await db.from("mensagens").update({ resposta_avisada: true }).eq("id", m.id).eq("resposta_avisada", false).select("id");
        if (minha?.length) n += await manda(aps.filter((x) => x.user_id === m.user_id), { tipo: "resposta-" + m.id, titulo: "O Lucas respondeu você", corpo: m.resposta.slice(0, 140) }, v);
      }
      return ok({ enviados: n });
    }
    return ok({ erro: "ação" }, 400);
  } catch (e) { console.log(String((e as any)?.message ?? e)); return ok({ erro: "falhou" }, 500); }
});

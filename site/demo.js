// O app de verdade, dentro do celular da página de apresentação: mesmos arquivos, com dados de mentira e nada salvo.
(()=>{if(top===self)return location.replace('/conheca');
document.documentElement.classList.add('demo');
const mem=()=>{const m=new Map();return{getItem:k=>m.has(k)?m.get(k):null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k),clear:()=>m.clear(),key:i=>[...m.keys()][i]??null,get length(){return m.size}}};
for(const k of['localStorage','sessionStorage'])try{Object.defineProperty(window,k,{configurable:true,value:mem()})}catch{}
try{sessionStorage.setItem('ola','1');localStorage.setItem('tema','claro')}catch{}
try{delete window.PushManager}catch{}
// relógio próprio: a página escolhe a hora do dia
const R=Date;let salto=0;class D extends R{constructor(...a){a.length?super(...a):super(R.now()+salto)}static now(){return R.now()+salto}}window.Date=D;
const marca=(h,m=4)=>{const a=new R();a.setHours(h,m,0,0);salto=a.getTime()-R.now()};marca(12);
const pad=n=>String(n).padStart(2,'0'),dia=n=>{const d=new Date();d.setDate(d.getDate()-n);return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())};
const ok=(q,txt='',h='')=>({ok:true,txt,h,q}),db={config:{v:2,boas:true,nome:'',modo:'ferias',chapeu:'nenhum',agua:{meta:2500},horarios:{ferias:{acordar:'06:30',dormir:'22:30',dias:[1,2,3,4,5]}},fuso:Intl.DateTimeFormat().resolvedOptions().timeZone,refeicoes:[{hora:'07:30',nome:'Café da manhã',itens:'2 ovos, pão integral, café',quando:'sempre',outras:['Tapioca com queijo']},{hora:'12:00',nome:'Almoço',itens:'Arroz, feijão, frango e salada',quando:'sempre'},{hora:'15:30',nome:'Lanche da tarde',itens:'1 fruta e castanhas',quando:'sempre'},{hora:'19:30',nome:'Jantar',itens:'Omelete e legumes',quando:'sempre'}]}};
for(let i=1;i<20;i++){const ruim=i%6===4,L='ABC'[i%3],w=(()=>{const d=new Date();d.setDate(d.getDate()-i);return d.getDay()})();db[dia(i)]={dormiu:ruim?'01:20':'22:'+(30+i%25),acordou:ruim?'08:40':'06:'+(30+i%20),passos:String(5200+i*317%5200),agua:{a:{ml:1000,n:'Garrafa',h:'10:00'},b:{ml:ruim?250:1500,n:'Garrafa',h:'16:00'}},...(w&&w<6?{treino:{st:ruim?'nao':'feito',letra:L,min:'50'}}:i%2?{ativ:{a:{tipo:'Pedal',dist:14,min:50,un:'km',nota:''}}}:{}),ref:{cafedamanha:ok(ruim?'fora':'sim',ruim?'Pastel de feira':''),almoco:ok('sim'),lanchedatarde:ok(i%4?'sim':'meio',i%4?'':'Só a fruta'),jantar:ok(ruim?'pulou':'sim')}}}
db[dia(0)]={acordou:'06:35',dormiu:'22:40',ref:{cafedamanha:ok('sim')},agua:{a:{ml:500,n:'Água com gás',h:'09:10'}}};
const junta=(a,b)=>{const o={...a};for(const k in b)if(b[k]===null)delete o[k];else o[k]=b[k]&&typeof b[k]==='object'&&!Array.isArray(b[k])?junta(o[k]||{},b[k]):b[k];return o};
const lista=t=>{const x=new Proxy({},{get:(_,k)=>k==='then'?(f=>f({data:t==='registros'?Object.entries(db).map(([id,dados])=>({id,dados:JSON.parse(JSON.stringify(dados))})):[],count:0,error:null})):()=>x});return x};
const sai=()=>{top.location.href='/app#criar'};
window.supabase={createClient:()=>({from:lista,rpc:async(n,a)=>{if(n==='gravar')db[a.p_id]=junta(db[a.p_id]||{},a.p_patch);return n==='mandar_mensagem'?{error:{message:'demo'}}:{data:false,error:null}},functions:{invoke:async()=>({error:true})},auth:{onAuthStateChange:f=>{setTimeout(()=>f('SIGNED_IN',{user:{id:'demo',email:'voce@exemplo.com'}}),0)},signOut:async()=>sai(),getSession:async()=>({data:{session:null}}),signUp:async()=>sai(),signInWithPassword:async()=>sai()}})};
document.addEventListener('click',e=>{const a=e.target.closest?.('a[href]');if(a&&a.target!=='_blank')e.preventDefault()},true);
const $=s=>document.querySelector(s),z=t=>new Promise(r=>setTimeout(r,t)),pisca=e=>{if(!e)return;e.classList.remove('aqui');void e.offsetWidth;e.classList.add('aqui');setTimeout(()=>e.classList.remove('aqui'),4000)};
const fecha=async()=>{if($('#folha').open){$('#folha').close();await z(120)}},aba=async v=>{await fecha();const b=$(`[data-a=aba][data-v=${v}]`);if(b?.getAttribute('aria-current')!=='page'&&b)b.click();await z(380)};
const rola=(e,b='center')=>{if(e){const r=e.getBoundingClientRect();scrollBy({top:b==='start'?r.top-16:r.top-innerHeight/2+r.height/2,behavior:'smooth'})}};
let vez=0;window.demo={draw(){},async hora(h,m){marca(h,m);await aba('hoje');scrollTo({top:0});this.draw()},
 async mostra(k){const n=++vez,ja=()=>n!==vez;
  if(k==='comida'){await aba('hoje');if(ja())return;scrollTo({top:0,behavior:'smooth'});pisca($('.palco .acoes .p')||$('.palco .p'))}
  if(k==='agua'){await aba('hoje');if(ja())return;const e=$('.ag');rola(e);await z(400);pisca(e?.querySelector('.agc button'))}
  if(k==='semana'){await aba('semana');if(ja())return;scrollTo({top:0});const l=document.querySelectorAll('.caras.gde button');pisca(l[Math.max(0,l.length-2)]||l[0])}
  if(k==='dia'){await aba('semana');if(ja())return;const b=$(`[data-a=diaM][data-v="${dia(1)}"]`)||$('.mes button');if(b&&b.getAttribute('aria-expanded')!=='true')b.click();await z(200);rola($('.cal'),'start')}
  if(k==='visual'||k==='ia'||k==='refeicoes'){await aba('voce');if(ja())return;$(`#tela [data-t=${{visual:'chapeus',ia:'ia',refeicoes:'refeicoes'}[k]}]`)?.click()}
 },
 bolota(){const e=$('.toque .bicho');if(!e||$('#folha').open)return null;const r=e.getBoundingClientRect();return r.bottom<40||r.top>innerHeight-60?null:{x:r.left,y:r.top,w:r.width,h:r.height,k:e.dataset.k.split('-')}},
 vazio(v){document.documentElement.classList.toggle('vazio',v)}};
})();

// Mascote e ícones. Tudo desenhado aqui, sem biblioteca.
let n=0;
const COR={acordado:'#ffc02e',feliz:'#ffc02e',fome:'#ffa62b',foco:'#ff8138',bravo:'#ee4b3c',sono:'#8f9bea',dormindo:'#8f9bea',acabado:'#a3aba4',tampado:'#ffc02e'};
export const NOME={acordado:'tranquilo',feliz:'feliz',fome:'com fome',foco:'determinado',bravo:'bravo',sono:'com sono',dormindo:'dormindo',acabado:'acabado',tampado:'de olhos fechados'};
const olhos=(px=0,py=0,ry=25)=>[68,132].map(x=>`<ellipse cx="${x}" cy="82" rx="22" ry="${ry}" fill="#fff"/><g class="pup"><circle cx="${x+px}" cy="${84+py}" r="12" fill="#1c211d"/><circle cx="${x+px+4}" cy="${79+py}" r="3.6" fill="#fff"/></g>`).join('');
const linha=(d,w=6)=>`<path d="${d}" fill="none" stroke="#1c211d" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const palpebra=(cor,h)=>[68,132].map(x=>`<path d="M${x-25} 54h50v${h}h-50z" fill="${cor}"/>`+linha(`M${x-22} ${54+h}h44`,5)).join('');
export function bicho(h='acordado',cls=''){
 const c=COR[h],id='b'+(++n);let r='';
 if(h==='acordado')r=`<g class="pisca">${olhos()}</g>`+linha('M50 48q16-13 33-5M117 43q17-8 33 5')+linha('M84 122q16 13 32 0');
 if(h==='fome')r=`<g class="pisca">${olhos(0,7)}</g>`+linha('M50 46q16-12 33-4M117 42q17-8 33 4')+`<path d="M76 118q24 10 48 0q-3 28-24 28t-24-28z" fill="#1c211d"/><path d="M92 136q14-10 26-3q-2 24-13 22t-13-19z" fill="#ff6f7d"/>`;
 if(h==='foco')r=`<g class="pisca">${olhos(0,2,21)}</g>`+linha('M42 50l44 13M158 50l-44 13',9)+linha('M82 126h36',7);
 if(h==='feliz')r=linha('M46 88q22-30 44 0M110 88q22-30 44 0',8)+`<path d="M66 108q34 12 68 0q-4 42-34 42t-34-42z" fill="#1c211d"/><path d="M80 140q20-14 40 0q-8 10-20 10t-20-10z" fill="#ff6f7d"/>`;
 if(h==='bravo')r=olhos(3,3,20)+linha('M38 42l52 24M162 42l-52 24',11)+linha('M78 134q22-20 44 0',8);
 if(h==='sono')r=`<g clip-path="url(#${id})">${olhos(0,8)}${palpebra(c,30)}</g>`+`<ellipse cx="100" cy="128" rx="10" ry="13" fill="#1c211d" class="boceja"/>`;
 if(h==='acabado')r=`<g clip-path="url(#${id})">${olhos(0,11)}${palpebra(c,36)}</g>`+linha('M44 114q24 14 46 0M110 114q22 14 46 0',5)+linha('M50 122q18 9 34 0M116 122q18 9 34 0',3)+linha('M72 140q9-9 18 0t18 0t18 0',6)+`<path d="M170 40q14 20 0 26q-14-6 0-26z" fill="#7cc6ef"/>`;
 if(h==='dormindo')r=linha('M48 86q20 14 40 0M112 86q20 14 40 0',7)+linha('M90 122q10 8 20 0')+`<g class="zzz" fill="currentColor" font-weight="900"><text x="170" y="34" font-size="34">z</text><text x="190" y="10" font-size="24">z</text></g>`;
 if(h==='tampado')r=linha('M46 78l36 12l-36 10M154 78l-36 12l36 10',8)+linha('M88 126h24',7);
 return`<svg class="bicho ${cls}" viewBox="-6 -14 224 192" role="img" aria-label="Mascote ${NOME[h]}"><defs><clipPath id="${id}"><ellipse cx="68" cy="82" rx="23" ry="26"/><ellipse cx="132" cy="82" rx="23" ry="26"/></clipPath></defs><ellipse class="sombra" cx="100" cy="171" rx="62" ry="6"/><g class="corpo"><ellipse cx="100" cy="92" rx="94" ry="76" fill="${c}"/>${r}</g></svg>`}
const o=(x,y,g=6,s=1.5)=>`<g fill="var(--olho,var(--carta))"><ellipse cx="${x-g/2}" cy="${y}" rx="${s*.8}" ry="${s}"/><ellipse cx="${x+g/2}" cy="${y}" rx="${s*.8}" ry="${s}"/></g>`;
const dorme=(x,y)=>`<path d="M${x-4} ${y}q1.5 1.5 3 0M${x+1} ${y}q1.5 1.5 3 0" fill="none" stroke="var(--olho,var(--carta))" stroke-width="1.3" stroke-linecap="round"/>`;
const I={
 hoje:'<ellipse cx="12" cy="12.5" rx="10" ry="8.6"/>'+o(12,11.5,6.4,2),
 semana:'<rect x="2" y="12" width="5.4" height="9" rx="2.4"/><rect x="9.3" y="3" width="5.4" height="18" rx="2.4"/><rect x="16.6" y="8" width="5.4" height="13" rx="2.4"/>'+o(12,7,2.6,1),
 voce:'<circle cx="12" cy="7.6" r="5.6"/><path d="M2.6 21.4c0-4.6 4-7 9.4-7s9.4 2.4 9.4 7z"/>'+o(12,7.2,4.2,1.3),
 mais:'<path d="M12 4v16M4 12h16" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>',
 comida:'<path d="M2 11h20c0 6-3.6 9.6-10 9.6S2 17 2 11z"/><path d="M8 8c-1.400-1.600 1.400-2.600 0-4.400M13 8c-1.400-1.600 1.400-2.600 0-4.400" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'+o(12,14.6,5.4),
 treino:'<path d="M7.6 9.600C6 5 7.600 2.400 12 2.400S18 5 16.400 9.600" fill="none" stroke="currentColor" stroke-width="2.800" stroke-linecap="round"/><path d="M12 7.400c5 0 8.600 3 8.600 7.200 0 3-1.400 5-3 7H6.400c-1.600-2-3-4-3-7 0-4.200 3.600-7.200 8.600-7.200z"/>'+o(12,14,5.6,1.7),
 sono:'<path d="M20.600 15.400A9.600 9.600 0 1 1 11 2.600a7.800 7.800 0 0 0 9.600 12.800z"/>'+dorme(8.400,14.400),
 acordar:'<path d="M3.600 18a8.400 8.400 0 0 1 16.800 0z"/><path d="M12 6V3M4.800 8.800L2.800 6.800M19.200 8.800l2-2M2 21.400h20" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/>'+o(12,14.800,5),
 esporte:'<circle cx="12" cy="12" r="10"/><path d="M2.400 9.400c6 2.600 13.200 2.600 19.200 0" fill="none" stroke="var(--olho,var(--carta))" stroke-width="1.400"/>'+o(12,14.800,5.400),
 relogio:'<path d="M8 6.400L8.600 2h6.800l.6 4.400M8 17.600l.6 4.400h6.800l.6-4.400" /><rect x="5" y="5.400" width="14" height="13.200" rx="4.600"/>'+o(12,11.600,5.400),
 aviso:'<path d="M12 2.600c4.200 0 6.800 3 6.800 7.200 0 4 1 5.600 2.600 7.600H2.600c1.600-2 2.600-3.600 2.600-7.600 0-4.200 2.600-7.200 6.800-7.200z"/><path d="M9 19.600a3 3 0 0 0 6 0z"/>'+o(12,10.600,5.200),
 tema:'<path d="M12 2a10 10 0 1 0 0 20z"/><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/>',
 ia:'<path d="M4 4.400h16a2.400 2.400 0 0 1 2.400 2.400v8.400a2.400 2.400 0 0 1-2.400 2.400h-7.200L7 21.800v-4.200H4a2.400 2.400 0 0 1-2.400-2.400V6.800A2.400 2.400 0 0 1 4 4.400z"/>'+o(12,11,6,1.700),
 ok:'<path d="M5 12.600l4.600 4.600L19.200 7" fill="none" stroke="currentColor" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round"/>',
 seta:'<path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>',
 volta:'<path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>',
 fecha:'<path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.800" stroke-linecap="round"/>'};
export const icone=(k,c='')=>`<svg class="ic ${c}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${I[k]||I.hoje}</svg>`;
const F={acordado:['Tudo sob controle. Por enquanto.','Estou de olho no relógio por você.','Dia bom. Vamos manter assim.'],
fome:['Ouvi dizer que tem comida.','Minha barriga roncou. E eu nem tenho barriga.','Come aí e me conta.'],
foco:['Bora. Sem drama, só vai.','O treino não se faz sozinho. Eu tentei.','Dez minutos já contam.'],
feliz:['Aí sim!','Estou orgulhoso. Não espalha.','Mais um. Que fase!'],
bravo:['Ei. Esqueceu de mim?','Estou bravo. Passa se você marcar.','Eu vi que o horário passou.'],
sono:['A cama está com saudade.','Só mais um vídeo? Sei.','Meus olhos já estão fechando.'],
acabado:['Olha o meu estado.','Eu só queria dormir.','Apaga a luz, pelo amor.'],
dormindo:['Zzz. Volta mais tarde.','Shhh.','Cinco minutinhos.']};
export const frase=(h,i)=>F[h][i%F[h].length];

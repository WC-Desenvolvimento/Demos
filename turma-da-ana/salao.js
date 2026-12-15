/* Turma da Ana — Salão da Ana: maquiagem, cabelos, acessórios, roupas e sapatos */
'use strict';
{
const TH=window.TH,{$,$$,pop,speak,party,toast,rnd}=TH;
const LS={get(k,d){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const INK='#2E2440',SKIN='#F3C29C',SKIN2='#E7A985';
const ST=(w=4)=>`stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;

/* ---------- opções ---------- */
const HAIRC={castanho:'#7A4524',preto:'#2B1D16',loiro:'#F2C14E',ruivo:'#D2562B',rosa:'#FF7EB9',roxo:'#9B5DE5',azul:'#4FB3F0',verde:'#4CC764',arco:'url(#sArco)'};
const CORES=['#FF4D4D','#FF85C0','#FF9F1C','#FFD60A','#4CC764','#21A35A','#4FB3F0','#3D5AFE','#9B5DE5','#FFFFFF','#2B2B2B','#C98B4E'];
const MAKE={
  blush:{n:'Blush',cores:['#FF8FB1','#FF9F7A','#E88BFF','#FF5C8A']},
  batom:{n:'Batom',cores:['#E8344E','#FF5FA2','#B5179E','#FF8A5B','#C9184A']},
  sombra:{n:'Sombra',cores:['#7FD3FF','#B98CFF','#FF9ED2','#FFD166','#7BE495','#FFFFFF']},
  glitter:{n:'Brilhos',cores:['#FFD60A','#FF85C0','#4FB3F0','#9B5DE5','#FFFFFF']},
  lenco:{n:'Lencinho',cores:[]}};
const OPT={
  cabelo:[['cacheado','Cacheado'],['liso','Liso'],['rabo','Rabo de cavalo'],['trancas','Tranças'],['coque','Coque'],['curto','Curtinho'],['sereia','Ondas de sereia']],
  enfeite:[['laco','Laço'],['tiara','Tiara'],['coroa','Coroa'],['flor','Flor'],['gatinho','Orelhas de gatinho'],['unicornio','Unicórnio'],['oculos','Óculos de coração'],['nada','Sem enfeite']],
  roupa:[['pera','Blusa da pêra'],['princesa','Princesa'],['sereia','Sereia'],['fada','Fada'],['bailarina','Bailarina'],['pijama','Pijama'],['esporte','Esporte'],['festa','Vestido de festa'],['jardineira','Jardineira'],['abelhinha','Abelhinha'],['inverno','Casaco de inverno'],['praia','Maiô de praia'],['super','Super-heroína']],
  sapato:[['tenis','Tênis'],['sapatilha','Sapatilha'],['bota','Botinha'],['sandalia','Sandália'],['pantufa','Pantufa'],['chinelo','Chinelo'],['galocha','Galocha'],['boneca','Sapato de boneca'],['patins','Patins'],['cristal','Sapatinho de cristal']],
  carinha:[['feliz','Feliz'],['risada','Risada'],['piscadinha','Piscadinha'],['beijinho','Beijinho'],['surpresa','Surpresa']]};
const PRECO={'cabelo:trancas':10,'cabelo:coque':10,'cabelo:curto':15,'cabelo:sereia':30,
  'cor:rosa':10,'cor:roxo':10,'cor:azul':10,'cor:verde':10,'cor:arco':25,
  'enfeite:flor':8,'enfeite:gatinho':12,'enfeite:oculos':15,'enfeite:coroa':20,'enfeite:unicornio':25,
  'roupa:bailarina':15,'roupa:fada':20,'roupa:princesa':25,'roupa:sereia':30,'roupa:festa':20,'roupa:jardineira':12,'roupa:abelhinha':18,'roupa:inverno':15,'roupa:praia':12,'roupa:super':30,
  'sapato:sandalia':8,'sapato:bota':10,'sapato:pantufa':10,'sapato:chinelo':6,'sapato:galocha':12,'sapato:boneca':10,'sapato:patins':20,'sapato:cristal':25,
  'carinha:piscadinha':6,'carinha:beijinho':8,'carinha:surpresa':6,
  'make:sombra':10,'make:glitter':15,'make:cilios':12};
/* nas cores de maquiagem, as duas primeiras são de graça e as outras custam 5 */
Object.entries({blush:['#FF8FB1','#FF9F7A','#E88BFF','#FF5C8A'],batom:['#E8344E','#FF5FA2','#B5179E','#FF8A5B','#C9184A'],sombra:['#7FD3FF','#B98CFF','#FF9ED2','#FFD166','#7BE495','#FFFFFF'],glitter:['#FFD60A','#FF85C0','#4FB3F0','#9B5DE5','#FFFFFF']}).forEach(([k,cs])=>cs.slice(2).forEach(c=>PRECO['mc:'+k+':'+c]=5));
const NOMES={trancas:'as tranças',coque:'o coque',curto:'o cabelo curtinho',sereia:'o visual de sereia',rosa:'o cabelo rosa',roxo:'o cabelo roxo',azul:'o cabelo azul',verde:'o cabelo verde',arco:'o cabelo arco-íris',flor:'a flor',gatinho:'as orelhas de gatinho',oculos:'os óculos de coração',coroa:'a coroa',unicornio:'o chifre de unicórnio',bailarina:'a roupa de bailarina',fada:'a roupa de fada',princesa:'o vestido de princesa',festa:'o vestido de festa',jardineira:'a jardineira',abelhinha:'a fantasia de abelhinha',inverno:'o casaco de inverno',praia:'o maiô de praia',super:'a roupa de super-heroína',sandalia:'a sandália',bota:'a botinha',pantufa:'a pantufa',chinelo:'o chinelo',galocha:'a galocha',boneca:'o sapato de boneca',patins:'os patins',cristal:'o sapatinho de cristal',piscadinha:'a piscadinha',beijinho:'o beijinho',surpresa:'a carinha de surpresa',glitter:'os brilhos',cilios:'os cílios',mc:'essa cor'};
let LOJA=LS.get('ana-salao-loja',[]);
const carteira=()=>{try{return +JSON.parse(localStorage.getItem('ana-estrelas')||'0')||0}catch(e){return 0}};
const pagar=n=>{try{localStorage.setItem('ana-estrelas',JSON.stringify(Math.max(0,carteira()-n)))}catch(e){}};
const preco=k=>LOJA.includes(k)?0:(PRECO[k]||0);
const TABS=[['make','Maquiagem','💄'],['cabelo','Cabelo','💇‍♀️'],['enfeite','Enfeites','🎀'],['roupa','Roupas','👗'],['sapato','Sapatos','👟'],['carinha','Carinha','😊']];
const nomeDe=(k)=>{const [c,v,x]=k.split(':');if(c==='mc')return NOMES.mc;if(c==='roupa'&&v==='sereia')return'a roupa de sereia';if(c==='make'&&v==='sombra')return'a sombra';return NOMES[v]||v};
const BASE={cabelo:'cacheado',cabeloCor:'castanho',enfeite:'laco',enfeiteCor:'#21A35A',roupa:'pera',roupaCor:'#4CC764',sapato:'tenis',sapatoCor:'#FF85C0',carinha:'feliz',
  mk:{blush:0,blushC:'#FF8FB1',batom:0,batomC:'#E8344E',sombra:0,sombraC:'#7FD3FF'},cilios:false,brilhos:[]};
let S=Object.assign({},BASE,LS.get('ana-salao',{}));S.mk=Object.assign({},BASE.mk,S.mk||{});S.brilhos=S.brilhos||[];
const save=()=>LS.set('ana-salao',S);
let tab='make',tool='blush',toolC=MAKE.blush.cores[0];

/* ---------- desenho da Ana (camadas) ---------- */
const shade=(h,f)=>{if(!h||h[0]!=='#')return h;let n=parseInt(h.slice(1),16),r=n>>16,g=n>>8&255,b=n&255;r=Math.max(0,Math.min(255,Math.round(r*f)));g=Math.max(0,Math.min(255,Math.round(g*f)));b=Math.max(0,Math.min(255,Math.round(b*f)));return'#'+((1<<24)|(r<<16)|(g<<8)|b).toString(16).slice(1)};
function scallop(pts,size,fill,w=4){const P=[];for(let i=0;i<pts.length;i++){const [x0,y0]=pts[i],[x1,y1]=pts[(i+1)%pts.length];const m=Math.max(1,Math.round(Math.hypot(x1-x0,y1-y0)/size));for(let j=0;j<m;j++)P.push([x0+(x1-x0)*j/m,y0+(y1-y0)*j/m])}
  let d=`M${P[0][0].toFixed(1)} ${P[0][1].toFixed(1)}`;for(let i=0;i<P.length;i++){const [x0,y0]=P[i],[x1,y1]=P[(i+1)%P.length];const r=(Math.hypot(x1-x0,y1-y0)*.58).toFixed(1);d+=`A${r} ${r} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`}
  return`<path d="${d}Z" fill="${fill}" ${ST(w)}/>`}
const star=(cx,cy,R,r,fill,w=2.5)=>{let p=[];for(let k=0;k<10;k++){const a=Math.PI/5*k-Math.PI/2,q=k%2?r:R;p.push((cx+q*Math.cos(a)).toFixed(1)+','+(cy+q*Math.sin(a)).toFixed(1))}return`<polygon points="${p.join(' ')}" fill="${fill}" ${ST(w)}/>`};
const heart=(cx,cy,s,fill,w=2.5)=>`<path d="M${cx} ${cy+s*.9}C${cx-s*1.4} ${cy-s*.1} ${cx-s*.8} ${cy-s*1.1} ${cx} ${cy-s*.45}C${cx+s*.8} ${cy-s*1.1} ${cx+s*1.4} ${cy-s*.1} ${cx} ${cy+s*.9}Z" fill="${fill}" ${ST(w)}/>`;

function hairBack(){const c=HAIRC[S.cabeloCor]||S.cabeloCor;
  switch(S.cabelo){
  case'cacheado':return scallop([[200,44],[238,48],[268,66],[284,98],[290,138],[292,182],[290,232],[276,262],[248,250],[230,200],[170,200],[152,250],[124,262],[110,232],[108,182],[110,138],[116,98],[132,66],[162,48]],21,c);
  case'liso':return`<path d="M200 50C120 50 108 110 110 170L104 290Q150 300 170 280L172 196H228L230 280Q250 300 296 290L290 170C292 110 280 50 200 50Z" fill="${c}" ${ST()}/><path d="M130 200L126 280M270 200L274 280" stroke="${shade(c,.75)}" stroke-width="3" fill="none"/>`;
  case'rabo':return scallop([[250,70],[290,60],[318,84],[322,130],[312,180],[300,214],[284,190],[282,140],[270,100]],18,c)+`<ellipse cx="200" cy="112" rx="70" ry="66" fill="${c}" ${ST()}/><circle cx="262" cy="74" r="9" fill="#FF85C0" ${ST(3)}/>`;
  case'trancas':{let s=`<ellipse cx="200" cy="112" rx="70" ry="66" fill="${c}" ${ST()}/>`;[146,254].forEach(x=>{for(let i=0;i<6;i++)s+=`<ellipse cx="${x+(x<200?-6:6)}" cy="${170+i*20}" rx="${15-i}" ry="13" fill="${c}" ${ST(3.5)}/>`;s+=`<circle cx="${x+(x<200?-6:6)}" cy="292" r="7" fill="#FF85C0" ${ST(3)}/><path d="M${x+(x<200?-12:0)} 298l6 18 6-18" fill="${c}" ${ST(3)}/>`});return s}
  case'coque':return`<ellipse cx="200" cy="112" rx="70" ry="66" fill="${c}" ${ST()}/>`+scallop([[200,8],[226,14],[236,36],[226,58],[200,64],[174,58],[164,36],[174,14]],14,c,3.5);
  case'curto':return scallop([[200,46],[240,52],[272,78],[284,118],[282,168],[266,192],[200,186],[134,192],[118,168],[116,118],[128,78],[160,52]],20,c);
  case'sereia':{return`<path d="M200 48C118 48 104 110 106 170C104 220 94 260 110 300C122 322 98 340 120 350C140 340 150 320 160 300C166 260 168 220 172 196H228C232 220 234 260 240 300C250 320 260 340 280 350C302 340 278 322 290 300C306 260 296 220 294 170C296 110 282 48 200 48Z" fill="${c}" ${ST()}/><path d="M124 220Q114 260 128 290M276 220Q286 260 272 290" stroke="${shade(c,.75)}" stroke-width="3" fill="none"/>`}}
  return''}
function hairFront(){const c=HAIRC[S.cabeloCor]||S.cabeloCor;
  if(S.cabelo==='curto')return`<path d="M141 120C134 72 168 54 200 54C232 54 266 72 259 120C250 100 236 88 218 84Q200 96 182 84C164 88 150 100 141 120Z" fill="${c}" ${ST()}/>`;
  return`<path d="M141 116C136 74 168 56 200 56C232 56 264 74 259 116C250 94 230 82 206 84Q201 85 200 90Q199 85 194 84C170 82 150 94 141 116Z" fill="${c}" ${ST()}/><path d="M170 66Q176 74 174 82M230 66Q224 74 226 82" stroke="${shade(c,.7)}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`}

function enfeite(){const c=S.enfeiteCor,d=shade(c,.8);
  switch(S.enfeite){
  case'laco':return`<path d="M192 40C170 10 138 18 144 42C148 62 176 56 192 46Z" fill="${c}" ${ST()}/><path d="M208 40C230 10 262 18 256 42C252 62 224 56 208 46Z" fill="${c}" ${ST()}/><path d="M156 34Q170 38 182 42M244 34Q230 38 218 42" stroke="${d}" stroke-width="3" fill="none"/><ellipse cx="200" cy="43" rx="12" ry="11" fill="${d}" ${ST()}/>`;
  case'tiara':return`<path d="M142 84Q200 40 258 84" fill="none" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M142 84Q200 40 258 84" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/>${[160,180,200,220,240].map((x,i)=>`<circle cx="${x}" cy="${[70,59,55,59,70][i]}" r="${i===2?7:5}" fill="#fff" ${ST(2)}/>`).join('')}`;
  case'coroa':return`<path d="M156 66L150 26L174 46L200 16L226 46L250 26L244 66Z" fill="#FFD60A" ${ST()}/><circle cx="200" cy="50" r="7" fill="${c}" ${ST(2.5)}/><circle cx="172" cy="56" r="5" fill="${c}" ${ST(2)}/><circle cx="228" cy="56" r="5" fill="${c}" ${ST(2)}/>`;
  case'flor':return[0,72,144,216,288].map(a=>`<ellipse cx="248" cy="52" rx="10" ry="17" transform="rotate(${a} 248 66)" fill="${c}" ${ST(3)}/>`).join('')+`<circle cx="248" cy="66" r="9" fill="#FFD60A" ${ST(3)}/>`;
  case'gatinho':return`<path d="M146 78L148 30L186 58Z" fill="${c}" ${ST()}/><path d="M254 78L252 30L214 58Z" fill="${c}" ${ST()}/><path d="M154 64L156 44L172 58ZM246 64L244 44L228 58Z" fill="#FFB3CF"/>`;
  case'unicornio':return`<path d="M190 58L200 4L210 58Z" fill="#FFE27A" ${ST()}/><path d="M194 44L206 38M192 30L204 24" stroke="${INK}" stroke-width="3"/>`+[[166,54,'#FF85C0'],[234,54,'#9B5DE5']].map(([x,y,f])=>`<circle cx="${x}" cy="${y}" r="10" fill="${f}" ${ST(3)}/><circle cx="${x+(x<200?-12:12)}" cy="${y+6}" r="8" fill="${f==='#FF85C0'?'#FFD60A':'#4FB3F0'}" ${ST(3)}/>`).join('');
  case'oculos':return'';}
  return''}
function oculos(){if(S.enfeite!=='oculos')return'';return heart(176,126,20,S.enfeiteCor+'99',4)+heart(224,126,20,S.enfeiteCor+'99',4)+`<path d="M190 120Q200 114 210 120M152 118L140 112M248 118L260 112" stroke="${INK}" stroke-width="4" fill="none"/>`}

function face(){const m=S.mk,ca=S.carinha;let s='';
  s+=`<circle cx="140" cy="128" r="11" fill="${SKIN}" ${ST()}/><circle cx="260" cy="128" r="11" fill="${SKIN}" ${ST()}/>`;
  s+=`<ellipse cx="200" cy="122" rx="60" ry="56" fill="${SKIN}" ${ST()}/>`;
  /* sombra (pálpebras) */
  s+=`<g id="zSombra" opacity="${m.sombra}"><ellipse cx="176" cy="110" rx="17" ry="10" fill="${m.sombraC}"/><ellipse cx="224" cy="110" rx="17" ry="10" fill="${m.sombraC}"/></g>`;
  s+=`<circle cx="140" cy="142" r="3.5" fill="#FFD60A" ${ST(2)}/><circle cx="260" cy="142" r="3.5" fill="#FFD60A" ${ST(2)}/>`;
  s+=`<path d="M164 98Q176 91 188 97M212 97Q224 91 236 98" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  const olho=(x,tipo)=>{if(tipo==='fechado')return`<path d="M${x-12} 124Q${x} 112 ${x+12} 124" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    const big=tipo==='grande'?1.15:1;let o=`<ellipse cx="${x}" cy="124" rx="${13*big}" ry="${15*big}" fill="#fff" ${ST(3)}/><ellipse cx="${x}" cy="126" rx="${9.5*big}" ry="${11*big}" fill="#6B3A1E"/><ellipse cx="${x}" cy="127" rx="${6*big}" ry="${7*big}" fill="${INK}"/><circle cx="${x+4}" cy="120" r="3.6" fill="#fff"/><circle cx="${x-3}" cy="131" r="1.8" fill="#fff"/>`;
    const sg=x<200?-1:1;o+=`<path d="M${x+sg*12} 116L${x+sg*18} 111" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
    if(S.cilios)o+=`<path d="M${x-12} 113L${x-16} 104M${x-5} 110L${x-6} 100M${x+3} 110L${x+4} 100M${x+11} 113L${x+15} 104" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`;return o};
  if(ca==='risada')s+=olho(176,'fechado')+olho(224,'fechado');
  else if(ca==='piscadinha')s+=olho(176,'aberto')+olho(224,'fechado');
  else if(ca==='surpresa')s+=olho(176,'grande')+olho(224,'grande');
  else if(ca==='beijinho')s+=olho(176,'fechado')+olho(224,'fechado');
  else s+=olho(176,'aberto')+olho(224,'aberto');
  s+=`<path d="M195 145Q200 150 205 145" stroke="${SKIN2}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  /* blush */
  s+=`<g id="zBlush" opacity="${m.blush?.2+m.blush*.8:.16}"><ellipse cx="160" cy="148" rx="13" ry="8" fill="${m.blush?m.blushC:'#FFB3B3'}"/><ellipse cx="240" cy="148" rx="13" ry="8" fill="${m.blush?m.blushC:'#FFB3B3'}"/></g>`;
  /* boca (o batom pinta a boca) */
  const lip=m.batom?m.batomC:'#E86A6A',lo=m.batom?(.55+m.batom*.45):1;
  if(ca==='risada')s+=`<path id="zBoca" d="M178 155Q200 160 222 155Q220 182 200 182Q180 182 178 155Z" fill="#9E2A3A" ${ST(3.5)}/><path d="M184 157Q200 161 216 157L214 163Q200 165 186 163Z" fill="#fff"/><path d="M188 173Q200 167 212 173Q200 180 188 173Z" fill="#FF7A8A"/>`+(m.batom?`<path d="M178 155Q200 160 222 155Q220 182 200 182Q180 182 178 155Z" fill="none" stroke="${lip}" stroke-width="5" opacity="${lo}"/>`:'');
  else if(ca==='beijinho')s+=`<g id="zBoca"><ellipse cx="200" cy="164" rx="9" ry="8" fill="${lip}" opacity="${lo}" ${ST(3)}/><path d="M194 164h12" stroke="${INK}" stroke-width="2"/></g>`+heart(246,168,9,'#FF5C8A',2);
  else if(ca==='surpresa')s+=`<ellipse id="zBoca" cx="200" cy="166" rx="10" ry="12" fill="#9E2A3A" ${ST(3.5)}/>`+(m.batom?`<ellipse cx="200" cy="166" rx="10" ry="12" fill="none" stroke="${lip}" stroke-width="5" opacity="${lo}"/>`:'');
  else s+=`<g id="zBoca"><path d="M182 157Q200 162 218 157Q214 176 200 176Q186 176 182 157Z" fill="${m.batom?lip:'#B8384A'}" opacity="${m.batom?lo:1}" ${ST(3.5)}/><path d="M186 158Q200 163 214 158L212 163Q200 166 188 163Z" fill="#fff"/></g>`;
  /* brilhos colados no rosto */
  s+=S.brilhos.map(([x,y,t,c])=>t===0?star(x,y,7,3,c,1.5):t===1?heart(x,y,6,c,1.5):`<path d="M${x} ${y-8}L${x+2.5} ${y-2.5}L${x+8} ${y}L${x+2.5} ${y+2.5}L${x} ${y+8}L${x-2.5} ${y+2.5}L${x-8} ${y}L${x-2.5} ${y-2.5}Z" fill="${c}" ${ST(1.2)}/>`).join('');
  return s}

function pernas(){if(S.roupa==='sereia')return'';
  const p=S.roupa==='pijama'?S.roupaCor:S.roupa==='inverno'?'#5B4B8A':SKIN;let s='';
  [[184,182],[216,218]].forEach(([x0,x1])=>{s+=`<path d="M${x0-11} 296L${x1-11} 346L${x1+11} 346L${x0+11} 296Z" fill="${p}" ${ST()}/>`});
  if(S.roupa==='pijama')s+=[178,214,190].map((x,i)=>star(x,306+i*14,5,2.2,'#FFD60A',1.5)).join('');
  else s+=`<path d="M171 332h22v14h-22zM207 332h22v14h-22z" fill="#fff" ${ST(3)}/>`;
  return s}
function sapatos(){if(S.roupa==='sereia')return'';const c=S.sapatoCor,d=shade(c,.75);let s='';
  [182,218].forEach(x=>{const g=x<200?-1:1;
    switch(S.sapato){
    case'tenis':s+=`<path d="M${x-15} 344H${x+15}Q${x+g*30} 348 ${x+g*30} 362Q${x+g*30} 370 ${x+g*20} 370H${x-g*14}Q${x-g*20} 370 ${x-g*19} 358Q${x-g*18} 346 ${x-15} 344Z" fill="#fff" ${ST()}/><path d="M${x-g*19} 363H${x+g*30}" stroke="${c}" stroke-width="5"/><path d="M${x-15} 344H${x+15}Q${x+g*24} 346 ${x+g*26} 354L${x-g*4} 356Z" fill="${c}" ${ST(3)}/>`;break;
    case'sapatilha':s+=`<path d="M${x-14} 352Q${x+g*30} 346 ${x+g*28} 362Q${x+g*24} 370 ${x} 370Q${x-g*20} 370 ${x-14} 352Z" fill="${c}" ${ST()}/>`+(g>0?'':'')+`<circle cx="${x+g*8}" cy="352" r="5" fill="${d}" ${ST(2)}/>`;break;
    case'bota':s+=`<path d="M${x-14} 318H${x+14}L${x+14} 350Q${x+g*30} 352 ${x+g*30} 362Q${x+g*30} 370 ${x+g*20} 370H${x-g*14}L${x-14} 370Z" fill="${c}" ${ST()}/><path d="M${x-16} 316H${x+16}V328H${x-16}Z" fill="#fff" ${ST(3)}/>`;break;
    case'sandalia':s+=`<path d="M${x-16} 364H${x+g*30}V370H${x-16}Z" fill="${d}" ${ST(3)}/><path d="M${x-12} 364L${x+g*10} 346M${x+12} 364L${x-g*4} 348" stroke="${c}" stroke-width="5" stroke-linecap="round"/><circle cx="${x+g*4}" cy="350" r="5" fill="#FFD60A" ${ST(2)}/>`;break;
    case'chinelo':s+=`<path d="M${x-16} 366Q${x+g*8} 360 ${x+g*32} 366Q${x+g*34} 372 ${x+g*28} 372H${x-12}Q${x-18} 372 ${x-16} 366Z" fill="${c}" ${ST(3)}/><path d="M${x-8} 366L${x+g*6} 350L${x+g*20} 366" stroke="${d}" stroke-width="5" fill="none" stroke-linecap="round"/>`;break;
    case'galocha':s+=`<path d="M${x-15} 312H${x+15}L${x+15} 348Q${x+g*32} 350 ${x+g*32} 362Q${x+g*32} 372 ${x+g*20} 372H${x-g*15}L${x-15} 372Z" fill="${c}" ${ST()}/><path d="M${x-17} 310H${x+17}V320H${x-17}Z" fill="${d}" ${ST(3)}/><path d="M${x-g*6} 326V352" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/><circle cx="${x+g*4}" cy="336" r="5" fill="#FFD60A" ${ST(2)}/>`;break;
    case'boneca':s+=`<path d="M${x-14} 352Q${x+g*30} 344 ${x+g*30} 362Q${x+g*26} 372 ${x} 372Q${x-g*20} 372 ${x-14} 352Z" fill="${c}" ${ST()}/><path d="M${x-12} 352Q${x} 342 ${x+12} 352" stroke="${INK}" stroke-width="7" fill="none"/><path d="M${x-12} 352Q${x} 342 ${x+12} 352" stroke="${d}" stroke-width="3" fill="none"/><circle cx="${x+g*10}" cy="350" r="3.5" fill="#FFD60A" ${ST(1.5)}/>`;break;
    case'patins':s+=`<path d="M${x-15} 322H${x+15}L${x+15} 348Q${x+g*30} 350 ${x+g*30} 360L${x-g*15} 362Z" fill="${c}" ${ST()}/><path d="M${x-g*14} 362H${x+g*30}V368H${x-g*14}Z" fill="${d}" ${ST(3)}/><circle cx="${x-g*6}" cy="374" r="7" fill="#FFD60A" ${ST(3)}/><circle cx="${x+g*20}" cy="374" r="7" fill="#FFD60A" ${ST(3)}/><path d="M${x-8} 330H${x+8}M${x-8} 338H${x+8}" stroke="#fff" stroke-width="3"/>`;break;
    case'cristal':s+=`<path d="M${x-14} 352Q${x+g*30} 344 ${x+g*30} 362Q${x+g*26} 372 ${x} 372Q${x-g*20} 372 ${x-14} 352Z" fill="#CDEFFF" opacity=".9" ${ST()}/><path d="M${x+g*20} 360L${x+g*22} 372" stroke="${INK}" stroke-width="5"/><path d="M${x-g*4} 356L${x+g*12} 354" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`+star(x+g*14,346,6,2.6,'#FFF3A0',1.5);break;
    case'pantufa':s+=`<ellipse cx="${x+g*6}" cy="360" rx="26" ry="14" fill="${c}" ${ST()}/><circle cx="${x+g*18}" cy="350" r="6" fill="#fff" ${ST(2)}/><circle cx="${x+g*6}" cy="350" r="6" fill="#fff" ${ST(2)}/><circle cx="${x+g*14}" cy="360" r="3" fill="${INK}"/>`;break}});
  return s}
function bracos(){let s='';[[156,192,134,252],[244,192,266,252]].forEach(([sx,sy,hx,hy])=>{const a=Math.atan2(hy-sy,hx-sx),nx=-Math.sin(a)*12,ny=Math.cos(a)*12;
  s+=`<path d="M${sx+nx} ${sy+ny}L${hx+nx} ${hy+ny}L${hx-nx} ${hy-ny}L${sx-nx} ${sy-ny}Z" fill="${S.roupa==='pijama'||S.roupa==='inverno'?S.roupaCor:S.roupa==='super'?shade(S.roupaCor,.8):SKIN}" ${ST()}/><circle cx="${hx}" cy="${hy}" r="14" fill="${SKIN}" ${ST()}/>`});return s}
function asas(){if(S.roupa==='super')return`<path d="M160 188Q120 290 132 372Q200 392 268 372Q280 290 240 188Z" fill="#E8344E" ${ST()}/>`;
  if(S.roupa==='abelhinha')return`<g opacity=".9"><ellipse cx="140" cy="200" rx="34" ry="22" transform="rotate(-25 140 200)" fill="#E3F6FF" ${ST(3.5)}/><ellipse cx="260" cy="200" rx="34" ry="22" transform="rotate(25 260 200)" fill="#E3F6FF" ${ST(3.5)}/></g>`;
  if(S.roupa!=='fada')return'';const c=S.roupaCor;return`<g opacity=".85"><ellipse cx="128" cy="170" rx="50" ry="34" transform="rotate(-30 128 170)" fill="#E3F6FF" ${ST(3.5)}/><ellipse cx="272" cy="170" rx="50" ry="34" transform="rotate(30 272 170)" fill="#E3F6FF" ${ST(3.5)}/><ellipse cx="140" cy="226" rx="30" ry="20" transform="rotate(30 140 226)" fill="${c}55" ${ST(3.5)}/><ellipse cx="260" cy="226" rx="30" ry="20" transform="rotate(-30 260 226)" fill="${c}55" ${ST(3.5)}/></g>`}
function roupa(){const c=S.roupaCor,d=shade(c,.78),l=shade(c,1.25);
  const blusa=(cor,manga)=>`<path d="M160 186Q200 178 240 186L248 242H152Z" fill="${cor}" ${ST()}/><path d="M182 184Q200 196 218 184" stroke="${INK}" stroke-width="3" fill="none"/>`+(manga?`<ellipse cx="154" cy="194" rx="19" ry="16" transform="rotate(-20 154 194)" fill="${manga}" ${ST()}/><ellipse cx="246" cy="194" rx="19" ry="16" transform="rotate(20 246 194)" fill="${manga}" ${ST()}/>`:'');
  switch(S.roupa){
  case'pera':return`<path d="M156 236H244L276 302Q266 312 246 306Q223 316 200 308Q177 316 154 306Q134 312 124 302Z" fill="${c}" ${ST()}/>`+[[176,258,8],[214,254,7],[196,282,9],[232,282,8],[160,290,7],[246,262,6]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${l}" ${ST(2.5)}/>`).join('')+`<path d="M156 236H244L246 246H154Z" fill="${d}" ${ST(3)}/>`+blusa('#fff','#fff')+`<path d="M200 200C190 200 192 212 186 218C178 228 186 240 200 240C214 240 222 228 214 218C208 212 210 200 200 200Z" fill="#B5D334" ${ST(3)}/><path d="M203 196Q214 188 220 194Q212 202 203 196Z" fill="#4CC764" ${ST(2.5)}/>`;
  case'princesa':return`<path d="M160 232H240Q300 300 316 366Q200 384 84 366Q100 300 160 232Z" fill="${c}" ${ST()}/><path d="M130 300Q160 312 200 300Q240 312 270 300M108 340Q150 356 200 342Q250 356 292 340" stroke="${d}" stroke-width="4" fill="none"/>`+[[150,330],[250,330],[200,356],[180,316],[222,316]].map(([x,y])=>star(x,y,6,2.6,'#FFF3A0',1.5)).join('')+blusa(c,l)+`<path d="M170 238Q200 250 230 238" stroke="#FFD60A" stroke-width="5" fill="none"/>`+heart(200,214,10,l,2.5);
  case'sereia':return`<path d="M160 236H240Q252 300 226 350Q216 366 200 372Q184 366 174 350Q148 300 160 236Z" fill="${c}" ${ST()}/>`+[0,1,2,3].map(i=>`<path d="M${170+i*3} ${262+i*24}Q${185} ${272+i*24} 200 ${262+i*24}Q${215} ${272+i*24} ${230-i*3} ${262+i*24}" stroke="${d}" stroke-width="3" fill="none"/>`).join('')+`<path d="M200 366Q168 360 150 384Q178 392 200 376Q222 392 250 384Q232 360 200 366Z" fill="${l}" ${ST()}/>`+`<path d="M160 186Q200 178 240 186L244 236H156Z" fill="${SKIN}" ${ST()}/>`+`<path d="M164 200Q176 186 192 200Q184 214 164 206Z" fill="#FF9ECF" ${ST(3)}/><path d="M236 200Q224 186 208 200Q216 214 236 206Z" fill="#FF9ECF" ${ST(3)}/><path d="M156 234H244" stroke="${d}" stroke-width="8"/>`;
  case'fada':return scallop([[160,232],[240,232],[262,270],[278,300],[200,306],[122,300],[138,270]],22,c)+blusa(c,'#E3F6FF')+[[170,270],[230,270],[200,290]].map(([x,y])=>star(x,y,6,2.6,'#FFF3A0',1.5)).join('');
  case'bailarina':return scallop([[150,236],[250,236],[290,268],[250,286],[200,282],[150,286],[110,268]],16,l)+scallop([[156,236],[244,236],[272,262],[200,272],[128,262]],14,c)+`<path d="M160 186Q200 178 240 186L246 242H154Z" fill="${c}" ${ST()}/><path d="M176 186V176M224 186V176" stroke="${c}" stroke-width="6"/>`+heart(200,212,9,'#fff',2);
  case'pijama':return blusa(c,c)+[[178,206],[222,210],[200,228],[170,232],[232,232]].map(([x,y])=>star(x,y,6,2.6,'#FFD60A',1.5)).join('')+`<path d="M152 238H248L250 300H150Z" fill="${c}" ${ST()}/><path d="M200 252V300" stroke="${INK}" stroke-width="3"/>`;
  case'festa':return`<path d="M160 232H240Q284 268 296 318Q270 330 250 318Q226 332 200 320Q174 332 150 318Q130 330 104 318Q116 268 160 232Z" fill="${c}" ${ST()}/><path d="M112 306Q130 320 150 310Q174 324 200 312Q226 324 250 310Q270 320 288 306" stroke="${l}" stroke-width="6" fill="none"/>`+blusa(c,l)+`<path d="M200 232C180 214 160 224 168 240C176 252 192 246 200 238C208 246 224 252 232 240C240 224 220 214 200 232Z" fill="${l}" ${ST(3)}/><circle cx="200" cy="236" r="6" fill="${d}" ${ST(2.5)}/>`+[[150,290],[250,290],[200,300]].map(([x,y])=>star(x,y,5,2.2,'#fff',1.5)).join('');
  case'jardineira':return blusa('#fff','#fff')+`<path d="M156 244H244L250 292H206L200 280L194 292H150Z" fill="${c}" ${ST()}/><path d="M168 206H232V246H168Z" fill="${c}" ${ST()}/><path d="M168 208L160 186M232 208L240 186" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M168 208L160 186M232 208L240 186" stroke="${c}" stroke-width="5" stroke-linecap="round"/><circle cx="172" cy="212" r="4" fill="#FFD60A" ${ST(2)}/><circle cx="228" cy="212" r="4" fill="#FFD60A" ${ST(2)}/><path d="M186 222H214V236H186Z" fill="${d}" ${ST(2.5)}/>`+heart(200,229,4,'#FF85C0',1.5);
  case'abelhinha':return`<path d="M160 186Q200 178 240 186Q262 236 254 280Q200 306 146 280Q138 236 160 186Z" fill="#FFD60A" ${ST()}/>`+[212,240,266].map(y=>`<path d="M${y<230?156:146} ${y}Q200 ${y+12} ${y<230?244:254} ${y}" stroke="${INK}" stroke-width="12" fill="none" stroke-linecap="round"/>`).join('')+`<ellipse cx="154" cy="194" rx="19" ry="16" transform="rotate(-20 154 194)" fill="#FFD60A" ${ST()}/><ellipse cx="246" cy="194" rx="19" ry="16" transform="rotate(20 246 194)" fill="#FFD60A" ${ST()}/>`;
  case'inverno':return`<path d="M152 236H248L252 300H148Z" fill="#5B4B8A" ${ST()}/><path d="M156 186Q200 176 244 186L256 290H144Z" fill="${c}" ${ST()}/><path d="M200 190V290" stroke="${INK}" stroke-width="3"/>`+[212,240,268].map(y=>`<circle cx="210" cy="${y}" r="4.5" fill="${l}" ${ST(2)}/>`).join('')+`<path d="M144 282H256V292H144Z" fill="#fff" ${ST(2.5)}/><path d="M168 180Q200 198 232 180L236 196Q200 214 164 196Z" fill="#FF4D4D" ${ST(3)}/><path d="M220 196L226 236L240 232L232 194Z" fill="#FF4D4D" ${ST(3)}/><path d="M222 226H236M224 216H234" stroke="#fff" stroke-width="3"/>`;
  case'praia':return`<path d="M162 186Q200 196 238 186L244 250Q226 262 212 254L200 262L188 254Q174 262 156 250Z" fill="${c}" ${ST()}/><path d="M172 186L166 170M228 186L234 170" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`+[[176,206],[220,212],[198,230],[178,240],[226,238]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="#fff"/>`).join('')+`<path d="M156 250Q170 240 186 254" stroke="${l}" stroke-width="5" fill="none"/>`;
  case'super':return`<path d="M160 186Q200 178 240 186L246 242H154Z" fill="${c}" ${ST()}/><path d="M154 238H246L256 280Q200 294 144 280Z" fill="${d}" ${ST()}/><path d="M152 238H248V250H152Z" fill="#FFD60A" ${ST(3)}/>`+star(200,212,17,8,'#FFD60A',3)+`<ellipse cx="154" cy="194" rx="19" ry="16" transform="rotate(-20 154 194)" fill="${c}" ${ST()}/><ellipse cx="246" cy="194" rx="19" ry="16" transform="rotate(20 246 194)" fill="${c}" ${ST()}/>`;
  case'esporte':return`<path d="M154 238H246L252 290H206L200 270L194 290H148Z" fill="${d}" ${ST()}/><path d="M158 262H170M230 262H242" stroke="#fff" stroke-width="4"/>`+blusa(c,c)+`<text x="200" y="230" font-family="Baloo 2,Arial Black,sans-serif" font-weight="800" font-size="30" text-anchor="middle" fill="#fff" stroke="${INK}" stroke-width="2" paint-order="stroke">7</text>`}
  return''}

function dollSvg(forSave){
  const antenas=S.roupa==='abelhinha'?`<path d="M182 64Q172 30 160 22M218 64Q228 30 240 22" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="158" cy="20" r="8" fill="#FFD60A" ${ST(3)}/><circle cx="242" cy="20" r="8" fill="#FFD60A" ${ST(3)}/>`:'';
  const inner=asas()+hairBack()+pernas()+sapatos()+bracos()+roupa()+face()+hairFront()+oculos()+enfeite()+antenas;
  return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="60 -6 280 400" class="doll"><defs><linearGradient id="sArco" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF4D4D"/><stop offset=".25" stop-color="#FFD60A"/><stop offset=".5" stop-color="#4CC764"/><stop offset=".75" stop-color="#4FB3F0"/><stop offset="1" stop-color="#9B5DE5"/></linearGradient><radialGradient id="sBg" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#FFF6FB"/><stop offset="1" stop-color="#FFD3EA"/></radialGradient></defs>${forSave?'<rect x="60" y="-6" width="280" height="400" fill="url(#sBg)"/>':''}${inner}</svg>`}

/* ---------- tela ---------- */
const sec=document.createElement('section');sec.id='salao';sec.className='view';sec.setAttribute('aria-label','Salão da Ana');
sec.innerHTML=`<div class="bar"><button class="ico" data-go="home" aria-label="Voltar"><svg><use href="#i-back"/></svg></button><h2>Salão da Ana</h2><button class="slwallet" id="slWallet" aria-label="Minhas estrelas">⭐ <b id="slStars">0</b></button>
<button class="ico" id="slDado" aria-label="Visual surpresa"><svg viewBox="0 0 32 32"><rect x="5" y="5" width="22" height="22" rx="6" fill="#fff" stroke="currentColor" stroke-width="3"/><circle cx="11" cy="11" r="2.4" fill="currentColor"/><circle cx="21" cy="21" r="2.4" fill="currentColor"/><circle cx="16" cy="16" r="2.4" fill="currentColor"/><circle cx="21" cy="11" r="2.4" fill="currentColor"/><circle cx="11" cy="21" r="2.4" fill="currentColor"/></svg></button>
<button class="ico" id="slReset" aria-label="Voltar ao visual de sempre"><svg><use href="#i-trash"/></svg></button>
<button class="ico go txt pronto" id="slFoto" aria-label="Tirar foto e guardar na galeria"><svg><use href="#i-frame"/></svg>Foto</button></div>
<div class="slwork"><div class="slstage" id="slStage"><div class="slmirror"></div><div id="slDoll"></div><div class="slspark" id="slSpark"></div></div>
<div class="slpanel"><div class="sltabs" id="slTabs"></div><div class="slitems" id="slItems"></div><div class="slcols" id="slCols"></div><p class="slhint" id="slHint"></p><div class="slmk" id="slMk"><button class="mbtn alt" id="slUndo">↩️ Desfazer</button><button class="mbtn" id="slLimpa">🧼 Tirar a maquiagem</button></div></div></div>`;
document.body.insertBefore(sec,document.getElementById('veil'));

function draw(){$('#slDoll').innerHTML=dollSvg(false)}
function sparkle(x,y,n=6){const box=$('#slSpark');for(let i=0;i<n;i++){const s=document.createElement('i');s.textContent=['✨','⭐','💖','✦'][rnd(4)];s.style.left=x+'px';s.style.top=y+'px';s.style.setProperty('--dx',(Math.random()*80-40)+'px');s.style.setProperty('--dy',(-30-Math.random()*60)+'px');box.appendChild(s);setTimeout(()=>s.remove(),900)}}
function chime(){if(!TH.cfg.som)return;const a=TH.actx();if(!a)return;try{[1320,1760,2093].forEach((f,i)=>{const o=a.createOscillator(),g=a.createGain();o.type='triangle';o.frequency.value=f;const t=a.currentTime+i*.06;g.gain.setValueAtTime(.08,t);g.gain.exponentialRampToValueAtTime(.001,t+.35);o.connect(g).connect(a.destination);o.start(t);o.stop(t+.4)})}catch(e){}}

const ICO={blush:'<circle cx="16" cy="16" r="11" fill="#FF8FB1" stroke="#2E2440" stroke-width="2.5"/><path d="M10 26l-4 4" stroke="#C98B4E" stroke-width="4" stroke-linecap="round"/>',
  batom:'<rect x="11" y="16" width="10" height="13" rx="2" fill="#FFD60A" stroke="#2E2440" stroke-width="2.5"/><path d="M12 16V9l8-5v12z" fill="#E8344E" stroke="#2E2440" stroke-width="2.5" stroke-linejoin="round"/>',
  sombra:'<rect x="4" y="8" width="24" height="16" rx="4" fill="#fff" stroke="#2E2440" stroke-width="2.5"/><circle cx="11" cy="16" r="4.5" fill="#7FD3FF"/><circle cx="21" cy="16" r="4.5" fill="#B98CFF"/>',
  glitter:'<path d="M16 3l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" fill="#FFD60A" stroke="#2E2440" stroke-width="2.2" stroke-linejoin="round"/>',
  lenco:'<path d="M6 10l18-4 3 16-18 4z" fill="#BDE6FF" stroke="#2E2440" stroke-width="2.5" stroke-linejoin="round"/><circle cx="25" cy="7" r="2" fill="#fff"/>',
  cilios:'<path d="M5 18Q16 8 27 18" fill="none" stroke="#2E2440" stroke-width="3"/><path d="M8 14L5 8M13 11L12 5M19 11L20 5M24 14L27 8" stroke="#2E2440" stroke-width="2.5" stroke-linecap="round"/>'};
/* mini desenho de cada opção (a própria Ana com aquela escolha) */
function thumb(key,val){const keep=S[key];S[key]=val;const sv=dollSvg(false);S[key]=keep;
  const vb={cabelo:'96 -10 208 240',enfeite:'110 -10 180 200',roupa:'70 150 260 240',sapato:'140 300 120 80',carinha:'130 60 140 130'}[key];return sv.replace(/viewBox="[^"]*"/,`viewBox="${vb}"`)}
const lock=k=>preco(k)?`<i class="sllock">⭐${preco(k)}</i>`:'';
function renderPanel(){
  $('#slTabs').innerHTML=TABS.map(([k,n,e])=>`<button class="ico txt${tab===k?' on':''}" data-tab="${k}"><span class="sle">${e}</span>${n}</button>`).join('');
  let items='',cols=[],cur='',hint='';
  if(tab==='make'){items=Object.entries(MAKE).map(([k,v])=>`<button class="slit${tool===k?' on':''}" data-tool="${k}"><svg viewBox="0 0 32 32">${ICO[k]}</svg><b>${v.n}</b>${lock('make:'+k)}</button>`).join('')+`<button class="slit${S.cilios?' on':''}" data-cilios="1"><svg viewBox="0 0 32 32">${ICO.cilios}</svg><b>Cílios</b>${lock('make:cilios')}</button>`;
    cols=MAKE[tool].cores;cur=toolC;
    hint={blush:'Esfregue o dedo nas bochechas!',batom:'Passe o dedo na boquinha!',sombra:'Passe o dedo em cima dos olhos!',glitter:'Toque no rosto para colar brilhos!',lenco:'Esfregue para limpar a maquiagem.'}[tool]}
  else{items=OPT[tab].map(([v,n])=>`<button class="slit big${S[tab]===v?' on':''}" data-opt="${v}">${thumb(tab,v)}<b>${n}</b>${lock(tab+':'+v)}</button>`).join('');
    if(tab==='cabelo'){cols=Object.values(HAIRC);cur=HAIRC[S.cabeloCor]}else if(tab==='enfeite'){cols=CORES;cur=S.enfeiteCor}else if(tab==='roupa'){cols=CORES;cur=S.roupaCor}else if(tab==='sapato'){cols=CORES;cur=S.sapatoCor}
    hint={cabelo:'Escolha o penteado e a cor do cabelo.',enfeite:'Que tal um enfeite?',roupa:'Escolha a roupa e a cor.',sapato:'Escolha o sapato e a cor.',carinha:'Como a Ana está se sentindo?'}[tab]}
  $('#slItems').innerHTML=items;
  const ck=c=>tab==='make'?'mc:'+tool+':'+c:tab==='cabelo'?'cor:'+(Object.keys(HAIRC).find(k=>HAIRC[k]===c)||''):'';
  $('#slCols').innerHTML=cols.map(c=>`<button class="sw${c===cur?' on':''}${ck(c)&&preco(ck(c))?' lk':''}" data-c="${c}" style="background:${c.startsWith('url')?'linear-gradient(135deg,#FF4D4D,#FFD60A,#4CC764,#4FB3F0,#9B5DE5)':c}" aria-label="Cor"></button>`).join('');
  $('#slHint').textContent=hint;sec.dataset.tool=tab==='make'?tool:'';wallet();
  $('#slMk').hidden=tab!=='make'}
$('#slTabs').onclick=e=>{const b=e.target.closest('[data-tab]');if(!b)return;tab=b.dataset.tab;pop(480);renderPanel()};
/* loja: se a peça custa estrelas, pergunta antes; se não tem estrelas suficientes, convida para a Corrida */
function comprar(k,ok){const p=preco(k);if(!p){ok();return}const w=carteira();
  if(w>=p)TH.ask(`Comprar ${nomeDe(k)} por ${p} estrelas? Você tem ${w}.`,()=>{pagar(p);LOJA.push(k);LS.set('ana-salao-loja',LOJA);wallet();party();speak('Oba! Agora é meu!','ana');ok()});
  else TH.ask(`Faltam ${p-w} estrelas para ${nomeDe(k)}. Vamos correr para ganhar estrelas?`,()=>TH.show('corrida'))}
function wallet(){const el=$('#slStars');if(el)el.textContent=carteira()}
const hist=[];const snap=()=>{hist.push(JSON.stringify(S));if(hist.length>30)hist.shift()};
$('#slItems').onclick=e=>{const b=e.target.closest('button');if(!b)return;pop(560);
  if(b.dataset.tool&&preco('make:'+b.dataset.tool)){comprar('make:'+b.dataset.tool,()=>{renderPanel();b.click&&$('#slItems [data-tool="'+b.dataset.tool+'"]').click()});return}
  if(b.dataset.cilios&&preco('make:cilios')){comprar('make:cilios',()=>{snap();S.cilios=true;save();draw();renderPanel()});return}
  if(b.dataset.opt&&preco(tab+':'+b.dataset.opt)){comprar(tab+':'+b.dataset.opt,()=>{snap();S[tab]=b.dataset.opt;save();draw();renderPanel();chime()});return}
  if(b.dataset.tool){tool=b.dataset.tool;toolC=(MAKE[tool].cores[0])||'';renderPanel();speak({blush:'Blush!',batom:'Batom!',sombra:'Sombra!',glitter:'Brilhos!',lenco:'Lencinho para limpar!'}[tool]);return}
  if(b.dataset.cilios){snap();S.cilios=!S.cilios;save();draw();renderPanel();chime();return}
  snap();S[tab]=b.dataset.opt;save();draw();renderPanel();chime();const r=$('#slDoll').getBoundingClientRect();sparkle(r.width/2,r.height/3,8);
  if(tab==='roupa'&&S.roupa==='sereia')speak('Agora eu sou uma sereia!','ana');else if(tab==='roupa'&&S.roupa==='fada')speak('Virei uma fadinha!','ana');else if(tab==='roupa'&&S.roupa==='princesa')speak('Sou uma princesa!','ana');else if(tab==='enfeite'&&S.enfeite==='unicornio')speak('Um chifre de unicórnio!','ana')};
$('#slCols').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;const c=b.dataset.c;pop(620);
  const kc=tab==='make'?'mc:'+tool+':'+c:tab==='cabelo'?'cor:'+(Object.keys(HAIRC).find(k=>HAIRC[k]===c)||''):'';
  if(kc&&preco(kc)){comprar(kc,()=>b.click());return}
  if(tab!=='make')snap();
  if(tab==='make'){toolC=c}else if(tab==='cabelo'){S.cabeloCor=Object.keys(HAIRC).find(k=>HAIRC[k]===c)||'castanho'}else S[{enfeite:'enfeiteCor',roupa:'roupaCor',sapato:'sapatoCor'}[tab]]=c;
  save();draw();renderPanel()};

/* maquiar com o dedo: esfregar na região certa vai deixando a cor mais forte */
function svgPoint(ev){const sv=$('#slDoll svg');if(!sv)return null;const pt=sv.createSVGPoint();pt.x=ev.clientX;pt.y=ev.clientY;const m=sv.getScreenCTM();return m?pt.matrixTransform(m.inverse()):null}
const ZONES={blush:p=>Math.hypot((p.x-160)/22,(p.y-148)/16)<1||Math.hypot((p.x-240)/22,(p.y-148)/16)<1,
  batom:p=>Math.hypot((p.x-200)/26,(p.y-166)/18)<1,sombra:p=>Math.hypot((p.x-176)/24,(p.y-110)/16)<1||Math.hypot((p.x-224)/24,(p.y-110)/16)<1,
  rosto:p=>Math.hypot((p.x-200)/62,(p.y-122)/58)<1};
let down=false,lastSnd=0;
const stage=$('#slStage');
stage.addEventListener('pointerdown',e=>{if(tab!=='make')return;snap();down=true;try{stage.setPointerCapture(e.pointerId)}catch(x){}rub(e,true)});
stage.addEventListener('pointermove',e=>{if(down)rub(e,false)});
['pointerup','pointercancel'].forEach(t=>stage.addEventListener(t,()=>{if(down){down=false;save()}}));
function rub(e,first){const p=svgPoint(e);if(!p)return;const r=stage.getBoundingClientRect(),lx=e.clientX-r.left,ly=e.clientY-r.top;const now=performance.now();const m=S.mk;
  if(tool==='glitter'){if(!first||!ZONES.rosto(p)&&!(p.y>180&&p.y<380))return;S.brilhos.push([+p.x.toFixed(0),+p.y.toFixed(0),rnd(3),toolC]);if(S.brilhos.length>40)S.brilhos.shift();draw();sparkle(lx,ly,4);chime();return}
  if(tool==='lenco'){const nb=S.brilhos.length;S.brilhos=S.brilhos.filter(([x,y])=>Math.hypot(x-p.x,y-p.y)>26);
    if(ZONES.blush(p))m.blush=Math.max(0,m.blush-.15);if(ZONES.batom(p))m.batom=Math.max(0,m.batom-.15);if(ZONES.sombra(p))m.sombra=Math.max(0,m.sombra-.15);
    if(ZONES.rosto(p)&&!ZONES.blush(p)&&!ZONES.batom(p)&&!ZONES.sombra(p))['blush','batom','sombra'].forEach(k=>m[k]=Math.max(0,m[k]-.05));
    if(nb===S.brilhos.length&&!ZONES.rosto(p))return;draw();if(now-lastSnd>160){lastSnd=now;TH.pop(300)}return}
  if(!ZONES[tool](p))return;const k=tool,c=toolC;if(m[k+'C']!==c){m[k+'C']=c;m[k]=Math.min(m[k],.3)}m[k]=Math.min(1,m[k]+.08);draw();
  if(now-lastSnd>140){lastSnd=now;TH.pop(700+rnd(300));sparkle(lx,ly,1)}
  if(m[k]>=1&&!rub['done'+k]){rub['done'+k]=1;speak(['Ficou lindo!','Que linda!','Uau, que charme!'][rnd(3)],'ana',true)}}

$('#slUndo').onclick=()=>{const h=hist.pop();if(!h){speak('Não tem mais nada para desfazer.','ana');return}S=JSON.parse(h);save();draw();renderPanel();pop(380)};
$('#slLimpa').onclick=()=>{snap();S.mk.blush=S.mk.batom=S.mk.sombra=0;S.brilhos=[];S.cilios=false;save();draw();renderPanel();TH.pop(300);speak('Rostinho limpinho!','ana')};
$('#slWallet').onclick=()=>{const w=carteira();TH.ask(`Você tem ${w} estrelas. Ganhe mais estrelas na Corrida e na pista da Garagem! Ir para a Corrida agora?`,()=>TH.show('corrida'))};
$('#slDado').onclick=()=>{snap();const LIV=(cat,a)=>a.filter(([v])=>!preco(cat+':'+v));const pick=a=>a[rnd(a.length)];S.cabelo=pick(LIV('cabelo',OPT.cabelo))[0];S.cabeloCor=pick(Object.keys(HAIRC).filter(k=>!preco('cor:'+k)));S.enfeite=pick(LIV('enfeite',OPT.enfeite))[0];S.enfeiteCor=pick(CORES);S.roupa=pick(LIV('roupa',OPT.roupa))[0];S.roupaCor=pick(CORES.slice(0,9));S.sapato=pick(LIV('sapato',OPT.sapato))[0];S.sapatoCor=pick(CORES);S.carinha=pick(LIV('carinha',OPT.carinha))[0];
  S.mk={blush:1,blushC:pick(MAKE.blush.cores.slice(0,2)),batom:Math.random()<.6?1:0,batomC:pick(MAKE.batom.cores.slice(0,2)),sombra:!preco('make:sombra')&&Math.random()<.6?1:0,sombraC:pick(MAKE.sombra.cores.slice(0,2))};save();draw();renderPanel();party();speak('Visual surpresa!','ana')};
$('#slReset').onclick=()=>TH.ask('Voltar ao visual de sempre?',()=>{S=JSON.parse(JSON.stringify(BASE));save();draw();renderPanel();pop(400)});
$('#slFoto').onclick=()=>{const svg=dollSvg(true).replace('<svg ','<svg width="840" height="1200" ');const img=new Image();
  img.onload=()=>{const c=document.createElement('canvas');c.width=840;c.height=1200;const x=c.getContext('2d');x.drawImage(img,0,0,840,1200);
    x.font='800 54px "Baloo 2",sans-serif';x.textAlign='center';x.fillStyle='#9B5DE5';x.strokeStyle='#fff';x.lineWidth=10;x.strokeText('Salão da Ana',420,1160);x.fillText('Salão da Ana',420,1160);
    TH.complete(c.toDataURL('image/jpeg',.9),null,'salao:'+S.roupa)};
  img.onerror=()=>toast('Não deu para tirar a foto.');img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)};

TH.onShow.salao=()=>{LOJA=LS.get('ana-salao-loja',[]);draw();renderPanel();setTimeout(()=>speak('Bem-vinda ao meu salão! Vamos ficar lindas?','ana'),500)};
/* para outros modos (Casinha, Corrida) usarem a Ana com o visual escolhido */
window.SALAO={svg:()=>dollSvg(false),state:()=>S,ACTS:OPT.roupa.map(([v])=>'salao:'+v)};
}

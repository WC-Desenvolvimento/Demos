/* Turma da Ana — Casinha (decorar os cômodos) e Mundos Mágicos (castelo, floresta encantada, fundo do mar, reino das nuvens)
   Estilo Toca Boca: arrastar móveis e bonequinhos, tocar nos objetos para eles fazerem coisas. */
'use strict';
{
const TH=window.TH,{$,$$,pop,speak,party,toast,rnd}=TH;
const LS={get(k,d){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
function tone(type,f1,f2,dur,vol=.1,delay=0){if(!TH.cfg.som)return;const a=TH.actx();if(!a)return;try{const t=a.currentTime+delay,o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(Math.max(30,f2),t+dur);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g).connect(a.destination);o.start(t);o.stop(t+dur+.02)}catch(e){}}
const magia=()=>[1047,1319,1568,2093].forEach((f,i)=>tone('triangle',f,f*1.01,.35,.06,i*.07));
const notas=()=>{const sc=[523,587,659,784,880,1047];for(let i=0;i<4;i++)tone('triangle',sc[rnd(6)],sc[rnd(6)],.25,.08,i*.18)};
const bolha=()=>tone('sine',300+rnd(300),900,.12,.07);

/* ---------- catálogo: [id, emoji, nome, altura (% do cenário), ação] ---------- */
const CAT={
  'Móveis':[['cama','🛏️','Cama',30,'cama'],['sofa','🛋️','Sofá',26,'sentar'],['cadeira','🪑','Cadeira',22,'sentar'],['abajur','🪔','Abajur',18,'luz'],['luminaria','💡','Lâmpada',12,'luz'],['tv','📺','TV',20,'tv'],['banheira','🛁','Banheira',26,'banho'],['privada','🚽','Vaso',22,'descarga'],['pia','🚰','Torneira',14,'agua'],['geladeira','🧊','Geladeira',22,'nada'],['fogao','🍳','Frigideira',14,'fritar'],['porta','🚪','Porta',36,'porta'],['espelho','🪞','Espelho',22,'espelho'],['relogio','🕰️','Relógio',14,'relogio']],
  'Brinquedos':[['urso','🧸','Ursinho',14,'abraço'],['bola','⚽','Bola',10,'quicar'],['pipa','🪁','Pipa',16,'voar'],['tambor','🥁','Tambor',14,'tambor'],['violao','🎸','Violão',20,'musica'],['piano','🎹','Teclado',14,'musica'],['trem','🚂','Trenzinho',12,'andar'],['carro','🚗','Carrinho',10,'andar'],['dino','🦖','Dinossauro',16,'rugir'],['boneca','🪆','Boneca',14,'abraço'],['blocos','🧩','Quebra-cabeça',10,'nada'],['balao','🎈','Balão',18,'voar']],
  'Decoração':[['planta','🪴','Planta',18,'crescer'],['flores','💐','Flores',14,'cheiro'],['quadro','🖼️','Quadro',16,'nada'],['tapete','🟣','Tapete',8,'nada'],['estrelas','🌟','Estrela',12,'brilho'],['coracao','💖','Coração',10,'brilho'],['vela','🕯️','Vela',12,'luz'],['presente','🎁','Presente',12,'presente'],['livros','📚','Livros',12,'ler'],['arcoiris','🌈','Arco-íris',20,'brilho']],
  'Comidas':[['bolo','🎂','Bolo',12,'comida'],['pizza','🍕','Pizza',10,'comida'],['maca','🍎','Maçã',8,'comida'],['banana','🍌','Banana',8,'comida'],['sorvete','🍦','Sorvete',10,'comida'],['cupcake','🧁','Cupcake',9,'comida'],['suco','🧃','Suco',9,'comida'],['melancia','🍉','Melancia',9,'comida'],['biscoito','🍪','Biscoito',8,'comida'],['leite','🥛','Leite',9,'comida']],
  'Mágicos':[['unicornio','🦄','Unicórnio',22,'unicornio'],['fada','🧚','Fada',18,'voar'],['sereia','🧜‍♀️','Sereia',20,'nadar'],['princesa','👸','Princesa',20,'falar'],['dragao','🐉','Dragãozinho',22,'rugir'],['varinha','🪄','Varinha',12,'varinha'],['coroa','👑','Coroa',10,'brilho'],['cristal','💎','Cristal',10,'brilho'],['cogumelo','🍄','Cogumelo',12,'pular'],['castelo','🏰','Castelo',30,'brilho'],['tesouro','💰','Tesouro',12,'presente'],['concha','🐚','Concha',10,'mar'],['peixe','🐠','Peixinho',10,'nadar'],['baiacu','🐡','Baiacu',10,'inflar'],['polvo','🐙','Polvo',14,'nadar'],['tartaruga','🐢','Tartaruga',12,'nadar'],['golfinho','🐬','Golfinho',16,'nadar'],['borboleta','🦋','Borboleta',10,'voar'],['lua','🌙','Lua',14,'luz'],['bolhas','🫧','Bolhas',12,'mar']]};
const ITEM={};Object.values(CAT).flat().forEach(([id,e,n,h,a])=>ITEM[id]={id,e,n,h:h*1.3,a});
const PERS=[['ana','Ana'],['zuzu','Zuzu'],['lelo','Lelo'],['pituca','Pituca'],['bubu','Bubu']];
const FALA={ana:['Oi! Que casinha linda!','Vamos brincar?','Hihi, que cosquinha!','Eu amo esse lugar!'],zuzu:['Zum-zum!','Oba, brincadeira!'],lelo:['Oi, oi!','Que legal!'],pituca:['Pulão!','Uhuu!'],bubu:['Atchim!','Hihi!']};

/* ---------- cenários ---------- */
const PAPEL=[['#FFE3F1','bolinhas'],['#E3F0FF','listras'],['#FFF6D6','estrelas'],['#E5F9DD','liso'],['#EEE5FF','corações'],['#FFE8D6','listras']];
const PISO=[['#D9A066','madeira'],['#F2F2F2','azulejo'],['#C9B6FF','tapete'],['#9BD18B','grama']];
const SC={
  quarto:{n:'Quarto',casa:1,papel:0,piso:0,itens:[['cama',22,82],['abajur',40,72],['urso',30,74],['quadro',70,30],['planta',88,84]]},
  sala:{n:'Sala',casa:1,papel:3,piso:0,itens:[['sofa',40,84],['tv',75,70],['tapete',40,92],['planta',10,82],['quadro',30,30]]},
  cozinha:{n:'Cozinha',casa:1,papel:2,piso:1,itens:[['geladeira',12,78],['fogao',40,62],['bolo',62,72],['maca',72,72],['cadeira',55,90]]},
  banheiro:{n:'Banheiro',casa:1,papel:1,piso:1,itens:[['banheira',30,86],['privada',72,86],['pia',58,52],['espelho',58,30],['bolhas',30,60]]},
  jardim:{n:'Jardim',casa:1,ceu:1,itens:[['flores',20,86],['pipa',70,30],['bola',50,90],['borboleta',35,40],['balao',85,50]]},
  castelo:{n:'Castelo da Princesa',magico:1,itens:[['princesa',30,82],['unicornio',72,86],['cristal',88,60]]},
  floresta:{n:'Floresta Encantada',magico:1,itens:[['fada',30,40],['cogumelo',20,88],['unicornio',70,86],['borboleta',55,30]]},
  mar:{n:'Fundo do Mar',magico:1,itens:[['sereia',40,70],['peixe',70,40],['polvo',80,84],['concha',20,90],['tartaruga',60,60],['tesouro',90,90]]},
  nuvens:{n:'Reino das Nuvens',magico:1,itens:[['unicornio',40,80],['arcoiris',70,40],['estrelas',20,30],['lua',85,20]]}};
const CASA=Object.keys(SC).filter(k=>SC[k].casa),MAGIC=['blocos',...Object.keys(SC).filter(k=>SC[k].magico&&k!=='castelo')];/* o Mundo de Blocos fica no lugar do castelo */

function fundo(id,st){const s=SC[id],noite=st.noite;
  const defs=`<defs><pattern id="pBol" width="80" height="80" patternUnits="userSpaceOnUse"><circle cx="20" cy="20" r="9" fill="#fff" opacity=".7"/><circle cx="60" cy="60" r="9" fill="#fff" opacity=".7"/></pattern><pattern id="pLis" width="80" height="80" patternUnits="userSpaceOnUse"><rect width="40" height="80" fill="#fff" opacity=".45"/></pattern><pattern id="pEst" width="120" height="120" patternUnits="userSpaceOnUse"><path d="M30 14l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#FFD60A" opacity=".55"/><path d="M90 74l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#fff" opacity=".7"/></pattern><pattern id="pCor" width="100" height="100" patternUnits="userSpaceOnUse"><path d="M30 40c-10-12-26-2-16 10l16 14 16-14c10-12-6-22-16-10z" fill="#FF85C0" opacity=".45"/></pattern>
    <pattern id="pMad" width="200" height="60" patternUnits="userSpaceOnUse"><rect width="200" height="60" fill="none" stroke="#000" stroke-opacity=".12" stroke-width="3"/><path d="M100 0V30M40 30V60M160 30V60" stroke="#000" stroke-opacity=".12" stroke-width="3"/></pattern><pattern id="pAzu" width="90" height="90" patternUnits="userSpaceOnUse"><rect width="90" height="90" fill="none" stroke="#B8C2CC" stroke-width="4"/></pattern><pattern id="pTap" width="60" height="60" patternUnits="userSpaceOnUse"><circle cx="30" cy="30" r="6" fill="#fff" opacity=".35"/></pattern><pattern id="pGra" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M10 40l4-14 4 14M28 40l3-10 3 10" fill="#6BBF59"/></pattern>
    <linearGradient id="gMar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6FD3F7"/><stop offset="1" stop-color="#1E6FB8"/></linearGradient><linearGradient id="gFlo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2B1B5A"/><stop offset="1" stop-color="#6A3FA0"/></linearGradient><linearGradient id="gNuv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C9B6FF"/><stop offset="1" stop-color="#FFD3EA"/></linearGradient><linearGradient id="gCas" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFC4E1"/><stop offset="1" stop-color="#FFE6F2"/></linearGradient></defs>`;
  let o=defs;
  if(s.casa&&!s.ceu){const [pc,pp]=PAPEL[st.papel??s.papel],[fc,fp]=PISO[st.piso??s.piso];const pat={bolinhas:'pBol',listras:'pLis',estrelas:'pEst',corações:'pCor'}[pp];const fpat={madeira:'pMad',azulejo:'pAzu',tapete:'pTap',grama:'pGra'}[fp];
    o+=`<rect width="1600" height="660" fill="${pc}"/>${pat?`<rect width="1600" height="660" fill="url(#${pat})"/>`:''}<rect y="640" width="1600" height="360" fill="${fc}"/><rect y="640" width="1600" height="360" fill="url(#${fpat})"/><rect y="630" width="1600" height="26" fill="#fff" stroke="#2E2440" stroke-width="5"/>`;
    o+=`<rect x="1060" y="110" width="330" height="290" rx="18" fill="${noite?'#1E2A5A':'#BDE6FF'}" stroke="#2E2440" stroke-width="10"/>${noite?'<circle cx="1300" cy="180" r="34" fill="#FFF3A0"/><circle cx="1150" cy="160" r="4" fill="#fff"/><circle cx="1200" cy="300" r="3" fill="#fff"/><circle cx="1340" cy="330" r="4" fill="#fff"/>':'<circle cx="1310" cy="180" r="40" fill="#FFD60A"/><ellipse cx="1150" cy="300" rx="70" ry="26" fill="#fff"/>'}<path d="M1225 110V400M1060 255H1390" stroke="#2E2440" stroke-width="8"/><path d="M1040 90Q1100 260 1060 420H1030V90ZM1410 90Q1350 260 1390 420H1420V90Z" fill="#FF85C0" stroke="#2E2440" stroke-width="6"/><rect x="1020" y="80" width="410" height="20" rx="10" fill="#C98B4E" stroke="#2E2440" stroke-width="5"/>`;
    if(id==='banheiro'||id==='cozinha')o+=`<rect y="440" width="1600" height="200" fill="#fff" opacity=".6"/><rect y="440" width="1600" height="200" fill="url(#pAzu)"/>`}
  else if(s.ceu)o+=`<rect width="1600" height="1000" fill="${noite?'#1E2A5A':'#8FD3F5'}"/>${noite?'<circle cx="1360" cy="150" r="60" fill="#FFF3A0"/>':'<circle cx="1360" cy="150" r="80" fill="#FFD60A"/><ellipse cx="300" cy="150" rx="140" ry="44" fill="#fff"/><ellipse cx="800" cy="110" rx="110" ry="36" fill="#fff"/>'}<path d="M0 560Q400 470 800 560T1600 540V1000H0Z" fill="#7BD66B"/><rect y="610" width="1600" height="390" fill="#6CC75C"/><rect y="610" width="1600" height="390" fill="url(#pGra)"/>${Array.from({length:17},(_,i)=>`<rect x="${i*100+20}" y="470" width="50" height="150" rx="10" fill="#fff" stroke="#2E2440" stroke-width="4"/>`).join('')}<rect y="500" width="1600" height="22" fill="#fff" stroke="#2E2440" stroke-width="4"/>`;
  else if(id==='castelo')o+=`<rect width="1600" height="1000" fill="url(#gCas)"/>${[150,550,950,1350].map(x=>`<path d="M${x} 640V230Q${x+100} 90 ${x+200} 230V640" fill="#fff" opacity=".55" stroke="#E07BB5" stroke-width="8"/><rect x="${x+70}" y="80" width="60" height="70" fill="#9B5DE5"/><path d="M${x+70} 80L${x+100} 40L${x+130} 80" fill="#FFD60A"/>`).join('')}${[100,500,900,1300].map(x=>`<path d="M${x} 120V300L${x+40} 270L${x+80} 300V120Z" fill="#FF4FA3" stroke="#B5179E" stroke-width="5"/><path d="M${x+40} 160l8 16 18 2-13 12 3 18-16-9-16 9 3-18-13-12 18-2z" fill="#FFD60A"/>`).join('')}<rect y="640" width="1600" height="360" fill="#F7D2E6"/><path d="M0 640H1600" stroke="#E07BB5" stroke-width="10"/><path d="M500 1000L700 640H900L1100 1000Z" fill="#E8344E" opacity=".75"/><path d="M560 1000L730 640M1040 1000L870 640" stroke="#FFD60A" stroke-width="10"/>`;
  else if(id==='floresta')o+=`<rect width="1600" height="1000" fill="url(#gFlo)"/><circle cx="1350" cy="150" r="70" fill="#FFF3A0" opacity=".9"/>${Array.from({length:40},(_,i)=>`<circle cx="${(i*397)%1600}" cy="${(i*131)%500}" r="${2+i%3}" fill="#fff" opacity=".8"/>`).join('')}${[80,330,1180,1450].map((x,i)=>`<rect x="${x+50}" y="350" width="60" height="320" fill="#5A3A2A"/><circle cx="${x+80}" cy="${320}" r="${150+(i%2)*30}" fill="${['#3E8E5E','#2F7A55','#4FA06A','#357F5C'][i]}"/>`).join('')}<path d="M0 650Q400 590 800 650T1600 640V1000H0Z" fill="#3C7A4E"/><rect y="700" width="1600" height="300" fill="#2E6A44"/>${[[300,760,'#FF4FA3'],[620,820,'#4FB3F0'],[1000,780,'#FFD60A'],[1300,840,'#9B5DE5']].map(([x,y,c])=>`<g class="mgglow"><rect x="${x-10}" y="${y-10}" width="20" height="40" rx="6" fill="#FFF6E0"/><ellipse cx="${x}" cy="${y-14}" rx="44" ry="30" fill="${c}"/><circle cx="${x-14}" cy="${y-20}" r="6" fill="#fff"/><circle cx="${x+14}" cy="${y-10}" r="5" fill="#fff"/></g>`).join('')}`;
  else if(id==='mar')o+=`<rect width="1600" height="1000" fill="url(#gMar)"/>${[200,600,1000,1400].map(x=>`<path d="M${x} 0L${x+120} 0L${x+260} 900L${x+60} 900Z" fill="#fff" opacity=".08"/>`).join('')}<path d="M0 800Q400 740 800 800T1600 790V1000H0Z" fill="#F5D99B"/>${[120,400,1150,1480].map((x,i)=>`<path class="mgalga" d="M${x} 820Q${x-30} 720 ${x} 640Q${x+30} 560 ${x} 480" fill="none" stroke="${i%2?'#3FA34D':'#2C8A5A'}" stroke-width="22" stroke-linecap="round"/>`).join('')}<path d="M700 840Q740 760 790 840Z" fill="#FF7A8A"/><path d="M760 840Q800 740 850 840Z" fill="#FF9F1C"/>`;
  else if(id==='nuvens')o+=`<rect width="1600" height="1000" fill="url(#gNuv)"/>${[[250,200,1],[900,150,.8],[1350,320,1.1],[500,450,.7]].map(([x,y,k])=>`<g fill="#fff" opacity=".9"><ellipse cx="${x}" cy="${y}" rx="${130*k}" ry="${50*k}"/><circle cx="${x-50*k}" cy="${y-30*k}" r="${50*k}"/><circle cx="${x+40*k}" cy="${y-40*k}" r="${60*k}"/></g>`).join('')}<path d="M200 760A600 600 0 0 1 1400 760" fill="none" stroke="#FF4D4D" stroke-width="40" opacity=".7"/><path d="M240 760A560 560 0 0 1 1360 760" fill="none" stroke="#FFD60A" stroke-width="40" opacity=".7"/><path d="M280 760A520 520 0 0 1 1320 760" fill="none" stroke="#4CC764" stroke-width="40" opacity=".7"/><path d="M320 760A480 480 0 0 1 1280 760" fill="none" stroke="#4FB3F0" stroke-width="40" opacity=".7"/><g fill="#fff"><ellipse cx="800" cy="900" rx="900" ry="160"/><circle cx="200" cy="800" r="120"/><circle cx="600" cy="780" r="140"/><circle cx="1050" cy="790" r="130"/><circle cx="1450" cy="800" r="120"/></g>`;
  return`<svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">${o}</svg>`}

/* ---------- estado salvo por cenário ---------- */
let mode='casinha',cur='quarto',st=null,sel=null;
const key=id=>'ana-cena-'+id;
function load(id){let s=LS.get(key(id),null);if(!s){s={itens:SC[id].itens.map(([i,x,y])=>({i,x,y,k:1,f:0})),pers:PERS.map(([p],n)=>({p,x:SC[id].magico?20+n*14:45+n*10,y:SC[id].magico?78:88,k:1})),noite:false}}
  if(SC[id].magico&&!LS.get(key(id),null)){s.pers=s.pers.slice(0,3)}return s}
const save=()=>LS.set(key(cur),st);

/* ---------- tela ---------- */
const sec=document.createElement('section');sec.id='casinha';sec.className='view';sec.setAttribute('aria-label','Casinha');
sec.innerHTML=`<div class="bar"><button class="ico" data-go="home" aria-label="Voltar"><svg><use href="#i-back"/></svg></button><h2 id="csTitle">Casinha</h2>
<div class="cstabs" id="csTabs"></div>
<button class="ico" id="csNoite" aria-label="Dia ou noite">🌙</button><button class="ico" id="csPapel" aria-label="Trocar parede e chão">🎨</button><button class="ico go txt pronto" id="csFoto" aria-label="Foto para a galeria"><svg><use href="#i-frame"/></svg>Foto</button></div>
<div class="cswork"><div class="csstage" id="csStage"><div class="csbg" id="csBg"></div><div class="csents" id="csEnts"></div><div class="csnight"></div><div class="csfx" id="csFx"></div>
<div class="cssel" id="csSel" hidden><button data-a="mais">➕</button><button data-a="menos">➖</button><button data-a="virar">↔️</button><button data-a="frente">⬆️</button><button data-a="lixo">🗑️</button></div></div>
<div class="csdrawer"><div class="cscats" id="csCats"></div><div class="csitems" id="csItems"></div></div></div>`;
document.body.insertBefore(sec,document.getElementById('veil'));
const stage=$('#csStage'),ents=$('#csEnts'),fx=$('#csFx');
let cat='Móveis';

function persHtml(p){if(p==='ana'){const sv=window.SALAO?window.SALAO.svg():'';return sv?sv.replace(/viewBox="[^"]*"/,'viewBox="80 -10 240 390"').replace('class="doll"','class="cssvg"'):'<img src="img/ana.png" alt="">'}return`<img src="img/pets/${p}.png" alt="" draggable="false">`}
function render(){$('#csBg').innerHTML=fundo(cur,st);stage.classList.toggle('noite',!!st.noite);stage.dataset.sc=cur;
  const all=[...st.itens.map((o,i)=>({o,t:'i',i})),...st.pers.map((o,i)=>({o,t:'p',i}))].sort((a,b)=>(a.o.z||0)-(b.o.z||0)||a.o.y-b.o.y);
  ents.innerHTML=all.map(({o,t,i})=>{const isP=t==='p';const h=isP?(o.p==='ana'?34:16)*o.k:ITEM[o.i].h*o.k;
    return`<div class="csent ${isP?'pers':'item'}${o.dorme?' dorme':''}${o.senta?' senta':''}" data-t="${t}" data-i="${i}" style="left:${o.x}%;top:${o.y}%;height:${h}%;--f:${o.f?-1:1}">${isP?persHtml(o.p):`<span class="cse">${ITEM[o.i].e}</span>`}${o.dorme?'<b class="zz">💤</b>':''}</div>`}).join('');
  if(sel)showSel();$('#csPapel').hidden=!(SC[cur].casa&&!SC[cur].ceu)}
function tabs(){const L=mode==='casinha'?CASA:MAGIC;$('#csTabs').innerHTML=L.map(k=>k==='blocos'?`<button class="ico txt bktab" data-sc="blocos">🧱 Blocos</button>`:`<button class="ico txt${k===cur?' on':''}" data-sc="${k}">${SC[k].n.split(' ')[0]==='Castelo'?'Castelo':SC[k].n.replace('Fundo do ','').replace('Reino das ','').replace(' Encantada','')}</button>`).join('');$('#csTitle').textContent=SC[cur].n}
function cats(){const C=mode==='casinha'?['Móveis','Brinquedos','Decoração','Comidas','Mágicos']:['Mágicos','Brinquedos','Decoração','Comidas','Móveis'];if(!C.includes(cat)&&cat!=='Amigos')cat=C[0];
  $('#csCats').innerHTML=C.map(c=>`<button class="ico txt${c===cat?' on':''}" data-cat="${c}">${c}</button>`).join('')+`<button class="ico txt${cat==='Amigos'?' on':''}" data-cat="Amigos">Amigos</button>`;
  $('#csItems').innerHTML=cat==='Amigos'?PERS.map(([p,n])=>`<button class="csit" data-pers="${p}">${p==='ana'?'<img src="img/ana/acenando.webp" alt="">':`<img src="img/pets/${p}.png" alt="">`}<b>${n}</b></button>`).join(''):CAT[cat].map(([id,e,n])=>`<button class="csit" data-add="${id}"><span>${e}</span><b>${n}</b></button>`).join('')}
function abrir(id){if(st)save();cur=id;st=load(id);sel=null;$('#csSel').hidden=true;tabs();cats();render();if(MISSAO[id]){qPasso();qRender();setTimeout(qFala,2600)}else qRender();
  if(SC[id].magico){magia();speak({castelo:'Bem-vinda ao castelo da princesa!',floresta:'Uau, uma floresta encantada!',mar:'Vamos nadar com as sereias!',nuvens:'Olha, o reino das nuvens!'}[id],'ana')}else pop(480)}
$('#csTabs').onclick=e=>{const b=e.target.closest('[data-sc]');if(!b)return;if(b.dataset.sc==='blocos'){pop(480);window.BLOCOS_VOLTA='casinha';TH.show('blocos');return}abrir(b.dataset.sc)};
$('#csCats').onclick=e=>{const b=e.target.closest('[data-cat]');if(!b)return;cat=b.dataset.cat;pop(480);cats()};
$('#csItems').onclick=e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.add){if(st.itens.length>=40){toast('Já tem muitas coisas aqui! Tire alguma.');return}st.itens.push({i:b.dataset.add,x:35+rnd(30),y:55+rnd(30),k:1,f:0,z:Date.now()%1e7});sel={t:'i',i:st.itens.length-1};pop(600);save();render();sparkAt(50,60);evento('add')}
  else if(b.dataset.pers){if(st.pers.some(p=>p.p===b.dataset.pers)){speak(FALA[b.dataset.pers][0],b.dataset.pers);return}st.pers.push({p:b.dataset.pers,x:50,y:85,k:1});pop(600);save();render()}};
$('#csNoite').onclick=()=>{st.noite=!st.noite;save();render();pop(st.noite?300:700);speak(st.noite?'Boa noite!':'Bom dia!','ana')};
$('#csPapel').onclick=()=>{const s=SC[cur];st.papel=((st.papel??s.papel)+1)%PAPEL.length;if(st.papel===0)st.piso=((st.piso??s.piso)+1)%PISO.length;save();render();pop(640)};

/* ---------- efeitos ---------- */
function rect(){return stage.getBoundingClientRect()}
function fxAt(x,y,txt,cls='',dur=1200){const s=document.createElement('i');s.className='csfxi '+cls;s.textContent=txt;s.style.left=x+'%';s.style.top=y+'%';s.style.setProperty('--dx',(Math.random()*60-30)+'px');fx.appendChild(s);setTimeout(()=>s.remove(),dur)}
function sparkAt(x,y,n=5){for(let i=0;i<n;i++)fxAt(x+Math.random()*6-3,y+Math.random()*6-3,['✨','⭐','💖','✦'][rnd(4)])}
const elOf=(t,i)=>ents.querySelector(`.csent[data-t="${t}"][data-i="${i}"]`);
function bounce(el){el&&el.animate([{transform:'translate(-50%,-100%) scaleX(var(--f))'},{transform:'translate(-50%,-115%) scaleX(var(--f)) scale(1.06)'},{transform:'translate(-50%,-100%) scaleX(var(--f))'}],{duration:420})}
function acao(o,i){const it=ITEM[o.i],el=elOf('i',i),x=o.x,y=o.y-it.h*o.k*.6;bounce(el);setTimeout(()=>evento('tocar',o.i),50);
  switch(it.a){
  case'luz':st.noite=!st.noite;save();render();tone('square',st.noite?400:800,st.noite?200:1200,.06,.04);break;
  case'tv':el&&el.classList.toggle('tvon');notas();break;
  case'musica':notas();for(let k=0;k<3;k++)fxAt(x,y,['🎵','🎶'][k%2],'',1400);break;
  case'tambor':[0,1,2,3].forEach(k=>tone('sine',120,50,.15,.2,k*.18));fxAt(x,y,'💥');break;
  case'banho':for(let k=0;k<8;k++)setTimeout(()=>{fxAt(x+Math.random()*10-5,y,'🫧','sobe');bolha()},k*120);break;
  case'agua':for(let k=0;k<5;k++)setTimeout(()=>fxAt(x,y+4,'💧','cai'),k*120);tone('sine',1200,600,.3,.04);break;
  case'descarga':for(let k=0;k<6;k++)setTimeout(()=>bolha(),k*80);fxAt(x,y,'🌀');break;
  case'fritar':fxAt(x,y-4,'🍳');fxAt(x,y-8,'💨','sobe');tone('sawtooth',200,100,.4,.03);break;
  case'porta':el&&el.classList.toggle('aberta');tone('triangle',220,180,.2,.08);fxAt(x,y,['🐱','🐶','🐰','👋'][rnd(4)],'sobe');break;
  case'espelho':fxAt(x,y,'✨');speak('Que linda!','ana');break;
  case'relogio':tone('triangle',1200,1200,.08,.08);tone('triangle',900,900,.08,.08,.25);fxAt(x,y,'⏰');break;
  case'abraço':for(let k=0;k<3;k++)fxAt(x,y,'💗','sobe');speak('Que fofinho!','ana');break;
  case'quicar':el&&el.animate([{transform:'translate(-50%,-100%)'},{transform:'translate(-50%,-260%)'},{transform:'translate(-50%,-100%)'},{transform:'translate(-50%,-160%)'},{transform:'translate(-50%,-100%)'}],{duration:900});tone('sine',300,600,.1,.1);break;
  case'voar':el&&el.animate([{transform:'translate(-50%,-100%)'},{transform:'translate(-20%,-240%) rotate(10deg)'},{transform:'translate(-80%,-200%) rotate(-10deg)'},{transform:'translate(-50%,-100%)'}],{duration:1600});tone('sine',600,1200,.4,.05);break;
  case'andar':o.x=(o.x+25)%95+2;save();render();tone('square',300,300,.1,.04);break;
  case'rugir':tone('sawtooth',160,70,.5,.12);fxAt(x,y,'🔥');speak('Roaaar!','bubu');break;
  case'crescer':o.k=Math.min(2.2,o.k*1.15);save();render();fxAt(x,y,'🌱','sobe');break;
  case'cheiro':fxAt(x,y,'🌸','sobe');speak('Hummm, que cheirinho!','ana');break;
  case'brilho':sparkAt(x,y,7);magia();break;
  case'presente':fxAt(x,y,['🧸','🎈','💎','🍭','⭐','🦄'][rnd(6)],'sobe',1600);party();break;
  case'ler':speak(['Era uma vez uma menina chamada Ana...','E viveram felizes para sempre!'][rnd(2)],'ana');fxAt(x,y,'📖');break;
  case'unicornio':for(let k=0;k<6;k++)setTimeout(()=>fxAt(x-k*3,y,'🌈','',1500),k*80);magia();break;
  case'varinha':for(let k=0;k<10;k++)setTimeout(()=>sparkAt(Math.random()*100,Math.random()*80,1),k*60);magia();st.noite=false;break;
  case'pular':el&&el.animate([{transform:'translate(-50%,-100%) scaleY(1)'},{transform:'translate(-50%,-100%) scaleY(.7)'},{transform:'translate(-50%,-100%) scaleY(1.2)'},{transform:'translate(-50%,-100%)'}],{duration:500});tone('sine',200,900,.3,.1);break;
  case'nadar':o.x=Math.max(5,Math.min(95,o.x+(o.f?-15:15)));if(o.x>=95||o.x<=5)o.f=o.f?0:1;save();render();for(let k=0;k<3;k++)fxAt(x,y,'🫧','sobe');bolha();break;
  case'mar':for(let k=0;k<6;k++)setTimeout(()=>{fxAt(x+Math.random()*8-4,y,'🫧','sobe');bolha()},k*100);break;
  case'inflar':o.k=o.k>1.3?1:1.6;save();render();tone('sine',200,700,.3,.1);break;
  case'falar':speak(['Olá! Eu sou a princesa deste castelo!','Vamos dançar no baile?'][rnd(2)],'clara');break;
  case'comida':fxAt(x,y,'😋');tone('sine',500,800,.1,.08);break;
  default:pop(520)}}
function persToque(o,i){const el=elOf('p',i);if(o.dorme){o.dorme=false;save();render();speak('Bom dia!',o.p);return}bounce(el);const L=FALA[o.p];speak(L[rnd(L.length)],o.p);for(let k=0;k<2;k++)fxAt(o.x,o.y-(o.p==='ana'?34:16),'💖','sobe')}


/* ---------- missões dos Mundos Mágicos: cada lugar tem uma historinha com passos ---------- */
const MISSAO={
  quarto:{t:'Hora de dormir',premio:8,passos:[
    {txt:'Os brinquedos estão espalhados! Ache os 3 brinquedos escondidos no quarto.',tipo:'achar',e:['🪀','🧩','🎲'],spots:[[60,94],[8,60],[94,52]]},
    {txt:'Já está ficando escuro. Toque no abajur para acender a luz.',tipo:'tocar',i:'abajur',n:1},
    {txt:'Leve o ursinho para a cama.',tipo:'levar',de:{i:'urso'},para:'cama'},
    {txt:'Agora leve a Ana até a cama para dormir.',tipo:'levar',de:{p:'ana'},para:'cama'}],
    fim:'Boa noite! Que quarto arrumadinho!'},
  sala:{t:'A festa do Lelo',premio:8,passos:[
    {txt:'Hoje é aniversário do Lelo! Coloque 3 coisas para enfeitar a festa.',tipo:'add',n:3},
    {txt:'Leve o bolo até o Lelo.',tipo:'levar',de:{i:'bolo'},para:'p:lelo',spawn:['bolo',70,92]},
    {txt:'Olha, um presente! Toque no presente para o Lelo abrir.',tipo:'tocar',i:'presente',n:1,spawn:['presente',22,92]},
    {txt:'Hora de dançar! Toque na TV para ligar a música.',tipo:'tocar',i:'tv',n:1}],
    fim:'Parabéns, Lelo! Que festa animada!'},
  cozinha:{t:'Lanche da tarde',premio:8,passos:[
    {txt:'A Pituca está com fome! Leve a maçã até ela.',tipo:'levar',de:{i:'maca'},para:'p:pituca'},
    {txt:'O Zuzu quer suco. Leve o suco até o Zuzu.',tipo:'levar',de:{i:'suco'},para:'p:zuzu',spawn:['suco',30,92]},
    {txt:'Toque na frigideira para fazer panquecas!',tipo:'tocar',i:'fogao',n:2},
    {txt:'Leve a Ana até a cadeira para lanchar também.',tipo:'levar',de:{p:'ana'},para:'cadeira'}],
    fim:'Que lanche gostoso! Todo mundo comeu!'},
  banheiro:{t:'Hora do banho',premio:8,passos:[
    {txt:'O Bubu brincou na lama! Ache as 4 manchinhas de lama.',tipo:'achar',e:'🟤',spots:[[12,40],[46,78],[88,40],[66,20]]},
    {txt:'Agora leve o Bubu até a banheira.',tipo:'levar',de:{p:'bubu'},para:'banheira'},
    {txt:'Toque na torneira para lavar as mãos.',tipo:'tocar',i:'pia',n:1},
    {txt:'Toque no espelho para ver como ficou lindo!',tipo:'tocar',i:'espelho',n:1}],
    fim:'Todo mundo limpinho e cheiroso!'},
  jardim:{t:'Cuidando do jardim',premio:8,passos:[
    {txt:'As flores estão com sede! Ache as 3 gotinhas de água.',tipo:'achar',e:'💧',spots:[[10,30],[52,60],[92,28]]},
    {txt:'Plantinha nova! Toque nela 3 vezes para ela crescer.',tipo:'tocar',i:'planta',n:3,spawn:['planta',62,90]},
    {txt:'Hora de brincar: toque na bola!',tipo:'tocar',i:'bola',n:1},
    {txt:'Está ventando! Toque na pipa para ela voar.',tipo:'tocar',i:'pipa',n:1}],
    fim:'Que jardim lindo e florido!'},
  castelo:{t:'O baile da princesa',premio:10,passos:[
    {txt:'A coroa da princesa sumiu! Procure a coroa escondida no castelo.',tipo:'achar',e:'👑',spots:[[86,34]],vira:'coroa'},
    {txt:'Achou! Agora arraste a coroa até a princesa.',tipo:'levar',de:{i:'coroa'},para:'princesa'},
    {txt:'Vamos enfeitar o salão do baile! Coloque 3 coisas bonitas lá de baixo.',tipo:'add',n:3},
    {txt:'O bolo do baile chegou! Leve o bolo até a princesa.',tipo:'levar',de:{i:'bolo'},para:'princesa',spawn:['bolo',60,90]},
    {txt:'Tudo pronto! Toque na princesa para começar o baile!',tipo:'tocar',i:'princesa',n:1}],
    fim:'Que baile lindo! A princesa adorou!'},
  floresta:{t:'As estrelinhas da fada',premio:10,passos:[
    {txt:'A fada perdeu 5 estrelinhas pela floresta. Encontre todas!',tipo:'achar',e:'⭐',spots:[[12,30],[46,18],[90,46],[62,70],[30,62]]},
    {txt:'Agora leve a Ana até a fada para devolver as estrelinhas.',tipo:'levar',de:{p:'ana'},para:'fada'},
    {txt:'O unicórnio está com fome! Dê a maçã para ele.',tipo:'levar',de:{i:'maca'},para:'unicornio',spawn:['maca',45,92]},
    {txt:'Ele ficou feliz! Leve a Ana até o unicórnio para dar um passeio.',tipo:'levar',de:{p:'ana'},para:'unicornio'}],
    fim:'Uau! A Ana voou no unicórnio pela floresta encantada!'},
  mar:{t:'O tesouro da sereia',premio:10,passos:[
    {txt:'A sereia perdeu 3 pérolas no fundo do mar. Procure as pérolas!',tipo:'achar',e:'⚪',spots:[[8,70],[52,92],[94,30]]},
    {txt:'Leve a Ana até a sereia para entregar as pérolas.',tipo:'levar',de:{p:'ana'},para:'sereia'},
    {txt:'O polvo está tristinho. Faça cócegas nele: toque 3 vezes no polvo!',tipo:'tocar',i:'polvo',n:3},
    {txt:'Agora sim! Toque no baú para abrir o tesouro!',tipo:'tocar',i:'tesouro',n:1}],
    fim:'O tesouro estava cheio de brilhos! Obrigada por ajudar a sereia!'},
  nuvens:{t:'O arco-íris perdido',premio:10,passos:[
    {txt:'O arco-íris perdeu as cores! Encontre as 5 cores escondidas nas nuvens.',tipo:'achar',e:['🔴','🟠','🟡','🟢','🔵'],spots:[[14,18],[36,40],[58,14],[92,64],[70,88]]},
    {txt:'Leve o unicórnio até o arco-íris para levar as cores.',tipo:'levar',de:{i:'unicornio'},para:'arcoiris'},
    {txt:'Toque no arco-íris para pintar ele de novo!',tipo:'tocar',i:'arcoiris',n:1},
    {txt:'Está ficando de noite. Toque na lua para ela acender!',tipo:'tocar',i:'lua',n:1}],
    fim:'O céu ficou lindo de novo! Você salvou o arco-íris!'}};
const qbox=document.createElement('div');qbox.className='csq';qbox.id='csQ';stage.appendChild(qbox);
const finds=document.createElement('div');finds.className='csfind';stage.insertBefore(finds,$('#csFx'));
function Q(){return st&&MISSAO[cur]?(st.q=st.q||{i:0,n:0,got:[],ok:false}):null}
function qRender(){const M=MISSAO[cur],q=Q();finds.innerHTML='';if(!M){qbox.hidden=true;return}qbox.hidden=false;
  if(q.ok){qbox.innerHTML=`<b>⭐ ${M.t}</b><p>Missão completa! Você ganhou ${M.premio} estrelas.</p><button class="mbtn alt" id="csQde">🔁 Jogar de novo</button>`;$('#csQde').onclick=()=>{st.q={i:0,n:0,got:[],ok:false};if(cur==='castelo')st.itens=st.itens.filter(o=>o.i!=='coroa');save();render();qRender();qFala()};return}
  const P=M.passos[q.i];const tot=P.tipo==='achar'?P.spots.length:(P.n||1);
  qbox.innerHTML=`<b>✨ ${M.t}</b><p>${P.txt}</p><div class="csqd">${M.passos.map((_,k)=>`<i class="${k<q.i?'ok':k===q.i?'on':''}"></i>`).join('')}${tot>1?`<span>${q.n} de ${tot}</span>`:''}</div><button class="csqsom" aria-label="Ouvir de novo">🔊</button>`;
  qbox.querySelector('.csqsom').onclick=qFala;
  if(P.tipo==='achar')P.spots.forEach(([x,y],k)=>{if(q.got.includes(k))return;const b=document.createElement('button');b.className='csach';b.style.left=x+'%';b.style.top=y+'%';b.textContent=Array.isArray(P.e)?P.e[k]:P.e;b.dataset.k=k;finds.appendChild(b)})}
function qFala(){const M=MISSAO[cur],q=Q();if(!M||q.ok)return;speak(M.passos[q.i].txt,'ana')}
function qPasso(){const M=MISSAO[cur],q=Q();const P=M.passos[q.i];
  if(P){const precisa=[P.tipo==='tocar'&&P.i,P.tipo==='levar'&&!P.para.startsWith('p:')&&P.para,P.de&&P.de.i].filter(Boolean);
    precisa.forEach(i=>{if(!st.itens.some(o=>o.i===i)&&!(P.spawn&&P.spawn[0]===i)){st.itens.push({i,x:30+rnd(40),y:80+rnd(10),k:1,f:0,z:Date.now()%1e7});save();render()}});
    const quem=[P.de&&P.de.p,typeof P.para==='string'&&P.para.startsWith('p:')?P.para.slice(2):null].filter(Boolean);quem.forEach(p=>{if(!st.pers.some(x=>x.p===p)){st.pers.push({p,x:50+rnd(30),y:88,k:1});save();render()}})}
  if(P&&P.spawn&&!st.itens.some(o=>o.i===P.spawn[0])){/* coloca o que o passo precisa */st.itens.push({i:P.spawn[0],x:P.spawn[1],y:P.spawn[2],k:1,f:0,z:Date.now()%1e7});save();render();sparkAt(P.spawn[1],P.spawn[2]-8,6)}}
function qAvanca(){const M=MISSAO[cur],q=Q();q.i++;q.n=0;q.got=[];magia();
  if(q.i>=M.passos.length){q.ok=true;save();qRender();party();speak(M.fim,'ana');
    try{const w=+JSON.parse(localStorage.getItem('ana-estrelas')||'0')||0;localStorage.setItem('ana-estrelas',JSON.stringify(w+M.premio))}catch(e){}
    for(let k=0;k<14;k++)setTimeout(()=>sparkAt(Math.random()*100,Math.random()*80,1),k*70);
    ents.querySelectorAll('.csent').forEach((el,k)=>setTimeout(()=>bounce(el),k*90));
    setTimeout(()=>TH.complete(null,null,'casa:'+cur),2600);return}
  save();qPasso();qRender();setTimeout(qFala,700)}
finds.addEventListener('pointerdown',e=>{const b=e.target.closest('.csach');if(!b)return;e.stopPropagation();const M=MISSAO[cur],q=Q(),P=M.passos[q.i];const k=+b.dataset.k;
  q.got.push(k);q.n=q.got.length;sparkAt(P.spots[k][0],P.spots[k][1],6);tone('triangle',1319,1760,.2,.08);b.classList.add('pegou');
  if(P.vira){st.itens.push({i:P.vira,x:P.spots[k][0],y:P.spots[k][1]+8,k:1,f:0,z:Date.now()%1e7});render()}
  setTimeout(()=>{if(q.n>=P.spots.length)qAvanca();else{save();qRender();speak(['Achou!','Mais uma!','Muito bem!'][rnd(3)],'ana')}},350)});
function evento(tipo,dado){const M=MISSAO[cur];if(!M)return;const q=Q();if(q.ok)return;const P=M.passos[q.i];if(!P||P.tipo!==tipo)return;
  if(tipo==='tocar'&&dado===P.i){q.n++;if(q.n>=P.n)qAvanca();else{save();qRender()}}
  else if(tipo==='add'){q.n++;if(q.n>=P.n)qAvanca();else{save();qRender();speak(['Que lindo!','Mais um!'][rnd(2)],'ana')}}
  else if(tipo==='levar'){const o=dado;const ok=P.de.p?o.p===P.de.p:o.i===P.de.i;if(!ok)return;
    if(P.para.startsWith('p:')){const pp=st.pers.find(x=>x.p===P.para.slice(2)&&Math.abs(x.x-o.x)<9&&o.y<x.y+6&&o.y>x.y-((x.p==='ana'||x.p==='thur')?40:22));if(!pp)return;
      const idx=st.itens.indexOf(o);if(idx>=0&&ITEM[o.i].a==='comida'){st.itens.splice(idx,1);sel=null;$('#csSel').hidden=true;for(let k=0;k<3;k++)fxAt(pp.x,pp.y-14,'💗','sobe');speak('Nham nham! Obrigado!',pp.p)}
      else if(idx>=0){o.x=Math.min(96,pp.x+9);o.y=pp.y}qAvanca();return}
    const alvo=st.itens.find(it=>it.i===P.para&&Math.abs(it.x-o.x)<11&&Math.abs(it.y-o.y)<18);if(!alvo)return;
    /* deixa o que foi entregue ao lado (ou a coroa na cabeça), para não tampar o alvo */
    const aa=ITEM[alvo.i].a,ah=ITEM[alvo.i].h*alvo.k;
    if(o.i==='coroa'){o.x=alvo.x;o.y=alvo.y-ah*.72;o.k=.8}
    else if(aa==='cama'){o.x=alvo.x+(o.p?0:-ah*.15);o.y=alvo.y-ah*.3;if(o.p)o.dorme=true}
    else if(o.p&&aa==='sentar'){o.x=alvo.x;o.y=alvo.y-ah*.25;o.senta=true}
    else if(o.p&&aa==='banho'){o.x=alvo.x;o.y=alvo.y-4;for(let k=0;k<8;k++)setTimeout(()=>{fxAt(alvo.x+Math.random()*10-5,alvo.y-10,'🫧','sobe');bolha()},k*120)}else if(!o.p||P.para!=='unicornio'){o.x=Math.min(96,alvo.x+11);o.y=alvo.y}
    o.z=Date.now()%1e7;qAvanca()}}

/* ---------- arrastar ---------- */
let drag=null;
/* entre as coisas que estão embaixo do dedo, pega a menor (assim o ursinho em cima da cama é fácil de pegar) */
function alvoDo(e){const L=document.elementsFromPoint(e.clientX,e.clientY).map(x=>x.closest&&x.closest('.csent')).filter(Boolean);if(!L.length)return null;
  return[...new Set(L)].sort((a,b)=>{const ra=a.getBoundingClientRect(),rb=b.getBoundingClientRect();return ra.width*ra.height-rb.width*rb.height})[0]}
stage.addEventListener('pointerdown',e=>{const el=e.target.closest('.csent')?alvoDo(e):null;if(e.target.closest('.cssel'))return;
  if(!el){sel=null;$('#csSel').hidden=true;$$('.csent.sel').forEach(x=>x.classList.remove('sel'));if(SC[cur].magico){const r=rect();const x=(e.clientX-r.left)/r.width*100,y=(e.clientY-r.top)/r.height*100;sparkAt(x,y,4);cur==='mar'?bolha():tone('triangle',1500+rnd(500),2000,.15,.04)}return}
  const t=el.dataset.t,i=+el.dataset.i,o=t==='i'?st.itens[i]:st.pers[i];const r=rect();
  drag={t,i,o,el,sx:e.clientX,sy:e.clientY,ox:o.x,oy:o.y,moved:false,r};el.classList.add('drag');try{stage.setPointerCapture(e.pointerId)}catch(x){}});
stage.addEventListener('pointermove',e=>{if(!drag)return;const d=drag;const dx=(e.clientX-d.sx)/d.r.width*100,dy=(e.clientY-d.sy)/d.r.height*100;if(!d.moved&&Math.hypot(e.clientX-d.sx,e.clientY-d.sy)<8)return;
  if(!d.moved){d.moved=true;if(d.o.dorme||d.o.senta){d.o.dorme=d.o.senta=false;d.el.classList.remove('dorme','senta')}}
  d.o.x=Math.max(2,Math.min(98,d.ox+dx));d.o.y=Math.max(12,Math.min(100,d.oy+dy));d.el.style.left=d.o.x+'%';d.el.style.top=d.o.y+'%';
  if(SC[cur].magico&&Math.random()<.3)fxAt(d.o.x,d.o.y-5,'✨','',800)});
stage.addEventListener('pointerup',()=>{if(!drag)return;const d=drag;drag=null;d.el.classList.remove('drag');
  if(!d.moved){if(d.t==='i'){sel={t:'i',i:d.i};showSel();acao(d.o,d.i)}else{sel={t:'p',i:d.i};showSel();persToque(d.o,d.i)}return}
  d.o.z=Date.now()%1e7;pop(380);const _qi=Q()&&Q().i;evento('levar',d.o);if(Q()&&Q().i!==_qi){save();render();return}
  /* soltou um personagem em cima de algo, ou uma comida em cima de um personagem */
  if(d.t==='p'){const alvo=st.itens.find(it=>Math.abs(it.x-d.o.x)<ITEM[it.i].h*it.k*.35&&Math.abs(it.y-d.o.y)<8);
    if(alvo){const a=ITEM[alvo.i].a;if(a==='cama'){d.o.dorme=true;d.o.x=alvo.x;d.o.y=alvo.y-ITEM[alvo.i].h*alvo.k*.35;speak('Hora de dormir... boa noite!',d.o.p)}else if(a==='sentar'){d.o.senta=true;d.o.x=alvo.x;d.o.y=alvo.y-ITEM[alvo.i].h*alvo.k*.25;speak('Que sofá gostoso!',d.o.p)}else if(a==='banho'){d.o.x=alvo.x;d.o.y=alvo.y-4;for(let k=0;k<8;k++)setTimeout(()=>{fxAt(alvo.x+Math.random()*10-5,alvo.y-10,'🫧','sobe');bolha()},k*120);speak('Banho de espuma!',d.o.p)}else if(a==='unicornio'){d.o.x=alvo.x;d.o.y=alvo.y-ITEM[alvo.i].h*alvo.k*.4;magia();speak('Vamos voar, unicórnio!',d.o.p)}}}
  else if(ITEM[d.o.i].a==='comida'){const p=st.pers.find(p=>Math.abs(p.x-d.o.x)<7&&d.o.y<p.y+4&&d.o.y>p.y-(p.p==='ana'?36:18));
    if(p){const idx=st.itens.indexOf(d.o);st.itens.splice(idx,1);sel=null;$('#csSel').hidden=true;save();render();for(let k=0;k<3;k++)fxAt(p.x,p.y-(p.p==='ana'?30:14),'💗','sobe');tone('sine',500,900,.12,.1);tone('sine',600,1000,.12,.1,.15);speak(['Nham nham! Que delícia!','Hummm, gostoso!','Obrigada! Que fome!'][rnd(3)],p.p);return}}
  save();render()});
function showSel(){$$('.csent.sel').forEach(x=>x.classList.remove('sel'));if(!sel)return;const el=elOf(sel.t,sel.i);if(!el){$('#csSel').hidden=true;return}el.classList.add('sel');const o=sel.t==='i'?st.itens[sel.i]:st.pers[sel.i];const b=$('#csSel');b.hidden=false;b.style.left=Math.min(84,Math.max(10,o.x))+'%';b.style.top=Math.max(2,o.y-(sel.t==='i'?ITEM[o.i].h*o.k:(o.p==='ana'?34:16)*o.k)-12)+'%'}
$('#csSel').onclick=e=>{const b=e.target.closest('[data-a]');if(!b||!sel)return;const L=sel.t==='i'?st.itens:st.pers,o=L[sel.i];if(!o)return;pop(560);
  switch(b.dataset.a){case'mais':o.k=Math.min(2.4,(o.k||1)*1.2);break;case'menos':o.k=Math.max(.4,(o.k||1)/1.2);break;case'virar':o.f=o.f?0:1;break;case'frente':o.z=Date.now()%1e7;break;case'lixo':L.splice(sel.i,1);sel=null;$('#csSel').hidden=true;break}save();render()};

/* ---------- foto para a galeria ---------- */
$('#csFoto').onclick=async()=>{const W=1600,H=1000;const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
  const loadImg=src=>new Promise(res=>{const im=new Image();im.onload=()=>res(im);im.onerror=()=>res(null);im.src=src});
  const svgUrl=s=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);
  const bg=await loadImg(svgUrl(fundo(cur,st).replace('<svg ','<svg width="1600" height="1000" ')));if(bg)x.drawImage(bg,0,0,W,H);
  const r=rect(),sx=W/r.width,sy=H/r.height,S=Math.max(sx,sy);
  for(const el of ents.querySelectorAll('.csent')){const b=el.getBoundingClientRect();const L=(b.left-r.left)*sx,T=(b.top-r.top)*sy,w=b.width*sx,h=b.height*sy;const flip=getComputedStyle(el).getPropertyValue('--f').trim()==='-1';
    x.save();if(flip){x.translate(L+w/2,0);x.scale(-1,1);x.translate(-(L+w/2),0)}
    const em=el.querySelector('.cse'),im=el.querySelector('img'),sv=el.querySelector('svg');
    if(em){x.font=`${h*.9}px "Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji",sans-serif`;x.textAlign='center';x.textBaseline='bottom';x.fillText(em.textContent,L+w/2,T+h)}
    else if(im){const i2=await loadImg(im.src);if(i2){const ar=i2.width/i2.height;const hh=h,ww=hh*ar;x.drawImage(i2,L+w/2-ww/2,T,ww,hh)}}
    else if(sv){const i2=await loadImg(svgUrl(sv.outerHTML.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="'+(w|0)+'" height="'+(h|0)+'" ')));if(i2)x.drawImage(i2,L,T,w,h)}
    x.restore()}
  if(st.noite){x.fillStyle='rgba(20,20,70,.35)';x.fillRect(0,0,W,H)}
  TH.complete(c.toDataURL('image/jpeg',.88),null,'casa:'+cur)};

/* Casinha e Mundos Mágicos usam a mesma tela, com cenários diferentes */
TH.onShow.casinha=()=>{sec.classList.toggle('magico',mode==='magico');cat=mode==='magico'?'Mágicos':'Móveis';const ok=mode==='magico'?SC[cur]&&SC[cur].magico:SC[cur]&&SC[cur].casa;abrir(ok&&cur!=='castelo'?cur:(mode==='magico'?'floresta':'quarto'))};
document.addEventListener('click',e=>{const b=e.target.closest('[data-tile="casinha"],[data-tile="magico"]');if(!b)return;
  mode=b.dataset.tile==='magico'?'magico':'casinha';if(mode==='magico'){e.stopPropagation();pop(460);TH.show('casinha')}},true);
window.CASINHA={ACTS:Object.keys(SC).map(k=>'casa:'+k)};
}

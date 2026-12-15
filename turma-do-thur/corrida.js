/* Turma do Thur — Corrida: 3 pistas, pular e desviar, pegar estrelas, doces e moedas (estilo Subway Surfers, bem colorido) */
'use strict';
{
const TH=window.TH,{$,$$,pop,speak,party,toast,rnd}=TH;
const LS={get(k,d){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
function tone(type,f1,f2,dur,vol=.1,delay=0){if(!TH.cfg.som)return;const a=TH.actx();if(!a)return;try{const t=a.currentTime+delay,o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(Math.max(30,f2),t+dur);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g).connect(a.destination);o.start(t);o.stop(t+dur+.02)}catch(e){}}
const sCoin=()=>{tone('square',988,988,.06,.05);tone('square',1319,1319,.12,.05,.06)};
const sJump=()=>tone('sine',300,800,.18,.1);
const sHit=()=>{tone('sawtooth',220,60,.35,.12)};
const sPower=()=>[784,988,1175,1568].forEach((f,i)=>tone('triangle',f,f,.2,.07,i*.07));

/* temas */
const TEMAS={
  parque:{n:'Parque',e:'🌳',ceu:['#8FD3F5','#D9F3FF'],chao:'#7BD66B',chao2:'#6CC75C',pista:'#E8C48A',faixa:'#fff',borda:'#C98B4E',lado:['🌳','🌷','🌻','🌲','🏡'],baixos:['🚧','🪨','🦆'],altos:['🌳','📦','🚌'],doces:['🍬','🍭']},
  doces:{n:'Terra dos Doces',e:'🍭',ceu:['#FFC4E1','#FFF0F7'],chao:'#BFF0DA',chao2:'#A8E6CB',pista:'#FF8FB8',faixa:'#fff',borda:'#E0569B',lado:['🍭','🍬','🧁','🍩','🎂'],baixos:['🍩','🍪','🧃'],altos:['🎂','🍦','🧁'],doces:['🍬','🍫']},
  nuvens:{n:'Arco-íris',e:'🌈',ceu:['#B69CFF','#FFD3EA'],chao:'#FFFFFF',chao2:'#F1ECFF',pista:'#C9B6FF',faixa:'#FFD60A',borda:'#9B5DE5',lado:['☁️','🌈','⭐','🦄','🏰'],baixos:['☁️','🌙','💎'],altos:['🏰','🌈','🦄'],doces:['🍭','🧁']},
  praia:{n:'Praia',e:'🏖️',ceu:['#6FD3F7','#E0F7FF'],chao:'#F5D99B',chao2:'#EFCF86',pista:'#4FB3F0',faixa:'#fff',borda:'#1E6FB8',lado:['🌴','⛱️','🐚','🦀','🏝️'],baixos:['🦀','🐚','🏐'],altos:['🌴','⛱️','🗿'],doces:['🍦','🍉']}};
const PERS=[['thur','Thur','img/thur/costas.webp','img/thur/costas.webp','img/thur/costas.webp',1],['zuzu','Zuzu','img/poses/zuzu-costas.webp','img/poses/zuzu-costas.webp','img/poses/zuzu-costas.webp',1],['lelo','Lelo','img/poses/lelo-costas.webp','img/poses/lelo-costas.webp','img/poses/lelo-costas.webp',1],['pituca','Pituca','img/poses/pituca-costas.webp','img/poses/pituca-costas.webp','img/poses/pituca-costas.webp',1],['bubu','Bubu','img/poses/bubu-costas.webp','img/poses/bubu-costas.webp','img/poses/bubu-costas.webp',1]];
const IMG={};function img(src){if(!IMG[src]){const i=new Image();i.src=src;IMG[src]=i}return IMG[src]}
/* moedas compram coisas na Loja da Corrida; balas servem para continuar a corrida */
const PFX='thur';
const LOJA={
  rodas:{n:'Rodinhas',itens:[['nada','Correndo',0,'👟'],['patins','Patins',60,'🛼'],['skate','Skate',80,'🛹'],['patinete','Patinete',100,'🛴']]},
  rastro:{n:'Rastros',itens:[['nada','Sem rastro',0,'🚫'],['brilho','Brilhos',30,'✨'],['coracao','Corações',30,'💖'],['bolha','Bolhas',30,'🫧'],['estrela','Estrelinhas',40,'⭐'],['arco','Arco-íris',60,'🌈']]},
  melhoria:{n:'Melhorias',itens:[['arco','Arco-íris mais demorado','🌈',[50,100,150]],['ima','Ímã mais forte','🧲',[40,80,120]],['escudo','Começar com escudo','🛡️',[60]]]}};
let L=Object.assign({rodas:'nada',rastro:'nada',tem:[],arco:0,ima:0,escudo:0},LS.get(PFX+'-corrida-loja',{}));
const saveL=()=>LS.set(PFX+'-corrida-loja',L);
const bolso=k=>{try{return +JSON.parse(localStorage.getItem(PFX+'-'+k)||'0')||0}catch(e){return 0}};
const guarda=(k,v)=>{try{localStorage.setItem(PFX+'-'+k,JSON.stringify(Math.max(0,v)))}catch(e){}};
/* emojis desenhados uma vez num canvas pequeno (fica rápido no celular) */
const EM={};function emo(e){if(!EM[e]){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.font='104px "Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(e,64,70);EM[e]=c}return EM[e]}

/* ---------- tela ---------- */
const sec=document.createElement('section');sec.id='corrida';sec.className='view';sec.setAttribute('aria-label','Corrida');
sec.innerHTML=`<div class="bar"><button class="ico" id="crBack" aria-label="Voltar"><svg><use href="#i-back"/></svg></button><h2>Corrida</h2>
<div class="crhud"><span>⭐ <b id="crS">0</b></span><span>🍬 <b id="crD">0</b></span><span>🪙 <b id="crM">0</b></span><span id="crV">❤️❤️❤️</span><span class="crdist"><b id="crDist">0</b> m</span></div><button class="ico" id="crPausa" aria-label="Pausar">⏸️</button></div>
<div class="crwrap" id="crWrap"><canvas id="crCv"></canvas>
<div class="crctl"><button id="crL" aria-label="Esquerda">◀</button><button id="crU" aria-label="Pular">▲</button><button id="crR" aria-label="Direita">▶</button></div>
<div class="crover" id="crMenu"><h3>Escolha o caminho</h3><div class="crtemas" id="crTemas"></div><h3>Quem vai correr?</h3><div class="crpers" id="crPers"></div><div class="row"><button class="mbtn ok" id="crGo">▶ Correr!</button><button class="mbtn alt" id="crLojaB">🛒 Loja</button></div><p class="crbolso" id="crBolso"></p><p class="crrec" id="crRec"></p></div>
<div class="crover" id="crFim" hidden><h3 id="crFimT">Fim da corrida!</h3><div class="crres" id="crRes"></div><button class="mbtn ok" id="crCont" hidden>💖 Continuar (🍬 15)</button><div class="row"><button class="mbtn" id="crDe">🔁 De novo</button><button class="mbtn alt" id="crLojaF">🛒 Loja</button><button class="mbtn alt" id="crMn">🏁 Trocar</button></div></div></div>`;
document.body.insertBefore(sec,document.getElementById('veil'));
const lojaEl=document.createElement('div');lojaEl.className='crover crloja';lojaEl.id='crLoja';lojaEl.hidden=true;$('#crWrap').appendChild(lojaEl);
const cv=$('#crCv'),ctx=cv.getContext('2d');
let tema=LS.get('thur-corrida-tema','parque'),quem=LS.get('thur-corrida-quem','thur');
function menu(){G=null;$('#crFim').hidden=true;$('#crMenu').hidden=false;
  $('#crTemas').innerHTML=Object.entries(TEMAS).map(([k,t])=>`<button class="crop${k===tema?' on':''}" data-tema="${k}" style="background:linear-gradient(${t.ceu[0]},${t.pista})"><span>${t.e}</span><b>${t.n}</b></button>`).join('');
  $('#crPers').innerHTML=PERS.map(([k,n,a])=>`<button class="crop${k===quem?' on':''}" data-quem="${k}"><img src="${k==='thur'?'img/thur.png':'img/pets/'+k+'.png'}" alt=""><b>${n}</b></button>`).join('');
  const rec=LS.get('thur-corrida-rec',0);$('#crRec').textContent=rec?`Recorde: ${rec} metros`:'';
  $('#crBolso').innerHTML=`Guardado: 🪙 <b>${bolso('moedas')}</b> &nbsp; 🍬 <b>${bolso('balas')}</b> &nbsp; ⭐ <b>${bolso('estrelas')}</b>`;draw0()}
/* ---------- Loja da Corrida ---------- */
function loja(){const m=bolso('moedas');let h=`<button class="crx" id="crLx" aria-label="Fechar">✕</button><h3>🛒 Loja da Corrida</h3><p class="crbolso">Você tem 🪙 <b>${m}</b> moedas</p>`;
  ['rodas','rastro'].forEach(cat=>{h+=`<h4>${LOJA[cat].n}</h4><div class="crshop">`+LOJA[cat].itens.map(([id,n,p,e])=>{const tem=!p||L.tem.includes(cat+':'+id),usa=L[cat]===id;
    return`<button class="crsi${usa?' on':''}" data-cat="${cat}" data-id="${id}"><span>${e}</span><b>${n}</b><i>${usa?'Usando':tem?'Usar':'🪙 '+p}</i></button>`}).join('')+'</div>'});
  h+=`<h4>${LOJA.melhoria.n}</h4><div class="crshop">`+LOJA.melhoria.itens.map(([id,n,e,ps])=>{const nv=L[id]||0,max=nv>=ps.length;return`<button class="crsi${max?' on':''}" data-up="${id}"><span>${e}</span><b>${n}</b><i>${max?'No máximo!':'🪙 '+ps[nv]}</i><small>${ps.length>1?'●'.repeat(nv)+'○'.repeat(ps.length-nv):''}</small></button>`}).join('')+'</div>';
  h+=`<h4>Cofrinho</h4><div class="crshop"><button class="crsi" data-cofre="1"><span>🐷</span><b>Trocar 10 moedas por 1 estrela</b><i>🪙 10 → ⭐ 1</i></button></div>`;
  lojaEl.innerHTML=h;lojaEl.hidden=false}
function gastar(p,ok){const m=bolso('moedas');if(m<p){TH.ask(`Faltam ${p-m} moedas. Pegue moedas 🪙 na corrida! Vamos correr?`,()=>{lojaEl.hidden=true;start()});return}
  TH.ask(`Gastar ${p} moedas?`,()=>{guarda('moedas',m-p);ok();saveL();sCoin();party();loja();menuBolso()})}
const menuBolso=()=>{const b=$('#crBolso');if(b)b.innerHTML=`Guardado: 🪙 <b>${bolso('moedas')}</b> &nbsp; 🍬 <b>${bolso('balas')}</b> &nbsp; ⭐ <b>${bolso('estrelas')}</b>`};
lojaEl.onclick=e=>{const b=e.target.closest('button');if(!b)return;pop(520);
  if(b.id==='crLx'){lojaEl.hidden=true;menuBolso();return}
  if(b.dataset.cat){const cat=b.dataset.cat,id=b.dataset.id,it=LOJA[cat].itens.find(x=>x[0]===id),k=cat+':'+id;
    if(!it[2]||L.tem.includes(k)){L[cat]=id;saveL();loja();return}gastar(it[2],()=>{L.tem.push(k);L[cat]=id;speak('Oba! Comprei '+it[1].toLowerCase()+'!',quem)});return}
  if(b.dataset.up){const id=b.dataset.up,it=LOJA.melhoria.itens.find(x=>x[0]===id),nv=L[id]||0;if(nv>=it[3].length)return;gastar(it[3][nv],()=>{L[id]=nv+1;speak('Fiquei mais forte!',quem)});return}
  if(b.dataset.cofre){const m=bolso('moedas');if(m<10){TH.ask('Você precisa de 10 moedas para trocar. Vamos correr?',()=>{lojaEl.hidden=true;start()});return}
    guarda('moedas',m-10);guarda('estrelas',bolso('estrelas')+1);sCoin();loja();menuBolso();speak('Uma estrela para o cofrinho!',quem)}};
$('#crLojaB').onclick=()=>{pop(480);loja()};$('#crLojaF').onclick=()=>{pop(480);$('#crFim').hidden=true;$('#crMenu').hidden=false;menu();loja()};
$('#crTemas').onclick=e=>{const b=e.target.closest('[data-tema]');if(!b)return;tema=b.dataset.tema;LS.set('thur-corrida-tema',tema);pop(520);menu()};
$('#crPers').onclick=e=>{const b=e.target.closest('[data-quem]');if(!b)return;quem=b.dataset.quem;LS.set('thur-corrida-quem',quem);pop(560);menu();speak(quem==='thur'?'Eu vou correr!':'Eu quero correr!',quem)};

/* ---------- jogo ---------- */
let G=null,raf=0,lastT=0;
function resize(){const r=$('#crWrap').getBoundingClientRect();const d=Math.min(devicePixelRatio||1,1.5);cv.width=r.width*d|0;cv.height=r.height*d|0;cv.style.width=r.width+'px';cv.style.height=r.height+'px'}
window.addEventListener('resize',()=>{if(sec.classList.contains('on')){resize();if(!G)draw0()}});
function start(){resize();const p=PERS.find(x=>x[0]===quem);[p[2],p[3],p[4]].forEach(img);
  G={t:TEMAS[tema],p,lane:0,lx:0,y:0,vy:0,spd:9,dist:0,objs:[],side:[],next:6,sideNext:0,vidas:3,inv:0,arco:0,s:0,d:0,m:0,run:0,on:true,pausa:false,fim:false,shake:0,parts:[],trail:[],trailT:0,ima:0,meter:0,escudo:L.escudo?1:0,cont:0,salvo:{s:0,d:0,m:0}};
  $('#crMenu').hidden=true;$('#crFim').hidden=true;lojaEl.hidden=true;hud();lastT=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(loop);speak('Já!',quem);sPower()}
$('#crCont').onclick=()=>{const g=G;if(!g||!g.fim)return;const b=bolso('balas');if(b<15)return;guarda('balas',b-15);g.cont++;g.fim=false;g.vidas=1;g.inv=2.5;g.objs=g.objs.filter(o=>o.d>10);
  $('#crFim').hidden=true;hud();sPower();speak('Vamos continuar!',quem);lastT=performance.now();raf=requestAnimationFrame(loop)};
$('#crGo').onclick=start;$('#crDe').onclick=start;$('#crMn').onclick=()=>{pop(480);menu()};
$('#crBack').onclick=()=>{cancelAnimationFrame(raf);G=null;pop(440);TH.show('home')};
$('#crPausa').onclick=()=>{if(!G||G.fim)return;G.pausa=!G.pausa;$('#crPausa').textContent=G.pausa?'▶️':'⏸️';if(!G.pausa){lastT=performance.now();raf=requestAnimationFrame(loop)}};
function hud(){if(!G)return;$('#crS').textContent=G.s;$('#crD').textContent=G.d;$('#crM').textContent=G.m;$('#crV').textContent='❤️'.repeat(G.vidas)+'🤍'.repeat(3-G.vidas);$('#crDist').textContent=G.dist|0}
const mover=dir=>{if(!G||G.fim||G.pausa)return;const n=Math.max(-1,Math.min(1,G.lane+dir));if(n!==G.lane){G.lane=n;tone('sine',500,700,.06,.05)}};
const pular=()=>{if(!G||G.fim||G.pausa)return;if(G.y<=0.01){G.vy=9.5;sJump()}};
$('#crL').onpointerdown=e=>{e.preventDefault();mover(-1)};$('#crR').onpointerdown=e=>{e.preventDefault();mover(1)};$('#crU').onpointerdown=e=>{e.preventDefault();pular()};
document.addEventListener('keydown',e=>{if(!sec.classList.contains('on'))return;if(e.key==='ArrowLeft')mover(-1);else if(e.key==='ArrowRight')mover(1);else if(e.key==='ArrowUp'||e.key===' ')pular()});
/* deslizar o dedo */
let sw=null;cv.addEventListener('pointerdown',e=>{sw=[e.clientX,e.clientY,performance.now()]});
cv.addEventListener('pointerup',e=>{if(!sw)return;const dx=e.clientX-sw[0],dy=e.clientY-sw[1];if(Math.abs(dx)<24&&Math.abs(dy)<24){pular()}else if(Math.abs(dx)>Math.abs(dy))mover(dx>0?1:-1);else if(dy<0)pular();sw=null});

/* gerar obstáculos e coisas para pegar, sempre deixando um caminho livre */
function gerar(){const t=G.t,d=60;const livre=rnd(3)-1;const tipo=Math.random();
  [-1,0,1].forEach(l=>{if(l===livre)return;if(Math.random()<.55){const baixo=Math.random()<.5;G.objs.push({l,d,k:baixo?'baixo':'alto',e:baixo?t.baixos[rnd(t.baixos.length)]:t.altos[rnd(t.altos.length)]})}});
  if(tipo<.08)G.objs.push({l:livre,d:d,k:'arco',e:'🌈'});
  else if(tipo<.16)G.objs.push({l:livre,d:d,k:'vida',e:'💖'});
  else{const what=Math.random();const k=what<.6?'estrela':what<.82?'doce':'moeda';for(let i=0;i<5;i++)G.objs.push({l:livre,d:d+i*2.2,k,e:k==='estrela'?'⭐':k==='moeda'?'🪙':t.doces[rnd(t.doces.length)]})}
  G.next=G.dist+Math.max(9,16-G.spd*.3)}
function loop(now){if(!G||!G.on||G.pausa)return;let dt=Math.min(.05,(now-lastT)/1000);lastT=now;update(dt);draw();if(!G.fim)raf=requestAnimationFrame(loop)}
function update(dt){const g=G;g.spd=Math.min(22,9+g.dist/90);const dz=g.spd*dt;g.dist+=dz;g.run+=dt*g.spd;
  g.lx+=(g.lane-g.lx)*Math.min(1,dt*14);g.vy-=26*dt;g.y=Math.max(0,g.y+g.vy*dt);if(g.y===0)g.vy=Math.max(0,g.vy);
  if(g.inv>0)g.inv-=dt;if(g.arco>0)g.arco-=dt;if(g.shake>0)g.shake-=dt;if(g.ima>0)g.ima-=dt;
  /* ímã: no arco-íris e no turbo de açúcar, as coisas boas vêm para a pista da personagem */
  if(g.ima>0||g.arco>0)for(const o of g.objs){if(o.k!=='baixo'&&o.k!=='alto'&&o.d<16&&o.d>0)o.l+=(g.lx-o.l)*Math.min(1,dt*(4+L.ima*1.5))}
  /* rastro comprado na loja */
  if(L.rastro!=='nada'){g.trailT-=dt;if(g.trailT<=0){g.trailT=.07;const e=LOJA.rastro.itens.find(x=>x[0]===L.rastro)[3];g.trail.push({x:g.lx+(Math.random()-.5)*.25,t:0,e,y:g.y})}}
  g.trail.forEach(p=>p.t+=dt);g.trail=g.trail.filter(p=>p.t<.7);
  g.objs.forEach(o=>o.d-=dz);g.side.forEach(o=>o.d-=dz);
  if(g.dist>=g.next)gerar();
  if(g.dist>=g.sideNext){[-1,1].forEach(s=>{if(Math.random()<.8)g.side.push({s,d:60,e:g.t.lado[rnd(g.t.lado.length)],o:2.2+Math.random()*1.4})});g.sideNext=g.dist+3+Math.random()*3}
  /* colisões */
  for(const o of g.objs){if(o.hit||o.d>0.9||o.d<-0.6)continue;if(Math.abs(o.l-g.lx)>.45)continue;
    if(o.k==='baixo'||o.k==='alto'){if(o.k==='baixo'&&g.y>.9)continue;if(g.inv>0||g.arco>0){if(g.arco>0){o.hit=1;o.voa=1;tone('triangle',1200,1600,.1,.05)}continue}
      if(g.escudo>0){g.escudo=0;o.hit=1;o.voa=1;g.inv=1.2;sPower();speak('O escudo me protegeu!',quem);continue}
      o.hit=1;g.vidas--;g.inv=1.6;g.shake=.35;sHit();hud();if(navigator.vibrate)try{navigator.vibrate(120)}catch(e){}
      if(g.vidas<=0){fim();return}speak(['Ai! Cuidado!','Opa!','Quase!'][rnd(3)],quem)}
    else{o.hit=1;o.pega=1;if(o.k==='estrela'){g.s+=g.arco>0?2:1;sCoin()}else if(o.k==='moeda'){g.m++;sCoin()}
      else if(o.k==='doce'){g.d++;g.meter++;sCoin();if(g.meter>=10){g.meter=0;g.ima=5+L.ima*2;sPower();speak('Turbo de açúcar!',quem)}}
      else if(o.k==='arco'){g.arco=5+L.arco*2;g.y=0;g.vy=0;sPower();speak('Arco-íris mágico! Estrelas em dobro!',quem)}else if(o.k==='vida'){g.vidas=Math.min(3,g.vidas+1);sPower()}
      for(let i=0;i<5;i++)g.parts.push({x:o.l,y:.5,vx:(Math.random()-.5)*2,vy:Math.random()*2+1,t:.6,e:o.k==='estrela'?'✨':'✦'});hud()}}
  g.objs=g.objs.filter(o=>o.d>-2&&!o.pega);g.side=g.side.filter(o=>o.d>-2);
  g.parts.forEach(p=>{p.t-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt});g.parts=g.parts.filter(p=>p.t>0);
  if((g.dist|0)%50===0&&(g.dist|0)!==g._ultimo50){g._ultimo50=g.dist|0;if(g.dist>10){tone('triangle',1047,1047,.1,.05)}}
  $('#crDist').textContent=g.dist|0}
/* projeção: d = distância à frente (0 = personagem) */
function proj(l,d,W,H){const por=H>W;const hy=H*(por?.4:.36),by=H*(por?.82:1.02);const p=1/(1+Math.max(-.9,d)/10);const y=hy+(by-hy)*p;const lw=W*.24;return{x:W/2+l*lw*p,y,p}}
function draw0(){resize();const W=cv.width,H=cv.height;G0=G0||{t:TEMAS[tema],dist:0,objs:[],side:[],run:0,lx:0,y:0,parts:[],p:PERS.find(x=>x[0]===quem)};G0.t=TEMAS[tema];G0.p=PERS.find(x=>x[0]===quem);const k=G;G=G0;draw();G=k}
let G0=null;
function draw(){const g=G,W=cv.width,H=cv.height,t=g.t;ctx.save();if(g.shake>0)ctx.translate((Math.random()-.5)*14,(Math.random()-.5)*8);
  const hy=H*(H>W?.4:.36);const gk=t.n+W+'x'+H;if(draw.gk!==gk){draw.gk=gk;draw.gr=ctx.createLinearGradient(0,0,0,hy);draw.gr.addColorStop(0,t.ceu[0]);draw.gr.addColorStop(1,t.ceu[1])}ctx.fillStyle=draw.gr;ctx.fillRect(-20,-20,W+40,hy+22);
  /* sol e nuvens */
  ctx.fillStyle='#FFE066';ctx.beginPath();ctx.arc(W*.85,H*.1,H*.06,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.9)';[[.18,.12,1],[.5,.07,.7],[.7,.18,.8]].forEach(([x,y,s])=>{const cx=((x*W-(g.dist*3)%W)+W)%W;ctx.beginPath();ctx.ellipse(cx,y*H,60*s*W/1000,22*s*W/1000,0,0,7);ctx.arc(cx-20*s*W/1000,y*H-10*s*W/1000,22*s*W/1000,0,7);ctx.arc(cx+18*s*W/1000,y*H-14*s*W/1000,26*s*W/1000,0,7);ctx.fill()});
  ctx.fillStyle=t.chao;ctx.fillRect(-20,hy,W+40,H-hy+20);
  /* faixas de grama passando */
  for(let i=0;i<14;i++){const d=((i*4.5-g.dist%9)+60)%60;const a=proj(0,d,W,H),b=proj(0,d+2.2,W,H);ctx.fillStyle=t.chao2;ctx.fillRect(-20,b.y,W+40,a.y-b.y)}
  /* pista */
  const pts=[proj(-1.6,60,W,H),proj(1.6,60,W,H),proj(1.6,-.9,W,H),proj(-1.6,-.9,W,H)];ctx.fillStyle=t.pista;ctx.beginPath();pts.forEach((q,i)=>i?ctx.lineTo(q.x,q.y):ctx.moveTo(q.x,q.y));ctx.closePath();ctx.fill();
  ctx.strokeStyle=t.borda;ctx.lineWidth=W*.012;ctx.beginPath();ctx.moveTo(pts[0].x,pts[0].y);ctx.lineTo(pts[3].x,pts[3].y);ctx.moveTo(pts[1].x,pts[1].y);ctx.lineTo(pts[2].x,pts[2].y);ctx.stroke();
  /* faixas entre as pistas */
  ctx.fillStyle=t.faixa;for(const l of [-.5,.5])for(let i=0;i<20;i++){const d=((i*3-g.dist%6)+60)%60;const a=proj(l,d,W,H),b=proj(l,d+1.3,W,H);const w=W*.008*a.p+1;ctx.beginPath();ctx.moveTo(a.x-w,a.y);ctx.lineTo(a.x+w,a.y);ctx.lineTo(b.x+w*b.p/a.p,b.y);ctx.lineTo(b.x-w*b.p/a.p,b.y);ctx.fill()}
  /* tudo o que tem profundidade, do mais longe para o mais perto */
  const U=Math.min(H,W*.9);const list=[...g.side.map(o=>({d:o.d,f:()=>{const q=proj(o.s*o.o,o.d,W,H);const s=U*.3*q.p;ctx.drawImage(emo(o.e),q.x-s/2,q.y-s*.92,s,s)}})),
    ...g.objs.map(o=>({d:o.d,f:()=>{const q=proj(o.l,o.d,W,H);let s=U*(o.k==='alto'?.3:o.k==='baixo'?.17:.13)*q.p;let yy=q.y;
      if(o.k==='baixo'||o.k==='alto'){ctx.fillStyle='rgba(0,0,0,.15)';ctx.beginPath();ctx.ellipse(q.x,q.y,s*.45,s*.12,0,0,7);ctx.fill()}
      else{yy-=H*.05*q.p+Math.sin(g.run*.8+o.d)*H*.012*q.p}
      if(o.voa){yy-=(1-q.p)*H*.3}ctx.drawImage(emo(o.e),q.x-s/2,yy-s*.95,s,s)}})),
    {d:0.0001,f:()=>{drawTrail(W,H);drawPlayer(W,H)}}].sort((a,b)=>b.d-a.d);list.forEach(o=>o.f());
  g.parts.forEach(p=>{const q=proj(p.x,0,W,H);ctx.globalAlpha=Math.max(0,p.t/.6);ctx.drawImage(emo(p.e),q.x-H*.03+p.vx*30,q.y-H*.2-p.y*H*.12,H*.06,H*.06);ctx.globalAlpha=1});
  if(g.arco>0){ctx.globalAlpha=.18+.08*Math.sin(g.run*3);const rg=ctx.createLinearGradient(0,0,W,0);['#FF4D4D','#FFD60A','#4CC764','#4FB3F0','#9B5DE5'].forEach((c,i)=>rg.addColorStop(i/4,c));ctx.fillStyle=rg;ctx.fillRect(0,0,W,H);ctx.globalAlpha=1}
  if(G.on&&!G.fim)drawPoderes(W,H);
  ctx.restore()}
function drawTrail(W,H){const g=G;if(!g.trail)return;const U=Math.min(H,W*.9);for(const p of g.trail){const q=proj(p.x,-p.t*1.3,W,H);const s=U*.07*q.p*(1-p.t*.6);ctx.globalAlpha=Math.max(0,1-p.t/.7);ctx.drawImage(emo(p.e),q.x-s/2,q.y-H*.1-s-(g.arco>0?H*.1:0),s,s)}ctx.globalAlpha=1}
function drawPoderes(W,H){const g=G,u=Math.min(W,H)/18;let x=u*.6,y=u*.6;ctx.font=`800 ${u*.62}px "Baloo 2",sans-serif`;ctx.textBaseline='middle';
  const barra=(e,f,cor,txt)=>{ctx.fillStyle='rgba(255,255,255,.88)';ctx.beginPath();ctx.roundRect(x,y,u*5.4,u*1.3,u*.65);ctx.fill();ctx.drawImage(emo(e),x+u*.15,y+u*.1,u*1.1,u*1.1);
    ctx.fillStyle='#eee';ctx.beginPath();ctx.roundRect(x+u*1.4,y+u*.42,u*3.7,u*.46,u*.23);ctx.fill();ctx.fillStyle=cor;ctx.beginPath();ctx.roundRect(x+u*1.4,y+u*.42,u*3.7*Math.max(0,Math.min(1,f)),u*.46,u*.23);ctx.fill();
    if(txt){ctx.fillStyle='#2E2440';ctx.fillText(txt,x+u*5.6,y+u*.66)}y+=u*1.5};
  if(g.arco>0)barra('🌈',g.arco/(5+L.arco*2),'#FF4FA3','x2 ⭐');
  if(g.ima>0)barra('🧲',g.ima/(5+L.ima*2),'#4FB3F0','Turbo!');
  barra('🍬',g.meter/10,'#FF9F1C',g.meter+'/10');
  if(g.escudo>0){ctx.drawImage(emo('🛡️'),x+u*.15,y,u*1.2,u*1.2)}}
function drawPlayer(W,H){const g=G;const q=proj(g.lx,0,W,H);const p=g.p;const no_ar=g.y>.05;
  const src=no_ar?p[4]:(Math.floor(g.run*1.6)%2?p[2]:p[3]);const im=img(src);const U=Math.min(H,W*(H>W?1.25:.9));const hh=U*(p[0]==='thur'?.36:.2);
  const voa=g.arco>0?Math.min(1,g.arco)*H*.12:0;const roda=L.rodas!=='nada'&&!no_ar;
  const yy=q.y-H*.06-g.y*H*.07-voa-(roda?hh*.12:0);
  if(voa){/* faixa de arco-íris embaixo dela */['#FF4D4D','#FF9F1C','#FFD60A','#4CC764','#4FB3F0','#9B5DE5'].forEach((c,i)=>{ctx.strokeStyle=c;ctx.lineWidth=H*.012;ctx.beginPath();ctx.moveTo(q.x-hh*.3,yy+i*H*.012);ctx.quadraticCurveTo(q.x,yy+H*.25+i*H*.012,q.x+hh*.1,H*1.05);ctx.stroke()})}ctx.fillStyle='rgba(0,0,0,.2)';ctx.beginPath();ctx.ellipse(q.x,q.y-H*.05,hh*.28*(1-g.y*.06),hh*.06,0,0,7);ctx.fill();
  if(g.inv>0&&Math.floor(g.inv*10)%2)ctx.globalAlpha=.4;
  if(im.complete&&im.naturalWidth){const w=hh*im.naturalWidth/im.naturalHeight;const bob=no_ar?0:Math.abs(Math.sin(g.run*1.6*Math.PI))*U*.014*(p[5]?1:2.2);
    if(roda){ctx.drawImage(emo(LOJA.rodas.itens.find(x=>x[0]===L.rodas)[3]),q.x-hh*.22,yy-hh*.06,hh*.44,hh*.44);ctx.save();ctx.translate(q.x,yy);ctx.rotate((g.lane-g.lx)*.3);ctx.drawImage(im,-w/2,-hh,w,hh);ctx.restore()}
    else if(p[5]){/* de costas: balança de um lado para o outro e troca o passo, como se estivesse correndo para dentro da pista */
      const passo=Math.floor(g.run*1.6)%2,inc=no_ar?0:(passo?.07:-.07)+(g.lane-g.lx)*.25;ctx.save();ctx.translate(q.x,yy-bob);ctx.rotate(inc);if(passo&&!no_ar)ctx.scale(-1,1);ctx.drawImage(im,-w/2,-hh,w,hh);ctx.restore()}
    else ctx.drawImage(im,q.x-w/2,yy-hh-bob,w,hh)}
  ctx.globalAlpha=1;if(g.arco>0){ctx.drawImage(emo('✨'),q.x+hh*.2,yy-hh,H*.06,H*.06)}
  if(g.escudo>0){ctx.strokeStyle='rgba(79,179,240,.8)';ctx.fillStyle='rgba(180,230,255,.22)';ctx.lineWidth=H*.008;ctx.beginPath();ctx.ellipse(q.x,yy-hh*.5,hh*.42,hh*.58,0,0,7);ctx.fill();ctx.stroke()}}
function fim(){const g=G;g.fim=true;cancelAnimationFrame(raf);const metros=g.dist|0;const rec=LS.get('thur-corrida-rec',0);const novo=metros>rec;if(novo)LS.set('thur-corrida-rec',metros);
  /* estrelas vão para a carteira (a mesma da loja da Garagem) */
  /* guarda só o que ainda não foi guardado (por causa do continuar) */
  guarda('estrelas',bolso('estrelas')+g.s-g.salvo.s);guarda('moedas',bolso('moedas')+g.m-g.salvo.m);guarda('balas',bolso('balas')+g.d-g.salvo.d);g.salvo={s:g.s,d:g.d,m:g.m};
  $('#crFimT').textContent=novo?'Novo recorde! 🏆':'Fim da corrida!';
  $('#crRes').innerHTML=`<div><b>${metros}</b> metros</div><div>⭐ ${g.s} &nbsp; 🍬 ${g.d} &nbsp; 🪙 ${g.m}</div><p class="small">As estrelas foram para a sua carteira. Agora você tem 🪙 ${bolso('moedas')} moedas e 🍬 ${bolso('balas')} balas guardadas.</p>`;
  const pode=bolso('balas')>=15&&g.cont<2;$('#crCont').hidden=!pode;
  $('#crFim').hidden=false;party();speak(novo?'Uau! Novo recorde!':'Muito bem! Vamos de novo?',quem);
  if(metros>=200&&!LS.get('thur-corrida-ad-'+tema,false)){LS.set('thur-corrida-ad-'+tema,true);setTimeout(()=>TH.complete(null,null,'corrida:'+tema),1200)}}

TH.onShow.corrida=()=>{menu();setTimeout(()=>{resize();draw0()},60)};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&G&&!G.fim&&!G.pausa){G.pausa=true;$('#crPausa').textContent='▶️'}});
window.CORRIDA={ACTS:Object.keys(TEMAS).map(k=>'corrida:'+k)};
}

/* Turma do Thur — Jogos (parte 2): Lanchonete, Leve a Água (canos), Estilingue e Dentista */
'use strict';
{
const J=window.JG,TH=J.TH,{$,$$,pop,speak,party,toast,rnd}=TH,{LS,tone,som,ganha,tela,aviso,PFX,HEROI,PETS,NOME,pose}=J;

/* =====================================================================
   5) LANCHONETE — atender os pedidos antes da paciência acabar
   ===================================================================== */
{
const MENU={burger:['🍔','Hambúrguer',4,'chapa'],batata:['🍟','Batata',3,'fritadeira'],suco:['🧃','Suco',0],sorvete:['🍦','Sorvete',0],pizza:['🍕','Pizza',5,'forno'],cupcake:['🧁','Cupcake',0],cachorro:['🌭','Cachorro-quente',3,'chapa']};
const sec=tela('lanchonete','Lanchonete','<span class="jgnv" id="lcInfo"></span>');const A=$('#lanchoneteA');
let G=null,raf=0;
function novo(){const dia=LS.get(PFX+'-lanchonete-dia',1);const itens=Object.keys(MENU).slice(0,Math.min(7,3+dia));
  G={dia,itens,meta:20+dia*10,moedas:0,t:75,clientes:[null,null,null],bandeja:[],maq:{},prox:1,on:true,last:performance.now()};
  A.innerHTML=`<div class="lcbox"><div class="lctopo"><span>Dia <b>${dia}</b></span><span>🪙 <b id="lcM">0</b> / ${G.meta}</span><span>⏱️ <b id="lcT">75</b></span></div>
  <div class="lcfila" id="lcFila">${[0,1,2].map(i=>`<div class="lcvaga" data-v="${i}"></div>`).join('')}</div>
  <div class="lcbalcao"><div class="lcband" id="lcBand"><b>Bandeja:</b> <span id="lcBi"></span><button id="lcLixo" aria-label="Esvaziar a bandeja">🗑️</button></div>
  <div class="lcmenu" id="lcMenu">${itens.map(k=>`<button data-k="${k}"><span>${MENU[k][0]}</span><b>${MENU[k][1]}</b>${MENU[k][2]?`<i id="lcq_${k}"></i>`:''}</button>`).join('')}</div></div></div>`;
  refs=null;$('#lcInfo').textContent='⭐ '+J.bolso('estrelas');$('#lcMenu').onclick=menu;$('#lcFila').onclick=servir;$('#lcLixo').onclick=()=>{G.bandeja=[];band();pop(300)};band();cancelAnimationFrame(raf);raf=requestAnimationFrame(loop)}
function band(){$('#lcBi').textContent=G.bandeja.map(k=>MENU[k][0]).join(' ')||'vazia'}
/* comidas com preparo: tocar começa a fazer; quando fica pronto, tocar põe na bandeja */
function menu(e){const b=e.target.closest('[data-k]');if(!b||!G.on)return;const k=b.dataset.k,[em,n,tempo]=MENU[k];
  if(G.bandeja.length>=4){toast('A bandeja está cheia!');return}
  if(!tempo){G.bandeja.push(k);band();som.plop();return}
  const m=G.maq[k];if(!m){G.maq[k]={ini:performance.now(),dur:tempo*1000};tone('sawtooth',160,140,.3,.03);return}
  if(performance.now()-m.ini>=m.dur){G.bandeja.push(k);delete G.maq[k];band();som.plop()}else toast(`${n} ainda está ficando pronto...`)}
function chega(i){const pedido=[];const n=1+rnd(Math.min(3,1+Math.floor(G.dia/2)));for(let k=0;k<n;k++)pedido.push(G.itens[rnd(G.itens.length)]);const quem=[...PETS,HEROI][rnd(5)];
  G.clientes[i]={quem,pedido,pac:1,vel:1/(28-Math.min(14,G.dia*2))};desenhaFila();tone('triangle',880,1100,.12,.05)}
function desenhaFila(){$$('#lcFila .lcvaga').forEach((v,i)=>{const c=G.clientes[i];if(c)c.el=null;v.innerHTML=c?`<div class="lcped">${c.pedido.map(k=>MENU[k][0]).join('')}</div><img src="${c.quem===HEROI?J.HEROI_IMG:'img/pets/'+c.quem+'.png'}" alt=""><i class="lcpac"><u id="lcp${i}"></u></i>`:''})}
function servir(e){const v=e.target.closest('.lcvaga');if(!v||!G.on)return;const i=+v.dataset.v,c=G.clientes[i];if(!c)return;
  const a=[...c.pedido].sort().join(),b=[...G.bandeja].sort().join();if(a!==b){som.erro();speak(G.bandeja.length?'Não foi isso que eu pedi!':'Coloque o pedido na bandeja primeiro!',c.quem===HEROI?HEROI:c.quem,true);return}
  const val=c.pedido.length*4+Math.round(c.pac*4);G.moedas+=val;G.bandeja=[];band();G.clientes[i]=null;desenhaFila();som.moeda();speak(['Obrigado! Que delícia!','Nham! Volto amanhã!','Hummm, perfeito!'][rnd(3)],c.quem,true);
  $('#lcM').textContent=G.moedas;try{const m=J.bolso('moedas');J.guarda('moedas',m+Math.ceil(val/4))}catch(x){}}
let ui=0,refs=null;
function loop(now){if(!G||!G.on||!sec.classList.contains('on'))return;const dt=Math.min(.1,(now-G.last)/1000);G.last=now;G.t-=dt;
  if(!refs)refs={t:$('#lcT'),p:[0,1,2].map(i=>()=>$('#lcp'+i)),q:Object.fromEntries(G.itens.map(k=>[k,$('#lcq_'+k)]))};const pinta=(ui+=dt)>=.1;if(pinta){ui=0;refs.t.textContent=Math.max(0,Math.ceil(G.t))}
  G.prox-=dt;const livre=G.clientes.findIndex(c=>!c);if(G.prox<=0&&livre>=0){chega(livre);G.prox=4+Math.random()*4-Math.min(2,G.dia*.3)}
  G.clientes.forEach((c,i)=>{if(!c)return;c.pac-=c.vel*dt;const u=pinta&&(c.el||(c.el=$('#lcp'+i)));if(u){u.style.width=Math.max(0,c.pac*100)+'%';u.style.background=c.pac<.3?'#FF4D4D':c.pac<.6?'#FFB020':'#58CC02'}if(c.pac<=0){G.clientes[i]=null;desenhaFila();som.erro()}});
  if(pinta)for(const k of G.itens){const q=refs.q[k];if(!q)continue;const m=G.maq[k];const v=m?((now-m.ini)>=m.dur?'✅':'⏳'):'';if(q.textContent!==v)q.textContent=v;q.parentNode.classList.toggle('fazendo',v==='⏳');q.parentNode.classList.toggle('pronto',v==='✅')}
  if(G.t<=0){fim();return}raf=requestAnimationFrame(loop)}
function fim(){G.on=false;const ok=G.moedas>=G.meta;if(ok){som.vitoria();party();ganha(3,'na Lanchonete');LS.set(PFX+'-lanchonete-dia',G.dia+1);if(G.dia===3)TH.complete(null,null,'jogo:lanchonete')}else som.erro();
  aviso(A,ok?'Dia de sucesso! 🎉':'O dia acabou',ok?`Você ganhou ${G.moedas} moedas! As moedas também vão para a sua carteira da Corrida.`:`Faltaram ${G.meta-G.moedas} moedas. Vamos tentar de novo?`,[[ok?'▶ Próximo dia':'🔁 Tentar de novo',novo]])}
TH.onShow.lanchonete=()=>{novo();setTimeout(()=>speak('Bem-vindo à lanchonete! Monte os pedidos na bandeja e toque no cliente para entregar!',HEROI),400)};
}

/* =====================================================================
   6) LEVE A ÁGUA — girar os canos até a água chegar na plantinha
   ===================================================================== */
{
/* aberturas de cada peça: 0=cima 1=direita 2=baixo 3=esquerda */
const TIPOS={reto:[0,2],curva:[0,1],te:[0,1,2]};
const sec=tela('canos','Leve a Água');const A=$('#canosA');
let fase=LS.get(PFX+'-canos-fase',1),G=null;
const giro=(ab,r)=>ab.map(d=>(d+r)%4);
function novo(){const N=Math.min(7,4+Math.floor((fase-1)/2));const g=Array.from({length:N},()=>Array(N).fill(null));
  /* caminho aleatório da esquerda (linha sy) até a direita (linha ey), indo de preferência para a direita */
  const sy=rnd(N),ey=rnd(N);const vis=new Set(),cam=[];
  const dfs=(x,y)=>{if(x<0||y<0||x>=N||y>=N||vis.has(x+','+y))return false;vis.add(x+','+y);cam.push([x,y]);if(x===N-1&&y===ey)return true;
    let ds=[[0,1],[0,-1],[-1,0]].sort(()=>Math.random()-.5);ds=Math.random()<.6?[[1,0],...ds]:[...ds.slice(0,2),[1,0],ds[2]];for(const [a,b] of ds)if(dfs(x+a,y+b))return true;cam.pop();return false};
  dfs(0,sy);
  const dir=(a,b)=>b[0]>a[0]?1:b[0]<a[0]?3:b[1]>a[1]?2:0;
  cam.forEach((p,i)=>{const ent=i===0?3:(dir(cam[i-1],p)+2)%4,sai=i===cam.length-1?1:dir(p,cam[i+1]);const ab=[ent,sai].sort();let t,r;
    if((ab[0]+2)%4===ab[1]){t='reto';r=ab[0]%2}else{t='curva';const pares=[[0,1],[1,2],[2,3],[0,3]];r=pares.findIndex(q=>q[0]===ab[0]&&q[1]===ab[1])}g[p[1]][p[0]]={t,r,cam:true}});
  for(let j=0;j<N;j++)for(let i=0;i<N;i++)if(!g[j][i])g[j][i]={t:['reto','curva','te'][rnd(3)],r:rnd(4)};
  /* embaralha os giros (o caminho certo sempre existe) */
  g.forEach(r=>r.forEach(c=>{c.ok=c.r;c.r=(c.r+1+rnd(3))%4}));
  G={N,g,sy,ey,cheio:new Set(),fim:false};desenha();cheia()}
function abre(c){return giro(TIPOS[c.t],c.r)}
function cheia(){const {N,g,sy}=G;const s=new Set();const fila=[[0,sy,3]];while(fila.length){const [x,y,ent]=fila.shift();if(x<0||y<0||x>=N||y>=N)continue;const c=g[y][x];const ab=abre(c);if(!ab.includes(ent)||s.has(x+','+y))continue;s.add(x+','+y);
  ab.forEach(d=>{if(d===ent)return;const [dx,dy]=[[0,-1],[1,0],[0,1],[-1,0]][d];fila.push([x+dx,y+dy,(d+2)%4])})}
  G.cheio=s;const chegou=s.has((N-1)+','+G.ey)&&abre(g[G.ey][N-1]).includes(1);desenhaAgua();if(chegou&&!G.fim){G.fim=true;vitoria()}}
const peca=(t)=>t==='reto'?'<path d="M50 0V100"/>':t==='curva'?'<path d="M50 0V30Q50 50 70 50H100"/>':'<path d="M50 0V100M50 50H100"/>';
function desenha(){const {N,g}=G;A.innerHTML=`<div class="cnbox"><p class="ptinfo">Fase <b>${fase}</b> · Toque nos canos para girar e leve a água até a plantinha</p><div class="cnwrap" style="--n:${N}"><div class="cnfonte" style="--y:${G.sy}">🚰</div><div class="cngrid" id="cnGrid" style="--n:${N}">${g.map((r,y)=>r.map((c,x)=>`<button class="cncel" data-x="${x}" data-y="${y}"><svg viewBox="0 0 100 100" style="transform:rotate(${c.r*90}deg)"><g class="cnf">${peca(c.t)}</g><g class="cna">${peca(c.t)}</g><g class="cnw">${peca(c.t)}</g><circle cx="50" cy="50" r="9" class="cnj"/></svg></button>`).join('')).join('')}</div><div class="cnalvo" id="cnAlvo" style="--y:${G.ey}">🌱</div></div></div>`;
  $('#cnGrid').onclick=e=>{const b=e.target.closest('.cncel');if(!b||G.fim)return;const c=G.g[+b.dataset.y][+b.dataset.x];c.r=(c.r+1)%4;b.querySelector('svg').style.transform=`rotate(${c.r*90}deg)`;tone('sine',300,420,.06,.06);cheia()};
}
function desenhaAgua(){$$('.cncel').forEach(b=>b.classList.toggle('cheio',G.cheio.has(b.dataset.x+','+b.dataset.y)))}
function vitoria(){som.vitoria();$('#cnAlvo').textContent='🌻';party();speak('A plantinha bebeu água e cresceu!',HEROI);ganha(2,'no Leve a Água');fase++;LS.set(PFX+'-canos-fase',fase);if(fase===6)TH.complete(null,null,'jogo:canos');
  setTimeout(()=>aviso(A,'A água chegou! 🌻',`Vamos para a fase ${fase}?`,[['▶ Próxima fase',novo]]),1100)}
TH.onShow.canos=()=>{novo();setTimeout(()=>speak('Gire os canos para a água chegar na plantinha!',HEROI),400)};
}

/* =====================================================================
   7) ESTILINGUE — lançar os Bolelecos para estourar os balões das torres
   ===================================================================== */
{
const sec=tela('estilingue','Estilingue','<span class="jgnv" id="esInfo"></span>');const A=$('#estilingueA');
let fase=LS.get(PFX+'-estilingue-fase',1),G=null,raf=0;
const IMGS={};const img=s=>{if(!IMGS[s]){const i=new Image();i.src=s;IMGS[s]=i}return IMGS[s]};
const W=1000,H=560,CHAO=500,BASE={x:170,y:380},FORCA=12.5;
/* fases: blocos [x,y,w,h] (y = topo) e balões em cima */
function montaFase(n){const B=[],L=[];const torre=(x,andares,larg=80)=>{let y=CHAO;for(let k=0;k<andares;k++){B.push({x:x-larg/2,y:y-70,w:16,h:70,vx:0,vy:0});B.push({x:x+larg/2-16,y:y-70,w:16,h:70,vx:0,vy:0});B.push({x:x-larg/2-6,y:y-86,w:larg+12,h:16,vx:0,vy:0});y-=86}L.push({x,y:y-26,r:22,vy:0,solto:false})};
  /* 1 e 2: uma torre · 3 a 5: duas · 6 em diante: três, cada vez mais altas e longe */
  const q=n<3?1:n<6?2:3,alto=Math.min(4,1+Math.floor(n/3));
  for(let i=0;i<q;i++)torre(q===1?600+n*70:q===2?590+i*230+(n%2)*50:520+i*195+(n%3)*20,Math.max(1,alto-((n+i)%3)));
  /* balões voando: parados na fase 4, subindo e descendo a partir da 6 */
  const v=n<4?0:n<8?1:2;for(let i=0;i<v;i++){const y=95+((n+i)%3)*35;L.push({x:v===1?430+(n%3)*60:400+i*400,y,y0:y,r:24,vy:0,voa:true,amp:n<6?0:Math.min(75,30+n*4),vel:1+Math.min(1.4,n*.08),f:i*2})}
  return{B,L}}
function novo(){const f=montaFase(fase);G={...f,tiros:f.L.length+2,bola:null,arr:null,quem:PETS[rnd(4)],fim:false,parado:0};cancelAnimationFrame(raf);
  A.innerHTML=`<div class="esbox"><canvas id="esCv" width="${W}" height="${H}"></canvas></div>`;const cv=$('#esCv');ajusta();G.parts=[];G.sujo=true;
  cv.onpointerdown=e=>{if(G.bola||G.fim||G.tiros<=0)return;const p=pt(e);if(Math.hypot(p.x-BASE.x,p.y-BASE.y)<130){G.arr=p;try{cv.setPointerCapture(e.pointerId)}catch(x){}}};
  cv.onpointermove=e=>{if(G.arr){G.sujo=true;let p=pt(e);const dx=p.x-BASE.x,dy=p.y-BASE.y,d=Math.hypot(dx,dy);if(d>120){p={x:BASE.x+dx/d*120,y:BASE.y+dy/d*120}}G.arr=p}};
  cv.onpointerup=()=>{if(!G.arr)return;const dx=BASE.x-G.arr.x,dy=BASE.y-G.arr.y;if(Math.hypot(dx,dy)>20){G.bola={x:G.arr.x,y:G.arr.y,vx:dx*FORCA,vy:dy*FORCA,r:24,t:0,quem:G.quem};G.tiros--;tone('sine',200,700,.25,.1);speak('Uhuuu!',G.quem,true)}G.arr=null};cv.onpointercancel=()=>{G.arr=null;G.sujo=true};
  info();G.last=performance.now();raf=requestAnimationFrame(loop)}
let K=1,FUNDO=null;
function ajusta(){const cv=$('#esCv');if(!cv)return;const w=cv.getBoundingClientRect().width||W;K=Math.max(.6,Math.min(2,w*Math.min(devicePixelRatio||1,1.75)/W));cv.width=W*K|0;cv.height=H*K|0;FUNDO=null}
window.addEventListener('resize',()=>{if(sec.classList.contains('on')&&G){ajusta();G.sujo=true}});
/* o céu, as nuvens, os morros e o chão são desenhados uma vez só */
function fundo(){if(FUNDO)return FUNDO;const c=document.createElement('canvas');c.width=W*K|0;c.height=H*K|0;const x=c.getContext('2d');x.scale(K,K);
  const gr=x.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#6EC6F5');gr.addColorStop(.7,'#CDEFFF');x.fillStyle=gr;x.fillRect(0,0,W,H);
  x.fillStyle='#FFE066';x.beginPath();x.arc(880,80,44,0,7);x.fill();x.fillStyle='rgba(255,224,102,.25)';x.beginPath();x.arc(880,80,70,0,7);x.fill();
  x.fillStyle='rgba(255,255,255,.95)';[[150,90,1],[480,60,.8],[760,140,.9]].forEach(([a,b,k])=>{x.beginPath();x.ellipse(a,b,70*k,24*k,0,0,7);x.arc(a-25*k,b-12*k,26*k,0,7);x.arc(a+22*k,b-16*k,30*k,0,7);x.fill()});
  x.fillStyle='#A8E6A0';x.beginPath();x.moveTo(0,CHAO);x.quadraticCurveTo(220,CHAO-170,460,CHAO);x.quadraticCurveTo(700,CHAO-130,1000,CHAO-40);x.lineTo(1000,CHAO);x.fill();
  x.fillStyle='#7BD66B';x.fillRect(0,CHAO,W,H-CHAO);x.fillStyle='#5DBB4C';x.fillRect(0,CHAO,W,10);x.fillStyle='#6CC75C';for(let i=0;i<W;i+=26){x.beginPath();x.moveTo(i,CHAO+10);x.lineTo(i+6,CHAO-4);x.lineTo(i+12,CHAO+10);x.fill()}
  [[60,'🌷'],[330,'🌼'],[470,'🌷'],[950,'🌻']].forEach(([a,e])=>{x.font='30px sans-serif';x.fillText(e,a,CHAO+40)});
  /* estilingue */
  x.strokeStyle='#6E4B2A';x.lineWidth=18;x.lineCap='round';x.beginPath();x.moveTo(BASE.x,CHAO);x.lineTo(BASE.x,BASE.y+40);x.lineTo(BASE.x-26,BASE.y-10);x.moveTo(BASE.x,BASE.y+40);x.lineTo(BASE.x+26,BASE.y-10);x.stroke();
  x.strokeStyle='#A0703F';x.lineWidth=8;x.stroke();return FUNDO=c}
function pt(e){const r=$('#esCv').getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*W,y:(e.clientY-r.top)/r.height*H}}
function info(){$('#esInfo').textContent=`Fase ${fase} · ${'🟣'.repeat(Math.max(0,G.tiros))} · 🎈 ${G.L.length}`}
function mexendo(){return G.bola||G.arr||G.parts.length||G.L.some(l=>l.pop||l.vy)||G.B.some(q=>Math.abs(q.vx)>3||Math.abs(q.vy)>3)}
function loop(now){if(!G||!sec.classList.contains('on'))return;const dt=Math.min(.033,(now-G.last)/1000);G.last=now;const m=mexendo(),voo=G.L.some(l=>l.amp&&!l.pop);if(voo){G.tv=(G.tv||0)+dt;G.L.forEach(l=>{if(l.amp&&!l.pop)l.y=l.y0+l.amp*(1+Math.sin(G.tv*l.vel+l.f))})}if(m||G.sujo){for(let k=0;k<3;k++)fisica(dt/3);G.parts.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=900*dt;p.t-=dt});G.parts=G.parts.filter(p=>p.t>0);draw();G.sujo=m}else if(voo)draw();raf=requestAnimationFrame(loop)}
const sobrepoe=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
function fisica(dt){const g=1400;
  const b=G.bola;if(b){b.vy+=g*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.t+=dt;if(b.y+b.r>CHAO){b.y=CHAO-b.r;b.vy*=-.35;b.vx*=.7}
    for(const q of G.B){const cx=Math.max(q.x,Math.min(b.x,q.x+q.w)),cy=Math.max(q.y,Math.min(b.y,q.y+q.h));const dx=b.x-cx,dy=b.y-cy;if(dx*dx+dy*dy<b.r*b.r){q.vx+=b.vx*.45;q.vy+=b.vy*.2-60;b.vx*=-.25;b.vy*=.5;q.solto=true;tone('triangle',180,90,.08,.08);if(Math.abs(dx)>Math.abs(dy))b.x=dx>0?q.x+q.w+b.r:q.x-b.r;else b.y=dy>0?q.y+q.h+b.r:q.y-b.r}}
    G.L.forEach(l=>{if(!l.pop&&Math.hypot(l.x-b.x,l.y-b.y)<l.r+b.r)estoura(l)});
    if(b.x>W+60||b.x<-60||b.t>6||(Math.abs(b.vx)<15&&Math.abs(b.vy)<30&&b.y>CHAO-b.r-2)){G.bola=null;G.quem=PETS[rnd(4)];setTimeout(confere,900)}}
  /* blocos: caem com a gravidade e se apoiam uns nos outros */
  for(const q of G.B){q.vy+=g*dt;q.vx*=.985;q.x+=q.vx*dt;q.y+=q.vy*dt;if(q.y+q.h>CHAO){q.y=CHAO-q.h;q.vy=0;q.vx*=.8}
    for(const o of G.B){if(o===q||!sobrepoe(q,o))continue;const ox=Math.min(q.x+q.w,o.x+o.w)-Math.max(q.x,o.x),oy=Math.min(q.y+q.h,o.y+o.h)-Math.max(q.y,o.y);
      if(oy<ox){if(q.y<o.y){q.y-=oy;if(q.vy>0)q.vy=0;q.vx=q.vx*.9+o.vx*.1}}else{const s=q.x<o.x?-1:1;q.x+=s*ox/2;o.x-=s*ox/2;const m=(q.vx+o.vx)/2;q.vx=m;o.vx=m}}
    G.L.forEach(l=>{if(!l.pop&&(Math.abs(q.vx)>60||q.vy>200)&&l.x>q.x-l.r&&l.x<q.x+q.w+l.r&&l.y>q.y-l.r&&l.y<q.y+q.h+l.r)estoura(l)})}
  /* balões: se o apoio sumir, caem; caindo no chão, estouram */
  G.L.forEach(l=>{if(l.pop||l.voa)return;const apoio=G.B.some(q=>l.x>q.x-6&&l.x<q.x+q.w+6&&Math.abs(q.y-(l.y+l.r))<8);if(!apoio){l.vy+=g*dt;l.y+=l.vy*dt;if(l.y+l.r>=CHAO)estoura(l)}else{l.vy=0;const q=G.B.find(q=>l.x>q.x-6&&l.x<q.x+q.w+6&&Math.abs(q.y-(l.y+l.r))<8);if(q){l.y=q.y-l.r;l.x+=q.vx*dt}}})}
function estoura(l){l.pop=performance.now();for(let k=0;k<14;k++)G.parts.push({x:l.x,y:l.y,vx:(Math.random()-.5)*500,vy:-Math.random()*400,t:.8,c:['#FF4D4D','#FFD60A','#4FB3F0','#FF85C0','#58CC02'][k%5]});som.pop2();tone('square',1400,400,.08,.05);setTimeout(()=>{G.L=G.L.filter(x=>x!==l);info();if(!G.L.length)vitoria()},250)}
function confere(){if(G.fim)return;info();if(!G.L.length)return;if(G.tiros<=0&&!G.bola){G.fim=true;som.erro();aviso(A,'Acabaram os lançamentos','Sobraram alguns balões. Vamos tentar de novo?',[['🔁 Tentar de novo',novo]])}}
function vitoria(){if(G.fim)return;G.fim=true;som.vitoria();party();const est=Math.min(3,1+G.tiros);ganha(est,'no Estilingue');speak('Estourou tudo! Que pontaria!',HEROI);fase++;LS.set(PFX+'-estilingue-fase',fase);if(fase===6)TH.complete(null,null,'jogo:estilingue');
  setTimeout(()=>aviso(A,'Todos os balões estourados! '+'⭐'.repeat(est),`Vamos para a fase ${fase}?`,[['▶ Próxima fase',novo]]),900)}
function draw(){const cv=$('#esCv');if(!cv)return;const x=cv.getContext('2d');x.setTransform(1,0,0,1,0,0);x.drawImage(fundo(),0,0);x.setTransform(K,0,0,K,0,0);
  const pos=G.arr||(!G.bola&&!G.fim&&G.tiros>0?BASE:null);
  if(G.arr){x.strokeStyle='#5A2E14';x.lineWidth=7;x.lineCap='round';x.beginPath();x.moveTo(BASE.x-26,BASE.y-10);x.lineTo(G.arr.x,G.arr.y);x.lineTo(BASE.x+26,BASE.y-10);x.stroke();
    x.fillStyle='rgba(255,255,255,.9)';let px=G.arr.x,py=G.arr.y,vx=(BASE.x-G.arr.x)*FORCA,vy=(BASE.y-G.arr.y)*FORCA;const pts=Math.max(8,17-fase);for(let k=0;k<pts;k++){px+=vx*.05;py+=vy*.05;vy+=1400*.05;x.beginPath();x.arc(px,py,6-k*.3,0,7);x.fill()}}
  const pet=(q,X,Y,r,ang=0)=>{const im=img(`img/pets/${q}.png`);x.save();x.translate(X,Y);x.rotate(ang);if(im.complete&&im.naturalWidth){const h=r*2.4,w=h*im.naturalWidth/im.naturalHeight;x.drawImage(im,-w/2,-h/2,w,h)}else{x.fillStyle='#9B5DE5';x.beginPath();x.arc(0,0,r,0,7);x.fill()}x.restore()};
  if(G.bola&&G.bola.y<-20){x.fillStyle='#FF4FA3';x.beginPath();x.moveTo(G.bola.x,8);x.lineTo(G.bola.x-16,34);x.lineTo(G.bola.x+16,34);x.fill()}
  if(pos)pet(G.quem,pos.x,pos.y,24);
  for(const q of G.B){const gr=x.createLinearGradient(q.x,q.y,q.x+q.w,q.y+q.h);gr.addColorStop(0,'#E0A867');gr.addColorStop(1,'#B97A3A');x.fillStyle=gr;x.beginPath();x.roundRect(q.x,q.y,q.w,q.h,4);x.fill();
    x.strokeStyle='#7A4E22';x.lineWidth=3;x.stroke();x.strokeStyle='rgba(122,78,34,.35)';x.lineWidth=1.5;x.beginPath();if(q.w>q.h){x.moveTo(q.x+8,q.y+q.h/2);x.lineTo(q.x+q.w-8,q.y+q.h/2)}else{x.moveTo(q.x+q.w/2,q.y+8);x.lineTo(q.x+q.w/2,q.y+q.h-8)}x.stroke()}
  G.L.forEach(l=>{if(l.pop)return;const cor=['#FF4D4D','#FF85C0','#FFD60A','#4FB3F0'][Math.round(l.x)%4];x.strokeStyle='#777';x.lineWidth=2;x.beginPath();x.moveTo(l.x,l.y+l.r);x.quadraticCurveTo(l.x+6,l.y+l.r+6,l.x,l.y+l.r+10);x.stroke();
    const g2=x.createRadialGradient(l.x-7,l.y-9,3,l.x,l.y,l.r*1.1);g2.addColorStop(0,'#fff');g2.addColorStop(.25,cor);g2.addColorStop(1,cor);x.fillStyle=g2;x.beginPath();x.ellipse(l.x,l.y,l.r*.86,l.r,0,0,7);x.fill();
    x.fillStyle=cor;x.beginPath();x.moveTo(l.x-5,l.y+l.r+4);x.lineTo(l.x+5,l.y+l.r+4);x.lineTo(l.x,l.y+l.r-2);x.fill()});
  G.parts.forEach(p=>{x.globalAlpha=Math.max(0,p.t/.8);x.fillStyle=p.c;x.fillRect(p.x-4,p.y-4,8,8)});x.globalAlpha=1;
  if(G.bola)pet(G.bola.quem,G.bola.x,G.bola.y,G.bola.r,G.bola.t*8);
  if(!G.bola&&!G.arr&&G.tiros>0&&!G.fim){x.fillStyle='rgba(46,36,64,.55)';x.font='800 26px "Baloo 2",sans-serif';x.textAlign='center';x.fillText('Puxe para trás e solte!',BASE.x+40,BASE.y-78)}}
TH.onShow.estilingue=()=>{novo();setTimeout(()=>speak('Puxe o Boleleco para trás e solte para estourar os balões!',HEROI),400)};
}

/* =====================================================================
   8) DENTISTA — limpar os dentinhos dos Bolelecos
   ===================================================================== */
{
const sec=tela('dentista','Dentista');const A=$('#dentistaA');
const FER=[['pinca','🥢','Pinça','Tire os restinhos de comida!'],['escova','🪥','Escova','Escove os dentes sujinhos!'],['agua','💦','Água','Agora enxágue com água!'],['brilho','✨','Brilho','Deixe os dentes brilhando!']];
let G=null;
function novo(){const quem=PETS[rnd(4)];const dentes=[];for(let i=0;i<8;i++)dentes.push({sujo:Math.random()<.6?1:0,brilho:0});const restos=[];for(let k=0;k<3+rnd(3);k++)restos.push({i:rnd(8),e:['🥬','🍫','🍪','🌽','🍓'][rnd(5)]});
  if(!dentes.some(d=>d.sujo))dentes[rnd(8)].sujo=1;G={quem,dentes,restos,etapa:0,agua:0};desenha();speak(`Ai, ai! O ${NOME[quem]} está com dor de dente! Vamos ajudar?`,HEROI)}
function desenha(){const f=FER[G.etapa];const done=G.etapa>=FER.length;
  A.innerHTML=`<div class="dtbox"><div class="dtpac"><img src="${done?pose(G.quem,'feliz'):pose(G.quem,'triste')}" alt=""></div><div class="dtboca" id="dtBoca"><svg viewBox="0 0 400 220"><path d="M20 40Q200 -10 380 40Q370 200 200 210Q30 200 20 40Z" fill="#8E2C3E" stroke="#2E2440" stroke-width="6"/><ellipse cx="200" cy="170" rx="90" ry="26" fill="#FF7A8A"/>
  ${G.dentes.map((d,i)=>{const top=i<4,k=i%4,x=70+k*68,y=top?36:150;return`<g class="dtd" data-i="${i}"><rect x="${x}" y="${y}" width="56" height="${top?62:46}" rx="16" fill="${d.sujo>0?`rgb(${255-d.sujo*40},${250-d.sujo*70},${200-d.sujo*120})`:'#fff'}" stroke="#2E2440" stroke-width="4"/>${d.sujo>.3?`<circle cx="${x+20}" cy="${y+(top?40:20)}" r="${6*d.sujo}" fill="#6B4A2A" opacity=".7"/>`:''}${d.brilho?`<text x="${x+28}" y="${y+30}" font-size="22" text-anchor="middle">✨</text>`:''}</g>`}).join('')}
  ${G.restos.map((r,k)=>{const top=r.i<4,x=70+(r.i%4)*68+28,y=top?100:144;return`<text class="dtresto" data-k="${k}" x="${x}" y="${y}" font-size="30" text-anchor="middle">${r.e}</text>`}).join('')}
  ${G.etapa===2?`<g id="dtAgua" opacity="${G.agua}">${Array.from({length:10},(_,k)=>`<circle cx="${60+k*30}" cy="${80+(k%3)*40}" r="10" fill="#9AD8F7"/>`).join('')}</g>`:''}</svg></div>
  <div class="dtfer">${FER.map(([id,e,n],i)=>`<button class="${i===G.etapa?'on':i<G.etapa?'ok':''}" data-f="${id}" ${i!==G.etapa?'disabled':''}><span>${e}</span><b>${n}</b></button>`).join('')}</div><p class="ptinfo">${done?'Dentinhos limpinhos! 😁':f[3]}</p></div>`;
  const boca=$('#dtBoca');boca.onpointerdown=e=>{boca.dataset.on=1;usa(e)};boca.onpointermove=e=>{if(boca.dataset.on)usa(e)};boca.onpointerup=()=>{delete boca.dataset.on;checa()}}
let lastS=0;function usa(e){const id=(FER[G.etapa]||[])[0];if(!id)return;const t=e.target;
  if(id==='pinca'){const r=t.closest('.dtresto');if(!r)return;G.restos.splice(+r.dataset.k,1);som.plop();desenha();checa();return}
  const d=t.closest('.dtd');const now=performance.now();
  if(id==='escova'&&d){const dd=G.dentes[+d.dataset.i];if(dd.sujo>0){dd.sujo=Math.max(0,dd.sujo-.12);if(now-lastS>90){lastS=now;tone('sawtooth',300+rnd(200),250,.05,.03);espuma(e)}pintaDente(d,dd)}}
  if(id==='agua'){G.agua=Math.min(1,G.agua+.06);if(now-lastS>110){lastS=now;tone('sine',800+rnd(400),400,.08,.04)}const g=$('#dtAgua');if(g)g.setAttribute('opacity',G.agua)}
  if(id==='brilho'&&d){const dd=G.dentes[+d.dataset.i];if(!dd.brilho){dd.brilho=1;tone('triangle',1500,2000,.12,.06);desenha()}}}
function pintaDente(el,dd){const r=el.querySelector('rect'),c=el.querySelector('circle');r.setAttribute('fill',dd.sujo>0?`rgb(${255-dd.sujo*40|0},${250-dd.sujo*70|0},${200-dd.sujo*120|0})`:'#fff');if(c){if(dd.sujo>.3)c.setAttribute('r',6*dd.sujo);else c.remove()}}
function espuma(e){const b=$('#dtBoca');const r=b.getBoundingClientRect();const f=document.createElement('i');f.className='dtesp';f.textContent='🫧';f.style.left=(e.clientX-r.left)+'px';f.style.top=(e.clientY-r.top)+'px';b.appendChild(f);setTimeout(()=>f.remove(),700)}
function checa(){const e=FER[G.etapa];if(!e)return;const id=e[0];let ok=false;
  if(id==='pinca')ok=!G.restos.length;if(id==='escova')ok=G.dentes.every(d=>d.sujo===0);if(id==='agua')ok=G.agua>=1;if(id==='brilho')ok=G.dentes.every(d=>d.brilho);
  if(ok){G.etapa++;if(id==='agua')G.agua=0;som.ok();desenha();if(G.etapa>=FER.length){party();som.vitoria();speak('Obrigado! Agora meus dentes estão brilhando!',G.quem);ganha(2,'no Dentista');const n=LS.get(PFX+'-dentista',0)+1;LS.set(PFX+'-dentista',n);if(n===3)TH.complete(null,null,'jogo:dentista');
      setTimeout(()=>aviso(A,'Dentinhos limpinhos! 😁','Chamar o próximo paciente?',[['▶ Próximo paciente',novo]]),1400)}else speak(FER[G.etapa][3],HEROI)}}
TH.onShow.dentista=()=>{novo()};
}
window.JOGOS_ACTS=['jogo:docinhos','jogo:encaixe','jogo:potes','jogo:lanchonete','jogo:canos','jogo:estilingue','jogo:dentista'];
}

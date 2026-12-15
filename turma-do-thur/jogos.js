/* Turma do Thur — Jogos (parte 1): Bichinho, Docinhos (combinar 3), Encaixe (blocos na grade) e Potes de Cores
   Ajudantes comuns ficam em window.JG e são usados também pelo jogos2.js */
'use strict';
{
const TH=window.TH,{$,$$,pop,speak,party,toast,rnd}=TH;
const PFX='thur',HEROI='thur',HEROI_IMG='img/thur.png',HEROI_N='Thur';
const LS={get(k,d){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
function tone(type,f1,f2,dur,vol=.1,delay=0){if(!TH.cfg.som)return;const a=TH.actx();if(!a)return;try{const t=a.currentTime+delay,o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(Math.max(30,f2),t+dur);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g).connect(a.destination);o.start(t);o.stop(t+dur+.02)}catch(e){}}
const som={plop:()=>{tone('sine',520,180,.14,.14)},ok:()=>{[784,988,1319].forEach((f,i)=>tone('triangle',f,f,.18,.07,i*.07))},erro:()=>tone('square',220,140,.18,.06),
  moeda:()=>{tone('square',988,988,.06,.05);tone('square',1319,1319,.1,.05,.06)},pop2:()=>tone('sine',900,1500,.08,.08),vitoria:()=>[523,659,784,1047,1319].forEach((f,i)=>tone('triangle',f,f,.25,.08,i*.1))};
const bolso=k=>{try{return +JSON.parse(localStorage.getItem(PFX+'-'+k)||'0')||0}catch(e){return 0}};
const guarda=(k,v)=>{try{localStorage.setItem(PFX+'-'+k,JSON.stringify(Math.max(0,v)))}catch(e){}};
/* prêmio: estrelas (as mesmas da loja do Salão / da Garagem) */
function ganha(n,motivo){guarda('estrelas',bolso('estrelas')+n);toast(`+${n} ⭐ ${motivo||''}`);som.moeda()}
const PETS=['zuzu','lelo','pituca','bubu'],NOME={zuzu:'Zuzu',lelo:'Lelo',pituca:'Pituca',bubu:'Bubu'};
const POSE={zuzu:{feliz:'feliz',triste:'pensando',dorme:'deitado',come:'amor',pula:'pulando'},lelo:{feliz:'feliz',triste:'chorando',dorme:'deitado',come:'amor',pula:'pulando'},
  pituca:{feliz:'feliz',triste:'pensando',dorme:'sentado',come:'amor',pula:'pulando'},bubu:{feliz:'feliz',triste:'chorando',dorme:'deitado',come:'feliz',pula:'surpreso'}};
const pose=(p,m)=>`img/poses/${p}-${POSE[p][m]}.webp`;
/* cria a tela de um jogo */
function tela(id,titulo,extra=''){const s=document.createElement('section');s.id=id;s.className='view jogo';s.setAttribute('aria-label',titulo);
  s.innerHTML=`<div class="bar"><button class="ico" data-go="home" aria-label="Voltar"><svg><use href="#i-back"/></svg></button><h2>${titulo}</h2><span class="sp"></span>${extra}</div><div class="jgarea" id="${id}A"></div>`;
  document.body.insertBefore(s,document.getElementById('veil'));return s}
/* aviso dentro do jogo (fim de fase, fim de jogo) */
function aviso(area,titulo,texto,botoes){const v=document.createElement('div');v.className='jgaviso';v.innerHTML=`<div><h3>${titulo}</h3><p>${texto}</p><div class="row">${botoes.map((b,i)=>`<button class="mbtn${i?' alt':' ok'}" data-i="${i}">${b[0]}</button>`).join('')}</div></div>`;
  v.onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;v.remove();pop(480);botoes[+b.dataset.i][1]()};area.appendChild(v)}
window.JG={aviso,TH,LS,tone,som,bolso,guarda,ganha,tela,PFX,HEROI,HEROI_IMG,HEROI_N,PETS,NOME,pose,rnd};

/* =====================================================================
   1) BICHINHO — cuidar de um Boleleco: comida, banho, sono e brincadeira
   ===================================================================== */
{
const S0={pet:null,fome:80,banho:80,sono:80,brincar:80,t:Date.now(),xp:0,nv:1};
let P=LS.get(PFX+'-bichinho',null);
const salvar=()=>LS.set(PFX+'-bichinho',P);
const sec=tela('bichinho','Meu Bichinho','<span class="jgnv" id="bcNv"></span>');
const A=$('#bichinhoA');
/* o tempo passa mesmo com o app fechado (bem devagar: 4 pontos por hora) */
function passar(){const h=(Date.now()-P.t)/3600000;if(h>0){['fome','banho','sono','brincar'].forEach(k=>P[k]=Math.max(0,P[k]-h*4));P.t=Date.now()}}
const media=()=>(P.fome+P.banho+P.sono+P.brincar)/4;
let estado='feliz',acao=null,dormindo=false,timer=0;
function escolher(){A.innerHTML=`<div class="bcesc"><h3>Escolha seu bichinho!</h3><div class="bcpets">${PETS.map(p=>`<button data-p="${p}"><img src="img/pets/${p}.png" alt=""><b>${NOME[p]}</b></button>`).join('')}</div></div>`;
  A.onclick=e=>{const b=e.target.closest('[data-p]');if(!b)return;P=Object.assign({},S0,{pet:b.dataset.p,t:Date.now()});salvar();som.ok();speak(`Oba! Agora eu sou seu bichinho! Cuide bem de mim!`,P.pet);A.onclick=null;montar()}}
function montar(){passar();A.innerHTML=`<div class="bcbox"><div class="bcbars" id="bcBars"></div><div class="bccena" id="bcCena"><div class="bcluz"></div><img id="bcPet" alt=""><div class="bcfx" id="bcFx"></div><div class="bcprato" id="bcPrato"></div></div>
  <div class="bcacoes"><button data-a="comer">🍎<b>Comer</b></button><button data-a="banho">🛁<b>Banho</b></button><button data-a="dormir">🌙<b>Dormir</b></button><button data-a="brincar">⚽<b>Brincar</b></button><button data-a="trocar">🔄<b>Trocar</b></button></div></div>`;
  $('#bcCena').onpointerdown=toque;$('#bcCena').onpointermove=esfrega;sec.querySelector('.bcacoes').onclick=botao;atualiza();clearInterval(timer);timer=setInterval(()=>{if(!sec.classList.contains('on')){clearInterval(timer);return}
    if(dormindo){P.sono=Math.min(100,P.sono+2);if(P.sono>=100){acorda()}}passar();atualiza();salvar()},1000)}
function atualiza(){const b=$('#bcBars');if(!b)return;const it=[['fome','🍎','Comida'],['banho','🫧','Banho'],['sono','🌙','Sono'],['brincar','⚽','Diversão']];
  b.innerHTML=it.map(([k,e,n])=>`<div class="bcbar"><span>${e}</span><i><u style="width:${P[k]}%;background:${P[k]<30?'#FF4D4D':P[k]<60?'#FFB020':'#58CC02'}"></u></i></div>`).join('');
  const m=media();const novo=dormindo?'dorme':acao==='come'?'come':acao==='pula'?'pula':m<40?'triste':'feliz';const img=$('#bcPet');if(img&&img.dataset.m!==novo){img.src=pose(P.pet,novo);img.dataset.m=novo}
  $('#bcNv').textContent=`${NOME[P.pet]} · nível ${P.nv}`;sec.classList.toggle('noite',dormindo)}
function xp(n){P.xp+=n;if(P.xp>=P.nv*30){P.xp=0;P.nv++;party();som.vitoria();speak(`Eba! Subi para o nível ${P.nv}!`,P.pet);ganha(3,'nível novo do bichinho!')}}
function fx(e,x=50,y=40,n=3){const box=$('#bcFx');for(let i=0;i<n;i++){const s=document.createElement('i');s.textContent=e;s.style.left=(x+Math.random()*16-8)+'%';s.style.top=(y+Math.random()*10)+'%';box.appendChild(s);setTimeout(()=>s.remove(),1200)}}
function mostra(m,ms=1400){acao=m;atualiza();setTimeout(()=>{acao=null;atualiza()},ms)}
function botao(e){const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;pop(520);if(dormindo&&a!=='dormir'){speak('Shhh... estou dormindo!',P.pet);return}
  if(a==='trocar'){TH.ask('Trocar de bichinho? O nível volta para o começo.',()=>{P=null;LS.set(PFX+'-bichinho',null);escolher()});return}
  if(a==='dormir'){if(dormindo){acorda();return}dormindo=true;atualiza();speak('Boa noite!',P.pet);return}
  if(a==='comer'){const f=['🍎','🍌','🍓','🥕','🍪','🧁','🍉'];$('#bcPrato').innerHTML=f.map(x=>`<button class="bcfood" data-f="${x}">${x}</button>`).join('');speak(P.fome>90?'Estou cheinho!':'Que fome! Me dá uma comidinha!',P.pet);return}
  if(a==='banho'){sec.classList.add('esponja');speak('Esfregue em mim com a esponja!',P.pet);setTimeout(()=>sec.classList.remove('esponja'),8000);return}
  if(a==='brincar'){$('#bcPrato').innerHTML='<button class="bcbola">⚽</button>';speak('Toque na bola para eu pegar!',P.pet)}}
function acorda(){dormindo=false;atualiza();speak('Bom dia! Dormi muito bem!',P.pet);xp(4)}
function toque(e){const t=e.target;
  if(t.classList.contains('bcfood')){if(P.fome>=100){speak('Não cabe mais nada!',P.pet);return}P.fome=Math.min(100,P.fome+18);fx('😋',50,30,1);fx('💗',50,30,2);som.plop();t.remove();mostra('come');speak(['Nham!','Hummm!','Delícia!'][rnd(3)],P.pet,true);xp(3);salvar();atualiza();return}
  if(t.classList.contains('bcbola')){t.classList.add('voa');setTimeout(()=>t.remove(),700);P.brincar=Math.min(100,P.brincar+15);mostra('pula',900);som.pop2();fx('⭐',50,25,2);xp(3);salvar();atualiza();setTimeout(()=>{if($('#bcPrato')&&!dormindo)$('#bcPrato').innerHTML='<button class="bcbola">⚽</button>'},800);return}
  if(t.id==='bcPet'&&!sec.classList.contains('esponja')){if(dormindo)return;fx('💖',50,30,3);som.pop2();mostra('come',800);speak(['Hihi!','Te amo!','Cosquinha!'][rnd(3)],P.pet,true);P.brincar=Math.min(100,P.brincar+3);atualiza()}}
let ultBolha=0;function esfrega(e){if(!sec.classList.contains('esponja')||e.buttons===0&&e.pointerType==='mouse')return;const r=$('#bcCena').getBoundingClientRect();const x=(e.clientX-r.left)/r.width*100,y=(e.clientY-r.top)/r.height*100;if(Math.abs(x-50)>28)return;
  const now=performance.now();if(now-ultBolha<90)return;ultBolha=now;fx('🫧',x,y-6,1);tone('sine',500+rnd(400),900,.08,.04);P.banho=Math.min(100,P.banho+2);if(P.banho>=100&&!esfrega.fim){esfrega.fim=1;speak('Que cheirosinho!',P.pet);xp(4);setTimeout(()=>esfrega.fim=0,4000)}atualiza()}
TH.onShow.bichinho=()=>{dormindo=false;if(!P||!P.pet)escolher();else{montar();setTimeout(()=>{const m=media();speak(m<40?'Estava com saudade! Cuida de mim?':'Oi! Que bom que você voltou!',P.pet)},400)}};
}

/* =====================================================================
   2) DOCINHOS — combinar 3 doces iguais (fases com objetivo e jogadas)
   ===================================================================== */
{
const DOCES=['🍬','🍭','🍫','🍩','🧁','🍪'],W=7,H=7;
const sec=tela('docinhos','Docinhos','<span class="jgnv" id="dcInfo"></span>');const A=$('#docinhosA');
let fase=LS.get(PFX+'-docinhos-fase',1),G=null;
function nivel(n){const alvo=DOCES[(n-1)%DOCES.length];return{alvo,qtd:10+n*3,jog:Math.max(14,24-Math.floor(n/2)),cores:Math.min(6,4+Math.floor((n-1)/3))}}
function novo(){const L=nivel(fase);G={L,b:[],jog:L.jog,feito:0,sel:null,ocup:false,pontos:0};
  for(let y=0;y<H;y++){G.b[y]=[];for(let x=0;x<W;x++){let d;do{d=rnd(L.cores)}while((x>1&&G.b[y][x-1].d===d&&G.b[y][x-2].d===d)||(y>1&&G.b[y-1][x].d===d&&G.b[y-2][x].d===d));G.b[y][x]={d,esp:null}}}
  A.innerHTML=`<div class="dcbox"><div class="dcmeta" id="dcMeta"></div><div class="dcgrid" id="dcGrid" style="--w:${W}"></div></div>`;desenha();info();
  $('#dcGrid').onpointerdown=pd;$('#dcGrid').onpointerup=pu}
const emo=c=>c.esp==='raio'?'⚡':c.esp==='arco'?'🌈':DOCES[c.d];
function desenha(sumir=new Set(),cair=new Map()){$('#dcGrid').innerHTML=G.b.map((r,y)=>r.map((c,x)=>`<button class="dccel${c?' k'+(c.esp?'e':c.d):''}${G.sel&&G.sel[0]===x&&G.sel[1]===y?' sel':''}${sumir.has(x+','+y)?' some':''}" data-x="${x}" data-y="${y}" style="${cair.get(x+','+y)?`--cai:${cair.get(x+','+y)}`:''}">${c?`<span class="${c.esp?'esp':''}${cair.get(x+','+y)?' cai':''}">${emo(c)}</span>`:''}</button>`).join('')).join('')}
function info(){$('#dcMeta').innerHTML=`<span>Fase <b>${fase}</b></span><span>Pegue <b>${Math.max(0,G.L.qtd-G.feito)}</b> ${G.L.alvo}</span><span>Jogadas <b>${G.jog}</b></span>`;$('#dcInfo').textContent='⭐ '+bolso('estrelas')}
let ini=null;function pd(e){const b=e.target.closest('.dccel');if(!b||G.ocup)return;ini=[+b.dataset.x,+b.dataset.y,e.clientX,e.clientY]}
function pu(e){if(!ini||G.ocup)return;const [x,y,cx,cy]=ini;ini=null;const dx=e.clientX-cx,dy=e.clientY-cy;
  if(Math.hypot(dx,dy)>18){const [tx,ty]=Math.abs(dx)>Math.abs(dy)?[x+Math.sign(dx),y]:[x,y+Math.sign(dy)];tenta(x,y,tx,ty);return}
  if(G.sel){const [sx,sy]=G.sel;G.sel=null;if(Math.abs(sx-x)+Math.abs(sy-y)===1){tenta(sx,sy,x,y);return}desenha();return}
  const c=G.b[y][x];if(c&&c.esp){usaEspecial(x,y);return}G.sel=[x,y];pop(600);desenha()}
function troca(a,b,c,d){const t=G.b[b][a];G.b[b][a]=G.b[d][c];G.b[d][c]=t}
async function tenta(x,y,tx,ty){if(tx<0||ty<0||tx>=W||ty>=H)return;G.ocup=true;troca(x,y,tx,ty);desenha();await espera(160);
  const m=achar();if(!m.size){troca(x,y,tx,ty);desenha();som.erro();G.ocup=false;return}G.jog--;await resolver([tx,ty]);G.ocup=false;fimTurno()}
function achar(){const s=new Set(),grupos=[];
  for(let y=0;y<H;y++){let k=0;for(let x=0;x<=W;x++){const ok=x<W&&G.b[y][x]&&!G.b[y][x].esp&&x>0&&G.b[y][x-1]&&!G.b[y][x-1].esp&&G.b[y][x].d===G.b[y][x-1].d;if(ok)k++;else{if(k>=2){const g=[];for(let i=x-k-1;i<x;i++){s.add(i+','+y);g.push([i,y])}grupos.push(g)}k=0}}}
  for(let x=0;x<W;x++){let k=0;for(let y=0;y<=H;y++){const ok=y<H&&G.b[y][x]&&!G.b[y][x].esp&&y>0&&G.b[y-1][x]&&!G.b[y-1][x].esp&&G.b[y][x].d===G.b[y-1][x].d;if(ok)k++;else{if(k>=2){const g=[];for(let i=y-k-1;i<y;i++){s.add(x+','+i);g.push([x,i])}grupos.push(g)}k=0}}}
  s.grupos=grupos;return s}
const espera=ms=>new Promise(r=>setTimeout(r,ms));
async function resolver(onde){let combo=0;for(;;){const m=achar();if(!m.size)break;combo++;
    /* 4 iguais vira raio (limpa a linha); 5 iguais vira arco-íris (limpa uma cor) */
    let novoEsp=null;const big=m.grupos.find(g=>g.length>=4);if(big){const pos=onde&&big.some(([a,b])=>a===onde[0]&&b===onde[1])?onde:big[1];novoEsp={pos,esp:big.length>=5?'arco':'raio',d:G.b[pos[1]][pos[0]].d}}
    m.forEach(k=>{const [x,y]=k.split(',').map(Number);if(G.b[y][x]&&DOCES[G.b[y][x].d]===G.L.alvo)G.feito++});G.pontos+=m.size*10*combo;
    desenha(m);som.pop2();if(combo>1)tone('triangle',600+combo*120,900+combo*120,.15,.06);await espera(260);
    m.forEach(k=>{const [x,y]=k.split(',').map(Number);G.b[y][x]=null});if(novoEsp){const [x,y]=novoEsp.pos;G.b[y][x]={d:novoEsp.d,esp:novoEsp.esp}}
    await cair();onde=null;info()}
  if(combo>=3)speak(['Uau!','Que demais!','Doce demais!'][rnd(3)],HEROI,true)}
async function cair(){const cai=new Map();for(let x=0;x<W;x++){let w=H-1;for(let y=H-1;y>=0;y--)if(G.b[y][x]){if(w!==y){G.b[w][x]=G.b[y][x];G.b[y][x]=null;cai.set(x+','+w,w-y)}w--}
  for(let y=w;y>=0;y--){G.b[y][x]={d:rnd(G.L.cores),esp:null};cai.set(x+','+y,w+1)}}desenha(new Set(),cai);await espera(300);desenha()}
async function usaEspecial(x,y){G.ocup=true;const c=G.b[y][x];const s=new Set();if(c.esp==='raio'){for(let i=0;i<W;i++)s.add(i+','+y);for(let j=0;j<H;j++)s.add(x+','+j)}else{const d=c.d;for(let j=0;j<H;j++)for(let i=0;i<W;i++)if(G.b[j][i]&&G.b[j][i].d===d)s.add(i+','+j);s.add(x+','+y)}
  G.jog--;s.forEach(k=>{const [a,b]=k.split(',').map(Number);if(G.b[b][a]&&DOCES[G.b[b][a].d]===G.L.alvo)G.feito++});desenha(s);[0,1,2].forEach(i=>tone('triangle',800+i*200,1400,.12,.06,i*.05));await espera(300);
  s.forEach(k=>{const [a,b]=k.split(',').map(Number);G.b[b][a]=null});await cair();await resolver(null);G.ocup=false;info();fimTurno()}
function fimTurno(){info();if(G.feito>=G.L.qtd){const est=G.jog>=6?3:G.jog>=3?2:1;som.vitoria();party();speak('Fase completa!',HEROI);ganha(est,'na fase '+fase);fase++;LS.set(PFX+'-docinhos-fase',fase);
    setTimeout(()=>aviso(A,'Fase completa! '+'⭐'.repeat(est),`Vamos para a fase ${fase}?`,[['▶ Próxima fase',novo]]),900);if(fase===6)TH.complete(null,null,'jogo:docinhos');return}
  if(G.jog<=0){som.erro();speak('Acabaram as jogadas! Vamos tentar de novo?',HEROI);setTimeout(()=>aviso(A,'Acabaram as jogadas','Faltou pouquinho! Vamos tentar de novo?',[['🔁 Tentar de novo',novo]]),700)}}
TH.onShow.docinhos=()=>{novo();setTimeout(()=>speak(`Fase ${fase}! Junte três doces iguais!`,HEROI),400)};
}

/* =====================================================================
   3) ENCAIXE — arrastar pecinhas para a grade; linha ou coluna cheia some
   ===================================================================== */
{
const N=8,CORES=['#FF4D4D','#FF9F1C','#FFD60A','#4CC764','#4FB3F0','#9B5DE5','#FF85C0'];
const PECAS=[[[0,0]],[[0,0],[1,0]],[[0,0],[0,1]],[[0,0],[1,0],[2,0]],[[0,0],[0,1],[0,2]],[[0,0],[1,0],[0,1],[1,1]],[[0,0],[1,0],[2,0],[3,0]],[[0,0],[0,1],[0,2],[0,3]],
  [[0,0],[0,1],[1,1]],[[1,0],[0,1],[1,1]],[[0,0],[1,0],[1,1]],[[0,0],[1,0],[0,1]],[[0,0],[1,0],[2,0],[1,1]],[[0,0],[0,1],[0,2],[1,2]],[[0,0],[1,0],[2,0],[0,1],[1,1],[2,1]],[[0,0],[1,0],[2,0],[0,1],[1,1],[2,1],[0,2],[1,2],[2,2]]];
const sec=tela('encaixe','Encaixe','<span class="jgnv" id="ecPts"></span>');const A=$('#encaixeA');
let G=null;
function novo(){G={g:Array.from({length:N},()=>Array(N).fill(null)),p:[],pts:0,rec:LS.get(PFX+'-encaixe-rec',0)};A.innerHTML=`<div class="ecbox"><div class="ecgrid" id="ecGrid"></div><div class="ecpecas" id="ecPecas"></div></div>`;celulas=[];novasPecas();desenha()}
function novasPecas(){G.p=[0,1,2].map(()=>({f:PECAS[rnd(PECAS.length)],c:CORES[rnd(CORES.length)]}))}
let celulas=[],antes=new Map();
function montaGrade(){const gr=$('#ecGrid');gr.innerHTML='';celulas=[];for(let y=0;y<N;y++)for(let x=0;x<N;x++){const c=document.createElement('i');gr.appendChild(c);celulas.push(c)}antes=new Map()}
/* pinta só as casinhas cujo visual mudou (bem mais leve no celular) */
function grade(prev=null,ok=true){for(let y=0;y<N;y++)for(let x=0;x<N;x++){const k=y*N+x,c=G.g[y][x],pv=prev&&prev.has(x+','+y);const v=c?'c'+c:pv?(ok?'p'+prev.c:'x'):'';
    if(antes.get(k)===v)continue;antes.set(k,v);const el=celulas[k];el.className=c?'ch':pv?(ok?'pv':'pvx'):'';el.style.background=c?c:pv&&ok?prev.c:'';}}
function desenha(prev=null,ok=true){if(!celulas.length||!$('#ecGrid').firstChild)montaGrade();grade(prev,ok);
  $('#ecPecas').innerHTML=G.p.map((p,i)=>p?`<div class="ecp" data-i="${i}">${pecaHtml(p)}</div>`:'<div class="ecp vazio"></div>').join('');$('#ecPts').textContent=`${G.pts} pontos · recorde ${Math.max(G.rec,G.pts)}`}
function pecaHtml(p){const w=Math.max(...p.f.map(a=>a[0]))+1,h=Math.max(...p.f.map(a=>a[1]))+1;return`<div class="ecpg" style="grid-template-columns:repeat(${w},1fr);grid-template-rows:repeat(${h},1fr);--w:${w};--h:${h}">${p.f.map(([x,y])=>`<i style="grid-column:${x+1};grid-row:${y+1};background:${p.c}"></i>`).join('')}</div>`}
const cabe=(f,ox,oy)=>f.every(([x,y])=>{const a=ox+x,b=oy+y;return a>=0&&b>=0&&a<N&&b<N&&!G.g[b][a]});
let drag=null;
A.addEventListener('pointerdown',e=>{const el=e.target.closest('.ecp[data-i]');if(!el)return;const i=+el.dataset.i;const p=G.p[i];if(!p)return;
  const fan=document.createElement('div');fan.className='ecfan';fan.innerHTML=pecaHtml(p);document.body.appendChild(fan);const cell=$('#ecGrid').getBoundingClientRect().width/N;fan.style.setProperty('--cel',cell+'px');
  drag={i,p,fan,cell,ox:null,oy:null};el.style.opacity=.25;mover(e);try{A.setPointerCapture(e.pointerId)}catch(x){}});
A.addEventListener('pointermove',e=>{if(drag)mover(e)});
function mover(e){const d=drag;const w=(Math.max(...d.p.f.map(a=>a[0]))+1)*d.cell,h=(Math.max(...d.p.f.map(a=>a[1]))+1)*d.cell;const x=e.clientX-w/2,y=e.clientY-h-50;d.fan.style.transform=`translate(${x}px,${y}px)`;
  d.r=d.r||$('#ecGrid').getBoundingClientRect();const r=d.r;const ox=Math.round((x-r.left)/d.cell),oy=Math.round((y-r.top)/d.cell);if(ox===d.ox&&oy===d.oy)return;d.ox=ox;d.oy=oy;const s=new Set(d.p.f.map(([a,b])=>(ox+a)+','+(oy+b)));s.c=d.p.c;grade(s,cabe(d.p.f,ox,oy))}
A.addEventListener('pointerup',()=>{if(!drag)return;const d=drag;drag=null;d.fan.remove();if(cabe(d.p.f,d.ox,d.oy)){d.p.f.forEach(([a,b])=>G.g[d.oy+b][d.ox+a]=d.p.c);G.pts+=d.p.f.length;G.p[d.i]=null;som.plop();limpar();if(G.p.every(x=>!x))novasPecas();desenha();if(!podeJogar())acabou()}else desenha()});
function limpar(){const L=[],C=[];for(let y=0;y<N;y++)if(G.g[y].every(Boolean))L.push(y);for(let x=0;x<N;x++)if(G.g.every(r=>r[x]))C.push(x);const n=L.length+C.length;if(!n)return;
  L.forEach(y=>{for(let x=0;x<N;x++)brilha(x,y)});C.forEach(x=>{for(let y=0;y<N;y++)brilha(x,y)});
  L.forEach(y=>G.g[y].fill(null));C.forEach(x=>G.g.forEach(r=>r[x]=null));G.pts+=n*10*n;som.ok();if(n>=2){party();speak(['Combo!','Uau, que jogada!','Demais!'][rnd(3)],HEROI,true)}}
function brilha(x,y){const el=celulas[y*N+x];if(!el)return;const f=document.createElement('b');f.className='ecbrilho';el.appendChild(f);setTimeout(()=>f.remove(),450)}
function podeJogar(){return G.p.some(p=>p&&G.g.some((r,y)=>r.some((c,x)=>cabe(p.f,x,y))))}
function acabou(){const novoRec=G.pts>G.rec;if(novoRec)LS.set(PFX+'-encaixe-rec',G.pts);som.erro();const est=Math.min(5,Math.floor(G.pts/100));if(est)ganha(est,'no Encaixe');if(G.pts>=300)TH.complete(null,null,'jogo:encaixe');
  setTimeout(()=>aviso(A,novoRec?'Novo recorde! 🏆':'Fim de jogo',`Não cabe mais nenhuma peça. Você fez ${G.pts} pontos!`,[['🔁 Jogar de novo',novo]]),500)}
TH.onShow.encaixe=()=>{novo();setTimeout(()=>speak('Arraste as pecinhas para a grade. Complete uma linha para ela sumir!',HEROI),400)};
}

/* =====================================================================
   4) POTES DE CORES — separar as bolinhas: cada pote com uma cor só
   ===================================================================== */
{
const CORES=['#FF4D4D','#4FB3F0','#FFD60A','#4CC764','#9B5DE5','#FF85C0','#FF9F1C','#2EC4B6','#8D6E63'],CAP=4;
const sec=tela('potes','Potes de Cores','<button class="ico txt" id="ptUndo">↩️</button><button class="ico txt" id="ptMais">➕ Pote</button>');const A=$('#potesA');
let fase=LS.get(PFX+'-potes-fase',1),G=null;
function novo(){const nc=Math.min(CORES.length,3+Math.floor((fase-1)/2));let bolas=[];for(let c=0;c<nc;c++)for(let k=0;k<CAP;k++)bolas.push(c);
  for(let i=bolas.length-1;i>0;i--){const j=rnd(i+1);[bolas[i],bolas[j]]=[bolas[j],bolas[i]]}
  const potes=[];for(let c=0;c<nc;c++)potes.push(bolas.slice(c*CAP,c*CAP+CAP));potes.push([],[]);G={p:potes,sel:null,hist:[],extra:false,mov:0};desenha();
  A.querySelector('.ptbox').onclick=toque}
function desenha(){A.innerHTML=`<div class="ptbox"><p class="ptinfo">Fase <b>${fase}</b> · Toque num pote e depois em outro para passar as bolinhas</p><div class="ptpotes">${G.p.map((p,i)=>`<button class="ptpote${G.sel===i?' sel':''}" data-i="${i}">${Array.from({length:CAP},(_,k)=>{const c=p[k];return`<i style="${c!==undefined?`background:${CORES[c]}`:'visibility:hidden'}"></i>`}).reverse().join('')}</button>`).join('')}</div></div>`;A.querySelector('.ptbox').onclick=toque}
function topo(p){if(!p.length)return{c:null,n:0};const c=p[p.length-1];let n=0;for(let k=p.length-1;k>=0&&p[k]===c;k--)n++;return{c,n}}
function toque(e){const b=e.target.closest('.ptpote');if(!b)return;const i=+b.dataset.i;
  if(G.sel===null){if(!G.p[i].length)return;G.sel=i;pop(600);desenha();return}
  const de=G.p[G.sel],para=G.p[i];if(i===G.sel){G.sel=null;desenha();return}
  const t=topo(de),tp=topo(para);if(para.length>=CAP||(para.length&&tp.c!==t.c)){som.erro();G.sel=null;desenha();return}
  G.hist.push(JSON.stringify(G.p));const n=Math.min(t.n,CAP-para.length);for(let k=0;k<n;k++)para.push(de.pop());G.sel=null;G.mov++;som.plop();desenha();
  const pronto=G.p.every(p=>!p.length||(p.length===CAP&&p.every(c=>c===p[0])));if(pronto){som.vitoria();party();speak('Tudo separadinho! Muito bem!',HEROI);ganha(2,'nos Potes');fase++;LS.set(PFX+'-potes-fase',fase);if(fase===6)TH.complete(null,null,'jogo:potes');setTimeout(()=>aviso(A,'Fase completa! ⭐⭐',`Vamos para a fase ${fase}?`,[['▶ Próxima fase',novo]]),800)}
  else if(para.length===CAP&&para.every(c=>c===para[0]))tone('triangle',1047,1319,.2,.06)}
$('#ptUndo').onclick=()=>{const h=G&&G.hist.pop();if(!h)return;G.p=JSON.parse(h);G.sel=null;pop(400);desenha()};
$('#ptMais').onclick=()=>{if(G.extra){toast('Você já ganhou um pote extra nesta fase.');return}G.extra=true;G.p.push([]);pop(600);desenha()};
TH.onShow.potes=()=>{novo();setTimeout(()=>speak('Separe as bolinhas: cada pote com uma cor só!',HEROI),400)};
}
}

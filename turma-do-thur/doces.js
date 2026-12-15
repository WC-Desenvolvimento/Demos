/* Turma do Thur — Cozinha e Confeitaria: bolo, cupcake, pizza, sorvete, suco e biscoitos, passo a passo */
'use strict';
{
const TH=window.TH,{$,$$,pop,speak,party,toast,rnd}=TH;
const INK='#2E2440',K=(w=4)=>`stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const shade=(h,f)=>{let n=parseInt(h.slice(1),16),r=n>>16,g=n>>8&255,b=n&255;const c=v=>Math.max(0,Math.min(255,Math.round(v*f)));return'#'+((1<<24)|(c(r)<<16)|(c(g)<<8)|c(b)).toString(16).slice(1)};
const mixCol=cs=>{if(!cs.length)return'#FFF6DA';let r=0,g=0,b=0;cs.forEach(h=>{const n=parseInt(h.slice(1),16);r+=n>>16;g+=n>>8&255;b+=n&255});const k=cs.length;return'#'+((1<<24)|(Math.round(r/k)<<16)|(Math.round(g/k)<<8)|Math.round(b/k)).toString(16).slice(1)};
function tone(type,f1,f2,dur,vol=.12,delay=0){if(!TH.cfg.som)return;const a=TH.actx();if(!a)return;try{const t=a.currentTime+delay,o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(Math.max(30,f2),t+dur);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g).connect(a.destination);o.start(t);o.stop(t+dur+.02)}catch(e){}}
const plop=()=>{tone('sine',520,160,.18,.16);tone('sine',900,500,.08,.05,.05)};
const ding=()=>{[1568,2093].forEach((f,i)=>tone('triangle',f,f,.5,.1,i*.15))};
const whirr=()=>tone('sawtooth',90,140,.25,.04);
const star=(cx,cy,R,r,fill,w=2.5)=>{let p=[];for(let k=0;k<10;k++){const a=Math.PI/5*k-Math.PI/2,q=k%2?r:R;p.push((cx+q*Math.cos(a)).toFixed(1)+','+(cy+q*Math.sin(a)).toFixed(1))}return`<polygon points="${p.join(' ')}" fill="${fill}" ${K(w)}/>`};
const heart=(cx,cy,s,fill,w=2.5)=>`<path d="M${cx} ${cy+s*.9}C${cx-s*1.4} ${cy-s*.1} ${cx-s*.8} ${cy-s*1.1} ${cx} ${cy-s*.45}C${cx+s*.8} ${cy-s*1.1} ${cx+s*1.4} ${cy-s*.1} ${cx} ${cy+s*.9}Z" fill="${fill}" ${K(w)}/>`;

/* ---------- ingredientes e enfeites ---------- */
const ING={farinha:['Farinha','🌾','#FFF8E8'],ovo:['Ovos','🥚','#FFD34D'],leite:['Leite','🥛','#FFFFFF'],acucar:['Açúcar','🍬','#FFFDF6'],manteiga:['Manteiga','🧈','#FFE58A'],
  chocolate:['Chocolate','🍫','#6B3A1E'],morango:['Morango','🍓','#FF5C7A'],baunilha:['Baunilha','🌼','#FFF0B8'],cenoura:['Cenoura','🥕','#FF9F1C'],fermento:['Fermento','🫙','#F5F0E0'],agua:['Água','💧','#9AD8F7'],sal:['Sal','🧂','#FFFFFF'],
  laranja:['Laranja','🍊','#FFA41B'],banana:['Banana','🍌','#FFE066'],uva:['Uva','🍇','#8E44AD'],kiwi:['Kiwi','🥝','#8BC34A'],melancia:['Melancia','🍉','#FF4F64'],abacaxi:['Abacaxi','🍍','#FFD23F'],limao:['Limão','🍋','#C6E85B'],
  canela:['Canela','🟤','#B5651D']};
const SABOR={chocolate:'#7A4220',morango:'#FF8FA8',baunilha:'#FFE7A8',cenoura:'#FFB347',limao:'#E7F59A'};
const COBERT=['#6B3A1E','#FF85C0','#FFFFFF','#FFD60A','#9B5DE5','#4FB3F0','#7BE495','#FF4D4D'];
/* enfeites: desenho em (x,y) */
const TOP={
  granulado:{n:'Granulado',e:'🌈',d:(x,y,s)=>{let o='';const R=(s*1000|0);for(let i=0;i<7;i++){const a=(R*7+i*53)%360,dx=((R+i*31)%26)-13,dy=((R*3+i*17)%18)-9;o+=`<rect x="${x+dx-5}" y="${y+dy-1.8}" width="10" height="3.6" rx="1.8" fill="${['#FF4D4D','#FFD60A','#4FB3F0','#4CC764','#FF85C0','#9B5DE5'][i%6]}" transform="rotate(${a} ${x+dx} ${y+dy})"/>`}return o}},
  morango:{n:'Morango',e:'🍓',d:(x,y)=>`<path d="M${x} ${y+14}C${x-16} ${y+4} ${x-14} ${y-10} ${x} ${y-8}C${x+14} ${y-10} ${x+16} ${y+4} ${x} ${y+14}Z" fill="#FF3B5C" ${K(2.5)}/><path d="M${x-8} ${y-9}L${x} ${y-4}L${x+8} ${y-9}L${x} ${y-14}Z" fill="#4CC764" ${K(2)}/><circle cx="${x-4}" cy="${y}" r="1.3" fill="#FFE066"/><circle cx="${x+4}" cy="${y+3}" r="1.3" fill="#FFE066"/>`},
  cereja:{n:'Cereja',e:'🍒',d:(x,y)=>`<path d="M${x} ${y-6}Q${x+4} ${y-22} ${x+14} ${y-24}" fill="none" stroke="#3E7B27" stroke-width="3"/><circle cx="${x}" cy="${y}" r="10" fill="#D7263D" ${K(2.5)}/><circle cx="${x-3}" cy="${y-3}" r="2.5" fill="#fff" opacity=".8"/>`},
  vela:{n:'Velinha',e:'🕯️',d:(x,y)=>`<rect x="${x-5}" y="${y-34}" width="10" height="34" rx="3" fill="#7FD3FF" ${K(2.5)}/><path d="M${x-5} ${y-26}L${x+5} ${y-30}M${x-5} ${y-14}L${x+5} ${y-18}" stroke="#fff" stroke-width="3"/><path class="chama" d="M${x} ${y-54}C${x-8} ${y-44} ${x-6} ${y-36} ${x} ${y-36}C${x+6} ${y-36} ${x+8} ${y-44} ${x} ${y-54}Z" fill="#FFB020" ${K(2)}/>`},
  estrela:{n:'Estrelinha',e:'⭐',d:(x,y)=>star(x,y,12,5.5,'#FFD60A',2)},
  coracao:{n:'Coração',e:'💖',d:(x,y)=>heart(x,y,11,'#FF5CA8',2)},
  confete:{n:'Confete',e:'🎊',d:(x,y)=>[0,1,2,3].map(i=>`<circle cx="${x+[-9,8,-2,10][i]}" cy="${y+[-4,-7,8,6][i]}" r="4" fill="${['#FF4D4D','#4FB3F0','#FFD60A','#9B5DE5'][i]}"/>`).join('')},
  chocolate:{n:'Gotas de chocolate',e:'🍫',d:(x,y)=>[[-8,-3],[7,-6],[0,7]].map(([a,b])=>`<path d="M${x+a} ${y+b-7}Q${x+a+6} ${y+b+3} ${x+a} ${y+b+4}Q${x+a-6} ${y+b+3} ${x+a} ${y+b-7}Z" fill="#5A2E14"/>`).join('')},
  biscoito:{n:'Biscoitinho',e:'🍪',d:(x,y)=>`<circle cx="${x}" cy="${y}" r="13" fill="#D9A066" ${K(2.5)}/><circle cx="${x-4}" cy="${y-3}" r="2.2" fill="#5A2E14"/><circle cx="${x+5}" cy="${y+2}" r="2.2" fill="#5A2E14"/><circle cx="${x-1}" cy="${y+6}" r="2" fill="#5A2E14"/>`},
  calabresa:{n:'Calabresa',e:'🍕',d:(x,y)=>`<circle cx="${x}" cy="${y}" r="13" fill="#C0392B" ${K(2.5)}/><circle cx="${x-4}" cy="${y-3}" r="2.5" fill="#F5B7B1"/><circle cx="${x+4}" cy="${y+4}" r="2" fill="#F5B7B1"/>`},
  tomate:{n:'Tomate',e:'🍅',d:(x,y)=>`<circle cx="${x}" cy="${y}" r="13" fill="#FF4D4D" ${K(2.5)}/><circle cx="${x}" cy="${y}" r="7" fill="#FF9A9A"/><circle cx="${x-3}" cy="${y-2}" r="1.6" fill="#FFE066"/><circle cx="${x+3}" cy="${y+2}" r="1.6" fill="#FFE066"/>`},
  azeitona:{n:'Azeitona',e:'🫒',d:(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="9" ry="7" fill="#3B3B3B" ${K(2)}/><ellipse cx="${x}" cy="${y}" rx="3.5" ry="2.5" fill="#C0392B"/>`},
  manjericao:{n:'Manjericão',e:'🌿',d:(x,y)=>`<path d="M${x-12} ${y+4}Q${x-4} ${y-14} ${x+12} ${y-4}Q${x+2} ${y+12} ${x-12} ${y+4}Z" fill="#3FA34D" ${K(2)}/><path d="M${x-10} ${y+3}L${x+9} ${y-3}" stroke="#2C7A36" stroke-width="1.5"/>`},
  cogumelo:{n:'Cogumelo',e:'🍄',d:(x,y)=>`<path d="M${x-12} ${y}Q${x} ${y-16} ${x+12} ${y}Z" fill="#E8D9C5" ${K(2.2)}/><rect x="${x-4}" y="${y}" width="8" height="9" rx="2" fill="#F5EDE1" ${K(2.2)}/>`},
  milho:{n:'Milho',e:'🌽',d:(x,y)=>[[-6,-4],[5,-6],[0,4],[8,5],[-7,6]].map(([a,b])=>`<circle cx="${x+a}" cy="${y+b}" r="3.6" fill="#FFD23F" stroke="#C99A06" stroke-width="1"/>`).join('')},
  pimentao:{n:'Pimentão',e:'🫑',d:(x,y)=>`<path d="M${x-12} ${y}A12 12 0 0 1 ${x+12} ${y}" fill="none" stroke="#2FA84F" stroke-width="6" stroke-linecap="round"/>`},
  gelo:{n:'Gelo',e:'🧊',d:(x,y)=>`<rect x="${x-12}" y="${y-12}" width="24" height="24" rx="5" fill="#E8F8FF" opacity=".85" ${K(2)}/><path d="M${x-6} ${y-6}L${x-1} ${y-6}" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`},
  calda:{n:'Calda',e:'🍯',d:(x,y)=>`<path d="M${x-18} ${y}Q${x-12} ${y+16} ${x-8} ${y}Q${x-2} ${y+22} ${x+4} ${y}Q${x+10} ${y+14} ${x+18} ${y}" fill="none" stroke="#7A3B12" stroke-width="7" stroke-linecap="round"/>`},
  chantili:{n:'Chantili',e:'☁️',d:(x,y)=>`<path d="M${x-14} ${y+6}Q${x-18} ${y-6} ${x-6} ${y-6}Q${x-6} ${y-18} ${x+4} ${y-12}Q${x+16} ${y-12} ${x+12} ${y}Q${x+18} ${y+8} ${x+6} ${y+8}H${x-8}Q${x-16} ${y+10} ${x-14} ${y+6}Z" fill="#fff" ${K(2.2)}/>`},
  rodela:{n:'Rodela de fruta',e:'🍋',d:(x,y,s,c)=>`<circle cx="${x}" cy="${y}" r="16" fill="${c||'#FFA41B'}" ${K(2.5)}/><circle cx="${x}" cy="${y}" r="11" fill="${shade(c||'#FFA41B',1.25)}"/>${[0,60,120,180,240,300].map(a=>`<path d="M${x} ${y}L${(x+10*Math.cos(a*Math.PI/180)).toFixed(1)} ${(y+10*Math.sin(a*Math.PI/180)).toFixed(1)}" stroke="#fff" stroke-width="1.5"/>`).join('')}`},
  guarda:{n:'Guarda-chuvinha',e:'⛱️',d:(x,y)=>`<path d="M${x} ${y}L${x} ${y-40}" stroke="${INK}" stroke-width="3"/><path d="M${x-24} ${y-38}Q${x} ${y-66} ${x+24} ${y-38}Q${x+12} ${y-44} ${x} ${y-38}Q${x-12} ${y-44} ${x-24} ${y-38}Z" fill="#FF85C0" ${K(2.5)}/>`},
  canudo:{n:'Canudinho',e:'🥤',d:(x,y)=>`<path d="M${x} ${y+40}L${x+10} ${y-40}L${x+34} ${y-52}" fill="none" stroke="${INK}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><path d="M${x} ${y+40}L${x+10} ${y-40}L${x+34} ${y-52}" fill="none" stroke="#FF5C8A" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="8 6"/>`}};

/* ---------- receitas: lista de passos ---------- */
const R={
  bolo:{n:'Bolo',e:'🎂',cor:'#FF85C0',sabores:['chocolate','morango','baunilha','cenoura'],
    passos:[['sabor'],['add',['farinha','ovo','leite','acucar','manteiga','SABOR']],['mix'],['forma'],['forno',4],['espalhar','Passe a cobertura no bolo!'],['decorar',['granulado','morango','cereja','vela','estrela','coracao','confete','chocolate']]]},
  cupcake:{n:'Cupcake',e:'🧁',cor:'#9B5DE5',sabores:['chocolate','morango','baunilha','limao'],
    passos:[['sabor'],['add',['farinha','ovo','acucar','manteiga','SABOR']],['mix'],['forma'],['forno',3],['espalhar','Faça o chantili rodando o dedo!'],['decorar',['granulado','cereja','morango','estrela','coracao','confete','chocolate']]]},
  pizza:{n:'Pizza',e:'🍕',cor:'#FF4D4D',
    passos:[['add',['farinha','agua','fermento','sal']],['mix','Amasse a massa rodando o dedo!'],['abrir'],['espalhar','Espalhe o molho de tomate!','#E8452C'],['espalhar','Agora o queijo!','#FFE27A'],['decorar',['calabresa','tomate','azeitona','manjericao','cogumelo','milho','pimentao']],['forno',4]]},
  sorvete:{n:'Sorvete',e:'🍦',cor:'#4FB3F0',
    passos:[['add',['leite','acucar','SABOR3']],['mix'],['congelar',3],['bolas'],['decorar',['calda','granulado','cereja','chantili','biscoito','chocolate','estrela']]]},
  suco:{n:'Suco',e:'🧃',cor:'#4CC764',
    passos:[['frutas',['morango','laranja','banana','uva','kiwi','melancia','abacaxi','limao']],['bater'],['copo'],['decorar',['gelo','rodela','guarda','canudo','morango','coracao']]]},
  biscoito:{n:'Biscoitos',e:'🍪',cor:'#C98B4E',
    passos:[['add',['farinha','manteiga','acucar','ovo','canela']],['mix'],['cortar'],['forno',3],['glace'],['decorar',['granulado','confete','estrela','coracao','chocolate']]]}};
const SAB3={chocolate:'#7A4220',morango:'#FF8FA8',baunilha:'#FFF0B8',limao:'#DDF28A',uva:'#B07CC6',menta:'#9BE8C9'};

/* ---------- estado ---------- */
let G=null;
function nova(id){const r=R[id];G={id,r,pi:0,sabor:r.sabores?r.sabores[0]:null,blobs:[],added:[],mix:0,cover:new Set(),covers:[],coverCol:'#FF85C0',coverLayers:[],tops:[],topSel:null,heat:0,scoops:[],frutas:[],liquid:0,cookies:[],cutter:'estrela',icing:'#FF85C0',glace:{}}}

/* ---------- tela ---------- */
const sec=document.createElement('section');sec.id='doces';sec.className='view';sec.setAttribute('aria-label','Cozinha e Confeitaria');
sec.innerHTML=`<div class="bar"><button class="ico" id="dkBack" aria-label="Voltar"><svg><use href="#i-back"/></svg></button><h2 id="dkTitle">Cozinha do Thur</h2><div class="dksteps" id="dkSteps"></div><span class="sp"></span></div>
<div class="dkwork"><div class="dkstage" id="dkStage"></div><div class="dkside" id="dkSide"></div></div><div class="dkmsg" id="dkMsg"></div>`;
document.body.insertBefore(sec,document.getElementById('veil'));
const stage=$('#dkStage'),side=$('#dkSide');
const svgPt=e=>{const sv=stage.querySelector('svg.dksvg');if(!sv){const r=stage.getBoundingClientRect();return[(e.clientX-r.left)/r.width*600,(e.clientY-r.top)/r.height*400]}const p=sv.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const m=sv.getScreenCTM();const q=p.matrixTransform(m.inverse());return[q.x,q.y]};
const say=(t,who='thur')=>{$('#dkMsg').textContent=t;speak(t,who)};

function menu(){G=null;stage.onpointerdown=stage.onpointermove=stage.onpointerup=null;side.onclick=null;stage.onclick=null;$('#dkTitle').textContent='Cozinha do Thur';$('#dkSteps').innerHTML='';
  let feitos={};try{feitos=JSON.parse(localStorage.getItem('thur-doces')||'{}')}catch(e){}
  stage.innerHTML=`<div class="dkmenu">${Object.entries(R).map(([k,r])=>`<button class="dkcard" data-r="${k}" style="--c:${r.cor}"><span class="dke">${r.e}</span><b>${r.n}</b>${feitos[k]?`<i>⭐ ${feitos[k]}</i>`:''}</button>`).join('')}</div>`;
  side.innerHTML=`<img src="img/thur/acenando.webp" alt="" class="dkana">`;$('#dkMsg').textContent='O que vamos fazer hoje?';}
stage.addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(!b||G)return;pop(520);nova(b.dataset.r);$('#dkTitle').textContent=G.r.n;say(`Vamos fazer ${G.r.n.toLowerCase()==='biscoitos'?'biscoitos':G.r.n.toLowerCase()==='suco'?'um suco':G.r.n.toLowerCase()==='pizza'?'uma pizza':'um '+G.r.n.toLowerCase()}!`);passo()});
$('#dkBack').onclick=()=>{pop(440);if(G)menu();else TH.show('home')};

function stepsBar(){$('#dkSteps').innerHTML=G.r.passos.map((p,i)=>`<i class="${i<G.pi?'ok':i===G.pi?'on':''}"></i>`).join('')}
const P=()=>G.r.passos[G.pi];
function next(){if(!G||G._nx===G.pi)return;G._nx=G.pi;G.pi++;if(G.pi>=G.r.passos.length){fim();return}setTimeout(passo,350)}
const svgWrap=(inner,vb='0 0 600 400')=>`<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" class="dksvg">${inner}</svg>`;

/* tigela com o que já foi colocado */
function tigela(cor){const blobs=G.blobs.map(b=>`<ellipse cx="${b.x}" cy="${b.y}" rx="${b.s}" ry="${b.s*.6}" fill="${b.c}" ${K(1.5)} opacity=".95"/>`).join('');
  const massa=G.mix>0?`<ellipse cx="300" cy="216" rx="150" ry="38" fill="${cor}" opacity="${Math.min(1,G.mix*1.2)}"/>`:'';
  const swirl=G.mix>0&&G.mix<1?`<path d="M220 216Q300 190 380 216Q300 240 240 218" fill="none" stroke="${shade(cor,.8)}" stroke-width="5" opacity=".6" transform="rotate(${G.mix*720} 300 216)" style="transform-origin:300px 216px"/>`:'';
  return`<ellipse cx="300" cy="360" rx="200" ry="18" fill="#000" opacity=".08"/><path d="M110 214Q110 360 300 360Q490 360 490 214Z" fill="#BDE6FF" ${K(5)}/><path d="M140 250Q170 330 280 340" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" opacity=".7"/>
  <clipPath id="dkBowl"><ellipse cx="300" cy="214" rx="186" ry="44"/></clipPath><ellipse cx="300" cy="214" rx="190" ry="46" fill="#8EC9EE" ${K(5)}/><g clip-path="url(#dkBowl)"><ellipse cx="300" cy="220" rx="180" ry="40" fill="#6FB4E0"/>${blobs}${massa}${swirl}</g>`}
const colher=(ang=0)=>`<g transform="rotate(${ang} 300 214)"><path d="M300 214L420 60" stroke="#C98B4E" stroke-width="14" stroke-linecap="round"/><ellipse cx="300" cy="214" rx="24" ry="14" fill="#C98B4E" ${K(3)}/></g>`;

function passo(){stepsBar();const [tipo,arg,arg2]=P();stage.onpointerdown=stage.onpointermove=stage.onpointerup=null;stage.onclick=null;side.onclick=null;side.innerHTML='';
  ({sabor,add,mix,forma,forno,espalhar,decorar,abrir,congelar,bolas,frutas,bater,copo,cortar,glace}[tipo])(arg,arg2)}

/* escolher o sabor */
function sabor(){const r=G.r;stage.innerHTML=`<div class="dkmenu">${r.sabores.map(s=>`<button class="dkcard" data-s="${s}" style="--c:${SABOR[s]}"><span class="dke">${ING[s][1]}</span><b>${ING[s][0]}</b></button>`).join('')}</div>`;
  say('Qual vai ser o sabor?');stage.onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;stage.onclick=null;G.sabor=b.dataset.s;plop();say(ING[G.sabor][0]+'! Delícia!');next()}}
/* colocar ingredientes na tigela (tocar no ingrediente) */
function add(lista){const L=lista.map(x=>x==='SABOR'?G.sabor:x==='SABOR3'?null:x).filter(Boolean);
  if(lista.includes('SABOR3')){G.sabor=G.sabor||'chocolate'}
  const draw=()=>{stage.innerHTML=svgWrap(tigela('#FFF6DA'))};draw();
  const sabs=lista.includes('SABOR3')?Object.keys(SAB3):[];
  side.innerHTML=`<p class="dkq">Toque nos ingredientes:</p><div class="dkings">${L.map(k=>`<button class="dking" data-i="${k}"><span>${ING[k][1]}</span><b>${ING[k][0]}</b></button>`).join('')}</div>`+(sabs.length?`<p class="dkq">E o sabor:</p><div class="dkings">${sabs.map(k=>`<button class="dking sab" data-sab="${k}" style="--c:${SAB3[k]}"><span>${ING[k]?ING[k][1]:'🌿'}</span><b>${ING[k]?ING[k][0]:'Menta'}</b></button>`).join('')}</div>`:'');
  say('Coloque os ingredientes na tigela!');let sabOk=!sabs.length;
  let feito=false;const check=()=>{if(!feito&&L.every(k=>G.added.includes(k))&&sabOk){feito=true;say('Tudo na tigela! Muito bem!');setTimeout(next,900)}};
  side.onclick=e=>{const b=e.target.closest('[data-i],[data-sab]');if(!b||b.classList.contains('usado'))return;
    if(b.dataset.sab){$$('#dkSide [data-sab]').forEach(x=>x.classList.toggle('usado',x!==b));G.sabor=b.dataset.sab;sabOk=true;fly(b,SAB3[G.sabor]);speak(b.querySelector('b').textContent+'!');setTimeout(check,500);return}
    const k=b.dataset.i;b.classList.add('usado');G.added.push(k);fly(b,ING[k][2]);speak(ING[k][0]+'!');setTimeout(check,500)};
  function fly(b,c){const r=b.getBoundingClientRect(),s=stage.getBoundingClientRect();const f=document.createElement('span');f.className='dkfly';f.textContent=b.querySelector('span').textContent;f.style.left=r.left+'px';f.style.top=r.top+'px';document.body.appendChild(f);
    f.animate([{transform:'translate(0,0) scale(1)'},{transform:`translate(${s.left+s.width/2-r.left-20}px,${s.top+s.height*.45-r.top-60}px) scale(1.4)`,offset:.6},{transform:`translate(${s.left+s.width/2-r.left-20}px,${s.top+s.height*.55-r.top}px) scale(.3)`,opacity:0}],{duration:650,easing:'ease-in'}).onfinish=()=>{f.remove();plop();
      for(let i=0;i<5;i++)G.blobs.push({x:180+Math.random()*240,y:205+Math.random()*30,s:10+Math.random()*16,c});draw()}}}
/* mexer: rodar o dedo dentro da tigela */
function mix(msg){const base=G.id==='pizza'?'#F3DDB0':G.id==='biscoito'?'#E0B07A':G.id==='sorvete'?(SAB3[G.sabor]||'#FFF0B8'):(SABOR[G.sabor]||'#FFE7A8');G.massa=base;let ang=0,last=null;
  const draw=()=>{stage.innerHTML=svgWrap(tigela(base)+colher(ang)+`<rect x="150" y="30" width="300" height="20" rx="10" fill="#fff" ${K(3)}/><rect x="152" y="32" width="${296*Math.min(1,G.mix)}" height="16" rx="8" fill="#58CC02"/>`)};draw();
  say(msg||'Agora mexa! Rode o dedo na tigela.');side.innerHTML=`<div class="dkhand">👆🔄</div>`;
  const pt=svgPt;
  stage.onpointerdown=e=>{last=pt(e);try{stage.setPointerCapture(e.pointerId)}catch(x){}};
  stage.onpointermove=e=>{if(!last||G.mix>=1)return;const p=pt(e);const a0=Math.atan2(last[1]-214,last[0]-300),a1=Math.atan2(p[1]-214,p[0]-300);let d=a1-a0;if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;last=p;
    G.mix=Math.min(1,G.mix+Math.abs(d)/(Math.PI*2*5));ang+=d*57.3;if(Math.random()<.15)tone('sine',300+rnd(200),200,.08,.05);
    if(G.mix>=.999){G.mix=1;G.blobs=[];draw();say('Massa lisinha! Muito bem!');party();stage.onpointermove=null;setTimeout(next,1200)}else draw()};
  stage.onpointerup=()=>{last=null}}
/* colocar na forma */
function forma(){const c=G.massa;const many=G.id==='cupcake';
  const draw=(f)=>{const fill=many?[0,1,2,3,4,5].map(i=>{const x=150+(i%3)*150,y=170+Math.floor(i/3)*120;return`<path d="M${x-44} ${y}L${x-34} ${y+60}H${x+34}L${x+44} ${y}Z" fill="#FF85C0" ${K(3.5)}/><path d="M${x-30} ${y+4}V${y+56}M${x-10} ${y+4}V${y+58}M${x+10} ${y+4}V${y+58}M${x+30} ${y+4}V${y+56}" stroke="#E0569B" stroke-width="3"/>`+(f>i/6?`<ellipse cx="${x}" cy="${y+2}" rx="40" ry="12" fill="${c}" ${K(2.5)}/>`:'')}).join(''):
    `<ellipse cx="300" cy="300" rx="200" ry="40" fill="#000" opacity=".08"/><path d="M110 200V290Q300 330 490 290V200Z" fill="#B0B7C3" ${K(5)}/><ellipse cx="300" cy="200" rx="190" ry="42" fill="#D9DEE6" ${K(5)}/><clipPath id="dkF"><ellipse cx="300" cy="200" rx="182" ry="36"/></clipPath><g clip-path="url(#dkF)"><ellipse cx="300" cy="${246-f*40}" rx="190" ry="44" fill="${c}"/></g>`;
    stage.innerHTML=svgWrap(fill)};let f=0;draw(0);say(many?'Toque para encher as forminhas!':'Toque para despejar a massa na forma!');
  stage.onpointerdown=()=>{f=Math.min(1,f+(many?1/6:.34));draw(f);plop();if(f>=.999){stage.onpointerdown=null;say('Pronto para o forno!');setTimeout(next,900)}}}
/* forno */
function forno(seg){const inside=G.id==='pizza'?pizzaSvg(.6,300,215,true):G.id==='biscoito'?`<g transform="translate(150 105) scale(.5)">${biscoitosSvg()}</g>`:G.id==='cupcake'?`<g transform="translate(160 150) scale(.45)">${[0,1,2].map(i=>cupcakeSvg(150+i*150,240,true)).join('')}</g>`:`<g transform="translate(180 150) scale(.4)"><path d="M110 200V290Q300 330 490 290V200Z" fill="#B0B7C3" ${K(5)}/><ellipse cx="300" cy="200" rx="190" ry="42" fill="${G.heat>=1?shade(G.massa,.85):G.massa}" ${K(5)}/></g>`;
  let t0=null,raf=0;const total=seg*1000;
  const draw=(p,on)=>{stage.innerHTML=svgWrap(`<rect x="110" y="40" width="380" height="330" rx="30" fill="#FF6F61" ${K(5)}/><rect x="140" y="110" width="320" height="220" rx="20" fill="${on?'#3A1F2E':'#2E2440'}" ${K(5)}/>${on?`<rect x="148" y="118" width="304" height="204" rx="16" fill="#FF9F1C" opacity="${.25+.15*Math.sin(p*30)}"/>`:''}${inside}<rect x="140" y="110" width="320" height="220" rx="20" fill="#BDE6FF" opacity=".18"/><circle cx="170" cy="75" r="16" fill="#fff" ${K(3)}/><path d="M170 75L170 ${on?62:65}" stroke="${INK}" stroke-width="3" transform="rotate(${p*360} 170 75)"/><rect x="220" y="64" width="240" height="22" rx="11" fill="#fff" ${K(3)}/><rect x="223" y="67" width="${234*p}" height="16" rx="8" fill="#FF4D4D"/>`)};
  draw(0,false);say('Toque no forno para assar!');side.innerHTML=`<button class="mbtn" id="dkLiga">🔥 Ligar o forno</button>`;
  const liga=()=>{if(t0)return;t0=performance.now();tone('sine',200,180,.4,.06);say('Assando... espere um pouquinho!');const loop=now=>{const p=Math.min(1,(now-t0)/total);draw(p,true);if(p<1)raf=requestAnimationFrame(loop);else{G.heat=1;ding();say('Ding! Ficou pronto!');party();setTimeout(next,1200)}};raf=requestAnimationFrame(loop)};
  stage.onpointerdown=liga;$('#dkLiga').onclick=liga}
/* congelar (sorvete) */
function congelar(seg){let t0=null;const total=seg*1000;
  const draw=p=>{stage.innerHTML=svgWrap(`<rect x="150" y="20" width="300" height="370" rx="26" fill="#E8F8FF" ${K(5)}/><path d="M150 130H450" stroke="${INK}" stroke-width="5"/><rect x="420" y="60" width="12" height="44" rx="6" fill="#9AA3AD" ${K(2)}/><rect x="420" y="160" width="12" height="60" rx="6" fill="#9AA3AD" ${K(2)}/><rect x="200" y="210" width="200" height="120" rx="16" fill="${SAB3[G.sabor]}" ${K(4)}/>${p>0?[0,1,2,3,4,5].map(i=>`<text x="${210+i*34}" y="${200-((p*400+i*40)%90)}" font-size="22">❄️</text>`).join(''):''}<rect x="200" y="210" width="200" height="120" rx="16" fill="#fff" opacity="${p*.35}"/><rect x="180" y="345" width="240" height="18" rx="9" fill="#fff" ${K(3)}/><rect x="182" y="347" width="${236*p}" height="14" rx="7" fill="#4FB3F0"/>`)};
  draw(0);say('Vamos congelar! Toque no congelador.');side.innerHTML=`<button class="mbtn alt" id="dkGela">❄️ Congelar</button>`;
  const go=()=>{if(t0)return;t0=performance.now();tone('sine',900,1400,.3,.05);const loop=n=>{const p=Math.min(1,(n-t0)/total);draw(p);if(p<1)requestAnimationFrame(loop);else{ding();say('Sorvete geladinho!');setTimeout(next,1000)}};requestAnimationFrame(loop)};
  stage.onpointerdown=go;$('#dkGela').onclick=go}
/* abrir a massa da pizza (tocar para esticar) */
function abrir(){let s=.35;const draw=()=>{stage.innerHTML=svgWrap(`<rect x="40" y="40" width="520" height="340" rx="30" fill="#E9C9A0" ${K(4)}/><ellipse cx="300" cy="215" rx="${170*s}" ry="${130*s}" fill="#F3DDB0" ${K(4)}/><g transform="translate(${300+ (s<1?40:200)} 120) rotate(-30)"><rect x="-80" y="-14" width="160" height="28" rx="14" fill="#C98B4E" ${K(3)}/></g>`)};draw();
  say('Toque para abrir a massa com o rolo!');stage.onpointerdown=()=>{s=Math.min(1,s+.17);draw();tone('sine',180,120,.12,.08);if(s>=1){stage.onpointerdown=null;say('Massa aberta!');setTimeout(next,800)}}}
/* espalhar molho / queijo / cobertura com o dedo */
function espalhar(msg,cor){const pizza=G.id==='pizza';G.coverCol=cor||G.coverCol;let layer={c:G.coverCol,pts:[],cells:new Set()};G.coverLayers.push(layer);
  const area=pizza?{cx:300,cy:215,rx:160,ry:120}:G.id==='cupcake'?{cx:300,cy:160,rx:110,ry:56}:{cx:300,cy:150,rx:200,ry:46};
  const prod=()=>pizza?pizzaSvg(1,300,215):G.id==='cupcake'?cupcakeSvg(300,250,false,1.6):boloSvg();
  const draw=()=>{stage.innerHTML=svgWrap(prod())};draw();say(msg);
  if(!pizza){side.innerHTML=`<p class="dkq">Cor da cobertura:</p><div class="dkcols">${COBERT.map(c=>`<button class="sw${c===layer.c?' on':''}" data-c="${c}" style="background:${c}"></button>`).join('')}</div>`;
    side.onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;layer.c=G.coverCol=b.dataset.c;$$('#dkSide .sw').forEach(x=>x.classList.toggle('on',x===b));pop(600);draw()}}
  else side.innerHTML=`<div class="dkhand">👆〰️</div>`;
  const N=8,total=(()=>{let n=0;for(let i=0;i<N;i++)for(let j=0;j<N;j++){const x=area.cx-area.rx+(i+.5)*2*area.rx/N,y=area.cy-area.ry+(j+.5)*2*area.ry/N;if(((x-area.cx)/area.rx)**2+((y-area.cy)/area.ry)**2<.8)n++}return n})();
  const pt=svgPt;let on=false,lastS=0;
  stage.onpointerdown=e=>{on=true;try{stage.setPointerCapture(e.pointerId)}catch(x){}move(e)};stage.onpointerup=()=>on=false;
  const move=e=>{if(!on)return;const [x,y]=pt(e);if(((x-area.cx)/area.rx)**2+((y-area.cy)/area.ry)**2>1.1)return;layer.pts.push([x|0,y|0]);if(layer.pts.length>400)layer.pts.splice(0,1);
    const i=Math.floor((x-area.cx+area.rx)/(2*area.rx/N)),j=Math.floor((y-area.cy+area.ry)/(2*area.ry/N));for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)layer.cells.add((i+a)+','+(j+b));
    draw();const now=performance.now();if(now-lastS>120){lastS=now;tone('sine',240+rnd(80),180,.1,.05)}
    let got=0;layer.cells.forEach(k=>{const [a,b]=k.split(',').map(Number);const x2=area.cx-area.rx+(a+.5)*2*area.rx/N,y2=area.cy-area.ry+(b+.5)*2*area.ry/N;if(a>=0&&b>=0&&a<N&&b<N&&((x2-area.cx)/area.rx)**2+((y2-area.cy)/area.ry)**2<.8)got++});
    if(got>=total*.85){on=false;layer.full=true;stage.onpointermove=null;draw();say(['Ficou perfeito!','Uau, que capricho!','Muito bem!'][rnd(3)]);party();setTimeout(next,1000)}};
  stage.onpointermove=move}
function coverPaint(area,clipId){return G.coverLayers.map((L,k)=>{if(L.full)return k?`<g clip-path="url(#${clipId})"><ellipse cx="300" cy="${G.id==='pizza'?215:150}" rx="${G.id==='pizza'?146:600}" ry="${G.id==='pizza'?106:400}" fill="${L.c}"/></g>`:`<g clip-path="url(#${clipId})"><rect x="0" y="0" width="600" height="400" fill="${L.c}"/></g>`;
  return`<g clip-path="url(#${clipId})">${L.pts.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="30" fill="${L.c}"/>`).join('')}</g>`}).join('')}
/* produtos */
function boloSvg(){const c=SABOR[G.sabor]||'#FFE7A8',top=G.coverLayers[0];const tc=top&&top.full?top.c:null;
  return`<ellipse cx="300" cy="360" rx="250" ry="22" fill="#000" opacity=".08"/><ellipse cx="300" cy="340" rx="250" ry="30" fill="#fff" ${K(4)}/><path d="M100 150V300Q300 350 500 300V150Z" fill="${c}" ${K(5)}/><path d="M100 225Q300 270 500 225" stroke="${shade(c,.7)}" stroke-width="10" fill="none"/><path d="M100 225Q300 270 500 225" stroke="#FF85C0" stroke-width="5" fill="none"/>
  <clipPath id="dkTop"><ellipse cx="300" cy="150" rx="198" ry="44"/></clipPath><ellipse cx="300" cy="150" rx="200" ry="46" fill="${shade(c,1.1)}" ${K(5)}/>${coverPaint(null,'dkTop')}${tc?`<path d="M102 152Q110 196 124 168Q136 210 152 176Q168 214 188 182Q206 220 226 186Q246 222 268 190Q290 226 312 192Q334 224 354 188Q376 220 396 184Q416 214 434 178Q452 206 470 170Q486 194 498 152" fill="${tc}" ${K(4)}/><ellipse cx="300" cy="150" rx="200" ry="46" fill="${tc}" ${K(5)}/>`:''}<ellipse cx="300" cy="150" rx="200" ry="46" fill="none" ${K(5)}/>`}
function cupcakeSvg(x=300,y=250,simple=false,sc=1){const c=SABOR[G.sabor]||'#FFE7A8',top=G.coverLayers[0];const tc=top&&top.full?top.c:null;const s=sc;
  let o=`<path d="M${x-70*s} ${y-20*s}L${x-52*s} ${y+80*s}H${x+52*s}L${x+70*s} ${y-20*s}Z" fill="#FF85C0" ${K(4)}/>${[-45,-15,15,45].map(d=>`<path d="M${x+d*s} ${y-16*s}L${x+d*.8*s} ${y+78*s}" stroke="#E0569B" stroke-width="4"/>`).join('')}<path d="M${x-76*s} ${y-18*s}Q${x-80*s} ${y-80*s} ${x} ${y-84*s}Q${x+80*s} ${y-80*s} ${x+76*s} ${y-18*s}Z" fill="${c}" ${K(4)}/>`;
  if(simple)return o;
  o+=`<clipPath id="dkCup"><ellipse cx="${x}" cy="${y-60*s}" rx="${110}" ry="${62}"/></clipPath>${coverPaint(null,'dkCup')}`;
  if(tc)o+=`<path d="M${x-80*s} ${y-30*s}Q${x-96*s} ${y-70*s} ${x-50*s} ${y-74*s}Q${x-60*s} ${y-110*s} ${x-14*s} ${y-108*s}Q${x-20*s} ${y-150*s} ${x+14*s} ${y-150*s}Q${x+40*s} ${y-140*s} ${x+30*s} ${y-108*s}Q${x+74*s} ${y-108*s} ${x+60*s} ${y-74*s}Q${x+100*s} ${y-70*s} ${x+80*s} ${y-30*s}Z" fill="${tc}" ${K(4)}/><path d="M${x-50*s} ${y-74*s}Q${x} ${y-60*s} ${x+60*s} ${y-74*s}M${x-14*s} ${y-108*s}Q${x+10*s} ${y-98*s} ${x+30*s} ${y-108*s}" fill="none" stroke="${shade(tc,.85)}" stroke-width="4"/>`;
  return o}
function pizzaSvg(sc=1,cx=300,cy=215,mini=false){const k=sc;const assada=G.heat>=1;
  let o=`<ellipse cx="${cx}" cy="${cy+10*k}" rx="${200*k}" ry="${150*k}" fill="#C0C6CF" ${K(4)}/><ellipse cx="${cx}" cy="${cy}" rx="${180*k}" ry="${136*k}" fill="${assada?'#D99A4E':'#F3DDB0'}" ${K(4)}/><clipPath id="dkPz${mini?'m':''}"><ellipse cx="${cx}" cy="${cy}" rx="${160*k}" ry="${120*k}"/></clipPath>`;
  if(mini)o+=G.coverLayers.map((L,i)=>`<ellipse cx="${cx}" cy="${cy}" rx="${(i?146:160)*k}" ry="${(i?106:120)*k}" fill="${L.c}"/>`).join('');
  else o+=coverPaint(null,'dkPz');
  o+=`<ellipse cx="${cx}" cy="${cy}" rx="${160*k}" ry="${120*k}" fill="none" stroke="${shade(assada?'#D99A4E':'#F3DDB0',.85)}" stroke-width="3"/>`;
  if(assada&&G.coverLayers[1])o+=`<g clip-path="url(#dkPz${mini?'m':''})" opacity=".35">${[0,1,2,3,4,5,6].map(i=>`<circle cx="${cx-120*k+i*40*k}" cy="${cy-60*k+((i*37)%120)*k}" r="${14*k}" fill="#E8A33D"/>`).join('')}</g>`;
  o+=`<g transform="translate(${cx-300*k} ${cy-215*k}) scale(${k})">${G.tops.map(t=>TOP[t[2]].d(t[0],t[1],t[3],t[4])).join('')}</g>`;
  return o}
function sorveteSvg(){const cone=G.copo==='copinho';let o=`<ellipse cx="300" cy="380" rx="120" ry="12" fill="#000" opacity=".08"/>`;
  o+=cone?`<path d="M220 300H380L360 376H240Z" fill="#FF85C0" ${K(4)}/><path d="M214 290H386V306H214Z" fill="#fff" ${K(3)}/>`:`<path d="M240 270L300 390L360 270Z" fill="#E8B26A" ${K(4)}/><path d="M252 290L338 290M262 312L330 312M272 334L320 334M258 270L306 370M342 270L294 370" stroke="#C98B4E" stroke-width="3"/>`;
  G.scoops.forEach((c,i)=>{const y=262-i*62;o+=`<path d="M${236} ${y+10}Q${230} ${y-50} 300 ${y-56}Q${370} ${y-50} ${364} ${y+10}Q${350} ${y+22} 340 ${y+12}Q${320} ${y+26} 300 ${y+14}Q${280} ${y+26} 260 ${y+12}Q${248} ${y+22} 236 ${y+10}Z" fill="${c}" ${K(4)}/><path d="M256 ${y-24}Q266 ${y-40} 284 ${y-44}" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".6" fill="none"/>`});
  return o}
function sucoSvg(){const c=G.sucoCor||'#FFA41B';return`<ellipse cx="300" cy="384" rx="110" ry="12" fill="#000" opacity=".08"/><path d="M200 90L224 372Q226 384 240 384H360Q374 384 376 372L400 90Z" fill="#E8F8FF" opacity=".7" ${K(5)}/><clipPath id="dkGl"><path d="M204 ${360-250*G.liquid}L224 372Q226 382 240 382H360Q374 382 376 372L396 ${360-250*G.liquid}Z"/></clipPath><g clip-path="url(#dkGl)"><rect x="190" y="80" width="220" height="320" fill="${c}"/><path d="M190 ${360-250*G.liquid+8}Q300 ${360-250*G.liquid+20} 410 ${360-250*G.liquid+8}" stroke="${shade(c,1.2)}" stroke-width="8" fill="none"/></g><path d="M220 120L236 340" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".6"/>`}
function biscoitosSvg(){let o=`<rect x="70" y="70" width="460" height="290" rx="20" fill="#B0B7C3" ${K(5)}/><rect x="86" y="86" width="428" height="258" rx="14" fill="#D9DEE6"/>`;
  G.cookies.forEach((ck,i)=>{const col=G.heat>=1?'#D9A066':'#F0D2A0',gl=G.glace[i];o+=cookieShape(ck.f,ck.x,ck.y,col,1)+(gl?cookieShape(ck.f,ck.x,ck.y-3,gl,.78,true):'')});return o}
function cookieShape(f,x,y,c,k=1,glace=false){const w=glace?3:4;
  if(f==='estrela')return star(x,y,44*k,22*k,c,w);if(f==='coracao')return heart(x,y,36*k,c,w);if(f==='lua')return`<path d="M${x+10*k} ${y-40*k}A40 40 0 1 0 ${x+30*k} ${y+28*k}A32 32 0 1 1 ${x+10*k} ${y-40*k}Z" fill="${c}" ${K(w)}/>`;
  if(f==='flor')return[0,72,144,216,288].map(a=>`<circle cx="${(x+22*k*Math.cos(a*Math.PI/180)).toFixed(1)}" cy="${(y+22*k*Math.sin(a*Math.PI/180)).toFixed(1)}" r="${18*k}" fill="${c}" ${K(w)}/>`).join('')+`<circle cx="${x}" cy="${y}" r="${18*k}" fill="${c}"/>`;
  return`<circle cx="${x}" cy="${y}" r="${38*k}" fill="${c}" ${K(w)}/>`}
/* sorvete: escolher a casquinha e empilhar as bolas */
function bolas(){G.copo=null;
  const draw=()=>{stage.innerHTML=svgWrap(sorveteSvg())};
  side.innerHTML=`<p class="dkq">Casquinha ou copinho?</p><div class="dkings"><button class="dking" data-copo="casquinha"><span>🍦</span><b>Casquinha</b></button><button class="dking" data-copo="copinho"><span>🥤</span><b>Copinho</b></button></div><p class="dkq">Bolas (até 4):</p><div class="dkings">${Object.entries(SAB3).map(([k,c])=>`<button class="dking sab" data-bola="${c}" style="--c:${c}"><span>${ING[k]?ING[k][1]:'🌿'}</span><b>${ING[k]?ING[k][0]:'Menta'}</b></button>`).join('')}</div><button class="mbtn ok" id="dkOk" hidden>Pronto ✓</button>`;
  G.scoops=[SAB3[G.sabor]];G.copo='casquinha';draw();say('Escolha a casquinha e os sabores das bolas!');
  side.onclick=e=>{const b=e.target.closest('button');if(!b)return;
    if(b.dataset.copo){G.copo=b.dataset.copo;pop(500);draw()}
    else if(b.dataset.bola){if(G.scoops.length>=4){speak('Já tem quatro bolas!');return}G.scoops.push(b.dataset.bola);plop();draw();speak(b.querySelector('b').textContent+'!')}
    else if(b.id==='dkOk'){next();return}
    $('#dkOk').hidden=false}}
/* suco: frutas no liquidificador */
function frutas(lista){G.frutas=[];
  const draw=(shake=0)=>{const fr=G.frutas.map((k,i)=>`<text x="${236+(i%3)*50}" y="${300-Math.floor(i/3)*46}" font-size="44" transform="rotate(${shake?((i*47)%40-20):0} ${256+(i%3)*50} ${284-Math.floor(i/3)*46})">${ING[k][1]}</text>`).join('');
    stage.innerHTML=svgWrap(`<rect x="200" y="320" width="200" height="70" rx="18" fill="#FF6F61" ${K(5)}/><circle cx="300" cy="356" r="16" fill="#fff" ${K(3)}/><path d="M220 80H380L368 320H232Z" fill="#E8F8FF" opacity=".8" ${K(5)}/>${G.blend?`<clipPath id="dkBl"><path d="M222 ${320-230*G.blend}H378L368 320H232Z"/></clipPath><g clip-path="url(#dkBl)"><rect x="200" y="60" width="200" height="270" fill="${G.sucoCor}"/></g>`:''}${G.blend<1?fr:''}<rect x="210" y="64" width="180" height="22" rx="10" fill="#9B5DE5" ${K(4)}/>`)};
  G.blend=0;draw();say('Escolha as frutas para o suco!');
  side.innerHTML=`<div class="dkings">${lista.map(k=>`<button class="dking" data-f="${k}"><span>${ING[k][1]}</span><b>${ING[k][0]}</b></button>`).join('')}</div><button class="mbtn ok" id="dkOk" hidden>Pronto ✓</button>`;
  side.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='dkOk'){G.sucoCor=mixCol(G.frutas.map(k=>ING[k][2]));next();return}
    if(G.frutas.length>=6){speak('O liquidificador está cheio!');return}G.frutas.push(b.dataset.f);plop();draw();speak(ING[b.dataset.f][0]+'!');if(G.frutas.length>=2)$('#dkOk').hidden=false}}
function bater(){let hold=false,raf=0;const tick=()=>{if(!hold)return;G.blend=Math.min(1,G.blend+.008);if(Math.random()<.12)whirr();drawB();if(G.blend>=1){hold=false;ding();say('Suco batidinho!');party();setTimeout(next,1000);return}raf=requestAnimationFrame(tick)};
  const drawB=()=>{stage.innerHTML=svgWrap(`<g class="${hold?'dkshake':''}"><rect x="200" y="320" width="200" height="70" rx="18" fill="#FF6F61" ${K(5)}/><circle cx="300" cy="356" r="16" fill="${hold?'#58CC02':'#fff'}" ${K(3)}/><path d="M220 80H380L368 320H232Z" fill="#E8F8FF" opacity=".8" ${K(5)}/><clipPath id="dkBl"><path d="M222 ${320-230*G.blend}H378L368 320H232Z"/></clipPath><g clip-path="url(#dkBl)"><rect x="200" y="60" width="200" height="270" fill="${G.sucoCor}"/></g>${G.blend<.6?G.frutas.map((k,i)=>`<text x="${236+(i%3)*50}" y="${300-Math.floor(i/3)*46}" font-size="${44*(1-G.blend)}" transform="rotate(${hold?rnd(360):0} ${256+(i%3)*50} ${284-Math.floor(i/3)*46})">${ING[k][1]}</text>`).join(''):''}<rect x="210" y="64" width="180" height="22" rx="10" fill="#9B5DE5" ${K(4)}/></g>`)};
  drawB();say('Segure o botão para bater!');side.innerHTML=`<button class="mbtn big" id="dkHold">🌀 Segure para bater</button>`;
  const on=e=>{e.preventDefault();if(G.blend>=1)return;hold=true;tick()},off=()=>{hold=false;cancelAnimationFrame(raf);drawB()};
  [stage,$('#dkHold')].forEach(el=>{el.onpointerdown=on;el.onpointerup=off;el.onpointerleave=off;el.onpointercancel=off})}
function copo(){G.liquid=0;const draw=()=>{stage.innerHTML=svgWrap(sucoSvg())};draw();say('Toque para servir no copo!');
  stage.onpointerdown=()=>{G.liquid=Math.min(1,G.liquid+.25);tone('sine',400+G.liquid*400,300,.2,.08);draw();if(G.liquid>=1){stage.onpointerdown=null;say('Copo cheio!');setTimeout(next,800)}}}
/* biscoitos: tocar na massa com o cortador */
function cortar(){G.cookies=[];
  const draw=()=>{stage.innerHTML=svgWrap(`<rect x="60" y="60" width="480" height="300" rx="40" fill="#F0D2A0" ${K(5)}/>`+G.cookies.map(c=>cookieShape(c.f,c.x,c.y,'#E6BE84',1)).join(''))};draw();
  side.innerHTML=`<p class="dkq">Escolha o cortador:</p><div class="dkings">${[['estrela','⭐'],['coracao','💖'],['lua','🌙'],['flor','🌸'],['bola','⚪']].map(([f,e])=>`<button class="dking${G.cutter===f?' on':''}" data-cut="${f}"><span>${e}</span></button>`).join('')}</div><button class="mbtn ok" id="dkOk" hidden>Pronto ✓</button>`;
  say('Toque na massa para cortar os biscoitos!');
  side.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='dkOk'){next();return}G.cutter=b.dataset.cut;$$('#dkSide [data-cut]').forEach(x=>x.classList.toggle('on',x===b));pop(560)};
  stage.onpointerdown=e=>{const [x,y]=svgPt(e);if(x<110||x>490||y<100||y>320)return;if(G.cookies.some(c=>Math.hypot(c.x-x,c.y-y)<70))return;
    G.cookies.push({f:G.cutter,x:x|0,y:y|0});plop();draw();if(G.cookies.length>=2)$('#dkOk').hidden=false;if(G.cookies.length>=8){stage.onpointerdown=null;say('Que monte de biscoitos!');setTimeout(next,800)}}}
function glace(){const draw=()=>{stage.innerHTML=svgWrap(biscoitosSvg())};draw();say('Toque nos biscoitos para passar o glacê colorido!');
  side.innerHTML=`<p class="dkq">Cor do glacê:</p><div class="dkcols">${COBERT.map(c=>`<button class="sw${c===G.icing?' on':''}" data-c="${c}" style="background:${c}"></button>`).join('')}</div><button class="mbtn ok" id="dkOk">Pronto ✓</button>`;
  side.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='dkOk'){next();return}G.icing=b.dataset.c;$$('#dkSide .sw').forEach(x=>x.classList.toggle('on',x===b));pop(600)};
  stage.onpointerdown=e=>{const [x,y]=svgPt(e);const i=G.cookies.findIndex(c=>Math.hypot(c.x-x,c.y-y)<46);if(i<0)return;G.glace[i]=G.icing;plop();draw()}}
/* decorar: escolher o enfeite e tocar onde quer colocar */
function produto(){return G.id==='bolo'?boloSvg():G.id==='cupcake'?cupcakeSvg(300,250,false,1.6):G.id==='pizza'?pizzaSvg(1,300,215):G.id==='sorvete'?sorveteSvg():G.id==='suco'?sucoSvg():biscoitosSvg()}
function decorar(lista){const draw=()=>{const tops=G.id==='pizza'?'':G.tops.map(t=>TOP[t[2]].d(t[0],t[1],t[3],t[4])).join('');stage.innerHTML=svgWrap(produto()+tops+(G.id==='bolo'&&G.tops.some(t=>t[2]==='vela')?'':''))};
  G.topSel=lista[0];draw();say(G.id==='pizza'?'Coloque os ingredientes na pizza!':'Hora de decorar! Toque para enfeitar.');
  side.innerHTML=`<div class="dkings">${lista.map(k=>`<button class="dking${k===G.topSel?' on':''}" data-t="${k}"><span>${TOP[k].e}</span><b>${TOP[k].n}</b></button>`).join('')}</div><div class="row"><button class="mbtn alt" id="dkUndo">↩️</button><button class="mbtn ok" id="dkOk">Pronto ✓</button></div>`;
  side.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='dkOk'){if(G.id==='pizza'){next();return}next();return}if(b.id==='dkUndo'){G.tops.pop();pop(300);draw();return}
    G.topSel=b.dataset.t;$$('#dkSide [data-t]').forEach(x=>x.classList.toggle('on',x===b));pop(560)};
  stage.onpointerdown=e=>{const [x,y]=svgPt(e);if(G.tops.length>=60){speak('Já está cheio de enfeites!');return}
    G.tops.push([x|0,y|0,G.topSel,Math.random(),G.sucoCor&&G.topSel==='rodela'?G.sucoCor:null]);plop();draw();if(G.topSel==='vela')tone('triangle',880,880,.2,.06)}}
/* final: servir, os amigos experimentam, foto para a galeria */
function fim(){stepsBar();stage.onpointerdown=stage.onpointermove=stage.onpointerup=null;side.onclick=null;const pet=['zuzu','lelo','pituca','bubu'][rnd(4)];const feitos=JSON.parse(localStorage.getItem('thur-doces')||'{}');feitos[G.id]=(feitos[G.id]||0)+1;try{localStorage.setItem('thur-doces',JSON.stringify(feitos))}catch(e){}
  const tops=G.id==='pizza'?'':G.tops.map(t=>TOP[t[2]].d(t[0],t[1],t[3],t[4])).join('');
  const prodSvg=produto()+tops;
  stage.innerHTML=`<div class="dkfim"><div class="dkprato">${svgWrap(`<ellipse cx="300" cy="370" rx="270" ry="26" fill="#fff" ${K(4)}/>`+prodSvg)}</div><img class="dkana2" src="img/thur/joinha.webp" alt=""><img class="dkpet" src="img/poses/${pet}-${pet==='bubu'?'feliz':'amor'}.webp" alt="" onerror="this.src='img/pets/${pet}.png'"></div>`;
  side.innerHTML=`<button class="mbtn ok" id="dkFoto">📸 Foto para a galeria</button><button class="mbtn" id="dkDe">🔁 Fazer outra coisa</button>`;
  party();say(['Hummm! Que delícia!','Ficou maravilhoso!','Nham nham! Que gostoso!'][rnd(3)]);setTimeout(()=>speak('Nham nham! Quero mais!',pet,true),1600);
  $('#dkFoto').onclick=()=>{const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="1200" height="800"><rect width="600" height="400" fill="#FFF3E0"/><circle cx="300" cy="200" r="220" fill="#FFE0EC"/>${prodSvg}</svg>`;const img=new Image();
    img.onload=()=>{const c=document.createElement('canvas');c.width=1200;c.height=800;const x=c.getContext('2d');x.drawImage(img,0,0);TH.complete(c.toDataURL('image/jpeg',.9),()=>menu(),'doce:'+G.id)};img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)};
  $('#dkDe').onclick=()=>{pop(500);menu()}}

TH.onShow.doces=()=>{menu();setTimeout(()=>speak('Oba! Vamos cozinhar juntos?','thur'),400)};
window.DOCES={ACTS:Object.keys(R).map(k=>'doce:'+k)};
}

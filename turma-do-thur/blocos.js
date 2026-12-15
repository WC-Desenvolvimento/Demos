/* Turma do Thur — Mundo de Blocos: construir com blocos em 3D (estilo Minecraft, feito para crianças)
   Arrastar o dedo gira o mundo; tocar coloca um bloco; no modo picareta, tocar tira o bloco. */
import * as T from './lib/three-mini.js';
const TH=window.TH,{$,$$,pop,speak,party,toast,rnd}=TH;
const PFX='thur',HEROI='thur',HEROI_IMG='img/thur.png';
const LS={get(k,d){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
function tone(type,f1,f2,dur,vol=.1,delay=0){if(!TH.cfg.som)return;const a=TH.actx();if(!a)return;try{const t=a.currentTime+delay,o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(Math.max(30,f2),t+dur);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g).connect(a.destination);o.start(t);o.stop(t+dur+.02)}catch(e){}}
const sPoe=()=>{tone('sine',420,180,.09,.14);tone('triangle',900,500,.05,.04)};
const sTira=()=>{tone('square',160,60,.12,.06);tone('sawtooth',90,40,.1,.04,.03)};

/* ---------- texturas de pixel (16x16), desenhadas aqui mesmo ---------- */
let seed=1;const rnd1=()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646};
function tex(fn){const c=document.createElement('canvas');c.width=c.height=16;const x=c.getContext('2d');seed=7;fn(x);const t=new T.CanvasTexture(c);t.magFilter=T.NearestFilter;t.minFilter=T.NearestFilter;t.colorSpace=T.SRGBColorSpace;return t}
const shade=(h,f)=>{let n=parseInt(h.slice(1),16),r=n>>16,g=n>>8&255,b=n&255;const c=v=>Math.max(0,Math.min(255,Math.round(v*f)));return`rgb(${c(r)},${c(g)},${c(b)})`};
const ruido=(cor,var_=.12)=>x=>{for(let i=0;i<16;i++)for(let j=0;j<16;j++){x.fillStyle=shade(cor,1-var_+rnd1()*var_*2);x.fillRect(i,j,1,1)}};
const borda=(x,cor)=>{x.strokeStyle=cor;x.lineWidth=1;x.strokeRect(.5,.5,15,15)};
const BLOCOS={
  grama:{n:'Grama',top:ruido('#5DBB4C'),side:x=>{ruido('#8B5A2B')(x);for(let i=0;i<16;i++){const h=3+(rnd1()*3|0);for(let j=0;j<h;j++){x.fillStyle=shade('#5DBB4C',.9+rnd1()*.2);x.fillRect(i,j,1,1)}}},bot:ruido('#8B5A2B')},
  terra:{n:'Terra',all:ruido('#8B5A2B',.15)},
  pedra:{n:'Pedra',all:x=>{ruido('#9AA0A6',.1)(x);x.fillStyle='#7d838a';for(let k=0;k<6;k++)x.fillRect(rnd1()*14|0,rnd1()*14|0,3,1)}},
  areia:{n:'Areia',all:ruido('#F1DC9B',.06)},
  madeira:{n:'Tábua',all:x=>{ruido('#C8904E',.06)(x);x.fillStyle='#9C6A33';[3,7,11,15].forEach(y=>x.fillRect(0,y,16,1));[[5,0],[12,4],[3,8],[10,12]].forEach(([a,b])=>x.fillRect(a,b,1,3))}},
  tronco:{n:'Tronco',top:x=>{ruido('#C8904E',.05)(x);x.strokeStyle='#9C6A33';[2,4.5,7].forEach(r=>{x.beginPath();x.arc(8,8,r,0,7);x.stroke()})},side:x=>{ruido('#6E4B2A',.12)(x);x.fillStyle='#4F341C';for(let k=0;k<5;k++)x.fillRect(rnd1()*15|0,0,1,16)},bot:null},
  folhas:{n:'Folhas',all:x=>{for(let i=0;i<16;i++)for(let j=0;j<16;j++){if(rnd1()<.12)continue;x.fillStyle=shade('#3FA34D',.75+rnd1()*.45);x.fillRect(i,j,1,1)}},alpha:true},
  agua:{n:'Água',all:x=>{ruido('#3E9BE0',.08)(x);x.fillStyle='rgba(255,255,255,.35)';[[2,3],[9,7],[5,12]].forEach(([a,b])=>x.fillRect(a,b,4,1))},transp:.72},
  vidro:{n:'Vidro',all:x=>{x.fillStyle='rgba(220,245,255,.25)';x.fillRect(0,0,16,16);borda(x,'#BFE9FF');x.fillStyle='rgba(255,255,255,.8)';x.fillRect(3,3,1,3);x.fillRect(4,3,2,1)},transp:.9},
  tijolo:{n:'Tijolo',all:x=>{x.fillStyle='#C9C2B8';x.fillRect(0,0,16,16);for(let r=0;r<4;r++)for(let c=0;c<2;c++){const off=r%2?4:0;x.fillStyle=shade('#B5482F',.85+rnd1()*.3);x.fillRect((c*8+off)%16,r*4,7,3);if(off&&c===1){x.fillRect(0,r*4,3,3)}}}},
  neve:{n:'Neve',all:ruido('#F4FAFF',.04)},
  ouro:{n:'Ouro',all:x=>{ruido('#FFD23F',.08)(x);x.fillStyle='#FFF3A0';x.fillRect(2,2,4,1);x.fillRect(2,3,1,3);borda(x,'#E0A800')}},
  diamante:{n:'Diamante',all:x=>{ruido('#7FE7F2',.1)(x);x.fillStyle='#fff';[[3,3],[10,5],[6,11],[12,12]].forEach(([a,b])=>{x.fillRect(a,b,2,1);x.fillRect(a,b,1,2)});borda(x,'#38B6C9')}},
  doce:{n:'Doce',top:x=>{ruido('#FF9EC4',.06)(x);['#FFD60A','#4FB3F0','#fff','#9B5DE5','#4CC764'].forEach(c=>{for(let k=0;k<3;k++){x.fillStyle=c;x.fillRect(rnd1()*15|0,rnd1()*15|0,2,1)}})},side:x=>{ruido('#D9A066',.08)(x);x.fillStyle='#FF9EC4';x.fillRect(0,0,16,4);for(let i=0;i<16;i+=3)x.fillRect(i,4,2,2+(rnd1()*3|0))},bot:ruido('#D9A066',.08)},
  arco:{n:'Arco-íris',all:x=>{['#FF4D4D','#FF9F1C','#FFD60A','#4CC764','#4FB3F0','#9B5DE5','#FF85C0','#FF4D4D'].forEach((c,i)=>{x.fillStyle=c;x.fillRect(0,i*2,16,2)})}},
  abobora:{n:'Abóbora',top:x=>{ruido('#F28C28',.06)(x);x.fillStyle='#3FA34D';x.fillRect(7,6,2,4)},side:x=>{ruido('#F28C28',.06)(x);x.fillStyle='#C96A12';[3,8,12].forEach(i=>x.fillRect(i,0,1,16))},bot:ruido('#F28C28',.06)},
  la_rosa:{n:'Lã rosa',all:ruido('#FF85C0',.07)},la_roxa:{n:'Lã roxa',all:ruido('#9B5DE5',.07)},la_azul:{n:'Lã azul',all:ruido('#4FB3F0',.07)},la_amarela:{n:'Lã amarela',all:ruido('#FFD60A',.07)},
  la_vermelha:{n:'Lã vermelha',all:ruido('#E8344E',.07)},la_verde:{n:'Lã verde',all:ruido('#4CC764',.07)},la_laranja:{n:'Lã laranja',all:ruido('#FF9F1C',.07)},la_branca:{n:'Lã branca',all:ruido('#FFFFFF',.05)},la_preta:{n:'Lã preta',all:ruido('#3A3A44',.08)}};
const TIPOS=Object.keys(BLOCOS);
const MAT={};let agua={offset:{y:0}};
function materiais(){for(const k of TIPOS){const b=BLOCOS[k];const mk=fn=>{const t=tex(fn);const o={map:t};if(b.alpha){o.transparent=false;o.alphaTest=.5}if(b.transp){o.transparent=true;o.opacity=b.transp}return new T.MeshLambertMaterial(o)};
  if(b.all){const m=mk(b.all);if(k==='agua'){m.map.wrapS=m.map.wrapT=1000;agua=m.map}MAT[k]=[m,m,m,m,m,m]}else{const top=mk(b.top),side=mk(b.side),bot=b.bot?mk(b.bot):top;MAT[k]=[side,side,top,bot,side,side]}}}
const ICON={};function icone(k){if(ICON[k])return ICON[k];const b=BLOCOS[k];const c=document.createElement('canvas');c.width=c.height=48;const x=c.getContext('2d');x.imageSmoothingEnabled=false;
  const face=fn=>{const t=document.createElement('canvas');t.width=t.height=16;seed=7;fn(t.getContext('2d'));return t};const top=face(b.top||b.all),side=face(b.side||b.all);
  /* cubinho isométrico */
  x.save();x.setTransform(1,.5,-1,.5,24,4);x.drawImage(top,0,0,16,16,0,0,20,20);x.restore();
  x.save();x.setTransform(1,.5,0,1,4,14);x.drawImage(side,0,0,16,16,0,0,20,22);x.fillStyle='rgba(0,0,0,.12)';x.fillRect(0,0,20,22);x.restore();
  x.save();x.setTransform(1,-.5,0,1,24,24);x.drawImage(side,0,0,16,16,0,0,20,22);x.fillStyle='rgba(0,0,0,.28)';x.fillRect(0,0,20,22);x.restore();
  return ICON[k]=c.toDataURL()}

/* ---------- construções prontas (carimbos) ---------- */
const PRONTOS={
  arvore:{n:'Árvore',e:'🌳',f:()=>{const o=[];for(let y=0;y<4;y++)o.push([0,y,0,'tronco']);for(let x=-2;x<=2;x++)for(let z=-2;z<=2;z++)for(let y=3;y<=4;y++)if(Math.abs(x)+Math.abs(z)<4&&!(x===0&&z===0&&y===3))o.push([x,y,z,'folhas']);for(let x=-1;x<=1;x++)for(let z=-1;z<=1;z++)o.push([x,5,z,'folhas']);return o}},
  casinha:{n:'Casinha',e:'🏠',f:()=>{const o=[];for(let x=-2;x<=2;x++)for(let z=-2;z<=2;z++){for(let y=0;y<3;y++){const borda=Math.abs(x)===2||Math.abs(z)===2;if(!borda)continue;if(z===2&&x===0&&y<2)continue;if(y===1&&Math.abs(x)===2&&z===0){o.push([x,y,z,'vidro']);continue}o.push([x,y,z,'madeira'])}}
    for(let k=0;k<3;k++)for(let x=-3+k;x<=3-k;x++)for(let z=-3+k;z<=3-k;z++)if(Math.abs(x)===3-k||Math.abs(z)===3-k||k===2)o.push([x,3+k,z,'tijolo']);return o}},
  castelo:{n:'Castelo',e:'🏰',f:()=>{const o=[];for(let x=-3;x<=3;x++)for(let z=-3;z<=3;z++){const b=Math.abs(x)===3||Math.abs(z)===3;if(!b)continue;for(let y=0;y<4;y++){if(z===3&&Math.abs(x)<=1&&y<3)continue;o.push([x,y,z,'pedra'])}if((x+z)%2===0)o.push([x,4,z,'pedra'])}
    [[-3,-3],[3,-3],[-3,3],[3,3]].forEach(([x,z])=>{for(let y=4;y<7;y++)o.push([x,y,z,'pedra']);o.push([x,7,z,'la_rosa'])});return o}},
  ponte:{n:'Ponte',e:'🌉',f:()=>{const o=[];for(let x=-3;x<=3;x++){const h=x===-3||x===3?0:x===-2||x===2?1:2;for(let z=-1;z<=1;z++)o.push([x,h,z,'madeira']);o.push([x,h+1,-1,'tronco']);o.push([x,h+1,1,'tronco'])}return o}},
  boneco:{n:'Boneco de neve',e:'⛄',f:()=>[[0,0,0,'neve'],[0,1,0,'neve'],[0,2,0,'neve'],[0,3,0,'abobora'],[-1,1,0,'tronco'],[1,1,0,'tronco']]},
  piscina:{n:'Piscina',e:'🏊',f:()=>{const o=[];for(let x=-2;x<=2;x++)for(let z=-2;z<=2;z++){const b=Math.abs(x)===2||Math.abs(z)===2;o.push([x,0,z,b?'areia':'agua'])}return o.map(([x,y,z,t])=>[x,y-1,z,t])}},
  arcoiris:{n:'Arco-íris',e:'🌈',f:()=>{const o=[];const cores=['la_vermelha','la_laranja','la_amarela','la_verde','la_azul','la_roxa'];for(let a=0;a<=12;a++){const ang=Math.PI*a/12;cores.forEach((c,i)=>{const r=7-i*.9;o.push([Math.round(Math.cos(ang)*r),Math.round(Math.sin(ang)*r),0,c])})}return o}}};

/* ---------- tela ---------- */
const sec=document.createElement('section');sec.id='blocos';sec.className='view';sec.setAttribute('aria-label','Mundo de Blocos');
sec.innerHTML=`<div class="bar"><button class="ico" id="bkBack" aria-label="Voltar"><svg><use href="#i-back"/></svg></button><h2>Mundo de Blocos</h2><span class="sp"></span>
<button class="ico" id="bkNoite" aria-label="Dia ou noite">🌙</button><button class="ico" id="bkLimpa" aria-label="Começar um mundo novo">🗑️</button><button class="ico go txt pronto" id="bkFoto" aria-label="Foto para a galeria"><svg><use href="#i-frame"/></svg>Foto</button></div>
<div class="bkwrap" id="bkWrap"><div class="bkcv" id="bkCv"></div>
<div class="bkzoom"><button id="bkZi" aria-label="Chegar mais perto">➕</button><button id="bkZo" aria-label="Afastar">➖</button><button id="bkGir" aria-label="Girar">🔄</button></div>
<div class="bkmodo" id="bkModo"><button data-m="por" class="on" aria-label="Colocar blocos">🧱<b>Colocar</b></button><button data-m="tirar" aria-label="Tirar blocos">⛏️<b>Tirar</b></button></div>
<div class="bkdica" id="bkDica">Arraste para girar · toque para colocar</div></div>
<div class="bkbar"><div class="bkcats" id="bkCats"><button data-c="blocos" class="on">🧱 Blocos</button><button data-c="prontos">🏠 Prontos</button><button data-c="amigos">🧸 Amigos</button></div><div class="bkitens" id="bkItens"></div></div>`;
document.body.insertBefore(sec,document.getElementById('veil'));

/* ---------- mundo ---------- */
const N=24,ALT=16;
let mundo=new Map(),amigos=[],tipo='grama',modo='por',cat='blocos',pronto=null,amigo=null,noite=false;
const key=(x,y,z)=>x+','+y+','+z;
function inicial(){mundo=new Map();amigos=[];for(let x=0;x<N;x++)for(let z=0;z<N;z++){mundo.set(key(x,0,z),'grama')}
  for(let x=14;x<19;x++)for(let z=4;z<8;z++)mundo.set(key(x,0,z),'agua');
  PRONTOS.arvore.f().forEach(([a,b,c,t])=>mundo.set(key(6+a,1+b,6+c),t));
  [[10,1,15,'la_rosa'],[11,1,15,'la_amarela'],[12,1,15,'la_azul']].forEach(([x,y,z,t])=>mundo.set(key(x,y,z),t));
  amigos=[[11,1,12,HEROI],[13,1,12,'zuzu']]}
function salvar(){const b=[];mundo.forEach((t,k)=>{const [x,y,z]=k.split(',').map(Number);b.push(x,y,z,TIPOS.indexOf(t))});LS.set(PFX+'-blocos',{v:1,b,a:amigos,n:noite})}
function carregar(){const d=LS.get(PFX+'-blocos',null);if(!d||!d.b){inicial();return}mundo=new Map();for(let i=0;i<d.b.length;i+=4)mundo.set(key(d.b[i],d.b[i+1],d.b[i+2]),TIPOS[d.b[i+3]]||'terra');amigos=d.a||[];noite=!!d.n}

/* ---------- three.js ---------- */
let renderer,scene,camera,meshes={},sprites=[],base,ray=new T.Raycaster(),hover,iniciado=false;
const cam={th:.8,ph:.95,r:21,alvo:new T.Vector3(N/2,0,N/2)};
let sol,amb,hemi;
function iniciar(){if(iniciado)return;iniciado=true;materiais();
  const dpr=Math.min(devicePixelRatio||1,1.5);renderer=new T.WebGLRenderer({antialias:dpr<1.4,preserveDrawingBuffer:true,powerPreference:'high-performance'});renderer.setPixelRatio(dpr);$('#bkCv').appendChild(renderer.domElement);
  scene=new T.Scene();camera=new T.PerspectiveCamera(50,1,.1,400);
  hemi=new T.HemisphereLight(0xEAF6FF,0x7A9A6A,1.0);scene.add(hemi);sol=new T.DirectionalLight(0xffffff,1.6);sol.position.set(20,40,10);scene.add(sol);amb=new T.AmbientLight(0xffffff,.35);scene.add(amb);
  base=new T.Mesh(new T.PlaneGeometry(400,400),new T.MeshLambertMaterial({color:0x6CC75C}));base.rotation.x=-Math.PI/2;base.position.set(N/2,-.5,N/2);scene.add(base);
  const geo=new T.BoxGeometry(1,1,1);for(const k of TIPOS){const m=new T.InstancedMesh(geo,MAT[k],N*N*ALT>4000?4000:N*N*ALT);m.count=0;m.userData.t=k;m.userData.pos=[];if(BLOCOS[k].transp)m.renderOrder=2;scene.add(m);meshes[k]=m}
  hover=new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(1.02,1.02,1.02)),new T.LineBasicMaterial({color:0xffffff}));hover.visible=false;scene.add(hover);
  ceu();resize();window.addEventListener('resize',()=>{if(sec.classList.contains('on'))resize()});
  ligarToques()}
function ceu(){scene.background=new T.Color(noite?0x1E2A5A:0x8FD3F5);scene.fog=new T.Fog(noite?0x1E2A5A:0x8FD3F5,60,140);sol.intensity=noite?.25:1.6;hemi.intensity=noite?.35:.9;amb.intensity=noite?.25:.35;base.material.color.set(noite?0x2E5A3A:0x6CC75C);$('#bkNoite').textContent=noite?'☀️':'🌙'}
function resize(){const r=$('#bkWrap').getBoundingClientRect();renderer.setSize(r.width,r.height);camera.aspect=r.width/Math.max(1,r.height);camera.updateProjectionMatrix();desenhar()}
const tmp=new T.Object3D();
const opaco=t=>t&&!BLOCOS[t].transp&&!BLOCOS[t].alpha;
function escondido(x,y,z){if(y===0)return opaco(mundo.get(key(x,1,z)))&&x>0&&z>0&&x<N-1&&z<N-1&&opaco(mundo.get(key(x-1,0,z)))&&opaco(mundo.get(key(x+1,0,z)))&&opaco(mundo.get(key(x,0,z-1)))&&opaco(mundo.get(key(x,0,z+1)));
  return [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].every(([a,b,c])=>opaco(mundo.get(key(x+a,y+b,z+c))))}
function reconstruir(){for(const k of TIPOS){meshes[k].count=0;meshes[k].userData.pos=[]}
  mundo.forEach((t,kk)=>{const m=meshes[t];if(!m||m.count>=4000)return;const [x,y,z]=kk.split(',').map(Number);
    /* blocos escondidos por todos os lados não precisam ser desenhados */
    if(escondido(x,y,z))return;tmp.position.set(x,y,z);tmp.updateMatrix();m.setMatrixAt(m.count,tmp.matrix);m.userData.pos.push([x,y,z]);m.count++});
  /* a caixa de colisão de cada tipo precisa ser recalculada, senão o toque atravessa os blocos novos */
  for(const k of TIPOS){const m=meshes[k];m.instanceMatrix.needsUpdate=true;m.boundingSphere=null;m.boundingBox=null;if(m.count)m.computeBoundingSphere()}
  sprites.forEach(s=>scene.remove(s));sprites=amigos.map(([x,y,z,id],i)=>{const m=new T.SpriteMaterial({map:texAmigo(id),transparent:true});const s=new T.Sprite(m);const h=id===HEROI?2.4:1.3;s.userData={i,h,y0:y-.5+h/2};s.scale.set(h*.62,h,1);s.position.set(x,y-.5+h/2,z);scene.add(s);return s});
  desenhar()}
const TA={};function texAmigo(id){if(!TA[id]){const t=new T.TextureLoader().load(id===HEROI?HEROI_IMG:`img/pets/${id}.png`,tt=>{const img=tt.image;const s=sprites.filter(s=>amigos[s.userData.i]&&amigos[s.userData.i][3]===id);s.forEach(sp=>{const h=sp.userData.h;sp.scale.set(h*img.width/img.height,h,1)});desenhar()});t.colorSpace=T.SRGBColorSpace;TA[id]=t}return TA[id]}
function posCam(){const {th,ph,r,alvo}=cam;camera.position.set(alvo.x+r*Math.sin(ph)*Math.cos(th),alvo.y+r*Math.cos(ph),alvo.z+r*Math.sin(ph)*Math.sin(th));camera.lookAt(alvo)}
let pend=false;function desenhar(){if(pend||!renderer)return;pend=true;requestAnimationFrame(()=>{pend=false;posCam();renderer.render(scene,camera)})}
let animando=false,ultCam='';function anima(){if(!sec.classList.contains('on')){animando=false;return}animando=true;const t=performance.now()/1000;let mexe=false;
  sprites.forEach(s=>{const p=s.userData.pulo;let y=s.userData.y0;if(p&&t-p<.55){y+=Math.max(0,Math.sin((t-p)*6))*.8;mexe=true}if(s.position.y!==y){s.position.y=y;mexe=true}});
  agua.offset.y=(t*.15)%1;const c=cam.th.toFixed(3)+cam.ph.toFixed(3)+cam.r.toFixed(2);const tk=Math.floor(t*6);if(c!==ultCam||mexe||tk!==anima.tk){anima.tk=tk;ultCam=c;posCam();renderer.render(scene,camera)}requestAnimationFrame(anima)}

/* ---------- tocar e arrastar ---------- */
function ligarToques(){const el=renderer.domElement;const toques=new Map();let ini=null,moveu=false,pinch=0;
  el.style.touchAction='none';
  el.addEventListener('pointerdown',e=>{el.setPointerCapture(e.pointerId);toques.set(e.pointerId,[e.clientX,e.clientY]);if(toques.size===1){ini=[e.clientX,e.clientY,cam.th,cam.ph];moveu=false}else if(toques.size===2){const [a,b]=[...toques.values()];pinch=Math.hypot(a[0]-b[0],a[1]-b[1]);moveu=true}});
  el.addEventListener('pointermove',e=>{if(!toques.has(e.pointerId)){mira(e);return}toques.set(e.pointerId,[e.clientX,e.clientY]);
    if(toques.size===2){const [a,b]=[...toques.values()];const d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch){cam.r=Math.max(8,Math.min(70,cam.r*pinch/d));pinch=d}return}
    if(!ini)return;const dx=e.clientX-ini[0],dy=e.clientY-ini[1];if(Math.hypot(dx,dy)>8)moveu=true;if(moveu){cam.th=ini[2]+dx*.008;cam.ph=Math.max(.25,Math.min(1.45,ini[3]-dy*.006))}});
  const fim=e=>{if(!toques.has(e.pointerId))return;toques.delete(e.pointerId);if(toques.size===0){if(!moveu&&ini)tocar(e);ini=null;pinch=0}};
  el.addEventListener('pointerup',fim);el.addEventListener('pointercancel',e=>{toques.delete(e.pointerId);ini=null});
  el.addEventListener('wheel',e=>{e.preventDefault();cam.r=Math.max(8,Math.min(70,cam.r*(e.deltaY>0?1.1:.9)))},{passive:false})}
function raio(e){const r=renderer.domElement.getBoundingClientRect();const v=new T.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(v,camera);return ray}
function acerto(e){raio(e);const hs=ray.intersectObjects([...sprites,...Object.values(meshes).filter(m=>m.count),base],false);return hs[0]||null}
function mira(e){if(!renderer||e.pointerType!=='mouse')return;const h=acerto(e);if(h&&h.object.isInstancedMesh){const p=h.object.userData.pos[h.instanceId];hover.position.set(p[0],p[1],p[2]);hover.visible=true}else hover.visible=false}
function tocar(e){const h=acerto(e);if(!h)return;
  if(h.object.isSprite){const s=h.object,i=s.userData.i;if(modo==='tirar'){amigos.splice(i,1);sTira();salvar();reconstruir();return}s.userData.pulo=performance.now()/1000;const id=amigos[i][3];speak(id===HEROI?['Que construção linda!','Eu adoro blocos!','Olha o que eu fiz!'][rnd(3)]:['Oba!','Que legal!','Uhuu!'][rnd(3)],id);return}
  let p,n;if(h.object===base){p=[Math.round(h.point.x),-1,Math.round(h.point.z)];n=[0,1,0]}else{p=h.object.userData.pos[h.instanceId];n=[Math.round(h.face.normal.x),Math.round(h.face.normal.y),Math.round(h.face.normal.z)]}
  if(modo==='tirar'){if(h.object===base)return;mundo.delete(key(...p));sTira();poeira(p);salvar();reconstruir();return}
  const q=[p[0]+n[0],p[1]+n[1],p[2]+n[2]];if(q[1]<0||q[1]>=ALT+8||Math.abs(q[0]-N/2)>40||Math.abs(q[2]-N/2)>40)return;
  if(cat==='amigos'&&amigo){const ja=amigos.findIndex(a=>a[3]===amigo);if(ja>=0)amigos.splice(ja,1);amigos.push([q[0],q[1],q[2],amigo]);sPoe();salvar();reconstruir();speak(amigo===HEROI?'Cheguei!':'Oi!',amigo);return}
  if(cat==='prontos'&&pronto){const L=PRONTOS[pronto].f();L.forEach(([a,b,c,t])=>{const y=q[1]+b;if(y>=0)mundo.set(key(q[0]+a,y,q[2]+c),t)});[0,1,2].forEach(k=>tone('triangle',660+k*220,900+k*220,.15,.06,k*.08));party();salvar();reconstruir();speak(['Uau!','Que demais!','Ficou incrível!'][rnd(3)],HEROI);conta();return}
  if(mundo.size>=6000){toast('Seu mundo está cheio! Tire alguns blocos.');return}
  if(amigos.some(a=>a[0]===q[0]&&a[1]===q[1]&&a[2]===q[2]))return;
  mundo.set(key(...q),tipo);sPoe();salvar();reconstruir();conta()}
function poeira(p){/* um saltinho da câmera dá a sensação de quebrar */tone('triangle',300,120,.08,.05)}
let colocados=0;function conta(){colocados++;if(colocados===30||colocados===100){speak(colocados===30?'Você já colocou trinta blocos! Muito bem!':'Cem blocos! Você é um grande construtor!',HEROI);if(colocados===30)TH.complete(null,null,'blocos:30');else TH.complete(null,null,'blocos:100')}}

/* ---------- barra de baixo ---------- */
const PETS=[[HEROI,HEROI==='ana'?'Ana':'Thur'],['zuzu','Zuzu'],['lelo','Lelo'],['pituca','Pituca'],['bubu','Bubu']];
function itens(){const el=$('#bkItens');
  if(cat==='blocos')el.innerHTML=TIPOS.map(k=>`<button class="bkit${k===tipo?' on':''}" data-t="${k}"><img src="${icone(k)}" alt=""><b>${BLOCOS[k].n}</b></button>`).join('');
  else if(cat==='prontos')el.innerHTML=Object.entries(PRONTOS).map(([k,p])=>`<button class="bkit${k===pronto?' on':''}" data-p="${k}"><span>${p.e}</span><b>${p.n}</b></button>`).join('');
  else el.innerHTML=PETS.map(([k,n])=>`<button class="bkit${k===amigo?' on':''}" data-a="${k}"><img src="${k===HEROI?HEROI_IMG:'img/pets/'+k+'.png'}" alt="" style="object-fit:contain"><b>${n}</b></button>`).join('');
  $('#bkDica').textContent=modo==='tirar'?'Toque num bloco para tirar':cat==='prontos'?(pronto?'Toque no chão para colocar '+PRONTOS[pronto].n.toLowerCase():'Escolha uma construção pronta'):cat==='amigos'?(amigo?'Toque num bloco para colocar o amigo':'Escolha um amigo'):'Arraste para girar · toque para colocar'}
$('#bkCats').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;cat=b.dataset.c;$$('#bkCats button').forEach(x=>x.classList.toggle('on',x===b));setModo('por');pop(500);itens()};
$('#bkItens').onclick=e=>{const b=e.target.closest('button');if(!b)return;pop(560);setModo('por');if(b.dataset.t)tipo=b.dataset.t;else if(b.dataset.p)pronto=b.dataset.p;else if(b.dataset.a)amigo=b.dataset.a;itens()};
function setModo(m){modo=m;$$('#bkModo button').forEach(x=>x.classList.toggle('on',x.dataset.m===m));sec.classList.toggle('tirando',m==='tirar')}
$('#bkModo').onclick=e=>{const b=e.target.closest('[data-m]');if(!b)return;setModo(b.dataset.m);pop(480);itens()};
$('#bkZi').onclick=()=>{cam.r=Math.max(8,cam.r*.8)};$('#bkZo').onclick=()=>{cam.r=Math.min(70,cam.r*1.25)};$('#bkGir').onclick=()=>{const a=cam.th,t0=performance.now();const f=n=>{const p=Math.min(1,(n-t0)/400);cam.th=a+p*Math.PI/2;if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
$('#bkNoite').onclick=()=>{noite=!noite;ceu();salvar();pop(noite?300:700)};
$('#bkLimpa').onclick=()=>TH.ask('Começar um mundo novo? O que você construiu vai sumir.',()=>{inicial();salvar();reconstruir();pop(300)});
$('#bkFoto').onclick=()=>{posCam();renderer.render(scene,camera);try{const c=document.createElement('canvas');const s=renderer.domElement;const w=Math.min(1600,s.width),h=Math.round(s.height*w/s.width);c.width=w;c.height=h;c.getContext('2d').drawImage(s,0,0,w,h);TH.complete(c.toDataURL('image/jpeg',.9),null,'blocos:foto')}catch(e){toast('Não deu para tirar a foto.')}};
$('#bkBack').onclick=()=>{pop(440);TH.show(window.BLOCOS_VOLTA||'casinha')};

TH.onShow.blocos=()=>{try{iniciar()}catch(e){toast('Este aparelho não consegue mostrar o Mundo de Blocos.');console.error(e);return}carregar();ceu();itens();setTimeout(()=>{resize();reconstruir();if(!animando)anima()},60);
  setTimeout(()=>speak('Bem-vindo ao mundo de blocos! Escolha um bloco e toque para construir!',HEROI),500)};
window.BLOCOS_ACTS=['blocos:30','blocos:100','blocos:foto'];

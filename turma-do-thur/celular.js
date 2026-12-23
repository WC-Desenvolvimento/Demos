/* Versão celular: abre deitado e organiza os ícones da entrada em páginas */
'use strict';
(()=>{
const T=document.getElementById('tiles'),mq=matchMedia('(orientation:landscape) and (max-height:500px)');
const cel=matchMedia('(pointer:coarse)').matches&&Math.min(screen.width,screen.height)<=600;
const so=screen.orientation,travar=()=>so&&so.lock?so.lock('landscape').catch(()=>{}):Promise.resolve();
/* Android: tela cheia e deitado. O iPhone não deixa o site girar sozinho, então aparece o aviso para virar */
const deitar=async()=>{const d=document.documentElement;
  if(!document.fullscreenElement&&d.requestFullscreen)try{await d.requestFullscreen({navigationUI:'hide'})}catch(e){}
  await travar()};
const podeGirar=!!(document.documentElement.requestFullscreen&&so&&so.lock);
const v=document.createElement('div');v.id='virar';
v.innerHTML=`<div class="vcel"><img src="img/logo.jpg" alt=""></div><h2>Vire o celular de lado!</h2>${podeGirar?'<button class="vgo">Brincar</button>':'<p>Se a tela não virar, desligue o bloqueio de rotação do celular.</p>'}<button class="vnao">Continuar em pé</button>`;
document.body.appendChild(v);
if(podeGirar)v.querySelector('.vgo').onclick=deitar;
v.querySelector('.vnao').onclick=()=>document.body.classList.add('empe');
if(cel){travar();document.addEventListener('click',e=>{if(!document.body.classList.contains('empe')&&!document.fullscreenElement&&podeGirar&&e.target.closest('[data-tile]'))deitar()})}

/* entrada em páginas */
let grupos=null,ult='';
const seta=(c,i,t)=>{const b=document.createElement('button');b.className='tseta '+c;b.setAttribute('aria-label',t);b.innerHTML=`<svg><use href="#${i}"/></svg>`;b.onclick=()=>T.scrollBy({left:(c==='d'?1:-1)*T.clientWidth,behavior:'smooth'});T.parentElement.appendChild(b);return b};
const E=seta('e','i-back','Ícones anteriores'),D=seta('d','i-next','Mais ícones');
const setas=()=>{E.disabled=T.scrollLeft<8;D.disabled=T.scrollLeft>T.scrollWidth-T.clientWidth-8};
T.addEventListener('scroll',setas,{passive:true});
function montar(){
  if(!grupos||!T.contains(grupos[0].b[0]))grupos=[...T.querySelectorAll('.tgrid')].map(g=>({t:g.previousElementSibling.textContent,b:[...g.children]}));
  const cols=mq.matches?Math.max(4,Math.min(7,Math.floor((innerWidth-108)/98))):0;
  if(ult===String(cols)){setas();return}ult=String(cols);
  const h=t=>{const e=document.createElement('h3');e.className='tgrp';e.textContent=t;return e},g=b=>{const e=document.createElement('div');e.className='tgrid';e.append(...b);return e};
  const novo=[];
  for(const{t,b}of grupos){
    if(!cols){novo.push(h(t),g(b));continue}
    const n=Math.ceil(b.length/(cols*2)),k=Math.ceil(b.length/n);
    for(let i=0;i<n;i++){const l=b.slice(i*k,(i+1)*k),p=document.createElement('div'),uma=l.length<=5;p.className='tpage'+(uma?' uma':'');p.style.setProperty('--c',uma?l.length:Math.ceil(l.length/2));p.append(h(n>1?`${t} ${i+1}/${n}`:t),g(l));novo.push(p)}
  }
  T.replaceChildren(...novo);T.scrollLeft=0;setas();
}
const ja=()=>{ult='';grupos=null;montar()};
document.readyState==='complete'?ja():addEventListener('load',ja);
addEventListener('resize',montar);
new MutationObserver(setas).observe(document.getElementById('home'),{attributes:true,attributeFilter:['class']});
})();

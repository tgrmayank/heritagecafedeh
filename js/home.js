/* Home: menu showcase + photo slider */
/* home: swipeable showcase */
const hc=$('hcats'),hs=$('hscroll'),hprev=$('hprev'),hnext=$('hnext'),hthumb=$('hthumb');
hc.innerHTML=MENU.map((c,k)=>'<button type="button" class="hc" role="tab" aria-selected="false" tabindex="-1"><span class="m2">'+ci(k)+'</span>'+CM[k][1]+'</button>').join('');
let hk=-1;
function hUpdate(){
  const max=hs.scrollWidth-hs.clientWidth;
  hprev.disabled=hs.scrollLeft<4;hnext.disabled=max<=4||hs.scrollLeft>max-4;
  const w=hs.scrollWidth?Math.min(100,hs.clientWidth/hs.scrollWidth*100):100;
  hthumb.style.width=w+'%';hthumb.style.left=(hs.scrollWidth?hs.scrollLeft/hs.scrollWidth*100:0)+'%';
}
function hSelect(k){
  hk=k;const c=MENU[k];
  [...hc.children].forEach((b,j)=>{b.setAttribute('aria-selected',j===k);b.tabIndex=j===k?0:-1});
  hs.innerHTML=c.items.map((it,i)=>'<a class="hcard" draggable="false" href="menu.html#'+CM[k][0]+'/'+i+'" aria-label="'+it[0]+', rupees '+it[1]+'. See in menu">'+vm(isNV(k,it[0]))+'<div class="seal">'+DA(k,it[0])+'</div><h3>'+it[0]+'</h3><div class="price">₹'+it[1]+'</div><span class="go">See in menu '+ic('next')+'</span></a>').join('');
  hs.scrollLeft=0;
  $('hmAll').href='menu.html#'+CM[k][0];
  centerBtn(hc,hc.children[k]);
  hUpdate();
}
hc.addEventListener('click',e=>{const b=e.target.closest('.hc');if(b)hSelect([...hc.children].indexOf(b))});
hc.addEventListener('keydown',e=>{
  const n=MENU.length;let k=hk;
  if(e.key==='ArrowRight')k=(hk+1)%n;else if(e.key==='ArrowLeft')k=(hk-1+n)%n;else return;
  e.preventDefault();hSelect(k);hc.children[k].focus();
});
const step=()=>Math.max(240,hs.clientWidth*.8);
hprev.onclick=()=>hs.scrollBy({left:-step(),behavior:REDUCE?'auto':'smooth'});
hnext.onclick=()=>hs.scrollBy({left:step(),behavior:REDUCE?'auto':'smooth'});
hs.addEventListener('scroll',hUpdate,{passive:true});addEventListener('resize',hUpdate);
let dx=null,sl=0,moved=false;hs.addEventListener('dragstart',e=>e.preventDefault());hs.addEventListener('click',e=>{if(moved){e.preventDefault();moved=false}},true);
hs.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==0)return;dx=e.clientX;sl=hs.scrollLeft;moved=false;hs.classList.add('drag')});
addEventListener('pointermove',e=>{if(dx!==null){if(Math.abs(e.clientX-dx)>5)moved=true;hs.scrollLeft=sl-(e.clientX-dx)}});
addEventListener('pointerup',()=>{if(dx!==null){dx=null;hs.classList.remove('drag');setTimeout(()=>moved=false,0)}});
addEventListener('pointercancel',()=>{dx=null;hs.classList.remove('drag')});
hSelect(0);
(function(){
  const tr=document.getElementById('track'),sl=[...tr.children],dots=document.getElementById('dots'),box=document.getElementById('slider');
  let i=0,t=null,paused=false;
  sl.forEach((_,k)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Photo '+(k+1));b.onclick=()=>go(k,true);dots.appendChild(b)});
  function go(n,user){i=(n+sl.length)%sl.length;sl.forEach((e,k)=>e.classList.toggle('on',k===i));[...dots.children].forEach((d,k)=>d.setAttribute('aria-current',k===i));if(user)restart()}
  function restart(){clearInterval(t);if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;t=setInterval(()=>{if(!paused&&!document.hidden)go(i+1)},5000)}
  prev.onclick=()=>go(i-1,true);next.onclick=()=>go(i+1,true);
  box.addEventListener('mouseenter',()=>paused=true);box.addEventListener('mouseleave',()=>paused=false);
  box.addEventListener('focusin',()=>paused=true);box.addEventListener('focusout',()=>paused=false);
  box.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')go(i-1,true);if(e.key==='ArrowRight')go(i+1,true)});
  let x0=null;const vp=box.querySelector('.vp');
  vp.addEventListener('pointerdown',e=>{x0=e.clientX;paused=true});
  vp.addEventListener('pointerup',e=>{if(x0!==null){const d=e.clientX-x0;if(Math.abs(d)>40)go(i+(d<0?1:-1),true);x0=null}paused=false});
  vp.addEventListener('pointercancel',()=>{x0=null;paused=false});
  go(0);restart();
})();
if(typeof hUpdate==="function")hUpdate();

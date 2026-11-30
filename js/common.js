/* The Heritage Café - shared behaviour (all pages) */
const $=id=>document.getElementById(id);
const REDUCE=matchMedia('(prefers-reduced-motion:reduce)').matches;
function centerBtn(box,b){if(box.clientWidth===0)return;box.scrollTo({left:b.offsetLeft-(box.clientWidth-b.offsetWidth)/2,behavior:REDUCE?'auto':'smooth'})}
const _yr=$('yr');if(_yr)_yr.textContent=new Date().getFullYear();
const fab=document.getElementById('fab'),fbtn=document.getElementById('fbtn');
function fabSet(o){fab.classList.toggle('open',o);fbtn.setAttribute('aria-expanded',o)}
fbtn.onclick=()=>fabSet(!fab.classList.contains('open'));
document.getElementById('fscrim').onclick=()=>fabSet(false);
document.getElementById('fopts').addEventListener('click',()=>fabSet(false));
addEventListener('keydown',e=>{if(e.key==='Escape')fabSet(false)});
const hdr=document.getElementById('hdr'),links=document.getElementById('links'),burger=document.getElementById('burger');
burger.onclick=()=>{const o=links.classList.toggle('open');burger.setAttribute('aria-expanded',o)};
function onScroll(){hdr.classList.toggle('solid',scrollY>40||links.classList.contains('open')||document.body.dataset.page!=='home')}
addEventListener('scroll',onScroll,{passive:true});onScroll();

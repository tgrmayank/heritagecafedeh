/* Menu page: all categories are real HTML (crawlable); JS shows one at a time */
const rail=$('cats'),mbody=$('mbody'),mpanel=$('mpanel');
const secs=[...mbody.querySelectorAll('.mcat')];
let cur=-1;
function selectCat(k,user,dish){
  k=Math.max(0,Math.min(secs.length-1,k));
  [...rail.children].forEach((b,j)=>{b.setAttribute('aria-selected',j===k);b.tabIndex=j===k?0:-1});
  mpanel.setAttribute('aria-labelledby','t'+k);
  if(k!==cur){
    secs.forEach((s,j)=>s.classList.toggle('cur',j===k));
    const s=secs[k];s.style.animation='none';void s.offsetWidth;s.style.animation=REDUCE?'none':'';
  }
  cur=k;
  centerBtn(rail,rail.children[k]);
  mbody.querySelectorAll('.hl').forEach(e=>e.classList.remove('hl'));
  const row=dish!=null?secs[k].querySelector('[data-i="'+dish+'"]'):null;
  if(row){row.classList.add('hl');const top=row.getBoundingClientRect().top+scrollY-(72+rail.parentElement.offsetHeight+28);scrollTo({top:Math.max(0,top),behavior:'auto'})}
  if(user){
    try{history.replaceState(null,'','#'+CM[k][0])}catch(err){}
    const top=mpanel.getBoundingClientRect().top+scrollY-(72+rail.parentElement.offsetHeight+16);
    if(scrollY>top)scrollTo({top:Math.max(0,top),behavior:REDUCE?'auto':'smooth'});
  }
}
rail.addEventListener('click',e=>{const b=e.target.closest('.ct');if(b)selectCat([...rail.children].indexOf(b),true)});
rail.addEventListener('keydown',e=>{
  const n=secs.length;let k=cur;
  if(e.key==='ArrowRight')k=(cur+1)%n;else if(e.key==='ArrowLeft')k=(cur-1+n)%n;else if(e.key==='Home')k=0;else if(e.key==='End')k=n-1;else return;
  e.preventDefault();selectCat(k,true);rail.children[k].focus();
});
function fromHash(){
  const p=location.hash.slice(1).split('/');
  const k=CM.findIndex(c=>c[0]===p[0]);
  selectCat(k<0?(cur<0?0:cur):k,false,p[1]!==undefined&&k>=0?+p[1]:null);
}
addEventListener('hashchange',fromHash);fromHash();

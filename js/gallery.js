/* Gallery: lightbox over real <img> thumbnails */
const lb=$('lb'),lbi=$('lbi'),lbx=$('lbx');
document.querySelectorAll('.mosaic button').forEach(b=>{
  b.onclick=()=>{const im=b.querySelector('img');lbi.src=im.currentSrc||im.src;lbi.alt=im.alt;lb.showModal()};
});
lbx.onclick=()=>lb.close();
lb.addEventListener('click',e=>{if(e.target===lb)lb.close()});

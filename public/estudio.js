// The opening shot stays still until the visitor chooses another portrait.
const covers = all('#cover img');
let coverIndex = 0;
function selectCover(delta) {
  coverIndex = (coverIndex + covers.length + delta) % covers.length;
  covers.forEach((image,index)=>{
    image.classList.toggle('selected', index === coverIndex);
    image.setAttribute('aria-hidden',index !== coverIndex);
  });
  $('#frame').textContent = '0'+(coverIndex+1)+' / 0'+covers.length;
}
$('#back').onclick=()=>selectCover(-1);
$('#forward').onclick=()=>selectCover(1);
selectCover(0);
let touchOrigin;
$('#cover').addEventListener('touchstart', event=>{
  touchOrigin=event.touches[0].clientX;
},{passive:true});
$('#cover').addEventListener('touchend', event=>{
  const dx=event.changedTouches[0].clientX-touchOrigin;
  if(Math.abs(dx)>45) selectCover(dx>0?-1:1);
},{passive:true});

const themeSwitch = $('#theme');
function applyTheme(mode) {
  document.documentElement.dataset.mode=mode;
  themeSwitch.setAttribute('aria-label',mode==='day'?'Activar modo oscuro':'Activar modo claro');
  $('meta[name=theme-color]').content=mode==='day'?'#f4f1e9':'#100f0d';
}
try { applyTheme(localStorage.getItem('brothers-mode')==='day'?'day':'night'); }
catch {applyTheme('night');}
themeSwitch.onclick=()=>{
  const mode=document.documentElement.dataset.mode==='day'?'night':'day';
  applyTheme(mode);
  try {localStorage.setItem('brothers-mode',mode);} catch {}
};
$('#links').addEventListener('focusout',e=>{
  if(!$('#links').contains(e.relatedTarget) && e.relatedTarget!==menu) setMenu(false);
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && $('#links').contains(document.activeElement)) menu.focus();
});
all('.tabs').forEach(group=>group.addEventListener('keydown',e=>{
  if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
  e.preventDefault();
  const items=[...group.children], i=items.indexOf(e.target);
  const target=e.key==='Home'?0:e.key==='End'?items.length-1:(i+(e.key==='ArrowRight'?1:-1)+items.length)%items.length;
  items[target].focus();
  items[target].click();
}));
const motionAllowed=matchMedia('(prefers-reduced-motion:no-preference)');
if ('IntersectionObserver' in window && motionAllowed.matches) {
  const appear=new IntersectionObserver(items=>{
    for(const entry of items) if(entry.isIntersecting){
      entry.target.classList.add('arrived');
      appear.unobserve(entry.target);
    }
  },{rootMargin:'0px 0px -3% 0px'});
  all('.block h2,.collage,.booking,.team a,.location,.facts b').forEach((el,i)=>{
    el.classList.add('entrance');
    if(el.closest('.team,.facts')) el.style.setProperty('--delay',(i%4)*50+'ms');
    appear.observe(el);
  });
}
function toggleDock(){
  document.body.classList.toggle('past-hero',scrollY > $('.intro').offsetHeight*.76);
  const teamBox = $('#equipo').getBoundingClientRect();
  document.body.classList.toggle('viewing-team',teamBox.top < innerHeight && teamBox.bottom > 0);
}
addEventListener('scroll',toggleDock,{passive:true});
addEventListener('resize',toggleDock);
toggleDock();

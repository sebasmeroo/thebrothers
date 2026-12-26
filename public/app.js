const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const fresha = $('.booking .book').href;
const instagram = $('.ig').href;
const menu = $('#menu');
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  $('#links').classList.toggle('open', open);
}
menu.onclick = () => setMenu(menu.getAttribute('aria-expanded') === 'false');
document.addEventListener('click', e => { if (!menu.contains(e.target)) setMenu(false); });
document.addEventListener('keydown', e => { if(e.key === 'Escape') setMenu(false); });

// Perspective grid for the ceiling lights.
const rows = [[0,92,1,.808],[113,170,.765,.626],[184,223,.584,.50]];
for (const [top,bottom,k,h] of rows) {
  for (let x = -1260; x < 1260; x += 315) {
    const point = (n,scale) => 720+n*scale;
    const left = x+17, right = x+298;
    const path = document.createElementNS('http://www.w3.org/2000/svg','path');
    path.setAttribute('d',`M${point(left,k)} ${top}H${point(right,k)}L${point(right,h)} ${bottom}H${point(left,h)}Z`);
    $('.ceiling').append(path);
  }
}
const highlights = ['Fades','Corte y barba','Barber King','Ritual de afeitado','Relax & Fresh','Cejas a navaja','Corte para niño','Tintes','Limpieza facial'];
$('.ticker').innerHTML = '<div>'+highlights.map(s=>'<span>'+s+'</span>').join('').repeat(2)+'</div>';

const stories = [
  ['Llegas y','se enciende','Tu barbero te recibe y te prepara un café. Durante la cita, ese espejo es solo tuyo.','espejo-led'],
  ['Primero,','te escuchamos','Cuéntanos qué quieres cambiar y cuánto tiempo dedicas a peinarte. Juntos decidimos el largo y la forma.','nueva-risas'],
  ['Detalle','a detalle','Ajustamos la altura del degradado, perfilamos la barba y repasamos cada contorno.','nueva-corte-detalle'],
  ['Y ahí','estás tú','Te mostramos el corte por todos los ángulos y cómo mantenerlo en casa.','corte-gafas']
];
stories.forEach(([a,b,copy,file],i) => {
  $('#slides').insertAdjacentHTML('beforeend',`<img loading="lazy" src="img/${file}.webp" alt="">`);
  $('#scenes').insertAdjacentHTML('beforeend',`<article><h2>${a}<br><em>${b}</em></h2><p>${copy}</p></article>`);
  const button = document.createElement('button');
  button.setAttribute('aria-label', a+' '+b);
  button.onclick = () => window.scrollTo({top: experience.offsetTop + (experience.offsetHeight-innerHeight)*i/3,behavior:'instant'});
  $('#progress').append(button);
});
const experience = $('#experiencia');
const storyItems = ['#slides img','#scenes article','#progress button'].map(all);
let previous = -1;
function updateScroll() {
  $('header').classList.toggle('scrolled', scrollY > 24);
  const fraction = (scrollY-experience.offsetTop)/Math.max(1,experience.offsetHeight-innerHeight);
  const index = Math.min(3,Math.max(0,Math.round(fraction*3)));
  if (index === previous) return;
  previous = index;
  storyItems.forEach(items=>items.forEach((item,i)=>{
    item.classList.toggle('active',i===index);
    if(item.tagName==='ARTICLE') item.setAttribute('aria-hidden',i!==index);
    if(item.tagName==='BUTTON') item.setAttribute('aria-pressed',i===index);
  }));
}
addEventListener('scroll',updateScroll,{passive:true});
addEventListener('resize',updateScroll);
updateScroll();

const madridTime = new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Madrid',dateStyle:'short',timeStyle:'short'});
function schedule() {
  const [day,hour] = madridTime.format(new Date()).split(' ');
  const open = new Date(day+'T12:00Z').getUTCDay()!==0 && hour>='10:00' && hour<'21:00';
  $('#hours').textContent = open ? 'Abierto según horario habitual · hasta las 21:00' : 'Fuera del horario habitual';
  $('#hours').classList.toggle('open',open);
  $('#season').hidden = day<'2026-12-19' || day>'2027-01-01';
}
schedule();
setInterval(schedule,60000);

function tabs(selector, labels, render) {
  const root = $(selector);
  labels.forEach((text,i) => {
    const button = document.createElement('button');
    button.textContent = text;
    button.onclick = () => {
      [...root.children].forEach(b=>b.setAttribute('aria-pressed',b===button));
      render(i);
    };
    root.append(button);
  });
  root.firstElementChild.click();
}
const external = 'target="_blank" rel="noopener noreferrer"';
// Keep all 20 services in the HTML and enhance the catalogue with tabs.
const groups = all('#catalog .service-group');
tabs('#categories', groups.map(group=>group.querySelector('h3').textContent), i => {
  groups.forEach((group,n) => group.hidden = n !== i);
});
if(routeName==='servicios') {
  const index = {barba:4,coloracion:3,tratamientos:3,estilismo:1,peinados:1}[serviceName] || 0;
  $('#categories').children[index].click();
}
const regular = [...groups[0].querySelectorAll('article')].slice(0,3).map(item=>[
  item.querySelector('h4').textContent,
  item.querySelector('b').textContent.replace(' €',''),
  parseInt(item.querySelector('small').textContent,10)
]);
const offers = $('#season').hidden ? regular : [['Corte Navidad','22',25],['Corte y barba · Navidad','28',40],['Arreglo de barba','20',30]];
$('#bookingList').innerHTML = offers.map(([label,price,time],i)=>`
  <a href="${fresha}" ${external}><img loading="lazy" src="img/${['corte-fade-clasico','corte-gafas','nueva-corte-detalle'][i]}.webp" alt=""><div><b>${label}</b><small>${time} min · ${price} €</small></div><span><svg class="icon" aria-hidden="true"><use href="#i-ArrowUpRight"/></svg></span></a>`).join('');
const photos = all('#photos button');
const reels = [
  ['DajDlBfqPjq','Estrenamos barbería','nueva-salon'],
  ['Dd3q98FK77E','Yelis vuelve al equipo','equipo/yelis-heredia'],
  ['DZLvdf4KdzK','Álvaro y Edwin','nueva-equipo-trabajando'],
  ['DX9FgXZtvA8','Hombre de negocios','corte-gafas']
];
let visiblePhotos = [], currentPhoto = 0;
const viewer = $('#viewer');
function showPhoto(n) {
  currentPhoto = (n+visiblePhotos.length)%visiblePhotos.length;
  const source = visiblePhotos[currentPhoto].querySelector('img');
  $('#viewer img').src = source.src;
  $('#viewer img').alt = source.alt;
  if (!viewer.open) viewer.showModal();
}
tabs('#filters',['Todo','Cortes','La barbería','Reels de Instagram'], i=>{
  const grid = $('#photos');
  grid.classList.toggle('reels', i===3);
  if (i===3) {
    grid.innerHTML = reels.map(([id,text,file])=>`<a ${external} href="${instagram}reel/${id}/"><img src="img/${file}.webp" alt=""><span><svg class="icon" aria-hidden="true"><use href="#i-Play"/></svg> ${text} <svg class="icon" aria-hidden="true"><use href="#i-ArrowUpRight"/></svg></span></a>`).join('');
    return;
  }
  visiblePhotos = photos.filter(photo => !i || Number(photo.dataset.group) === i);
  grid.replaceChildren(...visiblePhotos);
  visiblePhotos.forEach((btn,n)=>btn.onclick=()=>showPhoto(n));
});
$('.next').onclick = () => showPhoto(currentPhoto+1);
$('.prev').onclick = () => showPhoto(currentPhoto-1);
viewer.onkeydown = e => {
  if(e.key==='ArrowRight') showPhoto(currentPhoto+1);
  if(e.key==='ArrowLeft') showPhoto(currentPhoto-1);
};
const dialogs = {'#privacidad':$('#privacy')};
function route() {
  if(location.hash==='#tarjeta'){ location.replace('/tarjeta'+location.search);return; }
  const dialog = dialogs[location.hash];
  all('dialog[open]').forEach(d=>{ if(d!==dialog)d.close(); });
  if(dialog && !dialog.open) dialog.showModal();
  if(location.hash==='#contacto') $('#visita').scrollIntoView();
}
all('dialog').forEach(d=>{
  d.querySelector('.close').onclick = () => d.close();
  d.onclick = e=>{if(e.target===d) d.close();};
  d.onclose = ()=>{ if(dialogs[location.hash]===d) history.replaceState(null,'',location.pathname+location.search); };
});
addEventListener('hashchange',route);
route();
if(Object.hasOwn(anchors,routeName)) {
  addEventListener('load',()=>document.getElementById(anchors[routeName])?.scrollIntoView({behavior:'instant'}),{once:true});
}

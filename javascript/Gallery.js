// Gallery data — uses local images from pics
const items = [
  {cat:'events',  title:'Handover',  size:'large', img:'../pics/WhatsApp Image 2026-04-30 at 5.37.54 PM (2).jpeg'},
  {cat:'sports',  title:'Praise and Worship',  size:'large', img:'../pics/WhatsApp Image 2026-04-30 at 5.37.54 PM.jpeg'},    
];

function normalizeImage(src) {
  if (!src) return src;
  return src.replace(/\.\.\.\/pics\//g, '../pics/').replace(/\.\.\.\./g, '../');
}

const grid = document.getElementById('grid');
const filters = document.getElementById('filters');
let current = 'all';
let visible = [];

function render(){
  visible = items.filter(i => current === 'all' || i.cat === current);
  grid.innerHTML = visible.map((it,idx)=>`
    <article class="card ${it.size}" data-idx="${idx}" tabindex="0">
      <img src="${normalizeImage(it.img)}" alt="${it.title}" loading="lazy" />
      <div class="card__overlay">
        <h3>${it.title}</h3>
      </div>
    </article>
  `).join('');
}
render();

filters.addEventListener('click', e => {
  const btn = e.target.closest('.filter');
  if(!btn) return;
  filters.querySelectorAll('.filter').forEach(b=>b.classList.remove('is-active'));
  btn.classList.add('is-active');
  current = btn.dataset.filter;
  render();
});

// Lightbox
const lb = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
const lbCap = document.getElementById('lbCaption');
let lbIdx = 0;

function openLb(i){
  lbIdx = i;
  const it = visible[i];
  lbImg.src = normalizeImage(it.img).replace('w=800','w=1600').replace('w=1200','w=1800');
  lbImg.alt = it.title;
  lbCap.textContent = `${it.title}`;
  lb.classList.add('is-open');
  lb.setAttribute('aria-hidden','false');
}
function closeLb(){lb.classList.remove('is-open');lb.setAttribute('aria-hidden','true')}
function step(d){openLb((lbIdx + d + visible.length) % visible.length)}

grid.addEventListener('click', e => {
  const c = e.target.closest('.card');
  if(c) openLb(+c.dataset.idx);
});
grid.addEventListener('keydown', e => {
  if((e.key==='Enter'||e.key===' ') && e.target.classList.contains('card')){
    e.preventDefault(); openLb(+e.target.dataset.idx);
  }
});
document.getElementById('lbClose').onclick = closeLb;
document.getElementById('lbPrev').onclick = ()=>step(-1);
document.getElementById('lbNext').onclick = ()=>step(1);
lb.addEventListener('click', e => { if(e.target === lb) closeLb(); });
document.addEventListener('keydown', e => {
  if(!lb.classList.contains('is-open')) return;
  if(e.key==='Escape') closeLb();
  if(e.key==='ArrowLeft') step(-1);
  if(e.key==='ArrowRight') step(1);
});

// Mobile nav
const tog = document.getElementById('navToggle');
const menu = document.getElementById('navMenu');
tog.addEventListener('click', ()=>{
  const open = menu.classList.toggle('is-open');
  tog.setAttribute('aria-expanded', open);
});
menu.addEventListener('click', e=>{
  if(e.target.tagName==='A') menu.classList.remove('is-open');
});

document.getElementById('year').textContent = new Date().getFullYear();

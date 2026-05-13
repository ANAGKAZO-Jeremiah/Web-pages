// ----- Data pool -----
const POOL = [
  {
    id: "d1",
    title: "Be Still and Know",
    subtitle: "Finding peace in the noise",
    description: "In a world that never stops, stillness is a holy act. Today, slow down and let God speak to the quiet places of your heart.",
    scripture: "Be still, and know that I am God; I will be exalted among the nations, I will be exalted in the earth.",
    scriptureRef: "Psalm 46:10",
    author: "Pastor Daniel Mwangi",
    image: "https://images.unsplash.com/photo-1473445730015-841f29a9490b?w=1600&q=80",
  },
  {
    id: "d2",
    title: "Light in the Darkness",
    subtitle: "Hope when the path is unclear",
    description: "Even when you can't see the next step, His word lights the very ground beneath your feet. Trust the lamp, not the horizon.",
    scripture: "Your word is a lamp for my feet, a light on my path.",
    scriptureRef: "Psalm 119:105",
    author: "Sarah Achieng",
    image: "https://images.unsplash.com/photo-1507692049790-de58290a4334?w=1600&q=80",
  },
  {
    id: "d3",
    title: "Renewed Strength",
    subtitle: "When weariness sets in",
    description: "Waiting is not wasted time. In the waiting, He is rebuilding what striving could never sustain.",
    scripture: "But those who hope in the Lord will renew their strength. They will soar on wings like eagles.",
    scriptureRef: "Isaiah 40:31",
    author: "Brian Otieno",
    image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=1600&q=80",
  },
  {
    id: "d4",
    title: "Anchored in Grace",
    subtitle: "Held when the waves rise",
    description: "Grace is not a soft cushion — it is a steel anchor. It holds when feelings change and circumstances shake.",
    scripture: "We have this hope as an anchor for the soul, firm and secure.",
    scriptureRef: "Hebrews 6:19",
    author: "Mary Wanjiku",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1600&q=80",
  },
  {
    id: "d5",
    title: "Walk by Faith",
    subtitle: "Beyond what the eyes can see",
    description: "Faith is taking the next step when you can only see the first one. He fills in the rest as you walk.",
    scripture: "For we live by faith, not by sight.",
    scriptureRef: "2 Corinthians 5:7",
    author: "Joseph Kamau",
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1600&q=80",
  },
  {
    id: "d6",
    title: "A New Mercy",
    subtitle: "Yesterday does not define today",
    description: "His mercies are new every morning — not refurbished, not recycled. Brand new, made for the moment you wake.",
    scripture: "Because of the Lord's great love we are not consumed, for his compassions never fail. They are new every morning.",
    scriptureRef: "Lamentations 3:22-23",
    author: "Grace Njeri",
    image: "https://images.unsplash.com/photo-1495379572396-5f27a279ee91?w=1600&q=80",
  },
  {
    id: "d7",
    title: "Love That Stays",
    subtitle: "The kind of love that doesn't leave",
    description: "Human love often arrives with conditions. His love arrives with a covenant — and stays.",
    scripture: "Neither height nor depth, nor anything else in all creation, will be able to separate us from the love of God.",
    scriptureRef: "Romans 8:39",
    author: "Esther Achola",
    image: "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=1600&q=80",
  },
];
// ----- Helpers -----
function dayIndex() {
  const start = new Date(2024, 0, 1).getTime();
  const today = new Date(); today.setHours(0,0,0,0);
  return Math.floor((today.getTime() - start) / 86400000);
}
function formatDate(date) {
  return date.toLocaleDateString(undefined, { weekday: "long", year: "numeric", month: "long", day: "numeric" });
}
function shortDate(date) {
  return date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}
function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
}
// ----- Render -----
const today = new Date();
const idx = dayIndex();
const todays = { ...POOL[((idx % POOL.length) + POOL.length) % POOL.length], date: today };
const others = POOL
  .filter(p => p.id !== todays.id)
  .map((p, i) => {
    const d = new Date(today); d.setDate(d.getDate() - (i + 1));
    return { ...p, date: d };
  });
document.getElementById("todayDate").innerHTML = `
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
  ${escapeHtml(formatDate(todays.date))}
`;
document.getElementById("mainDevotion").innerHTML = `
  <div class="grid-2">
    <div class="img-wrap">
      <img src="${todays.image}" alt="${escapeHtml(todays.title)}" />
      <div class="img-overlay"></div>
      <div class="img-pill">${escapeHtml(formatDate(todays.date))}</div>
    </div>
    <div class="main-body">
      <p class="subtitle">${escapeHtml(todays.subtitle)}</p>
      <h3 class="main-title">${escapeHtml(todays.title)}</h3>
      <p class="author">By ${escapeHtml(todays.author)}</p>
      <blockquote class="scripture-quote">
        "${escapeHtml(todays.scripture)}"
        <footer>— ${escapeHtml(todays.scriptureRef)}</footer>
      </blockquote>
      <p class="main-desc">${escapeHtml(todays.description)}</p>
      <div class="actions">
        <button class="btn btn-primary">
          Read full devotion
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
        </button>
        <button class="btn btn-glass">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          Save
        </button>
        <button class="btn btn-glass">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
          Share
        </button>
      </div>
    </div>
  </div>
`;
document.getElementById("grid").innerHTML = others.map(d => `
  <article class="card">
    <div class="img-wrap">
      <img src="${d.image}" alt="${escapeHtml(d.title)}" />
      <div class="overlay"></div>
      <div class="meta-row">
        <span>${escapeHtml(d.scriptureRef)}</span>
        <span>${escapeHtml(shortDate(d.date))}</span>
      </div>
    </div>
    <div class="card-body">
      <p class="subtitle">${escapeHtml(d.subtitle)}</p>
      <h3 class="card-title">${escapeHtml(d.title)}</h3>
      <p class="card-author">By ${escapeHtml(d.author)}</p>
      <p class="card-desc">${escapeHtml(d.description)}</p>
      <blockquote class="card-quote">"${escapeHtml(d.scripture)}"</blockquote>
      <a href="#" class="read-more">
        Read more
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
      </a>
    </div>
  </article>
`).join("");

// ===== Theme toggle (persisted) =====
const themeToggle = document.getElementById('themeToggle');
const root = document.documentElement;
const stored = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
root.setAttribute('data-theme', stored || (prefersDark ? 'dark' : 'light'));

themeToggle.addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
});

const nav = document.getElementById('nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 20);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

const burger = document.getElementById('burger');
const drawer = document.getElementById('drawer');
if (burger && drawer) {
  burger.addEventListener('click', () => {
    const open = drawer.classList.toggle('open');
    burger.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
  });
  drawer.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => {
      drawer.classList.remove('open');
      burger.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    })
  );
}

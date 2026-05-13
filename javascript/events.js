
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

/* ============================================================
   Events page — auto-updating schedule
   Add/remove events in the EVENTS array below.
   Past events disappear on their own.
   ============================================================ */

const EVENTS = [
  {
    id: "Praise-and-Worship",
    title: "First Sunday of 2nd Term",
    description:
      "Don't miss the First Service of the Term and our Evening Worship Altars.",
    start: "2026-05-17T07:00:00",
    end: "2026-05-17T18:00:00",
    location: "Anagkazo Grounds, Gayaza",
    category: "Praise and Worship",
  },
  {
    id: "Handover-Service",
    title: "Handover Party",
    description:
      "A full day of welcoming the incoming leaders and celebrating the outgoing ones in our ministries.",
    start: "2026-05-31T07:00:00",
    end: "2026-05-31T18:00:00",
    location: "St Julian Gayaza (At The Anagkazo Grounds)",
    category: "Celebration",
  },
  {
    id: "city-outreach",
    title: "City Outreach Saturday",
    description:
      "Hit the streets with us for prayer walks, conversations and practical kindness across the city.",
    start: "2026-05-02T09:00:00",
    end: "2026-05-02T14:00:00",
    location: "City Square",
    category: "Outreach",
  },
  {
    id: "worship-night",
    title: "Worship Night",
    description:
      "An open evening of sung worship, scripture and quiet space — everyone welcome.",
    start: "2026-05-23T18:30:00",
    end: "2026-05-23T21:00:00",
    location: "Anagkazo Grounds, Gayaza",
    category: "Worship",
  },
  
];

/* ---------- Icons (inline SVGs reused per card) ---------- */
const ICONS = {
  calendar:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
  clock:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
  pin:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 7-8 12-8 12s-8-5-8-12a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>',
};

/* ---------- Helpers ---------- */
function endOf(ev) {
  return new Date(ev.end || ev.start);
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function formatTime(iso) {
  return new Date(iso).toLocaleTimeString(undefined, {
    hour: "numeric",
    minute: "2-digit",
  });
}

function countdown(iso, now) {
  const diff = new Date(iso).getTime() - now.getTime();
  if (diff <= 0) return "Happening now";
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  if (d > 0) return `Starts in ${d}d ${h}h`;
  if (h > 0) return `Starts in ${h}h ${m}m`;
  return `Starts in ${m}m`;
}

/* ---------- Render ---------- */
function render() {
  const now = new Date();
  const upcoming = EVENTS
    .filter((e) => endOf(e) > now)
    .sort((a, b) => new Date(a.start) - new Date(b.start));

  const featuredEl = document.getElementById("featured-event");
  const gridEl = document.getElementById("events-grid");
  const emptyEl = document.getElementById("empty-state");

  if (upcoming.length === 0) {
    featuredEl.innerHTML = "";
    featuredEl.hidden = true;
    gridEl.innerHTML = "";
    emptyEl.hidden = false;
    return;
  }
  emptyEl.hidden = true;
  featuredEl.hidden = false;

  const [featured, ...rest] = upcoming;

  featuredEl.innerHTML = `
    <div>
      <span class="badge">${featured.category} · Next up</span>
      <h3>${featured.title}</h3>
      <p>${featured.description}</p>
      <div class="countdown">${countdown(featured.start, now)}</div>
    </div>
    <div class="featured-meta">
      <div>${ICONS.calendar}<span>${formatDate(featured.start)}</span></div>
      <div>${ICONS.clock}<span>${formatTime(featured.start)}${
    featured.end ? " – " + formatTime(featured.end) : ""
  }</span></div>
      <div>${ICONS.pin}<span>${featured.location}</span></div>
    </div>
  `;

  gridEl.innerHTML = rest
    .map(
      (ev) => `
      <article class="event-card">
        <span class="tag">${ev.category}</span>
        <h3>${ev.title}</h3>
        <p>${ev.description}</p>
        <div class="event-meta">
          <div>${ICONS.calendar}<span>${formatDate(ev.start)}</span></div>
          <div>${ICONS.clock}<span>${formatTime(ev.start)}${
        ev.end ? " – " + formatTime(ev.end) : ""
      }</span></div>
          <div>${ICONS.pin}<span>${ev.location}</span></div>
        </div>
      </article>
    `,
    )
    .join("");
}

/* ---------- Boot ---------- */
document.getElementById("year").textContent = new Date().getFullYear();
render();
// Re-render every minute so countdowns stay live and past events drop off.
setInterval(render, 60 * 1000);

// ===== Year =====
document.getElementById('year').textContent = new Date().getFullYear();

// ===== Navbar scroll state =====
const nav = document.getElementById('nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 20);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ===== Mobile drawer =====
const burger = document.getElementById('burger');
const drawer = document.getElementById('drawer');
burger.addEventListener('click', () => {
  const open = drawer.classList.toggle('open');
  burger.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
});
// Close drawer when clicking a link
drawer.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => {
    drawer.classList.remove('open');
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  })
);

// ===== Reveal-on-scroll =====
const io = new IntersectionObserver(
  (entries) => entries.forEach(e => e.isIntersecting && e.target.classList.add('is-visible')),
  { threshold: 0.15 }
);
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// ===== Keyboard a11y for submenus =====
document.querySelectorAll('.has-sub > .nav__link').forEach(link => {
  link.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      link.parentElement.classList.toggle('focus-open');
      const sub = link.parentElement.querySelector('.submenu');
      if (sub) sub.style.opacity = sub.style.opacity === '1' ? '' : '1';
    }
  });
});



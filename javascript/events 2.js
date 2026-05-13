/* ============================================================
   Events page — auto-updating schedule
   Add/remove events in the EVENTS array below.
   Past events disappear on their own.
   ============================================================ */

const EVENTS = [
  {
    id: "youth-camp-2026",
    title: "National Youth Camp",
    description:
      "Five days of worship, teaching and adventure for teens aged 13–18. Come ready to be stretched, refreshed and sent.",
    start: "2026-05-15T09:00:00",
    end: "2026-05-19T16:00:00",
    location: "Lake Naivasha Retreat Centre",
    category: "Camp",
  },
  {
    id: "leaders-conference",
    title: "Leaders & Volunteers Conference",
    description:
      "A full day of practical training, panel discussions and prayer for everyone serving in our ministries.",
    start: "2026-05-09T08:30:00",
    end: "2026-05-09T17:00:00",
    location: "SU Resource Centre",
    category: "Conference",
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
    location: "SU Main Hall",
    category: "Worship",
  },
  {
    id: "family-picnic",
    title: "Family Picnic in the Park",
    description:
      "Bring the whole family for games, food and a short devotional under the trees.",
    start: "2026-06-06T11:00:00",
    end: "2026-06-06T15:00:00",
    location: "Uhuru Park",
    category: "Family",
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

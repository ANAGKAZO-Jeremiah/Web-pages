/**
 * Events.jsx — standalone React page (no Tailwind / no UI library).
 * Drop into any React project: import Events from "./Events";
 * - Auto-filters out past events and sorts by upcoming.
 * - Live countdown for the featured (next) event, refreshes every minute.
 */
import React, { useEffect, useMemo, useRef, useState } from "react";

/* ============ Edit your events here ============ */
const EVENTS = [
  { id: 1, title: "National Youth Camp",           date: "2026-07-12T09:00:00", location: "Lake Naivasha, KE",   tag: "Camp",       desc: "Five days of worship, teaching and outdoor adventure for youth aged 13–19." },
  { id: 2, title: "Leaders & Volunteers Conference", date: "2026-05-22T08:30:00", location: "Kampala, UG",         tag: "Conference", desc: "Equipping leaders to disciple the next generation with confidence and clarity." },
  { id: 3, title: "City Outreach Saturday",        date: "2026-05-09T10:00:00", location: "Nairobi CBD",          tag: "Outreach",   desc: "Hit the streets with hope — prayer, music and conversation." },
  { id: 4, title: "Family Worship Night",          date: "2026-06-06T18:00:00", location: "Main Hall",            tag: "Worship",    desc: "An evening of song, Word and prayer for the whole family." },
  { id: 5, title: "Kids Holiday Club",             date: "2026-08-04T09:00:00", location: "Community Centre",     tag: "Kids",       desc: "A week of crafts, games and Bible stories for ages 5–12." },
  { id: 6, title: "Discipleship Training Track",   date: "2026-09-15T17:30:00", location: "Online + Hybrid",      tag: "Training",   desc: "Eight-week journey through the foundations of following Jesus." },
];

const SOCIALS = [
  { label: "Instagram", icon: "📷", href: "#" },
  { label: "Facebook",  icon: "📘", href: "#" },
  { label: "YouTube",   icon: "▶️", href: "#" },
  { label: "X",         icon: "𝕏",  href: "#" },
  { label: "TikTok",    icon: "🎵", href: "#" },
  { label: "Telegram",  icon: "✈️", href: "#" },
];

/* ============ Helpers ============ */
const fmtDate = (iso) => new Date(iso).toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short", year: "numeric" });
const fmtTime = (iso) => new Date(iso).toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" });

function countdown(iso, now) {
  const ms = new Date(iso).getTime() - now;
  if (ms <= 0) return "Happening now";
  const d = Math.floor(ms / 86400000);
  const h = Math.floor((ms % 86400000) / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  if (d > 0) return `Starts in ${d}d ${h}h`;
  if (h > 0) return `Starts in ${h}h ${m}m`;
  return `Starts in ${m}m`;
}

/* ============ CSS ============ */
const CSS = `
#events-page {
  --bg: hsl(40 30% 98%); --fg: hsl(220 15% 12%); --muted: hsl(220 10% 45%);
  --card: hsl(40 25% 99%); --border: hsl(220 15% 90%); --accent: hsl(28 90% 55%);
  --gradient-accent: linear-gradient(135deg, hsl(28 95% 60%), hsl(14 90% 55%));
  --shadow-elegant: 0 20px 60px -20px hsl(28 50% 30% / 0.25);
  --shadow-warm: 0 10px 30px -10px hsl(28 90% 55% / 0.4);
  --glass-bg: hsla(40, 25%, 99%, 0.6); --glass-border: hsla(220, 15%, 90%, 0.5);
  background: var(--bg); color: var(--fg); min-height: 100vh;
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Arial, sans-serif;
}
#events-page * { box-sizing: border-box; }
#events-page h1, #events-page h2, #events-page h3 { letter-spacing: -0.02em; font-weight: 600; margin: 0; }
#events-page p { margin: 0; }
#events-page a { color: inherit; text-decoration: none; }
#events-page ul { list-style: none; margin: 0; padding: 0; }
.ep-container { max-width: 1100px; margin: 0 auto; padding: 0 24px; }
.ep-narrow { max-width: 780px; }
.ep-center { text-align: center; }
.ep-muted { color: var(--muted); }
.ep-grad { background: var(--gradient-accent); -webkit-background-clip: text; background-clip: text; color: transparent; }
.ep-eyebrow { font-size: .75rem; letter-spacing: 0.3em; text-transform: uppercase; color: var(--accent); font-weight: 600; }

.ep-nav { position: fixed; top: 16px; left: 0; right: 0; z-index: 50; display: flex; justify-content: center; pointer-events: none; }
.ep-nav-inner {
  pointer-events: auto; padding: .65rem 1.25rem;
  background: var(--glass-bg); border: 1px solid var(--glass-border);
  border-radius: 999px; backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  box-shadow: var(--shadow-elegant); font-weight: 700;
}
.ep-nav-inner span { color: var(--accent); }

.ep-hero { position: relative; padding: 9rem 0 4rem; overflow: hidden; }
.ep-hero h1 { font-size: clamp(2.25rem, 5vw, 4rem); line-height: 1.05; }
.ep-hero p { margin-top: 1.25rem; color: var(--muted); font-size: 1.1rem; max-width: 640px; margin-left: auto; margin-right: auto; }
.ep-blob { position: absolute; border-radius: 50%; filter: blur(80px); pointer-events: none; }
.ep-blob-a { top: 10%; left: -100px; width: 320px; height: 320px; background: var(--accent); opacity: .25; }
.ep-blob-b { bottom: -80px; right: -100px; width: 360px; height: 360px; background: hsl(220 80% 55%); opacity: .15; }

.ep-section { padding: 3rem 0; }

/* Featured */
.ep-feature {
  position: relative; overflow: hidden; border-radius: 28px;
  background: var(--glass-bg); border: 1px solid var(--glass-border);
  padding: clamp(2rem, 4vw, 3rem); box-shadow: var(--shadow-elegant);
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  display: grid; gap: 1.5rem; grid-template-columns: 1fr;
}
@media (min-width: 800px) { .ep-feature { grid-template-columns: 1fr auto; align-items: center; } }
.ep-feature::before {
  content: ''; position: absolute; top: -80px; right: -80px;
  width: 240px; height: 240px; border-radius: 50%;
  background: var(--gradient-accent); opacity: .25; filter: blur(60px);
}
.ep-feature-tag { display: inline-block; padding: .3rem .75rem; border-radius: 999px; background: hsl(28 90% 55% / 0.15); color: var(--accent); font-size: .7rem; letter-spacing: .2em; text-transform: uppercase; margin-bottom: 1rem; }
.ep-feature h2 { font-size: clamp(1.75rem, 3vw, 2.5rem); margin-bottom: .75rem; }
.ep-feature .ep-meta { color: var(--muted); margin-bottom: 1rem; }
.ep-countdown {
  background: var(--gradient-accent); color: #fff;
  padding: 1.25rem 1.75rem; border-radius: 18px; box-shadow: var(--shadow-warm);
  text-align: center; min-width: 220px;
}
.ep-countdown small { display: block; font-size: .7rem; letter-spacing: .25em; text-transform: uppercase; opacity: .85; margin-bottom: .35rem; }
.ep-countdown strong { font-size: 1.4rem; font-weight: 600; }

/* Grid */
.ep-grid { display: grid; gap: 1.25rem; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); margin-top: 2rem; }
.ep-card {
  background: var(--card); border: 1px solid var(--border);
  border-radius: 20px; padding: 1.75rem; transition: all .4s ease;
  display: flex; flex-direction: column; gap: .75rem;
}
.ep-card:hover { transform: translateY(-4px); border-color: hsl(28 90% 55% / 0.4); box-shadow: var(--shadow-elegant); }
.ep-card-tag { align-self: flex-start; padding: .25rem .65rem; background: hsl(28 90% 55% / 0.1); color: var(--accent); border-radius: 999px; font-size: .7rem; letter-spacing: .2em; text-transform: uppercase; }
.ep-card h3 { font-size: 1.2rem; }
.ep-meta { font-size: .9rem; color: var(--muted); display: flex; flex-wrap: wrap; gap: .25rem .75rem; }
.ep-card p { color: var(--muted); font-size: .95rem; line-height: 1.6; }
.ep-empty { text-align: center; padding: 3rem; color: var(--muted); }

/* Footer */
.ep-footer { border-top: 1px solid var(--border); background: var(--glass-bg); backdrop-filter: blur(20px); margin-top: 4rem; }
.ep-footer-inner { display: flex; flex-direction: column; align-items: center; gap: 2rem; padding: 3.5rem 24px; }
.ep-socials { display: flex; flex-wrap: wrap; gap: .75rem; justify-content: center; }
.ep-socials a {
  display: grid; place-items: center; width: 44px; height: 44px; border-radius: 50%;
  border: 1px solid var(--border); background: var(--card); color: var(--muted);
  transition: all .3s; font-size: 1.1rem;
}
.ep-socials a:hover { transform: scale(1.1); border-color: hsl(28 90% 55% / 0.5); background: hsl(28 90% 55% / 0.1); color: var(--accent); }
.ep-foot-bottom { width: 100%; padding-top: 1.5rem; border-top: 1px solid var(--border); display: flex; flex-wrap: wrap; gap: 1rem; justify-content: space-between; align-items: center; font-size: .8rem; color: var(--muted); }

.ep-reveal { opacity: 0; transform: translateY(24px); transition: opacity .8s ease, transform .8s ease; }
.ep-reveal.in { opacity: 1; transform: none; }
@media (prefers-reduced-motion: reduce) { .ep-reveal { opacity: 1; transform: none; } }
`;

function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("in"); io.disconnect(); } }, { threshold: 0.1 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return ref;
}
const Reveal = ({ children, delay = 0 }) => {
  const ref = useReveal();
  return <div ref={ref} className="ep-reveal" style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
};

export default function Events() {
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 60_000);
    return () => clearInterval(id);
  }, []);

  const upcoming = useMemo(() => {
    return EVENTS
      .filter(e => new Date(e.date).getTime() >= now - 3600_000)
      .sort((a, b) => new Date(a.date) - new Date(b.date));
  }, [now]);

  const featured = upcoming[0];
  const rest = upcoming.slice(1);

  return (
    <>
      <style>{CSS}</style>
      <div id="events-page">
        <nav className="ep-nav"><div className="ep-nav-inner">Our<span>Events</span></div></nav>

        <header className="ep-hero">
          <div className="ep-blob ep-blob-a" />
          <div className="ep-blob ep-blob-b" />
          <div className="ep-container ep-narrow ep-center">
            <Reveal><span className="ep-eyebrow">What's Coming Up</span></Reveal>
            <Reveal delay={100}>
              <h1 style={{ marginTop: "1rem" }}>Gather, grow & <span className="ep-grad">go</span>.</h1>
            </Reveal>
            <Reveal delay={200}>
              <p>Camps, conferences, outreaches and worship nights — see what's next on the calendar.</p>
            </Reveal>
          </div>
        </header>

        <section className="ep-section">
          <div className="ep-container">
            {featured ? (
              <Reveal>
                <article className="ep-feature">
                  <div style={{ position: "relative" }}>
                    <span className="ep-feature-tag">Featured · {featured.tag}</span>
                    <h2>{featured.title}</h2>
                    <p className="ep-meta">📅 {fmtDate(featured.date)} · 🕒 {fmtTime(featured.date)} · 📍 {featured.location}</p>
                    <p className="ep-muted" style={{ lineHeight: 1.65 }}>{featured.desc}</p>
                  </div>
                  <div className="ep-countdown">
                    <small>Countdown</small>
                    <strong>{countdown(featured.date, now)}</strong>
                  </div>
                </article>
              </Reveal>
            ) : (
              <p className="ep-empty">No upcoming events right now — check back soon.</p>
            )}

            {rest.length > 0 && (
              <div className="ep-grid">
                {rest.map((e, i) => (
                  <Reveal key={e.id} delay={i * 80}>
                    <article className="ep-card">
                      <span className="ep-card-tag">{e.tag}</span>
                      <h3>{e.title}</h3>
                      <p className="ep-meta">📅 {fmtDate(e.date)} · 📍 {e.location}</p>
                      <p>{e.desc}</p>
                    </article>
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </section>

        <footer className="ep-footer">
          <div className="ep-footer-inner">
            <div className="ep-center">
              <h3>Stay in the loop</h3>
              <p className="ep-muted" style={{ marginTop: ".5rem", fontSize: ".95rem" }}>
                Follow along on the platforms we're on.
              </p>
            </div>
            <ul className="ep-socials">
              {SOCIALS.map(s => (
                <li key={s.label}>
                  <a href={s.href} aria-label={s.label} title={s.label}>{s.icon}</a>
                </li>
              ))}
            </ul>
            <div className="ep-foot-bottom">
              <p>© {new Date().getFullYear()} — For Christ. For the next generation.</p>
              <p style={{ letterSpacing: "0.2em" }}>BUILT WITH HOPE</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}

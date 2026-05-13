/**
 * Story.jsx — standalone React page (no Tailwind / no UI library).
 * Drop into any React project: import Story from "./Story";
 * Replace the `src` URLs in GALLERY / TIMELINE with your own images.
 */
import React, { useEffect, useRef, useState } from "react";

const GALLERY = [
  { tag: "Founders",      title: "Where it all began", desc: "A small living room, a handful of volunteers, and a single open Bible — the seed of a movement that would touch generations.", src: "https://images.unsplash.com/photo-1519741497674-611481863552?w=900" },
  { tag: "Worship",       title: "Hands lifted in praise", desc: "Sundays came alive as families gathered to worship — joy, tears, and gratitude under stained-glass light.", src: "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?w=900" },
  { tag: "Children",      title: "Joy in motion", desc: "Camps and clubs filled with laughter, dance and stories from Scripture — childhood faith taking root.", src: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=900" },
  { tag: "Discipleship",  title: "Around the open Word", desc: "Weekly Bible studies in homes — pages turning together, questions welcomed, lives quietly being changed.", src: "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?w=900" },
  { tag: "Camps",         title: "Stories by the fire", desc: "Camp evenings under the stars — testimonies shared, friendships forged, hearts surrendered.", src: "https://images.unsplash.com/photo-1504851149312-7a075b496cc7?w=900" },
  { tag: "Outreach",      title: "One child at a time", desc: "Every name, every face — Jesus' love made tangible through patience, presence and prayer.", src: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=900" },
];

const TIMELINE = [
  { year: "1960", title: "The first camp", body: "A dozen kids, one campfire, one Bible." },
  { year: "1978", title: "Going global",   body: "Partner movements established across three continents." },
  { year: "1995", title: "Schools work expands", body: "Bible clubs reach over a thousand schools weekly." },
  { year: "2010", title: "Digital ministry", body: "Daily Bible guides go online, reaching millions." },
  { year: "Today", title: "A new chapter", body: "Empowering the next generation to lead." },
];

const CSS = `
#story-page {
  --bg: hsl(40 30% 98%); --fg: hsl(220 15% 12%); --muted: hsl(220 10% 45%);
  --card: hsl(40 25% 99%); --border: hsl(220 15% 90%); --accent: hsl(28 90% 55%);
  --gradient-accent: linear-gradient(135deg, hsl(28 95% 60%), hsl(14 90% 55%));
  --shadow-elegant: 0 20px 60px -20px hsl(28 50% 30% / 0.25);
  --glass-bg: hsla(40, 25%, 99%, 0.6); --glass-border: hsla(220, 15%, 90%, 0.5);
  background: var(--bg); color: var(--fg); min-height: 100vh;
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Arial, sans-serif;
}
#story-page * { box-sizing: border-box; }
#story-page h1, #story-page h2, #story-page h3 { letter-spacing: -0.02em; font-weight: 600; margin: 0; }
#story-page p { margin: 0; }
#story-page a { color: inherit; text-decoration: none; }
#story-page ul { list-style: none; margin: 0; padding: 0; }
.sp-container { max-width: 1100px; margin: 0 auto; padding: 0 24px; }
.sp-narrow { max-width: 780px; }
.sp-center { text-align: center; }
.sp-muted { color: var(--muted); }
.sp-grad { background: var(--gradient-accent); -webkit-background-clip: text; background-clip: text; color: transparent; }
.sp-eyebrow { font-size: .75rem; letter-spacing: 0.3em; text-transform: uppercase; color: var(--accent); font-weight: 600; }

.sp-nav { position: fixed; top: 16px; left: 0; right: 0; z-index: 50; display: flex; justify-content: center; pointer-events: none; }
.sp-nav-inner {
  pointer-events: auto; padding: .65rem 1.25rem;
  background: var(--glass-bg); border: 1px solid var(--glass-border);
  border-radius: 999px; backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  box-shadow: var(--shadow-elegant); font-weight: 700;
}
.sp-nav-inner span { color: var(--accent); }

.sp-hero { position: relative; padding: 9rem 0 5rem; overflow: hidden; }
.sp-hero h1 { font-size: clamp(2.25rem, 5vw, 4rem); line-height: 1.05; }
.sp-hero p { margin-top: 1.25rem; color: var(--muted); font-size: 1.1rem; max-width: 640px; margin-left: auto; margin-right: auto; }
.sp-blob { position: absolute; border-radius: 50%; filter: blur(80px); pointer-events: none; }
.sp-blob-a { top: 10%; left: -100px; width: 320px; height: 320px; background: var(--accent); opacity: .25; }
.sp-blob-b { bottom: -80px; right: -100px; width: 360px; height: 360px; background: hsl(220 80% 55%); opacity: .15; }

.sp-section { padding: 4rem 0; }
.sp-section h2 { font-size: clamp(1.75rem, 3.6vw, 3rem); }
.sp-head { margin-bottom: 3rem; }
.sp-head .sp-eyebrow { display: block; margin-bottom: 1rem; }

/* Gallery */
.sp-gallery { display: grid; gap: 1.25rem; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); }
.sp-card {
  position: relative; overflow: hidden; border-radius: 20px;
  border: 1px solid var(--border); background: var(--card);
  transition: all .5s ease;
}
.sp-card:hover { transform: translateY(-6px); box-shadow: var(--shadow-elegant); }
.sp-card-img { position: relative; aspect-ratio: 4/3; overflow: hidden; }
.sp-card-img img { width: 100%; height: 100%; object-fit: cover; transition: transform .8s ease; }
.sp-card:hover .sp-card-img img { transform: scale(1.06); }
.sp-tag {
  position: absolute; top: 14px; left: 14px;
  padding: .3rem .75rem; border-radius: 999px;
  background: var(--glass-bg); border: 1px solid var(--glass-border);
  font-size: .7rem; letter-spacing: .2em; text-transform: uppercase;
  backdrop-filter: blur(10px);
}
.sp-card-body { padding: 1.5rem; }
.sp-card-body h3 { font-size: 1.25rem; margin-bottom: .5rem; }
.sp-card-body p { color: var(--muted); font-size: .95rem; line-height: 1.6; }

/* Timeline */
.sp-timeline { position: relative; max-width: 720px; margin: 0 auto; padding-left: 2rem; }
.sp-timeline::before {
  content: ''; position: absolute; left: 8px; top: 8px; bottom: 8px;
  width: 2px; background: linear-gradient(to bottom, var(--accent), transparent);
}
.sp-tl-item { position: relative; padding-bottom: 2.5rem; }
.sp-tl-item::before {
  content: ''; position: absolute; left: -1.65rem; top: .35rem;
  width: 14px; height: 14px; border-radius: 50%;
  background: var(--gradient-accent); box-shadow: 0 0 0 4px var(--bg);
}
.sp-tl-year { font-family: ui-monospace, monospace; color: var(--accent); font-weight: 600; font-size: .85rem; letter-spacing: .15em; }
.sp-tl-item h3 { font-size: 1.25rem; margin: .35rem 0; }
.sp-tl-item p { color: var(--muted); }

.sp-reveal { opacity: 0; transform: translateY(24px); transition: opacity .8s ease, transform .8s ease; }
.sp-reveal.in { opacity: 1; transform: none; }
@media (prefers-reduced-motion: reduce) { .sp-reveal { opacity: 1; transform: none; } }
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
  return <div ref={ref} className="sp-reveal" style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
};

export default function Story() {
  return (
    <>
      <style>{CSS}</style>
      <div id="story-page">
        <nav className="sp-nav"><div className="sp-nav-inner">Our<span>Story</span></div></nav>

        <header className="sp-hero">
          <div className="sp-blob sp-blob-a" />
          <div className="sp-blob sp-blob-b" />
          <div className="sp-container sp-narrow sp-center">
            <Reveal><span className="sp-eyebrow">Our Story</span></Reveal>
            <Reveal delay={100}>
              <h1 style={{ marginTop: "1rem" }}>From a single open Bible to a <span className="sp-grad">global movement</span>.</h1>
            </Reveal>
            <Reveal delay={200}>
              <p>Decades of faith, friendship and faithful service — told through the moments that shaped us.</p>
            </Reveal>
          </div>
        </header>

        {/* Gallery */}
        <section className="sp-section">
          <div className="sp-container">
            <div className="sp-head sp-center">
              <Reveal><p className="sp-eyebrow">Moments</p></Reveal>
              <Reveal delay={100}><h2 style={{ marginTop: "1rem" }}>A walk through our <span className="sp-grad">history</span>.</h2></Reveal>
            </div>
            <div className="sp-gallery">
              {GALLERY.map((g, i) => (
                <Reveal key={g.title} delay={i * 80}>
                  <article className="sp-card">
                    <div className="sp-card-img">
                      <img src={g.src} alt={g.title} loading="lazy" />
                      <span className="sp-tag">{g.tag}</span>
                    </div>
                    <div className="sp-card-body">
                      <h3>{g.title}</h3>
                      <p>{g.desc}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="sp-section">
          <div className="sp-container sp-narrow">
            <div className="sp-head sp-center">
              <Reveal><p className="sp-eyebrow">Timeline</p></Reveal>
              <Reveal delay={100}><h2 style={{ marginTop: "1rem" }}>Milestones along the <span className="sp-grad">way</span>.</h2></Reveal>
            </div>
            <ol className="sp-timeline">
              {TIMELINE.map((t, i) => (
                <Reveal key={t.year} delay={i * 100}>
                  <li className="sp-tl-item">
                    <div className="sp-tl-year">{t.year}</div>
                    <h3>{t.title}</h3>
                    <p>{t.body}</p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>
      </div>
    </>
  );
}

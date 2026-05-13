/**
 * Team.jsx — standalone React page (no Tailwind / no UI library).
 * Drop into any React project: import Team from "./Team";
 * Edit MEMBERS and MINISTRIES to customise content.
 */
import React, { useEffect, useRef } from "react";

const MEMBERS = [
  { name: "P. Shila",  role: "Lead Pastor",            initials: "SO" },
  { name: "P. Kwagz",   role: "Assistant Pastor",    initials: "GN" },
  { name: "P. Shabakama Judith",   role: "Youth Pastor",           initials: "DM" },
  { name: "P. Esther Wanjiku",      role: "Worship Leader",         initials: "EW" },
  { name: "P. Joseph Kintu",    role: "Discipleship Director",  initials: "JK" },
  { name: "P. Patience Akello",     role: "Outreach Coordinator",   initials: "PA" },
  { name: "P. John Bwire",    role: "Pastoral Care",          initials: "JB" },
];

 const DEPARTMENTS = [
    { tag: "Sundays", image: "WhatsApp Image 2025-12-12 at 12.16.35 PM.jpeg", title: "Praise and Worship", description: "The voice of the congregation in adoration and thanksgiving, SInging like angels and praising in the Glory of God." },
    { tag: "Discipleship and Foundational Classes", image: "Bible study.jpeg", title: "Discipleship & Foundational Classes", description: "These are classes that lay the foundation for Christian growth and understanding." },
    { tag: "Community", image: "outreach.jpeg", title: "Outreach & Missions", description: "Mobilizing the church beyond our walls — feeding programs, prison ministry, medical camps and global partnerships." },
    { tag: "Welcome", image: "WhatsApp Image 2026-04-20 at 7.45.35 PM.jpeg", title: "Hospitality & Ushering", description: "Meet the people who make every guest feel like family and welcomed." },
  ];


const CSS = `
#team-page {
  --bg: hsl(40 30% 98%); --fg: hsl(220 15% 12%); --muted: hsl(220 10% 45%);
  --card: hsl(40 25% 99%); --border: hsl(220 15% 90%); --accent: hsl(28 90% 55%);
  --gradient-accent: linear-gradient(135deg, hsl(28 95% 60%), hsl(14 90% 55%));
  --shadow-elegant: 0 20px 60px -20px hsl(28 50% 30% / 0.25);
  --shadow-warm: 0 10px 30px -10px hsl(28 90% 55% / 0.4);
  --glass-bg: hsla(40, 25%, 99%, 0.6); --glass-border: hsla(220, 15%, 90%, 0.5);
  background: var(--bg); color: var(--fg); min-height: 100vh;
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Arial, sans-serif;
}
#team-page * { box-sizing: border-box; }
#team-page h1, #team-page h2, #team-page h3 { letter-spacing: -0.02em; font-weight: 600; margin: 0; }
#team-page p { margin: 0; }
#team-page a { color: inherit; text-decoration: none; }
.tp-container { max-width: 1100px; margin: 0 auto; padding: 0 24px; }
.tp-narrow { max-width: 780px; }
.tp-center { text-align: center; }
.tp-muted { color: var(--muted); }
.tp-grad { background: var(--gradient-accent); -webkit-background-clip: text; background-clip: text; color: transparent; }
.tp-eyebrow { font-size: .75rem; letter-spacing: 0.3em; text-transform: uppercase; color: var(--accent); font-weight: 600; }

.tp-nav { position: fixed; top: 16px; left: 0; right: 0; z-index: 50; display: flex; justify-content: center; pointer-events: none; }
.tp-nav-inner {
  pointer-events: auto; padding: .65rem 1.25rem;
  background: var(--glass-bg); border: 1px solid var(--glass-border);
  border-radius: 999px; backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  box-shadow: var(--shadow-elegant); font-weight: 700;
}
.tp-nav-inner span { color: var(--accent); }

.tp-hero { position: relative; padding: 9rem 0 5rem; overflow: hidden; }
.tp-hero h1 { font-size: clamp(2.25rem, 5vw, 4rem); line-height: 1.05; }
.tp-hero p { margin-top: 1.25rem; color: var(--muted); font-size: 1.1rem; max-width: 640px; margin-left: auto; margin-right: auto; }
.tp-blob { position: absolute; border-radius: 50%; filter: blur(80px); pointer-events: none; }
.tp-blob-a { top: 10%; left: -100px; width: 320px; height: 320px; background: var(--accent); opacity: .25; }
.tp-blob-b { bottom: -80px; right: -100px; width: 360px; height: 360px; background: hsl(220 80% 55%); opacity: .15; }

.tp-section { padding: 4rem 0; }
.tp-section h2 { font-size: clamp(1.75rem, 3.6vw, 3rem); }
.tp-head { margin-bottom: 3rem; }
.tp-head .tp-eyebrow { display: block; margin-bottom: 1rem; }

/* Members grid */
.tp-grid { display: grid; gap: 1.25rem; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); }
.tp-member {
  background: var(--card); border: 1px solid var(--border);
  border-radius: 20px; padding: 1.75rem; text-align: center;
  transition: all .4s ease;
}
.tp-member:hover { transform: translateY(-6px); border-color: hsl(28 90% 55% / 0.4); box-shadow: var(--shadow-elegant); }
.tp-avatar {
  width: 84px; height: 84px; border-radius: 50%;
  margin: 0 auto 1.25rem;
  background: var(--gradient-accent);
  display: grid; place-items: center;
  color: #fff; font-weight: 600; font-size: 1.5rem;
  box-shadow: var(--shadow-warm);
  transition: transform .4s;
}
.tp-member:hover .tp-avatar { transform: scale(1.06); }
.tp-member h3 { font-size: 1.1rem; margin-bottom: .25rem; }
.tp-role { font-size: .85rem; color: var(--accent); letter-spacing: .05em; }

/* Ministries */
.tp-min-grid { display: grid; gap: 1.25rem; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); }
.tp-min {
  background: var(--glass-bg); border: 1px solid var(--glass-border);
  border-radius: 24px; padding: 2rem;
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  transition: all .4s ease;
}
.tp-min:hover { transform: translateY(-4px); box-shadow: var(--shadow-elegant); }
.tp-min-icon {
  width: 56px; height: 56px; border-radius: 16px;
  background: var(--gradient-accent); display: grid; place-items: center;
  font-size: 1.5rem; margin-bottom: 1.25rem; box-shadow: var(--shadow-warm);
  transition: transform .4s;
}
.tp-min:hover .tp-min-icon { transform: scale(1.1) rotate(3deg); }
.tp-min h3 { font-size: 1.25rem; margin-bottom: .5rem; }
.tp-min p { color: var(--muted); line-height: 1.6; }

.tp-reveal { opacity: 0; transform: translateY(24px); transition: opacity .8s ease, transform .8s ease; }
.tp-reveal.in { opacity: 1; transform: none; }
@media (prefers-reduced-motion: reduce) { .tp-reveal { opacity: 1; transform: none; } }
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
  return <div ref={ref} className="tp-reveal" style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
};

export default function Team() {
  return (
    <>
      <style>{CSS}</style>
      <div id="team-page">
        <nav className="tp-nav"><div className="tp-nav-inner">Our<span>Team</span></div></nav>

        <header className="tp-hero">
          <div className="tp-blob tp-blob-a" />
          <div className="tp-blob tp-blob-b" />
          <div className="tp-container tp-narrow tp-center">
            <Reveal><span className="tp-eyebrow">Our Team</span></Reveal>
            <Reveal delay={100}>
              <h1 style={{ marginTop: "1rem" }}>The faces behind the <span className="tp-grad">mission</span>.</h1>
            </Reveal>
            <Reveal delay={200}>
              <p>Pastors, leaders and volunteers serving with one heart — for Christ and the next generation.</p>
            </Reveal>
          </div>
        </header>

        {/* Members */}
        <section className="tp-section">
          <div className="tp-container">
            <div className="tp-head tp-center">
              <Reveal><p className="tp-eyebrow">Leadership</p></Reveal>
              <Reveal delay={100}><h2 style={{ marginTop: "1rem" }}>Meet the <span className="tp-grad">team</span>.</h2></Reveal>
            </div>
            <div className="tp-grid">
              {MEMBERS.map((m, i) => (
                <Reveal key={m.name} delay={i * 60}>
                  <article className="tp-member">
                    <div className="tp-avatar">{m.initials}</div>
                    <h3>{m.name}</h3>
                    <p className="tp-role">{m.role}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Ministries */}
        <section className="tp-section">
          <div className="tp-container">
            <div className="tp-head tp-center">
              <Reveal><p className="tp-eyebrow">Ministries</p></Reveal>
              <Reveal delay={100}><h2 style={{ marginTop: "1rem" }}>Where we <span className="tp-grad">serve</span>.</h2></Reveal>
            </div>
            <div className="tp-min-grid">
              {MINISTRIES.map((m, i) => (
                <Reveal key={m.title} delay={i * 80}>
                  <div className="tp-min">
                    <div className="tp-min-icon">{m.icon}</div>
                    <h3>{m.title}</h3>
                    <p>{m.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

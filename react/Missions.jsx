/**
 * Missions.jsx — standalone React page (no Tailwind / no UI library required).
 * Drop into any React project: import Missions from "./Missions";
 * Edit the data arrays at the top to customise content.
 */
import React, { useEffect, useRef, useState } from "react";

/* ============ DATA ============ */
const CORE_VALUES = [
  { icon: "📖", title: "Bible-Centred", desc: "Scripture is the foundation of everything we do — shaping how we live, lead and love." },
  { icon: "❤️", title: "Christ-like Love", desc: "We meet people with grace, compassion and dignity, just as Jesus did." },
  { icon: "👥", title: "Community", desc: "We grow stronger together, walking alongside one another in faith and friendship." },
  { icon: "🤝", title: "Servant Leadership", desc: "We lead by serving — humbly, faithfully and with the next generation in mind." },
  { icon: "✨", title: "Integrity", desc: "We do what is right when no one is watching, honouring God in word and deed." },
  { icon: "🌍", title: "Mission-Minded", desc: "We carry the hope of the Gospel beyond walls — into homes, schools and streets." },
];

const IDENTITY = [
  { icon: "🔥", title: "We are bold", desc: "Unashamed of the Gospel, we speak truth with courage and grace." },
  { icon: "❤️", title: "We are family", desc: "Bound by the love of Christ, we belong to one another." },
  { icon: "🌍", title: "We are sent", desc: "Called out to carry hope into every street, school and home." },
];

const ANTHEM = [
  "Acient Mantles,",
  "Falling Down",
  "Like a fire, a fire",
  "Like anointing, anointing",
  "Anointing falling down",
  "Mantles are here, are here",
  "Healing is here, here",
  "Mantles, mantles, mantles",
  "Falling down",
  "Mantles, mantles, mantles",
  "Falling down",
  "Falling down, falling down, falling down"
];


const OBJECTIVES = [
  "Academic Excellence.",
  "To Compell Souls for Christ.",
  "Church Growth through Mentorship.",
  "Loving God, Loving People.",
  "Develop locally-led, sustainable ministry in every community we serve.",
  "Mobilise prayer, giving and volunteering to fuel a movement of hope.",
];


/* ============ Inline CSS (scoped via id) ============ */
const CSS = `
#missions-page {
  --bg: hsl(40 30% 98%);
  --fg: hsl(220 15% 12%);
  --muted: hsl(220 10% 45%);
  --card: hsl(40 25% 99%);
  --border: hsl(220 15% 90%);
  --accent: hsl(28 90% 55%);
  --primary: hsl(220 80% 55%);
  --gradient-accent: linear-gradient(135deg, hsl(28 95% 60%), hsl(14 90% 55%));
  --shadow-elegant: 0 20px 60px -20px hsl(28 50% 30% / 0.25);
  --shadow-warm: 0 10px 30px -10px hsl(28 90% 55% / 0.4);
  --glass-bg: hsla(40, 25%, 99%, 0.6);
  --glass-border: hsla(220, 15%, 90%, 0.5);
  background: var(--bg); color: var(--fg);
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Arial, sans-serif;
  min-height: 100vh;
}
#missions-page[data-theme="dark"] {
  --bg: hsl(220 25% 8%); --fg: hsl(40 20% 96%); --muted: hsl(220 10% 65%);
  --card: hsl(220 22% 11%); --border: hsl(220 15% 20%);
  --glass-bg: hsla(220, 22%, 11%, 0.6); --glass-border: hsla(220, 15%, 25%, 0.5);
}
#missions-page * { box-sizing: border-box; }
#missions-page h1, #missions-page h2, #missions-page h3 { letter-spacing: -0.02em; font-weight: 600; margin: 0; }
#missions-page p { margin: 0; }
#missions-page ul { list-style: none; margin: 0; padding: 0; }
#missions-page a { color: inherit; text-decoration: none; }
.mp-container { max-width: 1100px; margin: 0 auto; padding: 0 24px; }
.mp-narrow { max-width: 780px; }
.mp-center { text-align: center; }
.mp-muted { color: var(--muted); }
.mp-gradient {
  background: var(--gradient-accent);
  -webkit-background-clip: text; background-clip: text; color: transparent;
}
.mp-eyebrow {
  font-size: .75rem; letter-spacing: 0.3em; text-transform: uppercase;
  color: var(--accent); font-weight: 600;
}
.mp-badge {
  display: inline-block; padding: .4rem 1rem;
  background: var(--card); border: 1px solid var(--border);
  border-radius: 999px; font-size: .7rem;
  letter-spacing: 0.25em; text-transform: uppercase; margin-bottom: 1.5rem;
}
.mp-nav {
  position: fixed; top: 16px; left: 0; right: 0; z-index: 50;
  display: flex; justify-content: center; pointer-events: none;
}
.mp-nav-inner {
  pointer-events: auto; display: flex; align-items: center; gap: 1.5rem;
  padding: .65rem 1.25rem;
  background: var(--glass-bg); border: 1px solid var(--glass-border);
  border-radius: 999px;
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  box-shadow: var(--shadow-elegant);
}
.mp-brand { font-weight: 700; }
.mp-brand span { color: var(--accent); }
.mp-nav-links { display: flex; gap: 1.25rem; }
.mp-nav-links a { font-size: .9rem; color: var(--muted); transition: color .2s; }
.mp-nav-links a:hover { color: var(--fg); }
.mp-toggle { background: transparent; border: 1px solid var(--border); width: 34px; height: 34px; border-radius: 999px; cursor: pointer; }
@media (max-width: 720px) { .mp-nav-links { display: none; } }

.mp-hero { position: relative; overflow: hidden; padding: 9rem 0 5rem; }
.mp-blob { position: absolute; border-radius: 50%; filter: blur(80px); pointer-events: none; }
.mp-blob-a { top: 20%; left: -120px; width: 320px; height: 320px; background: var(--accent); opacity: .25; }
.mp-blob-b { bottom: -80px; right: -120px; width: 380px; height: 380px; background: var(--primary); opacity: .15; }
.mp-hero h1 { font-size: clamp(2.25rem, 5vw, 4rem); line-height: 1.05; }
.mp-hero p { font-size: 1.1rem; color: var(--muted); margin-top: 1.25rem; max-width: 640px; margin-left: auto; margin-right: auto; }

.mp-section { padding: 4rem 0; }
.mp-section h2 { font-size: clamp(1.75rem, 3.6vw, 3rem); line-height: 1.1; }
.mp-section-head { margin-bottom: 3rem; }
.mp-section-head .mp-eyebrow { display: block; margin-bottom: 1rem; }
.mp-section-head .mp-muted { margin-top: 1rem; max-width: 540px; margin-left: auto; margin-right: auto; }

.mp-glass {
  background: var(--glass-bg); border: 1px solid var(--glass-border);
  border-radius: 24px; padding: 2.5rem;
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  box-shadow: var(--shadow-elegant);
}
.mp-aim { display: flex; gap: 2rem; align-items: flex-start; flex-wrap: wrap; }
.mp-aim-icon {
  width: 64px; height: 64px; border-radius: 18px;
  background: var(--gradient-accent); display: grid; place-items: center;
  font-size: 1.75rem; flex-shrink: 0; box-shadow: var(--shadow-warm);
}
.mp-aim-body { flex: 1; min-width: 240px; }
.mp-aim-body h2 { margin: .75rem 0; }

.mp-grid { display: grid; gap: 1.25rem; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); }
.mp-value {
  background: var(--card); border: 1px solid var(--border);
  border-radius: 20px; padding: 1.75rem; transition: all .4s ease;
}
.mp-value:hover { transform: translateY(-4px); border-color: hsl(28 90% 55% / 0.4); box-shadow: var(--shadow-elegant); }
.mp-value-icon {
  width: 48px; height: 48px; border-radius: 14px;
  background: var(--gradient-accent); display: grid; place-items: center;
  margin-bottom: 1.25rem; font-size: 1.25rem; transition: transform .4s;
}
.mp-value:hover .mp-value-icon { transform: scale(1.1) rotate(3deg); }
.mp-value h3 { font-size: 1.25rem; margin-bottom: .5rem; }
.mp-value p { color: var(--muted); font-size: .95rem; }

.mp-identity-stack { display: flex; flex-direction: column; gap: 1.5rem; max-width: 880px; margin: 0 auto; }
.mp-identity {
  background: var(--glass-bg); border: 1px solid var(--glass-border);
  border-radius: 24px; padding: 2.5rem; display: flex; gap: 2rem; flex-wrap: wrap;
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  transition: all .4s ease;
}
.mp-identity:hover { transform: translateY(-4px); box-shadow: var(--shadow-elegant); }
.mp-identity-icon {
  width: 64px; height: 64px; border-radius: 18px; flex-shrink: 0;
  background: var(--gradient-accent); display: grid; place-items: center;
  font-size: 1.75rem; box-shadow: var(--shadow-warm); transition: transform .4s;
}
.mp-identity:hover .mp-identity-icon { transform: scale(1.1); }
.mp-identity-body { flex: 1; min-width: 240px; }
.mp-identity-body h3 { font-size: clamp(1.5rem, 2.5vw, 1.875rem); margin-bottom: 1rem; }
.mp-identity-body p { font-size: 1.05rem; color: var(--muted); line-height: 1.7; white-space: pre-line; }

.mp-anthem {
  position: relative; overflow: hidden;
  background: var(--card); border: 1px solid var(--border);
  border-radius: 28px; padding: clamp(2rem, 5vw, 4rem);
  text-align: center; box-shadow: var(--shadow-elegant);
}
.mp-anthem::before, .mp-anthem::after {
  content: ''; position: absolute; border-radius: 50%;
  filter: blur(60px); opacity: .3; pointer-events: none;
}
.mp-anthem::before { top: -80px; left: -80px; width: 240px; height: 240px; background: var(--accent); }
.mp-anthem::after { bottom: -80px; right: -80px; width: 240px; height: 240px; background: var(--primary); }
.mp-quote { font-size: 4rem; color: hsl(28 90% 55% / 0.4); line-height: 1; margin: 1rem 0 1.5rem; }
.mp-anthem-lines { display: flex; flex-direction: column; gap: .75rem; max-width: 600px; margin: 0 auto; }
.mp-anthem-lines p { font-size: clamp(1.15rem, 2.2vw, 1.5rem); font-weight: 500; line-height: 1.5; }
.mp-pill {
  display: inline-block; margin-top: 2.5rem; padding: .5rem 1rem;
  background: var(--glass-bg); border: 1px solid var(--glass-border);
  border-radius: 999px; font-size: .7rem; letter-spacing: 0.25em;
  text-transform: uppercase; color: var(--muted); backdrop-filter: blur(20px);
}

.mp-obj-grid { display: grid; gap: 3rem; grid-template-columns: 1fr; }
@media (min-width: 900px) { .mp-obj-grid { grid-template-columns: 1fr 1.4fr; } }
.mp-obj-list { display: flex; flex-direction: column; gap: 1rem; }
.mp-obj {
  display: flex; gap: 1rem; align-items: flex-start;
  padding: 1.25rem; border: 1px solid var(--border);
  background: var(--card); border-radius: 16px; transition: all .3s;
}
.mp-obj:hover { border-color: hsl(28 90% 55% / 0.4); box-shadow: var(--shadow-elegant); }
.mp-obj-num {
  flex-shrink: 0; width: 36px; height: 36px; border-radius: 50%;
  background: hsl(28 90% 55% / 0.1); display: grid; place-items: center;
  color: var(--accent); font-weight: 600;
}
.mp-obj-body span { font-size: .75rem; font-family: ui-monospace, monospace; color: var(--muted); }
.mp-obj-body p { margin-top: .25rem; font-size: 1.05rem; }

.mp-footer { border-top: 1px solid var(--border); background: var(--glass-bg); backdrop-filter: blur(20px); margin-top: 4rem; }
.mp-footer-inner { display: flex; flex-direction: column; align-items: center; gap: 2rem; padding: 3.5rem 24px; }
.mp-socials { display: flex; flex-wrap: wrap; gap: .75rem; justify-content: center; }
.mp-socials a {
  display: grid; place-items: center; width: 44px; height: 44px; border-radius: 50%;
  border: 1px solid var(--border); background: var(--card); color: var(--muted);
  transition: all .3s; font-size: 1.1rem;
}
.mp-socials a:hover { transform: scale(1.1); border-color: hsl(28 90% 55% / 0.5); background: hsl(28 90% 55% / 0.1); color: var(--accent); }
.mp-foot-bottom {
  width: 100%; padding-top: 1.5rem; border-top: 1px solid var(--border);
  display: flex; flex-wrap: wrap; gap: 1rem; justify-content: space-between;
  align-items: center; font-size: .8rem; color: var(--muted);
}

.mp-reveal { opacity: 0; transform: translateY(24px); transition: opacity .8s ease, transform .8s ease; }
.mp-reveal.in { opacity: 1; transform: none; }
@media (prefers-reduced-motion: reduce) { .mp-reveal { opacity: 1; transform: none; } }
`;

/* ============ Reveal hook ============ */
function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add("in"); io.disconnect(); }
    }, { threshold: 0.1, rootMargin: "0px 0px -60px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

const Reveal = ({ children, delay = 0, className = "" }) => {
  const ref = useReveal();
  return (
    <div ref={ref} className={`mp-reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
};

/* ============ Component ============ */
export default function Missions() {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const stored = localStorage.getItem("mp-theme");
    const dark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    setTheme(stored || (dark ? "dark" : "light"));
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("mp-theme", next);
  };

  return (
    <>
      <style>{CSS}</style>
      <div id="missions-page" data-theme={theme}>
        {/* Nav */}
        <nav className="mp-nav">
          <div className="mp-nav-inner">
            <a href="#" className="mp-brand">Mission<span>SU</span></a>
            <ul className="mp-nav-links">
              <li><a href="#aim">Aim</a></li>
              <li><a href="#values">Values</a></li>
              <li><a href="#identity">Who We Are</a></li>
              <li><a href="#anthem">Anthem</a></li>
              <li><a href="#objectives">Objectives</a></li>
            </ul>
            <button className="mp-toggle" onClick={toggleTheme} aria-label="Toggle theme">
              {theme === "dark" ? "☀️" : "🌙"}
            </button>
          </div>
        </nav>

        {/* Hero */}
        <header className="mp-hero">
          <div className="mp-blob mp-blob-a" />
          <div className="mp-blob mp-blob-b" />
          <div className="mp-container mp-narrow mp-center">
            <Reveal><span className="mp-badge">Our Missions</span></Reveal>
            <Reveal delay={100}>
              <h1>Faith, hope &amp; <span className="mp-gradient">purpose</span> for every generation.</h1>
            </Reveal>
            <Reveal delay={200}>
              <p>We exist to make God's good news known to children, young people and families — and to help them grow as lifelong followers of Jesus Christ.</p>
            </Reveal>
          </div>
        </header>

        {/* Aim */}
        <section id="aim" className="mp-section">
          <div className="mp-container">
            <Reveal>
              <div className="mp-glass mp-aim">
                <div className="mp-aim-icon">🎯</div>
                <div className="mp-aim-body">
                  <p className="mp-eyebrow">Our Aim</p>
                  <h2>To see a generation transformed by the love of God.</h2>
                  <p className="mp-muted" style={{ marginTop: "1rem", fontSize: "1.05rem", lineHeight: 1.7 }}>
                    We aim to introduce children, young people and families to Jesus Christ —
                    to help them grow in their relationship with Him through prayer and the Bible,
                    and to live out their faith in their schools, homes and communities.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Values */}
        <section id="values" className="mp-section">
          <div className="mp-container">
            <div className="mp-section-head mp-center">
              <Reveal><p className="mp-eyebrow">🧭 Core Values</p></Reveal>
              <Reveal delay={100}><h2>What we <span className="mp-gradient">stand for</span>.</h2></Reveal>
              <Reveal delay={200}><p className="mp-muted">Six convictions that shape how we serve, lead and walk with one another.</p></Reveal>
            </div>
            <div className="mp-grid">
              {CORE_VALUES.map((v, i) => (
                <Reveal key={v.title} delay={i * 80}>
                  <div className="mp-value">
                    <div className="mp-value-icon">{v.icon}</div>
                    <h3>{v.title}</h3>
                    <p>{v.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Identity */}
        <section id="identity" className="mp-section">
          <div className="mp-container">
            <div className="mp-section-head mp-center">
              <Reveal><p className="mp-eyebrow">🔥 Who We Are</p></Reveal>
              <Reveal delay={100}><h2>This is what we <span className="mp-gradient">stand for</span>.</h2></Reveal>
              <Reveal delay={200}><p className="mp-muted">Not a brand. Not a programme. A people — shaped by the Gospel and sent with purpose.</p></Reveal>
            </div>
            <div className="mp-identity-stack">
              {IDENTITY.map((it, i) => (
                <Reveal key={it.title} delay={i * 100}>
                  <div className="mp-identity">
                    <div className="mp-identity-icon">{it.icon}</div>
                    <div className="mp-identity-body">
                      <h3>{it.title}</h3>
                      <p>{it.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Anthem */}
        <section id="anthem" className="mp-section">
          <div className="mp-container mp-narrow">
            <Reveal>
              <div className="mp-anthem">
                <p className="mp-eyebrow">🎵 Our Anthem</p>
                <div className="mp-quote">“</div>
                <div className="mp-anthem-lines">
                  {ANTHEM.map((line, i) => <p key={i}>{line}</p>)}
                </div>
                <div className="mp-pill">✨ Sung in one voice</div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Objectives */}
        <section id="objectives" className="mp-section">
          <div className="mp-container">
            <div className="mp-obj-grid">
              <div>
                <Reveal><p className="mp-eyebrow">🎓 Objectives</p></Reveal>
                <Reveal delay={100}><h2 style={{ marginTop: "1rem" }}>How we <span className="mp-gradient">live it out</span>.</h2></Reveal>
                <Reveal delay={200}><p className="mp-muted" style={{ marginTop: "1rem" }}>Practical commitments that turn our aim and values into action, every single day, in every community we serve.</p></Reveal>
              </div>
              <ul className="mp-obj-list">
                {OBJECTIVES.map((obj, i) => (
                  <Reveal key={i} delay={i * 80}>
                    <li className="mp-obj">
                      <div className="mp-obj-num">✓</div>
                      <div className="mp-obj-body">
                        <span>{String(i + 1).padStart(2, "0")}</span>
                        <p>{obj}</p>
                      </div>
                    </li>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="mp-footer">
          <div className="mp-footer-inner">
            <div className="mp-center">
              <h3>Walk with us</h3>
              <p className="mp-muted" style={{ marginTop: ".5rem", fontSize: ".95rem" }}>
                Follow the journey, share the hope, and stay close wherever you are.
              </p>
            </div>
           
            <div className="mp-foot-bottom">
              <p>© {new Date().getFullYear()} — For Christ. For the next generation.</p>
              <p style={{ letterSpacing: "0.2em" }}>BUILT WITH HOPE</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}

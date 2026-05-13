import { useEffect, useState } from "react";
import "../css/styles.css";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    document.documentElement.classList.toggle("dark", saved !== "light");
  }, []);

  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
      }),
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const items = document.querySelectorAll("[data-parallax]");
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      items.forEach((el) => {
        const s = parseFloat(el.dataset.parallax || "0");
        el.style.transform = `translate3d(0, ${y * s}px, 0)`;
      });
      ticking = false;
    };
    const onScroll = () => { if (!ticking) { requestAnimationFrame(update); ticking = true; } };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => {
    const r = document.documentElement;
    r.classList.toggle("dark");
    localStorage.setItem("theme", r.classList.contains("dark") ? "dark" : "light");
  };

  const update = (k) => (e) => setForm((s) => ({ ...s, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = "Please enter your name";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = "Enter a valid email";
    if (!form.subject.trim()) errs.subject = "Add a subject";
    if (!form.message.trim()) errs.message = "Write a short message";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setSent(true);
    setForm({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setSent(false), 4500);
  };

  return (
    <main>
      <header className="nav">
        <div className="nav-inner">
          <a href="/" className="brand">
            <span className="brand-mark">📖</span>
            Scripture<span className="text-gradient">Union</span>
          </a>
          <nav className="nav-links">
            <a href="/">Home</a>
            <a href="/contact" className="active">Contact</a>
          </nav>
          <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">🌙</button>
        </div>
      </header>

      <section className="contact-hero">
        <div className="orb orb-a" data-parallax="0.15" />
        <div className="orb orb-b" data-parallax="-0.18" />
        <div className="container">
          <p className="eyebrow reveal">Get in touch</p>
          <h1 className="reveal">We'd love to <span className="text-gradient-animated">hear from you</span>.</h1>
          <p className="lead reveal">Whether you'd like to partner with us, volunteer, request prayer or just say hello — our team is ready to listen.</p>
        </div>
      </section>

      <section className="section container">
        <div className="grid-3">
          {[
            { icon: "✉️", label: "Email", value: "hello@scriptureunion.org", hint: "We reply within 1–2 working days", href: "mailto:hello@scriptureunion.org", cls: "reveal-left" },
            { icon: "📞", label: "Phone", value: "+44 (0)1908 856 000", hint: "Mon–Fri · 9:00–17:00", href: "tel:+441908856000", cls: "reveal-scale" },
            { icon: "📍", label: "Visit", value: "Trinity House, Milton Keynes", hint: "By appointment", href: "https://maps.google.com/?q=Trinity+House+Milton+Keynes", cls: "reveal-right" },
          ].map((c) => (
            <a key={c.label} href={c.href} className={`glass card-lift reveal ${c.cls} channel`}>
              <div className="card-icon">{c.icon}</div>
              <p className="muted-label">{c.label}</p>
              <p className="channel-value">{c.value}</p>
              <p className="muted">{c.hint}</p>
            </a>
          ))}
        </div>
      </section>

      <section className="section container">
        <div className="form-grid">
          <form className="glass form reveal reveal-left" onSubmit={submit} noValidate>
            <h2>Send us a message</h2>
            <p className="muted">Fill in the form and we'll get back to you shortly.</p>

            <div className="form-row">
              <label>Your name
                <input type="text" value={form.name} onChange={update("name")} placeholder="Jane Doe" />
                <span className="error">{errors.name}</span>
              </label>
              <label>Email
                <input type="email" value={form.email} onChange={update("email")} placeholder="jane@example.com" />
                <span className="error">{errors.email}</span>
              </label>
            </div>

            <label>Subject
              <input type="text" value={form.subject} onChange={update("subject")} placeholder="Volunteering, prayer, partnership…" />
              <span className="error">{errors.subject}</span>
            </label>

            <label>Message
              <textarea rows="6" maxLength="1000" value={form.message} onChange={update("message")} placeholder="Tell us how we can help…" />
              <span className="error">{errors.message}</span>
            </label>

            <div className="form-foot">
              <p className="muted small">By sending this message you agree to our privacy policy.</p>
              <button type="submit" className="btn btn-primary btn-shine">Send message →</button>
            </div>

            {sent && (
              <div className="form-success">Thank you — your message is on its way. We'll be in touch soon.</div>
            )}
          </form>

          <aside className="reveal reveal-right side-stack">
            <div className="glass side-card">
              <p className="muted-label">🕒 Office hours</p>
              <ul className="hours">
                <li><span>Monday – Friday</span><span>9:00 – 17:00</span></li>
                <li><span>Saturday</span><span>10:00 – 14:00</span></li>
                <li><span>Sunday</span><span>Closed</span></li>
              </ul>
            </div>

            <div className="glass side-card no-pad">
              <iframe title="Our location" className="map" loading="lazy"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-0.7375%2C52.0405%2C-0.7115%2C52.0545&layer=mapnik" />
              <div className="side-card-body">
                <p className="strong">Trinity House</p>
                <p className="muted">Opal Drive, Milton Keynes MK15 0DF</p>
              </div>
            </div>

            <div className="glass side-card">
              <p className="strong">Follow our journey</p>
              <p className="muted">Stories, devotionals and behind-the-scenes.</p>
              <div className="socials">
                <a href="#" aria-label="Instagram">📷</a>
                <a href="#" aria-label="Facebook">📘</a>
                <a href="#" aria-label="Twitter">🐦</a>
                <a href="#" aria-label="YouTube">▶️</a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Scripture Union. All rights reserved.</p>
      </footer>
    </main>
  );
}

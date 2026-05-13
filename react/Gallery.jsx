/* React version of the gallery.
   Two ways to use this file:

   1) Zero-build: include in index.html as
        <script type="text/babel" data-presets="react" src="App.jsx"></script>
      (the provided index.html already does this — but you must remove
      script.js first, otherwise both will render into #root.)

   2) Build setup (Vite/CRA): rename to App.jsx, then:
        import { createRoot } from "react-dom/client";
        import App from "./App.jsx";
        createRoot(document.getElementById("root")).render(<App />);
*/

const { useState, useRef, useEffect, useMemo } = React;
const { motion, AnimatePresence, useMotionValue, useSpring, useTransform } = window.Motion || window.framerMotion || {};

const SAMPLE_VIDEO =
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4";

const initialItems = [
  { id: "1", type: "image", src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200", title: "Above the Clouds", caption: "Dolomites", span: "tall" },
  { id: "2", type: "image", src: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=1400", title: "Soft Geometry", caption: "Studio", span: "wide" },
  { id: "3", type: "image", src: "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=1200", title: "Liquid Chrome", caption: "Render", span: "" },
  { id: "4", type: "video", src: SAMPLE_VIDEO, title: "Motion Study", caption: "Loop", span: "tall" },
  { id: "5", type: "image", src: "https://images.unsplash.com/photo-1547234935-80c7145ec969?w=1400", title: "Sahara", caption: "Aerial", span: "wide" },
  { id: "6", type: "image", src: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200", title: "Light & Shadow", caption: "Portrait", span: "tall" },
  { id: "7", type: "image", src: "https://images.unsplash.com/photo-1542931287-023b922fa89b?w=1200", title: "Neon Rain", caption: "Tokyo", span: "" },
];

function Tile({ item, index, onOpen }) {
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 200, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), { stiffness: 200, damping: 18 });

  function onMove(e) {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
    e.currentTarget.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
    e.currentTarget.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
  }
  function onLeave() { mx.set(0); my.set(0); }

  return (
    <motion.button
      ref={ref}
      type="button"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={() => onOpen(item)}
      className={`tile ${item.span ? "span-" + item.span : ""}`}
      style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d", animation: "none", opacity: 1, transform: "none" }}
      initial={{ opacity: 0, y: 40, rotateX: -8 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: (index % 8) * 0.05, ease: [0.22, 1, 0.36, 1] }}
      whileTap={{ scale: 0.985 }}
    >
      <div className="media">
        {item.type === "image" ? (
          <img src={item.src} alt={item.title} loading="lazy" />
        ) : (
          <video src={item.src} muted loop playsInline autoPlay preload="metadata" />
        )}
      </div>
      <div className="gloss" />
      {item.type === "video" && <div className="badge">Video</div>}
      <div className="meta">
        <p className="title">{item.title}</p>
        <p className="caption">{item.caption}</p>
      </div>
    </motion.button>
  );
}

function Lightbox({ item, onClose }) {
  useEffect(() => {
    function onKey(e) { if (e.key === "Escape") onClose(); }
    if (item) {
      document.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="lightbox open"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <button className="close" onClick={onClose}>Close ✕</button>
          <motion.div
            className="frame"
            initial={{ scale: 0.9, opacity: 0, rotateX: -8 }}
            animate={{ scale: 1, opacity: 1, rotateX: 0 }}
            exit={{ scale: 0.92, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {item.type === "image"
              ? <img src={item.src} alt={item.title} />
              : <video src={item.src} controls autoPlay />}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function App() {
  const [items, setItems] = useState(initialItems);
  const [open, setOpen] = useState(null);
  const fileRef = useRef(null);

  const counts = useMemo(() => ({
    photos: items.filter(i => i.type === "image").length,
    videos: items.filter(i => i.type === "video").length,
  }), [items]);

  function onUpload(e) {
    const files = Array.from(e.target.files || []);
    const spans = ["tall", "wide", "", ""];
    const next = files.map((f, i) => ({
      id: `${Date.now()}-${i}`,
      type: f.type.startsWith("video/") ? "video" : "image",
      src: URL.createObjectURL(f),
      title: f.name.replace(/\.[^.]+$/, ""),
      caption: f.type.startsWith("video/") ? "Video" : "Photo",
      span: spans[(items.length + i) % spans.length],
    }));
    setItems(prev => [...next, ...prev]);
    if (fileRef.current) fileRef.current.value = "";
  }

  return (
    <main>
      <section className="hero">
        <div>
          <p className="eyebrow">Prism · Vol. 01</p>
          <h1>A gallery<br /><span className="grad">in three dimensions.</span></h1>
          <p className="lead">Drop in photos and videos. They snap into place, tilt with your gaze, and open into focus on click.</p>
          <div className="cta">
            <button className="btn-primary" onClick={() => fileRef.current?.click()}>Add media</button>
            <a className="btn-ghost" href="#grid">Explore gallery</a>
            <input ref={fileRef} type="file" accept="image/*,video/*" multiple hidden onChange={onUpload} />
          </div>
          <div className="stats">
            <span>{counts.photos} photos</span>
            <span className="dot" />
            <span>{counts.videos} videos</span>
          </div>
        </div>
      </section>

      <section className="collection" id="grid">
        <div className="collection-inner">
          <div className="collection-head">
            <h2>The collection</h2>
            <button className="btn-ghost" style={{ padding: "8px 16px", fontSize: 12 }} onClick={() => fileRef.current?.click()}>
              + Add more
            </button>
          </div>
          <div className="grid">
            {items.map((it, i) => <Tile key={it.id} item={it} index={i} onOpen={setOpen} />)}
          </div>
        </div>
      </section>

      <footer>Prism · Crafted with depth</footer>
      <Lightbox item={open} onClose={() => setOpen(null)} />
    </main>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);

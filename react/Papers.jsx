import { useEffect, useMemo, useRef, useState } from "react";
import "./styles.css";

const SAMPLE_PAPERS = [
  { id: "s1",  title: "Mathematics Paper 1",        subject: "Mathematics",      year: 2024, level: "A-Level", size: "1.2 MB", pages: 16, url: "#", uploadedAt: "2024-06-12" },
  { id: "s2",  title: "Mathematics Paper 2",        subject: "Mathematics",      year: 2024, level: "A-Level", size: "1.4 MB", pages: 18, url: "#", uploadedAt: "2024-06-12" },
  { id: "s3",  title: "Pure Mathematics",           subject: "Mathematics",      year: 2023, level: "A-Level", size: "980 KB", pages: 14, url: "#", uploadedAt: "2023-11-02" },
  { id: "s4",  title: "Physics Mechanics",          subject: "Physics",          year: 2024, level: "A-Level", size: "2.1 MB", pages: 22, url: "#", uploadedAt: "2024-05-30" },
];

const bytes = (n) =>
  n < 1024 ? `${n} B` : n < 1024 * 1024 ? `${(n / 1024).toFixed(0)} KB` : `${(n / 1024 / 1024).toFixed(1)} MB`;

const Icon = {
  File: () => (<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>),
  Download: () => (<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>),
  Check: () => (<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="9 12 12 15 16 10"/></svg>),
  Trash: () => (<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-2 14a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>),
  Upload: () => (<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>),
  Search: () => (<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>),
};

export default function Papers() {
  const [papers, setPapers] = useState(SAMPLE_PAPERS);
  const [query, setQuery] = useState("");
  const [subject, setSubject] = useState("All");
  const [downloading, setDownloading] = useState({});
  const [dragOver, setDragOver] = useState(false);
  const fileRef = useRef(null);

  const subjects = useMemo(
    () => ["All", ...Array.from(new Set(papers.map((p) => p.subject))).sort()],
    [papers]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return papers.filter((p) => {
      if (subject !== "All" && p.subject !== subject) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.subject.toLowerCase().includes(q) ||
        String(p.year).includes(q) ||
        p.level.toLowerCase().includes(q)
      );
    });
  }, [papers, query, subject]);

  function handleFiles(files) {
    if (!files) return;
    const newOnes = Array.from(files).map((file) => {
      const url = URL.createObjectURL(file);
      const base = file.name.replace(/\.[^.]+$/, "");
      return {
        id: `u_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        title: base,
        subject: "Uploaded",
        year: new Date().getFullYear(),
        level: file.type.includes("pdf") ? "PDF" : "File",
        size: bytes(file.size),
        url,
        uploadedAt: new Date().toISOString().slice(0, 10),
        uploaded: true,
      };
    });
    setPapers((prev) => [...newOnes, ...prev]);
  }

  function handleDownload(p) {
    setDownloading((s) => ({ ...s, [p.id]: "loading" }));
    setTimeout(() => {
      const a = document.createElement("a");
      a.href = p.url;
      a.download = `${p.title}.pdf`;
      if (p.url === "#") a.removeAttribute("download");
      document.body.appendChild(a);
      a.click();
      a.remove();
      setDownloading((s) => ({ ...s, [p.id]: "done" }));
      setTimeout(() => setDownloading((s) => ({ ...s, [p.id]: "idle" })), 1600);
    }, 700);
  }

  function removePaper(id) {
    setPapers((prev) => {
      const p = prev.find((x) => x.id === id);
      if (p?.uploaded && p.url.startsWith("blob:")) URL.revokeObjectURL(p.url);
      return prev.filter((x) => x.id !== id);
    });
  }

  useEffect(() => () => {
    papers.forEach((p) => {
      if (p.uploaded && p.url.startsWith("blob:")) URL.revokeObjectURL(p.url);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <main className="page">
      <section className="hero">
        <div className="hero-glow" aria-hidden />
        <div className="container" style={{ paddingTop: 96, paddingBottom: 56, position: "relative" }}>
          <p className="eyebrow">Library</p>
          <h1 className="title">Past <span className="grad">Papers</span></h1>
          <p className="lede">Browse, share, and download past exam papers. Upload your own PDFs to add them to the library.</p>
        </div>
      </section>

      <section className="container section">
        <div
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => { e.preventDefault(); setDragOver(false); handleFiles(e.dataTransfer.files); }}
          className={`glass dropzone ${dragOver ? "drag" : ""}`}
        >
          <div className="dz-inner">
            <div className="dz-icon"><Icon.Upload /></div>
            <h2 className="h2">Upload past papers</h2>
            <p className="muted">Drag &amp; drop PDFs here, or click to choose files. Multiple files supported.</p>
            <button onClick={() => fileRef.current?.click()} className="btn btn-primary btn-shine">
              <Icon.Upload /> Choose files
            </button>
            <input ref={fileRef} type="file" multiple accept=".pdf,application/pdf" hidden
              onChange={(e) => handleFiles(e.target.files)} />
          </div>
        </div>
      </section>

      <section className="container section">
        <div className="filters">
          <div className="search">
            <Icon.Search />
            <input value={query} onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title, subject, year…" />
          </div>
          <div className="chips">
            {subjects.map((s) => (
              <button key={s} onClick={() => setSubject(s)}
                className={`chip ${subject === s ? "active" : ""}`}>{s}</button>
            ))}
          </div>
        </div>
        <p className="muted small" style={{ marginTop: 14 }}>
          Showing {filtered.length} of {papers.length} papers
        </p>
      </section>

      <section className="container section" style={{ paddingBottom: 56 }}>
        <div className="grid">
          {filtered.map((p) => {
            const st = downloading[p.id] || "idle";
            return (
              <article key={p.id} className="card glass">
                <div className="card-top">
                  <div className="card-icon"><Icon.File /></div>
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <h3 className="card-title">{p.title}</h3>
                    <p className="card-meta">{p.subject} · {p.level} · {p.year}</p>
                  </div>
                  {p.uploaded && (
                    <button className="remove" onClick={() => removePaper(p.id)} aria-label="Remove">
                      <Icon.Trash />
                    </button>
                  )}
                </div>
                <div className="tags">
                  <span className="tag">{p.size}</span>
                  {p.pages && <span className="tag">{p.pages} pages</span>}
                  <span className="tag">{p.uploadedAt}</span>
                </div>
                <button className="dl-btn btn-shine" disabled={st === "loading"} onClick={() => handleDownload(p)}>
                  <span className={`dl-state ${st === "idle" ? "" : "hidden"}`}><Icon.Download /> Download</span>
                  <span className={`dl-state ${st === "loading" ? "" : "hidden"}`}><span className="spinner" /> Preparing…</span>
                  <span className={`dl-state ${st === "done" ? "" : "hidden"}`}><Icon.Check /> Ready</span>
                </button>
              </article>
            );
          })}
        </div>
        {filtered.length === 0 && <div className="glass empty" style={{ marginTop: 16 }}>No papers match your search.</div>}
      </section>
    </main>
  );
}

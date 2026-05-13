// Past Papers — vanilla JS
const SAMPLE_PAPERS = [
  { id: "s1",  title: "Mathematics Paper 1",        subject: "Mathematics",      year: 2024, level: "A-Level", size: "1.2 MB", pages: 16, url: "#", uploadedAt: "2024-06-12" },
  { id: "s2",  title: "Mathematics Paper 2",        subject: "Mathematics",      year: 2024, level: "A-Level", size: "1.4 MB", pages: 18, url: "#", uploadedAt: "2024-06-12" },
  { id: "s3",  title: "Pure Mathematics",           subject: "Mathematics",      year: 2023, level: "A-Level", size: "980 KB", pages: 14, url: "#", uploadedAt: "2023-11-02" },
  { id: "s4",  title: "Physics Mechanics",          subject: "Physics",          year: 2024, level: "A-Level", size: "2.1 MB", pages: 22, url: "#", uploadedAt: "2024-05-30" },
  { id: "s5",  title: "Physics Electromagnetism",   subject: "Physics",          year: 2023, level: "A-Level", size: "1.7 MB", pages: 20, url: "#", uploadedAt: "2023-10-18" },
  { id: "s6",  title: "Chemistry Organic",          subject: "Chemistry",        year: 2024, level: "A-Level", size: "1.9 MB", pages: 24, url: "#", uploadedAt: "2024-04-09" },
];

const state = {
  papers: [...SAMPLE_PAPERS],
  query: "",
  subject: "All",
  downloading: {}, // id -> "idle" | "loading" | "done"
};

const $ = (s) => document.querySelector(s);
const grid = $("#grid");
const empty = $("#empty");
const countEl = $("#count");
const subjectsEl = $("#subjects");
const searchInput = $("#search");
const dropzone = $("#dropzone");
const fileInput = $("#fileInput");

function bytes(n) {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(0)} KB`;
  return `${(n / 1024 / 1024).toFixed(1)} MB`;
}

function uniqueSubjects() {
  return ["All", ...Array.from(new Set(state.papers.map((p) => p.subject))).sort()];
}

function filtered() {
  const q = state.query.trim().toLowerCase();
  return state.papers.filter((p) => {
    if (state.subject !== "All" && p.subject !== state.subject) return false;
    if (!q) return true;
    return (
      p.title.toLowerCase().includes(q) ||
      p.subject.toLowerCase().includes(q) ||
      String(p.year).includes(q) ||
      p.level.toLowerCase().includes(q)
    );
  });
}

function fileIconSvg() {
  return `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>`;
}
function downloadIconSvg() {
  return `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`;
}
function checkIconSvg() {
  return `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="9 12 12 15 16 10"/></svg>`;
}
function trashIconSvg() {
  return `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-2 14a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>`;
}

function renderSubjects() {
  subjectsEl.innerHTML = uniqueSubjects()
    .map((s) => `<button class="chip ${s === state.subject ? "active" : ""}" data-subject="${s}">${s}</button>`)
    .join("");
  subjectsEl.querySelectorAll(".chip").forEach((b) => {
    b.addEventListener("click", () => {
      state.subject = b.dataset.subject;
      render();
    });
  });
}

function render() {
  renderSubjects();
  const list = filtered();
  countEl.textContent = `Showing ${list.length} of ${state.papers.length} papers`;
  empty.hidden = list.length !== 0;
  grid.innerHTML = list
    .map((p) => {
      const st = state.downloading[p.id] || "idle";
      return `
      <article class="card glass" data-id="${p.id}">
        <div class="card-top">
          <div class="card-icon">${fileIconSvg()}</div>
          <div style="min-width:0;flex:1">
            <h3 class="card-title">${p.title}</h3>
            <p class="card-meta">${p.subject} · ${p.level} · ${p.year}</p>
          </div>
          ${p.uploaded ? `<button class="remove" data-remove="${p.id}" aria-label="Remove">${trashIconSvg()}</button>` : ""}
        </div>
        <div class="tags">
          <span class="tag">${p.size}</span>
          ${p.pages ? `<span class="tag">${p.pages} pages</span>` : ""}
          <span class="tag">${p.uploadedAt}</span>
        </div>
        <button class="dl-btn btn-shine" data-download="${p.id}" ${st === "loading" ? "disabled" : ""}>
          <span class="dl-state ${st === "idle" ? "" : "hidden"}">${downloadIconSvg()} Download</span>
          <span class="dl-state ${st === "loading" ? "" : "hidden"}"><span class="spinner"></span> Preparing…</span>
          <span class="dl-state ${st === "done" ? "" : "hidden"}">${checkIconSvg()} Ready</span>
        </button>
      </article>`;
    })
    .join("");

  grid.querySelectorAll("[data-download]").forEach((b) => {
    b.addEventListener("click", () => download(b.dataset.download));
  });
  grid.querySelectorAll("[data-remove]").forEach((b) => {
    b.addEventListener("click", () => removePaper(b.dataset.remove));
  });
}

function download(id) {
  const p = state.papers.find((x) => x.id === id);
  if (!p) return;
  state.downloading[id] = "loading";
  render();
  setTimeout(() => {
    const a = document.createElement("a");
    a.href = p.url;
    a.download = `${p.title}.pdf`;
    if (p.url === "#") a.removeAttribute("download");
    document.body.appendChild(a);
    a.click();
    a.remove();
    state.downloading[id] = "done";
    render();
    setTimeout(() => { state.downloading[id] = "idle"; render(); }, 1600);
  }, 700);
}

function removePaper(id) {
  const p = state.papers.find((x) => x.id === id);
  if (p && p.uploaded && p.url.startsWith("blob:")) URL.revokeObjectURL(p.url);
  state.papers = state.papers.filter((x) => x.id !== id);
  render();
}

function handleFiles(files) {
  if (!files || !files.length) return;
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
  state.papers = [...newOnes, ...state.papers];
  render();
}

// Events
searchInput.addEventListener("input", (e) => { state.query = e.target.value; render(); });
$("#chooseBtn").addEventListener("click", () => fileInput.click());
fileInput.addEventListener("change", (e) => handleFiles(e.target.files));

["dragenter", "dragover"].forEach((evt) =>
  dropzone.addEventListener(evt, (e) => { e.preventDefault(); dropzone.classList.add("drag"); })
);
["dragleave", "drop"].forEach((evt) =>
  dropzone.addEventListener(evt, (e) => { e.preventDefault(); dropzone.classList.remove("drag"); })
);
dropzone.addEventListener("drop", (e) => handleFiles(e.dataTransfer.files));

window.addEventListener("beforeunload", () => {
  state.papers.forEach((p) => {
    if (p.uploaded && p.url.startsWith("blob:")) URL.revokeObjectURL(p.url);
  });
});

render();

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

// Theme toggle ------------------------------------------------------------
(function () {
  const root = document.documentElement;
  const saved = localStorage.getItem("theme");
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  root.setAttribute('data-theme', saved || (prefersDark ? 'dark' : 'light'));

  const btn = document.getElementById("themeToggle");
  if (btn) {
    btn.addEventListener("click", () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem("theme", next);
    });
  }
})();

// Reveal on scroll --------------------------------------------------------
(function () {
  const els = document.querySelectorAll(".reveal");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
  );
  els.forEach((el) => io.observe(el));
})();

// Parallax ---------------------------------------------------------------
(function () {
  const items = document.querySelectorAll("[data-parallax]");
  if (!items.length) return;
  let ticking = false;
  function update() {
    const y = window.scrollY;
    items.forEach((el) => {
      const speed = parseFloat(el.dataset.parallax || "0");
      el.style.transform = `translate3d(0, ${y * speed}px, 0)`;
    });
    ticking = false;
  }
  window.addEventListener("scroll", () => {
    if (!ticking) {
      requestAnimationFrame(update);
      ticking = true;
    }
  }, { passive: true });
  update();
})();

// Footer year ------------------------------------------------------------
const yr = document.getElementById("year");
if (yr) yr.textContent = new Date().getFullYear();

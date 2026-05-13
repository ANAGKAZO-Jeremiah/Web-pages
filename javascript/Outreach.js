(() => {
  const root = document.documentElement;

  // Theme toggle (persisted)
  const themeToggle = document.getElementById('themeToggle');
  const stored = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  if (stored === 'dark' || (!stored && prefersDark)) root.classList.add('dark');
  themeToggle.addEventListener('click', () => {
    root.classList.toggle('dark');
    localStorage.setItem('theme', root.classList.contains('dark') ? 'dark' : 'light');
  });

  // Desktop dropdowns
  const dropdowns = document.querySelectorAll('.has-sub');
  dropdowns.forEach((d) => {
    const btn = d.querySelector('.tab-btn');
    d.addEventListener('mouseenter', () => openDropdown(d));
    d.addEventListener('mouseleave', () => closeDropdown(d));
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = d.classList.contains('open');
      closeAllDropdowns();
      if (!isOpen) openDropdown(d);
    });
  });
  document.addEventListener('click', closeAllDropdowns);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeAllDropdowns(); closeMobile(); }
  });
  function openDropdown(d) { d.classList.add('open'); d.querySelector('.tab-btn')?.setAttribute('aria-expanded', 'true'); }
  function closeDropdown(d) { d.classList.remove('open'); d.querySelector('.tab-btn')?.setAttribute('aria-expanded', 'false'); }
  function closeAllDropdowns() { dropdowns.forEach(closeDropdown); }

  // Mobile menu
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  menuToggle.addEventListener('click', openMobile);
  mobileMenu.addEventListener('click', (e) => { if (e.target.closest('[data-close]')) closeMobile(); });
  function openMobile() {
    mobileMenu.hidden = false;
    requestAnimationFrame(() => mobileMenu.classList.add('open'));
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }
  function closeMobile() {
    mobileMenu.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    setTimeout(() => { mobileMenu.hidden = true; }, 250);
  }

  // Mobile sub-tabs accordion
  document.querySelectorAll('.m-has-sub .m-tab').forEach((btn) => {
    btn.addEventListener('click', () => btn.parentElement.classList.toggle('open'));
  });

  // Footer year
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
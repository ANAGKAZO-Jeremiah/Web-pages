document.addEventListener("DOMContentLoaded", () => {
  
  // ===== Reveal-on-scroll =====
const io = new IntersectionObserver(
  (entries) => entries.forEach(e => e.isIntersecting && e.target.classList.add('is-visible')),
  { threshold: 0.15 }
);
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// ===== Navbar scroll state =====
const nav = document.getElementById('nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 20);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ===== Mobile drawer =====
const burger = document.getElementById('burger');
const drawer = document.getElementById('drawer');
burger.addEventListener('click', () => {
  const open = drawer.classList.toggle('open');
  burger.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
});
// Close drawer when clicking a link
drawer.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => {
    drawer.classList.remove('open');
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  })
);

  /* ── Data ───────────────────────────────────────────────── */
  
  const PASTORS = [
    { image: ".../pics/P. Shila.jpeg", name: "Pastor Auma Shillah",  bio: "Shes a dedicated servant of God who has served Anagkazo eversince her S1, our Chaiperson from 2025-2026, Thank you for everything.", email: "samuel@church.org" },
    { image: ".../pics/P. Kwagz.jpeg", name: "Pastor Kwagala Dina",  bio: "Shes has been a loyal servant of God in Anagkazo, our Assisant Chairperson from 2025-2026.", email: "joseph@church.org" },
    { image: ".../pics/Shabz 2.jpeg", name: "Pastor Shabamukama Judith", bio: "She is the CEO Anagkazo Outreach International, she has reached out to many hearts in the community and stil serving God since 2020, Pastor Judith.", email: "shabamukamajudith@gmail.com" },
    { image: ".../pics/P. Elley 2.jpeg", name: "Pastor Elly Nakagimu",  bio: "She has walked along a path of faith, mentorship and discipleship on guiding others and the next generation.", email: "daniel@church.org" },
    { image: ".../pics/P.Shaki.jpeg", name: "Pastor Shakira Kobusingye",  bio: "She reaches out to those in need, providing support and guidance in the outreach programmes and has lead Choir from 2025-2026.", email: "rebecca@church.org" },
    { image: ".../pics/p Patricia.jpeg", name: "Pastor Patricia Nagadya ",  bio: "Shes a Pastor who has served the Minisrty with alot of passion and dedication to her works of ministry, May the good Lord bless her.", email: "timothy@church.org" },
    { image: "P Abbey.jpeg", name: "Pastor Abbey Maria", bio: "She served as Pastor protocol, her service was full of passion and humility. We bless the Lord for her distinguished knowledge She exhibited towards her Ministry at school in the Fellowship.", email: "emmanuel@church.org" },
    { image: "P.AREM.jpeg", name: "Pastor Arem Elisha",  bio: "He is a pastor who oversees the spiritual growth and development of the people and has risen up a great generation of the next Ministers.", email: "isaac@church.org" },
    { image: "P.Alemi.jpeg", name: "Pastor Alemi Daniel", bio: "He has lead the church like a true General of God, he has compelled many souls to ministry and has turned them into great men of God, Thank You Pastor Alemi for your great works.", email: "ruth@church.org" },
    { image: "P.Sherinah.jpeg", name: "Pastor Ayebare Sherinah ", bio: "Shes the youngest Pastor in Anagkazo and is known for her vibrant personality and dedication to the Lord.", email: "andrew@church.org" },
    { image: "P.Maria.jpeg", name: "Pastor Nassali Maria", bio: "Shes a passionate pastor who is dedicated to serving the Lord and the community of Anagkazo.", email: "miriam@church.org" },
    { image: "P.Agatha.jpeg", name: "Pastor Nakisikwe Agatha", bio: "Shes a Pastor who has served in the capacity of a spiritual leader and various sectors of Anagakzo.", email: "david@church.org" },
    { image: "P.Evelyn.jpeg", name: "Pastor Evelyn", bio: "Shes a Pastor of the Anagkazo Media Team from 2024-2025, We thank her for her works in the department.", email: "david@church.org" },
    { image: "WhatsApp Image 2026-04-24 at 11.43.22 PM.jpeg", name: "Pastor Terisah", bio: "Shes a Mama who has served the Anagkazo community with love, discipline,passion and consistency.", email: "peter@church.org" },
    { image: "WhatsApp Image 2026-05-05 at 6.13.18 PM (1).jpeg", name: "Pastor Mugiasha Kern", bio: "She was the Chairperson of Anagkazo Eagles Fellowship from 2022-2023, she has taken care of the members and natured them in faith of God, May God bless her works.", email: "peter@church.org" },
    { image: "P. Jacinta.jpeg", name: "Pastor Nabirye Jacinta", bio: "Shes a Pastor that has served as our Assistant Chairperson from 2024-2025, May the goood LORD bless her.", email: "peter@church.org" },
    { image: "P. Ruth.jpeg", name: "Pastor Ruth Nikorworth", bio: "She has shepherded the  congregation with passionate preaching and a heart for the working in Gods Minstry since 2022, Thank You Pr. Ruth for your service.", email: "peter@church.org" },
    { image: "P Anita.jpeg", name: "Pastor Anita Nansukasa ", bio: "SHe has empowered people to discover their calling through fellowship, leadership training and spiritual formation.", email: "hannah@church.org" },
    { image: "P. POLYN.jpeg", name: "Pastor Namuli Paulin", bio: "She has served God with all her heart and compelled many people to follow the Wor d of God in every moring Glory from 2024-2025, Thank You Pauline for everything.", email: "peter@church.org" },
    { image: "P.Ethel.jpeg", name: "Pastor Nakimuli Ethel", bio: "She is the Head of Divine Epistles Books Publication and has served the church with dedication and passion, leading various ministries and initiatives.", email: "peter@church.org" },
    { image: "WhatsApp Image 2026-05-05 at 6.28.36 PM.jpeg", name: "Pastor  Ainesasi Stacia", bio: "She was the Head Events Department and has tought and preached the word of God through her ministrial works since 2024 - 2025.", email: "peter@church.org" },
    { image: "P. Marion.jpeg", name: "Pastor Adero Marion", bio: "She has been a passionate Pastor in her days of minstry and has lead the church to greater paths and doors, Thank you for your works ", email: "peter@church.org" },
    { image: "P. Petronella.jpeg", name: "Pastor Nakalembe Petronella", bio: "She has bridged the gap in Ministry, guiding young professionals in faith and purpose.", email: "solomon@church.org" },
    { image: "P.KIntu.jpeg", name: "Pastor Kintu Enoch Martin and Mama Rachel", bio: "He is among the first Pastors to serve in Anagkazo since 2016 until date, he served with Papa Frank and together bulit Anagkazo that has caused a great imapact in the Anagkzo Community.", email: "peter@church.org" },
    { image: "WhatsApp Image 2026-05-05 at 6.13.18 PM.jpeg", name: "Pastor Patience", bio: "She has been a great and powerful Mama who has lead the church through preaching the Word Of God.", email: "lydia@church.org" },
    { image: "WhatsApp Image 2026-05-05 at 6.13.19 PM.jpeg", name: "Pastor Vicky", bio: "She is a Mama who has lead the Sunday School of Anagkazo and natured them into soliders of God, May the God Lord Bless her for her great works.", email: "peter@church.org" },
    { image: "WhatsApp Image 2026-05-05 at 6.13.19 PM (1).jpeg", name: "Pastor  Jacinta", bio: "She has been a passinate Mama in the ministryof Anagkazo.", email: "peter@church.org" },
    { image: "WhatsApp Image 2026-05-05 at 6.13.19 PM (2).jpeg", name: "Pastor Innocent", bio: "She has been a dedicated Pastor in the ministry of Anagkazo.", email: "peter@church.org" },
    { image: "WhatsApp Image 2026-05-05 at 6.13.21 PM.jpeg", name: "Pastor Maria", bio: "She was the Assistant Head of Protocol 2024-2025, she has served God with dedication and uplifted many people towards the Kingdom of God.", email: "peter@church.org" },
    { image: "WhatsApp Image 2026-05-05 at 6.13.19 PM (3).jpeg", name: "Pastor Victoria Powers", bio: "She was the Sunday School Pastor from 2022-2023, she has taken care of the Sunday School Babies and natured them in faith of God.", email: "peter@church.org" },
    { image: "WhatsApp Image 2026-05-05 at 6.23.50 PM (1).jpeg", name: "Pastor Stacy", bio: "She was the Choir Head 2023-2024, who had served God deligently with all her Heart.", email: "peter@church.org" },
    { image: "WhatsApp Image 2026-05-05 at 6.28.37 PM.jpeg", name: "Pastor Oliva Powers", bio: "She was the Chairperson of Anagkazo Eagles Feloowship from 2022-2023, she has taken care of the members and natured them in faith of God, May God bless her works.", email: "peter@church.org" },
    { image: "WhatsApp Image 2026-05-05 at 6.28.38 PM.jpeg", name: "Pastor Celine", bio: "She has served the church with dedication and passion, leading various ministries and initiatives.", email: "peter@church.org" },
    ];

  const LEADERS = [
    { image: "P.Gratitude.jpeg", name: "Papa Gratitude Issac (Choir Papa)", role: "Women's Ministry Lead", bio: "He is a Choir Papa has natured the choir and built them for praise and worship sessions.", email: "grace@church.org" },
    { image: "P.Salm.jpeg", name: "Mama Salm Sanyu (Choir Mama)", role: "Children's Ministry Director", bio: "She has lead the Choir with discipline and consistent prayer .", email: "esther@church.org" },
    { image: "P.Everest.jpeg", name: "Komagum Everest (Head of Intercessors) ", role: "Worship Director", bio: "He has intercessed for the church and the Anagkazo community, May the good bless him for his works.", email: "patience@church.org" },
    { image: "P Genevi.jpeg", name: "Nambasalizi Genevive (Head Of Ushers)", role: "Missions & Outreach", bio: "She has lead the ushering team with consistency and fasting for the ministry.", email: "john@church.org" },
    { image: "P Karen.jpeg", name: "Nkinzi Karen (Head Of Media)", role: "Men's Ministry Lead", bio: "She has lead the Media Team with dedication and passion plus consistent prayer.", email: "stephen@church.org" },
    { image: "P. Gift.jpeg", name: "Administrator Gift", bio: "She has served being an Administrator from 2023-2024 with passion and dedication in her days of Ministry.", email: "peter@church.org" },
    { image: "P. Faith.jpeg", name: "Mama Nalule Faith", bio: "She served inchoir has a true minister from 2016-2017 and has continued to serve with consistency.", email: "peter@church.org" },
    { image: "P. Joan.jpeg", name: "Mama Joan", bio: "She was a former choir member who prasied God to the highest peak of her voice, May God bless her angelic voice.", email: "peter@church.org" },
    { image: "P. Juliet.jpeg", name: "Nakakembo Juliet Angel (Head Of Watchers)", role: "Youth Ministry Coordinator", bio: "We thank God for her service and determination in Ministry.", email: "amara@church.org" },
    { image: "P Jovia.jpeg", name: "Nakimuli Jovia (Head Of Dancers)", role: "Prayer Ministry Lead", bio: "She has lead the dance team with dedication and passion, making the church more vibrant and feel at home.", email: "mark@church.org" },
   { image: "P.Bridget.jpeg", name: "Mama Bridget", role: "Prayer Ministry Lead", bio: "She was the former Head Of Hospitality Department, She also served in many sectors in church, May God bless her works in the future.", email: "mark@church.org" },
  ];

  const FORMER = [
    { image: "P Renny.jpeg", name: "Mama Renny", role: "Former Head of Discipleship", bio: "Head Of Machines Department from 2018 to 2019, She has served this department with love and dedication.", email: "francis@church.org" },
    { image: "WhatsApp Image 2026-04-30 at 1.40.39 PM (1).jpeg", name: "Papa Kendrick", role: "Former Head of Women's Ministry", bio: "Former Head Of Machines Department from 2024 to 2025, he has been a hardworking man from the day he started serving God.", email: "dorothy@church.org" },
    { image: "P. Stir Up.jpeg", name: "Sunday School Choir ", role: "Former Head of Children's Ministry", bio: "This was our Sunday School Choir from 2024 to 2025 leading the young children in worship.", email: "agnes@church.org" },
    { image: "P.Jamal.jpeg", name: "Papa Jamal Ssempijja", role: "Former Head of Worship", bio: " Former Head of Machines Department from 2017 to 2024.He served in this department for many years as a loyal solider of God.", email: "patrick@church.org" },
   ];

  const DEPARTMENTS = [
    { tag: "Sundays", image: "WhatsApp Image 2025-12-12 at 12.16.35 PM.jpeg", title: "Praise and Worship", description: "The voice of the congregation in adoration and thanksgiving, SInging like angels and praising in the Glory of God." },
    { tag: "Discipleship and Foundational Classes", image: "Bible study.jpeg", title: "Discipleship & Foundational Classes", description: "These are classes that lay the foundation for Christian growth and understanding." },
    { tag: "Community", image: "outreach.jpeg", title: "Outreach & Missions", description: "Mobilizing the church beyond our walls — feeding programs, prison ministry, medical camps and global partnerships." },
    { tag: "Welcome", image: "WhatsApp Image 2026-04-20 at 7.45.35 PM.jpeg", title: "Hospitality & Ushering", description: "Meet the people who make every guest feel like family and welcomed." },
  ];

  function normalizeImage(src) {
    if (!src) return src;
    if (src.startsWith('../pics/')) return src;
    if (src.startsWith('.../pics/')) return src.replace('.../pics/', '../pics/');
    return `../pics/${src}`;
  }

  /* ── SVG icons ──────────────────────────────────────────── */
  const mailIcon = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>`;
  const arrowIcon = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`;

  /* ── Render helpers ─────────────────────────────────────── */
  function leaderCard(l, delay) {
    return `
      <article class="leader-card reveal" style="transition-delay:${delay}ms">
        <div class="thumb">
          <img src="${normalizeImage(l.image)}" alt="${l.name}" loading="lazy">
          <div class="overlay"></div>
          <div class="info">
            <h3>${l.name}</h3>
          </div>
        </div>
        <div class="body">
          <p class="bio">${l.bio}</p>
          <a href="mailto:${l.email}" class="email-link">${mailIcon} Get in touch</a>
        </div>
      </article>`;
  }

  function renderSection(container, label, title, subtitle, data) {
    let html = `
      <div class="section-header reveal">
        <div>
          <p class="label">${label}</p>
          <h2>${title}</h2>
        </div>
        <p class="subtitle">${subtitle}</p>
      </div>
      <div class="leaders-grid">`;
    data.forEach((l, i) => { html += leaderCard(l, i * 60); });
    html += `</div>`;
    container.innerHTML = html;
    container.querySelectorAll(".reveal").forEach((el) => io.observe(el));
  }

  /* ── Mount sections ─────────────────────────────────────── */
  renderSection(
    document.getElementById("pastors"),
    "01 — Pastors", "Our Pastors",
    "Called to shepherd, preach and walk with the congregation through every season.",
    PASTORS
  );
  renderSection(
    document.getElementById("leaders"),
    "02 — Leaders", "Ministry Leaders",
    "Dedicated servants who lead departments and drive the mission forward every week.",
    LEADERS
  );
  renderSection(
    document.getElementById("former"),
    "03 — Former Heads", "Former Heads of Department",
    "Faithful pioneers whose legacy continues to shape the ministries they built.",
    FORMER
  );

  /* ── Departments ────────────────────────────────────────── */
  const deptEl = document.getElementById("departments");
  let deptHTML = `
    <div class="section-header reveal">
      <div>
        <p class="label">04 — Departments</p>
        <h2>Where ministry happens</h2>
      </div>
      <p class="subtitle">Every department is a doorway to belong, serve and grow. Find your place in the body.</p>
    </div>
    <div class="dept-grid">`;
  DEPARTMENTS.forEach((d, i) => {
    deptHTML += `
      <article class="dept-card reveal" style="transition-delay:${i * 100}ms">
        <div class="img">
          <img src="${normalizeImage(d.image)}" alt="${d.title}" loading="lazy">
          <span class="tag">${d.tag}</span>
        </div>
        <div class="content">
          <h3>${d.title}</h3>
          <p>${d.description}</p>
          <a href="#join" class="link">Join this team ${arrowIcon}</a>
        </div>
      </article>`;
  });
  deptHTML += `</div>`;
  deptEl.innerHTML = deptHTML;
  deptEl.querySelectorAll(".reveal").forEach((el) => io.observe(el));
});


// ===== Keyboard a11y for submenus =====
document.querySelectorAll('.has-sub > .nav__link').forEach(link => {
  link.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      link.parentElement.classList.toggle('focus-open');
      const sub = link.parentElement.querySelector('.submenu');
      if (sub) sub.style.opacity = sub.style.opacity === '1' ? '' : '1';
    }
  });
});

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

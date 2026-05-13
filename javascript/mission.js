/* =========================================================
   Missions page — vanilla JS
   Edit the data arrays below to customise content.
   ========================================================= */

   // ===== Year =====
document.getElementById('year').textContent = new Date().getFullYear();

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

// ===== Reveal-on-scroll =====
const io = new IntersectionObserver(
  (entries) => entries.forEach(e => e.isIntersecting && e.target.classList.add('is-visible')),
  { threshold: 0.15 }
);
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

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

const CORE_VALUES = [
  { icon: "📖", title: "Bible-Centred", desc: "Scripture is the foundation of everything we do — shaping how we live, lead and love." },
  { icon: "❤️", title: "Christ-like Love", desc: "We meet people with grace, compassion and dignity, just as Jesus did." },
  { icon: "👥", title: "Community", desc: "We grow stronger together, walking alongside one another in faith and friendship." },
  { icon: "🤝", title: "Servant Leadership", desc: "We lead by serving — humbly, faithfully and with the next generation in mind." },
  { icon: "✨", title: "Integrity", desc: "We do what is right when no one is watching, honouring God in word and deed." },
  { icon: "🌍", title: "Mission-Minded", desc: "We carry the hope of the Gospel beyond walls — into homes, schools and streets." },
];

const IDENTITY = [
  { 
    icon: "🌍", 
    title: "Evangelism", 
    desc:
     "This is the foundation of our mission, the nature of evangelism that we are focusing on is called retention Evangelism, this is practiced via family set ups and G12 Model by both family and associate student pastors, the essence of LUKE 14:23 is more of evangelism, the first step to anagkazo is invitation, inviting friends, relatives to church" 
  },

  { 
    icon: "❤️",
    title: "Discipleship",
    desc: "We believe discipleship is a powerful tool for transformation and long-term impact, we are intentional when it comes to making disciples, our discipleship programmes are clustered into three levels. That is Foundational classes, Mentorship 1 and 2 classes and at the end, they will get a Ministrial Certificate." 
  },

  {
     icon: "🙏",
      title: "Consistent Prayer",
      desc: "Anagkazo Eagles Fellowship just as any other Holy Spirit filled fellowship was established on the foundation of prayer, many testimonies have emerged as a result of prayer, our pioneers have strong testimonies about prayer, special thanks to Pastor Emma Mutabaali and his Team those of Papa Prosper who used to pray serious prayers in the gardens that later on the school purchased and now that was made to be our official place of worship, we currently call them the Anagkazo Grounds, the tree where we used to Conduct our Lunch Hours from since we were not many in 2017, 2018, 2019, 2020, 2021 is now called the Anagkazo tree, Many testimonies have been achieved when young ones go and pray on the grounds."
     },

  { 
    icon: "📚",
    title: "Academic Excellence/ Social Economics",
     desc: "As a fellowship we highly honor knowledge and amongst the messages we are highly graced to preach about is academic excellence, we value excellence in all aspects of life because through it, its one way to get introduced to the seven spheres of influence. We recognize the world of the cooperates, most of our People are out there working in different professions, different walks of life but greatly influencing many others inline with professionalism and Christian way of living. This fellowship continues to encourage learners in schools to aim at academic excellence basing on scriptures and deep teachings as inspired by the Holy Spirit. With the other arm of the social economics side, the fellowship has two well registered non-government organizations that work in the communities and these are Anagkazo Outreach International responsible for community needs and Abiliteq Foundation responsible for is responsible for reaching out to communities with special needs, they help people with special needs, abiliteq is a French word which means ability, they extend charity services to all people with special needs but more the young people."
     },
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

/* ============ Render ============ */
function renderValues() {
  const el = document.getElementById("valuesGrid");
  el.innerHTML = CORE_VALUES.map(v => `
    <div class="value-card reveal">
      <div class="value-icon">${v.icon}</div>
      <h3>${v.title}</h3>
      <p>${v.desc}</p>
    </div>
  `).join("");
}

function renderIdentity() {
  const el = document.getElementById("identityStack");
  el.innerHTML = IDENTITY.map(i => `
    <div class="identity-card reveal">
      <div class="identity-icon">${i.icon}</div>
      <div class="identity-body">
        <h3>${i.title}</h3>
        <p>${i.desc}</p>
      </div>
    </div>
  `).join("");
}

function renderAnthem() {
  const el = document.getElementById("anthemLines");
  el.innerHTML = ANTHEM.map(line => `<p>${line}</p>`).join("");
}

function renderObjectives() {
  const el = document.getElementById("objectivesList");
  el.innerHTML = OBJECTIVES.map((obj, i) => `
    <li class="objective reveal">
      <div class="objective-num">✓</div>
      <div class="objective-body">
        <span>${String(i + 1).padStart(2, "0")}</span>
        <p>${obj}</p>
      </div>
    </li>
  `).join("");
}

/* ============ Reveal-on-scroll ============ */
function initReveal() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -60px 0px" });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));
}

/* ============ Init ============ */
document.addEventListener("DOMContentLoaded", () => {
  renderValues();
  renderIdentity();
  renderAnthem();
  renderObjectives();
  document.getElementById("year").textContent = new Date().getFullYear();
  initReveal();
});

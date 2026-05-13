const books = [
  {
    title: "Daily Bread",
    author: "Scripture Union",
    date: "January 2024",
    cover: "../pics/open word.jpeg",
    description: "A trusted daily Bible reading guide offering practical notes, reflection questions, and prayer prompts to help you meet with God every morning.",
  },
  {
    title: "Encounter with God",
    author: "Various Contributors",
    date: "March 2024",
    cover: "../pics/praise.jpeg",
    description: "In-depth daily Bible study notes for thoughtful readers, working systematically through Scripture with theological insight and personal application.",
  },
  {
    title: "Jesus Loves Me",
    author: "Sarah Mwangi",
    date: "August 2023",
    cover: "../pics/Anagkazo.png",
    description: "A warm, beautifully illustrated devotional for young children, introducing them to the love of Jesus through simple stories, songs, and prayers.",
  },
  {
    title: "Light for the Path",
    author: "David Oyelade",
    date: "May 2024",
    cover: "../pics/outreach.jpeg",
    description: "A youth devotional guiding teenagers through real-life questions of faith, identity, and purpose — anchored in God's Word for everyday decisions.",
  },
  {
    title: "Closer to God",
    author: "Esther Adekunle",
    date: "October 2023",
    cover: "../pics/Bible study.jpeg",
    description: "A women's devotional inviting readers into a deeper, intimate walk with the Lord through Scripture meditation, reflection, and quiet prayer.",
  },
  {
    title: "Discovery",
    author: "Scripture Union Youth",
    date: "February 2024",
    cover: "../pics/Olivia.jpeg",
    description: "A fresh Bible reading plan for new believers and seekers — clear explanations, key verses, and reflection questions to help you discover God's story.",
  },
];

const grid = document.getElementById("books-grid");
grid.innerHTML = books.map(b => `
  <article class="card">
    <div class="card-img">
      <img src="${b.cover}" alt="${b.title} cover" loading="lazy" width="512" height="768" />
    </div>
    <div class="card-body">
      <h2>${b.title}</h2>
      <div class="meta">
        <span>👤 ${b.author}</span>
        <span>📅 ${b.date}</span>
      </div>
      <p class="desc">${b.description}</p>
    </div>
  </article>
`).join("");

// ===== Theme toggle (persisted) =====

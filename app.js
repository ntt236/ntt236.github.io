const FEATURED_PROJECTS = [
  {
    id: "monokro",
    category: "fullstack",
    categoryLabel: "Full-Stack E-Commerce",
    date: "Oct – Nov 2026",
    title: "Monokro Fashion — E-Commerce & Product Manager",
    desc: {
      en: "Full-stack fashion e-commerce platform & admin inventory system. Built with React.js, Tailwind CSS, Express.js, Supabase PostgreSQL, JWT auth, Helmet & rate limiting.",
      vi: "Hệ thống thương mại điện tử thời trang & quản lý sản phẩm Full-Stack. Xây dựng bằng React.js, Tailwind CSS, Express.js, Supabase PostgreSQL, xác thực JWT và bảo mật API (Helmet, Rate Limit)."
    },
    tags: ["React.js", "Tailwind CSS", "Node.js", "Express", "PostgreSQL", "JWT"],
    live: "https://monokro-fashion.vercel.app",
    github: "https://github.com/ntt236/product-manager-fe",
    github2: "https://github.com/ntt236/product-manager"
  },
  {
    id: "ai-english",
    category: "ai",
    categoryLabel: "AI / EdTech",
    date: "Sep – Oct 2026",
    title: "Adaptive AI English Learning Platform",
    desc: {
      en: "Intelligent adaptive English learning platform for foundational learners to assess current level, set daily goals, and track progress using Next.js, TypeScript, Supabase SSR & PL/pgSQL.",
      vi: "Nền tảng học tiếng Anh thích ứng thông minh giúp người mất gốc đánh giá trình độ, thiết lập mục tiêu và theo dõi tiến độ mỗi ngày với Next.js, TypeScript, Supabase SSR & PL/pgSQL."
    },
    tags: ["Next.js", "TypeScript", "Supabase SSR", "PL/pgSQL", "Zod", "Tailwind CSS"],
    github: "https://github.com/ntt236/AI_Product_Development"
  },
  {
    id: "flashcard-ai",
    category: "ai",
    categoryLabel: "AI / EdTech",
    date: "Jun – Aug 2026",
    title: "AI-Powered English Flashcard Platform",
    desc: {
      en: "Interactive vocabulary flashcard SPA powered by OpenAI & Google Gemini APIs. Automatically parses PDF/DOCX files into smart study decks with Redux Toolkit & GSAP animations.",
      vi: "Ứng dụng học từ vựng Flashcard tích hợp OpenAI & Google Gemini AI. Tự động trích xuất nội dung từ file PDF/DOCX thành bộ thẻ học thông minh cùng hiệu ứng GSAP mượt mà."
    },
    tags: ["React", "TypeScript", "Redux Toolkit", "GSAP", "OpenAI & Gemini", "MongoDB"],
    github: "https://github.com/ntt236/FlashCard_EL_AI",
    github2: "https://github.com/ntt236/BE_FlashCard"
  },
  {
    id: "office-supply",
    category: "fullstack",
    categoryLabel: "Enterprise Web App",
    date: "Mar – May 2026",
    title: "Office Supply Management System",
    desc: {
      en: "Modern enterprise inventory & requisition portal featuring interactive Recharts analytics, Radix/shadcn UI components, Supabase backend, and Excel (.xlsx) reporting.",
      vi: "Hệ thống quản lý văn phòng phẩm doanh nghiệp với biểu đồ thống kê Recharts, giao diện shadcn/Radix UI, backend Supabase và tính năng xuất báo cáo Excel (.xlsx)."
    },
    tags: ["Next.js", "TypeScript", "Supabase", "Recharts", "shadcn/ui", "XLSX"],
    live: "https://quanlyvanphongpham.vercel.app",
    github: "https://github.com/ntt236/office-supply-system"
  },
  {
    id: "blockcourse",
    category: "web3",
    categoryLabel: "Web3 / Blockchain",
    date: "May 2026",
    title: "BlockCourse — Decentralized Course Marketplace",
    desc: {
      en: "Decentralized e-learning dApp enabling admins to publish courses and learners to purchase ownership on-chain with ETH via MetaMask and Truffle Smart Contracts.",
      vi: "Ứng dụng dApp mua bán khóa học phi tập trung cho phép thanh toán bằng ETH qua ví MetaMask và lưu trữ quyền sở hữu on-chain bằng Smart Contract (Truffle)."
    },
    tags: ["Solidity", "Truffle", "MetaMask", "Web3", "JavaScript"],
    github: "https://github.com/ntt236/BlockChain"
  },
  {
    id: "cloud-book",
    category: "web3",
    categoryLabel: "Cloud / Security",
    date: "Oct 2026",
    title: "Cloud Book Management (Least-Privilege DB)",
    desc: {
      en: "Cloud-deployed book management web app implementing Least Privilege database access control on MongoDB Atlas, Express-Handlebars, and persistent session management.",
      vi: "Hệ thống quản lý sách trên nền tảng Cloud áp dụng phân quyền cơ sở dữ liệu tối thiểu (Least Privilege) trên MongoDB Atlas cùng Express-Handlebars."
    },
    tags: ["Node.js", "Express", "Handlebars", "MongoDB Atlas", "Cloud Security"],
    github: "https://github.com/ntt236/midterm_cloud"
  },
  {
    id: "film-react",
    category: "fullstack",
    categoryLabel: "Frontend SPA",
    date: "Jul 2025",
    title: "FilmReactTS — Movie Discovery Platform",
    desc: {
      en: "Responsive movie browsing and search application built with React, TypeScript, Redux Toolkit, Axios, Radix UI, and Tailwind CSS.",
      vi: "Ứng dụng web khám phá & tìm kiếm phim với giao diện hiện đại bằng React, TypeScript, Redux Toolkit, Axios và Tailwind CSS."
    },
    tags: ["React", "TypeScript", "Redux Toolkit", "Axios", "Tailwind CSS"],
    github: "https://github.com/ntt236/FilmReactTS"
  },
  {
    id: "android-kotlin",
    category: "mobile",
    categoryLabel: "Android / Mobile",
    date: "2025",
    title: "Android Native Apps (DACS3 & Kotlin NoteApp)",
    desc: {
      en: "Native Android applications built with Kotlin and local SQLite persistence, focusing on clean mobile UI and offline-first storage.",
      vi: "Các ứng dụng Android Native viết bằng Kotlin kết hợp lưu trữ cục bộ SQLite, tối ưu trải nghiệm mobile và hoạt động mượt mà offline."
    },
    tags: ["Kotlin", "Android SDK", "SQLite", "Java"],
    github: "https://github.com/ntt236/DACS3",
    github2: "https://github.com/ntt236/GK-Kotlin-NoteApp"
  }
];

const FALLBACK_REPOS = [
  { name: "product-manager-fe", language: "JavaScript", html_url: "https://github.com/ntt236/product-manager-fe", updated_at: "2026-11-17" },
  { name: "product-manager", language: "JavaScript", html_url: "https://github.com/ntt236/product-manager", updated_at: "2026-11-09" },
  { name: "AI_Product_Development", language: "PLpgSQL", html_url: "https://github.com/ntt236/AI_Product_Development", updated_at: "2026-10-27" },
  { name: "midterm_cloud", language: "Handlebars", html_url: "https://github.com/ntt236/midterm_cloud", updated_at: "2026-10-07" },
  { name: "FastCoding_Test", language: "HTML", html_url: "https://github.com/ntt236/FastCoding_Test", updated_at: "2026-09-26" },
  { name: "BE_FlashCard", language: "TypeScript", html_url: "https://github.com/ntt236/BE_FlashCard", updated_at: "2026-08-10" },
  { name: "FlashCard_EL_AI", language: "TypeScript", html_url: "https://github.com/ntt236/FlashCard_EL_AI", updated_at: "2026-08-10" },
  { name: "BlockChain", language: "JavaScript", html_url: "https://github.com/ntt236/BlockChain", updated_at: "2026-05-22" },
  { name: "office-supply-system", language: "TypeScript", html_url: "https://github.com/ntt236/office-supply-system", updated_at: "2026-05-21" }
];

const I18N = {
  en: {
    nav_about: "About",
    nav_skills: "Skills",
    nav_projects: "Projects",
    nav_exp: "Experience",
    nav_contact: "Contact",
    nav_cv: "Download CV",
    hero_badge: "Available for Intern / Junior Full-Stack Roles",
    hero_hi: "Hi, I'm",
    hero_role: "Full-Stack & Frontend Developer · Software Engineering @ VKU (Da Nang, Vietnam)",
    hero_desc: "Building responsive, production-ready web applications with Next.js, React, TypeScript, Node.js, Supabase & AI integrations. Passionate about clean architecture, security, and real-world product delivery.",
    cta_projects: "Explore Projects",
    cta_cv: "Download Updated CV (.docx)",
    stat_repos: "Public Repositories",
    stat_live: "Live / Production Apps",
    stat_award: "Robocar Honorable Mention",
    about_title: "About Me",
    about_who: "Developer Profile",
    about_quick: "Quick Details",
    skills_title: "Technical Skills",
    proj_title: "Featured Projects",
    other_repos: "All Public GitHub Repositories",
    exp_title: "Experience & Education",
    contact_title: "Let's Build Something Together",
    contact_desc: "Open to Frontend / Full-Stack Developer internships, junior roles, and freelance web projects."
  },
  vi: {
    nav_about: "Giới thiệu",
    nav_skills: "Kỹ năng",
    nav_projects: "Dự án",
    nav_exp: "Kinh nghiệm",
    nav_contact: "Liên hệ",
    nav_cv: "Tải CV",
    hero_badge: "Sẵn sàng cho vị trí Intern / Junior Full-Stack",
    hero_hi: "Xin chào, mình là",
    hero_role: "Full-Stack & Frontend Developer · Kỹ thuật phần mềm @ ĐH CNTT Việt-Hàn (VKU)",
    hero_desc: "Phát triển ứng dụng web hoàn chỉnh với Next.js, React, TypeScript, Node.js, Supabase và tích hợp AI (OpenAI/Gemini). Tập trung vào kiến trúc sạch, bảo mật API và sản phẩm thực tế.",
    cta_projects: "Xem Dự Án",
    cta_cv: "Tải CV Mới Nhất (.docx)",
    stat_repos: "Repo Công Khai",
    stat_live: "Sản Phẩm Đang Chạy",
    stat_award: "Giải Khuyến Khích Robocar",
    about_title: "Giới Thiệu",
    about_who: "Hồ Sơ Lập Trình Viên",
    about_quick: "Thông Tin Nhanh",
    skills_title: "Kỹ Năng Kỹ Thuật",
    proj_title: "Dự Án Nổi Bật",
    other_repos: "Tất Cả Repository Trên GitHub",
    exp_title: "Kinh Nghiệm & Học Vấn",
    contact_title: "Kết Nối & Hợp Tác",
    contact_desc: "Sẵn sàng trao đổi cơ hội thực tập, vị trí Junior Frontend / Full-Stack và các dự án web."
  }
};

let currentLang = "en";
let currentFilter = "all";

function renderFeatured() {
  const grid = document.getElementById("featuredGrid");
  const items = currentFilter === "all"
    ? FEATURED_PROJECTS
    : FEATURED_PROJECTS.filter((p) => p.category === currentFilter);

  grid.innerHTML = items.map((p) => `
    <article class="glass-card proj-card">
      <div>
        <div class="proj-top">
          <span class="proj-cat">${p.categoryLabel}</span>
          <span class="proj-date mono">${p.date}</span>
        </div>
        <h3>${p.title}</h3>
        <p>${p.desc[currentLang]}</p>
        <div class="proj-tags">
          ${p.tags.map((t) => `<span class="proj-tag">${t}</span>`).join("")}
        </div>
      </div>
      <div class="proj-links">
        ${p.live ? `<a class="proj-link live" href="${p.live}" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>` : ""}
        <a class="proj-link" href="${p.github}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        ${p.github2 ? `<a class="proj-link" href="${p.github2}" target="_blank" rel="noopener noreferrer">Backend / Repo 2 ↗</a>` : ""}
      </div>
    </article>
  `).join("");
}

function renderRepos(repos) {
  const grid = document.getElementById("reposGrid");
  grid.innerHTML = repos.slice(0, 12).map((r) => `
    <a class="repo-mini" href="${r.html_url}" target="_blank" rel="noopener noreferrer">
      <div class="repo-mini-title">${r.name}</div>
      <div class="repo-mini-meta">
        <span>${r.language || "Code"}</span>
        <span class="mono">${(r.updated_at || "").slice(0, 10)}</span>
      </div>
    </a>
  `).join("");
}

async function syncGitHub() {
  try {
    const [uRes, rRes] = await Promise.all([
      fetch("https://api.github.com/users/ntt236"),
      fetch("https://api.github.com/users/ntt236/repos?per_page=100&sort=updated")
    ]);
    if (uRes.ok) {
      const user = await uRes.json();
      if (user.public_repos) {
        document.getElementById("statRepos").textContent = user.public_repos;
      }
    }
    if (rRes.ok) {
      const repos = await rRes.json();
      if (Array.isArray(repos) && repos.length > 0) {
        renderRepos(repos);
        return;
      }
    }
  } catch (_) {
    // Offline fallback handled below
  }
  renderRepos(FALLBACK_REPOS);
}

function applyLanguage(lang) {
  currentLang = lang;
  const dict = I18N[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
  document.getElementById("langToggle").textContent = lang === "en" ? "VI / EN" : "EN / VI";
  renderFeatured();
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("year").textContent = new Date().getFullYear();

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.dataset.filter;
      renderFeatured();
    });
  });

  document.getElementById("langToggle").addEventListener("click", () => {
    applyLanguage(currentLang === "en" ? "vi" : "en");
  });

  renderFeatured();
  syncGitHub();
});

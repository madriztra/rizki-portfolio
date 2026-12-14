export const profile = {
  name: "Muhammad Rizki Syahputra",
  short: "Rizki",
  roles: ["Cyber Security Specialist", "Penetration Tester", "Full Stack Developer", "Bug Hunter"],
  location: "Pekanbaru, Indonesia",
  email: "madriztra@gmail.com",
  github: "https://github.com/madriztra",
  linkedin: "https://www.linkedin.com/in/madriztra/",
  summary:
    "Cyber security specialist and full stack engineer. I break web applications to find what attackers would find first, then build products that stay secure as they grow: from the data layer to the interface.",
  about: [
    "I have spent 5+ years on both sides of the web: shipping production apps (POS systems, dashboards, streaming platforms, e-commerce) and testing the security of school, university and government infrastructure.",
    "From 2021 to 2024 I did vulnerability research and bug hunting, reporting findings such as SQL Injection, LFI, RCE and security misconfigurations to Indonesia's National Cyber and Crypto Agency (BSSN).",
    "Today I combine both skills: every app I build is designed with authentication, input validation, payment-signature verification and least-privilege access from day one.",
  ],
  stats: [
    { value: 5, suffix: "+", label: "Years experience" },
    { value: 4, suffix: "", label: "Years bug hunting" },
    { value: 5, suffix: "+", label: "Client projects" },
    { value: 4, suffix: "", label: "Vuln classes reported" },
  ],
};

export const security = {
  services: [
    {
      icon: "radar",
      title: "Penetration Testing",
      desc: "Black-box and grey-box testing of web apps, APIs and subdomains to find exploitable flaws before attackers do.",
    },
    {
      icon: "scan",
      title: "Vulnerability Assessment",
      desc: "Automated scanning with Nuclei, Nikto and OWASP ZAP combined with manual verification to remove false positives.",
    },
    {
      icon: "search",
      title: "Reconnaissance & OSINT",
      desc: "Mapping the attack surface: subdomain enumeration, exposed services, information disclosure and tech fingerprinting.",
    },
    {
      icon: "bug",
      title: "Bug Hunting & Disclosure",
      desc: "Responsible disclosure of findings to BSSN (2021–2024) with clear reproduction steps and remediation advice.",
    },
    {
      icon: "shield",
      title: "Hardening & Secure Code",
      desc: "Fixing what was found: secure configs, input validation, auth flows, signature verification and secret handling.",
    },
    {
      icon: "terminal",
      title: "Security Automation",
      desc: "Python and Bash tooling around Linux recon pipelines to scan many domains quickly and consistently.",
    },
  ],
  findings: [
    { code: "SQLi", name: "SQL Injection", severity: "Critical", level: 96 },
    { code: "RCE", name: "Remote Code Execution", severity: "Critical", level: 92 },
    { code: "LFI", name: "Local File Inclusion", severity: "High", level: 84 },
    { code: "MISCONF", name: "Security Misconfiguration", severity: "Medium", level: 70 },
  ],
  methodology: [
    { step: "01", title: "Recon", desc: "Subfinder, Amass, httpx, WhatWeb" },
    { step: "02", title: "Scan", desc: "Nmap, Nuclei, Nikto, Gobuster, ffuf" },
    { step: "03", title: "Exploit", desc: "Burp Suite, SQLmap, Metasploit" },
    { step: "04", title: "Report", desc: "PoC, impact, CVSS-style severity" },
    { step: "05", title: "Harden", desc: "Fix, retest, verify the patch" },
  ],
  tools: [
    "Kali Linux", "Nmap", "Nuclei", "Burp Suite", "OWASP ZAP", "Metasploit", "SQLmap", "Nikto", "Gobuster",
    "ffuf", "Subfinder", "httpx", "Amass", "WhatWeb", "Wireshark", "John the Ripper", "Hydra",
  ],
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  category: string;
  description: string;
  features: string[];
  security: string[];
  stack: string[];
  images: { src: string; caption: string }[];
  accent: string;
  year: string;
};

export const projects: Project[] = [
  {
    slug: "madstore",
    title: "MADSTORE",
    tagline: "Game top-up & rank boosting store",
    category: "E-Commerce · Payments",
    year: "2026",
    accent: "#3b82f6",
    description:
      "A full game top-up and rank-boosting (joki) store connected to the Melostore H2H API, with a catalog of ~30,000 products synced in the background. Buyers pay through Midtrans (QRIS, GoPay, ShopeePay and bank virtual accounts) and orders are delivered automatically once payment is confirmed.",
    features: [
      "Catalog sync of ~30k products, rate-limit aware, refreshed every 30 minutes",
      "Midtrans Core API checkout: QRIS, e-wallets, 5 bank virtual accounts with live countdown",
      "Automatic order delivery to the H2H supplier after payment",
      "Rank-boosting orders with progress tracking visible to buyers",
      "Staff login for Admin & CS, banner management and live customer chat",
    ],
    security: [
      "Midtrans notifications verified with SHA-512 signatures and re-confirmed against the API",
      "Paid amount must match the invoice total exactly",
      "Idempotent supplier orders with a max-price guard",
      "Admin warning when sandbox payments are combined with a live supplier",
    ],
    stack: ["Next.js 16", "TypeScript", "Midtrans", "REST API", "Webhooks"],
    images: [
      { src: "/projects/madstore.webp", caption: "Landing page" },
      { src: "/projects/madstore-topup.webp", caption: "Store & catalog" },
    ],
  },
  {
    slug: "employee",
    title: "Employee",
    tagline: "Staff & shift management for F&B",
    category: "SaaS · Dashboard",
    year: "2026",
    accent: "#c08552",
    description:
      "A staff management app for food & beverage businesses: roles and permissions, a weekly shift schedule with auto-fill, staffing requirements per position, clock-in/out attendance, and leave or shift-swap requests with manager approval.",
    features: [
      "Weekly schedule grid with one-click auto-fill that respects weekly hour limits and rest gaps",
      "Staffing requirements per position, per shift and per day, with shortage highlights",
      "Clock-in/out with automatic late detection and early clock-in window",
      "Leave & shift-swap workflow with manager approval",
      "Overnight shifts (22:00–06:00), copy last week, locked past schedules",
    ],
    security: [
      "JWT authentication with bcrypt-hashed passwords",
      "Role-based access control enforced on the backend (owner, manager, staff)",
      "Deactivation instead of deletion keeps the attendance audit trail intact",
    ],
    stack: ["Next.js 15", "React 19", "Tailwind CSS 4", "Express 5", "MongoDB", "JWT"],
    images: [
      { src: "/projects/employee-schedule.webp", caption: "Weekly shift schedule" },
      { src: "/projects/employee-dashboard.webp", caption: "Dashboard" },
      { src: "/projects/employee-attendance.webp", caption: "Attendance" },
      { src: "/projects/employee-login.webp", caption: "Login" },
    ],
  },
  {
    slug: "pos",
    title: "F&B POS",
    tagline: "Point of sale with recipe-based inventory",
    category: "POS · Inventory",
    year: "2026",
    accent: "#d97706",
    description:
      "A cashier and inventory system for F&B businesses. Every checkout automatically deducts raw-material stock based on each menu item's recipe. Supports cash and online payments via iPaymu (QRIS, virtual accounts, e-wallets). Built in JavaScript and fully rewritten in strict-mode TypeScript.",
    features: [
      "Cashier screen with categories, cart and printable receipts",
      "Menu & recipe management linked to raw ingredients",
      "Automatic stock deduction inside a database transaction",
      "Restock, stock movement history and low-stock indicators",
      "iPaymu payments with status polling and callback support",
    ],
    security: [
      "All pages and API routes require login (JWT + bcrypt)",
      "iPaymu request signatures generated server-side; keys never reach the browser",
      "Order is only marked paid after the payment status is verified",
    ],
    stack: ["Next.js 15", "TypeScript", "Express 5", "Mongoose", "MongoDB Atlas", "iPaymu"],
    images: [
      { src: "/projects/pos-cashier.webp", caption: "Cashier" },
      { src: "/projects/pos-dashboard.webp", caption: "Dashboard" },
      { src: "/projects/pos-ingredients.webp", caption: "Ingredients & stock" },
      { src: "/projects/pos-login.webp", caption: "Login" },
    ],
  },
  {
    slug: "aniflix",
    title: "Aniflix",
    tagline: "Netflix-style anime streaming platform",
    category: "Streaming · Media",
    year: "2026",
    accent: "#e50914",
    description:
      "An anime streaming site with a Netflix-like experience: an auto-playing trailer hero, category rows, Top 10, genre browsing, search and filters. Metadata comes from MyAnimeList (Jikan API) and IMDb, and the player supports multiple servers and Indonesian subtitles.",
    features: [
      "Auto-playing trailer hero, Top 10, genre rows and FAQ",
      "MyAnimeList → IMDb/TMDB ID mapping with title-search fallback",
      "Player with server switching and automatic failover on MEDIA_NOT_FOUND",
      "Subtitle language selection (default Bahasa Indonesia)",
      "Continue watching history stored on the device",
    ],
    security: [
      "Request queue (~2.5 req/s) with automatic retry on rate limits",
      "Embed providers configurable via environment, no code changes",
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Jikan API", "IMDb"],
    images: [
      { src: "/projects/aniflix-home.svg", caption: "Home (illustration)" },
      { src: "/projects/aniflix-watch.svg", caption: "Watch page (illustration)" },
    ],
  },
];

export const experience = [
  {
    period: "2021 — 2026",
    role: "Full Stack Developer & Cyber Security Researcher",
    org: "Freelance",
    points: [
      "Penetration tests and vulnerability assessments on school, university and government websites, including main domains and subdomains.",
      "Vulnerability research and bug hunting (2021–2024), reporting SQLi, LFI, RCE and misconfigurations to BSSN.",
      "Automated scanning with Nuclei combined with manual reconnaissance and testing.",
      "Built POS systems, cashier platforms, dashboards, an anime streaming platform and custom business tools.",
    ],
    tags: ["Penetration Testing", "Nuclei", "Recon", "React", "Next.js", "Node.js", "MongoDB"],
  },
  {
    period: "2022",
    role: "Full Stack Web Developer & Security",
    org: "MAN 1 Indragiri Hilir",
    points: [
      "Developed and maintained the school website across its domain and subdomains.",
      "Website security & vulnerability assessment: automated scans with Linux tooling and manual recon for exposed services and information disclosure.",
      "Supported hardening of the institution's web infrastructure.",
    ],
    tags: ["Laravel", "PHP", "Kali Linux", "Python", "SQLMap", "Burp Suite", "MySQL"],
  },
];

export const education = [
  { period: "2022 — 2025", title: "Informatics Engineering", org: "Islamic University of Riau" },
  { period: "2019 — 2022", title: "Social Sciences", org: "MAN 1 Indragiri Hilir" },
];

export const stack = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "SQL", "Bash", "PHP"] },
  { group: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "Redux Toolkit", "Framer Motion", "Vite"] },
  { group: "Backend", items: ["Node.js", "Express", "MongoDB", "MySQL", "Prisma", "Firebase"] },
  { group: "Payments & AI", items: ["Midtrans", "iPaymu", "OpenAI API", "Vercel AI SDK"] },
];

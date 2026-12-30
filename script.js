(() => {
  "use strict";
  const root = document.documentElement;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const $ = (id) => document.getElementById(id);
  const all = (q, el = document) => [...el.querySelectorAll(q)];
  const EMAIL = "srisailochan@gmail.com";
  const icon = (slug) => `https://cdn.simpleicons.org/${slug}`;
  const clamp = (v) => Math.max(0, Math.min(1, v));
  if (!root.classList.contains("booted")) document.body.classList.add("booting");

  /* ---------- Content ---------- */
  const tech = [
    [["React Native", "react"], ["Expo", "expo/white"], ["React.js", "react"], ["Next.js", "nextdotjs/white"], ["TypeScript", "typescript"], ["JavaScript", "javascript"], ["Tailwind CSS", "tailwindcss"], ["Vite", "vite"]],
    [["Node.js", "nodedotjs"], ["Fastify", "fastify/white"], ["FastAPI", "fastapi"], ["Python", "python"], ["PostgreSQL", "postgresql"], ["SQLite", "sqlite/4FA3D9"], ["MongoDB", "mongodb"], ["Drizzle ORM", "drizzle"]],
    [["TensorFlow", "tensorflow"], ["Keras", "keras"], ["scikit-learn", "scikitlearn"], ["OpenCV", "opencv"], ["Jest", "jest"], ["Cypress", "cypress/white"], ["Firebase", "firebase"], ["Git", "git"]],
  ];
  const extraSkills = [["Android", "android"], ["Gradle", "gradle/white"], ["Postman", "postman"], ["Bitbucket", "bitbucket"], ["Express", "express/white"], ["Razorpay", "razorpay"]];

  const jobs = [
    {
      company: "Winit", role: "Software Engineer", period: "Jan 2026 — Present", place: "Hyderabad", color: "#34d399", current: true,
      summary: "Building Sales Force Automation platforms across a React Native mobile app, REST APIs, a Next.js web portal and PostgreSQL.",
      metrics: [["5", "", "Client brands"], ["3", "", "Layers: mobile, web, API"], [null, "Offline-first", "Field sales apps"]],
      points: [
        ["❖", "Quotations end to end", "Validity, expiry, re-quote and customer-specific terms, negotiation rules, multi-level approvals, PDF agreements and WhatsApp delivery."],
        ["▦", "Order experience", "Redesigned the order screen with warehouses, product substitutes, promotions and buying alerts."],
        ["⟳", "Offline-first mobile", "Local-first storage, background sync and automatic retry, plus journey planning, weekly plans and temporary store visits."],
        ["◎", "Field verification", "GPS check-in and check-out, geofencing, OTP-based force check-out, watermarked photo capture and store audits."],
        ["▤", "Reports and follow-ups", "Store visit reports, productivity dashboards, a sales KPI overview and payment follow-ups with calendar sync."],
        ["✚", "Production support", "Support for BME Dubai: barcode scanner, data sync, promotion check, task, survey and return fixes across app, portal and backend."],
        ["⚙", "Backend and releases", "Fastify and PostgreSQL services with cursor-based sync and JWT, database performance work and Crashlytics-monitored releases."],
      ],
      clients: ["Master Baker", "Mio Amore", "Switz", "Farmley", "BME (support)"],
      stack: ["React Native", "Next.js", "TypeScript", "Node.js", "Fastify", "PostgreSQL", "Firebase"],
    },
    {
      company: "Twilight IT", role: "Frontend Developer Intern", period: "Dec 2024 — Aug 2025", place: "Hyderabad", color: "#38bdf8",
      summary: "Built healthcare dashboards and automated X12 EDI integrations at Twilight IT Professionals.",
      metrics: [["35", "%", "Faster load time"], ["15000", "+", "Daily EDI transactions"], ["94", "%", "Test coverage"]],
      points: [
        ["▦", "Accessible healthcare dashboards", "WCAG 2.1-compliant React.js dashboards with load time cut by 35% and bundle size by 42%."],
        ["◉", "Real-time insights", "Mental health dashboards with WebSocket updates and RAG insights for 8,000+ users at under 1.2 s latency."],
        ["⇄", "EDI automation", "X12 837, 270 and 835 flows over REST APIs and SFTP at 99.7% success."],
        ["✓", "Quality pipeline", "CI/CD and Jest tests that reduced sprint defects by 52%."],
        ["▣", "Secure files", "HIPAA-compliant file modules with AES-256 and role-based access control."],
      ],
      stack: ["React.js", "WebSocket", "REST APIs", "X12 EDI", "Jest", "CI/CD"],
    },
    {
      company: "Emertxe", role: "IoT Intern", period: "Jul 2024 — Aug 2024", place: "Remote", color: "#a78bfa",
      summary: "A remote internship in embedded systems and IoT at Emertxe Information Technologies.",
      metrics: [],
      points: [["◈", "IoT simulations", "Smart lighting and water-level monitoring simulations using PICSimLab, MPLAB X, Blynk and ESP8266."]],
      stack: ["PICSimLab", "MPLAB X", "Blynk", "ESP8266"],
    },
  ];

  const projects = [
    {
      id: "farmley", label: "Client Project · Winit", title: "Farmley", a: "#4ade80", b: "#facc15", art: "phone", caption: "Order synced",
      tagline: "Offline-first field sales for a healthy snacks brand", metrics: [],
      description: "A sales force automation platform with a React Native app, an admin portal and a Fastify and PostgreSQL backend.",
      features: ["Offline sync with retry", "GPS geofenced check-in", "Orders and PDF reports", "Planogram audits"],
      stack: ["React Native", "Fastify", "PostgreSQL", "React"],
    },
    {
      id: "mioswitz", label: "Client Project · Winit", title: "Mio Amore & Switz", a: "#f472b6", b: "#fb923c", art: "chart",
      tagline: "Sales force automation across app, portal and APIs", metrics: [],
      description: "Features across the React Native app, .NET 8 backend and Next.js web portal.",
      features: ["Journey and weekly planning", "Quotations and approvals", "PDF agreements on WhatsApp", "CRM tickets and alerts"],
      stack: ["React Native", "Next.js", ".NET 8", "PostgreSQL"],
    },
    {
      id: "masterbaker", label: "Client Project · Winit", title: "Master Baker", a: "#fbbf24", b: "#f87171", art: "docs", button: "Send quotation",
      tagline: "Quotations, orders and payment follow-ups", metrics: [],
      description: "Quotation and order features for field sales teams, with work on mobile speed and database indexing.",
      features: ["Customer-specific quotation terms", "Order screen redesign", "Payments-due tracking", "Sales KPI overview"],
      stack: ["React Native", "Next.js", ".NET 8", "PostgreSQL"],
    },
    {
      id: "bme", label: "Production Support · Winit", title: "BME Dubai", a: "#38bdf8", b: "#818cf8", art: "support",
      tagline: "Support and fixes for a live field sales app", metrics: [],
      description: "Support for the BME field sales app and web portal, fixing issues across mobile, portal and backend.",
      features: ["Barcode scanner fixes", "Sync and data persistence", "Promotion checks", "Task, survey and return flows"],
      stack: ["React Native", "Next.js", ".NET", "PostgreSQL"],
    },
    {
      id: "market", label: "Open Source", title: "Market Terminal", a: "#34d399", b: "#22d3ee", art: "chart",
      tagline: "Research Indian equities in one place", metrics: [],
      description: "A research app for BSE and NSE equities that brings company dashboards, screens, portfolio tracking and alerts together.",
      features: ["Company dashboards", "Stock screens", "Portfolio tracking", "Alerts"],
      stack: ["Next.js", "TypeScript", "SQLite"], code: "https://github.com/sailochan19171/market-terminal",
    },
    {
      id: "brahmin", label: "Booking Platform", title: "South Brahmin", a: "#fb923c", b: "#facc15", art: "phone",
      tagline: "Book a purohit from your phone",
      metrics: [["10000", "+", "Devotees"], ["1200", "+", "Priests onboarded"], ["4.2", "L", "INR in payments"]],
      description: "A cross-platform purohit booking app with live tracking, notifications and online payments.",
      features: ["Real-time tracking", "JWT authentication", "Razorpay payments", "OpenCV background removal"],
      stack: ["React Native", "FastAPI", "Firebase", "Razorpay"],
    },
    {
      id: "fruit", label: "Computer Vision", title: "Fruit Disease Detection", a: "#a3e635", b: "#34d399", art: "scan",
      tagline: "Spot disease from a single image",
      metrics: [["95.2", "%", "Accuracy"], ["0.94", "", "F1-score"], ["0.95", "", "Recall"]],
      description: "A CNN classifier that segments the fruit and identifies disease quickly.",
      features: ["GrabCut segmentation", "Otsu thresholding", "CNN classification", "Under 300 ms inference"],
      stack: ["Python", "TensorFlow", "OpenCV", "scikit-learn"],
    },
    {
      id: "medi", label: "Document Portal", title: "MediVault", a: "#60a5fa", b: "#a78bfa", art: "docs",
      tagline: "Patient documents, kept in order", metrics: [],
      description: "A portal to upload, view, download and delete patient documents.",
      features: ["Upload documents", "View in the portal", "Download files", "Delete records"],
      stack: ["React", "Express", "SQLite"], code: "https://github.com/sailochan19171/medivault_patient-document-reader",
    },
  ];

  /* ---------- Rendering ---------- */
  const pills = (list) => list.map((t) => `<span>${t}</span>`).join("");
  const metricsHtml = (list) => list.length ? `<div class="metrics">${list.map(([v, suffix, label]) =>
    `<div class="metric"><strong ${v === null ? "" : `data-count="${v}" data-suffix="${suffix}"`}>${v === null ? suffix : Number(v).toLocaleString("en-US") + suffix}</strong><span>${label}</span></div>`).join("")}</div>` : "";

  $("techRows").innerHTML = tech.map((row, i) => {
    const items = row.map(([n, s]) => `<span><img src="${icon(s)}" alt="" loading="lazy">${n}</span>`).join("");
    return `<div class="row${i === 1 ? " rev" : ""}" style="--d:${38 + i * 6}s">${items}${items}</div>`;
  }).join("");

  $("badges").innerHTML = tech.flat().concat(extraSkills).filter(([n]) => n !== "React.js").map(([n, s], i) =>
    `<div class="badge" tabindex="0" style="animation-delay:-${(i * 0.37) % 5}s"><img src="${icon(s)}" alt="${n}" loading="lazy"><span>${n}</span></div>`).join("");

  $("timeline").insertAdjacentHTML("beforeend", jobs.map((j) => `
    <article class="xp${j.current ? " current" : ""}" style="--c:${j.color}">
      <span class="node"></span>
      <div class="card">
        <div class="top">
          <div class="who"><span class="mark">${j.company[0]}</span><div><h3>${j.company}</h3><p>${j.role}</p></div></div>
          <div class="meta"><span class="period">${j.period}</span><span>${j.place}</span></div>
        </div>
        <p class="summary">${j.summary}</p>
        ${metricsHtml(j.metrics)}
        <h4>Key contributions</h4>
        <ul class="points">${j.points.map(([g, t, d]) => `<li><b>${g}</b><div><h5>${t}</h5><p>${d}</p></div></li>`).join("")}</ul>
        ${j.clients ? `<div class="chips clients first"><b>Worked on</b>${pills(j.clients)}</div>` : ""}
        <div class="chips${j.clients ? "" : " first"}"><b>Stack</b>${pills(j.stack)}</div>
      </div>
    </article>`).join(""));

  const art_ = (p) => ({
    support: `<circle cx="260" cy="200" r="105" fill="var(--a)" opacity=".18"/><circle cx="260" cy="200" r="105" fill="none" stroke="var(--a)" stroke-width="2"/><path d="m212 202 34 34 64-70" fill="none" stroke="var(--b)" stroke-width="12"/><text x="260" y="362" text-anchor="middle" fill="#fff" font-size="17" font-family="Inter">Production support</text>`,
    chart: `<path d="M0 235 60 215 110 232 170 170 230 188 290 130 345 150 410 88 460 108 520 55" fill="none" stroke="var(--a)" stroke-width="3"/><path d="M0 235 60 215 110 232 170 170 230 188 290 130 345 150 410 88 460 108 520 55V400H0Z" fill="var(--a)" opacity=".12"/>${[0, 1, 2].map((i) => `<rect x="${34 + i * 152}" y="290" width="138" height="72" rx="14" fill="#fff" opacity=".07"/><rect x="${52 + i * 152}" y="308" width="60" height="8" rx="4" fill="#fff" opacity=".3"/><rect x="${52 + i * 152}" y="330" width="94" height="14" rx="7" fill="var(--a)" opacity=".7"/>`).join("")}`,
    phone: `<rect x="175" y="40" width="170" height="330" rx="30" fill="#0b0b0e" stroke="#fff" stroke-opacity=".25"/><rect x="230" y="52" width="60" height="8" rx="4" fill="#fff" opacity=".2"/><circle cx="260" cy="128" r="36" fill="var(--a)" opacity=".8"/><path d="m243 128 12 12 23-25" fill="none" stroke="#000" stroke-width="6"/><text x="260" y="196" text-anchor="middle" fill="#fff" font-size="16" font-family="Inter">${p.caption || "Booking confirmed"}</text>${[0, 1, 2].map((i) => `<rect x="198" y="${218 + i * 38}" width="124" height="28" rx="9" fill="#fff" opacity=".08"/>`).join("")}<rect x="198" y="332" width="124" height="22" rx="11" fill="var(--b)"/>`,
    scan: `<circle cx="260" cy="205" r="105" fill="var(--a)" opacity=".22"/><circle cx="260" cy="205" r="105" fill="none" stroke="var(--a)" stroke-width="2" stroke-dasharray="6 8"/><circle cx="296" cy="176" r="17" fill="#a16207" opacity=".9"/><circle cx="232" cy="240" r="10" fill="#a16207" opacity=".8"/><path d="M130 110V76h34M390 110V76h-34M130 300v34h34M390 300v34h-34" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/><rect x="130" y="80" width="260" height="2" fill="var(--b)"><animate attributeName="y" values="80;330;80" dur="3.5s" repeatCount="indefinite"/></rect><text x="260" y="372" text-anchor="middle" fill="#fff" font-size="17" font-family="monospace">95.2% accuracy</text>`,
    docs: `${[0, 1, 2].map((i) => `<g transform="translate(${88 + i * 122} ${90 + (i % 2) * 34}) rotate(${(i - 1) * 6})"><rect width="104" height="146" rx="12" fill="#0e1220" stroke="#fff" stroke-opacity=".22"/><rect x="16" y="22" width="40" height="40" rx="8" fill="var(--a)" opacity=".75"/>${[0, 1, 2, 3].map((k) => `<rect x="16" y="${78 + k * 14}" width="${k === 3 ? 42 : 72}" height="6" rx="3" fill="#fff" opacity=".25"/>`).join("")}</g>`).join("")}<rect x="165" y="310" width="190" height="42" rx="21" fill="#fff"/><text x="260" y="337" text-anchor="middle" fill="#000" font-size="15" font-weight="700" font-family="Inter">${p.button || "Upload document"}</text>`,
  });
  const info = (p) => `<div class="info" style="--a:${p.a};--b:${p.b}">
    <div class="kicker">${p.label}</div><h3>${p.title}</h3><p class="tagline">${p.tagline}</p><p class="desc">${p.description}</p>
    ${metricsHtml(p.metrics)}
    <ul class="features">${p.features.map((f) => `<li>${f}</li>`).join("")}</ul>
    <div class="stack">${pills(p.stack)}</div>
    ${p.code ? `<div class="links"><a href="${p.code}" target="_blank" rel="noopener">Source Code ↗</a></div>` : ""}
  </div>`;

  $("visuals").innerHTML = projects.map((p, i) => {
    const tag = p.code ? "a" : "div";
    const href = p.code ? `href="${p.code}" target="_blank" rel="noopener" aria-label="${p.title} source code"` : "";
    return `<div class="visual" data-i="${i}" style="--a:${p.a};--b:${p.b}">
      <div class="stage"><span class="num" aria-hidden="true">0${i + 1}</span>
        <${tag} class="frame" ${href}>
          <div class="border"><div class="cover"><svg viewBox="0 0 520 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${art_(p)[p.art]}</svg></div></div>
          <span class="chip">${p.stack.slice(0, 2).join(" · ")}</span>
        </${tag}>
      </div>
      <div class="mobile-info">${info(p)}</div>
    </div>`;
  }).join("");
  $("dots").innerHTML = projects.map((p, i) => `<button type="button" data-i="${i}" aria-label="Show ${p.title}"></button>`).join("");

  let active = -1;
  const visuals = all(".visual");
  const showProject = (i) => {
    if (i === active) return;
    active = i;
    $("details").innerHTML = info(projects[i]);
    all("button", $("dots")).forEach((d, k) => d.classList.toggle("on", k === i));
    countAll($("details"));
  };
  $("dots").addEventListener("click", (e) => {
    const i = e.target.dataset.i;
    if (i !== undefined) visuals[i].scrollIntoView({ block: "center" });
  });

  const words = ["ACCESSIBLE", "RESPONSIVE", "OFFLINE-FIRST", "SCALABLE", "SECURE", "RELIABLE", "FAST", "TESTED", "MAINTAINABLE"];
  all("[data-ribbon]").forEach((el) => (el.innerHTML = words.concat(words, words, words).map((w) => `<span>${w}</span>`).join("")));

  /* ---------- Counting, reveals, scramble ---------- */
  function countAll(scope) {
    if (calm) return;
    all("[data-count]", scope).forEach((el) => {
      const raw = el.dataset.count, end = Number(raw), places = (raw.split(".")[1] || "").length, start = performance.now();
      const step = (now) => {
        const t = clamp((now - start) / 1400);
        el.textContent = (end * (1 - (1 - t) ** 3)).toLocaleString("en-US", { minimumFractionDigits: places, maximumFractionDigits: places }) + el.dataset.suffix;
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }
  const scramble = (el) => {
    const text = el.dataset.text || (el.dataset.text = el.textContent);
    const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*<>/";
    let frame = 0;
    const timer = setInterval(() => {
      frame += 1;
      el.textContent = [...text].map((c, i) => (c === " " || i < frame / 2 ? c : glyphs[(Math.random() * glyphs.length) | 0])).join("");
      if (frame / 2 >= text.length) clearInterval(timer);
    }, 30);
  };
  const once = (selector, fn, threshold = 0.15) => {
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { fn(en.target); io.unobserve(en.target); }
    }), { threshold });
    all(selector).forEach((el) => io.observe(el));
  };
  once(".reveal", (el) => el.classList.add("in"), 0.1);
  once(".timeline .metrics", countAll, 0.4);
  once(".visual .mobile-info", countAll, 0.2);
  if (!calm) once(".scramble", scramble, 0.8);
  showProject(0);

  /* ---------- Headline ---------- */
  let n = 0;
  all("#headline > span").forEach((line) => {
    line.innerHTML = line.textContent.trim().split(/\s+/).map((w) => `<span class="word" style="animation-delay:${(document.body.classList.contains("booting") ? 1.5 : 0.2) + n++ * 0.07}s">${w}</span>`).join(" ");
  });

  /* ---------- Navigation ---------- */
  const hour = new Date().getHours();
  $("greet").textContent = hour < 12 ? "Good Morning" : hour < 17 ? "Good Afternoon" : "Good Evening";
  setTimeout(() => $("navpill").classList.add("open"), calm ? 0 : 3200);
  const burger = $("burger");
  const closeMenu = () => { $("navpill").classList.remove("mobile"); burger.setAttribute("aria-expanded", "false"); };
  burger.addEventListener("click", () => {
    const on = $("navpill").classList.toggle("mobile");
    $("navpill").classList.add("open");
    burger.setAttribute("aria-expanded", String(on));
  });
  $("navpill").addEventListener("click", (e) => { if (e.target.closest("a")) closeMenu(); });

  /* ---------- Copy email ---------- */
  let toastTimer;
  const toast = (msg) => {
    $("toast").textContent = msg;
    $("toast").classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => $("toast").classList.remove("on"), 2000);
  };
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(EMAIL); toast("Email copied"); }
    catch { location.href = `mailto:${EMAIL}`; }
  };
  all(".copy").forEach((b) => b.addEventListener("click", copyEmail));

  /* ---------- Command menu ---------- */
  const go = (id) => () => $(id).scrollIntoView();
  const open = (url) => () => window.open(url, "_blank", "noopener");
  const commands = [
    ["Home", "Section", go("home")], ["About", "Section", go("about")], ["Work experience", "Section", go("work")],
    ["Projects", "Section", go("projects")], ["Skills", "Section", go("skills")], ["Contact", "Section", go("contact")],
    ["Copy email address", "Action", copyEmail], ["Send an email", "Action", () => (location.href = `mailto:${EMAIL}`)],
    ["Open LinkedIn", "Link", open("https://www.linkedin.com/in/sai-lochan-adusumalli-1a6bb824b")],
    ["Open GitHub", "Link", open("https://github.com/sailochan19171")],
  ];
  const palette = $("palette"), input = $("paletteInput"), list = $("paletteList");
  let found = commands, cursor = 0, opener = null;
  const draw = () => {
    list.innerHTML = found.length ? found.map(([name, kind], i) => `<li data-i="${i}" class="${i === cursor ? "on" : ""}">${name}<small>${kind}</small></li>`).join("") : "<li>No matches</li>";
    list.querySelector(".on")?.scrollIntoView({ block: "nearest" });
  };
  const toggle = (show) => {
    if (show) { opener = document.activeElement; input.value = ""; found = commands; cursor = 0; palette.hidden = false; draw(); input.focus(); }
    else { palette.hidden = true; opener?.focus({ preventScroll: true }); }
  };
  const run = (i) => { const cmd = found[i]; if (cmd) { toggle(false); cmd[2](); } };
  $("cmdBtn").addEventListener("click", () => toggle(true));
  input.addEventListener("input", () => { found = commands.filter(([name]) => name.toLowerCase().includes(input.value.toLowerCase().trim())); cursor = 0; draw(); });
  list.addEventListener("click", (e) => { const li = e.target.closest("li[data-i]"); if (li) run(Number(li.dataset.i)); });
  palette.addEventListener("click", (e) => { if (e.target === palette) toggle(false); });
  addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); toggle(palette.hidden); return; }
    if (palette.hidden) return;
    if (e.key === "Escape") toggle(false);
    else if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); cursor = (cursor + (e.key === "ArrowDown" ? 1 : -1) + found.length) % (found.length || 1); draw(); }
    else if (e.key === "Enter") { e.preventDefault(); run(cursor); }
    else if (e.key === "Tab") { e.preventDefault(); input.focus(); }
  });

  /* ---------- Clocks and time zones ---------- */
  let zone = "Asia/Kolkata";
  const time = (tz, seconds) => new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "2-digit", minute: "2-digit", second: seconds ? "2-digit" : undefined }).format(new Date());
  const tick = () => { $("hudTime").textContent = `IST ${time("Asia/Kolkata", true)}`; $("zoneTime").textContent = time(zone); };
  tick();
  setInterval(tick, 1000);
  let focus = { lat: 17, lon: 78 };
  all(".zones button").forEach((b) => b.addEventListener("click", () => {
    all(".zones button").forEach((x) => x.classList.toggle("on", x === b));
    focus = { lat: Number(b.dataset.lat), lon: Number(b.dataset.lon) };
    zone = b.dataset.tz;
    $("zoneName").textContent = b.dataset.name;
    tick();
    if (calm) globe.paint(0);
  }));

  /* ---------- Canvases: only animate while visible ---------- */
  function scene(canvas, setup, paint) {
    const ctx = canvas.getContext("2d");
    const state = { w: 0, h: 0, visible: false };
    const api = { paint: (t) => paint(ctx, state, t) };
    const size = () => {
      const ratio = Math.min(devicePixelRatio || 1, 1.5);
      state.w = canvas.clientWidth; state.h = canvas.clientHeight;
      canvas.width = state.w * ratio; canvas.height = state.h * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      setup(state);
      api.paint(0);
    };
    new ResizeObserver(size).observe(canvas);
    new IntersectionObserver(([e]) => (state.visible = e.isIntersecting)).observe(canvas);
    if (!calm) {
      const loop = (t) => { if (state.visible && state.w) api.paint(t); requestAnimationFrame(loop); };
      requestAnimationFrame(loop);
    }
    return api;
  }

  // Hero: a rotating planet of points with a star field above it
  scene($("planet"), (s) => {
    s.R = Math.max(s.w * 0.72, 520);
    s.cy = s.h + s.R - Math.min(s.h * 0.17, 150);
    s.stars = Array.from({ length: Math.min(420, (s.w * s.h) / 4200) | 0 }, () => [Math.random() * s.w, Math.random() * s.h, Math.random() * 1.2 + 0.2, Math.random() * 6.3]);
    const count = s.w < 700 ? 2600 : 6000;
    s.dots = Array.from({ length: count }, () => [Math.acos(1 - Math.random() * 0.9), Math.random() * Math.PI * 2, Math.random()]);
  }, (ctx, s, t) => {
    ctx.clearRect(0, 0, s.w, s.h);
    ctx.fillStyle = "#fff";
    for (const [x, y, r, p] of s.stars) {
      ctx.globalAlpha = 0.2 + 0.55 * Math.abs(Math.sin(p + t / 1300));
      ctx.fillRect(x, y, r, r);
    }
    const spin = t * 0.00003;
    for (const [polar, az, rnd] of s.dots) {
      // axis points at the viewer, tipped upwards, so points crowd the visible horizon
      const x = Math.sin(polar) * Math.cos(az + spin);
      const y = Math.sin(polar) * Math.sin(az + spin);
      const z = Math.cos(polar);
      const px = s.w / 2 + x * s.R, py = s.cy - Math.abs(y) * s.R;
      if (py > s.h || px < 0 || px > s.w) continue;
      const limb = 1 - Math.max(0, z);
      ctx.globalAlpha = 0.18 + 0.8 * limb * limb * (0.75 + 0.25 * Math.sin(t / 600 + rnd * 40));
      ctx.fillStyle = limb > 0.55 ? "#ff9a45" : "#6d8dff";
      const d = 0.7 + rnd * 1.5;
      ctx.fillRect(px, py, d, d);
    }
    ctx.globalAlpha = 1;
  });

  // Time zone card: dotted globe that turns to the chosen place
  const land = [[52, -105, 20, 34], [66, -100, 12, 55], [32, -100, 12, 18], [16, -90, 8, 10], [73, -40, 10, 20], [-8, -60, 20, 18], [-30, -65, 20, 10], [8, 20, 24, 28], [-15, 25, 20, 15], [50, 12, 12, 22], [62, 40, 12, 40], [62, 105, 14, 60], [40, 90, 14, 40], [24, 45, 11, 13], [21, 79, 13, 9], [15, 103, 10, 9], [32, 112, 12, 12], [-25, 134, 12, 20], [38, 138, 8, 4], [0, 115, 6, 18], [54, -3, 5, 4]];
  const isLand = (lat, lon) => land.some(([a, o, ra, ro]) => ((lat - a) / ra) ** 2 + (((((lon - o) % 360) + 540) % 360 - 180) / ro) ** 2 < 1);
  const sphere = [];
  for (let lat = -80; lat <= 84; lat += 3) {
    const step = 3 / Math.max(0.2, Math.cos((lat * Math.PI) / 180));
    for (let lon = -180; lon < 180; lon += step) sphere.push([(lat * Math.PI) / 180, (lon * Math.PI) / 180, isLand(lat, lon)]);
  }
  const view = { lat: 17, lon: 78 };
  const globe = scene($("globe"), () => {}, (ctx, s, t) => {
    const ease = calm ? 1 : 0.06;
    view.lat += (focus.lat - view.lat) * ease;
    view.lon += (((focus.lon - view.lon + 540) % 360) - 180) * ease;
    ctx.clearRect(0, 0, s.w, s.h);
    const R = Math.min(s.w * 0.52, s.h * 0.6), cx = s.w / 2, cy = s.h * 0.52;
    const glow = ctx.createRadialGradient(cx, cy, R * 0.7, cx, cy, R * 1.25);
    glow.addColorStop(0, "rgba(249,115,22,0.13)");
    glow.addColorStop(1, "rgba(249,115,22,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, s.w, s.h);
    const lat0 = ((view.lat - 12) * Math.PI) / 180, lon0 = (view.lon * Math.PI) / 180;
    const project = (lat, lon) => {
      const d = lon - lon0;
      return [
        cx + R * Math.cos(lat) * Math.sin(d),
        cy - R * (Math.cos(lat0) * Math.sin(lat) - Math.sin(lat0) * Math.cos(lat) * Math.cos(d)),
        Math.sin(lat0) * Math.sin(lat) + Math.cos(lat0) * Math.cos(lat) * Math.cos(d),
      ];
    };
    for (const [lat, lon, solid] of sphere) {
      const [x, y, z] = project(lat, lon);
      if (z < 0) continue;
      ctx.globalAlpha = (solid ? 0.95 : 0.16) * (0.25 + 0.75 * z);
      ctx.fillStyle = solid ? "#fdba74" : "#94a3b8";
      const d = solid ? 2.2 : 1.2;
      ctx.fillRect(x, y, d, d);
    }
    const [mx, my, mz] = project((focus.lat * Math.PI) / 180, (focus.lon * Math.PI) / 180);
    if (mz > 0) {
      const pulse = (t % 1600) / 1600;
      ctx.globalAlpha = 1 - pulse;
      ctx.strokeStyle = "#f97316";
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(mx, my, 5 + pulse * 18, 0, 6.3); ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.fillStyle = "#fff";
      ctx.beginPath(); ctx.arc(mx, my, 5, 0, 6.3); ctx.fill();
    }
    ctx.globalAlpha = 1;
  });

  // Closing section: slow drifting colour
  scene($("smoke"), () => {}, (ctx, s, t) => {
    ctx.clearRect(0, 0, s.w, s.h);
    [["37,99,235", 0], ["88,28,135", 2.1], ["15,118,110", 4.2]].forEach(([rgb, p]) => {
      const x = s.w * (0.5 + 0.34 * Math.sin(t / 5200 + p)), y = s.h * (0.5 + 0.24 * Math.cos(t / 4300 + p * 1.7)), r = Math.max(s.w, s.h) * 0.42;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, `rgba(${rgb},0.55)`);
      g.addColorStop(1, `rgba(${rgb},0)`);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, s.w, s.h);
    });
  });

  /* ---------- About carousel ---------- */
  const slides = all(".slide");
  let front = 1, auto;
  const arrange = () => slides.forEach((s, i) => (s.dataset.pos = (i - front + slides.length) % slides.length));
  const play = () => { clearInterval(auto); if (!calm) auto = setInterval(() => { front = (front + 1) % slides.length; arrange(); }, 3500); };
  slides.forEach((s, i) => s.addEventListener("click", () => { front = i; arrange(); play(); }));
  $("arc").addEventListener("pointerenter", () => clearInterval(auto));
  $("arc").addEventListener("pointerleave", play);
  arrange();
  play();

  /* ---------- Pointer effects ---------- */
  all(".tile, .card").forEach((el) => el.addEventListener("pointermove", (e) => {
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  }));
  const tilt = { x: 0, y: 0 };
  if (fine && !calm) {
    const lean = (el, max, base = "") => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        el.style.transform = `${base} rotateX(${-((e.clientY - r.top) / r.height - 0.5) * max}deg) rotateY(${((e.clientX - r.left) / r.width - 0.5) * max}deg)`;
      });
      el.addEventListener("pointerleave", () => (el.style.transform = ""));
    };
    all(".tilt").forEach((el) => lean(el, 5, "perspective(1200px)"));
    all(".frame").forEach((el) => lean(el, 12));
    all(".magnetic").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.22}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
      });
      el.addEventListener("pointerleave", () => (el.style.transform = ""));
    });
    addEventListener("pointermove", (e) => {
      if (scrollY > innerHeight) return;
      tilt.y = (e.clientX / innerWidth - 0.5) * 8;
      tilt.x = -(e.clientY / innerHeight - 0.5) * 6;
      queue();
    }, { passive: true });
  }

  /* ---------- Scroll effects ---------- */
  const navLinks = all(".menu a:not(.solid)");
  const sections = ["home", "about", "work", "projects", "skills"].map($);
  let waiting = false;
  function onFrame() {
    waiting = false;
    const vh = innerHeight, max = root.scrollHeight - vh;
    $("progress").style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;

    const here = sections.filter((s) => s.getBoundingClientRect().top < vh * 0.45)
      .sort((a, b) => b.getBoundingClientRect().top - a.getBoundingClientRect().top)[0];
    navLinks.forEach((a) => a.classList.toggle("on", a.hash === `#${here?.id || "home"}`));

    const middle = visuals.findIndex((v) => { const r = v.getBoundingClientRect(); return r.top <= vh / 2 && r.bottom > vh / 2; });
    if (middle >= 0) showProject(middle);
    if (calm) return;

    if (scrollY < vh * 1.2) {
      const p = clamp(scrollY / vh);
      $("heroInner").style.transform = `translateY(${p * 120}px) scale(${1 - p * 0.18}) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`;
      $("heroInner").style.opacity = 1 - clamp(p / 0.85);
    }
    const line = $("timeline").getBoundingClientRect();
    $("rail").style.transform = `scaleY(${clamp((vh * 0.65 - line.top) / line.height)})`;
    all(".xp").forEach((x) => {
      const p = clamp((vh - x.getBoundingClientRect().top) / (vh * 0.45));
      const card = x.querySelector(".card");
      card.style.transform = p >= 1 ? "none" : `perspective(1400px) translateY(${(1 - p) * 60}px) rotateX(${(1 - p) * 20}deg) scale(${0.92 + p * 0.08})`;
      card.style.opacity = 0.2 + 0.8 * clamp(p / 0.6);
    });
    const wide = innerWidth >= 1024;
    visuals.forEach((v) => {
      const stage = v.firstElementChild, r = stage.getBoundingClientRect();
      const off = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / vh));
      stage.style.transform = wide ? `perspective(1400px) rotateX(${off * 20}deg) scale(${1 - Math.abs(off) * 0.12})` : "";
      stage.style.opacity = wide ? 1 - Math.abs(off) * 0.6 : 1;
    });
    const sauce = $("skills").getBoundingClientRect();
    $("blob").style.transform = `rotate(${clamp((vh - sauce.top) / (vh + sauce.height)) * 360}deg)`;
  }
  function queue() { if (!waiting) { waiting = true; requestAnimationFrame(onFrame); } }
  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", queue);
  onFrame();

  $("year").textContent = new Date().getFullYear();
})();

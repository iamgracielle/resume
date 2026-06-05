/* ============================================================
   Gracielle Bassig — interactive résumé
   Vanilla JS + SVG. No external dependencies.
   ============================================================ */
(function () {
  "use strict";
  const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const COL = { emerald: "#0f7a5f", emeraldDeep: "#0a5644", gold: "#bd8a2c", slate: "#3c6c79", clay: "#b85a3c", plum: "#76506a" };

  /* ---------------- DATA ---------------- */

  const NUMBERS = [
    { pre: "",  value: 15,   suffix: "+", label: "Years of experience" },
    { pre: "₱", value: 10,   suffix: "M", label: "Annual operating budget" },
    { pre: "",  value: 50,   suffix: "+", label: "Instructors trained & developed" },
    { pre: "",  value: 88.6, suffix: "",  label: "LPT licensure rating / 100" },
    { pre: "",  value: 100,  suffix: "%", label: "On-time delivery achieved" },
  ];

  const KPIS = [
    { value: 35,  dir: "↓", suffix: "%",  color: COL.emerald, label: "Operational risk reduced",        ctx: "Built corporate governance from a sole-proprietorship structure." },
    { value: 40,  dir: "↑", suffix: "%",  color: COL.gold,    label: "Staff onboarding efficiency",      ctx: "Documentation system for processes, policies & procedures." },
    { value: 90,  dir: "",  suffix: "%",  color: COL.slate,   label: "Program performance efficiency",   ctx: "Trained & developed 30–50+ instructors." },
    { value: 80,  dir: "",  suffix: "%+", color: COL.clay,    label: "Positive stakeholder feedback",    ctx: "Executive communications & community relations." },
    { value: 25,  dir: "↑", suffix: "%",  color: COL.plum,    label: "Instructor effectiveness",         ctx: "Individualized coaching & performance evaluations." },
    { value: 100, dir: "",  suffix: "%",  color: COL.emeraldDeep, label: "Team retention",               ctx: "Zero attrition through a 3-month delivery-model transition." },
  ];

  // Career — most recent first
  const TIMELINE = [
    { period: "2024 — Present", role: "Vice President", org: "JOPERS Enterprises, Inc.", star: true,
      note: "Owns the ₱10M operating budget, board governance, payables/receivables and executive communications — safeguarding assets and growing retained earnings." },
    { period: "2020 — 2023", role: "Instructor / Trainer", org: "Outsourcing Solutions, Inc.",
      note: "Trained & developed 30–50+ instructors and directed a delivery-model transition in 3 months with zero attrition." },
    { period: "2009 — 2024", role: "Sales & Marketing Manager · Corporate Secretary", org: "JOPERS Enterprises, Inc.",
      note: "Led the sole-proprietorship-to-corporate transition, built governance and QA systems, and drove the company's highest-ever sales." },
    { period: "2007", role: "Licensed Professional Teacher", org: "De La Salle University — Manila",
      note: "Graduated BSEd (Mathematics) as Outstanding Student Teacher — the foundation for a career built on developing people." },
  ];

  const DOMAINS = [
    { name: "Finance & Operations", color: COL.emerald, items: ["Budget Planning & Accountability", "Payables & Receivables", "Bank Reconciliation", "Financial Strategy & Planning", "Financial Performance Tracking", "Operations Scaling", "Business Administration"] },
    { name: "People & Leadership", color: COL.slate, items: ["Recruitment, Hiring & Training", "Performance Management", "Mentoring & Succession Planning", "Conflict Resolution & Mediation", "Institutional Culture Building", "Contractor & Employee Relations"] },
    { name: "Process, Quality & Governance", color: COL.gold, items: ["Process Development & Documentation", "Organizational Systems Design", "Quality Assurance", "Project Coordination", "Compliance & Regulatory Mgmt"] },
    { name: "Learning & Enablement", color: COL.clay, items: ["Educational Program Development", "Workshop & Training Facilitation"] },
    { name: "Tools", color: COL.plum, items: ["MS Office Suite (Advanced)", "Generative AI"] },
  ];

  const EXPERIENCE = [
    { role: "Vice President", org: "JOPERS Enterprises, Inc.", period: "Apr 2024 — Present", accent: COL.emerald, points: [
      "Oversee the <b>₱10M</b> annual operating budget, bill payments, financial performance tracking and asset safeguarding, aligned to corporate governance standards.",
      "Spearheaded regular board meetings with <b>complete attendance</b> and timely resolutions.",
      "Manage payables & receivables, bank reconciliation and cash-flow optimisation — <b>growing retained earnings</b>.",
      "Produce executive communications with <b>80%+</b> positive stakeholder feedback, strengthening institutional credibility.",
      "Advise HR leadership on labour-law implementation and regulatory compliance.",
    ]},
    { role: "Sales & Marketing Manager · Corporate Secretary", org: "JOPERS Enterprises, Inc.", period: "Nov 2009 — Apr 2024 · 15-yr tenure", accent: COL.gold, points: [
      "Led the company's transition from sole proprietorship to corporate structure — establishing governance systems and reducing operational risk by <b>35%</b>.",
      "Implemented a Project Tracking System that streamlined the sales pipeline and contributed to the <b>highest-ever sales</b> in company history.",
      "Established a Quality Assurance framework — lifting on-time delivery to <b>100%</b> with near-zero product recalls.",
      "Built a documentation system for processes & procedures, improving organisational efficiency and onboarding by <b>40%</b>.",
      "Spearheaded the 30th-anniversary celebration and institutional marketing strategy.",
    ]},
    { role: "Instructor / Trainer", org: "Outsourcing Solutions, Inc.", period: "Apr 2020 — Dec 2023", accent: COL.slate, points: [
      "Trained & developed <b>30–50+</b> instructors across instructional design, delivery and engagement — achieving a <b>90%</b> performance-efficiency rating.",
      "Directed a transition to a new instructional-delivery model in <b>3 months</b> with <b>zero attrition</b>.",
      "Resolved <b>80%+</b> of administrative and instructional issues through mediation and collaborative planning.",
      "Improved instructor effectiveness by <b>25%</b> through individualised coaching and evaluations.",
    ]},
  ];

  const EDUCATION = [
    { year: "2025 — 26", title: "Master in Innovation & Business", org: "Asian Institute of Management (AIM)", note: "Specialised 18-month programme empowering leaders to drive innovation across corporate and startup environments. In progress." },
    { year: "2020", title: "BYU-Pathway Connect", org: "BYU-Pathway Worldwide", note: "University-preparation in Life, Professional & University skills. Promoted to Instructor, then advanced to Trainer." },
    { year: "2010", title: "Manager's Course", org: "University of the Philippines — Institute for Small-Scale Industries", note: "Management structure, finance, sales & marketing, production, technology and legal compliance for SMEs." },
    { year: "2007", title: "BSEd, major in Mathematics", org: "De La Salle University — Manila", note: "Outstanding Student Teacher Awardee · Licensed Professional Teacher." },
  ];

  const CREDS = [
    { icon: "badge", name: "Licensed Professional Teacher (LPT)", meta: "PRC · Lic. 0948089 · Rating 88.60 · 2007" },
    { icon: "star",  name: "Outstanding Student Teacher Award", meta: "DLSU College of Education · 2007" },
    { icon: "cap",   name: "M. Innovation & Business — in progress", meta: "Asian Institute of Management · 2025–26" },
  ];

  /* ---------------- helpers ---------------- */
  const $ = (s, r = document) => r.querySelector(s);
  const el = (t, c, h) => { const n = document.createElement(t); if (c) n.className = c; if (h != null) n.innerHTML = h; return n; };
  const SVGNS = "http://www.w3.org/2000/svg";
  const svgEl = (t, attrs) => { const n = document.createElementNS(SVGNS, t); for (const k in attrs) n.setAttribute(k, attrs[k]); return n; };
  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
  const isInt = (v) => v % 1 === 0;

  function countUp(node, target, suffix, dur = 1500) {
    const dec = !isInt(target);
    const fmt = (v) => (dec ? v.toFixed(1) : Math.round(v)) + suffix;
    if (REDUCED) { node.textContent = fmt(target); return; }
    const t0 = performance.now();
    (function tick(now) {
      const p = Math.min(1, (now - t0) / dur);
      node.textContent = fmt(easeOutCubic(p) * target);
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
  }

  function onView(node, cb, threshold = 0.3) {
    if (REDUCED || !node) { cb(); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { cb(); io.disconnect(); } }), { threshold });
    io.observe(node);
  }

  /* ---------------- numbers ---------------- */
  function renderNumbers() {
    const g = $("#numbersGrid");
    NUMBERS.forEach((n) => {
      const f = el("div", "fig");
      f.innerHTML = `<div class="fig__num">${n.pre ? `<span class="pre">${n.pre}</span>` : ""}<span data-count="${n.value}" data-suffix="${n.suffix}">0</span></div>
                     <div class="fig__label">${n.label}</div>`;
      g.appendChild(f);
    });
  }
  function setupCounters() {
    document.querySelectorAll("[data-count]").forEach((node) => {
      onView(node, () => countUp(node, +node.getAttribute("data-count"), node.getAttribute("data-suffix") || ""), 0.6);
    });
  }

  /* ---------------- hero snapshot ring ---------------- */
  function setupSnap() {
    const svg = $(".snap__ring svg");
    if (svg) {
      const defs = svgEl("defs", {});
      defs.innerHTML = `<linearGradient id="snapGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${COL.emerald}"/><stop offset="1" stop-color="${COL.gold}"/></linearGradient>`;
      svg.prepend(defs);
    }
    const fill = $("#snapFill");
    if (fill) { const len = 2 * Math.PI * 86; onView($(".snap"), () => { fill.style.strokeDashoffset = len * 0.16; }, 0.4); }
  }

  /* ---------------- KPI rings ---------------- */
  function renderKpis() {
    const wrap = $("#kpis");
    KPIS.forEach((k) => {
      const card = el("div", "kpi");
      const r = 34, circ = 2 * Math.PI * r;
      card.innerHTML = `
        <div class="kpi__ring">
          <svg viewBox="0 0 80 80">
            <circle class="t" cx="40" cy="40" r="${r}"></circle>
            <circle class="f" cx="40" cy="40" r="${r}" stroke="${k.color}"></circle>
          </svg>
          <div class="kpi__val"><span data-count="${k.value}" data-suffix="${k.suffix}">0</span></div>
        </div>
        <div class="kpi__dir" style="color:${k.color}">${k.dir ? k.dir + " change" : "achieved"}</div>
        <div class="kpi__label">${k.label}</div>
        <div class="kpi__ctx">${k.ctx}</div>`;
      wrap.appendChild(card);
      const f = card.querySelector(".f");
      f.style.strokeDasharray = circ;
      f.style.strokeDashoffset = circ;
      onView(card, () => { f.style.strokeDashoffset = circ * (1 - k.value / 100); }, 0.4);
    });
  }

  /* ---------------- timeline ---------------- */
  function renderTimeline() {
    const root = $("#timeline");
    const line = el("div", "tl-line", "<span></span>");
    const items = el("div", "tl-items");
    TIMELINE.forEach((t) => {
      const it = el("div", "tl-item" + (t.star ? " tl-item--star" : ""));
      it.innerHTML = `
        <span class="tl-node"></span>
        <div class="tl-head"><span class="tl-role">${t.role}</span><span class="tl-period">${t.period}</span></div>
        <div class="tl-org">${t.org}</div>
        <p class="tl-note">${t.note}</p>`;
      items.appendChild(it);
    });
    root.appendChild(line); root.appendChild(items);
    onView(root, () => { line.querySelector("span").style.height = "100%"; }, 0.15);
    items.querySelectorAll(".tl-item").forEach((it, i) => onView(it, () => setTimeout(() => it.classList.add("is-in"), i * 110), 0.2));
  }

  /* ---------------- donut + domains ---------------- */
  function renderStrengths() {
    const donut = $("#donut");
    const detail = $("#domains");
    const total = DOMAINS.reduce((s, d) => s + d.items.length, 0);
    const r = 40, circ = 2 * Math.PI * r, gap = 3;

    const svg = svgEl("svg", { viewBox: "0 0 120 120" });
    let cum = 0;
    DOMAINS.forEach((d, i) => {
      const frac = d.items.length / total;
      const segLen = frac * circ;
      const seg = svgEl("circle", { class: "donut__seg", cx: 60, cy: 60, r, stroke: d.color,
        "stroke-dasharray": `${Math.max(0, segLen - gap)} ${circ - Math.max(0, segLen - gap)}`,
        "stroke-dashoffset": `${-cum}` });
      seg.dataset.idx = i;
      svg.appendChild(seg);
      cum += segLen;
    });
    donut.appendChild(svg);
    const center = el("div", "donut__center", `<span class="big" data-count="${total}" data-suffix="">0</span><span class="small">competencies</span>`);
    donut.appendChild(center);

    DOMAINS.forEach((d, i) => {
      const card = el("div", "domain");
      card.dataset.idx = i;
      card.innerHTML = `
        <div class="domain__top"><span class="domain__dot" style="background:${d.color}"></span>
          <span class="domain__name">${d.name}</span><span class="domain__count">${d.items.length}</span></div>
        <div class="domain__tags">${d.items.map((x) => `<span>${x}</span>`).join("")}</div>`;
      detail.appendChild(card);
    });

    const segs = svg.querySelectorAll(".donut__seg");
    const cards = detail.querySelectorAll(".domain");
    const focus = (i, on) => {
      donut.classList.toggle("is-focusing", on);
      segs.forEach((s) => s.classList.toggle("is-hot", on && +s.dataset.idx === i));
      cards.forEach((c) => c.classList.toggle("is-hot", on && +c.dataset.idx === i));
    };
    segs.forEach((s) => { s.addEventListener("mouseenter", () => focus(+s.dataset.idx, true)); s.addEventListener("mouseleave", () => focus(0, false)); });
    cards.forEach((c) => { c.addEventListener("mouseenter", () => focus(+c.dataset.idx, true)); c.addEventListener("mouseleave", () => focus(0, false)); });

    // reveal
    if (!REDUCED) {
      donut.style.opacity = "0"; donut.style.transform = "scale(.86)"; donut.style.transition = "opacity .8s var(--ease,ease), transform .8s var(--ease,ease)";
      onView(donut, () => { donut.style.opacity = "1"; donut.style.transform = "none"; }, 0.3);
    }
  }

  /* ---------------- experience ---------------- */
  function renderExperience() {
    const wrap = $("#experienceList");
    EXPERIENCE.forEach((x, i) => {
      const card = el("div", "xp-card reveal"); card.setAttribute("data-reveal", "");
      card.style.setProperty("--accent", x.accent);
      card.innerHTML = `
        <div class="xp-card__head"><span class="xp-card__role">${x.role}</span><span class="xp-card__period">${x.period}</span></div>
        <div class="xp-card__org">${x.org}</div>
        <ul class="xp-card__list">${x.points.map((p) => `<li>${p}</li>`).join("")}</ul>`;
      wrap.appendChild(card);
    });
  }

  /* ---------------- education + creds ---------------- */
  const ICONS = {
    badge: '<path fill="currentColor" d="m12 2 2.4 1.8 3 .1 1 2.8 2.4 1.7-.9 2.9.9 2.9-2.4 1.7-1 2.8-3 .1L12 22l-2.4-1.8-3-.1-1-2.8-2.4-1.7.9-2.9-.9-2.9 2.4-1.7 1-2.8 3-.1L12 2Zm-1 12.5 5-5L14.6 8 11 11.6 9.4 10 8 11.4l3 3.1Z"/>',
    star: '<path fill="currentColor" d="m12 2 2.9 6.3 6.9.7-5.1 4.6 1.4 6.8L12 17.8 5.9 21.2l1.4-6.8L2.2 9l6.9-.7L12 2Z"/>',
    cap: '<path fill="currentColor" d="M12 3 1 9l11 6 9-4.9V17h2V9L12 3Zm0 13.3L4 12v3.5C4 17.4 7.6 19 12 19s8-1.6 8-3.5V12l-8 4.3Z"/>',
  };
  function renderEducation() {
    const list = $("#educationList");
    EDUCATION.forEach((e) => {
      const row = el("div", "edu reveal"); row.setAttribute("data-reveal", "");
      row.innerHTML = `<span class="edu__year">${e.year}</span>
        <div><div class="edu__title">${e.title}</div><div class="edu__org">${e.org}</div></div>
        <p class="edu__note">${e.note}</p>`;
      list.appendChild(row);
    });
    const cwrap = $("#credsList");
    CREDS.forEach((c) => {
      const row = el("div", "cred");
      row.innerHTML = `<span class="cred__icon"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[c.icon]}</svg></span>
        <div class="cred__name">${c.name}</div><div class="cred__meta">${c.meta}</div>`;
      cwrap.appendChild(row);
    });
  }

  /* ---------------- nav + reveal ---------------- */
  function setupNav() {
    const nav = $("#nav"), bar = $("#scrollbar");
    const links = [...document.querySelectorAll("[data-nav]")];
    const sections = links.map((a) => $(a.getAttribute("href"))).filter(Boolean);
    function onScroll() {
      const y = scrollY, doc = document.documentElement;
      nav.classList.toggle("is-stuck", y > 40);
      if (bar) bar.style.width = (y / (doc.scrollHeight - doc.clientHeight || 1) * 100).toFixed(2) + "%";
      let active = null;
      sections.forEach((s) => { if (s.getBoundingClientRect().top <= 130) active = s.id; });
      links.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + active));
    }
    addEventListener("scroll", onScroll, { passive: true }); onScroll();
  }
  function setupReveal() {
    if (REDUCED) { document.querySelectorAll(".reveal").forEach((n) => n.classList.add("is-in")); return; }
    const io = new IntersectionObserver((es) => es.forEach((e, i) => { if (e.isIntersecting) { setTimeout(() => e.target.classList.add("is-in"), (i % 6) * 80); io.unobserve(e.target); } }), { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((n) => io.observe(n));
  }

  function init() {
    const y = $("#year"); if (y) y.textContent = "2026";
    renderNumbers(); renderKpis(); renderTimeline(); renderStrengths(); renderExperience(); renderEducation();
    setupCounters(); setupSnap(); setupNav();
    requestAnimationFrame(setupReveal);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();

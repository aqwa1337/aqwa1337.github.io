(() => {
  "use strict";

  const USER = "aqwa1337";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const LANG_COLORS = {
    "C++": "#f34b7d", "C": "#555555", "Rust": "#dea584", "C#": "#178600",
    "Go": "#00ADD8", "Python": "#3572A5", "JavaScript": "#f1e05a",
    "TypeScript": "#3178c6", "CMake": "#DA3434", "HTML": "#e34c26", "CSS": "#a78bfa"
  };

  const SHOWCASE = [
    {
      src: "assets/showcase/ui-1.jpg",
      cat: "controls",
      tag: { ru: "Панель управления", en: "Control Surface" },
      title: { ru: "Dark-Matte двухколоночный лейаут", en: "Dark-Matte Two-Column Layout" },
      desc: { ru: "Модульная сетка карточек, кастомные слайдеры с единицами измерения и плавающий нижний док навигации.", en: "Modular card grid, custom value-formatted sliders, and a floating bottom navigation pill dock." }
    },
    {
      src: "assets/showcase/ui-2.jpg",
      cat: "controls",
      tag: { ru: "Поповер пресетов", en: "Presets Popover" },
      title: { ru: "Менеджер облачных и локальных конфигов", en: "Cloud & Local Preset Manager" },
      desc: { ru: "Быстрый фильтр по профилям, импорт/экспорт в один клик и мгновенное переключение активного состояния.", en: "Instant profile search, one-click cloud/local sync actions, and active state rings." }
    },
    {
      src: "assets/showcase/ui-3.jpg",
      cat: "controls",
      tag: { ru: "Настройки UI", en: "UI Preferences" },
      title: { ru: "Масштабирование, темы и рендер-опции", en: "Runtime Scaling, Theme & Blur" },
      desc: { ru: "Контекстное меню профиля с переключением языка, DPI-масштаба (100%+), размытия фона и 3D-превью.", en: "Contextual profile popover controlling localization, DPI scale, backdrop blur, and 3D skin preview." }
    },
    {
      src: "assets/showcase/ui-4.jpg",
      cat: "3d",
      tag: { ru: "3D превью", en: "3D Preview" },
      title: { ru: "Интерактивный предпросмотр модели и слоёв", en: "Interactive Model & Layer Preview" },
      desc: { ru: "Живая сцена предпросмотра материалов, свечения и индикаторов рядом с настройками рендера.", en: "Live viewport previewing shader layers, glow parameters, and bounding indicators side-by-side." }
    },
    {
      src: "assets/showcase/ui-5.jpg",
      cat: "hud",
      tag: { ru: "Симуляция", en: "Simulation HUD" },
      title: { ru: "Расчёт траектории и база локаций", en: "Trajectory Solver & Location Browser" },
      desc: { ru: "Физическая проверка траектории (дистанция и время полёта в секундах), поиск по точкам и пошаговая подсказка.", en: "Flight-time physics verification, searchable map callouts, and step-by-step alignment cues." }
    },
    {
      src: "assets/showcase/ui-6.jpg",
      cat: "3d",
      tag: { ru: "Инвентарь", en: "Asset Browser" },
      title: { ru: "3D-экипировка и сетка предметов", en: "3D Loadout & Categorized Grid" },
      desc: { ru: "Четырёхколоночный каталог предметов по классам с полноростовым 3D-рендером персонажа, ножей и перчаток.", en: "Four-column categorized asset browser paired with full-body 3D character, knife, and glove rendering." }
    }
  ];

  const I18N = {
    ru: {
      skip: "Перейти к содержимому",
      "nav.about": "Обо мне", "nav.skills": "Навыки", "nav.showcase": "Интерфейсы",
      "nav.exp": "Опыт", "nav.projects": "Проекты", "nav.services": "Услуги", "nav.contact": "Контакты",
      "hero.eyebrow": "доступен для заказов",
      "hero.lead": "Пишу на современном C++20 и разбираю бинарники. Работаю с Windows internals, ассемблером x86, x64 и ARM64, проектирую быстрые инструменты анализа, кастомные оверлеи и плавные графические интерфейсы.",
      "hero.cta0": "Заказать разработку", "hero.cta1": "Связаться", "hero.cta2": "Галерея UI",
      "metrics.repos": "Репозитории", "metrics.arch": "Архитектуры", "metrics.views": "Визиты",
      "about.title": "Обо мне",
      "about.p1": "Я C++ разработчик и реверс-инженер. Мне важно, как программа реально работает в памяти: от загрузчика PE, таблиц импорта и SIMD-сканеров до вывода компилятора и рендер-пайплайна оверлея.",
      "about.p2": "Предпочитаю чистую архитектуру без лишних зависимостей, проверяемые измерения вместо догадок и отзывчивый UI с физически точными пружинными анимациями.",
      "about.f1k": "Фокус", "about.f1v": "реверс, системное программирование, инструменты",
      "about.f2k": "Ассемблер", "about.f3k": "Языки", "about.f4k": "Графика и UI",
      "skills.title": "Навыки",
      "skills.c1": "Языки", "skills.c2": "Ассемблер и ABI", "skills.c3": "Windows и графика", "skills.c4": "Реверс-инструменты",
      "show.title": "Интерфейсы и UI-системы",
      "show.note": "Кастомные dark-matte панели, поповеры пресетов, 3D-превью моделей и HUD-симуляция. Нажми на карточку для просмотра в полном размере.",
      "show.f.all": "Все", "show.f.controls": "Панели и пресеты", "show.f.3d": "3D и инвентарь", "show.f.hud": "Симуляция",
      "exp.title": "Опыт и таймлайн",
      "exp.t1": "Системные утилиты, бинарный анализ и кастомные оверлеи",
      "exp.d1": "Разработка zero-dependency инструментов разбора PE32/PE32+ (Rich header, энтропия секций), векторизованных SSE2-сканеров сигнатур (~17+ GiB/s), OpenGL/DirectX рендер-хуков и модульных интерфейсов на Dear ImGui с аналитическими пружинами.",
      "exp.t2": "Реверс-инжиниринг и кроссплатформенный тулинг",
      "exp.d2": "Статический и динамический анализ в IDA Pro, Ghidra, x64dbg и Frida. Восстановление структур, виртуальных таблиц, RTTI и метаданных движков (Unity IL2CPP, Unreal), автоматизация пайплайнов дампа и верификации на Python, Rust, C# и Go.",
      "exp.t3": "Фундамент системного программирования Windows",
      "exp.d3": "Работа с виртуальной памятью, потоками, форматом PE, TEB/PEB и Win32 API. Первые собственные CLI-инструменты диагностики, парсеры бинарных форматов и изучение машинного кода x86/x64.",
      "projects.title": "Проекты на GitHub",
      "projects.note": "Публичные репозитории подгружаются с GitHub API в реальном времени.",
      "projects.all": "Все репозитории →",
      "projects.loading": "Загрузка…",
      "projects.empty": "Публичных репозиториев пока нет.",
      "projects.error": "Не удалось загрузить список репозиториев. Они доступны на GitHub.",
      "contact.title": "Контакты",
      "foot.views": "посещений:",
      "copied": "скопировано ✓"
    },
    en: {
      skip: "Skip to content",
      "nav.about": "About", "nav.skills": "Skills", "nav.showcase": "Interfaces",
      "nav.exp": "Experience", "nav.projects": "Projects", "nav.services": "Services", "nav.contact": "Contact",
      "hero.eyebrow": "available for work",
      "hero.lead": "I write modern C++20 and take binaries apart. Windows internals, x86, x64 and ARM64 assembly, high-throughput analysis tools, custom overlays, and responsive graphical interfaces.",
      "hero.cta0": "Hire / Services", "hero.cta1": "Get in touch", "hero.cta2": "UI Gallery",
      "metrics.repos": "Repositories", "metrics.arch": "Architectures", "metrics.views": "Visits",
      "about.title": "About",
      "about.p1": "I'm a C++ developer and reverse engineer. I care how software actually behaves in memory: from the PE loader, import tables, and SIMD pattern scanners to compiler output and overlay render pipelines.",
      "about.p2": "I favor zero-bloat architecture, measured facts over guesswork, and crisp interfaces driven by frame-rate-independent analytical springs.",
      "about.f1k": "Focus", "about.f1v": "reverse engineering, systems programming, tooling",
      "about.f2k": "Assembly", "about.f3k": "Languages", "about.f4k": "Graphics & UI",
      "skills.title": "Skills",
      "skills.c1": "Languages", "skills.c2": "Assembly & ABI", "skills.c3": "Windows & graphics", "skills.c4": "RE tooling",
      "show.title": "Interfaces & UI Systems",
      "show.note": "Custom dark-matte control surfaces, preset popovers, 3D model viewports, and simulation HUDs. Click any card to inspect full size.",
      "show.f.all": "All", "show.f.controls": "Controls & Presets", "show.f.3d": "3D & Inventory", "show.f.hud": "Simulation",
      "exp.title": "Experience & Timeline",
      "exp.t1": "Systems Tooling, Binary Analysis & Custom Overlays",
      "exp.d1": "Building zero-dependency PE32/PE32+ analyzers (Rich header, section entropy), SSE2 SIMD signature scanners (~17+ GiB/s), OpenGL/DirectX render hooks, and Dear ImGui interfaces powered by analytical springs.",
      "exp.t2": "Reverse Engineering & Multi-Architecture Tooling",
      "exp.d2": "Static and dynamic binary analysis in IDA Pro, Ghidra, x64dbg, and Frida. Recovering structures, vtables, RTTI, and engine metadata (Unity IL2CPP, Unreal), automating dump & verification pipelines in Python, Rust, C#, and Go.",
      "exp.t3": "Windows Systems Programming Foundations",
      "exp.d3": "Virtual memory, threads, PE format internals, TEB/PEB, and Win32 API. Built early diagnostic CLI tools, binary format parsers, and x86/x64 disassembly workflows.",
      "projects.title": "GitHub Projects",
      "projects.note": "Public repositories fetched live from the GitHub API.",
      "projects.all": "All repositories →",
      "projects.loading": "Loading…",
      "projects.empty": "No public repositories yet.",
      "projects.error": "Could not load the repository list. View them directly on GitHub.",
      "contact.title": "Contact",
      "foot.views": "visits:",
      "copied": "copied ✓"
    }
  };

  const ROLES = {
    ru: ["C++20 разработчик", "Реверс-инженер", "Системный программист", "x86 · x64 · ARM64 ASM", "Dear ImGui & Graphics UI"],
    en: ["C++20 developer", "Reverse engineer", "Systems programmer", "x86 · x64 · ARM64 ASM", "Dear ImGui & Graphics UI"]
  };

  let lang = (navigator.language || "ru").toLowerCase().startsWith("ru") ? "ru" : "en";
  const saved = localStorage.getItem("lang");
  if (saved === "ru" || saved === "en") lang = saved;

  const t = (k) => (I18N[lang][k] ?? I18N.ru[k] ?? k);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  let activeFilter = "all";
  let visibleShots = SHOWCASE;
  let lbIndex = 0;
  let lastTrigger = null;

  function renderShowcase() {
    const grid = document.getElementById("showcaseGrid");
    visibleShots = activeFilter === "all" ? SHOWCASE : SHOWCASE.filter((s) => s.cat === activeFilter);
    grid.innerHTML = visibleShots.map((s, idx) => `
      <button class="shot spotlight" type="button" data-idx="${idx}">
        <div class="shot-media">
          <img src="${esc(s.src)}" alt="${esc(s.title[lang])}" loading="lazy" decoding="async" width="800" height="600">
          <span class="shot-badge">${esc(s.tag[lang])}</span>
        </div>
        <div class="shot-body">
          <b>${esc(s.title[lang])}</b>
          <span>${esc(s.desc[lang])}</span>
        </div>
      </button>`).join("");
    bindSpotlights(grid);
  }

  // Lightbox
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lbImg");
  const lbTitle = document.getElementById("lbTitle");
  const lbDesc = document.getElementById("lbDesc");
  const lbCount = document.getElementById("lbCount");

  function updateLightbox() {
    if (!visibleShots.length) return;
    const item = visibleShots[lbIndex];
    lbImg.src = item.src;
    lbImg.alt = item.title[lang];
    lbTitle.textContent = item.title[lang];
    lbDesc.textContent = item.desc[lang];
    lbCount.textContent = `${lbIndex + 1} / ${visibleShots.length}`;
  }

  function openLightbox(idx, trigger) {
    lbIndex = idx;
    lastTrigger = trigger || null;
    updateLightbox();
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => lb.classList.add("is-open"));
    document.getElementById("lbClose").focus({ preventScroll: true });
  }

  function closeLightbox() {
    if (lb.hidden) return;
    lb.classList.remove("is-open");
    document.body.style.overflow = "";
    const finish = () => {
      lb.hidden = true;
      if (lastTrigger) lastTrigger.focus({ preventScroll: true });
    };
    if (reduce) finish();
    else setTimeout(finish, 220);
  }

  function stepLightbox(delta) {
    if (!visibleShots.length) return;
    lbIndex = (lbIndex + delta + visibleShots.length) % visibleShots.length;
    updateLightbox();
  }

  document.getElementById("showcaseGrid").addEventListener("click", (e) => {
    const btn = e.target.closest(".shot");
    if (!btn) return;
    openLightbox(Number(btn.dataset.idx) || 0, btn);
  });
  document.getElementById("lbClose").addEventListener("click", closeLightbox);
  document.getElementById("lbBackdrop").addEventListener("click", closeLightbox);
  document.getElementById("lbPrev").addEventListener("click", () => stepLightbox(-1));
  document.getElementById("lbNext").addEventListener("click", () => stepLightbox(1));
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLightbox();
    else if (e.key === "ArrowLeft") stepLightbox(-1);
    else if (e.key === "ArrowRight") stepLightbox(1);
  });

  document.querySelectorAll(".filter-bar .chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      activeFilter = chip.dataset.filter;
      document.querySelectorAll(".filter-bar .chip").forEach((c) => c.classList.toggle("active", c === chip));
      renderShowcase();
    });
  });

  function applyLang() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    document.getElementById("lang").textContent = lang === "ru" ? "RU / en" : "ru / EN";
    roleIdx = 0; roleChar = 0; roleDel = false;
    renderShowcase();
    renderRepos();
    if (!lb.hidden) updateLightbox();
  }

  // Role typewriter
  const roleEl = document.getElementById("role");
  let roleIdx = 0, roleChar = 0, roleDel = false;
  function tickRole() {
    const list = ROLES[lang];
    const word = list[roleIdx % list.length];
    if (reduce) { roleEl.textContent = word; setTimeout(() => { roleIdx++; tickRole(); }, 2600); return; }
    roleChar += roleDel ? -1 : 1;
    roleEl.textContent = word.slice(0, roleChar);
    let delay = roleDel ? 35 : 68;
    if (!roleDel && roleChar === word.length) { roleDel = true; delay = 1500; }
    else if (roleDel && roleChar === 0) { roleDel = false; roleIdx++; delay = 280; }
    setTimeout(tickRole, delay);
  }

  // Hex background
  (function hex() {
    const el = document.getElementById("hex");
    const rows = Math.ceil(innerHeight / 20) + 2;
    let out = "";
    for (let r = 0; r < rows; r++) {
      const addr = (0x401000 + r * 16).toString(16).padStart(8, "0");
      let bytes = "";
      for (let i = 0; i < 16; i++) bytes += ((Math.random() * 256) | 0).toString(16).padStart(2, "0") + " ";
      out += addr + "  " + bytes + "\n";
    }
    el.textContent = out;
  })();

  // Cursor spotlight on cards (fine pointer only)
  function bindSpotlights(root = document) {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    root.querySelectorAll(".spotlight").forEach((el) => {
      if (el.dataset.spotBound) return;
      el.dataset.spotBound = "1";
      el.addEventListener("pointermove", (e) => {
        const rect = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${(e.clientX - rect.left).toFixed(0)}px`);
        el.style.setProperty("--my", `${(e.clientY - rect.top).toFixed(0)}px`);
      });
    });
  }

  // Scroll-reveal via IntersectionObserver
  (function initReveal() {
    const blocks = document.querySelectorAll(".reveal");
    if (reduce || !("IntersectionObserver" in window)) {
      blocks.forEach((b) => b.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("is-visible");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });
    blocks.forEach((b) => io.observe(b));
  })();

  // Live GitHub Repositories
  let repos = null, reposFailed = false;
  const reposEl = document.getElementById("repos");
  function renderRepos() {
    if (reposFailed) { reposEl.innerHTML = `<p class="muted">${esc(t("projects.error"))}</p>`; return; }
    if (repos === null) { reposEl.innerHTML = `<p class="muted">${esc(t("projects.loading"))}</p>`; return; }
    if (!repos.length) { reposEl.innerHTML = `<p class="muted">${esc(t("projects.empty"))}</p>`; return; }
    reposEl.innerHTML = repos.map((r) => {
      const col = LANG_COLORS[r.language] || "#a78bfa";
      const topics = Array.isArray(r.topics) ? r.topics.slice(0, 3) : [];
      return `
      <a class="card spotlight" href="${esc(r.html_url)}" target="_blank" rel="noopener">
        <div class="card-top">
          <div class="name-row">
            <p class="name">${esc(r.name)}</p>
            <span class="arrow">↗</span>
          </div>
          <p class="desc">${esc(r.description || "")}</p>
        </div>
        <div class="meta">
          ${r.language ? `<span><i class="lang-dot" style="background:${col}"></i>${esc(r.language)}</span>` : ""}
          <span>★ ${r.stargazers_count | 0}</span>
          ${topics.map((tp) => `<span>#${esc(tp)}</span>`).join("")}
        </div>
      </a>`;
    }).join("");
    bindSpotlights(reposEl);
  }

  fetch(`https://api.github.com/users/${USER}/repos?per_page=30&sort=updated&type=owner`)
    .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then((d) => {
      document.getElementById("mRepos").textContent = String(d.filter((r) => !r.fork).length);
      repos = d.filter((r) => !r.fork && r.name.toLowerCase() !== `${USER}.github.io` && r.name.toLowerCase() !== USER);
      renderRepos();
    })
    .catch(() => { reposFailed = true; renderRepos(); });

  // Privacy-friendly visit counter (deduplicated per browser session)
  (function trackVisits() {
    const hitKey = "aqwa1337_session_counted";
    const already = sessionStorage.getItem(hitKey);
    const endpoint = already
      ? "https://api.counterapi.dev/v1/aqwa1337-github-io/visits/"
      : "https://api.counterapi.dev/v1/aqwa1337-github-io/visits/up";
    fetch(endpoint)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((d) => {
        if (typeof d.count === "number") {
          sessionStorage.setItem(hitKey, "1");
          const val = d.count.toLocaleString();
          document.getElementById("mViews").textContent = val;
          document.getElementById("footViews").textContent = val;
        }
      })
      .catch(() => {
        document.getElementById("mViews").textContent = "online";
        document.getElementById("footViews").textContent = "online";
      });
  })();

  // Discord copy
  const dc = document.getElementById("discord");
  dc.addEventListener("click", async () => {
    const txt = document.getElementById("discordTxt");
    try { await navigator.clipboard.writeText(dc.dataset.copy); } catch { /* ignore */ }
    txt.textContent = t("copied");
    setTimeout(() => { txt.textContent = dc.dataset.copy; }, 1400);
  });

  // Language toggle
  document.getElementById("lang").addEventListener("click", () => {
    lang = lang === "ru" ? "en" : "ru";
    localStorage.setItem("lang", lang);
    applyLang();
  });

  // Interactive Terminal
  const out = document.getElementById("termOut");
  const body = document.getElementById("termBody");
  const input = document.getElementById("termIn");
  const history = []; let hIdx = 0;

  function line(html, cls = "") {
    const d = document.createElement("div");
    d.className = "l " + cls;
    d.innerHTML = html;
    out.appendChild(d);
    body.scrollTop = body.scrollHeight;
  }
  const C = (s) => `<span class="c">${s}</span>`;
  const G = (s) => `<span class="g">${s}</span>`;
  const M = (s) => `<span class="m">${s}</span>`;

  const CMDS = {
    help: () => [
      "help      " + M(lang === "ru" ? "список команд" : "list commands"),
      "whoami    " + M(lang === "ru" ? "профиль" : "profile"),
      "skills    " + M(lang === "ru" ? "стек технологий" : "tech stack"),
      "projects  " + M(lang === "ru" ? "C++20 репозитории" : "C++20 repositories"),
      "timeline  " + M(lang === "ru" ? "опыт по годам" : "experience timeline"),
      "asm       " + M(lang === "ru" ? "пример x64 ассемблера" : "x64 assembly sample"),
      "contact   " + M(lang === "ru" ? "контакты" : "contacts"),
      "github    " + M(lang === "ru" ? "открыть GitHub" : "open GitHub"),
      "lang      " + M(lang === "ru" ? "сменить язык" : "switch language"),
      "clear"
    ],
    whoami: () => [G("aqwa1337") + " — " + (lang === "ru" ? "C++20 разработчик & реверс-инженер" : "C++20 developer & reverse engineer")],
    skills: () => [
      C("langs ") + " C++20, C, Rust, C#, Go, Python, Lua",
      C("asm   ") + " x86, x64, ARM64 (SSE2 / AVX2)",
      C("win   ") + " WinAPI, PE32/PE32+, Dear ImGui, DirectX, OpenGL, Vulkan",
      C("tools ") + " IDA Pro, Ghidra, Binary Ninja, x64dbg, Frida"
    ],
    projects: () => [
      G("pe-inspect  ") + " — C++20 PE32/PE32+ analyzer (Rich header, entropy)",
      G("sigscan-cpp ") + " — SIMD SSE2 AOB scanner (~17+ GiB/s, consteval IDA)",
      G("umbra-ui-kit") + " — OLED tokens & analytical spring damper for ImGui"
    ],
    timeline: () => [
      C("2026     ") + " C++20 binary tooling, SIMD scanners & custom overlays",
      C("2024-2025") + " x86/x64/ARM64 RE, IL2CPP/Unreal analysis, Rust/Go/C#",
      C("2023     ") + " WinAPI, PE loader internals & low-level C/C++"
    ],
    asm: () => [
      M("; x64, win64 abi"),
      "push  rbp", "mov   rbp, rsp", "sub   rsp, 0x20", "call  main", "xor   eax, eax", "leave", "ret"
    ],
    contact: () => [
      C("telegram") + " @esp21",
      C("github  ") + " github.com/aqwa1337",
      C("discord ") + " aqwa1337zxc",
      C("email   ") + " aqwa1337zxc@gmail.com"
    ],
    github: () => { window.open(`https://github.com/${USER}`, "_blank", "noopener"); return [M("opening github.com/" + USER + " ...")]; },
    lang: () => { document.getElementById("lang").click(); return [G("lang = " + lang)]; }
  };

  function run(cmd) {
    line(`<span class="g">aqwa1337@re:~$</span> ${esc(cmd)}`);
    const name = cmd.trim().toLowerCase();
    if (!name) return;
    if (name === "clear") { out.innerHTML = ""; return; }
    const fn = CMDS[name];
    if (!fn) { line(esc(name) + ": " + (lang === "ru" ? "команда не найдена, введи " : "command not found, type ") + C("help")); return; }
    fn().forEach((l) => line(l));
  }

  document.getElementById("termForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const v = input.value;
    if (v.trim()) { history.push(v); hIdx = history.length; }
    input.value = "";
    run(v);
  });
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp" && history.length) { hIdx = Math.max(0, hIdx - 1); input.value = history[hIdx]; e.preventDefault(); }
    else if (e.key === "ArrowDown" && history.length) { hIdx = Math.min(history.length, hIdx + 1); input.value = history[hIdx] ?? ""; e.preventDefault(); }
  });
  body.addEventListener("click", () => input.focus({ preventScroll: true }));

  function boot() {
    const seq = ["whoami", "projects"];
    let i = 0;
    const step = () => {
      if (i >= seq.length) { line(M(lang === "ru" ? "введи help, чтобы увидеть все команды" : "type help to see all commands")); return; }
      run(seq[i++]);
      setTimeout(step, reduce ? 0 : 450);
    };
    step();
  }

  document.getElementById("year").textContent = new Date().getFullYear();
  bindSpotlights();
  applyLang();
  tickRole();
  boot();
})();

(() => {
  "use strict";

  const TG_USER = "esp21";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const I18N = {
    ru: {
      skip: "Перейти к содержимому",
      "nav.dir": "Услуги", "nav.proc": "Как работаем", "nav.brief": "Оценить задачу", "nav.cases": "Примеры UI", "nav.dev": "Dev-профиль", "nav.cta": "Написать в TG",
      "hero.eyebrow": "Берём новые проекты в работу",
      "hero.title": "Разработка на заказ <span class=\"accent\">под ключ</span>",
      "hero.lead": "Создаём сайты, Telegram-ботов и Mini Apps, приложения для ПК, iOS и Android, парсеры и системы автоматизации. Работаем напрямую без агентских наценок — от идеи до запуска и поддержки.",
      "hero.cta1": "Обсудить задачу в Telegram", "hero.cta2": "Собрать быстрый бриф",
      "trust.t1": "Под ключ", "trust.d1": "Дизайн, код, сервер, запуск и документация",
      "trust.t2": "Прозрачные сроки", "trust.d2": "Фиксируем этапы и бюджет до старта",
      "trust.t3": "Прямой контакт", "trust.d3": "Общаетесь с разработчиком, а не менеджером",
      "trust.t4": "Полный стек", "trust.d4": "Web, Telegram, Desktop, iOS и Android",
      "dir.title": "Что мы делаем на заказ", "dir.sub": "Берёмся как за быстрые MVP за несколько дней, так и за полноценные коммерческие продукты.",
      "s1.t": "Telegram-боты и Mini Apps", "s1.d": "Магазины внутри Telegram с оплатой, онлайн-запись, воронки продаж, личные кабинеты, реферальные системы, админ-панели и интеграция с CRM.",
      "s7.t": "VPN-сервисы под ключ", "s7.d": "Поднятие и настройка панели управления (Remnawave, Marzban, 3x-ui), подключение и балансировка нод, VLESS Reality, страница подписок и Telegram-бот с автовыдачей и оплатой.",
      "s2.t": "Сайты и веб-приложения", "s2.d": "Продающие лендинги, сайты-визитки, интернет-магазины, веб-сервисы и дашборды. Чистая адаптивная вёрстка, быстрая загрузка и SEO-база.",
      "s3.t": "Приложения под iOS и Android", "s3.d": "Кроссплатформенные и нативные мобильные приложения для бизнеса и стартапов: каталоги, трекеры, клиенты сервисов, пуш-уведомления и авторизация.",
      "s4.t": "Программы для ПК (Windows)", "s4.d": "Быстрые нативные приложения, лаунчеры, утилиты для работы с файлами и сетью, инструменты диагностики и кастомные графические интерфейсы.",
      "s5.t": "Парсеры и автоматизация", "s5.d": "Сбор и мониторинг цен/товаров, автовыгрузка в Google Sheets и CRM, связка внешних API, автоматизация рутинных задач и уведомления в Telegram.",
      "s6.t": "Кастомный UI/UX и доработка", "s6.d": "Редизайн и ускорение готовых проектов, исправление сложных багов, реверс-инжиниринг форматов данных и интеграция нестандартных модулей.",
      "proc.title": "Как проходит работа", "proc.sub": "Понятный процесс без сюрпризов — вы контролируете результат на каждом шаге.",
      "p1.t": "Разбор задачи и оценка", "p1.d": "Описываете идею своими словами в Telegram. Задаём уточняющие вопросы, предлагаем оптимальный стек и называем точный срок и стоимость.",
      "p2.t": "Прототип и структура", "p2.d": "Согласуем логику экранов, команды бота или архитектуру до старта разработки, чтобы итог точно совпал с ожиданиями.",
      "p3.t": "Разработка с демо", "p3.d": "Показываем рабочие билды по ходу работы. Вы тестируете функции на живом стенде, а не ждёте вслепую до дедлайна.",
      "p4.t": "Запуск и поддержка", "p4.d": "Разворачиваем проект на сервере или хостинге, передаём все исходники и доступы, помогаем с обновлениями после релиза.",
      "brief.title": "Быстрая заявка", "brief.sub": "Выберите, что нужно сделать — конструктор сам соберёт аккуратное сообщение для Telegram, останется нажать «Отправить».",
      "brief.l1": "Что нужно разработать?", "brief.l2": "Желаемые сроки", "brief.l3": "Коротко о задаче (необязательно)",
      "brief.t1": "Срочно (2–5 дней)", "brief.t2": "Стандарт (1–3 недели)", "brief.t3": "Без спешки / обсудим",
      "brief.ph": "Например: нужен Telegram-бот для записи клиентов с оплатой и админкой...",
      "brief.send": "Отправить заявку в Telegram", "brief.copy": "Скопировать текст заявки", "brief.copied": "Скопировано ✓",
      "foot.back": "← Вернуться в портфолио разработчика"
    },
    en: {
      skip: "Skip to content",
      "nav.dir": "Services", "nav.proc": "Process", "nav.brief": "Estimate", "nav.cases": "UI Gallery", "nav.dev": "Dev Profile", "nav.cta": "Message on TG",
      "hero.eyebrow": "Open for new projects",
      "hero.title": "Custom Software <span class=\"accent\">Turnkey</span>",
      "hero.lead": "We build websites, Telegram bots & Mini Apps, desktop apps for Windows, iOS & Android mobile apps, scrapers, and automation tools. Direct communication with the engineer — from idea to launch.",
      "hero.cta1": "Discuss on Telegram", "hero.cta2": "Build a quick brief",
      "trust.t1": "Turnkey delivery", "trust.d1": "Design, code, deployment, and handoff docs",
      "trust.t2": "Clear timeline", "trust.d2": "Milestones and budget fixed before coding",
      "trust.t3": "Direct contact", "trust.d3": "Talk straight to the developer, no middlemen",
      "trust.t4": "Full spectrum", "trust.d4": "Web, Telegram, Desktop, iOS & Android",
      "dir.title": "What we build", "dir.sub": "From rapid 3-day MVPs to full-scale commercial products.",
      "s1.t": "Telegram Bots & Mini Apps", "s1.d": "In-app shops with payments, booking systems, funnels, user dashboards, admin panels, and CRM/Sheets integrations.",
      "s7.t": "Turnkey VPN Infrastructure", "s7.d": "Panel deployment (Remnawave, Marzban, 3x-ui), remote node setup & load balancing, VLESS Reality, subscription pages, and automated Telegram billing bots.",
      "s2.t": "Websites & Web Apps", "s2.d": "High-converting landing pages, business sites, web services, and interactive dashboards with responsive layout and fast loading.",
      "s3.t": "iOS & Android Mobile Apps", "s3.d": "Cross-platform and native mobile apps for startups and businesses: catalogs, trackers, service clients, auth, and push notifications.",
      "s4.t": "Desktop Software (Windows)", "s4.d": "Fast native apps, launchers, file & network utilities, diagnostic tools, and custom GPU-accelerated interfaces.",
      "s5.t": "Scrapers & Automation", "s5.d": "Price & inventory monitoring, CRM/Google Sheets sync, custom API pipelines, workflow automation, and Telegram alerts.",
      "s6.t": "Custom UI/UX & Engineering", "s6.d": "Redesigning and speeding up existing software, fixing tough bugs, reverse-engineering binary formats, and integrating custom modules.",
      "proc.title": "How we work", "proc.sub": "A clear step-by-step flow with zero surprises.",
      "p1.t": "Discovery & Estimate", "p1.d": "Describe your idea in plain words on Telegram. We clarify details, pick the right stack, and give a clear timeline and price.",
      "p2.t": "Prototype & Structure", "p2.d": "We align on screens, bot flows, and architecture before building so the result matches your expectations.",
      "p3.t": "Iterative Demos", "p3.d": "You see live builds during development and test features early instead of waiting in the dark.",
      "p4.t": "Launch & Support", "p4.d": "We deploy to your server/hosting, hand over full source code and access, and stay available for updates.",
      "brief.title": "Quick Project Brief", "brief.sub": "Pick what you need — the builder drafts a clean Telegram message ready to send in one click.",
      "brief.l1": "What do you need built?", "brief.l2": "Target timeline", "brief.l3": "Short description (optional)",
      "brief.t1": "Urgent (2–5 days)", "brief.t2": "Standard (1–3 weeks)", "brief.t3": "Flexible / let's discuss",
      "brief.ph": "Example: need a Telegram booking bot with payments and an admin panel...",
      "brief.send": "Send brief on Telegram", "brief.copy": "Copy brief text", "brief.copied": "Copied ✓",
      "foot.back": "← Back to developer portfolio"
    }
  };

  let lang = (navigator.language || "ru").toLowerCase().startsWith("ru") ? "ru" : "en";
  const saved = localStorage.getItem("lang");
  if (saved === "ru" || saved === "en") lang = saved;
  const t = (k) => (I18N[lang][k] ?? I18N.ru[k] ?? k);

  function buildBrief() {
    const types = [...document.querySelectorAll("#typeChips .chip.active")].map((b) => b.dataset.val);
    const timeEl = document.querySelector("#timeChips .chip.active");
    const time = timeEl ? timeEl.textContent.trim() : "";
    const note = document.getElementById("briefNote").value.trim();

    const text = lang === "ru"
      ? [
          "Привет! Хочу обсудить разработку на заказ:",
          `• Направление: ${types.length ? types.join(", ") : "обсудим"}`,
          `• Сроки: ${time}`,
          note ? `• Задача: ${note}` : "• Задача: расскажу детали в чате"
        ].join("\n")
      : [
          "Hi! I'd like to discuss a custom project:",
          `• Scope: ${types.length ? types.join(", ") : "to be discussed"}`,
          `• Timeline: ${time}`,
          note ? `• Details: ${note}` : "• Details: will share in chat"
        ].join("\n");

    document.getElementById("briefOut").textContent = text;
    document.getElementById("sendTg").href = `https://t.me/${TG_USER}?text=${encodeURIComponent(text)}`;
    return text;
  }

  function applyLang() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const val = t(el.dataset.i18n);
      if (el.dataset.i18n === "hero.title") el.innerHTML = val;
      else el.textContent = val;
    });
    document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
      el.placeholder = t(el.dataset.i18nPh);
    });
    document.getElementById("lang").textContent = lang === "ru" ? "RU / en" : "ru / EN";
    buildBrief();
  }

  document.getElementById("typeChips").addEventListener("click", (e) => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    btn.classList.toggle("active");
    buildBrief();
  });

  document.getElementById("timeChips").addEventListener("click", (e) => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    document.querySelectorAll("#timeChips .chip").forEach((c) => c.classList.toggle("active", c === btn));
    buildBrief();
  });

  document.getElementById("briefNote").addEventListener("input", buildBrief);

  document.getElementById("copyBrief").addEventListener("click", async () => {
    const btn = document.getElementById("copyBrief");
    try { await navigator.clipboard.writeText(buildBrief()); } catch { /* ignore */ }
    btn.textContent = t("brief.copied");
    setTimeout(() => { btn.textContent = t("brief.copy"); }, 1400);
  });

  document.getElementById("lang").addEventListener("click", () => {
    lang = lang === "ru" ? "en" : "ru";
    localStorage.setItem("lang", lang);
    applyLang();
  });

  if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.querySelectorAll(".spotlight").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${(e.clientX - r.left).toFixed(0)}px`);
        el.style.setProperty("--my", `${(e.clientY - r.top).toFixed(0)}px`);
      });
    });
  }

  const blocks = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    blocks.forEach((b) => b.classList.add("is-visible"));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -30px 0px" });
    blocks.forEach((b) => io.observe(b));
  }

  document.getElementById("year").textContent = new Date().getFullYear();
  applyLang();
})();

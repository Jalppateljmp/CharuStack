/* =====================================================================
   CharuStack — Portal Controller & Smart Router
   2nd Semester College Study Portal · Built by Jalp Patel · 26CE064
   Zero dependencies · 100% offline-capable (file:// & GitHub Pages)
   ===================================================================== */
(function () {
  "use strict";

  const CFG = window.CHARUSTACK_CONFIG;
  if (!CFG || !Array.isArray(CFG.subjects)) return;

  const SUBJECTS = CFG.subjects;
  const SUBJECT_MAP = {};
  SUBJECTS.forEach((s) => { SUBJECT_MAP[s.id] = s; });

  const OOP_SUBJECT = SUBJECT_MAP["oop"];
  const OOP_STORAGE_KEY = OOP_SUBJECT?.localStorageKey || "ceue203_java_oop_hub_v1";
  const THEME_KEY = "charustack_theme_v1";

  function applyTheme(theme, syncToOop = true) {
    const mode = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", mode);
    try { localStorage.setItem(THEME_KEY, mode); } catch (_) {}
    const meta = $("#meta-theme-color");
    if (meta) meta.setAttribute("content", mode === "light" ? "#F5F5F7" : "#050507");
    const nextLabel = mode === "dark" ? "Switch to light theme" : "Switch to dark theme";
    $("#portal-theme-toggle")?.setAttribute("aria-label", nextLabel);
    if (syncToOop && ui.oopIframeLoaded) {
      const iframe = $("#oop-frame");
      try {
        iframe?.contentWindow?.postMessage(
          { source: "charustack-portal", type: "theme", theme: mode },
          "*"
        );
      } catch (_) {}
    }
  }

  const ui = {
    route: "home",          // home | theory | practicals | subject | oop
    lastListRoute: "home",  // remembers where the user came from for Coming Soon back button
    activeSubjectId: null,
    oopSection: "home",     // home | theory | practicals
    oopIframeLoaded: false,
    oopProgress: null,      // { studiedTopics, totalTopics, donePracs, totalPracs }
    switcherItems: [],
    switcherIdx: 0
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function escHtml(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* -------------------- Lucide-Style Inline SVG Icons (1.5px stroke) -------------------- */
  function getIcon(name) {
    const icons = {
      sigma: `<path d="M18 5H7l6 7-6 7h11"/>`,
      code: `<polyline points="8 7 3 12 8 17"/><polyline points="16 7 21 12 16 17"/><line x1="14" y1="4" x2="10" y2="20"/>`,
      compass: `<circle cx="12" cy="12" r="9"/><polygon points="16 8 13.8 13.8 8 16 10.2 10.2 16 8"/>`,
      leaf: `<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>`,
      cpu: `<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5" rx="0.5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>`,
      database: `<ellipse cx="12" cy="5.5" rx="8" ry="2.8"/><path d="M4 5.5v6.5c0 1.55 3.58 2.8 8 2.8s8-1.25 8-2.8V5.5"/><path d="M4 12v6.5c0 1.55 3.58 2.8 8 2.8s8-1.25 8-2.8V12"/>`
    };
    const path = icons[name] || icons.code;
    return `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
  }

  /* -------------------- Read-Only OOP localStorage Progress Sync -------------------- */
  function readOopProgressFromStorage() {
    if (ui.oopProgress) return ui.oopProgress;
    try {
      const raw = localStorage.getItem(OOP_STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return null;
      const studiedTopics = parsed.studied ? Object.keys(parsed.studied).length : 0;
      const donePracs = parsed.completedPracticals ? Object.keys(parsed.completedPracticals).length : 0;
      const totalTopics = OOP_SUBJECT?.stats?.topics || 49;
      const totalPracs = OOP_SUBJECT?.stats?.practicals || 14;
      return { studiedTopics, totalTopics, donePracs, totalPracs };
    } catch (_) {
      return null;
    }
  }

  function formatOopMeta(mode) {
    const p = readOopProgressFromStorage();
    const s = OOP_SUBJECT.stats;
    if (p && (p.studiedTopics > 0 || p.donePracs > 0)) {
      if (mode === "theory") {
        return `${s.units} Units<span class="card-meta-sep">·</span>${p.studiedTopics}/${p.totalTopics} Topics Done<span class="card-meta-sep">·</span>${s.quizzes} Quizzes`;
      }
      if (mode === "practicals") {
        return `${p.donePracs}/${p.totalPracs} MiniBank Labs Done<span class="card-meta-sep">·</span>41 Part A<span class="card-meta-sep">·</span>52 Viva Qs`;
      }
      return `${p.studiedTopics}/${p.totalTopics} Topics<span class="card-meta-sep">·</span>${p.donePracs}/${p.totalPracs} Labs Done<span class="card-meta-sep">·</span>${s.quizzes} Quizzes`;
    }
    if (mode === "theory") {
      return `${s.units} Units<span class="card-meta-sep">·</span>${s.topics} Topics<span class="card-meta-sep">·</span>${s.quizzes} Quizzes`;
    }
    if (mode === "practicals") {
      return `${s.practicals} MiniBank Labs<span class="card-meta-sep">·</span>41 Part A<span class="card-meta-sep">·</span>52 Viva Qs`;
    }
    return `${s.units} Units<span class="card-meta-sep">·</span>${s.topics} Topics<span class="card-meta-sep">·</span>${s.practicals} Labs`;
  }

  /* -------------------- Sliding Segmented Control Indicator -------------------- */
  function positionIndicator(navSel, indicatorSel) {
    const nav = $(navSel);
    const indicator = $(indicatorSel);
    if (!nav || !indicator) return;
    const activeBtn = $(".seg-btn.active", nav);
    if (!activeBtn || nav.offsetParent === null) {
      indicator.classList.remove("ready");
      return;
    }
    const navRect = nav.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    const borderLeft = parseFloat(getComputedStyle(nav).borderLeftWidth) || 0;
    const indLeft = parseFloat(getComputedStyle(indicator).left) || 0;
    const offsetX = btnRect.left - navRect.left - borderLeft - indLeft;
    const isFirstPaint = !indicator.classList.contains("ready");
    if (isFirstPaint) {
      indicator.style.transition = "none";
    }
    indicator.style.width = `${btnRect.width}px`;
    indicator.style.transform = `translateX(${offsetX}px)`;
    if (isFirstPaint) {
      void indicator.offsetWidth;
      indicator.classList.add("ready");
      indicator.style.transition = "";
    }
  }

  function syncAllIndicators() {
    requestAnimationFrame(() => {
      positionIndicator("#portal-topbar .seg-nav", "#main-seg-indicator");
      positionIndicator("#oop-seg-nav", "#oop-seg-indicator");
    });
  }

  /* -------------------- Routing -------------------- */
  function parseHash(rawHash) {
    const clean = String(rawHash || "#home").replace(/^#/, "").trim();
    const parts = clean.split("/").filter(Boolean);
    const head = (parts[0] || "home").toLowerCase();
    const sub = (parts[1] || "").toLowerCase();

    if (head === "others") return { route: "others", othersParts: parts };
    if (head === "theory") return { route: "theory" };
    if (head === "practicals" || head === "practical") return { route: "practicals" };
    if (head === "oop") {
      if (sub === "practicals" || sub === "practical") return { route: "oop", oopSection: "practicals" };
      // Overview removed — #oop, #oop/overview, #oop/theory all route directly to Theory
      return { route: "oop", oopSection: "theory", redirectHash: sub !== "theory" ? "#oop/theory" : null };
    }
    if (head === "subject" && sub) {
      if (sub === "oop") {
        const sec = (parts[2] || "").toLowerCase();
        if (sec === "practicals" || sec === "practical") return { route: "oop", oopSection: "practicals", redirectHash: "#oop/practicals" };
        return { route: "oop", oopSection: "theory", redirectHash: "#oop/theory" };
      }
      if (SUBJECT_MAP[sub]) return { route: "subject", subjectId: sub };
    }
    return { route: "home" };
  }

  function navigate(hash, push = true) {
    const targetHash = hash || "#home";
    const parsed = parseHash(targetHash);

    if (parsed.route === "home" || parsed.route === "theory" || parsed.route === "practicals") {
      ui.lastListRoute = parsed.route;
    }
    ui.route = parsed.route;

    if (parsed.route === "subject") {
      ui.activeSubjectId = parsed.subjectId;
    } else if (parsed.route === "others") {
      ui.othersParts = parsed.othersParts || ["others"];
    } else if (parsed.route === "oop") {
      ui.oopSection = parsed.oopSection || "theory";
    }

    if (parsed.redirectHash) {
      if (window.location.hash !== parsed.redirectHash) {
        history.replaceState(null, "", parsed.redirectHash);
      }
    } else if (push && window.location.hash !== targetHash) {
      history.pushState(null, "", targetHash);
    }

    syncChromeAndViews();
    if (ui.route === "oop") {
      mountOrNavigateOop(ui.oopSection);
      window.scrollTo({ top: 0, behavior: "instant" });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  function syncChromeAndViews() {
    const isOop = ui.route === "oop";
    const isSoon = ui.route === "subject";
    const isOthers = ui.route === "others";

    document.body.classList.toggle("mode-oop", isOop);
    document.body.classList.toggle("in-subview", isSoon || isOthers || isOop);
    $("#portal-topbar").hidden = false;
    $("#portal-footer").hidden = isOop;

    const mainSegNav = $("#portal-topbar .seg-nav");
    if (mainSegNav) mainSegNav.hidden = isSoon || isOthers || isOop;

    $("#view-portal").hidden = isOop || isSoon || isOthers;
    $("#view-coming-soon").hidden = !isSoon;
    $("#view-others").hidden = !isOthers;
    $("#view-oop").hidden = !isOop;

    // Highlight active primary tab
    const activeTab = isSoon ? ui.lastListRoute : isOthers ? "home" : ui.route;
    $$("#portal-topbar .seg-btn").forEach((btn) => {
      const match = btn.dataset.route === activeTab;
      btn.classList.toggle("active", match);
      if (match) btn.setAttribute("aria-current", "page");
      else btn.removeAttribute("aria-current");
    });

    // Highlight active OOP section tab (Theory | Practical only)
    $$("#oop-seg-nav .seg-btn").forEach((btn) => {
      const match = btn.dataset.oopSection === ui.oopSection;
      btn.classList.toggle("active", match);
      if (match) btn.setAttribute("aria-current", "page");
      else btn.removeAttribute("aria-current");
    });
    $("#oop-units-btn")?.classList.toggle("is-theory", ui.oopSection === "theory");

    let othersTitle = null;
    if (isSoon) {
      renderComingSoon(ui.activeSubjectId);
    } else if (isOthers && window.CharuStackOthers) {
      othersTitle = window.CharuStackOthers.render($("#view-others"), ui.othersParts || ["others"]);
    } else if (!isOop) {
      renderPortalView(ui.route);
    }

    // Dynamic footer label:
    // Home / Theory / Practicals -> "Study Portal"
    // 2nd Sem Subject (#subject/* or #oop/*) -> "2nd Semester Study Portal"
    // Others (#others/*) -> "1st Semester Study Portal"
    const footerLabel = $("#footer-portal-label");
    if (footerLabel) {
      if (isOthers) footerLabel.textContent = "1st Semester Study Portal";
      else if (isSoon || isOop) footerLabel.textContent = "2nd Semester Study Portal";
      else footerLabel.textContent = "Study Portal";
    }

    // Update page title cleanly
    if (isOop) {
      const label = ui.oopSection === "practicals" ? "Practicals" : "Theory";
      document.title = `CEUC104 · OOP (${label}) — CharuStack`;
    } else if (isOthers && othersTitle) {
      document.title = othersTitle;
    } else if (isSoon && SUBJECT_MAP[ui.activeSubjectId]) {
      const s = SUBJECT_MAP[ui.activeSubjectId];
      document.title = `${s.code} · ${s.shortName} (Coming Soon) — CharuStack`;
    } else if (ui.route === "theory") {
      document.title = `Theory Courses — CharuStack · 26CE064`;
    } else if (ui.route === "practicals") {
      document.title = `Practical Labs — CharuStack · 26CE064`;
    } else {
      document.title = `CharuStack — Study Portal · 26CE064`;
    }

    syncAllIndicators();
  }

  /* -------------------- OOP Iframe Mount & Bidirectional Sync -------------------- */
  function sectionToOopHash(section) {
    return section === "practicals" ? "#practicals" : "#theory";
  }

  function mountOrNavigateOop(section) {
    const iframe = $("#oop-frame");
    if (!iframe || !OOP_SUBJECT?.moduleUrl) return;
    const oopHash = sectionToOopHash(section);
    const desiredSrc = `${OOP_SUBJECT.moduleUrl}${OOP_SUBJECT.embedQuery || ""}${oopHash}`;

    if (!ui.oopIframeLoaded) {
      ui.oopIframeLoaded = true;
      iframe.src = desiredSrc;
      return;
    }

    try {
      iframe.contentWindow.postMessage(
        { source: "charustack-portal", type: "navigate", hash: oopHash },
        "*"
      );
    } catch (_) {
      iframe.src = desiredSrc;
    }
  }

  window.addEventListener("message", (event) => {
    const data = event && event.data;
    if (!data || data.source !== "charustack-oop") return;

    if (data.type === "route") {
      const nextSec = data.route === "practicals" ? "practicals" : "theory";
      if (ui.route === "oop" && ui.oopSection !== nextSec) {
        ui.oopSection = nextSec;
        const targetHash = `#oop/${nextSec}`;
        if (window.location.hash !== targetHash) {
          history.replaceState(null, "", targetHash);
        }
        $$("#oop-seg-nav .seg-btn").forEach((btn) => {
          const match = btn.dataset.oopSection === ui.oopSection;
          btn.classList.toggle("active", match);
          if (match) btn.setAttribute("aria-current", "page");
          else btn.removeAttribute("aria-current");
        });
        $("#oop-units-btn")?.classList.toggle("is-theory", ui.oopSection === "theory");
        const label = nextSec === "practicals" ? "Practicals" : "Theory";
        document.title = `CEUC104 · OOP (${label}) — CharuStack`;
        syncAllIndicators();
      }
    } else if (data.type === "progress") {
      ui.oopProgress = {
        studiedTopics: Number(data.studiedTopics) || 0,
        totalTopics: Number(data.totalTopics) || 49,
        donePracs: Number(data.donePracs) || 0,
        totalPracs: Number(data.totalPracs) || 14
      };
      const tPct = ui.oopProgress.totalTopics ? Math.round((ui.oopProgress.studiedTopics / ui.oopProgress.totalTopics) * 100) : 0;
      const pPct = ui.oopProgress.totalPracs ? Math.round((ui.oopProgress.donePracs / ui.oopProgress.totalPracs) * 100) : 0;
      const overall = Math.round((tPct + pPct) / 2);
      const pctEl = $("#oop-progress-pct");
      if (pctEl) pctEl.textContent = `${overall}%`;
    } else if (data.type === "theme") {
      applyTheme(data.theme === "light" ? "light" : "dark", false);
    } else if (data.type === "portal-home") {
      navigate("#home");
    }
  });

  /* -------------------- Render Portal Views (Home / Theory / Practicals) -------------------- */
  function getSubjectsForView(mode) {
    if (mode === "theory") {
      const filtered = SUBJECTS.filter((s) => s.components.includes("theory"));
      // Promote active OOP hub to first slot
      return [...filtered.filter((s) => s.status === "active"), ...filtered.filter((s) => s.status !== "active")];
    }
    if (mode === "practicals") {
      const filtered = SUBJECTS.filter((s) => s.components.includes("practical"));
      // Promote active OOP hub to first slot
      return [...filtered.filter((s) => s.status === "active"), ...filtered.filter((s) => s.status !== "active")];
    }
    return SUBJECTS;
  }

  function renderCard(subject, mode) {
    const isActive = subject.status === "active";
    const styleVars = `--accent:${subject.accent};--accent-soft:${subject.accentSoft};--accent-border:${subject.accentBorder};`;

    const componentTags =
      subject.components.length === 1 && subject.components[0] === "practical"
        ? `<span class="comp-tag">Practical Only</span>`
        : subject.components
            .map((c) => `<span class="comp-tag">${c === "theory" ? "Theory" : "Practical"}</span>`)
            .join("");

    if (isActive) {
      const footerHtml =
        mode === "theory"
          ? `<div class="launch-actions single">
              <button type="button" class="launch-btn" data-launch="#oop/theory">Open OOP Theory <span aria-hidden="true">→</span></button>
            </div>`
          : mode === "practicals"
            ? `<div class="launch-actions single">
                <button type="button" class="launch-btn" data-launch="#oop/practicals">Open OOP Practicals <span aria-hidden="true">→</span></button>
              </div>`
            : `<div class="launch-actions">
                <button type="button" class="launch-btn" data-launch="#oop/theory">Theory <span aria-hidden="true">→</span></button>
                <button type="button" class="launch-btn" data-launch="#oop/practicals">Practical <span aria-hidden="true">→</span></button>
              </div>`;

      const defaultOpen = mode === "practicals" ? "#oop/practicals" : "#oop/theory";

      return `
        <article
          class="subject-card is-active"
          style="${styleVars}"
          data-open-hash="${defaultOpen}"
          role="link"
          tabindex="0"
          aria-label="${escHtml(subject.code)} ${escHtml(subject.fullName)} — Active"
        >
          <div class="card-top">
            <span class="code-pill"><span class="code-dot" aria-hidden="true"></span>${escHtml(subject.code)}</span>
            <span class="status-pill active"><span class="live-dot" aria-hidden="true"></span>Active</span>
          </div>
          <div class="card-body">
            <div class="card-short-row">
              <h2 class="card-short">${escHtml(subject.shortName)}</h2>
              <span class="card-icon">${getIcon(subject.icon)}</span>
            </div>
            <p class="card-fullname">${escHtml(subject.fullName)}</p>
            <div class="card-meta">${formatOopMeta(mode)}</div>
          </div>
          <div class="card-footer">
            ${footerHtml}
          </div>
        </article>`;
    }

    return `
      <article
        class="subject-card is-coming-soon"
        style="${styleVars}"
        data-open-hash="#subject/${escHtml(subject.id)}"
        role="link"
        tabindex="0"
        aria-label="${escHtml(subject.code)} ${escHtml(subject.fullName)} — Coming Soon"
      >
        <div class="card-top">
          <span class="code-pill"><span class="code-dot" aria-hidden="true"></span>${escHtml(subject.code)}</span>
          <span class="status-pill soon">Coming Soon</span>
        </div>
        <div class="card-body">
          <div class="card-short-row">
            <h2 class="card-short">${escHtml(subject.shortName)}</h2>
            <span class="card-icon">${getIcon(subject.icon)}</span>
          </div>
          <p class="card-fullname">${escHtml(subject.fullName)}</p>
        </div>
        <div class="card-footer">
          <div class="tag-group">${componentTags}</div>
          <span class="card-arrow">Details <span aria-hidden="true">→</span></span>
        </div>
      </article>`;
  }

  function renderPortalView(mode) {
    const list = getSubjectsForView(mode);
    const theoryCount = SUBJECTS.filter((s) => s.components.includes("theory")).length;
    const pracCount = SUBJECTS.filter((s) => s.components.includes("practical")).length;
    const activeCount = SUBJECTS.filter((s) => s.status === "active").length;

    let eyebrow = `${escHtml(CFG.brand.university)} · ${escHtml(CFG.brand.rollNo)}`;
    let titleHtml = `CharuStack`;
    let subtitle = CFG.brand.subtitle;
    let modeBarHtml = "";

    if (mode === "theory") {
      titleHtml = `Theory Courses <span>/ ${theoryCount} Subjects</span>`;
      subtitle = "Subjects with lecture theory components. Selecting OOP opens directly into its Theory study hub.";
      modeBarHtml = `
        <div class="mode-bar">
          <span class="mode-label">THEORY COURSES — ${theoryCount} SUBJECTS</span>
          <span class="mode-note">Active hub pinned first</span>
        </div>`;
    } else if (mode === "practicals") {
      titleHtml = `Practical Labs <span>/ ${pracCount} Subjects</span>`;
      subtitle = "Subjects with lab or practical components. Selecting OOP opens directly into the 14 MiniBank practicals.";
      modeBarHtml = `
        <div class="mode-bar">
          <span class="mode-label">PRACTICAL LABS — ${pracCount} SUBJECTS</span>
          <span class="mode-note">Active hub pinned first</span>
        </div>`;
    }

    const container = $("#view-portal");
    container.innerHTML = `
      <div class="hero-compact">
        <div class="hero-copy">
          <div class="hero-eyebrow"><span class="eyebrow-dot" aria-hidden="true"></span>${eyebrow}</div>
          <h1 class="hero-title">${titleHtml}</h1>
          <p class="hero-sub">${escHtml(subtitle)}</p>
        </div>
        <div class="hero-stats" aria-label="Semester summary">
          <span class="stat-chip"><strong>${SUBJECTS.length}</strong> Courses</span>
          <span class="stat-chip"><strong>${theoryCount}</strong> Theory</span>
          <span class="stat-chip"><strong>${pracCount}</strong> Labs</span>
          <span class="stat-chip is-live"><strong>${activeCount}</strong> Active</span>
        </div>
      </div>
      ${modeBarHtml}
      <div class="subject-grid ${mode !== "home" ? `is-filtered count-${list.length}` : ""}">
        ${list.map((s) => renderCard(s, mode)).join("")}
      </div>
      ${mode === "home" ? `
      <div class="others-banner-wrap">
        <button type="button" class="others-banner" data-open-hash="#others" aria-label="Open Others — 1st Semester Archive (WTF & CPF)">
          <div class="others-banner-left">
            <div class="others-banner-head">
              <span class="others-banner-title">Others</span>
              <span class="archive-badge">SEM // 01 ARCHIVE</span>
            </div>
            <p class="others-banner-sub">1st Semester Foundation Subjects — WTF &amp; CPF (DSA)</p>
            <div class="others-preview-pills">
              <span class="preview-pill wtf">WTF (HTML &bull; CSS &bull; JS)</span>
              <span class="preview-pill cpf">CPF / DSA (C &bull; C++)</span>
            </div>
          </div>
          <span class="others-banner-cta">Open Archive <span aria-hidden="true">→</span></span>
        </button>
      </div>` : ""}
    `;

    bindCardInteractions(container);
  }

  function bindCardInteractions(root) {
    // Direct launch buttons (Theory -> / Practical ->) stop propagation
    $$("[data-launch]", root).forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        navigate(btn.dataset.launch);
      });
    });

    // Clicking card body opens its default target route
    $$("[data-open-hash]", root).forEach((card) => {
      card.addEventListener("click", () => navigate(card.dataset.openHash));
      card.addEventListener("keydown", (e) => {
        if (e.target !== card) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          navigate(card.dataset.openHash);
        }
      });
    });

    // Mouse-tracking radial spotlight on active OOP card
    $$(".subject-card.is-active", root).forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      });
    });
  }

  /* -------------------- Render Coming Soon Page -------------------- */
  function renderComingSoon(subjectId) {
    const s = SUBJECT_MAP[subjectId];
    if (!s) {
      navigate("#home", false);
      return;
    }

    const backRoute = ui.lastListRoute || "home";
    const backLabel = backRoute === "theory" ? "Back to Theory" : backRoute === "practicals" ? "Back to Practicals" : "Back to Home";
    const styleVars = `--accent:${s.accent};--accent-soft:${s.accentSoft};--accent-border:${s.accentBorder};`;

    const scheduledTabs = s.components
      .map(
        (c) => `
        <div class="scheduled-tab" aria-disabled="true">
          <span>${c === "theory" ? "Theory" : "Practical"}</span>
          <small>Coming Soon</small>
        </div>`
      )
      .join("");

    const container = $("#view-coming-soon");
    container.innerHTML = `
      <div class="soon-breadcrumb">
        <button type="button" class="soon-back-link" id="soon-crumb-back">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>
          <span>${backLabel}</span>
        </button>
        <span aria-hidden="true">/</span>
        <span style="color:${s.accent};font-weight:600;">${escHtml(s.code)}</span>
        <span aria-hidden="true">·</span>
        <span>${escHtml(s.shortName)}</span>
      </div>

      <article class="soon-card" style="${styleVars}">
        <div class="soon-watermark" aria-hidden="true">${escHtml(s.code)}</div>
        <div class="soon-content">
          <div class="soon-badge-row">
            <span class="soon-code-badge"><span class="code-dot" aria-hidden="true"></span>${escHtml(s.code)}</span>
            <span class="status-pill soon">Coming Soon</span>
            <span class="comp-tag">${escHtml(s.componentLabel)}</span>
          </div>
          <h1 class="soon-short">${escHtml(s.shortName)}</h1>
          <p class="soon-title">${escHtml(s.fullName)}</p>
          <p class="soon-desc">${escHtml(s.scheduledNote || "Syllabus, notes, and practical files will be added soon.")}</p>

          <div class="scheduled-tabs" aria-label="Scheduled components">
            ${scheduledTabs}
          </div>

          <div class="soon-actions">
            <button type="button" class="btn" id="soon-home-btn">← Back to Home</button>
            <button type="button" class="btn btn-lime" id="soon-oop-btn">Explore Active OOP Hub →</button>
          </div>
        </div>
      </article>
    `;

    $("#soon-crumb-back")?.addEventListener("click", () => navigate(`#${backRoute}`));
    $("#soon-home-btn")?.addEventListener("click", () => navigate("#home"));
    $("#soon-oop-btn")?.addEventListener("click", () => navigate("#oop/theory"));
  }

  /* -------------------- Quick Switcher Modal (Ctrl + K) -------------------- */
  function buildSwitcherItems(query) {
    const q = String(query || "").trim().toLowerCase();
    const all = [
      { group: "Active Hub — Quick Launch", label: "OOP Theory (49 Topics · 98 Quizzes)", code: "CEUC104", tag: "Theory →", isLive: true, accent: OOP_SUBJECT.accent, hash: "#oop/theory", keywords: "oop java theory units topics quizzes ceuc104" },
      { group: "Active Hub — Quick Launch", label: "OOP Practicals (14 MiniBank Labs)", code: "CEUC104", tag: "Labs →", isLive: true, accent: OOP_SUBJECT.accent, hash: "#oop/practicals", keywords: "oop java practical labs minibank ceuc104" },
      { group: "Portal Views", label: "Home — All 6 Subjects", code: "VIEW", tag: "6 Courses", isLive: false, accent: "#F4F4F6", hash: "#home", keywords: "home all subjects overview charustack" },
      { group: "Portal Views", label: "Theory Courses", code: "VIEW", tag: "4 Subjects", isLive: false, accent: "#F4F4F6", hash: "#theory", keywords: "theory lectures" },
      { group: "Portal Views", label: "Practical Labs", code: "VIEW", tag: "5 Subjects", isLive: false, accent: "#F4F4F6", hash: "#practicals", keywords: "practicals labs" },
      { group: "1st Semester Archive (Others)", label: "Others — 1st Semester Archive", code: "SEM 01", tag: "WTF & CPF", isLive: false, accent: "#FF7A45", hash: "#others", keywords: "others archive sem 1 first semester" },
      { group: "1st Semester Archive (Others)", label: "WTF — Web Technology Framework (HTML/CSS/JS)", code: "WTF", tag: "1st Sem", isLive: false, accent: "#FF7A45", hash: "#others/wtf", keywords: "wtf html css javascript web technology" },
      { group: "1st Semester Archive (Others)", label: "CPF (DSA) — Computer Programming Foundation", code: "CEUC103", tag: "DSA · C/C++", isLive: false, accent: "#2DD4BF", hash: "#others/cpf", keywords: "cpf dsa data structures algorithms ceuc103 c cpp c++ programming file handling" }
    ];

    SUBJECTS.filter((s) => s.status !== "active").forEach((s) => {
      all.push({
        group: "Other Courses (Coming Soon)",
        label: `${s.shortName} — ${s.fullName}`,
        code: s.code,
        tag: "Coming Soon",
        isLive: false,
        accent: s.accent,
        hash: `#subject/${s.id}`,
        keywords: `${s.code} ${s.shortName} ${s.fullName} ${s.componentLabel}`.toLowerCase()
      });
    });

    if (!q) return all;
    return all.filter((item) =>
      `${item.label} ${item.code} ${item.keywords}`.toLowerCase().includes(q)
    );
  }

  function renderSwitcherList(query) {
    const items = buildSwitcherItems(query);
    ui.switcherItems = items;
    ui.switcherIdx = items.length ? 0 : -1;

    const listEl = $("#switcher-list");
    if (!items.length) {
      listEl.innerHTML = `<div class="switcher-empty">No matching subject for “${escHtml(query)}”. Try <code>CEUC104</code>, <code>DE</code>, or <code>FDM</code>.</div>`;
      return;
    }

    let lastGroup = "";
    listEl.innerHTML = items
      .map((item, idx) => {
        const heading = item.group !== lastGroup
          ? `<div class="switcher-group-label">${escHtml(item.group)}</div>`
          : "";
        lastGroup = item.group;
        return `
          ${heading}
          <button type="button" class="switcher-item ${idx === 0 ? "active" : ""}" data-sidx="${idx}" role="option">
            <span class="switcher-item-left">
              <span class="switcher-dot" style="background:${item.accent};" aria-hidden="true"></span>
              <span class="switcher-code">${escHtml(item.code)}</span>
              <span class="switcher-title">${escHtml(item.label)}</span>
            </span>
            <span class="switcher-tag ${item.isLive ? "live" : ""}">${escHtml(item.tag)}</span>
          </button>`;
      })
      .join("");

    $$(".switcher-item", listEl).forEach((btn) => {
      btn.addEventListener("click", () => selectSwitcherIdx(Number(btn.dataset.sidx)));
    });
  }

  function selectSwitcherIdx(idx) {
    const item = ui.switcherItems[idx];
    if (!item) return;
    closeSwitcher();
    navigate(item.hash);
  }

  function openSwitcher() {
    const modal = $("#switcher-modal");
    const input = $("#switcher-input");
    modal.hidden = false;
    document.body.classList.add("modal-open");
    input.value = "";
    renderSwitcherList("");
    setTimeout(() => input.focus(), 20);
  }

  function closeSwitcher() {
    const modal = $("#switcher-modal");
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
  }

  /* -------------------- Event Wiring -------------------- */
  function init() {
    // Brand & main segmented nav
    $("#portal-brand-link")?.addEventListener("click", (e) => {
      e.preventDefault();
      navigate("#home");
    });

    $$("#portal-topbar .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => navigate(`#${btn.dataset.route}`));
    });

    // OOP breadcrumb bar & integrated action buttons (routed via postMessage to embedded OOP frame)
    $("#oop-back-home")?.addEventListener("click", () => navigate("#home"));
    $$("#oop-seg-nav .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => navigate(`#oop/${btn.dataset.oopSection}`));
    });
    const sendOopCmd = (type) => {
      try {
        $("#oop-frame")?.contentWindow?.postMessage({ source: "charustack-portal", type }, "*");
      } catch (_) {}
    };
    $("#oop-cheatsheet-btn")?.addEventListener("click", () => sendOopCmd("open-cheatsheet"));
    $("#oop-search-btn")?.addEventListener("click", () => sendOopCmd("open-search"));
    $("#oop-progress-btn")?.addEventListener("click", () => sendOopCmd("toggle-progress"));
    $("#oop-units-btn")?.addEventListener("click", () => sendOopCmd("toggle-sidebar"));

    // Theme toggle (syncs portal + embedded OOP module)
    const initialTheme = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
    applyTheme(initialTheme, false);
    const toggleTheme = () => {
      const next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
      applyTheme(next, true);
    };
    $("#portal-theme-toggle")?.addEventListener("click", toggleTheme);

    $("#oop-frame")?.addEventListener("load", () => {
      const cur = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
      try {
        $("#oop-frame").contentWindow.postMessage(
          { source: "charustack-portal", type: "theme", theme: cur },
          "*"
        );
      } catch (_) {}
    });

    // Quick switcher triggers
    $("#open-switcher-btn")?.addEventListener("click", openSwitcher);
    $("#switcher-close-btn")?.addEventListener("click", closeSwitcher);
    $("#switcher-modal")?.addEventListener("click", (e) => {
      if (e.target.id === "switcher-modal") closeSwitcher();
    });

    const input = $("#switcher-input");
    input?.addEventListener("input", (e) => renderSwitcherList(e.target.value));
    input?.addEventListener("keydown", (e) => {
      const els = $$("#switcher-list .switcher-item");
      if (e.key === "ArrowDown" && els.length) {
        e.preventDefault();
        ui.switcherIdx = (ui.switcherIdx + 1) % els.length;
        els.forEach((el, i) => el.classList.toggle("active", i === ui.switcherIdx));
        els[ui.switcherIdx].scrollIntoView({ block: "nearest" });
      } else if (e.key === "ArrowUp" && els.length) {
        e.preventDefault();
        ui.switcherIdx = (ui.switcherIdx - 1 + els.length) % els.length;
        els.forEach((el, i) => el.classList.toggle("active", i === ui.switcherIdx));
        els[ui.switcherIdx].scrollIntoView({ block: "nearest" });
      } else if (e.key === "Enter" && els.length) {
        e.preventDefault();
        selectSwitcherIdx(ui.switcherIdx >= 0 ? ui.switcherIdx : 0);
      } else if (e.key === "Escape") {
        closeSwitcher();
      }
    });

    // Global keyboard shortcuts (Ctrl+K / Cmd+K opens quick switcher when portal has focus)
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openSwitcher();
      } else if (e.key === "Escape") {
        closeSwitcher();
      }
    });

    window.addEventListener("resize", syncAllIndicators, { passive: true });
    window.addEventListener("popstate", () => navigate(window.location.hash || "#home", false));

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(syncAllIndicators);
    }

    // Keep OOP shell height synced dynamically with actual #portal-topbar height
    const portalBar = $("#portal-topbar");
    const syncOopBarHeight = () => {
      if (portalBar && !portalBar.hidden) {
        const h = Math.round(portalBar.getBoundingClientRect().height);
        if (h > 0) document.documentElement.style.setProperty("--oop-top-h", `${h}px`);
      }
    };
    if (portalBar && window.ResizeObserver) {
      new ResizeObserver(syncOopBarHeight).observe(portalBar);
    }
    window.addEventListener("resize", syncOopBarHeight, { passive: true });

    // Expose navigation helper for Others module
    window.CharuStackNav = navigate;

    // Initial route
    navigate(window.location.hash || "#home", false);
  }

  document.addEventListener("DOMContentLoaded", init);
})();

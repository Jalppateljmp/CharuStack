/* =====================================================================
   CharuStack — Others (1st Semester Archive) Controller
   Handles #others, #others/wtf (HTML / CSS / JS), and #others/cpf (C & C++ ONLY).
   Zero impact on Sem-2 views, OOP iframe, or existing localStorage.
   ===================================================================== */
(function () {
  "use strict";

  const state = {
    wtfTab: "html",        // html | css | js
    wtfQuery: "",
    wtfJsCat: "All",
    activeDemoId: null,
    cpfView: "practicals", // practicals | files | chapters
    cpfLang: "all",        // all | c | cpp
    cpfQuery: "",
    perCardLang: {}        // { [pracId]: "c" | "cpp" }
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function esc(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function inlineMd(s) {
    return esc(s).replace(/`([^`]+)`/g, "<code>$1</code>");
  }

  function highlight(code, lang) {
    return window.CSHighlight ? window.CSHighlight.highlight(code, lang) : esc(code);
  }

  async function copyCode(text, btn, label = "Copy Code") {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        throw new Error("fallback");
      }
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (__) {}
      document.body.removeChild(ta);
    }
    if (btn) {
      btn.classList.add("copied");
      btn.textContent = "Copied!";
      setTimeout(() => {
        btn.classList.remove("copied");
        btn.textContent = label;
      }, 1500);
    }
  }

  function navTo(hash) {
    if (window.CharuStackNav) window.CharuStackNav(hash);
    else window.location.hash = hash;
  }

  /* -------------------- Crumb Helper -------------------- */
  function crumb(parts) {
    return `
      <div class="cs-crumb-bar" aria-label="Breadcrumb">
        ${parts
          .map((p, idx) => {
            const sep = idx > 0 ? `<span aria-hidden="true">/</span>` : "";
            if (p.hash) {
              const icon = idx === 0
                ? `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>`
                : "";
              return `${sep}<button type="button" class="cs-crumb-btn" data-cs-nav="${esc(p.hash)}">${icon}<span>${esc(p.label)}</span></button>`;
            }
            return `${sep}<span class="cs-crumb-current">${esc(p.label)}</span>`;
          })
          .join("")}
      </div>`;
  }

  function bindNavButtons(root) {
    $$("[data-cs-nav]", root).forEach((el) => {
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        navTo(el.dataset.csNav);
      });
    });
  }

  /* -------------------- Render #others Landing -------------------- */
  function renderLanding(container) {
    const htmlCount = (window.WTF_HTML_TOPICS || []).length;
    const cssDemoCount = (window.WTF_CSS_DATA?.demos || []).length;
    const jsCount = (window.WTF_JS_MODULES || []).length;
    const cpf = window.CPF_DATA || { practicals: [], fileHandlingExamples: [], chapters: [] };

    container.innerHTML = `
      ${crumb([
        { label: "Back to Home", hash: "#home" },
        { label: "Others" }
      ])}
      <div class="ws-hero">
        <div>
          <div class="hero-eyebrow"><span class="eyebrow-dot" style="background:var(--wtf);box-shadow:0 0 10px rgba(255,122,69,0.55);" aria-hidden="true"></span>SEM // 01 ARCHIVE · CHARUSAT · 26CE064</div>
          <h1 class="ws-title">Others <span style="color:var(--text-secondary);font-weight:500;">/ 1st Semester Subjects</span></h1>
          <p class="ws-sub">Foundation archive containing your real Web Technology Framework (WTF) and Computer Programming Foundation / DSA (CPF — C &amp; C++ only) study materials.</p>
        </div>
        <div class="hero-stats">
          <span class="stat-chip"><strong>2</strong> Subjects</span>
          <span class="stat-chip"><strong>${jsCount}</strong> JS Modules</span>
          <span class="stat-chip"><strong>${cpf.practicals.length}</strong> CPF Sets</span>
        </div>
      </div>

      <div class="others-grid">
        <article class="archive-card wtf" data-cs-nav="#others/wtf" role="link" tabindex="0">
          <div class="archive-card-top">
            <span class="ac-code-pill">WTF · WEB TECH</span>
            <span class="archive-badge">1st Sem</span>
          </div>
          <h2 class="ac-short">WTF</h2>
          <p class="ac-full">Web Technology Framework</p>
          <p class="ac-desc">Structured HTML reference with live previews, all 6 interactive CSS demos, and all 44 real JavaScript Fundamentals modules with search &amp; Copy Code.</p>
          <div class="ac-meta">
            <span>${htmlCount} HTML Topics</span><span>·</span>
            <span>${cssDemoCount} CSS Demos</span><span>·</span>
            <span>${jsCount} JS Modules</span>
          </div>
          <div class="ac-actions">
            <button type="button" class="ac-btn" data-cs-nav="#others/wtf/html">HTML →</button>
            <button type="button" class="ac-btn" data-cs-nav="#others/wtf/css">CSS →</button>
            <button type="button" class="ac-btn" data-cs-nav="#others/wtf/js">JavaScript →</button>
          </div>
        </article>

        <article class="archive-card cpf" data-cs-nav="#others/cpf" role="link" tabindex="0">
          <div class="archive-card-top">
            <span class="ac-code-pill">CEUC103 · CPF · DSA</span>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <span class="archive-badge">1st Sem</span>
              <span class="archive-badge" style="color:var(--cpf);border-color:var(--cpf-border);background:var(--cpf-soft);">C &amp; C++</span>
            </div>
          </div>
          <h2 class="ac-short">CPF</h2>
          <p class="ac-full">Computer Programming Foundation (DSA)</p>
          <p class="ac-desc">All 11 official CEUC103 practical sets strictly in pure C (<code>.c</code>) &amp; C++ (<code>.cpp</code>), per-program language switcher, terminal I/O, 8 real <code>.cpp</code> file handling programs, and 7 chapter outlines.</p>
          <div class="ac-meta">
            <span>${cpf.practicals.length} Practical Sets</span><span>·</span>
            <span>${cpf.fileHandlingExamples.length} .cpp Files</span><span>·</span>
            <span>${cpf.chapters.length} Decks</span>
          </div>
          <div class="ac-actions">
            <button type="button" class="ac-btn" data-cs-nav="#others/cpf/c">C Programs →</button>
            <button type="button" class="ac-btn" data-cs-nav="#others/cpf/cpp">C++ Programs →</button>
            <button type="button" class="ac-btn" data-cs-nav="#others/cpf/files">File Handling →</button>
          </div>
        </article>
      </div>
    `;

    bindNavButtons(container);
    $$(".archive-card", container).forEach((card) => {
      card.addEventListener("keydown", (e) => {
        if (e.target !== card) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          navTo(card.dataset.csNav);
        }
      });
    });
  }

  /* -------------------- Render WTF Workspace (HTML / CSS / JS) -------------------- */
  function renderWtf(container, subTab) {
    if (subTab === "html" || subTab === "css" || subTab === "js") {
      state.wtfTab = subTab;
    }
    const tab = state.wtfTab;

    container.innerHTML = `
      ${crumb([
        { label: "Back to Home", hash: "#home" },
        { label: "Others", hash: "#others" },
        { label: "WTF" }
      ])}
      <div class="ws-hero">
        <div>
          <div class="hero-eyebrow"><span class="eyebrow-dot" style="background:var(--wtf);box-shadow:0 0 10px rgba(255,122,69,0.55);" aria-hidden="true"></span>1ST SEM · WEB TECHNOLOGY FRAMEWORK</div>
          <h1 class="ws-title">WTF <span style="color:var(--wtf);">/ ${tab === "html" ? "HTML" : tab === "css" ? "CSS" : "JavaScript"}</span></h1>
          <p class="ws-sub">Switch between HTML snippets with live previews, all 6 interactive CSS demos, and all 44 JavaScript Fundamentals modules.</p>
        </div>
      </div>

      <div class="ws-controls">
        <div class="ws-tab-strip" role="tablist" aria-label="WTF sections">
          <button type="button" class="ws-tab ${tab === "html" ? "active wtf" : ""}" data-wtf-tab="html" role="tab">HTML</button>
          <button type="button" class="ws-tab ${tab === "css" ? "active wtf" : ""}" data-wtf-tab="css" role="tab">CSS</button>
          <button type="button" class="ws-tab ${tab === "js" ? "active wtf" : ""}" data-wtf-tab="js" role="tab">JavaScript (44)</button>
        </div>
        <div class="ws-right-controls">
          <div class="ws-search-wrap">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20L16.2 16.2"/></svg>
            <input id="wtf-search-input" class="ws-search" type="search" value="${esc(state.wtfQuery)}" placeholder="Search ${tab === "html" ? "HTML tags & topics" : tab === "css" ? "CSS demos & snippets" : "44 JS modules or code"}…">
          </div>
        </div>
      </div>

      <div id="wtf-content-area"></div>
    `;

    bindNavButtons(container);
    $$("[data-wtf-tab]", container).forEach((btn) => {
      btn.addEventListener("click", () => {
        state.wtfTab = btn.dataset.wtfTab;
        state.wtfQuery = "";
        state.activeDemoId = null;
        navTo(`#others/wtf/${state.wtfTab}`);
      });
    });

    const input = $("#wtf-search-input", container);
    input?.addEventListener("input", (e) => {
      state.wtfQuery = e.target.value;
      renderWtfBody($("#wtf-content-area", container));
    });

    renderWtfBody($("#wtf-content-area", container));
  }

  /* -------------------- Enhanced Interactive Live Preview -------------------- */
  function buildPreviewMarkup(rawCode, surface) {
    const isFullDoc = /<!DOCTYPE|<html\b/i.test(rawCode);
    const bg = surface === "light" ? "#ffffff" : "#0e0e12";
    const fg = surface === "light" ? "#111827" : "#f4f4f6";
    const overrideCss = surface === "light"
      ? `<style>html,body{background:#ffffff!important;color:#111827!important;margin:0;box-sizing:border-box;}</style>`
      : `<style>html,body{margin:0;box-sizing:border-box;}</style>`;
    if (isFullDoc) {
      return surface === "light"
        ? rawCode.replace(/<\/head>/i, `${overrideCss}</head>`)
        : rawCode;
    }
    return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>*,*::before,*::after{box-sizing:border-box;}body{margin:0;background:${bg};color:${fg};font-family:system-ui,-apple-system,Segoe UI,sans-serif;line-height:1.5;}</style>${surface === "light" ? overrideCss : ""}</head><body>${rawCode}</body></html>`;
  }

  function renderPreviewShell(id, title) {
    return `
      <div class="cs-preview-box" id="prev-${esc(id)}" hidden>
        <div class="cs-preview-toolbar">
          <div class="cs-preview-tb-left">
            <span class="cs-preview-dot" aria-hidden="true"></span>
            <span class="cs-preview-label">Live Preview</span>
          </div>
          <div class="cs-preview-tb-right">
            <div class="pv-seg" role="group" aria-label="Preview viewport">
              <button type="button" class="pv-btn active" data-pv-vp="desktop">Desktop</button>
              <button type="button" class="pv-btn" data-pv-vp="mobile">Mobile</button>
            </div>
            <div class="pv-seg" role="group" aria-label="Preview backdrop">
              <button type="button" class="pv-btn active" data-pv-bg="dark">Dark</button>
              <button type="button" class="pv-btn" data-pv-bg="light">Light</button>
            </div>
            <button type="button" class="pv-btn pv-action" data-pv-edit>Edit</button>
            <button type="button" class="pv-btn pv-action" data-pv-reset hidden>Reset</button>
            <button type="button" class="pv-btn pv-action" data-pv-open>Open ↗</button>
          </div>
        </div>
        <div class="cs-preview-workspace" data-pv-ws>
          <div class="cs-preview-editor" data-pv-editor-wrap hidden>
            <div class="cs-preview-editor-head">Live HTML / CSS Editor</div>
            <textarea class="cs-preview-textarea" spellcheck="false" aria-label="Edit code for ${esc(title)}"></textarea>
          </div>
          <div class="cs-preview-stage" data-pv-stage>
            <iframe class="cs-preview-frame" sandbox="allow-forms" title="${esc(title)} preview"></iframe>
          </div>
        </div>
      </div>`;
  }

  function bindPreviewShell(item, area) {
    const prevBtn = $(`[data-toggle-preview="${item.id}"]`, area);
    const box = $(`#prev-${item.id}`, area);
    if (!prevBtn || !box) return;

    const ifr = $("iframe", box);
    const stage = $("[data-pv-stage]", box);
    const ws = $("[data-pv-ws]", box);
    const editorWrap = $("[data-pv-editor-wrap]", box);
    const textarea = $("textarea", box);
    const editBtn = $("[data-pv-edit]", box);
    const resetBtn = $("[data-pv-reset]", box);
    const openBtn = $("[data-pv-open]", box);

    let currentCode = item.code;
    let surface = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
    let viewport = "desktop";
    let editing = false;
    let timer = null;

    const syncSurfaceBtns = () => {
      $$("[data-pv-bg]", box).forEach((b) => b.classList.toggle("active", b.dataset.pvBg === surface));
      stage.classList.toggle("is-light", surface === "light");
    };

    const renderFrame = () => {
      ifr.srcdoc = buildPreviewMarkup(currentCode, surface);
      resetBtn.hidden = currentCode === item.code;
    };

    prevBtn.addEventListener("click", () => {
      const open = box.hidden;
      box.hidden = !open;
      prevBtn.classList.toggle("active", open);
      prevBtn.textContent = open ? "Hide Preview" : "Live Preview";
      if (open) {
        if (!textarea.value) textarea.value = currentCode;
        syncSurfaceBtns();
        renderFrame();
      }
    });

    $$("[data-pv-vp]", box).forEach((btn) => {
      btn.addEventListener("click", () => {
        viewport = btn.dataset.pvVp;
        $$("[data-pv-vp]", box).forEach((b) => b.classList.toggle("active", b.dataset.pvVp === viewport));
        stage.classList.toggle("is-mobile", viewport === "mobile");
      });
    });

    $$("[data-pv-bg]", box).forEach((btn) => {
      btn.addEventListener("click", () => {
        surface = btn.dataset.pvBg;
        syncSurfaceBtns();
        renderFrame();
      });
    });

    editBtn?.addEventListener("click", () => {
      editing = !editing;
      editBtn.classList.toggle("active", editing);
      editBtn.textContent = editing ? "Done" : "Edit";
      editorWrap.hidden = !editing;
      ws.classList.toggle("is-split", editing);
      if (editing) textarea.focus();
    });

    textarea?.addEventListener("input", () => {
      currentCode = textarea.value;
      clearTimeout(timer);
      timer = setTimeout(renderFrame, 180);
    });

    resetBtn?.addEventListener("click", () => {
      currentCode = item.code;
      textarea.value = currentCode;
      renderFrame();
    });

    openBtn?.addEventListener("click", () => {
      const blob = new Blob([buildPreviewMarkup(currentCode, surface)], { type: "text/html" });
      const url = URL.createObjectURL(blob);
      window.open(url, "_blank", "noopener");
      setTimeout(() => URL.revokeObjectURL(url), 15000);
    });
  }

  function renderWtfBody(area) {
    if (!area) return;
    const q = state.wtfQuery.trim().toLowerCase();

    if (state.wtfTab === "html") {
      const list = (window.WTF_HTML_TOPICS || []).filter((t) =>
        !q || `${t.chapter} ${t.title} ${t.summary} ${t.tags.join(" ")} ${t.code}`.toLowerCase().includes(q)
      );
      if (!list.length) {
        area.innerHTML = `<div class="empty-msg">No HTML topics match “${esc(state.wtfQuery)}”.</div>`;
        return;
      }
      area.innerHTML = `<div class="item-stack">${list.map((t) => `
        <article class="topic-card">
          <div class="topic-card-head">
            <div>
              <div class="topic-card-meta">
                <span class="num-pill wtf">${esc(t.chapter)}</span>
                ${t.tags.map((tg) => `<span class="comp-tag">${esc(tg)}</span>`).join("")}
              </div>
              <h3 class="topic-card-title">${esc(t.title)}</h3>
              <p class="topic-card-desc">${inlineMd(t.summary)}</p>
            </div>
          </div>
          <div class="topic-card-body">
            <div class="cs-code-box">
              <div class="cs-code-head">
                <span class="cs-code-filename">${esc(t.id)}.html</span>
                <div class="cs-code-actions">
                  ${t.preview ? `<button type="button" class="cs-mini-btn" data-toggle-preview="${esc(t.id)}">Live Preview</button>` : ""}
                  <button type="button" class="cs-mini-btn" data-copy-target="${esc(t.id)}">Copy Code</button>
                </div>
              </div>
              <pre class="cs-pre"><code>${highlight(t.code, "html")}</code></pre>
            </div>
            ${t.preview ? renderPreviewShell(t.id, t.title) : ""}
          </div>
        </article>`).join("")}</div>`;

      list.forEach((t) => {
        const copyBtn = $(`[data-copy-target="${t.id}"]`, area);
        copyBtn?.addEventListener("click", () => copyCode(t.code, copyBtn));
        if (t.preview) bindPreviewShell(t, area);
      });
      return;
    }

    if (state.wtfTab === "css") {
      if (window.CharuStackCssView) {
        window.CharuStackCssView.render(area, q, {
          highlight,
          copyCode,
          renderPreviewShell,
          bindPreviewShell
        });
      }
      return;
    }

    // JavaScript — ALL 44 real modules
    const allJs = window.WTF_JS_MODULES || [];
    const cats = ["All", "Basics", "Operators & Flow", "Functions & Scope", "Arrays & Objects", "Errors & Async", "Modules & Debug"];
    const filtered = allJs.filter((m) => {
      const catOk = state.wtfJsCat === "All" || m.category === state.wtfJsCat;
      if (!catOk) return false;
      if (!q) return true;
      const codeBlob = (m.files || []).map((f) => `${f.name} ${f.code}`).join(" ");
      return `${m.number} ${m.title} ${m.category} ${m.definition} ${m.technical} ${m.studentHub} ${codeBlob}`.toLowerCase().includes(q);
    });

    area.innerHTML = `
      <div class="chip-row" role="group" aria-label="Filter JavaScript modules">
        ${cats.map((c) => `<button type="button" class="filter-chip ${state.wtfJsCat === c ? "active wtf" : ""}" data-js-cat="${esc(c)}">${esc(c)}${c === "All" ? ` (${allJs.length})` : ""}</button>`).join("")}
      </div>
      ${filtered.length ? `<div class="item-stack">${filtered.map((m, idx) => {
        const files = m.files || [];
        const firstFile = files[0];
        const openAttr = q || idx === 0 ? " open" : "";
        return `
          <details class="topic-card js-module-card"${openAttr} data-js-mod="${esc(m.id)}">
            <summary>
              <span class="js-sum-left">
                <span class="num-pill wtf">M${String(m.number).padStart(2, "0")}</span>
                <span class="js-sum-title">${esc(m.title)}</span>
              </span>
              <span style="display:flex;align-items:center;gap:12px;">
                <span class="js-sum-cat">${esc(m.category)}</span>
                <span class="js-chev" aria-hidden="true">▸</span>
              </span>
            </summary>
            <div class="topic-card-body" style="padding-top:16px;">
              <div class="js-notes-grid">
                ${m.definition ? `<div class="js-note-box"><strong>Definition</strong>${inlineMd(m.definition)}</div>` : ""}
                ${m.technical ? `<div class="js-note-box"><strong>Technical Note</strong>${inlineMd(m.technical)}</div>` : ""}
                ${m.studentHub ? `<div class="js-note-box"><strong>StudentHub Connection</strong>${inlineMd(m.studentHub)}</div>` : ""}
                ${m.howToRun ? `<div class="js-note-box"><strong>How to Run</strong>${inlineMd(m.howToRun)}</div>` : ""}
              </div>
              ${firstFile ? `
                <div class="cs-code-box" data-mod-code="${esc(m.id)}">
                  <div class="cs-code-head">
                    <div class="cs-code-tabs">
                      ${files.map((f, fi) => `<button type="button" class="cs-lang-btn wtf ${fi === 0 ? "active" : ""}" data-file-idx="${fi}">${esc(f.name)}</button>`).join("")}
                    </div>
                    <div class="cs-code-actions">
                      <button type="button" class="cs-mini-btn" data-copy-mod="${esc(m.id)}">Copy Code</button>
                    </div>
                  </div>
                  <pre class="cs-pre"><code>${highlight(firstFile.code, firstFile.lang)}</code></pre>
                </div>` : ""}
            </div>
          </details>`;
      }).join("")}</div>` : `<div class="empty-msg">No JavaScript modules match “${esc(state.wtfQuery)}”.</div>`}
    `;

    $$("[data-js-cat]", area).forEach((btn) => {
      btn.addEventListener("click", () => {
        state.wtfJsCat = btn.dataset.jsCat;
        renderWtfBody(area);
      });
    });

    filtered.forEach((m) => {
      const files = m.files || [];
      if (!files.length) return;
      let curIdx = 0;
      const box = $(`[data-mod-code="${m.id}"]`, area);
      const copyBtn = $(`[data-copy-mod="${m.id}"]`, area);
      copyBtn?.addEventListener("click", () => copyCode(files[curIdx].code, copyBtn));
      $$("[data-file-idx]", box).forEach((fbtn) => {
        fbtn.addEventListener("click", () => {
          curIdx = Number(fbtn.dataset.fileIdx);
          $$("[data-file-idx]", box).forEach((b, i) => b.classList.toggle("active", i === curIdx));
          const codeEl = $("pre code", box);
          if (codeEl) codeEl.innerHTML = highlight(files[curIdx].code, files[curIdx].lang);
        });
      });
    });
  }

  /* -------------------- Render CPF Workspace (C & C++ ONLY) -------------------- */
  function renderCpf(container, subRoute) {
    if (subRoute === "c" || subRoute === "cpp" || subRoute === "all") {
      state.cpfView = "practicals";
      state.cpfLang = subRoute;
    } else if (subRoute === "files" || subRoute === "chapters" || subRoute === "practicals") {
      state.cpfView = subRoute;
    }

    const cpf = window.CPF_DATA || { practicals: [], fileHandlingExamples: [], chapters: [] };

    container.innerHTML = `
      ${crumb([
        { label: "Back to Home", hash: "#home" },
        { label: "Others", hash: "#others" },
        { label: "CPF" }
      ])}
      <div class="ws-hero">
        <div>
          <div class="hero-eyebrow"><span class="eyebrow-dot" style="background:var(--cpf);box-shadow:0 0 10px rgba(45,212,191,0.55);" aria-hidden="true"></span>1ST SEM · CEUC103 · DSA · C &amp; C++ ONLY</div>
          <h1 class="ws-title">CPF <span style="color:var(--cpf);">/ Computer Programming Foundation (DSA)</span></h1>
          <p class="ws-sub">Every practical program is written exclusively in C (<code>.c</code>, <code>stdio.h</code>) and C++ (<code>.cpp</code>, <code>iostream</code>), sourced from your CEUC103 Practical List, File Handling labs, and PPTX decks.</p>
        </div>
        <div class="hero-stats">
          <span class="stat-chip" style="border-color:var(--cpf-border);color:var(--cpf);">C &amp; C++ Only</span>
        </div>
      </div>

      <div class="ws-controls">
        <div class="ws-tab-strip" role="tablist" aria-label="CPF sections">
          <button type="button" class="ws-tab ${state.cpfView === "practicals" ? "active cpf" : ""}" data-cpf-view="practicals">Practicals (${cpf.practicals.length})</button>
          <button type="button" class="ws-tab ${state.cpfView === "files" ? "active cpf" : ""}" data-cpf-view="files">File Handling .cpp (${cpf.fileHandlingExamples.length})</button>
          <button type="button" class="ws-tab ${state.cpfView === "chapters" ? "active cpf" : ""}" data-cpf-view="chapters">Chapters (${cpf.chapters.length})</button>
        </div>
        <div class="ws-right-controls">
          ${state.cpfView === "practicals" ? `
            <div class="ws-tab-strip" role="group" aria-label="Language filter">
              <button type="button" class="ws-tab ${state.cpfLang === "all" ? "active cpf" : ""}" data-cpf-lang="all">All</button>
              <button type="button" class="ws-tab ${state.cpfLang === "c" ? "active cpf" : ""}" data-cpf-lang="c">C</button>
              <button type="button" class="ws-tab ${state.cpfLang === "cpp" ? "active cpf" : ""}" data-cpf-lang="cpp">C++</button>
            </div>` : ""}
          <div class="ws-search-wrap">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20L16.2 16.2"/></svg>
            <input id="cpf-search-input" class="ws-search" type="search" value="${esc(state.cpfQuery)}" placeholder="Search C/C++ sets, code, viva…">
          </div>
        </div>
      </div>

      <div id="cpf-content-area"></div>
    `;

    bindNavButtons(container);
    $$("[data-cpf-view]", container).forEach((btn) => {
      btn.addEventListener("click", () => {
        state.cpfView = btn.dataset.cpfView;
        navTo(`#others/cpf/${state.cpfView}`);
      });
    });
    $$("[data-cpf-lang]", container).forEach((btn) => {
      btn.addEventListener("click", () => {
        state.cpfLang = btn.dataset.cpfLang;
        $$("[data-cpf-lang]", container).forEach((b) => b.classList.toggle("active", b.dataset.cpfLang === state.cpfLang));
        $$("[data-cpf-lang]", container).forEach((b) => b.classList.toggle("cpf", b.dataset.cpfLang === state.cpfLang));
        renderCpfBody($("#cpf-content-area", container));
      });
    });
    $("#cpf-search-input", container)?.addEventListener("input", (e) => {
      state.cpfQuery = e.target.value;
      renderCpfBody($("#cpf-content-area", container));
    });

    renderCpfBody($("#cpf-content-area", container));
  }

  function renderCpfBody(area) {
    if (!area) return;
    const cpf = window.CPF_DATA || { practicals: [], fileHandlingExamples: [], chapters: [] };
    const q = state.cpfQuery.trim().toLowerCase();

    if (state.cpfView === "files") {
      const files = cpf.fileHandlingExamples.filter((f) =>
        !q || `${f.file} ${f.title} ${f.desc} ${f.code}`.toLowerCase().includes(q)
      );
      if (!files.length) {
        area.innerHTML = `<div class="empty-msg">No C++ file handling examples match “${esc(state.cpfQuery)}”.</div>`;
        return;
      }
      area.innerHTML = `<div class="item-stack">${files.map((f) => `
        <article class="topic-card">
          <div class="topic-card-head">
            <div>
              <div class="topic-card-meta">
                <span class="num-pill cpf">C++ (.cpp)</span>
                <span class="comp-tag">${esc(f.file)}</span>
              </div>
              <h3 class="topic-card-title">${esc(f.title)}</h3>
              <p class="topic-card-desc">${inlineMd(f.desc)}</p>
            </div>
          </div>
          <div class="topic-card-body">
            <div class="cs-code-box">
              <div class="cs-code-head">
                <span class="cs-code-filename">${esc(f.file)} · iostream / fstream</span>
                <div class="cs-code-actions">
                  <button type="button" class="cs-mini-btn" data-copy-file="${esc(f.file)}">Copy Code</button>
                </div>
              </div>
              <pre class="cs-pre"><code>${highlight(f.code, "cpp")}</code></pre>
            </div>
            <div class="term-io">
              <div class="term-io-head">Compile &amp; Run</div>
              <pre>$ ${esc(f.compile)}</pre>
            </div>
          </div>
        </article>`).join("")}</div>`;

      files.forEach((f) => {
        const btn = $(`[data-copy-file="${f.file}"]`, area);
        btn?.addEventListener("click", () => copyCode(f.code, btn));
      });
      return;
    }

    if (state.cpfView === "chapters") {
      const chs = cpf.chapters.filter((c) =>
        !q || `${c.num} ${c.title} ${c.source} ${c.topics.join(" ")}`.toLowerCase().includes(q)
      );
      if (!chs.length) {
        area.innerHTML = `<div class="empty-msg">No chapters match “${esc(state.cpfQuery)}”.</div>`;
        return;
      }
      area.innerHTML = `<div class="chapter-grid">${chs.map((c) => `
        <article class="chapter-card">
          <div class="topic-card-meta">
            <span class="num-pill cpf">CH ${esc(c.num)}</span>
            <span class="chapter-source">${esc(c.source)}</span>
          </div>
          <h3>${esc(c.title)}</h3>
          <div class="chapter-topics">
            ${c.topics.map((tp) => `<span class="chapter-pill">${inlineMd(tp)}</span>`).join("")}
          </div>
        </article>`).join("")}</div>`;
      return;
    }

    // Practicals (11 Sets — C & C++ switcher)
    const list = cpf.practicals.filter((p) => {
      if (!q) return true;
      const vivaBlob = (p.viva || []).map((v) => `${v.q} ${v.a}`).join(" ");
      return `set ${p.setNo} ${p.co} ${p.title} ${p.aim} ${p.tasks.join(" ")} ${p.cCode} ${p.cppCode} ${vivaBlob}`.toLowerCase().includes(q);
    });

    if (!list.length) {
      area.innerHTML = `<div class="empty-msg">No CPF practical sets match “${esc(state.cpfQuery)}”.</div>`;
      return;
    }

    area.innerHTML = `<div class="item-stack">${list.map((p) => {
      const activeLang = state.cpfLang === "c" ? "c" : state.cpfLang === "cpp" ? "cpp" : (state.perCardLang[p.id] || "c");
      const code = activeLang === "cpp" ? p.cppCode : p.cCode;
      const fname = activeLang === "cpp" ? `practical_${p.setNo}.cpp` : `practical_${p.setNo}.c`;
      return `
        <article class="topic-card" data-cpf-card="${esc(p.id)}">
          <div class="topic-card-head">
            <div>
              <div class="topic-card-meta">
                <span class="num-pill cpf">Set ${String(p.setNo).padStart(2, "0")}</span>
                <span class="comp-tag">${esc(p.co)}</span>
                <span class="comp-tag">C &amp; C++</span>
              </div>
              <h3 class="topic-card-title">${esc(p.title)}</h3>
              <p class="topic-card-desc">${inlineMd(p.aim)}</p>
            </div>
          </div>
          <div class="topic-card-body">
            <ul class="mini-list">${p.tasks.map((tk) => `<li>${inlineMd(tk)}</li>`).join("")}</ul>
            <div class="cs-code-box">
              <div class="cs-code-head">
                <div class="cs-code-tabs">
                  ${state.cpfLang !== "cpp" ? `<button type="button" class="cs-lang-btn ${activeLang === "c" ? "active" : ""}" data-switch-lang="c">C (.c · stdio.h)</button>` : ""}
                  ${state.cpfLang !== "c" ? `<button type="button" class="cs-lang-btn ${activeLang === "cpp" ? "active" : ""}" data-switch-lang="cpp">C++ (.cpp · iostream)</button>` : ""}
                </div>
                <div class="cs-code-actions">
                  <span class="cs-code-filename" data-fname>${esc(fname)}</span>
                  <button type="button" class="cs-mini-btn" data-copy-cpf="${esc(p.id)}">Copy Code</button>
                </div>
              </div>
              <pre class="cs-pre"><code data-code>${highlight(code, activeLang)}</code></pre>
            </div>
            <div class="term-io">
              <div class="term-io-head">Sample Terminal Input / Output</div>
              <pre>${esc(p.sampleIO)}</pre>
            </div>
            ${(p.viva || []).length ? `<div class="viva-list">${p.viva.map((v) => `
              <details class="viva-q">
                <summary>${inlineMd(v.q)}</summary>
                <p>${inlineMd(v.a)}</p>
              </details>`).join("")}</div>` : ""}
          </div>
        </article>`;
    }).join("")}</div>`;

    list.forEach((p) => {
      const card = $(`[data-cpf-card="${p.id}"]`, area);
      let lang = state.cpfLang === "c" ? "c" : state.cpfLang === "cpp" ? "cpp" : (state.perCardLang[p.id] || "c");
      const copyBtn = $(`[data-copy-cpf="${p.id}"]`, card);
      copyBtn?.addEventListener("click", () => copyCode(lang === "cpp" ? p.cppCode : p.cCode, copyBtn));
      $$("[data-switch-lang]", card).forEach((sbtn) => {
        sbtn.addEventListener("click", () => {
          lang = sbtn.dataset.switchLang;
          state.perCardLang[p.id] = lang;
          $$("[data-switch-lang]", card).forEach((b) => b.classList.toggle("active", b.dataset.switchLang === lang));
          const codeEl = $("[data-code]", card);
          const fnEl = $("[data-fname]", card);
          if (codeEl) codeEl.innerHTML = highlight(lang === "cpp" ? p.cppCode : p.cCode, lang);
          if (fnEl) fnEl.textContent = lang === "cpp" ? `practical_${p.setNo}.cpp` : `practical_${p.setNo}.c`;
        });
      });
    });
  }

  /* -------------------- Public Entrypoint Called by portal.js -------------------- */
  window.CharuStackOthers = {
    render(container, parts) {
      const subject = (parts[1] || "").toLowerCase();
      const sub = (parts[2] || "").toLowerCase();
      if (subject === "wtf") {
        renderWtf(container, sub);
        return `WTF (${state.wtfTab.toUpperCase()}) — Others · CharuStack`;
      }
      if (subject === "cpf") {
        renderCpf(container, sub);
        return `CPF / DSA (CEUC103 · C & C++) — Others · CharuStack`;
      }
      renderLanding(container);
      return `Others (1st Sem Archive) — CharuStack`;
    }
  };
})();

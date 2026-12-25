/* =====================================================================
   CharuStack — Native WTF CSS Study Guide, Labs & Practice Bank
   Renders all 6 imported CSS demo files DIRECTLY inside the page:
   Complete Guide (26) · Display Lab · Box Sizing · Backgrounds ·
   Combinators · Practice (38 MCQs + 60 Q&As)
   ===================================================================== */
(function () {
  "use strict";

  const st = {
    sub: "guide",           // guide | display | box | bg | combinators | practice
    mcqAnswers: {},         // { [idx]: optIdx }
    practiceTopic: "All",
    pracMode: "mcqs",       // mcqs | qa
    // Display Lab state
    dispMode: "inline-block",
    dispW: 110,
    dispH: 54,
    dispGap: 10,
    // Box Sizing Calculator state
    bsW: 240,
    bsPad: 20,
    bsBorder: 6,
    // Background Lab state
    bgSize: "cover",
    bgRepeat: "no-repeat",
    bgPos: "center",
    // Combinators state
    combSel: "desc"         // desc | child | adj | gen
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

  function renderSubTabs(data) {
    const tabs = [
      { id: "guide", label: `Complete Guide (${data.completeTopics.length})` },
      { id: "display", label: "Display Lab" },
      { id: "box", label: "Box Sizing" },
      { id: "bg", label: `Backgrounds (${data.backgroundSections.length})` },
      { id: "combinators", label: "Combinators" },
      { id: "practice", label: `Practice (${data.mcqs.length + data.practiceQuestions.length})` }
    ];
    return `
      <div class="chip-row" role="tablist" aria-label="CSS topics">
        ${tabs.map((t) => `<button type="button" class="filter-chip ${st.sub === t.id ? "active wtf" : ""}" data-css-sub="${t.id}" role="tab">${esc(t.label)}</button>`).join("")}
      </div>`;
  }

  /* -------------------- 1. Complete Guide (26 Topics + Quick Ref) -------------------- */
  function renderGuide(body, data, q, h) {
    const list = data.completeTopics.filter((t) =>
      !q || `${t.num} ${t.title} ${t.desc} ${t.keyRule} ${t.note} ${t.htmlCode} ${t.cssCode}`.toLowerCase().includes(q)
    );
    if (!list.length) {
      body.innerHTML = `<div class="empty-msg">No CSS topics match “${esc(q)}”.</div>`;
      return;
    }

    const qrHtml = !q && data.quickRef.length ? `
      <article class="topic-card" style="margin-top:8px;">
        <div class="topic-card-head">
          <div>
            <div class="topic-card-meta"><span class="num-pill wtf">Quick Ref</span></div>
            <h3 class="topic-card-title">Common CSS Properties Reference</h3>
          </div>
        </div>
        <div class="topic-card-body">
          <div class="css-table-wrap">
            <table class="css-ref-table">
              <thead><tr><th>Category</th><th>Properties</th></tr></thead>
              <tbody>${data.quickRef.map((r) => `<tr><td><strong>${esc(r[0])}</strong></td><td><code>${esc(r[1])}</code></td></tr>`).join("")}</tbody>
            </table>
          </div>
        </div>
      </article>` : "";

    body.innerHTML = `
      <div class="item-stack">
        ${list.map((t) => {
          const combined = `${t.htmlCode}\n\n<style>\n${t.cssCode}\n</style>`;
          const hasPreview = Boolean(t.htmlCode && t.cssCode);
          return `
            <article class="topic-card" id="${esc(t.id)}">
              <div class="topic-card-head">
                <div>
                  <div class="topic-card-meta">
                    <span class="num-pill wtf">Topic ${String(t.num).padStart(2, "0")}</span>
                    ${t.keyRule ? `<span class="comp-tag">${esc(t.keyRule)}</span>` : ""}
                  </div>
                  <h3 class="topic-card-title">${esc(t.title)}</h3>
                  <p class="topic-card-desc">${inlineMd(t.desc)}</p>
                </div>
              </div>
              <div class="topic-card-body">
                <div class="css-dual-grid">
                  ${t.htmlCode ? `
                    <div class="cs-code-box">
                      <div class="cs-code-head">
                        <span class="cs-code-filename">HTML</span>
                        <button type="button" class="cs-mini-btn" data-copy-html="${esc(t.id)}">Copy HTML</button>
                      </div>
                      <pre class="cs-pre"><code>${h.highlight(t.htmlCode, "html")}</code></pre>
                    </div>` : ""}
                  ${t.cssCode ? `
                    <div class="cs-code-box">
                      <div class="cs-code-head">
                        <span class="cs-code-filename">CSS</span>
                        <div class="cs-code-actions">
                          ${hasPreview ? `<button type="button" class="cs-mini-btn" data-toggle-preview="${esc(t.id)}">Live Preview</button>` : ""}
                          <button type="button" class="cs-mini-btn" data-copy-css="${esc(t.id)}">Copy CSS</button>
                        </div>
                      </div>
                      <pre class="cs-pre"><code>${h.highlight(t.cssCode, "css")}</code></pre>
                    </div>` : ""}
                </div>
                ${t.note ? `<div class="css-note-strip">${esc(t.note)}</div>` : ""}
                ${hasPreview ? h.renderPreviewShell(t.id, t.title) : ""}
              </div>
            </article>`;
        }).join("")}
        ${qrHtml}
      </div>`;

    list.forEach((t) => {
      const ch = $(`[data-copy-html="${t.id}"]`, body);
      ch?.addEventListener("click", () => h.copyCode(t.htmlCode, ch, "Copy HTML"));
      const cc = $(`[data-copy-css="${t.id}"]`, body);
      cc?.addEventListener("click", () => h.copyCode(t.cssCode, cc, "Copy CSS"));
      if (t.htmlCode && t.cssCode) {
        const previewItem = {
          id: t.id,
          title: t.title,
          code: `<div style="padding:16px;">${t.htmlCode}</div>\n<style>\n${t.cssCode}\n</style>`
        };
        h.bindPreviewShell(previewItem, body);
      }
    });
  }

  /* -------------------- 2. Interactive Display Property Lab -------------------- */
  function renderDisplayLab(body, data, h) {
    const modes = ["inline", "block", "inline-block", "flex", "grid", "none"];
    const explain = {
      inline: "Sits on the same line, wraps naturally with text, and ignores `width` & `height`.",
      block: "Starts on a new line, stretches full available width, and respects `width`, `height`, and all margins.",
      "inline-block": "Sits inline side-by-side like `inline`, yet respects `width`, `height`, and vertical padding like `block`.",
      flex: "1D layout container arranging direct children along a main axis with `gap` and alignment control.",
      grid: "2D layout container splitting children cleanly into responsive rows and columns.",
      none: "Completely removes the box from visual layout (takes 0 space — unlike `visibility: hidden`)."
    };

    const getCode = () => {
      if (st.dispMode === "flex") {
        return `.container {\n  display: flex;\n  flex-wrap: wrap;\n  gap: ${st.dispGap}px;\n}\n.box {\n  width: ${st.dispW}px;\n  height: ${st.dispH}px;\n}`;
      }
      if (st.dispMode === "grid") {
        return `.container {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: ${st.dispGap}px;\n}\n.box {\n  height: ${st.dispH}px;\n}`;
      }
      return `.box {\n  display: ${st.dispMode};\n  width: ${st.dispW}px;\n  height: ${st.dispH}px;\n  margin: ${Math.round(st.dispGap / 2)}px;\n}`;
    };

    const containerStyle = st.dispMode === "flex"
      ? `display:flex;flex-wrap:wrap;gap:${st.dispGap}px;`
      : st.dispMode === "grid"
        ? `display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:${st.dispGap}px;`
        : `display:block;`;

    const boxStyle = st.dispMode === "flex"
      ? `width:${st.dispW}px;height:${st.dispH}px;display:flex;align-items:center;justify-content:center;`
      : st.dispMode === "grid"
        ? `height:${st.dispH}px;display:flex;align-items:center;justify-content:center;`
        : `display:${st.dispMode};width:${st.dispW}px;height:${st.dispH}px;margin:${Math.round(st.dispGap / 2)}px;`;

    body.innerHTML = `
      <div class="item-stack">
        <article class="topic-card">
          <div class="topic-card-head">
            <div>
              <div class="topic-card-meta"><span class="num-pill wtf">Interactive Lab</span></div>
              <h3 class="topic-card-title">Live CSS <code>display</code> Playground</h3>
              <p class="topic-card-desc">Toggle any display mode and adjust width, height, and spacing to see how boxes behave immediately.</p>
            </div>
          </div>
          <div class="topic-card-body">
            <div class="chip-row" style="margin-bottom:14px;">
              ${modes.map((m) => `<button type="button" class="filter-chip ${st.dispMode === m ? "active wtf" : ""}" data-disp-mode="${m}">display: ${m}</button>`).join("")}
            </div>
            <div class="lab-sliders">
              <label>Width <span>${st.dispW}px</span><input type="range" min="70" max="220" value="${st.dispW}" data-disp-slider="w"></label>
              <label>Height <span>${st.dispH}px</span><input type="range" min="36" max="110" value="${st.dispH}" data-disp-slider="h"></label>
              <label>Gap / Margin <span>${st.dispGap}px</span><input type="range" min="0" max="28" value="${st.dispGap}" data-disp-slider="g"></label>
            </div>
            <div class="native-lab-stage">
              <div style="${containerStyle}">
                <span class="disp-demo-box" style="${boxStyle}">Box 1</span>
                <span class="disp-demo-box alt" style="${boxStyle}">Box 2</span>
                <span class="disp-demo-box alt2" style="${boxStyle}">Box 3</span>
                ${st.dispMode === "none" ? `<div class="disp-none-msg">All 3 boxes are hidden with <code>display: none</code> — they take zero space!</div>` : ""}
              </div>
            </div>
            <div class="css-note-strip">${inlineMd(explain[st.dispMode])}</div>
            <div class="cs-code-box" style="margin-top:12px;">
              <div class="cs-code-head"><span class="cs-code-filename">live-display.css</span><button type="button" class="cs-mini-btn" id="copy-disp-css">Copy CSS</button></div>
              <pre class="cs-pre"><code>${h.highlight(getCode(), "css")}</code></pre>
            </div>
          </div>
        </article>

        <article class="topic-card">
          <div class="topic-card-head">
            <div>
              <div class="topic-card-meta"><span class="num-pill wtf">Comparison</span></div>
              <h3 class="topic-card-title"><code>display: none</code> vs <code>visibility: hidden</code></h3>
            </div>
          </div>
          <div class="topic-card-body">
            <div class="css-dual-grid">
              <div class="native-lab-stage compact">
                <div class="vis-label">display: none (space collapsed)</div>
                <div class="vis-row"><span>A</span><span style="display:none;">B</span><span>C</span></div>
              </div>
              <div class="native-lab-stage compact">
                <div class="vis-label">visibility: hidden (space preserved)</div>
                <div class="vis-row"><span>A</span><span style="visibility:hidden;">B</span><span>C</span></div>
              </div>
            </div>
          </div>
        </article>

        ${data.displayCheatSheet.length ? `
        <article class="topic-card">
          <div class="topic-card-head"><h3 class="topic-card-title">Display Property Cheat Sheet</h3></div>
          <div class="topic-card-body">
            <div class="css-table-wrap">
              <table class="css-ref-table">
                <thead><tr><th>Value</th><th>New Line?</th><th>Width / Height?</th><th>Best For</th></tr></thead>
                <tbody>${data.displayCheatSheet.map((r) => `<tr>${r.map((c, ci) => `<td>${ci === 0 ? `<code>${esc(c)}</code>` : esc(c)}</td>`).join("")}</tr>`).join("")}</tbody>
              </table>
            </div>
          </div>
        </article>` : ""}
      </div>`;

    $$("[data-disp-mode]", body).forEach((btn) => {
      btn.addEventListener("click", () => { st.dispMode = btn.dataset.dispMode; renderDisplayLab(body, data, h); });
    });
    $('[data-disp-slider="w"]', body)?.addEventListener("input", (e) => { st.dispW = Number(e.target.value); renderDisplayLab(body, data, h); });
    $('[data-disp-slider="h"]', body)?.addEventListener("input", (e) => { st.dispH = Number(e.target.value); renderDisplayLab(body, data, h); });
    $('[data-disp-slider="g"]', body)?.addEventListener("input", (e) => { st.dispGap = Number(e.target.value); renderDisplayLab(body, data, h); });
    $("#copy-disp-css", body)?.addEventListener("click", (e) => {
      h.copyCode(getCode(), e.currentTarget, "Copy CSS");
    });
  }

  /* -------------------- 3. Interactive Box Sizing Calculator -------------------- */
  function renderBoxSizing(body, h) {
    const contentTotal = st.bsW + (st.bsPad * 2) + (st.bsBorder * 2);
    const innerContent = Math.max(0, st.bsW - (st.bsPad * 2) - (st.bsBorder * 2));

    body.innerHTML = `
      <div class="item-stack">
        <article class="topic-card">
          <div class="topic-card-head">
            <div>
              <div class="topic-card-meta"><span class="num-pill wtf">Interactive Math</span></div>
              <h3 class="topic-card-title"><code>content-box</code> vs <code>border-box</code> Calculator</h3>
              <p class="topic-card-desc">Drag the sliders to see why modern CSS sets <code>*, *::before, *::after { box-sizing: border-box; }</code>.</p>
            </div>
          </div>
          <div class="topic-card-body">
            <div class="lab-sliders">
              <label>Declared width <span>${st.bsW}px</span><input type="range" min="160" max="320" value="${st.bsW}" data-bs="w"></label>
              <label>Padding <span>${st.bsPad}px</span><input type="range" min="0" max="40" value="${st.bsPad}" data-bs="p"></label>
              <label>Border <span>${st.bsBorder}px</span><input type="range" min="0" max="16" value="${st.bsBorder}" data-bs="b"></label>
            </div>
            <div class="css-dual-grid" style="margin-top:14px;">
              <div class="native-lab-stage">
                <div class="vis-label">1. content-box (default)</div>
                <div class="bs-visual-wrap">
                  <div class="bs-box is-content" style="width:${st.bsW}px;padding:${st.bsPad}px;border:${st.bsBorder}px solid var(--wtf);">
                    Total = <strong>${contentTotal}px</strong>
                  </div>
                </div>
                <div class="bs-math">${st.bsW} + 2×${st.bsPad} (pad) + 2×${st.bsBorder} (border) = <strong>${contentTotal}px</strong></div>
              </div>
              <div class="native-lab-stage">
                <div class="vis-label">2. border-box (recommended)</div>
                <div class="bs-visual-wrap">
                  <div class="bs-box is-border" style="width:${st.bsW}px;padding:${st.bsPad}px;border:${st.bsBorder}px solid var(--cpf);">
                    Total = <strong>${st.bsW}px</strong>
                  </div>
                </div>
                <div class="bs-math">Stays <strong>${st.bsW}px</strong> (inner content shrinks to <strong>${innerContent}px</strong>)</div>
              </div>
            </div>
            <div class="cs-code-box" style="margin-top:14px;">
              <div class="cs-code-head"><span class="cs-code-filename">reset.css — Universal Best Practice</span></div>
              <pre class="cs-pre"><code>${h.highlight("*, *::before, *::after {\n  box-sizing: border-box;\n}", "css")}</code></pre>
            </div>
          </div>
        </article>
      </div>`;

    $('[data-bs="w"]', body)?.addEventListener("input", (e) => { st.bsW = Number(e.target.value); renderBoxSizing(body, h); });
    $('[data-bs="p"]', body)?.addEventListener("input", (e) => { st.bsPad = Number(e.target.value); renderBoxSizing(body, h); });
    $('[data-bs="b"]', body)?.addEventListener("input", (e) => { st.bsBorder = Number(e.target.value); renderBoxSizing(body, h); });
  }

  /* -------------------- 4. Background Property Guide & Playground -------------------- */
  function renderBackgrounds(body, data, q, h) {
    const secs = data.backgroundSections.filter((s) =>
      !q || `${s.title} ${s.desc} ${s.code}`.toLowerCase().includes(q)
    );

    const svgData = encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="140" height="140" viewBox="0 0 140 140"><rect width="140" height="140" fill="#181826"/><circle cx="70" cy="70" r="46" fill="#ff7a45" opacity="0.9"/><circle cx="70" cy="70" r="24" fill="#2dd4bf"/><rect x="10" y="10" width="120" height="120" fill="none" stroke="#ffffff" stroke-opacity="0.22" stroke-width="2" rx="14"/></svg>`
    );

    body.innerHTML = `
      <div class="item-stack">
        <article class="topic-card">
          <div class="topic-card-head">
            <div>
              <div class="topic-card-meta"><span class="num-pill wtf">Interactive Lab</span></div>
              <h3 class="topic-card-title">Live Background Size, Repeat &amp; Position Lab</h3>
            </div>
          </div>
          <div class="topic-card-body">
            <div class="bg-controls">
              <div>
                <span class="mini-lbl">background-size</span>
                <div class="pv-seg">${["cover", "contain", "auto", "80px 80px"].map((v) => `<button type="button" class="pv-btn ${st.bgSize === v ? "active" : ""}" data-bg-size="${v}">${v}</button>`).join("")}</div>
              </div>
              <div>
                <span class="mini-lbl">background-repeat</span>
                <div class="pv-seg">${["no-repeat", "repeat", "repeat-x"].map((v) => `<button type="button" class="pv-btn ${st.bgRepeat === v ? "active" : ""}" data-bg-rep="${v}">${v}</button>`).join("")}</div>
              </div>
              <div>
                <span class="mini-lbl">background-position</span>
                <div class="pv-seg">${["center", "top left", "bottom right"].map((v) => `<button type="button" class="pv-btn ${st.bgPos === v ? "active" : ""}" data-bg-pos="${v}">${v}</button>`).join("")}</div>
              </div>
            </div>
            <div class="bg-stage" style="background-image:url('data:image/svg+xml,${svgData}');background-size:${st.bgSize};background-repeat:${st.bgRepeat};background-position:${st.bgPos};">
              <span>background-size: ${esc(st.bgSize)} · ${esc(st.bgRepeat)} · ${esc(st.bgPos)}</span>
            </div>
          </div>
        </article>
        ${secs.map((s, i) => `
          <article class="topic-card">
            <div class="topic-card-head">
              <div>
                <h3 class="topic-card-title">${esc(s.title)}</h3>
                ${s.desc ? `<p class="topic-card-desc">${esc(s.desc)}</p>` : ""}
              </div>
            </div>
            ${s.code ? `
            <div class="topic-card-body">
              <div class="cs-code-box">
                <div class="cs-code-head"><span class="cs-code-filename">background-${i + 1}.css</span><button type="button" class="cs-mini-btn" data-copy-bg="${i}">Copy CSS</button></div>
                <pre class="cs-pre"><code>${h.highlight(s.code, "css")}</code></pre>
              </div>
            </div>` : ""}
          </article>`).join("")}
      </div>`;

    $$("[data-bg-size]", body).forEach((b) => b.addEventListener("click", () => { st.bgSize = b.dataset.bgSize; renderBackgrounds(body, data, q, h); }));
    $$("[data-bg-rep]", body).forEach((b) => b.addEventListener("click", () => { st.bgRepeat = b.dataset.bgRep; renderBackgrounds(body, data, q, h); }));
    $$("[data-bg-pos]", body).forEach((b) => b.addEventListener("click", () => { st.bgPos = b.dataset.bgPos; renderBackgrounds(body, data, q, h); }));
    secs.forEach((s, i) => {
      const btn = $(`[data-copy-bg="${i}"]`, body);
      btn?.addEventListener("click", () => h.copyCode(s.code, btn, "Copy CSS"));
    });
  }

  /* -------------------- 5. Combinators Visualizer -------------------- */
  function renderCombinators(body, data, h) {
    const info = {
      desc: { sel: "article p", label: "Descendant (space)", desc: "Matches every `<p>` anywhere inside `<article>`, including nested inside `<div>`." },
      child: { sel: "article > p", label: "Child (>)", desc: "Matches only direct child `<p>` elements directly under `<article>` — skips the nested one inside `<div>`." },
      adj: { sel: "article + p", label: "Adjacent Sibling (+)", desc: "Matches only the very first `<p>` immediately following `</article>`." },
      gen: { sel: "article ~ p", label: "General Sibling (~)", desc: "Matches all `<p>` siblings appearing after `</article>`." }
    };
    const cur = info[st.combSel];

    body.innerHTML = `
      <div class="item-stack">
        <article class="topic-card">
          <div class="topic-card-head">
            <div>
              <div class="topic-card-meta"><span class="num-pill wtf">From combinators.html</span></div>
              <h3 class="topic-card-title">Interactive CSS Combinators Visualizer</h3>
              <p class="topic-card-desc">Click any combinator to see exactly which DOM elements match the selector.</p>
            </div>
          </div>
          <div class="topic-card-body">
            <div class="chip-row" style="margin-bottom:14px;">
              ${Object.entries(info).map(([k, v]) => `<button type="button" class="filter-chip ${st.combSel === k ? "active wtf" : ""}" data-comb="${k}">${esc(v.label)}</button>`).join("")}
            </div>
            <div class="comb-tree mode-${st.combSel}">
              <div class="comb-node is-parent">
                <div class="comb-tag">&lt;article&gt;</div>
                <p class="comb-p direct">Direct child &lt;p&gt; #1</p>
                <div class="comb-sub"><div class="comb-tag">&lt;div&gt;</div><p class="comb-p nested">Nested &lt;p&gt; inside &lt;div&gt;</p></div>
                <p class="comb-p direct">Direct child &lt;p&gt; #2</p>
              </div>
              <p class="comb-p sib1">Adjacent sibling &lt;p&gt; (right after article)</p>
              <p class="comb-p sib2">Second sibling &lt;p&gt; (further after article)</p>
            </div>
            <div class="css-note-strip"><strong>${esc(cur.sel)}</strong> — ${inlineMd(cur.desc)}</div>
            <div class="cs-code-box" style="margin-top:12px;">
              <div class="cs-code-head"><span class="cs-code-filename">combinators.html (original file)</span><button type="button" class="cs-mini-btn" id="copy-comb">Copy Code</button></div>
              <pre class="cs-pre"><code>${h.highlight(data.combinatorsCode, "html")}</code></pre>
            </div>
          </div>
        </article>
      </div>`;

    $$("[data-comb]", body).forEach((b) => b.addEventListener("click", () => { st.combSel = b.dataset.comb; renderCombinators(body, data, h); }));
    $("#copy-comb", body)?.addEventListener("click", (e) => h.copyCode(data.combinatorsCode, e.currentTarget));
  }

  /* -------------------- 6. Practice Bank (38 Interactive MCQs + 60 Q&As) -------------------- */
  function renderPractice(body, data, q) {
    const mcqs = data.mcqs;
    const qaList = data.practiceQuestions;
    const answered = Object.keys(st.mcqAnswers).length;
    const correct = Object.entries(st.mcqAnswers).filter(([i, a]) => mcqs[Number(i)]?.answer === a).length;

    const topics = ["All", ...Array.from(new Set((st.pracMode === "mcqs" ? mcqs : qaList).map((x) => x.topic).filter(Boolean)))];

    body.innerHTML = `
      <div class="ws-controls" style="margin-bottom:14px;">
        <div class="ws-tab-strip">
          <button type="button" class="ws-tab ${st.pracMode === "mcqs" ? "active wtf" : ""}" data-pm="mcqs">MCQs (${mcqs.length})</button>
          <button type="button" class="ws-tab ${st.pracMode === "qa" ? "active wtf" : ""}" data-pm="qa">Practice Q&amp;A (${qaList.length})</button>
        </div>
        ${st.pracMode === "mcqs" ? `
          <div style="display:flex;align-items:center;gap:10px;">
            <span class="stat-chip">Score: <strong>${correct} / ${answered}</strong></span>
            ${answered ? `<button type="button" class="cs-mini-btn" id="reset-css-mcq">Reset</button>` : ""}
          </div>` : ""}
      </div>
      <div class="chip-row">
        ${topics.map((tp) => `<button type="button" class="filter-chip ${st.practiceTopic === tp ? "active wtf" : ""}" data-pt="${esc(tp)}">${esc(tp)}</button>`).join("")}
      </div>
      <div id="css-prac-list" class="item-stack"></div>`;

    $$("[data-pm]", body).forEach((b) => b.addEventListener("click", () => { st.pracMode = b.dataset.pm; st.practiceTopic = "All"; renderPractice(body, data, q); }));
    $$("[data-pt]", body).forEach((b) => b.addEventListener("click", () => { st.practiceTopic = b.dataset.pt; renderPractice(body, data, q); }));
    $("#reset-css-mcq", body)?.addEventListener("click", () => { st.mcqAnswers = {}; renderPractice(body, data, q); });

    const listEl = $("#css-prac-list", body);
    if (st.pracMode === "mcqs") {
      const items = mcqs
        .map((m, i) => ({ ...m, idx: i }))
        .filter((m) => (st.practiceTopic === "All" || m.topic === st.practiceTopic) && (!q || `${m.q} ${m.topic} ${m.exp}`.toLowerCase().includes(q)));
      if (!items.length) { listEl.innerHTML = `<div class="empty-msg">No MCQs match this filter.</div>`; return; }

      listEl.innerHTML = items.map((m) => {
        const picked = st.mcqAnswers[m.idx];
        const done = picked !== undefined;
        return `
          <article class="topic-card mcq-card">
            <div class="topic-card-body" style="padding:16px 20px;">
              <div class="topic-card-meta">
                <span class="num-pill wtf">Q${m.idx + 1}</span>
                <span class="comp-tag">${esc(m.topic)}</span>
              </div>
              <p class="mcq-q">${inlineMd(m.q)}</p>
              <div class="mcq-opts">
                ${m.options.map((opt, oi) => {
                  let cls = "";
                  if (done) {
                    if (oi === m.answer) cls = "is-correct";
                    else if (oi === picked) cls = "is-wrong";
                  }
                  return `<button type="button" class="mcq-opt ${cls}" data-mq="${m.idx}" data-mo="${oi}" ${done ? "disabled" : ""}>${esc(opt)}</button>`;
                }).join("")}
              </div>
              ${done ? `<div class="css-note-strip" style="margin-top:10px;">${picked === m.answer ? "<strong>✓ Correct!</strong> " : "<strong>✕ Not quite.</strong> "}${inlineMd(m.exp)}</div>` : ""}
            </div>
          </article>`;
      }).join("");

      $$("[data-mq]", listEl).forEach((btn) => {
        btn.addEventListener("click", () => {
          st.mcqAnswers[Number(btn.dataset.mq)] = Number(btn.dataset.mo);
          renderPractice(body, data, q);
        });
      });
    } else {
      const items = qaList.filter((item) => (st.practiceTopic === "All" || item.topic === st.practiceTopic) && (!q || `${item.q} ${item.a} ${item.exp} ${item.topic}`.toLowerCase().includes(q)));
      if (!items.length) { listEl.innerHTML = `<div class="empty-msg">No practice questions match this filter.</div>`; return; }

      listEl.innerHTML = items.map((item, i) => `
        <details class="topic-card js-module-card">
          <summary>
            <span class="js-sum-left">
              <span class="num-pill wtf">P${i + 1}</span>
              <span class="js-sum-title" style="font-size:14px;">${inlineMd(item.q)}</span>
            </span>
            <span style="display:flex;align-items:center;gap:10px;">
              <span class="js-sum-cat">${esc(item.topic)}</span>
              <span class="js-chev" aria-hidden="true">▸</span>
            </span>
          </summary>
          <div class="topic-card-body" style="padding-top:12px;">
            <div class="css-note-strip"><strong>Answer:</strong> ${inlineMd(item.a)}</div>
            ${item.exp ? `<p class="topic-card-desc" style="margin-top:8px;">${inlineMd(item.exp)}</p>` : ""}
          </div>
        </details>`).join("");
    }
  }

  window.CharuStackCssView = {
    render(area, query, helpers) {
      const data = window.WTF_CSS_DATA;
      if (!data) return;
      const q = String(query || "").trim().toLowerCase();

      area.innerHTML = `
        <div class="mode-bar">
          <span class="mode-label">CSS COMPLETE STUDY HUB — ALL 6 FILES IMPORTED</span>
          <span class="mode-note">No external tabs · Learn &amp; test directly here</span>
        </div>
        ${renderSubTabs(data)}
        <div id="css-native-body"></div>`;

      $$("[data-css-sub]", area).forEach((btn) => {
        btn.addEventListener("click", () => {
          st.sub = btn.dataset.cssSub;
          window.CharuStackCssView.render(area, query, helpers);
        });
      });

      const body = $("#css-native-body", area);
      if (st.sub === "display") renderDisplayLab(body, data, helpers);
      else if (st.sub === "box") renderBoxSizing(body, helpers);
      else if (st.sub === "bg") renderBackgrounds(body, data, q, helpers);
      else if (st.sub === "combinators") renderCombinators(body, data, helpers);
      else if (st.sub === "practice") renderPractice(body, data, q);
      else renderGuide(body, data, q, helpers);
    }
  };
})();

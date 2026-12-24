/* =====================================================================
   CharuStack — WTF HTML Reference & Live-Preview Snippets
   Built strictly from Sem-1/WTF/html/html_tutorial.pdf (Ch. 1–27)
   ===================================================================== */
window.WTF_HTML_TOPICS = [
  {
    id: "html-overview",
    chapter: "Ch 01",
    title: "Basic HTML5 Document Structure",
    tags: ["DOCTYPE", "html", "head", "body"],
    summary: "Every HTML5 page declares `<!DOCTYPE html>` and nests `<head>` (metadata/title) and `<body>` (visible content) inside `<html>`.",
    code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Basic HTML Document</title>
</head>
<body style="font-family:sans-serif;padding:14px;background:#0e0e12;color:#f4f4f6;">
  <h1 style="margin:0 0 8px;color:#ff7a45;">This is a heading</h1>
  <p style="margin:0;color:#c8c8d2;">Document content goes here...</p>
</body>
</html>`,
    preview: true
  },
  {
    id: "html-basic-tags",
    chapter: "Ch 02",
    title: "Headings, Paragraphs, Line Breaks & <pre>",
    tags: ["h1-h6", "p", "br", "hr", "pre"],
    summary: "Six levels of headings (`<h1>`–`<h6>`), paragraphs (`<p>`), empty void tags (`<br />`, `<hr />`), and preformatted text (`<pre>`).",
    code: `<div style="font-family:sans-serif;padding:14px;background:#0e0e12;color:#f4f4f6;">
  <h1 style="margin:0;">Heading 1</h1>
  <h3 style="margin:6px 0;color:#ff7a45;">Heading 3</h3>
  <h6 style="margin:4px 0 10px;color:#9a9aa6;">Heading 6</h6>
  <p>Hello<br />You delivered your assignment on time.<br />Thanks!</p>
  <hr style="border-color:#2a2a35;" />
  <pre style="background:#15151b;padding:8px;border-radius:6px;">function greet() {
  return "12&nbsp;Angry&nbsp;Men";
}</pre>
</div>`,
    preview: true
  },
  {
    id: "html-attributes",
    chapter: "Ch 03–04",
    title: "Elements, Nesting & Core Attributes",
    tags: ["id", "class", "title", "style", "dir"],
    summary: "Attributes live inside the opening tag as `name=\"value\"`. Core attributes are `id`, `class`, `title` (tooltip), and `style`. Also supports `lang` and `dir=\"rtl\"`.",
    code: `<div style="font-family:sans-serif;padding:14px;background:#0e0e12;color:#f4f4f6;">
  <h3 title="Hello HTML!" style="margin:0 0 8px;color:#ff7a45;">
    Hover me for a tooltip (title attribute)
  </h3>
  <p id="html-note" style="margin:4px 0;">This is an <i>italic</i> nested element.</p>
  <p id="css-note" style="margin:4px 0;">This is an <u>underlined</u> paragraph.</p>
  <p dir="rtl" style="margin:10px 0 0;color:#2dd4bf;">Right-to-left text (dir="rtl")</p>
</div>`,
    preview: true
  },
  {
    id: "html-formatting",
    chapter: "Ch 05–06",
    title: "Text Formatting & Phrase Tags",
    tags: ["b", "strong", "em", "mark", "sup", "sub", "code"],
    summary: "Visual and semantic formatting tags including `<b>`, `<strong>`, `<em>`, `<mark>`, `<del>`/`<ins>`, `<sup>`/`<sub>`, `<abbr>`, `<kbd>`, and `<code>`.",
    code: `<div style="font-family:sans-serif;padding:14px;background:#0e0e12;color:#f4f4f6;line-height:1.8;">
  <p style="margin:0;">
    <strong>Strong</strong>, <em>emphasized</em>, <u>underlined</u>,
    <mark style="background:#ff7a45;color:#050507;padding:1px 4px;border-radius:3px;">marked</mark>,
    <del>old</del> <ins>new</ins>
  </p>
  <p style="margin:4px 0;">Math: x<sup>2</sup> + y<sup>2</sup> · Chemistry: H<sub>2</sub>O</p>
  <p style="margin:4px 0;">
    <abbr title="HyperText Markup Language">HTML</abbr> shortcut:
    <kbd style="border:1px solid #444;padding:1px 5px;border-radius:4px;">Ctrl + S</kbd> ·
    <code>printf("Hi");</code>
  </p>
</div>`,
    preview: true
  },
  {
    id: "html-tables",
    chapter: "Ch 10",
    title: "Tables (thead, tbody, colspan & rowspan)",
    tags: ["table", "caption", "colspan", "rowspan", "thead"],
    summary: "Organize tabular data cleanly using `<caption>`, `<thead>`, `<tbody>`, `<tfoot>`, and merge cells across columns (`colspan`) or rows (`rowspan`).",
    code: `<div style="font-family:sans-serif;padding:14px;background:#0e0e12;color:#f4f4f6;">
  <table style="width:100%;border-collapse:collapse;font-size:13px;">
    <caption style="margin-bottom:8px;font-weight:700;color:#ff7a45;">Sem 1 Result Summary</caption>
    <thead>
      <tr style="background:#1c1c24;">
        <th style="border:1px solid #333;padding:7px;text-align:left;">Subject</th>
        <th style="border:1px solid #333;padding:7px;" colspan="2">Marks</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td style="border:1px solid #333;padding:7px;">WTF</td>
        <td style="border:1px solid #333;padding:7px;text-align:center;">46 / 50</td>
        <td style="border:1px solid #333;padding:7px;text-align:center;">O</td>
      </tr>
      <tr>
        <td style="border:1px solid #333;padding:7px;">CPF</td>
        <td style="border:1px solid #333;padding:7px;text-align:center;">44 / 50</td>
        <td style="border:1px solid #333;padding:7px;text-align:center;">A+</td>
      </tr>
    </tbody>
  </table>
</div>`,
    preview: true
  },
  {
    id: "html-lists",
    chapter: "Ch 11",
    title: "Unordered, Ordered & Definition Lists",
    tags: ["ul", "ol", "li", "dl", "dt", "dd"],
    summary: "Bullet lists (`<ul>`), numbered/typed lists (`<ol type=\"A\" start=\"1\">`), and term-definition lists (`<dl>`, `<dt>`, `<dd>`).",
    code: `<div style="font-family:sans-serif;padding:14px;background:#0e0e12;color:#f4f4f6;display:flex;gap:24px;flex-wrap:wrap;font-size:13px;">
  <div>
    <strong style="color:#ff7a45;">Unordered (&lt;ul&gt;)</strong>
    <ul><li>HTML</li><li>CSS</li><li>JavaScript</li></ul>
  </div>
  <div>
    <strong style="color:#ff7a45;">Ordered (&lt;ol type="I"&gt;)</strong>
    <ol type="I" start="1"><li>Plan</li><li>Code</li><li>Test</li></ol>
  </div>
  <div>
    <strong style="color:#ff7a45;">Definition (&lt;dl&gt;)</strong>
    <dl style="margin:6px 0 0;">
      <dt><b>DOM</b></dt>
      <dd style="margin-left:14px;color:#9a9aa6;">Document Object Model</dd>
    </dl>
  </div>
</div>`,
    preview: true
  },
  {
    id: "html-links-media",
    chapter: "Ch 09, 12–16",
    title: "Links, Email Links, Images & Iframes",
    tags: ["a", "target", "mailto", "img", "iframe"],
    summary: "Hyperlinks (`<a href target=\"_blank\">`), page section anchors (`#top`), email links (`mailto:`), accessible images (`alt`), and embedded frames (`<iframe>`).",
    code: `<div style="font-family:sans-serif;padding:14px;background:#0e0e12;color:#f4f4f6;font-size:13px;line-height:1.9;">
  <div>External: <a href="https://developer.mozilla.org" target="_blank" style="color:#38bdf8;">MDN Web Docs ↗</a></div>
  <div>Email: <a href="mailto:student@charusat.edu.in" style="color:#ff7a45;">Send Email (mailto:)</a></div>
  <div>Download: <a href="#file" download="notes.txt" style="color:#34d399;">Download Notes</a></div>
  <div>Image syntax: <code>&lt;img src="logo.png" alt="Logo" width="120"&gt;</code></div>
  <div>Iframe syntax: <code>&lt;iframe src="page.html" width="300" height="120"&gt;&lt;/iframe&gt;</code></div>
</div>`,
    preview: true
  },
  {
    id: "html-blocks-layouts",
    chapter: "Ch 17 & 27",
    title: "Blocks (<div> vs <span>) & Semantic Layouts",
    tags: ["div", "span", "header", "nav", "main", "footer"],
    summary: "Use block containers (`<div>`, `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`) for structure and inline containers (`<span>`) for small text runs.",
    code: `<div style="font-family:sans-serif;padding:10px;background:#0e0e12;color:#f4f4f6;font-size:12px;">
  <header style="background:#1c1c24;padding:8px 12px;border-radius:6px 6px 0 0;border:1px solid #333;">
    &lt;header&gt; — <span style="color:#ff7a45;">Site Banner</span>
  </header>
  <div style="display:flex;gap:8px;margin:8px 0;">
    <nav style="flex:1;background:#15151b;padding:12px;border:1px solid #333;border-radius:6px;">&lt;nav&gt;<br>Sidebar</nav>
    <main style="flex:2;background:#15151b;padding:12px;border:1px solid #333;border-radius:6px;">&lt;main&gt; — Primary Article</main>
  </div>
  <footer style="background:#1c1c24;padding:6px 12px;border-radius:0 0 6px 6px;border:1px solid #333;color:#9a9aa6;">
    &lt;footer&gt; — Copyright 2026
  </footer>
</div>`,
    preview: true
  },
  {
    id: "html-forms",
    chapter: "Ch 21",
    title: "HTML Forms & Input Controls",
    tags: ["form", "input", "select", "textarea", "radio", "checkbox"],
    summary: "Build registration and feedback forms using text, password, radio, checkbox, dropdown (`<select>`), multiline (`<textarea>`), file upload, and submit buttons.",
    code: `<form style="font-family:sans-serif;padding:14px;background:#0e0e12;color:#f4f4f6;font-size:13px;display:grid;gap:8px;" onsubmit="return false;">
  <label>Name: <input type="text" placeholder="Jalp Patel" style="margin-left:6px;padding:4px 8px;border-radius:5px;border:1px solid #444;background:#15151b;color:#fff;"></label>
  <label>Password: <input type="password" value="secret" style="margin-left:6px;padding:4px 8px;border-radius:5px;border:1px solid #444;background:#15151b;color:#fff;"></label>
  <div>Track:
    <label><input type="radio" name="t" checked> WTF</label>
    <label style="margin-left:8px;"><input type="radio" name="t"> CPF</label>
  </div>
  <label>Language:
    <select style="margin-left:6px;padding:4px 8px;border-radius:5px;border:1px solid #444;background:#15151b;color:#fff;">
      <option>HTML5</option><option>CSS3</option><option>JavaScript</option>
    </select>
  </label>
  <button type="submit" style="width:max-content;padding:6px 14px;border:0;border-radius:6px;background:#ff7a45;color:#050507;font-weight:700;cursor:pointer;">Submit</button>
</form>`,
    preview: true
  },
  {
    id: "html-meta-header",
    chapter: "Ch 07, 24–26",
    title: "Meta Tags, Stylesheets & External Scripts",
    tags: ["meta", "link", "style", "script", "noscript"],
    summary: "Configure character encoding, mobile viewport scaling, SEO descriptions, external CSS (`<link>`), external JS (`<script src>`), and `<noscript>` fallbacks inside `<head>`.",
    code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="CSPIT 1st Semester WTF Notes">
  <meta name="keywords" content="HTML, CSS, JavaScript">
  <meta name="author" content="26CE064">
  <title>Header & Meta Example</title>
  <link rel="stylesheet" href="styles.css">
  <script src="app.js" defer></script>
</head>
<body>
  <noscript>Please enable JavaScript to view interactive demos.</noscript>
</body>
</html>`,
    preview: false
  }
];

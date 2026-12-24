/* =====================================================================
   CharuStack — Zero-Dependency Multi-Language Syntax Highlighter
   Supports: HTML, CSS, JavaScript, C, C++
   Offline-safe · Escapes all HTML entities before wrapping tokens.
   ===================================================================== */
(function () {
  "use strict";

  function esc(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function tokenize(code, re, renderMatch) {
    let out = "";
    let last = 0;
    re.lastIndex = 0;
    let m;
    while ((m = re.exec(code)) !== null) {
      if (m.index > last) out += esc(code.slice(last, m.index));
      out += renderMatch(m);
      last = re.lastIndex;
      if (m[0].length === 0) re.lastIndex++;
    }
    if (last < code.length) out += esc(code.slice(last));
    return out;
  }

  const C_CPP_KEYWORDS = new Set([
    "auto", "break", "case", "char", "const", "continue", "default", "do", "double",
    "else", "enum", "extern", "float", "for", "goto", "if", "inline", "int", "long",
    "register", "restrict", "return", "short", "signed", "sizeof", "static", "struct",
    "switch", "typedef", "union", "unsigned", "void", "volatile", "while",
    // C++
    "bool", "catch", "class", "constexpr", "delete", "explicit", "false", "friend",
    "mutable", "namespace", "new", "noexcept", "nullptr", "operator", "private",
    "protected", "public", "template", "this", "throw", "true", "try", "typename",
    "using", "virtual", "override", "final", "NULL"
  ]);

  const C_CPP_TYPES = new Set([
    "FILE", "size_t", "string", "ifstream", "ofstream", "fstream", "iostream",
    "ostream", "istream", "ios", "vector", "cout", "cin", "endl", "std", "cerr"
  ]);

  const JS_KEYWORDS = new Set([
    "async", "await", "break", "case", "catch", "class", "const", "continue", "debugger",
    "default", "delete", "do", "else", "export", "extends", "false", "finally", "for",
    "from", "function", "if", "import", "in", "instanceof", "let", "new", "null", "of",
    "return", "static", "super", "switch", "this", "throw", "true", "try", "typeof",
    "undefined", "var", "void", "while", "with", "yield", "NaN", "Infinity"
  ]);

  const JS_BUILTINS = new Set([
    "console", "document", "window", "Math", "JSON", "Promise", "Array", "Object",
    "String", "Number", "Boolean", "Date", "Error", "TypeError", "ReferenceError",
    "SyntaxError", "Map", "Set", "RegExp", "parseInt", "parseFloat", "setTimeout",
    "setInterval", "clearTimeout", "clearInterval", "fetch"
  ]);

  function highlightCCpp(code) {
    const re = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|^\s*#\s*[a-zA-Z_]+[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b0[xX][0-9a-fA-F]+\b|\b\d+(?:\.\d+)?[fFuUlL]*\b|\b[a-zA-Z_]\w*\b)/gm;
    return tokenize(code, re, (m) => {
      const tok = m[0];
      if (tok.startsWith("//") || tok.startsWith("/*")) return `<span class="hl-cmt">${esc(tok)}</span>`;
      if (tok.trimStart().startsWith("#")) return `<span class="hl-prep">${esc(tok)}</span>`;
      if (tok.startsWith('"') || tok.startsWith("'")) return `<span class="hl-str">${esc(tok)}</span>`;
      if (/^\d/.test(tok)) return `<span class="hl-num">${esc(tok)}</span>`;
      if (C_CPP_KEYWORDS.has(tok)) return `<span class="hl-kw">${esc(tok)}</span>`;
      if (C_CPP_TYPES.has(tok)) return `<span class="hl-type">${esc(tok)}</span>`;
      return esc(tok);
    });
  }

  function highlightJS(code) {
    const re = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|`(?:\\.|[^`\\])*`|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b\d+(?:\.\d+)?\b|\b[a-zA-Z_$][\w$]*\b)/g;
    return tokenize(code, re, (m) => {
      const tok = m[0];
      if (tok.startsWith("//") || tok.startsWith("/*")) return `<span class="hl-cmt">${esc(tok)}</span>`;
      if (tok.startsWith('"') || tok.startsWith("'") || tok.startsWith("`")) return `<span class="hl-str">${esc(tok)}</span>`;
      if (/^\d/.test(tok)) return `<span class="hl-num">${esc(tok)}</span>`;
      if (JS_KEYWORDS.has(tok)) return `<span class="hl-kw">${esc(tok)}</span>`;
      if (JS_BUILTINS.has(tok)) return `<span class="hl-type">${esc(tok)}</span>`;
      return esc(tok);
    });
  }

  function highlightTagAttrs(inner) {
    const re = /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\b[a-zA-Z_:][-a-zA-Z0-9_.:]*(?=\s*=))/g;
    return tokenize(inner, re, (m) => {
      const tok = m[0];
      if (tok.startsWith('"') || tok.startsWith("'")) return `<span class="hl-str">${esc(tok)}</span>`;
      return `<span class="hl-attr">${esc(tok)}</span>`;
    });
  }

  function highlightCSS(code) {
    const re = /(\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|@[a-zA-Z-]+|#[0-9a-fA-F]{3,8}\b|\b\d+(?:\.\d+)?(?:px|rem|em|vh|vw|vmin|vmax|%|fr|s|ms|deg)?\b|([a-z-]+)(?=\s*:)|[.#]?[a-zA-Z_][\w-]*(?=\s*[{,:\s.>+~[#]))/g;
    return tokenize(code, re, (m) => {
      const tok = m[0];
      if (tok.startsWith("/*")) return `<span class="hl-cmt">${esc(tok)}</span>`;
      if (tok.startsWith('"') || tok.startsWith("'")) return `<span class="hl-str">${esc(tok)}</span>`;
      if (tok.startsWith("@")) return `<span class="hl-kw">${esc(tok)}</span>`;
      if (tok.startsWith("#") && /^#[0-9a-fA-F]{3,8}$/.test(tok)) return `<span class="hl-num">${esc(tok)}</span>`;
      if (/^\d/.test(tok)) return `<span class="hl-num">${esc(tok)}</span>`;
      if (m[2]) return `<span class="hl-attr">${esc(tok)}</span>`;
      return `<span class="hl-tag">${esc(tok)}</span>`;
    });
  }

  function highlightHTML(code) {
    const re = /(<!--[\s\S]*?-->|<!DOCTYPE[^>]*>|<style\b[^>]*>[\s\S]*?<\/style>|<script\b[^>]*>[\s\S]*?<\/script>|<\/?[a-zA-Z][a-zA-Z0-9-]*(?:\s[^>]*)?\/?>)/gi;
    return tokenize(code, re, (m) => {
      const tok = m[0];
      if (tok.startsWith("<!--")) return `<span class="hl-cmt">${esc(tok)}</span>`;
      if (/^<!DOCTYPE/i.test(tok)) return `<span class="hl-prep">${esc(tok)}</span>`;
      const styleM = tok.match(/^(<style\b[^>]*>)([\s\S]*?)(<\/style>)$/i);
      if (styleM) {
        return `${highlightHTML(styleM[1])}${highlightCSS(styleM[2])}${highlightHTML(styleM[3])}`;
      }
      const scriptM = tok.match(/^(<script\b[^>]*>)([\s\S]*?)(<\/script>)$/i);
      if (scriptM) {
        return `${highlightHTML(scriptM[1])}${highlightJS(scriptM[2])}${highlightHTML(scriptM[3])}`;
      }
      const tagM = tok.match(/^(<\/?)([a-zA-Z][a-zA-Z0-9-]*)([\s\S]*?)(\/?>)$/);
      if (tagM) {
        return `${esc(tagM[1])}<span class="hl-tag">${esc(tagM[2])}</span>${highlightTagAttrs(tagM[3])}${esc(tagM[4])}`;
      }
      return esc(tok);
    });
  }

  window.CSHighlight = {
    highlight(code, lang) {
      const l = String(lang || "").toLowerCase();
      if (l === "c" || l === "cpp" || l === "c++") return highlightCCpp(code);
      if (l === "js" || l === "javascript" || l === "mjs") return highlightJS(code);
      if (l === "css") return highlightCSS(code);
      if (l === "html" || l === "htm") return highlightHTML(code);
      return esc(code);
    }
  };
})();

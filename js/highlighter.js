/* =====================================================================
   CharuStack — Rich Zero-Dependency Multi-Language Syntax Highlighter
   Colors HTML, CSS, JavaScript, C, and C++ across WTF & CPF.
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

  /* Highlights escape sequences & printf format specifiers inside C/C++ strings */
  function highlightCCppString(str) {
    const re = /(\\[nrtvabf0\\'"?]|%%|%(?:\d+\$)?[-+ #0]*\d*(?:\.\d+)?(?:hh|h|ll|l|z|t|j|L)?[diuoxXfFeEgGaAcspn])/g;
    return `<span class="hl-str">${tokenize(str, re, (m) => `<span class="hl-esc">${esc(m[0])}</span>`)}</span>`;
  }

  /* Highlights ${...} interpolation & escapes inside JS template literals */
  function highlightJsTemplate(str) {
    const re = /(\\[nrt`\\'"$]|(\$\{[^}]*\}))/g;
    return `<span class="hl-str">${tokenize(str, re, (m) => {
      if (m[2]) return `<span class="hl-esc">${esc(m[0])}</span>`;
      return `<span class="hl-esc">${esc(m[0])}</span>`;
    })}</span>`;
  }

  const C_CPP_KEYWORDS = new Set([
    "auto", "break", "case", "char", "const", "continue", "default", "do", "double",
    "else", "enum", "extern", "float", "for", "goto", "if", "inline", "int", "long",
    "register", "restrict", "return", "short", "signed", "sizeof", "static", "struct",
    "switch", "typedef", "union", "unsigned", "void", "volatile", "while",
    // C++
    "bool", "catch", "class", "constexpr", "delete", "explicit", "friend",
    "mutable", "namespace", "new", "noexcept", "operator", "private",
    "protected", "public", "template", "this", "throw", "try", "typename",
    "using", "virtual", "override", "final"
  ]);

  const C_CPP_BOOL = new Set(["true", "false", "NULL", "nullptr", "EOF"]);

  const C_CPP_TYPES = new Set([
    "FILE", "size_t", "string", "ifstream", "ofstream", "fstream", "iostream",
    "ostream", "istream", "ios", "vector", "cout", "cin", "endl", "std", "cerr",
    "SEEK_SET", "SEEK_CUR", "SEEK_END", "in", "out", "binary", "trunc", "app",
    "showpoint", "fixed", "npos"
  ]);

  const JS_KEYWORDS = new Set([
    "async", "await", "break", "case", "catch", "class", "const", "continue", "debugger",
    "default", "delete", "do", "else", "export", "extends", "finally", "for",
    "from", "function", "if", "import", "in", "instanceof", "let", "new", "of",
    "return", "static", "super", "switch", "this", "throw", "try", "typeof",
    "var", "void", "while", "with", "yield"
  ]);

  const JS_BOOL = new Set(["true", "false", "null", "undefined", "NaN", "Infinity"]);

  const JS_BUILTINS = new Set([
    "console", "document", "window", "Math", "JSON", "Promise", "Array", "Object",
    "String", "Number", "Boolean", "Date", "Error", "TypeError", "ReferenceError",
    "SyntaxError", "Map", "Set", "RegExp", "parseInt", "parseFloat", "setTimeout",
    "setInterval", "clearTimeout", "clearInterval", "fetch", "localStorage", "sessionStorage"
  ]);

  function highlightCCpp(code) {
    const re = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|^([ \t]*#\s*[a-zA-Z_]+)([^\n]*)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b0[xX][0-9a-fA-F]+\b|\b\d+(?:\.\d+)?[fFuUlL]*\b|\b([a-zA-Z_]\w*)(?=\s*\()|\b[a-zA-Z_]\w*\b|<<|>>|->|::|==|!=|<=|>=|&&|\|\||\+\+|--|[+\-*/%&|=!<>?:~^]+|[{}()[\];,.])/gm;
    return tokenize(code, re, (m) => {
      const tok = m[0];
      if (tok.startsWith("//") || tok.startsWith("/*")) {
        return `<span class="hl-cmt">${esc(tok)}</span>`;
      }
      if (m[2]) {
        const rest = m[3] || "";
        const restHl = tokenize(rest, /(\/\/[^\n]*|<[^>\n]+>|"[^"\n]+"|\b\d+(?:\.\d+)?\b)/g, (hm) => {
          const ht = hm[0];
          if (ht.startsWith("//")) return `<span class="hl-cmt">${esc(ht)}</span>`;
          if (/^\d/.test(ht)) return `<span class="hl-num">${esc(ht)}</span>`;
          return `<span class="hl-hdr">${esc(ht)}</span>`;
        });
        return `<span class="hl-prep">${esc(m[2])}</span>${restHl}`;
      }
      if (tok.startsWith('"') || tok.startsWith("'")) {
        return highlightCCppString(tok);
      }
      if (/^\d/.test(tok)) return `<span class="hl-num">${esc(tok)}</span>`;
      if (C_CPP_BOOL.has(tok)) return `<span class="hl-bool">${esc(tok)}</span>`;
      if (C_CPP_KEYWORDS.has(tok)) return `<span class="hl-kw">${esc(tok)}</span>`;
      if (C_CPP_TYPES.has(tok)) return `<span class="hl-type">${esc(tok)}</span>`;
      if (m[4]) return `<span class="hl-fn">${esc(tok)}</span>`;
      if (/^[{}()[\];,.]+$/.test(tok)) return `<span class="hl-punc">${esc(tok)}</span>`;
      if (/^[+\-*/%&|=!<>?:~^]+$/.test(tok)) return `<span class="hl-op">${esc(tok)}</span>`;
      return esc(tok);
    });
  }

  function highlightJS(code) {
    const re = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|`(?:\\.|[^`\\])*`|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b0[xX][0-9a-fA-F]+\b|\b\d+(?:\.\d+)?\b|\b([a-zA-Z_$][\w$]*)(?=\s*\()|\b[a-zA-Z_$][\w$]*\b|===|!==|=>|\?\?|\?\.|\.\.\.|==|!=|<=|>=|&&|\|\||\+\+|--|[+\-*/%&|=!<>?:]+|[{}()[\];,.])/g;
    return tokenize(code, re, (m) => {
      const tok = m[0];
      if (tok.startsWith("//") || tok.startsWith("/*")) {
        return `<span class="hl-cmt">${esc(tok)}</span>`;
      }
      if (tok.startsWith("`")) return highlightJsTemplate(tok);
      if (tok.startsWith('"') || tok.startsWith("'")) {
        return `<span class="hl-str">${esc(tok)}</span>`;
      }
      if (/^\d/.test(tok)) return `<span class="hl-num">${esc(tok)}</span>`;
      if (JS_BOOL.has(tok)) return `<span class="hl-bool">${esc(tok)}</span>`;
      if (JS_KEYWORDS.has(tok)) return `<span class="hl-kw">${esc(tok)}</span>`;
      if (JS_BUILTINS.has(tok)) return `<span class="hl-type">${esc(tok)}</span>`;
      if (m[2]) return `<span class="hl-fn">${esc(tok)}</span>`;
      if (/^[{}()[\];,.]+$/.test(tok)) return `<span class="hl-punc">${esc(tok)}</span>`;
      if (/^[+\-*/%&|=!<>?:.]+$/.test(tok)) return `<span class="hl-op">${esc(tok)}</span>`;
      return esc(tok);
    });
  }

  /* Highlights CSS declaration value portion (after ':' up to ';') */
  function highlightCssValue(val) {
    const re = /(\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|!important\b|#[0-9a-fA-F]{3,8}\b|-?\d+(?:\.\d+)?(?:px|rem|em|vh|vw|vmin|vmax|%|fr|s|ms|deg|ch)?\b|([a-zA-Z-]+)(?=\s*\()|--[a-zA-Z0-9-]+|\b[a-zA-Z-]+\b|[(),/])/g;
    return tokenize(val, re, (m) => {
      const tok = m[0];
      if (tok.startsWith("/*")) return `<span class="hl-cmt">${esc(tok)}</span>`;
      if (tok.startsWith('"') || tok.startsWith("'")) return `<span class="hl-str">${esc(tok)}</span>`;
      if (tok === "!important") return `<span class="hl-kw">${esc(tok)}</span>`;
      if (tok.startsWith("#") && /^#[0-9a-fA-F]{3,8}$/.test(tok)) return `<span class="hl-num">${esc(tok)}</span>`;
      if (/^-?\d/.test(tok)) return `<span class="hl-num">${esc(tok)}</span>`;
      if (m[2]) return `<span class="hl-fn">${esc(tok)}</span>`;
      if (tok.startsWith("--")) return `<span class="hl-attr">${esc(tok)}</span>`;
      if (/^[(),/]$/.test(tok)) return `<span class="hl-punc">${esc(tok)}</span>`;
      return `<span class="hl-val">${esc(tok)}</span>`;
    });
  }

  /* Highlights CSS declarations inside `{ ... }` or inline style="..." */
  function highlightCssDecls(block) {
    const re = /(\/\*[\s\S]*?\*\/|([a-zA-Z-]+|--[a-zA-Z0-9-]+)(\s*:\s*)([^;{}]+)(;?))/g;
    return tokenize(block, re, (m) => {
      const tok = m[0];
      if (tok.startsWith("/*")) return `<span class="hl-cmt">${esc(tok)}</span>`;
      return `<span class="hl-attr">${esc(m[2])}</span><span class="hl-punc">${esc(m[3])}</span>${highlightCssValue(m[4])}<span class="hl-punc">${esc(m[5])}</span>`;
    });
  }

  function highlightCssSelector(sel) {
    const re = /(\/\*[\s\S]*?\*\/|@[a-zA-Z-]+|::?[a-zA-Z-]+(\([^)]*\))?|\.[a-zA-Z_-][\w-]*|#[a-zA-Z_-][\w-]*|\[[^\]]+\]|\*|[a-zA-Z][\w-]*|[>+~,])/g;
    return tokenize(sel, re, (m) => {
      const tok = m[0];
      if (tok.startsWith("/*")) return `<span class="hl-cmt">${esc(tok)}</span>`;
      if (tok.startsWith("@")) return `<span class="hl-prep">${esc(tok)}</span>`;
      if (tok.startsWith(":")) return `<span class="hl-fn">${esc(tok)}</span>`;
      if (tok.startsWith(".")) return `<span class="hl-type">${esc(tok)}</span>`;
      if (tok.startsWith("#")) return `<span class="hl-num">${esc(tok)}</span>`;
      if (tok.startsWith("[")) return `<span class="hl-attr">${esc(tok)}</span>`;
      if (/^[>+~,]$/.test(tok)) return `<span class="hl-op">${esc(tok)}</span>`;
      return `<span class="hl-tag">${esc(tok)}</span>`;
    });
  }

  function highlightCSS(code) {
    let out = "";
    let i = 0;
    const len = code.length;
    while (i < len) {
      // Comments at top level
      if (code[i] === "/" && code[i + 1] === "*") {
        const end = code.indexOf("*/", i + 2);
        const slice = end === -1 ? code.slice(i) : code.slice(i, end + 2);
        out += `<span class="hl-cmt">${esc(slice)}</span>`;
        i += slice.length;
        continue;
      }
      const openIdx = code.indexOf("{", i);
      if (openIdx === -1) {
        out += highlightCssSelector(code.slice(i));
        break;
      }
      // Find matching closing brace
      const selPart = code.slice(i, openIdx);
      out += highlightCssSelector(selPart) + `<span class="hl-punc">{</span>`;
      let depth = 1;
      let j = openIdx + 1;
      while (j < len && depth > 0) {
        if (code[j] === "{") depth++;
        else if (code[j] === "}") depth--;
        j++;
      }
      const inner = depth === 0 ? code.slice(openIdx + 1, j - 1) : code.slice(openIdx + 1);
      // Nested rules (@media, @keyframes) recurse
      if (inner.includes("{")) {
        out += highlightCSS(inner);
      } else {
        out += highlightCssDecls(inner);
      }
      if (depth === 0) out += `<span class="hl-punc">}</span>`;
      i = j;
    }
    return out;
  }

  function highlightTagAttrs(inner) {
    const re = /(\bstyle)(\s*=\s*)(")([^"]*)(")|(\b[a-zA-Z_:][-a-zA-Z0-9_.:]*)(\s*=\s*)("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(\b[a-zA-Z_:][-a-zA-Z0-9_.:]*\b)/gi;
    return tokenize(inner, re, (m) => {
      if (m[1]) {
        return `<span class="hl-attr">${esc(m[1])}</span><span class="hl-punc">${esc(m[2])}${esc(m[3])}</span>${highlightCssDecls(m[4])}<span class="hl-punc">${esc(m[5])}</span>`;
      }
      if (m[6]) {
        return `<span class="hl-attr">${esc(m[6])}</span><span class="hl-punc">${esc(m[7])}</span><span class="hl-str">${esc(m[8])}</span>`;
      }
      return `<span class="hl-attr">${esc(m[0])}</span>`;
    });
  }

  function highlightHTML(code) {
    const re = /(<!--[\s\S]*?-->|<!DOCTYPE[^>]*>|<style\b[^>]*>[\s\S]*?<\/style>|<script\b[^>]*>[\s\S]*?<\/script>|<\/?[a-zA-Z][a-zA-Z0-9-]*(?:\s[^>]*)?\/?>|&[a-zA-Z0-9#]+;)/gi;
    return tokenize(code, re, (m) => {
      const tok = m[0];
      if (tok.startsWith("<!--")) return `<span class="hl-cmt">${esc(tok)}</span>`;
      if (/^<!DOCTYPE/i.test(tok)) return `<span class="hl-prep">${esc(tok)}</span>`;
      if (tok.startsWith("&") && tok.endsWith(";")) return `<span class="hl-esc">${esc(tok)}</span>`;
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
        return `<span class="hl-punc">${esc(tagM[1])}</span><span class="hl-tag">${esc(tagM[2])}</span>${highlightTagAttrs(tagM[3])}<span class="hl-punc">${esc(tagM[4])}</span>`;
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

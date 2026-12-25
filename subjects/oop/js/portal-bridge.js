/* =====================================================================
   CharuStack ↔ OOP Portal Bridge
   Keeps OOP fully standalone AND syncs route/progress with CharuStack
   when embedded via iframe — works on http(s):// AND offline file://.
   ===================================================================== */
(function () {
  "use strict";

  var isEmbedded = false;
  try {
    isEmbedded = window.parent !== window || window.location.search.indexOf("embed=1") !== -1;
  } catch (e) {
    isEmbedded = true;
  }

  if (!isEmbedded) return;

  document.documentElement.classList.add("cs-embedded");

  function getRouteFromHash(rawHash) {
    var clean = String(rawHash || window.location.hash || "#theory").replace(/^#/, "");
    var head = (clean.split("/")[0] || "theory").toLowerCase();
    if (head === "practicals" || head === "practical") return "practicals";
    return "theory";
  }

  function postToPortal(payload) {
    try {
      window.parent.postMessage(
        Object.assign({ source: "charustack-oop" }, payload),
        "*"
      );
    } catch (_) {}
  }

  function reportRoute() {
    var hash = window.location.hash || "#home";
    postToPortal({
      type: "route",
      route: getRouteFromHash(hash),
      hash: hash
    });
  }

  function reportProgress() {
    try {
      if (!window.HubStore || !window.OOP_DATA) return;
      var store = window.HubStore;
      var units = window.OOP_DATA.theoryUnits || [];
      var pracs = window.OOP_DATA.practicals || [];
      var totalTopics = 0;
      var studiedTopics = 0;
      units.forEach(function (u) {
        (u.topics || []).forEach(function (t) {
          totalTopics++;
          if (store.isStudied(t.id)) studiedTopics++;
        });
      });
      var totalPracs = pracs.length;
      var donePracs = pracs.filter(function (p) { return store.isPracDone(p.id); }).length;
      postToPortal({
        type: "progress",
        totalTopics: totalTopics,
        studiedTopics: studiedTopics,
        totalPracs: totalPracs,
        donePracs: donePracs
      });
    } catch (_) {}
  }

  function navigateToHash(targetHash) {
    var hash = targetHash || "#home";
    if (hash.charAt(0) !== "#") hash = "#" + hash;
    if (window.location.hash === hash) {
      window.dispatchEvent(new PopStateEvent("popstate"));
    } else {
      window.location.hash = hash;
    }
    setTimeout(function () {
      reportRoute();
      reportProgress();
    }, 30);
  }

  function reportTheme() {
    postToPortal({
      type: "theme",
      theme: document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark"
    });
  }

  function applyPortalTheme(targetTheme) {
    var mode = targetTheme === "light" ? "light" : "dark";
    var cur = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
    if (cur !== mode) {
      var btn = document.getElementById("theme-toggle");
      if (btn) btn.click();
      else document.documentElement.setAttribute("data-theme", mode);
    }
  }

  window.addEventListener("message", function (event) {
    var data = event && event.data;
    if (!data || data.source !== "charustack-portal") return;
    if (data.type === "navigate") {
      navigateToHash(data.hash || "#theory");
    } else if (data.type === "theme") {
      applyPortalTheme(data.theme);
    } else if (data.type === "ping") {
      reportRoute();
      reportProgress();
      reportTheme();
    } else if (data.type === "open-search") {
      var sBtn = document.getElementById("open-search-btn");
      if (sBtn) sBtn.click();
    } else if (data.type === "open-cheatsheet") {
      var cBtn = document.getElementById("nav-cheatsheet-btn");
      if (cBtn) cBtn.click();
    } else if (data.type === "toggle-progress") {
      var pBtn = document.getElementById("progress-btn");
      if (pBtn) pBtn.click();
    } else if (data.type === "toggle-sidebar") {
      var mBtn = document.getElementById("sidebar-mobile-btn");
      if (mBtn) mBtn.click();
    }
  });

  // Sync OOP internal theme toggle clicks back to CharuStack
  document.addEventListener("click", function (e) {
    if (e.target && e.target.closest && e.target.closest("#theme-toggle")) {
      setTimeout(reportTheme, 40);
    }
  });

  // Notify portal whenever route changes inside OOP
  window.addEventListener("hashchange", reportRoute);
  window.addEventListener("popstate", reportRoute);

  // Patch pushState / replaceState so programmatic SPA navigation syncs immediately
  var origPush = history.pushState;
  var origReplace = history.replaceState;
  history.pushState = function () {
    var ret = origPush.apply(history, arguments);
    setTimeout(reportRoute, 0);
    return ret;
  };
  history.replaceState = function () {
    var ret = origReplace.apply(history, arguments);
    setTimeout(reportRoute, 0);
    return ret;
  };

  // Report live progress updates back to the CharuStack card badge
  document.addEventListener("click", function () {
    setTimeout(reportProgress, 60);
  });

  // Forward Ctrl/Cmd+Shift+K or Escape? Keep Ctrl+K for OOP's internal 49-topic/14-lab search.
  // Allow Ctrl+Shift+P or Alt+H? Better: Alt+Left goes back to CharuStack Home?
  // Only add safe, non-conflicting shortcut: Alt+H -> Portal Home.
  document.addEventListener("keydown", function (e) {
    if (e.altKey && e.key.toLowerCase() === "h") {
      e.preventDefault();
      postToPortal({ type: "portal-home" });
    }
  });

  document.addEventListener("DOMContentLoaded", function () {
    reportRoute();
    reportProgress();
  });
})();

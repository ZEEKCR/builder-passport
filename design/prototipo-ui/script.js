(function () {
  "use strict";

  var THEME_KEY = "zeek-theme";
  function themeNow() {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }
  function syncThemeToggles(theme) {
    var dark = theme === "dark";
    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", dark ? "true" : "false");
      btn.setAttribute("aria-label", dark ? "Cambiar a modo claro" : "Cambiar a modo oscuro");
    });
  }
  function applyTheme(theme, persist) {
    document.documentElement.setAttribute("data-theme", theme);
    if (persist) {
      try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
    }
    syncThemeToggles(theme);
  }
  applyTheme(themeNow(), false);
  document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyTheme(themeNow() === "dark" ? "light" : "dark", true);
    });
  });
  try {
    if (!localStorage.getItem(THEME_KEY) && window.matchMedia) {
      var mq = window.matchMedia("(prefers-color-scheme: dark)");
      if (mq.addEventListener) {
        mq.addEventListener("change", function (ev) {
          if (!localStorage.getItem(THEME_KEY)) applyTheme(ev.matches ? "dark" : "light", false);
        });
      }
    }
  } catch (e) {}

  var toggle = document.querySelector(".nav-toggle");
  var header = document.querySelector(".site-header");
  if (toggle && header) {
    toggle.addEventListener("click", function () {
      var open = header.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.textContent = open ? "Cerrar" : "Menú";
    });
  }

  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var value = btn.getAttribute("data-copy");
      if (!value || !navigator.clipboard) return;
      navigator.clipboard.writeText(value).then(function () {
        var prev = btn.textContent;
        btn.textContent = "Copiado";
        setTimeout(function () {
          btn.textContent = prev;
        }, 1600);
      });
    });
  });

  var closeAt = new Date("2026-12-12T05:59:59Z");
  function tick() {
    var nodes = document.querySelectorAll("[data-countdown]");
    if (!nodes.length) return;
    var now = new Date();
    var diff = closeAt - now;
    var ended = diff <= 0;
    if (ended) diff = 0;
    var s = Math.floor(diff / 1000);
    var days = Math.floor(s / 86400);
    var hours = Math.floor((s % 86400) / 3600);
    var mins = Math.floor((s % 3600) / 60);
    var secs = s % 60;
    nodes.forEach(function (root) {
      var set = function (name, val) {
        var el = root.querySelector('[data-unit="' + name + '"]');
        if (el) el.textContent = String(val);
      };
      set("d", days);
      set("h", hours);
      set("m", mins);
      set("s", secs);
      if (ended) {
        var label = root.getAttribute("data-ended-label");
        var status = root.querySelector("[data-countdown-status]");
        if (status && label) status.textContent = label;
      }
    });
  }
  tick();
  setInterval(tick, 1000);

  var filter = document.querySelector("#filtro-habilidad");
  var rows = document.querySelectorAll("[data-skills]");
  if (filter && rows.length) {
    var apply = function () {
      var q = (filter.value || "").trim().toLowerCase();
      var visible = 0;
      rows.forEach(function (row) {
        var hay = !q || (row.getAttribute("data-skills") || "").toLowerCase().indexOf(q) !== -1;
        row.hidden = !hay;
        if (hay) visible += 1;
      });
      var count = document.querySelector("[data-filter-count]");
      if (count) {
        count.textContent =
          visible === 1
            ? "1 persona"
            : visible + " personas";
      }
    };
    filter.addEventListener("input", apply);
    apply();
  }

  document.querySelectorAll("form[data-demo]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var next = form.getAttribute("data-next");
      if (next) window.location.href = next;
    });
  });
})();

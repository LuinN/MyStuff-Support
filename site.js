(function () {
  var STORAGE_KEY = "mystuff_site_lang";
  var root = document.documentElement;

  function detectDefaultLang() {
    var saved = null;
    try {
      saved = localStorage.getItem(STORAGE_KEY);
    } catch (_) {}
    if (saved === "en" || saved === "zh") return saved;
    var params = new URLSearchParams(window.location.search);
    var q = params.get("lang");
    if (q === "en" || q === "zh") return q;
    var browserLang = (navigator.language || "en").toLowerCase();
    return browserLang.indexOf("zh") === 0 ? "zh" : "en";
  }

  function applyLang(lang) {
    root.setAttribute("data-lang", lang);
    root.setAttribute("lang", lang === "zh" ? "zh-Hans" : "en");
    var btns = document.querySelectorAll("[data-lang-toggle]");
    btns.forEach(function (btn) {
      btn.textContent = lang === "zh" ? "English" : "简体中文";
      btn.setAttribute("aria-label", lang === "zh" ? "Switch to English" : "切换至简体中文");
    });
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {}
  }

  applyLang(detectDefaultLang());

  document.addEventListener("DOMContentLoaded", function () {
    applyLang(root.getAttribute("data-lang") || "en");
    document.querySelectorAll("[data-lang-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var current = root.getAttribute("data-lang") || "en";
        applyLang(current === "zh" ? "en" : "zh");
      });
    });
  });
})();

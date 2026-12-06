(function () {
  var STORAGE_KEY = "tinynook_site_lang";
  var root = document.documentElement;

  function detectDefaultLang() {
    var params = new URLSearchParams(window.location.search);
    var q = params.get("lang");
    if (q === "en" || q === "zh") return q;

    var saved = null;
    try {
      saved = localStorage.getItem(STORAGE_KEY) || localStorage.getItem("mystuff_site_lang");
    } catch (_) {}
    if (saved === "en" || saved === "zh") return saved;

    var browserLang = (navigator.language || "en").toLowerCase();
    return browserLang.indexOf("zh") === 0 ? "zh" : "en";
  }

  function syncDemoVideo(lang) {
    var video = document.querySelector("[data-demo-video]");
    if (!video) return;
    var nextSrc = lang === "zh" ? video.getAttribute("data-src-zh") : video.getAttribute("data-src-en");
    var nextPoster = lang === "zh" ? video.getAttribute("data-poster-zh") : video.getAttribute("data-poster-en");
    if (nextPoster && video.getAttribute("poster") !== nextPoster) {
      video.setAttribute("poster", nextPoster);
    }
    if (nextSrc && video.getAttribute("src") !== nextSrc) {
      video.setAttribute("src", nextSrc);
      video.load();
      var playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(function () {});
      }
    }
    updateDemoToggleLabel(video, lang);
  }

  function updateDemoToggleLabel(video, lang) {
    var btn = document.querySelector("[data-demo-toggle]");
    if (!btn || !video) return;
    if (video.paused) {
      btn.textContent = lang === "zh" ? "播放" : "Play";
    } else {
      btn.textContent = lang === "zh" ? "暂停" : "Pause";
    }
  }

  function applyLang(lang) {
    root.setAttribute("data-lang", lang);
    root.setAttribute("lang", lang === "zh" ? "zh-Hans" : "en");
    document.querySelectorAll("[data-lang-toggle]").forEach(function (btn) {
      btn.textContent = lang === "zh" ? "English" : "简体中文";
      btn.setAttribute("aria-label", lang === "zh" ? "Switch to English" : "切换至简体中文");
    });
    syncDemoVideo(lang);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {}
  }

  applyLang(detectDefaultLang());

  document.addEventListener("DOMContentLoaded", function () {
    var currentLang = root.getAttribute("data-lang") || "en";
    applyLang(currentLang);

    document.querySelectorAll("[data-lang-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var current = root.getAttribute("data-lang") || "en";
        applyLang(current === "zh" ? "en" : "zh");
      });
    });

    var video = document.querySelector("[data-demo-video]");
    var toggle = document.querySelector("[data-demo-toggle]");
    if (video) {
      function togglePlay() {
        var lang = root.getAttribute("data-lang") || "en";
        if (video.paused) {
          video.play().catch(function () {});
        } else {
          video.pause();
        }
        updateDemoToggleLabel(video, lang);
      }
      video.addEventListener("click", togglePlay);
      video.addEventListener("play", function () {
        updateDemoToggleLabel(video, root.getAttribute("data-lang") || "en");
      });
      video.addEventListener("pause", function () {
        updateDemoToggleLabel(video, root.getAttribute("data-lang") || "en");
      });
      if (toggle) {
        toggle.addEventListener("click", togglePlay);
      }
    }
  });
})();

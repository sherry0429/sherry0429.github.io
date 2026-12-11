(function () {
  "use strict";

  var root = document.documentElement;
  var themeToggle = document.querySelector("[data-theme-toggle]");
  var languageToggle = document.querySelector("[data-lang-toggle]");
  var themeMeta = document.querySelector('meta[name="theme-color"]');
  var navToggle = document.querySelector("[data-nav-toggle]");
  var mobileNav = document.querySelector("[data-mobile-nav]");

  var labels = {
    zh: {
      langToggleAria: "Switch to English",
      themeDark: "切换到深色主题",
      themeLight: "切换到浅色主题",
      menuOpen: "打开菜单",
      menuClose: "关闭菜单",
      copy: "复制",
      copied: "已复制",
      copyAria: "复制代码到剪贴板",
      copyFail: "按 ⌘C"
    },
    en: {
      langToggleAria: "切换到中文",
      themeDark: "Switch to dark theme",
      themeLight: "Switch to light theme",
      menuOpen: "Open menu",
      menuClose: "Close menu",
      copy: "Copy",
      copied: "Copied",
      copyAria: "Copy code to clipboard",
      copyFail: "Press ⌘C"
    }
  };

  function currentLanguage() {
    return root.getAttribute("data-lang") === "en" ? "en" : "zh";
  }

  function currentTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function updateLanguageToggle() {
    if (!languageToggle) return;
    var language = currentLanguage();
    languageToggle.textContent = language === "zh" ? "EN" : "中文";
    languageToggle.setAttribute("aria-label", labels[language].langToggleAria);
  }

  function updateThemeButton() {
    if (!themeToggle) return;
    var isDark = currentTheme() === "dark";
    var languageLabels = labels[currentLanguage()];
    themeToggle.setAttribute("aria-label", isDark ? languageLabels.themeLight : languageLabels.themeDark);
    themeToggle.setAttribute("aria-pressed", String(isDark));
  }

  function updateNavToggleLabel() {
    if (!navToggle) return;
    var languageLabels = labels[currentLanguage()];
    var expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-label", expanded ? languageLabels.menuClose : languageLabels.menuOpen);
  }

  function updateCopyButtons() {
    var languageLabels = labels[currentLanguage()];
    document.querySelectorAll(".code-copy").forEach(function (button) {
      button.textContent = languageLabels.copy;
      button.setAttribute("aria-label", languageLabels.copyAria);
      button.setAttribute("data-copy-state", "idle");
    });
  }

  function applyLanguage(language, persist) {
    var normalized = language === "en" ? "en" : "zh";
    root.setAttribute("data-lang", normalized);
    root.setAttribute("lang", normalized === "zh" ? "zh-CN" : "en");

    if (persist) {
      try {
        localStorage.setItem("site-language", normalized);
      } catch (error) {
        /* Storage can be unavailable in private browsing. */
      }
    }

    updateLanguageToggle();
    updateThemeButton();
    updateNavToggleLabel();
    updateCopyButtons();
  }

  function fetchJson(url, timeout) {
    if (!window.fetch) return Promise.reject(new Error("fetch unavailable"));

    var controller = null;
    var timer = null;
    var options = {
      cache: "no-store",
      headers: { Accept: "application/json" }
    };

    if (window.AbortController) {
      controller = new AbortController();
      options.signal = controller.signal;
      timer = window.setTimeout(function () {
        controller.abort();
      }, timeout);
    }

    return fetch(url, options)
      .then(function (response) {
        if (!response.ok) throw new Error("HTTP " + response.status);
        return response.json();
      })
      .then(function (data) {
        if (timer) window.clearTimeout(timer);
        return data;
      })
      .catch(function (error) {
        if (timer) window.clearTimeout(timer);
        throw error;
      });
  }

  function detectCountry() {
    if (location.hostname === "localhost" || location.hostname === "127.0.0.1" || location.hostname === "") {
      return Promise.resolve(null);
    }

    return fetchJson("https://api.country.is/", 2500)
      .then(function (data) {
        return data && data.country;
      })
      .catch(function () {
        return fetchJson("https://ipapi.co/json/", 2500)
          .then(function (data) {
            return data && data.country_code;
          })
          .catch(function () {
            return null;
          });
      });
  }

  applyLanguage(currentLanguage(), false);

  if (languageToggle) {
    languageToggle.addEventListener("click", function () {
      applyLanguage(currentLanguage() === "zh" ? "en" : "zh", true);
    });
  }

  var storedLanguage = null;
  try {
    storedLanguage = localStorage.getItem("site-language");
  } catch (error) {
    /* Ignore storage errors. */
  }

  var cachedIpLanguage = null;
  try {
    cachedIpLanguage = sessionStorage.getItem("site-language-ip");
  } catch (error) {
    /* Ignore storage errors. */
  }

  if (!storedLanguage) {
    if (cachedIpLanguage) {
      applyLanguage(cachedIpLanguage, false);
    } else {
      detectCountry().then(function (country) {
        var storedNow = null;
        try {
          storedNow = localStorage.getItem("site-language");
        } catch (error) {
          /* Ignore storage errors. */
        }

        if (storedNow || !country) return;

        var code = String(country).toUpperCase();
        var targetLanguage = ["CN", "HK", "MO", "TW"].indexOf(code) >= 0 ? "zh" : "en";
        if (targetLanguage !== currentLanguage()) {
          applyLanguage(targetLanguage, false);
        }

        try {
          sessionStorage.setItem("site-language-ip", targetLanguage);
        } catch (error) {
          /* Ignore storage errors. */
        }
      });
    }
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var nextTheme = currentTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", nextTheme);
      try {
        localStorage.setItem("theme", nextTheme);
      } catch (error) {
        /* Ignore storage errors. */
      }
      if (themeMeta) {
        themeMeta.setAttribute("content", nextTheme === "dark" ? "#12100d" : "#f5f0e6");
      }
      updateThemeButton();
    });
  }

  function closeMobileNav() {
    if (!navToggle || !mobileNav) return;
    mobileNav.hidden = true;
    navToggle.setAttribute("aria-expanded", "false");
    updateNavToggleLabel();
  }

  function openMobileNav() {
    if (!navToggle || !mobileNav) return;
    mobileNav.hidden = false;
    navToggle.setAttribute("aria-expanded", "true");
    updateNavToggleLabel();
    var firstLink = mobileNav.querySelector("a");
    if (firstLink) firstLink.focus();
  }

  if (navToggle && mobileNav) {
    navToggle.addEventListener("click", function () {
      if (mobileNav.hidden) {
        openMobileNav();
      } else {
        closeMobileNav();
      }
    });

    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMobileNav);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMobileNav();
    });
  }

  var progressBar = document.querySelector("[data-reading-progress] span");
  if (progressBar && document.body.classList.contains("layout-post")) {
    var updateProgress = function () {
      var scrollTop = window.scrollY || window.pageYOffset;
      var height = document.documentElement.scrollHeight - window.innerHeight;
      var percent = height > 0 ? Math.min(100, (scrollTop / height) * 100) : 0;
      progressBar.style.width = percent + "%";
    };

    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    updateProgress();
  }

  document.querySelectorAll(".highlight").forEach(function (block) {
    var pre = block.querySelector("pre");
    if (!pre) return;

    var button = document.createElement("button");
    button.type = "button";
    button.className = "code-copy";
    button.textContent = labels[currentLanguage()].copy;
    button.setAttribute("aria-label", labels[currentLanguage()].copyAria);
    button.setAttribute("data-copy-state", "idle");

    button.addEventListener("click", function () {
      var code = pre.innerText;
      var languageLabels = labels[currentLanguage()];

      function markCopied() {
        button.textContent = languageLabels.copied;
        button.setAttribute("data-copy-state", "copied");
        window.setTimeout(function () {
          button.textContent = labels[currentLanguage()].copy;
          button.setAttribute("data-copy-state", "idle");
        }, 1600);
      }

      function fallbackCopy(text) {
        var textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        try {
          document.execCommand("copy");
          markCopied();
        } catch (error) {
          button.textContent = languageLabels.copyFail;
        }
        document.body.removeChild(textarea);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).then(markCopied).catch(function () {
          fallbackCopy(code);
        });
      } else {
        fallbackCopy(code);
      }
    });

    block.appendChild(button);
  });

  var revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealItems.length) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });

    revealItems.forEach(function (item) {
      observer.observe(item);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add("is-visible");
    });
  }

  var archiveTabs = document.querySelectorAll("[data-archive-tab]");
  var archivePanels = document.querySelectorAll("[data-archive-panel]");

  function activateArchive(name) {
    archiveTabs.forEach(function (tab) {
      var active = tab.getAttribute("data-archive-tab") === name;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    archivePanels.forEach(function (panel) {
      var active = panel.getAttribute("data-archive-panel") === name;
      panel.hidden = !active;
      panel.classList.toggle("is-active", active);
    });
  }

  if (archiveTabs.length && archivePanels.length) {
    archiveTabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        activateArchive(tab.getAttribute("data-archive-tab"));
      });
    });

    if (window.location.hash.indexOf("#tag-") === 0) {
      activateArchive("tag");
      var target = document.getElementById(window.location.hash.slice(1));
      if (target) {
        window.requestAnimationFrame(function () {
          target.scrollIntoView({ block: "start" });
        });
      }
    }
  }
})();

(function () {
  "use strict";

  var root = document.documentElement;
  var themeToggle = document.querySelector("[data-theme-toggle]");
  var themeMeta = document.querySelector('meta[name="theme-color"]');

  function currentTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function updateThemeButton() {
    if (!themeToggle) return;
    var isDark = currentTheme() === "dark";
    themeToggle.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
    themeToggle.setAttribute("aria-pressed", String(isDark));
  }

  function setTheme(theme) {
    root.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("theme", theme);
    } catch (error) {
      /* Storage can be unavailable in private browsing. */
    }
    if (themeMeta) {
      themeMeta.setAttribute("content", theme === "dark" ? "#12100d" : "#f5f0e6");
    }
    updateThemeButton();
  }

  updateThemeButton();

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      setTheme(currentTheme() === "dark" ? "light" : "dark");
    });
  }

  /* Mobile navigation */
  var navToggle = document.querySelector("[data-nav-toggle]");
  var mobileNav = document.querySelector("[data-mobile-nav]");

  function closeMobileNav() {
    if (!navToggle || !mobileNav) return;
    mobileNav.hidden = true;
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
  }

  function openMobileNav() {
    if (!navToggle || !mobileNav) return;
    mobileNav.hidden = false;
    navToggle.setAttribute("aria-expanded", "true");
    navToggle.setAttribute("aria-label", "Close menu");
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

  /* Reading progress */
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

  /* Copy code buttons */
  document.querySelectorAll(".highlight").forEach(function (block) {
    var pre = block.querySelector("pre");
    if (!pre) return;

    var button = document.createElement("button");
    button.type = "button";
    button.className = "code-copy";
    button.textContent = "Copy";
    button.setAttribute("aria-label", "Copy code to clipboard");

    button.addEventListener("click", function () {
      var code = pre.innerText;

      function markCopied() {
        button.textContent = "Copied";
        window.setTimeout(function () {
          button.textContent = "Copy";
        }, 1600);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).then(markCopied).catch(function () {
          fallbackCopy(code);
        });
      } else {
        fallbackCopy(code);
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
          button.textContent = "Press ⌘C";
        }
        document.body.removeChild(textarea);
      }
    });

    block.appendChild(button);
  });

  /* Reveal-on-scroll */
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

  /* Archive tabs */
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

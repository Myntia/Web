// Myntia — site behavior (extraído del HTML, sin cambios funcionales)
(function () {
    "use strict";
  
    // ── Boot veil ─────────────────────────────────────
    window.addEventListener("load", function () {
      requestAnimationFrame(function () {
        var b = document.getElementById("boot");
        if (b) b.classList.add("gone");
      });
    });
    // safety: también remover tras timeout
    setTimeout(function () {
      var b = document.getElementById("boot");
      if (b) b.classList.add("gone");
    }, 1400);
  
    // ── Lang ──────────────────────────────────────────
    var langButtons = document.querySelectorAll("[data-set-lang]");
    langButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var lang = btn.getAttribute("data-set-lang");
        document.body.setAttribute("data-lang", lang);
        document.documentElement.setAttribute("lang", lang);
        langButtons.forEach(function (b) {
          b.setAttribute(
            "aria-pressed",
            b.getAttribute("data-set-lang") === lang ? "true" : "false"
          );
        });
      });
    });
  
    // ── Scroll → nav state ────────────────────────────
    var onScroll = function () {
      if (window.scrollY > 60) document.body.classList.add("scrolled");
      else document.body.classList.remove("scrolled");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  
    // ── Mobile menu ───────────────────────────────────
    var menuBtn = document.getElementById("menuBtn");
    var menuClose = document.getElementById("menuClose");
    var mobileMenu = document.getElementById("mobileMenu");
    function openMenu() {
      mobileMenu.classList.add("open");
      mobileMenu.setAttribute("aria-hidden", "false");
    }
    function closeMenu() {
      mobileMenu.classList.remove("open");
      mobileMenu.setAttribute("aria-hidden", "true");
    }
    if (menuBtn) menuBtn.addEventListener("click", openMenu);
    if (menuClose) menuClose.addEventListener("click", closeMenu);
    if (mobileMenu)
      mobileMenu.querySelectorAll("a").forEach(function (a) {
        a.addEventListener("click", closeMenu);
      });
  })();
  
/**
 * menu.js — Menu fixo, glassmorphism no scroll, navegação mobile e link ativo.
 * Módulo independente, exposto em window.BennetMenu.
 */
(function () {
  "use strict";

  var header = document.querySelector("[data-header]");
  var burger = document.querySelector("[data-burger]");
  var mobileNav = document.querySelector("[data-mobile-nav]");

  /** Adiciona a classe de vidro quando a página é rolada. */
  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  }

  /** Abre/fecha o menu mobile. */
  function toggleMenu(force) {
    if (!burger || !mobileNav) return;
    var open = typeof force === "boolean" ? force : !mobileNav.classList.contains("is-open");
    mobileNav.classList.toggle("is-open", open);
    burger.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("no-scroll", open);
  }

  /** Marca o link correspondente à página atual. */
  function markActiveLink() {
    var current = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll("[data-nav-link]").forEach(function (link) {
      var href = link.getAttribute("href");
      if (href === current || (current === "index.html" && href === "index.html")) {
        link.classList.add("is-active");
      }
    });
  }

  // Eventos
  window.addEventListener("scroll", onScroll, { passive: true });
  if (burger) burger.addEventListener("click", function () { toggleMenu(); });
  if (mobileNav) {
    mobileNav.addEventListener("click", function (e) {
      if (e.target.closest("a")) toggleMenu(false);
    });
  }
  window.addEventListener("resize", function () {
    if (window.innerWidth > 900) toggleMenu(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") toggleMenu(false);
  });

  onScroll();
  markActiveLink();

  window.BennetMenu = { toggleMenu: toggleMenu };
})();

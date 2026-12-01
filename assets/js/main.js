/* ============================================
   『𝕽𝕯』ᴰᵉᵛ — Rudson · Portfólio V2
   Interações: menu mobile, scroll suave,
   animações de entrada e seção ativa.
   ============================================ */
(function () {
  "use strict";

  /* ---------- Progressive enhancement ---------- */
  document.documentElement.classList.add("js");

  /* ---------- Ano do copyright ---------- */
  var yearElement = document.getElementById("year");
  if (yearElement) {
    yearElement.textContent = String(new Date().getFullYear());
  }

  /* ---------- Menu mobile ---------- */
  var navToggle = document.getElementById("navToggle");
  var navMenu = document.getElementById("navMenu");

  function menuItems() {
    return Array.prototype.slice.call(
      navMenu.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
    );
  }

  function closeMenu(restoreFocus) {
    if (!navMenu || !navToggle || !navMenu.classList.contains("open")) return;
    navMenu.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Abrir menu");
    if (restoreFocus) {
      navToggle.focus({ preventScroll: true });
    }
  }

  function toggleMenu() {
    var isOpen = navMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
    if (isOpen) {
      var items = menuItems();
      if (items.length > 0) {
        items[0].focus({ preventScroll: true });
      }
    }
  }

  function onMenuKeydown(event) {
    if (!navMenu || !navMenu.classList.contains("open")) return;

    if (event.key === "Escape") {
      event.preventDefault();
      closeMenu(navMenu.contains(document.activeElement));
      return;
    }

    if (event.key !== "Tab") return;

    var items = menuItems();
    if (items.length === 0) return;

    var first = items[0];
    var last = items[items.length - 1];
    var active = document.activeElement;

    if (!navMenu.contains(active)) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus({ preventScroll: true });
    } else if (event.shiftKey && active === first) {
      event.preventDefault();
      last.focus({ preventScroll: true });
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus({ preventScroll: true });
    }
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", toggleMenu);

    navMenu.addEventListener("click", function (event) {
      var link = event.target.closest("[data-nav-link]");
      if (link) closeMenu(false);
    });

    document.addEventListener("keydown", onMenuKeydown);

    window.addEventListener("resize", function () {
      if (window.innerWidth > 720) {
        closeMenu(navMenu.contains(document.activeElement));
      }
    });
  }

  /* ---------- Navbar com borda ao rolar ---------- */
  var navbar = document.getElementById("navbar");

  function onScroll() {
    navbar.classList.toggle("scrolled", window.scrollY > 8);
    if (navMenu && navMenu.classList.contains("open")) {
      closeMenu(navMenu.contains(document.activeElement));
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Navegação suave ---------- */
  var reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  var prefersReducedMotion = reducedMotionQuery.matches;

  function onReducedMotionChange(event) {
    prefersReducedMotion = event.matches;
    if (prefersReducedMotion) {
      animatedElements.forEach(function (el) {
        el.classList.add("visible");
      });
      if (revealObserver) {
        revealObserver.disconnect();
        revealObserver = null;
      }
    }
  }

  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (event) {
      var id = anchor.getAttribute("href");
      if (id.length <= 1) return;

      var target = document.querySelector(id);
      if (!target) return;

      event.preventDefault();

      if (prefersReducedMotion) {
        target.scrollIntoView();
      } else {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }

      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });

      history.replaceState(null, "", id);
    });
  });

  /* ---------- Indicador de seção ativa ---------- */
  var sectionIds = ["hero", "sobre", "tecnologias", "projetos", "processo", "engenharia", "contato"];
  var sections = sectionIds
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);
  var navLinks = document.querySelectorAll("[data-nav-link]");

  if ("IntersectionObserver" in window && sections.length > 0) {
    var visibleSections = new Set();

    var sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            visibleSections.add(entry.target.id);
          } else {
            visibleSections.delete(entry.target.id);
          }
        });

        var activeId = null;
        for (var i = 0; i < sectionIds.length; i++) {
          if (visibleSections.has(sectionIds[i])) {
            activeId = sectionIds[i];
            break;
          }
        }

        navLinks.forEach(function (link) {
          var isActive = link.getAttribute("href") === "#" + activeId;
          link.classList.toggle("active", isActive);
          if (isActive) {
            link.setAttribute("aria-current", "true");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach(function (section) {
      sectionObserver.observe(section);
    });
  }

  /* ---------- Animações de entrada ---------- */
  var animatedElements = document.querySelectorAll("[data-animate]");

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    animatedElements.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    animatedElements.forEach(function (el) {
      el.classList.add("visible");
    });
  }
})();

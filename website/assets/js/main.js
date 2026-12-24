/**
 * UB CSC — shared site behaviour
 * Vanilla JS, no dependencies. Loaded on every page.
 */
(function () {
  "use strict";

  /* ------------------------------------------------------------------
   * 1. Header: subtle elevation once the page is scrolled
   * ------------------------------------------------------------------ */
  const header = document.querySelector("[data-header]");
  if (header) {
    const setHeaderState = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    setHeaderState();
    window.addEventListener("scroll", setHeaderState, { passive: true });
  }

  /* ------------------------------------------------------------------
   * 2. Desktop dropdown menus (click + keyboard; hover handled in CSS)
   * ------------------------------------------------------------------ */
  const navItems = document.querySelectorAll("[data-nav-item]");

  if (navItems.length) {
    const closeAll = (except) => {
      navItems.forEach((item) => {
        if (item === except) return;
        item.classList.remove("is-open");
        item.querySelector("[data-nav-toggle]")?.setAttribute("aria-expanded", "false");
      });
    };

    navItems.forEach((item) => {
      const toggle = item.querySelector("[data-nav-toggle]");
      if (!toggle) return;

      toggle.addEventListener("click", (event) => {
        event.preventDefault();
        const open = !item.classList.contains("is-open");
        closeAll(item);
        item.classList.toggle("is-open", open);
        toggle.setAttribute("aria-expanded", String(open));
      });
    });

    document.addEventListener("click", (event) => {
      if (!event.target.closest("[data-nav-item]")) closeAll();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeAll();
    });
  }

  /* ------------------------------------------------------------------
   * 3. Mobile navigation
   * ------------------------------------------------------------------ */
  const menuToggle = document.querySelector("[data-menu-toggle]");
  const mobileMenu = document.querySelector("[data-mobile-menu]");

  if (menuToggle && mobileMenu) {
    const iconOpen = menuToggle.querySelector("[data-icon-open]");
    const iconClose = menuToggle.querySelector("[data-icon-close]");

    const setMenu = (open) => {
      mobileMenu.classList.toggle("hidden", !open);
      menuToggle.setAttribute("aria-expanded", String(open));
      iconOpen?.classList.toggle("hidden", open);
      iconClose?.classList.toggle("hidden", !open);
      document.documentElement.classList.toggle("overflow-hidden", open);
    };

    menuToggle.addEventListener("click", () => {
      setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
    });

    // Close when a link is chosen
    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenu(false));
    });

    // Close on Escape
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        menuToggle.focus();
      }
    });

    // Reset when returning to desktop
    window.addEventListener("resize", () => {
      if (window.innerWidth >= 1024) setMenu(false);
    });
  }

  /* ------------------------------------------------------------------
   * 3. Reveal-on-scroll (respects prefers-reduced-motion via CSS)
   * ------------------------------------------------------------------ */
  const revealTargets = document.querySelectorAll("[data-reveal]");

  if (revealTargets.length) {
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
      );

      const revealNow = (el) => {
        el.classList.add("is-visible");
        observer.unobserve(el);
      };

      // Anchor jumps, reloads mid-page and very fast scrolling can move an
      // element past the observer without it ever intersecting. Reveal anything
      // that is already in or above the viewport.
      const revealInView = () => {
        revealTargets.forEach((el) => {
          if (el.classList.contains("is-visible")) return;
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight - 40 && rect.bottom > 0) revealNow(el);
        });
      };

      revealTargets.forEach((el) => observer.observe(el));
      window.addEventListener("load", revealInView);
      window.addEventListener("hashchange", revealInView);
      window.setTimeout(revealInView, 80);
    } else {
      revealTargets.forEach((el) => el.classList.add("is-visible"));
    }
  }

  /* ------------------------------------------------------------------
   * 4. Footer year
   * ------------------------------------------------------------------ */
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });

  /* ------------------------------------------------------------------
   * 5. Newsletter form (demo only — wire to the API in Phase 2)
   * ------------------------------------------------------------------ */
  document.querySelectorAll("[data-newsletter]").forEach((form) => {
    const note = form.querySelector("[data-newsletter-note]");
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const input = form.querySelector('input[type="email"]');
      if (!input || !input.checkValidity()) {
        note.textContent = "Please enter a valid email address.";
        note.classList.remove("hidden", "text-emerald-300");
        note.classList.add("text-red-300");
        return;
      }
      note.textContent = "Thanks — you're on the list.";
      note.classList.remove("hidden", "text-red-300");
      note.classList.add("text-emerald-300");
      form.reset();
    });
  });

  /* ------------------------------------------------------------------
   * 6. Filter tabs (events: upcoming / ongoing / past)
   * ------------------------------------------------------------------ */
  document.querySelectorAll("[data-tabs]").forEach((group) => {
    const tabs = Array.from(group.querySelectorAll("[data-tab]"));
    const panels = Array.from(group.querySelectorAll("[data-tab-panel]"));
    if (!tabs.length || !panels.length) return;

    const activate = (tab) => {
      const target = tab.getAttribute("aria-controls");
      tabs.forEach((item) => {
        const selected = item === tab;
        item.setAttribute("aria-selected", String(selected));
        item.tabIndex = selected ? 0 : -1;
      });
      panels.forEach((panel) => {
        panel.hidden = panel.id !== target;
      });
    };

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => activate(tab));
      tab.addEventListener("keydown", (event) => {
        const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
        if (!step) return;
        event.preventDefault();
        const next = tabs[(index + step + tabs.length) % tabs.length];
        next.focus();
        activate(next);
      });
    });
  });

  /* ------------------------------------------------------------------
   * 7. Gallery lightbox
   * ------------------------------------------------------------------ */
  const lightbox = document.querySelector("[data-lightbox-dialog]");

  if (lightbox) {
    const triggers = Array.from(document.querySelectorAll("[data-lightbox]"));
    const image = lightbox.querySelector("[data-lightbox-image]");
    const caption = lightbox.querySelector("[data-lightbox-caption]");
    const counter = lightbox.querySelector("[data-lightbox-counter]");
    let current = 0;

    const render = (index) => {
      current = (index + triggers.length) % triggers.length;
      const trigger = triggers[current];
      const src = trigger.getAttribute("href");
      const label = trigger.getAttribute("data-caption") || "";
      if (image) {
        image.src = src;
        image.alt = label;
      }
      if (caption) caption.textContent = label;
      if (counter) counter.textContent = `${current + 1} / ${triggers.length}`;
    };

    const open = (index) => {
      render(index);
      lightbox.hidden = false;
      document.documentElement.classList.add("overflow-hidden");
      lightbox.querySelector("[data-lightbox-close]")?.focus();
    };

    const close = () => {
      lightbox.hidden = true;
      document.documentElement.classList.remove("overflow-hidden");
      triggers[current]?.focus();
    };

    /* Keep Tab inside the dialog while it is open. */
    const trapFocus = (event) => {
      const focusable = Array.from(
        lightbox.querySelectorAll("button, a[href], input, select, textarea, [tabindex]:not([tabindex='-1'])")
      ).filter((el) => !el.hidden);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    triggers.forEach((trigger, index) => {
      trigger.addEventListener("click", (event) => {
        event.preventDefault();
        open(index);
      });
    });

    lightbox.querySelectorAll("[data-lightbox-close]").forEach((button) => {
      button.addEventListener("click", close);
    });

    lightbox.querySelector("[data-lightbox-prev]")?.addEventListener("click", () => render(current - 1));
    lightbox.querySelector("[data-lightbox-next]")?.addEventListener("click", () => render(current + 1));

    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) close();
    });

    document.addEventListener("keydown", (event) => {
      if (lightbox.hidden) return;
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") render(current - 1);
      if (event.key === "ArrowRight") render(current + 1);
      if (event.key === "Tab") trapFocus(event);
    });
  }

  /* ------------------------------------------------------------------
   * 8. Application form (front-end validation only — no backend yet)
   * ------------------------------------------------------------------ */
  document.querySelectorAll("[data-apply-form], [data-validate-form]").forEach((form) => {
    const note = form.querySelector("[data-form-note]");
    const fields = Array.from(form.querySelectorAll("input, select, textarea")).filter(
      (field) => field.type !== "hidden" && field.type !== "submit"
    );

    const setInvalid = (field, invalid) => {
      field.classList.toggle("is-invalid", invalid);
      field.setAttribute("aria-invalid", String(invalid));
      const message = field.closest("[data-field]")?.querySelector("[data-field-error]");
      if (message) message.classList.toggle("hidden", !invalid);
    };

    const showNote = (text, tone) => {
      if (!note) return;
      note.textContent = text;
      note.classList.remove("hidden", "text-emerald-300", "text-red-300", "text-slate-400");
      note.classList.add(tone === "error" ? "text-red-300" : tone === "ok" ? "text-emerald-300" : "text-slate-400");
    };

    fields.forEach((field) => {
      field.addEventListener("input", () => {
        if (field.getAttribute("aria-invalid") === "true" && field.checkValidity()) setInvalid(field, false);
      });
      field.addEventListener("change", () => {
        if (field.getAttribute("aria-invalid") === "true" && field.checkValidity()) setInvalid(field, false);
      });
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      let firstInvalid = null;

      fields.forEach((field) => {
        const invalid = !field.checkValidity();
        setInvalid(field, invalid);
        if (invalid && !firstInvalid) firstInvalid = field;
      });

      if (firstInvalid) {
        showNote("Please complete the highlighted fields before submitting.", "error");
        firstInvalid.focus();
        return;
      }

      showNote(
        form.dataset.formSuccess ||
          "Thanks! Your application has been captured. Our team will confirm your place by email — this form is not yet connected to a backend.",
        "ok"
      );
      form.reset();
      fields.forEach((field) => setInvalid(field, false));
    });
  });
})();

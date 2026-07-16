const AGENCY_EMAIL = "replace-with-agency-email@example.com";
const AGENCY_PHONE = "replace-with-phone-number";

(() => {
  "use strict";

  const body = document.body;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const header = document.getElementById("site-header");
  const progressBar = document.getElementById("scroll-progress-bar");
  const backToTop = document.getElementById("back-to-top");
  const menuToggle = document.querySelector(".menu-toggle");
  const navDrawer = document.getElementById("nav-drawer");
  const navLinks = [...document.querySelectorAll("[data-nav-link]")];
  const navSections = [...document.querySelectorAll("[data-nav-section]")];
  const parallaxShapes = [...document.querySelectorAll("[data-parallax]")];

  body.classList.remove("is-loading");
  body.classList.add("motion-ready");

  const formatDate = (date) => new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(date);

  const now = new Date();
  const currentYear = document.getElementById("current-year");
  const presentationDate = document.getElementById("presentation-date");
  const monthInput = document.getElementById("approval-month");

  if (currentYear) currentYear.textContent = now.getFullYear();

  if (presentationDate) {
    const validUntil = new Date(now);
    validUntil.setDate(validUntil.getDate() + 15);
    presentationDate.dateTime = now.toISOString().slice(0, 10);
    presentationDate.textContent = `Presented ${formatDate(now)} · Valid until ${formatDate(validUntil)}`;
  }

  if (monthInput) {
    monthInput.min = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
  }

  const closeNavigation = (returnFocus = false) => {
    if (!menuToggle || !navDrawer) return;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open proposal navigation");
    navDrawer.classList.remove("is-open");
    body.classList.remove("nav-open");
    if (returnFocus) menuToggle.focus();
  };

  if (menuToggle && navDrawer) {
    menuToggle.addEventListener("click", () => {
      const willOpen = menuToggle.getAttribute("aria-expanded") !== "true";
      menuToggle.setAttribute("aria-expanded", String(willOpen));
      menuToggle.setAttribute("aria-label", willOpen ? "Close proposal navigation" : "Open proposal navigation");
      navDrawer.classList.toggle("is-open", willOpen);
      body.classList.toggle("nav-open", willOpen && window.innerWidth <= 640);
    });

    document.addEventListener("click", (event) => {
      if (!navDrawer.classList.contains("is-open")) return;
      if (!event.target.closest(".proposal-nav")) closeNavigation();
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      const target = targetId && targetId !== "#" ? document.querySelector(targetId) : null;
      if (!target) return;

      event.preventDefault();
      closeNavigation();
      target.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth", block: "start" });
      history.replaceState(null, "", targetId);
    });
  });

  const setActiveNavigation = () => {
    const marker = window.scrollY + Math.min(260, window.innerHeight * 0.38);
    let current = navSections[0]?.id;

    navSections.forEach((section) => {
      if (section.offsetTop <= marker) current = section.id;
    });

    navLinks.forEach((link) => {
      const active = link.getAttribute("href") === `#${current}`;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  };

  const updateViewportEffects = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? Math.min(1, Math.max(0, scrollTop / scrollable)) : 0;

    if (progressBar) progressBar.style.transform = `scaleX(${progress})`;
    if (header) header.classList.toggle("is-scrolled", scrollTop > 24);

    if (!reducedMotion.matches && window.innerWidth > 768) {
      parallaxShapes.forEach((shape) => {
        const speed = Number.parseFloat(shape.dataset.parallax || "0");
        const rect = shape.getBoundingClientRect();
        const distance = rect.top + rect.height / 2 - window.innerHeight / 2;
        const offset = Math.max(-34, Math.min(34, distance * speed));
        shape.style.transform = `translate3d(0, ${offset}px, 0)`;
      });
    }

    setActiveNavigation();
  };

  let scrollFrame = null;
  const requestViewportUpdate = () => {
    if (scrollFrame) return;
    scrollFrame = requestAnimationFrame(() => {
      updateViewportEffects();
      scrollFrame = null;
    });
  };

  window.addEventListener("scroll", requestViewportUpdate, { passive: true });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 1180) closeNavigation();
    if (reducedMotion.matches || window.innerWidth <= 768) {
      parallaxShapes.forEach((shape) => { shape.style.transform = ""; });
    }
    requestViewportUpdate();
  });

  reducedMotion.addEventListener?.("change", requestViewportUpdate);
  updateViewportEffects();

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: reducedMotion.matches ? "auto" : "smooth" });
    });
  }

  document.querySelectorAll("[data-print]").forEach((button) => {
    button.addEventListener("click", () => window.print());
  });

  const revealItems = [...document.querySelectorAll(".reveal")];
  revealItems.forEach((item) => {
    const delay = Number.parseInt(item.dataset.delay || "0", 10);
    item.style.setProperty("--reveal-delay", `${delay}ms`);
  });

  if (reducedMotion.matches || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8%", threshold: 0.08 });

    revealItems.forEach((item) => revealObserver.observe(item));
  }

  const counters = [...document.querySelectorAll("[data-counter]")];
  const animateCounter = (element) => {
    const target = Number.parseInt(element.dataset.counter || "0", 10);
    if (reducedMotion.matches || !target) {
      element.textContent = target;
      return;
    }

    const duration = 1100;
    const startTime = performance.now();

    const tick = (time) => {
      const progress = Math.min((time - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = Math.round(target * eased);
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  };

  if ("IntersectionObserver" in window && !reducedMotion.matches) {
    const counterObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.55 });

    counters.forEach((counter) => {
      counter.textContent = "0";
      counterObserver.observe(counter);
    });
  } else {
    counters.forEach(animateCounter);
  }

  const accordionButtons = [...document.querySelectorAll(".accordion-item button")];
  accordionButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const isExpanded = button.getAttribute("aria-expanded") === "true";
      const panelId = button.getAttribute("aria-controls");
      const panel = panelId ? document.getElementById(panelId) : null;
      if (!panel) return;

      accordionButtons.forEach((otherButton) => {
        if (otherButton === button) return;
        const otherPanelId = otherButton.getAttribute("aria-controls");
        const otherPanel = otherPanelId ? document.getElementById(otherPanelId) : null;
        otherButton.setAttribute("aria-expanded", "false");
        if (otherPanel) otherPanel.hidden = true;
      });

      button.setAttribute("aria-expanded", String(!isExpanded));
      panel.hidden = isExpanded;
    });
  });

  const modal = document.getElementById("approval-modal");
  const modalDialog = modal?.querySelector(".modal-dialog");
  const approvalForm = document.getElementById("approval-form");
  const formStatus = document.getElementById("form-status");
  const openModalButtons = [...document.querySelectorAll("[data-open-modal]")];
  const closeModalButtons = modal ? [...modal.querySelectorAll("[data-close-modal]")] : [];
  const pageRegions = [header, document.querySelector("main"), document.querySelector("footer")].filter(Boolean);
  let lastFocusedElement = null;
  let modalCloseTimer = null;

  const focusableInModal = () => modalDialog ? [...modalDialog.querySelectorAll(
    'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
  )].filter((element) => element.offsetParent !== null) : [];

  const openModal = () => {
    if (!modal) return;
    if (modalCloseTimer) window.clearTimeout(modalCloseTimer);
    lastFocusedElement = document.activeElement;
    modal.hidden = false;
    body.classList.add("modal-open");
    pageRegions.forEach((region) => { region.inert = true; });

    requestAnimationFrame(() => {
      modal.classList.add("is-open");
      const firstFocusable = focusableInModal()[0];
      firstFocusable?.focus();
    });
  };

  const closeModal = () => {
    if (!modal || modal.hidden) return;
    modal.classList.remove("is-open");
    body.classList.remove("modal-open");
    pageRegions.forEach((region) => { region.inert = false; });
    modalCloseTimer = window.setTimeout(() => {
      modal.hidden = true;
      lastFocusedElement?.focus?.();
    }, reducedMotion.matches ? 0 : 300);
  };

  openModalButtons.forEach((button) => button.addEventListener("click", openModal));
  closeModalButtons.forEach((button) => button.addEventListener("click", closeModal));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (modal && !modal.hidden) closeModal();
      else if (navDrawer?.classList.contains("is-open")) closeNavigation(true);
      return;
    }

    if (event.key !== "Tab" || !modal || modal.hidden) return;
    const focusable = focusableInModal();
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
  });

  if (approvalForm) {
    approvalForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!approvalForm.reportValidity()) return;

      const data = new FormData(approvalForm);
      const subject = "Nurture Mitti — Digital Marketing Proposal Approval";
      const message = [
        "Hello Msuvach Creative Catalyst,",
        "",
        "I would like to proceed with the Nurture Mitti monthly digital marketing partnership proposal.",
        "",
        `Name: ${data.get("name") || ""}`,
        `Business email: ${data.get("email") || ""}`,
        `Phone number: ${data.get("phone") || ""}`,
        `Preferred starting month: ${data.get("month") || ""}`,
        "",
        "Message:",
        `${data.get("message") || "No additional message."}`,
        "",
        "Proposal investment: ₹10,000 per month",
        `Agency phone: ${AGENCY_PHONE}`,
        "",
        "Please share the next steps and onboarding requirements."
      ].join("\n");

      if (formStatus) {
        formStatus.textContent = AGENCY_EMAIL.startsWith("replace-with-")
          ? "Opening your email app. The agency should update AGENCY_EMAIL in script.js before publishing."
          : "Opening your email app with the approval message…";
      }

      const mailto = `mailto:${AGENCY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
      window.location.href = mailto;
    });
  }

  window.addEventListener("load", () => body.classList.add("is-loaded"), { once: true });
})();

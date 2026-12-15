/* ==========================================================================
   GENTS Crafting — site interactions
   --------------------------------------------------------------------------
   EDIT YOUR BUSINESS DETAILS IN THE CONFIG OBJECT BELOW.
   Everything else updates automatically across the site.
   ========================================================================== */

const CONFIG = {
  // WhatsApp number in international format, DIGITS ONLY (no +, spaces or dashes).
  // Example: Papua New Guinea 7000 0000 -> "67570000000"
  whatsappNumber: "67570000000",

  // How the phone number appears on the page
  phoneDisplay: "+675 7000 0000",

  // Email address
  email: "hello@gentscrafting.pg",

  // Social media profile URLs. Leave as "" until you have the links.
  socials: {
    instagram: "",
    facebook: "",
    tiktok: ""
  }
};

(function () {
  "use strict";

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const canHover = window.matchMedia("(hover: hover)");

  /* ---------------------------------------------------------------
     1. Apply business config
     --------------------------------------------------------------- */
  const waBase = `https://wa.me/${CONFIG.whatsappNumber}`;
  const waChat = `${waBase}?text=${encodeURIComponent(
    "Hello GENTS Crafting! I would like to ask about a custom order."
  )}`;
  const telHref = `tel:+${CONFIG.whatsappNumber}`;

  $$("[data-whatsapp]").forEach((link) => {
    link.href = waChat;
    link.target = "_blank";
    link.rel = "noopener";
  });

  $$("[data-phone-link]").forEach((link) => {
    link.href = telHref;
  });
  $$("[data-phone-display]").forEach((el) => {
    el.textContent = CONFIG.phoneDisplay;
  });

  $$("[data-email-link]").forEach((link) => {
    link.href = `mailto:${CONFIG.email}`;
  });
  $$("[data-email-display]").forEach((el) => {
    el.textContent = CONFIG.email;
  });

  $$("[data-social]").forEach((link) => {
    const network = link.dataset.social;
    const url = CONFIG.socials[network];
    if (url) {
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener";
    } else {
      link.href = "#";
      link.title = "Social link coming soon";
      link.addEventListener("click", (event) => event.preventDefault());
    }
  });

  $("#year").textContent = new Date().getFullYear();

  /* ---------------------------------------------------------------
     2. Sticky header state
     --------------------------------------------------------------- */
  const header = $("#site-header");
  let scrollQueued = false;

  function onScroll() {
    if (scrollQueued) return;
    scrollQueued = true;
    requestAnimationFrame(() => {
      header.classList.toggle("is-scrolled", window.scrollY > 20);
      updateActiveNav();
      scrollQueued = false;
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------------------------------------------------------------
     3. Mobile navigation
     --------------------------------------------------------------- */
  const navToggle = $("#nav-toggle");
  const navClose = $("#nav-close");
  const primaryNav = $("#primary-nav");
  const navBackdrop = $("#nav-backdrop");

  const focusableSelector =
    'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

  function openNav() {
    document.body.classList.add("nav-open");
    navToggle.setAttribute("aria-expanded", "true");
    navToggle.setAttribute("aria-label", "Close menu");
    const firstLink = $(".nav__link", primaryNav);
    if (firstLink) {
      window.requestAnimationFrame(() => firstLink.focus());
    }
  }

  function closeNav(restoreFocus = true) {
    if (!document.body.classList.contains("nav-open")) return;
    document.body.classList.remove("nav-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
    if (restoreFocus) navToggle.focus();
  }

  navToggle.addEventListener("click", () => {
    if (document.body.classList.contains("nav-open")) closeNav();
    else openNav();
  });
  navClose.addEventListener("click", () => closeNav());
  navBackdrop.addEventListener("click", () => closeNav());

  $$(".nav__link, .primary-nav__foot a", primaryNav).forEach((link) => {
    link.addEventListener("click", () => closeNav(false));
  });

  document.addEventListener("keydown", (event) => {
    if (!document.body.classList.contains("nav-open")) return;

    if (event.key === "Escape") {
      closeNav();
      return;
    }

    if (event.key === "Tab") {
      const focusable = $$(focusableSelector, primaryNav).filter(
        (el) => el.offsetParent !== null
      );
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
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 980) closeNav(false);
  });

  /* ---------------------------------------------------------------
     4. Scroll spy for navigation
     --------------------------------------------------------------- */
  const navLinks = $$(".nav__link");
  const navSections = navLinks
    .map((link) => {
      const id = link.getAttribute("href");
      return id && id.startsWith("#") ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  function updateActiveNav() {
    if (!navSections.length) return;

    const marker = window.scrollY + Math.min(window.innerHeight * 0.32, 220);
    let current = navSections[0];

    navSections.forEach((section) => {
      if (section.offsetTop <= marker && section.offsetTop >= current.offsetTop) {
        current = section;
      }
    });

    if (
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 6
    ) {
      current = navSections[navSections.length - 1];
    }

    navLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${current.id}`;
      link.classList.toggle("is-active", isActive);
      if (isActive) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }

  /* ---------------------------------------------------------------
     5. Reveal-on-scroll + gentle stagger
     --------------------------------------------------------------- */
  $$(".stagger").forEach((parent) => {
    $$(":scope > .reveal", parent).forEach((child, index) => {
      child.style.transitionDelay = `${Math.min(index * 55, 330)}ms`;
    });
  });

  const heroVisual = $(".hero__visual");
  if (heroVisual) heroVisual.style.transitionDelay = "120ms";

  const revealElements = $$(".reveal");

  if ("IntersectionObserver" in window && !reducedMotion.matches) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------------------------------------------------------------
     6. Product filters
     --------------------------------------------------------------- */
  const filterButtons = $$(".filter");
  const productCards = $$("#product-grid .product-card");
  const filterStatus = $("#filter-status");

  function applyFilter(filter, label) {
    let visible = 0;

    productCards.forEach((card) => {
      const matches = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-filtered-out", !matches);
      if (matches) {
        card.classList.add("is-visible");
        visible += 1;
      }
    });

    filterButtons.forEach((button) => {
      const active = button.dataset.filter === filter;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });

    if (filterStatus) {
      filterStatus.textContent =
        filter === "all"
          ? `Showing all ${visible} pieces.`
          : `Showing ${visible} ${visible === 1 ? "piece" : "pieces"} in ${label}.`;
    }
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      applyFilter(button.dataset.filter, button.textContent.trim());
    });
  });

  /* ---------------------------------------------------------------
     7. FAQ accordion
     --------------------------------------------------------------- */
  const faqItems = $$(".faq__item");

  function setFaqState(item, open) {
    const button = $(".faq__question", item);
    const panel = $(".faq__panel", item);
    if (!button || !panel) return;

    item.classList.toggle("is-open", open);
    button.setAttribute("aria-expanded", String(open));
    panel.setAttribute("aria-hidden", String(!open));
    if ("inert" in panel) panel.inert = !open;
  }

  faqItems.forEach((item) => {
    setFaqState(item, false);

    const button = $(".faq__question", item);
    if (!button) return;

    button.addEventListener("click", () => {
      const willOpen = !item.classList.contains("is-open");
      faqItems.forEach((other) => setFaqState(other, false));
      setFaqState(item, willOpen);
    });
  });

  // Open the first question by default for a helpful first impression.
  if (faqItems.length) setFaqState(faqItems[0], true);

  /* ---------------------------------------------------------------
     8. Gallery lightbox
     --------------------------------------------------------------- */
  const galleryItems = $$(".gallery__item");
  const lightbox = $("#lightbox");
  const lightboxArt = $("#lightbox-art");
  const lightboxIcon = $("#lightbox-icon");
  const lightboxTitle = $("#lightbox-title");
  const lightboxDesc = $("#lightbox-desc");
  const lightboxCat = $("#lightbox-cat");
  const lightboxCount = $("#lightbox-count");
  const lightboxEnquire = $("#lightbox-enquire");
  const lightboxClose = $("#lightbox-close");
  const lightboxPrev = $("#lightbox-prev");
  const lightboxNext = $("#lightbox-next");

  const galleryProductMap = {
    "Key-tags": "Key-tags",
    Bracelets: "Matching Bracelets",
    Necklaces: "Necklaces",
    Earrings: "Earrings",
    "Keepsake Boxes": "Keepsake Boxes",
    "Bilums & Wallets": "Bilums & Wallets",
    "Welcome Plaques": "Welcome Plaques",
    "Photo Frames": "Photo Frames",
    Weddings: "Necklaces"
  };

  let currentGalleryIndex = 0;
  let lightboxOpener = null;
  let previousBodyOverflow = "";

  function renderLightbox(index) {
    if (!galleryItems.length) return;
    currentGalleryIndex =
      (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[currentGalleryIndex];
    const { title, cat, art, icon, desc } = item.dataset;

    lightboxArt.className = `lightbox__art art ${art || "art--gold"}`;
    lightboxIcon.setAttribute("href", icon || "#i-keytag");
    lightboxTitle.textContent = title || "GENTS Crafting piece";
    lightboxCat.textContent = cat || "";
    lightboxDesc.textContent = desc || "";
    lightboxCount.textContent = `${String(currentGalleryIndex + 1).padStart(2, "0")} / ${String(
      galleryItems.length
    ).padStart(2, "0")}`;
    lightboxEnquire.dataset.selectProduct = galleryProductMap[cat] || "Something else";
  }

  function openLightbox(index, opener) {
    if (typeof lightbox.showModal !== "function") return;
    if (lightbox.open) return;

    lightboxOpener = opener || null;
    renderLightbox(index);
    previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lightbox.showModal();
  }

  function closeLightbox() {
    if (lightbox.open) lightbox.close();
  }

  galleryItems.forEach((item, index) => {
    item.addEventListener("click", () => openLightbox(index, item));
  });

  if (lightbox) {
    lightboxClose.addEventListener("click", closeLightbox);
    lightboxPrev.addEventListener("click", () =>
      renderLightbox(currentGalleryIndex - 1)
    );
    lightboxNext.addEventListener("click", () =>
      renderLightbox(currentGalleryIndex + 1)
    );

    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) closeLightbox();
    });

    lightbox.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        renderLightbox(currentGalleryIndex - 1);
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        renderLightbox(currentGalleryIndex + 1);
      }
    });

    lightbox.addEventListener("close", () => {
      document.body.style.overflow = previousBodyOverflow;
      if (lightboxOpener instanceof HTMLElement) lightboxOpener.focus();
    });

    lightboxEnquire.addEventListener("click", () => {
      if (lightbox.open) lightbox.close();
    });
  }

  /* ---------------------------------------------------------------
     9. "Enquire" links pre-select the product in the order form
     --------------------------------------------------------------- */
  const orderForm = $("#order-form");
  const productSelect = $("#product");
  const formFields = $("#form-fields");
  const formResult = $("#form-result");
  const formStatus = $("#form-status");
  const nameInput = $("#name");

  function showFormFields() {
    if (!formFields || !formResult) return;
    formFields.hidden = false;
    formResult.hidden = true;
    formResult.removeAttribute("tabindex");
  }

  document.addEventListener("click", (event) => {
    const link = event.target.closest("[data-select-product]");
    if (!link) return;

    const desired = link.dataset.selectProduct;
    if (!desired || !productSelect) return;

    const optionExists = Array.from(productSelect.options).some(
      (option) => option.value === desired
    );
    productSelect.value = optionExists ? desired : "Something else";
    showFormFields();
    if (formStatus) formStatus.textContent = "";
  });

  /* ---------------------------------------------------------------
     10. Order form -> WhatsApp / email handoff
     --------------------------------------------------------------- */
  if (orderForm) {
    const resultSummary = $("#result-summary");
    const waSend = $("#wa-send");
    const emailSend = $("#email-send");
    const editButton = $("#form-edit");

    orderForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const data = new FormData(orderForm);
      const name = String(data.get("name") || "").trim();
      const phone = String(data.get("phone") || "").trim();
      const email = String(data.get("email") || "").trim();
      const product = String(data.get("product") || "").trim();
      const quantity = String(data.get("quantity") || "1").trim();
      const occasion = String(data.get("occasion") || "").trim();
      const details = String(data.get("message") || "").trim();

      const lines = [
        "Hello GENTS Crafting! I would like to place a custom order.",
        "",
        `Name: ${name}`,
        `Phone / WhatsApp: ${phone}`,
        email ? `Email: ${email}` : "",
        `Product: ${product}`,
        `Quantity: ${quantity}`,
        occasion ? `Occasion: ${occasion}` : "",
        details ? `Details: ${details}` : ""
      ].filter((line) => line !== "");

      const message = lines.join("\n");
      const subject = `Custom order request — ${product}`;

      if (waSend) {
        waSend.href = `${waBase}?text=${encodeURIComponent(message)}`;
        waSend.target = "_blank";
        waSend.rel = "noopener";
      }

      if (emailSend) {
        emailSend.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(
          subject
        )}&body=${encodeURIComponent(message)}`;
      }

      if (resultSummary) {
        resultSummary.textContent = `Your request for ${quantity} × ${product}${
          occasion ? ` (${occasion})` : ""
        } is ready. Choose WhatsApp or email below to send it to us.`;
      }

      formFields.hidden = true;
      formResult.hidden = false;
      formResult.setAttribute("tabindex", "-1");
      formResult.focus({ preventScroll: true });

      if (formStatus) {
        formStatus.textContent =
          "Order request ready. Choose WhatsApp or email to send it.";
      }

      if (reducedMotion.matches) {
        formResult.scrollIntoView({ block: "center" });
      } else {
        formResult.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });

    if (editButton) {
      editButton.addEventListener("click", () => {
        showFormFields();
        if (formStatus) formStatus.textContent = "";
        if (nameInput) nameInput.focus();
      });
    }
  }

  /* ---------------------------------------------------------------
     11. Hide the floating WhatsApp button over the footer
     --------------------------------------------------------------- */
  const whatsappFloat = $(".whatsapp-float");
  const siteFooter = $(".site-footer");

  if (whatsappFloat && siteFooter && "IntersectionObserver" in window) {
    const footerObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          whatsappFloat.classList.toggle("is-hidden", entry.isIntersecting);
        });
      },
      { threshold: 0.02, rootMargin: "0px 0px -20px 0px" }
    );
    footerObserver.observe(siteFooter);
  }

  /* ---------------------------------------------------------------
     12. Preload/parallax niceties
     --------------------------------------------------------------- */
  if (canHover.matches && !reducedMotion.matches) {
    const hero = $(".hero");
    const glow = $(".hero__glow");
    if (hero && glow) {
      hero.addEventListener("pointermove", (event) => {
        const rect = hero.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        glow.style.transform = `translate(${x * 26}px, ${y * 22}px)`;
      });
      hero.addEventListener("pointerleave", () => {
        glow.style.transform = "";
      });
    }
  }
})();

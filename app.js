/**
 * Foxinfo Technology - Core Application Script
 * Handles WhatsApp lead routing, dynamic rendering, filters, slider,
 * FAQ accordions, modals, mobile menu, and form validation.
 */

function buildWebsite(websiteType, price) {
  const phone = "917462800335";
  const safeType = websiteType || "Website Consultation";
  const safePrice = price || "Starting at ₹999";
  const message = `Hello Foxinfo Technology, I want to build a website.\nWebsite Type: ${safeType}\nStarting Development Price: ${safePrice}\nPlease share the complete details, features, timeline and final quotation. Thank you.`;
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

window.buildWebsite = buildWebsite;

document.addEventListener("DOMContentLoaded", () => {
  const data = window.FOXINFO_DATA;
  const icons = window.FOXINFO_ICONS;
  if (!data || !icons) return;

  initHeaderAndNavigation();
  renderServices(data.services, icons);
  renderPricing(data.pricingStandard, data.pricingEcommerce);
  initPricingFilter();
  renderEcommercePackages(data.ecommercePackages);
  renderPortfolio(data.portfolioCategories, data.portfolioItems, icons);
  renderTestimonials(data.testimonials);
  renderFaqs(data.faqs);
  populatePackageSelects(data.pricingStandard, data.pricingEcommerce);
  initContactForm(data.company.whatsappNumber);
  initModals(data.services);
  initGlobalWhatsAppDelegation();
  updateFooterYear();
});

/* ==========================================================================
   Navigation, Sticky Header & Scroll Spy
   ========================================================================== */
function initHeaderAndNavigation() {
  const header = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  const mobileLinks = document.querySelectorAll(".mobile-nav-link");
  const navLinks = document.querySelectorAll(".desktop-nav .nav-link");

  function setMobileMenu(open) {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    mobileNav.hidden = !open;
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
      setMobileMenu(!isExpanded);
    });

    mobileLinks.forEach((link) => {
      link.addEventListener("click", () => setMobileMenu(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        setMobileMenu(false);
      }
    });
  }

  const onScroll = () => {
    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 12);
    }

    const scrollPos = window.scrollY + 130;
    const sections = ["home", "services", "pricing", "portfolio", "about", "contact"];
    let activeId = "home";

    for (const id of sections) {
      const el = document.getElementById(id);
      if (el && el.offsetTop <= scrollPos) {
        activeId = id;
      }
    }

    navLinks.forEach((link) => {
      const target = link.getAttribute("href");
      link.classList.toggle("active", target === `#${activeId}`);
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ==========================================================================
   Section 3: Render Services Grid
   ========================================================================== */
function renderServices(services, icons) {
  const grid = document.getElementById("services-grid");
  if (!grid) return;

  grid.innerHTML = services
    .map(
      (service) => `
      <article class="service-card">
        <div class="service-card-top">
          <div class="service-icon-box" aria-hidden="true">
            ${icons.getServiceIcon(service.icon)}
          </div>
          <div class="service-price-tag">
            <span>Starting at</span>
            <strong>${escapeHtml(service.price)}</strong>
          </div>
        </div>
        <h3 class="service-title">${escapeHtml(service.name)}</h3>
        <p class="service-desc">${escapeHtml(service.shortDesc)}</p>
        <div class="service-actions">
          <button
            type="button"
            class="btn btn-outline"
            data-service-details="${escapeHtml(service.id)}"
          >
            View Details
          </button>
          <button
            type="button"
            class="btn btn-primary"
            data-wa-type="${escapeHtml(service.name)}"
            data-wa-price="${escapeHtml(service.price)}"
          >
            Build This Website
          </button>
        </div>
      </article>
    `
    )
    .join("");
}

/* ==========================================================================
   Section 4: Render Pricing Cards & Filter
   ========================================================================== */
function renderPricing(standardList, ecommerceList) {
  const standardGrid = document.getElementById("pricing-standard-grid");
  const ecommerceGrid = document.getElementById("pricing-ecommerce-grid");

  const cardTemplate = (item) => `
    <article class="pricing-card ${item.recommended ? "featured" : ""}">
      ${item.recommended ? '<span class="recommended-badge">Recommended</span>' : ""}
      <div>
        <h4 class="pricing-card-type">${escapeHtml(item.name)}</h4>
        <span class="pricing-starting-label">Starting at</span>
        <div class="pricing-amount">${escapeHtml(item.price)}</div>
        <p class="pricing-scope-hint">${escapeHtml(item.hint)} &bull; Development charges only</p>
      </div>
      <button
        type="button"
        class="btn ${item.recommended ? "btn-primary" : "btn-outline"} btn-sm btn-full"
        data-wa-type="${escapeHtml(item.name)}"
        data-wa-price="${escapeHtml(item.price)}"
      >
        Choose Package
      </button>
    </article>
  `;

  if (standardGrid) {
    standardGrid.innerHTML = standardList.map(cardTemplate).join("");
  }
  if (ecommerceGrid) {
    ecommerceGrid.innerHTML = ecommerceList.map(cardTemplate).join("");
  }
}

function initPricingFilter() {
  const buttons = document.querySelectorAll("[data-pricing-filter]");
  const standardGroup = document.getElementById("pricing-group-standard");
  const ecommerceGroup = document.getElementById("pricing-group-ecommerce");
  if (!buttons.length || !standardGroup || !ecommerceGroup) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.getAttribute("data-pricing-filter");
      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });

      standardGroup.hidden = mode === "ecommerce";
      ecommerceGroup.hidden = mode === "standard";
    });
  });
}

/* ==========================================================================
   Section 5: Render Dedicated E-commerce Packages
   ========================================================================== */
function renderEcommercePackages(packages) {
  const grid = document.getElementById("ecom-packages-grid");
  if (!grid) return;

  grid.innerHTML = packages
    .map(
      (pkg) => `
      <article class="ecom-card ${pkg.recommended ? "featured" : ""}">
        ${pkg.recommended ? '<span class="recommended-badge">Recommended</span>' : ""}
        <span class="ecom-tier-tag">${escapeHtml(pkg.tier)}</span>
        <h3>${escapeHtml(pkg.name)}</h3>
        <div class="ecom-price-row">
          <span>Starting at</span>
          <strong>${escapeHtml(pkg.price)}</strong>
        </div>
        <ul class="ecom-features">
          ${pkg.features
            .map(
              (feat) =>
                `<li><span class="ecom-check" aria-hidden="true">&#10003;</span><span>${escapeHtml(feat)}</span></li>`
            )
            .join("")}
        </ul>
        <button
          type="button"
          class="btn ${pkg.recommended ? "btn-primary" : "btn-outline"} btn-full"
          data-wa-type="${escapeHtml(pkg.waType)}"
          data-wa-price="${escapeHtml(pkg.price)}"
        >
          Build This Website
        </button>
      </article>
    `
    )
    .join("");
}

/* ==========================================================================
   Section 8: Render Portfolio with Category Filters
   ========================================================================== */
function renderPortfolio(categories, items, icons) {
  const filtersContainer = document.getElementById("portfolio-filters");
  const grid = document.getElementById("portfolio-grid");
  if (!filtersContainer || !grid) return;

  let activeCategory = "All";

  function drawFilters() {
    filtersContainer.innerHTML = categories
      .map(
        (cat) => `
        <button
          type="button"
          class="filter-pill ${cat === activeCategory ? "active" : ""}"
          data-portfolio-cat="${escapeHtml(cat)}"
          role="tab"
          aria-selected="${cat === activeCategory}"
        >
          ${escapeHtml(cat)}
        </button>
      `
      )
      .join("");
  }

  function drawCards() {
    const filtered =
      activeCategory === "All"
        ? items
        : items.filter((item) => item.category === activeCategory);

    grid.innerHTML = filtered
      .map((item) => {
        const previewMedia = item.image
          ? `<img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" loading="lazy" />`
          : icons.getPortfolioMockup(item.mockupVariant);

        const badge = item.isPlaceholder
          ? '<span class="portfolio-status-tag">Sample Design Concept</span>'
          : "";

        const actionControl = item.liveUrl
          ? `<a href="${escapeHtml(item.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">View Project</a>`
          : `<button
               type="button"
               class="btn btn-outline btn-sm"
               data-wa-type="${escapeHtml(item.suggestedType)} (Similar to ${escapeHtml(item.title)})"
               data-wa-price="${escapeHtml(item.suggestedPrice)}"
             >
               Request Similar Site
             </button>`;

        return `
          <article class="portfolio-card">
            <div class="portfolio-thumb">
              ${previewMedia}
              ${badge}
            </div>
            <div class="portfolio-body">
              <span class="portfolio-cat">${escapeHtml(item.category)}</span>
              <h3 class="portfolio-title">${escapeHtml(item.title)}</h3>
              <p class="portfolio-desc">${escapeHtml(item.description)}</p>
              <div class="portfolio-footer">
                <span class="placeholder-note">${item.liveUrl ? "Live Client Project" : "Placeholder until live URL supplied"}</span>
                ${actionControl}
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  filtersContainer.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-portfolio-cat]");
    if (!btn) return;
    activeCategory = btn.getAttribute("data-portfolio-cat");
    drawFilters();
    drawCards();
  });

  drawFilters();
  drawCards();
}

/* ==========================================================================
   Section 9: Render Testimonials Slider (Verified Ratings Only)
   ========================================================================== */
function renderTestimonials(testimonials) {
  const track = document.getElementById("reviews-track");
  const dotsWrap = document.getElementById("reviews-dots");
  const prevBtn = document.getElementById("reviews-prev");
  const nextBtn = document.getElementById("reviews-next");
  if (!track || !dotsWrap || !testimonials.length) return;

  let currentIndex = 0;

  track.innerHTML = testimonials
    .map((item) => {
      const initials = item.customerName
        .split(" ")
        .slice(0, 2)
        .map((w) => w.charAt(0).toUpperCase())
        .join("");

      const ratingBlock =
        item.verified && typeof item.rating === "number"
          ? `<div class="review-stars" aria-label="Verified ${item.rating} out of 5 stars">${"&#9733;".repeat(item.rating)}</div>`
          : `<span class="review-unverified-label">Star rating shown only when verified</span>`;

      const statusBadge = item.verified
        ? `<span class="review-badge verified">Verified Client Review</span>`
        : `<span class="review-badge">Sample Review Placeholder</span>`;

      return `
        <div class="review-slide">
          <article class="review-card">
            <div class="review-top">
              ${statusBadge}
              ${ratingBlock}
            </div>
            <p class="review-quote">&ldquo;${escapeHtml(item.review)}&rdquo;</p>
            <div class="review-author">
              <div class="review-avatar" aria-hidden="true">${escapeHtml(initials)}</div>
              <div>
                <strong>${escapeHtml(item.customerName)}</strong>
                <span>${escapeHtml(item.businessType)}</span>
              </div>
            </div>
          </article>
        </div>
      `;
    })
    .join("");

  dotsWrap.innerHTML = testimonials
    .map(
      (_, idx) => `
      <button
        type="button"
        class="slider-dot ${idx === 0 ? "active" : ""}"
        data-slide-index="${idx}"
        aria-label="Show review ${idx + 1}"
      ></button>
    `
    )
    .join("");

  function updateSlider(index) {
    currentIndex = (index + testimonials.length) % testimonials.length;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    dotsWrap.querySelectorAll(".slider-dot").forEach((dot, i) => {
      dot.classList.toggle("active", i === currentIndex);
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => updateSlider(currentIndex - 1));
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", () => updateSlider(currentIndex + 1));
  }
  dotsWrap.addEventListener("click", (event) => {
    const dot = event.target.closest("[data-slide-index]");
    if (!dot) return;
    updateSlider(Number(dot.getAttribute("data-slide-index")));
  });
}

/* ==========================================================================
   Section 12: Render Interactive FAQ Accordions
   ========================================================================== */
function renderFaqs(faqs) {
  const container = document.getElementById("faq-list");
  if (!container) return;

  container.innerHTML = faqs
    .map(
      (faq, idx) => `
      <article class="faq-item ${idx === 0 ? "open" : ""}">
        <button
          type="button"
          class="faq-trigger"
          aria-expanded="${idx === 0 ? "true" : "false"}"
          aria-controls="faq-panel-${idx}"
          id="faq-btn-${idx}"
        >
          <span>${escapeHtml(faq.question)}</span>
          <span class="faq-chevron" aria-hidden="true">
            <svg viewBox="0 0 20 20" width="14" height="14" fill="none">
              <path d="M5 7.5l5 5 5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </span>
        </button>
        <div
          class="faq-panel"
          id="faq-panel-${idx}"
          role="region"
          aria-labelledby="faq-btn-${idx}"
          ${idx === 0 ? "" : "hidden"}
        >
          ${escapeHtml(faq.answer)}
        </div>
      </article>
    `
    )
    .join("");

  container.addEventListener("click", (event) => {
    const trigger = event.target.closest(".faq-trigger");
    if (!trigger) return;

    const item = trigger.closest(".faq-item");
    const panel = document.getElementById(trigger.getAttribute("aria-controls"));
    const isOpen = trigger.getAttribute("aria-expanded") === "true";

    // Close other items cleanly
    container.querySelectorAll(".faq-item").forEach((otherItem) => {
      if (otherItem !== item) {
        otherItem.classList.remove("open");
        const otherBtn = otherItem.querySelector(".faq-trigger");
        const otherPanel = otherItem.querySelector(".faq-panel");
        if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
        if (otherPanel) otherPanel.hidden = true;
      }
    });

    item.classList.toggle("open", !isOpen);
    trigger.setAttribute("aria-expanded", String(!isOpen));
    if (panel) panel.hidden = isOpen;
  });
}

/* ==========================================================================
   Section 13: Populate Selects & Contact Form Validation -> WhatsApp
   ========================================================================== */
function populatePackageSelects(standardList, ecommerceList) {
  const allOptions = [...standardList, ...ecommerceList];
  const contactSelect = document.getElementById("website-type");
  const quickSelect = document.getElementById("quick-package-select");

  if (contactSelect) {
    allOptions.forEach((opt) => {
      const optionEl = document.createElement("option");
      optionEl.value = `${opt.name} (Starting at ${opt.price})`;
      optionEl.textContent = `${opt.name} — Starting at ${opt.price}`;
      contactSelect.appendChild(optionEl);
    });
  }

  if (quickSelect) {
    allOptions.forEach((opt) => {
      const optionEl = document.createElement("option");
      optionEl.value = JSON.stringify({ name: opt.name, price: opt.price });
      optionEl.textContent = `${opt.name} — Starting at ${opt.price}`;
      quickSelect.appendChild(optionEl);
    });
  }
}

function initContactForm(whatsappNumber) {
  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("form-status");
  if (!form) return;

  const fields = {
    fullName: {
      input: document.getElementById("full-name"),
      error: document.getElementById("error-full-name"),
      validate: (v) => (v.trim().length >= 2 ? "" : "Please enter your full name.")
    },
    phoneNumber: {
      input: document.getElementById("phone-number"),
      error: document.getElementById("error-phone-number"),
      validate: (v) => {
        const digits = v.replace(/\D/g, "");
        return digits.length >= 10 && digits.length <= 13
          ? ""
          : "Please enter a valid 10-digit phone or WhatsApp number.";
      }
    },
    email: {
      input: document.getElementById("email-address"),
      error: document.getElementById("error-email-address"),
      validate: (v) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())
          ? ""
          : "Please enter a valid email address."
    },
    websiteType: {
      input: document.getElementById("website-type"),
      error: document.getElementById("error-website-type"),
      validate: (v) => (v ? "" : "Please choose a website type.")
    },
    budget: {
      input: document.getElementById("budget-range"),
      error: document.getElementById("error-budget-range"),
      validate: (v) => (v ? "" : "Please select your estimated budget.")
    },
    description: {
      input: document.getElementById("project-description"),
      error: document.getElementById("error-project-description"),
      validate: (v) =>
        v.trim().length >= 10
          ? ""
          : "Please describe your project in at least 10 characters."
    }
  };

  Object.values(fields).forEach(({ input, error, validate }) => {
    if (!input) return;
    input.addEventListener("input", () => {
      const msg = validate(input.value);
      if (!msg) {
        input.classList.remove("invalid");
        if (error) error.textContent = "";
      }
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let hasError = false;
    let firstInvalid = null;

    Object.values(fields).forEach(({ input, error, validate }) => {
      if (!input) return;
      const errMsg = validate(input.value);
      if (error) error.textContent = errMsg;
      input.classList.toggle("invalid", Boolean(errMsg));
      if (errMsg) {
        hasError = true;
        if (!firstInvalid) firstInvalid = input;
      }
    });

    if (hasError) {
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const fullName = fields.fullName.input.value.trim();
    const phone = fields.phoneNumber.input.value.trim();
    const email = fields.email.input.value.trim();
    const websiteType = fields.websiteType.input.value;
    const budget = fields.budget.input.value;
    const description = fields.description.input.value.trim();

    const message = `Hello Foxinfo Technology, I would like to discuss a website project.\n\nName: ${fullName}\nPhone: ${phone}\nEmail: ${email}\nWebsite Type: ${websiteType}\nBudget: ${budget}\nProject Details: ${description}\n\nPlease share the complete details, timeline, and final quotation. Thank you.`;

    const waUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");

    if (statusEl) {
      statusEl.hidden = false;
      statusEl.innerHTML = `Your project summary is ready! WhatsApp has been opened. If it did not open automatically, <a href="${waUrl}" target="_blank" rel="noopener noreferrer">click here to send on WhatsApp</a>.`;
    }
  });
}

/* ==========================================================================
   Modals: Service Details, Quick Selector & Legal
   ========================================================================== */
function initModals(services) {
  const serviceModal = document.getElementById("service-modal");
  const quickModal = document.getElementById("quick-modal");
  const legalModal = document.getElementById("legal-modal");

  let activeModalService = null;

  function openModal(modal) {
    if (!modal) return;
    modal.hidden = false;
    document.body.classList.add("modal-open");
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
  }

  // Service Details Modal
  const titleEl = document.getElementById("modal-service-title");
  const priceEl = document.getElementById("modal-service-price");
  const descEl = document.getElementById("modal-service-desc");
  const listEl = document.getElementById("modal-service-features");
  const buildBtn = document.getElementById("modal-build-btn");

  document.addEventListener("click", (event) => {
    const detailsBtn = event.target.closest("[data-service-details]");
    if (!detailsBtn) return;

    const serviceId = detailsBtn.getAttribute("data-service-details");
    const service = services.find((s) => s.id === serviceId);
    if (!service) return;

    activeModalService = service;
    if (titleEl) titleEl.textContent = service.name;
    if (priceEl) priceEl.textContent = `Starting at ${service.price}`;
    if (descEl) descEl.textContent = service.shortDesc;
    if (listEl) {
      listEl.innerHTML = service.details.map((d) => `<li>${escapeHtml(d)}</li>`).join("");
    }
    openModal(serviceModal);
  });

  if (buildBtn) {
    buildBtn.addEventListener("click", () => {
      if (activeModalService) {
        buildWebsite(activeModalService.name, activeModalService.price);
      }
    });
  }

  document.getElementById("close-service-modal")?.addEventListener("click", () => closeModal(serviceModal));
  document.getElementById("modal-close-secondary")?.addEventListener("click", () => closeModal(serviceModal));

  // Quick Package Selector Modal
  const openQuickTriggers = [
    document.getElementById("floating-selector-btn"),
    document.getElementById("open-quick-selector")
  ];
  openQuickTriggers.forEach((trigger) => {
    trigger?.addEventListener("click", () => openModal(quickModal));
  });

  document.getElementById("close-quick-modal")?.addEventListener("click", () => closeModal(quickModal));
  document.getElementById("quick-cancel-btn")?.addEventListener("click", () => closeModal(quickModal));
  document.getElementById("quick-continue-btn")?.addEventListener("click", () => {
    const select = document.getElementById("quick-package-select");
    if (!select || !select.value) return;
    const chosen = JSON.parse(select.value);
    closeModal(quickModal);
    buildWebsite(chosen.name, chosen.price);
  });

  // Legal Modal
  const legalTitle = document.getElementById("legal-modal-title");
  const legalBody = document.getElementById("legal-modal-body");
  const legalDocs = {
    privacy: {
      title: "Privacy Policy",
      html: `
        <p>Foxinfo Technology respects your privacy. This website is an informational and enquiry platform for website development services across India.</p>
        <h4>Information You Share</h4>
        <p>When you fill out our contact form or click a package button, the details you enter (name, phone number, email, website type, budget, and project notes) are formatted directly into a WhatsApp message to +91 7462800335.</p>
        <h4>How Information Is Used</h4>
        <p>We use your contact details solely to discuss your website project, prepare quotations, and communicate regarding requested services. We do not sell or rent client contact details to third parties.</p>
        <h4>Contact for Privacy Queries</h4>
        <p>For any questions, email us at chandankumar7033n@gmail.com or call +91 7462800335.</p>
      `
    },
    terms: {
      title: "Terms and Conditions",
      html: `
        <p>By requesting website development services from Foxinfo Technology, you agree to the following transparent project terms:</p>
        <h4>1. Starting Prices &amp; Final Quotation</h4>
        <p>All rates listed on this website represent starting development charges only in INR. Final cost depends on pages, design scope, integrations, and custom requirements agreed before project start.</p>
        <h4>2. Third-Party &amp; Recurring Costs</h4>
        <p>Domain registration, web hosting, paid themes/plugins, stock media, payment gateway fees, SMS/WhatsApp Business API fees, paid email, and marketing campaigns are billed separately unless explicitly included in a written agreement.</p>
        <h4>3. Project Delivery &amp; Support</h4>
        <p>Development timelines begin after project scope confirmation and receipt of required content/assets. Post-delivery support is provided according to the finalized package.</p>
      `
    }
  };

  document.querySelectorAll("[data-legal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const doc = legalDocs[btn.getAttribute("data-legal")];
      if (!doc) return;
      if (legalTitle) legalTitle.textContent = doc.title;
      if (legalBody) legalBody.innerHTML = doc.html;
      openModal(legalModal);
    });
  });

  document.getElementById("close-legal-modal")?.addEventListener("click", () => closeModal(legalModal));
  document.getElementById("legal-close-btn")?.addEventListener("click", () => closeModal(legalModal));

  // Backdrop click & Escape key closing
  [serviceModal, quickModal, legalModal].forEach((modal) => {
    modal?.addEventListener("click", (event) => {
      if (event.target === modal) closeModal(modal);
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      [serviceModal, quickModal, legalModal].forEach((m) => closeModal(m));
    }
  });
}

/* ==========================================================================
   Global Event Delegation for All WhatsApp Package Buttons
   ========================================================================== */
function initGlobalWhatsAppDelegation() {
  document.addEventListener("click", (event) => {
    const waTrigger = event.target.closest("[data-wa-type]");
    if (!waTrigger) return;

    if (waTrigger.tagName === "A") {
      event.preventDefault();
    }

    const type = waTrigger.getAttribute("data-wa-type");
    const price = waTrigger.getAttribute("data-wa-price");
    buildWebsite(type, price);
  });
}

function updateFooterYear() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

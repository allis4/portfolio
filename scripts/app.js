/**
 * ============================================================================
 * DARK OBSIDIAN ATELIER — INTERACTIVE PORTFOLIO CONTROLLER
 * ============================================================================
 */
(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) {
    console.error("PORTFOLIO_DATA missing. Ensure data/portfolio-data.js is loaded.");
    return;
  }

  const state = {
    activePillarId: data.atelierPillars[0]?.id || "",
    activeChapterId: data.journey[0]?.id || "",
    activeCaseId: null,
    compareMode: "final",
    platformView: "duo",
    desktopScreenIdx: 0,
    lastFocusedElement: null
  };

  /* -------------------- UTILITIES -------------------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  let toastTimer = null;
  function showToast(message) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = message;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 2600);
  }

  /* -------------------- HYDRATE PROFILE & HERO -------------------- */
  function renderProfile() {
    const p = data.profile;
    document.title = `${p.name} — ${p.role}`;
    $("#brand-monogram").textContent = p.brandMark;
    $("#brand-name").textContent = p.name;
    const footerCopy = $("#footer-copy");
    if (footerCopy) {
      footerCopy.textContent = `© ${new Date().getFullYear()} ${p.name}`;
    }

    const displayTitle = $("#hero-display-title");
    if (displayTitle && p.heroDisplayTitle) {
      displayTitle.textContent = p.heroDisplayTitle;
    }

    const bioUpper = $("#hero-bio-uppercase");
    if (bioUpper && p.heroBioUppercase) {
      bioUpper.textContent = p.heroBioUppercase;
    }

    const heroStats = $("#hero-stats");
    if (heroStats && Array.isArray(p.stats)) {
      heroStats.innerHTML = p.stats
        .map(
          (s) => `
          <div class="hero__stat">
            <dt>${escapeHtml(s.value)}</dt>
            <dd>${escapeHtml(s.label)}</dd>
          </div>`
        )
        .join("");
    }

    const emailLink = $("#contact-email-link");
    if (emailLink) {
      const emailSpan = emailLink.querySelector("span");
      if (emailSpan) emailSpan.textContent = p.email;
      else emailLink.textContent = p.email;
      emailLink.href = `mailto:${p.email}`;
    }

    const cvLink = $("#download-cv-link");
    if (cvLink && p.resumeUrl) {
      cvLink.href = p.resumeUrl;
    }

    const linkedinObj = (p.socials || []).find((s) => s.label === "LinkedIn");
    const linkedinLink = $("#footer-linkedin-link");
    if (linkedinLink && linkedinObj) {
      linkedinLink.href = linkedinObj.url;
    }
  }

  /* -------------------- MAGNETIC 3D PRODUCT DESIGN RIG -------------------- */
  function initHeroRig() {
    const zone = $("#hero-magnet-zone");
    const rig = $("#hero-rig");
    const topbar = $("#topbar");
    const heroSection = $("#top");
    if (!rig) return;

    rig.addEventListener("click", () => {
      const exploded = rig.classList.toggle("is-exploded");
      rig.setAttribute("aria-pressed", String(exploded));
      const hint = $(".rig-hint", rig);
      if (hint) {
        hint.textContent = exploded ? "Click to collapse layers" : "Click to explode layers";
      }
    });

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReduced && zone) {
      zone.addEventListener(
        "pointermove",
        (e) => {
          const rect = rig.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const dx = (e.clientX - cx) / Math.max(rect.width * 0.65, 1);
          const dy = (e.clientY - cy) / Math.max(rect.height * 0.65, 1);
          const clamp = (v, lim) => Math.max(-lim, Math.min(lim, v));

          const tx = clamp(dx * 22, 26);
          const ty = clamp(dy * 16, 20);
          const rx = 8 - clamp(dy * 10, 12);
          const ry = -10 + clamp(dx * 12, 14);

          rig.style.setProperty("--rig-tx", `${tx.toFixed(1)}px`);
          rig.style.setProperty("--rig-ty", `${ty.toFixed(1)}px`);
          rig.style.setProperty("--rig-rx", `${rx.toFixed(1)}deg`);
          rig.style.setProperty("--rig-ry", `${ry.toFixed(1)}deg`);
        },
        { passive: true }
      );

      zone.addEventListener("pointerleave", () => {
        rig.style.setProperty("--rig-tx", "0px");
        rig.style.setProperty("--rig-ty", "0px");
        rig.style.setProperty("--rig-rx", "8deg");
        rig.style.setProperty("--rig-ry", "-10deg");
      });
    }

    // Show floating pill navbar only after scrolling past the hero
    if (topbar && heroSection && "IntersectionObserver" in window) {
      const heroObs = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          const show = !entry.isIntersecting;
          topbar.classList.toggle("is-visible", show);
          topbar.setAttribute("aria-hidden", String(!show));
        },
        { threshold: 0.15 }
      );
      heroObs.observe(heroSection);
    }
  }

  /* -------------------- INTERACTIVE UI/UX EXPERIENCE -------------------- */
  function renderJourney() {
    const chapters = data.journey || [];
    if (!chapters.length) return;

    if (!chapters.some((c) => c.id === state.activeChapterId)) {
      state.activeChapterId = chapters[0].id;
    }

    const active = chapters.find((c) => c.id === state.activeChapterId) || chapters[0];

    // Rail nodes
    const rail = $("#journey-rail");
    if (rail) {
      rail.innerHTML = chapters
        .map(
          (ch) => `
          <button
            type="button"
            class="rail-node ${ch.id === active.id ? "is-active" : ""}"
            role="tab"
            aria-selected="${ch.id === active.id}"
            data-chapter-id="${escapeHtml(ch.id)}"
          >
            <span class="rail-node__year">${escapeHtml(ch.year)}</span>
            <span class="rail-node__role">${escapeHtml(ch.role)}</span>
            <span class="rail-node__company">${escapeHtml(ch.company)}</span>
          </button>`
        )
        .join("");

      $$(".rail-node", rail).forEach((btn) => {
        btn.addEventListener("click", () => {
          state.activeChapterId = btn.dataset.chapterId;
          renderJourney();
        });
      });
    }

    // Stage content
    const stage = $("#journey-stage");
    if (stage) {
      stage.innerHTML = `
        <div>
          <div class="journey-stage__meta">
            <span class="era-badge">${escapeHtml(active.era)}</span>
            <span class="mono-label">${escapeHtml(active.year)} · ${escapeHtml(active.company)}</span>
          </div>
          <h3 class="journey-stage__title">${escapeHtml(active.title)}</h3>
          <div class="mindset-box">
            <span class="mindset-box__label">MINDSET SHIFT</span>
            <div class="mindset-box__text">${escapeHtml(active.mindsetShift)}</div>
          </div>
          <p class="journey-stage__summary">${escapeHtml(active.summary)}</p>
        </div>

        <div class="journey-stage__aside">
          <div>
            <span class="mono-label">KEY MILESTONES &amp; ARTIFACTS</span>
            <ul class="highlight-list">
              ${active.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
            </ul>
          </div>
          <div>
            <span class="mono-label">CRAFT &amp; TOOLKIT</span>
            <div class="chip-row">
              ${active.tools.map((tool) => `<span class="chip">${escapeHtml(tool)}</span>`).join("")}
            </div>
          </div>
        </div>
      `;
    }
  }

  /* -------------------- CASE STUDIES GRID & DRAWER -------------------- */
  function renderPhoneMockup(src, alt, variantClass, lazy = false) {
    return `
      <div class="phone-frame ${variantClass}">
        <span class="phone-btn phone-btn--vol1" aria-hidden="true"></span>
        <span class="phone-btn phone-btn--vol2" aria-hidden="true"></span>
        <span class="phone-btn phone-btn--power" aria-hidden="true"></span>
        <div class="phone-frame__screen">
          <div class="phone-frame__notchbar" aria-hidden="true">
            <div class="phone-frame__island"></div>
          </div>
          <img src="${escapeHtml(src)}" alt="${escapeHtml(alt)}"${lazy ? ' loading="lazy"' : ""} />
        </div>
      </div>
    `;
  }

  function renderCardMedia(cs) {
    if (cs.platformMockup) {
      const m = cs.platformMockup;
      return `
        <div class="case-card__media case-card__media--mockup">
          <div class="mockup-stage">
            <div class="browser-frame browser-frame--mini">
              <div class="browser-frame__bar">
                <span class="bf-dots"><span></span><span></span><span></span></span>
                <span class="bf-url">${escapeHtml(m.desktopScreens?.[0]?.url || "web")}</span>
              </div>
              <img src="${escapeHtml(m.desktopImage)}" alt="${escapeHtml(m.desktopAlt)}" loading="lazy" />
            </div>
            ${renderPhoneMockup(m.mobileImage, m.mobileAlt, "phone-frame--mini", false)}
          </div>
          <span class="case-card__num">CASE // ${escapeHtml(cs.number)}</span>
        </div>
      `;
    }

    return `
      <div class="case-card__media">
        <img src="${escapeHtml(cs.coverImage)}" alt="${escapeHtml(cs.title)} product UI showcase" loading="lazy" />
        <span class="case-card__num">CASE // ${escapeHtml(cs.number)}</span>
      </div>
    `;
  }

  function renderCaseStudies() {
    const grid = $("#case-grid");
    grid.innerHTML = data.caseStudies
      .map(
        (cs) => `
        <article class="case-card" data-reveal>
          ${renderCardMedia(cs)}
          <div class="case-card__body">
            <div>
              <div class="case-card__meta">
                <span class="mono-label">${escapeHtml(cs.category)}</span>
                <span class="mono-label">${escapeHtml(cs.year)}</span>
              </div>
              <h3 class="case-card__title">${escapeHtml(cs.title)}</h3>
              <p class="case-card__subtitle">${escapeHtml(cs.subtitle)}</p>
            </div>

            <div class="case-card__metrics">
              ${cs.metrics
                .slice(0, 2)
                .map(
                  (m) => `
                <div>
                  <span class="metric-val">${escapeHtml(m.value)}</span>
                  <span class="metric-lbl">${escapeHtml(m.label)}</span>
                </div>`
                )
                .join("")}
            </div>

            <div class="case-card__footer">
              <button
                type="button"
                class="btn btn--sm btn--glow"
                data-open-case="${escapeHtml(cs.id)}"
              >
                <span>Read Case Study</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </article>`
      )
      .join("");

    $$("[data-open-case]", grid).forEach((btn) => {
      btn.addEventListener("click", () => openCaseDrawer(btn.dataset.openCase));
    });
  }

  function renderLowFiWireframe(cs) {
    if (cs.id === "pvna-group") {
      return `
        <div class="wf-board" aria-label="Low-fidelity wireframe of PVNA Group product discovery and 25-hotspot explorer">
          <div class="wf-frame">
            <div class="wf-topbar">
              <span class="wf-tag">[LOGO · PVNA]</span>
              <div class="wf-nav-row">
                <span class="wf-line is-short"></span>
                <span class="wf-line is-short"></span>
                <span class="wf-line is-short"></span>
                <span class="wf-pill">Segments CTA</span>
              </div>
            </div>

            <div class="wf-tabs-row">
              <span class="wf-pill is-active">Passenger</span>
              <span class="wf-pill">Two-Three Wheeler</span>
              <span class="wf-pill">Commercial</span>
              <span class="wf-pill">Tractor / Off-Road</span>
            </div>

            <div class="wf-pvna-chassis">
              <div class="wf-pvna-chassis__head">
                <span class="wf-tag">25-HOTSPOT X-RAY WIREFRAME</span>
                <span class="wf-tag">POWERTRAIN MAPPING</span>
              </div>
              <svg viewBox="0 0 420 110" fill="none" class="wf-chassis-svg" aria-hidden="true">
                <path
                  d="M42 74 L68 74 L92 44 L168 30 L276 30 L338 52 L384 58 L388 74 L352 74 M124 74 L292 74"
                  stroke="rgba(215,226,234,0.42)"
                  stroke-width="1.6"
                  stroke-dasharray="4 3"
                />
                <circle cx="96" cy="76" r="16" stroke="rgba(215,226,234,0.45)" stroke-width="1.5" stroke-dasharray="3 2" />
                <circle cx="322" cy="76" r="16" stroke="rgba(215,226,234,0.45)" stroke-width="1.5" stroke-dasharray="3 2" />
                <circle cx="118" cy="54" r="5" fill="#181c26" stroke="#bbccd7" stroke-width="1.4" />
                <circle cx="176" cy="48" r="5" fill="#181c26" stroke="#bbccd7" stroke-width="1.4" />
                <circle cx="232" cy="58" r="5" fill="#181c26" stroke="#e056d2" stroke-width="1.6" />
                <circle cx="288" cy="52" r="5" fill="#181c26" stroke="#bbccd7" stroke-width="1.4" />
                <circle cx="348" cy="64" r="5" fill="#181c26" stroke="#bbccd7" stroke-width="1.4" />
              </svg>
              <div class="wf-hotspot-callout">
                <span class="wf-tag">PIN #14 · SELECTED</span>
                <span class="wf-line is-mid"></span>
                <span class="wf-line is-short"></span>
              </div>
            </div>

            <div class="wf-tabs-row">
              <span class="wf-pill is-active">All</span>
              <span class="wf-pill">EV</span>
              <span class="wf-pill">Hybrid</span>
              <span class="wf-pill">ICE</span>
              <span class="wf-pill">Sensors</span>
            </div>

            <div class="wf-grid-3">
              <div class="wf-card">
                <div class="wf-img-x">[PART IMG]</div>
                <span class="wf-line is-mid"></span>
                <span class="wf-line is-short"></span>
              </div>
              <div class="wf-card">
                <div class="wf-img-x">[PART IMG]</div>
                <span class="wf-line is-mid"></span>
                <span class="wf-line is-short"></span>
              </div>
              <div class="wf-card">
                <div class="wf-img-x">[PART IMG]</div>
                <span class="wf-line is-mid"></span>
                <span class="wf-line is-short"></span>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    if (cs.id === "bitloom-web") {
      return `
        <div class="wf-board wf-board--dual" aria-label="Low-fidelity wireframe of Bitloom responsive desktop and mobile design">
          <div class="wf-frame">
            <div class="wf-tag wf-frame-label">DESKTOP · 1440PX WIREFRAME</div>
            <div class="wf-topbar is-pill">
              <span class="wf-tag">[BITLOOM]</span>
              <div class="wf-nav-row">
                <span class="wf-line is-short"></span>
                <span class="wf-line is-short"></span>
                <span class="wf-line is-short"></span>
              </div>
              <span class="wf-pill is-active">Audit CTA</span>
            </div>

            <div class="wf-hero-block">
              <span class="wf-tag">HERO HEADLINE + POSITIONING</span>
              <div class="wf-line is-title"></div>
              <div class="wf-line is-mid"></div>
              <div class="wf-tabs-row is-center">
                <span class="wf-pill is-active">Primary CTA</span>
                <span class="wf-pill">Secondary</span>
              </div>
            </div>

            <div class="wf-grid-4">
              <div class="wf-stat-box"><span class="wf-tag">50+</span><span class="wf-line is-short"></span></div>
              <div class="wf-stat-box"><span class="wf-tag">98%</span><span class="wf-line is-short"></span></div>
              <div class="wf-stat-box"><span class="wf-tag">12+</span><span class="wf-line is-short"></span></div>
              <div class="wf-stat-box"><span class="wf-tag">24/7</span><span class="wf-line is-short"></span></div>
            </div>

            <div class="wf-grid-2">
              <div class="wf-card">
                <div class="wf-card-head"><span class="wf-icon-x"></span><span class="wf-tag">Automation</span></div>
                <span class="wf-line is-mid"></span>
                <span class="wf-line is-short"></span>
              </div>
              <div class="wf-card">
                <div class="wf-card-head"><span class="wf-icon-x"></span><span class="wf-tag">AI Assistants</span></div>
                <span class="wf-line is-mid"></span>
                <span class="wf-line is-short"></span>
              </div>
              <div class="wf-card">
                <div class="wf-card-head"><span class="wf-icon-x"></span><span class="wf-tag">Analytics</span></div>
                <span class="wf-line is-mid"></span>
                <span class="wf-line is-short"></span>
              </div>
              <div class="wf-card">
                <div class="wf-card-head"><span class="wf-icon-x"></span><span class="wf-tag">Data Intel</span></div>
                <span class="wf-line is-mid"></span>
                <span class="wf-line is-short"></span>
              </div>
            </div>
          </div>

          <div class="wf-frame wf-frame--mobile">
            <div class="wf-tag wf-frame-label">MOBILE · 390PX</div>
            <div class="wf-topbar is-pill">
              <span class="wf-tag">[BL]</span>
              <span class="wf-pill">[☰]</span>
            </div>
            <div class="wf-hero-block">
              <div class="wf-line is-title"></div>
              <div class="wf-line is-mid"></div>
              <span class="wf-pill is-active">Audit CTA</span>
            </div>
            <div class="wf-grid-2">
              <div class="wf-stat-box"><span class="wf-tag">50+</span></div>
              <div class="wf-stat-box"><span class="wf-tag">98%</span></div>
              <div class="wf-stat-box"><span class="wf-tag">12+</span></div>
              <div class="wf-stat-box"><span class="wf-tag">24/7</span></div>
            </div>
            <div class="wf-stack">
              <div class="wf-card"><span class="wf-tag">Creatio Stack</span><span class="wf-line is-mid"></span></div>
              <div class="wf-card"><span class="wf-tag">Why Bitloom</span><span class="wf-line is-mid"></span></div>
            </div>
          </div>
        </div>
      `;
    }

    // Case 03: Royal Palace Website & Mobile Ordering WebApp
    return `
      <div class="wf-board wf-board--dual" aria-label="Low-fidelity wireframe of Royal Palace website and mobile ordering app">
        <div class="wf-frame">
          <div class="wf-tag wf-frame-label">WEBSITE · CATERING &amp; STORY</div>
          <div class="wf-topbar">
            <span class="wf-tag">[ROYAL PALACE]</span>
            <div class="wf-nav-row">
              <span class="wf-line is-short"></span>
              <span class="wf-line is-short"></span>
              <span class="wf-line is-short"></span>
            </div>
          </div>

          <div class="wf-grid-2 is-hero-split">
            <div class="wf-stack">
              <span class="wf-tag">HERITAGE HEADLINE</span>
              <div class="wf-line is-title"></div>
              <div class="wf-line is-mid"></div>
              <span class="wf-pill is-active">Explore Packages</span>
            </div>
            <div class="wf-img-x is-arch">[MIHRAB ARCH IMG]</div>
          </div>

          <div class="wf-tag" style="margin-top:0.1rem">CATERING TIER MATRIX</div>
          <div class="wf-grid-3">
            <div class="wf-card">
              <span class="wf-tag">Bronze $25</span>
              <span class="wf-line is-mid"></span>
              <span class="wf-line is-short"></span>
              <span class="wf-pill">Select</span>
            </div>
            <div class="wf-card is-highlighted">
              <span class="wf-tag">Silver $35</span>
              <span class="wf-line is-mid"></span>
              <span class="wf-line is-short"></span>
              <span class="wf-pill is-active">Select</span>
            </div>
            <div class="wf-card">
              <span class="wf-tag">Gold $50</span>
              <span class="wf-line is-mid"></span>
              <span class="wf-line is-short"></span>
              <span class="wf-pill">Select</span>
            </div>
          </div>
        </div>

        <div class="wf-frame wf-frame--mobile">
          <div class="wf-tag wf-frame-label">WEBAPP · ORDERING</div>
          <div class="wf-tabs-row">
            <span class="wf-pill is-active">Delivery</span>
            <span class="wf-pill">Pickup</span>
          </div>
          <div class="wf-line is-search"></div>
          <div class="wf-tabs-row">
            <span class="wf-pill is-active">Appetizers</span>
            <span class="wf-pill">Curries</span>
          </div>
          <div class="wf-stack">
            <div class="wf-dish-row">
              <div class="wf-img-x is-thumb">[IMG]</div>
              <div class="wf-dish-meta">
                <span class="wf-line is-mid"></span>
                <span class="wf-tag">[Veg] Spice Bar</span>
              </div>
              <span class="wf-pill">+Add</span>
            </div>
            <div class="wf-dish-row">
              <div class="wf-img-x is-thumb">[IMG]</div>
              <div class="wf-dish-meta">
                <span class="wf-line is-mid"></span>
                <span class="wf-tag">[Spice Slider]</span>
              </div>
              <span class="wf-pill">+Add</span>
            </div>
          </div>
          <div class="wf-cart-bar">
            <span class="wf-tag">2 ITEMS</span>
            <span class="wf-pill is-active">CART →</span>
          </div>
        </div>
      </div>
    `;
  }

  function renderDrawerCompareVisual(cs) {
    const isFinal = state.compareMode === "final";
    if (!isFinal) {
      return `
        <div class="compare-visual">
          <span class="mono-label">WIREFRAME // LOW-FIDELITY BLUEPRINT</span>
          <h4 style="margin:0.35rem 0 0.25rem">${escapeHtml(cs.wireframeNotes.beforeTitle)}</h4>
          <p style="margin:0;font-size:0.86rem;color:var(--ink-muted)">${escapeHtml(
            cs.wireframeNotes.beforeDesc
          )}</p>
          ${renderLowFiWireframe(cs)}
        </div>
      `;
    }

    return `
      <div class="compare-visual is-final">
        <span class="mono-label" style="color:var(--accent)">FINAL UI // SHIPPED DESIGN SYSTEM</span>
        <h4 style="margin:0.35rem 0 0.25rem">${escapeHtml(cs.wireframeNotes.afterTitle)}</h4>
        <p style="margin:0;font-size:0.86rem;color:var(--ink-muted)">${escapeHtml(
          cs.wireframeNotes.afterDesc
        )}</p>
        ${
          cs.finalUiImage
            ? `<img class="compare-img" src="${escapeHtml(cs.finalUiImage)}" alt="${escapeHtml(
                cs.title
              )} final UI screen" />`
            : `<div class="final-ui-preview">
                <div class="final-ui-card">
                  <span class="mono-label">PRIMARY SIGNAL</span>
                  <div style="font-size:1.25rem;font-weight:600;margin-top:0.25rem;color:var(--accent)">
                    ${escapeHtml(cs.metrics[0]?.value || "")}
                  </div>
                  <div style="font-size:0.8rem;color:var(--ink-muted)">${escapeHtml(
                    cs.metrics[0]?.label || ""
                  )}</div>
                </div>
                <div class="final-ui-card">
                  <span class="mono-label">SECONDARY IMPACT</span>
                  <div style="font-size:1.25rem;font-weight:600;margin-top:0.25rem">
                    ${escapeHtml(cs.metrics[1]?.value || "")}
                  </div>
                  <div style="font-size:0.8rem;color:var(--ink-muted)">${escapeHtml(
                    cs.metrics[1]?.label || ""
                  )}</div>
                </div>
              </div>`
        }
      </div>
    `;
  }

  function renderDrawerPlatformStage(cs) {
    const pm = cs.platformMockup;
    if (!pm) return "";

    if (state.platformView === "desktop") {
      const screens = pm.desktopScreens || [];
      return `
        <div class="platform-desktop-stack">
          ${screens
            .map(
              (s, i) => `
            <figure class="desktop-stack-item">
              <div class="browser-frame browser-frame--drawer">
                <div class="browser-frame__bar">
                  <span class="bf-dots"><span></span><span></span><span></span></span>
                  <span class="bf-url">${escapeHtml(s.url || "desktop")}</span>
                  <span class="mono-label" style="font-size:0.62rem">0${i + 1} · ${escapeHtml(
                    s.label
                  )}</span>
                </div>
                <img src="${escapeHtml(s.src)}" alt="${escapeHtml(s.label)}" />
              </div>
            </figure>`
            )
            .join("")}
        </div>
      `;
    }

    if (state.platformView === "mobile") {
      if (pm.mobileStudioImage) {
        return `
          <figure class="mobile-studio-figure">
            <img
              class="mobile-studio-img"
              src="${escapeHtml(pm.mobileStudioImage)}"
              alt="${escapeHtml(pm.mobileStudioAlt || "Mobile 2-screen 3D studio mockup")}"
            />
            <figcaption class="mono-label">TECH STACK &amp; WHY BITLOOM · 3D STUDIO MOCKUP</figcaption>
          </figure>
        `;
      }
      const mScreens = pm.mobileScreens || [];
      return `
        <div class="mobile-trio mobile-trio--studio">
          ${mScreens
            .map(
              (ms) => `
            <figure class="mobile-trio__item">
              ${renderPhoneMockup(ms.src, ms.label, "phone-frame--trio")}
              <figcaption class="mono-label">${escapeHtml(ms.label)}</figcaption>
            </figure>`
            )
            .join("")}
        </div>
      `;
    }

    // Default: "duo" (Desktop + Mobile studio composition)
    return `
      <div class="mockup-stage mockup-stage--drawer">
        <div class="browser-frame browser-frame--duo">
          <div class="browser-frame__bar">
            <span class="bf-dots"><span></span><span></span><span></span></span>
            <span class="bf-url">${escapeHtml(pm.desktopScreens?.[0]?.url || "web")}</span>
            <span class="mono-label" style="font-size:0.6rem">DESKTOP</span>
          </div>
          <img src="${escapeHtml(pm.desktopImage)}" alt="${escapeHtml(pm.desktopAlt)}" />
        </div>
        ${renderPhoneMockup(pm.mobileImage, pm.mobileAlt, "phone-frame--duo")}
      </div>
    `;
  }

  function renderCaseDrawerBody() {
    const idx = data.caseStudies.findIndex((c) => c.id === state.activeCaseId);
    const cs = data.caseStudies[idx];
    if (!cs) return;

    const prev = data.caseStudies[(idx - 1 + data.caseStudies.length) % data.caseStudies.length];
    const next = data.caseStudies[(idx + 1) % data.caseStudies.length];

    $("#drawer-kicker").textContent = `CASE STUDY // ${cs.number} · ${cs.category}`;
    const body = $("#drawer-body");
    body.scrollTop = 0;
    $("#drawer-progress-bar").style.width = "0%";

    body.innerHTML = `
      <div>
        <span class="eyebrow">${escapeHtml(cs.year)} · ${escapeHtml(cs.role)}</span>
        <h2 class="drawer__title" id="drawer-title">${escapeHtml(cs.title)}</h2>
        <p style="margin:0;color:var(--ink-muted);font-size:1.05rem">${escapeHtml(cs.subtitle)}</p>
      </div>

      ${
        cs.platformMockup
          ? `<div class="platform-box">
              <div class="platform-box__head">
                <div>
                  <span class="mono-label">CROSS-PLATFORM MOCKUPS</span>
                  <strong style="display:block;font-size:0.96rem;margin-top:0.15rem">${escapeHtml(
                    cs.platformMockup.platformHeadline || "Desktop (1440px) & Mobile (390px) Experience"
                  )}</strong>
                </div>
                <div class="segmented" role="group" aria-label="Switch platform mockup view">
                  <button type="button" class="seg-btn ${
                    state.platformView === "duo" ? "is-active" : ""
                  }" data-platform-view="duo">Duo</button>
                  <button type="button" class="seg-btn ${
                    state.platformView === "desktop" ? "is-active" : ""
                  }" data-platform-view="desktop">${escapeHtml(
                    cs.platformMockup.desktopTabLabel || "Desktop"
                  )}</button>
                  <button type="button" class="seg-btn ${
                    state.platformView === "mobile" ? "is-active" : ""
                  }" data-platform-view="mobile">${escapeHtml(
                    cs.platformMockup.mobileTabLabel ||
                      (cs.platformMockup.mobileStudioImage ? "Mobile (2× 3D)" : "Mobile (3×)")
                  )}</button>
                </div>
              </div>
              <div id="drawer-platform-slot">${renderDrawerPlatformStage(cs)}</div>
            </div>`
          : `<img class="drawer__hero-img" src="${escapeHtml(cs.coverImage)}" alt="${escapeHtml(cs.title)} showcase" />`
      }

      <div class="drawer__meta-grid">
        <div><span class="mono-label">ROLE</span><strong>${escapeHtml(cs.role)}</strong></div>
        <div><span class="mono-label">TIMELINE</span><strong>${escapeHtml(cs.timeline)}</strong></div>
        <div><span class="mono-label">SQUAD</span><strong>${escapeHtml(cs.team)}</strong></div>
        <div><span class="mono-label">HEADLINE</span><strong style="color:var(--accent)">${escapeHtml(
          cs.metrics[0]?.value + " " + cs.metrics[0]?.label
        )}</strong></div>
      </div>

      <section class="drawer-section">
        <span class="mono-label">01 · CONTEXT &amp; FRICTION</span>
        <h3>The Problem</h3>
        <p>${escapeHtml(cs.overview)}</p>
      </section>

      <section class="drawer-section">
        <span class="mono-label">02 · USER RESEARCH</span>
        <h3>Key Discovery Insights</h3>
        <div class="insight-grid">
          ${cs.researchInsights
            .map(
              (ins) => `
            <div class="insight-card">
              <h4>${escapeHtml(ins.title)}</h4>
              <p>${escapeHtml(ins.detail)}</p>
            </div>`
            )
            .join("")}
        </div>
      </section>

      ${
        cs.quote
          ? `<figure class="drawer-quote">
              <blockquote>“${escapeHtml(cs.quote.text)}”</blockquote>
              <cite>— ${escapeHtml(cs.quote.author)}</cite>
            </figure>`
          : ""
      }

      <section class="drawer-section">
        <div class="compare-box">
          <div class="compare-box__head">
            <div>
              <span class="mono-label">03 · EVOLUTION</span>
              <h3 style="margin:0.2rem 0 0">Wireframe vs. Shipped Craft</h3>
            </div>
            <div class="segmented" role="group" aria-label="Toggle wireframe and final UI">
              <button type="button" class="seg-btn ${
                state.compareMode === "wireframe" ? "is-active" : ""
              }" data-compare="wireframe">V1 Wireframe</button>
              <button type="button" class="seg-btn ${
                state.compareMode === "final" ? "is-active" : ""
              }" data-compare="final">Final UI</button>
            </div>
          </div>
          <div id="drawer-compare-slot">${renderDrawerCompareVisual(cs)}</div>
        </div>
      </section>

      <section class="drawer-section">
        <span class="mono-label">04 · ARCHITECTURE &amp; CRAFT</span>
        <h3>Product Design Decisions</h3>
        <ul class="highlight-list">
          ${cs.decisions.map((d) => `<li>${escapeHtml(d)}</li>`).join("")}
        </ul>
      </section>

      <section class="drawer-section">
        <span class="mono-label">05 · MEASURED OUTCOME</span>
        <h3>Impact</h3>
        <p>${escapeHtml(cs.outcome)}</p>
      </section>

      <div class="drawer__nav-footer">
        <button type="button" class="btn btn--sm btn--ghost" data-switch-case="${escapeHtml(prev.id)}">
          ← ${escapeHtml(prev.title)}
        </button>
        <button type="button" class="btn btn--sm btn--glow" data-switch-case="${escapeHtml(next.id)}">
          ${escapeHtml(next.title)} →
        </button>
      </div>
    `;

    $$("[data-platform-view]", body).forEach((btn) => {
      btn.addEventListener("click", () => {
        state.platformView = btn.dataset.platformView;
        $$("[data-platform-view]", body).forEach((b) =>
          b.classList.toggle("is-active", b.dataset.platformView === state.platformView)
        );
        $("#drawer-platform-slot").innerHTML = renderDrawerPlatformStage(cs);
      });
    });

    $$("[data-compare]", body).forEach((btn) => {
      btn.addEventListener("click", () => {
        state.compareMode = btn.dataset.compare;
        $$("[data-compare]", body).forEach((b) =>
          b.classList.toggle("is-active", b.dataset.compare === state.compareMode)
        );
        $("#drawer-compare-slot").innerHTML = renderDrawerCompareVisual(cs);
      });
    });

    $$("[data-switch-case]", body).forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeCaseId = btn.dataset.switchCase;
        state.compareMode = "final";
        state.platformView = "duo";
        state.desktopScreenIdx = 0;
        renderCaseDrawerBody();
      });
    });
  }

  function openCaseDrawer(caseId) {
    state.lastFocusedElement = document.activeElement;
    state.activeCaseId = caseId;
    state.compareMode = "final";
    state.platformView = "duo";
    state.desktopScreenIdx = 0;
    renderCaseDrawerBody();

    const backdrop = $("#case-drawer");
    backdrop.hidden = false;
    backdrop.setAttribute("aria-hidden", "false");
    requestAnimationFrame(() => {
      backdrop.classList.add("is-open");
      $(".drawer", backdrop).focus();
    });
    document.body.style.overflow = "hidden";
  }

  function closeCaseDrawer() {
    const backdrop = $("#case-drawer");
    if (backdrop.hidden) return;
    backdrop.classList.remove("is-open");
    backdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    setTimeout(() => {
      backdrop.hidden = true;
      if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === "function") {
        state.lastFocusedElement.focus();
      }
    }, 260);
  }

  function bindDrawer() {
    $("#drawer-close").addEventListener("click", closeCaseDrawer);
    $("#case-drawer").addEventListener("click", (e) => {
      if (e.target.id === "case-drawer") closeCaseDrawer();
    });
    $("#drawer-body").addEventListener("scroll", (e) => {
      const el = e.target;
      const max = el.scrollHeight - el.clientHeight;
      const pct = max > 0 ? Math.min(100, (el.scrollTop / max) * 100) : 0;
      $("#drawer-progress-bar").style.width = `${pct}%`;
    });
  }

  /* -------------------- COMMAND PALETTE (⌘K / CTRL+K) -------------------- */
  function getCommands() {
    const items = [
      { label: "Go to Top / Hero", tag: "Section", run: () => location.assign("#top") },
      { label: "Explore UI/UX Experience", tag: "Section", run: () => location.assign("#experience") },
      { label: "View Product Case Studies", tag: "Section", run: () => location.assign("#work") },
      { label: "Explore 5-Step Design Process", tag: "Section", run: () => location.assign("#process") },
      { label: "Read About Me & Skills", tag: "Section", run: () => location.assign("#about") },
      { label: "Contact & Links Footer", tag: "Footer", run: () => location.assign("#contact") },
      {
        label: `Compose Email (${data.profile.email})`,
        tag: "Email",
        run: () => {
          window.location.href = `mailto:${data.profile.email}`;
        }
      },
      {
        label: "Download CV (PDF)",
        tag: "CV",
        run: () => $("#download-cv-link")?.click()
      }
    ];

    data.caseStudies.forEach((cs) => {
      items.push({
        label: `Case Study: ${cs.title}`,
        tag: cs.year,
        run: () => openCaseDrawer(cs.id)
      });
    });

    data.journey.forEach((ch) => {
      items.push({
        label: `Experience: ${ch.year} — ${ch.role}`,
        tag: ch.company,
        run: () => {
          state.activeChapterId = ch.id;
          renderJourney();
          location.assign("#experience");
        }
      });
    });

    return items;
  }

  function openCmdPalette() {
    state.lastFocusedElement = document.activeElement;
    const backdrop = $("#cmd-palette");
    backdrop.hidden = false;
    backdrop.setAttribute("aria-hidden", "false");
    const input = $("#cmd-input");
    input.value = "";
    renderCmdList("");
    input.focus();
  }

  function closeCmdPalette() {
    const backdrop = $("#cmd-palette");
    if (backdrop.hidden) return;
    backdrop.hidden = true;
    backdrop.setAttribute("aria-hidden", "true");
    if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === "function") {
      state.lastFocusedElement.focus();
    }
  }

  function renderCmdList(query) {
    const q = query.trim().toLowerCase();
    const list = $("#cmd-list");
    const matches = getCommands().filter(
      (cmd) => cmd.label.toLowerCase().includes(q) || cmd.tag.toLowerCase().includes(q)
    );

    if (!matches.length) {
      list.innerHTML = `<li class="cmd-item"><span class="mono-label">No matching destination</span></li>`;
      return;
    }

    list.innerHTML = matches
      .map(
        (cmd, i) => `
        <li>
          <button type="button" class="cmd-item ${i === 0 ? "is-selected" : ""}" data-cmd-idx="${i}">
            <span class="cmd-item__title">${escapeHtml(cmd.label)}</span>
            <span class="mono-label">${escapeHtml(cmd.tag)}</span>
          </button>
        </li>`
      )
      .join("");

    $$("[data-cmd-idx]", list).forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosen = matches[Number(btn.dataset.cmdIdx)];
        closeCmdPalette();
        chosen.run();
      });
    });
  }

  function bindCommandPalette() {
    const cmdTrigger = $("#open-cmd-palette");
    if (cmdTrigger) cmdTrigger.addEventListener("click", openCmdPalette);

    const goTopBtn = $("#go-to-top-btn");
    if (goTopBtn) {
      goTopBtn.addEventListener("click", (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    $("#cmd-palette").addEventListener("click", (e) => {
      if (e.target.id === "cmd-palette") closeCmdPalette();
    });
    $("#cmd-input").addEventListener("input", (e) => renderCmdList(e.target.value));
    $("#cmd-input").addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        const first = $("#cmd-list .cmd-item[data-cmd-idx]");
        if (first) first.click();
      }
    });

    document.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if ($("#cmd-palette").hidden) openCmdPalette();
        else closeCmdPalette();
      } else if (e.key === "Escape") {
        closeCmdPalette();
        closeCaseDrawer();
      }
    });
  }

  /* -------------------- AMBIENT MOTION & REVEAL -------------------- */
  function initCursorAndReveals() {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReduced) {
      window.addEventListener(
        "pointermove",
        (e) => {
          document.documentElement.style.setProperty("--cursor-x", `${e.clientX}px`);
          document.documentElement.style.setProperty("--cursor-y", `${e.clientY}px`);
        },
        { passive: true }
      );
    }

    if ("IntersectionObserver" in window && !prefersReduced) {
      document.documentElement.classList.add("reveal-ready");
      const revealEls = $$("[data-reveal]");
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
      );
      revealEls.forEach((el) => observer.observe(el));

      // Also reveal elements already above/within viewport after anchor jumps
      const sweepPassedReveals = () => {
        const cutoff = window.innerHeight * 1.05;
        revealEls.forEach((el) => {
          if (!el.classList.contains("is-visible") && el.getBoundingClientRect().top < cutoff) {
            el.classList.add("is-visible");
            observer.unobserve(el);
          }
        });
      };
      window.addEventListener("hashchange", () => setTimeout(sweepPassedReveals, 80));
      window.addEventListener("scroll", sweepPassedReveals, { passive: true });
    } else {
      $$("[data-reveal]").forEach((el) => el.classList.add("is-visible"));
    }

    // Highlight active section in top nav
    if ("IntersectionObserver" in window) {
      const navLinks = $$(".nav__link");
      const sectionObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
            });
          });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );
      ["experience", "work", "process", "about", "contact"].forEach((id) => {
        const sec = document.getElementById(id);
        if (sec) sectionObs.observe(sec);
      });
    }
  }

  /* -------------------- ABOUT ME SECTION -------------------- */
  function renderAboutSkills() {
    const ab = data.about;
    const listEl = $("#about-skills-list");
    if (!ab || !listEl) return;

    const groups = ab.skillGroups || [];
    listEl.innerHTML = groups
      .map(
        (g) => `
        <div class="skill-group">
          <span class="mono-label skill-group__label">${escapeHtml(g.label)}</span>
          <p class="skill-group__items">${g.items
            .map((item) => `<span>${escapeHtml(item)}</span>`)
            .join(' <span class="skill-sep" aria-hidden="true">·</span> ')}</p>
        </div>`
      )
      .join("");
  }

  function renderAboutSection() {
    const ab = data.about;
    if (!ab) return;

    const leadEl = $("#about-title-lead");
    const accentEl = $("#about-title-accent");
    const roleEl = $("#about-role-line");
    const avatarEl = $("#about-avatar-img");
    const bioEl = $("#about-bio");
    const factsEl = $("#about-facts");
    const focusEl = $("#about-focus-grid");

    if (leadEl) leadEl.textContent = ab.titleLead;
    if (accentEl) accentEl.textContent = ab.titleAccent;
    if (roleEl && data.profile?.role) roleEl.textContent = data.profile.role;
    if (avatarEl && ab.avatarImage) {
      avatarEl.src = ab.avatarImage;
      avatarEl.alt = ab.avatarAlt || "Portrait placeholder";
    }
    if (bioEl) bioEl.textContent = ab.bio;

    if (factsEl) {
      factsEl.innerHTML = ab.facts
        .map(
          (f) => `
          <div class="about-fact">
            <dt class="mono-label">${escapeHtml(f.label)}</dt>
            <dd>${escapeHtml(f.value)}</dd>
          </div>`
        )
        .join("");
    }

    if (focusEl) {
      focusEl.innerHTML = ab.focusAreas
        .map(
          (fa) => `
          <button type="button" class="focus-card" data-focus-case="${escapeHtml(fa.caseId)}">
            <div class="focus-card__head">
              <strong class="focus-card__title">${escapeHtml(fa.title)}</strong>
              <span class="mono-label focus-card__kicker">${escapeHtml(fa.kicker)}</span>
            </div>
            <span class="focus-card__desc">${escapeHtml(fa.desc)}</span>
          </button>`
        )
        .join("");

      $$("[data-focus-case]", focusEl).forEach((btn) => {
        btn.addEventListener("click", () => openCaseDrawer(btn.dataset.focusCase));
      });
    }

    renderAboutSkills();
  }

  /* -------------------- PROCESS FIDELITY MACHINE -------------------- */
  function initProcessFidelityMachine() {
    const stepsRoot = $("#fm-steps");
    const machine = $("#fm-machine");
    if (!stepsRoot || !machine) return;

    const STEP_META = [
      { label: "V1 · RESEARCH", pct: "FIDELITY 10%" },
      { label: "PRODUCT-CARD · V2 · SKETCH", pct: "FIDELITY 25%" },
      { label: "PRODUCT-CARD · V3 · WIREFRAME", pct: "FIDELITY 50%" },
      { label: "PRODUCT-CARD · V4 · HI-FI", pct: "FIDELITY 75%" },
      { label: "PRODUCT-CARD · V5 · PROTOTYPE", pct: "FIDELITY 100%" }
    ];

    const stepEls = $$(".fm-step", stepsRoot);
    const layerEls = $$("[data-fm-layer]", machine);
    const scanEl = $("#fm-scan");
    const metaLabel = $("#fm-meta-label");
    const metaPct = $("#fm-meta-pct");
    const hifiCard = $("#fm-hifi-card");
    const protoSwitch = $("#fm-proto-switch");
    const protoCta = $("#fm-proto-cta");
    const protoToast = $("#fm-proto-toast");
    let currentStep = 0;
    let toastTimer = null;

    function setStep(nextIdx, animateScan = true) {
      if (nextIdx < 0 || nextIdx >= STEP_META.length) return;
      currentStep = nextIdx;
      machine.dataset.activeStep = String(nextIdx);

      stepEls.forEach((el, i) => {
        const isActive = i === nextIdx;
        const isDone = i <= nextIdx;
        el.classList.toggle("is-active", isActive);
        const btn = $(".fm-step__head", el);
        const bar = $(".fm-step__bar i", el);
        if (btn) {
          btn.setAttribute("aria-selected", String(isActive));
          if (isActive) btn.setAttribute("aria-current", "step");
          else btn.removeAttribute("aria-current");
        }
        if (bar) {
          bar.style.transform = `scaleX(${isDone ? 1 : 0})`;
        }
      });

      // Stages 3 (Hi-fi) and 4 (Prototype) share layer 3 with prototype motion modifiers
      const targetLayer = nextIdx >= 3 ? 3 : nextIdx;
      layerEls.forEach((layer) => {
        layer.classList.toggle("is-visible", Number(layer.dataset.fmLayer) === targetLayer);
      });

      if (hifiCard) {
        const isProto = nextIdx === 4;
        hifiCard.classList.toggle("is-prototype", isProto);
        if (protoSwitch) {
          protoSwitch.classList.toggle("is-on", isProto);
          protoSwitch.setAttribute("aria-checked", String(isProto));
        }
      }

      if (metaLabel) metaLabel.textContent = STEP_META[nextIdx].label;
      if (metaPct) metaPct.textContent = STEP_META[nextIdx].pct;

      if (animateScan && scanEl) {
        scanEl.classList.remove("is-sweeping");
        void scanEl.offsetWidth;
        scanEl.classList.add("is-sweeping");
      }
    }

    $$("[data-fm-go]", stepsRoot).forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.fmGo);
        setStep(idx, idx !== currentStep);
      });
    });

    if (protoSwitch) {
      protoSwitch.addEventListener("click", () => {
        const nextOn = !protoSwitch.classList.contains("is-on");
        protoSwitch.classList.toggle("is-on", nextOn);
        protoSwitch.setAttribute("aria-checked", String(nextOn));
      });
    }

    if (protoCta && protoToast) {
      protoCta.addEventListener("click", () => {
        protoToast.hidden = false;
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
          protoToast.hidden = true;
        }, 2200);
      });
    }

    setStep(0, false);
  }

  /* -------------------- BOOT -------------------- */
  renderProfile();
  initHeroRig();
  renderJourney();
  renderCaseStudies();
  initProcessFidelityMachine();
  renderAboutSection();
  bindDrawer();
  bindCommandPalette();
  initCursorAndReveals();
})();

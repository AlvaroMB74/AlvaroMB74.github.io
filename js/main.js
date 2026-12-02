/**
 * Motor visual y renderizado del Lab de Álvaro Martínez
 * - Renderizado dinámico de las 3 categorías desde LAB_PROJECTS
 * - Fondo orgánico fluido en Canvas con cambio de tono según capítulo
 * - Parallax suave en scroll + spotlight hover + revelación progresiva
 */

(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* =========================================================================
     1. ILUSTRACIONES SVG GENERATIVAS / ABSTRACTAS POR PROYECTO
     ========================================================================= */
  const VISUALS = {
    cyanotype: `
      <svg viewBox="0 0 420 260" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="cyGlow" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.45"/>
            <stop offset="60%" stop-color="#0284c7" stop-opacity="0.14"/>
            <stop offset="100%" stop-color="#0284c7" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="210" cy="130" r="115" fill="url(#cyGlow)"/>
        <g stroke="#7dd3fc" stroke-opacity="0.55" stroke-width="1.2">
          <circle cx="210" cy="130" r="96"/>
          <circle cx="210" cy="130" r="72" stroke-dasharray="4 6"/>
          <circle cx="210" cy="130" r="48"/>
          <circle cx="162" cy="130" r="48" stroke-opacity="0.38"/>
          <circle cx="258" cy="130" r="48" stroke-opacity="0.38"/>
          <circle cx="210" cy="82" r="48" stroke-opacity="0.38"/>
          <circle cx="210" cy="178" r="48" stroke-opacity="0.38"/>
          <polygon points="210,34 293,178 127,178" stroke="#e0f2fe" stroke-opacity="0.4"/>
          <polygon points="210,226 293,82 127,82" stroke="#38bdf8" stroke-opacity="0.4"/>
        </g>
        <circle cx="210" cy="130" r="6" fill="#e0f2fe"/>
      </svg>
    `,
    neural: `
      <svg viewBox="0 0 360 150" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <g stroke="#38bdf8" stroke-opacity="0.32" stroke-width="1.3">
          <path d="M55 40 C120 40, 130 75, 180 75 C230 75, 240 35, 305 35"/>
          <path d="M55 110 C120 110, 130 75, 180 75 C230 75, 240 115, 305 115"/>
          <path d="M55 75 L305 75" stroke-dasharray="4 5"/>
          <path d="M115 35 L180 115 L245 35" stroke="#818cf8" stroke-opacity="0.45"/>
        </g>
        <g fill="#bae6fd">
          <circle cx="55" cy="40" r="4.5"/><circle cx="55" cy="75" r="4.5"/><circle cx="55" cy="110" r="4.5"/>
          <circle cx="180" cy="75" r="7" fill="#38bdf8"/>
          <circle cx="180" cy="115" r="4" fill="#818cf8"/>
          <circle cx="305" cy="35" r="4.5"/><circle cx="305" cy="75" r="4.5"/><circle cx="305" cy="115" r="4.5"/>
        </g>
      </svg>
    `,
    mental: `
      <svg viewBox="0 0 360 150" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M20 95 Q70 25 125 80 T235 65 T340 45" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M20 112 Q85 65 145 100 T265 82 T340 70" stroke="#818cf8" stroke-opacity="0.45" stroke-width="1.5" stroke-dasharray="5 6"/>
        <g font-family="JetBrains Mono, monospace" font-size="13" fill="#bae6fd" fill-opacity="0.72">
          <text x="58" y="45">× 7</text>
          <text x="166" y="42">+ 24</text>
          <text x="275" y="108">÷ 3</text>
        </g>
        <circle cx="125" cy="80" r="5" fill="#e0f2fe"/>
        <circle cx="235" cy="65" r="5" fill="#38bdf8"/>
      </svg>
    `,
    fractions: `
      <svg viewBox="0 0 360 150" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="120" cy="75" r="42" stroke="#38bdf8" stroke-opacity="0.35" stroke-width="2"/>
        <path d="M120 75 L120 33 A42 42 0 0 1 162 75 Z" fill="#38bdf8" fill-opacity="0.42"/>
        <path d="M120 75 L162 75 A42 42 0 0 1 120 117 Z" fill="#818cf8" fill-opacity="0.28"/>
        <line x1="78" y1="75" x2="162" y2="75" stroke="#bae6fd" stroke-opacity="0.4"/>
        <line x1="120" y1="33" x2="120" y2="117" stroke="#bae6fd" stroke-opacity="0.4"/>
        <g stroke="#7dd3fc" stroke-opacity="0.55" stroke-width="1.4">
          <rect x="200" y="48" width="110" height="18" rx="9"/>
          <rect x="200" y="48" width="55" height="18" rx="9" fill="#38bdf8" fill-opacity="0.38"/>
          <rect x="200" y="84" width="110" height="18" rx="9"/>
          <rect x="200" y="84" width="82" height="18" rx="9" fill="#818cf8" fill-opacity="0.38"/>
        </g>
      </svg>
    `,
    finance: `
      <svg viewBox="0 0 360 150" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="44" y="34" width="14" height="82" rx="7" fill="#38bdf8" fill-opacity="0.75"/>
        <path d="M58 50 C128 50, 146 42, 224 42" stroke="#34d399" stroke-opacity="0.7" stroke-width="14" stroke-linecap="round"/>
        <path d="M58 76 C128 76, 152 82, 224 82" stroke="#38bdf8" stroke-opacity="0.55" stroke-width="10" stroke-linecap="round"/>
        <path d="M58 102 C128 102, 152 114, 224 114" stroke="#818cf8" stroke-opacity="0.5" stroke-width="8" stroke-linecap="round"/>
        <rect x="234" y="30" width="84" height="24" rx="8" fill="#34d399" fill-opacity="0.16" stroke="#34d399" stroke-opacity="0.5"/>
        <rect x="234" y="70" width="62" height="22" rx="8" fill="#38bdf8" fill-opacity="0.14" stroke="#38bdf8" stroke-opacity="0.45"/>
        <rect x="234" y="104" width="46" height="20" rx="8" fill="#818cf8" fill-opacity="0.14" stroke="#818cf8" stroke-opacity="0.45"/>
        <text x="276" y="46" font-family="JetBrains Mono, monospace" font-size="11" fill="#a7f3d0" text-anchor="middle">NETO</text>
      </svg>
    `,
    quadratic: `
      <svg viewBox="0 0 360 150" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <line x1="36" y1="112" x2="324" y2="112" stroke="#94a3b8" stroke-opacity="0.28" stroke-width="1.2"/>
        <line x1="180" y1="18" x2="180" y2="136" stroke="#a78bfa" stroke-opacity="0.38" stroke-width="1.2" stroke-dasharray="4 4"/>
        <path d="M72 24 Q180 205 288 24" stroke="#38bdf8" stroke-width="2.4" stroke-linecap="round"/>
        <rect x="242" y="28" width="46" height="46" rx="5" fill="#38bdf8" fill-opacity="0.14" stroke="#38bdf8" stroke-opacity="0.55" stroke-width="1.2"/>
        <rect x="288" y="28" width="16" height="46" rx="3" fill="#34d399" fill-opacity="0.24" stroke="#34d399" stroke-opacity="0.55" stroke-width="1.2"/>
        <rect x="242" y="74" width="46" height="16" rx="3" fill="#34d399" fill-opacity="0.24" stroke="#34d399" stroke-opacity="0.55" stroke-width="1.2"/>
        <rect x="288" y="74" width="16" height="16" rx="3" fill="#fb7185" fill-opacity="0.4" stroke="#fb7185" stroke-width="1.2"/>
        <circle cx="132" cy="112" r="4.5" fill="#34d399"/>
        <circle cx="228" cy="112" r="4.5" fill="#34d399"/>
        <circle cx="180" cy="114.5" r="4" fill="#a78bfa"/>
      </svg>
    `,
    geometry: `
      <svg viewBox="0 0 360 150" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <polygon points="110,28 175,122 45,122" stroke="#38bdf8" stroke-width="1.8" fill="#38bdf8" fill-opacity="0.1"/>
        <rect x="195" y="42" width="76" height="76" rx="6" transform="rotate(14 233 80)" stroke="#818cf8" stroke-width="1.6" fill="#818cf8" fill-opacity="0.1"/>
        <path d="M110 28 L110 122" stroke="#bae6fd" stroke-opacity="0.4" stroke-dasharray="4 4"/>
        <circle cx="110" cy="28" r="4" fill="#e0f2fe"/>
        <circle cx="175" cy="122" r="4" fill="#38bdf8"/>
        <circle cx="45" cy="122" r="4" fill="#38bdf8"/>
      </svg>
    `,
    elections: `
      <svg viewBox="0 0 300 150" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M40 122 A110 110 0 0 1 260 122" stroke="#34d399" stroke-opacity="0.22" stroke-width="16" stroke-linecap="round"/>
        <path d="M40 122 A110 110 0 0 1 135 14" stroke="#34d399" stroke-width="16" stroke-linecap="round"/>
        <path d="M155 13 A110 110 0 0 1 225 46" stroke="#818cf8" stroke-width="16" stroke-linecap="round"/>
        <path d="M240 66 A110 110 0 0 1 260 122" stroke="#38bdf8" stroke-width="16" stroke-linecap="round"/>
        <path d="M72 122 A78 78 0 0 1 228 122" stroke="#ffffff" stroke-opacity="0.12" stroke-width="2" stroke-dasharray="4 6"/>
      </svg>
    `,
    accounts: `
      <svg viewBox="0 0 300 150" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M24 38 C115 38, 130 58, 276 34" stroke="#34d399" stroke-opacity="0.65" stroke-width="12" stroke-linecap="round"/>
        <path d="M24 76 C125 76, 140 94, 276 76" stroke="#38bdf8" stroke-opacity="0.55" stroke-width="16" stroke-linecap="round"/>
        <path d="M24 114 C115 114, 145 104, 276 118" stroke="#818cf8" stroke-opacity="0.55" stroke-width="9" stroke-linecap="round"/>
        <rect x="18" y="24" width="10" height="102" rx="5" fill="#e2e8f0" fill-opacity="0.5"/>
        <rect x="272" y="24" width="10" height="102" rx="5" fill="#e2e8f0" fill-opacity="0.5"/>
      </svg>
    `,
    galicia: `
      <svg viewBox="0 0 300 150" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="galFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#34d399" stop-opacity="0.35"/>
            <stop offset="100%" stop-color="#34d399" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <path d="M22 115 L68 88 L118 96 L168 58 L222 66 L278 36 L278 132 L22 132 Z" fill="url(#galFill)"/>
        <path d="M22 115 L68 88 L118 96 L168 58 L222 66 L278 36" stroke="#34d399" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
        <g fill="#ecfdf5">
          <circle cx="68" cy="88" r="4"/>
          <circle cx="168" cy="58" r="4.5"/>
          <circle cx="278" cy="36" r="5" fill="#34d399"/>
        </g>
      </svg>
    `
  };

  /* =========================================================================
     2. RENDERIZADO DE LAS 3 SECCIONES DESDE LAB_PROJECTS
     ========================================================================= */
  function getItemLevels(item) {
    if (!item.level) return [];
    return Array.isArray(item.level) ? item.level : [item.level];
  }

  function renderDocenciaGrid(activeLevel) {
    const data = window.LAB_PROJECTS;
    const docenciaGrid = document.getElementById("docenciaGrid");
    if (!data || !docenciaGrid) return;

    const filtered =
      !activeLevel || activeLevel === "Todos"
        ? data.docencia
        : data.docencia.filter((item) => getItemLevels(item).includes(activeLevel));

    docenciaGrid.innerHTML = filtered
      .map(
        (item) => `
        <a href="${item.url}" target="_blank" rel="noopener noreferrer"
           class="showcase-card is-visible ${item.featured && (activeLevel === "Todos" || filtered.length === 1) ? "is-featured" : ""}"
           data-spotlight>
          <div class="card-visual">
            ${VISUALS[item.visual] || VISUALS.geometry}
          </div>
          <div class="card-body">
            <div class="card-tags">
              ${getItemLevels(item).map((l) => `<span class="tag-pill">${l}</span>`).join("")}
              ${item.tags.map((t) => `<span class="tag-pill">${t}</span>`).join("")}
            </div>
            <h3 class="card-title">${item.title}</h3>
            <p class="card-subtitle">${item.subtitle}</p>
            <p class="card-desc">${item.description}</p>
            <span class="card-cta">
              <span>Abrir aplicación</span>
              <span class="arrow" aria-hidden="true">↗</span>
            </span>
          </div>
        </a>
      `
      )
      .join("");

    initSpotlights();
  }

  function initDocenciaFilters() {
    const data = window.LAB_PROJECTS;
    const bar = document.getElementById("docenciaFilters");
    if (!data || !bar) return;

    const levels = ["Todos", ...new Set(data.docencia.flatMap((p) => getItemLevels(p)))];
    bar.innerHTML = levels
      .map(
        (lvl, idx) =>
          `<button type="button" class="subcat-btn ${idx === 0 ? "is-active" : ""}" role="tab" aria-selected="${idx === 0}" data-level="${lvl}">${lvl}</button>`
      )
      .join("");

    bar.addEventListener("click", (e) => {
      const btn = e.target.closest(".subcat-btn");
      if (!btn) return;
      const level = btn.dataset.level;
      bar.querySelectorAll(".subcat-btn").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderDocenciaGrid(level);
    });
  }

  function renderCatalog() {
    const data = window.LAB_PROJECTS;
    if (!data) return;

    // 01. Docencia + filtros por nivel/subcategoría
    initDocenciaFilters();
    renderDocenciaGrid("Todos");

    // 02. Interés general
    const generalList = document.getElementById("generalList");
    if (generalList) {
      generalList.innerHTML = data.general
        .map(
          (item) => `
          <a href="${item.url}" target="_blank" rel="noopener noreferrer"
             class="editorial-band reveal"
             data-spotlight>
            <div class="band-index">${item.index}</div>
            <div class="band-content">
              <div class="band-kicker">${item.kicker}</div>
              <h3 class="band-title">${item.title}</h3>
              <p class="band-desc">${item.description}</p>
              <div class="band-meta">
                ${item.metrics.map((m) => `<span class="meta-chip">${m}</span>`).join("")}
                <span class="band-link-label">Explorar proyecto ↗</span>
              </div>
            </div>
            <div class="band-visual">
              ${VISUALS[item.visual] || VISUALS.elections}
            </div>
          </a>
        `
        )
        .join("");
    }

    // 03. Herramientas
    const toolsSpotlight = document.getElementById("toolsSpotlight");
    if (toolsSpotlight) {
      toolsSpotlight.innerHTML = data.herramientas
        .map(
          (tool) => `
          <article class="spotlight-stage reveal" data-spotlight>
            <div class="spotlight-copy">
              <div class="spotlight-badge">● ${tool.badge}</div>
              <h3 class="spotlight-title">${tool.title}</h3>
              <p class="spotlight-subtitle">${tool.subtitle}</p>
              <p class="spotlight-desc">${tool.description}</p>
              <ul class="spotlight-list">
                ${tool.highlights.map((h) => `<li>${h}</li>`).join("")}
              </ul>
              <a href="${tool.url}" target="_blank" rel="noopener noreferrer" class="btn-amber">
                <span>Abrir PDF Studio Local</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div class="pdf-sculpture" aria-hidden="true">
              <div class="pdf-sheet pdf-sheet-1">
                <span class="sheet-tag">DOC · 01</span>
                <span class="sheet-line mid"></span>
                <span class="sheet-line short"></span>
                <span class="sheet-line"></span>
                <div class="sheet-block"></div>
              </div>
              <div class="pdf-sheet pdf-sheet-2">
                <span class="sheet-tag">DOC · 02</span>
                <span class="sheet-line"></span>
                <span class="sheet-line short"></span>
                <span class="sheet-line mid"></span>
                <div class="sheet-block"></div>
              </div>
              <div class="pdf-sheet pdf-sheet-3">
                <span class="sheet-tag">PDF STUDIO</span>
                <span class="sheet-line mid"></span>
                <span class="sheet-line"></span>
                <span class="sheet-line short"></span>
                <div class="sheet-block"></div>
              </div>
            </div>
          </article>
        `
        )
        .join("");
    }
  }

  /* =========================================================================
     3. SPOTLIGHT INTERACTIVO (BRILLO QUE SIGUE AL CURSOR)
     ========================================================================= */
  function initSpotlights() {
    if (prefersReducedMotion) return;
    document.querySelectorAll("[data-spotlight]").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const rect = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        el.style.setProperty("--my", `${e.clientY - rect.top}px`);
      });
    });
  }

  /* =========================================================================
     4. REVELACIÓN AL SCROLL + NAVEGACIÓN ACTIVA
     ========================================================================= */
  function initScrollObservers() {
    const revealEls = document.querySelectorAll(".reveal");
    if (prefersReducedMotion) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
      );
      revealEls.forEach((el) => revealObserver.observe(el));
    }

    // Capítulo activo en la barra de navegación
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-link");
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.dataset.section === id);
            });
          }
        });
      },
      { threshold: 0.25 }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }

  /* =========================================================================
     5. PARALLAX SUAVE Y BARRA DE PROGRESO EN SCROLL
     ========================================================================= */
  function initParallaxAndProgress() {
    const progressEl = document.getElementById("scrollProgress");
    const parallaxEls = document.querySelectorAll("[data-parallax]");
    let ticking = false;

    function updateOnScroll() {
      const scrollY = window.scrollY || window.pageYOffset;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0;

      if (progressEl) {
        progressEl.style.transform = `scaleX(${ratio})`;
      }

      if (!prefersReducedMotion) {
        parallaxEls.forEach((el) => {
          const speed = parseFloat(el.dataset.parallax) || 0.1;
          const offset = scrollY * speed;
          el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
        });
      }
      ticking = false;
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          window.requestAnimationFrame(updateOnScroll);
          ticking = true;
        }
      },
      { passive: true }
    );
    updateOnScroll();
  }

  /* =========================================================================
     6. FONDO ORGÁNICO FLUIDO EN CANVAS (ONDAS + PARTÍCULAS SUAVES)
     ========================================================================= */
  function initOrganicCanvas() {
    const canvas = document.getElementById("organicCanvas");
    if (!canvas || prefersReducedMotion) return;

    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let time = 0;
    let mouseX = 0.5;
    let mouseY = 0.5;

    const particles = [];
    const PARTICLE_COUNT = 42;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function seedParticles() {
      particles.length = 0;
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: 1.1 + Math.random() * 1.8,
          vx: (Math.random() - 0.5) * 0.24,
          vy: (Math.random() - 0.5) * 0.24,
          phase: Math.random() * Math.PI * 2
        });
      }
    }

    window.addEventListener(
      "pointermove",
      (e) => {
        mouseX = e.clientX / Math.max(1, width);
        mouseY = e.clientY / Math.max(1, height);
      },
      { passive: true }
    );

    window.addEventListener("resize", () => {
      resize();
      seedParticles();
    });

    resize();
    seedParticles();

    function draw() {
      time += 0.006;
      ctx.clearRect(0, 0, width, height);

      const scrollRatio =
        (window.scrollY || 0) / Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

      // Mezcla orgánica de color según el capítulo visible (cian -> esmeralda -> ámbar)
      let hue = 198;
      if (scrollRatio < 0.55) {
        hue = 198 - (scrollRatio / 0.55) * 38; // 198 (cian) -> 160 (esmeralda)
      } else {
        hue = 160 - ((scrollRatio - 0.55) / 0.45) * 120; // 160 -> 40 (ámbar)
      }

      // 3 cintas/ondas orgánicas que respiran y reaccionan al scroll
      for (let w = 0; w < 3; w++) {
        ctx.beginPath();
        const baseY = height * (0.28 + w * 0.24) + (mouseY - 0.5) * 28 * (w + 1);
        for (let x = 0; x <= width; x += 24) {
          const y =
            baseY +
            Math.sin(x * 0.0026 + time * (1.2 + w * 0.35) + w * 2.1 + scrollRatio * 4) * (32 + w * 14) +
            Math.cos(x * 0.0014 - time * 0.8 + mouseX * 2) * 18;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `hsla(${hue + w * 14}, 85%, 65%, ${0.075 - w * 0.015})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();
      }

      // Constelación orgánica muy sutil
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy - scrollRatio * 0.06;

        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;

        const alpha = 0.22 + 0.18 * Math.sin(time * 2 + p.phase);
        ctx.fillStyle = `hsla(${hue}, 90%, 76%, ${alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130) {
            ctx.strokeStyle = `hsla(${hue}, 85%, 70%, ${(1 - dist / 130) * 0.09})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
      }

      window.requestAnimationFrame(draw);
    }

    draw();
  }

  /* =========================================================================
     INICIALIZACIÓN
     ========================================================================= */
  document.addEventListener("DOMContentLoaded", () => {
    renderCatalog();
    initSpotlights();
    initScrollObservers();
    initParallaxAndProgress();
    initOrganicCanvas();
  });
})();

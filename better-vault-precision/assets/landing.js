/* ==========================================================================
   System 03: better-vault-precision — Page 02 Interactive Runtime (landing.js)
   Owned by: bv-landing
   100% self-contained: Bayer 4x4 ordered-dither pixel night sky & footer,
   interactive <HeroFlight /> paper-plane launcher, 3-pane Vault Note switcher,
   Shared Memory bus, Cited PDF passage popover, [[Kre]] wiki-link autocomplete,
   SVG Knowledge Graph neighbor highlighter, Dual-Host Audio Overview player,
   10-tool Studio switcher & flippable Flashcard, Whiteboard easel tools,
   MCP Human-in-the-Loop Allow prompt, Credit Usage Estimator, and CLI copy.
   ========================================================================== */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. Sticky Navbar Scroll Glass State
     ------------------------------------------------------------------------ */
  const siteNav = document.getElementById('site-nav');
  if (siteNav) {
    const syncNavScroll = () => {
      siteNav.dataset.scrolled = window.scrollY > 40 ? 'true' : 'false';
    };
    syncNavScroll();
    window.addEventListener('scroll', syncNavScroll, { passive: true });
  }

  /* ------------------------------------------------------------------------
     2. Crisp Bayer 4x4 Ordered-Dither Pixel-Art Night Sky & Observatory Vault
        Renders true nearest-neighbor pixel scenes on #hero-pixel-canvas (480x280)
        and #footer-pixel-canvas (480x128) matching 01 & 06 Retina captures!
     ------------------------------------------------------------------------ */
  const BAYER_4X4 = [
    [0, 8, 2, 10],
    [12, 4, 14, 6],
    [3, 11, 1, 9],
    [15, 7, 13, 5]
  ];

  // Authentic Better-Vault Pixel Twilight Ramp (#0E0A47 -> #150F66 -> #2B3CFF)
  const SKY_PALETTE = [
    [14, 10, 71],   // 0: #0E0A47 Night Deep
    [21, 15, 102],  // 1: #150F66 Bird Night
    [27, 25, 138],  // 2: Deep Twilight Indigo
    [34, 41, 184],  // 3: Mid Ultramarine
    [43, 60, 255],  // 4: #2B3CFF Electric Bird Blue
    [66, 93, 255]   // 5: Horizon Glow Blue
  ];

  function setPx(data, w, h, x, y, r, g, b) {
    const xi = x | 0;
    const yi = y | 0;
    if (xi < 0 || xi >= w || yi < 0 || yi >= h) return;
    const idx = (yi * w + xi) * 4;
    data[idx] = r;
    data[idx + 1] = g;
    data[idx + 2] = b;
    data[idx + 3] = 255;
  }

  function fillRectPx(data, w, h, x0, y0, rw, rh, rgb) {
    for (let y = y0; y < y0 + rh; y++) {
      for (let x = x0; x < x0 + rw; x++) {
        setPx(data, w, h, x, y, rgb[0], rgb[1], rgb[2]);
      }
    }
  }

  function drawPineTree(data, w, h, cx, baseY, tiers, rgb) {
    fillRectPx(data, w, h, cx - 2, baseY - 5, 4, 6, rgb);
    for (let t = 0; t < tiers; t++) {
      const tierTop = baseY - 10 - t * 6;
      const halfW = 10 - t * 2;
      for (let row = 0; row < 8; row++) {
        const span = Math.max(1, Math.floor(((row + 1) / 8) * halfW));
        fillRectPx(data, w, h, cx - span, tierTop + row, span * 2 + 1, 1, rgb);
      }
    }
  }

  function drawPixelVaultAndCrow(data, w, h, vx, vy) {
    const darkWall = [11, 8, 56];
    const domeFill = [31, 27, 134];
    const domeRim = [52, 68, 235];
    const windowGlow = [205, 246, 255]; // #CDF6FF
    const crowInk = [8, 6, 40];

    // Domed roof
    for (let dy = -14; dy <= 0; dy++) {
      const ratio = 1 - (dy * dy) / (14 * 14);
      const half = Math.floor(Math.sqrt(Math.max(0, ratio)) * 27);
      fillRectPx(data, w, h, vx - half, vy + dy, half * 2, 1, dy < -11 ? domeRim : domeFill);
    }
    // Roof eave lip
    fillRectPx(data, w, h, vx - 29, vy, 58, 3, domeRim);

    // Cottage body
    fillRectPx(data, w, h, vx - 27, vy + 3, 54, 24, darkWall);
    // Subtle vertical timber planks
    for (let px = vx - 23; px <= vx + 23; px += 6) {
      fillRectPx(data, w, h, px, vy + 4, 1, 22, [20, 17, 92]);
    }

    // Glowing 4-pane #CDF6FF window (left side)
    fillRectPx(data, w, h, vx - 20, vy + 9, 13, 11, windowGlow);
    fillRectPx(data, w, h, vx - 14, vy + 9, 1, 11, darkWall);
    fillRectPx(data, w, h, vx - 20, vy + 14, 13, 1, darkWall);

    // Framed doorway (right side)
    fillRectPx(data, w, h, vx + 3, vy + 9, 15, 18, domeRim);
    fillRectPx(data, w, h, vx + 5, vy + 11, 11, 16, [14, 11, 68]);

    // Perched Pixel Nib Crow Silhouette on Dome Roof!
    const cy = vy - 15;
    // Legs
    fillRectPx(data, w, h, vx - 2, cy - 3, 1, 4, crowInk);
    fillRectPx(data, w, h, vx + 3, cy - 3, 1, 4, crowInk);
    // Tail & angled body facing right
    for (let i = 0; i < 16; i++) {
      const bx = vx - 16 + i;
      const by = cy - 3 - Math.floor(i * 0.65);
      const thick = i < 5 ? 3 : i < 12 ? 7 : 6;
      fillRectPx(data, w, h, bx, by - thick, 4, thick, crowInk);
    }
    // Head & Beak
    fillRectPx(data, w, h, vx - 1, cy - 22, 9, 8, crowInk);
    fillRectPx(data, w, h, vx + 8, cy - 19, 4, 3, crowInk);
    fillRectPx(data, w, h, vx + 8, cy - 15, 2, 1, crowInk);
    // Crisp 2x2 #CDF6FF pixel eye
    fillRectPx(data, w, h, vx + 4, cy - 20, 2, 2, windowGlow);
  }

  function renderDitheredNightScene(canvas, opts) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const w = canvas.width;
    const h = canvas.height;
    const img = ctx.createImageData(w, h);
    const data = img.data;

    // 1. Ordered Bayer 4x4 Sky Dither with Organic Cloud Billows
    for (let y = 0; y < h; y++) {
      const ny = y / h;
      for (let x = 0; x < w; x++) {
        const nx = x / w;
        const cloudWave =
          Math.sin(nx * 9.5 + ny * 4.0) * 0.16 +
          Math.cos(nx * 17.0 - ny * 7.0) * 0.09;
        const horizonBoost = Math.pow(ny, 1.35) * 4.65 + cloudWave;
        const clamped = Math.max(0, Math.min(SKY_PALETTE.length - 1.001, horizonBoost));
        const lo = Math.floor(clamped);
        const frac = clamped - lo;
        const threshold = (BAYER_4X4[y & 3][x & 3] + 0.5) / 16;
        const idx = frac > threshold ? Math.min(SKY_PALETTE.length - 1, lo + 1) : lo;
        const c = SKY_PALETTE[idx];
        setPx(data, w, h, x, y, c[0], c[1], c[2]);
      }
    }

    // 2. Horizontal Pixel Wind Streaks
    const streaks = opts.streaks || [];
    for (const [sx, sy, sw] of streaks) {
      fillRectPx(data, w, h, sx, sy, sw, 2, [74, 102, 255]);
    }

    // 3. Pixel Moon (Hero top-right)
    if (opts.moon) {
      const { mx, my, mr } = opts.moon;
      for (let dy = -mr; dy <= mr; dy++) {
        for (let dx = -mr; dx <= mr; dx++) {
          if (dx * dx + dy * dy <= mr * mr) {
            const isCrater =
              (dx + 4) * (dx + 4) + (dy + 2) * (dy + 2) <= 7 ||
              (dx - 3) * (dx - 3) + (dy - 4) * (dy - 4) <= 5 ||
              (dx - 4) * (dx - 4) + (dy + 4) * (dy + 4) <= 3;
            const rgb = isCrater ? [154, 214, 255] : [205, 246, 255];
            setPx(data, w, h, mx + dx, my + dy, rgb[0], rgb[1], rgb[2]);
          }
        }
      }
    }

    // 4. Crisp #CDF6FF Pixel Stars
    let seed = opts.starSeed || 42;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    const starCount = opts.starCount || 44;
    for (let s = 0; s < starCount; s++) {
      const sx = Math.floor(rand() * (w - 8)) + 4;
      const sy = Math.floor(rand() * (h * 0.62)) + 4;
      const size = rand() > 0.82 ? 2 : 1;
      fillRectPx(data, w, h, sx, sy, size, size, [205, 246, 255]);
    }

    // 5. Bayer-Dithered Rolling Hills + Ridge Grass Tufts
    const hillBase1 = h - (opts.hillHeight1 || 42);
    const hillBase2 = h - (opts.hillHeight2 || 24);
    for (let x = 0; x < w; x++) {
      const h1 = Math.floor(
        hillBase1 +
          Math.sin(x * 0.024) * 10 +
          Math.cos(x * 0.013 + 1.2) * 7
      );
      for (let y = h1; y < h; y++) {
        const depth = (y - h1) / Math.max(1, h - h1);
        const dither = (BAYER_4X4[y & 3][x & 3] + 0.5) / 16;
        const c = depth + dither * 0.35 < 0.42 ? [30, 31, 146] : [21, 15, 102];
        setPx(data, w, h, x, y, c[0], c[1], c[2]);
      }
    }

    // Observatory Vault sits behind foreground ridge on right hill!
    drawPixelVaultAndCrow(data, w, h, opts.vaultX, opts.vaultY);

    // Foreground dark ridge with tiny electric-blue pixel grass blades
    for (let x = 0; x < w; x++) {
      const h2 = Math.floor(
        hillBase2 +
          Math.cos(x * 0.021 + 0.7) * 7 +
          Math.sin(x * 0.043) * 3
      );
      if (x % 7 === 0 || x % 11 === 0) {
        fillRectPx(data, w, h, x, h2 - 2, 1, 2, [43, 60, 255]);
      }
      for (let y = h2; y < h; y++) {
        const dither = (BAYER_4X4[y & 3][x & 3] + 0.5) / 16;
        const c = y - h2 < 4 && dither > 0.45 ? [26, 22, 118] : [14, 10, 71];
        setPx(data, w, h, x, y, c[0], c[1], c[2]);
      }
    }

    // 6. Left & Right Pine Tree Silhouettes
    if (opts.treesLeft) {
      drawPineTree(data, w, h, 8, h - 18, 3, [9, 6, 48]);
      drawPineTree(data, w, h, 26, h - 15, 4, [9, 6, 48]);
      drawPineTree(data, w, h, 42, h - 12, 3, [14, 10, 71]);
    }
    if (opts.treesRight) {
      drawPineTree(data, w, h, w - 18, h - 16, 4, [9, 6, 48]);
      drawPineTree(data, w, h, w - 4, h - 20, 3, [9, 6, 48]);
    }

    // 7. Ambient Drifting Pixel Paper Sheets (#CDF6FF)
    for (const [px, py] of opts.ambientPages || []) {
      for (let row = 0; row < 5; row++) {
        fillRectPx(data, w, h, px - row, py + row, 9, 1, row === 4 ? [138, 208, 255] : [205, 246, 255]);
      }
    }

    ctx.putImageData(img, 0, 0);
  }

  const heroCanvas = document.getElementById('hero-pixel-canvas');
  renderDitheredNightScene(heroCanvas, {
    moon: { mx: 452, my: 52, mr: 11 },
    vaultX: 356,
    vaultY: 223,
    hillHeight1: 44,
    hillHeight2: 23,
    starCount: 52,
    starSeed: 172,
    treesLeft: true,
    treesRight: true,
    streaks: [
      [112, 122, 54],
      [312, 126, 68],
      [48, 144, 72],
      [288, 152, 82],
      [340, 174, 58]
    ],
    ambientPages: [
      [64, 202],
      [101, 194],
      [135, 212],
      [182, 198],
      [276, 224],
      [306, 220]
    ]
  });

  const footerCanvas = document.getElementById('footer-pixel-canvas');
  renderDitheredNightScene(footerCanvas, {
    moon: null,
    vaultX: 332,
    vaultY: 88,
    hillHeight1: 30,
    hillHeight2: 14,
    starCount: 28,
    starSeed: 909,
    treesLeft: true,
    treesRight: false,
    streaks: [
      [88, 42, 48],
      [246, 52, 64]
    ],
    ambientPages: [
      [98, 72],
      [194, 84],
      [268, 82]
    ]
  });

  /* ------------------------------------------------------------------------
     3. Interactive <HeroFlight /> Pixel Paper-Plane Launcher
        Cycles Geist Mono status tags: reading -> linking -> remembered
     ------------------------------------------------------------------------ */
  const heroStage = document.getElementById('hero-stage');
  const flightTrigger = document.getElementById('hero-flight-trigger');
  const flightLayer = document.getElementById('hero-flight-layer');
  const flightLive = document.getElementById('hero-flight-live');

  const PLANE_SVG_OPEN = `
    <svg class="hero-flight-sprite pixelated" viewBox="0 0 16 10" shape-rendering="crispEdges">
      <path d="M3 1h11v2H2V2h1V1zm-1 2h11v2H1V3h1zm0 2h10v2H2V5zm2 2h6v2H4V7z" fill="#CDF6FF"/>
      <path d="M4 7h6v1H4V7zm7-2h2v1h-2V5z" fill="#7CCBFF"/>
    </svg>`;

  function launchPaperPlane(startX, startY, announce) {
    if (!heroStage || !flightLayer) return;
    const rect = heroStage.getBoundingClientRect();
    const targetX = rect.width * 0.74;
    const targetY = rect.height * 0.81;

    const plane = document.createElement('div');
    plane.className = 'hero-flight-plane';
    plane.innerHTML = `<span class="hero-flight-tag">reading</span>${PLANE_SVG_OPEN}`;
    flightLayer.appendChild(plane);

    const tagEl = plane.querySelector('.hero-flight-tag');
    const duration = prefersReducedMotion ? 900 : 4100;
    const totalSteps = prefersReducedMotion ? 8 : 34;
    const startTime = performance.now();
    const arcLift = Math.max(48, Math.min(130, Math.abs(targetX - startX) * 0.22));

    if (announce && flightLive) {
      flightLive.textContent = 'Launched note paper plane toward vault: reading, linking, remembered.';
    }

    function tick(now) {
      const rawT = Math.min(1, (now - startTime) / duration);
      // Quantized pixel steps() choreography!
      const t = Math.floor(rawT * totalSteps) / totalSteps;

      const x = startX + (targetX - startX) * t;
      const linearY = startY + (targetY - startY) * t;
      const parabola = -4 * arcLift * t * (1 - t);
      const y = Math.round(linearY + parabola);

      if (tagEl) {
        if (rawT < 0.39) {
          if (tagEl.textContent !== 'reading') tagEl.textContent = 'reading';
        } else if (rawT < 0.69) {
          if (tagEl.textContent !== 'linking') tagEl.textContent = 'linking';
        } else {
          if (tagEl.textContent !== 'remembered') tagEl.textContent = 'remembered';
        }
      }

      const scale = rawT > 0.84 ? Math.max(0.25, 1 - (rawT - 0.84) * 4.5) : 1;
      const opacity = rawT > 0.92 ? Math.max(0, 1 - (rawT - 0.92) * 12) : 1;

      plane.style.opacity = String(opacity);
      plane.style.transform = `translate3d(${Math.round(x)}px, ${y}px, 0) scale(${scale.toFixed(2)})`;

      if (rawT < 1) {
        requestAnimationFrame(tick);
      } else {
        plane.remove();
      }
    }

    requestAnimationFrame(tick);
  }

  if (flightTrigger && heroStage) {
    flightTrigger.addEventListener('click', (e) => {
      const rect = heroStage.getBoundingClientRect();
      const clickX = e.clientX ? e.clientX - rect.left : rect.width * 0.28;
      const clickY = e.clientY ? e.clientY - rect.top : rect.height * 0.56;
      launchPaperPlane(clickX - 18, clickY - 22, true);
    });

    // Launch initial signature plane matching screenshot 01 + calm ambient loop
    if (!prefersReducedMotion) {
      setTimeout(() => {
        const rect = heroStage.getBoundingClientRect();
        launchPaperPlane(rect.width * 0.22, rect.height * 0.72, false);
      }, 450);

      setInterval(() => {
        if (document.hidden) return;
        const rect = heroStage.getBoundingClientRect();
        if (rect.bottom > 0) {
          launchPaperPlane(rect.width * (0.15 + Math.random() * 0.20), rect.height * 0.73, false);
        }
      }, 6400);
    }
  }

  /* ------------------------------------------------------------------------
     4. Section 2: Interactive 3-Pane Vault Note Workspace
     ------------------------------------------------------------------------ */
  const VAULT_NOTES = {
    'shipping-fridays': {
      author: 'By Claude',
      actor: 'claude',
      title: 'Shipping on Fridays',
      html: `
        <p>We stopped after the <button type="button" class="inline-wikilink" data-jump-note="november-outage">November outage</button>. Small fixes are fine before noon; anything that touches <button type="button" class="inline-wikilink" data-jump-note="the-database">the database</button> waits for Monday.</p>
        <p>Nora wants a <button type="button" class="inline-wikilink" data-jump-note="release-checklist">Release checklist</button> every agent reads first. It is linked from each project now, so nobody has to ask again.</p>
        <p>Open question: do preview builds count?</p>
      `,
      claudeDetail: 'read 3 notes, edited 1'
    },
    'release-checklist': {
      author: 'By Codex & You',
      actor: 'codex',
      title: 'Release checklist',
      html: `
        <p>1. Confirm zero pending schema migrations on <button type="button" class="inline-wikilink" data-jump-note="the-database">the database</button> after Thursday 16:00 UTC.</p>
        <p>2. Run smoke suite and link rollback steps back to <button type="button" class="inline-wikilink" data-jump-note="shipping-fridays">Shipping on Fridays</button>.</p>
        <p>3. Post release digest to Juniper so Monday standup starts with full context.</p>
      `,
      claudeDetail: 'verified 4 backlinks'
    },
    'what-users-asked': {
      author: 'By Juniper',
      actor: 'juniper',
      title: 'What users asked for',
      html: `
        <p>14 threads asked for local-first PDF page citations that open the exact highlighted sentence offline.</p>
        <p>9 teams asked for an MCP server so Claude Code and Cursor can read <button type="button" class="inline-wikilink" data-jump-note="release-checklist">Release checklist</button> before opening pull requests.</p>
        <p>Next up: dual-host audio overviews with clickable timestamps.</p>
      `,
      claudeDetail: 'clustered 23 user notes'
    },
    'pricing-ideas': {
      author: 'By You',
      actor: 'you',
      title: 'Pricing ideas',
      html: `
        <p>Keep the core app 100% free and MIT-licensed when using your own API keys or local Ollama models.</p>
        <p>Offer transparent credit pools (<strong>Pro $12</strong> · 1,250 credits, <strong>Max $29</strong> · 3,500 credits) with a hard spend cap defaulted ON.</p>
        <p>Cross-linked from <button type="button" class="inline-wikilink" data-jump-note="what-users-asked">What users asked for</button>.</p>
      `,
      claudeDetail: 'compared 3 credit tiers'
    },
    'reading-list': {
      author: 'By Scholar',
      actor: 'you',
      title: 'Reading list',
      html: `
        <p>• Hans Krebs (1937) — <em>Citric Acid Cycle</em> annotated PDF (42 cited passages).</p>
        <p>• Anthropic Model Context Protocol Spec — linked to <button type="button" class="inline-wikilink" data-jump-note="shipping-fridays">Shipping on Fridays</button> agent permissions.</p>
        <p>• Local-first software essay (Ink &amp; Switch) — SQLite + plain Markdown durability notes.</p>
      `,
      claudeDetail: 'indexed 3 PDFs, 18 links'
    }
  };

  const BACKLINK_SNIPPETS = {
    'november-outage': 'Backlink preview · November outage: Connection pool saturation during a 16:45 Friday schema migration (resolved in 22m).',
    'the-database': 'Backlink preview · the database: Local SQLite FTS5 + WAL mode index stored inside ~/Vaults/work/.vault.db.'
  };

  const noteListEl = document.getElementById('vault-note-list');
  const noteAuthorText = document.getElementById('vault-note-author-text');
  const noteTitleEl = document.getElementById('vault-note-title');
  const noteBodyEl = document.getElementById('vault-note-body');
  const backlinkToast = document.getElementById('vault-backlink-toast');
  const claudeDetailEl = document.getElementById('activity-claude-detail');

  function activateVaultNote(noteId) {
    const note = VAULT_NOTES[noteId];
    if (!note) return;

    document.querySelectorAll('.note-tab').forEach((btn) => {
      const active = btn.dataset.noteId === noteId;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    if (noteAuthorText) noteAuthorText.textContent = note.author;
    if (noteTitleEl) noteTitleEl.textContent = note.title;
    if (noteBodyEl) noteBodyEl.innerHTML = note.html;
    if (claudeDetailEl) claudeDetailEl.textContent = note.claudeDetail;
    if (backlinkToast) backlinkToast.hidden = true;

    document.querySelectorAll('.note-activity-item').forEach((item) => {
      item.classList.toggle('is-highlighted', item.dataset.actor === note.actor);
    });
  }

  if (noteListEl) {
    noteListEl.addEventListener('click', (e) => {
      const btn = e.target.closest('.note-tab');
      if (btn && btn.dataset.noteId) {
        activateVaultNote(btn.dataset.noteId);
      }
    });
  }

  if (noteBodyEl) {
    noteBodyEl.addEventListener('click', (e) => {
      const link = e.target.closest('.inline-wikilink');
      if (!link) return;
      const targetId = link.dataset.jumpNote;
      if (targetId && VAULT_NOTES[targetId]) {
        activateVaultNote(targetId);
      } else if (targetId && BACKLINK_SNIPPETS[targetId] && backlinkToast) {
        backlinkToast.textContent = BACKLINK_SNIPPETS[targetId];
        backlinkToast.hidden = false;
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Section 3: Shared Memory Diagram Interactive Telemetry
     ------------------------------------------------------------------------ */
  const memoryTelemetryCode = document.getElementById('memory-telemetry-code');
  document.querySelectorAll('.memory-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.memory-chip').forEach((c) => c.classList.remove('is-selected'));
      chip.classList.add('is-selected');
      if (memoryTelemetryCode && chip.dataset.memoryTrace) {
        memoryTelemetryCode.textContent = chip.dataset.memoryTrace;
      }
    });
  });

  /* ------------------------------------------------------------------------
     6. Bento Cell 1: Cited Q&A [PDF 7] & [PDF 4] Passage Popover Switcher
     ------------------------------------------------------------------------ */
  const CITATIONS = {
    '7': {
      title: '7 Chapter 9, page 14',
      body: 'At the end of the chain, <mark>oxygen accepts the electrons</mark> and joins with protons to form water.'
    },
    '4': {
      title: '4 Chapter 9, page 6',
      body: 'Without oxygen, <mark>glycolysis nets two ATP per glucose</mark> by regenerating NAD+ in the cytosol.'
    }
  };

  const citeTitle = document.getElementById('citation-popover-title');
  const citeBody = document.getElementById('citation-popover-body');
  const citeButtons = document.querySelectorAll('.demo-citation');

  function selectCitation(id) {
    const data = CITATIONS[id];
    if (!data) return;
    citeButtons.forEach((btn) => {
      const active = btn.dataset.cite === id;
      btn.dataset.active = String(active);
      btn.setAttribute('aria-pressed', String(active));
    });
    if (citeTitle) citeTitle.textContent = data.title;
    if (citeBody) citeBody.innerHTML = data.body;
  }

  citeButtons.forEach((btn) => {
    btn.addEventListener('click', () => selectCitation(btn.dataset.cite));
    btn.addEventListener('mouseenter', () => selectCitation(btn.dataset.cite));
  });

  /* ------------------------------------------------------------------------
     7. Bento Cell 2: Live [[Kre]] Wiki-Link Autocomplete Popover
     ------------------------------------------------------------------------ */
  const wikilinkToken = document.getElementById('wikilink-token');
  const wikilinkTokenText = document.getElementById('wikilink-token-text');
  const linkOptions = document.querySelectorAll('.demo-link-option');

  linkOptions.forEach((opt) => {
    opt.addEventListener('click', () => {
      linkOptions.forEach((o) => {
        o.classList.remove('is-active');
        o.setAttribute('aria-selected', 'false');
      });
      opt.classList.add('is-active');
      opt.setAttribute('aria-selected', 'true');
      if (wikilinkTokenText && opt.dataset.linkLabel) {
        wikilinkTokenText.textContent = opt.dataset.linkLabel;
      }
    });
  });

  if (wikilinkToken && wikilinkTokenText) {
    wikilinkToken.addEventListener('click', () => {
      wikilinkTokenText.textContent = 'Kre';
    });
  }

  /* ------------------------------------------------------------------------
     8. Bento Cell 3: Interactive SVG Force/Node Knowledge Graph
     ------------------------------------------------------------------------ */
  const graphSvg = document.getElementById('knowledge-graph-svg');
  if (graphSvg) {
    const edges = Array.from(graphSvg.querySelectorAll('.graph-edges line'));
    const nodes = Array.from(graphSvg.querySelectorAll('.graph-node'));
    const labels = Array.from(graphSvg.querySelectorAll('.graph-labels text'));

    function highlightGraphNode(nodeId) {
      const neighbors = new Set([nodeId]);
      edges.forEach((line) => {
        const from = line.dataset.from;
        const to = line.dataset.to;
        const connected = from === nodeId || to === nodeId;
        line.classList.toggle('is-active', connected);
        line.classList.toggle('is-dimmed', !connected);
        if (connected) {
          neighbors.add(from);
          neighbors.add(to);
        }
      });

      nodes.forEach((node) => {
        const id = node.dataset.node;
        node.classList.toggle('is-selected', id === nodeId);
        node.classList.toggle('is-dimmed', !neighbors.has(id));
      });

      labels.forEach((lbl) => {
        lbl.classList.toggle('is-dimmed', !neighbors.has(lbl.dataset.label));
      });
    }

    nodes.forEach((node) => {
      node.addEventListener('click', () => highlightGraphNode(node.dataset.node));
      node.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          highlightGraphNode(node.dataset.node);
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     9. Bento Cell 4: Dual-Host Audio Overview Waveform & Transcript Player
     ------------------------------------------------------------------------ */
  const soundwaveSvg = document.getElementById('audio-soundwave');
  const playToggle = document.getElementById('audio-play-toggle');
  const podcastArt = document.getElementById('podcast-stage-art');
  const speakerNameEl = document.getElementById('audio-speaker-name');
  const transcriptEl = document.getElementById('audio-transcript');
  const timeLabelEl = document.getElementById('audio-time-label');
  const turnBtns = document.querySelectorAll('.audio-turn-btn');

  const WAVE_HEIGHTS = [
    8, 14, 22, 17, 28, 32, 19, 12, 25, 30, 22, 15, 27, 33, 24, 14,
    18, 29, 21, 13, 24, 31, 18, 10, 16, 26, 34, 28, 20, 31, 25, 16,
    22, 33, 27, 19, 14, 26, 30, 21, 15, 24, 28, 17, 12, 20, 15, 9
  ];

  const PODCAST_TURNS = {
    maya: {
      name: 'Maya',
      spoken: 'Right, glycolysis nets just two ATP.',
      upcoming: ' The real payoff is in the inner membrane where oxygen waits.',
      progress: 0.42,
      timeSec: 74
    },
    julian: {
      name: 'Julian',
      spoken: 'And without oxygen at complex IV, the whole chain backs up —',
      upcoming: ' so the cell falls back on fermentation just to recycle NAD+ [PDF 4].',
      progress: 0.72,
      timeSec: 148
    }
  };

  let audioProgress = 0.42;
  let audioPlaying = false;
  let audioTimer = null;

  function formatTime(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(Math.floor(sec % 60)).padStart(2, '0');
    return `${m}:${s}`;
  }

  function renderWaveform() {
    if (!soundwaveSvg) return;
    if (!soundwaveSvg.childElementCount) {
      const step = 360 / WAVE_HEIGHTS.length;
      WAVE_HEIGHTS.forEach((h, idx) => {
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        const x = idx * step + 4;
        const y1 = 20 - h / 2;
        const y2 = 20 + h / 2;
        line.setAttribute('x1', x.toFixed(1));
        line.setAttribute('x2', x.toFixed(1));
        line.setAttribute('y1', y1.toFixed(1));
        line.setAttribute('y2', y2.toFixed(1));
        line.setAttribute('stroke-width', '3.8');
        line.setAttribute('stroke-linecap', 'round');
        // First 54% bars = Maya (#0B8A5F), second 46% = Julian (#6D3FE0)
        line.setAttribute('stroke', idx < 26 ? '#0B8A5F' : '#6D3FE0');
        soundwaveSvg.appendChild(line);
      });
    }

    const activeCount = Math.round(audioProgress * WAVE_HEIGHTS.length);
    Array.from(soundwaveSvg.children).forEach((line, idx) => {
      line.setAttribute('opacity', idx <= activeCount ? '1' : '0.28');
    });

    soundwaveSvg.setAttribute('aria-valuenow', String(Math.round(audioProgress * 100)));

    const currentHost = audioProgress < 0.54 ? 'maya' : 'julian';
    const turn = PODCAST_TURNS[currentHost];
    if (speakerNameEl) {
      speakerNameEl.textContent = turn.name;
      speakerNameEl.dataset.host = currentHost;
    }
    if (podcastArt) {
      podcastArt.dataset.speaker = currentHost;
    }
    if (transcriptEl) {
      transcriptEl.innerHTML = `<span class="transcript-spoken">${turn.spoken}</span><span class="transcript-upcoming">${turn.upcoming}</span>`;
    }
    turnBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.turn === currentHost));
    if (timeLabelEl) {
      timeLabelEl.textContent = formatTime(Math.round(audioProgress * 212));
    }
  }

  renderWaveform();

  if (playToggle) {
    playToggle.addEventListener('click', () => {
      audioPlaying = !audioPlaying;
      playToggle.setAttribute('aria-pressed', String(audioPlaying));
      if (podcastArt) podcastArt.dataset.playing = String(audioPlaying);

      if (audioPlaying) {
        audioTimer = setInterval(() => {
          audioProgress += 0.015;
          if (audioProgress > 1) audioProgress = 0.06;
          renderWaveform();
        }, 220);
      } else if (audioTimer) {
        clearInterval(audioTimer);
      }
    });
  }

  if (soundwaveSvg) {
    soundwaveSvg.addEventListener('click', (e) => {
      const rect = soundwaveSvg.getBoundingClientRect();
      audioProgress = Math.max(0.04, Math.min(1, (e.clientX - rect.left) / rect.width));
      renderWaveform();
    });
  }

  turnBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const turn = PODCAST_TURNS[btn.dataset.turn];
      if (!turn) return;
      audioProgress = turn.progress;
      renderWaveform();
    });
  });

  /* ------------------------------------------------------------------------
     10. Bento Cell 5: 10-Pill Studio Switcher & Flippable ATP Flashcard
     ------------------------------------------------------------------------ */
  const STUDIO_PREVIEWS = {
    flashcards: {
      kicker: '',
      front: 'How many ATP does glycolysis net from one glucose?',
      back: '2 net ATP (4 produced minus 2 invested in the preparatory phase) · [PDF 4, p. 6]',
      actionFront: 'Flip',
      actionBack: 'Show question',
      meta: '3 of 12'
    },
    audio: {
      kicker: 'Audio Overview · 2 Hosts',
      front: 'Maya & Julian unpack why oxygen acts as the terminal electron acceptor in Chapter 9.',
      back: 'Every spoken sentence links back to [PDF 7, p. 14] and [PDF 4, p. 6] with offline timestamps.',
      actionFront: 'Inspect citations',
      actionBack: 'Back to summary',
      meta: '03:32 · 11 citations'
    },
    slides: {
      kicker: 'Slide Deck · Slide 4',
      front: 'Aerobic vs. Anaerobic Yield: 32 ATP with O₂ vs. 2 ATP via Glycolysis alone.',
      back: 'Speaker notes generated strictly from How cells make energy.pdf (Chapters 8–9).',
      actionFront: 'Flip speaker notes',
      actionBack: 'View slide',
      meta: 'Slide 4 of 9'
    },
    quiz: {
      kicker: 'Practice Quiz · Multiple Choice',
      front: 'Which complex halts first when oxygen is depleted from the inner mitochondrial membrane?',
      back: '✓ Complex IV (Cytochrome c oxidase) — electrons cannot transfer to O₂ to form H₂O [PDF 7].',
      actionFront: 'Reveal answer',
      actionBack: 'Hide answer',
      meta: 'Question 2 of 10'
    },
    mindmap: {
      kicker: 'Pele Mind Map · SVG',
      front: 'Cellular respiration → { Glycolysis (2 ATP), Krebs cycle (2 ATP), Electron chain (28 ATP) }',
      back: 'Clicking any branch opens the source PDF paragraph side-by-side in Studio.',
      actionFront: 'Expand nodes',
      actionBack: 'Collapse',
      meta: '19 linked nodes'
    },
    report: {
      kicker: 'Cited Study Report',
      front: 'Executive synthesis: Metabolic fallback pathways under hypoxic conditions [7][4].',
      back: 'Exportable as clean Markdown with inline [[wiki-links]] directly into your Vault notes.',
      actionFront: 'Preview export',
      actionBack: 'Back to brief',
      meta: '1,140 words'
    },
    table: {
      kicker: 'Comparison Matrix',
      front: 'Stage | Location | Net ATP | Requires O₂? → Glycolysis: Cytosol · 2 ATP · No [PDF 4]',
      back: 'Oxidative phosphorylation: Inner mitochondrial membrane · ~28 ATP · Yes [PDF 7]',
      actionFront: 'Next row',
      actionBack: 'Previous row',
      meta: '4 stages compared'
    },
    infographic: {
      kicker: 'Visual Poster',
      front: 'Step-by-step proton gradient diagram across the cristae membrane with ATP rotor callouts.',
      back: 'Vector SVG export ready for dark & light themes.',
      actionFront: 'Inspect callouts',
      actionBack: 'Overview',
      meta: '1600 × 1000 SVG'
    },
    anatomy: {
      kicker: 'Isometric 3D Anatomy Kit',
      front: 'Interactive cutaway of the Mitochondrion: outer membrane, cristae folds, and matrix.',
      back: 'Rotate pins 1–6 to jump straight to the matching textbook figure.',
      actionFront: 'Inspect pins',
      actionBack: 'Reset cutaway',
      meta: '6 spatial pins'
    },
    whiteboard: {
      kicker: 'Rough.js Local Canvas',
      front: 'Freehand reaction loop sketch linking Pyruvate → Acetyl-CoA → Citrate.',
      back: 'Co-editable with your AI assistant or exported to Markdown canvas.',
      actionFront: 'Toggle AI layer',
      actionBack: 'Show sketch',
      meta: 'Local .canvas'
    }
  };

  let activeStudioTool = 'flashcards';
  let cardFlipped = false;

  const studioNav = document.getElementById('studio-pill-nav');
  const previewCard = document.getElementById('studio-preview-card');
  const cardKicker = document.getElementById('studio-card-kicker');
  const cardPrompt = document.getElementById('studio-card-prompt');
  const cardAction = document.getElementById('studio-card-action');
  const cardMeta = document.getElementById('studio-card-meta');

  function renderStudioCard() {
    const item = STUDIO_PREVIEWS[activeStudioTool];
    if (!item || !previewCard) return;
    previewCard.dataset.flipped = String(cardFlipped);
    if (cardKicker) {
      cardKicker.textContent = item.kicker;
      cardKicker.hidden = !item.kicker;
    }
    if (cardPrompt) {
      cardPrompt.textContent = cardFlipped ? item.back : item.front;
    }
    if (cardAction) {
      cardAction.textContent = cardFlipped ? item.actionBack : item.actionFront;
    }
    if (cardMeta) {
      cardMeta.textContent = item.meta;
    }
  }

  if (studioNav) {
    studioNav.addEventListener('click', (e) => {
      const pill = e.target.closest('.studio-pill');
      if (!pill || !pill.dataset.tool) return;
      activeStudioTool = pill.dataset.tool;
      cardFlipped = false;
      document.querySelectorAll('.studio-pill').forEach((p) => {
        p.classList.toggle('is-active', p === pill);
      });
      renderStudioCard();
    });
  }

  if (previewCard) {
    const toggleFlip = () => {
      cardFlipped = !cardFlipped;
      renderStudioCard();
    };
    previewCard.addEventListener('click', toggleFlip);
    previewCard.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleFlip();
      }
    });
  }

  /* ------------------------------------------------------------------------
     11. Bento Cell 6: Interactive Whiteboard Concentric Toolbar
     ------------------------------------------------------------------------ */
  const wbToolbar = document.getElementById('whiteboard-toolbar');
  const wbText = document.getElementById('wb-shape-text');

  if (wbToolbar) {
    wbToolbar.addEventListener('click', (e) => {
      const btn = e.target.closest('.toolbar-btn');
      if (!btn) return;
      const tool = btn.dataset.wbTool;

      wbToolbar.querySelectorAll('.toolbar-btn').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      document.querySelectorAll('.wb-shape').forEach((s) => s.classList.remove('is-highlighted'));

      if (tool === 'rect') document.getElementById('wb-shape-rect')?.classList.add('is-highlighted');
      if (tool === 'circle') document.getElementById('wb-shape-circle')?.classList.add('is-highlighted');
      if (tool === 'arrow') document.getElementById('wb-shape-arrow')?.classList.add('is-highlighted');
      if (tool === 'select') document.getElementById('wb-shape-wave')?.classList.add('is-highlighted');
      if (wbText) {
        wbText.setAttribute('opacity', tool === 'text' || tool === 'ai' ? '1' : '0');
        if (tool === 'ai') {
          wbText.textContent = '✨ AI sketched: glucose → 2 pyruvate + 2 ATP';
        } else if (tool === 'text') {
          wbText.textContent = 'glucose → 2 pyruvate + 2 ATP';
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     12. Bento Cell 7: MCP Agent Terminal Human-Approval Allow Card
     ------------------------------------------------------------------------ */
  const mcpAllowBtn = document.getElementById('mcp-allow-btn');
  const mcpApprovedLine = document.getElementById('mcp-approved-line');
  const mcpTitle = document.getElementById('mcp-approval-title');
  const mcpSub = document.getElementById('mcp-approval-sub');
  let mcpApproved = false;

  if (mcpAllowBtn) {
    mcpAllowBtn.addEventListener('click', () => {
      mcpApproved = !mcpApproved;
      mcpAllowBtn.classList.toggle('is-approved', mcpApproved);
      if (mcpApproved) {
        mcpAllowBtn.textContent = 'Allowed ✓';
        if (mcpApprovedLine) mcpApprovedLine.hidden = false;
        if (mcpTitle) mcpTitle.textContent = 'Release checklist updated';
        if (mcpSub) mcpSub.textContent = '3 lines written locally · click to replay prompt';
      } else {
        mcpAllowBtn.textContent = 'Allow';
        if (mcpApprovedLine) mcpApprovedLine.hidden = true;
        if (mcpTitle) mcpTitle.textContent = 'Change Release checklist?';
        if (mcpSub) mcpSub.textContent = 'Claude Code wants to add 3 lines';
      }
    });
  }

  /* ------------------------------------------------------------------------
     13. Section 5: Sky 59px Credit Usage Estimator & Spend Cap Switch
     ------------------------------------------------------------------------ */
  const CREDIT_POOLS = {
    '1250': {
      formatted: '1,250',
      meter: '68%',
      chats: '~420',
      podcasts: '18',
      decks: '35'
    },
    '3500': {
      formatted: '3,500',
      meter: '92%',
      chats: '~1,180',
      podcasts: '52',
      decks: '98'
    }
  };

  const creditsNumEl = document.getElementById('usage-credits-num');
  const meterFillEl = document.getElementById('usage-meter-fill');
  const chatsCountEl = document.getElementById('usage-chats-count');
  const podcastsCountEl = document.getElementById('usage-podcasts-count');
  const decksCountEl = document.getElementById('usage-decks-count');
  const poolPills = document.querySelectorAll('.usage-tier-pill');

  function selectCreditPool(poolKey) {
    const pool = CREDIT_POOLS[poolKey];
    if (!pool) return;
    poolPills.forEach((p) => p.classList.toggle('is-active', p.dataset.pool === poolKey));
    if (creditsNumEl) creditsNumEl.textContent = pool.formatted;
    if (meterFillEl) meterFillEl.style.width = pool.meter;
    if (chatsCountEl) chatsCountEl.textContent = pool.chats;
    if (podcastsCountEl) podcastsCountEl.textContent = pool.podcasts;
    if (decksCountEl) decksCountEl.textContent = pool.decks;
  }

  poolPills.forEach((pill) => {
    pill.addEventListener('click', () => selectCreditPool(pill.dataset.pool));
  });

  document.querySelectorAll('[data-select-credits]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectCreditPool(btn.dataset.selectCredits);
      document.querySelector('.pricing-bento')?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'nearest' });
    });
  });

  const capToggle = document.getElementById('usage-cap-toggle');
  const capStatus = document.getElementById('usage-cap-status');
  if (capToggle) {
    capToggle.addEventListener('click', () => {
      const next = capToggle.getAttribute('aria-checked') !== 'true';
      capToggle.setAttribute('aria-checked', String(next));
      if (capStatus) {
        capStatus.textContent = next
          ? 'Extra usage paused at $0.00 unless enabled'
          : 'Pay-as-you-go overflow active up to $10.00 cap';
      }
    });
  }

  /* ------------------------------------------------------------------------
     14. Section 6: Footer 0px-Sharp OS CLI One-Click Copy Buttons
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.footer-copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const cmd = btn.dataset.copyCmd || '';
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(cmd);
        }
      } catch (_) {
        // Fallback no-op in restricted clipboard contexts
      }
      const prev = btn.textContent;
      btn.textContent = 'Copied!';
      setTimeout(() => {
        btn.textContent = prev;
      }, 1400);
    });
  });
})();

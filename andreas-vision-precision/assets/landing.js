/* ==========================================================================
   ANDREAS.VISION — PAGE 02 INTERACTIVE ENGINE (assets/landing.js)
   - 5-Tone 22px Checkerboard-Dithered Pixel-Sky Engine (5 Visitor Inks)
   - Felt-Tip Absorbent Paper Highlighter Engine
   - Split SiteNav, 5-Part Cheval Horse Gallop, Mobile 4-Route Sky Drawer
   - 3 Live Case-Study Replicas (Everytake Studio, Cal Globe, Schneider Dark)
   - Perforated Postage Stamps, Gliding Notes Index & Essay Reader
   - Perforated Visitor Pass No. 128 Modal, 3D Flip & @2x PNG Exporter
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. VISITOR INK PALETTES & STATE
     ------------------------------------------------------------------------ */
  const INK_PALETTES = {
    blue:   { label: 'Blue',   deep: '#00AAFF', mid: '#77CCFF', pale: '#FFFFFF' },
    orange: { label: 'Orange', deep: '#FF9900', mid: '#FFBB66', pale: '#FFFFFF' },
    pink:   { label: 'Pink',   deep: '#FF44AA', mid: '#FF88CC', pale: '#FFFFFF' },
    green:  { label: 'Green',  deep: '#44CC88', mid: '#88CCAA', pale: '#FFFFFF' },
    purple: { label: 'Purple', deep: '#8800FF', mid: '#BB33FF', pale: '#FFFFFF' }
  };

  const state = {
    ink: document.documentElement.dataset.ink || 'blue',
    heroSeed: 128,
    passSeed: 128,
    passName: 'Andreas Visitor',
    passRole: 'Designer',
    passCode: 'D2PK-ZTAU',
    passVisits: 4,
    passFlipped: false,
    earnedStamps: new Set([12, 13, 14, 15]),
    reducedMotion: window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    pointerX: 0.5,
    pointerY: 0.5
  };

  // Load persisted pass settings safely
  try {
    const saved = JSON.parse(localStorage.getItem('pass:pass') || 'null');
    if (saved) {
      if (saved.ink && INK_PALETTES[saved.ink]) state.ink = saved.ink;
      if (saved.name) state.passName = String(saved.name).slice(0, 28);
      if (saved.role) state.passRole = String(saved.role);
      if (typeof saved.seed === 'number') state.passSeed = saved.seed;
      if (saved.code) state.passCode = String(saved.code);
    }
  } catch (err) {
    // Ignore storage restriction in sandboxed contexts
  }

  function savePassState() {
    try {
      localStorage.setItem('pass:pass', JSON.stringify({
        ink: state.ink,
        name: state.passName,
        role: state.passRole,
        seed: state.passSeed,
        code: state.passCode,
        printed: true
      }));
    } catch (err) {}
  }

  /* ------------------------------------------------------------------------
     2. DETERMINISTIC PRNG, NOISE & 5-TONE CHECKERBOARD DITHER ENGINE
     ------------------------------------------------------------------------ */
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function hash2D(ix, iy, seed) {
    let n = (ix * 374761393 + iy * 668265263 + seed * 1442695041) | 0;
    n = (n ^ (n >>> 13)) * 1274126177;
    return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
  }

  function valueNoise2D(x, y, seed) {
    const ix = Math.floor(x);
    const iy = Math.floor(y);
    const fx = x - ix;
    const fy = y - iy;
    const ux = fx * fx * (3 - 2 * fx);
    const uy = fy * fy * (3 - 2 * fy);
    const a = hash2D(ix, iy, seed);
    const b = hash2D(ix + 1, iy, seed);
    const c = hash2D(ix, iy + 1, seed);
    const d = hash2D(ix + 1, iy + 1, seed);
    return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
  }

  function fbmSky(x, y, seed) {
    return (
      0.62 * valueNoise2D(x, y, seed) +
      0.26 * valueNoise2D(x * 2.03 + 5.2, y * 2.03 + 1.7, seed + 17) +
      0.12 * valueNoise2D(x * 4.07 + 9.1, y * 4.07 + 3.4, seed + 43)
    );
  }

  // Build 5 tones [deep, dither(deep,mid), mid, dither(mid,pale), pale] using crisp 50% checkerboard CanvasPatterns
  const patternCache = new Map();

  function getFiveToneFills(ctx, palette, checkerStepPx) {
    const step = Math.max(1, Math.round(checkerStepPx));
    const key = `${palette.deep}|${palette.mid}|${palette.pale}|${step}`;
    if (patternCache.has(key)) {
      return patternCache.get(key);
    }

    function makeChecker(cA, cB) {
      const tile = document.createElement('canvas');
      tile.width = step * 2;
      tile.height = step * 2;
      const tctx = tile.getContext('2d');
      tctx.fillStyle = cA;
      tctx.fillRect(0, 0, tile.width, tile.height);
      tctx.fillStyle = cB;
      tctx.fillRect(step, 0, step, step);
      tctx.fillRect(0, step, step, step);
      return ctx.createPattern(tile, 'repeat') || cB;
    }

    const tones = [
      palette.deep,
      makeChecker(palette.deep, palette.mid),
      palette.mid,
      makeChecker(palette.mid, palette.pale),
      palette.pale
    ];
    patternCache.set(key, tones);
    return tones;
  }

  // Integer-snapped cell rectangle helper (zero sub-pixel seams!)
  function fillSnappedCell(ctx, col, row, cellPx, dpr) {
    const x0 = Math.round(col * cellPx * dpr);
    const y0 = Math.round(row * cellPx * dpr);
    const x1 = Math.round((col + 1) * cellPx * dpr);
    const y1 = Math.round((row + 1) * cellPx * dpr);
    ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
  }

  /* ------------------------------------------------------------------------
     3. HERO & MODAL 22PX PIXEL-SKY STAGE RENDERER
     ------------------------------------------------------------------------ */
  const heroCanvas = document.getElementById('hero-sky-canvas');
  const modalSkyCanvas = document.getElementById('pass-modal-sky-canvas');
  let heroMetrics = { w: 0, h: 0, dpr: 1 };
  let modalMetrics = { w: 0, h: 0, dpr: 1 };

  function syncCanvasSize(canvas, metricsObj) {
    if (!canvas) return false;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return false;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pw = Math.round(rect.width * dpr);
    const ph = Math.round(rect.height * dpr);
    if (canvas.width !== pw || canvas.height !== ph) {
      canvas.width = pw;
      canvas.height = ph;
    }
    metricsObj.w = rect.width;
    metricsObj.h = rect.height;
    metricsObj.dpr = dpr;
    return true;
  }

  function renderStageSky(canvas, metrics, timeSec, seed, clearingRx, clearingRy) {
    if (!canvas || !metrics.w || !metrics.h) return;
    const isCompact = metrics.w < 720;
    const effRx = isCompact ? Math.max(clearingRx, 0.62) : clearingRx;
    const effRy = isCompact ? Math.max(clearingRy, 0.45) : clearingRy;
    const ctx = canvas.getContext('2d');
    const palette = INK_PALETTES[state.ink] || INK_PALETTES.blue;
    const dpr = metrics.dpr;
    const cell = 22; // Forensic Pillar 3: exact 22px integer grid cell
    const cols = Math.ceil(metrics.w / cell);
    const rows = Math.ceil(metrics.h / cell);
    const tones = getFiveToneFills(ctx, palette, Math.max(2, Math.round(2 * dpr)));

    // Clear to pale (#FFFFFF) central paper clearing first
    ctx.fillStyle = tones[4];
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const driftX = timeSec * 0.085;
    const driftY = Math.sin(timeSec * 0.22) * 0.14;
    const pointerBiasX = (state.pointerX - 0.5) * 0.08;
    const pointerBiasY = (state.pointerY - 0.5) * 0.08;

    // Group draw calls by tone index (0..3) for blazing 60fps performance
    const buckets = [[], [], [], []];

    for (let r = 0; r < rows; r++) {
      const ny = (r + 0.5) / rows;
      for (let c = 0; c < cols; c++) {
        const nx = (c + 0.5) / cols;

        // Elliptical central cloud clearing around H1 & prose (or Visitor Pass ticket)
        const dx = (nx - 0.5 - pointerBiasX) / effRx;
        const dy = (ny - 0.48 - pointerBiasY) / effRy;
        const dist = Math.sqrt(dx * dx + dy * dy);

        const n = fbmSky(c * 0.115 + driftX, r * 0.125 + driftY, seed);
        // Combine radial clearing with stepped cloud formations at top & bottom bands
        const edgeWeight = Math.max(0, (dist - 0.58) * 1.05);
        const bandBoost = (ny < 0.19 ? (0.19 - ny) * 2.1 : 0) + (ny > 0.72 ? (ny - 0.72) * 2.3 : 0);
        const skyVal = edgeWeight * 0.68 + bandBoost * 0.55 + (n - 0.42) * 0.75;

        let toneIdx = 4;
        if (skyVal > 0.74) toneIdx = 0;      // Deep sky
        else if (skyVal > 0.54) toneIdx = 1; // 50% dither(deep, mid)
        else if (skyVal > 0.36) toneIdx = 2; // Mid sky
        else if (skyVal > 0.18) toneIdx = 3; // 50% dither(mid, #FFF)

        if (toneIdx < 4) {
          buckets[toneIdx].push(c, r);
        }
      }
    }

    for (let t = 0; t < 4; t++) {
      const list = buckets[t];
      if (!list.length) continue;
      ctx.fillStyle = tones[t];
      for (let i = 0; i < list.length; i += 2) {
        fillSnappedCell(ctx, list[i], list[i + 1], cell, dpr);
      }
    }
  }

  /* ------------------------------------------------------------------------
     4. STATIC & MINIATURE 5-TONE PIXEL-SKY CANVASES
        (Inline Badge, Everytake Header, 4 Mobile Route Squircles, Dock, Pass)
     ------------------------------------------------------------------------ */
  function renderGridSky(canvas, gridCols, gridRows, seed, maskFn) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const palette = INK_PALETTES[state.ink] || INK_PALETTES.blue;
    const w = canvas.width;
    const h = canvas.height;
    const cellW = w / gridCols;
    const cellH = h / gridRows;
    const checker = Math.max(1, Math.round(Math.min(cellW, cellH) / 4));
    const tones = getFiveToneFills(ctx, palette, checker);

    for (let r = 0; r < gridRows; r++) {
      for (let c = 0; c < gridCols; c++) {
        if (maskFn && maskFn(c, r, gridCols, gridRows)) {
          ctx.fillStyle = '#FFFFFF';
        } else {
          const n = fbmSky(c * 0.28, r * 0.28, seed);
          let ti = 2;
          if (n > 0.68) ti = 0;
          else if (n > 0.54) ti = 1;
          else if (n > 0.40) ti = 2;
          else if (n > 0.27) ti = 3;
          else ti = 4;
          ctx.fillStyle = tones[ti];
        }
        const x0 = Math.round(c * cellW);
        const y0 = Math.round(r * cellH);
        const x1 = Math.round((c + 1) * cellW);
        const y1 = Math.round((r + 1) * cellH);
        ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
      }
    }
  }

  function renderEverytakeSkyBand() {
    const canvas = document.getElementById('everytake-sky-canvas');
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(320, Math.round(rect.width || 1100));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(176 * dpr);
    const cols = Math.ceil(w / 22);
    renderGridSky(canvas, cols, 8, state.heroSeed + 19, function (c, r) {
      return r >= 6 && c > 3 && c < cols - 3 && ((c + r) % 3 === 0);
    });
  }

  // Four 64x64 22%-squircle route icons in Mobile Drawer (matching inspiration/10!)
  function renderMobileDrawerRouteSkies() {
    document.querySelectorAll('[data-route-sky]').forEach(function (canvas) {
      const kind = canvas.getAttribute('data-route-sky');
      renderGridSky(canvas, 11, 11, state.heroSeed + 7, function (c, r) {
        if (kind === 'work') {
          // Crisp browser window rectangle
          return c >= 2 && c <= 8 && r >= 2 && r <= 7;
        }
        if (kind === 'about') {
          // Stepped cloud silhouette
          return (
            (r >= 5 && r <= 7 && c >= 2 && c <= 8) ||
            (r === 4 && c >= 3 && c <= 7) ||
            (r === 3 && c >= 4 && c <= 6)
          );
        }
        if (kind === 'writing') {
          // Three crisp editorial lines
          return (
            (r === 2 && c >= 2 && c <= 7) ||
            (r === 5 && c >= 2 && c <= 8) ||
            (r === 8 && c >= 2 && c <= 6)
          );
        }
        if (kind === 'play') {
          // Pixel play triangle ▶
          if (c < 3 || c > 8 || r < 2 || r > 8) return false;
          const distFromMid = Math.abs(r - 5);
          return (c - 3) <= (3 - distFromMid) * 1.6;
        }
        return false;
      });
    });
  }

  // Perforated Postage Stamp 5-Tone Pixel Illustrations (inspiration/14: fork, tape, compass, book)
  function renderPostageStamps() {
    const stampPalettes = {
      pink:   { deep: '#FF44AA', mid: '#FF88CC', pale: '#FFF7FB' },
      orange: { deep: '#FF9900', mid: '#FFBB66', pale: '#FFF8F0' },
      blue:   { deep: '#00AAFF', mid: '#77CCFF', pale: '#F4FAFF' },
      green:  { deep: '#44CC88', mid: '#88CCAA', pale: '#F3FCF7' }
    };

    document.querySelectorAll('[data-stamp-art]').forEach(function (canvas) {
      const art = canvas.getAttribute('data-stamp-art');
      const hue = canvas.getAttribute('data-stamp-hue') || 'blue';
      const pal = stampPalettes[hue] || stampPalettes.blue;
      const ctx = canvas.getContext('2d');
      const N = 24;
      const cell = canvas.width / N;
      const tones = getFiveToneFills(ctx, pal, 2);

      for (let r = 0; r < N; r++) {
        for (let c = 0; c < N; c++) {
          let fg = false;
          if (art === 'fork') {
            // Tuning fork (#15)
            const leftTine = (c === 9 || c === 10) && r >= 3 && r <= 14;
            const rightTine = (c === 13 || c === 14) && r >= 3 && r <= 14;
            const bridge = r === 14 && c >= 9 && c <= 14;
            const stem = (c === 11 || c === 12) && r >= 14 && r <= 20;
            fg = leftTine || rightTine || bridge || stem;
          } else if (art === 'tape') {
            // Desk tape dispenser (#14)
            const dx = (c - 12) / 7.5;
            const dy = (r - 12.5) / 5.2;
            const d = dx * dx + dy * dy;
            const ring = d <= 1.0 && d >= 0.24;
            const base = r >= 14 && r <= 17 && c >= 6 && c <= 18;
            fg = ring || base;
          } else if (art === 'compass') {
            // Drafting compass dividers (#13)
            const topKnob = (c === 11 || c === 12) && r >= 3 && r <= 6;
            const leftLeg = Math.abs(c - (11.5 - (r - 6) * 0.34)) < 1.05 && r >= 6 && r <= 20;
            const rightLeg = Math.abs(c - (12.0 + (r - 6) * 0.34)) < 1.05 && r >= 6 && r <= 20;
            const crossbar = r === 12 && c >= 9 && c <= 15;
            fg = topKnob || leftLeg || rightLeg || crossbar;
          } else if (art === 'book') {
            // Open hardcover notebook (#12)
            const outline = c >= 4 && c <= 19 && r >= 5 && r <= 18;
            const spine = (c === 11 || c === 12) && r >= 6 && r <= 18;
            const pageLines = outline && !spine && (r % 3 === 0) && c >= 6 && c <= 17;
            const coverBorder = outline && (c === 4 || c === 19 || r === 5 || r === 18);
            fg = coverBorder || spine || pageLines;
          }

          if (fg) {
            ctx.fillStyle = tones[0];
          } else {
            const n = fbmSky(c * 0.24, r * 0.24, 51 + hue.length * 13);
            ctx.fillStyle = n > 0.62 ? tones[2] : (n > 0.42 ? tones[3] : tones[4]);
          }
          const x0 = Math.round(c * cell);
          const y0 = Math.round(r * cell);
          ctx.fillRect(x0, y0, Math.round((c + 1) * cell) - x0, Math.round((r + 1) * cell) - y0);
        }
      }
    });
  }

  function renderVisitorPassCanvases() {
    // 1. 16x16 Ticket Art Square (matching av-05-visitor-pass-modal.png!)
    const passCanvas = document.getElementById('pass-art-canvas');
    if (passCanvas) {
      const ctx = passCanvas.getContext('2d');
      const pal = INK_PALETTES[state.ink] || INK_PALETTES.blue;
      const tones = getFiveToneFills(ctx, pal, 2);
      const N = 16;
      const cell = passCanvas.width / N;

      for (let r = 0; r < N; r++) {
        for (let c = 0; c < N; c++) {
          const n = fbmSky(c * 0.26 + 1.1, r * 0.26 + 0.7, state.passSeed);
          // Central upper cloud clearing + rich stepped horizon clouds like av-05
          const cloudBias = (r >= 2 && r <= 7 && c >= 4 && c <= 11) ? -0.26 : 0.08;
          const v = n + cloudBias;
          let ti = 4;
          if (v > 0.66) ti = 0;
          else if (v > 0.53) ti = 1;
          else if (v > 0.41) ti = 2;
          else if (v > 0.29) ti = 3;
          ctx.fillStyle = tones[ti];
          ctx.fillRect(c * cell, r * cell, cell, cell);
        }
      }
    }

    // 2. 24x3 Pixelated Checksum Barcode (D2PK-ZTAU)
    const barcode = document.getElementById('pass-barcode-canvas');
    if (barcode) {
      const bctx = barcode.getContext('2d');
      const pal = INK_PALETTES[state.ink] || INK_PALETTES.blue;
      const rand = mulberry32(state.passSeed * 31 + state.passName.length * 17);
      const cols = 18;
      const rows = 3;
      const cw = barcode.width / cols;
      const ch = barcode.height / rows;
      const fills = [pal.deep, pal.mid, '#FFFFFF'];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const pick = rand();
          bctx.fillStyle = pick > 0.58 ? fills[0] : (pick > 0.25 ? fills[1] : fills[2]);
          bctx.fillRect(c * cw, r * ch, cw, ch);
        }
      }
    }

    // 3. Bottom-Left 48x48 StudioCubePass Dock 5x5 Sky Cube
    renderGridSky(document.getElementById('dock-sky-canvas'), 5, 5, state.passSeed, null);
    // 4. Inline Badge, Ask Avatar & Story Portrait Sky
    renderGridSky(document.getElementById('inline-sky-badge-canvas'), 8, 8, state.heroSeed + 3, null);
    renderGridSky(document.getElementById('ask-sky-canvas'), 4, 4, state.heroSeed + 9, null);
    renderGridSky(document.getElementById('story-sky-canvas'), 8, 8, state.heroSeed + 21, function (c, r) {
      return c >= 3 && c <= 4 && r >= 2 && r <= 4;
    });
  }

  function repaintAllSkies() {
    syncCanvasSize(heroCanvas, heroMetrics);
    renderStageSky(heroCanvas, heroMetrics, performance.now() * 0.001, state.heroSeed, 0.43, 0.37);
    renderEverytakeSkyBand();
    renderMobileDrawerRouteSkies();
    renderVisitorPassCanvases();
    const modal = document.getElementById('visitor-pass-modal');
    if (modal && !modal.hidden) {
      syncCanvasSize(modalSkyCanvas, modalMetrics);
      renderStageSky(modalSkyCanvas, modalMetrics, performance.now() * 0.001, state.passSeed + 5, 0.34, 0.44);
    }
  }

  // Gentle 20fps quantized cloud drift loop (respects reduced motion & tab visibility)
  let lastSkyPaint = 0;
  function skyLoop(now) {
    if (!document.hidden && !state.reducedMotion) {
      if (now - lastSkyPaint > 90) {
        lastSkyPaint = now;
        const modal = document.getElementById('visitor-pass-modal');
        if (modal && !modal.hidden) {
          renderStageSky(modalSkyCanvas, modalMetrics, now * 0.001, state.passSeed + 5, 0.34, 0.44);
        } else {
          renderStageSky(heroCanvas, heroMetrics, now * 0.001, state.heroSeed, 0.43, 0.37);
        }
      }
    }
    requestAnimationFrame(skyLoop);
  }

  /* ------------------------------------------------------------------------
     5. VISITOR INK SWITCHING (5 INKS ACROSS SUITE SWITCHER & PASS MODAL)
     ------------------------------------------------------------------------ */
  function setVisitorInk(ink, announce) {
    if (!INK_PALETTES[ink]) return;
    state.ink = ink;
    document.documentElement.dataset.ink = ink;

    document.querySelectorAll('[data-ink-select]').forEach(function (btn) {
      const match = btn.getAttribute('data-ink-select') === ink;
      btn.classList.toggle('is-active', match);
      btn.setAttribute('aria-pressed', match ? 'true' : 'false');
    });

    savePassState();
    repaintAllSkies();
    renderHighlighterStrokes();
    if (announce) {
      showToast(`Visitor Ink switched to ${INK_PALETTES[ink].label} (${INK_PALETTES[ink].deep})`);
    }
  }

  document.querySelectorAll('[data-ink-select]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      setVisitorInk(btn.getAttribute('data-ink-select'), true);
    });
  });

  /* ------------------------------------------------------------------------
     6. FELT-TIP ABSORBENT PAPER HIGHLIGHTER ENGINE
     ------------------------------------------------------------------------ */
  const highlighterOverlay = document.getElementById('highlighter-overlay');
  let activeDemoRange = null;

  // Inject subtle SVG paper-edge displacement filter for organic felt-tip bleeding
  (function injectFeltSvgFilter() {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('width', '0');
    svg.setAttribute('height', '0');
    svg.style.position = 'absolute';
    svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML =
      '<defs><filter id="felt-paper-filter" x="-5%" y="-15%" width="110%" height="130%">' +
      '<feTurbulence type="fractalNoise" baseFrequency="0.06 0.25" numOctaves="2" seed="7" result="noise"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="noise" scale="1.8" xChannelSelector="R" yChannelSelector="G"/>' +
      '</filter></defs>';
    document.body.appendChild(svg);
  })();

  function getActiveHighlightRange() {
    const sel = window.getSelection ? window.getSelection() : null;
    if (sel && !sel.isCollapsed && sel.rangeCount > 0) {
      const r = sel.getRangeAt(0);
      const host = r.commonAncestorContainer.nodeType === 1
        ? r.commonAncestorContainer
        : r.commonAncestorContainer.parentElement;
      if (host && host.closest('[data-highlightable]')) {
        activeDemoRange = null;
        return r;
      }
    }
    return activeDemoRange;
  }

  function renderHighlighterStrokes() {
    if (!highlighterOverlay) return;
    highlighterOverlay.innerHTML = '';
    const range = getActiveHighlightRange();
    if (!range) return;

    const rects = Array.from(range.getClientRects()).filter(function (rc) {
      return rc.width > 3 && rc.height > 4 && rc.bottom > 0 && rc.top < window.innerHeight;
    });

    rects.slice(0, 24).forEach(function (rc, idx) {
      const stroke = document.createElement('div');
      stroke.className = 'av-felt-stroke';
      const padX = 4;
      const rot = ((idx % 3) - 1) * 0.28;
      stroke.style.left = `${Math.round(rc.left - padX)}px`;
      stroke.style.top = `${Math.round(rc.top + rc.height * 0.06)}px`;
      stroke.style.width = `${Math.round(rc.width + padX * 2)}px`;
      stroke.style.height = `${Math.round(rc.height * 0.94)}px`;
      stroke.style.setProperty('--stroke-rot', `${rot}deg`);
      highlighterOverlay.appendChild(stroke);
    });
  }

  document.addEventListener('selectionchange', function () {
    requestAnimationFrame(renderHighlighterStrokes);
  });
  window.addEventListener('scroll', renderHighlighterStrokes, { passive: true });

  const demoHighlightBtn = document.getElementById('demo-highlighter-btn');
  if (demoHighlightBtn) {
    demoHighlightBtn.addEventListener('click', function () {
      const phrase = document.getElementById('sample-highlight-phrase');
      if (!phrase) return;
      if (activeDemoRange) {
        activeDemoRange = null;
        if (window.getSelection) window.getSelection().removeAllRanges();
        renderHighlighterStrokes();
        showToast('Cleared felt-tip paper highlight');
      } else {
        const range = document.createRange();
        range.selectNodeContents(phrase);
        activeDemoRange = range;
        renderHighlighterStrokes();
        showToast(`Felt-tip marker applied in ${INK_PALETTES[state.ink].label} ink`);
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. FLOATING SPLIT SITENAV, CHEVAL HORSE GALLOP, DRAWER & BOOKING DIALOG
     ------------------------------------------------------------------------ */
  const horseTrigger = document.getElementById('cheval-horse-trigger');
  if (horseTrigger) {
    const horseSvg = horseTrigger.querySelector('.cheval-horse');
    horseTrigger.addEventListener('click', function () {
      if (!horseSvg) return;
      horseSvg.classList.remove('is-galloping');
      void horseSvg.offsetWidth;
      horseSvg.classList.add('is-galloping');
    });
  }

  const navToggle = document.getElementById('sitenav-toggle');
  const navDrawer = document.getElementById('site-menu');
  const navScrim = document.getElementById('sitenav-scrim');

  function setDrawerOpen(open) {
    if (!navToggle || !navDrawer || !navScrim) return;
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    navDrawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    navDrawer.classList.toggle('is-open', open);
    navScrim.classList.toggle('is-open', open);
    if (open) renderMobileDrawerRouteSkies();
  }

  if (navToggle) {
    navToggle.addEventListener('click', function () {
      const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!isOpen);
    });
  }
  if (navScrim) {
    navScrim.addEventListener('click', function () {
      setDrawerOpen(false);
    });
  }
  document.querySelectorAll('[data-drawer-link]').forEach(function (link) {
    link.addEventListener('click', function () {
      setDrawerOpen(false);
    });
  });

  // Scroll-spy for Work / About / Writing nav links
  const spySections = ['work', 'about', 'writing']
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);

  if ('IntersectionObserver' in window && spySections.length) {
    const spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          document.querySelectorAll('[data-nav-target]').forEach(function (a) {
            a.classList.toggle('is-current', a.getAttribute('data-nav-target') === id);
          });
        }
      });
    }, { rootMargin: '-30% 0px -55% 0px' });
    spySections.forEach(function (sec) { spy.observe(sec); });
  }

  // Inline [Sky] badge re-seeder
  const reseedHeroBtn = document.getElementById('reseed-hero-sky-btn');
  if (reseedHeroBtn) {
    reseedHeroBtn.addEventListener('click', function () {
      state.heroSeed = (state.heroSeed + 37) % 997;
      repaintAllSkies();
      showToast(`Re-seeded 22px 5-tone pixel sky (seed #${state.heroSeed})`);
    });
  }

  // Book a Call Quick Dialog
  const callBtn = document.getElementById('book-call-btn');
  const callDialog = document.getElementById('book-call-dialog');
  const closeCallBtn = document.getElementById('close-call-dialog');
  const confirmCallBtn = document.getElementById('confirm-call-btn');

  if (callBtn && callDialog) {
    callBtn.addEventListener('click', function () {
      if (typeof callDialog.showModal === 'function') callDialog.showModal();
      else callDialog.setAttribute('open', '');
    });
  }
  if (closeCallBtn && callDialog) {
    closeCallBtn.addEventListener('click', function () {
      if (typeof callDialog.close === 'function') callDialog.close();
      else callDialog.removeAttribute('open');
    });
  }
  document.querySelectorAll('.av-call-slot').forEach(function (slotBtn) {
    slotBtn.addEventListener('click', function () {
      document.querySelectorAll('.av-call-slot').forEach(function (b) {
        b.classList.toggle('is-selected', b === slotBtn);
      });
    });
  });
  if (confirmCallBtn && callDialog) {
    confirmCallBtn.addEventListener('click', function () {
      const chosen = callDialog.querySelector('.av-call-slot.is-selected');
      const label = chosen ? chosen.getAttribute('data-slot') : 'Tomorrow · 10:00 CET';
      if (typeof callDialog.close === 'function') callDialog.close();
      showToast(`Held ${label} with Andreas via Cal.com`);
    });
  }

  /* ------------------------------------------------------------------------
     8. WORK REPLICA 01: EVERYTAKE STUDIO ([data-density="studio"])
     ------------------------------------------------------------------------ */
  const etApp = document.getElementById('et-studio-app');
  const etLiveCard = document.getElementById('et-live-inbox-card');
  const etArtboards = document.getElementById('et-artboards');

  // Segmented tabs (Layers / Studio / Guide)
  document.querySelectorAll('[data-et-tab]').forEach(function (tab) {
    tab.addEventListener('click', function () {
      document.querySelectorAll('[data-et-tab]').forEach(function (t) {
        const on = t === tab;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', on ? 'true' : 'false');
      });
    });
  });

  document.querySelectorAll('[data-et-sub]').forEach(function (sub) {
    sub.addEventListener('click', function () {
      document.querySelectorAll('[data-et-sub]').forEach(function (s) {
        s.classList.toggle('is-active', s === sub);
      });
    });
  });

  // Layer search filter
  const etFilterInput = document.getElementById('et-layer-filter');
  if (etFilterInput) {
    etFilterInput.addEventListener('input', function () {
      const q = etFilterInput.value.trim().toLowerCase();
      document.querySelectorAll('#et-tree-list .et-tree__item').forEach(function (li) {
        if (li.classList.contains('is-group')) return;
        const match = !q || li.textContent.toLowerCase().includes(q);
        li.style.display = match ? '' : 'none';
      });
    });
  }

  // Tree branch selection
  const branchLabel = document.getElementById('et-active-branch-label');
  document.querySelectorAll('[data-et-variant]').forEach(function (item) {
    item.addEventListener('click', function () {
      document.querySelectorAll('[data-et-variant]').forEach(function (el) {
        el.classList.toggle('is-selected', el === item);
      });
      if (branchLabel) branchLabel.textContent = item.textContent.trim() + ' ▾';
    });
  });

  // Compare vs Focus v12 toggle
  document.querySelectorAll('[data-et-cols]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('[data-et-cols]').forEach(function (b) {
        b.classList.toggle('is-active', b === btn);
      });
      if (etArtboards) {
        etArtboards.classList.toggle('is-single', btn.getAttribute('data-et-cols') === '1');
      }
    });
  });

  // Thread read/unread toggle
  function updateUnreadBadge() {
    if (!etLiveCard) return;
    const count = etLiveCard.querySelectorAll('.et-thread-row.is-unread').length;
    const badge = document.getElementById('et-unread-count');
    if (badge) badge.textContent = `${count} unread`;
  }

  document.querySelectorAll('[data-thread-toggle]').forEach(function (row) {
    row.addEventListener('click', function () {
      const wasUnread = row.classList.contains('is-unread');
      row.classList.toggle('is-unread', !wasUnread);
      row.classList.toggle('is-read', wasUnread);
      updateUnreadBadge();
    });
  });

  // Live Cheval Token Scrubbers
  const scrubRadius = document.getElementById('et-scrub-radius');
  const scrubGap = document.getElementById('et-scrub-gap');
  const scrubRing = document.getElementById('et-scrub-ring');
  const tokenFormula = document.getElementById('et-token-formula');

  function syncEverytakeTokens() {
    if (!etApp) return;
    const r = scrubRadius ? scrubRadius.value : 14;
    const g = scrubGap ? scrubGap.value : 4;
    const a = scrubRing ? scrubRing.value : 8;
    etApp.style.setProperty('--et-card-radius', `${r}px`);
    etApp.style.setProperty('--et-row-gap', `${g}px`);
    etApp.style.setProperty('--et-ring-alpha', `${a}%`);

    const outR = document.getElementById('et-out-radius');
    const outG = document.getElementById('et-out-gap');
    const outA = document.getElementById('et-out-ring');
    if (outR) outR.textContent = `${r}px`;
    if (outG) outG.textContent = `${g}px`;
    if (outA) outA.textContent = `${a}%`;
    if (tokenFormula) {
      tokenFormula.innerHTML = `<code>0 0 0 0.5px rgb(0 0 0 / ${a}%) · r:${r}px</code>`;
    }
  }

  [scrubRadius, scrubGap, scrubRing].forEach(function (input) {
    if (input) input.addEventListener('input', syncEverytakeTokens);
  });

  document.querySelectorAll('[data-et-density]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const d = btn.getAttribute('data-et-density');
      document.querySelectorAll('[data-et-density]').forEach(function (b) {
        b.classList.toggle('is-active', b === btn);
      });
      if (etApp) etApp.setAttribute('data-density', d);
      const readout = document.getElementById('et-density-readout');
      if (readout) readout.textContent = d === 'studio' ? 'studio · 13px' : 'default · 15px';
    });
  });

  const etShareBtn = document.getElementById('et-share-btn');
  if (etShareBtn) {
    etShareBtn.addEventListener('click', function () {
      showToast('Copied Everytake branch link (inbox-v12)');
    });
  }
  const etPulseBtn = document.getElementById('et-preview-pulse-btn');
  if (etPulseBtn && etLiveCard) {
    etPulseBtn.addEventListener('click', function () {
      etLiveCard.classList.add('is-pulsing');
      setTimeout(function () { etLiveCard.classList.remove('is-pulsing'); }, 650);
    });
  }

  /* ------------------------------------------------------------------------
     9. WORK REPLICA 02: CAL DISCOVER ORTHOGRAPHIC DOTTED GLOBE & GLIDING CHIPS
     ------------------------------------------------------------------------ */
  const GLOBE_CITIES = {
    amsterdam: { name: 'Amsterdam', lat: 52.37, lon: 4.90,   meta: 'CET · 52.37°N, 4.90°E' },
    sf:        { name: 'San Francisco', lat: 37.77, lon: -122.42, meta: 'PST · 37.77°N, 122.42°W' },
    seoul:     { name: 'Seoul',     lat: 37.56, lon: 126.97, meta: 'KST · 37.56°N, 126.97°E' },
    tokyo:     { name: 'Tokyo',     lat: 35.68, lon: 139.65, meta: 'JST · 35.68°N, 139.65°E' }
  };

  const globeCanvas = document.getElementById('cal-globe-canvas');
  const globeState = {
    activeCity: 'amsterdam',
    activeCat: 'all',
    rotLon: -4.90 * Math.PI / 180,
    rotLat: -28 * Math.PI / 180,
    targetLon: -4.90 * Math.PI / 180,
    targetLat: -28 * Math.PI / 180,
    dragging: false,
    lastX: 0,
    lastY: 0,
    projectedPins: []
  };

  // Precompute Fibonacci-lattice dotted landmass points on unit sphere
  const globeDots = [];
  (function buildGlobeDots() {
    const N = 820;
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const rad = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      const latDeg = Math.asin(y) * 180 / Math.PI;
      const lonDeg = (((theta * 180 / Math.PI) % 360) + 540) % 360 - 180;

      // Approximate major continental clusters so the dotted globe reads unmistakably as Earth
      const isEuropeAfrica = (lonDeg > -16 && lonDeg < 48 && latDeg > -34 && latDeg < 64);
      const isAsia = (lonDeg >= 48 && lonDeg < 146 && latDeg > 6 && latDeg < 66);
      const isNorthAmerica = (lonDeg > -135 && lonDeg < -56 && latDeg > 16 && latDeg < 66);
      const isSouthAmerica = (lonDeg > -82 && lonDeg < -35 && latDeg > -52 && latDeg <= 14);
      const isOceania = (lonDeg > 112 && lonDeg < 154 && latDeg > -40 && latDeg < -11);
      const isLand = isEuropeAfrica || isAsia || isNorthAmerica || isSouthAmerica || isOceania;

      if (isLand || i % 5 === 0) {
        globeDots.push({
          x: Math.cos(theta) * rad,
          y: y,
          z: Math.sin(theta) * rad,
          land: isLand
        });
      }
    }
  })();

  function projectSpherePoint(latDeg, lonDeg, rotLat, rotLon, cx, cy, R) {
    const lat = latDeg * Math.PI / 180;
    const lon = lonDeg * Math.PI / 180 + rotLon;
    const clat = Math.cos(lat);
    const x1 = clat * Math.sin(lon);
    const y1 = Math.sin(lat);
    const z1 = clat * Math.cos(lon);

    const cTilt = Math.cos(rotLat);
    const sTilt = Math.sin(rotLat);
    const y2 = y1 * cTilt - z1 * sTilt;
    const z2 = y1 * sTilt + z1 * cTilt;

    return {
      sx: cx + x1 * R,
      sy: cy - y2 * R,
      z: z2
    };
  }

  function drawOrthographicGlobe() {
    if (!globeCanvas) return;
    const ctx = globeCanvas.getContext('2d');
    const W = globeCanvas.width;
    const H = globeCanvas.height;
    const cx = W * 0.5;
    const cy = H * 0.5;
    const R = W * 0.40;

    globeState.rotLon += (globeState.targetLon - globeState.rotLon) * 0.10;
    globeState.rotLat += (globeState.targetLat - globeState.rotLat) * 0.10;
    if (!globeState.dragging && !state.reducedMotion) {
      globeState.targetLon += 0.0014;
    }

    ctx.clearRect(0, 0, W, H);

    // Subtle atmospheric sphere disc + 0.5px crisp edge
    const grad = ctx.createRadialGradient(cx - R * 0.28, cy - R * 0.28, R * 0.1, cx, cy, R);
    grad.addColorStop(0, '#FFFFFF');
    grad.addColorStop(1, '#F1F3F5');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.10)';
    ctx.lineWidth = 1;
    ctx.stroke();

    const cLon = Math.cos(globeState.rotLon);
    const sLon = Math.sin(globeState.rotLon);
    const cLat = Math.cos(globeState.rotLat);
    const sLat = Math.sin(globeState.rotLat);

    // Draw dotted continents
    for (let i = 0; i < globeDots.length; i++) {
      const p = globeDots[i];
      const x1 = p.x * sLon + p.z * cLon;
      const z1 = p.z * sLon - p.x * cLon;
      const y2 = p.y * cLat - z1 * sLat;
      const z2 = p.y * sLat + z1 * cLat;
      if (z2 < -0.05) continue;

      const alpha = p.land ? (0.22 + z2 * 0.55) : (0.07 + z2 * 0.10);
      ctx.fillStyle = `rgba(0, 0, 0, ${alpha.toFixed(2)})`;
      const dotR = p.land ? 1.65 : 1.0;
      ctx.beginPath();
      ctx.arc(cx + x1 * R, cy - y2 * R, dotR, 0, Math.PI * 2);
      ctx.fill();
    }

    // Draw 4 interactive glowing city pins
    const pal = INK_PALETTES[state.ink] || INK_PALETTES.blue;
    globeState.projectedPins = [];

    Object.keys(GLOBE_CITIES).forEach(function (id) {
      const city = GLOBE_CITIES[id];
      const pt = projectSpherePoint(city.lat, city.lon, globeState.rotLat, globeState.rotLon, cx, cy, R);
      globeState.projectedPins.push({ id: id, sx: pt.sx, sy: pt.sy, z: pt.z });

      if (pt.z < -0.15) return;
      const isSel = globeState.activeCity === id;

      if (isSel) {
        ctx.fillStyle = pal.mid;
        ctx.globalAlpha = 0.35;
        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      ctx.fillStyle = isSel ? pal.deep : '#111111';
      ctx.beginPath();
      ctx.arc(pt.sx, pt.sy, isSel ? 5 : 3.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Crisp city label pill
      ctx.font = `${isSel ? '600' : '500'} 11px -apple-system, BlinkMacSystemFont, "Geist", sans-serif`;
      const tw = ctx.measureText(city.name).width;
      const lx = Math.min(W - tw - 14, Math.max(6, pt.sx + 8));
      const ly = pt.sy - 9;
      ctx.fillStyle = isSel ? '#000000' : 'rgba(255, 255, 255, 0.90)';
      ctx.beginPath();
      ctx.roundRect(lx, ly - 9, tw + 10, 17, 6);
      ctx.fill();
      ctx.fillStyle = isSel ? '#FFFFFF' : '#111111';
      ctx.fillText(city.name, lx + 5, ly + 3);
    });

    requestAnimationFrame(drawOrthographicGlobe);
  }

  function selectGlobeCity(cityId) {
    const city = GLOBE_CITIES[cityId];
    if (!city) return;
    globeState.activeCity = cityId;
    globeState.targetLon = -city.lon * Math.PI / 180;
    globeState.targetLat = -city.lat * 0.55 * Math.PI / 180;

    document.querySelectorAll('[data-globe-city]').forEach(function (btn) {
      const on = btn.getAttribute('data-globe-city') === cityId;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-selected', on ? 'true' : 'false');
    });

    const heading = document.getElementById('cal-active-city-heading');
    const meta = document.getElementById('cal-active-city-meta');
    if (heading) heading.textContent = city.name;
    if (meta) meta.textContent = city.meta;
    filterCalEvents();
  }

  function filterCalEvents() {
    document.querySelectorAll('#cal-events-grid .cal-event-card').forEach(function (card) {
      const cMatch = card.getAttribute('data-city') === globeState.activeCity;
      const catMatch = globeState.activeCat === 'all' || card.getAttribute('data-cat') === globeState.activeCat;
      card.style.display = catMatch ? '' : 'none';
      card.classList.toggle('is-dimmed', !cMatch && globeState.activeCat === 'all');
    });
  }

  function syncCalFilterGlider() {
    const track = document.getElementById('cal-filter-track');
    const ind = document.getElementById('cal-filter-indicator');
    if (!track || !ind) return;
    const active = track.querySelector('.cal-filter-chip.is-active');
    if (!active) return;
    ind.style.width = `${active.offsetWidth}px`;
    ind.style.transform = `translate(${active.offsetLeft}px, ${active.offsetTop}px)`;
  }

  document.querySelectorAll('[data-globe-city]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      selectGlobeCity(btn.getAttribute('data-globe-city'));
    });
  });

  document.querySelectorAll('[data-cal-cat]').forEach(function (chip) {
    chip.addEventListener('click', function () {
      globeState.activeCat = chip.getAttribute('data-cal-cat');
      document.querySelectorAll('[data-cal-cat]').forEach(function (c) {
        const on = c === chip;
        c.classList.toggle('is-active', on);
        c.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      syncCalFilterGlider();
      filterCalEvents();
    });
  });

  document.querySelectorAll('[data-rsvp-btn]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const booked = btn.classList.toggle('is-booked');
      btn.textContent = booked ? '✓ Going' : 'RSVP · 20m';
      showToast(booked ? 'Confirmed Cal.com community RSVP' : 'Released RSVP slot');
    });
  });

  if (globeCanvas) {
    let downX = 0;
    let downY = 0;
    globeCanvas.addEventListener('pointerdown', function (e) {
      globeState.dragging = true;
      globeState.lastX = downX = e.clientX;
      globeState.lastY = downY = e.clientY;
      globeCanvas.setPointerCapture(e.pointerId);
    });
    globeCanvas.addEventListener('pointermove', function (e) {
      if (!globeState.dragging) return;
      const dx = e.clientX - globeState.lastX;
      const dy = e.clientY - globeState.lastY;
      globeState.lastX = e.clientX;
      globeState.lastY = e.clientY;
      globeState.targetLon += dx * 0.011;
      globeState.targetLat = Math.max(-1.1, Math.min(0.6, globeState.targetLat + dy * 0.009));
    });
    globeCanvas.addEventListener('pointerup', function (e) {
      globeState.dragging = false;
      if (Math.hypot(e.clientX - downX, e.clientY - downY) < 6) {
        const rect = globeCanvas.getBoundingClientRect();
        const px = (e.clientX - rect.left) * (globeCanvas.width / rect.width);
        const py = (e.clientY - rect.top) * (globeCanvas.height / rect.height);
        for (let i = 0; i < globeState.projectedPins.length; i++) {
          const pin = globeState.projectedPins[i];
          if (pin.z > -0.1 && Math.hypot(px - pin.sx, py - pin.sy) < 22) {
            selectGlobeCity(pin.id);
            break;
          }
        }
      }
    });
    drawOrthographicGlobe();
  }

  /* ------------------------------------------------------------------------
     10. WORK REPLICA 03: SCHNEIDER ELECTRIC DARK OPERATOR CONSOLE
     ------------------------------------------------------------------------ */
  const seConsole = document.getElementById('se-console');
  const seHourSlider = document.getElementById('se-hour-slider');
  const seTimelineCanvas = document.getElementById('se-timeline-canvas');

  const SE_PRESETS = {
    nominal:      { hour: 14, util: 200.0, wind: 5.20,  solar: 0.40, bess: 0.30, h2: '2,000', bar: 350, price: 42 },
    'wind-surge': { hour: 3,  util: 168.4, wind: 48.60, solar: 0.00, bess: 4.80, h2: '2,340', bar: 368, price: 18 },
    'peak-tariff':{ hour: 19, util: 142.0, wind: 11.40, solar: 0.10, bess: 18.5, h2: '1,620', bar: 342, price: 94 }
  };

  function drawSchneiderTimeline(activeHour) {
    if (!seTimelineCanvas) return;
    const ctx = seTimelineCanvas.getContext('2d');
    const W = seTimelineCanvas.width;
    const H = seTimelineCanvas.height;
    ctx.clearRect(0, 0, W, H);

    const isLight = seConsole && seConsole.getAttribute('data-appearance') === 'light';
    // Subtle vertical hour ticks
    ctx.strokeStyle = isLight ? 'rgba(0,0,0,0.07)' : 'rgba(255,255,255,0.07)';
    ctx.lineWidth = 1;
    for (let h = 0; h < 24; h++) {
      const x = (h / 23) * (W - 20) + 10;
      ctx.beginPath();
      ctx.moveTo(x, 6);
      ctx.lineTo(x, H - 6);
      ctx.stroke();
    }

    function plotCurve(color, fn, fillAlpha) {
      ctx.beginPath();
      for (let h = 0; h <= 23; h++) {
        const x = (h / 23) * (W - 20) + 10;
        const y = H - 8 - fn(h) * (H - 18);
        if (h === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.stroke();

      if (fillAlpha) {
        ctx.lineTo(W - 10, H - 6);
        ctx.lineTo(10, H - 6);
        ctx.closePath();
        ctx.fillStyle = fillAlpha;
        ctx.fill();
      }
    }

    // Tariff threshold (#FF9900), Grid MW (#66BBFF), H2 Electrolyzer Dispatch (#00DD55)
    plotCurve('#FF9900', function (h) { return 0.34 + 0.32 * Math.exp(-Math.pow((h - 19) / 3.2, 2)); }, null);
    plotCurve('#66BBFF', function (h) { return 0.56 + 0.22 * Math.sin(h * 0.35 + 0.8); }, 'rgba(102, 187, 255, 0.12)');
    plotCurve('#00DD55', function (h) { return 0.62 + 0.24 * Math.cos((h - 4) * 0.28); }, 'rgba(0, 221, 85, 0.12)');

    // Active hour scrubber cursor
    const cx = (activeHour / 23) * (W - 20) + 10;
    ctx.strokeStyle = isLight ? '#111111' : '#FAFAFA';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(cx, 2);
    ctx.lineTo(cx, H - 2);
    ctx.stroke();
  }

  function updateSchneiderHour(hour) {
    const h = Number(hour);
    const wind = +(6.2 + 24 * Math.max(0, Math.cos((h - 3) * 0.28))).toFixed(2);
    const solar = +(h >= 7 && h <= 18 ? 14.5 * Math.sin(((h - 7) / 11) * Math.PI) : 0).toFixed(2);
    const util = +(186 + 18 * Math.sin(h * 0.35)).toFixed(2);
    const bess = +(1.2 + 6 * Math.max(0, Math.sin((h - 15) * 0.4))).toFixed(2);
    const supply = (util + wind + solar + bess).toFixed(2);
    const elec = (supply * 0.462).toFixed(2);
    const h2 = Math.round(Number(elec) * 21).toLocaleString('en-US');
    const bar = Math.round(338 + (h % 7) * 3);
    const price = Math.round(24 + 54 * Math.exp(-Math.pow((h - 19) / 3.5, 2)) + (h % 5) * 2);

    const setTxt = function (id, val) {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };
    setTxt('se-val-supply', supply);
    setTxt('se-val-elec', elec);
    setTxt('se-val-h2', h2);
    setTxt('se-val-bar', String(bar));
    setTxt('se-src-utility', `${util.toFixed(2)} MW`);
    setTxt('se-src-wind', `${wind.toFixed(2)} MW`);
    setTxt('se-src-solar', `${solar.toFixed(2)} MW`);
    setTxt('se-src-bess', `${bess.toFixed(2)} MW`);
    setTxt('se-hour-readout', `${String(h).padStart(2, '0')}:00 UTC · €${price}/MWh`);

    const setBar = function (id, pct) {
      const el = document.getElementById(id);
      if (el) el.style.width = `${Math.max(6, Math.min(100, Math.round(pct)))}%`;
    };
    setBar('se-bar-utility', (util / 220) * 100);
    setBar('se-bar-wind', (wind / 35) * 100);
    setBar('se-bar-solar', (solar / 16) * 100);
    setBar('se-bar-bess', (bess / 10) * 100);

    drawSchneiderTimeline(h);
  }

  if (seHourSlider) {
    seHourSlider.addEventListener('input', function () {
      updateSchneiderHour(seHourSlider.value);
    });
  }

  document.querySelectorAll('[data-se-preset]').forEach(function (tab) {
    tab.addEventListener('click', function () {
      const key = tab.getAttribute('data-se-preset');
      const preset = SE_PRESETS[key];
      if (!preset) return;
      document.querySelectorAll('[data-se-preset]').forEach(function (t) {
        const on = t === tab;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      if (seHourSlider) seHourSlider.value = String(preset.hour);
      updateSchneiderHour(preset.hour);
    });
  });

  const seAppearanceBtn = document.getElementById('se-appearance-toggle');
  if (seAppearanceBtn && seConsole) {
    seAppearanceBtn.addEventListener('click', function () {
      const isDark = seConsole.getAttribute('data-appearance') !== 'light';
      const next = isDark ? 'light' : 'dark';
      seConsole.setAttribute('data-appearance', next);
      const lbl = document.getElementById('se-mode-label');
      if (lbl) lbl.textContent = next === 'dark' ? 'Dark Operator' : 'Light Hall Backup';
      drawSchneiderTimeline(seHourSlider ? Number(seHourSlider.value) : 14);
    });
  }

  // Case-study decision drawer toggles
  document.querySelectorAll('[data-toggle-decision]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const targetId = btn.getAttribute('data-toggle-decision');
      const drawer = document.getElementById(targetId);
      if (!drawer) return;
      const willOpen = drawer.hasAttribute('hidden');
      if (willOpen) drawer.removeAttribute('hidden');
      else drawer.setAttribute('hidden', '');
      document.querySelectorAll(`[data-toggle-decision="${targetId}"]`).forEach(function (b) {
        b.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      });
    });
  });

  /* ------------------------------------------------------------------------
     11. ABOUT TABS, PRACTICE Q&A, TASTE NOTES GLIDER & ESSAY READER
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-about-tab]').forEach(function (tab) {
    tab.addEventListener('click', function () {
      const target = tab.getAttribute('data-about-tab');
      document.querySelectorAll('[data-about-tab]').forEach(function (t) {
        const on = t === tab;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      document.querySelectorAll('[data-about-pane]').forEach(function (pane) {
        const on = pane.getAttribute('data-about-pane') === target;
        pane.classList.toggle('is-active', on);
        if (on) pane.removeAttribute('hidden');
        else pane.setAttribute('hidden', '');
      });
    });
  });

  const PRACTICE_ANSWERS = {
    diff: {
      q: 'What makes you different as a design engineer?',
      a: 'I decide directly in the DOM and shader pipeline rather than throwing static vectors over a wall — tuning 0.5px Retina hairlines, spring damping, and zero-CLS font fallbacks in the actual production build.'
    },
    cheval: {
      q: 'Why Cheval + Base UI instead of Tailwind?',
      a: 'Cheval gives me 334 semantic tokens across default/studio densities and light/dark parity on top of @base-ui/react accessibility triggers and @container queries — zero utility bloat and crisp 0.5px rings everywhere.'
    },
    now: {
      q: 'What are you working on now?',
      a: 'Shipping spatial community & time infrastructure at Cal.com, expanding Everytake for multi-branch UI prototyping, and adding new WebGL experiments to /play.'
    }
  };

  document.querySelectorAll('[data-ask-q]').forEach(function (chip) {
    chip.addEventListener('click', function () {
      const item = PRACTICE_ANSWERS[chip.getAttribute('data-ask-q')];
      if (!item) return;
      document.querySelectorAll('[data-ask-q]').forEach(function (c) {
        c.classList.toggle('is-active', c === chip);
      });
      const qEl = document.getElementById('practice-question-label');
      const aEl = document.getElementById('practice-answer-box');
      if (qEl) qEl.textContent = item.q;
      if (aEl) aEl.textContent = item.a;
    });
  });

  // Notes Index Gliding Row Highlight + Essay Switcher
  const ESSAYS = {
    '15': {
      badge: 'Note #15 · Pink Stamp Collected',
      badgeBg: 'var(--pill-pink)',
      badgeFg: 'var(--pill-pink-ink)',
      title: 'Sensibility is the craft',
      deck: "An agent can set the type and build the screen. What it can't do is wince at a list that feels stuck and say why. That response is the craft.",
      date: '30 December 2026',
      read: '4 min read',
      views: '190',
      likes: 4,
      p1: "Design used to pay for command of the materials, and agents have a good part of that now. What's left is the response: noticing that a list feels stuck, saying why, and changing the number. That sensibility is the craft, and a design engineer can act on it without a handoff.",
      subhead: "He couldn't tell which one was good",
      p2: 'When you scale a border-radius: 28px tile into a 16:9 modal using plain CSS transform: scale(), the corners stretch into warped ovals. Writing a 17-step inverse-radius clip-path trajectory takes twenty lines of code — and suddenly the tile feels milled out of solid paper stock:'
    },
    '14': {
      badge: 'Note #14 · Orange Stamp Collected',
      badgeBg: 'var(--pill-orange)',
      badgeFg: 'var(--pill-orange-ink)',
      title: 'The desk: tools shape the hand',
      deck: 'If your design tool only draws static rectangles, every problem starts looking like a static rectangle. Building Everytake changed what I notice.',
      date: '18 December 2026',
      read: '5 min read',
      views: '264',
      likes: 9,
      p1: 'A studio density of 13px Inter with 0.5px spread borders lets three live iterations sit side by side on a 14-inch laptop without chrome competing against the work itself.',
      subhead: 'Why container queries beat viewport queries inside tools',
      p2: 'Scoping every page layout to container: frame / inline-size means a component behaves identically whether rendered full-screen or inside a 390px studio artboard:'
    },
    '13': {
      badge: 'Note #13 · Blue Stamp Collected',
      badgeBg: 'var(--pill-blue)',
      badgeFg: 'var(--pill-blue-ink)',
      title: 'Decide in code',
      deck: 'A 1px solid border is two physical pixels on Retina and makes delicate cards feel heavy. You only feel the relief of 0.5px spread shadows on glass.',
      date: '09 December 2026',
      read: '6 min read',
      views: '318',
      likes: 14,
      p1: 'In Cheval, asymmetric hover timings (90ms in, 140ms out) and 13-stop perceptually eased color-mix scrims replace the muddy defaults that make component kits look generic.',
      subhead: 'Hardware-pixel math in CSS & GLSL',
      p2: 'Even our /play WebGL tiles composite an anti-aliased 8% ink inner border per fragment so white UI screenshots never bleed into the #FFFFFF stage:'
    },
    '12': {
      badge: 'Note #12 · Green Stamp Collected',
      badgeBg: 'var(--pill-green)',
      badgeFg: 'var(--pill-green-ink)',
      title: 'Know what to ask',
      deck: 'When code generation becomes cheap, taste is no longer decoration at the end — it is the specification at the beginning.',
      date: '02 December 2026',
      read: '4 min read',
      views: '241',
      likes: 11,
      p1: 'Naming exact physical constraints — tabular-nums so counters never jitter, round(down, ..., 22px) so chrome snaps to pixel clouds — turns vague prompts into crisp software.',
      subhead: 'Precision vocabulary compounds across a team',
      p2: 'Shared tokens and concrete anti-patterns let every engineer and agent ship interfaces that feel unmistakably authored by one hand:'
    }
  };

  const notesIndex = document.getElementById('notes-index');
  const notesGlider = document.getElementById('notes-row-glider');

  if (notesIndex && notesGlider) {
    notesIndex.querySelectorAll('.av-note-row').forEach(function (row) {
      row.addEventListener('pointerenter', function () {
        notesGlider.style.opacity = '1';
        notesGlider.style.height = `${row.offsetHeight}px`;
        notesGlider.style.transform = `translateY(${row.offsetTop}px)`;
      });
    });
    notesIndex.addEventListener('pointerleave', function () {
      notesGlider.style.opacity = '0';
    });
  }

  function selectNote(noteId) {
    const data = ESSAYS[noteId];
    if (!data) return;

    document.querySelectorAll('[data-note-select]').forEach(function (el) {
      const match = el.getAttribute('data-note-select') === noteId;
      el.classList.toggle('is-selected', match);
      el.classList.toggle('is-active', match);
    });

    const badge = document.getElementById('essay-stamp-chip');
    if (badge) {
      badge.textContent = data.badge;
      badge.style.background = data.badgeBg;
      badge.style.color = data.badgeFg;
    }

    const fields = {
      'essay-reader-title': data.title,
      'essay-reader-deck': data.deck,
      'essay-reader-date': data.date,
      'essay-reader-readtime': data.read,
      'essay-view-count': data.views,
      'essay-like-count': String(data.likes),
      'essay-reader-p1': data.p1,
      'essay-reader-subhead': data.subhead,
      'essay-reader-p2': data.p2
    };
    Object.keys(fields).forEach(function (id) {
      const node = document.getElementById(id);
      if (node) node.textContent = fields[id];
    });

    const likeBtn = document.getElementById('essay-like-btn');
    if (likeBtn) {
      likeBtn.classList.remove('is-liked');
      likeBtn.setAttribute('aria-pressed', 'false');
    }

    const body = document.getElementById('essay-reader-body');
    const collapseBtn = document.getElementById('essay-collapse-btn');
    if (body && body.hasAttribute('hidden')) {
      body.removeAttribute('hidden');
      if (collapseBtn) {
        collapseBtn.textContent = 'Collapse reader';
        collapseBtn.setAttribute('aria-expanded', 'true');
      }
    }
  }

  document.querySelectorAll('[data-note-select]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      selectNote(btn.getAttribute('data-note-select'));
    });
  });

  const essayCollapseBtn = document.getElementById('essay-collapse-btn');
  const essayBody = document.getElementById('essay-reader-body');
  if (essayCollapseBtn && essayBody) {
    essayCollapseBtn.addEventListener('click', function () {
      const open = !essayBody.hasAttribute('hidden');
      if (open) {
        essayBody.setAttribute('hidden', '');
        essayCollapseBtn.textContent = 'Expand essay reader';
        essayCollapseBtn.setAttribute('aria-expanded', 'false');
      } else {
        essayBody.removeAttribute('hidden');
        essayCollapseBtn.textContent = 'Collapse reader';
        essayCollapseBtn.setAttribute('aria-expanded', 'true');
      }
    });
  }

  const likeBtn = document.getElementById('essay-like-btn');
  if (likeBtn) {
    likeBtn.addEventListener('click', function () {
      const countEl = document.getElementById('essay-like-count');
      if (!countEl) return;
      const liked = likeBtn.classList.toggle('is-liked');
      likeBtn.setAttribute('aria-pressed', liked ? 'true' : 'false');
      const cur = parseInt(countEl.textContent, 10) || 4;
      countEl.textContent = String(liked ? cur + 1 : Math.max(1, cur - 1));
    });
  }

  const copyCodeBtn = document.getElementById('copy-essay-code-btn');
  if (copyCodeBtn) {
    copyCodeBtn.addEventListener('click', function () {
      const block = document.getElementById('essay-code-block');
      if (!block) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(block.textContent || '').catch(function () {});
      }
      copyCodeBtn.textContent = '✓ Copied';
      showToast('Copied Cheval FLIP & 0.5px hairline snippet');
      setTimeout(function () { copyCodeBtn.textContent = 'Copy snippet'; }, 1600);
    });
  }

  /* ------------------------------------------------------------------------
     12. LIVE 3-CITY CLOCKS (Wroclaw, Amsterdam, San Francisco)
     ------------------------------------------------------------------------ */
  function updateCityClocks() {
    const now = new Date();
    function fmt(tz) {
      try {
        return new Intl.DateTimeFormat('en-GB', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
          timeZone: tz
        }).format(now);
      } catch (e) {
        return '13:14';
      }
    }
    const wEl = document.getElementById('clock-wroclaw');
    const aEl = document.getElementById('clock-amsterdam');
    const sEl = document.getElementById('clock-sf');
    if (wEl) wEl.textContent = fmt('Europe/Warsaw');
    if (aEl) aEl.textContent = fmt('Europe/Amsterdam');
    if (sEl) sEl.textContent = fmt('America/Los_Angeles');
  }

  /* ------------------------------------------------------------------------
     13. PERFORATED VISITOR PASS NO. 128 MODAL, 3D FLIP, STAMP BOOK & @2X PNG
     ------------------------------------------------------------------------ */
  const passModal = document.getElementById('visitor-pass-modal');
  const passCloseBtn = document.getElementById('pass-modal-close');
  const passTicket3d = document.getElementById('pass-ticket-3d');
  const passNameInput = document.getElementById('pass-name-input');
  const passDisplayName = document.getElementById('pass-display-name');
  const passDisplayRole = document.getElementById('pass-display-role');
  const passDisplayCode = document.getElementById('pass-display-code');
  const stampAlbumGrid = document.getElementById('pass-stamp-album');
  let previousFocusEl = null;

  function computePassCode(seed, name) {
    if (seed === 128 && name === 'Andreas Visitor') return 'D2PK-ZTAU';
    const alphabet = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
    const rand = mulberry32(seed * 97 + name.length * 53 + (name.charCodeAt(0) || 65));
    let out = '';
    for (let i = 0; i < 8; i++) {
      if (i === 4) out += '-';
      out += alphabet[Math.floor(rand() * alphabet.length)];
    }
    return out;
  }

  function syncPassDOM() {
    if (passNameInput && passNameInput.value !== state.passName) {
      passNameInput.value = state.passName;
    }
    if (passDisplayName) {
      passDisplayName.textContent = state.passName || 'Andreas Visitor';
      passDisplayName.style.fontSize = (state.passName.length > 21) ? '18px' : '22px';
    }
    if (passDisplayRole) passDisplayRole.textContent = state.passRole;
    if (passDisplayCode) passDisplayCode.textContent = state.passCode;

    document.querySelectorAll('.av-role-chip').forEach(function (chip) {
      const on = chip.getAttribute('data-role-val') === state.passRole;
      chip.classList.toggle('is-active', on);
      chip.setAttribute('aria-checked', on ? 'true' : 'false');
    });
  }

  // Build 42-slot (6x7) Stamp Album on back of Visitor Pass
  function renderStampAlbum() {
    if (!stampAlbumGrid) return;
    stampAlbumGrid.innerHTML = '';
    const slotThemes = {
      12: { bg: '#DAF6E3', fg: '#104A2F', mark: '📖 12' },
      13: { bg: '#E0EFFD', fg: '#10406B', mark: '📐 13' },
      14: { bg: '#FFE7D3', fg: '#6A3210', mark: '🎗 14' },
      15: { bg: '#FBE5F2', fg: '#68234D', mark: 'Tuning 15' }
    };

    for (let i = 1; i <= 42; i++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'av-album-slot tabular-nums';
      const earned = state.earnedStamps.has(i);
      if (earned) {
        btn.classList.add('is-earned');
        const th = slotThemes[i] || { bg: '#EFE9FE', fg: '#442A7B', mark: `✷ ${i}` };
        btn.style.setProperty('--slot-bg', th.bg);
        btn.style.setProperty('--slot-fg', th.fg);
        btn.textContent = i === 15 ? 'Ψ 15' : th.mark;
      } else {
        btn.textContent = String(i);
      }
      btn.setAttribute('aria-label', earned ? `Stamp #${i} collected` : `Stamp slot #${i} — click to stamp`);
      btn.addEventListener('click', function (ev) {
        ev.stopPropagation();
        if (state.earnedStamps.has(i) && i > 15) {
          state.earnedStamps.delete(i);
        } else {
          state.earnedStamps.add(i);
        }
        const counter = document.getElementById('stamp-book-count');
        if (counter) counter.textContent = String(state.earnedStamps.size);
        renderStampAlbum();
      });
      stampAlbumGrid.appendChild(btn);
    }
    const counter = document.getElementById('stamp-book-count');
    if (counter) counter.textContent = String(state.earnedStamps.size);
  }

  function openPassModal() {
    if (!passModal) return;
    previousFocusEl = document.activeElement;
    passModal.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
    syncCanvasSize(modalSkyCanvas, modalMetrics);
    renderStageSky(modalSkyCanvas, modalMetrics, performance.now() * 0.001, state.passSeed + 5, 0.34, 0.44);
    renderVisitorPassCanvases();
    if (passCloseBtn) passCloseBtn.focus();
  }

  function closePassModal() {
    if (!passModal || passModal.hidden) return;
    passModal.setAttribute('hidden', '');
    document.body.style.overflow = '';
    if (previousFocusEl && typeof previousFocusEl.focus === 'function') {
      previousFocusEl.focus();
    }
  }

  document.getElementById('pass-dock-btn')?.addEventListener('click', openPassModal);
  document.querySelectorAll('[data-open-pass]').forEach(function (btn) {
    btn.addEventListener('click', openPassModal);
  });
  if (passCloseBtn) passCloseBtn.addEventListener('click', closePassModal);
  if (passModal) {
    passModal.addEventListener('click', function (e) {
      if (e.target === passModal || e.target.classList.contains('av-pass-modal__stage')) {
        closePassModal();
      }
    });
  }

  // 3D rotateY(180deg) flip
  function togglePassFlip() {
    state.passFlipped = !state.passFlipped;
    if (passTicket3d) passTicket3d.classList.toggle('is-flipped', state.passFlipped);
  }

  document.querySelectorAll('[data-flip-pass]').forEach(function (btn) {
    btn.addEventListener('click', togglePassFlip);
  });
  if (passTicket3d) {
    passTicket3d.addEventListener('click', function (e) {
      if (e.target.closest('button')) return;
      togglePassFlip();
    });
  }

  // Live Name, Role & New Sky customizer controls
  if (passNameInput) {
    passNameInput.addEventListener('input', function () {
      state.passName = passNameInput.value.trim() || 'Andreas Visitor';
      state.passCode = computePassCode(state.passSeed, state.passName);
      syncPassDOM();
      renderVisitorPassCanvases();
      savePassState();
    });
  }

  document.querySelectorAll('.av-role-chip').forEach(function (chip) {
    chip.addEventListener('click', function () {
      state.passRole = chip.getAttribute('data-role-val') || 'Designer';
      syncPassDOM();
      savePassState();
    });
  });

  let spinAngle = 0;
  const newSkyBtn = document.getElementById('pass-new-sky-btn');
  if (newSkyBtn) {
    newSkyBtn.addEventListener('click', function () {
      state.passSeed = (state.passSeed + 41) % 997 + 1;
      state.passCode = computePassCode(state.passSeed, state.passName);
      spinAngle += 360;
      const icon = document.getElementById('pass-spin-icon');
      if (icon) icon.style.transform = `rotate(${spinAngle}deg)`;
      syncPassDOM();
      repaintAllSkies();
      savePassState();
    });
  }

  // Working @2x (720x1168px) Offscreen Canvas PNG Pass Exporter!
  const downloadPassBtn = document.getElementById('pass-download-btn');
  if (downloadPassBtn) {
    downloadPassBtn.addEventListener('click', function () {
      const W = 720;
      const H = 1168;
      const out = document.createElement('canvas');
      out.width = W;
      out.height = H;
      const ctx = out.getContext('2d');
      const pal = INK_PALETTES[state.ink] || INK_PALETTES.blue;

      // 1. White Ticket Stock
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, W, H);

      // 2. Punch Perforated Top & Bottom Semicircle Teeth + Internal Tear Line
      ctx.save();
      ctx.globalCompositeOperation = 'destination-out';
      for (let x = 12; x < W; x += 24) {
        ctx.beginPath();
        ctx.arc(x, 0, 7, 0, Math.PI * 2);
        ctx.arc(x, H, 7, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // 3. Header Typography
      ctx.fillStyle = '#000000';
      ctx.font = '500 28px -apple-system, BlinkMacSystemFont, "Geist", sans-serif';
      ctx.fillText('Visitor pass', 40, 70);
      ctx.textAlign = 'right';
      ctx.fillText('No. 128', W - 40, 70);
      ctx.textAlign = 'left';

      // 4. Copy 16x16 Pixel-Sky Art Square at @2x crispness (640x640)
      const artSrc = document.getElementById('pass-art-canvas');
      if (artSrc) {
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(artSrc, 40, 96, 640, 640);
      }

      // 5. Holder Identity
      ctx.fillStyle = '#000000';
      ctx.font = '500 44px -apple-system, BlinkMacSystemFont, "Geist", sans-serif';
      ctx.fillText(state.passName, 40, 796);
      ctx.fillStyle = '#646464';
      ctx.font = '400 28px -apple-system, BlinkMacSystemFont, "Geist", sans-serif';
      ctx.fillText(state.passRole, 40, 836);
      ctx.fillStyle = '#000000';
      ctx.font = '400 26px -apple-system, BlinkMacSystemFont, "Geist", sans-serif';
      ctx.fillText('The 128th person to pick up a pass here.', 40, 886);

      // 6. Internal Perforated Colored Tear Dots
      ctx.fillStyle = pal.deep;
      for (let x = 12; x <= W; x += 24) {
        ctx.beginPath();
        ctx.arc(x, 932, 6, 0, Math.PI * 2);
        ctx.fill();
      }

      // 7. Bottom Facts & Pixel Checksum Barcode
      const rows = [
        ['First visit', '20 December 2026', 994],
        ['Visits', String(state.passVisits), 1044],
        ['Pass ID', '', 1094]
      ];
      rows.forEach(function (r) {
        ctx.fillStyle = '#646464';
        ctx.font = '400 26px -apple-system, BlinkMacSystemFont, "Geist", sans-serif';
        ctx.fillText(r[0], 40, r[2]);
        if (r[1]) {
          ctx.fillStyle = '#000000';
          ctx.fillText(r[1], 210, r[2]);
        }
      });

      const barSrc = document.getElementById('pass-barcode-canvas');
      if (barSrc) {
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(barSrc, 210, 1072, 144, 24);
      }
      ctx.fillStyle = '#000000';
      ctx.font = '500 26px -apple-system, BlinkMacSystemFont, "Geist Mono", monospace';
      ctx.fillText(state.passCode, 372, 1094);

      const link = document.createElement('a');
      link.download = `andreas-vision-pass-128-${state.ink}.png`;
      link.href = out.toDataURL('image/png');
      link.click();
      showToast(`Downloaded @2x Retina Visitor Pass (${W}×${H} PNG)`);
    });
  }

  /* ------------------------------------------------------------------------
     14. KEYBOARD ESCAPE, POINTER PARALLAX, WINDOW BLUR & TOAST HELPER
     ------------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(msg) {
    const toast = document.getElementById('av-toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.removeAttribute('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.setAttribute('hidden', '');
    }, 2600);
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (passModal && !passModal.hidden) closePassModal();
      if (navToggle && navToggle.getAttribute('aria-expanded') === 'true') setDrawerOpen(false);
    }
  });

  window.addEventListener('pointermove', function (e) {
    state.pointerX = e.clientX / Math.max(1, window.innerWidth);
    state.pointerY = e.clientY / Math.max(1, window.innerHeight);
  }, { passive: true });

  window.addEventListener('blur', function () {
    document.documentElement.dataset.windowInactive = 'true';
  });
  window.addEventListener('focus', function () {
    delete document.documentElement.dataset.windowInactive;
  });

  function syncSwitcherHeight() {
    const sw = document.getElementById('suite-switcher');
    if (sw) {
      document.documentElement.style.setProperty('--switcher-h', `${Math.round(sw.getBoundingClientRect().height)}px`);
    }
  }

  window.addEventListener('resize', function () {
    syncSwitcherHeight();
    repaintAllSkies();
    syncCalFilterGlider();
    renderHighlighterStrokes();
  });

  /* ------------------------------------------------------------------------
     15. INITIALIZE ALL SUBSYSTEMS ON BOOT
     ------------------------------------------------------------------------ */
  syncSwitcherHeight();
  syncPassDOM();
  renderStampAlbum();
  renderPostageStamps();
  setVisitorInk(state.ink, false);
  syncEverytakeTokens();
  syncCalFilterGlider();
  updateSchneiderHour(14);
  updateCityClocks();
  setInterval(updateCityClocks, 30000);
  requestAnimationFrame(skyLoop);
})();

/**
 * Andreas.vision Design System ("andreas-vision-precision") — Page 04:
 * Forensic & Retina Archive (20/20 Ground-Truth @2x & @3x Captures)
 *
 * Features:
 * 1. ResizeObserver zero-overlap sticky toolbar sync beneath .suite-switcher
 * 2. Live 5-Tone 22px Checkerboard-Dithered Pixel-Sky <canvas> (re-inks across 5 Visitor Inks!)
 * 3. 5 Pre-Paint Visitor Ink switcher (Blue, Orange, Pink, Green, Purple) + Light/Dark parity
 * 4. 5-category filter pills + 2-Col / 1-Col density segmented switch
 * 5. Click-to-copy Cheval token chips + native <dialog> 1:1 Retina lightbox
 */
(function () {
  'use strict';

  const INK_PALETTES = {
    blue:   { label: 'Blue #00AAFF',   deep: '#00AAFF', mid: '#77CCFF' },
    orange: { label: 'Orange #FF9900', deep: '#FF9900', mid: '#FFBB66' },
    pink:   { label: 'Pink #FF44AA',   deep: '#FF44AA', mid: '#FF88CC' },
    green:  { label: 'Green #44CC88',  deep: '#44CC88', mid: '#88CCAA' },
    purple: { label: 'Purple #8800FF', deep: '#8800FF', mid: '#BB33FF' }
  };

  const rootEl = document.documentElement;
  const suiteBar = document.querySelector('.suite-switcher');
  const toolbarBar = document.getElementById('av-toolbar-bar');
  const skyCanvas = document.getElementById('av-hero-sky');

  // 1. Keep sticky filter bar docked flush beneath .suite-switcher with 0px overlap across all viewports
  function syncSuiteHeight() {
    if (!suiteBar || !toolbarBar) return;
    const pos = window.getComputedStyle(suiteBar).position;
    if (pos === 'sticky' || pos === 'fixed') {
      toolbarBar.style.top = Math.ceil(suiteBar.getBoundingClientRect().height) + 'px';
    } else {
      toolbarBar.style.top = '0px';
    }
  }

  syncSuiteHeight();
  if (suiteBar && typeof ResizeObserver === 'function') {
    new ResizeObserver(syncSuiteHeight).observe(suiteBar);
  }
  window.addEventListener('resize', syncSuiteHeight, { passive: true });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(syncSuiteHeight);
  }

  // 2. Procedural 5-Tone 22px Checkerboard-Dithered Pixel-Sky Hero Canvas
  function drawPixelSky() {
    if (!skyCanvas || !skyCanvas.getContext) return;
    const rect = skyCanvas.parentElement
      ? skyCanvas.parentElement.getBoundingClientRect()
      : { width: 1440, height: 420 };
    const cssW = Math.max(320, Math.ceil(rect.width));
    const cssH = Math.max(220, Math.ceil(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    skyCanvas.width = Math.round(cssW * dpr);
    skyCanvas.height = Math.round(cssH * dpr);

    const ctx = skyCanvas.getContext('2d');
    if (!ctx) return;

    const inkKey = rootEl.getAttribute('data-ink') || 'blue';
    const isDark = rootEl.getAttribute('data-appearance') === 'dark';
    const pal = INK_PALETTES[inkKey] || INK_PALETTES.blue;
    const deep = pal.deep;
    const mid = pal.mid;
    const pale = isDark ? '#0D0D0D' : '#FFFFFF';

    const cell = 22;
    const cols = Math.ceil(cssW / cell);
    const rows = Math.ceil(cssH / cell);
    const sub = Math.max(2, Math.round((cell * dpr) / 6));

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x0 = Math.round(c * cell * dpr);
        const y0 = Math.round(r * cell * dpr);
        const x1 = Math.round((c + 1) * cell * dpr);
        const y1 = Math.round((r + 1) * cell * dpr);
        const w = x1 - x0;
        const h = y1 - y0;

        // Deterministic cloud field parting around center editorial paper card
        const nx = (c + 0.5) / cols - 0.5;
        const ny = (r + 0.5) / rows - 0.5;
        const edgeDist = Math.max(Math.abs(nx) * 1.9, Math.abs(ny) * 1.85);
        const wave =
          Math.sin(c * 0.52 + r * 0.31) * 0.16 +
          Math.cos(c * 0.27 - r * 0.63) * 0.12;
        const toneVal = edgeDist + wave;

        // 5 Tones from 3 Colors: 0=pale, 1=dither(mid,pale), 2=mid, 3=dither(deep,mid), 4=deep
        let tone = 2;
        if (toneVal < 0.38) tone = 0;
        else if (toneVal < 0.54) tone = 1;
        else if (toneVal < 0.72) tone = 2;
        else if (toneVal < 0.88) tone = 3;
        else tone = 4;

        if (tone === 0) {
          ctx.fillStyle = pale;
          ctx.fillRect(x0, y0, w, h);
        } else if (tone === 2) {
          ctx.fillStyle = mid;
          ctx.fillRect(x0, y0, w, h);
        } else if (tone === 4) {
          ctx.fillStyle = deep;
          ctx.fillRect(x0, y0, w, h);
        } else {
          // 50% crisp pixel checkerboard dithering
          const cA = tone === 1 ? pale : mid;
          const cB = tone === 1 ? mid : deep;
          ctx.fillStyle = cA;
          ctx.fillRect(x0, y0, w, h);
          ctx.fillStyle = cB;
          for (let py = y0, ry = 0; py < y1; py += sub, ry++) {
            for (let px = x0, rx = 0; px < x1; px += sub, rx++) {
              if ((rx + ry) % 2 === 0) {
                ctx.fillRect(px, py, Math.min(sub, x1 - px), Math.min(sub, y1 - py));
              }
            }
          }
        }
      }
    }
  }

  // Toast helper
  const toast = document.getElementById('av-toast');
  const toastText = document.getElementById('av-toast-text');
  let toastTimer = null;

  function showToast(msg) {
    if (!toast || !toastText) return;
    toastText.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.hidden = true;
    }, 2200);
  }

  function copyText(val, label) {
    if (!val) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(val).then(
        function () {
          showToast(label || 'Copied ' + val);
        },
        function () {
          showToast(val);
        }
      );
    } else {
      showToast(val);
    }
  }

  // 3. 5 Visitor Ink Switcher (Blue, Orange, Pink, Green, Purple)
  const inkBtns = Array.from(document.querySelectorAll('[data-set-ink]'));
  function applyInk(ink, announce) {
    const key = INK_PALETTES[ink] ? ink : 'blue';
    rootEl.setAttribute('data-ink', key);
    inkBtns.forEach(function (b) {
      const active = b.getAttribute('data-set-ink') === key;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    try {
      localStorage.setItem('av-visitor-ink', key);
    } catch (_) { /* offline/sandbox safe */ }
    drawPixelSky();
    if (announce) {
      showToast('Visitor Ink: ' + INK_PALETTES[key].label);
    }
  }

  inkBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyInk(btn.getAttribute('data-set-ink') || 'blue', true);
    });
  });

  // 4. Cheval Light / Dark Appearance Toggle
  const themeBtns = Array.from(document.querySelectorAll('[data-set-appearance]'));
  function applyAppearance(mode, announce) {
    const next = mode === 'dark' ? 'dark' : 'light';
    rootEl.setAttribute('data-appearance', next);
    document.body.setAttribute('data-appearance', next);
    themeBtns.forEach(function (b) {
      const active = b.getAttribute('data-set-appearance') === next;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    drawPixelSky();
    syncSuiteHeight();
    if (announce) {
      showToast(next === 'dark' ? 'Cheval Appearance: Dark (#000000 / #191919)' : 'Cheval Appearance: Light (#FFFFFF / #F8F8F8)');
    }
  }

  themeBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyAppearance(btn.getAttribute('data-set-appearance') || 'light', true);
    });
  });

  // Restore persisted Visitor Ink if set
  let initialInk = 'blue';
  try {
    const saved = localStorage.getItem('av-visitor-ink');
    if (saved && INK_PALETTES[saved]) initialInk = saved;
  } catch (_) { /* ignore */ }
  applyInk(initialInk, false);
  window.addEventListener('resize', drawPixelSky, { passive: true });

  // 5. Category Filters (All 20 / /play Spatial Wall & FLIP / Split Nav & Visitor Pass / 5-Tone Pixel Sky & Editorial / Cheval Studio & Dark Mode)
  const cards = Array.from(document.querySelectorAll('[data-board-card]'));
  const filterBtns = Array.from(document.querySelectorAll('[data-filter]'));
  const viewBtns = Array.from(document.querySelectorAll('[data-view-mode]'));
  const grid = document.getElementById('av-boards-grid');

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const cat = btn.getAttribute('data-filter') || 'all';
      filterBtns.forEach(function (b) {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      cards.forEach(function (card) {
        const cats = (card.getAttribute('data-category') || '').split(' ');
        card.hidden = !(cat === 'all' || cats.includes(cat));
      });
    });
  });

  // 6. Grid Density Toggle (2-Col Wall vs 1-Col Deep Study)
  viewBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const mode = btn.getAttribute('data-view-mode');
      viewBtns.forEach(function (b) {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      if (grid) {
        grid.classList.toggle('is-single-col', mode === 'single');
      }
    });
  });

  // 7. Click-to-Copy Cheval Token Chips
  document.querySelectorAll('[data-copy-token]').forEach(function (chip) {
    chip.addEventListener('click', function (e) {
      e.stopPropagation();
      const val = chip.getAttribute('data-copy-token') || '';
      copyText(val, 'Copied ' + val);
    });
  });

  // 8. Native <dialog> Full-Resolution Retina Lightbox
  const dialog = document.getElementById('forensic-lightbox');
  const lbImg = document.getElementById('lb-img');
  const lbNum = document.getElementById('lb-num');
  const lbTitle = document.getElementById('lb-title');
  const lbDesc = document.getElementById('lb-desc');
  const lbPath = document.getElementById('lb-path');
  const lbPrev = document.getElementById('lb-prev');
  const lbNext = document.getElementById('lb-next');
  const lbZoom = document.getElementById('lb-zoom');
  const lbClose = document.getElementById('lb-close');

  let currentIdx = 0;

  function zoomLabelFor(isMobile, isMacro, zoomed) {
    if (zoomed) return 'Fit Window';
    if (isMobile) return '1:1 Retina (1170px)';
    if (isMacro) return '1:1 Retina (1120px)';
    return '1:1 Retina (2880px)';
  }

  function renderSlide(index) {
    if (!cards.length || !lbImg) return;
    currentIdx = (index + cards.length) % cards.length;
    const card = cards[currentIdx];
    const img = card.querySelector('.av-board-img');
    const numEl = card.querySelector('.av-board-num');
    const titleEl = card.querySelector('.av-board-title');
    const descEl = card.querySelector('.av-board-desc');
    const fileEl = card.querySelector('.av-board-file');
    const isMobile = card.hasAttribute('data-mobile-board');
    const isMacro = card.hasAttribute('data-macro-board');

    lbImg.src = img ? img.getAttribute('src') || '' : '';
    lbImg.alt = img ? img.getAttribute('alt') || '' : '';
    lbImg.classList.remove('is-retina-zoom');
    lbImg.classList.toggle('is-mobile-capture', isMobile);
    lbImg.classList.toggle('is-macro-capture', isMacro);

    if (lbZoom) {
      lbZoom.textContent = zoomLabelFor(isMobile, isMacro, false);
    }

    const numTxt = numEl ? numEl.textContent.trim() : String(currentIdx + 1).padStart(2, '0');
    if (lbNum) lbNum.textContent = 'Board ' + numTxt + ' · ' + (currentIdx + 1) + ' / ' + cards.length;
    if (lbTitle && titleEl) lbTitle.textContent = titleEl.textContent.trim();
    if (lbDesc && descEl) lbDesc.textContent = descEl.textContent.trim();
    if (lbPath && fileEl) {
      const pathStr = fileEl.textContent.trim();
      lbPath.textContent = pathStr;
      lbPath.setAttribute('data-path-val', pathStr);
    }
  }

  function openLightbox(index) {
    if (!dialog) return;
    renderSlide(index);
    if (typeof dialog.showModal === 'function') {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
  }

  function closeLightbox() {
    if (!dialog) return;
    if (typeof dialog.close === 'function' && dialog.open) {
      dialog.close();
    } else {
      dialog.removeAttribute('open');
    }
  }

  cards.forEach(function (card, idx) {
    const well = card.querySelector('.av-board-well');
    const openBtn = card.querySelector('[data-open-board]');

    if (well) {
      well.addEventListener('click', function () {
        openLightbox(idx);
      });
      well.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(idx);
        }
      });
    }

    if (openBtn) {
      openBtn.addEventListener('click', function () {
        openLightbox(idx);
      });
    }
  });

  if (lbPrev) {
    lbPrev.addEventListener('click', function () {
      renderSlide(currentIdx - 1);
    });
  }
  if (lbNext) {
    lbNext.addEventListener('click', function () {
      renderSlide(currentIdx + 1);
    });
  }
  if (lbZoom && lbImg) {
    lbZoom.addEventListener('click', function () {
      const zoomed = lbImg.classList.toggle('is-retina-zoom');
      const isMobile = lbImg.classList.contains('is-mobile-capture');
      const isMacro = lbImg.classList.contains('is-macro-capture');
      lbZoom.textContent = zoomLabelFor(isMobile, isMacro, zoomed);
    });
    lbImg.addEventListener('click', function () {
      if (lbImg.classList.contains('is-retina-zoom')) {
        lbImg.classList.remove('is-retina-zoom');
        const isMobile = lbImg.classList.contains('is-mobile-capture');
        const isMacro = lbImg.classList.contains('is-macro-capture');
        lbZoom.textContent = zoomLabelFor(isMobile, isMacro, false);
      }
    });
  }
  if (lbPath) {
    lbPath.addEventListener('click', function () {
      const p = lbPath.getAttribute('data-path-val') || lbPath.textContent || '';
      copyText(p, 'Copied ' + p);
    });
  }
  if (lbClose) {
    lbClose.addEventListener('click', closeLightbox);
  }
  if (dialog) {
    dialog.addEventListener('click', function (e) {
      if (e.target === dialog) closeLightbox();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (!dialog || !dialog.open) return;
    if (e.key === 'ArrowLeft') renderSlide(currentIdx - 1);
    if (e.key === 'ArrowRight') renderSlide(currentIdx + 1);
  });
})();

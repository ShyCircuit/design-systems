/**
 * Better-Vault Design System ("better-vault-precision") — Page 04: Forensic & Retina Boards
 * ResizeObserver zero-overlap sticky toolbar sync, 5-category filter pills,
 * Dual-World canvas toggle (Editorial Paper #FDFDFD vs OKLCH Dark #0A0A0A),
 * click-to-copy token chips, and native <dialog> full-resolution Retina lightbox.
 */
(function () {
  'use strict';

  const suiteBar = document.querySelector('.suite-switcher');
  const toolbarBar = document.querySelector('.bv-toolbar-bar');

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

  const cards = Array.from(document.querySelectorAll('[data-board-card]'));
  const filterBtns = Array.from(document.querySelectorAll('[data-filter]'));
  const viewBtns = Array.from(document.querySelectorAll('[data-view-mode]'));
  const canvasBtns = Array.from(document.querySelectorAll('[data-set-canvas]'));
  const grid = document.getElementById('bv-boards-grid');
  const toast = document.getElementById('bv-toast');
  const toastText = document.getElementById('bv-toast-text');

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

  // 2. Dual-World Surface Canvas Mode (Editorial Paper #FDFDFD vs OKLCH Dark #0A0A0A)
  canvasBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const mode = btn.getAttribute('data-set-canvas') || 'paper';
      if (mode === 'dark') {
        document.body.setAttribute('data-canvas', 'dark');
      } else {
        document.body.removeAttribute('data-canvas');
      }
      canvasBtns.forEach(function (b) {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      showToast(mode === 'dark' ? 'Canvas: OKLCH Dark (#0A0A0A)' : 'Canvas: Editorial Paper (#FDFDFD)');
      syncSuiteHeight();
    });
  });

  // 3. Category Filter Pills (All 14 / Pixel Sky & Vault / Chromatic Bento & MCP / Subpages / Panel UI & Fumadocs)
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

  // 4. Concentric 12px -> 8px Density Toggle (2-Col Bento vs 1-Col Deep Study)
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

  // 5. Click-to-Copy Dual-World CSS Token Chips
  document.querySelectorAll('[data-copy-token]').forEach(function (chip) {
    chip.addEventListener('click', function (e) {
      e.stopPropagation();
      const val = chip.getAttribute('data-copy-token') || '';
      copyText(val, 'Copied ' + val);
    });
  });

  // 6. Native <dialog> Full-Resolution Retina Lightbox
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

  function renderSlide(index) {
    if (!cards.length || !lbImg) return;
    currentIdx = (index + cards.length) % cards.length;
    const card = cards[currentIdx];
    const img = card.querySelector('.bv-board-img');
    const numEl = card.querySelector('.bv-board-num');
    const titleEl = card.querySelector('.bv-board-title');
    const descEl = card.querySelector('.bv-board-desc');
    const fileEl = card.querySelector('.bv-board-file');
    const isMobile = card.hasAttribute('data-mobile-board');

    const src = img ? img.getAttribute('src') || '' : '';
    const alt = img ? img.getAttribute('alt') || '' : '';
    lbImg.src = src;
    lbImg.alt = alt;
    lbImg.classList.remove('is-retina-zoom');
    lbImg.classList.toggle('is-mobile-capture', isMobile);
    if (lbZoom) {
      lbZoom.textContent = isMobile ? '1:1 Retina (1170px)' : '1:1 Retina (2880px)';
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
    const well = card.querySelector('.bv-board-well');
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
      lbZoom.textContent = zoomed
        ? 'Fit Window'
        : isMobile
          ? '1:1 Retina (1170px)'
          : '1:1 Retina (2880px)';
    });
    lbImg.addEventListener('click', function () {
      if (lbImg.classList.contains('is-retina-zoom')) {
        lbImg.classList.remove('is-retina-zoom');
        const isMobile = lbImg.classList.contains('is-mobile-capture');
        lbZoom.textContent = isMobile ? '1:1 Retina (1170px)' : '1:1 Retina (2880px)';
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

/**
 * Agently Design System ("agently-precision") — Page 04: Forensic Gallery Controller
 * Category filtering, 2-col / 1-col study mode, 4-Look live switcher,
 * click-to-copy token chips, and native <dialog> full-resolution Retina lightbox.
 */
(function () {
  'use strict';

  // Keep sticky filter toolbar docked flush below .suite-switcher on desktop with zero overlap
  const suiteBar = document.querySelector('.suite-switcher');
  const toolbarBar = document.querySelector('.ag-toolbar-bar');
  function syncSuiteHeight() {
    if (!suiteBar || !toolbarBar) return;
    if (window.innerWidth >= 1180) {
      toolbarBar.style.top = suiteBar.offsetHeight + 'px';
    } else {
      toolbarBar.style.top = '';
    }
  }
  syncSuiteHeight();
  if (suiteBar && typeof ResizeObserver === 'function') {
    new ResizeObserver(syncSuiteHeight).observe(suiteBar);
  }
  window.addEventListener('resize', syncSuiteHeight);

  const cards = Array.from(document.querySelectorAll('[data-board-card]'));
  const filterBtns = Array.from(document.querySelectorAll('[data-filter]'));
  const viewBtns = Array.from(document.querySelectorAll('[data-view-mode]'));
  const lookBtns = Array.from(document.querySelectorAll('[data-set-look]'));
  const grid = document.getElementById('ag-boards-grid');
  const toast = document.getElementById('ag-toast');
  const toastText = document.getElementById('ag-toast-text');

  let toastTimer = null;
  function showToast(msg) {
    if (!toast || !toastText) return;
    toastText.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2200);
  }

  // 1. Live 4-Look Switcher (Graphite / Harbor / Umber / Light)
  function applyLook(look) {
    const clean = look === 'graphite' ? '' : look;
    if (clean) {
      document.documentElement.setAttribute('data-look', clean);
    } else {
      document.documentElement.removeAttribute('data-look');
    }
    lookBtns.forEach((btn) => {
      const isMatch = btn.getAttribute('data-set-look') === look;
      if (btn.classList.contains('look-pill-btn')) {
        btn.classList.toggle('is-active', isMatch);
        btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
      }
    });
    const label = look.charAt(0).toUpperCase() + look.slice(1);
    showToast('Look: ' + label);
  }

  lookBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetLook = btn.getAttribute('data-set-look') || 'graphite';
      applyLook(targetLook);
    });
  });

  // 2. Category Filter Pills
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-filter') || 'all';
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      cards.forEach((card) => {
        const cats = (card.getAttribute('data-category') || '').split(' ');
        card.hidden = !(cat === 'all' || cats.includes(cat));
      });
    });
  });

  // 3. Concentric Segmented Density Switcher (2-Col Grid vs 1-Col Deep Study)
  viewBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-view-mode');
      viewBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      if (grid) {
        grid.classList.toggle('is-single-col', mode === 'single');
      }
    });
  });

  // 4. Click-to-Copy Extracted CSS Token Chips
  document.querySelectorAll('[data-copy-token]').forEach((chip) => {
    chip.addEventListener('click', (e) => {
      e.stopPropagation();
      const val = chip.getAttribute('data-copy-token') || '';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(val).then(
          () => showToast('Copied ' + val),
          () => showToast('Token: ' + val)
        );
      } else {
        showToast('Token: ' + val);
      }
    });
  });

  // 5. Native <dialog> Full-Resolution Retina Lightbox Inspector
  const dialog = document.getElementById('forensic-lightbox');
  const lbImg = document.getElementById('lb-img');
  const lbNum = document.getElementById('lb-num');
  const lbTitle = document.getElementById('lb-title');
  const lbDesc = document.getElementById('lb-desc');
  const lbFile = document.getElementById('lb-file');
  const lbPrev = document.getElementById('lb-prev');
  const lbNext = document.getElementById('lb-next');
  const lbZoom = document.getElementById('lb-zoom');
  const lbClose = document.getElementById('lb-close');

  let currentIdx = 0;

  function renderSlide(index) {
    if (!cards.length || !lbImg) return;
    currentIdx = (index + cards.length) % cards.length;
    const card = cards[currentIdx];
    const img = card.querySelector('.ag-board-img');
    const numBadge = card.querySelector('.ag-board-num');
    const title = card.querySelector('.ag-board-title');
    const desc = card.querySelector('.ag-board-desc');
    const file = card.querySelector('.ag-board-file');

    lbImg.src = img ? img.getAttribute('src') : '';
    lbImg.alt = img ? img.getAttribute('alt') : '';
    lbImg.classList.remove('is-retina-zoom');
    if (lbZoom) lbZoom.textContent = '1:1 Retina';
    const boardId = numBadge ? numBadge.textContent.trim() : String(currentIdx + 1).padStart(2, '0');
    if (lbNum) lbNum.textContent = 'Board ' + boardId + ' · ' + (currentIdx + 1) + '/' + cards.length;
    if (lbTitle && title) lbTitle.textContent = title.textContent;
    if (lbDesc && desc) lbDesc.textContent = desc.textContent;
    if (lbFile && file) lbFile.textContent = file.textContent;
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

  cards.forEach((card, idx) => {
    const well = card.querySelector('.ag-board-well');
    if (!well) return;
    well.addEventListener('click', () => openLightbox(idx));
    well.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(idx);
      }
    });
  });

  if (lbPrev) lbPrev.addEventListener('click', () => renderSlide(currentIdx - 1));
  if (lbNext) lbNext.addEventListener('click', () => renderSlide(currentIdx + 1));
  if (lbZoom && lbImg) {
    lbZoom.addEventListener('click', () => {
      const zoomed = lbImg.classList.toggle('is-retina-zoom');
      lbZoom.textContent = zoomed ? 'Fit Window' : '1:1 Retina';
    });
  }
  if (lbClose) lbClose.addEventListener('click', closeLightbox);

  if (dialog) {
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!dialog || !dialog.open) return;
    if (e.key === 'ArrowLeft') renderSlide(currentIdx - 1);
    if (e.key === 'ArrowRight') renderSlide(currentIdx + 1);
  });
})();

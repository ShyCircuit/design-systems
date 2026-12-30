/**
 * Startive Design System — Page 04: Original Inspiration Gallery Controller
 * Category filtering, 2-col / 1-col layout switching, token clipboard copy,
 * and keyboard-accessible full-resolution lightbox inspector.
 */
(function () {
  'use strict';

  const cards = Array.from(document.querySelectorAll('[data-board-card]'));
  const filterBtns = Array.from(document.querySelectorAll('[data-filter]'));
  const viewBtns = Array.from(document.querySelectorAll('[data-view-mode]'));
  const grid = document.getElementById('boards-grid');
  const toast = document.getElementById('gallery-toast');
  const toastText = document.getElementById('gallery-toast-text');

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

  // 1. Category Filter Pills
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-filter');
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      cards.forEach((card) => {
        const tags = (card.getAttribute('data-category') || '').split(' ');
        const match = cat === 'all' || tags.includes(cat);
        card.hidden = !match;
      });
    });
  });

  // 2. Grid Density Switcher (2-Col vs 1-Col Study)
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

  // 3. Click-to-Copy Extracted CSS Token Chips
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

  // 4. Full-Resolution Lightbox Modal
  const lightbox = document.getElementById('board-lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbTitle = document.getElementById('lightbox-title');
  const lbNum = document.getElementById('lightbox-num');
  const lbDesc = document.getElementById('lightbox-desc');
  const lbFile = document.getElementById('lightbox-file');
  const lbPrev = document.getElementById('lightbox-prev');
  const lbNext = document.getElementById('lightbox-next');
  const lbZoom = document.getElementById('lightbox-zoom');
  const lbClose = document.getElementById('lightbox-close');

  let currentIndex = 0;

  function renderLightbox(index) {
    if (!cards.length || !lbImg) return;
    currentIndex = (index + cards.length) % cards.length;
    const card = cards[currentIndex];
    const img = card.querySelector('.board-card__img');
    const title = card.querySelector('.board-card__title');
    const desc = card.querySelector('.board-card__desc');
    const file = card.querySelector('.board-card__file');

    lbImg.src = img ? img.getAttribute('src') : '';
    lbImg.alt = img ? img.getAttribute('alt') : '';
    lbImg.classList.remove('is-actual-size');
    if (lbZoom) lbZoom.textContent = '1:1 Zoom';
    if (lbNum) lbNum.textContent = String(currentIndex + 1).padStart(2, '0') + ' / 0' + cards.length;
    if (lbTitle && title) lbTitle.textContent = title.textContent;
    if (lbDesc && desc) lbDesc.textContent = desc.textContent;
    if (lbFile && file) lbFile.textContent = file.textContent;
  }

  function openLightbox(index) {
    if (!lightbox) return;
    renderLightbox(index);
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    if (lbClose) lbClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  cards.forEach((card, idx) => {
    const bezel = card.querySelector('.board-card__bezel');
    if (!bezel) return;
    bezel.addEventListener('click', () => openLightbox(idx));
    bezel.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(idx);
      }
    });
  });

  if (lbPrev) lbPrev.addEventListener('click', () => renderLightbox(currentIndex - 1));
  if (lbNext) lbNext.addEventListener('click', () => renderLightbox(currentIndex + 1));
  if (lbZoom && lbImg) {
    lbZoom.addEventListener('click', () => {
      const zoomed = lbImg.classList.toggle('is-actual-size');
      lbZoom.textContent = zoomed ? 'Fit Screen' : '1:1 Zoom';
    });
  }
  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') renderLightbox(currentIndex - 1);
    if (e.key === 'ArrowRight') renderLightbox(currentIndex + 1);
  });
})();

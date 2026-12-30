/* ==========================================================================
   Startive Design System — Page 02 Interactive Behaviors (landing.js)
   Owned by: landing-showcase
   ========================================================================== */

(() => {
  'use strict';

  /* ---------- Non-Intrusive Toast Feedback ---------- */
  const toastEl = document.getElementById('landing-toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl || !message) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.hidden = true;
    }, 2400);
  }

  document.querySelectorAll('[data-dash-toast]').forEach((btn) => {
    btn.addEventListener('click', () => {
      showToast(btn.getAttribute('data-dash-toast'));
    });
  });

  /* ---------- 1. Mobile Navigation Hamburger Drawer ---------- */
  const menuBtn = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-nav-drawer');

  function setMobileMenu(open) {
    if (!menuBtn || !mobileDrawer) return;
    menuBtn.setAttribute('aria-expanded', String(open));
    mobileDrawer.hidden = !open;
  }

  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener('click', () => {
      const isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
      setMobileMenu(!isOpen);
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMobileMenu(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
        setMobileMenu(false);
        menuBtn.focus();
      }
    });
  }

  /* ---------- 2. Embedded Finlo Flash Shell Interactions ---------- */
  const finloShell = document.getElementById('finlo-shell');
  const sidebarToggle = document.getElementById('finlo-sidebar-toggle');
  const dashLivePill = document.getElementById('dash-live-pill');
  const dashSearchInput = document.getElementById('dash-search-input');

  if (sidebarToggle && finloShell) {
    sidebarToggle.addEventListener('click', () => {
      finloShell.classList.toggle('is-sidebar-compact');
    });
  }

  document.querySelectorAll('.dash-nav-item[data-dash-nav]').forEach((item) => {
    item.addEventListener('click', () => {
      document.querySelectorAll('.dash-nav-item').forEach((el) => el.classList.remove('is-active'));
      item.classList.add('is-active');
      const label = item.getAttribute('data-dash-nav') || 'Dashboard';
      if (dashLivePill) {
        dashLivePill.textContent = label;
      }
    });
  });

  if (dashSearchInput) {
    const cards = Array.from(document.querySelectorAll('.finlo-card[data-widget-keywords]'));
    dashSearchInput.addEventListener('input', () => {
      const query = dashSearchInput.value.trim().toLowerCase();
      cards.forEach((card) => {
        if (!query) {
          card.classList.remove('is-search-match', 'is-search-dimmed');
          return;
        }
        const hay = (card.getAttribute('data-widget-keywords') || '').toLowerCase();
        const matches = hay.includes(query);
        card.classList.toggle('is-search-match', matches);
        card.classList.toggle('is-search-dimmed', !matches);
      });
    });
  }

  /* ---------- 3. Card 1: Earning Overview Interactive Spline & Timeframe ---------- */
  const earningDatasets = [
    {
      period: 'This Month',
      total: '$20,520.32',
      delta: '+15% ↑',
      area: 'M 28 84 C 54 84, 70 46, 94 48 C 122 50, 136 74, 160 66 C 186 56, 202 36, 226 38 C 252 40, 268 30, 292 32 C 316 34, 334 62, 354 50 L 354 106 L 28 106 Z',
      line: 'M 28 84 C 54 84, 70 46, 94 48 C 122 50, 136 74, 160 66 C 186 56, 202 36, 226 38 C 252 40, 268 30, 292 32 C 316 34, 334 62, 354 50',
      defaultIdx: 4,
      points: [
        { month: 'Jan', label: 'Jan 2025 :', val: '$4,920.00', x: 28, y: 84, leftPct: '16%' },
        { month: 'Feb', label: 'Feb 2025 :', val: '$7,140.50', x: 94, y: 48, leftPct: '27%' },
        { month: 'Mar', label: 'Mar 2025 :', val: '$6,180.10', x: 160, y: 66, leftPct: '43%' },
        { month: 'Apr', label: 'Apr 2025 :', val: '$8,210.40', x: 226, y: 38, leftPct: '59%' },
        { month: 'May', label: 'May 2025 :', val: '$8,689.20', x: 292, y: 32, leftPct: '69%' },
        { month: 'Jun', label: 'Jun 2025 :', val: '$7,490.80', x: 354, y: 50, leftPct: '82%' }
      ]
    },
    {
      period: 'Last Quarter',
      total: '$58,940.80',
      delta: '+22% ↑',
      area: 'M 28 76 C 54 70, 70 58, 94 54 C 122 50, 136 44, 160 46 C 186 48, 202 28, 226 26 C 252 24, 268 38, 292 34 C 316 30, 334 22, 354 20 L 354 106 L 28 106 Z',
      line: 'M 28 76 C 54 70, 70 58, 94 54 C 122 50, 136 44, 160 46 C 186 48, 202 28, 226 26 C 252 24, 268 38, 292 34 C 316 30, 334 22, 354 20',
      defaultIdx: 3,
      points: [
        { month: 'Jan', label: 'Jan 2025 :', val: '$7,410.00', x: 28, y: 76, leftPct: '16%' },
        { month: 'Feb', label: 'Feb 2025 :', val: '$9,120.00', x: 94, y: 54, leftPct: '27%' },
        { month: 'Mar', label: 'Mar 2025 :', val: '$9,880.20', x: 160, y: 46, leftPct: '43%' },
        { month: 'Apr', label: 'Apr 2025 :', val: '$11,420.60', x: 226, y: 26, leftPct: '59%' },
        { month: 'May', label: 'May 2025 :', val: '$10,290.00', x: 292, y: 34, leftPct: '69%' },
        { month: 'Jun', label: 'Jun 2025 :', val: '$10,820.00', x: 354, y: 20, leftPct: '82%' }
      ]
    }
  ];

  let earningSetIndex = 0;
  const earningPeriodBtn = document.getElementById('earning-period-btn');
  const earningPeriodLabel = document.getElementById('earning-period-label');
  const earningTotalVal = document.getElementById('earning-total-val');
  const earningDeltaBadge = document.getElementById('earning-delta-badge');
  const earningAreaPath = document.getElementById('earning-area-path');
  const earningLinePath = document.getElementById('earning-line-path');
  const earningActiveLine = document.getElementById('earning-active-line');
  const earningActiveRing = document.getElementById('earning-active-ring');
  const earningActiveDot = document.getElementById('earning-active-dot');
  const earningTooltip = document.getElementById('earning-tooltip');
  const earningTooltipDate = document.getElementById('earning-tooltip-date');
  const earningTooltipVal = document.getElementById('earning-tooltip-val');

  function selectEarningPoint(pointIndex) {
    const ds = earningDatasets[earningSetIndex];
    const pt = ds.points[pointIndex] || ds.points[ds.defaultIdx];
    if (!pt) return;

    if (earningActiveLine) {
      earningActiveLine.setAttribute('x1', String(pt.x));
      earningActiveLine.setAttribute('x2', String(pt.x));
      earningActiveLine.setAttribute('y1', String(pt.y));
    }
    if (earningActiveRing) {
      earningActiveRing.setAttribute('cx', String(pt.x));
      earningActiveRing.setAttribute('cy', String(pt.y));
    }
    if (earningActiveDot) {
      earningActiveDot.setAttribute('cx', String(pt.x));
      earningActiveDot.setAttribute('cy', String(pt.y));
    }
    if (earningTooltip) {
      earningTooltip.style.left = pt.leftPct;
    }
    if (earningTooltipDate) earningTooltipDate.textContent = pt.label;
    if (earningTooltipVal) earningTooltipVal.textContent = pt.val;
  }

  document.querySelectorAll('.earning-hit-col[data-index]').forEach((col) => {
    const idx = Number(col.getAttribute('data-index'));
    col.addEventListener('mouseenter', () => selectEarningPoint(idx));
    col.addEventListener('focus', () => selectEarningPoint(idx));
    col.addEventListener('click', () => selectEarningPoint(idx));
  });

  if (earningPeriodBtn) {
    earningPeriodBtn.addEventListener('click', () => {
      earningSetIndex = (earningSetIndex + 1) % earningDatasets.length;
      const ds = earningDatasets[earningSetIndex];
      if (earningPeriodLabel) earningPeriodLabel.textContent = ds.period;
      if (earningTotalVal) earningTotalVal.textContent = ds.total;
      if (earningDeltaBadge) earningDeltaBadge.textContent = ds.delta;
      if (earningAreaPath) earningAreaPath.setAttribute('d', ds.area);
      if (earningLinePath) earningLinePath.setAttribute('d', ds.line);
      selectEarningPoint(ds.defaultIdx);
    });
  }

  /* ---------- 4. Card 2: Spending Breakdown Interactive Segments ---------- */
  const spendingNote = document.getElementById('spending-active-note');
  const spendingItems = Array.from(document.querySelectorAll('.spending-legend-item[data-cat]'));
  const spendingSegs = Array.from(document.querySelectorAll('.spending-seg[data-cat]'));

  function highlightSpendingCategory(cat) {
    spendingItems.forEach((item) => {
      item.classList.toggle('is-highlighted', item.getAttribute('data-cat') === cat);
    });
    spendingSegs.forEach((seg) => {
      const match = seg.getAttribute('data-cat') === cat;
      seg.classList.toggle('is-highlighted', match);
      if (match && spendingNote) {
        spendingNote.textContent = seg.getAttribute('data-share') || '$4,300.00 allocated';
      }
    });
  }

  function resetSpendingCategory() {
    spendingItems.forEach((item) => item.classList.remove('is-highlighted'));
    spendingSegs.forEach((seg) => seg.classList.remove('is-highlighted'));
    if (spendingNote) spendingNote.textContent = '$4,300.00 allocated';
  }

  [...spendingItems, ...spendingSegs].forEach((el) => {
    const cat = el.getAttribute('data-cat');
    el.addEventListener('mouseenter', () => highlightSpendingCategory(cat));
    el.addEventListener('focus', () => highlightSpendingCategory(cat));
    el.addEventListener('click', () => highlightSpendingCategory(cat));
    el.addEventListener('mouseleave', resetSpendingCategory);
    el.addEventListener('blur', resetSpendingCategory);
  });

  /* ---------- 5. Card 3: Cash Flow Working Segmented Tabs & Bar Selection ---------- */
  const cashflowData = {
    income: {
      total: '$342,323.44',
      activeIdx: 4,
      bars: [
        { month: 'Apr', full: 'April 2025 :', val: '$5,120.00', h: '44%' },
        { month: 'May', full: 'May 2025 :', val: '$6,410.00', h: '58%' },
        { month: 'Jun', full: 'June 2025 :', val: '$5,780.00', h: '49%' },
        { month: 'Jul', full: 'July 2025 :', val: '$7,050.00', h: '64%' },
        { month: 'Aug', full: 'August 2025 :', val: '$8,689.20', h: '88%' },
        { month: 'Sep', full: 'September 2025 :', val: '$6,190.00', h: '54%' },
        { month: 'Oct', full: 'October 2025 :', val: '$6,840.00', h: '61%' }
      ]
    },
    expense: {
      total: '$128,940.18',
      activeIdx: 2,
      bars: [
        { month: 'Apr', full: 'April 2025 :', val: '$3,140.00', h: '38%' },
        { month: 'May', full: 'May 2025 :', val: '$3,620.00', h: '46%' },
        { month: 'Jun', full: 'June 2025 :', val: '$4,910.40', h: '76%' },
        { month: 'Jul', full: 'July 2025 :', val: '$3,480.00', h: '43%' },
        { month: 'Aug', full: 'August 2025 :', val: '$3,890.10', h: '51%' },
        { month: 'Sep', full: 'September 2025 :', val: '$2,980.00', h: '35%' },
        { month: 'Oct', full: 'October 2025 :', val: '$3,210.00', h: '40%' }
      ]
    },
    savings: {
      total: '$213,383.26',
      activeIdx: 5,
      bars: [
        { month: 'Apr', full: 'April 2025 :', val: '$4,180.00', h: '50%' },
        { month: 'May', full: 'May 2025 :', val: '$4,890.00', h: '60%' },
        { month: 'Jun', full: 'June 2025 :', val: '$4,420.00', h: '53%' },
        { month: 'Jul', full: 'July 2025 :', val: '$5,640.00', h: '70%' },
        { month: 'Aug', full: 'August 2025 :', val: '$6,110.00', h: '76%' },
        { month: 'Sep', full: 'September 2025 :', val: '$7,420.80', h: '90%' },
        { month: 'Oct', full: 'October 2025 :', val: '$6,580.00', h: '80%' }
      ]
    }
  };

  let currentFlowKey = 'income';
  const cashflowTotal = document.getElementById('cashflow-total');
  const cashflowCallout = document.getElementById('cashflow-callout');
  const cashflowCalloutLabel = document.getElementById('cashflow-callout-label');
  const cashflowCalloutValue = document.getElementById('cashflow-callout-value');
  const cashflowBarCols = Array.from(document.querySelectorAll('.cashflow-bar-col[data-bar-idx]'));
  const calloutPositions = ['12%', '24%', '37%', '50%', '64%', '77%', '88%'];

  function renderCashflow(flowKey, customActiveIdx) {
    const dataset = cashflowData[flowKey];
    if (!dataset) return;
    currentFlowKey = flowKey;
    const activeIdx = typeof customActiveIdx === 'number' ? customActiveIdx : dataset.activeIdx;

    if (cashflowTotal) cashflowTotal.textContent = dataset.total;

    cashflowBarCols.forEach((col, i) => {
      const barInfo = dataset.bars[i];
      if (!barInfo) return;
      const isHighlighted = i === activeIdx;
      col.classList.toggle('is-highlighted', isHighlighted);
      col.setAttribute('aria-label', `${barInfo.full.replace(' :', '')}: ${barInfo.val}`);

      const fill = col.querySelector('.cashflow-bar-fill');
      if (fill) {
        fill.style.height = barInfo.h;
        let pin = fill.querySelector('.cashflow-bar-pin');
        if (isHighlighted && !pin) {
          pin = document.createElement('span');
          pin.className = 'cashflow-bar-pin';
          pin.setAttribute('aria-hidden', 'true');
          fill.appendChild(pin);
        } else if (!isHighlighted && pin) {
          pin.remove();
        }
      }
    });

    const activeBar = dataset.bars[activeIdx];
    if (activeBar) {
      if (cashflowCalloutLabel) cashflowCalloutLabel.textContent = activeBar.full;
      if (cashflowCalloutValue) cashflowCalloutValue.textContent = activeBar.val;
      if (cashflowCallout) cashflowCallout.style.left = calloutPositions[activeIdx] || '64%';
    }
  }

  document.querySelectorAll('.cashflow-tab[data-flow]').forEach((tab) => {
    tab.addEventListener('click', () => {
      const flowKey = tab.getAttribute('data-flow');
      document.querySelectorAll('.cashflow-tab').forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderCashflow(flowKey);
    });
  });

  cashflowBarCols.forEach((col) => {
    col.addEventListener('click', () => {
      const idx = Number(col.getAttribute('data-bar-idx'));
      renderCashflow(currentFlowKey, idx);
    });
  });

  /* ---------- 6. Card 4: Upcoming Bill + Toggle ---------- */
  const addBillBtn = document.getElementById('add-bill-btn');
  const extraBillItem = document.getElementById('extra-bill-item');
  if (addBillBtn && extraBillItem) {
    addBillBtn.addEventListener('click', () => {
      const nextHidden = !extraBillItem.hidden;
      extraBillItem.hidden = nextHidden;
      addBillBtn.textContent = nextHidden ? '+' : '−';
    });
  }

  /* ---------- 7. 4-Column Feature Rhythm Interactive Spotlight ---------- */
  const featureCards = Array.from(document.querySelectorAll('.feature-rhythm-card[data-feature-card]'));
  function setFeatureSpotlight(targetCard) {
    featureCards.forEach((card) => {
      card.classList.toggle('is-spotlight', card === targetCard);
    });
  }

  featureCards.forEach((card) => {
    card.addEventListener('click', () => setFeatureSpotlight(card));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setFeatureSpotlight(card);
      }
    });
  });

  /* ---------- 8. Bento Interactive Mini-UIs ---------- */
  const bentoTransferBtn = document.getElementById('bento-transfer-btn');
  if (bentoTransferBtn) {
    bentoTransferBtn.addEventListener('click', () => {
      bentoTransferBtn.textContent = 'Sent ✓';
      showToast('Instant payout of $1,389.00 dispatched');
      window.setTimeout(() => {
        bentoTransferBtn.textContent = 'Transfer';
      }, 2200);
    });
  }

  const pkgChecks = Array.from(document.querySelectorAll('.expense-pkg-check'));
  const expensePayBtn = document.getElementById('expense-pay-btn');

  function updateExpensePackageTotal() {
    let sum = 0;
    pkgChecks.forEach((chk) => {
      const label = chk.closest('.pkg-option');
      if (label) label.classList.toggle('is-checked', chk.checked);
      if (chk.checked) {
        sum += Number(chk.getAttribute('data-price') || 0);
      }
    });
    if (expensePayBtn) {
      expensePayBtn.textContent = sum > 0 ? `Pay $${sum.toFixed(2)}` : 'Select a package';
      expensePayBtn.disabled = sum === 0;
    }
  }

  pkgChecks.forEach((chk) => {
    chk.addEventListener('change', updateExpensePackageTotal);
  });

  if (expensePayBtn) {
    expensePayBtn.addEventListener('click', () => {
      if (expensePayBtn.disabled) return;
      const currentText = expensePayBtn.textContent;
      expensePayBtn.textContent = 'Payment Authorized ✓';
      showToast(`${currentText} processed to corporate expense ledger`);
      window.setTimeout(updateExpensePackageTotal, 2000);
    });
  }

  const incomeReadout = document.getElementById('income-stat-readout');
  const incomeMiniBars = Array.from(document.querySelectorAll('.income-mini-bar[data-val]'));
  incomeMiniBars.forEach((bar) => {
    const activateBar = () => {
      incomeMiniBars.forEach((b) => b.classList.remove('is-active'));
      bar.classList.add('is-active');
      if (incomeReadout) {
        incomeReadout.textContent = bar.getAttribute('data-val') || '↑ 12.9%';
      }
    };
    bar.addEventListener('mouseenter', activateBar);
    bar.addEventListener('focus', activateBar);
    bar.addEventListener('click', activateBar);
  });

  /* ---------- 9. Split Storytelling A: Transactions Accordion & Member Stack Sync ---------- */
  const txAccordionItems = Array.from(document.querySelectorAll('#tx-accordion .tx-acc-item'));
  const txStageBadge = document.getElementById('tx-stage-badge');
  const txStageTotal = document.getElementById('tx-stage-total');
  const memberPills = Array.from(document.querySelectorAll('.member-pill'));

  const txModeMeta = {
    ai: {
      badge: 'AI Smart Report · Anomaly Checked',
      total: '4 payouts · $1,867.00',
      featuredRow: 0,
      statuses: ['AI Verified · 99.8%', 'Order Successful', 'Auto-Matched GL', 'Order Successful']
    },
    expenses: {
      badge: 'Custom Expenses · Live Batch',
      total: '4 payouts · $1,556.00',
      featuredRow: 1,
      statuses: ['Order Successful', 'Order Successful', 'Order Successful', 'Order Successful']
    },
    support: {
      badge: 'Priority Treasury · Instant Settlement',
      total: '4 payouts · $1,556.00',
      featuredRow: 2,
      statuses: ['Settled in 12s', 'Order Successful', '24/7 Concierge Cleared', 'Order Successful']
    }
  };

  txAccordionItems.forEach((item) => {
    const trigger = item.querySelector('.tx-acc-trigger');
    if (!trigger) return;
    trigger.addEventListener('click', () => {
      const mode = item.getAttribute('data-tx-mode') || 'expenses';
      txAccordionItems.forEach((other) => {
        const isCurrent = other === item;
        other.classList.toggle('is-open', isCurrent);
        const btn = other.querySelector('.tx-acc-trigger');
        if (btn) btn.setAttribute('aria-expanded', String(isCurrent));
      });

      const meta = txModeMeta[mode] || txModeMeta.expenses;
      if (txStageBadge) txStageBadge.textContent = meta.badge;
      if (txStageTotal) txStageTotal.textContent = meta.total;

      memberPills.forEach((pill, index) => {
        pill.classList.toggle('is-featured', index === meta.featuredRow);
        const statusEl = pill.querySelector('.member-status');
        if (statusEl && meta.statuses[index]) {
          statusEl.textContent = meta.statuses[index];
        }
        const amtEl = pill.querySelector('.member-amount');
        if (amtEl) {
          const nextAmt = amtEl.getAttribute(`data-amt-${mode}`) || '$389.00';
          amtEl.textContent = nextAmt;
        }
      });
    });
  });

  /* ---------- 10. Pricing Monthly / Yearly Billing Toggle ---------- */
  const billingBtns = Array.from(document.querySelectorAll('.billing-toggle-btn[data-billing]'));
  const priceEls = Array.from(document.querySelectorAll('[data-price-monthly][data-price-yearly]'));
  const noteEls = Array.from(document.querySelectorAll('[data-billing-note]'));

  billingBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-billing') || 'monthly';
      billingBtns.forEach((other) => {
        const active = other === btn;
        other.classList.toggle('is-active', active);
        other.setAttribute('aria-pressed', String(active));
      });

      priceEls.forEach((el) => {
        el.textContent = mode === 'yearly'
          ? el.getAttribute('data-price-yearly')
          : el.getAttribute('data-price-monthly');
      });

      noteEls.forEach((el) => {
        el.textContent = mode === 'yearly'
          ? el.getAttribute('data-note-yearly')
          : el.getAttribute('data-note-monthly');
      });
    });
  });

  /* ---------- 11. Executive Testimonial Carousel (3 Realistic SaaS Slides) ---------- */
  const testimonials = [
    {
      quote: '“Partnering with Startive has been the most rewarding financial upgrade of our company’s journey. We cut monthly close times by 68% while gaining instant clarity into every cash flow stream.”',
      name: 'Alexender Tukara',
      role: 'CEO at Startive Agency',
      bg: '#1E293B',
      skin: '#D59B7B',
      suit: '#334155'
    },
    {
      quote: '“Before Finlo Flash, reconciling global contractor payouts and SaaS subscriptions took three analysts all week. Now our live treasury board updates automatically down to the cent.”',
      name: 'Elena Rostova',
      role: 'VP of Finance at Solaytic Cloud',
      bg: '#1E3A8A',
      skin: '#E6B39A',
      suit: '#2076FA'
    },
    {
      quote: '“The sales funnel profit attribution and AI expense rules paid for themselves in our very first billing cycle. Our executive team finally trusts one source of financial truth.”',
      name: 'Marcus Vance',
      role: 'Chief Operating Officer at Goldline Labs',
      bg: '#0F172A',
      skin: '#9E6B52',
      suit: '#1E293B'
    }
  ];

  let activeSlide = 0;
  const quoteEl = document.getElementById('testimonial-quote');
  const nameEl = document.getElementById('testimonial-name');
  const roleEl = document.getElementById('testimonial-role');
  const avatarWrap = document.getElementById('testimonial-avatar');
  const prevBtn = document.getElementById('testimonial-prev');
  const nextBtn = document.getElementById('testimonial-next');
  const slideDots = Array.from(document.querySelectorAll('.testimonial-dot[data-slide]'));

  function renderTestimonial(idx) {
    activeSlide = (idx + testimonials.length) % testimonials.length;
    const item = testimonials[activeSlide];
    if (quoteEl) quoteEl.textContent = item.quote;
    if (nameEl) nameEl.textContent = item.name;
    if (roleEl) roleEl.textContent = item.role;
    if (avatarWrap) {
      avatarWrap.innerHTML = `
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
          <circle cx="24" cy="24" r="24" fill="${item.bg}"/>
          <circle cx="24" cy="18.5" r="7.5" fill="${item.skin}"/>
          <path d="M16.2 17c.8-5 4.2-7.5 8-7.5 4 0 7.1 2.6 7.5 7-2.1-1.4-4.8-2.1-7.7-2.1-2.9 0-5.5.9-7.8 2.6z" fill="#010514"/>
          <path d="M10.5 43c2.4-7.4 7.6-11 13.5-11s11.1 3.6 13.5 11" fill="${item.suit}"/>
        </svg>
      `;
    }
    slideDots.forEach((dot, i) => {
      const active = i === activeSlide;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-selected', String(active));
    });
  }

  if (prevBtn) prevBtn.addEventListener('click', () => renderTestimonial(activeSlide - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => renderTestimonial(activeSlide + 1));
  slideDots.forEach((dot) => {
    dot.addEventListener('click', () => {
      renderTestimonial(Number(dot.getAttribute('data-slide') || 0));
    });
  });

  /* ---------- 12. FAQ Smooth Accordion ---------- */
  const faqItems = Array.from(document.querySelectorAll('#faq-list .faq-item'));
  faqItems.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    if (!trigger) return;
    trigger.addEventListener('click', () => {
      const willOpen = !item.classList.contains('is-open');
      faqItems.forEach((other) => {
        const open = other === item ? willOpen : false;
        other.classList.toggle('is-open', open);
        const btn = other.querySelector('.faq-trigger');
        if (btn) btn.setAttribute('aria-expanded', String(open));
      });
    });
  });
})();

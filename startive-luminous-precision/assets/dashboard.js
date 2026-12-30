/* ==========================================================================
   STARTIVE DESIGN SYSTEM — PAGE 03: FINLO FLASH WORKSPACE & UI PATTERNS JS
   Zero external dependencies · Pure offline interactive SaaS patterns
   ========================================================================== */
(function () {
  'use strict';

  const fmtUSD = (num) =>
    '$' +
    Number(num).toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });

  /* ------------------------------------------------------------------------
     1. TOAST NOTIFICATIONS
     ------------------------------------------------------------------------ */
  const toastStack = document.getElementById('toast-stack');

  function showToast(message) {
    if (!toastStack) return;
    const toast = document.createElement('div');
    toast.className = 'finlo-toast';
    toast.innerHTML = '<span class="finlo-toast__dot" aria-hidden="true"></span><span></span>';
    toast.querySelector('span:last-child').textContent = message;
    toastStack.appendChild(toast);
    window.setTimeout(() => {
      toast.remove();
    }, 3200);
  }

  /* ------------------------------------------------------------------------
     2. MULTI-VIEW SWITCHER (DASHBOARD / TRANSACTIONS / WALLETS / AUTH)
     ------------------------------------------------------------------------ */
  const patternTabs = Array.from(document.querySelectorAll('[data-view-target]'));
  const viewPanels = Array.from(document.querySelectorAll('[data-view-panel]'));
  const sidebarNavItems = Array.from(document.querySelectorAll('[data-nav-item]'));
  const finloShell = document.getElementById('finlo-shell');

  function closeMobileDrawer() {
    if (finloShell) finloShell.classList.remove('is-drawer-open');
  }

  function activateView(viewName, options = {}) {
    if (!viewName) return;

    patternTabs.forEach((tab) => {
      const isMatch = tab.getAttribute('data-view-target') === viewName;
      tab.classList.toggle('is-active', isMatch);
      tab.setAttribute('aria-selected', isMatch ? 'true' : 'false');
    });

    viewPanels.forEach((panel) => {
      const isMatch = panel.getAttribute('data-view-panel') === viewName;
      panel.classList.toggle('is-active', isMatch);
      panel.hidden = !isMatch;
    });

    if (!options.keepSidebarActive) {
      let highlighted = false;
      sidebarNavItems.forEach((item) => {
        const jump = item.getAttribute('data-view-jump');
        const sub = item.getAttribute('data-nav-subaction');
        const shouldActive = !highlighted && jump === viewName && !sub;
        if (shouldActive) highlighted = true;
        item.classList.toggle('is-active', shouldActive);
      });
    }

    closeMobileDrawer();
  }

  patternTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      activateView(tab.getAttribute('data-view-target'));
    });
  });

  document.querySelectorAll('[data-view-jump]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetView = btn.getAttribute('data-view-jump');
      const subaction = btn.getAttribute('data-nav-subaction');

      if (btn.hasAttribute('data-nav-item')) {
        sidebarNavItems.forEach((el) => el.classList.remove('is-active'));
        btn.classList.add('is-active');
        activateView(targetView, { keepSidebarActive: true });
      } else {
        activateView(targetView);
      }

      if (subaction === 'analytics') {
        const sec = document.getElementById('analytics-cashflow-section');
        if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        showToast('Analytics view focused: 12-month Cash Flow & Spline');
      } else if (subaction === 'invoices') {
        showToast('Showing Invoices & Counterparty Settlements');
      } else if (subaction === 'recurring' || subaction === 'subscriptions') {
        const bills = document.getElementById('upcoming-bills-card');
        if (bills) bills.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        showToast('Focused scheduled recurring subscriptions');
      }
    });
  });

  /* Sidebar desktop collapse rail & mobile drawer */
  const collapseBtn = document.getElementById('sidebar-collapse-btn');
  const burgerBtn = document.getElementById('mobile-menu-btn');
  const drawerCloseBtn = document.getElementById('sidebar-close-btn');
  const sidebarScrim = document.getElementById('sidebar-scrim');

  if (collapseBtn && finloShell) {
    collapseBtn.addEventListener('click', () => {
      finloShell.classList.toggle('is-rail');
    });
  }
  if (burgerBtn && finloShell) {
    burgerBtn.addEventListener('click', () => {
      finloShell.classList.add('is-drawer-open');
    });
  }
  if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeMobileDrawer);
  if (sidebarScrim) sidebarScrim.addEventListener('click', closeMobileDrawer);

  /* New Transfer Topbar CTA */
  const newTransferCta = document.getElementById('new-transfer-cta');
  if (newTransferCta) {
    newTransferCta.addEventListener('click', () => {
      activateView('wallets');
      const amtInput = document.getElementById('transfer-amount');
      if (amtInput) {
        amtInput.focus();
        amtInput.select();
      }
    });
  }

  /* Digest mail utility button */
  const digestBtn = document.getElementById('digest-mail-btn');
  if (digestBtn) {
    digestBtn.addEventListener('click', () => {
      showToast('Executive treasury digest queued for oripio@gmail.com');
    });
  }

  /* ------------------------------------------------------------------------
     3. NOTIFICATIONS POPOVER
     ------------------------------------------------------------------------ */
  const notifBtn = document.getElementById('notif-btn');
  const notifPopover = document.getElementById('notif-popover');
  const notifMarkRead = document.getElementById('notif-mark-read');
  const notifDot = document.getElementById('notif-dot');

  function closeNotifPopover() {
    if (!notifPopover || !notifBtn) return;
    notifPopover.hidden = true;
    notifBtn.setAttribute('aria-expanded', 'false');
  }

  if (notifBtn && notifPopover) {
    notifBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = notifPopover.hidden;
      notifPopover.hidden = !willOpen;
      notifBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    });

    notifPopover.addEventListener('click', (e) => e.stopPropagation());
  }

  if (notifMarkRead) {
    notifMarkRead.addEventListener('click', () => {
      document.querySelectorAll('.notif-item.is-unread').forEach((el) => {
        el.classList.remove('is-unread');
      });
      if (notifDot) notifDot.hidden = true;
      showToast('All notifications marked as read');
      closeNotifPopover();
    });
  }

  document.addEventListener('click', () => {
    closeNotifPopover();
  });

  /* ------------------------------------------------------------------------
     4. TIMEFRAME SWITCHER & INTERACTIVE DASHBOARD CHARTS (VIEW A)
     ------------------------------------------------------------------------ */
  const timeframeData = {
    month: {
      liquidity: '$342,323.44',
      inflow: '$48,920.00',
      inflowDelta: '+15.0% ↑',
      burn: '$20,520.32',
      burnDelta: '-1.5% ↓',
      runway: '24.8 Months',
      earning: '$20,520.32',
      earningDelta: '+15% ↑',
      spending: '$20,520.32',
      spendingDelta: '-1.5% ↓',
      rent: '$2,000.00',
      food: '$1,500.00',
      ops: '$800.00'
    },
    quarter: {
      liquidity: '$398,140.80',
      inflow: '$142,680.00',
      inflowDelta: '+21.4% ↑',
      burn: '$58,910.40',
      burnDelta: '-3.2% ↓',
      runway: '27.4 Months',
      earning: '$61,840.90',
      earningDelta: '+19% ↑',
      spending: '$58,910.40',
      spendingDelta: '-3.2% ↓',
      rent: '$6,000.00',
      food: '$4,250.00',
      ops: '$2,340.00'
    },
    year: {
      liquidity: '$512,900.00',
      inflow: '$584,200.00',
      inflowDelta: '+34.8% ↑',
      burn: '$231,400.00',
      burnDelta: '-4.1% ↓',
      runway: '31.0 Months',
      earning: '$248,620.00',
      earningDelta: '+28% ↑',
      spending: '$231,400.00',
      spendingDelta: '-4.1% ↓',
      rent: '$24,000.00',
      food: '$16,900.00',
      ops: '$9,400.00'
    }
  };

  const timeframeBtns = Array.from(document.querySelectorAll('[data-timeframe]'));
  const earningPeriodSelect = document.getElementById('earning-period-select');
  const spendingPeriodSelect = document.getElementById('spending-period-select');

  function setTimeframe(key) {
    const d = timeframeData[key] || timeframeData.month;
    timeframeBtns.forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-timeframe') === key));
    if (earningPeriodSelect) earningPeriodSelect.value = key;
    if (spendingPeriodSelect) spendingPeriodSelect.value = key;

    const map = {
      'kpi-liquidity': d.liquidity,
      'kpi-inflow': d.inflow,
      'kpi-inflow-delta': d.inflowDelta,
      'kpi-burn': d.burn,
      'kpi-burn-delta': d.burnDelta,
      'kpi-runway': d.runway,
      'earning-total': d.earning,
      'earning-delta': d.earningDelta,
      'spending-total': d.spending,
      'spending-delta': d.spendingDelta,
      'spend-rent': d.rent,
      'spend-food': d.food,
      'spend-ops': d.ops
    };

    Object.entries(map).forEach(([id, val]) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    });
  }

  timeframeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      setTimeframe(btn.getAttribute('data-timeframe'));
    });
  });

  if (earningPeriodSelect) {
    earningPeriodSelect.addEventListener('change', (e) => setTimeframe(e.target.value));
  }
  if (spendingPeriodSelect) {
    spendingPeriodSelect.addEventListener('change', (e) => setTimeframe(e.target.value));
  }

  /* Earning Overview SVG Spline Hover Scrub */
  const earningPoints = [
    { label: 'Jan 2025 :', val: '$4,420.10', x: 34, y: 142, leftPct: 14, topPct: 48 },
    { label: 'Feb 2025 :', val: '$6,840.50', x: 130, y: 98, leftPct: 26, topPct: 26 },
    { label: 'Mar 2025 :', val: '$5,910.00', x: 226, y: 112, leftPct: 43, topPct: 33 },
    { label: 'Apr 2025 :', val: '$7,940.80', x: 322, y: 68, leftPct: 59, topPct: 14 },
    { label: 'May 2025 :', val: '$8,689.20', x: 418, y: 48, leftPct: 73, topPct: 8 },
    { label: 'Jun 2025 :', val: '$7,619.72', x: 510, y: 74, leftPct: 86, topPct: 16 }
  ];

  const guideLine = document.getElementById('earning-guide-line');
  const activeDot = document.getElementById('earning-active-dot');
  const activeHalo = document.getElementById('earning-active-halo');
  const earningTooltip = document.getElementById('earning-tooltip');
  const earningTtDate = document.getElementById('earning-tt-date');
  const earningTtVal = document.getElementById('earning-tt-val');

  function focusEarningPoint(idx) {
    const pt = earningPoints[idx];
    if (!pt || !guideLine || !activeDot || !activeHalo || !earningTooltip) return;
    guideLine.setAttribute('x1', pt.x);
    guideLine.setAttribute('x2', pt.x);
    guideLine.setAttribute('y1', pt.y);
    activeDot.setAttribute('cx', pt.x);
    activeDot.setAttribute('cy', pt.y);
    activeHalo.setAttribute('cx', pt.x);
    activeHalo.setAttribute('cy', pt.y);
    const minLeft = window.innerWidth < 520 ? 28 : 14;
    const maxLeft = window.innerWidth < 520 ? 72 : 86;
    const safeLeft = Math.min(maxLeft, Math.max(minLeft, pt.leftPct));
    earningTooltip.style.left = safeLeft + '%';
    earningTooltip.style.top = pt.topPct + '%';
    if (earningTtDate) earningTtDate.textContent = pt.label;
    if (earningTtVal) earningTtVal.textContent = pt.val;
  }

  document.querySelectorAll('[data-earning-idx]').forEach((rect) => {
    const idx = Number(rect.getAttribute('data-earning-idx'));
    rect.addEventListener('pointerenter', () => focusEarningPoint(idx));
    rect.addEventListener('click', () => focusEarningPoint(idx));
    rect.addEventListener('focus', () => focusEarningPoint(idx));
  });

  /* Spending Breakdown Segmented Bar Interaction */
  const spendNotes = {
    rent: '46.5% allocated to fixed workspace lease ($2,000.00)',
    food: '34.9% team meals, catering & travel stipends ($1,500.00)',
    ops: '18.6% cloud tooling & compliance operations ($800.00)'
  };
  const spendHoverNote = document.getElementById('spending-hover-note');

  document.querySelectorAll('[data-spend-cat]').forEach((el) => {
    const cat = el.getAttribute('data-spend-cat');
    const selectCat = () => {
      document.querySelectorAll('.spend-legend__item').forEach((item) => {
        item.classList.toggle('is-selected', item.getAttribute('data-spend-cat') === cat);
      });
      document.querySelectorAll('.spend-seg').forEach((seg) => {
        seg.classList.toggle('is-active', seg.getAttribute('data-spend-cat') === cat);
      });
      if (spendHoverNote && spendNotes[cat]) {
        spendHoverNote.textContent = spendNotes[cat];
      }
    };
    el.addEventListener('pointerenter', selectCat);
    el.addEventListener('click', selectCat);
  });

  /* Cash Flow 12-Month Interactive Bar Chart & Tabs */
  const cashflowDatasets = {
    income: {
      total: '$342,323.44',
      defaultIdx: 7,
      months: [
        { m: 'Jan 2025 :', v: '$16,400.00', h: 52 },
        { m: 'Feb 2025 :', v: '$21,200.00', h: 66 },
        { m: 'Mar 2025 :', v: '$18,900.00', h: 59 },
        { m: 'Apr 2025 :', v: '$24,100.00', h: 74 },
        { m: 'May 2025 :', v: '$19,750.00', h: 62 },
        { m: 'Jun 2025 :', v: '$22,480.00', h: 70 },
        { m: 'Jul 2025 :', v: '$20,310.00', h: 64 },
        { m: 'Aug 2025 :', v: '$8,689.20', h: 88 },
        { m: 'Sep 2025 :', v: '$23,600.00', h: 72 },
        { m: 'Oct 2025 :', v: '$25,840.00', h: 79 },
        { m: 'Nov 2025 :', v: '$21,920.00', h: 68 },
        { m: 'Dec 2025 :', v: '$27,450.00', h: 84 }
      ]
    },
    expense: {
      total: '$148,910.20',
      defaultIdx: 5,
      months: [
        { m: 'Jan 2025 :', v: '$11,200.00', h: 42 },
        { m: 'Feb 2025 :', v: '$12,450.00', h: 46 },
        { m: 'Mar 2025 :', v: '$10,980.00', h: 39 },
        { m: 'Apr 2025 :', v: '$13,600.00', h: 51 },
        { m: 'May 2025 :', v: '$12,100.00', h: 45 },
        { m: 'Jun 2025 :', v: '$15,820.00', h: 68 },
        { m: 'Jul 2025 :', v: '$11,940.00', h: 44 },
        { m: 'Aug 2025 :', v: '$12,310.00', h: 46 },
        { m: 'Sep 2025 :', v: '$13,050.00', h: 49 },
        { m: 'Oct 2025 :', v: '$11,780.00', h: 43 },
        { m: 'Nov 2025 :', v: '$11,490.00', h: 41 },
        { m: 'Dec 2025 :', v: '$12,190.20', h: 45 }
      ]
    },
    savings: {
      total: '$193,413.24',
      defaultIdx: 11,
      months: [
        { m: 'Jan 2025 :', v: '$12,100.00', h: 46 },
        { m: 'Feb 2025 :', v: '$14,800.00', h: 55 },
        { m: 'Mar 2025 :', v: '$13,950.00', h: 52 },
        { m: 'Apr 2025 :', v: '$16,420.00', h: 63 },
        { m: 'May 2025 :', v: '$15,200.00', h: 58 },
        { m: 'Jun 2025 :', v: '$17,110.00', h: 66 },
        { m: 'Jul 2025 :', v: '$16,080.00', h: 61 },
        { m: 'Aug 2025 :', v: '$18,450.00', h: 72 },
        { m: 'Sep 2025 :', v: '$17,890.00', h: 69 },
        { m: 'Oct 2025 :', v: '$19,600.00', h: 77 },
        { m: 'Nov 2025 :', v: '$18,340.00', h: 71 },
        { m: 'Dec 2025 :', v: '$21,473.24', h: 89 }
      ]
    }
  };

  let activeCashflowSeries = 'income';
  const cfCols = Array.from(document.querySelectorAll('[data-cf-idx]'));
  const cfTotalEl = document.getElementById('cashflow-total');
  const cfCallout = document.getElementById('cashflow-callout');
  const cfTtMonth = document.getElementById('cashflow-tt-month');
  const cfTtVal = document.getElementById('cashflow-tt-val');

  function highlightCashflowMonth(idx) {
    const series = cashflowDatasets[activeCashflowSeries];
    if (!series) return;
    const item = series.months[idx];
    if (!item) return;

    cfCols.forEach((col, i) => {
      const fill = col.querySelector('.cf-col__fill');
      const isSelected = i === idx;
      col.classList.toggle('is-active', isSelected);
      if (fill) {
        fill.style.height = series.months[i].h + '%';
        fill.innerHTML = isSelected ? '<span class="cf-col__node"></span>' : '';
      }
    });

    if (cfCallout) {
      const pct = ((idx + 0.5) / 12) * 100;
      const minPct = window.innerWidth < 520 ? 28 : 14;
      const maxPct = window.innerWidth < 520 ? 72 : 86;
      const clampedPct = Math.min(maxPct, Math.max(minPct, pct));
      cfCallout.style.left = clampedPct + '%';
    }
    if (cfTtMonth) cfTtMonth.textContent = item.m;
    if (cfTtVal) cfTtVal.textContent = item.v;
  }

  document.querySelectorAll('[data-cashflow-tab]').forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.getAttribute('data-cashflow-tab');
      activeCashflowSeries = key;
      document.querySelectorAll('[data-cashflow-tab]').forEach((t) => {
        const match = t === tab;
        t.classList.toggle('is-active', match);
        t.setAttribute('aria-selected', match ? 'true' : 'false');
      });
      if (cfTotalEl) cfTotalEl.textContent = cashflowDatasets[key].total;
      highlightCashflowMonth(cashflowDatasets[key].defaultIdx);
    });
  });

  cfCols.forEach((col) => {
    const idx = Number(col.getAttribute('data-cf-idx'));
    col.addEventListener('click', () => highlightCashflowMonth(idx));
    col.addEventListener('pointerenter', () => highlightCashflowMonth(idx));
  });

  /* ------------------------------------------------------------------------
     5. VIEW B: TRANSACTIONS & INVOICES DATA TABLE + DETAIL DRAWER + CSV
     ------------------------------------------------------------------------ */
  const transactions = [
    {
      id: 'INV-2094',
      name: 'Albert Asher',
      initials: 'AA',
      avClass: 'tx-avatar--blue',
      role: 'Product Design Lead',
      category: 'Team Payout',
      date: 'Jun 24, 2026',
      rail: 'Instant Wire ••4829',
      status: 'completed',
      amount: -1389.0
    },
    {
      id: 'INV-2093',
      name: 'Solaytic Cloud Inc.',
      initials: 'SC',
      avClass: 'tx-avatar--obsidian',
      role: 'Enterprise Annual License',
      category: 'Client Retainer',
      date: 'Jun 23, 2026',
      rail: 'ACH Settlement ••9012',
      status: 'completed',
      amount: 14509.0
    },
    {
      id: 'INV-2092',
      name: 'Muayet Solana',
      initials: 'MS',
      avClass: 'tx-avatar--sky',
      role: 'Frontend Systems Sprint',
      category: 'Team Payout',
      date: 'Jun 22, 2026',
      rail: 'SEPA Instant ••3310',
      status: 'scheduled',
      amount: -389.0
    },
    {
      id: 'INV-2091',
      name: 'Utosia Compute Cluster',
      initials: 'UC',
      avClass: 'tx-avatar--coral',
      role: 'GPU Inference Usage',
      category: 'Cloud & SaaS',
      date: 'Jun 20, 2026',
      rail: 'Corporate Visa ••8920',
      status: 'failed',
      amount: -2450.0
    },
    {
      id: 'INV-2090',
      name: 'Alexo Bmntn',
      initials: 'AB',
      avClass: 'tx-avatar--blue',
      role: 'Growth Analytics Retainer',
      category: 'Team Payout',
      date: 'Jun 19, 2026',
      rail: 'Instant Wire ••1104',
      status: 'completed',
      amount: -389.0
    },
    {
      id: 'INV-2089',
      name: 'Foxhub Media Group',
      initials: 'FM',
      avClass: 'tx-avatar--green',
      role: 'Q2 Treasury Integration',
      category: 'Client Retainer',
      date: 'Jun 17, 2026',
      rail: 'Fedwire ••7741',
      status: 'completed',
      amount: 18560.0
    },
    {
      id: 'INV-2088',
      name: 'Harrison Cole',
      initials: 'HC',
      avClass: 'tx-avatar--sky',
      role: 'SOC2 Security Audit',
      category: 'Treasury Ops',
      date: 'Jun 15, 2026',
      rail: 'Same-Day ACH ••6190',
      status: 'scheduled',
      amount: -1800.0
    },
    {
      id: 'INV-2087',
      name: 'Goldline Cloud Vault',
      initials: 'GV',
      avClass: 'tx-avatar--obsidian',
      role: 'Multi-Region Backup',
      category: 'Cloud & SaaS',
      date: 'Jun 12, 2026',
      rail: 'Corporate Visa ••8920',
      status: 'completed',
      amount: -640.0
    }
  ];

  let txFilterStatus = 'all';
  let txFilterCategory = 'all';
  let txSearchQuery = '';
  const selectedTxIds = new Set();

  const txTbody = document.getElementById('tx-tbody');
  const txSearchInput = document.getElementById('tx-search-input');
  const txCategorySelect = document.getElementById('tx-category-select');
  const txSelectAll = document.getElementById('tx-select-all');
  const txBulkBar = document.getElementById('tx-bulk-bar');
  const txSelectedCount = document.getElementById('tx-selected-count');
  const countAllBadge = document.getElementById('count-all');

  function statusMeta(status) {
    if (status === 'completed') return { label: 'Completed', cls: 'status-tag--green' };
    if (status === 'scheduled') return { label: 'Scheduled', cls: 'status-tag--blue' };
    return { label: 'Failed', cls: 'status-tag--coral' };
  }

  function getFilteredTransactions() {
    return transactions.filter((tx) => {
      const matchStatus = txFilterStatus === 'all' || tx.status === txFilterStatus;
      const matchCat = txFilterCategory === 'all' || tx.category === txFilterCategory;
      const q = txSearchQuery.trim().toLowerCase();
      const matchQuery =
        !q ||
        tx.name.toLowerCase().includes(q) ||
        tx.id.toLowerCase().includes(q) ||
        tx.category.toLowerCase().includes(q) ||
        tx.rail.toLowerCase().includes(q);
      return matchStatus && matchCat && matchQuery;
    });
  }

  function updateBulkBar() {
    if (!txBulkBar || !txSelectedCount) return;
    const count = selectedTxIds.size;
    txBulkBar.hidden = count === 0;
    txSelectedCount.textContent = count + ' selected';
  }

  function renderTransactions() {
    if (!txTbody) return;
    if (countAllBadge) countAllBadge.textContent = String(transactions.length);

    const rows = getFilteredTransactions();
    if (rows.length === 0) {
      txTbody.innerHTML =
        '<tr><td colspan="7" style="text-align:center;padding:2rem;color:var(--color-ink-muted);">No matching transactions found. Try clearing filters.</td></tr>';
      return;
    }

    txTbody.innerHTML = rows
      .map((tx) => {
        const st = statusMeta(tx.status);
        const isPos = tx.amount > 0;
        const amtStr = (isPos ? '+' : '-') + fmtUSD(Math.abs(tx.amount));
        const checked = selectedTxIds.has(tx.id) ? 'checked' : '';
        return `
          <tr class="tx-row" data-tx-id="${tx.id}">
            <td class="col-check">
              <input type="checkbox" class="tx-row-check" value="${tx.id}" ${checked} aria-label="Select ${tx.name}">
            </td>
            <td>
              <div class="tx-entity">
                <span class="tx-avatar ${tx.avClass}">${tx.initials}</span>
                <div>
                  <p class="tx-entity__name">${tx.name}</p>
                  <p class="tx-entity__sub">#${tx.id} · ${tx.role}</p>
                </div>
              </div>
            </td>
            <td><span class="cat-chip">${tx.category}</span></td>
            <td>
              <p class="tx-date">${tx.date}</p>
              <p class="tx-rail">${tx.rail}</p>
            </td>
            <td><span class="status-tag ${st.cls}">${st.label}</span></td>
            <td class="col-amount">
              <strong class="tx-amount ${isPos ? 'tx-amount--positive' : ''} tabular-nums">${amtStr}</strong>
            </td>
            <td class="col-action"><span class="row-inspect-pill">Details ›</span></td>
          </tr>
        `;
      })
      .join('');

    updateBulkBar();
  }

  renderTransactions();

  if (txSearchInput) {
    txSearchInput.addEventListener('input', (e) => {
      txSearchQuery = e.target.value;
      renderTransactions();
    });
  }

  if (txCategorySelect) {
    txCategorySelect.addEventListener('change', (e) => {
      txFilterCategory = e.target.value;
      renderTransactions();
    });
  }

  document.querySelectorAll('[data-tx-status]').forEach((pill) => {
    pill.addEventListener('click', () => {
      txFilterStatus = pill.getAttribute('data-tx-status');
      document.querySelectorAll('[data-tx-status]').forEach((p) => p.classList.toggle('is-active', p === pill));
      renderTransactions();
    });
  });

  if (txSelectAll) {
    txSelectAll.addEventListener('change', (e) => {
      const visible = getFilteredTransactions();
      visible.forEach((tx) => {
        if (e.target.checked) selectedTxIds.add(tx.id);
        else selectedTxIds.delete(tx.id);
      });
      renderTransactions();
    });
  }

  if (txTbody) {
    txTbody.addEventListener('click', (e) => {
      const checkbox = e.target.closest('.tx-row-check');
      if (checkbox) {
        e.stopPropagation();
        if (checkbox.checked) selectedTxIds.add(checkbox.value);
        else selectedTxIds.delete(checkbox.value);
        updateBulkBar();
        return;
      }
      const row = e.target.closest('.tx-row');
      if (row) {
        const txId = row.getAttribute('data-tx-id');
        openTransactionDetail(txId);
      }
    });
  }

  /* Bulk actions & CSV Export */
  function exportCSV(list) {
    const header = 'Invoice_ID,Counterparty,Category,Date,Payment_Rail,Status,Amount_USD\n';
    const lines = list
      .map((t) => `"${t.id}","${t.name}","${t.category}","${t.date}","${t.rail}","${t.status}",${t.amount.toFixed(2)}`)
      .join('\n');
    const blob = new Blob([header + lines], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'finlo-flash-transactions.csv';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(`Exported ${list.length} settlements to CSV`);
  }

  const exportCsvBtn = document.getElementById('tx-export-csv-btn');
  if (exportCsvBtn) {
    exportCsvBtn.addEventListener('click', () => exportCSV(getFilteredTransactions()));
  }

  const bulkApproveBtn = document.getElementById('tx-bulk-approve');
  if (bulkApproveBtn) {
    bulkApproveBtn.addEventListener('click', () => {
      transactions.forEach((tx) => {
        if (selectedTxIds.has(tx.id)) tx.status = 'completed';
      });
      showToast(`Marked ${selectedTxIds.size} transactions Completed`);
      selectedTxIds.clear();
      if (txSelectAll) txSelectAll.checked = false;
      renderTransactions();
    });
  }

  const bulkExportBtn = document.getElementById('tx-bulk-export');
  if (bulkExportBtn) {
    bulkExportBtn.addEventListener('click', () => {
      const chosen = transactions.filter((t) => selectedTxIds.has(t.id));
      exportCSV(chosen);
    });
  }

  const bulkClearBtn = document.getElementById('tx-bulk-clear');
  if (bulkClearBtn) {
    bulkClearBtn.addEventListener('click', () => {
      selectedTxIds.clear();
      if (txSelectAll) txSelectAll.checked = false;
      renderTransactions();
    });
  }

  /* ------------------------------------------------------------------------
     6. OVERLAYS MANAGER (ESC KEY, SCRIM CLICK, ADD BILL & TX DETAIL DRAWER)
     ------------------------------------------------------------------------ */
  const cmdPalette = document.getElementById('cmd-palette');
  const addBillDrawer = document.getElementById('add-bill-drawer');
  const txDetailDrawer = document.getElementById('tx-detail-drawer');

  function closeAllOverlays() {
    if (cmdPalette) cmdPalette.hidden = true;
    if (addBillDrawer) addBillDrawer.hidden = true;
    if (txDetailDrawer) txDetailDrawer.hidden = true;
    closeNotifPopover();
    closeMobileDrawer();
  }

  document.querySelectorAll('[data-close-overlay]').forEach((btn) => {
    btn.addEventListener('click', closeAllOverlays);
  });

  [cmdPalette, addBillDrawer, txDetailDrawer].forEach((backdrop) => {
    if (!backdrop) return;
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeAllOverlays();
    });
  });

  function openAddBillSheet() {
    closeAllOverlays();
    if (addBillDrawer) {
      addBillDrawer.hidden = false;
      const input = document.getElementById('bill-vendor');
      if (input) input.focus();
    }
  }

  const openAddBillBtn = document.getElementById('open-add-bill-btn');
  const txAddBillShortcut = document.getElementById('tx-add-bill-shortcut');
  if (openAddBillBtn) openAddBillBtn.addEventListener('click', openAddBillSheet);
  if (txAddBillShortcut) txAddBillShortcut.addEventListener('click', openAddBillSheet);

  /* Add Bill Form Submission */
  const addBillForm = document.getElementById('add-bill-form');
  const upcomingBillsList = document.getElementById('upcoming-bills-list');
  const billFormError = document.getElementById('bill-form-error');

  if (addBillForm && upcomingBillsList) {
    addBillForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const vendor = document.getElementById('bill-vendor').value.trim();
      const amount = parseFloat(document.getElementById('bill-amount').value);
      const dueDate = document.getElementById('bill-date').value.trim();
      const autoStatus = document.getElementById('bill-status').value;

      if (!vendor || Number.isNaN(amount) || amount <= 0) {
        if (billFormError) {
          billFormError.hidden = false;
          billFormError.textContent = 'Enter a valid vendor name and dollar amount above $0.00.';
        }
        return;
      }

      if (billFormError) billFormError.hidden = true;
      const badgeClass = autoStatus === 'Auto-pay' ? 'status-tag--green' : 'status-tag--blue';
      const initial = vendor.charAt(0).toUpperCase();

      const card = document.createElement('div');
      card.className = 'bill-card';
      card.innerHTML = `
        <div class="bill-card__top">
          <span class="bill-logo bill-logo--figma" aria-hidden="true"></span>
          <div class="bill-card__info">
            <p class="bill-card__name"></p>
            <p class="bill-card__date"></p>
          </div>
          <span class="bill-card__chev" aria-hidden="true">›</span>
        </div>
        <div class="bill-card__bottom">
          <strong class="bill-card__amount tabular-nums"></strong>
          <span class="status-tag ${badgeClass}"></span>
        </div>
      `;
      card.querySelector('.bill-logo').textContent = initial;
      card.querySelector('.bill-card__name').textContent = vendor;
      card.querySelector('.bill-card__date').textContent = dueDate || 'July 24, 2026';
      card.querySelector('.bill-card__amount').textContent = fmtUSD(amount);
      card.querySelector('.status-tag').textContent = autoStatus;

      upcomingBillsList.prepend(card);
      addBillForm.reset();
      document.getElementById('bill-date').value = 'July 28, 2026';
      closeAllOverlays();
      activateView('dashboard');
      showToast(`Scheduled ${vendor} (${fmtUSD(amount)})`);
    });
  }

  /* Transaction Detail Drawer */
  function openTransactionDetail(txId) {
    const tx = transactions.find((t) => t.id === txId);
    if (!tx || !txDetailDrawer) return;
    const st = statusMeta(tx.status);
    const isPos = tx.amount > 0;
    const amtStr = (isPos ? '+' : '-') + fmtUSD(Math.abs(tx.amount));

    document.getElementById('tx-drawer-id').textContent = '#' + tx.id;
    document.getElementById('tx-drawer-title').textContent = tx.name;

    const body = document.getElementById('tx-drawer-body');
    body.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;">
        <strong class="metric-hero-val tabular-nums">${amtStr}</strong>
        <span class="status-tag ${st.cls}">${st.label}</span>
      </div>
      <div class="drawer-kv-list">
        <div class="drawer-kv"><span>Counterparty</span><strong>${tx.name}</strong></div>
        <div class="drawer-kv"><span>Role / Scope</span><strong>${tx.role}</strong></div>
        <div class="drawer-kv"><span>Category</span><strong>${tx.category}</strong></div>
        <div class="drawer-kv"><span>Settlement Rail</span><strong>${tx.rail}</strong></div>
        <div class="drawer-kv"><span>Value Date</span><strong>${tx.date}</strong></div>
        <div class="drawer-kv"><span>Treasury Fee</span><strong class="text-green">$0.00</strong></div>
      </div>
      <div>
        <p class="field-label" style="margin:0 0 0.55rem;">Audit Trail</p>
        <ul class="timeline-steps">
          <li class="timeline-step"><span class="timeline-step__dot"></span><div><strong>Invoice matched automatically</strong><br><span style="color:var(--color-ink-muted);">OCR &amp; PO policy check passed</span></div></li>
          <li class="timeline-step"><span class="timeline-step__dot"></span><div><strong>Treasury approval signed</strong><br><span style="color:var(--color-ink-muted);">Authorized by Oripio Design</span></div></li>
          <li class="timeline-step"><span class="timeline-step__dot"></span><div><strong>Rail status: ${st.label}</strong><br><span style="color:var(--color-ink-muted);">${tx.rail} · ${tx.date}</span></div></li>
        </ul>
      </div>
      <div class="slide-sheet__foot">
        <button type="button" class="btn-white-outline" id="drawer-export-one">Download CSV Receipt</button>
      </div>
    `;

    body.querySelector('#drawer-export-one').addEventListener('click', () => exportCSV([tx]));
    txDetailDrawer.hidden = false;
  }

  /* ------------------------------------------------------------------------
     7. VIEW C: WALLETS, VIRTUAL CARD CONTROLS & TEAM PAYMENT FLOW
     ------------------------------------------------------------------------ */
  let cardRevealed = false;
  const panDisplay = document.getElementById('card-pan-display');
  const cvvDisplay = document.getElementById('card-cvv-display');
  const revealBtn = document.getElementById('toggle-card-reveal');
  const copyCardBtn = document.getElementById('copy-card-number');
  const freezeToggle = document.getElementById('freeze-card-toggle');
  const virtualCard = document.getElementById('virtual-card');
  const cardStatusBadge = document.getElementById('card-status-badge');

  if (revealBtn) {
    revealBtn.addEventListener('click', () => {
      cardRevealed = !cardRevealed;
      if (panDisplay) panDisplay.textContent = cardRevealed ? '4532 8910 3402 8920' : '4532 •••• •••• 8920';
      if (cvvDisplay) cvvDisplay.textContent = cardRevealed ? '09/28 · 842' : '09/28 · •••';
      revealBtn.textContent = cardRevealed ? 'Hide' : 'Reveal';
    });
  }

  if (copyCardBtn) {
    copyCardBtn.addEventListener('click', () => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText('4532891034028920').catch(() => {});
      }
      showToast('Virtual corporate card number copied');
    });
  }

  if (freezeToggle && virtualCard) {
    freezeToggle.addEventListener('change', (e) => {
      const frozen = e.target.checked;
      virtualCard.classList.toggle('is-frozen', frozen);
      if (cardStatusBadge) cardStatusBadge.textContent = frozen ? 'Card Frozen' : 'Active Virtual';
      showToast(frozen ? 'Corporate card ••8920 temporarily frozen' : 'Corporate card ••8920 reactivated');
    });
  }

  /* Spending limit slider */
  const limitSlider = document.getElementById('limit-slider');
  const limitCloudCap = document.getElementById('limit-cloud-cap');
  const limitCloudText = document.getElementById('limit-cloud-text');
  const limitCloudBar = document.getElementById('limit-cloud-bar');

  if (limitSlider) {
    limitSlider.addEventListener('input', (e) => {
      const cap = Number(e.target.value);
      const spent = 6420;
      const pct = Math.min(100, (spent / cap) * 100);
      if (limitCloudCap) limitCloudCap.textContent = '$' + cap.toLocaleString('en-US') + ' cap';
      if (limitCloudText) limitCloudText.textContent = '$6,420 / $' + cap.toLocaleString('en-US');
      if (limitCloudBar) limitCloudBar.style.width = pct.toFixed(1) + '%';
    });
  }

  /* Team Payment Transfer Form */
  let selectedRecipient = 'Albert Asher';
  let selectedRole = 'Product Design';
  let usdVaultBalance = 196400.0;

  const transferForm = document.getElementById('transfer-form');
  const transferAmountInput = document.getElementById('transfer-amount');
  const transferPreviewAmt = document.getElementById('transfer-preview-amt');
  const transferError = document.getElementById('transfer-error');
  const currencyBox = document.getElementById('currency-box');
  const transferConfirmation = document.getElementById('transfer-confirmation');
  const sendAnotherBtn = document.getElementById('send-another-btn');

  document.querySelectorAll('[data-recipient]').forEach((chip) => {
    chip.addEventListener('click', () => {
      selectedRecipient = chip.getAttribute('data-recipient');
      selectedRole = chip.getAttribute('data-role') || 'Team Payout';
      document.querySelectorAll('[data-recipient]').forEach((c) => c.classList.toggle('is-selected', c === chip));
    });
  });

  function syncTransferPreview() {
    if (!transferAmountInput || !transferPreviewAmt) return;
    const val = parseFloat(transferAmountInput.value);
    transferPreviewAmt.textContent = (!Number.isNaN(val) && val > 0 ? fmtUSD(val) : '$0.00') + ' USD';
    if (transferError) transferError.hidden = true;
    if (currencyBox) currencyBox.classList.remove('has-error');
  }

  if (transferAmountInput) {
    transferAmountInput.addEventListener('input', syncTransferPreview);
  }

  document.querySelectorAll('[data-amount-set]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (transferAmountInput) {
        transferAmountInput.value = btn.getAttribute('data-amount-set');
        syncTransferPreview();
      }
    });
  });

  document.querySelectorAll('[data-amount-add]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (transferAmountInput) {
        const cur = parseFloat(transferAmountInput.value) || 0;
        const add = parseFloat(btn.getAttribute('data-amount-add')) || 0;
        transferAmountInput.value = (cur + add).toFixed(2);
        syncTransferPreview();
      }
    });
  });

  if (transferForm) {
    transferForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const amount = parseFloat(transferAmountInput.value);
      const memo = document.getElementById('transfer-memo').value.trim();
      const rail = document.getElementById('transfer-rail').value;

      if (Number.isNaN(amount) || amount <= 0 || amount > 50000) {
        if (transferError) {
          transferError.hidden = false;
          transferError.textContent = 'Enter a transfer amount between $1.00 and $50,000.00 single-wire limit.';
        }
        if (currencyBox) currencyBox.classList.add('has-error');
        return;
      }

      if (!memo) {
        if (transferError) {
          transferError.hidden = false;
          transferError.textContent = 'Include an invoice reference or memo for audit reconciliation.';
        }
        return;
      }

      usdVaultBalance = Math.max(0, usdVaultBalance - amount);
      const usdEl = document.getElementById('usd-vault-balance');
      if (usdEl) usdEl.textContent = fmtUSD(usdVaultBalance);

      const newId = 'INV-' + (2095 + Math.floor(Math.random() * 90));
      const initials = selectedRecipient
        .split(' ')
        .map((p) => p[0])
        .join('')
        .slice(0, 2)
        .toUpperCase();

      transactions.unshift({
        id: newId,
        name: selectedRecipient,
        initials,
        avClass: 'tx-avatar--blue',
        role: memo,
        category: 'Team Payout',
        date: 'Just now',
        rail: rail + ' ••0210',
        status: 'completed',
        amount: -amount
      });
      renderTransactions();

      document.getElementById('receipt-headline').textContent = `${fmtUSD(amount)} Sent to ${selectedRecipient}`;
      document.getElementById('receipt-meta').textContent = `Ref #${newId} · Settled via ${rail} · Synced to Ledger`;

      transferForm.hidden = true;
      if (transferConfirmation) transferConfirmation.hidden = false;
      showToast(`Sent ${fmtUSD(amount)} to ${selectedRecipient}`);
    });
  }

  if (sendAnotherBtn) {
    sendAnotherBtn.addEventListener('click', () => {
      if (transferConfirmation) transferConfirmation.hidden = true;
      if (transferForm) transferForm.hidden = false;
    });
  }

  /* ------------------------------------------------------------------------
     8. VIEW D: AUTH & WORKSPACE ONBOARDING INTERACTIONS
     ------------------------------------------------------------------------ */
  let authMode = 'signin';
  const authWorkspaceGroup = document.getElementById('auth-workspace-group');
  const authHeading = document.getElementById('auth-heading');
  const authSubheading = document.getElementById('auth-subheading');
  const authSubmitLabel = document.getElementById('auth-submit-label');
  const authMagicToggle = document.getElementById('auth-magic-toggle');
  const authPasswordGroup = document.getElementById('auth-password-group');
  const authPasswordInput = document.getElementById('auth-password');
  const togglePwVis = document.getElementById('toggle-pw-vis');
  const pwStrengthBar = document.getElementById('pw-strength-bar');
  const authForm = document.getElementById('auth-form');
  const authFeedback = document.getElementById('auth-feedback-banner');

  function updateAuthLabels() {
    const isMagic = authMagicToggle && authMagicToggle.checked;
    if (authPasswordGroup) authPasswordGroup.hidden = isMagic;

    if (authMode === 'signup') {
      if (authWorkspaceGroup) authWorkspaceGroup.hidden = false;
      if (authHeading) authHeading.textContent = 'Create your Finlo workspace';
      if (authSubheading) authSubheading.textContent = 'Spin up FDIC-swept treasury vaults and virtual team cards in 2 minutes.';
      if (authSubmitLabel) authSubmitLabel.textContent = isMagic ? 'Email Workspace Magic Link' : 'Launch Finlo Workspace';
    } else {
      if (authWorkspaceGroup) authWorkspaceGroup.hidden = true;
      if (authHeading) authHeading.textContent = 'Sign in to your treasury';
      if (authSubheading) authSubheading.textContent = 'Manage team cards, automated bills, and real-time cash flow in one place.';
      if (authSubmitLabel) authSubmitLabel.textContent = isMagic ? 'Send Sign-In Magic Link ✨' : 'Sign in to Finlo Flash';
    }
  }

  document.querySelectorAll('[data-auth-mode]').forEach((tab) => {
    tab.addEventListener('click', () => {
      authMode = tab.getAttribute('data-auth-mode');
      document.querySelectorAll('[data-auth-mode]').forEach((t) => {
        const match = t === tab;
        t.classList.toggle('is-active', match);
        t.setAttribute('aria-selected', match ? 'true' : 'false');
      });
      if (authFeedback) authFeedback.hidden = true;
      updateAuthLabels();
    });
  });

  if (authMagicToggle) {
    authMagicToggle.addEventListener('change', updateAuthLabels);
  }

  if (togglePwVis && authPasswordInput) {
    togglePwVis.addEventListener('click', () => {
      const showing = authPasswordInput.type === 'text';
      authPasswordInput.type = showing ? 'password' : 'text';
      togglePwVis.textContent = showing ? 'Show' : 'Hide';
    });

    authPasswordInput.addEventListener('input', () => {
      const len = authPasswordInput.value.length;
      const pct = Math.min(100, Math.max(15, len * 8));
      if (pwStrengthBar) pwStrengthBar.style.width = pct + '%';
    });
  }

  document.querySelectorAll('[data-sso]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const provider = btn.getAttribute('data-sso');
      if (authFeedback) {
        authFeedback.hidden = false;
        authFeedback.textContent = `✓ Authenticated via ${provider} Enterprise SSO — workspace session verified.`;
      }
      showToast(`${provider} SSO handshake simulated`);
    });
  });

  if (authForm) {
    authForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('auth-email').value.trim();
      if (!email || !email.includes('@')) {
        showToast('Please enter a valid work email address');
        return;
      }
      const isMagic = authMagicToggle && authMagicToggle.checked;
      if (authFeedback) {
        authFeedback.hidden = false;
        authFeedback.textContent = isMagic
          ? `✨ Instant sign-in link dispatched to ${email}. Check your inbox!`
          : authMode === 'signup'
          ? `✓ Workspace provisioned for ${email}! Redirecting to Executive Dashboard...`
          : `✓ Welcome back! Signed in as ${email}.`;
      }
      showToast(isMagic ? 'Magic link sent' : 'Session authenticated');
    });
  }

  /* ------------------------------------------------------------------------
     9. COMMAND PALETTE MODAL (⌘K / CTRL+K + ARROW NAVIGATION)
     ------------------------------------------------------------------------ */
  const commands = [
    {
      badge: 'View 01',
      title: 'Go to Executive Financial Dashboard',
      hint: 'Spline & Cash Flow',
      run: () => activateView('dashboard')
    },
    {
      badge: 'View 02',
      title: 'Go to Transactions & Invoices Table',
      hint: 'Search, filter & CSV',
      run: () => activateView('transactions')
    },
    {
      badge: 'View 03',
      title: 'Go to Wallets & Virtual Corporate Card',
      hint: 'Cards & Send Payment',
      run: () => activateView('wallets')
    },
    {
      badge: 'View 04',
      title: 'Go to Auth & Onboarding Split Screen',
      hint: 'SSO & Magic Link UI',
      run: () => activateView('auth')
    },
    {
      badge: 'Action',
      title: 'New Team Transfer ($1,389.00)',
      hint: 'Instant Wire',
      run: () => {
        activateView('wallets');
        const input = document.getElementById('transfer-amount');
        if (input) input.focus();
      }
    },
    {
      badge: 'Action',
      title: 'Schedule Upcoming Bill (+ Add Bill)',
      hint: 'Slide-over sheet',
      run: () => openAddBillSheet()
    },
    {
      badge: 'Export',
      title: 'Export Filtered Transactions to CSV',
      hint: 'Download ledger',
      run: () => exportCSV(getFilteredTransactions())
    },
    {
      badge: 'Suite',
      title: 'Open 01 · Design System & UI Kit Laboratory',
      hint: 'index.html',
      run: () => {
        window.location.href = './index.html';
      }
    },
    {
      badge: 'Suite',
      title: 'Open 02 · SaaS Marketing Landing Inspiration',
      hint: 'inspiration-landing.html',
      run: () => {
        window.location.href = './inspiration-landing.html';
      }
    },
    {
      badge: 'Suite',
      title: 'Open 04 · Original Inspiration Boards Gallery',
      hint: 'inspiration-gallery.html',
      run: () => {
        window.location.href = './inspiration-gallery.html';
      }
    },
    {
      badge: 'Hub',
      title: 'Return to All Design Systems Registry',
      hint: '../index.html',
      run: () => {
        window.location.href = '../index.html';
      }
    }
  ];

  const cmdInput = document.getElementById('cmd-input');
  const cmdList = document.getElementById('cmd-list');
  let filteredCommands = commands.slice();
  let activeCmdIdx = 0;

  function renderCmdList() {
    if (!cmdList) return;
    const q = (cmdInput ? cmdInput.value : '').trim().toLowerCase();
    filteredCommands = commands.filter(
      (c) =>
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.badge.toLowerCase().includes(q) ||
        c.hint.toLowerCase().includes(q)
    );

    if (activeCmdIdx >= filteredCommands.length) activeCmdIdx = 0;

    if (filteredCommands.length === 0) {
      cmdList.innerHTML =
        '<li style="padding:1.2rem;text-align:center;color:var(--color-ink-muted);font-size:var(--text-caption);">No matching command found.</li>';
      return;
    }

    cmdList.innerHTML = filteredCommands
      .map(
        (cmd, idx) => `
        <li class="cmd-item ${idx === activeCmdIdx ? 'is-active' : ''}" role="option" aria-selected="${
          idx === activeCmdIdx
        }" data-cmd-idx="${idx}">
          <span class="cmd-item__left">
            <span class="cmd-item__badge">${cmd.badge}</span>
            <span class="cmd-item__title">${cmd.title}</span>
          </span>
          <span class="cmd-item__hint">${cmd.hint}</span>
        </li>
      `
      )
      .join('');
  }

  function openCommandPalette() {
    closeAllOverlays();
    if (!cmdPalette) return;
    cmdPalette.hidden = false;
    activeCmdIdx = 0;
    if (cmdInput) {
      cmdInput.value = '';
      renderCmdList();
      cmdInput.focus();
    }
  }

  document.querySelectorAll('[data-open-cmd]').forEach((btn) => {
    btn.addEventListener('click', openCommandPalette);
  });

  if (cmdInput) {
    cmdInput.addEventListener('input', () => {
      activeCmdIdx = 0;
      renderCmdList();
    });
  }

  if (cmdList) {
    cmdList.addEventListener('click', (e) => {
      const li = e.target.closest('[data-cmd-idx]');
      if (!li) return;
      const idx = Number(li.getAttribute('data-cmd-idx'));
      const chosen = filteredCommands[idx];
      closeAllOverlays();
      if (chosen) chosen.run();
    });
  }

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdPalette && !cmdPalette.hidden) closeAllOverlays();
      else openCommandPalette();
      return;
    }

    if (e.key === 'Escape') {
      closeAllOverlays();
      return;
    }

    if (cmdPalette && !cmdPalette.hidden && filteredCommands.length > 0) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        activeCmdIdx = (activeCmdIdx + 1) % filteredCommands.length;
        renderCmdList();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        activeCmdIdx = (activeCmdIdx - 1 + filteredCommands.length) % filteredCommands.length;
        renderCmdList();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const chosen = filteredCommands[activeCmdIdx];
        closeAllOverlays();
        if (chosen) chosen.run();
      }
    }
  });
})();

/* ==========================================================================
   System 02: agently-precision — Page 02 Interactive Stage Choreography
   Owned by: landing-showcase
   ========================================================================== */

(() => {
  'use strict';

  /* ---------- Obsidian Toast Helper ---------- */
  const toastEl = document.getElementById('ag-toast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl || !msg) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  document.querySelectorAll('[data-toast]').forEach((el) => {
    el.addEventListener('click', () => {
      showToast(el.getAttribute('data-toast'));
    });
  });

  /* ---------- 1. MacBook Hardware Notch 3-Item Live Approval Queue ---------- */
  const notchQueue = [
    {
      agent: 'Linus',
      task: 'Send Rosa Bell the Larkspur quote',
      count: '3',
      iconSvg: `
        <svg width="15" height="15" viewBox="0 0 20 20" fill="none">
          <path d="M2.5 5.5L10 11.2L17.5 5.5V15a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 15V5.5z" fill="#EA4335"/>
          <path d="M2.5 5.5L10 11.2L17.5 5.5" stroke="#FBBC05" stroke-width="1.8" stroke-linecap="round"/>
          <path d="M2.5 5.5V15h3V8.2L2.5 5.5z" fill="#4285F4"/>
          <path d="M17.5 5.5V15h-3V8.2l3-2.7z" fill="#34A853"/>
        </svg>`
    },
    {
      agent: 'Social',
      task: 'Post Thursday launch note in #announcements',
      count: '2',
      iconSvg: `
        <svg width="15" height="15" viewBox="0 0 20 20" fill="none" stroke="#FF7AB6" stroke-width="2" stroke-linecap="round">
          <path d="M7.5 3v14M12.5 3v14M3 7.5h14M3 12.5h14"/>
        </svg>`
    },
    {
      agent: 'Deal desk',
      task: 'Issue 40-seat renewal order for Copperleaf',
      count: '1',
      iconSvg: `
        <svg width="15" height="15" viewBox="0 0 20 20" fill="none" stroke="#E8BA8A" stroke-width="1.9" stroke-linecap="round">
          <circle cx="10" cy="10" r="3"/><circle cx="15.5" cy="5" r="1.7"/><circle cx="4.5" cy="15" r="1.7"/>
          <path d="m12.2 8.2 2-1.8M7.8 11.8l-2 1.8"/>
        </svg>`
    }
  ];

  let notchIdx = 0;
  const notchDropPill = document.getElementById('notch-drop-pill');
  const notchAppIcon = document.getElementById('notch-app-icon');
  const notchPillIcon = document.getElementById('notch-pill-icon');
  const notchPillAgent = document.getElementById('notch-pill-agent');
  const notchPillTask = document.getElementById('notch-pill-task');
  const notchQueueCount = document.getElementById('notch-queue-count');
  const notchAuroraDots = document.getElementById('notch-aurora-dots');
  const notchApproveBtn = document.getElementById('notch-approve-btn');

  function renderNotchState() {
    if (!notchApproveBtn) return;
    if (notchIdx < notchQueue.length) {
      const item = notchQueue[notchIdx];
      if (notchPillAgent) notchPillAgent.textContent = item.agent;
      if (notchPillTask) notchPillTask.textContent = item.task;
      if (notchQueueCount) {
        notchQueueCount.hidden = false;
        notchQueueCount.textContent = item.count;
      }
      if (notchAuroraDots) notchAuroraDots.hidden = true;
      if (notchAppIcon) notchAppIcon.innerHTML = item.iconSvg;
      if (notchPillIcon) notchPillIcon.innerHTML = item.iconSvg;
      notchApproveBtn.textContent = 'Approve';
    } else {
      if (notchPillAgent) notchPillAgent.textContent = 'All clear';
      if (notchPillTask) notchPillTask.textContent = '34 actions handled autonomously today';
      if (notchQueueCount) notchQueueCount.hidden = true;
      if (notchAuroraDots) notchAuroraDots.hidden = false;
      const eyesSvg = `
        <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
          <circle cx="10" cy="10" r="8" fill="#1F2430"/>
          <circle cx="7.5" cy="10" r="1.3" fill="#2DFFAB"/>
          <circle cx="12.5" cy="10" r="1.3" fill="#2DFFAB"/>
        </svg>`;
      if (notchAppIcon) notchAppIcon.innerHTML = eyesSvg;
      if (notchPillIcon) notchPillIcon.innerHTML = eyesSvg;
      notchApproveBtn.textContent = 'Replay ↻';
    }
  }

  if (notchApproveBtn) {
    notchApproveBtn.addEventListener('click', () => {
      if (notchDropPill) notchDropPill.classList.add('is-cycling');
      window.setTimeout(() => {
        if (notchIdx < notchQueue.length) {
          const approvedItem = notchQueue[notchIdx];
          showToast(`Approved · ${approvedItem.agent}: ${approvedItem.task}`);
          notchIdx += 1;
        } else {
          notchIdx = 0;
        }
        renderNotchState();
        if (notchDropPill) notchDropPill.classList.remove('is-cycling');
      }, 160);
    });
  }

  /* ---------- 2. Overhead Stage Lamp Mode Switch (Tungsten vs Voice Iridescent) ---------- */
  const lampBtns = Array.from(document.querySelectorAll('.lamp-switch__btn[data-lamp-mode]'));
  lampBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-lamp-mode') || 'tungsten';
      document.documentElement.setAttribute('data-light', mode);
      lampBtns.forEach((other) => {
        const active = other === btn;
        other.classList.toggle('is-active', active);
        other.setAttribute('aria-pressed', String(active));
      });
    });
  });

  /* ---------- 3. Desktop Mega-Menus & Mobile Drawer ---------- */
  const megaTriggers = Array.from(document.querySelectorAll('.ag-nav-trigger[data-mega]'));
  const megaPanels = {
    integrations: document.getElementById('mega-integrations'),
    resources: document.getElementById('mega-resources')
  };

  function closeAllMegaMenus() {
    megaTriggers.forEach((btn) => btn.setAttribute('aria-expanded', 'false'));
    Object.values(megaPanels).forEach((panel) => {
      if (panel) panel.hidden = true;
    });
  }

  megaTriggers.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const key = btn.getAttribute('data-mega');
      const targetPanel = megaPanels[key];
      const wasOpen = btn.getAttribute('aria-expanded') === 'true';
      closeAllMegaMenus();
      if (!wasOpen && targetPanel) {
        btn.setAttribute('aria-expanded', 'true');
        targetPanel.hidden = false;
      }
    });
  });

  document.querySelectorAll('.ag-mega a').forEach((link) => {
    link.addEventListener('click', closeAllMegaMenus);
  });

  const mobileToggle = document.getElementById('ag-mobile-toggle');
  const mobileDrawer = document.getElementById('ag-mobile-drawer');

  function setMobileDrawer(open) {
    if (!mobileToggle || !mobileDrawer) return;
    mobileToggle.setAttribute('aria-expanded', String(open));
    mobileDrawer.hidden = !open;
  }

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = mobileToggle.getAttribute('aria-expanded') === 'true';
      setMobileDrawer(!isOpen);
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMobileDrawer(false));
    });
  }

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.ag-mega') && !e.target.closest('.ag-nav-trigger')) {
      closeAllMegaMenus();
    }
    if (!e.target.closest('.ag-mobile-drawer') && !e.target.closest('.ag-mobile-toggle')) {
      setMobileDrawer(false);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllMegaMenus();
      setMobileDrawer(false);
    }
  });

  /* ---------- 4. Rolling Platform Capsule ---------- */
  const platformPill = document.getElementById('platform-pill');
  if (platformPill) {
    platformPill.addEventListener('click', () => {
      platformPill.classList.toggle('is-toggled');
      showToast('Added to early-access waitlist for Windows, Linux, iOS & Android');
    });
  }

  /* ---------- 5. Embedded Brightfield CRM Window: Search, Row Focus, Live Approval & Revenue Bars ---------- */
  const omnibarInput = document.getElementById('mac-omnibar-input');
  if (omnibarInput) {
    const rows = Array.from(document.querySelectorAll('.crm-li[data-search-text]'));
    omnibarInput.addEventListener('input', () => {
      const q = omnibarInput.value.trim().toLowerCase();
      rows.forEach((row) => {
        if (!q) {
          row.classList.remove('is-search-hidden');
          return;
        }
        const hay = (row.getAttribute('data-search-text') || '').toLowerCase();
        row.classList.toggle('is-search-hidden', !hay.includes(q));
      });
    });
  }

  let macNeeds = 6;
  let macHandled = 31;
  const macNeedsEl = document.getElementById('mac-needs-count');
  const colNeedsEl = document.getElementById('col-needs-num');
  const macHandledEl = document.getElementById('mac-handled-count');
  const colHandledEl = document.getElementById('col-handled-num');
  const macHandledList = document.getElementById('mac-handled-list');
  const ganttLarkspurBlk = document.getElementById('gantt-larkspur-blk');

  const needsRows = Array.from(document.querySelectorAll('.crm-li[data-needs-row]'));

  function focusNeedsRow(targetRow) {
    needsRows.forEach((row) => {
      if (row.dataset.resolved === 'true') {
        row.classList.remove('is-lead');
        return;
      }
      row.classList.toggle('is-lead', row === targetRow);
    });
  }

  needsRows.forEach((row) => {
    row.addEventListener('click', (e) => {
      if (e.target.closest('button') || row.dataset.resolved === 'true') return;
      focusNeedsRow(row);
    });
  });

  document.querySelectorAll('.js-mac-approve').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const row = btn.closest('.crm-li');
      if (!row || row.dataset.resolved === 'true') return;
      row.dataset.resolved = 'true';
      const title = row.getAttribute('data-task-title') || btn.getAttribute('data-task-title') || 'Approved task';
      const agent = row.getAttribute('data-task-agent') || 'Linus';

      macNeeds = Math.max(0, macNeeds - 1);
      macHandled += 1;
      if (macNeedsEl) macNeedsEl.textContent = String(macNeeds);
      if (colNeedsEl) colNeedsEl.textContent = String(macNeeds);
      if (macHandledEl) macHandledEl.textContent = String(macHandled);
      if (colHandledEl) colHandledEl.textContent = String(macHandled);

      if (title.toLowerCase().includes('larkspur') && ganttLarkspurBlk) {
        ganttLarkspurBlk.classList.remove('tm-blk--wait');
        ganttLarkspurBlk.classList.add('tm-blk--done-blue');
        const meta = ganttLarkspurBlk.querySelector('.tm-bm');
        if (meta) meta.textContent = 'Sent · just now';
      }

      row.remove();

      if (macHandledList) {
        const doneRow = document.createElement('div');
        doneRow.className = 'crm-li';
        doneRow.innerHTML = `
          <span class="nv-av" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 48 48" fill="none">
              <path d="M11 5h18l10 10v26a3 3 0 0 1-3 3H11a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3Z" fill="#3E90E0"/>
              <path d="M16.5 23q2.6-4 5.2 0M26.3 23q2.6-4 5.2 0" stroke="#141416" stroke-width="2.3" stroke-linecap="round"/>
            </svg>
          </span>
          <div class="crm-li__tx">
            <span class="crm-li__title">${title}</span>
            <small class="tabular-nums">${agent} · just now</small>
          </div>
          <span class="crm-ok-check" aria-hidden="true">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
          </span>`;
        macHandledList.prepend(doneRow);
      }

      const remaining = Array.from(document.querySelectorAll('.crm-li[data-needs-row]'));
      if (remaining[0]) focusNeedsRow(remaining[0]);

      showToast(`Dispatched · ${title}`);
    });
  });

  /* 12-Bar Stepped Revenue Chart Hover / Click Readout */
  const revNumEl = document.getElementById('crm-rev-num');
  const revMonthEl = document.getElementById('crm-rev-month');
  const revDeltaEl = document.getElementById('crm-rev-delta');
  const revCols = Array.from(document.querySelectorAll('.crm-col[data-rev-v]'));

  revCols.forEach((col) => {
    const activateCol = () => {
      revCols.forEach((c) => c.classList.remove('is-peak'));
      col.classList.add('is-peak');
      if (revNumEl) revNumEl.textContent = col.getAttribute('data-rev-v') || '$84.2k';
      if (revMonthEl) revMonthEl.textContent = col.getAttribute('data-rev-m') || 'October revenue';
      if (revDeltaEl) revDeltaEl.textContent = col.getAttribute('data-rev-d') || '+9%';
    };
    col.addEventListener('click', activateCol);
    col.addEventListener('mouseenter', activateCol);
  });

  /* ---------- 6. Foreground "Needs you" Frosted Approval Tray ---------- */
  let trayPending = 3;
  let trayAutoDone = 188;
  const trayCountEl = document.getElementById('tray-pending-count');
  const trayAutoDoneEl = document.getElementById('tray-auto-done');
  const trayHintEl = document.getElementById('tray-hint-text');
  const trayResetBtn = document.getElementById('tray-reset-btn');
  const trayBtns = Array.from(document.querySelectorAll('[data-tray-approve]'));

  function updateTraySummary() {
    if (trayCountEl) trayCountEl.textContent = String(trayPending);
    if (trayAutoDoneEl) trayAutoDoneEl.textContent = `${trayAutoDone} done on their own`;
    if (trayHintEl) {
      trayHintEl.textContent = trayPending === 0 ? 'All caught up ✓' : 'One press each';
    }
    if (trayResetBtn) {
      trayResetBtn.hidden = trayPending > 0;
    }
  }

  trayBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.classList.contains('is-done')) return;
      const row = btn.closest('.approval-row');
      btn.classList.add('is-done');
      btn.classList.remove('is-primary');
      btn.textContent = '✓ Approved';
      if (row) row.classList.add('is-resolved');

      trayPending = Math.max(0, trayPending - 1);
      trayAutoDone += 1;
      updateTraySummary();

      const nextPendingBtn = trayBtns.find((b) => !b.classList.contains('is-done'));
      if (nextPendingBtn) nextPendingBtn.classList.add('is-primary');
    });
  });

  if (trayResetBtn) {
    trayResetBtn.addEventListener('click', () => {
      trayPending = 3;
      trayBtns.forEach((btn, idx) => {
        btn.classList.remove('is-done');
        btn.classList.toggle('is-primary', idx === 0);
        btn.textContent = 'Approve';
        const row = btn.closest('.approval-row');
        if (row) row.classList.remove('is-resolved');
      });
      updateTraySummary();
    });
  }

  /* ---------- 7. 3D Company Memory Source & MCP Citation Switcher ---------- */
  const memCardSrc = document.getElementById('mem-card-src');
  const memCardFact = document.getElementById('mem-card-fact');
  const memCardDetail = document.getElementById('mem-card-detail');
  const memButtons = Array.from(document.querySelectorAll('[data-mem-source]'));

  memButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      memButtons.forEach((other) => other.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      if (memCardSrc) memCardSrc.textContent = btn.getAttribute('data-mem-title') || 'Stripe';
      if (memCardFact) memCardFact.textContent = btn.getAttribute('data-mem-fact') || '';
      if (memCardDetail) memCardDetail.textContent = btn.getAttribute('data-mem-detail') || '';
    });
  });

  /* ---------- 8. Bento Card 1: Dot-Matrix Renewal Selection ---------- */
  const dotCols = Array.from(document.querySelectorAll('.dot-col[data-week]'));
  const renewalSubReadout = document.getElementById('renewal-sub-readout');

  dotCols.forEach((col) => {
    const selectWeek = () => {
      dotCols.forEach((c) => c.classList.remove('is-selected'));
      col.classList.add('is-selected');
      if (renewalSubReadout) {
        renewalSubReadout.textContent = col.getAttribute('data-week') || 'HubSpot · before January 15';
      }
    };
    col.addEventListener('click', selectWeek);
    col.addEventListener('mouseenter', selectWeek);
  });

  /* ---------- 9. Bento Card 2: BYOK Subscription Plan Selector ---------- */
  const byokOpts = Array.from(document.querySelectorAll('.byok-opt[data-model-chip]'));
  const byokActiveModel = document.getElementById('byok-active-model');
  const byokSendBtn = document.getElementById('byok-send-btn');

  byokOpts.forEach((opt) => {
    opt.addEventListener('click', () => {
      byokOpts.forEach((other) => {
        const active = other === opt;
        other.classList.toggle('is-active', active);
        other.setAttribute('aria-selected', String(active));
      });
      if (byokActiveModel) {
        byokActiveModel.textContent = opt.getAttribute('data-model-chip') || 'Opus 5.5';
      }
    });
  });

  if (byokSendBtn) {
    byokSendBtn.addEventListener('click', () => {
      const model = byokActiveModel ? byokActiveModel.textContent : 'Opus 5.5';
      showToast(`Running locally via your ${model} subscription (0 Agently credits used)`);
    });
  }

  /* ---------- 10. Pricing Annual / Monthly Cycle Switch ---------- */
  const cycleBtns = Array.from(document.querySelectorAll('.cycle-btn[data-cycle]'));
  const teamPriceNum = document.getElementById('team-price-num');
  const teamPriceNote = document.getElementById('team-price-note');

  cycleBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cycle = btn.getAttribute('data-cycle') || 'annual';
      cycleBtns.forEach((other) => {
        const active = other === btn;
        other.classList.toggle('is-active', active);
        other.setAttribute('aria-pressed', String(active));
      });
      if (teamPriceNum) {
        teamPriceNum.textContent = cycle === 'monthly'
          ? teamPriceNum.getAttribute('data-monthly')
          : teamPriceNum.getAttribute('data-annual');
      }
      if (teamPriceNote) {
        teamPriceNote.textContent = cycle === 'monthly'
          ? 'per teammate / month · billed monthly'
          : 'per teammate / month · billed annually';
      }
    });
  });

  /* ---------- 11. Footer Concentric Newsletter Pill ---------- */
  const newsletterForm = document.getElementById('newsletter-form');
  const newsletterEmail = document.getElementById('newsletter-email');
  const newsletterSubmit = document.getElementById('newsletter-submit');

  if (newsletterForm && newsletterEmail && newsletterSubmit) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = newsletterEmail.value.trim();
      if (!val || !val.includes('@')) {
        showToast('Enter a valid work email address (e.g. maya@brightfield.co)');
        newsletterEmail.focus();
        return;
      }
      newsletterSubmit.textContent = '✓ Subscribed';
      newsletterSubmit.classList.add('is-subscribed');
      newsletterEmail.value = '';
      showToast(`Subscribed ${val} to The Brief`);
    });
  }
})();

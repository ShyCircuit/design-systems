/* ==========================================================================
   AGENTLY OPTICAL PRECISION — PAGE 03 INTERACTIVE WORKSPACE & 4-LOOK ENGINE
   Zero UI libraries · Native <dialog> & <details> · Vanilla DOM state
   ========================================================================== */
(function () {
  'use strict';

  const htmlRoot = document.documentElement;
  const appRoot = document.getElementById('ag-app-root');
  const macShell = document.getElementById('mac-window-shell');

  /* ------------------------------------------------------------------------
     1. FLOATING BOTTOM-CENTER UNDO TOAST PILL ("✓ Look: Light [Undo]")
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('ag-undo-toast');
  const toastMsg = document.getElementById('ag-toast-msg');
  const toastUndoBtn = document.getElementById('ag-toast-undo');
  let toastTimer = null;
  let currentUndoHandler = null;

  function showAgentlyToast(message, undoCallback) {
    if (!toastEl || !toastMsg) return;
    if (toastTimer) window.clearTimeout(toastTimer);

    toastMsg.textContent = message;
    currentUndoHandler = typeof undoCallback === 'function' ? undoCallback : null;
    if (toastUndoBtn) {
      toastUndoBtn.hidden = !currentUndoHandler;
    }
    toastEl.hidden = false;

    toastTimer = window.setTimeout(() => {
      toastEl.hidden = true;
      currentUndoHandler = null;
    }, 4200);
  }

  if (toastUndoBtn) {
    toastUndoBtn.addEventListener('click', () => {
      if (currentUndoHandler) {
        const fn = currentUndoHandler;
        currentUndoHandler = null;
        toastEl.hidden = true;
        fn();
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. 4-LOOK APPEARANCE ENGINE (GRAPHITE / HARBOR / UMBER / LIGHT)
     ------------------------------------------------------------------------ */
  const lookLabels = {
    graphite: 'Graphite',
    harbor: 'Harbor',
    umber: 'Umber',
    light: 'Light'
  };

  let currentLook = htmlRoot.getAttribute('data-look') || 'graphite';

  function applyLook(nextLook, opts = {}) {
    if (!lookLabels[nextLook]) return;
    const prevLook = currentLook;
    currentLook = nextLook;
    htmlRoot.setAttribute('data-look', nextLook);

    document.querySelectorAll('[data-look-set]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-look-set') === nextLook);
    });

    if (!opts.silent && prevLook !== nextLook) {
      showAgentlyToast(`Look: ${lookLabels[nextLook]}`, () => {
        applyLook(prevLook, { silent: true });
        showAgentlyToast(`Reverted to ${lookLabels[prevLook]}`);
      });
    }
  }

  document.querySelectorAll('[data-look-set]').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLook(btn.getAttribute('data-look-set'));
    });
  });

  /* ------------------------------------------------------------------------
     3. 4-VIEW SWITCHER (CANVAS / ROOMS / APPEARANCE / 3-COL DOCS)
     ------------------------------------------------------------------------ */
  const viewTabs = Array.from(document.querySelectorAll('[data-view-target]'));
  const viewPanels = Array.from(document.querySelectorAll('[data-view-panel]'));
  const railButtons = Array.from(document.querySelectorAll('[data-rail-view]'));

  function switchView(viewId) {
    if (!viewId) return;

    viewTabs.forEach((tab) => {
      const active = tab.getAttribute('data-view-target') === viewId;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    railButtons.forEach((btn) => {
      if (btn.classList.contains('sandstone-avatar')) return;
      btn.classList.toggle('is-active', btn.getAttribute('data-rail-view') === viewId);
    });

    const isDocs = viewId === 'docs';
    if (macShell) macShell.hidden = isDocs;

    viewPanels.forEach((panel) => {
      const active = panel.getAttribute('data-view-panel') === viewId;
      panel.classList.toggle('is-active', active);
      panel.hidden = !active;
    });

    const auditDrawer = document.getElementById('audit-drawer');
    if (auditDrawer) auditDrawer.hidden = true;
  }

  viewTabs.forEach((tab) => {
    tab.addEventListener('click', () => switchView(tab.getAttribute('data-view-target')));
  });

  railButtons.forEach((btn) => {
    btn.addEventListener('click', () => switchView(btn.getAttribute('data-rail-view')));
  });

  document.querySelectorAll('[data-view-jump]').forEach((btn) => {
    btn.addEventListener('click', () => switchView(btn.getAttribute('data-view-jump')));
  });

  const railIntegrationsBtn = document.getElementById('rail-integrations-btn');
  if (railIntegrationsBtn) {
    railIntegrationsBtn.addEventListener('click', () => {
      showAgentlyToast('83 tools connected (Gmail, Slack, HubSpot, Stripe, Drive)');
    });
  }

  const wsSwitcherBtn = document.getElementById('ws-switcher-btn');
  if (wsSwitcherBtn) {
    wsSwitcherBtn.addEventListener('click', () => {
      showAgentlyToast('Workspace: Brightfield · 14 teammates · 6 active agents');
    });
  }

  /* Layout Overview vs Compact toggle in Canvas */
  const layoutDensityBtn = document.getElementById('layout-density-btn');
  const layoutDensityLabel = document.getElementById('layout-density-label');
  const triageGrid = document.getElementById('triage-grid');
  if (layoutDensityBtn && triageGrid) {
    layoutDensityBtn.addEventListener('click', () => {
      const compact = triageGrid.classList.toggle('is-compact');
      if (layoutDensityLabel) layoutDensityLabel.textContent = compact ? 'Compact' : 'Overview';
    });
  }

  /* ------------------------------------------------------------------------
     4. VIEW 1 · CANVAS TRIAGE BOARD (NEEDS YOU -> APPROVE -> HANDLED + AUDIT)
     ------------------------------------------------------------------------ */
  let needsYouItems = [
    {
      id: 'dec-larkspur',
      title: 'Send Rosa Bell the Larkspur quote',
      sub: 'Deal desk · Larkspur Clinics · $15,120 a year',
      age: '2h',
      agent: 'Prospector',
      orbClass: 'agent-orb--prospector',
      diff: 'To: rosa@larkspurclinics.ca — Attached 12-seat annual clinical agreement ($1,260/mo) with co-termed multi-site discount.',
      expanded: true
    },
    {
      id: 'dec-launch',
      title: 'Post the launch note at 4 pm?',
      sub: 'Writer · Slack #announcements',
      age: '45m',
      agent: 'Writer',
      orbClass: 'agent-orb--writer',
      diff: 'Channel #announcements — "Agently 1.14 is live: Hardware-notch approvals, Harbor & Light looks, and zero-markup BYOK plans."',
      expanded: false
    },
    {
      id: 'dec-refund',
      title: 'Refund $420 duplicate charge for Northwind',
      sub: 'Ledger · Stripe · Invoice #1042',
      age: '1h',
      agent: 'Ledger',
      orbClass: 'agent-orb--ledger',
      diff: 'Stripe Charge ch_3Q9Northwind — Issue $420.00 partial credit for duplicate seat billing and notify ap@northwind.co.',
      expanded: false
    },
    {
      id: 'dec-deck',
      title: 'Share Q4 retention deck with Dana Park',
      sub: 'Linus · Notion + Google Calendar',
      age: '3h',
      agent: 'Linus',
      orbClass: 'agent-orb--linus',
      diff: 'Grant viewer access on "Q4 Clinical Retention" to dana@harbourphysio.ca ahead of 3:00 PM board call.',
      expanded: false
    }
  ];

  let handledItems = [
    {
      id: 'h-1',
      title: 'Chased 3 overdue invoices',
      agent: 'Ledger',
      orbClass: 'agent-orb--ledger',
      time: '9:10 am',
      trace: 'Queried Xero AR aging (>14d), drafted polite reminders in Gmail for Globex, Mimico Physio, and Junction Vet; Northwind settled $2,400.'
    },
    {
      id: 'h-2',
      title: 'Kingsway Dental added (2 clinics in Etobicoke)',
      agent: 'Prospector',
      orbClass: 'agent-orb--prospector',
      time: '9:02 am',
      trace: 'Verified CPSO clinic registry, created HubSpot company record + 3 stakeholder contacts, assigned territory to Theo Park.'
    },
    {
      id: 'h-3',
      title: 'Answered 6 billing questions in #help',
      agent: 'Writer',
      orbClass: 'agent-orb--writer',
      time: '8:48 am',
      trace: 'Cited Stripe invoice receipts and MSA renewal terms across 6 Slack threads with 100% policy confidence.'
    },
    {
      id: 'h-4',
      title: 'Filed signed NDA from Harbour Physio',
      agent: 'Linus',
      orbClass: 'agent-orb--linus',
      time: '8:30 am',
      trace: 'Extracted countersigned PDF from Gmail, archived to Google Drive /Legal/2026, and linked to HubSpot Deal #4819.'
    }
  ];

  let baseHandledCount = 31;

  const needsListEl = document.getElementById('needs-you-list');
  const handledListEl = document.getElementById('handled-list');
  const statNeedsCount = document.getElementById('stat-needs-count');
  const colNeedsNum = document.getElementById('col-needs-num');
  const statHandledCount = document.getElementById('stat-handled-count');
  const colHandledNum = document.getElementById('col-handled-num');
  const notchBadge = document.getElementById('notch-pending-badge');
  const notchDropPill = document.getElementById('notch-drop-pill');
  const notchDropSummary = document.getElementById('notch-drop-summary');
  let notchPillEnabled = true;

  function syncCountsAndNotch() {
    const nCount = needsYouItems.length;
    if (statNeedsCount) statNeedsCount.textContent = String(nCount);
    if (colNeedsNum) colNeedsNum.textContent = String(nCount);
    if (statHandledCount) statHandledCount.textContent = String(baseHandledCount);
    if (colHandledNum) colHandledNum.textContent = String(baseHandledCount);
    if (notchBadge) notchBadge.textContent = String(nCount);

    if (notchDropPill) {
      if (!notchPillEnabled || nCount === 0) {
        notchDropPill.hidden = true;
      } else {
        notchDropPill.hidden = false;
        if (notchDropSummary) notchDropSummary.textContent = needsYouItems[0].title;
      }
    }
  }

  function renderTriage() {
    syncCountsAndNotch();

    if (needsListEl) {
      if (needsYouItems.length === 0) {
        needsListEl.innerHTML =
          '<div class="work-card" style="text-align:center;color:var(--f-tx3);padding:1.4rem;">All caught up. Linus will drop new decisions here when needed.</div>';
      } else {
        needsListEl.innerHTML = needsYouItems
          .map(
            (item, idx) => `
            <article class="decision-card ${idx === 0 ? 'is-lit' : ''}" data-decision-id="${item.id}">
              <div class="decision-card__top" data-toggle-decision="${item.id}">
                <span class="agent-orb ${item.orbClass}" aria-hidden="true"><i></i><i></i></span>
                <div class="decision-card__body">
                  <h3 class="decision-card__title">${item.title}</h3>
                  <p class="decision-card__sub">${item.sub}</p>
                </div>
                <span class="decision-card__age tabular-nums">${item.age}</span>
              </div>
              ${
                item.expanded
                  ? `
                <div class="decision-card__diff">
                  <div>${item.diff}</div>
                  ${
                    item.editing
                      ? `<input type="text" class="decision-card__edit-input" data-edit-field="${item.id}" value="${item.title.replace(
                          /"/g,
                          '&quot;'
                        )}" aria-label="Edit decision summary">`
                      : ''
                  }
                </div>
              `
                  : ''
              }
              <div class="decision-card__actions">
                <button type="button" class="app-btn" data-edit-decision="${item.id}">${
              item.editing ? 'Save' : 'Edit'
            }</button>
                <button type="button" class="app-btn app-btn--primary" data-approve-decision="${item.id}">Approve</button>
              </div>
            </article>
          `
          )
          .join('');
      }
    }

    if (handledListEl) {
      handledListEl.innerHTML = handledItems
        .map(
          (h) => `
          <button type="button" class="handled-row" data-handled-id="${h.id}">
            <span class="agent-orb ${h.orbClass}" aria-hidden="true"><i></i><i></i></span>
            <span class="handled-row__info">
              <p class="handled-row__title">${h.title}</p>
              <p class="handled-row__meta tabular-nums">${h.agent} · ${h.time}</p>
            </span>
            <span class="handled-row__check" aria-hidden="true">✓</span>
          </button>
        `
        )
        .join('');
    }
  }

  function approveDecisionById(id) {
    const idx = needsYouItems.findIndex((x) => x.id === id);
    if (idx === -1) return;
    const [approved] = needsYouItems.splice(idx, 1);
    if (needsYouItems[0]) needsYouItems[0].expanded = true;

    const newHandled = {
      id: 'h-' + Date.now(),
      title: approved.title,
      agent: approved.agent,
      orbClass: approved.orbClass,
      time: 'Just now',
      trace: `Approved by Maya Lin with one press. Dispatched payload: ${approved.diff}`
    };
    handledItems.unshift(newHandled);
    baseHandledCount += 1;
    renderTriage();

    showAgentlyToast(`Approved: ${approved.title}`, () => {
      needsYouItems.splice(idx, 0, approved);
      handledItems = handledItems.filter((h) => h.id !== newHandled.id);
      baseHandledCount -= 1;
      renderTriage();
    });
  }

  if (needsListEl) {
    needsListEl.addEventListener('click', (e) => {
      const approveBtn = e.target.closest('[data-approve-decision]');
      if (approveBtn) {
        approveDecisionById(approveBtn.getAttribute('data-approve-decision'));
        return;
      }

      const editBtn = e.target.closest('[data-edit-decision]');
      if (editBtn) {
        const id = editBtn.getAttribute('data-edit-decision');
        const item = needsYouItems.find((x) => x.id === id);
        if (!item) return;
        if (item.editing) {
          const input = needsListEl.querySelector(`[data-edit-field="${id}"]`);
          if (input && input.value.trim()) item.title = input.value.trim();
          item.editing = false;
          showAgentlyToast('Updated draft parameters');
        } else {
          item.expanded = true;
          item.editing = true;
        }
        renderTriage();
        return;
      }

      const toggleArea = e.target.closest('[data-toggle-decision]');
      if (toggleArea) {
        const id = toggleArea.getAttribute('data-toggle-decision');
        const item = needsYouItems.find((x) => x.id === id);
        if (item) {
          item.expanded = !item.expanded;
          renderTriage();
        }
      }
    });
  }

  const notchQuickApprove = document.getElementById('notch-quick-approve');
  if (notchQuickApprove) {
    notchQuickApprove.addEventListener('click', () => {
      if (needsYouItems[0]) approveDecisionById(needsYouItems[0].id);
    });
  }

  /* Audit Slide-Over Drawer for Handled Items */
  const auditDrawer = document.getElementById('audit-drawer');
  const auditTitle = document.getElementById('audit-title');
  const auditAgentBadge = document.getElementById('audit-agent-badge');
  const auditBody = document.getElementById('audit-body');
  const closeAuditBtn = document.getElementById('close-audit-btn');

  function openAuditDrawer(item) {
    if (!auditDrawer || !item) return;
    if (auditTitle) auditTitle.textContent = item.title;
    if (auditAgentBadge) auditAgentBadge.textContent = `${item.agent} · ${item.time}`;
    if (auditBody) {
      auditBody.innerHTML = `
        <p style="margin:0;">${item.trace}</p>
        <div class="code-well" style="margin:0;">
          <div class="code-well__bar"><span>MCP Tool Execution Receipt</span><span>200 OK</span></div>
          <pre style="font-size:12px;padding:12px;"><code>{
  "agent": "${item.agent.toLowerCase()}",
  "workspace": "brightfield",
  "action": "${item.title.replace(/"/g, '\\"')}",
  "timestamp": "${item.time}",
  "pii_training": false
}</code></pre>
        </div>
      `;
    }
    auditDrawer.hidden = false;
  }

  if (handledListEl) {
    handledListEl.addEventListener('click', (e) => {
      const row = e.target.closest('[data-handled-id]');
      if (!row) return;
      const item = handledItems.find((h) => h.id === row.getAttribute('data-handled-id'));
      openAuditDrawer(item);
    });
  }

  if (closeAuditBtn && auditDrawer) {
    closeAuditBtn.addEventListener('click', () => {
      auditDrawer.hidden = true;
    });
  }

  const inspectLatestAudit = document.getElementById('inspect-latest-audit');
  const railAuditBtn = document.getElementById('rail-audit-btn');
  if (inspectLatestAudit) {
    inspectLatestAudit.addEventListener('click', () => openAuditDrawer(handledItems[0]));
  }
  if (railAuditBtn) {
    railAuditBtn.addEventListener('click', () => {
      switchView('canvas');
      openAuditDrawer(handledItems[0]);
    });
  }

  renderTriage();

  /* ------------------------------------------------------------------------
     5. VIEW 2 · ROOMS GENERATIVE UI DOT MATRIX & BYOK QUOTA PICKER
     ------------------------------------------------------------------------ */
  const dmReadout = document.getElementById('dm-readout');
  document.querySelectorAll('[data-dm-week]').forEach((col) => {
    const activate = () => {
      document.querySelectorAll('[data-dm-week]').forEach((c) => c.classList.toggle('is-focus', c === col));
      if (dmReadout) dmReadout.textContent = 'Selected cohort: ' + col.getAttribute('data-dm-week');
    };
    col.addEventListener('click', activate);
    col.addEventListener('pointerenter', activate);
  });

  document.querySelectorAll('[data-room-select]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-room-select]').forEach((b) => b.classList.toggle('is-active', b === btn));
      const roomTitle = document.getElementById('active-room-title');
      if (roomTitle) roomTitle.textContent = btn.getAttribute('data-room-select');
    });
  });

  const byokBtn = document.getElementById('byok-picker-btn');
  const byokMenu = document.getElementById('byok-menu');
  const activeModelChip = document.getElementById('active-model-chip');
  const titlebarModelLabel = document.getElementById('titlebar-model-label');

  if (byokBtn && byokMenu) {
    byokBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = byokMenu.hidden;
      byokMenu.hidden = !willOpen;
      byokBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    });

    byokMenu.addEventListener('click', (e) => {
      e.stopPropagation();
      const opt = e.target.closest('[data-model-pick]');
      if (!opt) return;
      const model = opt.getAttribute('data-model-pick');
      const pct = opt.getAttribute('data-model-pct');
      document.querySelectorAll('[data-model-pick]').forEach((o) => o.classList.toggle('is-selected', o === opt));
      if (activeModelChip) activeModelChip.textContent = model;
      if (titlebarModelLabel) titlebarModelLabel.textContent = `${model} · ${pct}`;
      byokMenu.hidden = true;
      byokBtn.setAttribute('aria-expanded', 'false');
      showAgentlyToast(`BYOK subscription set to ${model} (${pct} 5h quota remaining)`);
    });
  }

  document.addEventListener('click', () => {
    if (byokMenu && !byokMenu.hidden) {
      byokMenu.hidden = true;
      if (byokBtn) byokBtn.setAttribute('aria-expanded', 'false');
    }
  });

  const composerForm = document.getElementById('room-composer-form');
  const composerInput = document.getElementById('room-composer-input');
  const threadFeed = document.getElementById('rooms-thread-feed');

  if (composerForm && composerInput && threadFeed) {
    composerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = composerInput.value.trim();
      if (!text) return;

      const userMsg = document.createElement('article');
      userMsg.className = 'msg-row';
      userMsg.innerHTML = `
        <span class="sandstone-avatar" style="margin:0;">M</span>
        <div class="msg-content">
          <div class="msg-meta"><strong>Maya Lin</strong> <time class="tabular-nums">Just now</time></div>
          <div class="msg-bubble"></div>
        </div>
      `;
      userMsg.querySelector('.msg-bubble').textContent = text;
      threadFeed.appendChild(userMsg);
      composerInput.value = '';

      const modelUsed = activeModelChip ? activeModelChip.textContent : 'Opus 5.5';
      const reply = document.createElement('article');
      reply.className = 'msg-row';
      reply.innerHTML = `
        <span class="agent-orb agent-orb--linus" aria-hidden="true"><i></i><i></i></span>
        <div class="msg-content">
          <div class="msg-meta"><strong>Linus</strong> <span class="role-badge">via ${modelUsed}</span> <time class="tabular-nums">Just now</time></div>
          <div class="msg-bubble">Pulled live context from Brightfield’s Brain (HubSpot + Stripe). Queued a one-press follow-up on your Canvas triage board.</div>
        </div>
      `;
      threadFeed.appendChild(reply);
      threadFeed.scrollTop = threadFeed.scrollHeight;
    });
  }

  /* ------------------------------------------------------------------------
     6. VIEW 3 · APPEARANCE STUDIO CONTROLS (ACCENT, DOCK, TONE, SCALE, NOTCH)
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-accent-pick]').forEach((dot) => {
    dot.addEventListener('click', () => {
      const acc = dot.getAttribute('data-accent-pick');
      document.querySelectorAll('[data-accent-pick]').forEach((d) => d.classList.toggle('is-active', d === dot));
      if (appRoot) appRoot.setAttribute('data-accent', acc);
      showAgentlyToast(`Accent: ${acc.charAt(0).toUpperCase() + acc.slice(1)}`);
    });
  });

  const dockPalettes = {
    dark: { bg: '#191919', fg: '#F5F5F4', name: 'Obsidian' },
    chalk: { bg: '#F4F4F1', fg: '#121212', name: 'Chalk' },
    sky: { bg: '#88B6F6', fg: '#0F1218', name: 'Sky' },
    sand: { bg: '#C29975', fg: '#1A1410', name: 'Sandstone' },
    sage: { bg: '#7FB695', fg: '#0F1A14', name: 'Sage' }
  };
  const appDockBadge = document.getElementById('app-dock-badge');

  document.querySelectorAll('[data-dock-pick]').forEach((sq) => {
    sq.addEventListener('click', () => {
      const key = sq.getAttribute('data-dock-pick');
      const pal = dockPalettes[key];
      document.querySelectorAll('[data-dock-pick]').forEach((s) => s.classList.toggle('is-active', s === sq));
      if (appDockBadge && pal) {
        appDockBadge.style.background = pal.bg;
        appDockBadge.style.color = pal.fg;
        showAgentlyToast(`Dock icon: ${pal.name}`);
      }
    });
  });

  document.querySelectorAll('[data-agent-colour]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-agent-colour');
      document.querySelectorAll('[data-agent-colour]').forEach((b) => b.classList.toggle('is-active', b === btn));
      if (appRoot) appRoot.setAttribute('data-agent-tone', mode);
      showAgentlyToast(mode === 'tinted' ? 'Agent colours tinted to Look' : 'Agent colours: Their own');
    });
  });

  document.querySelectorAll('[data-text-size]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const sz = btn.getAttribute('data-text-size');
      document.querySelectorAll('[data-text-size]').forEach((b) => b.classList.toggle('is-active', b === btn));
      if (appRoot) appRoot.setAttribute('data-text-scale', sz);
      showAgentlyToast(`Text size: ${sz.charAt(0).toUpperCase() + sz.slice(1)}`);
    });
  });

  const notchSwitch = document.getElementById('notch-pill-switch');
  if (notchSwitch) {
    notchSwitch.addEventListener('click', () => {
      notchPillEnabled = !notchPillEnabled;
      notchSwitch.classList.toggle('is-on', notchPillEnabled);
      notchSwitch.setAttribute('aria-checked', notchPillEnabled ? 'true' : 'false');
      syncCountsAndNotch();
      showAgentlyToast(notchPillEnabled ? 'Hardware Notch drop-pill enabled' : 'Hardware Notch drop-pill hidden');
    });
  }

  /* Settings sidebar search filter & active link */
  const settingsFilterInput = document.getElementById('settings-filter-input');
  if (settingsFilterInput) {
    settingsFilterInput.addEventListener('input', (e) => {
      const q = e.target.value.trim().toLowerCase();
      document.querySelectorAll('[data-settings-item]').forEach((item) => {
        const name = item.getAttribute('data-settings-item').toLowerCase();
        item.hidden = Boolean(q && !name.includes(q));
      });
    });
  }

  document.querySelectorAll('[data-settings-item]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-settings-item]').forEach((b) => b.classList.toggle('is-active', b === btn));
      const section = btn.getAttribute('data-settings-item');
      if (section !== 'Appearance') {
        showAgentlyToast(`Settings · ${section} (Appearance studio shown)`);
      }
    });
  });

  /* ------------------------------------------------------------------------
     7. VIEW 4 · 3-COL DOCS COPY CODE & SCROLL-SPY TOC
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-copy-target]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.getAttribute('data-copy-target'));
      if (!target) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(target.textContent).catch(() => {});
      }
      const prev = btn.textContent;
      btn.textContent = '✓ Copied';
      showAgentlyToast('Copied MCP configuration JSON');
      window.setTimeout(() => {
        btn.textContent = prev;
      }, 1800);
    });
  });

  document.querySelectorAll('[data-doc-nav]').forEach((link) => {
    link.addEventListener('click', () => {
      document.querySelectorAll('[data-doc-nav]').forEach((l) => {
        l.classList.toggle('is-active', l === link);
        if (l === link) l.setAttribute('aria-current', 'page');
        else l.removeAttribute('aria-current');
      });
    });
  });

  const tocLinks = Array.from(document.querySelectorAll('[data-toc-link]'));
  if ('IntersectionObserver' in window && tocLinks.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            tocLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('data-toc-link') === id));
          }
        });
      },
      { rootMargin: '-15% 0px -70% 0px' }
    );
    document.querySelectorAll('.docs-section-heading').forEach((sec) => observer.observe(sec));
  }

  /* ------------------------------------------------------------------------
     8. NATIVE <DIALOG> FROSTED ⌘K ASK-LINUS COMMAND PALETTE
     ------------------------------------------------------------------------ */
  const cmdDialog = document.getElementById('linus-cmd-dialog');
  const cmdInput = document.getElementById('cmd-search-input');
  const cmdList = document.getElementById('cmd-results-list');
  const cmdCloseBtn = document.getElementById('cmd-close-btn');

  const paletteCommands = [
    { tag: 'View', title: 'Open Canvas Executive Triage Workspace', hint: 'macOS Shell', run: () => switchView('canvas') },
    { tag: 'View', title: 'Open Rooms Multiplayer Thread & Generative UI', hint: '$1.06M Dot-Matrix', run: () => switchView('rooms') },
    { tag: 'View', title: 'Open Appearance & Notch 4-Look Studio', hint: 'Settings', run: () => switchView('appearance') },
    { tag: 'View', title: 'Open 3-Column Custom Documentation Shell', hint: 'Zero-Nextra Docs', run: () => switchView('docs') },
    { tag: 'Look', title: 'Switch Look to Graphite (Neutral dark)', hint: '#1A1A1A', run: () => applyLook('graphite') },
    { tag: 'Look', title: 'Switch Look to Harbor (Cool maritime slate)', hint: '#161A21', run: () => applyLook('harbor') },
    { tag: 'Look', title: 'Switch Look to Umber (Warm espresso greys)', hint: '#1B1815', run: () => applyLook('umber') },
    { tag: 'Look', title: 'Switch Look to Light (Soft alabaster paper)', hint: '#FAFAF8', run: () => applyLook('light') },
    {
      tag: 'Approve',
      title: 'Approve top Needs-You decision with one press',
      hint: 'Linus HITL',
      run: () => {
        switchView('canvas');
        if (needsYouItems[0]) approveDecisionById(needsYouItems[0].id);
        else showAgentlyToast('No pending decisions in Needs you');
      }
    },
    { tag: 'Suite', title: 'Go to 01 · Crispness & Component Lab', hint: 'index.html', run: () => { window.location.href = './index.html'; } },
    { tag: 'Suite', title: 'Go to 02 · Agently Stage & Landing', hint: 'inspiration-landing.html', run: () => { window.location.href = './inspiration-landing.html'; } },
    { tag: 'Suite', title: 'Go to 04 · Forensic & Reference Boards', hint: 'inspiration-gallery.html', run: () => { window.location.href = './inspiration-gallery.html'; } }
  ];

  let filteredCmds = paletteCommands.slice();
  let cmdActiveIdx = 0;

  function renderPaletteList() {
    if (!cmdList) return;
    const q = (cmdInput ? cmdInput.value : '').trim().toLowerCase();
    filteredCmds = paletteCommands.filter(
      (c) => !q || c.title.toLowerCase().includes(q) || c.tag.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q)
    );
    if (cmdActiveIdx >= filteredCmds.length) cmdActiveIdx = 0;

    if (filteredCmds.length === 0) {
      cmdList.innerHTML =
        '<li style="padding:14px;text-align:center;color:var(--f-tx3);font-size:13px;">Ask Linus anything — press Enter to dispatch to Canvas.</li>';
      return;
    }

    cmdList.innerHTML = filteredCmds
      .map(
        (c, i) => `
        <li class="cmd-opt ${i === cmdActiveIdx ? 'is-active' : ''}" role="option" aria-selected="${
          i === cmdActiveIdx
        }" data-cmd-idx="${i}">
          <span class="cmd-opt__left">
            <span class="cmd-opt__tag">${c.tag}</span>
            <span class="cmd-opt__title">${c.title}</span>
          </span>
          <span class="cmd-opt__hint">${c.hint}</span>
        </li>
      `
      )
      .join('');
  }

  function openCmdModal() {
    if (!cmdDialog) return;
    cmdActiveIdx = 0;
    if (cmdInput) cmdInput.value = '';
    renderPaletteList();
    if (!cmdDialog.open) {
      if (typeof cmdDialog.showModal === 'function') cmdDialog.showModal();
      else cmdDialog.setAttribute('open', '');
    }
    if (cmdInput) cmdInput.focus();
  }

  function closeCmdModal() {
    if (!cmdDialog || !cmdDialog.open) return;
    if (typeof cmdDialog.close === 'function') cmdDialog.close();
    else cmdDialog.removeAttribute('open');
  }

  document.querySelectorAll('[data-open-cmd]').forEach((btn) => {
    btn.addEventListener('click', openCmdModal);
  });

  if (cmdCloseBtn) cmdCloseBtn.addEventListener('click', closeCmdModal);

  if (cmdDialog) {
    cmdDialog.addEventListener('click', (e) => {
      if (e.target === cmdDialog) closeCmdModal();
    });
  }

  if (cmdInput) {
    cmdInput.addEventListener('input', () => {
      cmdActiveIdx = 0;
      renderPaletteList();
    });
  }

  if (cmdList) {
    cmdList.addEventListener('click', (e) => {
      const li = e.target.closest('[data-cmd-idx]');
      if (!li) return;
      const chosen = filteredCmds[Number(li.getAttribute('data-cmd-idx'))];
      closeCmdModal();
      if (chosen) chosen.run();
    });
  }

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdDialog && cmdDialog.open) closeCmdModal();
      else openCmdModal();
      return;
    }

    if (e.key === 'Escape') {
      if (auditDrawer && !auditDrawer.hidden) auditDrawer.hidden = true;
      if (byokMenu && !byokMenu.hidden) byokMenu.hidden = true;
    }

    if (cmdDialog && cmdDialog.open) {
      if (e.key === 'ArrowDown' && filteredCmds.length > 0) {
        e.preventDefault();
        cmdActiveIdx = (cmdActiveIdx + 1) % filteredCmds.length;
        renderPaletteList();
      } else if (e.key === 'ArrowUp' && filteredCmds.length > 0) {
        e.preventDefault();
        cmdActiveIdx = (cmdActiveIdx - 1 + filteredCmds.length) % filteredCmds.length;
        renderPaletteList();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const chosen = filteredCmds[cmdActiveIdx];
        const rawQ = cmdInput ? cmdInput.value.trim() : '';
        closeCmdModal();
        if (chosen) chosen.run();
        else if (rawQ) showAgentlyToast(`Linus queued: "${rawQ}"`);
      }
    }
  });
})();

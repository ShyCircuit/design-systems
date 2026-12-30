/* ==========================================================================
   AGENTLY PRECISION — PAGE 03: 1:1 BRIGHTFIELD CRM CANVAS & 4-LOOK ENGINE JS
   Authentic SVG character silhouettes + overlapped 14x14 app badges + Gantt
   ========================================================================== */
(function () {
  'use strict';

  const htmlRoot = document.documentElement;
  const appRoot = document.getElementById('crm-app-root');
  const winShell = document.getElementById('brightfield-win');

  /* ------------------------------------------------------------------------
     1. AUTHENTIC 48x48 AGENT CHARACTER SILHOUETTES & 14x14 APP CORNER BADGES
     ------------------------------------------------------------------------ */
  function eyesSvg(mood, isLightEye) {
    const fill = isLightEye ? '#F7F5FF' : '#141416';
    if (mood === 'done') {
      return `<path d="M16.9 20.5q2.6-4 5.2 0M25.9 20.5q2.6-4 5.2 0" fill="none" stroke="${fill}" stroke-width="2.3" stroke-linecap="round"/>`;
    }
    const dx = mood === 'live' ? 1.5 : 0;
    const cheeks =
      mood === 'ask'
        ? `<ellipse cx="15.2" cy="25.2" rx="3.4" ry="2.1" fill="#E8BA8A" opacity="0.92"/><ellipse cx="32.8" cy="25.2" rx="3.4" ry="2.1" fill="#E8BA8A" opacity="0.92"/>`
        : '';
    return `
      <ellipse cx="${19.5 + dx}" cy="19.5" rx="2.4" ry="3.35" fill="${fill}"/>
      <ellipse cx="${28.5 + dx}" cy="19.5" rx="2.4" ry="3.35" fill="${fill}"/>
      ${cheeks}
    `;
  }

  function agentFaceSvg(agentKey, mood) {
    switch (agentKey) {
      case 'dealdesk':
        /* #3E90E0 Folded Contract Page + Corner Ear + Wavy Signature */
        return `<svg viewBox="0 0 48 48" aria-hidden="true">
          <path d="M10 6a4 4 0 0 1 4-4h16l10 10v30a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4V6z" fill="#3E90E0"/>
          <path d="M30 2v8a2 2 0 0 0 2 2h8L30 2z" fill="#135490"/>
          ${eyesSvg(mood, false)}
          <path d="M16 35c2.5-2 4.5 2 7 0s4.5 2 9 0" fill="none" stroke="rgba(10,10,12,0.34)" stroke-width="2.2" stroke-linecap="round"/>
        </svg>`;
      case 'writer':
        /* #EA7FB4 Fountain Pen Nib Teardrop */
        return `<svg viewBox="0 0 48 48" aria-hidden="true">
          <path d="M24 3C31.8 9.4 38 17.2 38 26a14 14 0 1 1-28 0C10 17.2 16.2 9.4 24 3z" fill="#EA7FB4"/>
          <path d="M24 3v9" stroke="rgba(10,10,12,0.28)" stroke-width="2" stroke-linecap="round"/>
          ${eyesSvg(mood, false)}
        </svg>`;
      case 'ledger':
        /* #0EC6E1 Serrated-Bottom Invoice Ticket */
        return `<svg viewBox="0 0 48 48" aria-hidden="true">
          <path d="M10 5a3 3 0 0 1 3-3h22a3 3 0 0 1 3 3v38l-4.6-3.4-4.7 3.4-4.7-3.4-4.7 3.4-4.7-3.4L10 43V5z" fill="#0EC6E1"/>
          ${eyesSvg(mood, false)}
          <path d="M16 32h16M16 36h10" stroke="rgba(10,10,12,0.26)" stroke-width="2" stroke-linecap="round"/>
        </svg>`;
      case 'prospector':
        /* #3E90E0 Magnifier Lens + #135490 Handle */
        return `<svg viewBox="0 0 48 48" aria-hidden="true">
          <path d="M33 33l10 10" stroke="#135490" stroke-width="6.5" stroke-linecap="round"/>
          <circle cx="22.5" cy="21.5" r="15.5" fill="#3E90E0"/>
          ${eyesSvg(mood, false)}
        </svg>`;
      case 'analyst':
        /* #0FC1B2 270deg Pie + #9BE9DE Detached Wedge */
        return `<svg viewBox="0 0 48 48" aria-hidden="true">
          <path d="M23 25V7a18 18 0 1 0 18 18H23z" fill="#0FC1B2"/>
          <path d="M27 21V5a16 16 0 0 1 16 16H27z" fill="#9BE9DE"/>
          ${eyesSvg(mood, false)}
        </svg>`;
      case 'support':
        /* #C765A3 Lifering + #E0A7C8 Straps */
        return `<svg viewBox="0 0 48 48" aria-hidden="true">
          <circle cx="24" cy="24" r="18" fill="#C765A3"/>
          <path d="M11 11l6 6M37 11l-6 6M11 37l6-6M37 37l-6-6" stroke="#E0A7C8" stroke-width="4" stroke-linecap="round"/>
          ${eyesSvg(mood, false)}
        </svg>`;
      case 'inbox':
        /* #C765A3 Letter Sheet inside #7C3463 Inbox Tray */
        return `<svg viewBox="0 0 48 48" aria-hidden="true">
          <rect x="10" y="6" width="28" height="32" rx="5" fill="#C765A3"/>
          <path d="M7 28h10l3 4h8l3-4h10v12a4 4 0 0 1-4 4H11a4 4 0 0 1-4-4V28z" fill="#7C3463"/>
          ${eyesSvg(mood, false)}
        </svg>`;
      case 'linus':
      default:
        /* Iridescent Dark Sphere + Glowing #F7F5FF Eyes */
        return `<svg viewBox="0 0 48 48" aria-hidden="true">
          <defs>
            <radialGradient id="linusOrbG" cx="32%" cy="24%" r="72%">
              <stop offset="0%" stop-color="#4B566E"/>
              <stop offset="45%" stop-color="#1A1D26"/>
              <stop offset="100%" stop-color="#0B0C10"/>
            </radialGradient>
          </defs>
          <circle cx="24" cy="24" r="18.5" fill="url(#linusOrbG)" stroke="rgba(255,255,255,0.16)" stroke-width="1.2"/>
          ${eyesSvg(mood, true)}
        </svg>`;
    }
  }

  function appBadgeSvg(appKey) {
    switch (appKey) {
      case 'gmail':
        return `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 4.5l6 4.5 6-4.5V12H2V4.5z" fill="#EA4335"/><path d="M2 4l6 4.5L14 4" fill="none" stroke="#4285F4" stroke-width="1.8"/></svg>`;
      case 'slack':
        return `<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="5.5" cy="5.5" r="2" fill="#36C5F0"/><circle cx="10.5" cy="5.5" r="2" fill="#2EB67D"/><circle cx="5.5" cy="10.5" r="2" fill="#E01E5A"/><circle cx="10.5" cy="10.5" r="2" fill="#ECB22E"/></svg>`;
      case 'stripe':
        return `<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="1" y="1" width="14" height="14" rx="3" fill="#3A3A38"/><text x="8" y="11.6" text-anchor="middle" font-size="9.5" font-weight="700" fill="#FFF">S</text></svg>`;
      case 'hubspot':
        return `<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="3" fill="none" stroke="#FF7A59" stroke-width="2"/><circle cx="12.5" cy="4" r="1.5" fill="#FF7A59"/><circle cx="3.5" cy="11.5" r="1.5" fill="#FF7A59"/></svg>`;
      case 'slides':
        return `<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2.5" y="1.5" width="11" height="13" rx="2" fill="#F4B400"/><rect x="4.5" y="5.5" width="7" height="5" rx="0.8" fill="#FFF"/></svg>`;
      case 'linear':
      default:
        return `<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="5.5" fill="#5E6AD2"/><path d="M4 10l6 2M3.5 7.5l7 5" stroke="#FFF" stroke-width="1.3"/></svg>`;
    }
  }

  function calendar31Svg() {
    return `<svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2" y="3" width="20" height="19" rx="4.5" fill="#4285F4"/>
      <rect x="5" y="7" width="14" height="12" rx="2" fill="#FFFFFF"/>
      <text x="12" y="16" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1A73E8">31</text>
    </svg>`;
  }

  function avatarWithBadge(agentKey, mood, badgeKey) {
    return `<span class="nv-av">${agentFaceSvg(agentKey, mood)}${
      badgeKey ? `<span class="nv-badge">${appBadgeSvg(badgeKey)}</span>` : ''
    }</span>`;
  }

  const factGmailIco = document.getElementById('fact-gmail-ico');
  if (factGmailIco) factGmailIco.innerHTML = appBadgeSvg('gmail');
  const cmdLinusIco = document.getElementById('cmd-linus-ico');
  if (cmdLinusIco) cmdLinusIco.innerHTML = agentFaceSvg('linus', 'live');
  const rosterLinusOrb = document.getElementById('roster-linus-orb');
  if (rosterLinusOrb) rosterLinusOrb.innerHTML = agentFaceSvg('linus', 'live');
  document.querySelectorAll('[data-av-agent]').forEach((el) => {
    el.innerHTML = agentFaceSvg(el.getAttribute('data-av-agent'), 'live');
  });

  /* ------------------------------------------------------------------------
     2. FLOATING UNDO TOAST ("✓ Look: Light [Undo]")
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('undo-toast');
  const toastMsg = document.getElementById('undo-toast-msg');
  const toastBtn = document.getElementById('undo-toast-btn');
  let toastTimer = null;
  let undoFn = null;

  function showToast(msg, onUndo) {
    if (!toastEl || !toastMsg) return;
    if (toastTimer) window.clearTimeout(toastTimer);
    toastMsg.textContent = msg;
    undoFn = typeof onUndo === 'function' ? onUndo : null;
    if (toastBtn) toastBtn.hidden = !undoFn;
    toastEl.hidden = false;
    toastTimer = window.setTimeout(() => {
      toastEl.hidden = true;
      undoFn = null;
    }, 4200);
  }

  if (toastBtn) {
    toastBtn.addEventListener('click', () => {
      if (undoFn) {
        const fn = undoFn;
        undoFn = null;
        toastEl.hidden = true;
        fn();
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. 4-LOOK APPEARANCE ENGINE (GRAPHITE / HARBOR / UMBER / LIGHT)
     ------------------------------------------------------------------------ */
  const lookNames = { graphite: 'Graphite', harbor: 'Harbor', umber: 'Umber', light: 'Light' };
  let activeLook = htmlRoot.getAttribute('data-look') || 'graphite';

  function setLook(nextLook, silent) {
    if (!lookNames[nextLook]) return;
    const prev = activeLook;
    activeLook = nextLook;
    htmlRoot.setAttribute('data-look', nextLook);
    document.querySelectorAll('[data-look-set]').forEach((b) => {
      b.classList.toggle('is-active', b.getAttribute('data-look-set') === nextLook);
    });
    if (!silent && prev !== nextLook) {
      showToast(`Look: ${lookNames[nextLook]}`, () => setLook(prev, true));
    }
  }

  document.querySelectorAll('[data-look-set]').forEach((btn) => {
    btn.addEventListener('click', () => setLook(btn.getAttribute('data-look-set'), false));
  });

  /* ------------------------------------------------------------------------
     4. SYNCHRONIZED VIEW SWITCHING (CANVAS / AGENTS / BRAIN / ARTIFACTS / APPEARANCE / DOCS)
     ------------------------------------------------------------------------ */
  function switchView(viewId) {
    if (!viewId) return;
    document.querySelectorAll('[data-view-target]').forEach((t) => {
      const on = t.getAttribute('data-view-target') === viewId;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    document.querySelectorAll('[data-rail-go]').forEach((r) => {
      if (!r.classList.contains('rail-i')) return;
      r.classList.toggle('is-on', r.getAttribute('data-rail-go') === viewId);
    });

    const isDocs = viewId === 'docs';
    if (winShell) winShell.hidden = isDocs;

    document.querySelectorAll('[data-view-panel]').forEach((p) => {
      const on = p.getAttribute('data-view-panel') === viewId;
      p.classList.toggle('is-on', on);
      p.hidden = !on;
    });

    const drawer = document.getElementById('crm-drawer');
    if (drawer) drawer.hidden = true;
  }

  document.querySelectorAll('[data-view-target]').forEach((btn) => {
    btn.addEventListener('click', () => switchView(btn.getAttribute('data-view-target')));
  });
  document.querySelectorAll('[data-rail-go]').forEach((btn) => {
    btn.addEventListener('click', () => switchView(btn.getAttribute('data-rail-go')));
  });

  /* Workspace Switcher Popover */
  const wsBtn = document.getElementById('ws-menu-btn');
  const wsPop = document.getElementById('ws-popover');
  if (wsBtn && wsPop) {
    wsBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = wsPop.hidden;
      wsPop.hidden = !open;
      wsBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    wsPop.addEventListener('click', (e) => {
      e.stopPropagation();
      const pick = e.target.closest('[data-ws-pick]');
      if (pick) {
        const name = pick.getAttribute('data-ws-pick');
        const tile = pick.getAttribute('data-ws-tile');
        document.getElementById('ws-active-name').textContent = name;
        document.getElementById('ws-dock-tile').textContent = tile;
        document.querySelectorAll('[data-ws-pick]').forEach((i) => {
          const match = i === pick;
          i.classList.toggle('is-on', match);
          i.querySelector('.ws-item__chk').textContent = match ? '✓' : '';
        });
        wsPop.hidden = true;
        showToast(`Switched workspace to ${name}`);
      }
    });
  }
  const wsNewBtn = document.getElementById('ws-new-btn');
  if (wsNewBtn) {
    wsNewBtn.addEventListener('click', () => {
      if (wsPop) wsPop.hidden = true;
      showToast('Workspace creation wizard ready');
    });
  }

  /* ------------------------------------------------------------------------
     5. VIEW 1 · BRIGHTFIELD CRM CANVAS DATA & INTERACTIONS
     ------------------------------------------------------------------------ */
  let needsItems = [
    {
      id: 'larkspur',
      title: 'Send Rosa Bell the Larkspur quote',
      sub: 'Deal desk · Larkspur Clinics · $15,120 a year',
      age: '2h',
      agent: 'dealdesk',
      agentLabel: 'Deal desk',
      badge: 'gmail',
      draftSubject: 'Your Brightfield quote (Q-1048)',
      draftBody: 'Hi Rosa, here is the quote for 12 seats on the Team plan ($1,260/mo), billed yearly at 10% off ($15,120/yr). Inside your 15% discount rule.'
    },
    {
      id: 'weekly',
      title: 'Approve the weekly update',
      sub: 'Writer · goes to #customers at 4',
      age: '3h',
      agent: 'writer',
      agentLabel: 'Writer',
      badge: 'slack',
      draftSubject: 'This week at Brightfield — Shift swaps are live',
      draftBody: 'Posting to #customers at 4:00 PM: Trade a shift in two taps, three fixes you asked for, and Elm Street pilot across 4 clinics.'
    },
    {
      id: 'overdue',
      title: 'Two invoices are 30 days late',
      sub: 'Ledger · Acme and Globex · $6,050',
      age: '5h',
      agent: 'ledger',
      agentLabel: 'Ledger',
      badge: 'stripe',
      draftSubject: 'Friendly reminder: Invoices #1042 ($4,200) & #1047 ($1,850)',
      draftBody: 'Prepared payment-link reminders for Acme ($4,200 · 31d late) and Globex ($1,850 · 30d late) with one-click ACH.'
    },
    {
      id: 'security',
      title: 'Northwind’s security review',
      sub: 'Linus · found last year’s answers',
      age: '1d',
      agent: 'linus',
      agentLabel: 'Linus',
      badge: 'hubspot',
      draftSubject: 'Northwind SOC2 & Vendor Questionnaire (48/50 pre-filled)',
      draftBody: 'Matched 48 security controls against Brightfield Vault; 2 new encryption rotation questions highlighted for review.'
    },
    {
      id: 'slide4',
      title: 'Fix slide 4 before the board call',
      sub: 'Analyst · it still shows September',
      age: '1d',
      agent: 'analyst',
      agentLabel: 'Analyst',
      badge: 'slides',
      draftSubject: 'Slide 4 — October Revenue ($84.2k, +9%)',
      draftBody: 'Updated ARR chart from September ($77.2k) to October ($84.2k, +9% MoM) ahead of 3:00 PM board call.'
    },
    {
      id: 'bugs',
      title: 'Three customer bugs are open',
      sub: 'Support · two came from Fresh Thyme',
      age: '2d',
      agent: 'support',
      agentLabel: 'Support',
      badge: 'linear',
      draftSubject: 'Fresh Thyme & Northwind Triage Pack',
      draftBody: 'Linked mobile swap approval fix (#LIN-418) and CSV timezone patch (#LIN-421) to customer threads.'
    }
  ];

  let leadItemId = 'larkspur';
  let handledTotal = 31;

  const workingRows = [
    { agent: 'linus', name: 'Linus', task: 'Moving Jordan’s call to Friday', pct: 80 },
    { agent: 'prospector', name: 'Prospector', task: 'Toronto founders · 12 of 20', pct: 60 },
    { agent: 'inbox', name: 'Inbox', task: 'Sorting new email · 14 of 31', pct: 45 }
  ];

  let handledRows = [
    { id: 'hd-1', agent: 'ledger', title: 'Chased 3 overdue invoices', meta: 'Ledger · 9:10 am' },
    { id: 'hd-2', agent: 'linus', title: 'Board call brief, in Files', meta: 'Linus · 1:12 pm' },
    { id: 'hd-3', agent: 'inbox', title: 'Sorted 48 emails, drafted 6', meta: 'Inbox · 11:30 am' }
  ];

  const scheduleRows = [
    { agent: 'linus', title: 'Morning brief', meta: 'Linus · every day at 8 am', when: 'Tomorrow' },
    { agent: 'prospector', title: 'Weekly lead list', meta: 'Prospector · Mondays at 9 am', when: 'Mon' },
    { agent: 'dealdesk', title: 'Renewals coming up', meta: 'Deal desk · Mondays at 9 am', when: 'Mon' },
    { agent: 'ledger', title: 'Daily close', meta: 'Ledger · weekdays at 6 pm', when: '6 pm' }
  ];

  const needsContainer = document.getElementById('needs-you-container');
  const workingContainer = document.getElementById('working-now-container');
  const handledContainer = document.getElementById('handled-container');
  const schedulesContainer = document.getElementById('schedules-container');

  function renderCanvasLists() {
    document.getElementById('hdr-needs-cnt').textContent = String(needsItems.length);
    document.getElementById('w-needs-cnt').textContent = String(needsItems.length);
    document.getElementById('hdr-handled-cnt').textContent = String(handledTotal);
    document.getElementById('w-handled-cnt').textContent = String(handledTotal);

    if (needsContainer) {
      if (needsItems.length === 0) {
        needsContainer.innerHTML =
          '<div style="padding:20px 12px;color:var(--f-tx3);font-size:13px;">All 6 decisions cleared. Enjoy your 3 pm board call!</div>';
      } else {
        if (!needsItems.some((x) => x.id === leadItemId)) {
          leadItemId = needsItems[0].id;
        }
        needsContainer.innerHTML = needsItems
          .map((item) => {
            const isLead = item.id === leadItemId;
            return `
              <div class="crm-li ${isLead ? 'is-lead' : ''}" data-needs-row="${item.id}">
                ${avatarWithBadge(item.agent, 'ask', item.badge)}
                <div class="crm-li__tx">
                  <span class="crm-li__title">${item.title}</span>
                  <small class="crm-li__sub">${item.sub}</small>
                  ${
                    isLead
                      ? `<div class="lead-acts">
                          <button type="button" class="lead-btn lead-btn--approve" data-approve-id="${item.id}">Approve and send</button>
                          <button type="button" class="lead-btn lead-btn--review" data-review-id="${item.id}">Review</button>
                        </div>`
                      : ''
                  }
                </div>
                <time class="crm-li__time tabular-nums">${item.age}</time>
              </div>
            `;
          })
          .join('');
      }
    }

    if (workingContainer) {
      workingContainer.innerHTML = workingRows
        .map(
          (w) => `
          <div class="crm-li crm-li--bold" data-jump-agents="${w.agent}">
            ${avatarWithBadge(w.agent, 'live', null)}
            <div class="crm-li__tx">
              <span class="crm-li__title">${w.name}</span>
              <small class="crm-li__sub"><span class="shimmer">${w.task}</span></small>
            </div>
            <span class="crm-bar" aria-label="${w.pct}% complete"><i style="width:${w.pct}%"></i></span>
          </div>
        `
        )
        .join('');
    }

    if (handledContainer) {
      handledContainer.innerHTML = handledRows
        .slice(0, 3)
        .map(
          (h) => `
          <div class="crm-li" data-handled-inspect="${h.id}">
            ${avatarWithBadge(h.agent, 'done', null)}
            <div class="crm-li__tx">
              <span class="crm-li__title">${h.title}</span>
              <small class="crm-li__sub tabular-nums">${h.meta}</small>
            </div>
            <span class="crm-ok" aria-hidden="true">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M20 6 9 17l-5-5"/></svg>
            </span>
          </div>
        `
        )
        .join('');
    }

    if (schedulesContainer) {
      schedulesContainer.innerHTML = scheduleRows
        .map(
          (s) => `
          <div class="crm-li crm-li--bold">
            ${avatarWithBadge(s.agent, 'live', null)}
            <div class="crm-li__tx">
              <span class="crm-li__title">${s.title}</span>
              <small class="crm-li__sub">${s.meta}</small>
            </div>
            <time class="crm-li__time tabular-nums">${s.when}</time>
          </div>
        `
        )
        .join('');
    }
  }

  function approveNeedsItem(id) {
    const idx = needsItems.findIndex((x) => x.id === id);
    if (idx === -1) return;
    const [removed] = needsItems.splice(idx, 1);
    if (needsItems[0]) leadItemId = needsItems[0].id;

    const addedHandled = {
      id: 'hd-' + Date.now(),
      agent: removed.agent,
      title: removed.title,
      meta: `${removed.agentLabel} · just now`
    };
    handledRows.unshift(addedHandled);
    handledTotal += 1;
    renderCanvasLists();

    showToast(`Sent: ${removed.title}`, () => {
      needsItems.splice(idx, 0, removed);
      leadItemId = removed.id;
      handledRows = handledRows.filter((h) => h.id !== addedHandled.id);
      handledTotal -= 1;
      renderCanvasLists();
    });
  }

  /* Slide-Over Drawer for Larkspur Quote Review / Customize Widgets / Handled Audit */
  const crmDrawer = document.getElementById('crm-drawer');
  const drawerEyebrow = document.getElementById('drawer-eyebrow');
  const drawerTitle = document.getElementById('drawer-title');
  const drawerBody = document.getElementById('drawer-body');
  const drawerCloseBtn = document.getElementById('drawer-close-btn');

  if (drawerCloseBtn && crmDrawer) {
    drawerCloseBtn.addEventListener('click', () => {
      crmDrawer.hidden = true;
    });
  }

  function openQuoteReviewDrawer(item) {
    if (!crmDrawer || !item) return;
    drawerEyebrow.textContent = `${item.agentLabel} · Drafts never send on their own`;
    drawerTitle.textContent = item.title;
    drawerBody.innerHTML = `
      <div class="inline-quote-card" style="padding:14px;">
        <strong style="display:block;color:var(--f-tx);margin-bottom:4px;">${item.draftSubject}</strong>
        <p style="margin:0;color:var(--f-tx2);line-height:1.5;">${item.draftBody}</p>
      </div>
      <div class="iq-well" style="margin:0;">
        <div class="iq-line"><div><b>Team plan, 12 seats</b><small>$1,260 a month</small></div><b class="tabular-nums">$15,120</b></div>
        <div class="iq-line"><div><b>Billed yearly, 10% off</b><small>Inside your 15% rule</small></div><span class="tabular-nums">Dec 1</span></div>
      </div>
      <div style="display:flex;gap:8px;margin-top:6px;">
        <button type="button" class="lead-btn lead-btn--approve" id="drawer-approve-now">Send it</button>
        <button type="button" class="lead-btn lead-btn--review" id="drawer-jump-deal">Open in Deal desk</button>
      </div>
    `;
    drawerBody.querySelector('#drawer-approve-now').addEventListener('click', () => {
      crmDrawer.hidden = true;
      approveNeedsItem(item.id);
    });
    drawerBody.querySelector('#drawer-jump-deal').addEventListener('click', () => {
      crmDrawer.hidden = true;
      switchView('agents');
      renderAgentThread('dealdesk');
    });
    crmDrawer.hidden = false;
  }

  if (needsContainer) {
    needsContainer.addEventListener('click', (e) => {
      const appBtn = e.target.closest('[data-approve-id]');
      if (appBtn) {
        e.stopPropagation();
        approveNeedsItem(appBtn.getAttribute('data-approve-id'));
        return;
      }
      const revBtn = e.target.closest('[data-review-id]');
      if (revBtn) {
        e.stopPropagation();
        const item = needsItems.find((x) => x.id === revBtn.getAttribute('data-review-id'));
        openQuoteReviewDrawer(item);
        return;
      }
      const row = e.target.closest('[data-needs-row]');
      if (row) {
        leadItemId = row.getAttribute('data-needs-row');
        renderCanvasLists();
      }
    });
  }

  if (workingContainer) {
    workingContainer.addEventListener('click', () => {
      switchView('agents');
    });
  }

  if (handledContainer) {
    handledContainer.addEventListener('click', (e) => {
      const row = e.target.closest('[data-handled-inspect]');
      if (!row) return;
      const h = handledRows.find((x) => x.id === row.getAttribute('data-handled-inspect')) || handledRows[0];
      drawerEyebrow.textContent = 'Completed Audit Trace';
      drawerTitle.textContent = h.title;
      drawerBody.innerHTML = `
        <p style="margin:0;">Executed autonomously under workspace policy (${h.meta}). Zero PII used for model training.</p>
        <div class="code-well"><pre><code>{\n  "status": "completed",\n  "task": "${h.title}",\n  "meta": "${h.meta}"\n}</code></pre></div>
      `;
      crmDrawer.hidden = false;
    });
  }

  const handledAllBtn = document.getElementById('handled-all-btn');
  const railDebugBtn = document.getElementById('rail-debug-btn');
  if (handledAllBtn) handledAllBtn.addEventListener('click', () => openQuoteReviewDrawer(needsItems[0]));
  if (railDebugBtn) {
    railDebugBtn.addEventListener('click', () => {
      switchView('canvas');
      openQuoteReviewDrawer(needsItems[0] || {
        id: 'larkspur',
        agentLabel: 'Deal desk',
        title: 'Larkspur Clinics Quote Q-1048',
        draftSubject: 'Sent to Rosa Bell',
        draftBody: '12-seat annual quote ($15,120/yr) delivered.'
      });
    });
  }

  /* Layout Overview / Focus / Timeline Preset Menu & Customize Widgets Drawer */
  const layoutBtn = document.getElementById('layout-preset-btn');
  const layoutPop = document.getElementById('layout-pop');
  const layoutVal = document.getElementById('layout-preset-val');
  const widgetGrid = document.getElementById('cv-widget-grid');

  const hiddenWidgets = new Set();

  function applyLayoutPreset(mode) {
    hiddenWidgets.clear();
    if (widgetGrid) widgetGrid.classList.remove('is-timeline-first');
    if (mode === 'focus') {
      hiddenWidgets.add('schedules');
      hiddenWidgets.add('brain');
      hiddenWidgets.add('health');
      if (layoutVal) layoutVal.textContent = 'Focus';
    } else if (mode === 'timeline') {
      if (widgetGrid) widgetGrid.classList.add('is-timeline-first');
      if (layoutVal) layoutVal.textContent = 'Timeline';
    } else {
      if (layoutVal) layoutVal.textContent = 'Overview';
    }
    document.querySelectorAll('[data-widget-key]').forEach((w) => {
      w.hidden = hiddenWidgets.has(w.getAttribute('data-widget-key'));
    });
  }

  if (layoutBtn && layoutPop) {
    layoutBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      layoutPop.hidden = !layoutPop.hidden;
    });
    layoutPop.addEventListener('click', (e) => {
      e.stopPropagation();
      const opt = e.target.closest('[data-layout-pick]');
      if (!opt) return;
      document.querySelectorAll('[data-layout-pick]').forEach((o) => o.classList.toggle('is-on', o === opt));
      applyLayoutPreset(opt.getAttribute('data-layout-pick'));
      layoutPop.hidden = true;
    });
  }

  const customizeBtn = document.getElementById('open-customize-btn');
  if (customizeBtn) {
    customizeBtn.addEventListener('click', () => {
      drawerEyebrow.textContent = 'Canvas Widgets';
      drawerTitle.textContent = 'Customize Canvas';
      const labels = [
        ['needs', 'Needs you (6)'],
        ['working', 'Working now (3)'],
        ['handled', 'Handled (31)'],
        ['revenue', 'Stripe Revenue ($84.2k)'],
        ['health', 'Site health (92)'],
        ['today', 'Today 6-Lane Gantt'],
        ['schedules', 'Schedules (4)'],
        ['brain', 'Brain (2,418)']
      ];
      drawerBody.innerHTML = labels
        .map(
          ([k, lbl]) => `
          <label style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--f-line0);cursor:pointer;">
            <span style="color:var(--f-tx);">${lbl}</span>
            <input type="checkbox" data-toggle-widget="${k}" ${!hiddenWidgets.has(k) ? 'checked' : ''}>
          </label>
        `
        )
        .join('');
      drawerBody.querySelectorAll('[data-toggle-widget]').forEach((cb) => {
        cb.addEventListener('change', () => {
          const key = cb.getAttribute('data-toggle-widget');
          if (cb.checked) hiddenWidgets.delete(key);
          else hiddenWidgets.add(key);
          const w = document.querySelector(`[data-widget-key="${key}"]`);
          if (w) w.hidden = !cb.checked;
        });
      });
      crmDrawer.hidden = false;
    });
  }

  /* 12-Month Stepped Revenue Bar Chart (N D J F M A M J J A S O) */
  const revSeries = [
    { m: 'N', val: '$52.1k', label: 'November revenue', delta: '+4%', h: 61.9 },
    { m: 'D', val: '$55.0k', label: 'December revenue', delta: '+5%', h: 65.3 },
    { m: 'J', val: '$57.8k', label: 'January revenue', delta: '+5%', h: 68.7 },
    { m: 'F', val: '$58.9k', label: 'February revenue', delta: '+2%', h: 70.0 },
    { m: 'M', val: '$61.2k', label: 'March revenue', delta: '+4%', h: 72.7 },
    { m: 'A', val: '$63.0k', label: 'April revenue', delta: '+3%', h: 74.8 },
    { m: 'M', val: '$66.4k', label: 'May revenue', delta: '+5%', h: 78.9 },
    { m: 'J', val: '$69.1k', label: 'June revenue', delta: '+4%', h: 82.1 },
    { m: 'J', val: '$71.5k', label: 'July revenue', delta: '+3%', h: 84.9 },
    { m: 'A', val: '$74.0k', label: 'August revenue', delta: '+4%', h: 87.9 },
    { m: 'S', val: '$77.2k', label: 'September revenue', delta: '+4%', h: 91.7 },
    { m: 'O', val: '$84.2k', label: 'October revenue', delta: '+9%', h: 100.0 }
  ];

  const revBarsEl = document.getElementById('rev-bars');
  const revHeroNum = document.getElementById('rev-hero-num');
  const revSubLbl = document.getElementById('rev-sub-lbl');
  const revSubDelta = document.getElementById('rev-sub-delta');

  if (revBarsEl) {
    revBarsEl.innerHTML = revSeries
      .map(
        (r, i) => `
        <button type="button" class="rev-col ${i === 11 ? 'is-peak' : ''}" data-rev-idx="${i}" aria-label="${r.label}: ${r.val}">
          <span class="rev-col__track"><i style="height:${r.h}%"></i></span>
          <em>${r.m}</em>
        </button>
      `
      )
      .join('');

    revBarsEl.querySelectorAll('[data-rev-idx]').forEach((btn) => {
      const idx = Number(btn.getAttribute('data-rev-idx'));
      const focusBar = () => {
        const d = revSeries[idx];
        revBarsEl.querySelectorAll('.rev-col').forEach((c, j) => c.classList.toggle('is-peak', j === idx));
        if (revHeroNum) revHeroNum.textContent = d.val;
        if (revSubLbl) revSubLbl.textContent = d.label;
        if (revSubDelta) revSubDelta.textContent = d.delta;
      };
      btn.addEventListener('pointerenter', focusBar);
      btn.addEventListener('click', focusBar);
    });

    revBarsEl.addEventListener('pointerleave', () => {
      const oct = revSeries[11];
      revBarsEl.querySelectorAll('.rev-col').forEach((c, j) => c.classList.toggle('is-peak', j === 11));
      if (revHeroNum) revHeroNum.textContent = oct.val;
      if (revSubLbl) revSubLbl.textContent = oct.label;
      if (revSubDelta) revSubDelta.textContent = oct.delta;
    });
  }

  /* ------------------------------------------------------------------------
     6. TODAY 6-LANE GANTT SCHEDULE BUILDER (8 AM – 8 PM = 720 MINUTES)
     ------------------------------------------------------------------------ */
  const pct = (minsFrom8am) => ((minsFrom8am / 720) * 100).toFixed(4) + '%';
  const hourLines = Array.from({ length: 11 }, (_, i) => `<i class="tm-gl" style="left:${pct((i + 1) * 60)}"></i>`).join('');

  const ganttLanesRoot = document.getElementById('gantt-lanes-root');
  if (ganttLanesRoot) {
    ganttLanesRoot.innerHTML = `
      <div class="tm-overlay-layer" aria-hidden="true">
        <div class="tm-future"></div>
        <div class="tm-now"></div>
      </div>

      <!-- Lane 1: Meetings -->
      <div class="tm-lane tm-lane--cal">
        <div class="tm-who"><span class="tm-who-ico">${calendar31Svg()}</span><span>Meetings</span></div>
        <div class="tm-track">
          ${hourLines}
          <div class="tm-blk tm-blk--meet" style="left:${pct(90)};width:${pct(15)}"></div>
          <div class="tm-beside" style="left:calc(${pct(105)} + 8px)"><span class="tm-bt">Standup</span></div>

          <div class="tm-beside tm-beside--pre" style="left:calc(${pct(285)} - 8px)">
            <span class="tm-bt">Northwind call</span><span class="tm-bm">Brief ready</span>
          </div>
          <div class="tm-blk tm-blk--meet" style="left:${pct(285)};width:${pct(60)}"></div>

          <div class="tm-blk tm-blk--meet" style="left:${pct(420)};width:${pct(60)}">
            <span class="tm-bt">Board call</span><span class="tm-bm">Brief ready</span>
          </div>
        </div>
      </div>

      <!-- Lane 2: Linus -->
      <div class="tm-lane">
        <div class="tm-who"><span class="tm-who-ico">${agentFaceSvg('linus', 'live')}</span><span>Linus</span></div>
        <div class="tm-track">
          ${hourLines}
          <div class="tm-blk tm-blk--done" style="left:${pct(0)};width:${pct(20)}"></div>
          <div class="tm-beside" style="left:calc(${pct(20)} + 8px)"><span class="tm-bt">Morning brief</span><span class="tm-bm">Sent to you</span></div>

          <div class="tm-blk tm-blk--done" style="left:${pct(240)};width:${pct(72)}">
            <span class="tm-bt">Board call brief</span><span class="tm-bm">In Files</span>
          </div>

          <div class="tm-blk tm-blk--run" style="left:${pct(320)};width:${pct(54)}"></div>
          <div class="tm-blk tm-blk--est" style="left:${pct(374)};width:${pct(16)}"></div>
          <div class="tm-beside" style="left:calc(${pct(390)} + 8px)"><span class="tm-bt">Moving Jordan’s call</span><span class="tm-bm">Telling Jordan</span></div>

          <div class="tm-blk tm-blk--sched" style="left:${pct(585)};width:${pct(15)}"></div>
          <div class="tm-beside" style="left:calc(${pct(600)} + 8px)"><span class="tm-bt">Evening wrap</span><span class="tm-bm">Every day</span></div>
        </div>
      </div>

      <!-- Lane 3: Prospector (#3E90E0) -->
      <div class="tm-lane tm-lane--prospector">
        <div class="tm-who"><span class="tm-who-ico">${agentFaceSvg('prospector', 'live')}</span><span>Prospector</span></div>
        <div class="tm-track">
          ${hourLines}
          <div class="tm-blk tm-blk--done" style="left:${pct(60)};width:${pct(40)}"></div>
          <div class="tm-beside" style="left:calc(${pct(100)} + 8px)"><span class="tm-bt">Lead list refresh</span><span class="tm-bm">+8 leads</span></div>

          <div class="tm-blk tm-blk--run" style="left:${pct(340)};width:${pct(34)}"></div>
          <div class="tm-blk tm-blk--est" style="left:${pct(374)};width:${pct(36)}"></div>
          <div class="tm-beside" style="left:calc(${pct(410)} + 8px)"><span class="tm-bt">20 Toronto founders</span><span class="tm-bm">12 of 20</span></div>

          <div class="tm-blk tm-blk--sched" style="left:${pct(540)};width:${pct(30)}"></div>
          <div class="tm-beside" style="left:calc(${pct(570)} + 8px)"><span class="tm-bt">Follow up on replies</span><span class="tm-bm">Every day</span></div>
        </div>
      </div>

      <!-- Lane 4: Deal desk (#3E90E0 + Amber .wait Larkspur quote) -->
      <div class="tm-lane tm-lane--deal">
        <div class="tm-who"><span class="tm-who-ico">${agentFaceSvg('dealdesk', 'ask')}</span><span>Deal desk</span></div>
        <div class="tm-track">
          ${hourLines}
          <div class="tm-blk tm-blk--done" style="left:${pct(120)};width:${pct(35)}"></div>
          <div class="tm-beside" style="left:calc(${pct(155)} + 8px)"><span class="tm-bt">Northwind quote</span><span class="tm-bm">Sent</span></div>

          <div class="tm-blk tm-blk--wait" style="left:${pct(254)};width:${pct(120)}">
            <span class="tm-bt">Larkspur quote</span><span class="tm-bm">Waiting on you · 2h</span>
          </div>
        </div>
      </div>

      <!-- Lane 5: Ledger (#0EC6E1 + Amber .wait Acme and Globex) -->
      <div class="tm-lane tm-lane--ledger">
        <div class="tm-who"><span class="tm-who-ico">${agentFaceSvg('ledger', 'ask')}</span><span>Ledger</span></div>
        <div class="tm-track">
          ${hourLines}
          <div class="tm-blk tm-blk--done" style="left:${pct(0)};width:${pct(70)}">
            <span class="tm-bt">Chased 3 invoices</span><span class="tm-bm">A week late</span>
          </div>

          <div class="tm-blk tm-blk--wait" style="left:${pct(74)};width:${pct(300)}">
            <span class="tm-bt">Acme and Globex</span><span class="tm-bm">Waiting on you · 5h</span>
          </div>

          <div class="tm-blk tm-blk--sched" style="left:${pct(600)};width:${pct(30)}"></div>
          <div class="tm-beside" style="left:calc(${pct(630)} + 8px)"><span class="tm-bt">Daily close</span><span class="tm-bm">Weekdays</span></div>
        </div>
      </div>

      <!-- Lane 6: Writer (#EA7FB4 + Amber .wait Weekly update) -->
      <div class="tm-lane tm-lane--writer">
        <div class="tm-who"><span class="tm-who-ico">${agentFaceSvg('writer', 'ask')}</span><span>Writer</span></div>
        <div class="tm-track">
          ${hourLines}
          <div class="tm-blk tm-blk--done" style="left:${pct(100)};width:${pct(80)}">
            <span class="tm-bt">Customer notes</span><span class="tm-bm">3 drafted</span>
          </div>

          <div class="tm-blk tm-blk--wait" style="left:${pct(194)};width:${pct(180)}">
            <span class="tm-bt">Weekly update</span><span class="tm-bm">Waiting on you · 3h</span>
          </div>

          <div class="tm-blk tm-blk--sched" style="left:${pct(480)};width:${pct(20)}"></div>
          <div class="tm-beside" style="left:calc(${pct(500)} + 8px)"><span class="tm-bt">Post to #customers</span><span class="tm-bm">After you approve</span></div>
        </div>
      </div>
    `;
  }

  renderCanvasLists();

  /* ------------------------------------------------------------------------
     7. VIEW 2 · AGENTS & LIVE LEAD BROWSER INTERACTIONS
     ------------------------------------------------------------------------ */
  const streamBody = document.getElementById('ag-stream-body');
  const threadHdName = document.getElementById('thread-hd-name');
  const threadHdAv = document.getElementById('thread-hd-av');

  function renderAgentThread(key) {
    document.querySelectorAll('[data-thread-pick]').forEach((b) => {
      b.classList.toggle('is-on', b.getAttribute('data-thread-pick') === key);
    });

    if (key === 'dealdesk') {
      if (threadHdName) threadHdName.textContent = 'Deal desk';
      if (threadHdAv) threadHdAv.innerHTML = agentFaceSvg('dealdesk', 'ask');
      if (streamBody) {
        streamBody.innerHTML = `
          <div class="ag-persona-intro">${agentFaceSvg('dealdesk', 'ask')}<h3>Deal desk</h3><p>Drafts quotes and renewals · Made by Maya, October 20</p></div>
          <div class="bubble-me">Rosa at Larkspur wants a quote for 12 seats before Friday.</div>
          <div class="step-trace">6 steps · the price list, Larkspur’s emails and the Brain ›</div>
          <div class="bubble-ag">Here it is: the Team plan, 12 seats, billed yearly at 10% off. That’s inside your 15% rule, so it only needs your yes.</div>
          <div class="inline-quote-card">
            <div class="iq-hd">
              <div><strong>Send Rosa Bell the Larkspur quote</strong><small>Gmail · Larkspur Clinics · $15,120 a year</small></div>
              <span class="iq-ask">• Needs you</span>
            </div>
            <div class="iq-well">
              <div class="iq-line"><div><b>Team plan, 12 seats</b><small>$1,260 a month</small></div><b class="tabular-nums">$15,120</b></div>
              <div class="iq-line"><div><b>Billed yearly, 10% off</b><small>Inside your 15% rule</small></div><span class="tabular-nums">Dec 1</span></div>
            </div>
            <div class="iq-foot">
              <button type="button" class="w-act" id="iq-review-btn">Review</button>
              <button type="button" class="lead-btn lead-btn--approve" id="iq-approve-btn">Approve and send</button>
            </div>
          </div>
        `;
        streamBody.querySelector('#iq-approve-btn').addEventListener('click', () => approveNeedsItem('larkspur'));
        streamBody.querySelector('#iq-review-btn').addEventListener('click', () => openQuoteReviewDrawer(needsItems[0]));
      }
    } else if (key === 'sales' || key === 'board') {
      if (threadHdName) threadHdName.textContent = key === 'sales' ? 'Sales room' : 'Board prep';
      if (threadHdAv) threadHdAv.innerHTML = agentFaceSvg('prospector', 'live');
      if (streamBody) {
        streamBody.innerHTML = `
          <div class="bubble-me">@Prospector who should we call before the 3 pm board check-in?</div>
          <div class="bubble-ag"><strong>Dev Anand</strong> at Tailspin Data (64 people). Two ops roles posted this week — scraping team roster in the Browser panel now.</div>
          <div class="inline-quote-card" style="padding:16px;">
            <strong style="display:block;margin-bottom:4px;">Every renewal this quarter · $1.06M a year</strong>
            <small style="color:var(--f-tx3);">31 renewals in HubSpot before Jan 15 · 31 started</small>
          </div>
        `;
      }
    } else {
      if (threadHdName) threadHdName.textContent = 'Prospector';
      if (threadHdAv) threadHdAv.innerHTML = agentFaceSvg('prospector', 'live');
      if (streamBody) {
        streamBody.innerHTML = `
          <div class="ag-persona-intro">${agentFaceSvg('prospector', 'live')}<h3>Prospector</h3><p>Finds leads and checks they fit · Made by Maya, October 2</p></div>
          <div class="bubble-me">Find 20 founders in Toronto running ops-heavy teams of 20 to 200. Skip anyone we’ve already emailed.</div>
          <div class="bubble-ag">On it. I’ll read each company’s team page and skip the 31 people already in HubSpot.</div>
          <div class="step-trace">46 steps · 12 of 20 found ›</div>
          <div class="bubble-ag"><strong>Dev Anand</strong> runs operations at Tailspin Data, 64 people. They posted two ops roles this week, so the timing is good. Adding Dev as number 12.</div>
        `;
      }
    }
  }

  renderAgentThread('prospector');

  document.querySelectorAll('[data-thread-pick]').forEach((btn) => {
    btn.addEventListener('click', () => renderAgentThread(btn.getAttribute('data-thread-pick')));
  });

  const takeoverBtn = document.getElementById('browser-takeover-btn');
  const prospectorCursor = document.getElementById('prospector-cursor');
  if (takeoverBtn) {
    takeoverBtn.addEventListener('click', () => {
      const manual = takeoverBtn.classList.toggle('is-manual');
      takeoverBtn.textContent = manual ? 'Hand back' : 'Take over';
      if (prospectorCursor) prospectorCursor.hidden = manual;
      showToast(manual ? 'You took over tailspindata.com/team' : 'Handed browser back to Prospector');
    });
  }

  const toggleBrowserPane = document.getElementById('toggle-browser-pane');
  const placesPane = document.getElementById('ag-places-pane');
  if (toggleBrowserPane && placesPane) {
    toggleBrowserPane.addEventListener('click', () => {
      placesPane.hidden = !placesPane.hidden;
    });
  }

  document.querySelectorAll('[data-place-tab]').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('[data-place-tab]').forEach((t) => t.classList.toggle('is-on', t === tab));
      if (tab.getAttribute('data-place-tab') === 'drafts') {
        openQuoteReviewDrawer(needsItems[0]);
      }
    });
  });

  const byokChipBtn = document.getElementById('byok-chip-btn');
  const byokPop = document.getElementById('byok-pop');
  if (byokChipBtn && byokPop) {
    byokChipBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      byokPop.hidden = !byokPop.hidden;
    });
    byokPop.addEventListener('click', (e) => {
      e.stopPropagation();
      const row = e.target.closest('[data-byok-model]');
      if (!row) return;
      document.querySelectorAll('[data-byok-model]').forEach((r) => r.classList.toggle('is-on', r === row));
      document.getElementById('byok-chip-lbl').textContent = row.getAttribute('data-byok-model');
      byokPop.hidden = true;
      showToast(`Model switched to ${row.getAttribute('data-byok-model')} (${row.getAttribute('data-byok-pct')} 5h left)`);
    });
  }

  const agChatForm = document.getElementById('ag-chat-form');
  const agChatInput = document.getElementById('ag-chat-input');
  if (agChatForm && agChatInput && streamBody) {
    agChatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = agChatInput.value.trim();
      if (!val) return;
      const b = document.createElement('div');
      b.className = 'bubble-me';
      b.textContent = val;
      streamBody.appendChild(b);
      agChatInput.value = '';
      const r = document.createElement('div');
      r.className = 'bubble-ag';
      r.textContent = 'Checked Brightfield’s Brain (HubSpot + Gmail). Added to your Canvas triage queue.';
      streamBody.appendChild(r);
      streamBody.scrollTop = streamBody.scrollHeight;
    });
  }

  /* ------------------------------------------------------------------------
     8. VIEW 3 · BRAIN SANKEY HIGHLIGHTING & VIEW 4 · ARTIFACTS FILTER
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-brain-area]').forEach((btn) => {
    const area = btn.getAttribute('data-brain-area');
    const highlight = () => {
      document.querySelectorAll('.sk-area').forEach((a) => {
        a.classList.toggle('is-lit', area === 'all' || a.getAttribute('data-brain-area') === area);
      });
      document.querySelectorAll('.sk-path').forEach((p) => {
        p.classList.toggle('is-lit', area === 'all' || p.getAttribute('data-sk') === area);
      });
    };
    btn.addEventListener('pointerenter', highlight);
    btn.addEventListener('click', highlight);
  });

  const brainAddSource = document.getElementById('brain-add-source-btn');
  const brainReviewBtn = document.getElementById('brain-review-btn');
  if (brainAddSource) brainAddSource.addEventListener('click', () => showToast('83 native connectors & custom MCP folders ready'));
  if (brainReviewBtn) brainReviewBtn.addEventListener('click', () => showToast('Opened 9 candidate Brain facts for verification'));

  /* Artifacts Kind Filter & Grid/List Switch */
  document.querySelectorAll('[data-art-filter]').forEach((chip) => {
    chip.addEventListener('click', () => {
      const kind = chip.getAttribute('data-art-filter');
      document.querySelectorAll('[data-art-filter]').forEach((c) => c.classList.toggle('is-on', c === chip));
      document.querySelectorAll('[data-art-kind]').forEach((tile) => {
        tile.hidden = kind !== 'all' && tile.getAttribute('data-art-kind') !== kind;
      });
    });
  });

  const artGrid = document.getElementById('artifacts-grid');
  document.querySelectorAll('[data-art-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-art-mode]').forEach((b) => b.classList.toggle('is-on', b === btn));
      if (artGrid) artGrid.classList.toggle('is-list', btn.getAttribute('data-art-mode') === 'list');
    });
  });

  if (artGrid) {
    artGrid.addEventListener('click', (e) => {
      const tile = e.target.closest('[data-art-title]');
      if (tile) showToast(`Opened artifact: ${tile.getAttribute('data-art-title')}`);
    });
  }

  /* ------------------------------------------------------------------------
     9. VIEW 5 · APPEARANCE CONTROLS & 53-WEEK OKLCH TOKEN HEATMAP
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-acc-set]').forEach((dot) => {
    dot.addEventListener('click', () => {
      document.querySelectorAll('[data-acc-set]').forEach((d) => d.classList.toggle('is-on', d === dot));
      if (appRoot) appRoot.setAttribute('data-accent', dot.getAttribute('data-acc-set'));
      showToast(`Accent updated`);
    });
  });

  document.querySelectorAll('[data-hue-set]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-hue-set]').forEach((b) => b.classList.toggle('is-on', b === btn));
      if (appRoot) appRoot.setAttribute('data-agent-hue', btn.getAttribute('data-hue-set'));
    });
  });

  document.querySelectorAll('[data-scale-set]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-scale-set]').forEach((b) => b.classList.toggle('is-on', b === btn));
      if (appRoot) appRoot.setAttribute('data-text-scale', btn.getAttribute('data-scale-set'));
    });
  });

  /* Build 53-week x 7-day (371 cells) OKLCH Heatmap */
  const heatmapEl = document.getElementById('oklch-heatmap');
  const heatmapReadout = document.getElementById('heatmap-readout');
  if (heatmapEl) {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const months = ['Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'];
    const cells = [];
    for (let w = 0; w < 53; w++) {
      for (let d = 0; d < 7; d++) {
        const seed = (w * 13 + d * 7 + (w > 34 ? 14 : 0)) % 19;
        const weekendDip = d >= 5 ? -2 : 0;
        const lvl = Math.max(0, Math.min(4, Math.floor((seed + (w / 20)) / 4.2) + weekendDip));
        const tokM = (0.15 + lvl * 0.44 + (w % 5) * 0.05).toFixed(2);
        const msgs = 18 + lvl * 38 + (w % 9);
        const mName = months[Math.min(11, Math.floor((w / 53) * 12))];
        cells.push(
          `<span class="hm-cell hm-l${lvl}" data-hm-info="${days[d]}, ${mName} W${w + 1} · ${tokM}M tokens · ${msgs} messages"></span>`
        );
      }
    }
    heatmapEl.innerHTML = cells.join('');
    heatmapEl.addEventListener('pointerover', (e) => {
      const cell = e.target.closest('[data-hm-info]');
      if (cell && heatmapReadout) heatmapReadout.textContent = cell.getAttribute('data-hm-info');
    });
  }

  /* Docs MCP Copy */
  const copyMcpBtn = document.getElementById('copy-mcp-btn');
  if (copyMcpBtn) {
    copyMcpBtn.addEventListener('click', () => {
      const pre = document.getElementById('mcp-code-pre');
      if (pre && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(pre.textContent).catch(() => {});
      }
      copyMcpBtn.textContent = '✓ Copied';
      showToast('Copied MCP server configuration');
      window.setTimeout(() => {
        copyMcpBtn.textContent = 'Copy';
      }, 1600);
    });
  }

  /* ------------------------------------------------------------------------
     10. NATIVE <DIALOG> ⌘K ASK-LINUS COMMAND PALETTE & GLOBAL DISMISS
     ------------------------------------------------------------------------ */
  const cmdDialog = document.getElementById('linus-cmd-dialog');
  const cmdInput = document.getElementById('cmd-input');
  const cmdList = document.getElementById('cmd-list');
  const cmdEscBtn = document.getElementById('cmd-esc-btn');

  const cmds = [
    { title: 'Canvas · Brightfield Executive CRM Triage & Gantt', hint: 'View 1', run: () => switchView('canvas') },
    { title: 'Agents & Browser · Prospector Live Lead Scraper', hint: 'View 2', run: () => switchView('agents') },
    { title: 'Brightfield’s Brain · 2,418 CRM Entities & Sankey', hint: 'View 3', run: () => switchView('brain') },
    { title: 'Artifacts · 16:10 Live Quotes, CSVs & Python', hint: 'View 4', run: () => switchView('artifacts') },
    { title: 'Appearance & 53-Week Token Activity Heatmap', hint: 'View 5', run: () => switchView('appearance') },
    { title: '3-Column Custom Documentation Shell', hint: 'View 6', run: () => switchView('docs') },
    { title: 'Look: Graphite (Neutral charcoal #1A1A1A)', hint: 'Theme', run: () => setLook('graphite', false) },
    { title: 'Look: Harbor (Cool slate #161A21)', hint: 'Theme', run: () => setLook('harbor', false) },
    { title: 'Look: Umber (Warm espresso #1B1815)', hint: 'Theme', run: () => setLook('umber', false) },
    { title: 'Look: Light (Warm paper #FAFAF8)', hint: 'Theme', run: () => setLook('light', false) },
    {
      title: 'Approve & send focused Needs-You quote',
      hint: 'One press',
      run: () => {
        switchView('canvas');
        if (needsItems[0]) approveNeedsItem(leadItemId || needsItems[0].id);
      }
    }
  ];

  let visibleCmds = cmds.slice();
  let cmdIdx = 0;

  function renderCmds() {
    if (!cmdList) return;
    const q = (cmdInput ? cmdInput.value : '').trim().toLowerCase();
    visibleCmds = cmds.filter((c) => !q || c.title.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q));
    if (cmdIdx >= visibleCmds.length) cmdIdx = 0;
    cmdList.innerHTML = visibleCmds.length
      ? visibleCmds
          .map(
            (c, i) =>
              `<li class="cmd-item ${i === cmdIdx ? 'is-on' : ''}" role="option" data-cmd-i="${i}"><span>${c.title}</span><small>${c.hint}</small></li>`
          )
          .join('')
      : '<li style="padding:12px;color:var(--f-tx3);font-size:13px;">Press Enter to ask Linus directly</li>';
  }

  function openCmd() {
    if (!cmdDialog) return;
    cmdIdx = 0;
    if (cmdInput) cmdInput.value = '';
    renderCmds();
    if (!cmdDialog.open) {
      if (typeof cmdDialog.showModal === 'function') cmdDialog.showModal();
      else cmdDialog.setAttribute('open', '');
    }
    if (cmdInput) cmdInput.focus();
  }

  function closeCmd() {
    if (!cmdDialog || !cmdDialog.open) return;
    if (typeof cmdDialog.close === 'function') cmdDialog.close();
    else cmdDialog.removeAttribute('open');
  }

  document.querySelectorAll('[data-open-cmd]').forEach((b) => b.addEventListener('click', openCmd));
  if (cmdEscBtn) cmdEscBtn.addEventListener('click', closeCmd);
  if (cmdDialog) {
    cmdDialog.addEventListener('click', (e) => {
      if (e.target === cmdDialog) closeCmd();
    });
  }
  if (cmdInput) {
    cmdInput.addEventListener('input', () => {
      cmdIdx = 0;
      renderCmds();
    });
  }
  if (cmdList) {
    cmdList.addEventListener('click', (e) => {
      const li = e.target.closest('[data-cmd-i]');
      if (!li) return;
      const item = visibleCmds[Number(li.getAttribute('data-cmd-i'))];
      closeCmd();
      if (item) item.run();
    });
  }

  document.addEventListener('click', () => {
    if (wsPop && !wsPop.hidden) wsPop.hidden = true;
    if (layoutPop && !layoutPop.hidden) layoutPop.hidden = true;
    if (byokPop && !byokPop.hidden) byokPop.hidden = true;
  });

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdDialog && cmdDialog.open) closeCmd();
      else openCmd();
      return;
    }
    if (e.key === 'Escape') {
      if (crmDrawer && !crmDrawer.hidden) crmDrawer.hidden = true;
      if (wsPop && !wsPop.hidden) wsPop.hidden = true;
      if (layoutPop && !layoutPop.hidden) layoutPop.hidden = true;
      if (byokPop && !byokPop.hidden) byokPop.hidden = true;
    }
    if (cmdDialog && cmdDialog.open) {
      if (e.key === 'ArrowDown' && visibleCmds.length) {
        e.preventDefault();
        cmdIdx = (cmdIdx + 1) % visibleCmds.length;
        renderCmds();
      } else if (e.key === 'ArrowUp' && visibleCmds.length) {
        e.preventDefault();
        cmdIdx = (cmdIdx - 1 + visibleCmds.length) % visibleCmds.length;
        renderCmds();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const chosen = visibleCmds[cmdIdx];
        const q = cmdInput ? cmdInput.value.trim() : '';
        closeCmd();
        if (chosen) chosen.run();
        else if (q) showToast(`Linus queued: "${q}"`);
      }
    }
  });
})();

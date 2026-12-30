/* ==========================================================================
   Agently Design System (02 · agently-precision) — assets/kit.js
   Interactive Crispness Deconstructor, 4-Look Theme Engine, Hardware Notch
   Approval Queue, Concentric Radius Visualizer, Optical Type Lab & Modals.
   ========================================================================== */

(function () {
  "use strict";

  /* ---------- Canonical :root CSS Tokens Export ---------- */
  const AGENTLY_ROOT_CSS = `:root {
  /* Fonts & Fractional Optical Variable Weights */
  --f-font: "Inter", "Inter Fallback", Inter, system-ui, sans-serif;
  --font-mono: "Geist Mono", ui-monospace, Menlo, monospace;
  --fw-regular: 400;
  --fw-italic: 420;
  --fw-chip: 450;
  --fw-ui: 500;
  --fw-app-med: 510;
  --fw-app-semi: 590;
  --fw-strong: 600;
  --fw-hero-bold: 640;

  /* Hardware-Notch Obsidian & Graphite Elevation Ladder */
  --g-notch: #000000;
  --f-wall: #09090C;
  --xg-stage-top: #0B0B0C;
  --g-hero: #0F0F10;
  --f-frame: #111111;
  --f-ground: #1A1A1A;
  --nf-card: #19191B;
  --sgm-surface: #1C1C1C;
  --f-card: #202020;
  --f-raise: #272727;
  --f-raise3: #303030;

  /* Inset Subpixel Hairlines & Translucent Fills */
  --f-fill: rgba(255, 255, 255, 0.035);
  --f-pane: rgba(255, 255, 255, 0.045);
  --f-fill2: rgba(255, 255, 255, 0.065);
  --f-sys: rgba(118, 118, 128, 0.24);
  --f-line0: rgba(255, 255, 255, 0.05);
  --f-line: rgba(255, 255, 255, 0.075);
  --f-sep: rgba(255, 255, 255, 0.09);
  --f-line2: rgba(255, 255, 255, 0.12);
  --g-nt-edge: rgba(255, 255, 255, 0.20);

  /* Anti-Halation Warm Chalk Ink & Monochrome Primary CTA */
  --f-tx: #F5F5F4;
  --f-tx-dim-hero: rgba(245, 245, 244, 0.60);
  --f-tx2: #DADAD7;
  --f-tx3: #9F9F9C;
  --f-tx4: #7C7C78;
  --f-inv: #F5F5F4;
  --f-inv-hover: #FFFFFF;
  --f-on-inv: #121212;
  --f-on-inv2: #6B6A66;

  /* Champagne-Amber Approval Signal & Luminous Aurora Accents */
  --f-ask: #E8BA8A;
  --f-ask-tint: rgba(232, 186, 138, 0.14);
  --sgm-mint: #2DFFAB;
  --sgm-sky: #7EC4FF;
  --sgm-pink: #FF7AB6;
  --sgm-ember: #FF6A2B;
  --g-sel: #2F6FEB;
  --ok: #8FBF9F;

  /* Concentric Radii (R_inner = R_outer - Padding) */
  --f-r-card: 28px;
  --f-r-tray: 22px;
  --f-r-win: 20px;
  --sgm-panel-r: 18px;
  --f-r-drawer: 16px;
  --f-r-row: 14px;
  --f-r-s: 12px;
  --sgm-tile-r: 10px;
  --sm-r-tile: 8px;
  --f-r-kbd: 6px;
  --f-r-pill: 999px;
}`;

  const AGENTLY_W3C_JSON = JSON.stringify(
    {
      $schema: "https://design-tokens.github.io/community-group/format/",
      system: "Agently Optical Crispness (02 · agently-precision)",
      stackVerdict: "0% third-party UI libraries · 100% bespoke semantic CSS modules",
      color: {
        notch: { $value: "#000000", $type: "color" },
        frame: { $value: "#111111", $type: "color" },
        ground: { $value: "#1A1A1A", $type: "color" },
        card: { $value: "#202020", $type: "color" },
        chalkPrimary: { $value: "#F5F5F4", $type: "color" },
        needsYouAmber: { $value: "#E8BA8A", $type: "color" },
        auroraMint: { $value: "#2DFFAB", $type: "color" },
        auroraRose: { $value: "#FF7AB6", $type: "color" }
      }
    },
    null,
    2
  );

  let copyMode = "var";
  let toastTimer = null;

  /* ---------- Instant Zero-Latency Toast + Clipboard ---------- */
  function showToast(message, codeText) {
    const toast = document.getElementById("ag-toast");
    const msgEl = document.getElementById("ag-toast-msg");
    const codeEl = document.getElementById("ag-toast-code");
    if (!toast || !msgEl || !codeEl) return;

    msgEl.textContent = message;
    if (codeText) {
      codeEl.textContent = codeText;
      codeEl.hidden = false;
    } else {
      codeEl.hidden = true;
    }

    toast.classList.add("is-visible");
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2400);
  }

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
    } catch (_) {
      /* ignore */
    }
    document.body.removeChild(ta);
  }

  function copyToClipboard(text, label, badge) {
    showToast(label || "Copied to clipboard", badge || text);
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
      return;
    }
    fallbackCopy(text);
  }

  /* ---------- Live 4-Look Appearance Switcher & Stage Lamp ---------- */
  function initLookAndLampSwitchers() {
    const lookBtns = document.querySelectorAll("[data-set-look]");
    const lookNames = {
      graphite: "Graphite (Neutral charcoal #1A1A1A)",
      harbor: "Harbor (Cool maritime slate #161A21)",
      umber: "Umber (Warm espresso #1B1815)",
      light: "Light (Alabaster paper #FAFAF8)"
    };

    lookBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const look = btn.getAttribute("data-set-look") || "graphite";
        if (look === "graphite") {
          document.documentElement.removeAttribute("data-look");
        } else {
          document.documentElement.setAttribute("data-look", look);
        }
        lookBtns.forEach((b) =>
          b.setAttribute("aria-pressed", String(b === btn))
        );
        showToast(`✓ Look: ${lookNames[look] || look}`, `data-look="${look}"`);
      });
    });

    /* Overhead Conic Stage Lamp Switcher */
    const heroEl = document.getElementById("stage-hero");
    const lampBtns = document.querySelectorAll("[data-lamp-mode]");
    lampBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.getAttribute("data-lamp-mode") || "tungsten";
        if (heroEl) heroEl.setAttribute("data-lamp", mode);
        lampBtns.forEach((b) =>
          b.setAttribute("aria-pressed", String(b === btn))
        );
      });
    });

    /* Hardware Notch Live Approval Queue */
    const notchQueue = [
      { agent: "Linus", task: "Send Rosa Bell the Larkspur quote", count: "3" },
      { agent: "Deal desk", task: "Approve Copperleaf 10% renewal discount", count: "2" },
      { agent: "Writer", task: "Publish v0.1.43 release note to Slack", count: "1" }
    ];
    let qIdx = 0;
    const approveNotchBtn = document.getElementById("btn-notch-approve");
    const notchAgentEl = document.getElementById("notch-live-agent");
    const notchTaskEl = document.getElementById("notch-live-task");
    const notchCountEl = document.getElementById("notch-live-count");

    if (approveNotchBtn) {
      approveNotchBtn.addEventListener("click", () => {
        const approvedTask = notchQueue[qIdx].task;
        qIdx = (qIdx + 1) % notchQueue.length;
        const next = notchQueue[qIdx];
        if (notchAgentEl) notchAgentEl.textContent = next.agent;
        if (notchTaskEl) notchTaskEl.textContent = next.task;
        if (notchCountEl) notchCountEl.textContent = next.count;
        showToast(`✓ Approved: ${approvedTask}`, "Queue → Next");
      });
    }
  }

  /* ---------- Swatch Copy System & Code Drawers ---------- */
  function initClipboardAndDrawers() {
    const modeBtns = document.querySelectorAll("[data-copy-format]");
    modeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        copyMode = btn.getAttribute("data-copy-format") || "var";
        modeBtns.forEach((b) => {
          b.setAttribute("aria-pressed", String(b === btn));
          b.classList.toggle("is-active", b === btn);
        });
        showToast(
          copyMode === "var"
            ? "Swatch copy format: CSS var()"
            : "Swatch copy format: Raw HEX / CSS",
          copyMode === "var" ? "var(--f-*)" : "#HEX"
        );
      });
    });

    document.querySelectorAll("[data-copy-var], [data-copy-raw]").forEach((el) => {
      el.addEventListener("click", () => {
        const v = el.getAttribute("data-copy-var");
        const raw = el.getAttribute("data-copy-raw");
        const name = el.getAttribute("data-token-name") || "Token";
        const val = copyMode === "raw" && raw ? raw : v || raw || "";
        copyToClipboard(val, `Copied ${name}`, val);
      });
    });

    const copyRootBtns = document.querySelectorAll("[data-export-root-css]");
    copyRootBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        copyToClipboard(
          AGENTLY_ROOT_CSS,
          "Copied Agently :root CSS tokens",
          "tokens.css"
        );
      });
    });

    const copyJsonBtn = document.getElementById("btn-export-w3c-json");
    if (copyJsonBtn) {
      copyJsonBtn.addEventListener("click", () => {
        copyToClipboard(
          AGENTLY_W3C_JSON,
          "Copied W3C DTCG JSON tokens",
          "design-tokens.json"
        );
      });
    }

    document.querySelectorAll("[data-copy-code]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-copy-code");
        const target = id ? document.getElementById(id) : null;
        if (!target) return;
        const label = btn.getAttribute("data-code-label") || "HTML snippet";
        copyToClipboard(target.textContent.trim(), `Copied ${label}`, "<html/>");
      });
    });

    document.querySelectorAll("[data-toggle-drawer]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-toggle-drawer");
        const drawer = id ? document.getElementById(id) : null;
        if (!drawer) return;
        const open = drawer.hasAttribute("hidden");
        if (open) {
          drawer.removeAttribute("hidden");
          btn.setAttribute("aria-expanded", "true");
        } else {
          drawer.setAttribute("hidden", "");
          btn.setAttribute("aria-expanded", "false");
        }
      });
    });
  }

  /* ---------- 01 · Interactive 7-Pillar Crispness Deconstructor ---------- */
  function initCrispnessDeconstructor() {
    document.querySelectorAll("[data-crisp-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const stageId = btn.getAttribute("data-crisp-toggle");
        const stage = stageId ? document.getElementById(stageId) : null;
        const readoutId = btn.getAttribute("data-crisp-readout");
        const readout = readoutId ? document.getElementById(readoutId) : null;
        if (!stage) return;

        const currentlyCrisp = btn.getAttribute("aria-pressed") === "true";
        const nextCrisp = !currentlyCrisp;
        btn.setAttribute("aria-pressed", String(nextCrisp));
        stage.classList.toggle("is-degraded", !nextCrisp);

        const labelSpan = btn.querySelector(".js-crisp-state");
        if (labelSpan) {
          labelSpan.textContent = nextCrisp
            ? "Agently Crisp ON"
            : "Stock Default (Off)";
        }
        if (readout) {
          readout.textContent = nextCrisp
            ? btn.getAttribute("data-formula-on") || ""
            : btn.getAttribute("data-formula-off") || "";
        }
      });
    });

    /* Toggle 3: Concentric Radius Geometry Visualizer (R_inner = R_outer - P) */
    const rSlider = document.getElementById("slider-r-outer");
    const pSlider = document.getElementById("slider-pad");
    const rOutVal = document.getElementById("val-r-outer");
    const pOutVal = document.getElementById("val-pad");
    const outerBox = document.getElementById("concentric-outer-box");
    const innerBox = document.getElementById("concentric-inner-box");
    const formulaOut = document.getElementById("concentric-formula-readout");
    const lockBtn = document.getElementById("btn-concentric-lock");

    let lockConcentric = true;

    function updateConcentric() {
      if (!rSlider || !pSlider || !outerBox || !innerBox) return;
      const rOuter = Number(rSlider.value);
      const pad = Number(pSlider.value);
      const rInner = lockConcentric ? Math.max(2, rOuter - pad) : rOuter;

      if (rOutVal) rOutVal.textContent = `${rOuter}px`;
      if (pOutVal) pOutVal.textContent = `${pad}px`;

      outerBox.style.borderRadius = `${rOuter}px`;
      outerBox.style.padding = `${pad}px`;
      innerBox.style.borderRadius = `${rInner}px`;

      if (formulaOut) {
        formulaOut.textContent = lockConcentric
          ? `Concentric Locked: R_outer (${rOuter}px) − Padding (${pad}px) = R_inner (${rInner}px)`
          : `Mismatched Pinch: R_outer (${rOuter}px) with R_inner (${rInner}px) → uneven corner thickness!`;
      }
    }

    if (rSlider) rSlider.addEventListener("input", updateConcentric);
    if (pSlider) pSlider.addEventListener("input", updateConcentric);

    if (lockBtn) {
      lockBtn.addEventListener("click", () => {
        lockConcentric = !lockConcentric;
        lockBtn.setAttribute("aria-pressed", String(lockConcentric));
        const span = lockBtn.querySelector(".js-crisp-state");
        if (span) {
          span.textContent = lockConcentric
            ? "Formula Locked ON"
            : "Mismatched Radii";
        }
        updateConcentric();
      });
    }

    document.querySelectorAll("[data-concentric-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const parts = (btn.getAttribute("data-concentric-preset") || "22,6").split(",");
        if (rSlider && pSlider) {
          rSlider.value = parts[0];
          pSlider.value = parts[1];
          lockConcentric = true;
          if (lockBtn) {
            lockBtn.setAttribute("aria-pressed", "true");
            const s = lockBtn.querySelector(".js-crisp-state");
            if (s) s.textContent = "Formula Locked ON";
          }
          updateConcentric();
        }
      });
    });

    updateConcentric();
  }

  /* ---------- 03 · Variable Inter + Geist Mono Optical Scale Playground ---------- */
  function initOpticalTypePlayground() {
    const stage = document.getElementById("type-lab-stage");
    const editable = document.getElementById("type-lab-editable");
    const readout = document.getElementById("type-lab-readout");
    const copyBtn = document.getElementById("btn-copy-optical-css");
    if (!stage || !editable || !readout) return;

    const presets = {
      numeral: {
        text: "$24 / mo · $1,060,000 ARR",
        font: "var(--f-font)",
        size: "var(--f-t-num)",
        weight: "500",
        tracking: "-0.05em",
        leading: "1.0",
        inverted: false,
        tabular: true,
        label: "112px Pricing Numeral"
      },
      h1: {
        text: "Agents scale. Now you do too.",
        font: "var(--f-font)",
        size: "var(--f-t-h1)",
        weight: "500",
        tracking: "-0.045em",
        leading: "1.05",
        inverted: false,
        tabular: false,
        label: "89.28px Display H1"
      },
      h2: {
        text: "You only see what needs a person.",
        font: "var(--f-font)",
        size: "var(--f-t-h2)",
        weight: "500",
        tracking: "-0.04em",
        leading: "1.05",
        inverted: false,
        tabular: false,
        label: "64px Section Display H2"
      },
      quote: {
        text: "“Every background check, renewal brief, and CRM update happens on its own—only the call that needs human judgment lands in the notch.”",
        font: "var(--f-font)",
        size: "var(--f-t-quote)",
        weight: "500",
        tracking: "-0.025em",
        leading: "1.2",
        inverted: true,
        tabular: false,
        label: "30px Inverted Pull-Quote (#F5F5F4 card)"
      },
      appui: {
        text: "Good afternoon, Maya. 6 decisions need you · 31 handled today · 88% Claude Max quota",
        font: "var(--f-font)",
        size: "var(--f-t-ui)",
        weight: "510",
        tracking: "-0.01em",
        leading: "1.45",
        inverted: false,
        tabular: true,
        label: "14px Fractional 510 App UI"
      },
      mono: {
        text: "npx @agently/mcp-bridge connect --workspace brightfield --shortcut Cmd+K",
        font: "var(--font-mono)",
        size: "var(--f-t-ui)",
        weight: "400",
        tracking: "0em",
        leading: "1.6",
        inverted: false,
        tabular: true,
        label: "14px Geist Mono CLI & <kbd>"
      }
    };

    let activeKey = "h1";
    let customWeight = "500";

    function renderType() {
      const p = presets[activeKey];
      editable.style.fontFamily = p.font;
      editable.style.fontSize = p.size;
      editable.style.fontWeight = customWeight;
      editable.style.letterSpacing = p.tracking;
      editable.style.lineHeight = p.leading;
      editable.classList.toggle("tabular-nums", p.tabular);
      stage.classList.toggle("is-inverted-quote", p.inverted);

      readout.textContent = `${p.label} · weight ${customWeight} · tracking ${p.tracking} · leading ${p.leading} · opsz auto`;
    }

    document.querySelectorAll("[data-optical-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-optical-preset") || "h1";
        if (!presets[key]) return;
        activeKey = key;
        customWeight = presets[key].weight;
        editable.textContent = presets[key].text;

        document.querySelectorAll("[data-optical-preset]").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
          b.setAttribute("aria-pressed", String(b === btn));
        });
        document.querySelectorAll("[data-optical-weight]").forEach((w) => {
          const match = w.getAttribute("data-optical-weight") === customWeight;
          w.classList.toggle("is-active", match);
          w.setAttribute("aria-pressed", String(match));
        });
        renderType();
      });
    });

    document.querySelectorAll("[data-optical-weight]").forEach((btn) => {
      btn.addEventListener("click", () => {
        customWeight = btn.getAttribute("data-optical-weight") || "500";
        document.querySelectorAll("[data-optical-weight]").forEach((w) => {
          w.classList.toggle("is-active", w === btn);
          w.setAttribute("aria-pressed", String(w === btn));
        });
        renderType();
      });
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const p = presets[activeKey];
        const css = `font-family: ${p.font};\nfont-size: ${p.size};\nfont-weight: ${customWeight};\nline-height: ${p.leading};\nletter-spacing: ${p.tracking};\nfont-optical-sizing: auto;\n-webkit-font-smoothing: antialiased;`;
        copyToClipboard(css, `Copied ${p.label} CSS`, `wght ${customWeight}`);
      });
    }

    renderType();
  }

  /* ---------- 04 · Interactive Component Specimens ---------- */
  function initComponentSpecimens() {
    /* Frosted "Needs you" Tray Interactive One-Press Approvals */
    const trayCountEl = document.getElementById("tray-pending-count");
    const trayDoneEl = document.getElementById("tray-done-count");
    const resetTrayBtn = document.getElementById("btn-reset-tray");
    let doneBase = 188;

    function syncTrayCounts() {
      const remaining = document.querySelectorAll(
        ".nl-row:not(.is-approved)"
      ).length;
      if (trayCountEl) trayCountEl.textContent = String(remaining);
      if (trayDoneEl) {
        trayDoneEl.textContent = `${4} working · ${doneBase + (3 - remaining)} done on their own`;
      }
    }

    document.querySelectorAll("[data-approve-row]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const row = btn.closest(".nl-row");
        if (!row || row.classList.contains("is-approved")) return;
        row.classList.add("is-approved");
        row.classList.remove("nl-row--lit");
        btn.textContent = "✓ Sent";
        btn.disabled = true;
        syncTrayCounts();
        showToast("✓ Approved in one press", "Moved to Handled");
      });
    });

    if (resetTrayBtn) {
      resetTrayBtn.addEventListener("click", () => {
        document.querySelectorAll(".nl-row").forEach((row, idx) => {
          row.classList.remove("is-approved");
          row.classList.toggle("nl-row--lit", idx === 0);
          const b = row.querySelector("[data-approve-row]");
          if (b) {
            b.textContent = "Approve";
            b.disabled = false;
          }
        });
        syncTrayCounts();
      });
    }

    /* BYOK Quota Selector & Opus 5.5 Model Chip */
    const modelChipText = document.getElementById("composer-model-label");
    const byokOpts = document.querySelectorAll("[data-byok-model]");
    byokOpts.forEach((opt) => {
      opt.addEventListener("click", () => {
        const model = opt.getAttribute("data-byok-model") || "Opus 5.5";
        byokOpts.forEach((o) => o.classList.toggle("is-selected", o === opt));
        if (modelChipText) modelChipText.textContent = model;
        showToast(`Switched BYOK subscription to ${model}`, "0 markup credits");
      });
    });

    const composerForm = document.getElementById("byok-composer-form");
    const composerInput = document.getElementById("byok-composer-input");
    if (composerForm && composerInput) {
      composerForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const q = composerInput.value.trim() || "Summarize Q1 renewals";
        const model = modelChipText ? modelChipText.textContent : "Opus 5.5";
        showToast(`Linus running on ${model}`, q);
        composerInput.value = "";
      });
    }

    /* Generative UI Dot-Matrix Column Inspector */
    const dotCols = document.querySelectorAll("[data-dot-week]");
    const dotReadout = document.getElementById("dot-matrix-readout");
    dotCols.forEach((col) => {
      col.addEventListener("click", () => {
        dotCols.forEach((c) => c.classList.toggle("is-active", c === col));
        if (dotReadout) {
          dotReadout.textContent =
            col.getAttribute("data-dot-summary") || "";
        }
      });
    });

    /* Concentric Newsletter Pill Form */
    const briefForm = document.getElementById("brief-newsletter-form");
    const briefInput = document.getElementById("brief-newsletter-email");
    const briefBtn = document.getElementById("brief-newsletter-btn");
    if (briefForm && briefInput && briefBtn) {
      briefForm.addEventListener("submit", (e) => {
        e.preventDefault();
        briefBtn.textContent = "✓ Subscribed";
        showToast(
          "Subscribed to The Brief",
          briefInput.value.trim() || "team@brightfield.co"
        );
      });
    }

    /* Native <dialog> Modal */
    const dialog = document.getElementById("ag-native-dialog");
    const openDialogBtn = document.getElementById("btn-open-native-dialog");
    const closeDialogBtns = document.querySelectorAll("[data-close-dialog]");

    if (dialog && openDialogBtn) {
      openDialogBtn.addEventListener("click", () => {
        if (typeof dialog.showModal === "function") {
          dialog.showModal();
        } else {
          dialog.setAttribute("open", "");
        }
      });

      dialog.addEventListener("click", (e) => {
        if (e.target === dialog) dialog.close();
      });
    }

    closeDialogBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        if (dialog && typeof dialog.close === "function") {
          dialog.close();
        } else if (dialog) {
          dialog.removeAttribute("open");
        }
      });
    });
  }

  /* ---------- 07 · Brightfield CRM & Gantt Interactive Primitives ---------- */
  function initBrightfieldCrmPrimitives() {
    /* 7A: Single-Box Amber Lead Focus Transfer & Live Approve */
    const crmRows = document.querySelectorAll("[data-crm-triage-row]");
    const crmCountBadge = document.getElementById("crm-needs-count");

    function updateCrmNeedsCount() {
      const openRows = document.querySelectorAll(
        "[data-crm-triage-row]:not(.is-resolved)"
      );
      if (crmCountBadge) crmCountBadge.textContent = String(openRows.length);
    }

    crmRows.forEach((row) => {
      row.addEventListener("click", (e) => {
        if (e.target.closest("[data-crm-approve]") || e.target.closest("[data-crm-review]")) {
          return;
        }
        crmRows.forEach((r) => r.classList.toggle("is-lead", r === row));
      });
    });

    document.querySelectorAll("[data-crm-approve]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const row = btn.closest("[data-crm-triage-row]");
        if (!row) return;
        const titleEl = row.querySelector(".crm-li__title");
        const taskName = titleEl ? titleEl.textContent : "Decision";
        row.classList.add("is-resolved");
        row.classList.remove("is-lead");

        const nextOpen = document.querySelector(
          "[data-crm-triage-row]:not(.is-resolved)"
        );
        if (nextOpen) nextOpen.classList.add("is-lead");
        updateCrmNeedsCount();
        showToast(`✓ Dispatched: ${taskName}`, "Moved to Handled");
      });
    });

    document.querySelectorAll("[data-crm-review]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const dialog = document.getElementById("ag-native-dialog");
        if (dialog && typeof dialog.showModal === "function") {
          dialog.showModal();
        }
      });
    });

    const resetCrmBtn = document.getElementById("btn-reset-crm-triage");
    if (resetCrmBtn) {
      resetCrmBtn.addEventListener("click", () => {
        crmRows.forEach((r, idx) => {
          r.classList.remove("is-resolved");
          r.classList.toggle("is-lead", idx === 0);
        });
        updateCrmNeedsCount();
      });
    }

    /* 7B: Stepped 12-Bar Revenue Chart Month Scrubbing */
    const revCols = document.querySelectorAll("[data-rev-month]");
    const revNumEl = document.getElementById("crm-rev-num");
    const revSubEl = document.getElementById("crm-rev-sub");
    revCols.forEach((col) => {
      const activate = () => {
        revCols.forEach((c) => c.classList.toggle("is-peak", c === col));
        if (revNumEl) revNumEl.textContent = col.getAttribute("data-rev-val") || "$84.2k";
        if (revSubEl) revSubEl.textContent = col.getAttribute("data-rev-month") || "October revenue";
      };
      col.addEventListener("mouseenter", activate);
      col.addEventListener("click", activate);
    });

    /* 7C: Gantt Swimlane Agent Colours Toggle */
    const ganttBoard = document.getElementById("crm-gantt-board");
    const ganttHueBtn = document.getElementById("btn-toggle-gantt-hue");
    if (ganttBoard && ganttHueBtn) {
      ganttHueBtn.addEventListener("click", () => {
        const isOn = ganttBoard.getAttribute("data-hue") === "on";
        const next = !isOn;
        ganttBoard.setAttribute("data-hue", next ? "on" : "off");
        ganttHueBtn.setAttribute("aria-pressed", String(next));
        ganttHueBtn.textContent = next ? "Agent colours: Their own" : "Agent colours: Monochrome";
      });
    }

    /* 7D: 53-Week x 7-Day OKLCH Token Activity Heatmap Generator */
    const hmMatrix = document.getElementById("crm-heatmap-matrix");
    const hmReadout = document.getElementById("crm-heatmap-readout");
    if (hmMatrix) {
      const months = ["Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"];
      const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
      const frag = document.createDocumentFragment();

      for (let w = 0; w < 53; w++) {
        for (let d = 0; d < 7; d++) {
          const dot = document.createElement("button");
          dot.type = "button";
          dot.className = "hm-dot";

          /* Ramp density smoothly toward Q3/Q4 weeks like crm-09 screenshot */
          const seed = (w * 17 + d * 31) % 19;
          let lv = 0;
          if (w > 34 && seed > 4) lv = seed > 14 ? 4 : seed > 10 ? 3 : 2;
          else if (w > 18 && seed > 7) lv = seed > 15 ? 3 : 1;
          else if (seed > 13) lv = 1;
          if (d >= 5 && lv > 1) lv -= 1; // quieter weekends

          const isPeak = w === 49 && d === 2; // Wed, Oct 14 peak day!
          if (isPeak) {
            lv = 4;
            dot.classList.add("is-peak-day");
          }
          if (lv > 0) dot.setAttribute("data-lv", String(lv));

          const mName = months[Math.min(11, Math.floor((w / 53) * 12))];
          const dayNum = ((w * 7 + d) % 28) + 1;
          const tokStr = isPeak
            ? "2.0M tokens · 184 messages · Ledger & 2 more"
            : lv === 0
            ? "120K tokens · 14 messages"
            : `${(lv * 0.44 + 0.2).toFixed(1)}M tokens · ${lv * 38 + 19} messages`;
          const summary = isPeak
            ? `Wed, Oct 14 (Peak) · ${tokStr}`
            : `${days[d]}, ${mName} ${dayNum} · ${tokStr}`;

          dot.setAttribute("aria-label", summary);
          const show = () => {
            if (hmReadout) hmReadout.textContent = summary;
          };
          dot.addEventListener("mouseenter", show);
          dot.addEventListener("focus", show);
          dot.addEventListener("click", show);
          frag.appendChild(dot);
        }
      }
      hmMatrix.appendChild(frag);
    }
  }

  /* ---------- Sticky Subnav Height Sync & Scroll-Spy ---------- */
  function initStickyAndScrollSpy() {
    const switcher = document.querySelector(".suite-switcher");
    const subnavWrap = document.querySelector(".lab-subnav-wrap");
    if (switcher && subnavWrap) {
      const syncTop = () => {
        subnavWrap.style.top = `${switcher.offsetHeight}px`;
      };
      syncTop();
      if ("ResizeObserver" in window) {
        new ResizeObserver(syncTop).observe(switcher);
      } else {
        window.addEventListener("resize", syncTop);
      }
    }

    const pills = document.querySelectorAll(".lab-jump-pill[href^='#']");
    const targets = Array.from(pills)
      .map((p) => document.getElementById(p.getAttribute("href").slice(1)))
      .filter(Boolean);

    if ("IntersectionObserver" in window && targets.length) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const hash = "#" + entry.target.id;
              pills.forEach((p) =>
                p.classList.toggle("is-active", p.getAttribute("href") === hash)
              );
            }
          });
        },
        { rootMargin: "-25% 0px -62% 0px", threshold: 0.05 }
      );
      targets.forEach((t) => io.observe(t));
    }
  }

  /* ---------- Boot ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    initLookAndLampSwitchers();
    initClipboardAndDrawers();
    initCrispnessDeconstructor();
    initOpticalTypePlayground();
    initComponentSpecimens();
    initBrightfieldCrmPrimitives();
    initStickyAndScrollSpy();
  });
})();

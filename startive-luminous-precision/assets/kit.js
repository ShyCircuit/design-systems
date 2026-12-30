/* ==========================================================================
   Startive Design System & UI Component Laboratory — assets/kit.js
   Interactive clipboard system, typography playground, code drawers,
   data visualization scrubbing, segmented tabs, accordions, and modal.
   ========================================================================== */

(function () {
  "use strict";

  /* ---------- Canonical :root CSS Export Payload ---------- */
  const ROOT_CSS_EXPORT = `:root {
  /* Brand Palette — Startive Luminous Precision */
  --color-brand-primary: #2076FA;
  --color-brand-primary-hover: #1763DB;
  --color-brand-primary-active: #1050B8;
  --color-brand-sky: #5FA0FF;
  --color-brand-glow: #8AB9FF;
  --color-brand-tint: #EAF2FF;
  --color-brand-tint-subtle: #F3F7FD;
  --color-brand-50: #EFF6FF;
  --color-brand-100: #DBEAFE;
  --color-brand-200: #BFDBFE;
  --color-brand-300: #93C5FD;
  --color-brand-400: #5FA0FF;
  --color-brand-500: #2076FA;
  --color-brand-600: #1763DB;
  --color-brand-700: #124FB3;
  --color-brand-800: #0F3E8C;
  --color-brand-900: #0B2B63;

  /* Surfaces, Glass & Obsidian Ink */
  --color-surface-white: #FFFFFF;
  --color-surface-canvas: #F6F9FC;
  --color-surface-ice: #F1F6FD;
  --color-surface-muted: #ECEFF4;
  --color-surface-glass: rgba(255, 255, 255, 0.72);
  --color-surface-glass-bezel: rgba(255, 255, 255, 0.52);
  --color-ink-primary: #010514;
  --color-ink-secondary: #334155;
  --color-ink-muted: #64748B;
  --color-ink-subtle: #94A3B8;
  --color-ink-on-brand: #FFFFFF;
  --color-border-subtle: #E6ECF5;
  --color-border-default: #D5E0F0;
  --color-border-brand: rgba(32, 118, 250, 0.24);
  --color-border-glass: rgba(255, 255, 255, 0.85);

  /* Semantic Status */
  --color-success: #5FB85F;
  --color-success-bg: rgba(95, 184, 95, 0.14);
  --color-danger: #F83129;
  --color-danger-bg: rgba(248, 49, 41, 0.12);
  --color-warning: #F59E0B;
  --color-warning-bg: rgba(245, 158, 11, 0.14);

  /* Atmospheric Gradients */
  --gradient-hero-mesh: radial-gradient(120% 80% at 15% 15%, rgba(168, 206, 255, 0.55) 0%, rgba(255, 255, 255, 0) 55%), radial-gradient(100% 80% at 85% 20%, rgba(154, 198, 255, 0.50) 0%, rgba(255, 255, 255, 0) 55%), linear-gradient(180deg, #E8F1FF 0%, #F5F9FF 52%, #FFFFFF 100%);
  --gradient-feature-active: linear-gradient(165deg, #2076FA 0%, #4D94FF 58%, #82B5FF 100%);
  --gradient-cta-primary: linear-gradient(180deg, #6EA8FF 0%, #2076FA 100%);
  --gradient-headline-fade: linear-gradient(90deg, #6E7787 0%, #010514 22%, #010514 78%, #6E7787 100%);

  /* SF Pro Display Optical Typography */
  --font-sans: -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Inter", "Plus Jakarta Sans", system-ui, sans-serif;
  --font-mono: "SF Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  --text-display-xl: clamp(2.75rem, 5.2vw, 4.25rem);
  --text-display-lg: clamp(2.25rem, 4vw, 3.25rem);
  --text-heading-lg: clamp(1.75rem, 2.8vw, 2.375rem);
  --text-heading-md: clamp(1.25rem, 1.8vw, 1.5rem);
  --text-heading-sm: 1.125rem;
  --text-body-lg: 1.0625rem;
  --text-body: 0.9375rem;
  --text-body-sm: 0.8125rem;
  --text-caption: 0.75rem;

  /* Radii, Blue-Tinted Shadows & Motion */
  --radius-xs: 6px;
  --radius-sm: 10px;
  --radius-md: 14px;
  --radius-lg: 20px;
  --radius-xl: 24px;
  --radius-2xl: 32px;
  --radius-pill: 9999px;
  --shadow-xs: 0 1px 2px rgba(1, 5, 20, 0.04);
  --shadow-card: 0 8px 28px -6px rgba(15, 45, 110, 0.06), 0 2px 6px -1px rgba(1, 5, 20, 0.03);
  --shadow-card-hover: 0 18px 42px -10px rgba(32, 118, 250, 0.14), 0 4px 12px -2px rgba(1, 5, 20, 0.05);
  --shadow-cta-blue: 0 10px 24px -6px rgba(32, 118, 250, 0.45), inset 0 1px 1px rgba(255, 255, 255, 0.55);
  --shadow-hero-frame: 0 32px 80px -16px rgba(23, 78, 178, 0.18), 0 8px 24px -6px rgba(1, 5, 20, 0.06);
  --shadow-floating-pill: 0 10px 30px -8px rgba(15, 45, 110, 0.08), 0 1px 3px rgba(1, 5, 20, 0.04);
  --blur-glass: blur(18px) saturate(160%);
  --ease-spring: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-out-quick: cubic-bezier(0.16, 1, 0.3, 1);
  --duration-fast: 140ms;
  --duration-normal: 260ms;
  --duration-slow: 420ms;
  --container-max: 1200px;
}`;

  const W3C_JSON_SUMMARY = JSON.stringify(
    {
      $schema: "https://design-tokens.github.io/community-group/format/",
      system: "Startive Luminous Precision v1.0",
      color: {
        brand: { primary: { $value: "#2076FA", $type: "color" } },
        surface: {
          white: { $value: "#FFFFFF", $type: "color" },
          ice: { $value: "#F1F6FD", $type: "color" }
        },
        ink: { primary: { $value: "#010514", $type: "color" } },
        semantic: {
          success: { $value: "#5FB85F", $type: "color" },
          danger: { $value: "#F83129", $type: "color" }
        }
      },
      typography: {
        fontFamily: { $value: "SF Pro Display", $type: "fontFamily" }
      }
    },
    null,
    2
  );

  /* ---------- State ---------- */
  let copyMode = "var"; // "var" or "hex"
  let toastTimer = null;

  /* ---------- Clipboard + Toast Helper ---------- */
  function showToast(label, codeValue) {
    const toast = document.getElementById("kit-toast");
    const toastText = document.getElementById("kit-toast-text");
    const toastCode = document.getElementById("kit-toast-code");
    if (!toast || !toastText || !toastCode) return;

    toastText.textContent = label;
    if (codeValue) {
      toastCode.textContent = codeValue;
      toastCode.hidden = false;
    } else {
      toastCode.hidden = true;
    }

    toast.classList.add("is-visible");
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2400);
  }

  function copyToClipboard(text, label, badgeText) {
    showToast(label || "Copied to clipboard", badgeText || text);

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).catch(() => {
        fallbackExecCopy(text);
      });
      return;
    }
    fallbackExecCopy(text);
  }

  function fallbackExecCopy(text) {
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
      /* fallback silent */
    }
    document.body.removeChild(ta);
  }

  /* ---------- Copy Mode Switcher (CSS var() vs Raw HEX/Value) ---------- */
  function initCopyMode() {
    const modeBtns = document.querySelectorAll("[data-copy-mode]");
    modeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        copyMode = btn.getAttribute("data-copy-mode") || "var";
        modeBtns.forEach((b) =>
          b.setAttribute("aria-pressed", String(b === btn))
        );
        showToast(
          copyMode === "var"
            ? "Swatch click mode: CSS var()"
            : "Swatch click mode: Raw HEX / CSS",
          copyMode === "var" ? "var(--token)" : "#HEX"
        );
      });
    });

    /* Swatch Click-to-Copy */
    document.querySelectorAll("[data-copy-var], [data-copy-hex]").forEach((el) => {
      el.addEventListener("click", () => {
        const cssVar = el.getAttribute("data-copy-var");
        const rawVal = el.getAttribute("data-copy-hex");
        const tokenName = el.getAttribute("data-token-label") || "Token";
        const chosen =
          copyMode === "hex" && rawVal
            ? rawVal
            : cssVar || rawVal || "";
        copyToClipboard(chosen, `Copied ${tokenName}`, chosen);
      });
    });

    /* Hero Export Buttons */
    const copyRootBtn = document.getElementById("btn-copy-root-css");
    if (copyRootBtn) {
      copyRootBtn.addEventListener("click", () => {
        copyToClipboard(
          ROOT_CSS_EXPORT,
          "Copied full :root CSS tokens",
          "70 CSS variables"
        );
      });
    }

    const copyRootFooterBtn = document.getElementById("btn-copy-root-footer");
    if (copyRootFooterBtn) {
      copyRootFooterBtn.addEventListener("click", () => {
        copyToClipboard(
          ROOT_CSS_EXPORT,
          "Copied full :root CSS tokens",
          "70 CSS variables"
        );
      });
    }

    const copyJsonBtn = document.getElementById("btn-copy-w3c-json");
    if (copyJsonBtn) {
      copyJsonBtn.addEventListener("click", () => {
        copyToClipboard(
          W3C_JSON_SUMMARY,
          "Copied W3C DTCG JSON summary",
          "design-tokens.json"
        );
      });
    }
  }

  /* ---------- Component "Copy HTML" & Collapsible Code Drawers ---------- */
  function initCodeDrawersAndCopy() {
    document.querySelectorAll("[data-copy-target]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.getAttribute("data-copy-target");
        const codeEl = targetId ? document.getElementById(targetId) : null;
        if (!codeEl) return;
        const snippet = codeEl.textContent.trim();
        const label = btn.getAttribute("data-copy-label") || "HTML snippet";
        copyToClipboard(snippet, `Copied ${label}`, "<markup>");
      });
    });

    document.querySelectorAll("[data-drawer-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const drawerId = btn.getAttribute("data-drawer-toggle");
        const drawer = drawerId ? document.getElementById(drawerId) : null;
        if (!drawer) return;
        const isHidden = drawer.hasAttribute("hidden");
        if (isHidden) {
          drawer.removeAttribute("hidden");
          btn.setAttribute("aria-expanded", "true");
        } else {
          drawer.setAttribute("hidden", "");
          btn.setAttribute("aria-expanded", "false");
        }
      });
    });
  }

  /* ---------- 02 · Interactive Typography Playground ---------- */
  function initTypographyPlayground() {
    const editable = document.getElementById("type-live-editable");
    const readout = document.getElementById("type-live-readout");
    const copyRuleBtn = document.getElementById("btn-copy-type-rule");
    if (!editable || !readout) return;

    const scaleMap = {
      "display-xl": {
        sizeVar: "var(--text-display-xl)",
        leading: "1.06",
        tracking: "-0.035em",
        label: "Display XL"
      },
      "display-lg": {
        sizeVar: "var(--text-display-lg)",
        leading: "1.10",
        tracking: "-0.03em",
        label: "Display LG"
      },
      "heading-lg": {
        sizeVar: "var(--text-heading-lg)",
        leading: "1.16",
        tracking: "-0.025em",
        label: "Heading LG"
      },
      "body-lg": {
        sizeVar: "var(--text-body-lg)",
        leading: "1.60",
        tracking: "-0.005em",
        label: "Body LG"
      }
    };

    let currentScale = "display-xl";
    let currentWeight = "500";
    let isDualTone = true;
    let isItalic = false;
    let isTabular = false;

    function applyTypeState() {
      const cfg = scaleMap[currentScale];
      editable.style.fontSize = cfg.sizeVar;
      editable.style.lineHeight = cfg.leading;
      editable.style.letterSpacing = cfg.tracking;
      editable.style.fontWeight = currentWeight;
      editable.classList.toggle("is-dual-tone", isDualTone);
      editable.classList.toggle("is-editorial-italic", isItalic);
      editable.classList.toggle("tabular-nums", isTabular);

      readout.textContent = `${cfg.label} · weight ${currentWeight} · tracking ${cfg.tracking} · leading ${cfg.leading}${isDualTone ? " · dual-tone fade" : ""}${isTabular ? " · tabular-nums" : ""}`;
    }

    document.querySelectorAll("[data-type-scale]").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentScale = btn.getAttribute("data-type-scale") || "display-xl";
        document.querySelectorAll("[data-type-scale]").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
          b.setAttribute("aria-pressed", String(b === btn));
        });
        applyTypeState();
      });
    });

    document.querySelectorAll("[data-type-weight]").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentWeight = btn.getAttribute("data-type-weight") || "500";
        document.querySelectorAll("[data-type-weight]").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
          b.setAttribute("aria-pressed", String(b === btn));
        });
        applyTypeState();
      });
    });

    const dualBtn = document.getElementById("toggle-dual-tone");
    if (dualBtn) {
      dualBtn.addEventListener("click", () => {
        isDualTone = !isDualTone;
        dualBtn.setAttribute("aria-pressed", String(isDualTone));
        applyTypeState();
      });
    }

    const italicBtn = document.getElementById("toggle-editorial-italic");
    if (italicBtn) {
      italicBtn.addEventListener("click", () => {
        isItalic = !isItalic;
        italicBtn.setAttribute("aria-pressed", String(isItalic));
        applyTypeState();
      });
    }

    const tabBtn = document.getElementById("toggle-tabular-nums");
    if (tabBtn) {
      tabBtn.addEventListener("click", () => {
        isTabular = !isTabular;
        tabBtn.setAttribute("aria-pressed", String(isTabular));
        applyTypeState();
      });
    }

    document.querySelectorAll("[data-type-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        editable.textContent = btn.getAttribute("data-type-preset") || "";
      });
    });

    if (copyRuleBtn) {
      copyRuleBtn.addEventListener("click", () => {
        const cfg = scaleMap[currentScale];
        const cssRule = `font-family: var(--font-sans);\nfont-size: ${cfg.sizeVar};\nfont-weight: ${currentWeight};\nline-height: ${cfg.leading};\nletter-spacing: ${cfg.tracking};${isDualTone ? "\nbackground: var(--gradient-headline-fade);\n-webkit-background-clip: text;\nbackground-clip: text;\n-webkit-text-fill-color: transparent;" : ""}`;
        copyToClipboard(cssRule, "Copied SF Pro Display CSS rule", cfg.label);
      });
    }

    /* Live Tabular Financial Numeral Nudge Demo */
    let baseAmount = 342323.44;
    const tabularLiveEl = document.getElementById("tabular-live-amount");
    const nudgeBtn = document.getElementById("btn-nudge-amount");
    if (tabularLiveEl && nudgeBtn) {
      nudgeBtn.addEventListener("click", () => {
        baseAmount += 1254.37;
        tabularLiveEl.textContent =
          "$" +
          baseAmount.toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
          });
      });
    }

    applyTypeState();
  }

  /* ---------- 04 · Interactive Controls (Follow, Carousel, Switches, Dropdown, Tabs, Search ⌘K) ---------- */
  function initInteractiveControls() {
    /* + Follow editorial pill toggle */
    const followBtn = document.getElementById("btn-follow-demo");
    if (followBtn) {
      followBtn.addEventListener("click", () => {
        const pressed = followBtn.getAttribute("aria-pressed") === "true";
        const next = !pressed;
        followBtn.setAttribute("aria-pressed", String(next));
        const labelEl = followBtn.querySelector(".js-follow-label");
        const iconEl = followBtn.querySelector(".js-follow-icon");
        if (labelEl) labelEl.textContent = next ? "Following" : "Follow";
        if (iconEl) iconEl.textContent = next ? "✓" : "+";
      });
    }

    /* Carousel Square Nav Pair (< / >) */
    let slideIdx = 1;
    const slideTotal = 3;
    const slideBadge = document.getElementById("carousel-demo-count");
    const prevBtn = document.getElementById("carousel-demo-prev");
    const nextBtn = document.getElementById("carousel-demo-next");
    function updateCarouselBadge() {
      if (slideBadge) slideBadge.textContent = `${slideIdx} / ${slideTotal}`;
    }
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        slideIdx = slideIdx <= 1 ? slideTotal : slideIdx - 1;
        updateCarouselBadge();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        slideIdx = slideIdx >= slideTotal ? 1 : slideIdx + 1;
        updateCarouselBadge();
      });
    }

    /* Switches */
    document.querySelectorAll('.ui-switch[role="switch"]').forEach((sw) => {
      sw.addEventListener("click", () => {
        const checked = sw.getAttribute("aria-checked") === "true";
        sw.setAttribute("aria-checked", String(!checked));
      });
    });

    /* Dropdown Filter Pills ("This Month ▾") */
    document.querySelectorAll("[data-dropdown]").forEach((wrap) => {
      const trigger = wrap.querySelector("[data-dropdown-trigger]");
      const menu = wrap.querySelector("[data-dropdown-menu]");
      const labelSpan = wrap.querySelector("[data-dropdown-label]");
      if (!trigger || !menu) return;

      trigger.addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = !menu.hasAttribute("hidden");
        document.querySelectorAll("[data-dropdown-menu]").forEach((m) =>
          m.setAttribute("hidden", "")
        );
        if (!isOpen) {
          menu.removeAttribute("hidden");
          trigger.setAttribute("aria-expanded", "true");
        } else {
          trigger.setAttribute("aria-expanded", "false");
        }
      });

      menu.querySelectorAll("[data-dropdown-option]").forEach((opt) => {
        opt.addEventListener("click", () => {
          const val = opt.getAttribute("data-dropdown-option") || "";
          if (labelSpan) labelSpan.textContent = val;
          menu
            .querySelectorAll("[data-dropdown-option]")
            .forEach((o) => o.classList.toggle("is-selected", o === opt));
          menu.setAttribute("hidden", "");
          trigger.setAttribute("aria-expanded", "false");
        });
      });
    });

    document.addEventListener("click", () => {
      document.querySelectorAll("[data-dropdown-menu]").forEach((m) =>
        m.setAttribute("hidden", "")
      );
      document
        .querySelectorAll("[data-dropdown-trigger]")
        .forEach((t) => t.setAttribute("aria-expanded", "false"));
    });

    /* Segmented Tabs in Controls Panel (Income / Expense / Savings) */
    const controlTabValues = {
      Income: { amount: "$342,323.44", delta: "+18.4% vs last quarter" },
      Expense: { amount: "$118,450.10", delta: "-4.2% operating burn" },
      Savings: { amount: "$94,120.80", delta: "+26.1% treasury yield" }
    };
    const ctrlTabBtns = document.querySelectorAll("[data-ctrl-tab]");
    const ctrlAmount = document.getElementById("ctrl-tab-amount");
    const ctrlDelta = document.getElementById("ctrl-tab-delta");
    ctrlTabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-ctrl-tab") || "Income";
        ctrlTabBtns.forEach((b) => {
          b.classList.toggle("is-active", b === btn);
          b.setAttribute("aria-selected", String(b === btn));
        });
        const info = controlTabValues[key];
        if (info && ctrlAmount && ctrlDelta) {
          ctrlAmount.textContent = info.amount;
          ctrlDelta.textContent = info.delta;
        }
      });
    });

    /* Search ⌘K Keyboard Shortcut Focus */
    const searchInput = document.getElementById("kit-cmd-search");
    document.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        if (searchInput) {
          e.preventDefault();
          searchInput.focus();
          searchInput.select();
          showToast("Focused Search ⌘K input", "⌘K");
        }
      }
    });
  }

  /* ---------- 05 · Signature Cards, Spotlight Toggle, Tx Rows & Accordions ---------- */
  function initSignatureCards() {
    /* Feature Rhythm Spotlight Toggle */
    const rhythmCards = document.querySelectorAll("[data-rhythm-card]");
    rhythmCards.forEach((card) => {
      card.addEventListener("click", () => {
        rhythmCards.forEach((c) => c.classList.toggle("is-spotlight", c === card));
      });
    });

    /* Transaction Avatar Rows Selection */
    const txRows = document.querySelectorAll("[data-tx-row]");
    txRows.forEach((row) => {
      row.addEventListener("click", () => {
        txRows.forEach((r) => r.classList.toggle("is-highlighted", r === row));
      });
    });

    /* Accordions & FAQ Capsules */
    document.querySelectorAll("[data-accordion-group]").forEach((group) => {
      const items = group.querySelectorAll(".accordion-capsule");
      items.forEach((item) => {
        const trigger = item.querySelector(".accordion-capsule__trigger");
        const panel = item.querySelector(".accordion-capsule__panel");
        if (!trigger || !panel) return;

        trigger.addEventListener("click", () => {
          const isOpen = item.classList.contains("is-open");
          items.forEach((other) => {
            other.classList.remove("is-open");
            const t = other.querySelector(".accordion-capsule__trigger");
            const p = other.querySelector(".accordion-capsule__panel");
            if (t) t.setAttribute("aria-expanded", "false");
            if (p) p.setAttribute("hidden", "");
          });
          if (!isOpen) {
            item.classList.add("is-open");
            trigger.setAttribute("aria-expanded", "true");
            panel.removeAttribute("hidden");
          }
        });
      });
    });
  }

  /* ---------- 06 · Financial Data Visualization Primitives ---------- */
  function initDataViz() {
    /* (c) Smooth SVG Spline Hover & Click Scrubbing */
    const splinePoints = [
      { month: "Jan 2025", short: "Jan", val: "$5,420.10", x: 35, y: 108 },
      { month: "Feb 2025", short: "Feb", val: "$7,190.40", x: 115, y: 74 },
      { month: "Mar 2025", short: "Mar", val: "$6,480.00", x: 195, y: 88 },
      { month: "Apr 2025", short: "Apr", val: "$7,940.85", x: 275, y: 62 },
      { month: "May 2025", short: "May", val: "$8,689.20", x: 355, y: 46 },
      { month: "Jun 2025", short: "Jun", val: "$9,210.60", x: 435, y: 54 }
    ];

    const activeDot = document.getElementById("spline-active-dot");
    const activeHalo = document.getElementById("spline-active-halo");
    const activeGuide = document.getElementById("spline-active-guide");
    const calloutMonth = document.getElementById("spline-callout-month");
    const calloutVal = document.getElementById("spline-callout-val");
    const monthBtns = document.querySelectorAll("[data-spline-idx]");
    const hitCircles = document.querySelectorAll("[data-spline-hit]");

    function setSplineIndex(idx) {
      const pt = splinePoints[idx];
      if (!pt) return;
      if (activeDot) {
        activeDot.setAttribute("cx", String(pt.x));
        activeDot.setAttribute("cy", String(pt.y));
      }
      if (activeHalo) {
        activeHalo.setAttribute("cx", String(pt.x));
        activeHalo.setAttribute("cy", String(pt.y));
      }
      if (activeGuide) {
        activeGuide.setAttribute("x1", String(pt.x));
        activeGuide.setAttribute("x2", String(pt.x));
        activeGuide.setAttribute("y1", String(pt.y));
      }
      if (calloutMonth) calloutMonth.textContent = pt.month + ":";
      if (calloutVal) calloutVal.textContent = pt.val;
      monthBtns.forEach((b, i) => b.classList.toggle("is-active", i === idx));
    }

    hitCircles.forEach((circle) => {
      const idx = Number(circle.getAttribute("data-spline-hit"));
      circle.addEventListener("mouseenter", () => setSplineIndex(idx));
      circle.addEventListener("click", () => setSplineIndex(idx));
    });

    monthBtns.forEach((btn) => {
      const idx = Number(btn.getAttribute("data-spline-idx"));
      btn.addEventListener("mouseenter", () => setSplineIndex(idx));
      btn.addEventListener("click", () => setSplineIndex(idx));
    });

    /* (d) Segmented Spending Breakdown Bar */
    const spendReadout = document.getElementById("spending-share-readout");
    const spendMeta = {
      rent: "House Rent · $2,000.00 (46.5% of monthly budget)",
      food: "Food & Dining · $1,500.00 (34.9% of monthly budget)",
      others: "Operations & Others · $800.00 (18.6% of monthly budget)"
    };

    function highlightSegment(key) {
      document.querySelectorAll("[data-spend-key]").forEach((el) => {
        el.classList.toggle(
          "is-active",
          el.getAttribute("data-spend-key") === key
        );
      });
      if (spendReadout && spendMeta[key]) {
        spendReadout.textContent = spendMeta[key];
      }
    }

    document.querySelectorAll("[data-spend-key]").forEach((el) => {
      const key = el.getAttribute("data-spend-key") || "rent";
      el.addEventListener("mouseenter", () => highlightSegment(key));
      el.addEventListener("click", () => highlightSegment(key));
    });

    /* Cash Flow Interactive Tabs & Columns */
    const cashDatasets = {
      Income: {
        total: "$342,323.44",
        heights: [42, 56, 48, 66, 94, 61, 73],
        values: [
          "$4,920.00",
          "$6,110.50",
          "$5,380.20",
          "$7,240.00",
          "$8,689.20",
          "$6,420.10",
          "$7,815.40"
        ]
      },
      Expense: {
        total: "$118,450.10",
        heights: [38, 44, 62, 51, 76, 49, 55],
        values: [
          "$2,410.00",
          "$2,890.00",
          "$4,120.40",
          "$3,305.00",
          "$5,140.80",
          "$3,110.00",
          "$3,640.25"
        ]
      },
      Savings: {
        total: "$94,120.80",
        heights: [30, 48, 52, 70, 88, 79, 92],
        values: [
          "$1,950.00",
          "$3,220.50",
          "$3,590.00",
          "$4,890.00",
          "$6,420.00",
          "$5,780.40",
          "$6,910.00"
        ]
      }
    };
    const cashMonths = [
      "April 2025",
      "May 2025",
      "June 2025",
      "July 2025",
      "August 2025",
      "September 2025",
      "October 2025"
    ];
    let currentCashMode = "Income";
    let activeColIdx = 4; // August 2025

    const cashTotalEl = document.getElementById("cashflow-total-kpi");
    const cashCalloutEl = document.getElementById("cashflow-active-callout");
    const cashCols = document.querySelectorAll("[data-cash-col]");
    const cashTabs = document.querySelectorAll("[data-cash-tab]");

    function renderCashFlow() {
      const ds = cashDatasets[currentCashMode];
      if (!ds) return;
      if (cashTotalEl) cashTotalEl.textContent = ds.total;
      cashCols.forEach((col, i) => {
        col.classList.toggle("is-active", i === activeColIdx);
        const bar = col.querySelector(".cashflow-col-bar");
        if (bar) bar.style.height = `${ds.heights[i]}%`;
      });
      if (cashCalloutEl) {
        cashCalloutEl.innerHTML = `${cashMonths[activeColIdx]}: <strong class="tabular-nums">${ds.values[activeColIdx]}</strong>`;
      }
    }

    cashTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        currentCashMode = tab.getAttribute("data-cash-tab") || "Income";
        cashTabs.forEach((t) => {
          t.classList.toggle("is-active", t === tab);
          t.setAttribute("aria-selected", String(t === tab));
        });
        renderCashFlow();
      });
    });

    cashCols.forEach((col) => {
      const idx = Number(col.getAttribute("data-cash-col"));
      col.addEventListener("click", () => {
        activeColIdx = idx;
        renderCashFlow();
      });
    });

    renderCashFlow();
  }

  /* ---------- 07 · Navigation Specimens, Scroll-Spy & Frosted Modal ---------- */
  function initNavAndModal() {
    /* Floating Navbar Pill Interactive Active Link */
    const navLinks = document.querySelectorAll("[data-demo-nav]");
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.forEach((l) => l.classList.toggle("is-active", l === link));
      });
    });

    /* Finlo Flash Sidebar Interactive Active Item */
    const sideItems = document.querySelectorAll("[data-demo-side]");
    sideItems.forEach((item) => {
      item.addEventListener("click", () => {
        sideItems.forEach((s) => s.classList.toggle("is-active", s === item));
      });
    });

    /* Frosted Glass Modal Preview */
    const modalBackdrop = document.getElementById("kit-demo-modal");
    const openModalBtn = document.getElementById("btn-open-glass-modal");
    const closeModalBtns = document.querySelectorAll("[data-close-modal]");
    const triggerToastBtn = document.getElementById("btn-trigger-toast-demo");

    function closeModal() {
      if (modalBackdrop && !modalBackdrop.hasAttribute("hidden")) {
        modalBackdrop.setAttribute("hidden", "");
        if (openModalBtn) openModalBtn.focus();
      }
    }

    if (openModalBtn && modalBackdrop) {
      openModalBtn.addEventListener("click", () => {
        modalBackdrop.removeAttribute("hidden");
        const firstBtn = modalBackdrop.querySelector("button");
        if (firstBtn) firstBtn.focus();
      });

      modalBackdrop.addEventListener("click", (e) => {
        if (e.target === modalBackdrop) closeModal();
      });
    }

    closeModalBtns.forEach((btn) => btn.addEventListener("click", closeModal));

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });

    if (triggerToastBtn) {
      triggerToastBtn.addEventListener("click", () => {
        showToast("Payment scheduled to Albert Asher", "$389.00");
      });
    }

    /* Sticky Subnav Exact Offset Sync (0px overlap across all widths/zooms) */
    const suiteSwitcher = document.querySelector(".suite-switcher");
    const subnavWrap = document.querySelector(".kit-subnav-wrap");
    if (suiteSwitcher && subnavWrap) {
      const syncStickyOffset = () => {
        subnavWrap.style.top = `${suiteSwitcher.offsetHeight}px`;
      };
      syncStickyOffset();
      if ("ResizeObserver" in window) {
        new ResizeObserver(syncStickyOffset).observe(suiteSwitcher);
      } else {
        window.addEventListener("resize", syncStickyOffset);
      }
    }

    /* Sticky Quick-Jump Scroll-Spy */
    const jumpPills = document.querySelectorAll(".kit-jump-pill[href^='#']");
    const sectionEls = Array.from(jumpPills)
      .map((pill) => {
        const id = pill.getAttribute("href").slice(1);
        return document.getElementById(id);
      })
      .filter(Boolean);

    if ("IntersectionObserver" in window && sectionEls.length > 0) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const activeId = "#" + entry.target.id;
              jumpPills.forEach((p) =>
                p.classList.toggle(
                  "is-active",
                  p.getAttribute("href") === activeId
                )
              );
            }
          });
        },
        { rootMargin: "-25% 0px -60% 0px", threshold: 0.05 }
      );
      sectionEls.forEach((sec) => observer.observe(sec));
    }
  }

  /* ---------- Boot ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    initCopyMode();
    initCodeDrawersAndCopy();
    initTypographyPlayground();
    initInteractiveControls();
    initSignatureCards();
    initDataViz();
    initNavAndModal();
  });
})();

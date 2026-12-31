/**
 * Better-Vault Precision (System 03: better-vault-precision)
 * Page 01 — Interactive Crispness, Dual-World Palette & Panel UI Component Laboratory
 * Owned script: ./assets/kit.js
 */
(function () {
  "use strict";

  /* ========================================================================
     1. Toast & Clipboard Export Helpers
     ======================================================================== */
  var toastEl = document.getElementById("copy-toast");
  var toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("is-visible");
    }, 2400);
  }

  function copyText(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function () {
          showToast("Copied " + label);
        },
        function () {
          fallbackCopy(text, label);
        }
      );
    } else {
      fallbackCopy(text, label);
    }
  }

  function fallbackCopy(text, label) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast("Copied " + label);
    } catch (e) {
      showToast("Ready: " + label);
    }
    document.body.removeChild(ta);
  }

  /* Canonical Export Payloads */
  var ROOT_OKLCH_CSS_EXPORT = [
    "/* Better-Vault v0.15.0 — Dual-World Editorial & Zero-Chroma OKLCH Tokens */",
    ":root {",
    "  /* Fonts */",
    "  --font-display: \"Gabarito\", system-ui, sans-serif;",
    "  --font-sans: \"Geist\", system-ui, sans-serif;",
    "  --font-mono: \"Geist Mono\", ui-monospace, monospace;",
    "  --font-pixel: \"Pixelify Sans\", ui-monospace, monospace;",
    "",
    "  /* World A: Marketing Chromatic Editorial & Pixel-Night */",
    "  --color-ground: #FDFDFD;",
    "  --color-bird-indigo: #17115C;",
    "  --color-ink: #111111;",
    "  --color-site-muted: #666666;",
    "  --color-line: #E5E5E5;",
    "  --color-bird-blue: #2B3CFF;",
    "  --color-bird-cyan: #34D6FF;",
    "  --color-lilac: #E3E0FF;",
    "  --color-pad-deep: #CFCBFF;",
    "  --color-sky: #CFEBFF;",
    "  --color-ice: #E6F8FF;",
    "  --color-bird-ice: #CDF6FF;",
    "  --color-peach: #FFE1D6;",
    "  --color-night: #150F66;",
    "  --color-night-deep: #0E0A47;",
    "  --color-lamp: #FFC23D;",
    "",
    "  /* Dual-Rail Overhang & Indigo Shadow */",
    "  --page-inset: max(86px, calc((100vw - 1200px) / 2));",
    "  --page-frame: max(18px, calc((100vw - 1320px) / 2));",
    "  --shadow-indigo-popover: 0 18px 44px -22px color-mix(in srgb, #17115C 45%, transparent);",
    "",
    "  /* World B: Panel UI & Fumadocs Zero-Chroma OKLCH (Light) */",
    "  --background: oklch(1 0 0);",
    "  --foreground: oklch(0.145 0 0);",
    "  --frame: oklch(0.973 0 0);",
    "  --sidebar: oklch(0.985 0 0);",
    "  --panel: oklch(1 0 0);",
    "  --panel-line: oklch(0.946 0 0);",
    "  --card: oklch(1 0 0);",
    "  --popover: oklch(1 0 0);",
    "  --secondary: oklch(0.97 0 0);",
    "  --muted: oklch(0.97 0 0);",
    "  --muted-foreground: oklch(0.556 0 0);",
    "  --border: oklch(0.922 0 0);",
    "  --primary: oklch(0.205 0 0);",
    "  --primary-foreground: oklch(0.985 0 0);",
    "}",
    "",
    ".dark, [data-theme=\"dark\"] {",
    "  --background: oklch(0.145 0 0); /* #0A0A0A */",
    "  --foreground: oklch(0.985 0 0); /* #FAFAFA */",
    "  --frame: oklch(0.145 0 0);",
    "  --sidebar: oklch(0.175 0 0);    /* #101010 */",
    "  --panel: oklch(0.178 0 0);      /* #111111 */",
    "  --card: oklch(0.205 0 0);       /* #171717 */",
    "  --popover: oklch(0.205 0 0);",
    "  --panel-line: oklch(0.218 0 0); /* #1A1A1A */",
    "  --secondary: oklch(0.269 0 0);  /* #262626 */",
    "  --muted: oklch(0.269 0 0);",
    "  --muted-foreground: oklch(0.708 0 0); /* #A1A1A1 */",
    "  --border: oklch(1 0 0 / 10%);",
    "  --input: oklch(1 0 0 / 15%);",
    "  --primary: oklch(0.922 0 0);    /* #E5E5E5 */",
    "  --primary-foreground: oklch(0.205 0 0);",
    "}"
  ].join("\n");

  var COMPONENTS_JSON_EXPORT = JSON.stringify(
    {
      $schema: "https://ui.shadcn.com/schema.json",
      style: "base-nova",
      rsc: false,
      tsx: true,
      tailwind: {
        config: "",
        css: "src/styles/globals.css",
        baseColor: "neutral",
        cssVariables: true
      },
      iconLibrary: "hugeicons",
      aliases: {
        components: "@/components",
        utils: "@/lib/utils",
        ui: "@/components/ui",
        panelui: "@/components/panelui",
        kloq: "@/components/kloq"
      },
      registries: {
        "@panelui": "https://panelui.dev/r/web/{name}.json",
        "@kloq": "https://coss.com/kloq/r/{name}.json"
      }
    },
    null,
    2
  );

  var btnCopyRootCss = document.getElementById("btn-copy-root-css");
  if (btnCopyRootCss) {
    btnCopyRootCss.addEventListener("click", function () {
      copyText(ROOT_OKLCH_CSS_EXPORT, ":root & OKLCH CSS tokens");
    });
  }

  var btnCopyComponentsJson = document.getElementById("btn-copy-components-json");
  if (btnCopyComponentsJson) {
    btnCopyComponentsJson.addEventListener("click", function () {
      copyText(COMPONENTS_JSON_EXPORT, "panelui/shadcn components.json");
    });
  }

  /* ========================================================================
     2. Bayer-Dithered #150F66 Pixel-Night Canvas & Flying [reading] Planes
     ======================================================================== */
  var skyCanvas = document.getElementById("pixel-sky-canvas");

  function drawPixelNightSky() {
    if (!skyCanvas || !skyCanvas.getContext) return;
    var W = 360;
    var H = 190;
    skyCanvas.width = W;
    skyCanvas.height = H;
    var ctx = skyCanvas.getContext("2d");
    ctx.imageSmoothingEnabled = false;

    var bayer4 = [
      [0, 8, 2, 10],
      [12, 4, 14, 6],
      [3, 11, 1, 9],
      [15, 7, 13, 5]
    ];

    var bands = [
      "#0E0A47",
      "#150F66",
      "#1B188A",
      "#2328B8",
      "#2937E8",
      "#2B4BFF",
      "#3669FF"
    ];

    for (var y = 0; y < H; y++) {
      var pos = (y / H) * (bands.length - 1);
      var idx = Math.floor(pos);
      var frac = pos - idx;
      var c1 = bands[Math.min(idx, bands.length - 1)];
      var c2 = bands[Math.min(idx + 1, bands.length - 1)];
      for (var x = 0; x < W; x++) {
        var threshold = (bayer4[y & 3][x & 3] + 0.5) / 16;
        ctx.fillStyle = frac > threshold ? c2 : c1;
        ctx.fillRect(x, y, 1, 1);
      }
    }

    // Pixel wispy twilight wind streaks
    ctx.fillStyle = "rgba(185, 180, 255, 0.16)";
    var streaks = [
      [36, 74, 48], [248, 66, 44], [62, 108, 56], [228, 102, 52], [140, 124, 60]
    ];
    streaks.forEach(function (s) {
      ctx.fillRect(s[0], s[1], s[2], 2);
    });

    // Crisp Pixel Stars (#CDF6FF & #FFFFFF)
    var stars = [
      [22, 18, 2], [54, 34, 1], [89, 14, 1], [122, 26, 2], [168, 12, 1],
      [208, 22, 1], [262, 18, 2], [295, 44, 1], [340, 20, 1], [40, 62, 1],
      [310, 74, 2], [16, 92, 1], [280, 92, 1], [105, 52, 1]
    ];
    stars.forEach(function (st, i) {
      ctx.fillStyle = i % 2 === 0 ? "#CDF6FF" : "#FFFFFF";
      ctx.fillRect(st[0], st[1], st[2], st[2]);
    });

    // Pixel Moon top-right (#CDF6FF + #9BE2FF craters)
    var mx = 324;
    var my = 34;
    var mr = 10;
    for (var dy = -mr; dy <= mr; dy++) {
      for (var dx = -mr; dx <= mr; dx++) {
        if (dx * dx + dy * dy <= mr * mr) {
          ctx.fillStyle = "#DFF9FF";
          ctx.fillRect(mx + dx, my + dy, 1, 1);
        }
      }
    }
    ctx.fillStyle = "#A9E5FF";
    ctx.fillRect(mx - 4, my - 3, 3, 3);
    ctx.fillRect(mx + 2, my + 1, 4, 3);
    ctx.fillRect(mx - 2, my + 4, 2, 2);

    // Rolling Pixel Hills (#161472 back, #0E0A47 foreground)
    for (var hx = 0; hx < W; hx++) {
      var backHillY = Math.round(
        158 - Math.sin(hx * 0.022) * 10 - Math.cos(hx * 0.011) * 6
      );
      ctx.fillStyle = "#161478";
      ctx.fillRect(hx, backHillY, 1, H - backHillY);

      var frontHillY = Math.round(
        169 - Math.sin((hx - 170) * 0.018) * 9
      );
      ctx.fillStyle = "#0E0A47";
      ctx.fillRect(hx, frontHillY, 1, H - frontHillY);
    }

    // Left & Right Pixel Pine Silhouettes
    function drawPine(px, baseY, tiers) {
      ctx.fillStyle = "#090633";
      for (var t = 0; t < tiers; t++) {
        var w = 4 + t * 3;
        var ty = baseY - (tiers - t) * 5;
        for (var r = 0; r < 5; r++) {
          ctx.fillRect(px - Math.floor((w + r) / 2), ty + r, w + r, 1);
        }
      }
    }
    drawPine(16, 166, 4);
    drawPine(30, 169, 3);
    drawPine(346, 165, 4);

    // Nib's Domed Observatory Vault Cottage on Right Hill
    var vx = 258;
    var vy = 143;
    // Dome roof
    ctx.fillStyle = "#201E92";
    ctx.fillRect(vx + 4, vy, 30, 3);
    ctx.fillRect(vx + 2, vy + 3, 34, 4);
    ctx.fillStyle = "#3136BE";
    ctx.fillRect(vx, vy + 7, 38, 2);
    // Cottage walls
    ctx.fillStyle = "#0A0738";
    ctx.fillRect(vx + 2, vy + 9, 34, 17);
    // Glowing 4-pane window (#CDF6FF / #FFC23D warm pixel glint)
    ctx.fillStyle = "#CDF6FF";
    ctx.fillRect(vx + 7, vy + 13, 3, 3);
    ctx.fillRect(vx + 11, vy + 13, 3, 3);
    ctx.fillRect(vx + 7, vy + 17, 3, 3);
    ctx.fillRect(vx + 11, vy + 17, 3, 3);
    // Vault doorway
    ctx.fillStyle = "#1E228A";
    ctx.fillRect(vx + 22, vy + 13, 8, 13);
    ctx.fillStyle = "#090633";
    ctx.fillRect(vx + 24, vy + 15, 4, 11);

    // Perched Pixel Nib Crow Silhouette on Dome Roof
    var cx = vx + 17;
    var cy = vy - 11;
    ctx.fillStyle = "#090633";
    ctx.fillRect(cx, cy + 2, 7, 6);
    ctx.fillRect(cx + 3, cy, 5, 4);
    ctx.fillRect(cx + 8, cy + 1, 2, 2); // beak
    ctx.fillRect(cx - 4, cy + 6, 5, 3); // tail
    ctx.fillRect(cx + 2, cy + 8, 1, 3); // legs
    ctx.fillRect(cx + 5, cy + 8, 1, 3);
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(cx + 5, cy + 1, 1, 1); // crisp pixel eye
  }

  drawPixelNightSky();
  drawPillar6Canvas();

  /* Flying [reading] -> [linking] -> [remembered] Paper Planes */
  var planesLayer = document.getElementById("hero-planes-layer");
  var planeBtn = document.getElementById("btn-launch-plane");
  var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function createPlaneSvg() {
    return (
      '<svg class="flying-plane__sprite" viewBox="0 0 14 8" fill="none" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges">' +
      '<rect x="2" y="3" width="10" height="2" fill="#FFFFFF"/>' +
      '<rect x="4" y="1" width="7" height="2" fill="#CDF6FF"/>' +
      '<rect x="0" y="5" width="7" height="2" fill="#CFCBFF"/>' +
      "</svg>"
    );
  }

  function launchPaperPlane(startXPct, startYPct) {
    if (!planesLayer) return;
    var el = document.createElement("div");
    el.className = "flying-plane";
    var chip = document.createElement("span");
    chip.className = "flying-plane__chip";
    chip.textContent = "reading";
    el.appendChild(chip);
    el.insertAdjacentHTML("beforeend", createPlaneSvg());
    planesLayer.appendChild(el);

    var sx = typeof startXPct === "number" ? startXPct : 14 + Math.random() * 16;
    var sy = typeof startYPct === "number" ? startYPct : 56 + Math.random() * 14;
    var tx = 74;
    var ty = 74;

    if (reducedMotion) {
      el.style.left = "28%";
      el.style.top = "62%";
      return;
    }

    var totalSteps = 34;
    var step = 0;
    var timer = setInterval(function () {
      step++;
      var t = step / totalSteps;
      if (t >= 0.69) {
        chip.textContent = "remembered";
      } else if (t >= 0.39) {
        chip.textContent = "linking";
      }
      var x = sx + (tx - sx) * t;
      var arc = Math.sin(t * Math.PI) * -15;
      var y = sy + (ty - sy) * t + arc;
      var scale = t > 0.82 ? Math.max(0.3, 1 - (t - 0.82) * 3.5) : 1;
      el.style.left = x.toFixed(2) + "%";
      el.style.top = y.toFixed(2) + "%";
      el.style.transform = "scale(" + scale.toFixed(2) + ")";

      if (step >= totalSteps) {
        clearInterval(timer);
        if (el.parentNode) el.parentNode.removeChild(el);
      }
    }, 115);
  }

  // Keep one persistent static/ambient [reading] plane matching bv-01 + launch interactive ones
  if (planeBtn) {
    planeBtn.addEventListener("click", function () {
      launchPaperPlane(12 + Math.random() * 20, 50 + Math.random() * 18);
    });
  }

  /* ========================================================================
     3. 3-Registry Stack Verdict Surface Filter
     ======================================================================== */
  var verdictBtns = document.querySelectorAll("[data-verdict-filter]");
  var verdictCards = document.querySelectorAll("[data-verdict-surface]");

  verdictBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var target = btn.getAttribute("data-verdict-filter");
      verdictBtns.forEach(function (b) {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      verdictCards.forEach(function (card) {
        var surf = card.getAttribute("data-verdict-surface");
        card.setAttribute("data-dimmed", target !== "all" && surf !== target ? "true" : "false");
      });
    });
  });

  /* ========================================================================
     4. Live Panel UI Preview Mode Toggle (OKLCH Dark / Light + 7 Accents)
     ======================================================================== */
  var currentPanelTheme = "dark";
  var currentPanelAccent = "neutral";

  function syncPanelModeUI() {
    var scopes = document.querySelectorAll(".panel-scope");
    scopes.forEach(function (scope) {
      scope.setAttribute("data-theme", currentPanelTheme);
      scope.classList.toggle("dark", currentPanelTheme === "dark");
      scope.setAttribute("data-accent", currentPanelAccent);
    });

    document.querySelectorAll("[data-set-panel-theme]").forEach(function (btn) {
      var t = btn.getAttribute("data-set-panel-theme");
      btn.setAttribute("aria-pressed", t === currentPanelTheme ? "true" : "false");
    });

    document.querySelectorAll("[data-set-panel-accent]").forEach(function (btn) {
      var a = btn.getAttribute("data-set-panel-accent");
      btn.setAttribute("aria-pressed", a === currentPanelAccent ? "true" : "false");
    });

    var readout = document.getElementById("panel-live-readout");
    if (readout) {
      var bgLabel = currentPanelTheme === "dark" ? "#0A0A0A oklch(0.145 0 0)" : "#FFFFFF oklch(1 0 0)";
      readout.textContent =
        "Mode: " +
        currentPanelTheme.toUpperCase() +
        " (" +
        bgLabel +
        ") · Accent: " +
        currentPanelAccent;
    }

    var ssBadge = document.getElementById("screenshot-theme-badge");
    if (ssBadge) {
      ssBadge.textContent = currentPanelTheme === "dark" ? "studio-dark.webp (active)" : "studio-light.webp (active)";
    }
  }

  document.querySelectorAll("[data-set-panel-theme]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      currentPanelTheme = btn.getAttribute("data-set-panel-theme") || "dark";
      syncPanelModeUI();
    });
  });

  document.querySelectorAll("[data-set-panel-accent]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      currentPanelAccent = btn.getAttribute("data-set-panel-accent") || "neutral";
      syncPanelModeUI();
      if (btn.hasAttribute("data-copy-oklch")) {
        copyText(btn.getAttribute("data-copy-oklch"), currentPanelAccent + " OKLCH accent");
      }
    });
  });

  syncPanelModeUI();

  /* ========================================================================
     5. Section 01 · Interactive 7-Pillar Crispness Deconstructor
     ======================================================================== */
  var abStage = document.getElementById("deconstructor-stage");
  var pillarSwitches = document.querySelectorAll("[data-pillar-toggle]");
  var scorePill = document.getElementById("crisp-score-pill");

  var pillarMeta = {
    ink: {
      attr: "data-pillar-ink",
      onText: "ground: #FDFDFD · voice: #17115C (15.8:1) · well: #111111",
      offText: "OFF: flat #000000 on #FFFFFF (21:1 glare, 0 voice separation)"
    },
    pad: {
      attr: "data-pillar-pad",
      onText: "bg: #CFEBFF flat (0% gradient, 0 border) · bleed: 18px 0 0 0",
      offText: "OFF: muddy gradient + 4-sided gray borders (box-in-box clutter)"
    },
    leading: {
      attr: "data-pillar-leading",
      onText: "Gabarito 800 · line-height: 0.94 · tracking: -0.02em",
      offText: "OFF: loose line-height: 1.30 · tracking: +0.01em"
    },
    border: {
      attr: "data-pillar-border",
      onText: "border: 1.5px #CFCBFF (3px @2x) · shadow: color-mix(#17115C 45%)",
      offText: "OFF: 1px #9CA3AF gray border + muddy rgba(0,0,0,0.30) shadow"
    }
  };

  function updateDeconstructorState() {
    if (!abStage) return;
    var activeCount = 3; // Pillars 5, 6, 7 tracked too
    var overhangCanvas = document.getElementById("overhang-canvas");
    if (overhangCanvas && overhangCanvas.getAttribute("data-overhang") === "off") activeCount--;
    var p6Canvas = document.getElementById("pillar6-canvas");
    if (p6Canvas && p6Canvas.classList.contains("is-blurry")) activeCount--;
    var p7Svg = document.getElementById("pillar7-svg");
    if (p7Svg && p7Svg.getAttribute("data-halo") === "off") activeCount--;

    pillarSwitches.forEach(function (sw) {
      var key = sw.getAttribute("data-pillar-toggle");
      var isOn = sw.getAttribute("aria-checked") === "true";
      if (isOn) activeCount++;
      var cfg = pillarMeta[key];
      if (cfg) {
        abStage.setAttribute(cfg.attr, isOn ? "on" : "off");
        var card = sw.closest(".pillar-toggle-card");
        if (card) {
          card.setAttribute("data-enabled", isOn ? "true" : "false");
          var chip = card.querySelector(".pillar-diff-chip");
          if (chip) chip.textContent = isOn ? cfg.onText : cfg.offText;
        }
      }
    });

    if (scorePill) {
      scorePill.textContent =
        activeCount + "/7 Crispness Pillars Active · " + (activeCount === 7 ? "Better-Vault Signature" : "Degraded A/B Compare");
    }
  }

  pillarSwitches.forEach(function (sw) {
    sw.addEventListener("click", function () {
      var next = sw.getAttribute("aria-checked") !== "true";
      sw.setAttribute("aria-checked", next ? "true" : "false");
      updateDeconstructorState();
    });
  });

  var btnAllCrisp = document.getElementById("btn-crisp-all-on");
  var btnAllMuddy = document.getElementById("btn-crisp-all-off");

  if (btnAllCrisp) {
    btnAllCrisp.addEventListener("click", function () {
      pillarSwitches.forEach(function (sw) {
        sw.setAttribute("aria-checked", "true");
      });
      var oc = document.getElementById("overhang-canvas");
      if (oc) oc.setAttribute("data-overhang", "on");
      var btnOh = document.getElementById("btn-toggle-overhang");
      if (btnOh) btnOh.setAttribute("aria-pressed", "true");
      var p6 = document.getElementById("pillar6-canvas");
      if (p6) p6.classList.remove("is-blurry");
      var p7 = document.getElementById("pillar7-svg");
      if (p7) p7.setAttribute("data-halo", "on");
      updateDeconstructorState();
    });
  }

  if (btnAllMuddy) {
    btnAllMuddy.addEventListener("click", function () {
      pillarSwitches.forEach(function (sw) {
        sw.setAttribute("aria-checked", "false");
      });
      var oc = document.getElementById("overhang-canvas");
      if (oc) oc.setAttribute("data-overhang", "off");
      var btnOh = document.getElementById("btn-toggle-overhang");
      if (btnOh) btnOh.setAttribute("aria-pressed", "false");
      var p6 = document.getElementById("pillar6-canvas");
      if (p6) p6.classList.add("is-blurry");
      var p7 = document.getElementById("pillar7-svg");
      if (p7) p7.setAttribute("data-halo", "off");
      updateDeconstructorState();
    });
  }

  /* Interactive Visualizer 5: Dual-Rail 60px Bilateral Overhang */
  var overhangCanvasEl = document.getElementById("overhang-canvas");
  var btnToggleOverhang = document.getElementById("btn-toggle-overhang");
  var overhangReadout = document.getElementById("overhang-math-readout");

  if (btnToggleOverhang && overhangCanvasEl) {
    btnToggleOverhang.addEventListener("click", function () {
      var isOn = overhangCanvasEl.getAttribute("data-overhang") !== "off";
      overhangCanvasEl.setAttribute("data-overhang", isOn ? "off" : "on");
      btnToggleOverhang.setAttribute("aria-pressed", isOn ? "false" : "true");
      btnToggleOverhang.textContent = isOn ? "60px Overhang: OFF (Flush)" : "60px Overhang: ON (1320px > 1200px)";
      updateDeconstructorState();
    });
  }

  document.querySelectorAll("[data-sim-vp]").forEach(function (vpBtn) {
    vpBtn.addEventListener("click", function () {
      document.querySelectorAll("[data-sim-vp]").forEach(function (b) {
        b.setAttribute("aria-pressed", b === vpBtn ? "true" : "false");
      });
      var vp = parseInt(vpBtn.getAttribute("data-sim-vp"), 10) || 1440;
      var insetMargin = vp <= 640 ? 20 : vp <= 1100 ? 40 : Math.max(86, (vp - 1200) / 2);
      var frameMargin = vp <= 640 ? 12 : vp <= 1100 ? 20 : Math.max(18, (vp - 1320) / 2);
      var proseW = vp - insetMargin * 2;
      var stageW = vp - frameMargin * 2;
      var overhang = (stageW - proseW) / 2;
      if (overhangReadout) {
        overhangReadout.textContent =
          "@" + vp + "px → Prose: " + proseW + "px · Stage: " + stageW + "px · Bilateral Overhang: " + overhang + "px each side";
      }
      var leftTag = document.getElementById("overhang-left-tag");
      var rightTag = document.getElementById("overhang-right-tag");
      if (leftTag) leftTag.textContent = "← " + overhang + "px";
      if (rightTag) rightTag.textContent = overhang + "px →";
    });
  });

  /* Pillars 6 & 7 Mini Toggles */
  function drawPillar6Canvas() {
    var c = document.getElementById("pillar6-canvas");
    if (!c || !c.getContext) return;
    c.width = 28;
    c.height = 13;
    var ctx = c.getContext("2d");
    ctx.fillStyle = "#150F66";
    ctx.fillRect(0, 0, 28, 13);
    for (var y = 0; y < 13; y++) {
      for (var x = 0; x < 28; x++) {
        if ((x + y) % 2 === 0 && y > 6) {
          ctx.fillStyle = "#2B3CFF";
          ctx.fillRect(x, y, 1, 1);
        }
      }
    }
    ctx.fillStyle = "#CDF6FF";
    ctx.fillRect(4, 3, 2, 2);
    ctx.fillRect(21, 2, 3, 3);
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(10, 5, 8, 2);
    ctx.fillRect(12, 3, 5, 2);
  }

  var btnToggleP6 = document.getElementById("btn-toggle-p6");
  if (btnToggleP6) {
    btnToggleP6.addEventListener("click", function () {
      var c = document.getElementById("pillar6-canvas");
      if (!c) return;
      var blurry = c.classList.toggle("is-blurry");
      btnToggleP6.textContent = blurry ? "Bilinear Blur (OFF)" : "pixelated (ON)";
      updateDeconstructorState();
    });
  }

  var btnToggleP7 = document.getElementById("btn-toggle-p7");
  if (btnToggleP7) {
    btnToggleP7.addEventListener("click", function () {
      var svg = document.getElementById("pillar7-svg");
      if (!svg) return;
      var isOff = svg.getAttribute("data-halo") === "off";
      svg.setAttribute("data-halo", isOff ? "on" : "off");
      btnToggleP7.textContent = isOff ? "6px Stroke Halo (ON)" : "No Halo (OFF)";
      updateDeconstructorState();
    });
  }

  /* ========================================================================
     6. Section 02 · Dual-World Color Swatch Click-to-Copy
     ======================================================================== */
  var copyFormat = "var";
  document.querySelectorAll("[data-copy-format]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      copyFormat = btn.getAttribute("data-copy-format") || "var";
      document.querySelectorAll("[data-copy-format]").forEach(function (b) {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
    });
  });

  document.querySelectorAll("[data-swatch-var]").forEach(function (card) {
    card.addEventListener("click", function () {
      var v = "var(" + card.getAttribute("data-swatch-var") + ")";
      var hex = card.getAttribute("data-swatch-hex") || v;
      var oklch = card.getAttribute("data-swatch-oklch") || hex;
      var val = copyFormat === "hex" ? hex : copyFormat === "oklch" ? oklch : v;
      copyText(val, val);
    });
  });

  /* ========================================================================
     7. Section 03 · Quad-Font Optical Typography Playground
     ======================================================================== */
  var specimenEl = document.getElementById("editable-specimen");
  var specimenBox = document.getElementById("type-specimen-canvas");
  var sizeInput = document.getElementById("type-size-range");
  var lhInput = document.getElementById("type-lh-range");
  var trackInput = document.getElementById("type-track-range");
  var weightInput = document.getElementById("type-weight-range");
  var cssReadout = document.getElementById("type-css-readout");

  var currentFontStack = "var(--font-display)";
  var currentFontLabel = "Gabarito";

  var fontFamiliesMap = {
    display: { stack: "var(--font-display)", label: "Gabarito" },
    sans: { stack: "var(--font-sans)", label: "Geist" },
    mono: { stack: "var(--font-mono)", label: "Geist Mono" },
    pixel: { stack: "var(--font-pixel)", label: "Pixelify Sans" }
  };

  function syncTypographyStage() {
    if (!specimenEl) return;
    var sz = sizeInput ? sizeInput.value : 73.44;
    var lh = lhInput ? lhInput.value : 0.95;
    var tr = trackInput ? trackInput.value : -0.02;
    var wt = weightInput ? weightInput.value : 800;

    specimenEl.style.fontFamily = currentFontStack;
    specimenEl.style.fontSize = sz + "px";
    specimenEl.style.lineHeight = lh;
    specimenEl.style.letterSpacing = tr + "em";
    specimenEl.style.fontWeight = wt;

    var szVal = document.getElementById("val-type-size");
    var lhVal = document.getElementById("val-type-lh");
    var trVal = document.getElementById("val-type-track");
    var wtVal = document.getElementById("val-type-weight");
    if (szVal) szVal.textContent = sz + "px";
    if (lhVal) lhVal.textContent = lh;
    if (trVal) trVal.textContent = tr + "em";
    if (wtVal) wtVal.textContent = wt;

    if (cssReadout) {
      cssReadout.textContent =
        "font: " + wt + " " + sz + "px/" + lh + ' "' + currentFontLabel + '"; letter-spacing: ' + tr + "em;";
    }
  }

  document.querySelectorAll("[data-set-font]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var key = btn.getAttribute("data-set-font");
      var entry = fontFamiliesMap[key] || fontFamiliesMap.display;
      currentFontStack = entry.stack;
      currentFontLabel = entry.label;
      document.querySelectorAll("[data-set-font]").forEach(function (b) {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      syncTypographyStage();
    });
  });

  document.querySelectorAll("[data-type-preset]").forEach(function (chip) {
    chip.addEventListener("click", function () {
      document.querySelectorAll("[data-type-preset]").forEach(function (c) {
        c.setAttribute("aria-pressed", c === chip ? "true" : "false");
      });
      var fKey = chip.getAttribute("data-p-font") || "display";
      var entry = fontFamiliesMap[fKey] || fontFamiliesMap.display;
      currentFontStack = entry.stack;
      currentFontLabel = entry.label;
      document.querySelectorAll("[data-set-font]").forEach(function (b) {
        b.setAttribute("aria-pressed", b.getAttribute("data-set-font") === fKey ? "true" : "false");
      });

      if (sizeInput) sizeInput.value = chip.getAttribute("data-p-size") || "64";
      if (lhInput) lhInput.value = chip.getAttribute("data-p-lh") || "0.95";
      if (trackInput) trackInput.value = chip.getAttribute("data-p-track") || "-0.02";
      if (weightInput) weightInput.value = chip.getAttribute("data-p-weight") || "800";
      if (specimenEl && chip.getAttribute("data-p-sample")) {
        specimenEl.textContent = chip.getAttribute("data-p-sample");
      }
      if (specimenBox && chip.getAttribute("data-p-surface")) {
        specimenBox.setAttribute("data-surface", chip.getAttribute("data-p-surface"));
      }
      syncTypographyStage();
    });
  });

  [sizeInput, lhInput, trackInput, weightInput].forEach(function (inp) {
    if (inp) inp.addEventListener("input", syncTypographyStage);
  });

  document.querySelectorAll("[data-type-surface]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (specimenBox) {
        specimenBox.setAttribute("data-surface", btn.getAttribute("data-type-surface"));
      }
    });
  });

  var btnCopyTypeCss = document.getElementById("btn-copy-type-css");
  if (btnCopyTypeCss) {
    btnCopyTypeCss.addEventListener("click", function () {
      if (cssReadout) copyText(cssReadout.textContent, "Typography CSS rule");
    });
  }

  /* ========================================================================
     8. Section 04 · Interactive Marketing & Panel UI Component Specimens
     ======================================================================== */
  // GitHub Star Button interactive counter
  var starBtn = document.getElementById("demo-star-github");
  if (starBtn) {
    var starred = false;
    starBtn.addEventListener("click", function () {
      starred = !starred;
      var countEl = starBtn.querySelector(".hero-stars");
      if (countEl) countEl.textContent = starred ? "173" : "172";
      showToast(starred ? "Starred better-vault/better-vault (173)" : "Star count reset (172)");
    });
  }

  // Plugin filter pills specimen
  var pluginPills = document.querySelectorAll("[data-demo-plugin-pill]");
  pluginPills.forEach(function (pill) {
    pill.addEventListener("click", function () {
      pluginPills.forEach(function (p) {
        p.setAttribute("aria-pressed", p === pill ? "true" : "false");
      });
    });
  });

  // Cited Q&A [PDF 7] / [PDF 4] switcher
  var citationData = {
    "7": {
      heading: "7 · Chapter 9, page 14",
      before: "At the end of the chain, ",
      mark: "oxygen accepts the electrons",
      after: " and joins with protons to form water."
    },
    "4": {
      heading: "4 · Chapter 9, page 8",
      before: "Without an electron sink, ",
      mark: "glycolysis carries on alone via fermentation",
      after: " and yields two net ATP per glucose."
    }
  };

  var citeBtns = document.querySelectorAll("[data-cite-id]");
  citeBtns.forEach(function (cBtn) {
    cBtn.addEventListener("click", function () {
      var id = cBtn.getAttribute("data-cite-id");
      citeBtns.forEach(function (b) {
        b.setAttribute("data-active", b === cBtn ? "true" : "false");
      });
      var d = citationData[id];
      if (!d) return;
      var h = document.getElementById("cite-popover-head");
      var body = document.getElementById("cite-popover-body");
      if (h) h.textContent = d.heading;
      if (body) {
        body.innerHTML = "";
        body.appendChild(document.createTextNode(d.before));
        var m = document.createElement("mark");
        m.textContent = d.mark;
        body.appendChild(m);
        body.appendChild(document.createTextNode(d.after));
      }
    });
  });

  // [[Kre]] Obsidian Wiki-Link Autocomplete selection
  var wikiOptions = document.querySelectorAll("[data-wikilink-pick]");
  var wikiInserted = document.getElementById("wikilink-live-token");
  wikiOptions.forEach(function (opt) {
    opt.addEventListener("click", function () {
      wikiOptions.forEach(function (o) {
        o.setAttribute("data-active", o === opt ? "true" : "false");
      });
      var val = opt.getAttribute("data-wikilink-pick");
      if (wikiInserted && val) {
        wikiInserted.textContent = "[[" + val + "]]";
      }
    });
  });

  // Flippable 20px Lilac Flashcard & Studio pills
  var flashcards = [
    {
      q: "How many ATP does glycolysis net from one glucose?",
      a: "2 net ATP (4 synthesized minus 2 invested in the preparatory phase) + 2 NADH · Cited from PDF p. 8."
    },
    {
      q: "Why does the electron transport chain stall without oxygen?",
      a: "Oxygen is the terminal electron acceptor at Complex IV; without it, NADH cannot unload electrons."
    },
    {
      q: "Where does the Krebs cycle occur inside eukaryotic cells?",
      a: "Inside the mitochondrial matrix, converting acetyl-CoA into CO2, NADH, FADH2, and GTP."
    }
  ];
  var cardIdx = 0;
  var cardFlipped = false;
  var flashcardBtn = document.getElementById("demo-flashcard-btn");

  function renderFlashcard() {
    if (!flashcardBtn) return;
    var qEl = document.getElementById("flashcard-text");
    var hintEl = document.getElementById("flashcard-flip-label");
    var countEl = document.getElementById("flashcard-index");
    var item = flashcards[cardIdx];
    if (qEl) qEl.textContent = cardFlipped ? item.a : item.q;
    if (hintEl) hintEl.textContent = cardFlipped ? "Answer (Click to flip back)" : "Flip";
    if (countEl) countEl.textContent = cardIdx + 1 + " of 12";
  }

  if (flashcardBtn) {
    flashcardBtn.addEventListener("click", function () {
      cardFlipped = !cardFlipped;
      renderFlashcard();
    });
  }

  var btnNextCard = document.getElementById("btn-next-flashcard");
  if (btnNextCard) {
    btnNextCard.addEventListener("click", function () {
      cardIdx = (cardIdx + 1) % flashcards.length;
      cardFlipped = false;
      renderFlashcard();
    });
  }

  var studioPills = document.querySelectorAll("[data-studio-pill]");
  studioPills.forEach(function (sp) {
    sp.addEventListener("click", function () {
      studioPills.forEach(function (p) {
        p.setAttribute("aria-pressed", p === sp ? "true" : "false");
      });
    });
  });

  // MCP Terminal Human-in-the-Loop Allow button
  var allowBtn = document.getElementById("btn-mcp-allow");
  var mcpStatusLine = document.getElementById("mcp-live-result");
  if (allowBtn) {
    var approved = false;
    allowBtn.addEventListener("click", function () {
      approved = !approved;
      allowBtn.setAttribute("data-approved", approved ? "true" : "false");
      allowBtn.textContent = approved ? "Allowed ✓" : "Allow";
      if (mcpStatusLine) {
        mcpStatusLine.textContent = approved
          ? "vault  wrote 3 lines to \"Release checklist\" · audit logged"
          : "vault  awaiting local human approval...";
      }
    });
  }

  // Panel UI @panelui/model-picker selection
  var modelOpts = document.querySelectorAll("[data-model-pick]");
  var activeModelBadges = document.querySelectorAll(".js-active-model-label");
  modelOpts.forEach(function (mBtn) {
    mBtn.addEventListener("click", function () {
      var name = mBtn.getAttribute("data-model-pick");
      modelOpts.forEach(function (b) {
        b.setAttribute("aria-selected", b === mBtn ? "true" : "false");
      });
      activeModelBadges.forEach(function (el) {
        el.textContent = name;
      });
    });
  });

  // Panel UI @panelui/soundwave voice dictation toggle
  var btnSoundwave = document.getElementById("btn-toggle-soundwave");
  var soundwaveEl = document.getElementById("pui-soundwave");
  if (btnSoundwave && soundwaveEl) {
    btnSoundwave.addEventListener("click", function () {
      var active = soundwaveEl.getAttribute("data-listening") === "true";
      soundwaveEl.setAttribute("data-listening", active ? "false" : "true");
      btnSoundwave.setAttribute("aria-pressed", active ? "false" : "true");
      btnSoundwave.textContent = active ? "Dictate" : "Listening...";
    });
  }

  // Panel UI @panelui/rolling-number Credit Counter
  var rollingContainer = document.getElementById("rolling-credits-digits");
  var meterFill = document.getElementById("rolling-meter-fill");
  var currentCredits = 1250;
  var maxCredits = 3500;

  function renderRollingNumber(val) {
    if (!rollingContainer) return;
    var formatted = val.toLocaleString("en-US");
    rollingContainer.innerHTML = "";
    for (var i = 0; i < formatted.length; i++) {
      var ch = formatted[i];
      if (ch < "0" || ch > "9") {
        var sep = document.createElement("span");
        sep.textContent = ch;
        rollingContainer.appendChild(sep);
        continue;
      }
      var digit = parseInt(ch, 10);
      var col = document.createElement("span");
      col.className = "rolling-digit-col";
      var track = document.createElement("span");
      track.className = "rolling-digit-track";
      for (var d = 0; d <= 9; d++) {
        var s = document.createElement("span");
        s.textContent = String(d);
        track.appendChild(s);
      }
      col.appendChild(track);
      rollingContainer.appendChild(col);
      (function (tr, targetDigit) {
        requestAnimationFrame(function () {
          tr.style.transform = "translateY(-" + targetDigit + "em)";
        });
      })(track, digit);
    }
    if (meterFill) {
      var pct = Math.max(4, Math.min(100, Math.round((val / maxCredits) * 100)));
      meterFill.style.width = pct + "%";
    }
  }

  renderRollingNumber(currentCredits);

  document.querySelectorAll("[data-credit-delta]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var raw = btn.getAttribute("data-credit-delta");
      if (raw === "max") {
        currentCredits = 3500;
      } else if (raw === "pro") {
        currentCredits = 1250;
      } else {
        currentCredits = Math.max(0, Math.min(9999, currentCredits + parseInt(raw, 10)));
      }
      renderRollingNumber(currentCredits);
    });
  });

  /* ========================================================================
     9. Copyable HTML / CSS ▾ Code Drawers
     ======================================================================== */
  document.querySelectorAll(".code-drawer").forEach(function (drawer) {
    var tabBtns = drawer.querySelectorAll("[data-code-tab]");
    var pres = drawer.querySelectorAll("[data-code-pane]");
    var copyBtn = drawer.querySelector(".code-copy-btn");

    tabBtns.forEach(function (tb) {
      tb.addEventListener("click", function () {
        var lang = tb.getAttribute("data-code-tab");
        tabBtns.forEach(function (b) {
          b.setAttribute("aria-selected", b === tb ? "true" : "false");
        });
        pres.forEach(function (p) {
          if (p.getAttribute("data-code-pane") === lang) {
            p.removeAttribute("hidden");
          } else {
            p.setAttribute("hidden", "");
          }
        });
      });
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        var visiblePre = drawer.querySelector(".code-pre:not([hidden])");
        if (visiblePre) {
          copyText(visiblePre.textContent.trim(), "component snippet");
        }
      });
    }
  });

  /* ========================================================================
     10. Section 05 · Product App, Frosted Folders & 14-Studio Primitives
     ======================================================================== */
  // 10.1 Storybook Ground Lock: Quiz (#E3E0FF) <-> Flashcards (#CFEBFF) switcher + live grading
  var sbModeBtns = document.querySelectorAll("[data-sb-mode]");
  var sbQuizPane = document.getElementById("sb-quiz-pane");
  var sbCardsPane = document.getElementById("sb-cards-pane");

  sbModeBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var mode = btn.getAttribute("data-sb-mode");
      sbModeBtns.forEach(function (b) {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      if (sbQuizPane && sbCardsPane) {
        if (mode === "flashcards") {
          sbQuizPane.setAttribute("hidden", "");
          sbCardsPane.removeAttribute("hidden");
        } else {
          sbCardsPane.setAttribute("hidden", "");
          sbQuizPane.removeAttribute("hidden");
        }
      }
    });
  });

  var quizOpts = document.querySelectorAll("[data-quiz-choice]");
  var quizHintText = document.getElementById("quiz-hint-text");
  quizOpts.forEach(function (opt) {
    opt.addEventListener("click", function () {
      var choice = opt.getAttribute("data-quiz-choice");
      quizOpts.forEach(function (o) {
        var c = o.getAttribute("data-quiz-choice");
        if (c === "B") {
          o.setAttribute("data-grade", "correct");
        } else if (o === opt) {
          o.setAttribute("data-grade", "wrong");
        } else {
          o.removeAttribute("data-grade");
        }
      });
      if (quizHintText) {
        quizHintText.textContent =
          choice === "B"
            ? "✓ Correct! ATP synthase across the inner mitochondrial membrane produces ~28 of 32 ATP [PDF 7]."
            : "Not quite — glycolysis in the cytoplasm nets 2 ATP; check the mitochondria!";
      }
    });
  });

  var btnQuizHint = document.getElementById("btn-quiz-hint");
  if (btnQuizHint && quizHintText) {
    btnQuizHint.addEventListener("click", function () {
      quizHintText.textContent = "💡 Hint: Look for the double-membrane organelle housing the Krebs cycle & ATP synthase.";
    });
  }

  var sky3dCard = document.getElementById("sky-3d-card");
  var nibHopEl = document.getElementById("sky-peeking-nib");
  if (sky3dCard) {
    sky3dCard.addEventListener("click", function () {
      var flipped = sky3dCard.getAttribute("data-flipped") === "true";
      sky3dCard.setAttribute("data-flipped", flipped ? "false" : "true");
      var faceText = document.getElementById("sky-3d-text");
      var faceMeta = document.getElementById("sky-3d-meta");
      if (faceText) {
        faceText.textContent = flipped
          ? "What drives protons back through ATP synthase?"
          : "Chemiosmosis — the electrochemical H+ gradient across the inner mitochondrial membrane [1][3].";
      }
      if (faceMeta) {
        faceMeta.textContent = flipped ? "Front · #FFFFFF on #CFEBFF Sky (Click to 3D flip)" : "Back · Inverted #17115C bg-on-pad";
      }
      if (nibHopEl && !reducedMotion) {
        nibHopEl.style.transform = "translateY(-7px)";
        setTimeout(function () {
          nibHopEl.style.transform = "translateY(0)";
        }, 260);
      }
    });
  }

  // 10.2 Isometric 3D Anatomy CAD Wireframe: Part selection + [Take apart] Explode toggle
  var anatomySvg = document.getElementById("anatomy-cad-svg");
  var btnExplode = document.getElementById("btn-anatomy-explode");
  var anatomyStepBtn = document.getElementById("btn-anatomy-step");
  var anatomyStepLabel = document.getElementById("anatomy-step-label");

  if (btnExplode && anatomySvg) {
    btnExplode.addEventListener("click", function () {
      var exploded = anatomySvg.getAttribute("data-exploded") === "true";
      anatomySvg.setAttribute("data-exploded", exploded ? "false" : "true");
      btnExplode.setAttribute("aria-pressed", exploded ? "false" : "true");
      btnExplode.textContent = exploded ? "↗ Take apart" : "↙ Put together";
    });
  }

  document.querySelectorAll("[data-anatomy-part]").forEach(function (el) {
    el.addEventListener("click", function () {
      var part = el.getAttribute("data-anatomy-part");
      document.querySelectorAll("[data-anatomy-part]").forEach(function (node) {
        node.setAttribute("data-lit", node.getAttribute("data-anatomy-part") === part ? "true" : "false");
      });
    });
  });

  if (anatomyStepBtn && anatomyStepLabel) {
    var heavyLoad = false;
    anatomyStepBtn.addEventListener("click", function () {
      heavyLoad = !heavyLoad;
      anatomyStepLabel.textContent = heavyLoad ? "2 / 2 · Twice the load (1.0 kg · stretch 8)" : "1 / 2 · A light load (0.5 kg · stretch 4)";
    });
  }

  // 10.3 Whiteboard tool dock & 5-scene pixel wipe trigger
  var wbTools = document.querySelectorAll("[data-wb-tool]");
  wbTools.forEach(function (tb) {
    tb.addEventListener("click", function () {
      wbTools.forEach(function (b) {
        b.setAttribute("aria-pressed", b === tb ? "true" : "false");
      });
    });
  });

  var btnPixelSteps = document.getElementById("btn-cycle-onboarding-pip");
  if (btnPixelSteps) {
    var pipStep = 2;
    var stepNames = ["1/5 Evening", "2/5 Door Sign", "3/5 Three Lights", "4/5 Library Drop", "5/5 Dawn Ready"];
    btnPixelSteps.addEventListener("click", function () {
      pipStep = (pipStep % 5) + 1;
      document.querySelectorAll("[data-onboarding-pip]").forEach(function (p, i) {
        p.classList.toggle("is-lit", i < pipStep);
      });
      btnPixelSteps.textContent = stepNames[pipStep - 1] + " →";
    });
  }

  // 10.4 ComposerModelPicker Effort Cycling + 16px Context Usage Ring + AI Providers toggle
  var effortBtn = document.getElementById("btn-cycle-effort");
  var effortLevels = ["Default", "Low", "Medium", "High", "XHigh", "Max"];
  var effortIdx = 0;
  if (effortBtn) {
    effortBtn.addEventListener("click", function () {
      effortIdx = (effortIdx + 1) % effortLevels.length;
      effortBtn.textContent = "Effort: " + effortLevels[effortIdx] + " ▾";
    });
  }

  var usageBtn = document.getElementById("btn-cycle-usage");
  var usageCircle = document.getElementById("usage-ring-progress");
  var usagePctLabel = document.getElementById("usage-ring-label");
  var usageStates = [
    { pct: 42, color: "var(--info)", label: "42% · 53k/128k" },
    { pct: 78, color: "var(--warning)", label: "78% · 99k/128k" },
    { pct: 94, color: "var(--destructive)", label: "94% · 120k/128k" }
  ];
  var usageIdx = 0;
  if (usageBtn && usageCircle && usagePctLabel) {
    usageBtn.addEventListener("click", function () {
      usageIdx = (usageIdx + 1) % usageStates.length;
      var st = usageStates[usageIdx];
      var circ = 37.7; // 2 * pi * 6
      var offset = circ * (1 - st.pct / 100);
      usageCircle.setAttribute("stroke-dashoffset", offset.toFixed(2));
      usageCircle.style.stroke = st.color;
      usagePctLabel.textContent = st.label;
    });
  }

  document.querySelectorAll("[data-provider-toggle]").forEach(function (pRow) {
    pRow.addEventListener("click", function () {
      var ready = pRow.getAttribute("data-ready") === "true";
      pRow.setAttribute("data-ready", ready ? "false" : "true");
      var st = pRow.querySelector(".js-provider-status");
      if (st) st.textContent = ready ? "Off" : "Ready";
    });
  });
})();

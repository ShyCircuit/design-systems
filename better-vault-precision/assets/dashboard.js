/* ==========================================================================
   BETTER-VAULT PRECISION (SYSTEM 03) — COMPLETE 7-SCREEN & 14-STUDIO CONTROLLER
   File: assets/dashboard.js
   ========================================================================== */

(function () {
  "use strict";

  const rootHtml = document.documentElement;
  const toastEl = document.getElementById("bv-toast");
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.hidden = true;
    }, 2500);
  }

  function copyText(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function () { showToast("Copied " + label); },
        function () { showToast("Copied " + label); }
      );
    } else {
      showToast("Copied " + label);
    }
  }

  /* ------------------------------------------------------------------------
     1. STICKY SUITE-SWITCHER OFFSET SYNC (0px OVERLAP)
     ------------------------------------------------------------------------ */
  const suiteBar = document.getElementById("suite-switcher");
  function syncSuiteBarHeight() {
    if (!suiteBar) return;
    rootHtml.style.setProperty("--suite-bar-h", Math.ceil(suiteBar.getBoundingClientRect().height) + "px");
  }
  syncSuiteBarHeight();
  if (typeof ResizeObserver !== "undefined" && suiteBar) {
    new ResizeObserver(syncSuiteBarHeight).observe(suiteBar);
  }
  window.addEventListener("resize", syncSuiteBarHeight, { passive: true });

  /* ------------------------------------------------------------------------
     2. THEME (DARK #0A0A0A / LIGHT #FFFFFF), 8 OKLCH ACCENTS & UI FONTS
     ------------------------------------------------------------------------ */
  function setTheme(mode) {
    const isDark = mode === "dark";
    rootHtml.classList.toggle("dark", isDark);
    rootHtml.setAttribute("data-theme", isDark ? "dark" : "light");
    document.querySelectorAll("[data-set-theme]").forEach(function (btn) {
      const active = btn.getAttribute("data-set-theme") === mode;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  function setAccent(accent) {
    rootHtml.setAttribute("data-accent", accent);
    document.querySelectorAll("[data-accent-set]").forEach(function (dot) {
      dot.classList.toggle("is-active", dot.getAttribute("data-accent-set") === accent);
    });
    showToast("OKLCH accent → " + accent);
  }

  document.querySelectorAll("[data-set-theme]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const m = btn.getAttribute("data-set-theme");
      setTheme(m);
      showToast(m === "dark" ? "Theme → OKLCH Dark (#0A0A0A)" : "Theme → OKLCH Light (#FFFFFF)");
    });
  });

  document.querySelectorAll("[data-accent-set]").forEach(function (dot) {
    dot.addEventListener("click", function () {
      setAccent(dot.getAttribute("data-accent-set"));
    });
  });

  document.querySelectorAll("[data-font-pick]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const f = btn.getAttribute("data-font-pick");
      if (f === "geist") document.body.removeAttribute("data-ui-font");
      else document.body.setAttribute("data-ui-font", f);
      document.querySelectorAll("[data-font-pick]").forEach(function (b) {
        b.classList.toggle("is-active", b === btn);
      });
      showToast("Reading & UI font → " + f);
    });
  });

  /* ------------------------------------------------------------------------
     3. 7-SCREEN ROUTER
     ------------------------------------------------------------------------ */
  const allViews = ["home", "studio", "canvas", "notes", "bots", "settings", "docs"];

  function switchView(target) {
    if (allViews.indexOf(target) === -1) return;
    allViews.forEach(function (v) {
      const tab = document.querySelector('[data-view-btn="' + v + '"]');
      const panel = document.getElementById("view-" + v);
      const match = v === target;
      if (tab) tab.setAttribute("aria-selected", String(match));
      if (panel) panel.hidden = !match;
    });
    if (target === "canvas") drawSpatialEdges();
    if (target === "notes") renderForceGraph();
  }

  document.querySelectorAll("[data-view-btn]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      switchView(btn.getAttribute("data-view-btn"));
    });
  });

  document.addEventListener("click", function (e) {
    const jumpView = e.target.closest("[data-jump-view]");
    if (jumpView) {
      e.preventDefault();
      switchView(jumpView.getAttribute("data-jump-view"));
      closeAllPopovers();
      return;
    }
    const jumpStudio = e.target.closest("[data-jump-studio]");
    if (jumpStudio) {
      e.preventDefault();
      switchView("studio");
      renderStudioTool(jumpStudio.getAttribute("data-jump-studio"));
      return;
    }
    if (e.target.closest("[data-jump-kloq]")) {
      e.preventDefault();
      switchView("notes");
      document.getElementById("btn-tab-kloq").click();
    }
  });

  /* ------------------------------------------------------------------------
     4. SCREEN 01 — VAULT HOME & 5-SCENE PIXEL ONBOARDING (40x25 WIPE)
     ------------------------------------------------------------------------ */
  const homeShell = document.getElementById("vault-home-shell");
  const foldBtn = document.getElementById("btn-fold-sidebar");
  if (foldBtn && homeShell) {
    foldBtn.addEventListener("click", function () {
      const folded = homeShell.getAttribute("data-rail-folded") === "true";
      homeShell.setAttribute("data-rail-folded", String(!folded));
    });
  }

  document.querySelectorAll("[data-switch-vault]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const name = btn.getAttribute("data-switch-vault");
      document.getElementById("active-vault-heading").textContent = name;
      document.getElementById("vault-foot-name").textContent = name;
      showToast("Vault → " + name);
    });
  });

  document.getElementById("btn-create-notebook").addEventListener("click", function () {
    switchView("studio");
    renderStudioTool("whiteboard");
    showToast("Created notebook & opened Studio");
  });

  // 5-Scene Pixel Onboarding Modal + 40x25 Canvas Cell-by-Cell Pixel Wipe
  const onbDialog = document.getElementById("bv-onboarding-dialog");
  const onbCanvas = document.getElementById("pixel-wipe-canvas");
  const onbBody = document.getElementById("onb-scene-body");
  const onbKicker = document.getElementById("onb-scene-kicker");
  let onbStep = 0;
  let onbVaultName = "My Vault";
  let onbModelChoice = "local";

  function run40x25PixelWipe(onMidpoint) {
    if (!onbCanvas) { onMidpoint(); return; }
    const ctx = onbCanvas.getContext("2d");
    const cols = 40;
    const rows = 25;
    const cw = onbCanvas.width / cols;
    const ch = onbCanvas.height / rows;
    const ox = 0.9 * cols;
    const oy = 0.88 * rows;
    const maxDist = Math.sqrt(ox * ox + oy * oy);
    const start = performance.now();
    const total = 520;
    let swapped = false;

    function frame(now) {
      const t = Math.min(1, (now - start) / total);
      ctx.clearRect(0, 0, onbCanvas.width, onbCanvas.height);
      ctx.fillStyle = "#0E0A47";

      if (t >= 0.5 && !swapped) {
        swapped = true;
        onMidpoint();
      }

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const d = Math.sqrt((c - ox) * (c - ox) + (r - oy) * (r - oy)) / maxDist;
          const coverStart = d * 0.42;
          const uncoverStart = 0.5 + d * 0.42;
          if (t >= coverStart && t < uncoverStart) {
            ctx.fillRect(Math.floor(c * cw), Math.floor(r * ch), Math.ceil(cw), Math.ceil(ch));
          }
        }
      }

      if (t < 1) requestAnimationFrame(frame);
      else ctx.clearRect(0, 0, onbCanvas.width, onbCanvas.height);
    }
    requestAnimationFrame(frame);
  }

  function renderOnboardingScene() {
    if (!onbBody || !onbKicker) return;
    document.querySelectorAll("[data-onb-step]").forEach(function (pip, i) {
      pip.classList.toggle("is-lit", i <= onbStep);
    });
    const nextBtn = document.getElementById("onb-next-btn");
    if (nextBtn) nextBtn.textContent = onbStep === 4 ? "Enter Vault ↗" : "Next Scene (40×25 Wipe) →";

    if (onbStep === 0) {
      onbKicker.textContent = "SCENE 1 OF 5 · EVENING.WEBP (DUSK PIXEL SKY)";
      onbBody.innerHTML =
        '<div style="padding:18px 0;">' +
          '<div style="font-family:var(--font-display);font-size:clamp(28px,4vw,44px);font-weight:800;line-height:0.96;letter-spacing:-0.02em;">One night in five pixel scenes.</div>' +
          '<p style="max-width:540px;color:#CFCBFF;font-size:15px;margin:12px 0 0;">Your notebooks, PDFs, and bots stay in one local vault on your machine. Step through the 40×25 cell-by-cell pixel wipe from evening to dawn.</p>' +
        "</div>";
      return;
    }

    if (onbStep === 1) {
      onbKicker.textContent = "SCENE 2 OF 5 · DOOR.WEBP (PIXELIFY SANS #4A2F06 WOODEN LINTEL SIGN)";
      onbBody.innerHTML =
        '<div class="wooden-door-arch">' +
          '<span class="mono" style="font-size:11px;color:#B9B4FF;">TYPE ON THE WOODEN VAULT SIGN</span>' +
          '<div class="wooden-sign-plaque">' +
            '<label for="wooden-sign-input" class="sr-only">Vault Door Sign Name</label>' +
            '<input id="wooden-sign-input" class="wooden-sign-input" type="text" maxlength="18" value="' + onbVaultName.replace(/"/g, "") + '">' +
          "</div>" +
          '<div style="font-size:12px;color:#CFCBFF;">caret-color: #2B3CFF · ink: #4A2F06</div>' +
        "</div>";
      const signIn = document.getElementById("wooden-sign-input");
      if (signIn) {
        signIn.addEventListener("input", function () {
          onbVaultName = signIn.value || "My Vault";
          document.getElementById("active-vault-heading").textContent = onbVaultName;
        });
      }
      return;
    }

    if (onbStep === 2) {
      onbKicker.textContent = "SCENE 3 OF 5 · LIGHTS.WEBP (ACTIVE CARD FLIPS TO .THEME-LIGHT)";
      const cards = [
        { id: "local", t: "Local model", d: "Ollama (127.0.0.1:11434) · 100% offline, zero keys needed." },
        { id: "byok", t: "Your own key", d: "Auto-detects sk-ant-, sk-, AIza, xai-, or sk-or- on paste." },
        { id: "cloud", t: "Better Vault AI", d: "Optional Pro/Max managed credits without managing keys." }
      ];
      onbBody.innerHTML =
        '<div class="onb-model-grid">' +
          cards.map(function (c) {
            return (
              '<button type="button" class="onb-model-card' + (onbModelChoice === c.id ? " is-lit" : "") + '" data-onb-model="' + c.id + '">' +
                '<strong style="font-size:15px;">' + c.t + "</strong>" +
                '<span style="font-size:12.5px;opacity:0.86;">' + c.d + "</span>" +
              "</button>"
            );
          }).join("") +
        "</div>";
      return;
    }

    if (onbStep === 3) {
      onbKicker.textContent = "SCENE 4 OF 5 · LIBRARY.WEBP (STEPS(4) PULSING #34D6FF L-BRACKETS)";
      onbBody.innerHTML =
        '<div class="onb-dropzone">' +
          '<i class="onb-bracket onb-bracket--tl"></i><i class="onb-bracket onb-bracket--tr"></i>' +
          '<i class="onb-bracket onb-bracket--bl"></i><i class="onb-bracket onb-bracket--br"></i>' +
          '<div style="font-size:17px;font-weight:700;margin-bottom:6px;">Drop your first PDF, Markdown note, or YouTube URL</div>' +
          '<div style="font-size:12.5px;color:#CFCBFF;margin-bottom:14px;">17 formats parsed locally on your device</div>' +
          '<button type="button" class="onb-next-cta" style="height:36px;font-size:12.5px;" data-onb-starter>+ Load Campbell Biology Ch. 9 Starter PDF</button>' +
        "</div>";
      return;
    }

    onbKicker.textContent = "SCENE 5 OF 5 · DAWN.WEBP (RIGHT-DOCKED .THEME-LIGHT CITED WINDOW)";
    onbBody.innerHTML =
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px;align-items:center;">' +
        '<div>' +
          '<div style="font-family:var(--font-display);font-size:32px;font-weight:800;line-height:1;">Dawn over ' + onbVaultName + '.</div>' +
          '<p style="color:#CFCBFF;font-size:14px;">Every answer cites the exact passage it came from.</p>' +
        "</div>" +
        '<div style="background:#FFFFFF;color:#17115C;padding:16px 18px;border-radius:24px 0 0 24px;">' +
          '<div class="mono" style="font-size:11px;color:#2B3CFF;font-weight:600;">FIRST CITED ANSWER · [1] P. 168</div>' +
          '<p style="margin:6px 0 0;font-size:13.5px;line-height:1.5;"><strong>ATP synthase</strong> spins like a molecular rotor driven by the inner-membrane proton gradient <span style="background:#CDF6FF;padding:1px 5px;border-radius:4px;">[1]</span>.</p>' +
        "</div>" +
      "</div>";
  }

  function openOnboarding() {
    if (!onbDialog) return;
    onbStep = 0;
    renderOnboardingScene();
    if (!onbDialog.open) onbDialog.showModal();
  }

  document.getElementById("btn-open-onboarding").addEventListener("click", openOnboarding);
  document.getElementById("btn-launch-onboarding-side").addEventListener("click", openOnboarding);
  document.getElementById("onb-close-btn").addEventListener("click", function () { onbDialog.close(); });

  document.getElementById("onb-next-btn").addEventListener("click", function () {
    if (onbStep >= 4) {
      onbDialog.close();
      showToast("Vault ready → " + onbVaultName);
      return;
    }
    run40x25PixelWipe(function () {
      onbStep++;
      renderOnboardingScene();
    });
  });

  document.getElementById("onb-prev-btn").addEventListener("click", function () {
    if (onbStep <= 0) return;
    run40x25PixelWipe(function () {
      onbStep--;
      renderOnboardingScene();
    });
  });

  if (onbDialog) {
    onbDialog.addEventListener("click", function (e) {
      if (e.target === onbDialog) onbDialog.close();
      const pip = e.target.closest("[data-onb-step]");
      if (pip) {
        const target = Number(pip.getAttribute("data-onb-step"));
        run40x25PixelWipe(function () {
          onbStep = target;
          renderOnboardingScene();
        });
      }
      const mCard = e.target.closest("[data-onb-model]");
      if (mCard) {
        onbModelChoice = mCard.getAttribute("data-onb-model");
        renderOnboardingScene();
      }
      if (e.target.closest("[data-onb-starter]")) {
        showToast("Indexed Campbell Biology Ch. 9.pdf locally");
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. SCREEN 02 — ALL 14 REGISTERED STUDIO TOOLS VIEWER
     ------------------------------------------------------------------------ */
  let currentStudioTool = "quiz";
  let quizPick = null;
  let quizShowHint = false;
  let anatomyExploded = false;
  let anatomyStep = 1;
  let anatomyActivePart = "Spring";
  let anatomyTab = "how";
  let wbActiveTool = "select";
  let wbExtraSketch = false;
  let fcIdx = 0;
  let fcFlipped = false;
  let fcKnew = 0;
  let fcLearning = 0;
  let audioPlaying = false;
  let mindMode = "tree";
  let tableMode = "table";
  let slideNum = 0;

  const fcCards = [
    { q: "What does ATP synthase do?", a: "It uses the proton gradient across the inner mitochondrial membrane to spin its F₀/F₁ rotor and phosphorylate ADP + Pᵢ → ATP [2]." },
    { q: "How many ATP does glycolysis net per glucose?", a: "2 ATP and 2 NADH in the cytoplasm—requiring zero oxygen [1][3]." },
    { q: "What happens to the respiratory chain without O₂?", a: "Complex IV stalls because O₂ is the terminal electron acceptor; cells fall back to fermentation [3]." }
  ];

  const viewerMount = document.getElementById("studio-viewer-mount");
  const viewerTitle = document.getElementById("viewer-tool-title");
  const viewerSub = document.getElementById("viewer-tool-sub");

  function renderStudioTool(tool) {
    if (tool === "canvas") { switchView("canvas"); return; }
    if (tool === "notes")  { switchView("notes"); return; }

    currentStudioTool = tool;
    document.querySelectorAll("[data-studio-tool]").forEach(function (btn) {
      const on = btn.getAttribute("data-studio-tool") === tool;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-selected", String(on));
    });

    if (!viewerMount) return;

    // 1. QUIZ — #E3E0FF Lavender Storybook Pad + Thinking Nib + 2x2 26px Cards (bv-11)
    if (tool === "quiz") {
      viewerTitle.textContent = "Cellular respiration quiz";
      viewerSub.textContent = "3 sources · llama3.2:3b · .theme-light #E3E0FF pad";
      const opts = [
        { k: "A", t: "The cytoplasm" },
        { k: "B", t: "The mitochondria" },
        { k: "C", t: "The nucleus" },
        { k: "D", t: "The ribosomes" }
      ];
      viewerMount.innerHTML =
        '<div class="storybook-quiz-pad">' +
          '<div class="storybook-seg-progress">' +
            '<span class="storybook-seg-bar is-current"></span><span class="storybook-seg-bar"></span><span class="storybook-seg-bar"></span><span class="storybook-seg-bar"></span><span class="storybook-seg-bar"></span>' +
          "</div>" +
          '<div class="quiz-split-grid">' +
            '<div style="text-align:center;">' +
              '<svg width="132" height="132" viewBox="0 0 120 120" aria-label="Nib Thinking Pose">' +
                '<defs><linearGradient id="nibG" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#34D6FF"/><stop offset="55%" stop-color="#2B3CFF"/><stop offset="100%" stop-color="#17115C"/></linearGradient></defs>' +
                '<path d="M24 92 C18 56, 42 26, 74 28 C86 29, 95 36, 98 44 L84 52 C92 66, 86 88, 64 96 C46 102, 30 98, 24 92 Z" fill="url(#nibG)"/>' +
                '<polygon points="88,36 107,33 93,46" fill="#23196B"/>' +
                '<circle cx="75" cy="40" r="4.2" fill="#0E0A47"/><circle cx="76.3" cy="38.8" r="1.4" fill="#FFF"/>' +
                '<path d="M52 60 C66 54, 78 66, 68 82 C56 78, 48 70, 52 60 Z" fill="#34D6FF" opacity="0.88"/>' +
              "</svg>" +
              '<div style="font-size:11.5px;font-weight:600;opacity:0.75;">' + (quizPick === "B" ? "Nib cheers! ✓" : (quizPick ? "Nib puzzled…" : "Nib thinking…")) + "</div>" +
            "</div>" +
            "<div>" +
              '<div style="font-size:12.5px;font-weight:600;opacity:0.75;">Question 1 of 5</div>' +
              '<h3 class="quiz-q-heading">Where is most of a cell’s ATP made?</h3>' +
              '<div class="quiz-options-2x2">' +
                opts.map(function (o) {
                  let cls = "quiz-opt-card";
                  if (quizPick) {
                    if (o.k === "B") cls += " is-correct";
                    else if (quizPick === o.k) cls += " is-wrong";
                  }
                  return (
                    '<button type="button" class="' + cls + '" data-quiz-opt="' + o.k + '">' +
                      '<span class="quiz-opt-letter">' + o.k + "</span>" +
                      "<span>" + o.t + "</span>" +
                    "</button>"
                  );
                }).join("") +
              "</div>" +
              '<div class="quiz-hint-bar">' +
                "<span>" +
                  (quizPick === "B"
                    ? "✓ Correct — oxidative phosphorylation in mitochondria makes ~28–30 ATP [1][2]."
                    : (quizShowHint ? "💡 Hint: Look for the organelle with folded inner cristae and F₁F₀ ATP synthase [2]." : "Not sure? There is a hint.")) +
                "</span>" +
                '<button type="button" style="font-weight:700;color:#2B3CFF;" data-quiz-hint>' + (quizPick ? "Reset Question" : "💡 Show a hint") + "</button>" +
              "</div>" +
            "</div>" +
          "</div>" +
        "</div>";
      return;
    }

    // 2. ANATOMY — #0B0B0B / #F2F2EF Isometric 3D CAD + Orthogonal Leaders + [Take apart] Explode (bv-12)
    if (tool === "anatomy") {
      viewerTitle.textContent = "Spring scale · Isometric 3D Anatomy";
      viewerSub.textContent = "Forces and springs · CAD vector-effect: non-scaling-stroke";
      const dyTop = anatomyExploded ? -24 : 0;
      const dySpring = anatomyExploded ? -6 : (anatomyStep === 2 ? 8 : 0);
      const dyWeight = anatomyExploded ? 24 : (anatomyStep === 2 ? 14 : 0);
      const needleAngle = anatomyStep === 2 ? 52 : 22;

      const partStroke = function (name) {
        return anatomyActivePart === name ? "var(--info)" : "var(--anatomy-stroke)";
      };

      viewerMount.innerHTML =
        '<div class="anatomy-cad-grid">' +
          '<div class="anatomy-cad-canvas">' +
            '<div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:11px;color:var(--anatomy-muted);">' +
              "<span>Fig 1</span><span>Spring scale · " + (anatomyExploded ? "Exploded" : "Assembled") + "</span>" +
            "</div>" +
            '<svg class="anatomy-svg" viewBox="0 0 460 245" role="img" aria-label="Isometric 3D Spring Scale CAD Figure">' +
              // Isometric Base Plate & Dial
              '<g transform="translate(0,' + (anatomyExploded ? 14 : 0) + ')">' +
                '<polygon points="110,165 205,120 335,175 240,222" fill="var(--anatomy-top)" stroke="var(--anatomy-stroke)" stroke-width="1.1"/>' +
                '<polygon points="110,165 240,222 240,232 110,175" fill="var(--anatomy-left)" stroke="var(--anatomy-stroke)" stroke-width="1.1"/>' +
                '<polygon points="240,222 335,175 335,185 240,232" fill="var(--anatomy-right)" stroke="var(--anatomy-stroke)" stroke-width="1.1"/>' +
                // Dial Gauge ("Needle")
                '<ellipse cx="182" cy="166" rx="22" ry="12" fill="var(--anatomy-lit)" stroke="' + partStroke("Needle") + '" stroke-width="1.4"/>' +
                '<line x1="182" y1="166" x2="' + (182 + Math.cos(needleAngle * 0.03) * 15).toFixed(1) + '" y2="' + (166 - Math.sin(needleAngle * 0.03) * 8).toFixed(1) + '" stroke="var(--info)" stroke-width="2"/>' +
                // Orthogonal Leader -> Needle
                '<polyline points="182,164 162,144 108,144" fill="none" stroke="var(--anatomy-stroke)" stroke-width="1.1"/>' +
                '<circle cx="182" cy="164" r="2.3" fill="var(--anatomy-stroke)"/>' +
              "</g>" +
              // Vertical Pillar & Cantilever Arm
              '<g transform="translate(0,' + dyTop + ')">' +
                '<polygon points="154,38 170,30 170,145 154,153" fill="var(--anatomy-left)" stroke="var(--anatomy-stroke)" stroke-width="1.1"/>' +
                '<polygon points="154,38 170,30 250,66 234,74" fill="var(--anatomy-top)" stroke="var(--anatomy-stroke)" stroke-width="1.1"/>' +
              "</g>" +
              // Helical Isometric Coil ("Spring")
              '<g transform="translate(0,' + dySpring + ')">' +
                '<path d="M236,74 C246,77 226,82 236,85 C246,88 226,93 236,96 C246,99 226,104 236,107 C246,110 226,115 236,118 C246,121 226,126 236,130" fill="none" stroke="' + partStroke("Spring") + '" stroke-width="2"/>' +
                '<polyline points="241,86 260,64 334,64" fill="none" stroke="var(--anatomy-stroke)" stroke-width="1.1"/>' +
                '<circle cx="241" cy="86" r="2.3" fill="var(--info)"/>' +
              "</g>" +
              // Suspended Mass & Pan ("Weight")
              '<g transform="translate(0,' + dyWeight + ')">' +
                '<ellipse cx="236" cy="150" rx="34" ry="17" fill="var(--anatomy-top)" stroke="var(--anatomy-stroke)" stroke-width="1"/>' +
                '<ellipse cx="236" cy="142" rx="16" ry="8" fill="color-mix(in srgb, var(--info) 26%, var(--anatomy-lit))" stroke="' + partStroke("Weight") + '" stroke-width="1.5"/>' +
                '<polyline points="248,140 266,116 334,116" fill="none" stroke="var(--anatomy-stroke)" stroke-width="1.1"/>' +
                '<circle cx="248" cy="140" r="2.3" fill="var(--anatomy-stroke)"/>' +
              "</g>" +
              // Orthogonal Pill Callout Tags
              '<g style="cursor:pointer;" data-anat-part="Spring"><rect x="336" y="53" width="58" height="22" rx="7" fill="' + (anatomyActivePart === "Spring" ? "var(--info)" : "var(--card)") + '" stroke="var(--border)"/><text x="365" y="68" text-anchor="middle" font-size="11" font-weight="600" fill="' + (anatomyActivePart === "Spring" ? "#FFF" : "var(--foreground)") + '">Spring</text></g>' +
              '<g style="cursor:pointer;" data-anat-part="Weight"><rect x="336" y="105" width="60" height="22" rx="7" fill="' + (anatomyActivePart === "Weight" ? "var(--info)" : "var(--card)") + '" stroke="var(--border)"/><text x="366" y="120" text-anchor="middle" font-size="11" font-weight="600" fill="' + (anatomyActivePart === "Weight" ? "#FFF" : "var(--foreground)") + '">Weight</text></g>' +
              '<g style="cursor:pointer;" data-anat-part="Needle"><rect x="46" y="133" width="60" height="22" rx="7" fill="' + (anatomyActivePart === "Needle" ? "var(--info)" : "var(--card)") + '" stroke="var(--border)"/><text x="76" y="148" text-anchor="middle" font-size="11" font-weight="600" fill="' + (anatomyActivePart === "Needle" ? "#FFF" : "var(--foreground)") + '">Needle</text></g>' +
            "</svg>" +
            '<div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:10.5px;color:var(--anatomy-muted);">' +
              "<span>Point at a part · ← → steps · E take apart</span>" +
              "<span>" + (anatomyStep === 1 ? "0.5 kg · stretch 4" : "1.0 kg · stretch 8") + "</span>" +
            "</div>" +
            '<div class="anatomy-dock-bar">' +
              '<div style="display:flex;align-items:center;gap:8px;">' +
                '<button type="button" class="pui-btn" data-anat-step="toggle">‹ ' + anatomyStep + ' / 2 ›</button>' +
                '<strong style="font-size:12.5px;">' + (anatomyStep === 1 ? "A light load" : "Twice the load") + "</strong>" +
              "</div>" +
              '<button type="button" class="pui-btn pui-btn--primary" data-anat-explode>' + (anatomyExploded ? "↙ Put together" : "↗ Take apart") + "</button>" +
            "</div>" +
          "</div>" +
          '<aside class="anatomy-inspector">' +
            '<div class="pui-segmented">' +
              '<button type="button" class="pui-seg-btn ' + (anatomyTab === "how" ? "is-active" : "") + '" data-anat-tab="how">How it works</button>' +
              '<button type="button" class="pui-seg-btn ' + (anatomyTab === "parts" ? "is-active" : "") + '" data-anat-tab="parts">Parts <span class="pui-seg-count">9</span></button>' +
            "</div>" +
            (anatomyTab === "how"
              ? '<p style="margin:0;font-size:12.5px;color:var(--muted-foreground);line-height:1.5;">A spring scale: a weight on the pan stretches the spring, and the needle turns by the same amount (Hooke’s Law F = kx).</p>' +
                '<button type="button" class="pui-btn" style="justify-content:flex-start;height:auto;padding:9px;" data-anat-set-step="1"><strong>1 · A light load</strong></button>' +
                '<button type="button" class="pui-btn" style="justify-content:flex-start;height:auto;padding:9px;" data-anat-set-step="2"><strong>2 · Twice the load</strong></button>' +
                '<div style="margin-top:auto;padding:9px;border-radius:10px;background:var(--secondary);font-size:12px;">Selected: <strong>' + anatomyActivePart + "</strong></div>"
              : '<div style="display:flex;flex-direction:column;gap:5px;">' +
                  ["Spring", "Weight", "Needle", "Scale pan", "Cantilever arm", "Base plate"].map(function (p) {
                    return '<button type="button" class="pui-menu-item ' + (anatomyActivePart === p ? "is-selected" : "") + '" data-anat-part="' + p + '"><span>' + p + '</span><span class="pui-menu-item__meta">3D</span></button>';
                  }).join("") +
                "</div>") +
          "</aside>" +
        "</div>";
      return;
    }

    // 3. WHITEBOARD — RoughJS Cross-Hatched Glycolysis -> Krebs -> ATP Synthase + Tool Dock (bv-13)
    if (tool === "whiteboard") {
      viewerTitle.textContent = "Stages of respiration sketch";
      viewerSub.textContent = "roughjs hachure + Excalifont · 7 theme-adaptive OKLCH colors";
      viewerMount.innerHTML =
        '<div class="whiteboard-stage">' +
          '<svg viewBox="0 0 620 190" style="width:100%;max-width:620px;height:185px;" role="img" aria-label="Hand-Drawn Respiration Whiteboard">' +
            '<defs>' +
              '<pattern id="hBlue" width="6" height="6" patternTransform="rotate(35)" patternUnits="userSpaceOnUse"><line x1="0" y1="0" x2="0" y2="6" stroke="var(--info)" stroke-width="1.3" opacity="0.32"/></pattern>' +
              '<pattern id="hGreen" width="6" height="6" patternTransform="rotate(35)" patternUnits="userSpaceOnUse"><line x1="0" y1="0" x2="0" y2="6" stroke="var(--success)" stroke-width="1.3" opacity="0.32"/></pattern>' +
              '<pattern id="hViolet" width="6" height="6" patternTransform="rotate(35)" patternUnits="userSpaceOnUse"><line x1="0" y1="0" x2="0" y2="6" stroke="var(--chart-5)" stroke-width="1.3" opacity="0.32"/></pattern>' +
            "</defs>" +
            // Hand-drawn Glycolysis Box
            '<rect x="34" y="42" width="142" height="58" rx="13" fill="url(#hBlue)" stroke="var(--info)" stroke-width="2"/>' +
            '<text x="105" y="77" text-anchor="middle" font-family="var(--font-hand)" font-size="18" fill="var(--foreground)">Glycolysis</text>' +
            '<path d="M182 71 L234 71 M226 65 L235 71 L226 77" fill="none" stroke="var(--foreground)" stroke-width="1.8" stroke-linecap="round"/>' +
            // Hand-drawn Krebs Cycle Box
            '<rect x="242" y="42" width="146" height="58" rx="13" fill="url(#hGreen)" stroke="var(--success)" stroke-width="2"/>' +
            '<text x="315" y="77" text-anchor="middle" font-family="var(--font-hand)" font-size="18" fill="var(--foreground)">Krebs cycle</text>' +
            '<path d="M394 71 L444 71 M436 65 L445 71 L436 77" fill="none" stroke="var(--foreground)" stroke-width="1.8" stroke-linecap="round"/>' +
            // Hand-drawn ATP Synthase Ellipse
            '<ellipse cx="524" cy="71" rx="72" ry="34" fill="url(#hViolet)" stroke="var(--chart-5)" stroke-width="2"/>' +
            '<text x="524" y="77" text-anchor="middle" font-family="var(--font-hand)" font-size="17.5" fill="var(--foreground)">ATP synthase</text>' +
            // Handwritten Yield Row
            '<text x="312" y="142" text-anchor="middle" font-family="var(--font-hand)" font-size="17" fill="var(--foreground)">2 ATP   →   2 ATP   →   ~28 ATP' + (wbExtraSketch ? "   + H₂O (O₂ sink)" : "") + "</text>" +
          "</svg>" +
          '<div style="display:flex;align-items:center;justify-content:space-between;width:100%;gap:10px;flex-wrap:wrap;">' +
            '<div class="wb-floating-dock" role="toolbar" aria-label="Whiteboard Tools">' +
              [["hand","✋"],["select","↖"],["rect","▢"],["diamond","◇"],["circle","○"],["arrow","↗"],["pen","✎"],["text","Aa"]].map(function (t) {
                return '<button type="button" class="wb-tool-pill ' + (wbActiveTool === t[0] ? "is-active" : "") + '" data-wb-tool="' + t[0] + '">' + t[1] + "</button>";
              }).join("") +
            "</div>" +
            '<button type="button" class="pui-btn pui-btn--primary" data-wb-ask-ai>✦ Ask AI + Nib to extend sketch</button>' +
          "</div>" +
        "</div>";
      return;
    }

    // 4. FLASHCARDS — #CFEBFF Sky 36px 3D Flip Deck + Peeking Nib (bv-21)
    if (tool === "flashcards") {
      viewerTitle.textContent = "Cellular respiration flashcards";
      viewerSub.textContent = "3 sources · .theme-light #CFEBFF Sky pad · Space to flip";
      const c = fcCards[fcIdx % fcCards.length];
      viewerMount.innerHTML =
        '<div class="storybook-sky-pad">' +
          '<div style="font-size:12px;font-weight:700;">🐦 Nib peeking · Card ' + ((fcIdx % fcCards.length) + 1) + " of " + fcCards.length + "</div>" +
          '<div class="fc-3d-card ' + (fcFlipped ? "is-flipped" : "") + '" data-fc-flip tabindex="0" role="button">' +
            '<div style="font-size:clamp(18px,2vw,24px);font-weight:700;line-height:1.3;">' + (fcFlipped ? c.a : c.q) + "</div>" +
            '<div style="font-size:12px;opacity:0.7;">' + (fcFlipped ? "Answer · Click to flip back" : "Click card to flip 3D") + "</div>" +
          "</div>" +
          '<div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">' +
            '<button type="button" class="pui-btn" style="background:#FFF;color:#17115C;border:0;height:36px;border-radius:14px;" data-fc-rate="learn">↺ Still learning (' + fcLearning + ")</button>" +
            '<button type="button" class="pui-btn" style="background:#FFF;color:#008A5C;border:0;height:36px;border-radius:14px;font-weight:700;" data-fc-rate="knew">✓ I knew it (' + fcKnew + ")</button>" +
          "</div>" +
        "</div>";
      return;
    }

    // 5. AUDIO OVERVIEW — Dual-Host Maya & Theo + 120-Bar Gradient Soundwave (bv-10)
    if (tool === "audio") {
      viewerTitle.textContent = "Following one glucose molecule";
      viewerSub.textContent = "Dual-host WebAudio RMS lip-sync · Maya & Theo · ElevenLabs";
      const bars = [];
      for (let i = 0; i < 64; i++) {
        const x = 4 + i * 7.2;
        const h = 7 + ((i * 19 + (audioPlaying ? 11 : 3)) % 25);
        const col = i % 12 < 6 ? "#10B981" : "#8B5CF6";
        bars.push('<line x1="' + x + '" y1="' + (20 - h / 2) + '" x2="' + x + '" y2="' + (20 + h / 2) + '" stroke="' + col + '" stroke-width="3" stroke-linecap="round" opacity="' + (i < 28 ? "1" : "0.35") + '"/>');
      }
      viewerMount.innerHTML =
        '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px;">' +
          '<div style="border-radius:18px;background:#150F66;color:#FFF;padding:16px;display:flex;flex-direction:column;justify-content:space-between;gap:12px;">' +
            '<div style="font-weight:600;font-size:13.5px;">🎙 Maya (Green) · Nib · Theo (Violet)</div>' +
            '<div style="display:flex;gap:8px;">' +
              '<span style="padding:4px 10px;border-radius:99px;background:rgba(16,185,129,0.22);font-size:11.5px;">Maya ·······</span>' +
              '<span style="padding:4px 10px;border-radius:99px;background:rgba(139,92,246,0.22);font-size:11.5px;">Theo ·······</span>' +
            "</div>" +
          "</div>" +
          '<div style="display:flex;flex-direction:column;gap:8px;">' +
            '<div style="padding:10px 12px;border-radius:12px;background:color-mix(in srgb, var(--success) 12%, var(--secondary));font-size:13px;"><strong style="color:var(--success);">Maya (0:04):</strong> Right, glycolysis nets just two ATP. The real payoff is in the mitochondria [1].</div>' +
            '<div style="padding:10px 12px;border-radius:12px;background:var(--secondary);font-size:13px;"><strong style="color:var(--chart-5);">Theo (0:07):</strong> That’s where ATP synthase spins like a turbine driven by protons [2].</div>' +
          "</div>" +
        "</div>" +
        '<div style="margin-top:10px;display:flex;align-items:center;gap:10px;">' +
          '<button type="button" class="pui-btn pui-btn--primary" data-audio-play>' + (audioPlaying ? "❚❚ Pause" : "▶ Play 1×") + "</button>" +
          '<svg viewBox="0 0 465 40" style="flex:1;height:36px;">' + bars.join("") + "</svg>" +
        "</div>";
      return;
    }

    // 6. SOURCE COMPARE — 2-4 Source Sticky Verdict Matrix (Agreed, Differ, Conflict, Only one)
    if (tool === "compare") {
      viewerTitle.textContent = "Multi-Source Bioenergetics Verdict Matrix";
      viewerSub.textContent = "Compares 3 selected PDFs across 4 semantic verdict tones";
      viewerMount.innerHTML =
        '<div style="overflow-x:auto;border:1px solid var(--border);border-radius:12px;">' +
          '<table style="width:100%;border-collapse:collapse;font-size:12px;">' +
            '<thead><tr style="background:var(--secondary);text-align:left;"><th style="padding:8px 10px;">Topic</th><th style="padding:8px 10px;">Campbell [1]</th><th style="padding:8px 10px;">Lehninger [2]</th><th style="padding:8px 10px;">Verdict</th></tr></thead>' +
            "<tbody>" +
              '<tr style="border-top:1px solid var(--border);"><td style="padding:8px 10px;font-weight:600;">Glycolysis Net Yield</td><td style="padding:8px 10px;">2 ATP + 2 NADH</td><td style="padding:8px 10px;">2 ATP + 2 NADH</td><td style="padding:8px 10px;"><span style="color:var(--success);font-weight:600;">● Agreed</span></td></tr>' +
              '<tr style="border-top:1px solid var(--border);"><td style="padding:8px 10px;font-weight:600;">Total ATP / Glucose</td><td style="padding:8px 10px;">~30–32 ATP</td><td style="padding:8px 10px;">30 or 32 (shuttle)</td><td style="padding:8px 10px;"><span style="color:var(--warning);font-weight:600;">◐ Partial / Differ</span></td></tr>' +
              '<tr style="border-top:1px solid var(--border);"><td style="padding:8px 10px;font-weight:600;">c-Ring Subunit Count</td><td style="padding:8px 10px;">—</td><td style="padding:8px 10px;">8–15 c-subunits</td><td style="padding:8px 10px;"><span style="color:var(--info);font-weight:600;">◆ Unique [2]</span></td></tr>' +
              '<tr style="border-top:1px solid var(--border);"><td style="padding:8px 10px;font-weight:600;">Old 38-ATP Estimate</td><td style="padding:8px 10px;">Deprecated</td><td style="padding:8px 10px;">Overstates P/O ratio</td><td style="padding:8px 10px;"><span style="color:var(--destructive);font-weight:600;">✕ Contradicts legacy</span></td></tr>' +
            "</tbody>" +
          "</table>" +
        "</div>";
      return;
    }

    // 7. MIND MAP — Tree | Diagram + Pele 12-Kind Mermaid SVG
    if (tool === "mindmap") {
      viewerTitle.textContent = "Cellular Respiration Concept Map";
      viewerSub.textContent = "Tree | Pele (pele@1.9.0) 12 Mermaid Diagram Types";
      viewerMount.innerHTML =
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">' +
          '<div class="pui-segmented">' +
            '<button type="button" class="pui-seg-btn ' + (mindMode === "tree" ? "is-active" : "") + '" data-mind-mode="tree">Tree</button>' +
            '<button type="button" class="pui-seg-btn ' + (mindMode === "diagram" ? "is-active" : "") + '" data-mind-mode="diagram">Pele Diagram (12 types)</button>' +
          "</div>" +
          '<span class="mono" style="font-size:11px;color:var(--muted-foreground);">Click node → Ask in chat</span>' +
        "</div>" +
        '<svg viewBox="0 0 540 140" style="width:100%;height:140px;background:var(--secondary);border-radius:12px;border:1px solid var(--border);">' +
          '<path d="M130 70 C180 70, 180 28, 230 28 M130 70 L230 70 M130 70 C180 70, 180 112, 230 112 M360 112 L415 112" fill="none" stroke="var(--info)" stroke-width="1.6"/>' +
          '<rect x="20" y="52" width="110" height="36" rx="9" fill="var(--primary)"/><text x="75" y="74" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--primary-foreground)">Glucose (6C)</text>' +
          '<rect x="230" y="12" width="130" height="32" rx="8" fill="var(--card)" stroke="var(--chart-2)"/><text x="295" y="32" text-anchor="middle" font-size="11" fill="var(--foreground)">Glycolysis · 2 ATP</text>' +
          '<rect x="230" y="54" width="130" height="32" rx="8" fill="var(--card)" stroke="var(--chart-3)"/><text x="295" y="74" text-anchor="middle" font-size="11" fill="var(--foreground)">Krebs · NADH/FADH₂</text>' +
          '<rect x="230" y="96" width="130" height="32" rx="8" fill="var(--card)" stroke="var(--chart-5)"/><text x="295" y="116" text-anchor="middle" font-size="11" fill="var(--foreground)">ETC Proton Gradient</text>' +
          '<rect x="415" y="96" width="108" height="32" rx="8" fill="var(--info)"/><text x="469" y="116" text-anchor="middle" font-size="11" font-weight="600" fill="#FFF">~28 ATP Rotor</text>' +
        "</svg>";
      return;
    }

    // 8. DATA TABLE — Table | Cards | Chart + Inline Proportional Numeric Bars
    if (tool === "datatable") {
      viewerTitle.textContent = "Auto-Typed Bioenergetics Data Table";
      viewerSub.textContent = "Table | Cards | Chart · Inline proportional numeric bars";
      viewerMount.innerHTML =
        '<div class="pui-segmented" style="margin-bottom:8px;">' +
          ["table", "cards", "chart"].map(function (m) {
            return '<button type="button" class="pui-seg-btn ' + (tableMode === m ? "is-active" : "") + '" data-dt-mode="' + m + '">' + m.toUpperCase() + "</button>";
          }).join("") +
        "</div>" +
        '<div style="overflow-x:auto;border:1px solid var(--border);border-radius:12px;">' +
          '<table style="width:100%;border-collapse:collapse;font-size:12px;">' +
            '<thead><tr style="background:var(--secondary);text-align:left;"><th style="padding:8px 10px;">Stage</th><th style="padding:8px 10px;">Location</th><th style="padding:8px 10px;">O₂</th><th style="padding:8px 10px;">Net ATP (Proportional)</th></tr></thead>' +
            "<tbody>" +
              '<tr style="border-top:1px solid var(--border);"><td style="padding:8px 10px;font-weight:600;">Glycolysis</td><td style="padding:8px 10px;">Cytosol</td><td style="padding:8px 10px;">—</td><td style="padding:8px 10px;"><div style="background:color-mix(in srgb,var(--info) 20%,transparent);width:14%;padding:2px 6px;border-radius:4px;" class="mono">2</div></td></tr>' +
              '<tr style="border-top:1px solid var(--border);"><td style="padding:8px 10px;font-weight:600;">Krebs Cycle [1]</td><td style="padding:8px 10px;">Matrix</td><td style="padding:8px 10px;">✓</td><td style="padding:8px 10px;"><div style="background:color-mix(in srgb,var(--info) 20%,transparent);width:14%;padding:2px 6px;border-radius:4px;" class="mono">2</div></td></tr>' +
              '<tr style="border-top:1px solid var(--border);"><td style="padding:8px 10px;font-weight:600;">ETC + Synthase [2]</td><td style="padding:8px 10px;">Inner Cristae</td><td style="padding:8px 10px;">✓</td><td style="padding:8px 10px;"><div style="background:color-mix(in srgb,var(--info) 32%,transparent);width:92%;padding:2px 8px;border-radius:4px;font-weight:700;" class="mono">28 ATP</div></td></tr>' +
            "</tbody>" +
          "</table>" +
        "</div>";
      return;
    }

    // 9. SLIDE DECK — 16:9 Stage + Thumbnail Rail
    if (tool === "slides") {
      const deck = [
        { t: "01 · How Cells Mint Energy", b: "From 1 glucose molecule to ~32 ATP across three coupled stages [1][2]." },
        { t: "02 · F₁F₀ Rotary Catalysis", b: "Electrochemical H⁺ gradient drives mechanical rotation at 300 ATP/sec [2]." },
        { t: "03 · Anaerobic Fermentation", b: "Without O₂, Complex IV stalls and glycolysis nets 2 ATP via NAD⁺ recycling [3]." }
      ];
      const cur = deck[slideNum % deck.length];
      viewerTitle.textContent = "16:9 Slide Deck · pptxgenjs & @page PDF";
      viewerSub.textContent = "9 cqw container-query layouts";
      viewerMount.innerHTML =
        '<div style="display:grid;grid-template-columns:130px minmax(0,1fr);gap:10px;">' +
          '<div style="display:flex;flex-direction:column;gap:6px;">' +
            deck.map(function (s, idx) {
              return '<button type="button" class="pui-btn" style="height:auto;padding:7px;justify-content:flex-start;font-size:11px;border-color:' + (idx === slideNum ? "var(--info)" : "var(--border)") + ';" data-slide-idx="' + idx + '">' + s.t.slice(0, 18) + "…</button>";
            }).join("") +
          "</div>" +
          '<div style="border-radius:14px;padding:22px;background:var(--primary);color:var(--primary-foreground);min-height:140px;display:flex;flex-direction:column;justify-content:center;">' +
            '<div style="width:36px;height:4px;background:var(--info);border-radius:2px;margin-bottom:10px;"></div>' +
            '<h3 style="margin:0 0 6px;font-size:20px;">' + cur.t + "</h3>" +
            '<p style="margin:0;font-size:13px;opacity:0.86;">' + cur.b + "</p>" +
          "</div>" +
        "</div>";
      return;
    }

    // 10. REPORT / 11. INFOGRAPHIC / 12. SANDBOX ARTIFACT
    const extraTools = {
      report: {
        title: "Grounded Briefing Report · 220 WPM Rail",
        sub: "Exports RTL-aware .docx & .md · 700px measure",
        html: '<div style="padding:14px 18px;border-radius:14px;background:var(--card);border:1px solid var(--border);border-left:4px solid var(--info);"><h3 style="margin:0 0 6px;font-size:17px;">Executive Synthesis: Chemiosmotic Coupling</h3><p style="margin:0;font-size:13.5px;line-height:1.65;color:var(--muted-foreground);">Across Campbell [1], Lehninger [2], and Alberts [3], oxidative phosphorylation accounts for ~88% of cellular ATP yield by coupling electron transport across Complexes I–IV to F₁F₀ rotary catalysis.</p></div>'
      },
      infographic: {
        title: "Spelling-Verified Visual Poster + Cited Brief",
        sub: "Two-pass LLM Brief -> GPT/Gemini Image + Canvas Zoom",
        html: '<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;">' +
          '<div style="padding:14px;border-radius:12px;background:var(--secondary);text-align:center;"><div style="font-size:24px;font-weight:800;color:var(--chart-2);">2 ATP</div><div style="font-size:11.5px;color:var(--muted-foreground);">Glycolysis (Cytosol) [1]</div></div>' +
          '<div style="padding:14px;border-radius:12px;background:var(--secondary);text-align:center;"><div style="font-size:24px;font-weight:800;color:var(--chart-3);">2 ATP</div><div style="font-size:11.5px;color:var(--muted-foreground);">Citric Acid Cycle [1]</div></div>' +
          '<div style="padding:14px;border-radius:12px;background:var(--secondary);text-align:center;"><div style="font-size:24px;font-weight:800;color:var(--chart-5);">28 ATP</div><div style="font-size:11.5px;color:var(--muted-foreground);">F₁F₀ Synthase Rotor [2]</div></div>' +
        "</div>"
      },
      artifact: {
        title: "Opaque-Origin Sandbox Artifact (/plugin-host.html)",
        sub: "sandbox='allow-scripts' · connect-src 'none' · live :root OKLCH injection",
        html: '<div style="padding:14px;border-radius:12px;background:var(--secondary);border:1px solid var(--border);display:flex;flex-direction:column;gap:8px;">' +
          '<div style="display:flex;justify-content:space-between;font-size:12.5px;"><strong>Interactive H⁺ Gradient Simulator</strong><span class="mono" id="sim-atp-out" style="color:var(--success);">28 ATP/glucose</span></div>' +
          '<input type="range" min="0" max="100" value="85" id="sim-proton-slider" aria-label="Proton Gradient Slider">' +
          '<div class="mono" style="font-size:11px;color:var(--muted-foreground);">Drag Δp (mV) slider inside sandboxed mini-app · Grounded in [2][3]</div>' +
        "</div>"
      }
    };
    const ex = extraTools[tool] || extraTools.report;
    viewerTitle.textContent = ex.title;
    viewerSub.textContent = ex.sub;
    viewerMount.innerHTML = ex.html;
  }

  document.querySelectorAll("[data-studio-tool]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      renderStudioTool(btn.getAttribute("data-studio-tool"));
    });
  });

  if (viewerMount) {
    viewerMount.addEventListener("click", function (e) {
      const qOpt = e.target.closest("[data-quiz-opt]");
      if (qOpt) {
        quizPick = qOpt.getAttribute("data-quiz-opt");
        renderStudioTool("quiz");
        return;
      }
      if (e.target.closest("[data-quiz-hint]")) {
        if (quizPick) { quizPick = null; quizShowHint = false; }
        else quizShowHint = !quizShowHint;
        renderStudioTool("quiz");
        return;
      }
      if (e.target.closest("[data-anat-explode]")) {
        anatomyExploded = !anatomyExploded;
        renderStudioTool("anatomy");
        return;
      }
      if (e.target.closest("[data-anat-step]")) {
        anatomyStep = anatomyStep === 1 ? 2 : 1;
        renderStudioTool("anatomy");
        return;
      }
      const setStep = e.target.closest("[data-anat-set-step]");
      if (setStep) {
        anatomyStep = Number(setStep.getAttribute("data-anat-set-step"));
        renderStudioTool("anatomy");
        return;
      }
      const aPart = e.target.closest("[data-anat-part]");
      if (aPart) {
        anatomyActivePart = aPart.getAttribute("data-anat-part");
        renderStudioTool("anatomy");
        return;
      }
      const aTab = e.target.closest("[data-anat-tab]");
      if (aTab) {
        anatomyTab = aTab.getAttribute("data-anat-tab");
        renderStudioTool("anatomy");
        return;
      }
      const wbT = e.target.closest("[data-wb-tool]");
      if (wbT) {
        wbActiveTool = wbT.getAttribute("data-wb-tool");
        renderStudioTool("whiteboard");
        return;
      }
      if (e.target.closest("[data-wb-ask-ai]")) {
        wbExtraSketch = !wbExtraSketch;
        renderStudioTool("whiteboard");
        showToast("DrawingNib sketched O₂ terminal sink onto Whiteboard");
        return;
      }
      if (e.target.closest("[data-fc-flip]")) {
        fcFlipped = !fcFlipped;
        renderStudioTool("flashcards");
        return;
      }
      const fcRate = e.target.closest("[data-fc-rate]");
      if (fcRate) {
        if (fcRate.getAttribute("data-fc-rate") === "knew") fcKnew++;
        else fcLearning++;
        fcIdx++;
        fcFlipped = false;
        renderStudioTool("flashcards");
        return;
      }
      if (e.target.closest("[data-audio-play]")) {
        audioPlaying = !audioPlaying;
        renderStudioTool("audio");
        return;
      }
      const mm = e.target.closest("[data-mind-mode]");
      if (mm) { mindMode = mm.getAttribute("data-mind-mode"); renderStudioTool("mindmap"); return; }
      const dtm = e.target.closest("[data-dt-mode]");
      if (dtm) { tableMode = dtm.getAttribute("data-dt-mode"); renderStudioTool("datatable"); return; }
      const sl = e.target.closest("[data-slide-idx]");
      if (sl) { slideNum = Number(sl.getAttribute("data-slide-idx")); renderStudioTool("slides"); }
    });

    viewerMount.addEventListener("input", function (e) {
      if (e.target.id === "sim-proton-slider") {
        const val = Number(e.target.value);
        const out = document.getElementById("sim-atp-out");
        if (out) out.textContent = Math.max(2, Math.round((val / 100) * 32)) + " ATP/glucose";
      }
    });
  }

  renderStudioTool("quiz");

  document.getElementById("btn-annotate-in-wb").addEventListener("click", function () {
    renderStudioTool("whiteboard");
    showToast("Rasterized figure → opened in Whiteboard for markup");
  });

  document.getElementById("btn-export-studio").addEventListener("click", function () {
    showToast("Exported " + currentStudioTool + " output locally");
  });

  document.getElementById("btn-cycle-studio-tool").addEventListener("click", function () {
    const seq = ["quiz", "anatomy", "whiteboard", "flashcards", "audio", "compare", "mindmap", "datatable", "slides", "report", "infographic", "artifact"];
    renderStudioTool(seq[(seq.indexOf(currentStudioTool) + 1) % seq.length]);
  });

  document.querySelectorAll("[data-studio-pane]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const mode = btn.getAttribute("data-studio-pane");
      document.querySelectorAll("[data-studio-pane]").forEach(function (b) { b.classList.toggle("is-active", b === btn); });
      const chatSplit = document.getElementById("chat-and-sources-split");
      const heroViewer = document.getElementById("studio-hero-viewer");
      if (mode === "focus") { chatSplit.hidden = true; heroViewer.hidden = false; }
      else if (mode === "sources") { chatSplit.hidden = false; heroViewer.hidden = false; selectCitation("2"); }
      else { chatSplit.hidden = false; heroViewer.hidden = false; }
    });
  });

  /* ------------------------------------------------------------------------
     6. POPOVERS, MODELPICKER (EFFORT), USAGE RING & BIDIRECTIONAL CITATIONS
     ------------------------------------------------------------------------ */
  const popovers = [
    ["notebook-picker-btn", "notebook-picker-menu"],
    ["model-picker-btn", "model-picker-menu"],
    ["docs-open-btn", "docs-open-menu"]
  ];

  function closeAllPopovers(exceptId) {
    popovers.forEach(function (p) {
      const b = document.getElementById(p[0]);
      const m = document.getElementById(p[1]);
      if (m && p[1] !== exceptId) {
        m.hidden = true;
        if (b) b.setAttribute("aria-expanded", "false");
      }
    });
  }

  popovers.forEach(function (p) {
    const b = document.getElementById(p[0]);
    const m = document.getElementById(p[1]);
    if (!b || !m) return;
    b.addEventListener("click", function (e) {
      e.stopPropagation();
      const open = m.hidden;
      closeAllPopovers(p[1]);
      m.hidden = !open;
      b.setAttribute("aria-expanded", String(open));
    });
  });

  document.addEventListener("click", function (e) {
    if (!e.target.closest(".notebook-picker-wrap") && !e.target.closest(".wikilink-composer-bar")) {
      closeAllPopovers();
      const wlm = document.getElementById("wikilink-suggest-menu");
      if (wlm) wlm.hidden = true;
    }
  });

  document.querySelectorAll("[data-pick-notebook]").forEach(function (item) {
    item.addEventListener("click", function () {
      const t = item.getAttribute("data-pick-notebook");
      document.getElementById("active-notebook-label").textContent = t;
      closeAllPopovers();
      showToast("Notebook → " + t);
    });
  });

  document.querySelectorAll("[data-pick-model]").forEach(function (item) {
    item.addEventListener("click", function () {
      const m = item.getAttribute("data-pick-model");
      document.getElementById("active-model-chip-text").textContent = m;
      document.querySelectorAll("[data-pick-model]").forEach(function (el) { el.classList.toggle("is-selected", el === item); });
      closeAllPopovers();
      showToast("Model → " + m);
    });
  });

  document.querySelectorAll("[data-set-effort]").forEach(function (eb) {
    eb.addEventListener("click", function (e) {
      e.stopPropagation();
      const ef = eb.getAttribute("data-set-effort");
      document.getElementById("active-effort-label").textContent = ef;
      document.querySelectorAll("[data-set-effort]").forEach(function (x) { x.classList.toggle("is-active", x === eb); });
      showToast("Thinking Effort → " + ef);
    });
  });

  // 16px SVG Context Usage Ring (<70% --info, 70-90% --warning, >=90% --destructive)
  const usageStates = [
    { pct: 42, dash: "15.8 37.7", stroke: "var(--info)", msg: "Context Usage: 42% (13.7k / 32.7k tokens · --info)" },
    { pct: 78, dash: "29.4 37.7", stroke: "var(--warning)", msg: "Context Usage: 78% (25.5k / 32.7k tokens · --warning)" },
    { pct: 94, dash: "35.4 37.7", stroke: "var(--destructive)", msg: "Context Usage: 94% (30.8k / 32.7k tokens · --destructive)" }
  ];
  let usageIdx = 0;
  document.getElementById("usage-ring-btn").addEventListener("click", function () {
    usageIdx = (usageIdx + 1) % usageStates.length;
    const u = usageStates[usageIdx];
    document.getElementById("usage-ring-pct").textContent = u.pct + "%";
    const arc = document.getElementById("usage-ring-arc");
    arc.setAttribute("stroke-dasharray", u.dash);
    arc.setAttribute("stroke", u.stroke);
    showToast(u.msg);
  });

  // Bidirectional [1][2][3] Citations
  const passages = {
    "1": { loc: "[1] Campbell Biology · Ch. 9, p. 168", html: "“Acetyl-CoA enters the matrix where <mark>the Krebs cycle loads high-energy electrons onto three NADH and one FADH₂</mark> per turn.”" },
    "2": { loc: "[2] Lehninger Biochem · Ch. 19, p. 714", html: "“Proton flow down the cristae gradient drives <mark>mechanical rotation of the F₀ c-ring and γ-stalk to synthesize ATP</mark> at 300/sec.”" },
    "3": { loc: "[3] Alberts Cell Biology · Ch. 14, p. 769", html: "“At Complex IV, <mark>oxygen accepts terminal electrons to form water; without O₂, the chain stalls</mark> and glycolysis nets 2 ATP.”" }
  };

  function selectCitation(id) {
    const p = passages[id];
    if (!p) return;
    document.getElementById("active-cite-pill").textContent = "[" + id + "]";
    document.getElementById("passage-loc-title").textContent = p.loc;
    document.getElementById("passage-quote-html").innerHTML = p.html;
    document.querySelectorAll(".cite-chip").forEach(function (c) { c.classList.toggle("is-active", c.getAttribute("data-cite-id") === id); });
    document.querySelectorAll(".source-file-item").forEach(function (r) { r.classList.toggle("is-active", r.getAttribute("data-cite-id") === id); });
  }

  document.getElementById("view-studio").addEventListener("click", function (e) {
    const c = e.target.closest("[data-cite-id]");
    if (c) selectCitation(c.getAttribute("data-cite-id"));
  });

  document.getElementById("view-studio").addEventListener("mouseover", function (e) {
    const c = e.target.closest("[data-cite-id]");
    if (!c) return;
    const id = c.getAttribute("data-cite-id");
    document.querySelectorAll('[data-cite-id="' + id + '"]').forEach(function (el) { el.classList.add("is-lit"); });
  });
  document.getElementById("view-studio").addEventListener("mouseout", function (e) {
    const c = e.target.closest("[data-cite-id]");
    if (!c) return;
    document.querySelectorAll(".is-lit").forEach(function (el) { el.classList.remove("is-lit"); });
  });

  document.getElementById("btn-add-source-quick").addEventListener("click", function () {
    showToast("AddSourceDialog: 17 formats (File · Cloud · YouTube URL · Text)");
  });

  document.getElementById("grounding-toggle-btn").addEventListener("click", function (e) {
    const b = e.currentTarget;
    const web = b.textContent.indexOf("Web") === -1;
    b.textContent = web ? "Sources + Web" : "Sources · 3";
    showToast("Grounding → " + b.textContent);
  });

  document.getElementById("voice-wave-btn").addEventListener("click", function () {
    const inp = document.getElementById("chat-prompt-input");
    inp.value = "How does brown fat UCP1 uncouple proton flow into heat?";
    showToast("Local Whisper transcribed voice question");
  });

  document.getElementById("chat-prompt-form").addEventListener("submit", function (e) {
    e.preventDefault();
    const inp = document.getElementById("chat-prompt-input");
    const q = inp.value.trim();
    if (!q) return;
    const stream = document.getElementById("chat-stream");
    const div = document.createElement("div");
    div.className = "chat-turn";
    div.innerHTML =
      '<div class="chat-user-bubble">' + q.replace(/</g, "&lt;") + "</div>" +
      '<div class="chat-ai-row"><span class="bot-scholar-avatar">🤖</span><div><p class="chat-ai-prose">Grounded across 3 local PDFs: UCP1 (thermogenin) lets protons bypass <strong>ATP synthase</strong> <button type="button" class="cite-chip is-active" data-cite-id="2">2</button>, dissipating the NADH gradient <button type="button" class="cite-chip" data-cite-id="1">1</button> directly as warmth.</p></div></div>';
    stream.appendChild(div);
    stream.scrollTop = stream.scrollHeight;
    inp.value = "";
    selectCitation("2");
  });

  /* ------------------------------------------------------------------------
     7. SCREEN 03 — INFINITE SPATIAL OBSIDIAN JSON CANVAS (.canvas)
     ------------------------------------------------------------------------ */
  let canvasZoom = 1;
  const canvasViewport = document.getElementById("spatial-canvas-viewport");
  const edgesSvg = document.getElementById("spatial-edges-svg");

  function drawSpatialEdges() {
    if (!edgesSvg || !canvasViewport || window.innerWidth <= 820) return;
    const pairs = [
      ["n1", "n2", "NADH feeds H⁺"],
      ["n2", "n3", "rotary torque"],
      ["n1", "n4", "no O₂ fallback"]
    ];
    const vpRect = canvasViewport.getBoundingClientRect();
    const lines = [];
    pairs.forEach(function (pair) {
      const a = canvasViewport.querySelector('[data-canvas-node="' + pair[0] + '"]');
      const b = canvasViewport.querySelector('[data-canvas-node="' + pair[1] + '"]');
      if (!a || !b) return;
      const ar = a.getBoundingClientRect();
      const br = b.getBoundingClientRect();
      const x1 = (ar.right - vpRect.left) / canvasZoom;
      const y1 = (ar.top + ar.height / 2 - vpRect.top) / canvasZoom;
      const x2 = (br.left - vpRect.left) / canvasZoom;
      const y2 = (br.top + br.height / 2 - vpRect.top) / canvasZoom;
      const mx = (x1 + x2) / 2;
      lines.push(
        '<path d="M ' + x1 + " " + y1 + " C " + mx + " " + y1 + ", " + mx + " " + y2 + ", " + x2 + " " + y2 + '" fill="none" stroke="var(--info)" stroke-width="1.8"/>' +
        '<text x="' + mx + '" y="' + ((y1 + y2) / 2 - 5) + '" text-anchor="middle" font-family="var(--font-mono)" font-size="10" fill="var(--muted-foreground)">' + pair[2] + "</text>"
      );
    });
    edgesSvg.innerHTML = lines.join("");
  }

  // Pointer Drag on Spatial Cards
  let dragCard = null;
  let dragOffX = 0;
  let dragOffY = 0;

  if (canvasViewport) {
    canvasViewport.addEventListener("pointerdown", function (e) {
      if (window.innerWidth <= 820) return;
      const card = e.target.closest(".spatial-node-card");
      if (!card) return;
      document.querySelectorAll(".spatial-node-card").forEach(function (c) { c.classList.toggle("is-selected", c === card); });
      dragCard = card;
      dragOffX = e.clientX - card.offsetLeft;
      dragOffY = e.clientY - card.offsetTop;
      card.setPointerCapture(e.pointerId);
    });
    canvasViewport.addEventListener("pointermove", function (e) {
      if (!dragCard) return;
      dragCard.style.left = Math.max(8, Math.min(820, e.clientX - dragOffX)) + "px";
      dragCard.style.top = Math.max(8, Math.min(410, e.clientY - dragOffY)) + "px";
      drawSpatialEdges();
    });
    canvasViewport.addEventListener("pointerup", function () { dragCard = null; });
  }

  document.querySelectorAll("[data-canvas-zoom]").forEach(function (zb) {
    zb.addEventListener("click", function () {
      canvasZoom = Math.max(0.7, Math.min(1.3, +(canvasZoom + Number(zb.getAttribute("data-canvas-zoom"))).toFixed(1)));
      canvasViewport.style.transform = "scale(" + canvasZoom + ")";
      document.getElementById("canvas-zoom-lbl").textContent = Math.round(canvasZoom * 100) + "%";
    });
  });

  document.getElementById("btn-add-canvas-node").addEventListener("click", function () {
    const div = document.createElement("div");
    div.className = "spatial-node-card";
    div.setAttribute("data-tone", "green");
    div.style.left = "590px";
    div.style.top = "300px";
    div.innerHTML = '<div class="mono" style="font-size:10px;color:var(--success);">NEW NODE</div><strong style="font-size:13px;">[[Krebs cycle]]</strong><p style="margin:5px 0 0;font-size:12px;color:var(--muted-foreground);">3 NADH + 1 FADH₂ per turn [1].</p>';
    canvasViewport.appendChild(div);
    showToast("Added spatial card to .canvas");
  });

  document.getElementById("btn-export-canvas-json").addEventListener("click", function () {
    copyText('{"nodes":[{"id":"n1","type":"file","file":"Cellular respiration.md"}],"edges":[{"fromNode":"n1","toNode":"n2"}]}', "JSON Canvas 1.0 (.canvas)");
  });

  /* ------------------------------------------------------------------------
     8. SCREEN 04 — NOTES, CLASSIC/CONSTELLATION GRAPH & @kloq + AUTOMATIONS
     ------------------------------------------------------------------------ */
  const notesDB = {
    "shipping-fridays": {
      title: "Shipping on Fridays",
      author: "✦ By Claude",
      vault: "engineering",
      path: "Product Engineering / Shipping on Fridays.md",
      body: '<p>After the <button type="button" class="wikilink-chip" data-goto-note="november-outage">[[November outage]]</button>, we agreed not to run schema migrations after Thursday 16:00 UTC unless paired on rollback duty.</p><p>UI &amp; docs patches can ship Friday once <button type="button" class="wikilink-chip" data-goto-note="release-checklist">[[Release checklist]]</button> passes via <button type="button" class="wikilink-chip" data-goto-note="mcp-sync-skill">[[MCP vault sync skill]]</button>.</p>',
      links: ["november-outage", "release-checklist", "mcp-sync-skill"]
    },
    "release-checklist": {
      title: "Release checklist",
      author: "✦ By You & Claude",
      vault: "engineering",
      path: "Product Engineering / Release checklist.md",
      body: '<p>Enforces the <button type="button" class="wikilink-chip" data-goto-note="shipping-fridays">[[Shipping on Fridays]]</button> schema freeze and runs <button type="button" class="wikilink-chip" data-goto-note="mcp-sync-skill">[[MCP vault sync skill]]</button> checks.</p>',
      links: ["shipping-fridays", "mcp-sync-skill", "november-outage"]
    },
    "november-outage": {
      title: "November outage",
      author: "✦ By You",
      vault: "engineering",
      path: "Product Engineering / November outage.md",
      body: '<p>19-minute queue lock that motivated <button type="button" class="wikilink-chip" data-goto-note="shipping-fridays">[[Shipping on Fridays]]</button> and <button type="button" class="wikilink-chip" data-goto-note="release-checklist">[[Release checklist]]</button>.</p>',
      links: ["shipping-fridays", "release-checklist"]
    },
    "cellular-respiration": {
      title: "Cellular respiration",
      author: "✦ By Juniper",
      vault: "biology",
      path: "Biology 201 / Cellular respiration.md",
      body: '<p>Cytosolic glycolysis nets 2 ATP, feeding Acetyl-CoA into the <button type="button" class="wikilink-chip" data-goto-note="krebs-cycle">[[Krebs cycle]]</button> and F₁F₀ ATP synthase.</p>',
      links: ["krebs-cycle", "mcp-sync-skill"]
    },
    "krebs-cycle": {
      title: "Krebs cycle",
      author: "✦ By Atlas",
      vault: "biology",
      path: "Biology 201 / Krebs cycle.md",
      body: '<p>Hans Krebs (1937) citric acid cycle inside <button type="button" class="wikilink-chip" data-goto-note="cellular-respiration">[[Cellular respiration]]</button>: yields 3 NADH, 1 FADH₂, 1 GTP/ATP.</p>',
      links: ["cellular-respiration"]
    },
    "mcp-sync-skill": {
      title: "MCP vault sync skill",
      author: "✦ By Codex",
      vault: "skills",
      path: "Skills / MCP vault sync skill.md",
      body: '<p>Bridges <button type="button" class="wikilink-chip" data-goto-note="release-checklist">[[Release checklist]]</button> and <button type="button" class="wikilink-chip" data-goto-note="cellular-respiration">[[Cellular respiration]]</button> FSRS schedules into @kloq.</p>',
      links: ["shipping-fridays", "release-checklist", "cellular-respiration"]
    }
  };

  let curNote = "shipping-fridays";
  let graphLook = "classic";

  function selectNote(id) {
    const n = notesDB[id];
    if (!n) return;
    curNote = id;
    document.getElementById("note-author-chip").textContent = n.author;
    document.getElementById("note-filepath").textContent = n.path;
    document.getElementById("note-doc-title").textContent = n.title;
    document.getElementById("note-markdown-body").innerHTML = n.body;
    document.querySelectorAll(".vault-note-row").forEach(function (r) { r.classList.toggle("is-active", r.getAttribute("data-note-id") === id); });
    document.getElementById("backlink-count").textContent = String(n.links.length);
    document.getElementById("note-backlinks-list").innerHTML = n.links.map(function (lid) {
      return '<button type="button" class="pui-btn" style="justify-content:flex-start;" data-goto-note="' + lid + '">← ' + notesDB[lid].title + "</button>";
    }).join("");
    document.getElementById("graph-selected-label").textContent = n.title;
    renderForceGraph();
  }

  document.getElementById("view-notes").addEventListener("click", function (e) {
    const nr = e.target.closest("[data-note-id]");
    if (nr) { selectNote(nr.getAttribute("data-note-id")); return; }
    const gn = e.target.closest("[data-goto-note]");
    if (gn) { selectNote(gn.getAttribute("data-goto-note")); return; }
    const vf = e.target.closest("[data-vault-filter]");
    if (vf) {
      const f = vf.getAttribute("data-vault-filter");
      document.querySelectorAll("[data-vault-filter]").forEach(function (b) { b.classList.toggle("is-active", b === vf); });
      document.querySelectorAll(".vault-note-row").forEach(function (r) {
        r.hidden = f !== "all" && r.getAttribute("data-note-vault") !== f;
      });
      return;
    }
    const gl = e.target.closest("[data-graph-look]");
    if (gl) {
      graphLook = gl.getAttribute("data-graph-look");
      document.querySelectorAll("[data-graph-look]").forEach(function (b) { b.classList.toggle("is-active", b === gl); });
      document.getElementById("graph-mode-caption").textContent =
        graphLook === "constellation" ? "CONSTELLATION RADIAL · --CHART-4 ★" : "CLASSIC D3-FORCE · #7C8CFF";
      renderForceGraph();
      return;
    }
    const rt = e.target.closest("[data-right-tab]");
    if (rt) {
      const t = rt.getAttribute("data-right-tab");
      document.querySelectorAll("[data-right-tab]").forEach(function (b) { b.classList.toggle("is-active", b === rt); });
      document.getElementById("pane-force-graph").hidden = t !== "graph";
      document.getElementById("graph-look-switcher").hidden = t !== "graph";
      document.getElementById("pane-kloq-calendar").hidden = t !== "kloq";
    }
  });

  const gPosClassic = {
    "shipping-fridays": [155, 95], "release-checklist": [262, 62], "november-outage": [66, 66],
    "mcp-sync-skill": [172, 162], "cellular-respiration": [108, 224], "krebs-cycle": [248, 226]
  };
  const gPosConstellation = {
    "mcp-sync-skill": [170, 132], "shipping-fridays": [170, 46], "release-checklist": [268, 92],
    "november-outage": [72, 92], "cellular-respiration": [102, 214], "krebs-cycle": [242, 214]
  };

  function renderForceGraph() {
    const svg = document.getElementById("vault-graph-svg");
    if (!svg) return;
    const coords = graphLook === "constellation" ? gPosConstellation : gPosClassic;
    const edges = [["shipping-fridays","release-checklist"],["shipping-fridays","november-outage"],["shipping-fridays","mcp-sync-skill"],["release-checklist","mcp-sync-skill"],["cellular-respiration","mcp-sync-skill"],["cellular-respiration","krebs-cycle"]];
    const rings = graphLook === "constellation"
      ? '<circle cx="170" cy="132" r="88" fill="none" stroke="var(--border)" stroke-dasharray="3 4"/>'
      : "";
    const eHtml = edges.map(function (p) {
      const a = coords[p[0]]; const b = coords[p[1]];
      if (graphLook === "constellation") {
        return '<path d="M ' + a[0] + " " + a[1] + " Q 170 132 " + b[0] + " " + b[1] + '" fill="none" stroke="var(--muted-foreground)" stroke-width="1.2" opacity="0.55"/>';
      }
      return '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="#7C8CFF" stroke-width="1.5" opacity="0.72"/>';
    }).join("");

    const nHtml = Object.keys(coords).map(function (id) {
      const pt = coords[id];
      const sel = id === curNote;
      const fill = graphLook === "constellation" ? "var(--chart-4)" : (sel ? "var(--primary)" : "var(--info)");
      const lblCls = graphLook === "constellation" ? "graph-node-label graph-node-label--constellation" : "graph-node-label";
      return (
        '<g class="graph-node-group" data-gnode="' + id + '">' +
          (sel ? '<circle cx="' + pt[0] + '" cy="' + pt[1] + '" r="11" fill="none" stroke="var(--info)" stroke-width="1.4"/>' : "") +
          '<circle cx="' + pt[0] + '" cy="' + pt[1] + '" r="' + (sel ? 6.5 : 4.8) + '" fill="' + fill + '"/>' +
          '<text class="' + lblCls + '" x="' + pt[0] + '" y="' + (pt[1] + 17) + '" text-anchor="middle">' + notesDB[id].title + "</text>" +
        "</g>"
      );
    }).join("");
    svg.innerHTML = rings + eHtml + nHtml;
  }

  document.getElementById("vault-graph-svg").addEventListener("click", function (e) {
    const g = e.target.closest("[data-gnode]");
    if (g) selectNote(g.getAttribute("data-gnode"));
  });

  // Wiki-link autocomplete
  const wlIn = document.getElementById("wikilink-live-input");
  const wlMenu = document.getElementById("wikilink-suggest-menu");
  if (wlIn && wlMenu) {
    wlIn.addEventListener("input", function () {
      const q = wlIn.value.replace(/^\[\[/, "").trim().toLowerCase();
      const hits = Object.keys(notesDB).filter(function (k) { return k !== curNote && notesDB[k].title.toLowerCase().indexOf(q) !== -1; });
      if (!hits.length) { wlMenu.hidden = true; return; }
      wlMenu.innerHTML = hits.map(function (k) {
        return '<button type="button" class="pui-menu-item" data-add-wl="' + k + '"><span>' + notesDB[k].title + '</span><span class="pui-menu-item__meta">[[link]]</span></button>';
      }).join("");
      wlMenu.hidden = false;
    });
    wlMenu.addEventListener("click", function (e) {
      const b = e.target.closest("[data-add-wl]");
      if (!b) return;
      const tid = b.getAttribute("data-add-wl");
      notesDB[curNote].body += '<p>Linked → <button type="button" class="wikilink-chip" data-goto-note="' + tid + '">[[' + notesDB[tid].title + "]]</button></p>";
      wlIn.value = ""; wlMenu.hidden = true;
      selectNote(curNote);
      showToast("Inserted [[" + notesDB[tid].title + "]]");
    });
  }
  document.getElementById("btn-insert-wikilink").addEventListener("click", function () {
    const tid = curNote === "krebs-cycle" ? "cellular-respiration" : "krebs-cycle";
    notesDB[curNote].body += '<p>Linked → <button type="button" class="wikilink-chip" data-goto-note="' + tid + '">[[' + notesDB[tid].title + "]]</button></p>";
    selectNote(curNote);
    showToast("Inserted [[" + notesDB[tid].title + "]]");
  });

  selectNote("shipping-fridays");

  // @kloq Calendar + Natural-Language Automations
  let kloqDay = 15;
  const kloqRuns = [
    { time: "14:00", title: "Juniper + Atlas · Revise glycolysis", sub: "@kloq study block · Needs OK" },
    { time: "17:00", title: "Every Friday · Biology 201 Quiz", sub: "NL Automation · Shield Ask first" }
  ];

  function renderKloq() {
    const grid = document.getElementById("kloq-grid");
    const agenda = document.getElementById("kloq-agenda-list");
    if (!grid || !agenda) return;
    const cells = ["Mo","Tu","We","Th","Fr","Sa","Su"].map(function (d) { return '<div class="kloq-dow">' + d + "</div>"; });
    for (let d = 1; d <= 28; d++) {
      const sel = d === kloqDay ? " is-selected" : "";
      const dots = (d % 5 === 0 || d === 15) ? '<span class="kloq-dots"><i class="kloq-dot kloq-dot--bot"></i><i class="kloq-dot kloq-dot--srs"></i></span>' : "";
      cells.push('<button type="button" class="kloq-day tabular-nums' + sel + '" data-kday="' + d + '"><span>' + d + "</span>" + dots + "</button>");
    }
    grid.innerHTML = cells.join("");
    agenda.innerHTML = kloqRuns.map(function (r) {
      return '<div style="padding:8px 10px;border-radius:10px;background:var(--secondary);border:1px solid var(--border);display:flex;justify-content:space-between;gap:8px;"><div><strong style="font-size:12px;">' + r.title + '</strong><div style="font-size:11px;color:var(--muted-foreground);">' + r.sub + '</div></div><span class="mono" style="font-size:11px;color:var(--muted-foreground);">' + r.time + "</span></div>";
    }).join("");
  }
  document.getElementById("kloq-grid").addEventListener("click", function (e) {
    const b = e.target.closest("[data-kday]");
    if (b) { kloqDay = Number(b.getAttribute("data-kday")); renderKloq(); }
  });
  document.getElementById("kloq-prev-month").addEventListener("click", function () { document.getElementById("kloq-month-label").textContent = "December 2026 · @kloq"; });
  document.getElementById("kloq-next-month").addEventListener("click", function () { document.getElementById("kloq-month-label").textContent = "January 2027 · @kloq"; });
  document.getElementById("kloq-today-btn").addEventListener("click", function () { kloqDay = 15; renderKloq(); });

  document.getElementById("nl-automation-form").addEventListener("submit", function (e) {
    e.preventDefault();
    const inp = document.getElementById("nl-auto-input");
    if (!inp.value.trim()) return;
    kloqRuns.unshift({ time: "FRI 17:00", title: inp.value.trim(), sub: "Compiled via /api/automations/draft · Ask first" });
    renderKloq();
    showToast("Drafted NL Automation onto @kloq schedule");
  });
  renderKloq();

  /* ------------------------------------------------------------------------
     9. SCREEN 05 — BOTS CUSTOMIZER, APPROVALS, LOOPBACK MCP & PLUGINS (BV-14)
     ------------------------------------------------------------------------ */
  let botPaint = "#10B981";
  let botPose = "waiting";
  let botAcc = "beanie";

  function renderBotSvg() {
    const stage = document.getElementById("bot-avatar-stage");
    if (!stage) return;
    document.getElementById("bot-pose-readout").textContent = botPose + " · " + botAcc;
    const hatSvg =
      botAcc === "beanie" ? '<path d="M34 32 C34 18, 66 18, 66 32 Z" fill="' + botPaint + '"/><circle cx="50" cy="18" r="4.5" fill="' + botPaint + '"/>' :
      botAcc === "cap"    ? '<polygon points="50,14 74,23 50,31 26,23" fill="#1E3A8A"/><line x1="68" y1="24" x2="68" y2="36" stroke="#FBBF24" stroke-width="2"/>' :
      botAcc === "chef"   ? '<ellipse cx="50" cy="21" rx="18" ry="9" fill="#FFF" stroke="#CBD5E1"/>' :
                            '<path d="M30 44 A20 20 0 0 1 70 44" fill="none" stroke="#8B5CF6" stroke-width="4"/><rect x="26" y="40" width="6" height="12" rx="3" fill="#8B5CF6"/><rect x="68" y="40" width="6" height="12" rx="3" fill="#8B5CF6"/>';
    const armWave = botPose === "waiting" || botPose === "happy" ? "M70 62 L84 46" : (botPose === "thinking" ? "M68 66 L56 54" : "M70 62 L76 74");
    stage.innerHTML =
      '<svg width="104" height="104" viewBox="0 0 100 100" aria-label="Customized Bot Character">' +
        '<rect x="31" y="30" width="38" height="30" rx="13" fill="' + botPaint + '"/>' +
        '<rect x="36" y="36" width="28" height="18" rx="8" fill="#FFFFFF"/>' +
        '<circle cx="44" cy="45" r="3" fill="#0F172A"/><circle cx="56" cy="45" r="3" fill="#0F172A"/>' +
        '<rect x="35" y="62" width="30" height="22" rx="10" fill="' + botPaint + '"/>' +
        '<path d="' + armWave + '" stroke="' + botPaint + '" stroke-width="6" stroke-linecap="round"/>' +
        hatSvg +
      "</svg>";
  }
  renderBotSvg();

  const defaultApprovals = [
    { id: "a1", kind: "Calendar · Needs your OK", title: "Revise glycolysis · Thu 14:00", verb: "Do it" },
    { id: "a2", kind: "write_note · Claude Code", title: "Update Release checklist.md (+3 lines)", verb: "Save note" },
    { id: "a3", kind: "install_plugin · Creator Mode", title: "Citation BibTeX Exporter (read_sources only)", verb: "Enable" }
  ];
  let approvals = defaultApprovals.slice();

  function renderApprovals() {
    const box = document.getElementById("approval-queue-list");
    const badge = document.getElementById("mcp-queue-badge");
    if (badge) badge.textContent = String(approvals.length);
    if (!box) return;
    if (!approvals.length) {
      box.innerHTML = '<div class="bot-approval-card"><strong>All bot &amp; MCP write gates resolved ✓</strong></div>';
      return;
    }
    box.innerHTML = approvals.map(function (a) {
      return (
        '<div class="bot-approval-card">' +
          '<div class="mono" style="font-size:10.5px;color:var(--muted-foreground);">📅 ' + a.kind + "</div>" +
          '<strong style="font-size:13.5px;">' + a.title + "</strong>" +
          '<div style="display:flex;gap:7px;">' +
            '<button type="button" class="pui-btn pui-btn--primary" data-app-act="ok" data-app-id="' + a.id + '">' + a.verb + "</button>" +
            '<button type="button" class="pui-btn" data-app-act="no" data-app-id="' + a.id + '">Not now</button>' +
          "</div>" +
        "</div>"
      );
    }).join("");
  }
  renderApprovals();

  const plugins = [
    { id: "readwise", name: "Readwise", cat: "sync", perm: "api.readwise.io", desc: "Sync highlights into cited Vault sources.", on: true },
    { id: "zotero", name: "Zotero BibTeX", cat: "study", perm: "Zero network", desc: "Local .bib + PDF citekey watcher.", on: true },
    { id: "obsidian", name: "Obsidian Importer", cat: "sync", perm: "Local read-only", desc: "Preserves [[wiki-links]] & .canvas boards.", on: true },
    { id: "anki", name: "Anki FSRS Sync", cat: "study", perm: "127.0.0.1:8765", desc: "Two-way Studio Flashcard deck sync.", on: false },
    { id: "excalidraw", name: "Piano Coach & Mods", cat: "canvas", perm: "Sandbox iframe", desc: "Interactive Studio mini-app inside /plugin-host.html.", on: false },
    { id: "whisper", name: "Local Whisper", cat: "canvas", perm: "On-device WebGPU", desc: "Offline lecture & voice dictation.", on: true }
  ];
  let plugCat = "all";
  let plugQ = "";

  function renderPlugins() {
    const grid = document.getElementById("plugin-cards-grid");
    if (!grid) return;
    grid.innerHTML = plugins.filter(function (p) {
      return (plugCat === "all" || p.cat === plugCat) && (!plugQ || (p.name + " " + p.desc).toLowerCase().indexOf(plugQ) !== -1);
    }).map(function (p) {
      return (
        '<div class="plugin-dir-card">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;"><strong>' + p.name + '</strong><button type="button" class="pui-switch" role="switch" aria-checked="' + p.on + '" data-plug-sw="' + p.id + '" aria-label="Toggle ' + p.name + '"></button></div>' +
          '<div style="font-size:12px;color:var(--muted-foreground);">' + p.desc + "</div>" +
          '<div class="mono" style="font-size:10.5px;color:var(--info);">🛡 ' + p.perm + "</div>" +
        "</div>"
      );
    }).join("");
  }
  renderPlugins();

  document.getElementById("view-bots").addEventListener("click", function (e) {
    const bp = e.target.closest("[data-bot-paint]");
    if (bp) {
      botPaint = bp.getAttribute("data-bot-paint");
      document.querySelectorAll("[data-bot-paint]").forEach(function (d) { d.classList.toggle("is-active", d === bp); });
      renderBotSvg();
      return;
    }
    const bpo = e.target.closest("[data-bot-pose]");
    if (bpo) {
      botPose = bpo.getAttribute("data-bot-pose");
      document.querySelectorAll("[data-bot-pose]").forEach(function (b) { b.classList.toggle("is-active", b === bpo); });
      renderBotSvg();
      return;
    }
    const ba = e.target.closest("[data-bot-acc]");
    if (ba) {
      botAcc = ba.getAttribute("data-bot-acc");
      document.querySelectorAll("[data-bot-acc]").forEach(function (b) { b.classList.toggle("is-active", b === ba); });
      renderBotSvg();
      return;
    }
    const pb = e.target.closest("[data-pick-bot]");
    if (pb) {
      document.querySelectorAll("[data-pick-bot]").forEach(function (t) { t.classList.toggle("is-active", t === pb); });
      document.getElementById("active-bot-thread-name").textContent = pb.getAttribute("data-pick-bot");
      botPaint = pb.getAttribute("data-bot-color");
      botAcc = pb.getAttribute("data-bot-hat");
      renderBotSvg();
      return;
    }
    const aa = e.target.closest("[data-app-act]");
    if (aa) {
      const id = aa.getAttribute("data-app-id");
      const ok = aa.getAttribute("data-app-act") === "ok";
      approvals = approvals.filter(function (x) { return x.id !== id; });
      botPose = ok ? "happy" : "idle";
      renderBotSvg();
      renderApprovals();
      showToast(ok ? "Approved action ✓" : "Deferred action");
      return;
    }
    const sw = e.target.closest("[data-mcp-perm]");
    if (sw) {
      const on = sw.getAttribute("aria-checked") === "true";
      sw.setAttribute("aria-checked", String(!on));
      showToast("MCP write scope " + sw.getAttribute("data-mcp-perm") + " → " + (!on ? "ON" : "Read-only"));
      return;
    }
    const mc = e.target.closest("[data-mcp-client]");
    if (mc) {
      const client = mc.getAttribute("data-mcp-client");
      document.querySelectorAll("[data-mcp-client]").forEach(function (b) { b.classList.toggle("is-active", b === mc); });
      const map = {
        "Claude Code": "claude mcp add --transport http better-vault http://127.0.0.1:4318/mcp",
        "Cursor": "cursor://mcp/install?url=http://127.0.0.1:4318/mcp",
        "Codex": "codex mcp add better-vault --url http://127.0.0.1:4318/mcp"
      };
      document.getElementById("mcp-cli-preview").textContent = map[client];
      return;
    }
    const pc = e.target.closest("[data-plugin-cat]");
    if (pc) {
      plugCat = pc.getAttribute("data-plugin-cat");
      document.querySelectorAll("[data-plugin-cat]").forEach(function (b) { b.classList.toggle("is-active", b === pc); });
      renderPlugins();
      return;
    }
    const psw = e.target.closest("[data-plug-sw]");
    if (psw) {
      const p = plugins.find(function (x) { return x.id === psw.getAttribute("data-plug-sw"); });
      if (p) { p.on = !p.on; renderPlugins(); showToast(p.name + (p.on ? " enabled" : " disabled")); }
    }
  });

  document.getElementById("btn-reset-approvals").addEventListener("click", function () {
    approvals = defaultApprovals.slice();
    botPose = "waiting";
    renderBotSvg();
    renderApprovals();
  });

  document.getElementById("mcp-readonly-master").addEventListener("click", function (e) {
    const sw = e.currentTarget;
    const lock = sw.getAttribute("aria-checked") !== "true";
    sw.setAttribute("aria-checked", String(lock));
    document.querySelectorAll("[data-mcp-perm]").forEach(function (s) { s.setAttribute("aria-checked", String(!lock)); });
    showToast(lock ? "Loopback MCP locked to Read-Only" : "Granular MCP write gates active");
  });

  document.getElementById("btn-copy-mcp-cli").addEventListener("click", function () {
    copyText(document.getElementById("mcp-cli-preview").textContent, "MCP client config");
  });

  document.getElementById("plugin-search-input").addEventListener("input", function (e) {
    plugQ = e.target.value.trim().toLowerCase();
    renderPlugins();
  });

  /* ------------------------------------------------------------------------
     10. SCREEN 06 — COMPLETE 20 AI PROVIDERS CATALOG (BV-15)
     ------------------------------------------------------------------------ */
  const providers20 = [
    { id: "ollama", name: "Ollama", group: "In use · Local", glyph: "🦙", status: "Ready", ready: true, hint: "http://127.0.0.1:11434 (llama3.2:3b)" },
    { id: "lmstudio", name: "LM Studio", group: "In use · Local", glyph: "LM", status: "Local :1234", ready: true, hint: "http://127.0.0.1:1234/v1" },
    { id: "openai", name: "OpenAI", group: "Cloud & Bridges", glyph: "◎", status: "Off", ready: false, hint: "sk-proj-..." },
    { id: "anthropic", name: "Anthropic", group: "Cloud & Bridges", glyph: "A\\", status: "Off", ready: false, hint: "sk-ant-api03-..." },
    { id: "google", name: "Google Gemini", group: "Cloud & Bridges", glyph: "✦", status: "Off", ready: false, hint: "AIzaSy..." },
    { id: "opencode", name: "OpenCode", group: "Cloud & Bridges", glyph: "▣", status: "Off", ready: false, hint: "opencode local binary bridge" },
    { id: "chatgpt", name: "ChatGPT Plan Bridge", group: "Cloud & Bridges", glyph: "GP", status: "Desktop OAuth", ready: false, hint: "Sign in with ChatGPT Plus/Pro" },
    { id: "deepseek", name: "DeepSeek", group: "Cloud & Bridges", glyph: "DS", status: "Off", ready: false, hint: "sk-deepseek-..." },
    { id: "openrouter", name: "OpenRouter", group: "Cloud & Bridges", glyph: "OR", status: "Off", ready: false, hint: "sk-or-v1-..." },
    { id: "kimi", name: "Kimi (Moonshot)", group: "Cloud & Bridges", glyph: "K'", status: "Off", ready: false, hint: "sk-kimi-..." },
    { id: "mistral", name: "Mistral", group: "Cloud & Bridges", glyph: "M", status: "Off", ready: false, hint: "mistral-key-..." },
    { id: "xai", name: "xAI (Grok)", group: "Cloud & Bridges", glyph: "X", status: "Off", ready: false, hint: "xai-..." },
    { id: "groq", name: "Groq", group: "Cloud & Bridges", glyph: "GQ", status: "Off", ready: false, hint: "gsk_..." },
    { id: "vercel", name: "Vercel AI Gateway", group: "Cloud & Bridges", glyph: "▲", status: "Off", ready: false, hint: "vck_..." },
    { id: "together", name: "Together AI", group: "Cloud & Bridges", glyph: "TG", status: "Off", ready: false, hint: "together_..." },
    { id: "fireworks", name: "Fireworks AI", group: "Cloud & Bridges", glyph: "FW", status: "Off", ready: false, hint: "fw_..." },
    { id: "perplexity", name: "Perplexity", group: "Cloud & Bridges", glyph: "PX", status: "Off", ready: false, hint: "pplx-..." },
    { id: "cohere", name: "Cohere", group: "Cloud & Bridges", glyph: "CO", status: "Off", ready: false, hint: "co-..." },
    { id: "elevenlabs", name: "ElevenLabs Speech", group: "Speech & Managed", glyph: "11", status: "Audio TTS", ready: false, hint: "xi-api-key (for Audio Overview)" },
    { id: "bettervault", name: "Better Vault AI", group: "Speech & Managed", glyph: "BV", status: "1,250 credits", ready: true, hint: "Managed Pro/Max zero-key models" }
  ];
  let selProvId = "ollama";
  let provFilter = "";

  function renderProvidersList() {
    const box = document.getElementById("provider-list");
    if (!box) return;
    let lastG = "";
    const out = [];
    providers20.filter(function (p) {
      return !provFilter || (p.name + " " + p.group + " " + p.status).toLowerCase().indexOf(provFilter) !== -1;
    }).forEach(function (p) {
      if (p.group !== lastG) {
        lastG = p.group;
        out.push('<div class="pui-menu-hd" style="margin-top:6px;">' + p.group + "</div>");
      }
      out.push(
        '<button type="button" class="provider-row ' + (p.id === selProvId ? "is-selected" : "") + '" data-prov-id="' + p.id + '">' +
          '<span style="display:flex;align-items:center;gap:10px;">' +
            '<span class="provider-glyph">' + p.glyph + "</span>" +
            "<span>" +
              '<strong style="display:block;font-size:13px;">' + p.name + "</strong>" +
              '<span style="display:block;font-size:11.5px;color:' + (p.ready ? "var(--success)" : "var(--muted-foreground)") + ';">' + p.status + "</span>" +
            "</span>" +
          "</span>" +
          '<span style="display:inline-flex;align-items:center;gap:8px;">' +
            (p.ready ? '<span class="status-dot"></span>' : "") +
            '<span style="color:var(--muted-foreground);">›</span>' +
          "</span>" +
        "</button>"
      );
    });
    box.innerHTML = out.join("");
  }
  renderProvidersList();

  document.getElementById("provider-list").addEventListener("click", function (e) {
    const row = e.target.closest("[data-prov-id]");
    if (!row) return;
    selProvId = row.getAttribute("data-prov-id");
    const p = providers20.find(function (x) { return x.id === selProvId; });
    if (p) {
      document.getElementById("cfg-provider-name").textContent = p.name;
      document.getElementById("cfg-provider-status").textContent = p.ready ? "● Ready" : "○ Off (paste key to auto-enable)";
      document.getElementById("cfg-provider-key").value = p.hint;
    }
    renderProvidersList();
  });

  document.getElementById("provider-search-input").addEventListener("input", function (e) {
    provFilter = e.target.value.trim().toLowerCase();
    renderProvidersList();
  });

  document.getElementById("btn-save-provider-key").addEventListener("click", function () {
    const p = providers20.find(function (x) { return x.id === selProvId; });
    if (!p) return;
    p.ready = true;
    p.status = "Ready";
    document.getElementById("cfg-provider-status").textContent = "● Ready · Saved in local IndexedDB";
    renderProvidersList();
    showToast(p.name + " enabled locally ✓");
  });

  /* ------------------------------------------------------------------------
     11. SCREEN 07 — FUMADOCS COPY & SCROLL-SPY TOC
     ------------------------------------------------------------------------ */
  const mdDoc = "# What is better-vault?\n\nOpen-source BYOK & local-first NotebookLM alternative supporting 20 AI providers and 14 Studio tools.\n";
  document.getElementById("btn-copy-docs-md").addEventListener("click", function () {
    copyText(mdDoc, "Fumadocs Markdown");
    const l = document.getElementById("copy-docs-md-label");
    l.textContent = "✓ Copied Markdown";
    setTimeout(function () { l.textContent = "⎘ Copy Markdown"; }, 1700);
  });
  document.getElementById("btn-copy-llms-txt").addEventListener("click", function () {
    closeAllPopovers();
    copyText(mdDoc, "/llms.txt");
  });
  document.getElementById("btn-copy-mcp-json").addEventListener("click", function (e) {
    copyText(document.getElementById("mcp-json-code").textContent, "mcp.json");
    e.currentTarget.textContent = "✓ Copied";
    setTimeout(function () { e.target.textContent = "Copy"; }, 1600);
  });

  if (typeof IntersectionObserver !== "undefined") {
    const obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          document.querySelectorAll("[data-toc-link]").forEach(function (a) {
            a.classList.toggle("is-active", a.getAttribute("data-toc-link") === en.target.id);
          });
        }
      });
    }, { rootMargin: "-15% 0px -65% 0px" });
    document.querySelectorAll("[data-toc-section]").forEach(function (s) { obs.observe(s); });
  }

  /* ------------------------------------------------------------------------
     12. WORKING NATIVE <dialog> ⌘K COMMAND PALETTE
     ------------------------------------------------------------------------ */
  const cmdDialog = document.getElementById("bv-cmd-dialog");
  const cmdInput = document.getElementById("cmd-palette-input");
  const cmdList = document.getElementById("cmd-palette-list");
  let cmdIdx = 0;

  const commands = [
    { g: "7 Product & Docs Screens", l: "01 · Open Vault Home & Frosted Glass Folders", m: "Home", run: function () { switchView("home"); } },
    { g: "7 Product & Docs Screens", l: "01b · Launch 5-Scene Pixel Onboarding (40×25 Wipe)", m: "Pixelify", run: function () { switchView("home"); openOnboarding(); } },
    { g: "7 Product & Docs Screens", l: "02 · Open All 14 Studio Tools & Cited Chat", m: "14 tools", run: function () { switchView("studio"); } },
    { g: "7 Product & Docs Screens", l: "03 · Open Infinite Spatial Obsidian .canvas", m: ".canvas", run: function () { switchView("canvas"); } },
    { g: "7 Product & Docs Screens", l: "04 · Open Notes, Constellation Graph & @kloq", m: "@kloq", run: function () { switchView("notes"); } },
    { g: "7 Product & Docs Screens", l: "05 · Open Bots Customizer, Approvals & Loopback MCP", m: "Bots", run: function () { switchView("bots"); } },
    { g: "7 Product & Docs Screens", l: "06 · Open 20 AI Providers Sheet (Ollama Ready)", m: "BYOK", run: function () { switchView("settings"); } },
    { g: "7 Product & Docs Screens", l: "07 · Open Fumadocs Dual-Theme Shell", m: "/docs", run: function () { switchView("docs"); } },
    { g: "14 Studio Tools", l: "Studio · Quiz (#E3E0FF Lavender Storybook Pad)", m: "Nib", run: function () { switchView("studio"); renderStudioTool("quiz"); } },
    { g: "14 Studio Tools", l: "Studio · Anatomy (3D Isometric CAD + Take Apart)", m: "New", run: function () { switchView("studio"); renderStudioTool("anatomy"); } },
    { g: "14 Studio Tools", l: "Studio · Whiteboard (RoughJS Cross-Hatch Sketch)", m: "New", run: function () { switchView("studio"); renderStudioTool("whiteboard"); } },
    { g: "14 Studio Tools", l: "Studio · Flashcards (#CFEBFF Sky 3D Flip Deck)", m: "3D", run: function () { switchView("studio"); renderStudioTool("flashcards"); } },
    { g: "14 Studio Tools", l: "Studio · Source Compare (4-Verdict Matrix)", m: "New", run: function () { switchView("studio"); renderStudioTool("compare"); } },
    { g: "14 Studio Tools", l: "Studio · Audio Overview (Maya & Theo Soundwave)", m: "TTS", run: function () { switchView("studio"); renderStudioTool("audio"); } },
    { g: "Theme & OKLCH Accents", l: "Switch Theme → OKLCH Dark (#0A0A0A)", m: "Dark", run: function () { setTheme("dark"); } },
    { g: "Theme & OKLCH Accents", l: "Switch Theme → OKLCH Light (#FFFFFF)", m: "Light", run: function () { setTheme("light"); } },
    { g: "Theme & OKLCH Accents", l: "Set OKLCH Accent → Blue", m: "262.9°", run: function () { setAccent("blue"); } },
    { g: "Theme & OKLCH Accents", l: "Set OKLCH Accent → Violet", m: "293°", run: function () { setAccent("violet"); } },
    { g: "Theme & OKLCH Accents", l: "Set OKLCH Accent → Green", m: "150.1°", run: function () { setAccent("green"); } },
    { g: "Theme & OKLCH Accents", l: "Set OKLCH Accent → Neutral", m: "0 chroma", run: function () { setAccent("neutral"); } }
  ];
  let curCmds = commands.slice();

  function renderCmds() {
    const q = (cmdInput.value || "").trim().toLowerCase();
    curCmds = commands.filter(function (c) { return !q || (c.l + " " + c.g + " " + c.m).toLowerCase().indexOf(q) !== -1; });
    if (cmdIdx >= curCmds.length) cmdIdx = 0;
    let lg = "";
    cmdList.innerHTML = curCmds.map(function (c, i) {
      let hd = "";
      if (c.g !== lg) { lg = c.g; hd = '<div class="cmd-group-label">' + c.g + "</div>"; }
      return hd + '<button type="button" class="cmd-option-btn ' + (i === cmdIdx ? "is-highlighted" : "") + '" data-cidx="' + i + '"><span>' + c.l + '</span><span class="pui-menu-item__meta">' + c.m + "</span></button>";
    }).join("") || '<div style="padding:16px;text-align:center;color:var(--muted-foreground);">No matching commands</div>';
  }

  function openCmd() {
    cmdIdx = 0; cmdInput.value = ""; renderCmds();
    if (!cmdDialog.open) cmdDialog.showModal();
    cmdInput.focus();
  }

  document.querySelectorAll("[data-open-cmd]").forEach(function (b) { b.addEventListener("click", openCmd); });
  document.getElementById("cmd-close-btn").addEventListener("click", function () { cmdDialog.close(); });
  cmdDialog.addEventListener("click", function (e) {
    if (e.target === cmdDialog) cmdDialog.close();
    const o = e.target.closest("[data-cidx]");
    if (o) { const item = curCmds[Number(o.getAttribute("data-cidx"))]; cmdDialog.close(); if (item) item.run(); }
  });
  cmdInput.addEventListener("input", function () { cmdIdx = 0; renderCmds(); });
  cmdInput.addEventListener("keydown", function (e) {
    if (!curCmds.length) return;
    if (e.key === "ArrowDown") { e.preventDefault(); cmdIdx = (cmdIdx + 1) % curCmds.length; renderCmds(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); cmdIdx = (cmdIdx - 1 + curCmds.length) % curCmds.length; renderCmds(); }
    else if (e.key === "Enter") { e.preventDefault(); const item = curCmds[cmdIdx]; cmdDialog.close(); if (item) item.run(); }
  });

  document.addEventListener("keydown", function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (cmdDialog.open) cmdDialog.close(); else openCmd();
    }
    if (e.key.toLowerCase() === "e" && !e.metaKey && !e.ctrlKey && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "TEXTAREA") {
      if (!document.getElementById("view-studio").hidden && currentStudioTool === "anatomy") {
        anatomyExploded = !anatomyExploded;
        renderStudioTool("anatomy");
      }
    }
  });
})();

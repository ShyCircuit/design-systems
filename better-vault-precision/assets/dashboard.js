/* ==========================================================================
   BETTER-VAULT PRECISION (SYSTEM 03) — PAGE 03 CONTROLLER
   File: assets/dashboard.js
   Powers:
     1. Live Dark (#0A0A0A) / Light (#FFFFFF) + 8 OKLCH User Accent Engine
     2. Sticky .suite-switcher ResizeObserver offset synchronization (0px overlap)
     3. View 1: 12-Tool Studio Live Artifact Renderer (Flashcards, Dual-Host Audio
        Soundwave, Mind-Map SVG Tree, Structured Data Table, Quiz, 3D Anatomy, etc.),
        Clickable [1][2][3] Cited PDF Source Drawer, @panelui Prompt + ModelPicker +
        Soundwave Voice Dictation
     4. View 2: Frosted Glass Vault Folder Filter, Live [[Wiki-Link]] Markdown
        Editor & Autocomplete, Interactive Force-Directed SVG Vault Graph, and
        @kloq (coss.com/kloq) Schedule & Spaced-Repetition Calendar
     5. View 3: Interactive MCP Human-Approval Queue (write_note, create_flashcards,
        install_plugin with Allow/Deny), Live Agent Audit Log, Filterable Plugins
     6. View 4: Fumadocs Notebook Shell (Copy Markdown, Open menu, Shiki mcp.json
        copy, and IntersectionObserver Scroll-Spy TOC)
     7. Native <dialog> ⌘K / Ctrl+K Panel UI Command Palette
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
    }, 2600);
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
     1. STICKY SUITE-SWITCHER OFFSET SYNC (0px OVERLAP ON ANY VIEWPORT)
     ------------------------------------------------------------------------ */
  const suiteBar = document.getElementById("suite-switcher");
  function syncSuiteBarHeight() {
    if (!suiteBar) return;
    const h = Math.ceil(suiteBar.getBoundingClientRect().height);
    rootHtml.style.setProperty("--suite-bar-h", h + "px");
  }
  syncSuiteBarHeight();
  if (typeof ResizeObserver !== "undefined" && suiteBar) {
    new ResizeObserver(syncSuiteBarHeight).observe(suiteBar);
  }
  window.addEventListener("resize", syncSuiteBarHeight, { passive: true });

  /* ------------------------------------------------------------------------
     2. DUAL-THEME (DARK #0A0A0A / LIGHT #FFFFFF) & 8 OKLCH ACCENTS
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
    const wsRoot = document.getElementById("bv-workspace-root");
    if (wsRoot) wsRoot.setAttribute("data-accent", accent);

    document.querySelectorAll("[data-accent-set]").forEach(function (dot) {
      dot.classList.toggle("is-active", dot.getAttribute("data-accent-set") === accent);
    });
    showToast("OKLCH accent → " + accent.charAt(0).toUpperCase() + accent.slice(1));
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

  /* ------------------------------------------------------------------------
     3. 4-VIEW WORKSPACE TAB ROUTER
     ------------------------------------------------------------------------ */
  const viewNames = ["studio", "notes", "mcp", "docs"];

  function switchView(target) {
    if (viewNames.indexOf(target) === -1) return;
    viewNames.forEach(function (v) {
      const tab = document.querySelector('[data-view-btn="' + v + '"]');
      const panel = document.getElementById("view-" + v);
      const isMatch = v === target;
      if (tab) tab.setAttribute("aria-selected", String(isMatch));
      if (panel) panel.hidden = !isMatch;
    });
    if (target === "notes") {
      renderForceGraph();
    }
  }

  document.querySelectorAll("[data-view-btn]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      switchView(btn.getAttribute("data-view-btn"));
    });
  });

  document.querySelectorAll("[data-jump-view]").forEach(function (el) {
    el.addEventListener("click", function (e) {
      e.preventDefault();
      switchView(el.getAttribute("data-jump-view"));
      closeAllPopovers();
    });
  });

  /* ------------------------------------------------------------------------
     4. POPOVER MENUS (NOTEBOOK PICKER, MODEL PICKER, ATTACH, DOCS OPEN)
     ------------------------------------------------------------------------ */
  const popoverPairs = [
    ["notebook-picker-btn", "notebook-picker-menu"],
    ["model-picker-btn", "model-picker-menu"],
    ["attach-menu-btn", "attach-menu-popover"],
    ["docs-open-btn", "docs-open-menu"]
  ];

  function closeAllPopovers(exceptMenuId) {
    popoverPairs.forEach(function (pair) {
      const btn = document.getElementById(pair[0]);
      const menu = document.getElementById(pair[1]);
      if (menu && pair[1] !== exceptMenuId) {
        menu.hidden = true;
        if (btn) btn.setAttribute("aria-expanded", "false");
      }
    });
  }

  popoverPairs.forEach(function (pair) {
    const btn = document.getElementById(pair[0]);
    const menu = document.getElementById(pair[1]);
    if (!btn || !menu) return;
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      const willOpen = menu.hidden;
      closeAllPopovers(pair[1]);
      menu.hidden = !willOpen;
      btn.setAttribute("aria-expanded", String(willOpen));
    });
  });

  document.addEventListener("click", function (e) {
    if (!e.target.closest(".notebook-picker-wrap") && !e.target.closest(".wikilink-composer-bar")) {
      closeAllPopovers();
      const wlMenu = document.getElementById("wikilink-suggest-menu");
      if (wlMenu) wlMenu.hidden = true;
    }
  });

  // Notebook Selection
  document.querySelectorAll("[data-pick-notebook]").forEach(function (item) {
    item.addEventListener("click", function () {
      const title = item.getAttribute("data-pick-notebook");
      const label = document.getElementById("active-notebook-label");
      if (label) label.textContent = title;
      document.querySelectorAll("[data-pick-notebook]").forEach(function (el) {
        el.classList.toggle("is-selected", el === item);
      });
      closeAllPopovers();
      showToast("Switched notebook → " + title);
    });
  });

  // @panelui ModelPicker Selection
  document.querySelectorAll("[data-pick-model]").forEach(function (item) {
    item.addEventListener("click", function () {
      const model = item.getAttribute("data-pick-model");
      const host = item.getAttribute("data-model-host");
      const chipText = document.getElementById("active-model-chip-text");
      const topModel = document.getElementById("topbar-model-name");
      if (chipText) chipText.textContent = model;
      if (topModel) topModel.textContent = model + " · " + host;
      document.querySelectorAll("[data-pick-model]").forEach(function (el) {
        el.classList.toggle("is-selected", el === item);
      });
      closeAllPopovers();
      showToast("Model → " + model + " (" + host + ")");
    });
  });

  // Attachment Menu Actions
  document.querySelectorAll("[data-attach-action]").forEach(function (item) {
    item.addEventListener("click", function () {
      const kind = item.getAttribute("data-attach-action");
      closeAllPopovers();
      showToast("Attached " + kind + " to local notebook context");
    });
  });

  /* ------------------------------------------------------------------------
     5. VIEW 1 — 12-TOOL STUDIO ARTIFACT LIVE RENDERER
     ------------------------------------------------------------------------ */
  const flashcardsDeck = [
    {
      q: "How many ATP does glycolysis net from one glucose, and where is the rest made?",
      a: "Glycolysis nets 2 ATP (and 2 NADH) in the cytosol. The remaining ~28–30 ATP are synthesized in mitochondria via oxidative phosphorylation [1][2].",
      ref: "Campbell Ch. 9 [1]"
    },
    {
      q: "How does F₁F₀ ATP synthase convert a proton gradient into chemical energy?",
      a: "Protons flow down their electrochemical gradient through the F₀ c-ring rotor, rotating the γ-stalk inside F₁ to phosphorylate ADP + Pᵢ → ATP [2].",
      ref: "Lehninger p. 714 [2]"
    },
    {
      q: "Why does the electron transport chain stall immediately when O₂ is absent?",
      a: "Oxygen is the terminal electron acceptor at Complex IV (forming H₂O). Without O₂, upstream complexes stay reduced and proton pumping halts [3].",
      ref: "Alberts Ch. 14 [3]"
    },
    {
      q: "Why must cells run lactic acid or ethanol fermentation under anaerobic conditions?",
      a: "Fermentation oxidizes NADH back to NAD⁺ so glycolysis can continue netting 2 ATP per glucose when the respiratory chain is blocked [3].",
      ref: "Alberts Ch. 14 [3]"
    }
  ];

  let fcIndex = 0;
  let fcFlipped = false;
  let activeStudioTool = "flashcards";
  let audioPlaying = false;
  let audioTickTimer = null;
  let audioSeconds = 102; // 01:42
  let quizChosen = null;
  let anatomyLayer = "F₁F₀ Rotor";
  let slideIdx = 0;

  const stageKicker = document.getElementById("artifact-stage-kicker");
  const stageMeta = document.getElementById("artifact-stage-meta");
  const stageBody = document.getElementById("artifact-stage-body");

  function renderStudioArtifact(tool) {
    activeStudioTool = tool;
    if (audioTickTimer && tool !== "audio") {
      clearInterval(audioTickTimer);
      audioTickTimer = null;
      audioPlaying = false;
    }

    document.querySelectorAll("[data-studio-tool]").forEach(function (btn) {
      const match = btn.getAttribute("data-studio-tool") === tool;
      btn.classList.toggle("is-active", match);
      btn.setAttribute("aria-selected", String(match));
    });

    if (!stageBody || !stageKicker || !stageMeta) return;

    if (tool === "flashcards") {
      const card = flashcardsDeck[fcIndex];
      stageKicker.textContent = "FLASHCARDS · FSRS DECK";
      stageMeta.textContent = (fcIndex + 1) + " / " + flashcardsDeck.length;
      stageBody.innerHTML =
        '<div class="bv-flashcard" id="live-fc-card" tabindex="0" role="button">' +
          '<span class="bv-flashcard__side">' + (fcFlipped ? "Answer · Grounded in Sources" : "Question · Click card to flip") + "</span>" +
          '<p class="bv-flashcard__q">' + (fcFlipped ? card.a : card.q) + "</p>" +
          '<div class="bv-flashcard__foot">' +
            "<span>" + (fcFlipped ? "Show Question ↺" : "Flip ↻") + "</span>" +
            '<span class="mono">' + card.ref + "</span>" +
          "</div>" +
        "</div>" +
        '<div class="artifact-controls-row">' +
          '<button type="button" class="pui-btn" data-fc-act="prev">← Prev</button>' +
          '<button type="button" class="pui-btn pui-btn--primary" data-fc-act="flip">' + (fcFlipped ? "Question" : "Flip Card") + "</button>" +
          '<button type="button" class="pui-btn" data-fc-act="next">Next →</button>' +
        "</div>";
      return;
    }

    if (tool === "audio") {
      const mm = String(Math.floor(audioSeconds / 60)).padStart(2, "0");
      const ss = String(audioSeconds % 60).padStart(2, "0");
      const bars = [];
      for (let i = 0; i < 38; i++) {
        const x = 4 + i * 7.5;
        const h = 8 + ((i * 17 + (audioPlaying ? audioSeconds * 5 : 3)) % 26);
        const y1 = 21 - h / 2;
        const y2 = 21 + h / 2;
        const stroke = i % 9 < 5 ? "#0B8A5F" : "#6D3FE0";
        const op = i < 21 ? "1" : "0.32";
        bars.push('<line x1="' + x + '" y1="' + y1 + '" x2="' + x + '" y2="' + y2 + '" stroke="' + stroke + '" stroke-width="3.4" stroke-linecap="round" opacity="' + op + '"/>');
      }
      stageKicker.textContent = "AUDIO OVERVIEW · DUAL HOST";
      stageMeta.textContent = mm + ":" + ss + " / 06:18";
      stageBody.innerHTML =
        '<div class="audio-hosts-strip">' +
          '<span class="host-chip"><i class="host-dot--maya"></i> Maya</span>' +
          '<span class="host-chip"><i class="host-dot--julian"></i> Julian</span>' +
          '<span class="mono" style="font-size:11px;color:var(--muted-foreground);">Cited Podcast</span>' +
        "</div>" +
        '<svg class="soundwave-svg" viewBox="0 0 290 42" aria-label="Dual-Host Audio Soundwave">' + bars.join("") + "</svg>" +
        '<p class="audio-quote-box"><strong style="color:#0B8A5F;">Maya:</strong> “Right—glycolysis nets just 2 ATP. The real 28-ATP payoff happens when protons spin the ATP synthase rotor [2].”</p>' +
        '<div class="artifact-controls-row">' +
          '<button type="button" class="pui-btn pui-btn--primary" data-audio-toggle>' + (audioPlaying ? "❚❚ Pause Overview" : "▶ Play Overview") + "</button>" +
          '<button type="button" class="pui-btn" data-cite-jump="2">Verify [2]</button>' +
        "</div>";
      return;
    }

    if (tool === "mindmap") {
      stageKicker.textContent = "MIND MAP · PELE SVG TREE";
      stageMeta.textContent = "7 nodes";
      stageBody.innerHTML =
        '<svg viewBox="0 0 290 162" style="width:100%;height:162px;background:var(--secondary);border-radius:10px;border:1px solid var(--border);">' +
          '<path d="M84 81 C116 81, 116 32, 148 32 M84 81 L148 81 M84 81 C116 81, 116 130, 148 130 M224 130 L245 112 M224 130 L245 146" fill="none" stroke="var(--ring)" stroke-width="1.5"/>' +
          '<rect x="10" y="65" width="74" height="32" rx="8" fill="var(--primary)"/>' +
          '<text x="47" y="85" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--primary-foreground)">ATP Synthesis</text>' +
          '<rect x="148" y="17" width="84" height="28" rx="7" fill="var(--card)" stroke="var(--border)"/>' +
          '<text x="190" y="35" text-anchor="middle" font-size="10" fill="var(--foreground)">Glycolysis (2)</text>' +
          '<rect x="148" y="67" width="84" height="28" rx="7" fill="var(--card)" stroke="var(--border)"/>' +
          '<text x="190" y="85" text-anchor="middle" font-size="10" fill="var(--foreground)">Krebs (NADH)</text>' +
          '<rect x="148" y="116" width="76" height="28" rx="7" fill="var(--card)" stroke="var(--info)"/>' +
          '<text x="186" y="134" text-anchor="middle" font-size="10" font-weight="600" fill="var(--foreground)">ETC Rotor</text>' +
          '<circle cx="256" cy="110" r="11" fill="var(--secondary)" stroke="var(--success)"/>' +
          '<text x="256" y="113" text-anchor="middle" font-size="8.5" fill="var(--foreground)">H⁺</text>' +
          '<circle cx="256" cy="146" r="11" fill="var(--secondary)" stroke="var(--warning)"/>' +
          '<text x="256" y="149" text-anchor="middle" font-size="8.5" fill="var(--foreground)">O₂</text>' +
        "</svg>" +
        '<div class="artifact-controls-row">' +
          '<button type="button" class="pui-btn" data-cite-jump="1">Inspect Krebs [1]</button>' +
          '<button type="button" class="pui-btn" data-copy-mermaid>Copy Mermaid</button>' +
        "</div>";
      return;
    }

    if (tool === "datatable") {
      stageKicker.textContent = "DATA TABLE · STRUCTURED";
      stageMeta.textContent = "3 stages";
      stageBody.innerHTML =
        '<div class="artifact-mini-table-wrap">' +
          '<table class="artifact-mini-table">' +
            "<thead><tr><th>Stage</th><th>O₂</th><th>Carriers</th><th>Net ATP</th></tr></thead>" +
            "<tbody>" +
              "<tr><td>Glycolysis</td><td>No</td><td>2 NADH</td><td class='mono'>2 ATP</td></tr>" +
              "<tr><td>Krebs Cycle</td><td>Indirect</td><td>6 NADH, 2 FADH₂</td><td class='mono'>2 ATP [1]</td></tr>" +
              "<tr><td>ETC + Synthase</td><td>Required</td><td>H⁺ Rotor</td><td class='mono'>26–28 [2]</td></tr>" +
            "</tbody>" +
          "</table>" +
        "</div>" +
        '<div class="artifact-controls-row">' +
          '<button type="button" class="pui-btn" data-copy-csv>Copy CSV</button>' +
          '<button type="button" class="pui-btn pui-btn--primary" data-cite-jump="2">Source [2]</button>' +
        "</div>";
      return;
    }

    if (tool === "quiz") {
      stageKicker.textContent = "QUIZ · ACTIVE RECALL";
      stageMeta.textContent = "Q1 / 5";
      const opts = [
        { id: "a", text: "A. Substrate-level phosphorylation in cytosol" },
        { id: "b", text: "B. Proton-motive rotation of F₁F₀ ATP synthase [2]" },
        { id: "c", text: "C. Direct cleavage of O₂ in the outer membrane" }
      ];
      stageBody.innerHTML =
        '<p style="margin:0;font-size:13px;font-weight:600;">Which mechanism generates ~90% of ATP during aerobic respiration?</p>' +
        '<div style="display:flex;flex-direction:column;gap:6px;">' +
          opts.map(function (o) {
            const picked = quizChosen === o.id;
            const border = picked ? (o.id === "b" ? "var(--success)" : "var(--destructive)") : "var(--border)";
            return '<button type="button" class="pui-btn" style="justify-content:flex-start;height:auto;padding:7px 10px;text-align:left;white-space:normal;border-color:' + border + ';" data-quiz-pick="' + o.id + '">' + o.text + "</button>";
          }).join("") +
        "</div>" +
        '<div style="font-size:11.5px;color:var(--muted-foreground);">' +
          (quizChosen ? (quizChosen === "b" ? "✓ Correct — verified in Lehninger p. 714 [2]." : "✕ Try B — protons drive the F₁F₀ rotor.") : "Select an option to check against cited PDFs.") +
        "</div>";
      return;
    }

    if (tool === "anatomy") {
      stageKicker.textContent = "ANATOMY 3D · ISOMETRIC KIT";
      stageMeta.textContent = anatomyLayer;
      stageBody.innerHTML =
        '<svg viewBox="0 0 280 132" style="width:100%;height:132px;background:var(--secondary);border-radius:10px;border:1px solid var(--border);">' +
          '<ellipse cx="140" cy="66" rx="108" ry="46" fill="none" stroke="var(--info)" stroke-width="2"/>' +
          '<path d="M52 66 C75 36, 95 96, 118 66 C140 36, 162 96, 185 66 C205 42, 218 86, 228 66" fill="none" stroke="var(--success)" stroke-width="2.5"/>' +
          '<circle cx="140" cy="66" r="11" fill="var(--warning)"/>' +
          '<text x="140" y="70" text-anchor="middle" font-size="9" font-weight="700" fill="#111">F₁F₀</text>' +
        "</svg>" +
        '<div class="artifact-controls-row">' +
          '<button type="button" class="pui-btn" data-anat="Cristae Folds">Cristae</button>' +
          '<button type="button" class="pui-btn" data-anat="Matrix (Krebs)">Matrix</button>' +
          '<button type="button" class="pui-btn pui-btn--primary" data-anat="F₁F₀ Rotor">F₁F₀ Rotor</button>' +
        "</div>";
      return;
    }

    if (tool === "slides") {
      const slides = [
        { t: "1. Cellular Energy Budget", b: "1 Glucose → 2 ATP (Glycolysis) + 2 ATP (Krebs) + 28 ATP (ETC Rotor)." },
        { t: "2. The Proton Battery", b: "NADH & FADH₂ power proton pumps across the inner cristae membrane [1][2]." },
        { t: "3. Anaerobic Fallback", b: "Without O₂, Complex IV halts and fermentation recycles NAD⁺ [3]." }
      ];
      const s = slides[slideIdx % slides.length];
      stageKicker.textContent = "SLIDE DECK · 16:9 BRIEF";
      stageMeta.textContent = ((slideIdx % slides.length) + 1) + " / 3";
      stageBody.innerHTML =
        '<div class="bv-flashcard" style="min-height:126px;">' +
          '<span class="bv-flashcard__side">Slide ' + ((slideIdx % slides.length) + 1) + "</span>" +
          '<p class="bv-flashcard__q">' + s.t + "</p>" +
          '<p style="margin:0;font-size:12px;color:var(--muted-foreground);">' + s.b + "</p>" +
        "</div>" +
        '<div class="artifact-controls-row">' +
          '<button type="button" class="pui-btn" data-slide-step="-1">← Prev Slide</button>' +
          '<button type="button" class="pui-btn pui-btn--primary" data-slide-step="1">Next Slide →</button>' +
        "</div>";
      return;
    }

    // Reports, Infographic, Whiteboard, Canvas, Notes
    const genericMap = {
      reports: {
        k: "EXECUTIVE REPORT · CITED",
        m: "420 words",
        h: "Mitochondrial Chemiosmosis Summary",
        p: "Synthesizes Campbell Ch. 9 [1], Lehninger [2], and Alberts [3]: NADH/FADH₂ electron transfer establishes a ~180 mV proton-motive force across cristae."
      },
      infographic: {
        k: "INFOGRAPHIC · ATP YIELD RATIO",
        m: "32 ATP max",
        h: "Aerobic (32 ATP) vs Anaerobic (2 ATP)",
        p: "Visual bar breakdown: Glycolysis 6.2% · Citric Acid Cycle 6.2% · Oxidative Phosphorylation 87.6% [1][2]."
      },
      whiteboard: {
        k: "WHITEBOARD · ROUGHJS SKETCH",
        m: "12px → 8px tools",
        h: "Inner Membrane H⁺ Gradient Diagram",
        p: "Concentric toolbar active: Rectangle [Complex I–IV] → Arrow [H⁺ flux] → Circle [ATP Synthase Rotor]."
      },
      canvas: {
        k: "SPATIAL CANVAS · LINKED CARDS",
        m: "4 cards",
        h: "Connected Bioenergetics Board",
        p: "Spatial cluster linking PDF excerpts [1][2][3] directly to [[Cellular respiration]] and [[Krebs cycle]] vault notes."
      },
      notes: {
        k: "STUDY NOTE · VAULT MARKDOWN",
        m: ".md ready",
        h: "Saved Digest: Cellular Respiration",
        p: "Ready to export into Biology 101 folder with bidirectional [[Krebs cycle]] and [[ATP synthase]] wiki-links."
      }
    };
    const info = genericMap[tool] || genericMap.reports;
    stageKicker.textContent = info.k;
    stageMeta.textContent = info.m;
    stageBody.innerHTML =
      '<div class="bv-flashcard" style="min-height:132px;">' +
        '<p class="bv-flashcard__q">' + info.h + "</p>" +
        '<p style="margin:0;font-size:12.5px;line-height:1.5;color:var(--muted-foreground);">' + info.p + "</p>" +
      "</div>" +
      '<div class="artifact-controls-row">' +
        '<button type="button" class="pui-btn" data-open-vault-note>Open in Notes View →</button>' +
        '<button type="button" class="pui-btn pui-btn--primary" data-cite-jump="1">Verify [1]</button>' +
      "</div>";
  }

  document.querySelectorAll("[data-studio-tool]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      renderStudioArtifact(btn.getAttribute("data-studio-tool"));
    });
  });

  if (stageBody) {
    stageBody.addEventListener("click", function (e) {
      const fcAct = e.target.closest("[data-fc-act]");
      if (fcAct || e.target.closest("#live-fc-card") || e.target.closest("#default-flashcard")) {
        const act = fcAct ? fcAct.getAttribute("data-fc-act") : "flip";
        if (act === "flip") fcFlipped = !fcFlipped;
        if (act === "next") { fcIndex = (fcIndex + 1) % flashcardsDeck.length; fcFlipped = false; }
        if (act === "prev") { fcIndex = (fcIndex - 1 + flashcardsDeck.length) % flashcardsDeck.length; fcFlipped = false; }
        renderStudioArtifact("flashcards");
        return;
      }

      if (e.target.closest("[data-audio-toggle]")) {
        audioPlaying = !audioPlaying;
        if (audioPlaying) {
          audioTickTimer = setInterval(function () {
            audioSeconds = (audioSeconds + 1) % 378;
            if (activeStudioTool === "audio") renderStudioArtifact("audio");
          }, 700);
        } else {
          clearInterval(audioTickTimer);
          audioTickTimer = null;
        }
        renderStudioArtifact("audio");
        return;
      }

      const citeJump = e.target.closest("[data-cite-jump]");
      if (citeJump) {
        selectCitation(citeJump.getAttribute("data-cite-jump"));
        return;
      }

      if (e.target.closest("[data-copy-mermaid]")) {
        copyText("graph LR\n  A[ATP Synthesis] --> B[Glycolysis 2 ATP]\n  A --> C[Krebs Cycle NADH]\n  A --> D[ETC Rotor 28 ATP]", "Mermaid mind map");
        return;
      }

      if (e.target.closest("[data-copy-csv]")) {
        copyText("Stage,O2,Carriers,Net_ATP\nGlycolysis,No,2 NADH,2\nKrebs,Indirect,6 NADH 2 FADH2,2\nETC,Required,H+ Rotor,28", "ATP Data Table CSV");
        return;
      }

      const qPick = e.target.closest("[data-quiz-pick]");
      if (qPick) {
        quizChosen = qPick.getAttribute("data-quiz-pick");
        renderStudioArtifact("quiz");
        return;
      }

      const anat = e.target.closest("[data-anat]");
      if (anat) {
        anatomyLayer = anat.getAttribute("data-anat");
        renderStudioArtifact("anatomy");
        return;
      }

      const slideStep = e.target.closest("[data-slide-step]");
      if (slideStep) {
        slideIdx = (slideIdx + Number(slideStep.getAttribute("data-slide-step")) + 3) % 3;
        renderStudioArtifact("slides");
        return;
      }

      if (e.target.closest("[data-open-vault-note]")) {
        switchView("notes");
        selectVaultNote("cellular-respiration");
      }
    });
  }

  // Bind initial static flashcard controls too
  renderStudioArtifact("flashcards");

  const btnNewArtifact = document.getElementById("btn-new-artifact");
  if (btnNewArtifact) {
    btnNewArtifact.addEventListener("click", function () {
      const order = ["flashcards", "audio", "mindmap", "datatable", "quiz", "anatomy"];
      const next = order[(order.indexOf(activeStudioTool) + 1) % order.length];
      renderStudioArtifact(next);
      showToast("Studio generated → " + next);
    });
  }

  /* ------------------------------------------------------------------------
     6. VIEW 1 — CLICKABLE [1][2][3] CITATIONS & HIGHLIGHTED PDF DRAWER
     ------------------------------------------------------------------------ */
  const citationPassages = {
    "1": {
      loc: "[1] Chapter 9, page 168",
      conf: "Campbell Biology · 99.4%",
      html: "“Acetyl-CoA enters the mitochondrial matrix where <mark>the citric acid (Krebs) cycle oxidizes organic fuel, loading high-energy electrons onto three NADH and one FADH₂</mark> per turn while releasing two CO₂ molecules.”"
    },
    "2": {
      loc: "[2] Chapter 19, page 714",
      conf: "Lehninger Biochem · 99.8%",
      html: "“Proton translocation down the electrochemical gradient drives <mark>mechanical rotation of the F₀ c-ring and γ-subunit, causing F₁ catalytic sites to synthesize ATP</mark> at up to 300 molecules per second.”"
    },
    "3": {
      loc: "[3] Chapter 14, page 769",
      conf: "Alberts MBC · 99.1%",
      html: "“At the end of the respiratory chain, <mark>oxygen accepts the electrons and joins with protons to form water; without O₂, electron transport stops</mark> and glycolysis carries on alone yielding two ATP.”"
    }
  };

  function selectCitation(id) {
    const data = citationPassages[id];
    if (!data) return;

    const pill = document.getElementById("active-cite-pill");
    const loc = document.getElementById("passage-loc-title");
    const conf = document.getElementById("passage-loc-confidence");
    const quote = document.getElementById("passage-quote-html");

    if (pill) pill.textContent = "[" + id + "]";
    if (loc) loc.textContent = data.loc;
    if (conf) conf.textContent = data.conf;
    if (quote) quote.innerHTML = data.html;

    document.querySelectorAll(".cite-chip").forEach(function (chip) {
      chip.classList.toggle("is-active", chip.getAttribute("data-cite-id") === id);
    });

    document.querySelectorAll(".source-file-item").forEach(function (row) {
      const active = row.getAttribute("data-cite-id") === id;
      row.classList.toggle("is-active", active);
      row.setAttribute("aria-selected", String(active));
    });

    // Ensure source drawer is visible if collapsed
    const wsGrid = document.getElementById("studio-workspace-grid");
    const srcDrawer = document.getElementById("source-drawer-panel");
    if (wsGrid) wsGrid.removeAttribute("data-sources-hidden");
    if (srcDrawer) srcDrawer.hidden = false;
  }

  document.getElementById("view-studio").addEventListener("click", function (e) {
    const citeBtn = e.target.closest("[data-cite-id]");
    if (citeBtn) {
      selectCitation(citeBtn.getAttribute("data-cite-id"));
    }
  });

  // Top Segmented Pane Toggles (Chat | Sources 3 | Studio)
  const wsGrid = document.getElementById("studio-workspace-grid");
  const studioDock = document.getElementById("studio-dock-panel");
  const sourceDrawer = document.getElementById("source-drawer-panel");
  const btnCollapseStudio = document.getElementById("btn-collapse-studio");

  if (btnCollapseStudio && studioDock && wsGrid) {
    btnCollapseStudio.addEventListener("click", function () {
      const willHide = !studioDock.hidden;
      studioDock.hidden = willHide;
      if (willHide) wsGrid.setAttribute("data-studio-hidden", "true");
      else wsGrid.removeAttribute("data-studio-hidden");
      const segStudio = document.getElementById("seg-btn-studio");
      if (segStudio) segStudio.classList.toggle("is-active", !willHide);
    });
  }

  document.querySelectorAll("[data-pane-mode]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const mode = btn.getAttribute("data-pane-mode");
      if (mode === "studio" && studioDock && wsGrid) {
        const willHide = !studioDock.hidden;
        studioDock.hidden = willHide;
        if (willHide) wsGrid.setAttribute("data-studio-hidden", "true");
        else wsGrid.removeAttribute("data-studio-hidden");
        btn.classList.toggle("is-active", !willHide);
      } else if (mode === "sources" && sourceDrawer) {
        btn.classList.toggle("is-active");
        sourceDrawer.scrollIntoView({ behavior: "smooth", block: "nearest" });
        selectCitation("3");
      } else if (mode === "all" && studioDock && sourceDrawer && wsGrid) {
        studioDock.hidden = false;
        sourceDrawer.hidden = false;
        wsGrid.removeAttribute("data-studio-hidden");
        wsGrid.removeAttribute("data-sources-hidden");
        document.getElementById("seg-btn-studio").classList.add("is-active");
      }
    });
  });

  const btnCopyCit = document.getElementById("btn-copy-citation");
  if (btnCopyCit) {
    btnCopyCit.addEventListener("click", function () {
      const loc = document.getElementById("passage-loc-title").textContent;
      const q = document.getElementById("passage-quote-html").textContent.trim();
      copyText(q + " — " + loc, "cited passage");
    });
  }

  const btnCiteToNote = document.getElementById("btn-cite-to-note");
  if (btnCiteToNote) {
    btnCiteToNote.addEventListener("click", function () {
      switchView("notes");
      selectVaultNote("cellular-respiration");
      showToast("Saved highlighted passage to Cellular respiration.md");
    });
  }

  // @panelui Prompt Submission & Soundwave Voice Input Toggle
  const promptForm = document.getElementById("chat-prompt-form");
  const promptInput = document.getElementById("chat-prompt-input");
  const chatStream = document.getElementById("chat-stream");

  if (promptForm && promptInput && chatStream) {
    promptForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const q = promptInput.value.trim();
      if (!q) return;

      const turn = document.createElement("div");
      turn.className = "chat-turn";
      const safeQ = q.replace(/</g, "&lt;").replace(/>/g, "&gt;");
      turn.innerHTML =
        '<div class="chat-user-bubble">' + safeQ + "</div>" +
        '<div class="chat-ai-row">' +
          '<span class="bot-scholar-avatar" aria-hidden="true">✦</span>' +
          '<div class="chat-ai-content">' +
            '<p class="chat-ai-prose">' +
              "Grounded across your 3 selected PDFs: proton transport across the inner mitochondrial membrane couples NADH oxidation <button type='button' class='cite-chip' data-cite-id='1'>1</button> to rotary catalysis in <strong>F₁F₀ ATP synthase</strong> <button type='button' class='cite-chip is-active' data-cite-id='2'>2</button>, while O₂ serves as the final electron sink <button type='button' class='cite-chip' data-cite-id='3'>3</button>." +
            "</p>" +
            '<div class="chat-refs-bar"><span class="chat-refs-pill">References (3)</span><span>· Verified locally</span></div>' +
          "</div>" +
        "</div>";
      chatStream.appendChild(turn);
      chatStream.scrollTop = chatStream.scrollHeight;
      promptInput.value = "";
      selectCitation("2");
    });

    promptInput.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        promptForm.requestSubmit();
      }
    });
  }

  const groundingBtn = document.getElementById("grounding-toggle-btn");
  if (groundingBtn) {
    groundingBtn.addEventListener("click", function () {
      const onlySources = groundingBtn.getAttribute("aria-pressed") === "true";
      groundingBtn.setAttribute("aria-pressed", String(!onlySources));
      groundingBtn.textContent = onlySources ? "3 Sources + Web" : "3 Sources";
      showToast("Grounding → " + groundingBtn.textContent);
    });
  }

  const voiceBtn = document.getElementById("voice-wave-btn");
  const voiceLabel = document.getElementById("voice-wave-label");
  if (voiceBtn && promptInput) {
    voiceBtn.addEventListener("click", function () {
      const rec = !voiceBtn.classList.contains("is-recording");
      voiceBtn.classList.toggle("is-recording", rec);
      voiceBtn.setAttribute("aria-pressed", String(rec));
      if (voiceLabel) voiceLabel.textContent = rec ? "Listening…" : "Voice";
      if (rec && !promptInput.value.trim()) {
        promptInput.value = "How does brown fat uncouple proton flow from ATP synthase?";
        showToast("@panelui/soundwave · Local Whisper dictating…");
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. VIEW 2 — NOTES, [[WIKI-LINKS]], FORCE GRAPH & @kloq CALENDAR
     ------------------------------------------------------------------------ */
  const vaultNotesDB = {
    "shipping-fridays": {
      title: "Shipping on Fridays",
      author: "✦ By Claude",
      vault: "engineering",
      path: "Product Engineering / Shipping on Fridays.md",
      paragraphs: [
        'After the <button type="button" class="wikilink-chip" data-goto-note="november-outage">[[November outage]]</button>, we agreed not to run schema migrations on <button type="button" class="wikilink-chip" data-goto-note="release-checklist">[[the database]]</button> after Thursday 16:00 UTC unless two engineers are paired on rollback duty.',
        'Small UI and documentation patches can still ship on Friday morning once the <button type="button" class="wikilink-chip" data-goto-note="release-checklist">[[Release checklist]]</button> is verified by our local <button type="button" class="wikilink-chip" data-goto-note="mcp-sync-skill">[[MCP vault sync skill]]</button>.'
      ],
      links: ["november-outage", "release-checklist", "mcp-sync-skill"]
    },
    "release-checklist": {
      title: "Release checklist",
      author: "✦ By You & Claude",
      vault: "engineering",
      path: "Product Engineering / Release checklist.md",
      paragraphs: [
        'Every production tag runs offline Playwright checks, verifies zero pending migrations per <button type="button" class="wikilink-chip" data-goto-note="shipping-fridays">[[Shipping on Fridays]]</button>, and snapshots local SQLite checksums.',
        'Automated pre-flight verification is scheduled every Thursday at 14:00 in <button type="button" class="wikilink-chip" data-goto-note="mcp-sync-skill">[[MCP vault sync skill]]</button>.'
      ],
      links: ["shipping-fridays", "mcp-sync-skill", "november-outage"]
    },
    "november-outage": {
      title: "November outage",
      author: "✦ By You",
      vault: "engineering",
      path: "Product Engineering / November outage.md",
      paragraphs: [
        'A late Friday index lock blocked queue workers for 19 minutes. We documented the policy in <button type="button" class="wikilink-chip" data-goto-note="shipping-fridays">[[Shipping on Fridays]]</button> and tightened <button type="button" class="wikilink-chip" data-goto-note="release-checklist">[[Release checklist]]</button>.'
      ],
      links: ["shipping-fridays", "release-checklist"]
    },
    "cellular-respiration": {
      title: "Cellular respiration",
      author: "✦ By Juniper Bot",
      vault: "biology",
      path: "Biology 101 / Cellular respiration.md",
      paragraphs: [
        'Sugar is split into pyruvate during cytosolic glycolysis (netting 2 ATP), then oxidized inside the mitochondrial matrix via the <button type="button" class="wikilink-chip" data-goto-note="krebs-cycle">[[Krebs cycle]]</button>.',
        'NADH and FADH₂ feed the respiratory chain to spin F₁F₀ ATP synthase (~28–30 ATP), synced to our <button type="button" class="wikilink-chip" data-goto-note="mcp-sync-skill">[[MCP vault sync skill]]</button> FSRS flashcards.'
      ],
      links: ["krebs-cycle", "mcp-sync-skill"]
    },
    "krebs-cycle": {
      title: "Krebs cycle",
      author: "✦ By Scholar Bot",
      vault: "biology",
      path: "Biology 101 / Krebs cycle.md",
      paragraphs: [
        'Discovered by Hans Krebs (1937): Acetyl-CoA condenses with oxaloacetate to citrate, generating 3 NADH, 1 FADH₂, and 1 GTP/ATP per turn inside <button type="button" class="wikilink-chip" data-goto-note="cellular-respiration">[[Cellular respiration]]</button>.'
      ],
      links: ["cellular-respiration"]
    },
    "mcp-sync-skill": {
      title: "MCP vault sync skill",
      author: "✦ By Codex",
      vault: "skills",
      path: "Agent Skills / MCP vault sync skill.md",
      paragraphs: [
        'Reusable local agent skill connecting <button type="button" class="wikilink-chip" data-goto-note="release-checklist">[[Release checklist]]</button>, <button type="button" class="wikilink-chip" data-goto-note="shipping-fridays">[[Shipping on Fridays]]</button>, and <button type="button" class="wikilink-chip" data-goto-note="cellular-respiration">[[Cellular respiration]]</button> review decks to the @kloq calendar.'
      ],
      links: ["shipping-fridays", "release-checklist", "cellular-respiration"]
    }
  };

  let currentNoteId = "shipping-fridays";

  function selectVaultNote(noteId) {
    const note = vaultNotesDB[noteId];
    if (!note) return;
    currentNoteId = noteId;

    document.getElementById("note-author-chip").textContent = note.author;
    document.getElementById("note-filepath").textContent = note.path;
    document.getElementById("note-doc-title").textContent = note.title;
    document.getElementById("note-markdown-body").innerHTML = note.paragraphs.map(function (p) {
      return "<p>" + p + "</p>";
    }).join("");

    document.querySelectorAll(".vault-note-row").forEach(function (row) {
      const match = row.getAttribute("data-note-id") === noteId;
      row.classList.toggle("is-active", match);
      row.setAttribute("aria-selected", String(match));
    });

    const backlinksList = document.getElementById("note-backlinks-list");
    const backlinkCount = document.getElementById("backlink-count");
    if (backlinksList) {
      backlinksList.innerHTML = note.links.slice(0, 2).map(function (targetId) {
        const t = vaultNotesDB[targetId];
        return (
          '<button type="button" class="backlink-card" data-goto-note="' + targetId + '">' +
            '<div class="backlink-card__title">' + t.title + "</div>" +
            '<div class="backlink-card__sub">' + t.path + "</div>" +
          "</button>"
        );
      }).join("");
    }
    if (backlinkCount) backlinkCount.textContent = String(note.links.length);

    const graphLabel = document.getElementById("graph-selected-label");
    if (graphLabel) graphLabel.textContent = note.title;
    renderForceGraph();
  }

  document.getElementById("view-notes").addEventListener("click", function (e) {
    const noteRow = e.target.closest("[data-note-id]");
    if (noteRow) {
      selectVaultNote(noteRow.getAttribute("data-note-id"));
      return;
    }
    const gotoBtn = e.target.closest("[data-goto-note]");
    if (gotoBtn) {
      selectVaultNote(gotoBtn.getAttribute("data-goto-note"));
      return;
    }
    const folderBtn = e.target.closest("[data-vault-filter]");
    if (folderBtn) {
      const filter = folderBtn.getAttribute("data-vault-filter");
      document.querySelectorAll(".vault-folder-card").forEach(function (c) {
        c.classList.toggle("is-active", c.getAttribute("data-vault-filter") === filter);
      });
      document.querySelectorAll(".vault-note-row").forEach(function (row) {
        const v = row.getAttribute("data-note-vault");
        row.hidden = filter !== "all" && v !== filter;
      });
      const hd = document.getElementById("vault-tree-heading");
      if (hd) hd.textContent = filter === "all" ? "ALL VAULT NOTES (6)" : filter.toUpperCase() + " VAULT";
    }
  });

  // Interactive [[Wiki-Link]] Autocomplete
  const wlInput = document.getElementById("wikilink-live-input");
  const wlMenu = document.getElementById("wikilink-suggest-menu");
  const wlInsertBtn = document.getElementById("btn-insert-wikilink");

  function appendWikiLinkToCurrentNote(targetId) {
    const target = vaultNotesDB[targetId];
    if (!target) return;
    const body = document.getElementById("note-markdown-body");
    const p = document.createElement("p");
    p.innerHTML = 'Linked reference → <button type="button" class="wikilink-chip" data-goto-note="' + targetId + '">[[' + target.title + "]]</button> <span class='mono' style='font-size:11.5px;color:var(--muted-foreground);'>(added live)</span>";
    body.appendChild(p);
    if (vaultNotesDB[currentNoteId].links.indexOf(targetId) === -1) {
      vaultNotesDB[currentNoteId].links.push(targetId);
    }
    if (wlInput) wlInput.value = "";
    if (wlMenu) wlMenu.hidden = true;
    renderForceGraph();
    showToast("Inserted [[" + target.title + "]] wiki-link");
  }

  if (wlInput && wlMenu) {
    wlInput.addEventListener("input", function () {
      const q = wlInput.value.replace(/^\[\[/, "").trim().toLowerCase();
      const matches = Object.keys(vaultNotesDB).filter(function (id) {
        return id !== currentNoteId && vaultNotesDB[id].title.toLowerCase().indexOf(q) !== -1;
      });
      if (!matches.length) {
        wlMenu.hidden = true;
        return;
      }
      wlMenu.innerHTML =
        '<p class="pui-menu-hd">Link Vault Note [[</p>' +
        matches.map(function (id) {
          return (
            '<button type="button" class="pui-menu-item" data-pick-wikilink="' + id + '">' +
              "<span>" + vaultNotesDB[id].title + "</span>" +
              '<span class="pui-menu-item__meta">' + vaultNotesDB[id].vault + "</span>" +
            "</button>"
          );
        }).join("");
      wlMenu.hidden = false;
    });

    wlMenu.addEventListener("click", function (e) {
      const pick = e.target.closest("[data-pick-wikilink]");
      if (pick) appendWikiLinkToCurrentNote(pick.getAttribute("data-pick-wikilink"));
    });
  }

  if (wlInsertBtn) {
    wlInsertBtn.addEventListener("click", function () {
      const fallback = currentNoteId === "krebs-cycle" ? "cellular-respiration" : "krebs-cycle";
      appendWikiLinkToCurrentNote(fallback);
    });
  }

  // Right Split Pane Toggle: Force Graph vs @kloq Calendar
  document.querySelectorAll("[data-right-tab]").forEach(function (tabBtn) {
    tabBtn.addEventListener("click", function () {
      const target = tabBtn.getAttribute("data-right-tab");
      document.querySelectorAll("[data-right-tab]").forEach(function (b) {
        const on = b.getAttribute("data-right-tab") === target;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-selected", String(on));
      });
      document.getElementById("pane-force-graph").hidden = target !== "graph";
      document.getElementById("pane-kloq-calendar").hidden = target !== "kloq";
      document.getElementById("btn-reheat-graph").hidden = target !== "graph";
    });
  });

  // Interactive Force-Directed SVG Vault Graph
  const graphNodes = [
    { id: "shipping-fridays", label: "Shipping on Fridays", x: 158, y: 112, vault: "engineering" },
    { id: "release-checklist", label: "Release checklist", x: 256, y: 74, vault: "engineering" },
    { id: "november-outage", label: "November outage", x: 68, y: 74, vault: "engineering" },
    { id: "mcp-sync-skill", label: "MCP sync skill", x: 175, y: 185, vault: "skills" },
    { id: "cellular-respiration", label: "Cellular respiration", x: 110, y: 246, vault: "biology" },
    { id: "krebs-cycle", label: "Krebs cycle", x: 250, y: 248, vault: "biology" }
  ];

  function stepForcePhysics() {
    for (let iter = 0; iter < 18; iter++) {
      for (let i = 0; i < graphNodes.length; i++) {
        for (let j = i + 1; j < graphNodes.length; j++) {
          const a = graphNodes[i];
          const b = graphNodes[j];
          const dx = b.x - a.x || 1;
          const dy = b.y - a.y || 1;
          const dist = Math.sqrt(dx * dx + dy * dy) || 1;
          const rep = 420 / (dist * dist);
          a.x -= (dx / dist) * rep;
          a.y -= (dy / dist) * rep;
          b.x += (dx / dist) * rep;
          b.y += (dy / dist) * rep;
        }
      }
      graphNodes.forEach(function (n) {
        n.x = Math.max(46, Math.min(294, n.x + (170 - n.x) * 0.03));
        n.y = Math.max(34, Math.min(268, n.y + (152 - n.y) * 0.03));
      });
    }
  }

  function renderForceGraph() {
    const svg = document.getElementById("vault-graph-svg");
    if (!svg) return;

    const edges = [];
    const seen = {};
    Object.keys(vaultNotesDB).forEach(function (srcId) {
      vaultNotesDB[srcId].links.forEach(function (dstId) {
        const key = [srcId, dstId].sort().join("::");
        if (!seen[key]) {
          seen[key] = true;
          edges.push([srcId, dstId]);
        }
      });
    });

    const nodeById = {};
    graphNodes.forEach(function (n) { nodeById[n.id] = n; });
    const activeNeighbors = vaultNotesDB[currentNoteId] ? vaultNotesDB[currentNoteId].links : [];

    const edgeHtml = edges.map(function (pair) {
      const a = nodeById[pair[0]];
      const b = nodeById[pair[1]];
      if (!a || !b) return "";
      const hot = pair[0] === currentNoteId || pair[1] === currentNoteId;
      return '<line x1="' + a.x.toFixed(1) + '" y1="' + a.y.toFixed(1) + '" x2="' + b.x.toFixed(1) + '" y2="' + b.y.toFixed(1) + '" stroke="' + (hot ? "var(--info)" : "var(--graph-edge)") + '" stroke-width="' + (hot ? "2" : "1.5") + '" opacity="' + (hot ? "0.95" : "0.55") + '"/>';
    }).join("");

    const nodeHtml = graphNodes.map(function (n) {
      const isSelected = n.id === currentNoteId;
      const isNeighbor = activeNeighbors.indexOf(n.id) !== -1;
      const r = isSelected ? 10.5 : (isNeighbor ? 7.5 : 6);
      const fill = isSelected ? "var(--primary)" : (n.vault === "biology" ? "var(--success)" : (n.vault === "skills" ? "var(--warning)" : "var(--info)"));
      return (
        '<g class="graph-node-group" data-graph-node="' + n.id + '">' +
          '<circle cx="' + n.x.toFixed(1) + '" cy="' + n.y.toFixed(1) + '" r="' + r + '" fill="' + fill + '" stroke="var(--background)" stroke-width="2"/>' +
          '<text class="graph-node-label" x="' + n.x.toFixed(1) + '" y="' + (n.y + r + 13).toFixed(1) + '" text-anchor="middle">' + n.label + "</text>" +
        "</g>"
      );
    }).join("");

    svg.innerHTML = edgeHtml + nodeHtml;
  }

  const graphSvgEl = document.getElementById("vault-graph-svg");
  if (graphSvgEl) {
    graphSvgEl.addEventListener("click", function (e) {
      const g = e.target.closest("[data-graph-node]");
      if (g) selectVaultNote(g.getAttribute("data-graph-node"));
    });
  }

  const reheatBtn = document.getElementById("btn-reheat-graph");
  if (reheatBtn) {
    reheatBtn.addEventListener("click", function () {
      graphNodes.forEach(function (n, idx) {
        n.x += ((idx % 2 === 0 ? 1 : -1) * 16);
        n.y += ((idx % 3 === 0 ? -1 : 1) * 14);
      });
      stepForcePhysics();
      renderForceGraph();
      showToast("Force-directed vault graph settled");
    });
  }

  // @kloq (coss.com/kloq) Schedule & Spaced-Repetition Calendar
  const kloqMonths = [
    { name: "December 2026", offset: 1, days: 31 },
    { name: "January 2027", offset: 4, days: 31 }
  ];
  let kloqMonthIdx = 1;
  let selectedKloqDay = 15;

  const kloqEvents = {
    14: [
      { time: "14:00", title: "Claude Code · Pre-Deploy MCP Sync", sub: "Verifies [[Release checklist]] before Thu 16:00 cutoff", kind: "claude" },
      { time: "18:00", title: "Biology 101 · FSRS Flashcard Review", sub: "12 ATP & Krebs cycle cards due", kind: "srs" }
    ],
    15: [
      { time: "09:00", title: "Spaced-Repetition Deck · Cellular Respiration", sub: "18 flashcards scheduled via FSRS v5", kind: "srs" },
      { time: "09:30", title: "Juniper Bot · Morning Vault Digest", sub: "Summarizes PDFs & links into Daily Note", kind: "bot" },
      { time: "14:00", title: "Claude Code · [[Shipping on Fridays]] Guard", sub: "Audits schema migrations via stdio MCP", kind: "claude" }
    ],
    22: [
      { time: "10:00", title: "Juniper Bot · Weekly Backlink Graph Audit", sub: "Finds orphan notes across 3 local vaults", kind: "bot" }
    ]
  };

  function renderKloqCalendar() {
    const m = kloqMonths[kloqMonthIdx];
    const label = document.getElementById("kloq-month-label");
    const grid = document.getElementById("kloq-grid");
    const dayHd = document.getElementById("kloq-day-heading");
    const agenda = document.getElementById("kloq-agenda-list");
    if (!grid || !agenda) return;

    if (label) label.textContent = m.name;
    const dows = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
    const cells = dows.map(function (d) {
      return '<div class="kloq-dow">' + d + "</div>";
    });

    for (let lead = 0; lead < m.offset; lead++) {
      cells.push('<button type="button" class="kloq-day is-muted" disabled>' + (28 + lead) + "</button>");
    }

    for (let d = 1; d <= m.days; d++) {
      const evs = kloqEvents[d] || (d % 6 === 0 ? [{ kind: "srs" }] : []);
      const dots = evs.map(function (ev) {
        return '<span class="kloq-dot kloq-dot--' + ev.kind + '"></span>';
      }).join("");
      const sel = d === selectedKloqDay ? " is-selected" : "";
      cells.push(
        '<button type="button" class="kloq-day tabular-nums' + sel + '" data-kloq-day="' + d + '">' +
          "<span>" + d + "</span>" +
          '<span class="kloq-dots">' + dots + "</span>" +
        "</button>"
      );
    }
    grid.innerHTML = cells.join("");

    const shortMon = kloqMonthIdx === 0 ? "DEC " : "JAN ";
    if (dayHd) dayHd.textContent = "SCHEDULED RUNS · " + shortMon + selectedKloqDay;

    const activeEvents = kloqEvents[selectedKloqDay] || [
      { time: "09:00", title: "Biology 101 · FSRS Spaced-Repetition Queue", sub: "8 cards scheduled locally", kind: "srs" }
    ];
    agenda.innerHTML = activeEvents.map(function (ev) {
      return (
        '<div class="kloq-event-card">' +
          "<div>" +
            '<div style="font-size:12.5px;font-weight:600;color:var(--foreground);">' + ev.title + "</div>" +
            '<div style="font-size:11.5px;color:var(--muted-foreground);margin-top:2px;">' + ev.sub + "</div>" +
          "</div>" +
          '<span class="kloq-event-card__time">' + ev.time + "</span>" +
        "</div>"
      );
    }).join("");
  }

  const kloqGridEl = document.getElementById("kloq-grid");
  if (kloqGridEl) {
    kloqGridEl.addEventListener("click", function (e) {
      const btn = e.target.closest("[data-kloq-day]");
      if (btn) {
        selectedKloqDay = Number(btn.getAttribute("data-kloq-day"));
        renderKloqCalendar();
      }
    });
  }

  document.getElementById("kloq-prev-month").addEventListener("click", function () {
    kloqMonthIdx = 0;
    renderKloqCalendar();
  });
  document.getElementById("kloq-next-month").addEventListener("click", function () {
    kloqMonthIdx = 1;
    renderKloqCalendar();
  });
  document.getElementById("kloq-today-btn").addEventListener("click", function () {
    kloqMonthIdx = 1;
    selectedKloqDay = 15;
    renderKloqCalendar();
  });

  document.getElementById("btn-add-kloq-run").addEventListener("click", function () {
    if (!kloqEvents[selectedKloqDay]) kloqEvents[selectedKloqDay] = [];
    kloqEvents[selectedKloqDay].push({
      time: "16:30",
      title: "Juniper + Claude Code · Vault Sync",
      sub: "Index new PDF citations & refresh FSRS deck",
      kind: "bot"
    });
    renderKloqCalendar();
    showToast("Scheduled @kloq bot sync on day " + selectedKloqDay);
  });

  renderKloqCalendar();

  /* ------------------------------------------------------------------------
     8. VIEW 3 — MCP HUMAN-APPROVAL QUEUE, AUDIT LOG & PLUGINS
     ------------------------------------------------------------------------ */
  const initialApprovals = [
    {
      id: "app-write-note",
      tool: "write_note",
      actor: "claude",
      actorLabel: "Claude Code",
      target: '"Release checklist.md"',
      summary: "Change Release checklist? Claude Code wants to add 3 lines.",
      diff: [
        { cls: "diff-ctx", text: "  ## Pre-Deploy Verification" },
        { cls: "diff-del", text: "- [ ] Run database migrations anytime before 18:00" },
        { cls: "diff-add", text: "+ [ ] Enforce [[Shipping on Fridays]] Thu 16:00 UTC schema freeze" },
        { cls: "diff-add", text: "+ [ ] Require paired rollback owner on live SQLite/Postgres changes" }
      ]
    },
    {
      id: "app-flashcards",
      tool: "create_flashcards",
      actor: "juniper",
      actorLabel: "Juniper Bot",
      target: '"Biology 101 / Mitochondrial ATP"',
      summary: "Create 12 FSRS flashcards from 3 cited PDFs?",
      diff: [
        { cls: "diff-add", text: '+ deck: "How cells make energy" (12 cards, citations [1][2][3])' },
        { cls: "diff-add", text: "+ schedule: @kloq spaced-repetition queue · due tomorrow 09:00" }
      ]
    },
    {
      id: "app-install-plugin",
      tool: "install_plugin",
      actor: "cursor",
      actorLabel: "Cursor (Creator Mode)",
      target: '"bibtex-citekey-exporter@0.2.0"',
      summary: "Register sandboxed Creator Mode Studio plugin?",
      diff: [
        { cls: "diff-ctx", text: '  "sandbox": "isolated-iframe",' },
        { cls: "diff-add", text: '+ "permissions": ["read_sources"], "network": "none"' }
      ]
    }
  ];

  let pendingApprovals = initialApprovals.slice();

  const auditEvents = [
    { actor: "claude", label: "claude", tool: "search_notes", arg: '"friday deploy"', time: "14:02:11" },
    { actor: "claude", label: "claude", tool: "read_note", arg: '"Shipping on Fridays"', time: "14:02:12" },
    { actor: "claude", label: "vault", tool: "1 note, 4 backlinks", arg: "4ms local", time: "14:02:12" },
    { actor: "cursor", label: "cursor", tool: "query_citations", arg: '"ATP synthase rotor"', time: "14:04:05" },
    { actor: "codex", label: "codex", tool: "save_skill", arg: '"MCP vault sync skill"', time: "14:06:39" },
    { actor: "juniper", label: "juniper", tool: "kloq_schedule", arg: '"09:00 FSRS Review"', time: "14:08:19" },
    { actor: "claude", label: "claude", tool: "write_note", arg: '"Release checklist" (awaiting approval)', time: "14:09:02" }
  ];

  let activeAgentFilter = "all";

  const pluginsCatalog = [
    { id: "readwise", name: "Readwise", cat: "sync", catLabel: "Sync & Import", perm: "Network: api.readwise.io only", desc: "Sync Kindle, Reader, and web highlights directly into cited Vault sources.", enabled: true },
    { id: "zotero", name: "Zotero BibTeX", cat: "study", catLabel: "Citations & Study", perm: "Needs no network access", desc: "Watches local Better BibTeX .bib libraries and links PDFs with @citekeys.", enabled: true },
    { id: "obsidian", name: "Obsidian Importer", cat: "sync", catLabel: "Sync & Import", perm: "Local folder read-only", desc: "Imports Markdown vaults preserving [[wiki-links]], callouts, and YAML frontmatter.", enabled: true },
    { id: "anki", name: "Anki Sync", cat: "study", catLabel: "Citations & Study", perm: "localhost:8765 AnkiConnect", desc: "Two-way sync between Studio Flashcards and local Anki FSRS review decks.", enabled: false },
    { id: "excalidraw", name: "Excalidraw Canvas", cat: "canvas", catLabel: "Canvas & Voice", perm: "Needs no network access", desc: "Embeds hand-drawn roughjs .excalidraw diagrams inside Studio & Vault notes.", enabled: true },
    { id: "whisper", name: "Local Whisper", cat: "canvas", catLabel: "Canvas & Voice", perm: "100% On-Device WebGPU / Metal", desc: "Offline lecture & voice-note transcription with word-level source citations.", enabled: true }
  ];

  let activePluginCat = "all";
  let pluginQuery = "";

  function renderApprovalQueue() {
    const list = document.getElementById("approval-queue-list");
    const badge = document.getElementById("mcp-queue-badge");
    if (badge) badge.textContent = String(pendingApprovals.length);
    if (!list) return;

    if (!pendingApprovals.length) {
      list.innerHTML =
        '<div class="approval-item-card" style="align-items:center;text-align:center;padding:24px;">' +
          '<div style="font-weight:600;">All MCP proposals reviewed</div>' +
          '<div class="studio-dock__sub">Click “Reset 3 Proposals” above to test Allow / Deny again.</div>' +
        "</div>";
      return;
    }

    list.innerHTML = pendingApprovals.map(function (item) {
      const diffLines = item.diff.map(function (d) {
        return '<span class="' + d.cls + '">' + d.text.replace(/</g, "&lt;") + "</span>";
      }).join("");
      return (
        '<div class="approval-item-card" data-approval-card="' + item.id + '">' +
          '<div class="approval-item__head">' +
            '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
              '<span class="approval-tool-tag">' + item.tool + "</span>" +
              '<strong style="font-size:13px;">' + item.actorLabel + "</strong>" +
              '<span class="mono" style="font-size:11.5px;color:var(--muted-foreground);">→ ' + item.target + "</span>" +
            "</div>" +
            '<div style="display:flex;align-items:center;gap:6px;">' +
              '<button type="button" class="pui-btn" data-mcp-decide="deny" data-app-id="' + item.id + '">Deny</button>' +
              '<button type="button" class="pui-btn pui-btn--primary" data-mcp-decide="allow" data-app-id="' + item.id + '">Allow</button>' +
            "</div>" +
          "</div>" +
          '<div style="font-size:13px;color:var(--foreground);">' + item.summary + "</div>" +
          '<pre class="diff-preview-box"><code>' + diffLines + "</code></pre>" +
        "</div>"
      );
    }).join("");
  }

  function renderAuditLog() {
    const box = document.getElementById("mcp-audit-log");
    const countPill = document.getElementById("audit-count-pill");
    if (!box) return;
    const filtered = auditEvents.filter(function (ev) {
      return activeAgentFilter === "all" || ev.actor === activeAgentFilter;
    });
    if (countPill) countPill.textContent = filtered.length + " events";
    box.innerHTML = filtered.map(function (ev) {
      return (
        '<div class="audit-line">' +
          '<span class="audit-actor">' + ev.label + "</span>" +
          '<span class="audit-tool">' + ev.tool + "</span>" +
          '<span class="audit-arg">' + ev.arg + "</span>" +
          '<span class="audit-time tabular-nums">' + ev.time + "</span>" +
        "</div>"
      );
    }).join("");
    box.scrollTop = box.scrollHeight;
  }

  function renderPluginsGrid() {
    const grid = document.getElementById("plugin-cards-grid");
    if (!grid) return;
    const filtered = pluginsCatalog.filter(function (p) {
      const catOk = activePluginCat === "all" || p.cat === activePluginCat;
      const qOk = !pluginQuery || (p.name + " " + p.desc + " " + p.perm).toLowerCase().indexOf(pluginQuery) !== -1;
      return catOk && qOk;
    });

    grid.innerHTML = filtered.map(function (p) {
      return (
        '<div class="plugin-dir-card">' +
          "<div>" +
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">' +
              '<strong style="font-size:14.5px;">' + p.name + "</strong>" +
              '<button type="button" class="pui-switch" role="switch" aria-checked="' + String(p.enabled) + '" data-toggle-plugin="' + p.id + '" aria-label="Toggle ' + p.name + '"></button>' +
            "</div>" +
            '<div class="mono" style="font-size:11px;color:var(--muted-foreground);margin-top:2px;">' + p.catLabel + "</div>" +
            '<p style="margin:8px 0 0;font-size:12.5px;line-height:1.5;color:var(--muted-foreground);">' + p.desc + "</p>" +
          "</div>" +
          '<div class="plugin-shield-row">' +
            '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 3 4.5 6.5v5.8c0 4.6 3.2 8.8 7.5 9.7 4.3-.9 7.5-5.1 7.5-9.7V6.5L12 3Z"/></svg>' +
            "<span>" + p.perm + "</span>" +
          "</div>" +
        "</div>"
      );
    }).join("");
  }

  document.getElementById("view-mcp").addEventListener("click", function (e) {
    const decideBtn = e.target.closest("[data-mcp-decide]");
    if (decideBtn) {
      const decision = decideBtn.getAttribute("data-mcp-decide");
      const id = decideBtn.getAttribute("data-app-id");
      const found = pendingApprovals.find(function (x) { return x.id === id; });
      if (!found) return;

      pendingApprovals = pendingApprovals.filter(function (x) { return x.id !== id; });
      auditEvents.push({
        actor: found.actor,
        label: "vault",
        tool: (decision === "allow" ? "ALLOWED " : "DENIED ") + found.tool,
        arg: found.target,
        time: "just now"
      });

      if (decision === "allow" && found.tool === "install_plugin") {
        const exists = pluginsCatalog.some(function (p) { return p.id === "bibtex-creator"; });
        if (!exists) {
          pluginsCatalog.unshift({
            id: "bibtex-creator",
            name: "Citation BibTeX Exporter",
            cat: "study",
            catLabel: "Creator Mode · Studio",
            perm: "Sandbox: read_sources only",
            desc: "Built locally by Cursor via Creator Mode; exports cited chat turns to .bib.",
            enabled: false
          });
          renderPluginsGrid();
        }
      }

      renderApprovalQueue();
      renderAuditLog();
      showToast((decision === "allow" ? "Allowed " : "Denied ") + found.actorLabel + " → " + found.tool);
      return;
    }

    const agentBtn = e.target.closest("[data-agent-filter]");
    if (agentBtn) {
      activeAgentFilter = agentBtn.getAttribute("data-agent-filter");
      document.querySelectorAll("[data-agent-filter]").forEach(function (b) {
        b.classList.toggle("is-active", b === agentBtn);
      });
      renderAuditLog();
      return;
    }

    const catBtn = e.target.closest("[data-plugin-cat]");
    if (catBtn) {
      activePluginCat = catBtn.getAttribute("data-plugin-cat");
      document.querySelectorAll("[data-plugin-cat]").forEach(function (b) {
        b.classList.toggle("is-active", b === catBtn);
      });
      renderPluginsGrid();
      return;
    }

    const plugToggle = e.target.closest("[data-toggle-plugin]");
    if (plugToggle) {
      const pid = plugToggle.getAttribute("data-toggle-plugin");
      const plug = pluginsCatalog.find(function (p) { return p.id === pid; });
      if (plug) {
        plug.enabled = !plug.enabled;
        renderPluginsGrid();
        showToast(plug.name + (plug.enabled ? " enabled in sandbox" : " disabled"));
      }
    }
  });

  document.getElementById("btn-reset-approvals").addEventListener("click", function () {
    pendingApprovals = initialApprovals.slice();
    renderApprovalQueue();
    showToast("Reset 3 MCP human-approval proposals");
  });

  document.getElementById("creator-mode-switch").addEventListener("click", function (e) {
    const sw = e.currentTarget;
    const on = sw.getAttribute("aria-checked") === "true";
    sw.setAttribute("aria-checked", String(!on));
    showToast("Creator Mode strict approval → " + (!on ? "ON" : "Read-only"));
  });

  document.getElementById("btn-copy-mcp-cli").addEventListener("click", function () {
    copyText("claude mcp add better-vault -- npx -y @better-vault/mcp", "Claude MCP CLI command");
  });

  const pluginSearch = document.getElementById("plugin-search-input");
  if (pluginSearch) {
    pluginSearch.addEventListener("input", function () {
      pluginQuery = pluginSearch.value.trim().toLowerCase();
      renderPluginsGrid();
    });
  }

  renderApprovalQueue();
  renderAuditLog();
  renderPluginsGrid();

  /* ------------------------------------------------------------------------
     9. VIEW 4 — FUMADOCS SHELL (COPY MARKDOWN, SHIKI COPY & SCROLL-SPY TOC)
     ------------------------------------------------------------------------ */
  const docsMarkdownSource =
    "# What is better-vault?\n\n" +
    "An open-source, bring-your-own-model alternative to Google NotebookLM that keeps your notebooks on your own device.\n\n" +
    "## Skills and MCP for AI agents\n\n" +
    "```json\n" +
    '{\n  "mcpServers": {\n    "better-vault": {\n      "command": "npx",\n      "args": ["-y", "@better-vault/mcp", "--vault", "~/Documents/MyVault.bvault"]\n    }\n  }\n}\n' +
    "```\n";

  const btnCopyDocsMd = document.getElementById("btn-copy-docs-md");
  if (btnCopyDocsMd) {
    btnCopyDocsMd.addEventListener("click", function () {
      copyText(docsMarkdownSource, "page Markdown");
      const lbl = document.getElementById("copy-docs-md-label");
      if (lbl) {
        lbl.textContent = "✓ Copied Markdown";
        setTimeout(function () { lbl.textContent = "Copy Markdown"; }, 1800);
      }
    });
  }

  const btnCopyLlms = document.getElementById("btn-copy-llms-txt");
  if (btnCopyLlms) {
    btnCopyLlms.addEventListener("click", function () {
      closeAllPopovers();
      copyText(docsMarkdownSource, "/llms.txt summary");
    });
  }

  const btnCopyMcpJson = document.getElementById("btn-copy-mcp-json");
  if (btnCopyMcpJson) {
    btnCopyMcpJson.addEventListener("click", function () {
      const code = document.getElementById("mcp-json-code").textContent;
      copyText(code, "mcp.json configuration");
      btnCopyMcpJson.textContent = "✓ Copied";
      setTimeout(function () { btnCopyMcpJson.textContent = "Copy"; }, 1800);
    });
  }

  // Fumadocs Sidebar active link + Scroll-Spy TOC
  document.querySelectorAll("[data-docs-nav]").forEach(function (link) {
    link.addEventListener("click", function () {
      document.querySelectorAll("#nd-sidebar .nd-sidebar-link").forEach(function (l) {
        l.removeAttribute("data-active");
      });
      link.setAttribute("data-active", "true");
    });
  });

  if (typeof IntersectionObserver !== "undefined") {
    const tocSections = document.querySelectorAll("[data-toc-section]");
    const tocObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            document.querySelectorAll("[data-toc-link]").forEach(function (a) {
              a.classList.toggle("is-active", a.getAttribute("data-toc-link") === id);
            });
          }
        });
      },
      { rootMargin: "-15% 0px -68% 0px", threshold: 0.05 }
    );
    tocSections.forEach(function (sec) { tocObserver.observe(sec); });
  }

  /* ------------------------------------------------------------------------
     10. WORKING NATIVE <dialog> ⌘K PANEL UI COMMAND PALETTE
     ------------------------------------------------------------------------ */
  const cmdDialog = document.getElementById("bv-cmd-dialog");
  const cmdInput = document.getElementById("cmd-palette-input");
  const cmdList = document.getElementById("cmd-palette-list");
  let cmdHighlightIdx = 0;

  const commandRegistry = [
    { group: "Workspace Views", label: "01 · Open Studio & Cited Chat", meta: "Panel UI", run: function () { switchView("studio"); } },
    { group: "Workspace Views", label: "02 · Open Notes, Force Graph & @kloq Schedule", meta: "@kloq", run: function () { switchView("notes"); } },
    { group: "Workspace Views", label: "03 · Open MCP Agents, Approval Queue & Plugins", meta: "14 tools", run: function () { switchView("mcp"); } },
    { group: "Workspace Views", label: "04 · Open Fumadocs Dual-Theme Notebook Shell", meta: "Fumadocs", run: function () { switchView("docs"); } },
    { group: "Studio Tools", label: "Studio · Generate Flashcards Deck", meta: "FSRS", run: function () { switchView("studio"); renderStudioArtifact("flashcards"); } },
    { group: "Studio Tools", label: "Studio · Play Dual-Host Audio Overview", meta: "Soundwave", run: function () { switchView("studio"); renderStudioArtifact("audio"); } },
    { group: "Studio Tools", label: "Studio · Render Mind Map SVG Tree", meta: "Pele", run: function () { switchView("studio"); renderStudioArtifact("mindmap"); } },
    { group: "Studio Tools", label: "Studio · Open Structured ATP Data Table", meta: "CSV", run: function () { switchView("studio"); renderStudioArtifact("datatable"); } },
    { group: "Studio Tools", label: "Studio · Inspect 3D Mitochondrion Anatomy", meta: "New", run: function () { switchView("studio"); renderStudioArtifact("anatomy"); } },
    { group: "Theme & OKLCH Accents", label: "Switch Theme → OKLCH Dark (#0A0A0A)", meta: "oklch(0.145 0 0)", run: function () { setTheme("dark"); } },
    { group: "Theme & OKLCH Accents", label: "Switch Theme → OKLCH Light (#FFFFFF)", meta: "oklch(1 0 0)", run: function () { setTheme("light"); } },
    { group: "Theme & OKLCH Accents", label: "Set OKLCH Accent → Neutral (Zero-Chroma)", meta: "Default", run: function () { setAccent("neutral"); } },
    { group: "Theme & OKLCH Accents", label: "Set OKLCH Accent → Blue", meta: "262.9°", run: function () { setAccent("blue"); } },
    { group: "Theme & OKLCH Accents", label: "Set OKLCH Accent → Violet", meta: "293°", run: function () { setAccent("violet"); } },
    { group: "Theme & OKLCH Accents", label: "Set OKLCH Accent → Teal", meta: "186.4°", run: function () { setAccent("teal"); } },
    { group: "Theme & OKLCH Accents", label: "Set OKLCH Accent → Green", meta: "150.1°", run: function () { setAccent("green"); } },
    { group: "Theme & OKLCH Accents", label: "Set OKLCH Accent → Amber", meta: "49°", run: function () { setAccent("amber"); } },
    { group: "Theme & OKLCH Accents", label: "Set OKLCH Accent → Orange", meta: "41.1°", run: function () { setAccent("orange"); } },
    { group: "Theme & OKLCH Accents", label: "Set OKLCH Accent → Rose", meta: "17.6°", run: function () { setAccent("rose"); } },
    { group: "Vault Notes", label: "Open Note · Shipping on Fridays.md", meta: "By Claude", run: function () { switchView("notes"); selectVaultNote("shipping-fridays"); } },
    { group: "Vault Notes", label: "Open Note · Cellular respiration.md", meta: "Biology 101", run: function () { switchView("notes"); selectVaultNote("cellular-respiration"); } }
  ];

  let filteredCommands = commandRegistry.slice();

  function renderCmdList() {
    if (!cmdList) return;
    const q = (cmdInput ? cmdInput.value : "").trim().toLowerCase();
    filteredCommands = commandRegistry.filter(function (c) {
      return !q || (c.label + " " + c.group + " " + c.meta).toLowerCase().indexOf(q) !== -1;
    });
    if (cmdHighlightIdx >= filteredCommands.length) cmdHighlightIdx = 0;

    if (!filteredCommands.length) {
      cmdList.innerHTML = '<div style="padding:18px;text-align:center;color:var(--muted-foreground);">No matching commands.</div>';
      return;
    }

    let lastGroup = "";
    const html = [];
    filteredCommands.forEach(function (cmd, idx) {
      if (cmd.group !== lastGroup) {
        lastGroup = cmd.group;
        html.push('<div class="cmd-group-label">' + cmd.group + "</div>");
      }
      const hi = idx === cmdHighlightIdx ? " is-highlighted" : "";
      html.push(
        '<button type="button" class="cmd-option-btn' + hi + '" role="option" data-cmd-idx="' + idx + '">' +
          "<span>" + cmd.label + "</span>" +
          '<span class="pui-menu-item__meta">' + cmd.meta + "</span>" +
        "</button>"
      );
    });
    cmdList.innerHTML = html.join("");
  }

  function openCmdPalette() {
    if (!cmdDialog) return;
    cmdHighlightIdx = 0;
    if (cmdInput) cmdInput.value = "";
    renderCmdList();
    if (!cmdDialog.open) cmdDialog.showModal();
    if (cmdInput) cmdInput.focus();
  }

  function closeCmdPalette() {
    if (cmdDialog && cmdDialog.open) cmdDialog.close();
  }

  document.querySelectorAll("[data-open-cmd]").forEach(function (btn) {
    btn.addEventListener("click", openCmdPalette);
  });

  const cmdCloseBtn = document.getElementById("cmd-close-btn");
  if (cmdCloseBtn) cmdCloseBtn.addEventListener("click", closeCmdPalette);

  if (cmdDialog) {
    cmdDialog.addEventListener("click", function (e) {
      if (e.target === cmdDialog) closeCmdPalette();
      const opt = e.target.closest("[data-cmd-idx]");
      if (opt) {
        const chosen = filteredCommands[Number(opt.getAttribute("data-cmd-idx"))];
        closeCmdPalette();
        if (chosen) chosen.run();
      }
    });
  }

  if (cmdInput) {
    cmdInput.addEventListener("input", function () {
      cmdHighlightIdx = 0;
      renderCmdList();
    });
    cmdInput.addEventListener("keydown", function (e) {
      if (!filteredCommands.length) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        cmdHighlightIdx = (cmdHighlightIdx + 1) % filteredCommands.length;
        renderCmdList();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        cmdHighlightIdx = (cmdHighlightIdx - 1 + filteredCommands.length) % filteredCommands.length;
        renderCmdList();
      } else if (e.key === "Enter") {
        e.preventDefault();
        const chosen = filteredCommands[cmdHighlightIdx];
        closeCmdPalette();
        if (chosen) chosen.run();
      }
    });
  }

  document.addEventListener("keydown", function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (cmdDialog && cmdDialog.open) closeCmdPalette();
      else openCmdPalette();
    }
  });
})();

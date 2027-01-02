/**
 * Andreas.vision Precision (System 04: andreas-vision-precision)
 * Page 01 — Interactive Cheval Crispness, 5-Ink Pixel-Sky & /play Component Laboratory
 * Owned script: ./assets/kit.js
 */
(function () {
  "use strict";

  /* ========================================================================
     1. Ground-Truth Cheval Palette, 5 Visitor Inks & 10 Pastel --pill-* Data
     ======================================================================== */
  var VISITOR_INKS = {
    blue: {
      id: "blue",
      label: "Blue (Default)",
      light: { deep: "#00AAFF", mid: "#77CCFF", link: "#0069B7" },
      dark: { deep: "#66BBFF", mid: "#99DDFF", link: "#4AB1FF" },
      seed: 128
    },
    orange: {
      id: "orange",
      label: "Orange",
      light: { deep: "#FF9900", mid: "#FFBB66", link: "#8A5300" },
      dark: { deep: "#FF9900", mid: "#FFCC88", link: "#FFB347" },
      seed: 214
    },
    pink: {
      id: "pink",
      label: "Pink",
      light: { deep: "#FF44AA", mid: "#FF88CC", link: "#A82D70" },
      dark: { deep: "#FF44FF", mid: "#FFAADD", link: "#FF77C2" },
      seed: 315
    },
    green: {
      id: "green",
      label: "Green",
      light: { deep: "#44CC88", mid: "#88CCAA", link: "#246C48" },
      dark: { deep: "#00DD55", mid: "#99EE00", link: "#5AE09D" },
      seed: 412
    },
    purple: {
      id: "purple",
      label: "Purple",
      light: { deep: "#8800FF", mid: "#BB33FF", link: "#8100F2" },
      dark: { deep: "#AA66FF", mid: "#CC88FF", link: "#B685FF" },
      seed: 519
    }
  };

  var GRAYSCALE_AND_SURFACES = [
    { token: "--palette-b0", light: "#FFFFFF", dark: "#000000", note: "Page paper" },
    { token: "--palette-b10", light: "#F8F8F8", dark: "#101010", note: "Nav & dock pill" },
    { token: "--palette-b20", light: "#CACACA", dark: "#414141", note: "Hover mix / dim" },
    { token: "--palette-b40", light: "#9B9B9B", dark: "#656565", note: "Studio chrome" },
    { token: "--palette-b60", light: "#646464", dark: "#A3A3A3", note: "5.92:1 AA muted" },
    { token: "--palette-b80", light: "#333333", dark: "#E4E4E4", note: "CTA hover ink" },
    { token: "--palette-b100", light: "#000000", dark: "#FAFAFA", note: "21:1 AAA ink" },
    { token: "--surface-card", light: "#FFFFFF", dark: "#191919", note: "Elevated card" },
    { token: "--surface-side", light: "#FAFAFA", dark: "#111111", note: "Studio rail" },
    { token: "--surface-ground", light: "#F5F5F5", dark: "#0A0A0A", note: "Recessed stage" },
    { token: "--input-background", light: "#F6F6F6", dark: "#121212", note: "Form field" },
    { token: "--sidebar-background", light: "#F3F3F3", dark: "#0B0B0B", note: "Sidebar shell" },
    { token: "--popover-background", light: "#FFFFFF", dark: "#1C1C1C", note: "Base UI menu" },
    { token: "--tooltip-background", light: "#1A1A1A", dark: "#2E2E2E", note: "Micro-tooltip" }
  ];

  var PILL_TRIADS = [
    { id: "blue", label: "Blue", tag: "architecture", light: ["#E0EFFD", "#D1E2F3", "#10406B"], dark: ["#19324B", "#26415B", "#AEDAFF"] },
    { id: "orange", label: "Orange", tag: "craft · #14", light: ["#FFE7D3", "#F4D9C5", "#6A3210"], dark: ["#452813", "#56361F", "#FDC89B"] },
    { id: "pink", label: "Pink", tag: "culture · #15", light: ["#FBE5F2", "#F1D7E5", "#68234D"], dark: ["#492038", "#592E47", "#F9C1E0"] },
    { id: "green", label: "Green", tag: "career · #12", light: ["#DAF6E3", "#CBE9D5", "#104A2F"], dark: ["#163826", "#234833", "#A2EBBF"] },
    { id: "purple", label: "Purple", tag: "intelligence", light: ["#EFE9FE", "#E2DBF5", "#442A7B"], dark: ["#332754", "#413564", "#D8C6FC"] },
    { id: "teal", label: "Teal", tag: "telemetry", light: ["#D9F3F3", "#CAE6E6", "#03464C"], dark: ["#0D373B", "#1B464A", "#9BE7E8"] },
    { id: "yellow", label: "Yellow", tag: "caution", light: ["#FBF1C0", "#EFE4B3", "#564207"], dark: ["#392F0F", "#4A3F1A", "#F4DE8C"] },
    { id: "red", label: "Red", tag: "destructive", light: ["#FCE5E4", "#F3D6D5", "#751F23"], dark: ["#4E2020", "#5E2E2D", "#FFBEBD"] },
    { id: "gray", label: "Gray", tag: "Design tool", light: ["#EFEFEF", "#E1E1E1", "#424242"], dark: ["#2B2B2B", "#3A3A3A", "#D4D4D4"] },
    { id: "brown", label: "Brown", tag: "editorial", light: ["#F2E5DB", "#E6D8CC", "#513423"], dark: ["#3C291D", "#4B3729", "#E6C7AD"] }
  ];

  var state = {
    ink: "blue",
    appearance: "light",
    heroSeed: 128,
    passSeed: 128,
    ditherZoom: 4,
    integerSnap: true,
    copyMode: "var"
  };

  /* ========================================================================
     2. Deterministic PRNG & 5-Tone Checkerboard-Dithered Pixel-Sky Engine
     ======================================================================== */
  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function valueNoise2D(x, y, seed) {
    function hash(ix, iy) {
      var n = ix * 374761393 + iy * 668265263 + seed * 1442695041;
      n = (n ^ (n >> 13)) * 1274126177;
      return ((n ^ (n >> 16)) >>> 0) / 4294967295;
    }
    var x0 = Math.floor(x);
    var y0 = Math.floor(y);
    var fx = x - x0;
    var fy = y - y0;
    var ux = fx * fx * (3 - 2 * fx);
    var uy = fy * fy * (3 - 2 * fy);
    var v00 = hash(x0, y0);
    var v10 = hash(x0 + 1, y0);
    var v01 = hash(x0, y0 + 1);
    var v11 = hash(x0 + 1, y0 + 1);
    var a = v00 + (v10 - v00) * ux;
    var b = v01 + (v11 - v01) * ux;
    return a + (b - a) * uy;
  }

  function fbmSky(x, y, seed) {
    return (
      0.62 * valueNoise2D(x, y, seed) +
      0.26 * valueNoise2D(x * 2.07 + 5.1, y * 2.07 + 3.7, seed + 17) +
      0.12 * valueNoise2D(x * 4.13 + 11.3, y * 4.13 + 7.9, seed + 43)
    );
  }

  function getActiveSkyColors(inkOverride) {
    var inkKey = inkOverride || state.ink;
    var entry = VISITOR_INKS[inkKey] || VISITOR_INKS.blue;
    var sub = state.appearance === "dark" ? entry.dark : entry.light;
    var pale = state.appearance === "dark" ? "#0A0A0A" : "#FFFFFF";
    return { deep: sub.deep, mid: sub.mid, pale: pale, link: sub.link };
  }

  /**
   * Paints one quantized sky cell using 5 tones synthesized from 3 colors:
   * 0 = solid deep
   * 1 = 50% 2x2 checkerboard dither (deep + mid)
   * 2 = solid mid
   * 3 = 50% 2x2 checkerboard dither (mid + pale)
   * 4 = solid pale
   */
  function paintSkyToneCell(ctx, xPx, yPx, wPx, hPx, tone, colors, checkerStep) {
    var step = Math.max(1, checkerStep || 2);
    if (tone <= 0) {
      ctx.fillStyle = colors.deep;
      ctx.fillRect(xPx, yPx, wPx, hPx);
      return;
    }
    if (tone === 2) {
      ctx.fillStyle = colors.mid;
      ctx.fillRect(xPx, yPx, wPx, hPx);
      return;
    }
    if (tone >= 4) {
      ctx.fillStyle = colors.pale;
      ctx.fillRect(xPx, yPx, wPx, hPx);
      return;
    }

    var bg = tone === 1 ? colors.mid : colors.pale;
    var fg = tone === 1 ? colors.deep : colors.mid;
    ctx.fillStyle = bg;
    ctx.fillRect(xPx, yPx, wPx, hPx);

    ctx.fillStyle = fg;
    for (var py = yPx; py < yPx + hPx; py += step) {
      var rowParity = Math.floor(py / step) & 1;
      for (var px = xPx + rowParity * step; px < xPx + wPx; px += step * 2) {
        var cw = Math.min(step, xPx + wPx - px);
        var ch = Math.min(step, yPx + hPx - py);
        ctx.fillRect(px, py, cw, ch);
      }
    }
  }

  /* Hero 22px Parting Pixel-Sky Renderer */
  function renderHeroPixelSky() {
    var canvas = document.getElementById("hero-pixel-sky");
    if (!canvas) return;
    var rect = canvas.parentElement.getBoundingClientRect();
    var cssW = Math.max(320, Math.round(rect.width));
    var cssH = Math.max(460, Math.round(rect.height));
    var dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);

    var ctx = canvas.getContext("2d");
    ctx.imageSmoothingEnabled = false;

    var colors = getActiveSkyColors();
    var cell = 22;
    var cols = Math.ceil(cssW / cell);
    var rows = Math.ceil(cssH / cell);
    var checkerPx = Math.max(2, Math.round(2 * dpr));

    for (var r = 0; r < rows; r++) {
      var y0 = Math.round(r * cell * dpr);
      var y1 = Math.round((r + 1) * cell * dpr);
      var h = y1 - y0;
      var ny = (r + 0.5) / rows;

      for (var c = 0; c < cols; c++) {
        var x0 = Math.round(c * cell * dpr);
        var x1 = Math.round((c + 1) * cell * dpr);
        var w = x1 - x0;
        var nx = (c + 0.5) / cols;

        // Elliptical central cloud clearing around the DaVinci display headline & lead deck
        // Matches 11-home-hero-pixel-sky-and-davinci-display.png: pure paper clearing in center,
        // ringed organically by 5-tone 22px checkerboard-dithered sky around all 4 edges.
        var rx = cssW < 600 ? 0.44 : 0.37;
        var ry = cssW < 600 ? 0.33 : 0.31;
        var dx = (nx - 0.5) / rx;
        var dy = (ny - 0.50) / ry;
        var centerDist = Math.sqrt(dx * dx + dy * dy);
        var n = fbmSky(c * 0.14, r * 0.16, state.heroSeed);

        var tone;
        var edgeWarp = centerDist + (n - 0.5) * 0.52;
        if (edgeWarp < 0.88) {
          tone = 4; // Crisp pale cloud clearing behind editorial typography
        } else if (edgeWarp < 1.03) {
          tone = 3; // 50% 2x2 dither (mid + pale)
        } else if (edgeWarp < 1.18) {
          tone = 2; // Solid mid sky
        } else if (edgeWarp < 1.34) {
          tone = 1; // 50% 2x2 dither (deep + mid)
        } else {
          tone = 0; // Solid deep sky around outer perimeter
        }

        paintSkyToneCell(ctx, x0, y0, w, h, tone, colors, checkerPx);
      }
    }

    // Also render inline badge sky chip inside H1
    var inlineCanvas = document.getElementById("hero-inline-sky");
    if (inlineCanvas) {
      renderGridSkyCanvas(inlineCanvas, 7, state.heroSeed + 7, colors, 2);
    }
  }

  /* Generic N×N Grid Pixel-Sky Renderer (used for 7x7 Dock, 16x16 Visitor Pass, Ink Cards) */
  function renderGridSkyCanvas(canvas, gridCount, seed, colorsOverride, checkerStep) {
    if (!canvas) return;
    var ctx = canvas.getContext("2d");
    ctx.imageSmoothingEnabled = false;
    var W = canvas.width;
    var H = canvas.height;
    var colors = colorsOverride || getActiveSkyColors();

    for (var r = 0; r < gridCount; r++) {
      var y0 = Math.round((r * H) / gridCount);
      var y1 = Math.round(((r + 1) * H) / gridCount);
      for (var c = 0; c < gridCount; c++) {
        var x0 = Math.round((c * W) / gridCount);
        var x1 = Math.round(((c + 1) * W) / gridCount);
        var n = fbmSky(c * 0.28 + 1.2, r * 0.28 + 0.7, seed);
        var vertBias = (r / gridCount) * 0.18;
        var v = n + vertBias;
        var tone = v < 0.34 ? 0 : v < 0.48 ? 1 : v < 0.62 ? 2 : v < 0.76 ? 3 : 4;
        paintSkyToneCell(ctx, x0, y0, x1 - x0, y1 - y0, tone, colors, checkerStep || 2);
      }
    }
  }

  /* ========================================================================
     3. Toast Notification & Clipboard Helper
     ======================================================================== */
  var toastTimer = null;
  function showToast(msg) {
    var toast = document.getElementById("cheval-toast");
    var text = document.getElementById("cheval-toast-text");
    if (!toast || !text) return;
    text.textContent = msg;
    toast.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 2400);
  }

  function copyToClipboard(str, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(str).then(
        function () { showToast(label || "Copied to clipboard"); },
        function () { fallbackCopy(str, label); }
      );
    } else {
      fallbackCopy(str, label);
    }
  }

  function fallbackCopy(str, label) {
    var ta = document.createElement("textarea");
    ta.value = str;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) { /* noop */ }
    document.body.removeChild(ta);
    showToast(label || "Copied to clipboard");
  }

  /* ========================================================================
     4. Pillar 03: 5-Tone Swatches & 22px Checkerboard Loupe Visualizer
     ======================================================================== */
  function renderDitheringVisualizer() {
    var colors = getActiveSkyColors();

    // Update 5 individual tone swatches
    var swatches = document.querySelectorAll(".dither-tone-swatch");
    swatches.forEach(function (cv) {
      var idx = parseInt(cv.getAttribute("data-tone-index"), 10) || 0;
      var ctx = cv.getContext("2d");
      ctx.imageSmoothingEnabled = false;
      paintSkyToneCell(ctx, 0, 0, cv.width, cv.height, idx, colors, 3);
    });

    var code0 = document.querySelector('[data-tone-code="0"]');
    var code2 = document.querySelector('[data-tone-code="2"]');
    var code4 = document.querySelector('[data-tone-code="4"]');
    if (code0) code0.textContent = colors.deep;
    if (code2) code2.textContent = colors.mid;
    if (code4) code4.textContent = colors.pale;

    // Render Zoomable Loupe Canvas
    var loupe = document.getElementById("dither-loupe-canvas");
    if (!loupe) return;
    var lctx = loupe.getContext("2d");
    lctx.clearRect(0, 0, loupe.width, loupe.height);
    lctx.imageSmoothingEnabled = !state.integerSnap;

    var zoom = state.ditherZoom;
    var cellSize = zoom === 1 ? 22 : zoom === 4 ? 44 : 80;
    var checkerPx = zoom === 1 ? 2 : zoom === 4 ? 6 : 14;
    var cols = Math.ceil(loupe.width / cellSize) + 1;
    var rows = Math.ceil(loupe.height / cellSize) + 1;

    for (var r = 0; r < rows; r++) {
      for (var c = 0; c < cols; c++) {
        var tone = (c + r) % 5;
        if (state.integerSnap) {
          var x0 = Math.round(c * cellSize);
          var y0 = Math.round(r * cellSize);
          var w = Math.round((c + 1) * cellSize) - x0;
          var h = Math.round((r + 1) * cellSize) - y0;
          paintSkyToneCell(lctx, x0, y0, w, h, tone, colors, checkerPx);
          if (zoom >= 4) {
            lctx.strokeStyle = "rgba(0,0,0,0.09)";
            lctx.lineWidth = 1;
            lctx.strokeRect(x0 + 0.5, y0 + 0.5, w - 1, h - 1);
          }
        } else {
          // Simulate sub-pixel fractional seam misalignment
          var fx = c * (cellSize + 0.35);
          var fy = r * (cellSize + 0.35);
          paintSkyToneCell(lctx, fx, fy, cellSize - 0.5, cellSize - 0.5, tone, colors, checkerPx);
        }
      }
    }

    var readout = document.getElementById("dither-math-readout");
    if (readout) {
      readout.textContent = state.integerSnap
        ? "w = round((x+22)*dpr) - round(x*dpr) · 0 sub-pixel seams (" + zoom + "×)"
        : "Unquantized float coords · visible fractional hairline seams!";
    }
  }

  /* ========================================================================
     5. Pillar 05/08: Felt-Tip Absorbent Paper Highlighter Engine
     ======================================================================== */
  var activeHighlightRanges = [];

  function drawFeltStrokeForRect(svg, rect, hostRect, color, seedOffset) {
    var x = rect.left - hostRect.left - 3;
    var y = rect.top - hostRect.top + rect.height * 0.14;
    var w = rect.width + 6;
    var h = rect.height * 0.75; // Andreas's signature scaleY(0.75) chisel height
    if (w <= 2 || h <= 2) return;

    var rand = mulberry32(Math.round(x * 13 + y * 31 + (seedOffset || 1)));
    var segs = Math.max(3, Math.round(w / 26));
    var step = w / segs;

    var d = "M " + x.toFixed(1) + " " + (y + 1.5).toFixed(1);
    for (var i = 1; i <= segs; i++) {
      var nx = x + i * step;
      var waveTop = y + (rand() - 0.5) * 2.4;
      var cx = nx - step * 0.5;
      var cy = y + (rand() - 0.5) * 2.2;
      d += " Q " + cx.toFixed(1) + " " + cy.toFixed(1) + " " + nx.toFixed(1) + " " + waveTop.toFixed(1);
    }
    d += " L " + (x + w + (rand() - 0.3) * 2).toFixed(1) + " " + (y + h - 1).toFixed(1);
    for (var j = segs - 1; j >= 0; j--) {
      var bx = x + j * step;
      var waveBot = y + h + (rand() - 0.5) * 2.4;
      var bcx = bx + step * 0.5;
      var bcy = y + h + (rand() - 0.5) * 2.2;
      d += " Q " + bcx.toFixed(1) + " " + bcy.toFixed(1) + " " + bx.toFixed(1) + " " + waveBot.toFixed(1);
    }
    d += " Z";

    var path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", d);
    path.setAttribute("fill", color);
    path.setAttribute("fill-opacity", state.appearance === "dark" ? "0.34" : "0.28");
    svg.appendChild(path);

    // Absorbent end-cap ink pooling blot
    var pool = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    pool.setAttribute("x", (x + w - 5).toFixed(1));
    pool.setAttribute("y", (y + 0.6).toFixed(1));
    pool.setAttribute("width", "4.5");
    pool.setAttribute("height", Math.max(4, h - 1.2).toFixed(1));
    pool.setAttribute("rx", "2");
    pool.setAttribute("fill", color);
    pool.setAttribute("fill-opacity", state.appearance === "dark" ? "0.28" : "0.20");
    svg.appendChild(pool);
  }

  function renderFeltHighlights() {
    var sheet = document.getElementById("felt-paper-sheet");
    var svg = document.getElementById("felt-highlights-svg");
    if (!sheet || !svg) return;
    while (svg.firstChild) svg.removeChild(svg.firstChild);

    var hostRect = sheet.getBoundingClientRect();
    var color = getActiveSkyColors().deep;

    activeHighlightRanges.forEach(function (range, idx) {
      var rects = range.getClientRects();
      for (var i = 0; i < rects.length; i++) {
        drawFeltStrokeForRect(svg, rects[i], hostRect, color, idx * 19 + i);
      }
    });
  }

  function highlightPhraseInProse(phrase) {
    var prose = document.getElementById("felt-prose");
    if (!prose || !prose.firstChild) return;
    var textNode = prose.firstChild;
    var full = textNode.nodeValue || "";
    var start = full.toLowerCase().indexOf(phrase.toLowerCase());
    if (start === -1) return;

    var range = document.createRange();
    range.setStart(textNode, start);
    range.setEnd(textNode, start + phrase.length);
    activeHighlightRanges.push(range);
    renderFeltHighlights();
  }

  /* ========================================================================
     6. Section 02: Render Swatches, 5 Visitor Ink Cards & 10 Pill Triads
     ======================================================================== */
  function formatCopyPayload(tokenName, hexValue) {
    return state.copyMode === "var" ? "var(" + tokenName + ")" : hexValue;
  }

  function renderColorSystemGrids() {
    var isDark = state.appearance === "dark";

    // 2A. Grayscale & Surfaces
    var grayGrid = document.getElementById("grayscale-swatch-grid");
    if (grayGrid) {
      grayGrid.innerHTML = "";
      GRAYSCALE_AND_SURFACES.forEach(function (item) {
        var activeHex = isDark ? item.dark : item.light;
        var altHex = isDark ? item.light : item.dark;
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "swatch-btn";
        btn.setAttribute("aria-label", "Copy " + item.token + " (" + activeHex + ")");
        btn.innerHTML =
          '<span class="swatch-btn__chip" style="background:' + activeHex + ';"></span>' +
          '<span class="swatch-btn__token">' + item.token.replace("--", "") + "</span>" +
          '<span class="swatch-btn__hex">' + activeHex + " · " + altHex + "</span>";
        btn.addEventListener("click", function () {
          var payload = formatCopyPayload(item.token, activeHex);
          copyToClipboard(payload, "Copied " + payload);
        });
        grayGrid.appendChild(btn);
      });
    }

    // 2B. 5 Visitor Ink Theme Cards
    var inksGrid = document.getElementById("visitor-inks-grid");
    if (inksGrid) {
      inksGrid.innerHTML = "";
      Object.keys(VISITOR_INKS).forEach(function (key) {
        var ink = VISITOR_INKS[key];
        var sub = isDark ? ink.dark : ink.light;
        var card = document.createElement("div");
        card.className = "visitor-ink-card" + (state.ink === key ? " is-current" : "");

        var skyCanvas = document.createElement("canvas");
        skyCanvas.className = "visitor-ink-sky pixelated";
        skyCanvas.width = 160;
        skyCanvas.height = 64;
        renderGridSkyCanvas(
          skyCanvas,
          8,
          ink.seed,
          { deep: sub.deep, mid: sub.mid, pale: isDark ? "#0A0A0A" : "#FFFFFF" },
          2
        );

        var head = document.createElement("div");
        head.className = "visitor-ink-title-row";
        head.innerHTML =
          '<span class="visitor-ink-name">' + ink.label + "</span>" +
          '<code style="font-size:10.5px;color:var(--palette-b60);">' + key + "</code>";

        var chips = document.createElement("div");
        chips.className = "visitor-ink-chips";
        [
          { label: sub.deep, token: "--palette-blue", fg: "#FFF" },
          { label: sub.mid, token: "--palette-blue-light", fg: "#000" },
          { label: sub.link, token: "--link-default", fg: isDark ? "#000" : "#FFF" }
        ].forEach(function (c) {
          var cb = document.createElement("button");
          cb.type = "button";
          cb.className = "mini-copy-chip";
          cb.style.background = c.label;
          cb.style.color = c.fg;
          cb.textContent = c.label;
          cb.title = "Click to copy " + c.label;
          cb.addEventListener("click", function () {
            var payload = state.copyMode === "var" ? "var(" + c.token + ")" : c.label;
            copyToClipboard(payload, "Copied " + payload + " (" + ink.label + ")");
          });
          chips.appendChild(cb);
        });

        var actBtn = document.createElement("button");
        actBtn.type = "button";
        actBtn.className = "activate-ink-btn";
        actBtn.textContent = state.ink === key ? "✓ Active Visitor Ink" : "Activate " + key + " ink";
        actBtn.addEventListener("click", function () {
          setVisitorInk(key);
        });

        card.appendChild(skyCanvas);
        card.appendChild(head);
        card.appendChild(chips);
        card.appendChild(actBtn);
        inksGrid.appendChild(card);
      });
    }

    // 2C. 10 Semantic Pastel --pill-* Triads
    var triadsGrid = document.getElementById("pill-triads-grid");
    if (triadsGrid) {
      triadsGrid.innerHTML = "";
      PILL_TRIADS.forEach(function (triad) {
        var vals = isDark ? triad.dark : triad.light;
        var card = document.createElement("div");
        card.className = "pill-triad-card";

        var pillBtn = document.createElement("button");
        pillBtn.type = "button";
        pillBtn.className = "pill-triad-specimen";
        pillBtn.style.background = "var(--pill-" + triad.id + ")";
        pillBtn.style.color = "var(--pill-" + triad.id + "-ink)";
        pillBtn.innerHTML =
          "<span>" + triad.tag + "</span>" +
          '<span style="font-family:var(--font-code);font-size:10.5px;opacity:0.8;">--pill-' + triad.id + "</span>";
        pillBtn.addEventListener("click", function () {
          var p = formatCopyPayload("--pill-" + triad.id, vals[0]);
          copyToClipboard(p, "Copied " + p);
        });

        var stopsRow = document.createElement("div");
        stopsRow.className = "pill-triad-swatches";
        var suffixes = ["", "-hover", "-ink"];
        var names = ["bg", "hover", "ink"];
        vals.forEach(function (hex, idx) {
          var tokenName = "--pill-" + triad.id + suffixes[idx];
          var sb = document.createElement("button");
          sb.type = "button";
          sb.className = "triad-stop-btn";
          sb.title = tokenName + ": " + hex;
          sb.innerHTML =
            '<div class="triad-stop-dot" style="background:' + hex + ';"></div>' +
            '<span class="triad-stop-lbl">' + names[idx] + " " + hex + "</span>";
          sb.addEventListener("click", function () {
            var p = formatCopyPayload(tokenName, hex);
            copyToClipboard(p, "Copied " + p);
          });
          stopsRow.appendChild(sb);
        });

        card.appendChild(pillBtn);
        card.appendChild(stopsRow);
        triadsGrid.appendChild(card);
      });
    }
  }

  /* ========================================================================
     7. Specimen Canvases (7x7 Dock, Visitor Pass, Route Icons, SDF Tile #1)
     ======================================================================== */
  function renderDockSkyCanvases() {
    var colors = getActiveSkyColors();
    var dockCanvases = document.querySelectorAll(".dock-sky-canvas");
    dockCanvases.forEach(function (cv) {
      renderGridSkyCanvas(cv, 7, 12, colors, 3);
    });
  }

  function renderVisitorPassCanvases() {
    var colors = getActiveSkyColors();

    // Ticket 16x16 sky
    var passSky = document.getElementById("pass-ticket-sky");
    if (passSky) {
      renderGridSkyCanvas(passSky, 16, state.passSeed, colors, 2);
    }

    // Backdrop sky behind ticket
    var backdrop = document.getElementById("pass-backdrop-sky");
    if (backdrop && backdrop.parentElement) {
      var br = backdrop.parentElement.getBoundingClientRect();
      backdrop.width = Math.max(320, Math.round(br.width));
      backdrop.height = Math.max(320, Math.round(br.height));
      renderGridSkyCanvas(backdrop, 20, state.passSeed + 33, colors, 2);
    }

    // 24x3 Pixel Barcode Canvas
    var barcode = document.getElementById("pass-barcode-canvas");
    if (barcode) {
      var bctx = barcode.getContext("2d");
      bctx.imageSmoothingEnabled = false;
      var rand = mulberry32(state.passSeed * 7 + 91);
      var cols = 24;
      var rows = 3;
      var cw = barcode.width / cols;
      var ch = barcode.height / rows;
      for (var r = 0; r < rows; r++) {
        for (var c = 0; c < cols; c++) {
          var v = rand();
          var tone = v < 0.25 ? 0 : v < 0.5 ? 2 : v < 0.72 ? 3 : 4;
          paintSkyToneCell(bctx, Math.round(c * cw), Math.round(r * ch), Math.ceil(cw), Math.ceil(ch), tone, colors, 1);
        }
      }
    }
  }

  function renderStampAlbumSlots() {
    var grid = document.getElementById("stamp-album-grid");
    if (!grid) return;
    grid.innerHTML = "";
    var earned = {
      12: { color: "#44CC88", label: "#12" },
      13: { color: "#00AAFF", label: "#13" },
      14: { color: "#FF9900", label: "#14" },
      15: { color: "#FF44AA", label: "#15" }
    };
    for (var i = 1; i <= 42; i++) {
      var slot = document.createElement("div");
      if (earned[i]) {
        slot.className = "stamp-slot is-earned";
        slot.style.background = earned[i].color;
        slot.textContent = earned[i].label;
        slot.title = "Earned Taste Note " + earned[i].label;
      } else {
        slot.className = "stamp-slot";
        slot.textContent = String(i);
      }
      grid.appendChild(slot);
    }
  }

  function renderMobileRouteIcons() {
    var colors = getActiveSkyColors();
    var icons = document.querySelectorAll(".squircle-route-canvas");
    icons.forEach(function (cv, idx) {
      renderGridSkyCanvas(cv, 8, 50 + idx * 19, colors, 2);
      var ctx = cv.getContext("2d");
      var kind = cv.getAttribute("data-route-icon");
      ctx.fillStyle = "#FFFFFF";
      if (kind === "work") {
        ctx.fillRect(14, 18, 36, 28);
        ctx.fillStyle = colors.deep;
        ctx.fillRect(18, 26, 28, 16);
      } else if (kind === "about") {
        ctx.fillRect(18, 28, 28, 14);
        ctx.fillRect(24, 20, 16, 10);
      } else if (kind === "writing") {
        ctx.fillRect(16, 18, 32, 5);
        ctx.fillRect(16, 29, 26, 5);
        ctx.fillRect(16, 40, 20, 5);
      } else if (kind === "play") {
        ctx.beginPath();
        ctx.moveTo(23, 18);
        ctx.lineTo(46, 32);
        ctx.lineTo(23, 46);
        ctx.closePath();
        ctx.fill();
      }
    });
  }

  /* Specimen 04: /play Piece #1 "Loading" Animated Color-Block Grid */
  function renderLoadingTileArtwork() {
    var cv = document.getElementById("sdf-tile-loading-canvas");
    if (!cv) return;
    var ctx = cv.getContext("2d");
    var W = cv.width;
    var H = cv.height;
    ctx.fillStyle = "#161617";
    ctx.fillRect(0, 0, W, H);

    // Subtle 8x8 matrix grid lines
    var pad = 46;
    var size = W - pad * 2;
    var step = size / 8;
    ctx.strokeStyle = "rgba(255,255,255,0.06)";
    ctx.lineWidth = 1;
    for (var i = 0; i <= 8; i++) {
      var p = Math.round(pad + i * step) + 0.5;
      ctx.beginPath();
      ctx.moveTo(p, pad);
      ctx.lineTo(p, pad + size);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(pad, p);
      ctx.lineTo(pad + size, p);
      ctx.stroke();
    }

    // Signature striped multi-hue blocks from Piece #1 ("Loading")
    var blocks = [
      { gx: 2, gy: 1, colors: ["#FF5533", "#FFAA00", "#00AAFF"] },
      { gx: 6, gy: 1, colors: ["#77CCFF", "#00AAFF", "#FF9900"] },
      { gx: 1, gy: 3, colors: ["#FF44AA", "#FF88CC"] },
      { gx: 4, gy: 3, colors: ["#EFE9FE", "#8800FF", "#00AAFF"] },
      { gx: 3, gy: 4, colors: ["#FF44AA", "#FFFFFF", "#77CCFF"] },
      { gx: 5, gy: 4, colors: ["#00AAFF", "#44CC88"] },
      { gx: 2, gy: 5, colors: ["#8800FF", "#BB33FF"] },
      { gx: 6, gy: 5, colors: ["#FF9900", "#FF4433", "#FFCC00"] }
    ];

    blocks.forEach(function (b) {
      var bx = pad + b.gx * step + 2;
      var by = pad + b.gy * step + 2;
      var bw = step - 4;
      var bh = step - 4;
      var sw = bw / b.colors.length;
      b.colors.forEach(function (col, idx) {
        ctx.fillStyle = col;
        ctx.fillRect(bx + idx * sw, by, Math.ceil(sw), bh);
      });
    });
  }

  /* ========================================================================
     8. Global Visitor Ink & Appearance Setters (Syncing All Canvases & UI)
     ======================================================================== */
  function setVisitorInk(ink) {
    if (!VISITOR_INKS[ink]) return;
    state.ink = ink;
    document.documentElement.setAttribute("data-ink", ink);
    try {
      localStorage.setItem("pass:pass", JSON.stringify({ ink: ink, number: 128 }));
    } catch (e) { /* ignore storage restrictions */ }

    document.querySelectorAll("[data-set-ink]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-set-ink") === ink));
    });

    renderHeroPixelSky();
    renderDitheringVisualizer();
    renderFeltHighlights();
    renderColorSystemGrids();
    renderDockSkyCanvases();
    renderVisitorPassCanvases();
    renderMobileRouteIcons();
  }

  function setAppearance(mode) {
    state.appearance = mode === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-appearance", state.appearance);

    document.querySelectorAll("[data-set-appearance]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-set-appearance") === state.appearance));
    });

    renderHeroPixelSky();
    renderDitheringVisualizer();
    renderFeltHighlights();
    renderColorSystemGrids();
    renderDockSkyCanvases();
    renderVisitorPassCanvases();
    renderMobileRouteIcons();
  }

  /* ========================================================================
     9. Wire Up All Interactive Controls, Toggles, Playground & Drawers
     ======================================================================== */
  function updateGlidingChipClip(activeIdx) {
    var wrap = document.getElementById("gliding-chips-demo");
    var overlay = document.getElementById("gliding-chips-overlay");
    if (!wrap || !overlay) return;
    var btns = wrap.querySelectorAll(".gliding-chip-btn");
    var target = btns[activeIdx];
    if (!target) return;

    btns.forEach(function (b, idx) {
      b.setAttribute("aria-selected", String(idx === activeIdx));
    });

    var overlayW = overlay.offsetWidth;
    var overlayH = overlay.offsetHeight;
    var left = target.offsetLeft - 6;
    var top = target.offsetTop - 6;
    var right = Math.max(0, overlayW - (left + target.offsetWidth));
    var bottom = Math.max(0, overlayH - (top + target.offsetHeight));

    var clip = "inset(" + top + "px " + right + "px " + bottom + "px " + left + "px round 16px)";
    overlay.style.clipPath = clip;

    var tel = document.getElementById("p6-telemetry");
    if (tel) {
      tel.textContent = "clip-path: " + clip + " · 220ms";
    }
  }

  function updateInchwormThumb(activeTab, prevIdx, nextIdx) {
    var container = document.getElementById("inchworm-tabs");
    var thumb = document.getElementById("inchworm-thumb");
    if (!container || !thumb || !activeTab) return;

    container.setAttribute("data-dir", nextIdx >= prevIdx ? "right" : "left");
    var cW = container.clientWidth;
    var left = activeTab.offsetLeft;
    var right = Math.max(3, cW - (left + activeTab.offsetWidth));
    container.style.setProperty("--thumb-left", left + "px");
    container.style.setProperty("--thumb-right", right + "px");
  }

  function buildExportChevalCss() {
    return [
      "/* @andreaskruszakin/cheval — Ground-Truth Token Sheet (andreas.vision) */",
      ":root, [data-appearance=\"light\"] {",
      "  --font-site: \"Geist Variable\", -apple-system, system-ui, sans-serif;",
      "  --font-site-highlight: \"TRJN DaVinci\", \"Instrument Serif\", Georgia, serif;",
      "  --palette-b0: #FFFFFF; --palette-b10: #F8F8F8; --palette-b20: #CACACA;",
      "  --palette-b40: #9B9B9B; --palette-b60: #646464; --palette-b80: #333333; --palette-b100: #000000;",
      "  --palette-blue: #00AAFF; --palette-blue-light: #77CCFF; --link-default: #0069B7;",
      "  --shadow-edge: 0 0 0 0.5px color-mix(in srgb, var(--palette-b100) 10%, transparent);",
      "  --shadow-card: 0 0 0 0.5px color-mix(in srgb, #000 8%, transparent), 0 1px 1px -1px rgba(0,0,0,0.10), 0 1px 2px 0 rgba(0,0,0,0.05);",
      "  --hover-in: 90ms; --hover-out: 140ms; --pixel-grid: 22px; --play-tile-radius: 28px;",
      "}",
      "[data-appearance=\"dark\"] {",
      "  --palette-b0: #000000; --palette-b10: #101010; --palette-b60: #A3A3A3; --palette-b100: #FAFAFA;",
      "  --surface-card: #191919; --palette-blue: #66BBFF; --palette-blue-light: #99DDFF;",
      "}",
      "[data-ink=\"orange\"] { --palette-blue: #FF9900; --palette-blue-light: #FFBB66; --link-default: #8A5300; }",
      "[data-ink=\"pink\"]   { --palette-blue: #FF44AA; --palette-blue-light: #FF88CC; --link-default: #A82D70; }",
      "[data-ink=\"green\"]  { --palette-blue: #44CC88; --palette-blue-light: #88CCAA; --link-default: #246C48; }",
      "[data-ink=\"purple\"] { --palette-blue: #8800FF; --palette-blue-light: #BB33FF; --link-default: #8100F2; }"
    ].join("\n");
  }

  function buildExportW3cJson() {
    return JSON.stringify(
      {
        $schema: "https://design-tokens.github.io/community-group/format/",
        system: "andreas-vision-precision",
        package: "@andreaskruszakin/cheval",
        primitives: "@base-ui/react",
        palette: {
          b0: { $type: "color", $value: "#FFFFFF", dark: "#000000" },
          b10: { $type: "color", $value: "#F8F8F8", dark: "#101010" },
          b60: { $type: "color", $value: "#646464", dark: "#A3A3A3" },
          b100: { $type: "color", $value: "#000000", dark: "#FAFAFA" }
        },
        visitorInks: VISITOR_INKS,
        physics: {
          pixelSkyCell: "22px",
          playTileSize: "320px",
          playTileRadius: "28px",
          hoverIn: "90ms",
          hoverOut: "140ms",
          quadSplitSpring: "cubic-bezier(0.34, 1.36, 0.64, 1)"
        }
      },
      null,
      2
    );
  }

  function initInteractions() {
    // Window blur energy-saving rule from Cheval
    window.addEventListener("blur", function () {
      document.documentElement.setAttribute("data-window-inactive", "");
    });
    window.addEventListener("focus", function () {
      document.documentElement.removeAttribute("data-window-inactive");
    });

    // Visitor Ink Dots (Header + Pass Customizer)
    document.querySelectorAll("[data-set-ink]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var ink = btn.getAttribute("data-set-ink");
        setVisitorInk(ink);
        showToast("Visitor Ink → " + ink + " (" + VISITOR_INKS[ink].light.deep + ")");
      });
    });

    // Appearance Light / Dark Switch
    document.querySelectorAll("[data-set-appearance]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var mode = btn.getAttribute("data-set-appearance");
        setAppearance(mode);
        showToast("Cheval Appearance → [data-appearance=\"" + mode + "\"]");
      });
    });

    // Hero Reseed & Export Copy Buttons
    var reseedBtn = document.getElementById("btn-reseed-hero-sky");
    if (reseedBtn) {
      reseedBtn.addEventListener("click", function () {
        state.heroSeed = ((state.heroSeed * 17 + 43) % 899) + 100;
        reseedBtn.classList.add("is-spinning");
        setTimeout(function () { reseedBtn.classList.remove("is-spinning"); }, 380);
        var lbl = document.getElementById("hero-seed-label");
        if (lbl) lbl.textContent = "22px Sky · Seed #" + state.heroSeed;
        renderHeroPixelSky();
      });
    }

    var copyCssBtn = document.getElementById("btn-copy-cheval-css");
    if (copyCssBtn) {
      copyCssBtn.addEventListener("click", function () {
        copyToClipboard(buildExportChevalCss(), "Copied Cheval :root & 5-Ink CSS");
      });
    }

    var copyJsonBtn = document.getElementById("btn-copy-w3c-json");
    if (copyJsonBtn) {
      copyJsonBtn.addEventListener("click", function () {
        copyToClipboard(buildExportW3cJson(), "Copied W3C Cheval Design Tokens JSON");
      });
    }

    // Section 01: Crispness A/B Toggles (Toggles 1, 2, 4, 6)
    document.querySelectorAll("[data-ab-target]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var targetId = btn.getAttribute("data-ab-target");
        var stage = document.getElementById(targetId);
        if (!stage) return;
        var isOn = btn.getAttribute("aria-pressed") === "true";
        var nextOn = !isOn;
        btn.setAttribute("aria-pressed", String(nextOn));
        stage.setAttribute("data-ab-off", String(!nextOn));

        var lbl = btn.querySelector(".ab-toggle-label");
        if (targetId === "stage-p1") {
          if (lbl) lbl.textContent = nextOn ? "0.5px Hairline: ON" : "1px Solid Border";
          var r1 = document.getElementById("p1-loupe-readout");
          if (r1) r1.textContent = nextOn ? "1 px @ 10% alpha" : "2 px solid heavy";
        } else if (targetId === "stage-p2") {
          if (lbl) lbl.textContent = nextOn ? "DaVinci Italic: ON" : "Uniform Grotesk";
          var r2 = document.getElementById("p2-font-readout");
          if (r2) r2.textContent = nextOn ? "italic 400 · tracking -0.04em · LH 1.05" : "sans 600 · tracking -0.02em · LH 1.18";
        } else if (targetId === "stage-p4") {
          if (lbl) lbl.textContent = nextOn ? "13-Stop Scrim: ON" : "2-Stop Mach Band";
          var r4 = document.getElementById("p4-badge-mode");
          if (r4) r4.textContent = nextOn ? "13 stops" : "2 stops (band)";
        } else if (targetId === "stage-p6") {
          if (lbl) lbl.textContent = nextOn ? "90/140ms Fast: ON" : "350ms Linear";
        }
      });
    });

    // Pillar 03: Dither Zoom & Integer dpr Snap Toggle
    document.querySelectorAll("[data-dither-zoom]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.ditherZoom = parseInt(btn.getAttribute("data-dither-zoom"), 10) || 4;
        document.querySelectorAll("[data-dither-zoom]").forEach(function (b) {
          b.setAttribute("aria-pressed", String(b === btn));
        });
        renderDitheringVisualizer();
      });
    });

    var subpixelBtn = document.getElementById("btn-toggle-subpixel");
    if (subpixelBtn) {
      subpixelBtn.addEventListener("click", function () {
        state.integerSnap = !state.integerSnap;
        subpixelBtn.setAttribute("aria-pressed", String(state.integerSnap));
        var sl = document.getElementById("subpixel-label");
        if (sl) sl.textContent = state.integerSnap ? "Integer dpr Snap: ON" : "Sub-Pixel Seams: OFF";
        renderDitheringVisualizer();
      });
    }

    // Pillar 05/08: Felt-Tip Absorbent Paper Highlighter
    document.querySelectorAll("[data-highlight-phrase]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        highlightPhraseInProse(btn.getAttribute("data-highlight-phrase"));
      });
    });

    var clearHlBtn = document.querySelector("[data-highlight-clear]");
    if (clearHlBtn) {
      clearHlBtn.addEventListener("click", function () {
        activeHighlightRanges = [];
        renderFeltHighlights();
      });
    }

    var feltProse = document.getElementById("felt-prose");
    if (feltProse) {
      var handleSelectEnd = function () {
        var sel = window.getSelection();
        if (!sel || sel.isCollapsed || sel.rangeCount === 0) return;
        var range = sel.getRangeAt(0);
        if (!feltProse.contains(range.commonAncestorContainer)) return;
        activeHighlightRanges.push(range.cloneRange());
        renderFeltHighlights();
      };
      feltProse.addEventListener("mouseup", handleSelectEnd);
      feltProse.addEventListener("touchend", handleSelectEnd);
    }

    // Seed initial felt-tip highlight so the absorbent stroke is visible immediately
    highlightPhraseInProse("0.5px spread hairlines");

    // Pillar 06: Gliding clip-path Role Chips
    document.querySelectorAll("[data-chip-idx]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var idx = parseInt(btn.getAttribute("data-chip-idx"), 10) || 0;
        updateGlidingChipClip(idx);
      });
    });

    // Pillar 05/06 Deep-Dive: Inverse-Radius FLIP Slider
    var flipSlider = document.getElementById("flip-scale-slider");
    var updateFlipBoxes = function () {
      if (!flipSlider) return;
      var R = parseInt(flipSlider.value, 10) / 100;
      var out = document.getElementById("flip-scale-val");
      if (out) out.textContent = R.toFixed(2) + "×";
      var analytic = document.getElementById("flip-analytic-box");
      var naive = document.getElementById("flip-naive-box");
      if (analytic) {
        analytic.style.width = Math.round(92 * R) + "px";
        analytic.style.borderRadius = "24px";
        analytic.style.clipPath = "inset(0px round 24px)";
      }
      if (naive) {
        naive.style.transform = "scaleX(" + R.toFixed(2) + ")";
      }
    };
    if (flipSlider) {
      flipSlider.addEventListener("input", updateFlipBoxes);
      updateFlipBoxes();
    }

    // Section 02: Copy Mode Format Switch (CSS var() vs #HEX)
    document.querySelectorAll("[data-copy-mode]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.copyMode = btn.getAttribute("data-copy-mode") || "var";
        document.querySelectorAll("[data-copy-mode]").forEach(function (b) {
          b.setAttribute("aria-pressed", String(b === btn));
        });
        showToast("Swatch copy mode → " + (state.copyMode === "var" ? "CSS var(--*)" : "#HEX"));
      });
    });

    // Section 03: Typography Scale Playground
    var TYPE_PRESETS = {
      hero: { family: "var(--font-site-highlight)", style: "italic", weight: "400", size: 108, lh: 112, track: -4, text: "Designer who ships with vision", stack: "var(--font-site-highlight) · TRJN DaVinci / Serif Italic" },
      subpage: { family: "var(--font-site-highlight)", style: "italic", weight: "400", size: 88, lh: 100, track: -4, text: "Sensibility, taste & craft", stack: "var(--font-site-highlight) · Subpage 104.8px clamp" },
      essay: { family: "var(--font-site-highlight)", style: "italic", weight: "400", size: 60, lh: 108, track: -4, text: "The decisions behind the screens", stack: "var(--font-site-highlight) · Study & Note H1 (60.32px)" },
      section: { family: "var(--font-site)", style: "normal", weight: "500", size: 32, lh: 120, track: -1, text: "Selected work & live product replicas", stack: "var(--font-site) · Geist Variable 500" },
      lightbox: { family: "var(--font-site)", style: "normal", weight: "600", size: 20, lh: 120, track: -1, text: "Animations · 23 pieces — A voxel clock in heerich.js", stack: "var(--font-site) · Geist Variable 600 (/play modal)" },
      prose: { family: "var(--font-site)", style: "normal", weight: "400", size: 16, lh: 150, track: 0, text: "Upgraded from 14px to 16px/24px in v31 for effortless long-form reading across essays and case studies.", stack: "var(--font-site) · Geist Variable 400 (16px/24px)" },
      studio: { family: "var(--font-studio)", style: "normal", weight: "500", size: 13, lh: 138, track: 0, text: "Layers · Studio v31 · 4 Decisions · Thread list that reads in context", stack: "var(--font-studio) · Inter Variable 500 ([data-density='studio'])" },
      code: { family: "var(--font-code)", style: "normal", weight: "400", size: 13, lh: 154, track: 0, text: "colour = mix(colour, ink, 0.08 * smoothstep(-1.0 - edge, -1.0 + edge, d));", stack: "var(--font-code) · Google Sans Code / Geist Mono" }
    };

    var typeStage = document.getElementById("type-live-stage");
    var sizeSlider = document.getElementById("type-size-slider");
    var trackSlider = document.getElementById("type-track-slider");
    var lhSlider = document.getElementById("type-lh-slider");

    function applyTypeSliders() {
      if (!typeStage || !sizeSlider || !trackSlider || !lhSlider) return;
      var sz = parseInt(sizeSlider.value, 10);
      var tr = parseFloat(trackSlider.value) / 100;
      var lh = parseInt(lhSlider.value, 10) / 100;

      typeStage.style.fontSize = sz > 44 ? "clamp(34px, 6.5vw, " + sz + "px)" : sz + "px";
      typeStage.style.letterSpacing = tr.toFixed(3) + "em";
      typeStage.style.lineHeight = lh.toFixed(2);

      var sOut = document.getElementById("type-size-out");
      var tOut = document.getElementById("type-track-out");
      var lOut = document.getElementById("type-lh-out");
      if (sOut) sOut.textContent = sz + "px";
      if (tOut) tOut.textContent = tr.toFixed(2) + "em";
      if (lOut) lOut.textContent = lh.toFixed(2);
    }

    document.querySelectorAll("[data-type-preset]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-type-preset");
        var p = TYPE_PRESETS[key];
        if (!p || !typeStage) return;
        document.querySelectorAll("[data-type-preset]").forEach(function (b) {
          b.setAttribute("aria-pressed", String(b === btn));
        });
        typeStage.style.fontFamily = p.family;
        typeStage.style.fontStyle = p.style;
        typeStage.style.fontWeight = p.weight;
        typeStage.textContent = p.text;
        if (sizeSlider) sizeSlider.value = String(p.size);
        if (trackSlider) trackSlider.value = String(p.track);
        if (lhSlider) lhSlider.value = String(p.lh);
        applyTypeSliders();

        var sr = document.getElementById("type-stack-readout");
        if (sr) sr.textContent = "Stack: " + p.stack + " · " + p.style + " " + p.weight;
      });
    });

    if (sizeSlider) sizeSlider.addEventListener("input", applyTypeSliders);
    if (trackSlider) trackSlider.addEventListener("input", applyTypeSliders);
    if (lhSlider) lhSlider.addEventListener("input", applyTypeSliders);

    // Section 04 — Specimen 01: Galloping Cheval Horse Rig & Nav Links
    var horseRig = document.getElementById("cheval-horse-rig");
    var triggerGallop = function () {
      if (!horseRig) return;
      horseRig.classList.remove("is-galloping");
      void horseRig.offsetWidth;
      horseRig.classList.add("is-galloping");
    };

    var gallopBtn = document.getElementById("btn-trigger-gallop");
    var horseBtn = document.getElementById("cheval-horse-btn");
    if (gallopBtn) gallopBtn.addEventListener("click", triggerGallop);
    if (horseBtn) horseBtn.addEventListener("click", triggerGallop);

    var xrayBtn = document.getElementById("btn-toggle-horse-xray");
    if (xrayBtn && horseRig) {
      xrayBtn.addEventListener("click", function () {
        var on = horseRig.classList.toggle("show-xray");
        xrayBtn.setAttribute("aria-pressed", String(on));
      });
    }

    document.querySelectorAll("[data-nav-demo]").forEach(function (linkBtn) {
      linkBtn.addEventListener("click", function () {
        document.querySelectorAll("[data-nav-demo]").forEach(function (b) {
          if (b === linkBtn) b.setAttribute("aria-current", "page");
          else b.removeAttribute("aria-current");
        });
      });
    });

    // Specimen 02: /play Mix | 7x7 Split-Quarter Sky | Sort Dock
    var dockNav = document.getElementById("play-dock-specimen");
    var miniWall = document.getElementById("play-mini-wall");
    var setDockMode = function (mode) {
      if (!dockNav) return;
      dockNav.setAttribute("data-mode", mode);
      if (miniWall) miniWall.setAttribute("data-mode", mode);
      dockNav.querySelectorAll("[data-set-dock-mode]").forEach(function (wb) {
        wb.setAttribute("aria-pressed", String(wb.getAttribute("data-set-dock-mode") === mode));
      });
      var dr = document.getElementById("dock-mode-readout");
      if (dr) {
        dr.textContent = mode === "grid" ? 'data-mode="grid" (Sort · 4× scale(0.8))' : 'data-mode="cloud" (Mix)';
      }
    };

    document.querySelectorAll("[data-set-dock-mode]").forEach(function (wb) {
      wb.addEventListener("click", function () {
        setDockMode(wb.getAttribute("data-set-dock-mode"));
      });
    });
    var centerTile = document.getElementById("play-dock-center-tile");
    if (centerTile && dockNav) {
      centerTile.addEventListener("click", function () {
        var cur = dockNav.getAttribute("data-mode");
        setDockMode(cur === "cloud" ? "grid" : "cloud");
      });
    }

    // Specimen 03: Perforated Visitor Pass No. 128 Customizer & 3D Flip
    var flipper = document.getElementById("pass-3d-flipper");
    var togglePassFlip = function () {
      if (!flipper) return;
      var flipped = flipper.classList.toggle("is-flipped");
      var hdrFlip = document.getElementById("btn-flip-pass-header");
      if (hdrFlip) hdrFlip.setAttribute("aria-pressed", String(flipped));
    };

    var flipBtnA = document.getElementById("btn-pass-flip");
    var flipBtnB = document.getElementById("btn-flip-pass-header");
    if (flipBtnA) flipBtnA.addEventListener("click", togglePassFlip);
    if (flipBtnB) flipBtnB.addEventListener("click", togglePassFlip);

    var passNameIn = document.getElementById("pass-name-input");
    var passNameOut = document.getElementById("pass-name-display");
    if (passNameIn && passNameOut) {
      passNameIn.addEventListener("input", function () {
        var val = passNameIn.value.trim() || "Andreas Visitor";
        passNameOut.textContent = val;
        passNameOut.style.fontSize = val.length > 22 ? "18px" : "22px";
      });
    }

    document.querySelectorAll("[data-pass-role]").forEach(function (rb) {
      rb.addEventListener("click", function () {
        var role = rb.getAttribute("data-pass-role");
        document.querySelectorAll("[data-pass-role]").forEach(function (b) {
          b.setAttribute("aria-pressed", String(b === rb));
        });
        var roleOut = document.getElementById("pass-role-display");
        if (roleOut) roleOut.textContent = role;
      });
    });

    var newSkyBtn = document.getElementById("btn-pass-new-sky");
    if (newSkyBtn) {
      newSkyBtn.addEventListener("click", function () {
        state.passSeed = ((state.passSeed * 29 + 71) % 899) + 100;
        renderVisitorPassCanvases();
        showToast("Visitor Pass No. 128 sky reseeded → #" + state.passSeed);
      });
    }

    // Specimen 04: /play 4% Spatial Window Parallax & Pin Scrim Toggle
    var sdfStage = document.getElementById("sdf-parallax-stage");
    if (sdfStage) {
      sdfStage.addEventListener("pointermove", function (e) {
        var planes = sdfStage.querySelectorAll("[data-parallax-plane]");
        planes.forEach(function (plane) {
          var tileRect = plane.parentElement.getBoundingClientRect();
          var cx = tileRect.left + tileRect.width / 2;
          var cy = tileRect.top + tileRect.height / 2;
          var nx = Math.max(-1, Math.min(1, (e.clientX - cx) / (tileRect.width * 0.85)));
          var ny = Math.max(-1, Math.min(1, (e.clientY - cy) / (tileRect.height * 0.85)));
          var maxShift = tileRect.width * 0.04; // exact 4% (±12.8px at 320px)
          plane.style.transform = "translate3d(" + (-nx * maxShift).toFixed(1) + "px, " + (-ny * maxShift).toFixed(1) + "px, 0)";
        });
      });
      sdfStage.addEventListener("pointerleave", function () {
        sdfStage.querySelectorAll("[data-parallax-plane]").forEach(function (plane) {
          plane.style.transform = "translate3d(0, 0, 0)";
        });
      });
    }

    var pinScrimsBtn = document.getElementById("btn-pin-scrims");
    if (pinScrimsBtn) {
      pinScrimsBtn.addEventListener("click", function () {
        var next = pinScrimsBtn.getAttribute("aria-pressed") !== "true";
        pinScrimsBtn.setAttribute("aria-pressed", String(next));
        document.querySelectorAll(".play-sdf-tile").forEach(function (t) {
          t.classList.toggle("is-pinned", next);
        });
      });
    }

    // Specimen 05: Inchworm Segmented Tabs & Base UI Switches
    var inchwormTabs = document.querySelectorAll(".inchworm-tab");
    var activeTabIdx = 0;
    inchwormTabs.forEach(function (tab, idx) {
      tab.addEventListener("click", function () {
        inchwormTabs.forEach(function (t, j) {
          t.setAttribute("aria-selected", String(j === idx));
        });
        updateInchwormThumb(tab, activeTabIdx, idx);
        activeTabIdx = idx;
      });
    });

    document.querySelectorAll(".baseui-switch").forEach(function (sw) {
      sw.addEventListener("click", function () {
        var isChecked = sw.hasAttribute("data-checked");
        if (isChecked) {
          sw.removeAttribute("data-checked");
          sw.setAttribute("data-unchecked", "");
          sw.setAttribute("aria-checked", "false");
        } else {
          sw.removeAttribute("data-unchecked");
          sw.setAttribute("data-checked", "");
          sw.setAttribute("aria-checked", "true");
        }
      });
    });

    // Expandable HTML / CSS Drawers & Snippet Copy Buttons
    document.querySelectorAll("[data-drawer-target]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-drawer-target");
        var drawer = document.getElementById(id);
        if (!drawer) return;
        var open = drawer.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", String(open));
      });
    });

    document.querySelectorAll("[data-copy-target]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var codeEl = document.getElementById(btn.getAttribute("data-copy-target"));
        if (!codeEl) return;
        copyToClipboard(codeEl.textContent, "Copied specimen HTML/CSS snippet");
      });
    });
  }

  /* ========================================================================
     10. Boot & Resize Observer
     ======================================================================== */
  function boot() {
    // Restore saved Visitor Ink if present
    try {
      var saved = JSON.parse(localStorage.getItem("pass:pass") || "null");
      if (saved && saved.ink && VISITOR_INKS[saved.ink]) {
        state.ink = saved.ink;
        document.documentElement.setAttribute("data-ink", state.ink);
      }
    } catch (e) { /* noop */ }

    renderStampAlbumSlots();
    renderLoadingTileArtwork();
    initInteractions();
    setVisitorInk(state.ink);

    // Measure initial gliding chip & inchworm tab geometry once layout settles
    requestAnimationFrame(function () {
      updateGlidingChipClip(0);
      var firstTab = document.querySelector(".inchworm-tab");
      if (firstTab) updateInchwormThumb(firstTab, 0, 0);
    });

    var resizeTimer = null;
    window.addEventListener("resize", function () {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        renderHeroPixelSky();
        renderFeltHighlights();
        renderVisitorPassCanvases();
        var selChip = document.querySelector('.gliding-chip-btn[aria-selected="true"]');
        if (selChip) updateGlidingChipClip(parseInt(selChip.getAttribute("data-chip-idx"), 10) || 0);
        var selTab = document.querySelector('.inchworm-tab[aria-selected="true"]');
        if (selTab) updateInchwormThumb(selTab, 0, 0);
      }, 120);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();

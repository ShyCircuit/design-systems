/* ==========================================================================
   ANDREAS VISION PRECISION (SYSTEM 04) — PAGE 03: /play (Play v17)
   Infinite 2D Toroidal Wall, 17-Keyframe Analytic FLIP Lightbox & Sandbox
   Owned by: av-play (assets/dashboard.js)
   ========================================================================== */
(() => {
  "use strict";

  /* ------------------------------------------------------------------------
     1. VISITOR INK PALETTES & 5-TONE CHECKERBOARD PIXEL-SKY ENGINE
     ------------------------------------------------------------------------ */
  const INK_PALETTES = {
    blue:   { deep: "#00AAFF", mid: "#77CCFF", pale: "#FFFFFF", label: "Sky Blue" },
    orange: { deep: "#FF9900", mid: "#FFBB66", pale: "#FFFFFF", label: "Amber Orange" },
    pink:   { deep: "#FF44AA", mid: "#FF88CC", pale: "#FFFFFF", label: "Magenta Pink" },
    green:  { deep: "#44CC88", mid: "#88CCAA", pale: "#FFFFFF", label: "Emerald Green" },
    purple: { deep: "#8800FF", mid: "#BB33FF", pale: "#FFFFFF", label: "Violet Purple" }
  };

  let currentInk = document.documentElement.dataset.ink || "blue";
  let dockSkySeed = 12;
  let passSkySeed = 128;

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // Generates a coherent 0..4 tone grid (0=deep, 1=dither(deep,mid), 2=mid, 3=dither(mid,pale), 4=pale)
  function generateSkyToneGrid(cols, rows, seed) {
    const rand = mulberry32(seed);
    const cx1 = rand() * cols;
    const cy1 = rand() * rows;
    const cx2 = rand() * cols;
    const cy2 = rand() * rows;
    const phase = rand() * Math.PI * 2;
    const grid = new Uint8Array(cols * rows);

    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const d1 = Math.hypot((x - cx1) / Math.max(1, cols * 0.45), (y - cy1) / Math.max(1, rows * 0.38));
        const d2 = Math.hypot((x - cx2) / Math.max(1, cols * 0.5), (y - cy2) / Math.max(1, rows * 0.42));
        const wave = Math.sin(x * 0.65 + phase) * 0.22 + Math.cos(y * 0.55 - phase) * 0.22;
        const n = Math.min(d1, d2 * 1.05) + wave + (rand() - 0.5) * 0.28;

        let tone = 0;
        if (n < 0.46) tone = 4;
        else if (n < 0.66) tone = 3;
        else if (n < 0.88) tone = 2;
        else if (n < 1.12) tone = 1;
        else tone = 0;
        grid[y * cols + x] = tone;
      }
    }
    return grid;
  }

  // Renders 5-tone pixel sky with true 2x2 sub-cell 50% checkerboard dithering for tones 1 & 3
  function paintFiveToneSkyCanvas(canvas, cols, rows, seed, palette) {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const w = canvas.width;
    const h = canvas.height;
    const tones = generateSkyToneGrid(cols, rows, seed);

    ctx.clearRect(0, 0, w, h);
    for (let y = 0; y < rows; y++) {
      const y0 = Math.round((y * h) / rows);
      const y1 = Math.round(((y + 1) * h) / rows);
      const ch = Math.max(1, y1 - y0);
      const ym = y0 + Math.floor(ch / 2);

      for (let x = 0; x < cols; x++) {
        const x0 = Math.round((x * w) / cols);
        const x1 = Math.round(((x + 1) * w) / cols);
        const cw = Math.max(1, x1 - x0);
        const xm = x0 + Math.floor(cw / 2);
        const t = tones[y * cols + x];

        if (t === 0) {
          ctx.fillStyle = palette.deep;
          ctx.fillRect(x0, y0, cw, ch);
        } else if (t === 2) {
          ctx.fillStyle = palette.mid;
          ctx.fillRect(x0, y0, cw, ch);
        } else if (t === 4) {
          ctx.fillStyle = palette.pale;
          ctx.fillRect(x0, y0, cw, ch);
        } else {
          const cA = t === 1 ? palette.deep : palette.mid;
          const cB = t === 1 ? palette.mid : palette.pale;
          ctx.fillStyle = cA;
          ctx.fillRect(x0, y0, cw, ch);
          ctx.fillStyle = cB;
          if (cw >= 2 && ch >= 2) {
            ctx.fillRect(xm, y0, x1 - xm, ym - y0);
            ctx.fillRect(x0, ym, xm - x0, y1 - ym);
          } else if ((x + y) % 2 === 1) {
            ctx.fillRect(x0, y0, cw, ch);
          }
        }
      }
    }
  }

  function paintDrawerIcon(canvas, kind, palette) {
    if (!canvas) return;
    paintFiveToneSkyCanvas(canvas, 8, 8, kind.length * 19 + 7, palette);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const s = canvas.width / 8;
    ctx.fillStyle = "#FFFFFF";

    if (kind === "work") {
      ctx.fillRect(s * 1, s * 1.5, s * 6, s * 5);
    } else if (kind === "about") {
      ctx.fillRect(s * 1, s * 4, s * 6, s * 2);
      ctx.fillRect(s * 2, s * 2.5, s * 4, s * 2);
      ctx.fillRect(s * 3, s * 1.8, s * 2, s * 1);
    } else if (kind === "writing") {
      ctx.fillRect(s * 1, s * 1.5, s * 6, s * 1);
      ctx.fillRect(s * 1, s * 3.5, s * 5, s * 1);
      ctx.fillRect(s * 1, s * 5.5, s * 3.5, s * 1);
    } else if (kind === "play") {
      ctx.fillRect(s * 2.2, s * 1.5, s * 1, s * 5);
      ctx.fillRect(s * 3.2, s * 2.3, s * 1, s * 3.4);
      ctx.fillRect(s * 4.2, s * 3.0, s * 1, s * 2.0);
      ctx.fillRect(s * 5.2, s * 3.5, s * 0.8, s * 1.0);
    }
  }

  function paintBarcodeCanvas(canvas, seed, palette) {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const rand = mulberry32(seed * 31 + 17);
    const cols = 24;
    const rows = 3;
    const cw = canvas.width / cols;
    const ch = canvas.height / rows;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const r = rand();
        if (r > 0.35) {
          ctx.fillStyle = r > 0.68 ? palette.deep : palette.mid;
          ctx.fillRect(Math.round(x * cw), Math.round(y * ch), Math.ceil(cw), Math.ceil(ch));
        }
      }
    }
  }

  function generateChecksumCode(seed) {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    const rand = mulberry32(seed * 97 + 11);
    let out = "";
    for (let i = 0; i < 8; i++) {
      if (i === 4) out += "-";
      out += chars[Math.floor(rand() * chars.length)];
    }
    return out;
  }

  function repaintAllSkies() {
    const palette = INK_PALETTES[currentInk] || INK_PALETTES.blue;

    // 7x7 Split-Quarter Dock Sky DataURL (168x168 crisp offscreen canvas)
    const off = document.createElement("canvas");
    off.width = 168;
    off.height = 168;
    paintFiveToneSkyCanvas(off, 7, 7, dockSkySeed, palette);
    const dockUrl = off.toDataURL("image/png");
    document.querySelectorAll(".dock-sky-img").forEach((img) => {
      img.src = dockUrl;
    });

    // Bottom-left StudioCubePass 5x5 mini sky
    paintFiveToneSkyCanvas(document.getElementById("dock-mini-pass-sky"), 5, 5, passSkySeed, palette);

    // Visitor Pass 16x16 canvases + barcodes
    paintFiveToneSkyCanvas(document.getElementById("modal-pass-sky"), 16, 16, passSkySeed, palette);
    paintFiveToneSkyCanvas(document.getElementById("sb-pass-sky"), 16, 16, passSkySeed, palette);
    paintBarcodeCanvas(document.getElementById("modal-pass-barcode"), passSkySeed, palette);
    paintBarcodeCanvas(document.getElementById("sb-pass-barcode"), passSkySeed, palette);

    const code = passSkySeed === 128 ? "D2PK-ZTAU" : generateChecksumCode(passSkySeed);
    const codeA = document.getElementById("modal-pass-code-out");
    const codeB = document.getElementById("sb-pass-code-out");
    if (codeA) codeA.textContent = code;
    if (codeB) codeB.textContent = code;

    // Fullscreen modal pixel-sky backdrop (22px integer grid)
    const bgSky = document.getElementById("pass-backdrop-sky");
    if (bgSky && !document.getElementById("pass-modal").hidden) {
      const cols = Math.max(16, Math.ceil(window.innerWidth / 22));
      const rows = Math.max(12, Math.ceil((window.innerHeight - 44) / 22));
      bgSky.width = cols * 8;
      bgSky.height = rows * 8;
      paintFiveToneSkyCanvas(bgSky, cols, rows, passSkySeed + 5, palette);
    }

    // Mobile drawer 64x64 squircle icons
    document.querySelectorAll("[data-drawer-icon]").forEach((c) => {
      paintDrawerIcon(c, c.dataset.drawerIcon, palette);
    });

    // Any live sky canvases mounted inside wall tiles or lightbox
    document.querySelectorAll("canvas[data-tile-sky]").forEach((c) => {
      const gridN = Number(c.dataset.tileSky) || 12;
      paintFiveToneSkyCanvas(c, gridN, gridN, passSkySeed + gridN, palette);
    });
  }

  /* ------------------------------------------------------------------------
     2. TOAST HELPER
     ------------------------------------------------------------------------ */
  let toastTimer = 0;
  function showToast(msg) {
    const el = document.getElementById("cheval-toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      el.classList.remove("is-visible");
    }, 2200);
  }

  /* ------------------------------------------------------------------------
     3. 25 MUSEUM-GRADE /play PIECES ACROSS ALL 5 CATEGORIES (av-01 & av-02)
     ------------------------------------------------------------------------ */
  const CATEGORIES = [
    { id: "animation", label: "Animations", totalCount: 23 },
    { id: "interface", label: "Interface",  totalCount: 30 },
    { id: "branding",  label: "Branding",   totalCount: 18 },
    { id: "photo",     label: "Photos",     totalCount: 36 },
    { id: "thanks",    label: "Thank you",  totalCount: 7 }
  ];

  // Bauhaus derivative block renderer used in Gridd tiles & sandbox
  const GRIDD_GLYPHS = [
    // 1: Concentric orange/blue/green square
    `<div style="width:100%;height:100%;background:#F4A236;display:grid;place-items:center;"><div style="width:66%;height:66%;background:#2563EB;display:grid;place-items:center;"><div style="width:52%;height:52%;background:#22C55E;"></div></div></div>`,
    // 2: Horizontal orange/violet stripes
    `<div style="width:100%;height:100%;background:repeating-linear-gradient(180deg,#F59E0B 0 22%,#4F46E5 22% 44%);"></div>`,
    // 3: Vertical rainbow derivative bars
    `<div style="width:100%;height:100%;display:grid;grid-template-columns:repeat(4,1fr);"><i style="background:#22C55E"></i><i style="background:#3B82F6"></i><i style="background:#F59E0B"></i><i style="background:#EF4444"></i></div>`,
    // 4: Perforated cyan dot matrix
    `<div style="width:100%;height:100%;background:#38BDF8;background-image:radial-gradient(#0F172A 1.1px,transparent 1.2px);background-size:25% 25%;"></div>`,
    // 5: Perforated rose dot matrix
    `<div style="width:100%;height:100%;background:#F472B6;background-image:radial-gradient(#3B0764 1.1px,transparent 1.2px);background-size:25% 25%;"></div>`,
    // 6: Pink/indigo horizon split
    `<div style="width:100%;height:100%;background:linear-gradient(180deg,#F472B6 0 45%,#312E81 45% 75%,#2563EB 75% 100%);"></div>`,
    // 7: Vertical periwinkle bars
    `<div style="width:100%;height:100%;background:repeating-linear-gradient(90deg,#60A5FA 0 24%,#1E1B4B 24% 38%);"></div>`,
    // 8: Concentric pink/crimson/gold square
    `<div style="width:100%;height:100%;background:#F472B6;display:grid;place-items:center;"><div style="width:68%;height:68%;background:#DC2626;display:grid;place-items:center;"><div style="width:48%;height:48%;background:#FACC15;"></div></div></div>`,
    // 9: Tri-band white/rose/emerald
    `<div style="width:100%;height:100%;display:grid;grid-template-columns:1fr 1fr 1fr;"><i style="background:#F472B6"></i><i style="background:#FFFFFF"></i><i style="background:#10B981"></i></div>`
  ];

  const GRIDD_INITIAL_MAP = {
    24: 4, 27: 1, 33: 3, 38: 2, 40: 6, 42: 1, 49: 7, 57: 5, 58: 7, 65: 9, 69: 9, 74: 8
  };

  function buildGriddMarkup(interactive) {
    let cells = "";
    for (let i = 0; i < 81; i++) {
      const g = GRIDD_INITIAL_MAP[i] || 0;
      const inner = g ? GRIDD_GLYPHS[g - 1] : "";
      cells += `<div class="gridd-cell" data-gcell="${i}" data-glyph="${g}">${inner}</div>`;
    }
    return `
      <div class="piece-surface art-gridd">
        <div class="art-gridd__bar">
          <span class="art-gridd__badge-sq"></span>
          <span><strong style="color:#E5E5E5;">Gridd</strong> &nbsp;Calculus I / Derivatives</span>
        </div>
        <div class="art-gridd__matrix" data-gridd-matrix="${interactive ? "live" : "tile"}">${cells}</div>
        <div class="art-gridd__foot">
          <p class="art-gridd__copy">Gridd is working through your derivative. You will get a nudge in the chat when it needs you to check a step or take a turn.</p>
          <button type="button" class="art-gridd__chip" data-gridd-btn="takeover">✎ Take over</button>
        </div>
      </div>`;
  }

  // All 25 pieces mapped into Mix (col, row) around (0,0) so initial 1440x900 view matches av-01,
  // and grouped cleanly into 5x5 Sort category lanes matching av-02 & 04!
  const PIECES = [
    // (0, 0) DEAD CENTER IN MIX: A hike in Korea
    {
      id: "seoul-ridge",
      title: "A hike in Korea",
      category: "photo",
      mixCol: 0, mixRow: 0, sortOrder: 0,
      aspect: 0.82,
      recipe: `/* Portrait Photo Tile -> Centered 0.82 Aspect FLIP Frame */\nclip-path: inset(calc(var(--crop-y)/var(--scale)) 0px round calc(28px / var(--scale)));\ntransition: 520ms cubic-bezier(0.23, 1, 0.32, 1);`,
      render(live) {
        return `
          <div class="piece-surface" style="background:#D8DFE2;">
            <svg viewBox="0 0 320 320" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
              <defs>
                <linearGradient id="kr-sky" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#9BB7D0"/>
                  <stop offset="52%" stop-color="#DFDDD6"/>
                  <stop offset="100%" stop-color="#C8C6BE"/>
                </linearGradient>
              </defs>
              <rect width="320" height="320" fill="url(#kr-sky)"/>
              <!-- Soft cumulus cloud banks -->
              <g fill="#ECECE6" opacity="0.88">
                <circle cx="95" cy="72" r="34"/><circle cx="132" cy="64" r="42"/><circle cx="176" cy="74" r="36"/>
                <circle cx="235" cy="58" r="44"/><circle cx="278" cy="72" r="32"/>
              </g>
              <g fill="#BDC4C6" opacity="0.65">
                <ellipse cx="145" cy="92" rx="88" ry="20"/>
                <ellipse cx="250" cy="88" rx="68" ry="16"/>
              </g>
              <!-- Distant Bukhansan Ridge -->
              <path d="M0 196 Q75 170 142 182 T270 176 L320 184 L320 320 L0 320 Z" fill="#526458"/>
              <!-- Mid forested mountain ridge with granite trail -->
              <path d="M0 205 L44 176 L108 164 L154 152 L198 170 L262 204 L320 222 L320 320 L0 320 Z" fill="#2F4633"/>
              <path d="M150 156 Q142 186 124 214 T94 268" stroke="#A69F91" stroke-width="3.2" fill="none" stroke-dasharray="6 4" opacity="0.75"/>
              <!-- Left foreground Korean pine cluster -->
              <path d="M0 138 L28 154 L18 172 L46 190 L34 214 L64 242 L0 296 Z" fill="#1E3122"/>
              <!-- Bottom weathered timber shelter roof -->
              <polygon points="122,292 188,266 286,314 140,320" fill="#46392E"/>
              <polygon points="172,270 194,264 294,312 268,318" fill="#6D5A49"/>
              <circle cx="176" cy="284" r="3" fill="#B45309"/>
              <circle cx="210" cy="296" r="2.5" fill="#D97706"/>
            </svg>
            ${live ? `<div style="position:absolute;top:14px;left:14px;padding:5px 10px;border-radius:99px;background:rgba(0,0,0,0.62);color:#FFF;font-size:11.5px;backdrop-filter:blur(8px);">Bukhansan Ridge · Seoul · 28mm f/2.8 · ISO 100</div>` : ""}
          </div>`;
      }
    },

    // (-1, 0) LEFT OF CENTER IN MIX: €4.9k - €9.8k Portfolio Savings
    {
      id: "portfolio-savings",
      title: "Details always matter",
      category: "interface",
      mixCol: -1, mixRow: 0, sortOrder: 1,
      aspect: 1.52,
      recipe: `/* Cheval Retina UI Surface */\nbox-shadow: inset 0 0 0 1px color-mix(in srgb, #000 8%, transparent);\nfont-variant-numeric: tabular-nums;`,
      render(live) {
        return `
          <div class="piece-surface art-savings" data-live-savings="${live ? "1" : "0"}">
            <div class="art-savings__top">
              <div>
                <span class="art-savings__pill-tag">Your portfolio</span>
                <div class="art-savings__amount" data-sv-out>€4.9k – €9.8k</div>
                <div class="art-savings__sub" data-sv-sub>Annual savings</div>
              </div>
              <svg width="86" height="86" viewBox="0 0 110 110" fill="none" aria-hidden="true">
                <polygon points="55,14 96,34 55,54 14,34" fill="#F6F5FA" stroke="#E2E0EC" stroke-width="1"/>
                <polygon points="14,34 55,54 55,96 14,76" fill="#FAFAFC" stroke="#E5E4EE" stroke-width="1"/>
                <polygon points="96,34 55,54 55,96 96,76" fill="#F1EFF8" stroke="#DBD8EA" stroke-width="1"/>
                <polygon data-sv-floor points="55,38 88,54 55,70 22,54" fill="#8B6CEF" fill-opacity="0.22" stroke="#8B6CEF" stroke-width="0.9"/>
              </svg>
            </div>
            <div>
              <div class="art-savings__mid">
                <div class="art-savings__seg">
                  <button type="button" class="is-on" data-sv-mode="money">Money</button>
                  <button type="button" data-sv-mode="carbon">Carbon</button>
                </div>
                <span class="art-savings__sub">Midpoint assumes 30% saving</span>
              </div>
              ${live
                ? `<input type="range" min="15" max="55" value="30" data-sv-range style="width:100%;accent-color:#7C5CFF;margin:10px 0 4px;cursor:pointer;">`
                : `<div class="art-savings__track"><div class="art-savings__fill"></div><div class="art-savings__knob"></div></div>`
              }
              <div class="art-savings__ScaleLabels tabular-nums">
                <span data-sv-low><strong style="color:#111">€4.9k</strong> Low</span>
                <span data-sv-mid><strong style="color:#111">€7.3k</strong> Midpoint</span>
              </div>
            </div>
          </div>`;
      }
    },

    // (+1, 0) RIGHT OF CENTER IN MIX: Loading (Gridd Calculus I / Derivatives)
    {
      id: "gridd-derivatives",
      title: "Loading",
      category: "animation",
      mixCol: 1, mixRow: 0, sortOrder: 0,
      aspect: 1.12,
      recipe: `/* Gridd Dark Matrix + GLSL 8% Ink Hairline */\nbackground: #141414;\n/* Click [Take over] or any matrix cell in Lightbox to mutate derivative glyphs */`,
      render(live) {
        return buildGriddMarkup(live);
      }
    },

    // (-2, 0) FAR LEFT IN MIX: 3D Grid Cylinders (A ceramic collection)
    {
      id: "grid-cylinders",
      title: "A ceramic collection",
      category: "animation",
      mixCol: -2, mixRow: 0, sortOrder: 2,
      aspect: 1.42,
      recipe: `/* Three.js SDF Tile 4% Viewport-Center Parallax */\nvec2 down = vec2(p.x - slide.x, -p.y - slide.y) / (side * 1.08);`,
      render() {
        return `
          <div class="piece-surface keeps-blue" style="background:linear-gradient(160deg,#C5E2FA 0%,#B4D8F8 100%);">
            <svg viewBox="0 0 320 320" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
              <!-- Soft studio floor shadows -->
              <ellipse cx="78" cy="252" rx="52" ry="18" fill="#7DAAD4" opacity="0.45"/>
              <ellipse cx="182" cy="272" rx="46" ry="16" fill="#7DAAD4" opacity="0.45"/>
              <ellipse cx="258" cy="244" rx="42" ry="15" fill="#7DAAD4" opacity="0.45"/>
              <!-- Back tall red gridded cylinder -->
              <g transform="translate(132,54)">
                <path d="M0,18 L74,18 L74,158 C74,170 0,170 0,158 Z" fill="#DA2435"/>
                <ellipse cx="37" cy="18" rx="37" ry="13" fill="#A91624" stroke="#EF4454" stroke-width="2"/>
                <path d="M18,30 V164 M37,31 V166 M56,30 V164 M0,64 Q37,76 74,64 M0,110 Q37,122 74,110" stroke="rgba(255,255,255,0.58)" stroke-width="0.9" fill="none"/>
                <circle cx="38" cy="96" r="9" fill="#F9572A"/>
              </g>
              <!-- Foreground left tall red cylinder -->
              <g transform="translate(18,86)">
                <path d="M0,22 L88,22 L88,184 C88,198 0,198 0,184 Z" fill="#E32638"/>
                <ellipse cx="44" cy="22" rx="44" ry="16" fill="#B51727" stroke="#F85262" stroke-width="2.5"/>
                <path d="M22,36 V190 M44,38 V192 M66,36 V190 M0,78 Q44,92 88,78 M0,130 Q44,144 88,130" stroke="rgba(255,255,255,0.62)" stroke-width="1" fill="none"/>
                <circle cx="24" cy="144" r="10" fill="#F9572A"/>
              </g>
              <!-- Right cobalt blue cylinder -->
              <g transform="translate(226,96)">
                <path d="M0,18 L72,18 L72,152 C72,164 0,164 0,152 Z" fill="#3C78C8"/>
                <ellipse cx="36" cy="18" rx="36" ry="13" fill="#275699" stroke="#649CE6" stroke-width="2"/>
                <path d="M18,30 V158 M36,31 V160 M54,30 V158 M0,72 Q36,82 72,72 M0,116 Q36,126 72,116" stroke="rgba(255,255,255,0.55)" stroke-width="0.9" fill="none"/>
                <circle cx="42" cy="102" r="9" fill="#F9572A"/>
              </g>
              <!-- Front center cobalt blue cylinder -->
              <g transform="translate(106,154)">
                <path d="M0,18 L70,18 L70,132 C70,144 0,144 0,132 Z" fill="#4682D4"/>
                <ellipse cx="35" cy="18" rx="35" ry="13" fill="#2B5CA3" stroke="#76AEF5" stroke-width="2"/>
                <path d="M18,30 V138 M35,31 V140 M52,30 V138 M0,68 Q35,78 70,68" stroke="rgba(255,255,255,0.58)" stroke-width="0.9" fill="none"/>
                <circle cx="36" cy="84" r="8.5" fill="#F9572A"/>
              </g>
              <!-- Front butter-yellow cylinder -->
              <g transform="translate(188,184)">
                <path d="M0,16 L66,16 L66,112 C66,122 0,122 0,112 Z" fill="#F2E28B"/>
                <ellipse cx="33" cy="16" rx="33" ry="12" fill="#D5C161" stroke="#FAF0B4" stroke-width="2"/>
                <path d="M22,27 V116 M44,27 V116 M0,64 Q33,74 66,64" stroke="rgba(255,255,255,0.65)" stroke-width="0.9" fill="none"/>
                <circle cx="38" cy="82" r="8" fill="#F9572A"/>
              </g>
            </svg>
          </div>`;
      }
    },

    // (+2, 0) FAR RIGHT IN MIX: What's your dog like?
    {
      id: "dog-quiz",
      title: "What's your dog like?",
      category: "interface",
      mixCol: 2, mixRow: 0, sortOrder: 0,
      aspect: 1.48,
      recipe: `/* Framer Motion Menu Spring */\nconst spring = { type: "spring", stiffness: 500, damping: 30 };`,
      render(live) {
        return `
          <div class="piece-surface art-dog" data-live-dog="${live ? "1" : "0"}">
            <div class="art-dog__steps"><i></i><i></i><i></i><i></i></div>
            <h3 class="art-dog__title">What’s your dog like?</h3>
            <svg width="108" height="92" viewBox="0 0 120 100" fill="none" aria-hidden="true">
              <path data-dg-tail d="M78 72 Q96 62 94 48" stroke="#E9D5FF" stroke-width="7" stroke-linecap="round"/>
              <path d="M46 52 C44 68 44 84 48 88 L76 88 C80 80 78 62 72 52 Z" fill="#F3E8FF" stroke="#0A0A0A" stroke-width="2.2"/>
              <polygon points="60,60 62.5,65 68,65.6 64,69.4 65,74.8 60,72 55,74.8 56,69.4 52,65.6 57.5,65" fill="#FACC15" stroke="#0A0A0A" stroke-width="1.3"/>
              <path d="M45 28 C34 28 28 35 29 41 C30 46 38 47 46 47 L52 53 L70 51 C74 42 72 26 59 24 C52 23 48 26 45 28 Z" fill="#F3E8FF" stroke="#0A0A0A" stroke-width="2.2"/>
              <circle cx="31" cy="37" r="3" fill="#0A0A0A"/>
              <ellipse data-dg-ear cx="67" cy="40" rx="6.5" ry="13" transform="rotate(-8 67 40)" fill="#9333EA" stroke="#0A0A0A" stroke-width="2.2"/>
              <ellipse cx="48" cy="31" rx="3.8" ry="5.2" fill="#FFF" stroke="#0A0A0A" stroke-width="1.7"/>
              <ellipse cx="56" cy="31" rx="3.8" ry="5.2" fill="#FFF" stroke="#0A0A0A" stroke-width="1.7"/>
              <circle cx="47.5" cy="31.5" r="1.9" fill="#0A0A0A"/>
              <circle cx="55.5" cy="31.5" r="1.9" fill="#0A0A0A"/>
            </svg>
            <div class="art-dog__slider-bar">
              ${live
                ? `<input type="range" min="0" max="100" value="50" data-dg-range style="width:100%;accent-color:#0A0A0A;cursor:pointer;">`
                : `<div class="art-dog__line"><span class="art-dog__thumb"></span></div>`
              }
              <div class="art-dog__poles"><span>SHY</span><span data-dg-label>NORMAL</span><span>HIGH ENERGY</span></div>
            </div>
            <div class="art-dog__cta-row">
              <span style="font-size:8px;font-weight:600;">SKIP</span>
              <span class="art-dog__btn">Almost there ↗</span>
            </div>
          </div>`;
      }
    },

    // (-2, -1) TOP FAR LEFT: GreylagGolf calligraphic brush & twin swans
    {
      id: "greylag-golf",
      title: "Logo animation",
      category: "animation",
      mixCol: -2, mixRow: -1, sortOrder: 1,
      aspect: 1.52,
      recipe: `/* High-Contrast Serif Identity on #080808 */\nstroke-dasharray: 420; animation: brush-draw 1.4s cubic-bezier(0.22, 1, 0.36, 1);`,
      render() {
        return `
          <div class="piece-surface" style="background:#080808;align-items:center;justify-content:center;">
            <svg viewBox="0 0 320 320" width="100%" height="100%">
              <!-- Top dry-brush stroke -->
              <path d="M36 130 C98 128 216 128 282 130" stroke="#EAE7DF" stroke-width="5" stroke-linecap="round"/>
              <path d="M44 134 C124 133 208 133 274 134" stroke="#C6C1B5" stroke-width="1.5" stroke-dasharray="18 5"/>
              <!-- Serif Wordmark + Twin Swans -->
              <text x="86" y="166" fill="#F5F3EE" font-family="Georgia, 'Newsreader', serif" font-size="21" letter-spacing="-0.02em">GreylagGolf</text>
              <path d="M204 164 C210 164 215 161 216 157 C212 156 208 158 205 160 L209 150 C210 147 207 145 205 147" stroke="#F5F3EE" stroke-width="2" fill="none" stroke-linecap="round"/>
              <path d="M217 165 C224 165 229 162 231 158 C226 157 222 159 218 161 L222 150 C223 147 220 145 218 147" stroke="#F5F3EE" stroke-width="2" fill="none" stroke-linecap="round"/>
              <!-- Bottom wide dry-brush stroke -->
              <path d="M38 184 C104 182 212 182 276 184" stroke="#EAE7DF" stroke-width="11" stroke-linecap="round"/>
              <path d="M254 180 L286 181 M248 188 L282 188" stroke="#080808" stroke-width="1.6"/>
            </svg>
          </div>`;
      }
    },

    // (-1, -1) TOP LEFT: Cooking for Grok Bot Amsterdam
    {
      id: "grok-amsterdam",
      title: "Cooking for Grok Bot Amsterdam",
      category: "branding",
      mixCol: -1, mixRow: -1, sortOrder: 1,
      aspect: 1.38,
      recipe: `/* Expressive Character Eye Tracking */\ntransform: translate3d(calc(var(--eye-x) * 4px), calc(var(--eye-y) * 4px), 0);`,
      render() {
        return `
          <div class="piece-surface keeps-blue" style="background:#18191C;padding:8% 7% 0;display:grid;grid-template-columns:1fr 1fr;gap:8%;">
            <!-- Left White Phone Screen -->
            <div style="background:#FFFFFF;border-radius:16px 16px 0 0;padding:14px 10px;display:flex;flex-direction:column;justify-content:space-between;align-items:center;box-shadow:0 0 0 2px #2B2D31;">
              <div style="font-size:9px;font-weight:600;color:#111;">Welcome</div>
              <div style="position:relative;width:100%;height:78px;">
                <!-- Pink tilted square character -->
                <div style="position:absolute;left:6px;top:6px;width:24px;height:24px;border-radius:6px;background:#FF2E93;transform:rotate(-14deg);display:flex;align-items:center;justify-content:center;gap:3px;">
                  <i style="width:3px;height:6px;border-radius:9px;background:#FFF;display:block;"></i>
                  <i style="width:3px;height:6px;border-radius:9px;background:#FFF;display:block;"></i>
                </div>
                <!-- Blue cloud blob character -->
                <div style="position:absolute;right:4px;bottom:4px;width:38px;height:30px;border-radius:15px;background:#1A8CFF;display:flex;align-items:center;justify-content:center;gap:4px;">
                  <i style="width:3.5px;height:8px;border-radius:9px;background:#FFF;display:block;"></i>
                  <i style="width:3.5px;height:8px;border-radius:9px;background:#FFF;display:block;"></i>
                </div>
              </div>
              <div style="text-align:center;">
                <div style="font-size:10px;font-weight:700;color:#0A0A0A;">● Grok Bot</div>
                <div style="font-size:7px;color:#555;margin-top:2px;">Amsterdam</div>
              </div>
            </div>
            <!-- Right Blue Gradient Phone Screen -->
            <div style="background:linear-gradient(180deg,#53A6FF 0%,#77BCFF 100%);border-radius:16px 16px 0 0;padding:14px 10px;display:flex;flex-direction:column;justify-content:space-between;align-items:center;color:#FFFFFF;box-shadow:0 0 0 2px #2B2D31;">
              <div style="font-size:9px;font-weight:600;opacity:0.9;">Welcome</div>
              <div style="width:36px;height:36px;border-radius:99px;background:rgba(255,255,255,0.22);display:flex;align-items:center;justify-content:center;gap:4px;">
                <i style="width:3.5px;height:8px;border-radius:9px;background:#FFF;display:block;"></i>
                <i style="width:3.5px;height:8px;border-radius:9px;background:#FFF;display:block;"></i>
              </div>
              <div style="text-align:center;">
                <div style="font-size:10px;font-weight:700;">● Grok Bot</div>
                <div style="font-size:7px;opacity:0.88;margin-top:2px;">Amsterdam</div>
              </div>
            </div>
          </div>`;
      }
    },

    // (0, -1) TOP CENTER: The SF lock-in begins (Golden hillside + SF skyline)
    {
      id: "sf-skyline",
      title: "The SF lock-in begins",
      category: "photo",
      mixCol: 0, mixRow: -1, sortOrder: 2,
      aspect: 0.86,
      recipe: `/* Warm Golden-Hour Portrait Framing */\nmax-width: min(calc(100vw - 176px), 1040px, calc((100vh - 240px) * 0.86));`,
      render() {
        return `
          <div class="piece-surface">
            <svg viewBox="0 0 320 320" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
              <defs>
                <linearGradient id="sf-sky" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#8EC5EE"/>
                  <stop offset="45%" stop-color="#D7E7F2"/>
                  <stop offset="100%" stop-color="#EAE2CF"/>
                </linearGradient>
              </defs>
              <rect width="320" height="320" fill="url(#sf-sky)"/>
              <!-- Distant Bay & Downtown SF Skyline Towers -->
              <rect x="0" y="92" width="320" height="24" fill="#A9C4D6"/>
              <g fill="#C6C0B6" stroke="#9A948A" stroke-width="0.5">
                <rect x="112" y="72" width="8" height="32"/><rect x="124" y="64" width="10" height="40"/>
                <polygon points="144,58 149,88 139,88"/><!-- Transamerica Pyramid -->
                <rect x="156" y="54" width="11" height="50" rx="3"/><!-- Salesforce Tower -->
                <rect x="172" y="70" width="12" height="34"/><rect x="190" y="76" width="14" height="28"/>
                <rect x="74" y="80" width="16" height="24"/><rect x="218" y="80" width="18" height="24"/>
              </g>
              <!-- Bernal Heights / Twin Peaks Golden Scrub Grass Hillside -->
              <path d="M0 132 Q92 108 188 124 T320 116 L320 320 L0 320 Z" fill="#6F6A42"/>
              <path d="M0 168 Q128 142 320 184 L320 320 L0 320 Z" fill="#8C7E4B"/>
              <!-- Warm foreground grass blades & sunglasses silhouette accent -->
              <g stroke="#B8A96A" stroke-width="1.4" opacity="0.75">
                <path d="M24 310 L38 256 M56 314 L64 268 M196 312 L214 252 M232 316 L248 248 M268 314 L286 260"/>
              </g>
              <!-- Stylized portrait silhouette w/ dark angular sunglasses -->
              <circle cx="118" cy="214" r="56" fill="#3B2A1E"/>
              <path d="M74 210 C78 260 102 296 144 296 C168 296 178 260 174 220 Z" fill="#DFA686"/>
              <path d="M72 204 L168 214 L162 238 L128 234 L120 220 L110 232 L76 226 Z" fill="#141414"/>
              <path d="M78 207 L112 211 L108 223 L80 220 Z" fill="#2F3B46"/>
            </svg>
          </div>`;
      }
    },

    // (+1, -1) TOP RIGHT: Cursor's JSON menu, for real
    {
      id: "cursor-cafe",
      title: "Cursor's JSON menu, for real",
      category: "interface",
      mixCol: 1, mixRow: -1, sortOrder: 3,
      aspect: 1.44,
      recipe: `/* Monospace API Receipt Card */\nfont-family: var(--font-code); font-size: 11px; line-height: 1.55;`,
      render(live) {
        return `
          <div class="piece-surface" style="background:#FAF9F6;color:#18181B;padding:7% 8%;justify-content:space-between;" data-live-cursor="${live ? "1" : "0"}">
            <div style="display:flex;align-items:center;gap:6px;">
              <button type="button" data-cur-gen style="border:0;border-radius:5px;background:#EA580C;color:#FFF;font-size:8px;font-weight:600;padding:4px 8px;cursor:pointer;">Generate JSON menu</button>
              <span style="font-size:8px;color:#71717A;">Save PDF</span>
            </div>
            <div style="background:#FFFFFF;border-radius:10px;padding:10px 12px;box-shadow:0 0 0 0.5px rgba(0,0,0,0.08),0 6px 18px rgba(0,0,0,0.04);font-family:var(--font-code);font-size:7.6px;line-height:1.5;position:relative;">
              <div style="font-family:var(--font-site);font-weight:700;font-size:10px;margin-bottom:4px;letter-spacing:-0.02em;">⬡ CURSOR</div>
              <div style="color:#EA580C;word-break:break-all;">curl -s https://api.cursor.cafe/amsterdam/menu.json</div>
              <div style="color:#71717A;margin:3px 0;">X-Powered-By: <strong style="color:#18181B;">Cafe Cursor</strong> · Model: Composer 2</div>
              <pre data-cur-pre style="margin:4px 0 0;font-family:inherit;font-size:7.4px;color:#27272A;white-space:pre-wrap;">{
  "tea": {
    "iced_peach_tea": "iced",
    "ginger_lemon": ["hot", "iced"]
  },
  "espresso": ["cortado", "flat_white"]
}</pre>
              <!-- Crisp pointer arrow cursor -->
              <svg width="16" height="16" viewBox="0 0 24 24" style="position:absolute;top:24px;right:24px;filter:drop-shadow(0 2px 3px rgba(0,0,0,0.25));">
                <path d="M5 3l14 8-6.5 2L9 19.5 5 3z" fill="#111" stroke="#FFF" stroke-width="1.6"/>
              </svg>
            </div>
          </div>`;
      }
    },

    // (+2, -1) TOP FAR RIGHT: Coastal sunlit ocean ripples
    {
      id: "coastal-ripples",
      title: "San Francisco, day eight",
      category: "photo",
      mixCol: 2, mixRow: -1, sortOrder: 3,
      aspect: 1.33,
      recipe: `/* Water Caustics & Specular Shimmer */\nfilter: contrast(1.04);`,
      render() {
        return `
          <div class="piece-surface">
            <svg viewBox="0 0 320 320" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
              <defs>
                <linearGradient id="sea-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#8CA7BC"/>
                  <stop offset="50%" stop-color="#56768D"/>
                  <stop offset="100%" stop-color="#375368"/>
                </linearGradient>
              </defs>
              <rect width="320" height="320" fill="url(#sea-grad)"/>
              <g stroke="#BFD3E2" stroke-linecap="round" opacity="0.55">
                <path d="M12 34 Q72 28 134 35 T298 32" stroke-width="2" fill="none"/>
                <path d="M-10 64 Q80 56 160 66 T326 62" stroke-width="1.6" fill="none"/>
                <path d="M18 98 Q96 90 184 100 T312 96" stroke-width="2.2" fill="none"/>
                <path d="M-6 136 Q88 126 172 138 T324 132" stroke-width="1.8" fill="none"/>
                <path d="M22 176 Q104 168 196 178 T308 174" stroke-width="2.4" fill="none"/>
                <path d="M4 218 Q92 208 184 220 T318 216" stroke-width="2" fill="none"/>
                <path d="M16 264 Q108 254 202 266 T314 260" stroke-width="2.6" fill="none"/>
              </g>
            </svg>
          </div>`;
      }
    },

    // (-2, +1) BOTTOM FAR LEFT: Dog walking client card (EXTENSIVE TRAINING PROGRAM)
    {
      id: "dog-training",
      title: "Cards for a dog walking client",
      category: "interface",
      mixCol: -2, mixRow: 1, sortOrder: 4,
      aspect: 1.35,
      recipe: `/* Tactile Client Feature Card */\nbackground: linear-gradient(180deg, #6EF2B1 0%, #3EE08E 100%);`,
      render() {
        return `
          <div class="piece-surface" style="background:linear-gradient(180deg,#6EF2B1 0%,#3EE08E 100%);color:#0A0A0A;padding:9% 8%;align-items:center;justify-content:flex-end;text-align:center;gap:10px;">
            <div style="font-size:9.5px;font-weight:800;letter-spacing:0.03em;">EXTENSIVE TRAINING PROGRAM</div>
            <p style="margin:0;font-size:7.8px;line-height:1.4;opacity:0.78;max-width:210px;">Every team member completes our comprehensive training covering dog behavior, safety protocols, and emergency procedures.</p>
            <div style="width:100%;display:flex;align-items:center;justify-content:space-between;margin-top:6px;">
              <span style="width:18px;height:18px;border-radius:99px;background:#FFF;display:grid;place-items:center;font-size:10px;">‹</span>
              <svg width="52" height="48" viewBox="0 0 60 56" fill="none">
                <path d="M8 26 L30 8 L52 26" stroke="#0A0A0A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                <polygon points="12,25 30,10 48,25 48,50 12,50" fill="#2AD882" stroke="#0A0A0A" stroke-width="2.4"/>
                <path d="M8 26 L30 8 L52 26 L47 26 L30 13 L13 26 Z" fill="#EF4444" stroke="#0A0A0A" stroke-width="2"/>
                <circle cx="30" cy="36" r="4.5" fill="#0A0A0A"/>
                <circle cx="24" cy="29" r="2.2" fill="#0A0A0A"/><circle cx="30" cy="27" r="2.2" fill="#0A0A0A"/><circle cx="36" cy="29" r="2.2" fill="#0A0A0A"/>
              </svg>
              <span style="width:18px;height:18px;border-radius:99px;background:#FFF;display:grid;place-items:center;font-size:10px;">›</span>
            </div>
          </div>`;
      }
    },

    // (-1, +1) BOTTOM LEFT: Neos brand characters (3.4 Color Use in Characters)
    {
      id: "neos-characters",
      title: "Neos brand characters",
      category: "branding",
      mixCol: -1, mixRow: 1, sortOrder: 3,
      aspect: 1.50,
      recipe: `/* Translucent Subsurface Brand Character Study */\nbackground: #F1F1F3;`,
      render() {
        const figs = [
          { label: "Asset Manager", c1: "#60A5FA", c2: "#818CF8" },
          { label: "Property Lead", c1: "#A78BFA", c2: "#60A5FA" },
          { label: "Asset Owner",   c1: "#FBBF24", c2: "#FDE047" },
          { label: "Tech Services", c1: "#C084FC", c2: "#F472B6" },
          { label: "Fund Manager",  c1: "#38BDF8", c2: "#818CF8" },
          { label: "ESG Lead",      c1: "#4ADE80", c2: "#FACC15" }
        ];
        return `
          <div class="piece-surface" style="background:#F1F1F3;color:#18181B;padding:7%;">
            <div style="display:flex;justify-content:space-between;font-size:7px;color:#71717A;margin-bottom:8px;">
              <span>3.4 Color Use in Characters</span><span>Neos Identity v2</span>
            </div>
            <div style="flex:1;display:grid;grid-template-columns:repeat(2,1fr);grid-template-rows:repeat(3,1fr);gap:6px 12px;align-items:center;">
              ${figs.map((f) => `
                <div style="display:flex;align-items:center;justify-content:space-between;padding:2px 6px;">
                  <span style="font-size:6.8px;color:#52525B;">${f.label}</span>
                  <span style="display:inline-flex;flex-direction:column;align-items:center;">
                    <i style="width:13px;height:13px;border-radius:99px;background:linear-gradient(135deg,${f.c1},${f.c2});display:block;"></i>
                    <i style="width:17px;height:20px;border-radius:7px 7px 4px 4px;margin-top:1px;background:linear-gradient(180deg,${f.c1},${f.c2});opacity:0.85;display:block;"></i>
                  </span>
                </div>`).join("")}
            </div>
          </div>`;
      }
    },

    // (0, +1) BOTTOM CENTER: Korean cafes / Hanok Roof Courtyard
    {
      id: "hanok-courtyard",
      title: "Korean cafes",
      category: "photo",
      mixCol: 0, mixRow: 1, sortOrder: 1,
      aspect: 1.25,
      recipe: `/* Architectural Hanok Silhouette & Stone Masonry */`,
      render() {
        return `
          <div class="piece-surface">
            <svg viewBox="0 0 320 320" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
              <rect width="320" height="320" fill="#F4F6F8"/>
              <!-- Golden & deep green autumn ginkgo canopy -->
              <g fill="#C6922C" opacity="0.88">
                <circle cx="44" cy="36" r="46"/><circle cx="286" cy="48" r="54"/><circle cx="256" cy="108" r="42"/>
              </g>
              <g fill="#3E5638" opacity="0.9">
                <circle cx="22" cy="72" r="36"/><circle cx="296" cy="128" r="46"/>
              </g>
              <!-- Traditional Korean Hanok curved giwa roof -->
              <path d="M58 92 Q142 114 236 86 L214 134 Q142 146 72 136 Z" fill="#2A3035"/>
              <path d="M52 90 Q142 116 242 84" stroke="#171A1D" stroke-width="5" fill="none" stroke-linecap="round"/>
              <!-- Timber rafters under roof eaves -->
              <rect x="86" y="134" width="118" height="24" fill="#4A372B"/>
              <!-- Fortress stone wall & arched tunnel gate -->
              <polygon points="0,148 232,174 232,320 0,320" fill="#363B34"/>
              <path d="M44 320 V252 A34 34 0 0 1 112 252 V320 Z" fill="#141814"/>
              <polygon points="154,232 320,196 320,320 124,320" fill="#4B523E"/>
            </svg>
          </div>`;
      }
    },

    // (+1, +1) BOTTOM RIGHT: Flowers, for you (Botanical Paper Cutouts)
    {
      id: "botanical-cutouts",
      title: "Flowers, for you",
      category: "animation",
      mixCol: 1, mixRow: 1, sortOrder: 3,
      aspect: 1.28,
      recipe: `/* Mid-Century Layered Paper Cutout Bouquet */`,
      render() {
        return `
          <div class="piece-surface" style="background:#FFFFFF;">
            <svg viewBox="0 0 320 320" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
              <!-- Kraft diamond backing -->
              <polygon points="160,18 274,132 160,276 46,132" fill="#8D6E53"/>
              <!-- Emerald stems -->
              <g stroke="#2F855A" stroke-width="6" stroke-linecap="round">
                <path d="M116 310 L96 164"/><path d="M148 310 L146 138"/>
                <path d="M174 310 L196 146"/><path d="M202 310 L242 168"/>
              </g>
              <!-- Periwinkle striped top blossom -->
              <g fill="#93C5FD" stroke="#3B82F6" stroke-width="1.2">
                <circle cx="158" cy="64" r="24"/><circle cx="176" cy="68" r="20"/><circle cx="142" cy="70" r="18"/>
                <circle cx="158" cy="66" r="7" fill="#FDE047"/>
              </g>
              <!-- Yellow star flower -->
              <polygon points="108,52 116,70 136,72 120,84 125,102 108,92 91,102 96,84 80,72 100,70" fill="#FACC15"/>
              <circle cx="108" cy="78" r="7" fill="#EC4899"/>
              <!-- Center large vermilion flower with yellow radiating stamens -->
              <g transform="translate(128,176)">
                <circle cx="-22" cy="-14" r="24" fill="#DC2626"/>
                <circle cx="22" cy="-14" r="24" fill="#DC2626"/>
                <circle cx="-20" cy="18" r="24" fill="#DC2626"/>
                <circle cx="20" cy="18" r="24" fill="#DC2626"/>
                <circle cx="0" cy="-26" r="22" fill="#EF4444"/>
                <circle cx="0" cy="2" r="15" fill="#CA8A04"/>
              </g>
              <!-- Bright yellow banana-petal lily -->
              <g fill="#FDE047" stroke="#EAB308" stroke-width="1">
                <ellipse cx="224" cy="138" rx="32" ry="12" transform="rotate(-28 224 138)"/>
                <ellipse cx="236" cy="176" rx="34" ry="13" transform="rotate(42 236 176)"/>
                <ellipse cx="206" cy="196" rx="14" ry="34" transform="rotate(14 206 196)"/>
              </g>
              <!-- Cobalt blue pleated fan leaf & crimson bottom bloom -->
              <path d="M168 278 C184 246 234 246 248 278 Z" fill="#2563EB"/>
              <circle cx="96" cy="248" r="22" fill="#DC2626"/>
              <circle cx="96" cy="248" r="5" fill="#FEF08A"/>
            </svg>
          </div>`;
      }
    },

    // (+2, +1) BOTTOM FAR RIGHT: Where Form Follows Function.
    {
      id: "form-follows-function",
      title: "If it ain't smooth, it ain't right",
      category: "interface",
      mixCol: 2, mixRow: 1, sortOrder: 2,
      aspect: 1.64,
      recipe: `/* Asymmetric Split Editorial Product Feature Grid */`,
      render() {
        return `
          <div class="piece-surface" style="background:#FFFFFF;color:#111;padding:7%;justify-content:space-between;">
            <div style="text-align:center;font-size:13px;font-weight:600;line-height:1.2;letter-spacing:-0.02em;">
              Where Form<br>Follows Function.
            </div>
            <div style="flex:1;margin-top:8px;display:grid;grid-template-columns:1.1fr 0.9fr;gap:10px;align-items:stretch;">
              <div style="border-radius:8px;overflow:hidden;position:relative;background:#889064;">
                <svg viewBox="0 0 160 160" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
                  <rect width="160" height="58" fill="#B9E6FE"/>
                  <rect y="58" width="160" height="102" fill="#8B9162"/>
                  <polygon points="74,58 84,58 58,160 18,160" fill="#334155"/>
                  <line x1="79" y1="58" x2="38" y2="160" stroke="#E2E8F0" stroke-width="1.2" stroke-dasharray="5 5"/>
                </svg>
              </div>
              <div style="display:flex;flex-direction:column;justify-content:space-between;font-size:6.5px;line-height:1.35;color:#52525B;">
                <div><strong style="color:#111;display:block;">Twice the Efficiency.</strong>TrekDrive doubles range across headwinds.</div>
                <div><strong style="color:#111;display:block;">Space That Breathes.</strong>Tall ceilings and modular panoramic cabin.</div>
                <div><strong style="color:#111;display:block;">Smartest Trailer.</strong>Zero-lag active torque sensing on grades.</div>
              </div>
            </div>
          </div>`;
      }
    },

    // ADDITIONAL 10 SIGNATURE PIECES COMPLETING ALL 5 LANES (5 PER CATEGORY = 25 TOTAL)
    {
      id: "mosaic-sphere",
      title: "Mosaic brand",
      category: "branding",
      mixCol: -2, mixRow: -2, sortOrder: 0,
      aspect: 1.25,
      recipe: `/* Spherical Typographic Meridians on #060606 */`,
      render() {
        return `
          <div class="piece-surface" style="background:#060606;align-items:center;justify-content:center;">
            <svg viewBox="0 0 240 240" width="76%" height="76%">
              <defs>
                <clipPath id="mos-clip"><circle cx="120" cy="120" r="88"/></clipPath>
              </defs>
              <circle cx="120" cy="120" r="88" fill="#111" stroke="#EAEAEA" stroke-width="2"/>
              <g clip-path="url(#mos-clip)" fill="#F5F5F5" font-family="var(--font-site)" font-weight="800" text-anchor="middle">
                <text x="120" y="62" font-size="22" letter-spacing="1">MOSAICMO</text>
                <text x="120" y="94" font-size="28" letter-spacing="-1">SAICMOSAI</text>
                <text x="120" y="130" font-size="32" letter-spacing="-1">CMOSAI</text>
                <text x="120" y="164" font-size="28" letter-spacing="-1">SAICMOSAI</text>
                <text x="120" y="194" font-size="22" letter-spacing="1">MOSAICMO</text>
              </g>
              <ellipse cx="120" cy="120" rx="88" ry="36" stroke="#060606" stroke-width="3" fill="none"/>
              <ellipse cx="120" cy="120" rx="46" ry="88" stroke="#060606" stroke-width="3" fill="none"/>
            </svg>
          </div>`;
      }
    },

    {
      id: "grok-poster",
      title: "A Grok Bot meetup poster",
      category: "branding",
      mixCol: -1, mixRow: -2, sortOrder: 2,
      aspect: 1.18,
      recipe: `/* Amsterdam Meetup Poster Expressive Geometry */`,
      render() {
        return `
          <div class="piece-surface keeps-blue" style="background:#070707;color:#FFFFFF;padding:8%;justify-content:space-between;">
            <div>
              <div style="font-size:15px;font-weight:650;line-height:1.15;letter-spacing:-0.02em;">Grok Bot<br>Amsterdam Meetup</div>
              <div style="font-size:12px;color:#A3A3A3;margin-top:3px;">22nd of September</div>
            </div>
            <svg viewBox="0 0 240 130" width="100%" height="58%">
              <!-- Orange circle character -->
              <circle cx="58" cy="76" r="44" fill="#FF5A1F"/>
              <rect x="44" y="54" width="6" height="18" rx="3" fill="#070707" transform="rotate(-14 47 63)"/>
              <rect x="60" y="58" width="6" height="18" rx="3" fill="#070707" transform="rotate(-14 63 67)"/>
              <!-- Amber cloud character -->
              <g fill="#FFA114">
                <circle cx="132" cy="76" r="32"/><circle cx="156" cy="64" r="28"/><circle cx="164" cy="88" r="26"/>
              </g>
              <rect x="136" y="64" width="6" height="18" rx="3" fill="#070707"/>
              <rect x="150" y="64" width="6" height="18" rx="3" fill="#070707"/>
              <!-- Sky-blue star blob -->
              <circle cx="218" cy="92" r="34" fill="#1DA1F2"/>
            </svg>
          </div>`;
      }
    },

    {
      id: "everytake-studio",
      title: "Everytake prototyping studio",
      category: "branding",
      mixCol: 0, mixRow: -2, sortOrder: 4,
      aspect: 1.56,
      recipe: `/* Cheval [data-density="studio"] Multi-Density Chrome */\n--control-sm: 28px; --shadow-edge: 0 0 0 0.5px rgba(0,0,0,0.10);`,
      render() {
        return `
          <div class="piece-surface" style="background:var(--palette-blue);padding:7% 7% 0;">
            <div style="background:#FFFFFF;border-radius:12px 12px 0 0;height:100%;padding:10px;color:#111;box-shadow:var(--shadow-float);display:flex;flex-direction:column;gap:8px;">
              <div style="display:flex;align-items:center;justify-content:space-between;font-size:8.5px;font-weight:600;border-bottom:0.5px solid rgba(0,0,0,0.08);padding-bottom:6px;">
                <span>♞ Everytake · Inbox v12</span>
                <span style="padding:2px 6px;border-radius:99px;background:#F3F3F3;">Studio</span>
              </div>
              <div style="display:grid;grid-template-columns:0.85fr 1.15fr;gap:8px;flex:1;font-size:7.5px;">
                <div style="background:#F8F8F8;border-radius:7px;padding:6px;display:flex;flex-direction:column;gap:4px;">
                  <strong style="color:#000;">Decisions</strong>
                  <span style="color:#646464;">✓ One dense list</span>
                  <span style="color:#646464;">✓ Sender avatars</span>
                  <span style="color:#646464;">✓ Unread ink dot</span>
                </div>
                <div style="background:#FAFAFA;border-radius:7px;padding:6px;border:0.5px dashed rgba(0,0,0,0.15);display:grid;grid-template-columns:1fr 1fr;gap:5px;">
                  <div style="background:#FFF;border-radius:5px;padding:5px;box-shadow:0 0 0 0.5px rgba(0,0,0,0.08);"><strong>v11</strong><br><span style="color:#777;"> Compact</span></div>
                  <div style="background:#FFF;border-radius:5px;padding:5px;box-shadow:0 0 0 1px var(--palette-blue);"><strong>v12 ★</strong><br><span style="color:#777;"> Shipped</span></div>
                </div>
              </div>
            </div>
          </div>`;
      }
    },

    {
      id: "voxel-clock",
      title: "A voxel clock in heerich.js",
      category: "animation",
      mixCol: 1, mixRow: -2, sortOrder: 4,
      aspect: 1.45,
      recipe: `/* Isometric Voxel Flip Terminal (tabular-nums) */`,
      render() {
        const now = new Date();
        const hh = String(now.getHours()).padStart(2, "0");
        const mm = String(now.getMinutes()).padStart(2, "0");
        return `
          <div class="piece-surface" style="background:linear-gradient(180deg,#DCE2E8 0%,#C8D0D8 100%);align-items:center;justify-content:center;">
            <div style="width:62%;padding:16px 14px;border-radius:16px;background:#1A1B1E;box-shadow:0 0 0 4px #D4D8DD, 0 14px 28px rgba(0,0,0,0.22);color:#F8FAFC;text-align:center;font-family:var(--font-code);">
              <div style="font-size:26px;font-weight:600;letter-spacing:0.08em;" class="tabular-nums">${hh}:${mm}</div>
              <div style="font-size:7.5px;color:#94A3B8;margin-top:4px;letter-spacing:0.14em;">HEERICH · VOXEL</div>
            </div>
          </div>`;
      }
    },

    {
      id: "seoul-type",
      title: "Typefaces of Seoul",
      category: "photo",
      mixCol: 2, mixRow: -2, sortOrder: 4,
      aspect: 0.90,
      recipe: `/* Architectural Dusk Signage Contrast */`,
      render() {
        return `
          <div class="piece-surface" style="background:#151B24;color:#F8FAFC;padding:10%;justify-content:space-between;">
            <div style="display:flex;justify-content:space-between;font-size:8px;color:#94A3B8;">
              <span>EULJIRO-3GA</span><span>37.5665° N</span>
            </div>
            <div style="border:1px solid rgba(255,255,255,0.18);border-radius:12px;padding:16px;text-align:center;background:linear-gradient(180deg,#1E293B,#0F172A);box-shadow:0 0 28px rgba(56,189,248,0.18);">
              <div style="font-size:28px;font-weight:700;letter-spacing:0.12em;color:#38BDF8;">서울활자</div>
              <div style="font-size:8.5px;color:#CBD5E1;margin-top:4px;letter-spacing:0.18em;">SEOUL FOUNDRY NO. 04</div>
            </div>
            <div style="font-size:8px;color:#64748B;">Geometric Hangul neon &amp; brushed steel</div>
          </div>`;
      }
    },

    // ROW +2: 5 "Thank you" & Cheval Milestone Engineering Pieces
    {
      id: "thanks-1400",
      title: "Thanks for 1,400",
      category: "thanks",
      mixCol: -2, mixRow: 2, sortOrder: 0,
      aspect: 1.38,
      recipe: `/* TRJN DaVinci / Calligraphic Italic Display (-0.04em tracking) */`,
      render() {
        return `
          <div class="piece-surface" style="background:#FFFFFF;padding:9%;justify-content:space-between;align-items:center;text-align:center;">
            <span style="font-size:8.5px;font-weight:600;padding:3px 9px;border-radius:99px;background:var(--pill-blue);color:var(--pill-blue-ink);">Community Milestone</span>
            <div>
              <div style="font-family:var(--font-site-highlight);font-style:italic;font-size:52px;line-height:0.95;letter-spacing:-0.04em;color:#000;">1,400</div>
              <div style="font-size:10px;color:#646464;margin-top:6px;">Thank you for building &amp; playing along</div>
            </div>
            <div style="width:100%;height:10px;border-radius:99px;background:linear-gradient(90deg,var(--palette-blue),var(--palette-blue-light),#EFEFEF);"></div>
          </div>`;
      }
    },

    {
      id: "cheval-rig-card",
      title: "Thanks for 1,200",
      category: "thanks",
      mixCol: -1, mixRow: 2, sortOrder: 1,
      aspect: 1.38,
      recipe: `/* 5-Part Articulated Cheval Horse Rig (1500ms multi-joint @keyframes) */`,
      render() {
        return `
          <div class="piece-surface" style="background:#F8F8F8;padding:9%;justify-content:space-between;align-items:center;">
            <div style="width:100%;display:flex;justify-content:space-between;font-size:8px;color:#646464;font-family:var(--font-code);">
              <span>CHEVAL RIG v4</span><span>1500ms</span>
            </div>
            <svg viewBox="0 0 25 21" width="84" height="72" fill="#000000">
              <path d="M6.4 8.2C8.7 7.6 13.8 7.6 17.5 8.5C19.4 9.0 20.4 10.5 20.1 12.8L19.4 19.2H16.8L17.2 13.8C14.4 14.3 10.5 14.3 7.8 13.6L6.4 8.2Z"/>
              <path d="M19.5 9.6C21.8 9.4 23.8 10.9 24.2 13.4C24.4 14.7 23.6 15.8 22.3 15.9C21.5 15.9 21.0 15.1 21.4 14.3C21.8 13.5 21.3 12.2 19.6 12.0Z"/>
              <path d="M6.8 9.5L4.8 4.2L2.1 6.2L1.1 4.6L5.2 1.2C6.4 0.4 7.9 0.9 8.5 2.3L10.4 8.6Z"/>
              <path d="M5.1 12.4H7.5L6.5 16.8H4.2L5.1 12.4Z"/>
              <path d="M4.2 16.8H6.4L5.6 20.1H3.3L4.2 16.8Z"/>
              <path d="M13.2 13.4H15.5L14.9 19.8H12.5L13.2 13.4Z"/>
              <circle cx="6.2" cy="12.6" r="1.3" fill="var(--palette-blue)"/>
              <circle cx="5.2" cy="16.8" r="1.1" fill="var(--palette-blue)"/>
            </svg>
            <div style="font-size:9px;color:#646464;">Thanks for 1,200 · 5-joint SVG pivot rig</div>
          </div>`;
      }
    },

    {
      id: "pixel-sky-study",
      title: "Thanks for 1,000",
      category: "thanks",
      mixCol: 0, mixRow: 2, sortOrder: 2,
      aspect: 1.38,
      recipe: `/* 5 Tones from 3 Colors via 50% 2x2 Checkerboard Dithering */\nimage-rendering: pixelated;`,
      render() {
        return `
          <div class="piece-surface" style="position:relative;">
            <canvas class="pixelated" data-tile-sky="12" width="192" height="192" style="width:100%;height:100%;display:block;"></canvas>
            <div style="position:absolute;inset:0;display:grid;place-items:center;pointer-events:none;">
              <span style="padding:6px 12px;border-radius:99px;background:#FFFFFF;box-shadow:var(--shadow-card);font-size:11px;font-weight:600;color:#000;">1,000 · 5-Tone Sky</span>
            </div>
          </div>`;
      }
    },

    {
      id: "schneider-dark",
      title: "Thanks for 500",
      category: "thanks",
      mixCol: 1, mixRow: 2, sortOrder: 3,
      aspect: 1.52,
      recipe: `/* [data-appearance="dark"] Schneider Green-Hydrogen SLD */`,
      render() {
        return `
          <div class="piece-surface" style="background:#0B1310;color:#FAFAFA;padding:8%;justify-content:space-between;font-family:var(--font-studio);">
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:8px;color:#86EFAC;">
              <span>● EcoStruxure EMS · H₂ SLD</span><span>500 Milestone</span>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;" class="tabular-nums">
              <div style="padding:8px;border-radius:8px;background:#13201B;box-shadow:inset 0 0 0 0.5px rgba(255,255,255,0.12);">
                <div style="font-size:7px;color:#9CA3AF;">UTILITY GRID</div>
                <div style="font-size:13px;font-weight:600;color:#4ADE80;">205.90 MW</div>
              </div>
              <div style="padding:8px;border-radius:8px;background:#13201B;box-shadow:inset 0 0 0 0.5px rgba(255,255,255,0.12);">
                <div style="font-size:7px;color:#9CA3AF;">SOLAR PV</div>
                <div style="font-size:13px;font-weight:600;">95.23 MW</div>
              </div>
            </div>
            <div style="padding:7px 9px;border-radius:8px;background:#13201B;display:flex;justify-content:space-between;font-size:8.5px;" class="tabular-nums">
              <span style="color:#9CA3AF;">Electrolyzer Stack A+B</span>
              <strong style="color:#4ADE80;">2,000 kg/h</strong>
            </div>
          </div>`;
      }
    },

    {
      id: "pass-128-card",
      title: "Thanks for 200 in two weeks",
      category: "thanks",
      mixCol: 2, mixRow: 2, sortOrder: 4,
      aspect: 1.24,
      recipe: `/* Perforated Visitor Pass No. 128 Radial Mask */`,
      render() {
        return `
          <div class="piece-surface" style="background:var(--palette-blue-light);align-items:center;justify-content:center;padding:10%;">
            <div style="width:74%;background:#FFFFFF;border-radius:6px;padding:10px;box-shadow:0 10px 24px rgba(0,0,0,0.14);color:#000;">
              <div style="display:flex;justify-content:space-between;font-size:7.5px;font-weight:600;margin-bottom:6px;">
                <span>Visitor pass</span><span>No. 128</span>
              </div>
              <div style="width:100%;aspect-ratio:1.35/1;overflow:hidden;margin-bottom:6px;">
                <canvas class="pixelated" data-tile-sky="8" width="128" height="128" style="width:100%;height:100%;display:block;"></canvas>
              </div>
              <div style="font-size:9px;font-weight:600;">Andreas Visitor</div>
              <div style="font-size:7px;color:#646464;">Pass ID · D2PK-ZTAU</div>
            </div>
          </div>`;
      }
    }
  ];

  // Lookup structures for Mix (5x5 toroidal grid) & Sort (5 category swimlanes x 5 pieces)
  const MIX_COLS = 5;
  const MIX_ROWS = 5;
  const mixLookup = new Map();
  PIECES.forEach((p, idx) => {
    p.index = idx;
    const cx = ((p.mixCol % MIX_COLS) + MIX_COLS) % MIX_COLS;
    const cy = ((p.mixRow % MIX_ROWS) + MIX_ROWS) % MIX_ROWS;
    mixLookup.set(`${cx},${cy}`, p);
  });

  const lanesPieces = CATEGORIES.map((cat) =>
    PIECES.filter((p) => p.category === cat.id).sort((a, b) => a.sortOrder - b.sortOrder)
  );

  function posMod(n, m) {
    return ((n % m) + m) % m;
  }

  /* ------------------------------------------------------------------------
     4. VIEW A: INFINITE 2D TOROIDAL PAN, THROW, PARALLAX & PING-PONG ENGINE
     ------------------------------------------------------------------------ */
  const stageEl = document.getElementById("play-stage");
  const sectionEl = document.getElementById("play-section");
  const tilesLayerEl = document.getElementById("play-tiles-layer");
  const lanesLayerEl = document.getElementById("play-lanes-layer");
  const focusLayerEl = document.getElementById("play-focus-layer");
  const dockEl = document.getElementById("play-layout-dock");
  const hoverSlots = [
    { box: document.getElementById("play-hover-0"), cap: document.getElementById("play-caption-0"), cellKey: null },
    { box: document.getElementById("play-hover-1"), cap: document.getElementById("play-caption-1"), cellKey: null }
  ];
  let activeHoverSlot = 0;
  let hoveredCellKey = null;

  const wall = {
    mode: "cloud", // "cloud" (Mix) | "grid" (Sort)
    vpW: 1440,
    vpH: 856,
    tile: 320,
    gap: 52,
    step: 372,
    radius: 28,
    band: 56,
    rowStep: 428,
    gutter: 88,

    // Camera offset (x, y) & smoothed target (tx, ty)
    x: 0,
    y: 0,
    tx: 0,
    ty: 0,

    // Pointer drag & velocity throw state
    pointerDown: false,
    pointerId: null,
    dragging: false,
    suppressClickUntil: 0,
    startPX: 0,
    startPY: 0,
    startTX: 0,
    startTY: 0,
    samples: [],

    throwActive: false,
    throwStartT: 0,
    throwDur: 900,
    throwBaseX: 0,
    throwBaseY: 0,
    throwDX: 0,
    throwDY: 0,

    lastFrameT: performance.now(),
    activeCells: new Map(), // cellKey -> { node, art, piece, screenX, screenY }
    nodePool: [],
    activeLaneHeaders: new Map(),
    focusButtons: []
  };

  // Exact Play v17 responsive grid breakpoint function fe(width)
  function computeGridMetrics(w, h) {
    wall.vpW = Math.max(320, w);
    wall.vpH = Math.max(420, h);
    if (w <= 480) {
      wall.tile = 168; wall.gap = 24; wall.radius = 28; wall.band = 40;
    } else if (w <= 810) {
      wall.tile = 232; wall.gap = 36; wall.radius = 28; wall.band = 48;
    } else if (w >= 1600) {
      wall.tile = 400; wall.gap = 64; wall.radius = 28; wall.band = 64;
    } else {
      wall.tile = 320; wall.gap = 52; wall.radius = 28; wall.band = 56;
    }
    wall.step = wall.tile + wall.gap;
    wall.rowStep = wall.tile + wall.band + Math.round(wall.gap * 0.98);
    if (w > 810 && w < 1600) {
      wall.rowStep = 428; // Exact Play v17 desktop Sort row pitch
    }
    const margin = Math.min(88, Math.max(20, w * 0.061));
    wall.gutter = Math.max(margin, (w - 1264) / 2);

    const frameEl = document.getElementById("view-wall");
    if (frameEl) {
      frameEl.style.setProperty("--tile", `${wall.tile}px`);
      frameEl.style.setProperty("--gap", `${wall.gap}px`);
      frameEl.style.setProperty("--radius", `${wall.radius}px`);
      frameEl.style.setProperty("--band", `${wall.band}px`);
      frameEl.style.setProperty("--play-gutter", `${wall.gutter.toFixed(1)}px`);
    }
  }

  function resetCameraForMode(mode, instant) {
    wall.throwActive = false;
    if (mode === "cloud") {
      // Piece (0, 0) dead-center in viewport matching av-01-play-mix-wall.png!
      wall.tx = (wall.vpW - wall.tile) * 0.5;
      wall.ty = (wall.vpH - wall.tile) * 0.5;
    } else {
      // Sort mode aligned at left gutter & top nav clearance matching av-02-play-sort-lanes.png!
      wall.tx = wall.gutter;
      wall.ty = wall.vpW <= 810 ? 74 : 92;
    }
    if (instant) {
      wall.x = wall.tx;
      wall.y = wall.ty;
    }
  }

  function acquireTileNode(piece) {
    let entry = wall.nodePool.pop();
    if (!entry) {
      const node = document.createElement("div");
      node.className = "play-tile";
      const art = document.createElement("div");
      art.className = "play-tile__art";
      node.appendChild(art);
      entry = { node, art, renderedId: null };
    }
    if (entry.renderedId !== piece.id) {
      entry.art.innerHTML = piece.render(false);
      entry.renderedId = piece.id;
      entry.node.dataset.pieceId = piece.id;
      // Paint any procedural sky canvas inside this tile immediately
      const skyC = entry.art.querySelector("canvas[data-tile-sky]");
      if (skyC) {
        const pal = INK_PALETTES[currentInk] || INK_PALETTES.blue;
        const n = Number(skyC.dataset.tileSky) || 12;
        paintFiveToneSkyCanvas(skyC, n, n, passSkySeed + n, pal);
      }
    }
    return entry;
  }

  function clearAllVisibleCells() {
    wall.activeCells.forEach((cell) => {
      cell.node.remove();
      wall.nodePool.push({ node: cell.node, art: cell.art, renderedId: cell.piece.id });
    });
    wall.activeCells.clear();
    wall.activeLaneHeaders.forEach((el) => el.remove());
    wall.activeLaneHeaders.clear();
  }

  // Build 25 keyboard-focusable buttons for Screen Reader & Tab Focus Ring + Auto-Pan!
  function buildAccessibilityFocusProxies() {
    focusLayerEl.innerHTML = "";
    wall.focusButtons = PIECES.map((piece, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "play-piece-focus";
      btn.dataset.pieceIndex = String(i);
      btn.setAttribute("aria-label", `Open ${piece.title}`);
      btn.innerHTML = `<span class="play-caption">${piece.title}</span>`;

      btn.addEventListener("focus", () => {
        autoPanPieceIntoSafeViewport(piece);
      });

      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const pos = findNearestScreenInstanceOfPiece(piece);
        openLightboxForPiece(piece, pos.node, pos.x, pos.y);
      });

      focusLayerEl.appendChild(btn);
      return btn;
    });
  }

  function findNearestScreenInstanceOfPiece(piece) {
    let best = null;
    let bestDist = Infinity;
    const cx = wall.vpW * 0.5;
    const cy = wall.vpH * 0.5;
    wall.activeCells.forEach((cell) => {
      if (cell.piece.id === piece.id) {
        const d = Math.hypot(cell.screenX + wall.tile * 0.5 - cx, cell.screenY + wall.tile * 0.5 - cy);
        if (d < bestDist) {
          bestDist = d;
          best = { node: cell.node, x: cell.screenX, y: cell.screenY };
        }
      }
    });
    if (best) return best;
    return { node: null, x: (wall.vpW - wall.tile) * 0.5, y: (wall.vpH - wall.tile) * 0.5 };
  }

  // Play v17 H() Auto-Pan when keyboard focus approaches 24px X or 96px Y safe margins
  function autoPanPieceIntoSafeViewport(piece) {
    const inst = findNearestScreenInstanceOfPiece(piece);
    const padX = 24;
    const padY = 96;
    let dx = 0;
    let dy = 0;
    if (inst.x < padX) dx = padX - inst.x;
    else if (inst.x + wall.tile > wall.vpW - padX) dx = (wall.vpW - padX) - (inst.x + wall.tile);

    if (inst.y < padY) dy = padY - inst.y;
    else if (inst.y + wall.tile > wall.vpH - padY) dy = (wall.vpH - padY) - (inst.y + wall.tile);

    if (dx !== 0 || dy !== 0) {
      wall.throwActive = false;
      wall.tx += dx;
      wall.ty += dy;
    }
  }

  // Rounded-corner Euclidean hit testing Rt(px, py, tileX, tileY)
  function hitTestRoundedTile(px, py, tx, ty) {
    const half = wall.tile * 0.5;
    const cx = tx + half;
    const cy = ty + half;
    const corner = wall.radius;
    const qx = Math.max(0, Math.abs(px - cx) - half + corner);
    const qy = Math.max(0, Math.abs(py - cy) - half + corner);
    return Math.hypot(qx, qy) <= corner;
  }

  function findCellAtStagePoint(px, py) {
    let hit = null;
    wall.activeCells.forEach((cell, key) => {
      if (
        px >= cell.screenX &&
        px <= cell.screenX + wall.tile &&
        py >= cell.screenY &&
        py <= cell.screenY + wall.tile &&
        hitTestRoundedTile(px, py, cell.screenX, cell.screenY)
      ) {
        hit = { key, cell };
      }
    });
    return hit;
  }

  // Dual-slot ping-pong caption scrim update
  function setHoveredCell(hit) {
    const nextKey = hit ? hit.key : null;
    if (nextKey === hoveredCellKey) return;
    hoveredCellKey = nextKey;

    const prevSlot = hoverSlots[activeHoverSlot];
    prevSlot.box.dataset.on = "false";

    if (hit) {
      activeHoverSlot = 1 - activeHoverSlot;
      const nextSlot = hoverSlots[activeHoverSlot];
      nextSlot.cellKey = hit.key;
      nextSlot.cap.textContent = hit.cell.piece.title;
      nextSlot.box.style.transform = `translate3d(${hit.cell.screenX.toFixed(1)}px, ${hit.cell.screenY.toFixed(1)}px, 0)`;
      nextSlot.box.dataset.on = "true";
    }
  }

  // Core 60-120fps Spatial Render Pass (Toroidal Virtual Pool + 4% Window Parallax)
  function renderSpatialWall(dealStagger) {
    const margin = wall.tile + 40;
    const neededKeys = new Set();

    if (wall.mode === "cloud") {
      // Mix mode: 2D infinite toroidal grid
      const minCol = Math.floor((-margin - wall.x) / wall.step);
      const maxCol = Math.ceil((wall.vpW + margin - wall.x) / wall.step);
      const minRow = Math.floor((-margin - wall.y) / wall.step);
      const maxRow = Math.ceil((wall.vpH + margin - wall.y) / wall.step);

      for (let r = minRow; r <= maxRow; r++) {
        for (let c = minCol; c <= maxCol; c++) {
          const sx = wall.x + c * wall.step;
          const sy = wall.y + r * wall.step;
          if (sx + wall.tile < -margin || sx > wall.vpW + margin || sy + wall.tile < -margin || sy > wall.vpH + margin) {
            continue;
          }
          const key = `m:${c},${r}`;
          neededKeys.add(key);
          const piece = mixLookup.get(`${posMod(c, MIX_COLS)},${posMod(r, MIX_ROWS)}`) || PIECES[0];
          upsertVisibleCell(key, piece, sx, sy, dealStagger);
        }
      }
    } else {
      // Sort mode: 5 horizontal infinite category swimlanes wrapping infinitely in X and Y!
      const minCol = Math.floor((-margin - wall.x) / wall.step);
      const maxCol = Math.ceil((wall.vpW + margin - wall.x) / wall.step);
      const minBand = Math.floor((-margin - wall.y) / wall.rowStep);
      const maxBand = Math.ceil((wall.vpH + margin - wall.y) / wall.rowStep);

      const neededBands = new Set();

      for (let b = minBand; b <= maxBand; b++) {
        const bandY = wall.y + b * wall.rowStep;
        const tileY = bandY + wall.band;
        if (bandY + wall.rowStep < -margin || bandY > wall.vpH + margin) continue;

        const laneIdx = posMod(b, CATEGORIES.length);
        const cat = CATEGORIES[laneIdx];
        const rowList = lanesPieces[laneIdx];
        const bKey = `b:${b}`;
        neededBands.add(bKey);

        let headerEl = wall.activeLaneHeaders.get(bKey);
        if (!headerEl) {
          headerEl = document.createElement("span");
          headerEl.className = "play-kind";
          headerEl.dataset.kind = cat.id;
          headerEl.innerHTML = `<span class="play-kind__name">${cat.label}</span><span class="play-kind__count">${cat.totalCount} pieces</span>`;
          lanesLayerEl.appendChild(headerEl);
          wall.activeLaneHeaders.set(bKey, headerEl);
        }
        headerEl.style.transform = `translate3d(0px, ${bandY.toFixed(1)}px, 0)`;

        for (let c = minCol; c <= maxCol; c++) {
          const sx = wall.x + c * wall.step;
          if (sx + wall.tile < -margin || sx > wall.vpW + margin) continue;
          const key = `s:${c},${b}`;
          neededKeys.add(key);
          const piece = rowList[posMod(c, rowList.length)];
          upsertVisibleCell(key, piece, sx, tileY, dealStagger);
        }
      }

      wall.activeLaneHeaders.forEach((el, bKey) => {
        if (!neededBands.has(bKey)) {
          el.remove();
          wall.activeLaneHeaders.delete(bKey);
        }
      });
    }

    // Recycle off-screen cells back to object pool
    wall.activeCells.forEach((cell, key) => {
      if (!neededKeys.has(key)) {
        cell.node.remove();
        wall.nodePool.push({ node: cell.node, art: cell.art, renderedId: cell.piece.id });
        wall.activeCells.delete(key);
      }
    });

    // Keep ping-pong hover caption locked to moving tile coordinates
    hoverSlots.forEach((slot) => {
      if (slot.cellKey && wall.activeCells.has(slot.cellKey)) {
        const c = wall.activeCells.get(slot.cellKey);
        slot.box.style.transform = `translate3d(${c.screenX.toFixed(1)}px, ${c.screenY.toFixed(1)}px, 0)`;
      } else if (slot.box.dataset.on === "true") {
        slot.box.dataset.on = "false";
      }
    });

    // Sync keyboard focus proxies to nearest visible instance of each piece
    const focusedEl = document.activeElement;
    if (focusedEl && focusedEl.classList.contains("play-piece-focus")) {
      const idx = Number(focusedEl.dataset.pieceIndex);
      const p = PIECES[idx];
      if (p) {
        const pos = findNearestScreenInstanceOfPiece(p);
        focusedEl.style.transform = `translate3d(${pos.x.toFixed(1)}px, ${pos.y.toFixed(1)}px, 0)`;
      }
    }
  }

  function upsertVisibleCell(key, piece, sx, sy, dealStagger) {
    let cell = wall.activeCells.get(key);
    if (!cell) {
      const entry = acquireTileNode(piece);
      cell = {
        node: entry.node,
        art: entry.art,
        piece,
        screenX: sx,
        screenY: sy
      };
      tilesLayerEl.appendChild(cell.node);
      wall.activeCells.set(key, cell);

      if (dealStagger) {
        const dist = Math.hypot(sx + wall.tile * 0.5 - wall.vpW * 0.5, sy + wall.tile * 0.5 - wall.vpH * 0.5);
        const delay = Math.min(340, Math.round((dist / 260) * 65));
        cell.node.style.opacity = "0";
        window.setTimeout(() => {
          cell.node.style.opacity = "1";
        }, 40 + delay);
      } else {
        cell.node.style.opacity = "1";
      }
    } else if (cell.piece.id !== piece.id) {
      cell.piece = piece;
      cell.art.innerHTML = piece.render(false);
      cell.node.dataset.pieceId = piece.id;
    }

    cell.screenX = sx;
    cell.screenY = sy;
    cell.node.style.transform = `translate3d(${sx.toFixed(2)}px, ${sy.toFixed(2)}px, 0)`;

    // 4% (+/-12.8px on 320px) viewport-center spatial window parallax!
    const halfW = wall.vpW * 0.5;
    const halfH = wall.vpH * 0.5;
    const nx = Math.max(-1, Math.min(1, (sx + wall.tile * 0.5 - halfW) / Math.max(1, halfW)));
    const ny = Math.max(-1, Math.min(1, (sy + wall.tile * 0.5 - halfH) / Math.max(1, halfH)));
    const maxShift = wall.tile * 0.04;
    const px = -nx * maxShift;
    const py = -ny * maxShift;
    cell.art.style.transform = `translate3d(${px.toFixed(2)}px, ${py.toFixed(2)}px, 0)`;
  }

  // Main requestAnimationFrame loop (0.12 smooth frame lerp + 900ms cubic-out velocity throw)
  function tickWall(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - wall.lastFrameT) / 1000));
    wall.lastFrameT = now;

    const bodyView = document.body.dataset.activeView;
    if (bodyView === "wall") {
      if (wall.throwActive) {
        const t = Math.min(1, (now - wall.throwStartT) / wall.throwDur);
        const easeOutCubic = 1 - Math.pow(1 - t, 3);
        wall.tx = wall.throwBaseX + wall.throwDX * easeOutCubic;
        wall.ty = wall.throwBaseY + wall.throwDY * easeOutCubic;
        if (t >= 1) wall.throwActive = false;
      }

      // Play v17 Qe = 0.12 frame-rate-independent lerp
      const alpha = 1 - Math.pow(1 - 0.12, dt * 60);
      const dx = wall.tx - wall.x;
      const dy = wall.ty - wall.y;

      if (Math.abs(dx) > 0.04 || Math.abs(dy) > 0.04) {
        wall.x += dx * alpha;
        wall.y += dy * alpha;
        renderSpatialWall(false);
      } else if (dx !== 0 || dy !== 0) {
        wall.x = wall.tx;
        wall.y = wall.ty;
        renderSpatialWall(false);
      }
    }

    requestAnimationFrame(tickWall);
  }

  /* ------------------------------------------------------------------------
     5. POINTER DRAG, INERTIAL THROW, 2D WHEEL & KEYBOARD PAN HANDLERS
     ------------------------------------------------------------------------ */
  function bindStageInputs() {
    if (!stageEl) return;

    stageEl.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      wall.pointerDown = true;
      wall.pointerId = e.pointerId;
      wall.dragging = false;
      wall.throwActive = false;
      wall.startPX = e.clientX;
      wall.startPY = e.clientY;
      wall.startTX = wall.tx;
      wall.startTY = wall.ty;
      wall.samples = [{ x: e.clientX, y: e.clientY, t: performance.now() }];
    });

    stageEl.addEventListener("pointermove", (e) => {
      const rect = stageEl.getBoundingClientRect();
      const lx = e.clientX - rect.left;
      const ly = e.clientY - rect.top;

      if (!wall.pointerDown || e.pointerId !== wall.pointerId) {
        if (e.pointerType !== "touch") {
          setHoveredCell(findCellAtStagePoint(lx, ly));
        }
        return;
      }

      const dx = e.clientX - wall.startPX;
      const dy = e.clientY - wall.startPY;

      if (!wall.dragging && Math.hypot(dx, dy) > 6) {
        wall.dragging = true;
        stageEl.dataset.dragging = "";
        setHoveredCell(null);
        try {
          stageEl.setPointerCapture(e.pointerId);
        } catch (_) {}
      }

      if (wall.dragging) {
        wall.tx = wall.startTX + dx;
        wall.ty = wall.startTY + dy;
        const now = performance.now();
        wall.samples.push({ x: e.clientX, y: e.clientY, t: now });
        while (wall.samples.length > 2 && now - wall.samples[0].t > 105) {
          wall.samples.shift();
        }
      }
    });

    function finishPointer(e) {
      if (!wall.pointerDown || e.pointerId !== wall.pointerId) return;
      const wasDragging = wall.dragging;
      wall.pointerDown = false;
      wall.dragging = false;
      delete stageEl.dataset.dragging;
      try {
        if (stageEl.hasPointerCapture(e.pointerId)) {
          stageEl.releasePointerCapture(e.pointerId);
        }
      } catch (_) {}

      if (wasDragging) {
        wall.suppressClickUntil = performance.now() + 80;
        const now = performance.now();
        wall.samples.push({ x: e.clientX, y: e.clientY, t: now });
        while (wall.samples.length > 2 && now - wall.samples[0].t > 105) {
          wall.samples.shift();
        }
        const first = wall.samples[0];
        const last = wall.samples[wall.samples.length - 1];
        const elapsed = (last.t - first.t) / 1000;
        if (elapsed > 0.008) {
          let vx = (last.x - first.x) / elapsed;
          let vy = (last.y - first.y) / elapsed;
          const speed = Math.hypot(vx, vy);
          if (speed >= 40) {
            const clamped = Math.min(4000, speed);
            const scale = clamped / speed;
            vx *= scale;
            vy *= scale;
            wall.throwActive = true;
            wall.throwStartT = now;
            wall.throwBaseX = wall.tx;
            wall.throwBaseY = wall.ty;
            // Integral of cubic ease-out velocity throw: 0.3 * v
            wall.throwDX = vx * 0.30;
            wall.throwDY = vy * 0.30;
          }
        }
      }
    }

    stageEl.addEventListener("pointerup", finishPointer);
    stageEl.addEventListener("pointercancel", finishPointer);
    stageEl.addEventListener("pointerleave", () => {
      if (!wall.dragging) setHoveredCell(null);
    });

    // Tile click -> Rounded-corner Euclidean hit check -> Open 17-Keyframe FLIP Lightbox!
    stageEl.addEventListener("click", (e) => {
      if (performance.now() < wall.suppressClickUntil) return;
      const rect = stageEl.getBoundingClientRect();
      const hit = findCellAtStagePoint(e.clientX - rect.left, e.clientY - rect.top);
      if (hit) {
        openLightboxForPiece(hit.cell.piece, hit.cell.node, hit.cell.screenX, hit.cell.screenY);
      }
    });

    // 2D Wheel / Trackpad Pan (0.8x multiplier)
    stageEl.addEventListener(
      "wheel",
      (e) => {
        if (!document.getElementById("play-lightbox").hidden) return;
        e.preventDefault();
        const unit = e.deltaMode === 1 ? 16 : 1;
        wall.throwActive = false;
        wall.tx -= e.deltaX * unit * 0.8;
        wall.ty -= e.deltaY * unit * 0.8;
      },
      { passive: false }
    );

    // Keyboard Arrow-Key Pan (+/-120px)
    window.addEventListener("keydown", (e) => {
      if (document.body.dataset.activeView !== "wall") return;
      if (!document.getElementById("play-lightbox").hidden) return;
      if (!document.getElementById("pass-modal").hidden) return;
      const tag = document.activeElement ? document.activeElement.tagName : "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      const step = 120;
      if (e.key === "ArrowLeft") {
        e.preventDefault(); wall.throwActive = false; wall.tx += step;
      } else if (e.key === "ArrowRight") {
        e.preventDefault(); wall.throwActive = false; wall.tx -= step;
      } else if (e.key === "ArrowUp") {
        e.preventDefault(); wall.throwActive = false; wall.ty += step;
      } else if (e.key === "ArrowDown") {
        e.preventDefault(); wall.throwActive = false; wall.ty -= step;
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. MIX / SORT DOCK MODE SWITCHER (320ms cubic-bezier(0.34, 1.36, 0.64, 1))
     ------------------------------------------------------------------------ */
  function setWallLayoutMode(nextMode) {
    if (nextMode !== "cloud" && nextMode !== "grid") return;
    if (wall.mode === nextMode) return;
    wall.mode = nextMode;

    sectionEl.dataset.mode = nextMode;
    dockEl.dataset.mode = nextMode;
    document.getElementById("btn-mode-mix").setAttribute("aria-pressed", String(nextMode === "cloud"));
    document.getElementById("btn-mode-sort").setAttribute("aria-pressed", String(nextMode === "grid"));
    setHoveredCell(null);

    // 140ms fade-out then radial center-out staggered deal entrance!
    tilesLayerEl.style.transition = "opacity 140ms ease-out";
    tilesLayerEl.style.opacity = "0";
    window.setTimeout(() => {
      clearAllVisibleCells();
      resetCameraForMode(nextMode, true);
      renderSpatialWall(true);
      tilesLayerEl.style.opacity = "1";
    }, 140);
  }

  /* ------------------------------------------------------------------------
     7. 17-KEYFRAME ANALYTIC clip-path: inset(... round 28/R px) + scale FLIP
     ------------------------------------------------------------------------ */
  const lbEl = document.getElementById("play-lightbox");
  const lbBackdrop = document.getElementById("lightbox-backdrop");
  const lbMedia = document.getElementById("lightbox-media");
  const lbStage = document.getElementById("lightbox-stage");
  const lbWords = document.getElementById("lightbox-words");
  const lbTitle = document.getElementById("lightbox-title");
  const lbBadge = document.getElementById("lightbox-badge");
  const lbRecipeBtn = document.getElementById("lightbox-recipe-btn");
  const lbRecipePanel = document.getElementById("lightbox-recipe-panel");
  const lbRecipeCode = document.getElementById("lightbox-recipe-code");

  const flipState = {
    open: false,
    closing: false,
    piece: null,
    originNode: null,
    growAnim: null,
    fadeAnim: null,
    targetBox: null
  };

  // Play v17 Oe(aspect, room) target lightbox framing math
  function computeLightboxTargetFrame(aspect) {
    const W = wall.vpW;
    const H = wall.vpH;
    const mobile = W <= 810;
    const topClear = mobile ? 92 : 116;
    const bottomClear = mobile ? 104 : 116;
    const sidePad = mobile ? 32 : 176;

    const availW = Math.max(240, Math.min(W - sidePad, 960));
    const availH = Math.max(220, H - topClear - bottomClear);

    let width = Math.min(availW, availH * aspect);
    let height = width / aspect;
    if (height > availH) {
      height = availH;
      width = height * aspect;
    }

    const left = (W - width) * 0.5;
    const top = topClear + Math.max(0, (availH - height) * 0.35);
    return { left, top, width, height };
  }

  // Exact 17-Keyframe Distortion-Free Analytic clip-path + uniform cover scale trajectory
  function build17FlipKeyframes(fromRect, targetRect, reverse) {
    const frames = [];
    const corner = wall.radius; // 28px

    for (let step = 0; step <= 16; step++) {
      const rawT = step / 16;
      const t = reverse ? 1 - rawT : rawT;

      // Visual clipped window dimensions & center at progress t
      const visW = fromRect.width + (targetRect.width - fromRect.width) * t;
      const visH = fromRect.height + (targetRect.height - fromRect.height) * t;
      const cx = (fromRect.left + fromRect.width * 0.5) + ((targetRect.left + targetRect.width * 0.5) - (fromRect.left + fromRect.width * 0.5)) * t;
      const cy = (fromRect.top + fromRect.height * 0.5) + ((targetRect.top + targetRect.height * 0.5) - (fromRect.top + fromRect.height * 0.5)) * t;

      // Uniform cover scale R so unclipped targetBox (targetW x targetH) covers (visW x visH) with zero aspect warp
      const R = Math.max(visW / targetRect.width, visH / targetRect.height);
      const scaledW = targetRect.width * R;
      const scaledH = targetRect.height * R;

      // Top-left translation of the scaled element
      const dx = cx - scaledW * 0.5;
      const dy = cy - scaledH * 0.5;

      // Symmetric inset crop in unscaled element px, with inverse corner radius 28 / R!
      const cropX = Math.max(0, (scaledW - visW) * 0.5) / R;
      const cropY = Math.max(0, (scaledH - visH) * 0.5) / R;
      const invRadius = corner / R;

      frames.push({
        offset: rawT,
        transform: `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0) scale(${R.toFixed(4)})`,
        clipPath: `inset(${cropY.toFixed(2)}px ${cropX.toFixed(2)}px ${cropY.toFixed(2)}px ${cropX.toFixed(2)}px round ${invRadius.toFixed(2)}px)`
      });
    }
    return frames;
  }

  function wireLiveLightboxPieceInteractions(container, piece) {
    // Paint any sky canvas inside lightbox
    const skyC = container.querySelector("canvas[data-tile-sky]");
    if (skyC) {
      const pal = INK_PALETTES[currentInk] || INK_PALETTES.blue;
      const n = Number(skyC.dataset.tileSky) || 12;
      paintFiveToneSkyCanvas(skyC, n, n, passSkySeed + n, pal);
      skyC.style.cursor = "pointer";
      skyC.title = "Click to re-seed 5-tone pixel sky";
      skyC.addEventListener("click", () => {
        passSkySeed = (passSkySeed + 17) % 999 + 1;
        repaintAllSkies();
        showToast("Reseeded 5-tone dithered pixel sky");
      });
    }

    // 1. Gridd interactive derivative cells + Take over toggle
    const griddBtn = container.querySelector("[data-gridd-btn='takeover']");
    const griddMatrix = container.querySelector("[data-gridd-matrix]");
    if (griddMatrix) {
      let manual = false;
      if (griddBtn) {
        griddBtn.addEventListener("click", () => {
          manual = !manual;
          griddBtn.dataset.manual = String(manual);
          griddBtn.textContent = manual ? "✓ Manual control — click any cell" : "✎ Take over";
        });
      }
      griddMatrix.querySelectorAll(".gridd-cell").forEach((cell) => {
        cell.addEventListener("click", () => {
          const next = (Number(cell.dataset.glyph || 0) + 1) % (GRIDD_GLYPHS.length + 1);
          cell.dataset.glyph = String(next);
          cell.innerHTML = next ? GRIDD_GLYPHS[next - 1] : "";
        });
      });
    }

    // 2. Portfolio savings slider & Money/Carbon toggle
    const svRange = container.querySelector("[data-sv-range]");
    if (svRange) {
      let mode = "money";
      const out = container.querySelector("[data-sv-out]");
      const low = container.querySelector("[data-sv-low]");
      const mid = container.querySelector("[data-sv-mid]");
      const floor = container.querySelector("[data-sv-floor]");
      const updateSv = () => {
        const pct = Number(svRange.value);
        const factor = pct / 30;
        if (mode === "money") {
          const l = (4.9 * factor).toFixed(1);
          const h = (9.8 * factor).toFixed(1);
          const m = (7.3 * factor).toFixed(1);
          out.textContent = `€${l}k – €${h}k`;
          low.innerHTML = `<strong style="color:#111">€${l}k</strong> Low`;
          mid.innerHTML = `<strong style="color:#111">€${m}k</strong> Midpoint (${pct}%)`;
        } else {
          const l = (18.4 * factor).toFixed(1);
          const h = (36.8 * factor).toFixed(1);
          const m = (27.6 * factor).toFixed(1);
          out.textContent = `${l}t – ${h}t CO₂`;
          low.innerHTML = `<strong style="color:#111">${l}t</strong> Low`;
          mid.innerHTML = `<strong style="color:#111">${m}t</strong> Midpoint (${pct}%)`;
        }
        if (floor) floor.setAttribute("fill-opacity", String(Math.min(0.75, 0.15 + pct / 90)));
      };
      svRange.addEventListener("input", updateSv);
      container.querySelectorAll("[data-sv-mode]").forEach((b) => {
        b.addEventListener("click", () => {
          mode = b.dataset.svMode;
          container.querySelectorAll("[data-sv-mode]").forEach((x) => x.classList.toggle("is-on", x === b));
          updateSv();
        });
      });
    }

    // 3. Dog personality slider inside lightbox
    const dgRange = container.querySelector("[data-dg-range]");
    if (dgRange) {
      const ear = container.querySelector("[data-dg-ear]");
      const label = container.querySelector("[data-dg-label]");
      dgRange.addEventListener("input", () => {
        const v = Number(dgRange.value);
        const angle = -24 + (v / 100) * 44;
        if (ear) ear.setAttribute("transform", `rotate(${angle.toFixed(1)} 67 40)`);
        if (label) label.textContent = v < 33 ? "SHY" : v > 67 ? "ZOOMIES!" : "NORMAL";
      });
    }

    // 4. Cursor Cafe JSON generator button
    const curBtn = container.querySelector("[data-cur-gen]");
    const curPre = container.querySelector("[data-cur-pre]");
    if (curBtn && curPre) {
      const menus = [
        `{\n  "tea": { "hojicha_oat": "hot", "yuzu_spritz": "iced" },\n  "filter": ["ethiopia_washed", "gesha_v60"]\n}`,
        `{\n  "espresso": { "double_ristretto": "36g", "cortado": "oat" },\n  "pastry": "cardamom_bun_warm"\n}`,
        `{\n  "tea": { "iced_peach_tea": "iced", "ginger_lemon": ["hot", "iced"] },\n  "espresso": ["cortado", "flat_white"]\n}`
      ];
      let mIdx = 0;
      curBtn.addEventListener("click", () => {
        curPre.textContent = menus[mIdx % menus.length];
        mIdx++;
      });
    }
  }

  function openLightboxForPiece(piece, originNode, screenX, screenY) {
    if (flipState.open && !flipState.closing) return;
    setHoveredCell(null);

    const catObj = CATEGORIES.find((c) => c.id === piece.category) || CATEGORIES[0];
    const target = computeLightboxTargetFrame(piece.aspect || 1.35);
    const fromRect = {
      left: screenX,
      top: screenY,
      width: wall.tile,
      height: wall.tile
    };

    flipState.open = true;
    flipState.closing = false;
    flipState.piece = piece;
    flipState.originNode = originNode;
    flipState.targetBox = target;

    // Populate Lightbox DOM
    lbEl.hidden = false;
    lbEl.dataset.landed = "false";
    lbMedia.style.width = `${target.width.toFixed(1)}px`;
    lbMedia.style.height = `${target.height.toFixed(1)}px`;
    lbStage.innerHTML = piece.render(true);
    wireLiveLightboxPieceInteractions(lbStage, piece);

    lbTitle.textContent = piece.title;
    lbBadge.textContent = catObj.label;

    lbWords.style.left = `${target.left.toFixed(1)}px`;
    lbWords.style.top = `${(target.top + target.height + 16).toFixed(1)}px`;
    lbWords.style.width = `${target.width.toFixed(1)}px`;

    lbRecipePanel.hidden = true;
    lbRecipeBtn.setAttribute("aria-expanded", "false");
    lbRecipeCode.textContent =
`${piece.recipe}

/* 17-Keyframe Analytic Inverse-Radius FLIP (Play v17 ee()) */
/* Tile: ${Math.round(fromRect.width)}x${Math.round(fromRect.height)} @ (${Math.round(fromRect.left)}, ${Math.round(fromRect.top)}) -> Target: ${Math.round(target.width)}x${Math.round(target.height)} */
element.animate(keyframes17, {
  duration: 520,
  easing: "cubic-bezier(0.23, 1, 0.32, 1)",
  fill: "forwards"
});`;

    if (flipState.growAnim) flipState.growAnim.cancel();
    if (flipState.fadeAnim) flipState.fadeAnim.cancel();

    const keyframes = build17FlipKeyframes(fromRect, target, false);
    flipState.growAnim = lbMedia.animate(keyframes, {
      duration: 520,
      easing: "cubic-bezier(0.23, 1, 0.32, 1)",
      fill: "forwards"
    });
    flipState.fadeAnim = lbBackdrop.animate(
      [{ opacity: 0 }, { opacity: 1 }],
      { duration: 364, easing: "ease-out", fill: "forwards" }
    );

    flipState.growAnim.onfinish = () => {
      if (!flipState.closing) {
        lbEl.dataset.landed = "true";
        document.getElementById("lightbox-close").focus({ preventScroll: true });
      }
    };
  }

  function closeLightbox() {
    if (!flipState.open || flipState.closing) return;
    flipState.closing = true;
    lbEl.dataset.landed = "false";

    // Mid-flight interruptible reversal if still opening!
    if (flipState.growAnim && flipState.growAnim.playState === "running") {
      flipState.growAnim.playbackRate = -(520 / 340);
      if (flipState.fadeAnim) flipState.fadeAnim.playbackRate = -(364 / 240);
      flipState.growAnim.onfinish = finalizeCloseLightbox;
      return;
    }

    const pos = flipState.piece
      ? findNearestScreenInstanceOfPiece(flipState.piece)
      : { x: (wall.vpW - wall.tile) * 0.5, y: (wall.vpH - wall.tile) * 0.5 };

    const backRect = {
      left: pos.x,
      top: pos.y,
      width: wall.tile,
      height: wall.tile
    };

    const reverseFrames = build17FlipKeyframes(backRect, flipState.targetBox, true);
    if (flipState.growAnim) flipState.growAnim.cancel();
    if (flipState.fadeAnim) flipState.fadeAnim.cancel();

    flipState.growAnim = lbMedia.animate(reverseFrames, {
      duration: 340,
      easing: "cubic-bezier(0.23, 1, 0.32, 1)",
      fill: "forwards"
    });
    flipState.fadeAnim = lbBackdrop.animate(
      [{ opacity: 1 }, { opacity: 0 }],
      { duration: 260, easing: "ease-out", fill: "forwards" }
    );
    flipState.growAnim.onfinish = finalizeCloseLightbox;
  }

  function finalizeCloseLightbox() {
    const closedPiece = flipState.piece;
    flipState.open = false;
    flipState.closing = false;
    lbEl.hidden = true;
    lbStage.innerHTML = "";
    if (flipState.growAnim) flipState.growAnim.cancel();
    if (flipState.fadeAnim) flipState.fadeAnim.cancel();

    if (closedPiece && wall.focusButtons[closedPiece.index]) {
      stageEl.focus({ preventScroll: true });
    }
  }

  /* ------------------------------------------------------------------------
     8. VIEW B: 6 STANDALONE INTERACTIVE SANDBOX COMPONENTS & STUDIO INSPECTOR
     ------------------------------------------------------------------------ */
  function initSandboxComponents() {
    // 01. Portfolio Savings Money/Carbon Calculator
    const calcSlider = document.getElementById("sb-calc-slider");
    const calcDisplay = document.getElementById("sb-calc-display");
    const calcSub = document.getElementById("sb-calc-sub");
    const calcLow = document.getElementById("sb-calc-low");
    const calcMid = document.getElementById("sb-calc-mid");
    const iso1 = document.getElementById("iso-floor-1");
    const iso2 = document.getElementById("iso-floor-2");
    let calcUnit = "money";

    function updateSandboxCalc() {
      if (!calcSlider) return;
      const pct = Number(calcSlider.value);
      const ratio = pct / 30;
      if (calcUnit === "money") {
        const low = (4.9 * ratio).toFixed(1);
        const high = (9.8 * ratio).toFixed(1);
        const mid = (7.3 * ratio).toFixed(1);
        calcDisplay.textContent = `€${low}k – €${high}k`;
        calcSub.textContent = `Annual savings · Midpoint €${mid}k (${pct}% efficiency)`;
        calcLow.textContent = `€${low}k Low`;
        calcMid.textContent = `€${mid}k Midpoint`;
      } else {
        const low = (18.4 * ratio).toFixed(1);
        const high = (36.8 * ratio).toFixed(1);
        const mid = (27.6 * ratio).toFixed(1);
        calcDisplay.textContent = `${low}t – ${high}t CO₂e`;
        calcSub.textContent = `Annual carbon reduction · Midpoint ${mid}t (${pct}% efficiency)`;
        calcLow.textContent = `${low}t Low`;
        calcMid.textContent = `${mid}t Midpoint`;
      }
      if (iso1) iso1.setAttribute("fill-opacity", String((0.12 + (pct / 100) * 0.55).toFixed(2)));
      if (iso2) iso2.setAttribute("fill-opacity", String((0.20 + (pct / 100) * 0.68).toFixed(2)));
    }

    if (calcSlider) {
      calcSlider.addEventListener("input", updateSandboxCalc);
      document.querySelectorAll("[data-calc-unit]").forEach((btn) => {
        btn.addEventListener("click", () => {
          calcUnit = btn.dataset.calcUnit;
          document.querySelectorAll("[data-calc-unit]").forEach((b) => b.classList.toggle("is-on", b === btn));
          updateSandboxCalc();
        });
      });
    }

    // 02. "What's your dog like?" Spring Personality Slider
    const dogSlider = document.getElementById("sb-dog-slider");
    if (dogSlider) {
      const ear = document.getElementById("sb-dog-ear");
      const tail = document.getElementById("sb-dog-tail");
      const tailLine = document.getElementById("sb-dog-tail-line");
      const pupilL = document.getElementById("sb-dog-pupil-l");
      const pupilR = document.getElementById("sb-dog-pupil-r");
      const star = document.getElementById("sb-dog-star");
      const readout = document.getElementById("sb-dog-readout");

      dogSlider.addEventListener("input", () => {
        const v = Number(dogSlider.value);
        const earAngle = -26 + (v / 100) * 48;
        const tailY = 60 - (v / 100) * 26;
        const pupilXOffset = ((v - 50) / 50) * 1.4;
        if (ear) ear.setAttribute("transform", `rotate(${earAngle.toFixed(1)} 67 40)`);
        const dPath = `M78 72 Q98 ${tailY + 12} 94 ${tailY}`;
        if (tail) tail.setAttribute("d", dPath);
        if (tailLine) tailLine.setAttribute("d", dPath);
        if (pupilL) pupilL.setAttribute("cx", String((47.5 + pupilXOffset).toFixed(2)));
        if (pupilR) pupilR.setAttribute("cx", String((55.5 + pupilXOffset).toFixed(2)));
        if (star) star.setAttribute("transform", `rotate(${((v - 50) * 0.4).toFixed(1)} 60 67)`);
        if (readout) {
          const mood = v < 28 ? "SHY & GENTLE" : v > 72 ? "HIGH ENERGY ZOOMIES" : "NORMAL";
          readout.textContent = `${mood} (${v}%)`;
        }
      });
    }

    // 03. Gridd 8x8 Derivative Matrix + [Take over] Agent Solver
    const griddBoard = document.getElementById("sb-gridd-board");
    const griddTakeover = document.getElementById("sb-gridd-takeover");
    const griddStep = document.getElementById("sb-gridd-step");
    const griddStatus = document.getElementById("sb-gridd-status");
    let griddManual = false;
    const griddCells = [];

    if (griddBoard) {
      const seedCells = { 10: 4, 19: 1, 21: 3, 27: 2, 29: 6, 36: 7, 43: 5, 45: 1, 50: 9, 53: 8 };
      for (let i = 0; i < 64; i++) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "gridd-board-cell";
        const g = seedCells[i] || 0;
        btn.dataset.glyph = String(g);
        btn.setAttribute("aria-label", `Derivative matrix cell ${i + 1}`);
        btn.innerHTML = g ? GRIDD_GLYPHS[g - 1] : "";
        btn.addEventListener("click", () => {
          if (!griddManual) {
            griddManual = true;
            griddTakeover.dataset.manual = "true";
            griddTakeover.textContent = "✓ Manual control (Resume Agent)";
            griddStatus.textContent = "Manual operator control";
          }
          const next = (Number(btn.dataset.glyph) + 1) % (GRIDD_GLYPHS.length + 1);
          btn.dataset.glyph = String(next);
          btn.innerHTML = next ? GRIDD_GLYPHS[next - 1] : "";
        });
        griddBoard.appendChild(btn);
        griddCells.push(btn);
      }

      function permuteGriddStep() {
        const idx = Math.floor(Math.random() * griddCells.length);
        const cell = griddCells[idx];
        const next = Math.random() < 0.28 ? 0 : 1 + Math.floor(Math.random() * GRIDD_GLYPHS.length);
        cell.dataset.glyph = String(next);
        cell.innerHTML = next ? GRIDD_GLYPHS[next - 1] : "";
      }

      window.setInterval(() => {
        if (!griddManual && document.body.dataset.activeView === "sandbox") {
          permuteGriddStep();
        }
      }, 1150);

      griddTakeover.addEventListener("click", () => {
        griddManual = !griddManual;
        griddTakeover.dataset.manual = String(griddManual);
        griddTakeover.textContent = griddManual ? "✓ Manual control (Resume Agent)" : "✎ Take over";
        griddStatus.textContent = griddManual ? "Manual operator control — click cells" : "Agent solving…";
      });

      griddStep.addEventListener("click", () => {
        for (let k = 0; k < 5; k++) permuteGriddStep();
      });
    }

    // 04. Mix / Sort Split-Quarter Dock Lab + Slow-Mo Inspector
    const sbDock = document.getElementById("sb-dock-demo");
    const sbSlowMo = document.getElementById("sb-dock-slowmo");
    const sbReseed = document.getElementById("sb-dock-reseed");
    if (sbDock) {
      let sbMode = "cloud";
      let slow = false;
      const setSbDock = (m) => {
        sbMode = m;
        sbDock.dataset.mode = m;
        sbDock.querySelectorAll(".play-dock-word").forEach((w) => {
          w.setAttribute("aria-pressed", String(w.dataset.sbDock === m));
        });
      };
      sbDock.querySelectorAll("[data-sb-dock]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const target = btn.dataset.sbDock === "toggle" ? (sbMode === "cloud" ? "grid" : "cloud") : btn.dataset.sbDock;
          setSbDock(target);
        });
      });
      sbSlowMo.addEventListener("click", () => {
        slow = !slow;
        sbSlowMo.setAttribute("aria-pressed", String(slow));
        const dur = slow ? "1280ms" : "320ms";
        sbDock.querySelectorAll(".quarter").forEach((q) => {
          q.style.transitionDuration = dur;
        });
        showToast(slow ? "0.25x Slow-Motion active (1280ms overshoot)" : "1x Real-time 320ms spring restored");
      });
      sbReseed.addEventListener("click", () => {
        dockSkySeed = (dockSkySeed + 7) % 999 + 1;
        repaintAllSkies();
      });
    }

    // 05. Synchronized Visitor Pass Customizer (Modal + Sandbox)
    function populateStampGrid(gridEl) {
      if (!gridEl) return;
      gridEl.innerHTML = "";
      const earnedSet = new Set([11, 12, 13, 14]); // Taste Notes #12-#15
      for (let i = 0; i < 24; i++) {
        const slot = document.createElement("button");
        slot.type = "button";
        slot.className = "stamp-slot" + (earnedSet.has(i) ? " is-earned" : "");
        slot.style.border = "0";
        slot.style.cursor = "pointer";
        slot.textContent = `#${i + 1}`;
        slot.addEventListener("click", () => {
          slot.classList.toggle("is-earned");
        });
        gridEl.appendChild(slot);
      }
    }
    populateStampGrid(document.getElementById("modal-stamp-grid"));
    populateStampGrid(document.getElementById("sb-stamp-grid"));

    function syncPassName(val) {
      const clean = val.trim() || "Andreas Visitor";
      ["modal-pass-name-out", "sb-pass-name-out"].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.textContent = clean;
      });
      ["modal-pass-name-in", "sb-pass-name-in"].forEach((id) => {
        const inp = document.getElementById(id);
        if (inp && inp.value !== val) inp.value = val;
      });
    }

    ["modal-pass-name-in", "sb-pass-name-in"].forEach((id) => {
      const inp = document.getElementById(id);
      if (inp) inp.addEventListener("input", () => syncPassName(inp.value));
    });

    function syncPassRole(role) {
      ["modal-pass-role-out", "sb-pass-role-out"].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.textContent = role;
      });
      document.querySelectorAll("#modal-role-chips .role-chip, #sb-role-chips .role-chip").forEach((c) => {
        c.setAttribute("aria-pressed", String(c.dataset.role === role));
      });
    }

    document.querySelectorAll("#modal-role-chips .role-chip, #sb-role-chips .role-chip").forEach((c) => {
      c.addEventListener("click", () => syncPassRole(c.dataset.role));
    });

    ["btn-modal-reseed", "sb-pass-reseed"].forEach((id) => {
      const b = document.getElementById(id);
      if (b) {
        b.addEventListener("click", () => {
          passSkySeed = (passSkySeed + 23) % 899 + 100;
          repaintAllSkies();
          showToast("Generated new 16×16 5-tone pixel sky & checksum");
        });
      }
    });

    const modalFlipper = document.getElementById("modal-pass-flipper");
    const sbFlipper = document.getElementById("sb-pass-flipper");
    document.getElementById("btn-modal-flip")?.addEventListener("click", () => {
      modalFlipper?.classList.toggle("is-flipped");
    });
    document.getElementById("sb-pass-flip")?.addEventListener("click", () => {
      sbFlipper?.classList.toggle("is-flipped");
    });
    document.getElementById("sb-open-full-pass")?.addEventListener("click", openVisitorPassModal);

    // 06. Cheval [data-density="studio"] Dark/Light Property Inspector
    const studioEl = document.getElementById("sb-studio-inspector");
    const rIn = document.getElementById("st-radius-in");
    const aIn = document.getElementById("st-alpha-in");
    const pIn = document.getElementById("st-parallax-in");
    const pBox = document.getElementById("st-preview-box");
    const pWell = document.getElementById("st-preview-well");

    if (studioEl) {
      document.querySelectorAll("[data-studio-theme]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const theme = btn.dataset.studioTheme;
          studioEl.dataset.appearance = theme;
          document.querySelectorAll("[data-studio-theme]").forEach((b) => {
            b.setAttribute("aria-pressed", String(b === btn));
          });
        });
      });

      const updateStudioProps = () => {
        const r = Number(rIn.value);
        const a = Number(aIn.value);
        const p = Number(pIn.value);
        document.getElementById("st-radius-val").textContent = `${r}px`;
        document.getElementById("st-alpha-val").textContent = `${a}%`;
        document.getElementById("st-parallax-val").textContent = `${p.toFixed(1)}%`;
        document.getElementById("st-preview-label").textContent = `r = ${r}px`;
        pBox.style.borderRadius = `${r}px`;
        pBox.style.boxShadow = `inset 0 0 0 1px rgba(255,255,255,${(a / 40).toFixed(2)}), 0 10px 24px rgba(0,0,0,0.18)`;
      };

      [rIn, aIn, pIn].forEach((inp) => inp?.addEventListener("input", updateStudioProps));

      pWell?.addEventListener("pointermove", (e) => {
        const rect = pWell.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        const depth = Number(pIn.value) * 2.2;
        pBox.style.transform = `translate3d(${(-nx * depth).toFixed(1)}px, ${(-ny * depth).toFixed(1)}px, 0)`;
      });
      pWell?.addEventListener("pointerleave", () => {
        pBox.style.transform = "translate3d(0,0,0)";
      });
    }

    // Collapsible Code Drawers & Copy Buttons
    document.querySelectorAll("[data-toggle-code]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const drawer = document.getElementById(btn.dataset.toggleCode);
        if (!drawer) return;
        drawer.hidden = !drawer.hidden;
      });
    });

    document.querySelectorAll("[data-copy-target]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pre = document.getElementById(btn.dataset.copyTarget);
        if (!pre) return;
        navigator.clipboard?.writeText(pre.textContent || "").catch(() => {});
        showToast("Copied Cheval snippet to clipboard");
      });
    });
  }

  /* ------------------------------------------------------------------------
     9. GLOBAL CHROME: VIEW A/B SWITCHER, 5 VISITOR INKS, DRAWER & MODALS
     ------------------------------------------------------------------------ */
  function setActiveView(viewName) {
    const isWall = viewName === "wall";
    document.body.dataset.activeView = viewName;
    document.getElementById("view-wall").hidden = !isWall;
    document.getElementById("view-sandbox").hidden = isWall;

    document.getElementById("tab-view-wall").setAttribute("aria-selected", String(isWall));
    document.getElementById("tab-view-sandbox").setAttribute("aria-selected", String(!isWall));

    if (isWall) {
      const rect = stageEl.getBoundingClientRect();
      computeGridMetrics(rect.width || window.innerWidth, rect.height || (window.innerHeight - 44));
      renderSpatialWall(false);
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  function setVisitorInk(ink, silent) {
    if (!INK_PALETTES[ink]) return;
    currentInk = ink;
    document.documentElement.dataset.ink = ink;
    try {
      const existing = JSON.parse(localStorage.getItem("pass:pass") || "{}");
      existing.ink = ink;
      localStorage.setItem("pass:pass", JSON.stringify(existing));
    } catch (_) {}
    document.querySelectorAll("[data-set-ink]").forEach((dot) => {
      dot.setAttribute("aria-checked", String(dot.dataset.setInk === ink));
    });
    repaintAllSkies();
    if (!silent) showToast(`Visitor Ink switched to ${INK_PALETTES[ink].label}`);
  }

  function openVisitorPassModal() {
    const modal = document.getElementById("pass-modal");
    if (!modal) return;
    modal.hidden = false;
    repaintAllSkies();
  }

  function closeVisitorPassModal() {
    const modal = document.getElementById("pass-modal");
    if (modal) modal.hidden = true;
  }

  function initChromeAndModals() {
    // View A / View B switcher tabs
    document.querySelectorAll("[data-view-target]").forEach((btn) => {
      btn.addEventListener("click", () => setActiveView(btn.dataset.viewTarget));
    });

    // 5 Visitor Ink dots (header + modal)
    document.querySelectorAll("[data-set-ink]").forEach((dot) => {
      dot.addEventListener("click", () => setVisitorInk(dot.dataset.setInk));
    });

    // Mix / Sort dock buttons
    document.getElementById("btn-mode-mix")?.addEventListener("click", () => setWallLayoutMode("cloud"));
    document.getElementById("btn-mode-sort")?.addEventListener("click", () => setWallLayoutMode("grid"));
    document.getElementById("btn-mode-tile")?.addEventListener("click", () => {
      setWallLayoutMode(wall.mode === "cloud" ? "grid" : "cloud");
    });

    // Cheval Horse gallop trigger
    const horseBtn = document.getElementById("cheval-horse-trigger");
    const horseSvg = document.getElementById("cheval-horse-svg");
    horseBtn?.addEventListener("click", () => {
      horseSvg?.classList.remove("is-galloping");
      void horseSvg?.offsetWidth;
      horseSvg?.classList.add("is-galloping");
      resetCameraForMode(wall.mode, false);
      showToast("Cheval 5-joint rig galloped · Camera centered");
    });

    // Mobile / Compact #site-menu Drawer
    const menuToggle = document.getElementById("play-menu-toggle");
    const siteMenu = document.getElementById("site-menu");
    const navScrim = document.getElementById("play-nav-scrim");
    const toggleDrawer = (force) => {
      const next = typeof force === "boolean" ? force : !siteMenu.classList.contains("is-open");
      siteMenu.classList.toggle("is-open", next);
      navScrim.classList.toggle("is-open", next);
      menuToggle.setAttribute("aria-expanded", String(next));
    };
    menuToggle?.addEventListener("click", () => toggleDrawer());
    navScrim?.addEventListener("click", () => toggleDrawer(false));

    // Social pills toast
    document.querySelectorAll("[data-toast]").forEach((b) => {
      b.addEventListener("click", () => showToast(b.dataset.toast));
    });

    // Book a call CTA & SOTD Ribbon
    document.getElementById("play-book-cta")?.addEventListener("click", () => {
      showToast("Opening Andreas Studio Sandbox & Specs (View B)");
      setActiveView("sandbox");
    });

    document.getElementById("play-sotd-ribbon")?.addEventListener("click", (e) => {
      e.preventDefault();
      showToast("Awwwards SOTD Ribbon · CSS round(down, 50% - 88px, 22px) pixel-grid lock");
    });

    // Visitor Pass Dock & Modal
    document.getElementById("open-pass-dock")?.addEventListener("click", openVisitorPassModal);
    document.getElementById("close-pass-modal")?.addEventListener("click", closeVisitorPassModal);
    document.getElementById("pass-backdrop-sky")?.addEventListener("click", closeVisitorPassModal);

    // Lightbox controls
    document.getElementById("lightbox-close")?.addEventListener("click", closeLightbox);
    document.getElementById("lightbox-backdrop")?.addEventListener("click", closeLightbox);
    lbRecipeBtn?.addEventListener("click", () => {
      const nextHidden = !lbRecipePanel.hidden;
      lbRecipePanel.hidden = nextHidden;
      lbRecipeBtn.setAttribute("aria-expanded", String(!nextHidden));
    });
    document.getElementById("lightbox-copy-btn")?.addEventListener("click", () => {
      navigator.clipboard?.writeText(lbRecipeCode.textContent || "").catch(() => {});
      showToast("Copied FLIP & shader recipe to clipboard");
    });

    // Global Escape handler
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!lbEl.hidden) closeLightbox();
        else if (!document.getElementById("pass-modal").hidden) closeVisitorPassModal();
        else if (siteMenu.classList.contains("is-open")) toggleDrawer(false);
      }
    });

    // Energy-saving window blur pause (Pillar 7)
    window.addEventListener("blur", () => {
      document.documentElement.dataset.windowInactive = "true";
    });
    window.addEventListener("focus", () => {
      delete document.documentElement.dataset.windowInactive;
    });

    // Responsive ResizeObserver
    let resizeRaf = 0;
    window.addEventListener("resize", () => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        if (document.body.dataset.activeView === "wall") {
          const rect = stageEl.getBoundingClientRect();
          const prevTile = wall.tile;
          computeGridMetrics(rect.width || window.innerWidth, rect.height || (window.innerHeight - 44));
          if (prevTile !== wall.tile) {
            clearAllVisibleCells();
            resetCameraForMode(wall.mode, true);
          }
          renderSpatialWall(false);
        }
        if (!document.getElementById("pass-modal").hidden) {
          repaintAllSkies();
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     10. BOOTSTRAP
     ------------------------------------------------------------------------ */
  function boot() {
    try {
      const saved = JSON.parse(localStorage.getItem("pass:pass") || "{}");
      if (saved && INK_PALETTES[saved.ink]) {
        setVisitorInk(saved.ink, true);
      }
    } catch (_) {}
    const rect = stageEl.getBoundingClientRect();
    computeGridMetrics(rect.width || window.innerWidth, rect.height || (window.innerHeight - 44));
    resetCameraForMode("cloud", true);
    buildAccessibilityFocusProxies();
    repaintAllSkies();
    renderSpatialWall(true);
    bindStageInputs();
    initChromeAndModals();
    initSandboxComponents();
    wall.lastFrameT = performance.now();
    requestAnimationFrame(tickWall);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();

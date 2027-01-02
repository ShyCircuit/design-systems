# Andreas.vision Design System — "Cheval Tactile Editorial & 22px Pixel-Sky Spatial Precision"

> **System `04` (`andreas-vision-precision`) — Authoritative Design System, Optical Crispness & `/play` Spatial Engineering Specification**  
> **Forensic Source:** [`https://andreas.vision/`](https://andreas.vision/) & [`https://andreas.vision/play`](https://andreas.vision/play) (`Play v17`) by **Andreas Kruszakin** (*Andreas Kruszakin-Liboska* — Senior Product Design Engineer at Cal.com; creator of **Cheval** & **Everytake**; Awwwards Site of the Day & Digital Creative Talent Awards 2026 Winner)  
> **Companion Artifacts:** [`./FORENSIC_ANALYSIS.md`](./FORENSIC_ANALYSIS.md) · [`./PLAY_COMPONENTS_FORENSICS.md`](./PLAY_COMPONENTS_FORENSICS.md) · [`./AI_PROMPT_KIT.md`](./AI_PROMPT_KIT.md) · [`./tokens/tokens.css`](./tokens/tokens.css) · [`./tokens/design-tokens.json`](./tokens/design-tokens.json) · [`./tokens/cheval-baseui-preset.json`](./tokens/cheval-baseui-preset.json) · [`./tokens/raw-extracted-tokens.json`](./tokens/raw-extracted-tokens.json) · [`./inspiration/README.md`](./inspiration/README.md) (`20` Retina Boards)  
> **Interactive Surfaces:** [`./index.html`](./index.html) (`01 · Cheval & Crispness Lab`) · [`./inspiration-landing.html`](./inspiration-landing.html) (`02 · Editorial & Pixel-Sky Stage`) · [`./inspiration-dashboard.html`](./inspiration-dashboard.html) (`03 · /play Spatial Wall & Studio`) · [`./inspiration-gallery.html`](./inspiration-gallery.html) (`04 · 20 Retina Boards`)

---

## 1. Aesthetic Thesis & The Definitive Stack Verdict

### 1.1 Aesthetic Thesis ("Cheval Tactile Editorial & 22px Pixel-Sky Spatial Precision")

Standard design-engineer portfolios and SaaS UI templates suffer from the same four optical regressions: `1px solid` CSS borders that bloat to `2` physical pixels on `@2x` Retina displays, 2-stop linear dark scrims that paint muddy Mach-band boxes across photography, uniform neo-grotesk headings devoid of typographic tension, and rectangular `box-shadow` elevations slapped onto masked shapes.

**`andreas.vision` (`andreas-vision-precision`)** replaces every boilerplate web default with **hardware-pixel-aware optical engineering and physical paper craft**:

1. **Renaissance Calligraphic Display Against Quantized `22px` Pixel Skies**: Ultra-high-contrast calligraphic serif headlines in **`TRJN DaVinci Italic`** (`132px` hero, `104.8px` subpage, `60.32px` case study & essay H1 at `-0.04em` tracking) cut directly into procedural **5-tone `22px` checkerboard-dithered pixel skies** (`image-rendering: pixelated`), while **`Geist Variable`** handles navigation (`16px/20px`), long-form essays (`16px/24px`), UI pills (`13px–15px/500`), and `tabular-nums` counters. The juxtaposition of razor-sharp curved serifs against integer-snapped `22px` pixel blocks makes both elements look sharper than either could alone.
2. **Heavy Paper Stock, Punched Perforations & Felt-Tip Ink**: Pages do not scroll a `<body>` tag; `html, body` lock to `100dvh; overflow: hidden` over `--sky-deep`, and each route mounts as a physical `#FFFFFF` `.site-card` (`[data-stage="true"]`) that literally drops away during navigation to reveal the sky underneath. Returning visitors receive a **Perforated Visitor Pass (`360×584px`)** and **Postage-Stamp Taste Notes** punched with `radial-gradient` `3.5px` holes on a `12px` pitch whose `filter: drop-shadow()` follows every individual paper tooth, while fine-pointer text selection replaces native `::selection` with an organic **Felt-Tip Absorbent Paper Highlighter** (`scaleY(0.75)`).
3. **Multi-Density `@andreaskruszakin/cheval` Architecture**: A single 334-variable token contract powers both airy light-paper editorial storytelling (`[data-density="default"][data-appearance="light"]`), compact `13px` `Inter Variable` prototyping tools (**Everytake** `[data-density="studio"]`), and high-contrast industrial dark telemetry (**Schneider Electric** `[data-appearance="dark"]` / `[data-look="operator"]` on `#000000` / `#101010` / `#191919`), plus **5 pre-first-paint Visitor Ink accents** (`blue`, `orange`, `pink`, `green`, `purple`) that re-ink pixel skies, links, and docks site-wide while isolating embedded product mockups via `.keeps-blue` and `[data-screen]`.
4. **Locked-`100svh` Infinite 2D Spatial Playground (`/play` — `Play v17`)**: Rather than paginating 114 UI, motion, 3D, branding, and photo experiments into a dead vertical grid, `/play` eliminates the page scrollbar and footer entirely — rendering all 114 pieces on an **infinite 2D toroidal pan-and-throw Three.js SDF wall** (`320×320px`, `28px` radius, `8%` GLSL inner hairline, `4%` window parallax) paired with a morphing **`Mix | 7×7 Split-Quarter Pixel-Sky | Sort` dock** and a **distortion-free 17-keyframe analytic `clip-path` FLIP lightbox**.

---

### 1.2 The Definitive Tech Stack & Component Library Verdict

Live Playwright DOM inspection, SSR `<style data-emotion>` extraction, and complete JavaScript bundle disassembly (`site-CD-PfkOp.js`, `chrome-BM4NYnxB.js`, `play-v17-l0QLRjR4.js`, `glWall-_mMS6LBY.js`, `landing-v93-W2YzVujt.js`, `covers-B7DOm0qd.js`, `pass-CXq16VZ2.js`, `StudioCubePass-MpQsqspi.js`) establish **100% ground-truth provenance**:

| Architectural Layer | Verified Production Verdict | Concrete Bundle, DOM & CSS Signatures |
| :--- | :--- | :--- |
| **Design System Package** | **`@andreaskruszakin/cheval` (*Cheval*)** | Direct private package import in `covers-B7DOm0qd.js` and documented in `/llms.txt`. Multi-density (`:root, [data-density="default"]` vs `[data-density="studio"]`), dual-appearance (`[data-appearance="light" \| "dark"]`), 5 `[data-ink]` visitor accents, 15+ button variants (`e9ntuj70`), and 334 CSS custom properties. |
| **Headless UI Primitives** | **`@base-ui/react` (*Base UI*)** — **`0%` `shadcn/ui`, `0%` `Radix UI`, `0%` `Tailwind CSS`** | Zero `data-radix-*` attributes and zero `--tw-*` utility classes anywhere in site styles. `chrome-BM4NYnxB.js` embeds `@base-ui/react` (`https://base-ui.com/production-error`, `data-base-ui-focusable`, `data-base-ui-focus-guard`, `data-base-ui-inert`, `data-base-ui-portal`, `data-base-ui-scroll-locked`, `data-base-ui-click-trigger`, `data-base-ui-tooltip-trigger`, `data-checked` / `data-unchecked`). |
| **CSS & Layout Engine** | **Emotion (`@emotion/react` + `@emotion/styled`) + CSS Container Queries** | Cache key `"css"` (`compat = true`) with 7 SSR inline `<style data-emotion>` sheets per route. Responsive breakpoints query `container: frame / inline-size` (`@container frame (max-width: 1199.98px)` & `809.98px`) rather than `100vw`, plus `color-mix(in srgb \| oklab)`, `round(down, ..., 22px)`, and `@property --arrow-active`. |
| **Bundler, SSG & Runtime** | **Vite SSG + Pre-Hydration `<div data-crawler>` + React 19 Compiler** | Content-hashed Vite chunks (`__vite__mapDeps`) with route-versioned Everytake exports (`landing-v93`, `play-v17`, `about-v58`, `cheval-studio-v31`, `schneider-v21`, `note-v19`). Pre-rendered SEO `<div data-crawler>` stripped on `hydrateRoot()`. Compiled with `react/compiler-runtime` (`Symbol.for("react.memo_cache_sentinel")`) + `flushSync`. |
| **WebGL & 2D Canvas** | **Three.js Rounded-Box SDF `ShaderMaterial` (`GlWall`) + Procedural `Path2D` Pixel Sky** | `/play` runs `THREE.WebGLRenderer({ alpha: true, antialias: false })` at `min(dpr, 2)` with `OrthographicCamera`, custom analytical rounded-box SDF GLSL fragment shader, `ImageBitmapLoader` mipmaps, `VideoTexture`, and automatic `webglcontextlost` fallback to GPU DOM (`Ue`). |
| **Motion, Scroll & Counters** | **Motion Springs + WAAPI 17-Keyframe `clip-path` FLIP + `rAF` Throw + `Lenis` + `@number-flow/react`** | Motion spring tokens: `reveal { stiffness: 180, damping: 18 }`, `menu { stiffness: 500, damping: 30, duration: 0.3 }`, `snap { stiffness: 640, damping: 36 }`. WAAPI drives the 17-step inverse-radius FLIP lightbox, 3D `rotateY(180deg)` pass flip, and macOS Genie dock minimize. `Lenis` smooth-scrolls `[data-stage="true"]`. |
| **Iconography & Rigging** | **214 Cheval `14×14` SVG Modules + `@hugeicons/react` (`24×24`) + 5-Part Cheval Horse Rig** | Bespoke dual-tone (`opacity: 0.6` secondary layer) `0 0 14 14` icons (`ArrowRightAnimated`, `CheckAnimated`, `AgentDone`), `HugeiconsIcon` (`24×24`), and the 5-part masked `1500ms` galloping Cheval horse SVG (`e115rfsu0`). |
| **Audio & Agent Protocol** | **Silent Visual Tactility + Built-in Streamable HTTP `/mcp` Server** | Zero Web Audio `AudioContext` click synthesizers (all `<video>` clips run `muted loop playsInline`); tactile click feel comes from `90ms`/`140ms` asymmetric timing and `0.94–0.99` active press compression. Exposes read-only MCP tools at `/mcp` plus `/llms.txt`. |

#### Portable Cheval + Base UI Preset Contract (`tokens/cheval-baseui-preset.json`)

```json
{
  "system": "andreas-vision-precision",
  "designSystem": "@andreaskruszakin/cheval",
  "primitives": "@base-ui/react",
  "cssEngine": "@emotion/react",
  "zeroDependencies": ["shadcn/ui", "@radix-ui/*", "tailwindcss"],
  "attributes": {
    "appearance": ["light", "dark"],
    "density": ["default", "studio"],
    "visitorInk": ["blue", "orange", "pink", "green", "purple"]
  },
  "containerFrame": {
    "name": "frame",
    "type": "inline-size",
    "maxWidth": "1264px",
    "tabletMax": "1199.98px",
    "mobileMax": "809.98px",
    "pixelGrid": "22px"
  },
  "springs": {
    "reveal": { "type": "spring", "stiffness": 180, "damping": 18 },
    "menu": { "type": "spring", "stiffness": 500, "damping": 30, "duration": 0.3 },
    "snap": { "type": "spring", "stiffness": 640, "damping": 36 }
  }
}
```

---

## 2. The 8-Pillar Crispness Playbook

Every surface in `andreas-vision-precision` enforces **eight hardware-pixel-calibrated optical laws** extracted from live computed styles and bundle shaders:

### Pillar 1 — True 1-Device-Pixel `@2x` Retina `0.5px` Spread Hairlines & GLSL `smoothstep` Borders

On `@2x` Retina screens, `border: 1px solid rgba(0,0,0,0.1)` paints a `2`-device-pixel line that looks heavy and template-like. Cheval eliminates `1px` CSS borders across cards, buttons, popovers, and docks in favor of **`0.5px` spread `box-shadow` rings** (`0.5 CSS px × 2 DPR = 1 exact physical device pixel`), and mirrors the exact same `8%` ink inner border analytically inside WebGL:

```css
:root,
[data-appearance="light"] {
  --shadow-edge: 0 0 0 0.5px color-mix(in srgb, var(--palette-b100) 10%, transparent);
  --shadow-edge-hover: 0 0 0 0.5px color-mix(in srgb, var(--palette-b100) 16%, transparent);
  --shadow-card:
    0 0 0 0.5px color-mix(in srgb, #000000 8%, transparent),
    0 1px 1px -1px rgba(0, 0, 0, 0.10),
    0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --shadow-float:
    0 0 0 0.5px color-mix(in srgb, #000000 9%, transparent),
    0 1px 3px rgba(0, 0, 0, 0.03),
    0 8px 24px -6px rgba(0, 0, 0, 0.06);
}

[data-appearance="dark"] {
  --shadow-edge: 0 0 0 0.5px color-mix(in srgb, #FAFAFA 12%, transparent);
  --shadow-edge-hover: 0 0 0 0.5px color-mix(in srgb, #FAFAFA 18%, transparent);
  --shadow-card:
    0 0 0 0.5px color-mix(in srgb, #FAFAFA 10%, transparent),
    0 1px 2px 0 rgba(0, 0, 0, 0.40);
  --shadow-float:
    0 0 0 0.5px color-mix(in srgb, #FAFAFA 14%, transparent),
    0 1px 3px rgba(0, 0, 0, 0.24),
    0 8px 24px -6px rgba(0, 0, 0, 0.44);
}
```

- **Inside `/play`'s WebGL Fragment Shader (`GlWall`)**: White-background UI cards (such as the `€4.9k – €9.8k` calculator or `Cursor` receipt) would disappear into the `#FFFFFF` canvas without an edge. `GlWall` composites an anti-aliased `8%` ink inner border directly from the rounded-box Signed Distance Field `d`:
  ```glsl
  float edge = pixel * 0.5; // pixel = 1.0 / min(devicePixelRatio, 2.0) -> edge = 0.25 CSS px
  colour = mix(colour, ink, 0.08 * smoothstep(-1.0 - edge, -1.0 + edge, d));
  ```

---

### Pillar 2 — Calligraphic `TRJN DaVinci Italic` (`132px` `-0.04em`) vs. `Geist Variable` Optical Contrast + Zero-CLS Metric Overrides

Under global `-webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; text-rendering: optimizeLegibility; font-feature-settings: "liga", "kern"`:

- **`TRJN DaVinci` (`400 italic`, `-0.04em` tracking, `text-wrap: balance`)**: Reserved strictly for high-drama editorial focal points — Homepage Hero H1 (`132px / 1.12`), Subpage H1 (`104.8px / 1.00`), Case Study & Essay H1 (`60.32px / 1.08`), Visitor Pass Modal H2 (`32px / 1.05`), Postage-Stamp titles, and Footer full-name signature. *(When self-hosted `TRJN DaVinci` is unavailable in open builds, pair italic `Instrument Serif` or `Newsreader` italic with `-0.04em` tracking).*
- **`Geist Variable` (`100–900` WOFF2, preloaded)**: Powers all structural UI, top nav (`16px / 20px`), long-form essays & case studies (`16px / 24px`), `/play` hover captions (`16px / 20.8px / 500`), `/play` Lightbox & Sort headers (`20px / 24px / 600`), and `tabular-nums` lists/counters (`ul { font-variant-numeric: tabular-nums }`).
- **Surgical Zero-CLS `@font-face` Metric Overrides**: Line breaks are locked prior to font arrival via metric-calibrated local stand-ins:

```css
@font-face {
  font-family: "DaVinci Georgia";
  src: local("Georgia Italic"), local("Georgia-Italic");
  font-style: italic;
  size-adjust: 94.3%;
  ascent-override: 88%;
  descent-override: 26.5%;
  line-gap-override: 12.7%;
}
@font-face {
  font-family: "DaVinci Noto";
  src: local("Noto Serif Italic"), local("NotoSerif-Italic");
  font-style: italic;
  size-adjust: 91.4%;
  ascent-override: 90.8%;
  descent-override: 27.4%;
  line-gap-override: 13.1%;
}
@font-face {
  font-family: "Geist Stand-in";
  src: local("Arial"), local("Liberation Sans"), local("Roboto");
  size-adjust: 102%;
}
```

---

### Pillar 3 — Integer `22px` Pixel-Sky Quantization (`CSS round(down, ..., 22px)`) & `50%` Checkerboard Dithering (5 Tones from 3 Colors)

Pixel art loses its crispness the instant cells land on fractional device pixels or get bisected mid-square by floating UI chrome:

1. **Gap-Free DPR-Quantized `Path2D` Rectangles**: Every procedural sky canvas (`image-rendering: pixelated`) snaps cell edges in physical device pixels so adjacent blocks share zero sub-pixel seams:
   ```js
   const x0 = Math.round(col * step * dpr);
   const y0 = Math.round(row * step * dpr);
   const w  = Math.round((col + 1) * step * dpr) - x0;
   const h  = Math.round((row + 1) * step * dpr) - y0;
   ```
2. **5 Seamless Tones from 3 Base Colors (`[deep, dither(deep, mid), mid, dither(mid, pale), pale]`)**: Given `{ deep: "#00AAFF", mid: "#77CCFF", pale: "#FFFFFF" }`, tones `1` and `3` alternate a crisp `50%` `(row + col) % 2 === 0` pixel checkerboard between adjacent palette stops — creating print-halftone atmospheric depth with zero bilinear blur:
   - **Tone 0 (`deep`)**: Solid `#00AAFF` (or active `[data-ink]` `--palette-blue`)
   - **Tone 1 (`dither(deep, mid)`)**: `50%` `#00AAFF` / `50%` `#77CCFF` checkerboard
   - **Tone 2 (`mid`)**: Solid `#77CCFF` (`--palette-blue-light`)
   - **Tone 3 (`dither(mid, pale)`)**: `50%` `#77CCFF` / `50%` `#FFFFFF` checkerboard
   - **Tone 4 (`pale`)**: Solid `#FFFFFF` (`--palette-b0` cloud clearing)
3. **UI Chrome Quantized to the `22px` Grid**: Fixed chrome elements use CSS `round(down, ..., 22px)` so their physical edges lock onto exact `22px` sky-pixel boundaries (e.g., the `54×176px` Awwwards SOTD ribbon `erblife0`):
   ```css
   .sotd-ribbon {
     --cell: 22px;
     --cols: 2;
     --rows: 8;
     top: round(down, 50% - var(--rows) * var(--cell) / 2, var(--cell)); /* 352px at 900px H */
     left: round(down, 100% - var(--cols) * var(--cell), var(--cell));  /* 1386px at 1440px W */
     height: calc(var(--rows) * var(--cell));                           /* 176px */
   }
   ```

---

### Pillar 4 — 13-Stop Perceptually Eased `color-mix` Scrims (Zero Mach-Band Striping)

A naive 2-stop `linear-gradient(to top, rgba(0,0,0,0.5), transparent)` produces a visible horizontal crease (Mach band) where the first derivative of luminance jumps discontinuously to zero. `/play`'s `.caption` eliminates banding completely via a **13-stop exponential ease-out alpha curve** spanning `calc(var(--tile) * 0.42)` (`134.4px` top fade + `20px` bottom pad on `320px` tiles):

```css
:root {
  --scrim-13-stop: linear-gradient(
    to top,
    color-mix(in srgb, #000 50.0%, transparent) 0%,
    color-mix(in srgb, #000 36.9%, transparent) 19%,
    color-mix(in srgb, #000 27.1%, transparent) 34%,
    color-mix(in srgb, #000 19.1%, transparent) 47%,
    color-mix(in srgb, #000 13.9%, transparent) 56.5%,
    color-mix(in srgb, #000  9.7%, transparent) 65%,
    color-mix(in srgb, #000  6.3%, transparent) 73%,
    color-mix(in srgb, #000  3.8%, transparent) 80.2%,
    color-mix(in srgb, #000  2.1%, transparent) 86.1%,
    color-mix(in srgb, #000  1.1%, transparent) 91%,
    color-mix(in srgb, #000  0.4%, transparent) 95.2%,
    color-mix(in srgb, #000  0.1%, transparent) 98.2%,
    transparent 100%
  );
}
```

Even when hovered over a pure `#FFFFFF` UI tile (see Board `04`, `"Details always matter"`), the white `16px/500` title floats with effortless legibility and zero visible box edge.

---

### Pillar 5 — Dual-Corner Refractive `--glass-shadow` & `radial-gradient` Perforated Masks with Alpha-Following `filter: drop-shadow()`

1. **Dual-Corner Refractive Liquid-Glass Specular Rims (`--glass-shadow`)**: Rather than a flat `1px` white inset border, translucent Cheval surfaces layer **two opposing diagonal corner highlights (`+1.5px/+1.5px` top-left and `-1.5px/-1.5px` bottom-right) plus a soft omnidirectional inner glow**:
   ```css
   :root {
     --glass-background: rgba(0, 0, 0, 0.03);
     --glass-outer-shadow: 0px 3px 12px rgba(118, 118, 118, 0.16);
     --glass-shadow:
       inset  1.5px  1.5px 0.5px -1.2px rgba(255, 255, 255, 0.90),
       inset -1.5px -1.5px 0.5px -1.2px rgba(255, 255, 255, 0.90),
       inset  0      0     2px    0.5px rgba(255, 255, 255, 0.75);
     --glass-shadow-hover:
       inset  2px  2px 0.5px -1.6px rgba(255, 255, 255, 0.90),
       inset -2px -2px 0.5px -1.6px rgba(255, 255, 255, 0.90),
       inset  0    0   2px    0.5px rgba(255, 255, 255, 0.80);
   }
   ```
2. **Perforated Paper Masks + Alpha-Following `filter: drop-shadow()`**: Standard `box-shadow` draws a rectangle around a masked element, ruining punched ticket teeth. Both the **Visitor Pass (`360×584px`)** and **Taste-Note Postage Stamps** punch `3.5px`-radius circular holes on a `12px` pitch with a **`0.5px` anti-aliased radial transition (`transparent 3.5px, #000 4px`)** on an inner masked element, while an **outer wrapper** applies `filter: drop-shadow(...)` so both the `0.5px` crisp paper hairline and ambient elevation contour every single punched perforation tooth:
   ```css
   .perforated-ticket-wrap {
     filter:
       drop-shadow(0 0 0.5px color-mix(in srgb, var(--palette-b100) 28%, transparent))
       drop-shadow(0 12px 18px color-mix(in srgb, var(--palette-b100) 12%, transparent));
   }
   .perforated-ticket {
     --tooth-pitch: 12px;
     background: var(--palette-b0);
     -webkit-mask-image:
       radial-gradient(circle at 6px 0,    transparent 3.5px, #000 4px),
       radial-gradient(circle at 6px 100%, transparent 3.5px, #000 4px);
     -webkit-mask-size: var(--tooth-pitch) 51%;
     -webkit-mask-position: 0 0, 0 100%;
     -webkit-mask-repeat: repeat-x;
   }
   ```

---

### Pillar 6 — Distortion-Free 17-Keyframe Analytic `clip-path: inset(... round 28/R px)` FLIP & Gliding `clip-path` Chip Highlights

Animating `transform: scale()` on an element with `border-radius: 28px` while changing its aspect ratio distorts circular corners into warped ellipses. Cheval solves this across two signature mechanisms:

1. **17-Keyframe Inverse-Radius Analytic FLIP (`/play` Lightbox `ee()`)**: Pre-samples `17` WAAPI keyframes (`M = 0..16`, `t = M / 16`) interpolating scale `R(t)` from `max(pic.w, pic.h) / min(target.w, target.h)` to `1.0`, translation `(D(t), j(t))`, and **inverse-scaled `clip-path`** `inset(${top / R}px ${right / R}px ${bottom / R}px ${left / R}px round ${28 / R}px)`. Because `R × (28 / R) === 28px` at every sample `t`, the tile's `28px` corners remain **mathematically circular at every millisecond** from `320×320` square crop to `495×660` portrait or `1040×584` widescreen video!
2. **Gliding `clip-path` Chip Overlays & Inchworm Segmented Tabs**:
   - **Role Chips (`Here as: Designer | Founder | Engineer | Recruiter | Friend`)**: Renders an active dark-filled duplicate row directly over the base row, clipped by `clip-path: inset(top right bottom left round 16px)` transitioning in `220ms cubic-bezier(0.22, 1, 0.36, 1)` — zero text color flicker mid-glide!
   - **Inchworm Segmented Controls (`e1vjtdtd0`)**: Transitions the leading inset edge in `160ms` and the trailing inset edge in `220ms`, imparting subtle elastic liquid stretch during tab travel.

---

### Pillar 7 — Asymmetric `90ms` Hover-In / `140ms` Hover-Out Timing, Calibrated Active Compression & Silent Tactility

Controls never use sluggish symmetric `300ms ease` transitions:

```css
:root {
  --hover-in: 90ms;
  --hover-out: 140ms;
  --ease-move: cubic-bezier(0.22, 1, 0.36, 1);
}

.cheval-interactive {
  transition:
    background-color var(--hover-out) ease-out,
    box-shadow var(--hover-out) ease-out,
    transform 100ms ease-out;
}
.cheval-interactive:hover {
  transition-duration: var(--hover-in), var(--hover-in), 100ms;
}
```

- **Calibrated Active Press Scale Table**:
  - Standard Cheval secondary / tertiary controls: `:active { transform: scale(0.99); }`
  - Split `SiteNav` CTAs, social pills (`.site-footer-pill`), Visitor Pass action buttons: `:active { transform: scale(0.97); }`
  - `/play` `42×42px` pixel-sky dock tile & Visitor Ink radio dots: `:hover { transform: scale(1.04); } :active { transform: scale(0.94); }`
  - Circular `48×48px` modal close `×` icon (`button.close > svg`): `:hover { transform: scale(1.1); } :active { transform: scale(0.9); }`
- **Window-Blur Energy Discipline**: `html[data-window-inactive] * { animation-play-state: paused !important; }` freezes every background animation the instant the tab/window blurs.

---

### Pillar 8 — Paper-Card Over Pixel-Sky Viewport (`[data-stage]`) & Multi-Tier Felt-Tip Absorbent Paper Highlighter

1. **Card-Over-Sky Stage Architecture (`.site-card` + `[data-stage="true"]`)**:
   - The outer frame (`eaerzwr1`) locks to `height: 100dvh; overflow: hidden; container: frame / inline-size; background: var(--sky-deep)`.
   - Each route renders inside `.site-card` (`position: absolute; inset: 0; contain: layout paint; background: var(--palette-b0)`), delegating vertical scroll (and `Lenis` smooth scrolling) to `[data-stage="true"]`. During route transitions (`[data-moving]`), `<canvas class="site-sky">` mounts beneath `.site-card` as the outgoing page card drops away like heavy cotton cardstock.
2. **Felt-Tip Absorbent Paper Highlighter (`highlightSelection`)**:
   - On fine-pointer devices (`@media (pointer: fine) and (hover: hover)`), native rectangular browser selection is suppressed (`html[data-selection-ink] :not(input, textarea)::selection { background: transparent }`).
   - Selecting editorial prose paints a procedural marker-stroke overlay (`[data-highlighters-overlay] > div { transform: scaleY(0.75) }`) tinted in the visitor's active ink (`rgba(102, 187, 255, 0.22)` default, `mix-blend-mode: screen` in dark mode) with organic edge waviness, paper grain absorbency, and subtle terminal ink pooling at stroke ends.

---

## 3. Complete Color, Typography & Multi-Density Token Reference

### 3.1 Core Neutral & Surface Ramp (Light vs. Dark — 100% Parity Across 334 Variables)

The editorial portfolio mounts with `[data-appearance="light"]` by design (light paper first, no navbar dark-mode toggle), while Cheval's complete `[data-appearance="dark"]` token sheet powers embedded operator dashboards (`Schneider Electric`), dark tooltips (`#1A1A1A`), and `[data-density="studio"]` dark workspaces:

| Token | Light Formula | Light HEX / RGBA | Dark Formula | Dark HEX / RGBA | Canonical Architectural Role |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `--palette-b0` | `#FFF` | **`#FFFFFF`** | `#000` | **`#000000`** | Primary `.site-card` paper, modal surface, sky pale cloud clearing |
| `--palette-b10` | `#F8F8F8` | **`#F8F8F8`** | `#101010` | **`#101010`** | Floating `SiteNav` left pill, `/play` `Mix/Sort` dock, tile placeholder fill, `48×48` close `×` |
| `--palette-b20` | `#CACACA` | **`#CACACA`** | `#414141` | **`#414141`** | Social pill hover (`#CACACA` from `#E4E4E4`), disabled tertiary ink |
| `--palette-b40` | `#9B9B9B` | **`#9B9B9B`** | `#656565` | **`#656565`** | Studio property labels, subtle chrome icons, `--fixed-dark-foreground-subtle` |
| `--palette-b60` | `#646464` | **`#646464`** | `#A3A3A3` | **`#A3A3A3`** | Secondary prose & metadata (**`5.92:1` AA** on `#FFF`), idle `SiteNav` links |
| `--palette-b80` | `#333333` | **`#333333`** | `#E4E4E4` | **`#E4E4E4`** | Primary button hover ink, read Everytake inbox threads |
| `--palette-b100` | `#000` | **`#000000`** | `#FAFAFA` | **`#FAFAFA`** | Primary display/body ink (**`21:1` AAA** Light / **`19.8:1` AAA** Dark), `"Book a call"` CTA pill |
| `--surface-card` | `#FFF` | **`#FFFFFF`** | `color-mix(in srgb, #FAFAFA 10%, #000)` | **`#191919`** | Elevated Studio/Operator card & active segmented-control thumb |
| `--surface-side` | `color-mix(in srgb, #000 2%, #FFF)` | **`#FAFAFA`** | `color-mix(in srgb, #FAFAFA 7%, #000)` | **`#111111`** | Secondary Studio inspector rail |
| `--surface-ground` | `color-mix(in srgb, #000 4%, #FFF)` | **`#F5F5F5`** | `color-mix(in srgb, #FAFAFA 4%, #000)` | **`#0A0A0A`** | Recessed workspace canvas & case-study `--lane-fill` |
| `--surface-hole` | `color-mix(in srgb, #000 5%, transparent)` | **`rgba(0,0,0,0.051)`** | `color-mix(in srgb, #FAFAFA 8%, transparent)` | **`rgba(255,255,255,0.078)`** | Recessed slider track / segmented control trough |
| `--input-background` | `#F6F6F6` | **`#F6F6F6`** | `#121212` | **`#121212`** | Text inputs (`inset 0 0 0 1px` `8%` ink hairline) |
| `--sidebar-background` | `#F3F3F3` | **`#F3F3F3`** | `#0B0B0B` | **`#0B0B0B`** | Cheval Studio left navigation sidebar |
| `--popover-background` | `#FFF` (`0.92` liquid) | **`#FFFFFF`** | `#1C1C1C` (`0.92` liquid) | **`#1C1C1C`** | `@base-ui/react` menus, popovers & toasts (`--shadow-float`) |
| `--tooltip-background` | `#1A1A1A` | **`#1A1A1A`** | `#2E2E2E` | **`#2E2E2E`** | High-contrast micro-tooltips (`#FFF`/`#FAFAFA` label, `#A8A8A8` shortcut detail) |
| `--button-primary-background` | `color-mix(in srgb, #000 8%, #FFF)` | **`#EBEBEB`** (`#E3E3E3` hover) | `color-mix(in srgb, #FAFAFA 17%, #000)` | **`#2B2B2B`** (`#323232` hover) | Cheval soft neutral button with `0.5px` `10%` ink ring |
| `--button-secondary-background` | `color-mix(in srgb, #000 88%, #FFF)` | **`#1F1F1F`** (`#333333` hover) | `color-mix(in srgb, #FAFAFA 90%, #000)` | **`#E1E1E1`** (`#CDCDCD` hover) | High-contrast inverted Cheval action button |
| `--button-danger` / `text` | `8%` `#F43` / `62%` `#F43` | **`#FFF0EF`** / **`#9E2A20`** | `14%` `#F65` / `72%` `#F65` | **`#392421`** / **`#FE8F83`** | Destructive action surface & accessible crimson text |

---

### 3.2 The 5 Pre-Paint Visitor Ink Accents (`html[data-ink]`) & Screen Isolation Guard

Applied synchronously in `<head>` from `localStorage["pass:pass"].ink` prior to first paint (`document.documentElement.dataset.ink = pass.ink`):

| Visitor Ink | Attribute Selector | `--palette-blue` (Sky Deep) | `--palette-blue-light` (Sky Mid) | `--link-default` | `--link-default-hover` | `--link-tint` |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Blue** *(Default)* | `:root` / `[data-ink="blue"]` | **`#00AAFF`** *(Dark `#66BBFF`)* | **`#77CCFF`** *(Dark `#99DDFF`)* | **`#0069B7`** | **`#006DBD`** | `rgba(0, 170, 255, 0.10)` |
| **Orange** | `html[data-ink="orange"]` | **`#FF9900`** *(Dark `#FF9900`)* | **`#FFBB66`** *(Dark `#FFCC88`)* | **`#8A5300`** *(`54%` `#F90` + `#000`)* | **`#945900`** *(`58%`)* | `rgba(138, 83, 0, 0.08)` |
| **Pink** | `html[data-ink="pink"]` | **`#FF44AA`** *(Dark `#FF44FF`)* | **`#FF88CC`** *(Dark `#FFAADD`)* | **`#A82D70`** *(`66%` `#F4A` + `#000`)* | **`#B53079`** *(`71%`)* | `rgba(168, 45, 112, 0.08)` |
| **Green** | `html[data-ink="green"]` | **`#44CC88`** *(Dark `#00DD55`)* | **`#88CCAA`** *(Dark `#99EE00`)* | **`#246C48`** *(`53%` `#4C8` + `#000`)* | **`#27744E`** *(`57%`)* | `rgba(36, 108, 72, 0.08)` |
| **Purple** | `html[data-ink="purple"]` | **`#8800FF`** *(Dark `#AA66FF`)* | **`#BB33FF`** *(Dark `#CC88FF`)* | **`#8100F2`** *(`95%` `#80F` + `#000`)* | **`#8800FF`** *(`100%`)* | `rgba(129, 0, 242, 0.08)` |

> **Critical Isolation Guard (`.keeps-blue` & `[data-screen]`)**: Embedded product replicas (Everytake, Cal.com, Schneider) must NOT turn pink or orange when a visitor customizes their pass ink. Always include:
> ```css
> [data-ink] [data-screen],
> [data-ink] .keeps-blue {
>   --palette-blue: var(--raw-blue);             /* #00AAFF */
>   --palette-blue-light: var(--raw-blue-light); /* #77CCFF */
>   --link-default: var(--raw-link);             /* #0069B7 */
> }
> ```

---

### 3.3 The 10 Semantic Pastel `--pill-*` Triads (Light & Dark)

Used for essay taxonomy chips (`culture`, `career`), case-study capability tags (`Design tool`, `Design engineering`, `AI`), decision highlights (`✓ I chose` in `--pill-blue`), and Studio status badges:

| Pill Hue | Light `--pill-<hue>` (BG) | Light `-hover` | Light `-ink` (Text) | Dark `--pill-<hue>` (BG) | Dark `-hover` | Dark `-ink` (Text) | Primary Usage |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`blue`** | `#E0EFFD` | `#D1E2F3` | **`#10406B`** | `#19324B` | `#26415B` | **`#AEDAFF`** | Case-study `✓ I chose` highlight, Stamp `#13` |
| **`orange`** | `#FFE7D3` | `#F4D9C5` | **`#6A3210`** | `#452813` | `#56361F` | **`#FDC89B`** | Warm craft tags, Stamp `#14` (*The desk*) |
| **`pink`** | `#FBE5F2` | `#F1D7E5` | **`#68234D`** | `#492038` | `#592E47` | **`#F9C1E0`** | Essay `culture` tag, Stamp `#15` (*Sensibility*) |
| **`green`** | `#DAF6E3` | `#CBE9D5` | **`#104A2F`** | `#163826` | `#234833` | **`#A2EBBF`** | Essay `career` tag, Stamp `#12`, telemetry OK |
| **`purple`** | `#EFE9FE` | `#E2DBF5` | **`#442A7B`** | `#332754` | `#413564` | **`#D8C6FC`** | Cheval `.intelligence` AI actions & badges |
| **`teal`** | `#D9F3F3` | `#CAE6E6` | **`#03464C`** | `#0D373B` | `#1B464A` | **`#9BE7E8`** | Data-viz series & spatial tags |
| **`yellow`** | `#FBF1C0` | `#EFE4B3` | **`#564207`** | `#392F0F` | `#4A3F1A` | **`#F4DE8C`** | Caution chips & sticky-note accents |
| **`red`** | `#FCE5E4` | `#F3D6D5` | **`#751F23`** | `#4E2020` | `#5E2E2D` | **`#FFBEBD`** | Error / alert status pills |
| **`gray`** | `#EFEFEF` | `#E1E1E1` | **`#424242`** | `#2B2B2B` | `#3A3A3A` | **`#D4D4D4`** | Work tags (`Design tool`, `Design engineering`, `AI`) |
| **`brown`** | `#F2E5DB` | `#E6D8CC` | **`#513423`** | `#3C291D` | `#4B3729` | **`#E6C7AD`** | Archival / physical material tags |

---

### 3.4 Multi-Density Geometry, Container Queries & Complete Typography Matrix

#### Container-Query Layout & Multi-Density Control Scale

```css
:root,
[data-density="default"] {
  /* Container-Query Page Rail (88px bilateral gutter at 1440px) */
  --page-max: 1264px;
  --page-margin: clamp(20px, 6.1cqi, 88px);
  --page-gutter: max(var(--page-margin), (100cqi - var(--page-max)) / 2);
  --pixel-grid: 22px;

  /* Cheval Control Height Ladder */
  --control-2xs: 20px; /* Micro Studio badges */
  --control-xs:  24px; /* Compact Studio icon buttons */
  --control-sm:  28px; /* Dense Studio segmented controls */
  --control-md:  32px; /* Social pills (.site-footer-pill) & default Studio buttons */
  --control-lg:  36px; /* Default Cheval form fields & action buttons */
  /* Site-level tactile heights: 44px Pass fields/buttons, 48px SiteNav pills & close circles, 54px /play dock */

  /* Cheval Radius Ladder */
  --radius-xxs: 4px;
  --radius-xs:  6px;
  --radius-sm:  8px;
  --radius-md:  10px;  /* Social pills & tooltips */
  --radius-lg:  12px;  /* Fields & surfaces (--radius-surface) */
  --radius-xl:  16px;  /* Cards (--radius-card) & mobile #site-menu drawer */
  --radius-xxl: 20px;
  --radius-xxxl: 28px; /* /play tiles & Lightbox media frame */
  --radius-round: 999px;
}

/* Studio Density ([data-density="studio"] — Everytake & Operator Replicas) */
[data-density="studio"] {
  font-family: -apple-system, BlinkMacSystemFont, "Inter Variable", "Inter", system-ui, sans-serif;
  font-size: var(--font-size-md); /* 13px / 18px */
  --field-height: 28px;
  --field-radius: 8px;
}
```

- **Container Query Breakpoints** (evaluated against `container: frame / inline-size`, never `100vw`, so pages respond identically inside Everytake Studio split panes!):
  - **Tablet**: `@container frame (max-width: 1199.98px)`
  - **Mobile**: `@container frame (max-width: 809.98px)`
  - **Coarse-Pointer Touch Target Expansion**: `@media (max-width: 820px) and (pointer: coarse)` expands icon hit targets to `44×44px`.

#### Measured Typography Hierarchy (`1440×900` Desktop & Fluid Container Clamps)

| Surface / Role | Font Stack | Desktop Size (`1440px`) | Fluid / Token Formula | Weight & Style | Line-Height | Tracking | Wrapping |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Homepage Hero Display H1** | `TRJN DaVinci` | **`132px`** | `--type-display`: `clamp(44px, 8.2cqi + 18px, 132px)` | `400 italic` | `147.84px` (`1.12`) | **`-0.04em`** (`-5.28px`) | `balance` |
| **Subpage Editorial H1 (`/about`, `/notes`)** | `TRJN DaVinci` | **`104.8px`** | `--type-title`: `clamp(56px, 7cqi + 4px, 112px)` | `400 italic` | `104.8px` (`1.00`) | **`-0.04em`** (`-4.19px`) | `balance` |
| **Case Study & Essay H1 (`/work/*`, `/notes/*`)** | `TRJN DaVinci` | **`60.32px`** | `--type-statement`: `clamp(36px, 2.8cqi + 20px, 64px)` | `400 italic` | `65.15px` (`1.08`) | **`-0.04em`** (`-2.41px`) | `balance` |
| **Cheval Global Semantic H1** | `Geist Variable` | **`46px`** | `46px` | `500 normal` | `46px` (`1.00`) | `-0.04em` (`-1.84px`) | `balance` |
| **Section Heading H2 (`Work`, `Taste notes`)** | `Geist Variable` | **`32px`** | `--font-size-display` (`32px`) | `500 normal` | `38.4px` (`1.20`) | `-0.01em` (`-0.32px`) | `balance` |
| **Visitor Pass Modal Title H2** | `TRJN DaVinci` | **`32px`** (`28px` mob) | `32px` | `400 italic` | `33.6px` (`1.05`) | `-0.01em` (`-0.32px`) | `balance` |
| **Case Study Problem / Decision H2** | `Geist Variable` | **`24px`** | `--font-size-xxl` (`24px`) | `500 normal` | `30px` (`1.25`) | `-0.01em` (`-0.24px`) | `balance` |
| **Visitor Pass Holder Name** | `Geist Variable` | **`22px`** (`18px` `>22` ch) | `22px` | `500 normal` | `26px` (`1.18`) | `-0.01em` (`-0.22px`) | `nowrap` |
| **Hero Intro Lead Paragraph** | `Geist Variable` | **`20px`** | `--font-size-xl` (`20px`) | `400 normal` | `29px` (`1.45`) | `0px` | `pretty` |
| **`/play` Lightbox H2 & `Sort` Lane Name** | `Geist Variable` | **`20px`** (`17px` tab / `15px` mob) | `20px` | `600 normal` | `24px` (`1.20`) | `-0.2px` / `0px` | `balance` |
| **Essay & Case Study Body Prose** | `Geist Variable` | **`16px`** | `--font-size-lg` (`16px`) | `400 normal` | `24px` (`1.50`) | `0px` | `pretty` |
| **`SiteNav` Links, `/play` Dock & Tile Caption** | `Geist Variable` | **`16px`** | `16px` | `400` (nav/dock) / `500` (CTA/caption) | `20px` / `20.8px` | `0px` | `nowrap` |
| **Modal Controls & Pass Subtitle** | `Geist Variable` | **`15px`** | `--font-size-body` (`15px`) | `400` / `500` | `22px` (`1.45`) | `0px` | `pretty` |
| **Base UI Controls, Pass Facts & Social Pills** | `Geist Variable` | **`14px`** | `--font-size-base` (`14px`) | `400` / `500` | `18px`–`24px` | `0px` (`tabular-nums`) | `nowrap` |
| **Cheval Studio Chrome & Tooltips** | `Inter Variable` / `Geist` | **`13px`** | `--font-size-md` (`13px`) | `400` / `500` | `18px` / `20px` | `0px` | `nowrap` |
| **`/play` Piece Counter & Micro Telemetry** | `Geist Variable` | **`12px`** / **`11px`** | `--font-size-sm` / `xs` | `400` / `500` | `16px` / `21px` | `0.01em`–`0.02em` | `tabular-nums` |
| **Code Blocks (`<pre>`, `Cursor` JSON)** | `Google Sans Code` | **`13px`** | `13px` | `400` / `500` | `20px` (`1.54`) | `0px` | `pre` |

---

## 4. Exhaustive `/play` (`Play v17`) 11-Subsystem Blueprint & Site-Wide Components

### 4.1 Complete `/play` (`Play v17`) 11-Subsystem Spatial Architecture

On `https://andreas.vision/play`, there are **zero `/play/<slug>` sub-routes**, **zero footer**, and **zero vertical page scrollbars** (`documentHeight === viewportHeight`). The entire route is a locked `max(560px, 100svh)` spatial canvas composed of **11 coordinated subsystems**:

#### Subsystem 01 — Locked `100svh` Container-Query Shell (`eaerzwr1` / `.site-card` / `e17fjwe0`)
- Locks `height: 100dvh; overflow: hidden; container: frame / inline-size; background: var(--sky-deep)` with inner `.site-card` (`contain: layout paint; background: var(--palette-b0) #FFFFFF`) and `.e17fjwe0` (`height: max(560px, 100svh); overflow: hidden`).

#### Subsystem 02 — Infinite 2D Toroidal Pan, Glide & Velocity-Throw Wall (`div.stage`)
- **4-Tier Responsive Tile Geometry (`fe(stageWidth)`)**:
  - `<= 480px` (Mobile): `--tile: 168px`, `gap: 24px` (`step = 192px`), `--radius: 28px`, `--band: 40px` (`rowStep = 232px`)
  - `481px – 810px` (Tablet): `--tile: 232px`, `gap: 36px` (`step = 268px`), `--radius: 28px`, `--band: 48px` (`rowStep = 316px`)
  - `811px – 1599px` (Desktop `1440px`): `--tile: 320px`, `gap: 52px` (`step = 372px`), `--radius: 28px`, `--band: 56px` (`rowStep = 428px`)
  - `>= 1600px` (XL Desktop): `--tile: 400px`, `gap: 64px` (`step = 464px`), `--radius: 28px`, `--band: 64px` (`rowStep = 528px`)
- **Toroidal Modulo Wrapping Equation**:
  ```js
  const wrap = (pos, period, margin) => ((((pos + margin) % period) + period) % period) - margin;
  ```
  - In **`Mix` (`data-mode="cloud"`)**: `114` pieces populate an `11 × 11` virtual matrix (`periodX = 4092px`, `periodY = 4092px` at `1440×900`), initially centered so piece `#0` sits at `x = (W - 320) / 2 = 560px`, `y = (H - 320) / 2 = 290px`. Panning infinitely in any X/Y direction wraps seamlessly with zero world boundaries.
  - In **`Sort` (`data-mode="grid"`)**: Organizes into **5 horizontal category lanes** (`x0 = var(--page-gutter) = 88px`, `y0 = 96px` desktop / `72px` mobile). Each lane wraps infinitely horizontally at `rowPieces.length * step`, while all 5 lanes wrap infinitely vertically at `5 * rowStep` (`2140px` at desktop)!
- **Exact Input & Inertial Physics**:
  - **Frame-Rate-Independent Lerp (`Qe = 0.12`)**: `alpha = 1 - Math.pow(1 - 0.12, dt * 60)`; `x += (tx - x) * alpha` until `|tx - x| <= 0.05px`.
  - **Pointer Drag & `900ms` Cubic-Out Throw**: `6px` Euclidean hysteresis (`Math.hypot(dx, dy) > 6`) activates `[data-dragging=""]` (`cursor: grabbing`). A rolling `100ms` pointer sample queue calculates release velocity `(vx, vy)` clamped to `[40px/s, 4000px/s]`. Release glides along `easeOutCubic(t) = 1 - (1 - t)^3` over **`900ms`** (total throw distance `0.3 * v`).
  - **2D Wheel & Keyboard Pan**: Trackpad/wheel applies `tx -= dx * 0.8`, `ty -= dy * 0.8`; `ArrowLeft/Right/Up/Down` steps `tx, ty` by `±120px`.

#### Subsystem 03 — Three.js Rounded-Box SDF Shader Wall (`GlWall`) & Resilient GPU DOM Fallback (`Ue`)
- **WebGL Pipeline**: `THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: "high-performance" })` at `pixelRatio = Math.min(dpr, 2)` with `OrthographicCamera(0, W, 0, -H, -1, 1)` and pooled unit `PlaneGeometry` meshes scaled to `(side, side, 1)`.
- **Analytical Rounded-Box SDF Fragment Shader (`glWall-_mMS6LBY.js`)**:
  - Computes exact signed distance `d` to a `320×320` box with `28.0` corner radius (`vec2 q = abs(p) - side * 0.5 + corner; float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - corner;`).
  - Applies **`4%` Viewport-Center Window Parallax (`Yt = 0.04`)**: Overscans texture UVs by `1.08×` and offsets `slide.xy` by `-clamp((tileCenter - vpCenter) / vpCenter, -1, 1) * (0.04 * side)` (`±12.8px` on `320px` tiles), turning every tile into a recessed physical window with depth parallax during panning.
  - Composites `--palette-b10` (`#F8F8F8`) placeholder fill → `ImageBitmap` (`300ms` cubic-out `seen`) → `8%` ink `1px` inner SDF border → sub-pixel `1.0 - smoothstep(-edge, edge, d)` outer corner alpha.
  - **Radial Deal & Hover `VideoTexture`**: Streams up to `6` concurrent `ImageBitmapLoader` textures radially from screen center (`2×` pan-direction lookahead). Mode switches fade out in `140ms` and deal tiles radially (`100ms` base + `30ms` per tile, `800ms` cubic-out). Resting the pointer on an animated piece swaps `uniforms.map` to a live `THREE.VideoTexture` (`<video muted loop playsInline>`).
  - **Rounded-Corner Euclidean Hit-Testing**: Checks `Math.hypot(max(0, |px - cx| - tile/2 + 28), max(0, |py - cy| - tile/2 + 28)) <= 28` so clicks in the empty space outside the `28px` corner arc never misfire.
- **GPU DOM Fallback (`Ue`)**: On WebGL absence or `webglcontextlost`, seamlessly mounts `translate3d()` `<button class="work">` tiles (`border-radius: 28px`, `.work::after { box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ink) 8%, transparent) }`, `.pic { inset: calc(var(--tile) * -0.04) }` parallax wrapper).

#### Subsystem 04 — Dual-Slot Ping-Pong 13-Stop Scrim Caption (`.hover[0..1] > .caption`)
- Alternates between two pre-mounted `320×320px` (`border-radius: 28px`) `.hover` DOM nodes (`slot = 1 - slot`) so rapid pointer movement across adjacent tiles smoothly cross-dissolves (`120ms ease-out`) the outgoing caption while fading in the incoming 13-stop eased scrim (`16px/500 Geist Variable`, `#FFFFFF`, `padding: calc(var(--tile) * 0.42) 22px 20px`; hidden `<=809.98px`).

#### Subsystem 05 — Keyboard Focus-Ring & Safe-Margin Auto-Pan Overlay (`button.piece` × 114)
- Mounts 114 invisible semantic `<button type="button" class="piece" aria-label="Open <title>">` overlays synced to tile coordinates. On keyboard `Tab` `:focus-visible`, reveals `outline: 3px solid #000000; outline-offset: 4px` + `.caption` and automatically lerps `(tx, ty)` whenever the focused tile sits within `24px` of horizontal edges or `96px` of top/bottom chrome!

#### Subsystem 06 — `Sort` Mode Infinite Category Swimlanes (`span.kind[data-kind]`)
- Renders 5 category band headers at `left: var(--page-gutter)` (`88px`), `height: var(--band)` (`56px` desktop), `gap: 10px`:
  1. **`Animations`** · `23 pieces` (`data-kind="animation"`)
  2. **`Interface`** · `30 pieces` (`data-kind="interface"`)
  3. **`Branding`** · `18 pieces` (`data-kind="branding"`)
  4. **`Photos`** · `36 pieces` (`data-kind="photo"`)
  5. **`Thank you`** · `7 pieces` (`data-kind="thanks"`) — **Total: `114` curated pieces**.
- Typography: `.name` in `20px / 24px` `Geist Variable 600` `#000000`; `.count` in `12px / 21px` `Geist Variable 400` `rgba(0,0,0,0.50)` `tabular-nums`.

#### Subsystem 07 — Floating `Mix | 7×7 Split-Quarter Pixel-Sky | Sort` Dock (`nav[aria-label="Layout"]`)
- **Geometry**: `198×54px` `#F8F8F8` (`--palette-b10`) pill (`border-radius: 999px; padding: 6px 16px; gap: 18px`) fixed at `bottom: 28px; left: 50%; transform: translateX(-50%); z-index: 40`.
- **Word Triggers (`.word`)**: `Mix` and `Sort` (`16px/400 Geist`, `opacity: 0.4` idle → `1.0` active/hover in `100ms ease-out`).
- **Center `42×42px` Morphing 7×7 Pixel-Sky Tile (`button.tile`)**:
  - Paints a deterministic seed-`12` `7×7` 5-tone pixel sky (`168×168px` offscreen canvas, `image-rendering: pixelated`) inheriting `--sky-deep / --sky-mid / --sky-pale` (live-updating across all 5 Visitor Inks!).
  - **`Mix` → `Sort` Split Physics**: `.whole` fades out in `60ms ease-out` while four `21×21px` `.quarter` spans (`.q0..q3`) spring-compress to **`transform: scale(0.8)`** (`16.8×16.8px` each, opening `#F8F8F8` cross-gutters between the 4 quadrants!) over **`320ms cubic-bezier(0.34, 1.36, 0.64, 1)`** (`36%` overshoot spring). Switching back to `Mix` springs `.quarter` back to `scale(1)` and cross-fades `.whole` back in after `220ms` (`80ms` fade) to eliminate sub-pixel seams.

#### Subsystem 08 — 17-Keyframe Analytic `clip-path` + `scale` FLIP Lightbox (`div[role="dialog"].e9rgf4e0`)
- **Aspect-Aware Stage Framing (`Oe(aspect, room)`)**: Clears `144px` top (`SiteNav` + `×` button) and `64px` bottom (`20px/600` title), clamping width to `min(W - 176, 1040, (H - 240) * aspect)` (`0.75` photo → `495×660px`; `1.08` Gridd canvas → `712.8×660px`; `1.78` video → `1040×584.3px` at `1440×900`).
- **Open / Mid-Air Interruptible Close**: Expands over **`520ms cubic-bezier(0.23, 1, 0.32, 1)`** across 17 analytic `clip-path: inset(... round 28/R px)` keyframes while `.backdrop` (`#FFFFFF`) fades in over `364ms`. Closing (`×`, backdrop click, or `Escape`) reverses in **`340ms`** — calling `grow.updatePlaybackRate(520 / 340); grow.reverse()` if interrupted mid-flight!
- **3-Stage Media Upgrade & Aligned `×` Pill**: Cached wall thumb → `[data-loaded]` high-res poster (`300ms`) → `[data-landed]` `<video autoplay loop muted playsinline>` + `inset 0 0 0 1px rgba(0,0,0,0.08)` hairline. The `48×48px` `#F8F8F8` circular `button.close` sits at `top: 84px; right: 100px` (`x: 1292px` at `1440px`) — vertically aligned directly beneath `SiteNav`'s `48×48px` `↗` circle!

#### Subsystem 09 — Floating Split `SiteNav` (`header.eahqtqc0`)
- **Left `#F8F8F8` Pill (`364.3×48px`, `padding: 0 28px 0 18px`, `border-radius: 9999px`)**:
  - **5-Part Galloping Cheval Horse SVG Rig (`26.19×22px`, `viewBox="0 0 25 21"`)**: Masked body + 4 `<clipPath>` segments and 2 joint circles (`(4.6, 14.6)` shoulder, `(3.24, 17.51)` fetlock) animating `.head` (`-1°..+4°`), `.leg` (`-4°..+64°`), `.hoof` (`0°..-88°`), and `.curl` tail (`-20°..+7°`) over `1500ms`.
  - **Links (`margin-left: 51px; gap: 25px`)**: `Work`, `About`, `Writing`, `Play` (`#646464` idle → `#000000` hover / `[aria-current="page"]` in `100ms`).
  - **Mobile Asymmetric 2-Dot Toggle & `#site-menu` Drawer (`<=809.98px`)**: `36×40px` button (`border-radius: 8px 20px 20px 8px` concentric inside `24px` pill end) unrolls `#site-menu` (`#F8F8F8`, `16px` radius, `clip-path: inset(0 round 16px)` over `500ms cubic-bezier(0.2, 0.715, 0.205, 0.99)`) containing **four `64×64px` (`border-radius: 22%` squircle) 5-tone pixel-sky route canvases** (`Work` card, `About` cloud, `Writing` lines, `Play` triangle), staggered `scaleX(0→1)` dividers, and 5 `#E4E4E4` `10px`-radius social pills.
- **Right Split CTA (`"Book a call"` + `48×48px` `-45°` Dual-Arrow Relay)**:
  - `130.8×48px` `#000000` `"Book a call"` pill (`16px/500 #FFFFFF`) + `8px` gap + kissing `48×48px` `#000000` round arrow pill. Hover animates `@property --arrow-active: 0 → 1` over **`600ms cubic-bezier(0.77, 0, 0.175, 1)`**, launching the primary `-45°` arrow to `translate(150%, -150%)` while `.arrow.trail` glides in from `translate(-150%, 150%)` to `(0, 0)`.

#### Subsystem 10 — `22px`-Snapped Awwwards SOTD Ribbon (`a.erblife0`)
- Fixed right-edge `54×176px` (`2 × 8` `22px` cells) `#FFFFFF` vertical badge quantized via `top: round(down, 50% - 88px, 22px)` (`352px`) and `left: round(down, 100% - 44px, 22px)` (`1386px`); hidden `<=809.98px`.

#### Subsystem 11 — Global `StudioCubePass` `48×48px` Dock & Perforated `Visitor Pass No. 128` Modal
- Bottom-right `48×48px` `#F8F8F8` circular dock (`right: calc(var(--page-gutter) + 12px); bottom: 24px`, `box-shadow: 0 0 0 0.5px rgba(0,0,0,0.10), 0 12px 32px -8px rgba(0,0,0,0.18)`) housing the visitor's `20×20px` 5×5 pixel-sky cube and `4px` hover ticket slot. Clicking expands (macOS Genie trajectory) into the full-bleed pixel-sky **Visitor Pass Overlay**:
  - **`360×584px` Perforated Ticket**: Top/bottom `radial-gradient` punched teeth + internal dotted tear line + alpha-following `drop-shadow`, `Visitor pass · No. 128`, `320×320px` 16×16 procedural pixel-sky artwork, holder name (`22px/500`), role subtitle, visit metadata (`First visit`, `Visits`), `24×3` pixel barcode checksum (`D2PK-ZTAU`), and **`rotateY(180deg)` 3D flip** revealing a 42-slot (`6×7`) earned Taste-Note postage-stamp album.
  - **`344px` Pass Customizer Card**: Live `Name` input, `clip-path`-gliding `Here as` role chips, **5 Visitor Ink radio swatches** (`blue | orange | pink | green | purple`), spinning `New sky` seed button, and `@2x` offscreen `<canvas>` PNG exporter.

---

### 4.2 Site-Wide Editorial & Multi-Density Studio Components (`/`, `/work/*`, `/about`, `/notes/*`)

1. **Parting 5-Tone Pixel-Sky Hero → Inline `[Sky]` Wordmark Badge (`/`)**: Full-bleed `22px` dithered pixel sky parts around `"Designer who / ships with vision"` (`132px` `TRJN DaVinci Italic`) and collapses on scroll into a crisp inline pixel-sky square inside `"Design [Sky] Engineer / who ships growth"`.
2. **Live Multi-Density Product Replicas (`covers-B7DOm0qd.js`)**:
   - **Everytake Prototyping Studio (`[data-density="studio"]`, Light)**: Real interactive DOM replica (`13px Inter Variable`, `0.5px` `--shadow-card`, `Inbox ▾ · Thread list that reads in one pass ▾`, `Layers | Studio | Guide` inchworm tabs, `Files | Decisions` tree, and `v11 / v12` canvas nodes) wrapped in `.keeps-blue`.
   - **Cal.com Discover (Light Marketplace + Orthographic Dotted Globe)**: Interactive `"Services in New York ▾"` sentence search bar, category filter chips, and spatial community globe.
   - **Schneider Electric EcoStruxure EMS (`[data-appearance="dark"]` / `[data-look="operator"]`)**: High-density `#000000` / `#101010` / `#191919` green-hydrogen Single-Line Diagram with `#00DD55` active megawatt flows, `#66BBFF` telemetry nodes, `#FF9900` warnings, and `tabular-nums` kW/MW readouts.
3. **Case Study `"The decisions behind the screens"` Diff Cards (`/work/*`)**: Sticky left progress-rail TOC paired with side-by-side architectural tradeoff cards comparing **`✓ I chose`** (highlighted in `--pill-blue` `#E0EFFD`) against **`× I turned down`** (muted preview) plus an honest **`What it cost`** engineering footnote.
4. **Perforated Postage-Stamp Taste Notes & `"In short"` Essay Ledger (`/`, `/notes/*`)**: Tilted radial-perforated stamps (`#15` Pink tuning fork, `#14` Orange tape roll, `#13` Blue compass dividers, `#12` Green open book) leading to `60.32px` `TRJN DaVinci` essays with pastel `--pill-*` tags, `♥` like counter, and a 2-column `"In short"` executive summary table.
5. **Monumental Diagonal-Hatched Cheval Footer**: `TRJN DaVinci` full-name signature, 5 `#E4E4E4` social pills, `@number-flow/react` rolling visitor counter (`30,309 visitors`), 3-city live `tabular-nums` sun/moon clocks (`Wrocław`, `Amsterdam`, `San Francisco`), and a giant diagonal-line-hatched `#00AAFF` Cheval horse monument.

---

## 5. Strict Engineering Do / Don't Anti-Patterns

| Do (`andreas-vision-precision` Standard) | Don't (Generic Boilerplate Regression) |
| :--- | :--- |
| **DO** draw card, button, popover, and modal perimeters with **`0.5px` spread `box-shadow` rings** (`0 0 0 0.5px color-mix(in srgb, var(--palette-b100) 8%..10%, transparent)`) and `8%` ink SDF borders in WebGL. | **DON'T** slap `border: 1px solid #E5E7EB` or Tailwind `border-zinc-200` onto cards — `1px` CSS borders bloat to `2` physical pixels on `@2x` Retina displays. |
| **DO** reserve **`TRJN DaVinci Italic`** (`-0.04em` tracking, `text-wrap: balance`) for high-drama editorial headlines (`132px`, `104.8px`, `60.32px`, `32px` Pass modal) and pair with **`Geist Variable`** (`16px/24px`) for prose and UI. | **DON'T** set body paragraphs or dense UI controls in italic serif, and **DON'T** set hero statements in flat generic `Inter 700` without calligraphic contrast. |
| **DO** quantize every pixel-sky cell to integer DPR coordinates (`Math.round(x * dpr)`), generate **5 tones from 3 colors via `50%` `2×2` checkerboards**, and snap adjacent fixed chrome with `CSS round(down, ..., 22px)`. | **DON'T** upscale pixel skies with bilinear canvas smoothing, soft CSS `blur()` clouds, or fractional grid offsets that cause `1px` hairline seams between blocks. |
| **DO** use the **13-stop perceptually eased `color-mix` scrim** (`--scrim-13-stop`) over `42%` tile height so white captions float invisibly over bright `#FFFFFF` UI tiles. | **DON'T** use 2-stop `linear-gradient(to top, rgba(0,0,0,0.6), transparent)` scrims — they produce harsh Mach-band stripes across photography and light UI cards. |
| **DO** punch ticket/stamp perforations via `mask-image: radial-gradient(circle, transparent 3.5px, #000 4px)` on an inner node and apply **`filter: drop-shadow(...)` on the parent wrapper**. | **DON'T** apply CSS `box-shadow` to a `mask-image` element — `box-shadow` is clipped or rendered as a flat un-punched rectangle ignoring the perforation teeth. |
| **DO** execute `/play` tile-to-lightbox zooms with **17-keyframe analytic `clip-path: inset(... round 28/R px)` + `scale(R)`** so `28px` corners remain circular across aspect-ratio changes. | **DON'T** scale a `border-radius: 28px` box directly between a `1:1` tile and a `16:9` or `3:4` frame — CSS `scaleX/scaleY` warps corners into ovals. |
| **DO** split `/play`'s `42×42px` 7×7 pixel-sky dock tile into four `scale(0.8)` quadrants using **`320ms cubic-bezier(0.34, 1.36, 0.64, 1)`** (`36%` overshoot spring) when entering `Sort` mode. | **DON'T** replace the tactile split-quarter pixel-sky dock with a generic text dropdown or plain segmented tabs. |
| **DO** isolate embedded product mockups (`Everytake`, `Cal.com`, `Schneider`) with **`.keeps-blue` / `[data-screen]`** so Visitor Ink switching (`orange`, `pink`, `green`, `purple`) re-inks site skies & links without corrupting product screenshots. | **DON'T** allow global `[data-ink]` accent overrides to recolor semantic status LEDs or brand-locked client UI replicas. |
| **DO** use **asymmetric hover timings** (`90ms` in / `140ms` out), calibrated active scale compression (`0.94`–`0.99`), and silent visual physics. | **DON'T** use sluggish `300ms ease` hover transitions or inject synthetic Web Audio click noises (`AudioContext` oscillators are `0%` present on `andreas.vision`). |
| **DO** lock `/play` to a **zero-footer, zero-page-scroll `max(560px, 100svh)` spatial stage** with `0.12` frame lerp, `900ms` cubic-out velocity throw, toroidal wrapping, and `button.piece` `:focus-visible` auto-panning. | **DON'T** build `/play` as a standard vertical-scrolling Masonry page with a footer at the bottom or inaccessible `<canvas>` tiles lacking keyboard focus overlays. |

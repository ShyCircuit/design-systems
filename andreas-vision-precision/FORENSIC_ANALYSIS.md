# Forensic Design-Engineering, Crispness & Tech Stack Analysis — `andreas.vision` (`andreas-vision-precision`)

> **Forensic Target:** [`https://andreas.vision/`](https://andreas.vision/) (`/` Homepage, [`/play`](https://andreas.vision/play), `/about`, `/notes`, `/notes/<slug>`, `/work/design-studio`, `/work/cal-discover`, `/work/schneider`, and `/pass/<number>`)
> **Creator:** **Andreas Kruszakin** (*Andreas Kruszakin-Liboska* — Senior Product Design Engineer at Cal.com; creator of **Cheval** & **Everytake**; Awwwards Site of the Day & Digital Creative Talent Awards 2026 Winner)
> **System Codename (`04`):** `andreas-vision-precision` — *Cheval Tactile Editorial, Bayer-Dithered Pixel Sky & WebGL SDF Spatial Precision*
> **Companion `/play` Deep-Dive:** See [`PLAY_COMPONENTS_FORENSICS.md`](./PLAY_COMPONENTS_FORENSICS.md) for the exhaustive component-by-component DOM, CSS, GLSL shader, physics, and 114-piece specification of `https://andreas.vision/play`.
> **Machine-Readable Tokens:** See [`tokens/raw-extracted-tokens.json`](./tokens/raw-extracted-tokens.json) (`334` resolved Light & Dark CSS custom properties + 5 Visitor Ink themes + typography & physics tokens).

---

## 1. Definitive Tech Stack & Component Library Verdict

Live DOM inspection, SSR `<style data-emotion>` extraction, and complete bundle analysis (`site-CD-PfkOp.js`, `chrome-BM4NYnxB.js`, `play-v17-l0QLRjR4.js`, `glWall-_mMS6LBY.js`, `landing-v93-W2YzVujt.js`, `covers-B7DOm0qd.js`, `sections-B3CaWLiF.js`, `pass-CXq16VZ2.js`, `StudioCubePass-MpQsqspi.js`) prove **100% ground-truth architecture**:

| Layer | Verdict | Concrete Forensic Proof (DOM, CSS & JS Bundle Signatures) |
| :--- | :--- | :--- |
| **Build, Bundler & SSG Architecture** | **Vite SSG + Pre-Rendered Critical Emotion HTML + React 19 Client Hydration (`hydrateRoot`)** | Zero Next.js (`_next/` absent), zero Astro (`astro-island` absent). Assets use Vite content hashes (`/assets/site-CD-PfkOp.js`, `/assets/play-v17-l0QLRjR4.js`, `const __vite__mapDeps = ...`). Every route ships pre-rendered HTML with 7 inline `<style data-emotion="...">` blocks, a pre-hydration SEO `<div data-crawler>` stripped on `hydrateRoot()`, and versioned route chunks (`landing-v93`, `play-v17`, `about-v58`, `cheval-studio-v31`, `cal-discover-v18`, `schneider-v21`, `note-v19`) authored inside Andreas's own **Everytake** prototyping studio. |
| **UI Framework & Compiler** | **React 19 + React Compiler (`react/compiler-runtime`)** | `Symbol.for("react.memo_cache_sentinel")` memoization cache (`rn.c(N)`) compiled across all components in `site-CD-PfkOp.js`, paired with `flushSync` for frame-exact FLIP and modal transitions. |
| **Private Design System** | **`@andreaskruszakin/cheval` (*Cheval*)** | Direct bundle import `@andreaskruszakin/cheval` in `covers-B7DOm0qd.js` and documented in `/llms.txt` (*"Cheval is his own design system, and it is private"*). Implements dual-density tokens (`:root, [data-density="default"]` vs `[data-density="studio"]`), dual appearance themes (`[data-appearance="light"]` and `[data-appearance="dark"]`), and 15+ button variants (`e9ntuj70`). |
| **Headless UI Primitives** | **`@base-ui/react` (*Base UI*) — NOT `shadcn/ui`, NOT `Radix UI`, NOT `Tailwind`** | Zero `data-radix-*`, zero `--tw-*` / Tailwind classes in production site styles. `chrome-BM4NYnxB.js` embeds `@base-ui/react` (`vE("https://base-ui.com/production-error", "Base UI")`, `data-base-ui-focusable`, `data-base-ui-focus-guard`, `data-base-ui-inert`, `data-base-ui-portal`, `data-base-ui-scroll-locked`, `data-base-ui-click-trigger`, `data-base-ui-tooltip-trigger`, `data-checked` / `data-unchecked`). *(Note: `/work/cal-discover` displays a code snippet string of Cal.com's Tailwind markup inside a `<pre>` showcase, while `andreas.vision` itself runs 100% on Emotion + Cheval CSS variables.)* |
| **CSS Engine** | **Emotion (`@emotion/react` + `@emotion/styled`) + Modern CSS (`@container`, `color-mix(in srgb | oklab)`, `round(down, ...)`, `@property`)** | `e2({ key: "css" })` with `compat = true`; deterministic Emotion targets (`eaerzwr1`, `ernrtxc0`, `eahqtqc0`, `e13bari70`, `e1uyiae0`, `e9rgf4e0`, `e9ntuj70`, `e1s8vjys0`); container-query layout (`container: frame / inline-size` with `@container frame (max-width: 1199.98px)` and `809.98px`). |
| **WebGL / 3D / Canvas Engines** | **Three.js (`OrthographicCamera` + Custom SDF `ShaderMaterial` in `GlWall`, 3D Globe) + Procedural 2D `Path2D` Pixel-Sky Engine** | `/play` runs `GlWall` (`glWall-_mMS6LBY.js`) using Three.js `WebGLRenderer` (`antialias: false`, `pixelRatio: min(dpr, 2)`), `ImageBitmapLoader`, `VideoTexture`, and a custom rounded-box Signed Distance Field GLSL fragment shader, with automatic fallback to GPU-composited DOM (`Ue`) on `webglcontextlost`. |
| **Motion, Physics & Smooth Scroll** | **Custom `rAF` Inertial Physics + Web Animations API (17-step Analytic `clip-path` FLIP) + Framer Motion Springs + `Lenis` + `@number-flow/react`** | Spring tokens in `site.js`: `reveal: { type: "spring", stiffness: 180, damping: 18 }`, `menu: { stiffness: 500, damping: 30, duration: 0.3 }`, `snap: { stiffness: 640, damping: 36 }`. Smooth scrolling via `Lenis` bound to `[data-stage="true"]`. Rolling numeric counters (`30,309 visitors`) powered by `@number-flow/react` Shadow DOM (`--_number-flow-d*` + `mix-blend-mode: plus-lighter`). |
| **Audio / Sound Check** | **Silent-by-Design Tactile Visual Feedback (Zero Web Audio Click Synthesizer)** | Bundle scan confirms zero `AudioContext` / `createOscillator` click sounds; all `<video>` clips run `muted: true, loop: true, playsInline: true`. Tactile "click" feel is achieved visually via asymmetric hover/active timings (`90ms` in, `140ms` out, `scale(0.94)`–`scale(0.99)` press). |
| **Iconography** | **214 Custom Cheval `14×14` & Animated SVG Chunks + `@hugeicons/react` (`HugeiconsIcon` `24×24`) + Articulated Cheval Horse Rig** | Lazy-loaded bespoke icon modules (`ArrowRightAnimated`, `CheckAnimated`, `ButtonArc`, `AgentDone`, etc. on a `0 0 14 14` grid with dual-tone `opacity: 0.6` layers) plus `HugeiconsIcon` (`displayName = "HugeiconsIcon"`) and the 5-part masked Cheval galloping horse SVG (`e115rfsu0`). |
| **AI & Agent Infrastructure** | **Streamable HTTP MCP Server (`/mcp`), `/.well-known/mcp/server-card.json`, `/.well-known/poppy.json`, `/llms.txt`, `/llms-full.txt`** | Built-in read-only Model Context Protocol server exposing `get_profile`, `list_work`, `get_case_study`, `list_notes`, `get_note`, `search_notes`, and `get_contact`. |

### Why It Looks Far Crisper Than Standard Component Libraries
Standard `shadcn/ui` or Tailwind templates rely on `1px solid` CSS borders (which render as 2 physical pixels on `@2x` Retina displays and look heavy), linear 2-stop black gradients (which produce visible Mach-band stripes), rectangular `box-shadow` on masked shapes, and generic `Inter` across both prose and display headlines. Andreas replaces every one of those defaults with **hardware-pixel-aware optical engineering** detailed below.

---

## 2. The 8-Pillar "Crispiness" Engineering Formula

### Pillar 1 — True 1-Hardware-Pixel Retina Hairlines (`0.5px` CSS Spread Shadows & GLSL `smoothstep` Edges)
On a `@2x` Retina screen, a `1px` CSS border occupies `2` physical device pixels. Cheval eliminates thick borders across cards, buttons, popovers, modals, and docks by using **`0.5px` spread `box-shadow` rings** mixed in sRGB against `--palette-b100`:
- `--shadow-edge`: `0 0 0 0.5px color-mix(in srgb, var(--palette-b100) 10%, transparent)` (`12%` in dark mode) — resolves to **1 exact physical pixel** at `rgba(0, 0, 0, 0.10)`.
- `--shadow-card`: `0 0 0 0.5px color-mix(in srgb, #000 8%, transparent), 0 1px 1px -1px rgba(0,0,0,0.10), 0 1px 2px 0 rgba(0,0,0,0.05)`.
- `--shadow-float` (Modals, Popovers, Toasts, Sidebars): `0 0 0 0.5px rgba(0,0,0,0.09), 0 1px 3px rgba(0,0,0,0.03), 0 8px 24px -6px rgba(0,0,0,0.06)`.
- **Inside WebGL (`/play` `GlWall` fragment shader):** Even GPU-rendered tiles draw an anti-aliased `1px` `8%` ink inner border directly in GLSL (`colour = mix(colour, ink, 0.08 * smoothstep(-1.0 - edge, -1.0 + edge, d))` where `edge = (1.0 / pixelRatio) * 0.5`), preventing white-background UI screenshots from bleeding into the `#FFFFFF` canvas!

### Pillar 2 — High-Contrast Renaissance Italic Display (`TRJN DaVinci`) Paired with Tightened `Geist Variable` & Zero-CLS Fallbacks
Instead of using one sans-serif everywhere, `andreas.vision` pairs an ultra-high-contrast calligraphic italic serif with a precision technical neo-grotesk under global `-webkit-font-smoothing: antialiased; text-rendering: optimizeLegibility; font-feature-settings: "liga", "kern"`:
- **`TRJN DaVinci` (`italic 400`, `-0.04em` tracking, `text-wrap: balance`):** Used strictly for hero statements (`132px` / `1.12` leading), subpage titles (`104.8px` / `1.00`), case-study & essay titles (`60.32px` / `1.08`), postage-stamp titles, Visitor Pass modal headers (`32px` / `1.05`), and footer signature. Its razor-thin hairlines and sharp serifs create editorial drama against crisp pixel-art squares.
- **`Geist Variable` (`100–900` WOFF2, preloaded):** Powers all navigation (`16px / 400`), body prose (`16px / 24px`, upgraded from `14px` in `v31` specifically for effortless reading), UI pills (`13px–15px / 500`), and `tabular-nums` counters (`ul { font-variant-numeric: tabular-nums }`).
- **Surgical Zero-CLS `@font-face` Metric Overrides:** Before web fonts arrive, `"DaVinci Georgia"` (`size-adjust: 94.3%; ascent-override: 88%; descent-override: 26.5%; line-gap-override: 12.7%`), `"DaVinci Noto"` (`size-adjust: 91.4%`), and `"Geist Stand-in"` (`size-adjust: 102%`) lock line breaks to zero layout shift.

### Pillar 3 — Integer `22px` Pixel-Sky Grid Snapping (`CSS round(down, ...)` & `Path2D` Quantization)
Pixel art looks blurry or awkward the moment it sits at fractional coordinates or gets sliced mid-cell by UI chrome:
- Every procedural 2D sky canvas (`b4`, `Ee`) multiplies coordinates by `devicePixelRatio` and snaps rectangle edges via `Math.round(x * dpr)` and `w = Math.round((x + step) * dpr) - Math.round(x * dpr)` so adjacent pixel blocks share **zero sub-pixel seams**, paired with `image-rendering: pixelated`.
- **5 Tones from 3 Colors via Checkerboard Dithering (`g4`):** Passing `{ deep: #0AF, mid: #7CF, pale: #FFF }` produces a 5-tone palette `[deep, dither(deep, mid), mid, dither(mid, pale), pale]` using crisp 50% pixel checkerboards — giving nostalgic print halftone warmth with zero blur.
- **UI Chrome Snapped to the Pixel Grid:** The fixed Awwwards ribbon (`erblife0`) literally uses modern CSS math `top: round(down, 50% - var(--rows) * var(--cell) / 2, var(--cell)); left: round(down, 100% - var(--cols) * var(--cell), var(--cell));` with `--cell: 22px; --cols: 2; --rows: 8` so its edges land **on exact `22px` sky-pixel boundaries**!

### Pillar 4 — 13-Stop Perceptually Eased Scrim Gradients (Zero Mach-Band Striping)
A standard `linear-gradient(to top, rgba(0,0,0,0.5), transparent)` creates a harsh visible edge where alpha hits `0%`. On `/play`, `.caption` uses a **13-stop exponential ease-out curve** in `color-mix(in srgb, var(--palette-b100) X%, transparent)`:
`50% (0%) → 36.9% (19%) → 27.1% (34%) → 19.1% (47%) → 13.9% (56.5%) → 9.7% (65%) → 6.3% (73%) → 3.8% (80.2%) → 2.1% (86.1%) → 1.1% (91%) → 0.4% (95.2%) → 0.1% (98.2%) → 0% (100%)` over `padding-top: calc(var(--tile) * 0.42)` (`134.4px` on `320px` tiles). White caption text floats effortlessly over bright UI cards with no visible dark box.

### Pillar 5 — Dual-Corner Refractive Liquid-Glass Specular Rims & Alpha-Aware `drop-shadow()` Perforations
- **Refractive Glass Tokens (`--glass-shadow`):** Instead of a flat `1px` white inset border, Cheval's glass token layers **two opposing diagonal corner highlights plus an omnidirectional inner glow**:
  `inset 1.5px 1.5px 0.5px -1.2px rgba(255, 255, 255, 0.9), inset -1.5px -1.5px 0.5px -1.2px rgba(255, 255, 255, 0.9), inset 0 0 2px 0.5px rgba(255, 255, 255, 0.75)` (expanding to `±2px / -1.6px` on hover).
- **Perforated Paper Masks + `filter: drop-shadow()`:** Both the **Taste Notes Postage Stamps** and the **Visitor Pass Ticket (`360×584px`)** punch circular `3.5px`-radius holes on a `12px` pitch using CSS `mask: radial-gradient(circle at center, transparent 3.5px, black 4px) ...` (`0.5px` anti-aliased ramp!) and wrap the parent in `filter: drop-shadow(0 0 0.5px rgba(0,0,0,0.28)) drop-shadow(0 12px 18px rgba(0,0,0,0.12))` so both the crisp `0.5px` paper edge and ambient shadow **follow every individual punched perforation tooth**!

### Pillar 6 — Distortion-Free `clip-path` + `scale` Analytic FLIP & Gliding Pill Highlights
Scaling a DOM element with `border-radius: 28px` warps its corners into ovals whenever aspect ratio changes.
- **17-Keyframe Inverse-Radius FLIP (`/play` Lightbox `ee()`):** Pre-computes 17 keyframes (`offset: 0..1`) combining `translate(D, j) scale(R)` with `clipPath: inset(T/R px G px J px _/R px round 28/R px)` so the `28px` corner radius stays **mathematically circular at every millisecond** from `320×320` square tile to full aspect-ratio video!
- **`clip-path` Gliding Role Chips (`Rt`) & Inchworm Segmented Controls (`e1vjtdtd0`):** Active chip highlights duplicate the chip row inside an overlay clipped by `clip-path: inset(y px R px B px L px round 16px)` (`220ms cubic-bezier(0.22, 1, 0.36, 1)`), while segmented tabs transition the leading edge in `160ms` and trailing edge in `220ms` for subtle liquid stretch.

### Pillar 7 — Asymmetric Micro-Interaction Timing & Tactile Press Physics
Cheval never uses lazy `300ms ease` on controls:
- **Fast-In / Calm-Out Hover Asymmetry:** `--hover-in: 90ms` vs `--hover-out: 140ms` — controls respond instantaneously under the pointer (`90ms`) and settle gently (`140ms`) as the pointer leaves.
- **Calibrated Active Scale Compression:** Secondary/tertiary buttons compress to `scale(0.99)`, social pills & pass buttons to `scale(0.97)`, pixel-sky dock tile & ink swatches to `scale(0.94)`, and modal close `×` SVGs expand to `scale(1.1)` on hover and `scale(0.9)` on press.
- **Energy Saving on Blur:** `html[data-window-inactive] * { animation-play-state: paused !important; }` halts every CSS animation the instant the browser window loses focus.

### Pillar 8 — Paper-Card Viewport Architecture & Organic Felt-Tip Text Selection
- **Card-Over-Sky Viewport Frame (`.site-card` + `[data-stage]`):** `html, body` lock to `100dvh; overflow: hidden` over `--sky-deep`. Each page renders inside `.site-card` (`contain: layout paint; background: var(--palette-b0)`) with scrolling delegated to `[data-stage="true"]`. On route navigation, `[data-moving]` mounts `<canvas class="site-sky">` underneath while the old page card literally falls away like heavy stock paper to reveal the new page card!
- **Felt-Tip Absorbent Paper Highlighter (`highlightSelection`):** On fine-pointer devices (`@media (pointer: fine) and (hover: hover)`), native `::selection` is made transparent (`html[data-selection-ink] :not(input, textarea)::selection { background: transparent }`) and replaced by a procedural marker-stroke overlay (`[data-highlighters-overlay] > div { transform: scaleY(0.75) }`) with simulated edge waviness, paper absorbency, and ink pooling!

---

## 3. Complete Color System (Light, Dark & 5 Visitor Ink Accents)

### 3.1 Theme Architecture: How Light, Dark & Visitor Inks Work
1. **Site Shell Appearance:** The portfolio root container mounts with `data-appearance="light"` (`#FFFFFF` paper `--palette-b0`, `#F8F8F8` pill surface `--palette-b10`, `#000000` primary ink `--palette-b100`). There is **no manual dark-mode toggle button** in the site navbar — the editorial portfolio itself is intentionally light-paper-first.
2. **Full Cheval `[data-appearance="dark"]` Token Parity (334/334 Variables):** `css-global tkbvfz` ships the complete `[data-appearance="dark"]` token sheet (`--palette-b0: #000000`, `--palette-b10: #101010`, `--palette-b100: #FAFAFA`, `color-scheme: dark`), which powers **embedded dark product screens and case-study operator views** (most notably the Schneider Electric green-hydrogen operator Single-Line Diagram `[data-look="operator"]` on `/` and `/work/schneider`, dark tooltips `#1A1A1A`, and fixed-dark UI controls `--fixed-dark-*`).
3. **5 Pre-First-Paint Visitor Ink Accents (`blue`, `orange`, `pink`, `green`, `purple`):** Stored in `localStorage["pass:pass"].ink` and applied synchronously in `<head>` (`document.documentElement.dataset.ink = pass.ink`) before first paint! Remaps `--palette-blue`, `--palette-blue-light`, and `--link-*` site-wide (repainting pixel skies, `/play`'s layout dock tile, focus states, and links) while protecting product mockups via `[data-ink] [data-screen], [data-ink] .keeps-blue { --palette-blue: var(--raw-blue); }`.

### 3.2 Core Grayscale & Surface Tokens (Light vs. Dark)

| Token | Light Raw Formula | Light Computed HEX/RGBA | Dark Raw Formula | Dark Computed HEX/RGBA | Primary Role & Contrast |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `--palette-b0` | `#FFF` | **`#FFFFFF`** | `#000` | **`#000000`** | Primary page paper, modal surface, sky pale tone |
| `--palette-b10` | `#F8F8F8` | **`#F8F8F8`** | `#101010` | **`#101010`** | Floating nav pills, `/play` layout dock, tile placeholder fill |
| `--palette-b20` | `#CACACA` | **`#CACACA`** | `#414141` | **`#414141`** | Hover mixes (`45%` into `b10` = `#E4E4E4`), disabled tertiary ink |
| `--palette-b40` | `#9B9B9B` | **`#9B9B9B`** | `#656565` | **`#656565`** | Subtle studio chrome labels, tertiary icons |
| `--palette-b60` | `#646464` | **`#646464`** | `#A3A3A3` | **`#A3A3A3`** | Secondary prose/metadata ink (**`5.92:1` AA** on `#FFF`), inactive nav links |
| `--palette-b80` | `#333333` | **`#333333`** | `#E4E4E4` | **`#E4E4E4`** | Primary button hover ink, read inbox threads |
| `--palette-b100` | `#000` | **`#000000`** | `#FAFAFA` | **`#FAFAFA`** | Primary editorial & UI ink (**`21:1` AAA** Light / **`19.8:1` AAA** Dark), solid CTA pill |
| `--surface-card` | `#FFF` | **`#FFFFFF`** | `color-mix(in srgb, #FAFAFA 10%, #000)` | **`#191919`** | Elevated card & segmented-control active thumb |
| `--surface-side` | `color-mix(in srgb, #000 2%, #FFF)` | **`#FAFAFA`** | `color-mix(in srgb, #FAFAFA 7%, #000)` | **`#111111`** | Secondary side rail / studio panel |
| `--surface-ground` | `color-mix(in srgb, #000 4%, #FFF)` | **`#F5F5F5`** | `color-mix(in srgb, #FAFAFA 4%, #000)` | **`#0A0A0A`** | Recessed workspace canvas & case-study `--lane-fill` |
| `--surface-hole` | `color-mix(in srgb, #000 5%, transparent)` | **`rgba(0, 0, 0, 0.051)`** | `color-mix(in srgb, #FAFAFA 8%, transparent)` | **`rgba(255, 255, 255, 0.078)`** | Recessed track / well cutout |
| `--input-background` | `#F6F6F6` | **`#F6F6F6`** | `#121212` | **`#121212`** | Form text fields (`inset 0 0 0 1px` `8%` border) |
| `--sidebar-background` | `#F3F3F3` | **`#F3F3F3`** | `#0B0B0B` | **`#0B0B0B`** | Studio sidebar chrome |
| `--popover-background` | `#FFF` | **`#FFFFFF`** | `#1C1C1C` | **`#1C1C1C`** | Base UI menus, popovers, & toasts (`0.92` alpha liquid variant) |
| `--tooltip-background` | `#1A1A1A` | **`#1A1A1A`** | `#2E2E2E` | **`#2E2E2E`** | High-contrast micro-tooltips (`#FFF` text, `#A8A8A8` detail) |

### 3.3 Chromatic Accents, 5 Visitor Inks & Semantic Pastel Pills

| Hue | Light Primary / Light-Mid | Dark Primary / Light-Mid | Light Semantic Pill (`bg` / `hover` / `ink`) | Dark Semantic Pill (`bg` / `hover` / `ink`) | Visitor Ink Role (`data-ink`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Blue (Default)** | `#00AAFF` / `#77CCFF` | `#66BBFF` / `#99DDFF` | `#E0EFFD` / `#D1E2F3` / `#10406B` | `#19324B` / `#26415B` / `#AEDAFF` | Default site sky, links `#0069B7`, focus CTA `#00AAFF` |
| **Orange** | `#FF9900` / `#FFBB66` | `#FF9900` / `#FFCC88` | `#FFE7D3` / `#F4D9C5` / `#6A3210` | `#452813` / `#56361F` / `#FDC89B` | `html[data-ink="orange"]` (link `#8A5300`), Stamp #14 |
| **Pink** | `#FF44AA` / `#FF88CC` | `#FF44FF` / `#FFAADD` | `#FBE5F2` / `#F1D7E5` / `#68234D` | `#492038` / `#592E47` / `#F9C1E0` | `html[data-ink="pink"]` (link `#A82D70`), Stamp #15 (`culture` tag) |
| **Green** | `#44CC88` / `#88CCAA` | `#00DD55` / `#99EE00` | `#DAF6E3` / `#CBE9D5` / `#104A2F` | `#163826` / `#234833` / `#A2EBBF` | `html[data-ink="green"]` (link `#246C48`), Stamp #12 (`career` tag) |
| **Purple** | `#8800FF` / `#BB33FF` | `#AA66FF` / `#CC88FF` | `#EFE9FE` / `#E2DBF5` / `#442A7B` | `#332754` / `#413564` / `#D8C6FC` | `html[data-ink="purple"]` (link `#8100F2`), Cheval `.intelligence` AI tint |
| **Teal** | `#22CCCC` / `#669999` | `#22DDDD` / `#99EEEE` | `#D9F3F3` / `#CAE6E6` / `#03464C` | `#0D373B` / `#1B464A` / `#9BE7E8` | Data visualization & badge category |
| **Yellow** | `#FFAA00` / `#CCBB77` | `#FFCC55` / `#FFEE88` | `#FBF1C0` / `#EFE4B3` / `#564207` | `#392F0F` / `#4A3F1A` / `#F4DE8C` | `--button-warning-text` (`52%` mixed w/ `#000` = `#855800`) |
| **Red** | `#FF4433` / `#FF8899` | `#FF6655` / `#FF9988` | `#FCE5E4` / `#F3D6D5` / `#751F23` | `#4E2020` / `#5E2E2D` / `#FFBEBD` | `.destructive` (`#FFF0EF` bg / `#9E2A20` ink) & `.danger` (`oklab` `#D6392B`) |
| **Gray / Brown** | `#646464` / `#883300` | `#A3A3A3` / `#883300` | Gray: `#EFEFEF` / `#E1E1E1` / `#424242`<br>Brown: `#F2E5DB` / `#E6D8CC` / `#513423` | Gray: `#2B2B2B` / `#3A3A3A` / `#D4D4D4`<br>Brown: `#3C291D` / `#4B3729` / `#E6C7AD` | Neutral tags (`Design tool`, `AI`) & warm tags |

---

## 4. Typography Metrics & Hierarchy Table

| Text Level / Surface | Font Family | Computed Size (1440px) | Fluid / Token Formula | Weight / Style | Line-Height | Letter-Spacing | Wrapping & OpenType |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display H1 (`/`)** | `TRJN DaVinci` | **`132px`** | `clamp(44px, 8.2cqi + 18px, 132px)` | `400 italic` | `147.84px` (`1.12`) | `-5.28px` (`-0.04em`) | `balance`, `"kern", "liga"` |
| **Subpage Title H1 (`/about`, `/notes`)** | `TRJN DaVinci` | **`104.8px`** | `clamp(56px, 7cqi + 4px, 112px)` | `400 italic` | `104.8px` (`1.00`) | `-4.19px` (`-0.04em`) | `balance`, `"kern", "liga"` |
| **Study & Note Title H1 (`/work/*`, `/notes/*`)** | `TRJN DaVinci` | **`60.32px`** | `clamp(36px, 2.8cqi + 20px, 64px)` | `400 italic` | `65.15px` (`1.08`) | `-2.41px` (`-0.04em`) | `balance`, `"kern", "liga"` |
| **Global Base H1** | `Geist Variable` | **`46px`** | `46px` | `500 normal` | `46px` (`1.00`) | `-1.84px` (`-0.04em`) | `"kern", "liga"` |
| **Section H2 (`Work`, `Taste notes`)** | `Geist Variable` | **`32px`** (up to `64px` statement) | `--font-size-display` / `--type-statement` | `500 normal` | `38.4px` (`1.20`) | `-0.32px` (`-0.01em`) | `nowrap` / `balance` |
| **Visitor Pass Modal H2** | `TRJN DaVinci` | **`32px`** (`28px` mobile) | `32px` | `400 italic` | `33.6px` (`1.05`) | `-0.32px` (`-0.01em`) | `balance` |
| **Case Study Callout H2** | `Geist Variable` | **`24px`** | `--font-size-xxl` | `500 normal` | `30px` (`1.25`) | `-0.24px` (`-0.01em`) | `balance` |
| **Pass Holder Name** | `Geist Variable` | **`22px`** (`18px` `>22` graphemes) | `22px` | `500 normal` | `26px` (`1.18`) | `-0.22px` (`-0.01em`) | `nowrap`, `ellipsis` |
| **Hero Lead Deck** | `Geist Variable` | **`20px`** | `--font-size-xl` | `400 normal` | `29px` (`1.45`) | `0px` | `pretty` |
| **`/play` Lightbox H2 & Sort Band Name** | `Geist Variable` | **`20px`** (`17px` tab / `15–18px` mob) | `20px` | `600 normal` | `24px` (`1.20`) | `-0.2px` / `0px` | `balance` |
| **Long-Form Essay & Case Study Body** | `Geist Variable` | **`16px`** | `--font-size-lg` | `400 normal` | `24px` (`1.50`) | `0px` | `wrap` / `pretty` |
| **Top Nav Links, `/play` Dock & Tile Caption** | `Geist Variable` | **`16px`** | `16px` | `400` (nav/dock) / `500` (CTA/caption) | `20px` / `20.8px` | `0px` | `nowrap`, `tabular-nums` on lists |
| **Modal Controls & Pass Copy** | `Geist Variable` | **`15px`** | `--font-size-body` | `400` / `500` | `22px` (`1.45`) | `0px` | `pretty` |
| **Social Pills, Pass Facts & Base UI** | `Geist Variable` | **`14px`** | `--font-size-base` | `400` / `500` | `18px`–`24px` | `0px` (`-0.01em` token) | `tabular-nums` |
| **Cheval Rounded Controls & Studio Chrome** | `Geist Variable` / `Inter Variable` | **`13px`** | `--font-size-md` | `400` / `500` | `18px` / `20px` | `0px` | `nowrap` |
| **`/play` Piece Count & Micro Labels** | `Geist Variable` | **`12px`** / **`11px`** | `--font-size-sm` / `--font-size-xs` | `400` / `500` | `16px` | `0.01em` / `0.02em` | `tabular-nums` |

---

## 5. Site-Wide UI Architecture & Interactive Craft Inventory

### 5.1 Container-Query Page Grid & Paper-Card Stage
- **Root Frame (`eaerzwr1`):** `container: frame / inline-size; height: 100dvh; overflow: hidden; background: var(--sky-deep);`. Every responsive breakpoint across the entire site uses **CSS Container Queries** (`@container frame (max-width: 1199.98px)` for tablet, `@container frame (max-width: 809.98px)` for mobile) instead of viewport `@media` queries, allowing pages to render identically inside Everytake Studio preview frames!
- **Fluid Gutter Math:** `--page-max: 1264px; --page-margin: clamp(20px, 6.1cqi, 88px); --page-gutter: max(var(--page-margin), (100cqi - var(--page-max)) / 2);` — yielding `88px` side gutters at `1440px` (`1440 - 1264 = 176 = 2 × 88px`).

### 5.2 Site-Wide Interactive Components (Beyond `/play`)
1. **Floating Split Top Navigation Bar (`SiteNav` / `eahqtqc0`)** — Left `#F8F8F8` `48px`-tall pill housing the **5-part articulated galloping Cheval Horse SVG rig** (`1500ms` multi-joint `@keyframes` on `.head`, `.leg`, `.hoof`, `.curl`) + `Work | About | Writing | Play` links (`#646464` idle → `#000000` current/hover), paired with a right split `#000000` `"Book a call"` pill + kissing `48×48px` `#000000` circular diagonal-arrow relay pill (`--arrow-active` `600ms cubic-bezier(0.77, 0, 0.175, 1)`). On mobile, a `36×40px` asymmetric-radius (`8px 20px 20px 8px`) 2-dot toggle expands `#site-menu` (`clip-path: inset(0 round 16px)`) with four `64×64px` (`22%` squircle) live procedural pixel-sky route thumbnails and 5 social pills.
2. **Hero Parting 5-Tone Pixel Sky (`/`):** Full-bleed Bayer-dithered `<canvas>` sky whose pixel clouds part dynamically around the `132px` `TRJN DaVinci` headline on scroll, collapsing into an inline pixel-sky badge inside `"Design [Sky] Engineer who ships growth"`.
3. **Asymmetric 2-Column Work Showcase & Live Product Replicas (`covers-B7DOm0qd.js`):**
   - Left column (`~62%`): Live interactive DOM replicas (not flat screenshots!) of **Everytake Design Studio** (`[data-density="studio"]`, clickable `Layers / Studio / Guide`, `Files / Decisions`, thread list), **Cal.com Discover** (interactive sentence search bar & category chips), and **Schneider Electric** (`[data-look="operator"]` dark green-hydrogen single-line diagram).
   - Right column (`~38%`): 2-column mini interactive `/play` wall previewing 8 live experiments (`Sands of Time` CD-in-a-chip player, `Light Source` dimmer, `Cloudy` ask bar, org-access graph, Cursor JSON menu, voxel clock, piano, radial menu).
4. **Perforated 5-Tone Postage-Stamp Taste Notes (`sections-B3CaWLiF.js`):** Notes #12–#15 rendered as tilted, perforated postage stamps (`mask: radial-gradient(...)` outer teeth + internal tear rule + `filter: drop-shadow(...)`), each paired with a bespoke 5-tone pixel-art illustration (tuning fork, desk tape, compass dividers, open book) in its own chromatic ink (`pink`, `orange`, `blue`, `green`).
5. **Case Study Decision Diffs & Sticky Progress TOC (`/work/*`, `study-DhrVQFuS.js`):** Left sticky progress-rail Table of Contents + `"The decisions behind the screens"` side-by-side comparison cards (`✓ I chose: Dark` in `#E0EFFD`-tinted highlight vs `× I turned down: Light on solid white` + `"What it cost"` tradeoff line) + top-right `48×48px` `#F8F8F8` circular `×` close button (`y: 84px, x: 1292px`, aligned directly beneath the `↗` CTA circle).
6. **Perforated Visitor Pass, 3D Stamp Album & Pre-Paint Ink Engine (`pass-CXq16VZ2.js`, `StudioCubePass-MpQsqspi.js`):** Automatically prints on a visitor's 3rd visit (`localStorage["pass:visits"].count >= 3`) or via `/pass/<number>`. Features a `360×584px` perforated ticket with `320×320px` procedural 16×16 pixel sky, `24×3` pixel barcode checksum (`D2PK-ZTAU`), `rotateY(180deg)` 3D flip to a 42-slot (`6×7`) earned Taste-Note postage stamp book, customizer form (`Name`, `clip-path`-gliding `Here as` role chips, 5 `Ink` radio swatches that re-theme the whole site, spinning `New sky` reseed, `@2x` offscreen canvas PNG download), and a `48×48px` bottom-right `StudioCubePass` floating dock with macOS Genie minimize/restore physics.
7. **Monumental Hatched Cheval Footer & 3-City Sun/Moon Clocks:** `TRJN DaVinci` full-name signature, 5 tactile social pills, live `@number-flow/react` visitor counter (`30,309 visitors`), 3-timezone live `tabular-nums` clock matrix (`Wrocław, PL`, `Amsterdam, NL`, `San Francisco, US` with sun/moon glyphs), and a giant diagonal-line-hatched `#00AAFF` Cheval horse monument.

---

## 6. High-Resolution `@2x` Retina Reference Archive (`inspiration/`)

All 20 Retina screenshots (`deviceScaleFactor: 2` desktop `2880×1800` px; `deviceScaleFactor: 3` mobile `1170×2532` px) are archived in [`inspiration/`](./inspiration/):

| File | Viewport | Captured Component / State |
| :--- | :--- | :--- |
| [`01-play-infinite-webgl-wall-mix-mode.png`](./inspiration/01-play-infinite-webgl-wall-mix-mode.png) | `1440×900 @2x` | `/play` full viewport in `Mix` (`cloud`) mode: Three.js SDF `GlWall` (`320px` tiles, `28px` radius, `8%` shader border), split `SiteNav`, `22px`-snapped Awwwards ribbon, bottom `Mix \| Sky \| Sort` dock |
| [`02-play-tile-hover-eased-scrim-and-video.png`](./inspiration/02-play-tile-hover-eased-scrim-and-video.png) | `1440×900 @2x` | `/play` hovering `"Loading"` tile: 13-stop perceptually eased CSS `color-mix` scrim caption (`16px / 500` `#FFF`) + live WebGL `VideoTexture` |
| [`03-play-sort-mode-category-lanes.png`](./inspiration/03-play-sort-mode-category-lanes.png) | `1440×900 @2x` | `/play` in `Sort` (`grid`) mode: `Animations · 23 pieces` & `Interface · 30 pieces` horizontal wrapping lanes + split-quarter 2×2 pixel-sky dock icon |
| [`04-play-sort-mode-branding-photos-thanks.png`](./inspiration/04-play-sort-mode-branding-photos-thanks.png) | `1440×900 @2x` | `/play` panned vertically in `Sort` mode showing `Branding · 18 pieces`, `Photos · 36 pieces`, and `Thank you · 7 pieces` lanes |
| [`05-play-flip-lightbox-dialog-experiment.png`](./inspiration/05-play-flip-lightbox-dialog-experiment.png) | `1440×900 @2x` | `/play` 17-keyframe analytic `clip-path` FLIP Lightbox Modal (`ye`) open on `"Loading"` (`1.08` aspect) with `48×48` circular `×` close button |
| [`06-play-flip-lightbox-dialog-photo.png`](./inspiration/06-play-flip-lightbox-dialog-photo.png) | `1440×900 @2x` | `/play` FLIP Lightbox Modal open on portrait photography (`"A hike in Korea"`, `0.75` aspect → `495×660px` centered media frame) |
| [`07-play-layout-dock-closeup-split-sky-tile.png`](./inspiration/07-play-layout-dock-closeup-split-sky-tile.png) | `@2x` Close-Up | Macro crop of `nav[aria-label="Layout"]` in `Sort` mode showing the `42×42px` 7×7 pixel-sky tile split into four `scale(0.8)` quadrants |
| [`08-play-keyboard-focus-ring-accessibility.png`](./inspiration/08-play-keyboard-focus-ring-accessibility.png) | `1440×900 @2x` | `/play` keyboard `Tab` `:focus-visible` state on `button.piece` (`3px solid #000` outline, `4px` offset concentric around `28px` tile + scrim caption) |
| [`09-play-mobile-wall-390x844.png`](./inspiration/09-play-mobile-wall-390x844.png) | `390×844 @3x` | `/play` mobile viewport (`168×168px` tiles, `24px` gap, `28px` radius, compact split header with 2-dot toggle, safe-area bottom dock) |
| [`10-play-mobile-expandable-nav-drawer.png`](./inspiration/10-play-mobile-expandable-nav-drawer.png) | `390×844 @3x` | `/play` mobile `#site-menu` expanded: 4 staggered route rows with `64×64px` (`22%` radius) pixel-art sky canvas icons + 5 social pills |
| [`11-home-hero-pixel-sky-and-davinci-display.png`](./inspiration/11-home-hero-pixel-sky-and-davinci-display.png) | `1440×900 @2x` | Homepage `/` Hero: 5-tone Bayer-dithered pixel sky parting around `132px` `TRJN DaVinci` italic headline & `20px` `Geist Variable` lead |
| [`12-home-work-everytake-studio-replica.png`](./inspiration/12-home-work-everytake-studio-replica.png) | `1440×900 @2x` | Homepage `/` scrolled hero-to-work transition (`"Design [Sky] Engineer who ships growth"`) above live **Everytake** prototyping studio replica |
| [`13-home-work-cal-discover-and-schneider-dark.png`](./inspiration/13-home-work-cal-discover-and-schneider-dark.png) | `1440×900 @2x` | Homepage `/` 2-column Work Bento: **Everytake** & **Cal.com Discover** replicas on left + 2-column interactive `/play` mini-wall on right |
| [`14-home-taste-notes-postage-stamps.png`](./inspiration/14-home-taste-notes-postage-stamps.png) | `1440×900 @2x` | Homepage `/` **Taste notes** section: 4 tilted perforated pixel-art postage stamps (`#15` Pink, `#14` Orange, `#13` Blue, `#12` Green) |
| [`15-home-community-and-interactive-footer.png`](./inspiration/15-home-community-and-interactive-footer.png) | `1440×900 @2x` | Homepage `/` Footer: `TRJN DaVinci` signature, social pills, `@number-flow` `30,309 visitors`, 3-city clocks, diagonal-hatched Cheval horse |
| [`16-visitor-pass-ticket-and-ink-customizer.png`](./inspiration/16-visitor-pass-ticket-and-ink-customizer.png) | `1440×900 @2x` | Perforated **Visitor Pass No. 128** (`360×584px`, punched tear-holes over 5-tone pixel sky, 16×16 sky art, `24×3` pixel barcode `D2PK-ZTAU`) |
| [`17-play-pink-visitor-ink-accent-theme.png`](./inspiration/17-play-pink-visitor-ink-accent-theme.png) | `1440×900 @2x` | `/play` with `html[data-ink="pink"]` active (`#FF44AA` / `#FF88CC`), repainting the bottom `Mix \| Sky \| Sort` dock's pixel-sky tile in 5-tone pink |
| [`18-work-schneider-case-study-dark-vs-light.png`](./inspiration/18-work-schneider-case-study-dark-vs-light.png) | `1440×900 @2x` | `/work/schneider` case study: sticky progress TOC + `"Dark or light?"` decision card comparing `[data-appearance="dark"]` operator UI vs light |
| [`19-about-story-values-and-editorial-layout.png`](./inspiration/19-about-story-values-and-editorial-layout.png) | `1440×900 @2x` | `/about` editorial layout (`104.8px` `TRJN DaVinci` title, biography, four values, event & community photography) |
| [`20-notes-sensibility-essay-and-stamp.png`](./inspiration/20-notes-sensibility-essay-and-stamp.png) | `1440×900 @2x` | `/notes/sensibility-is-the-craft` essay: tilted `#15` stamp badge, `60.32px` `TRJN DaVinci` H1, pastel tag pills, `♥ 4` button, `"In short"` table |

# Andreas.vision ("Cheval Tactile Editorial & 22px Pixel-Sky Spatial Precision") — Forensic & Retina Reference Archive (`20` Captures)

> **Part of [`ShyCircuit/design-systems`](../../README.md) → [`andreas-vision-precision`](../README.md)**  
> Browse all **20** Retina reference boards interactively with category filter pills (`All 20 Captures`, `/play Spatial Wall & FLIP`, `Split Nav & Visitor Pass`, `5-Tone Pixel Sky & Editorial`, `Cheval Studio & Dark Mode`), click-to-copy Cheval CSS variables, 5-Visitor-Ink live previewing, and a native `<dialog>` full-resolution Retina lightbox via [`../inspiration-gallery.html`](../inspiration-gallery.html).  
> Complete DOM/CSS/GLSL/bundle teardowns: [`../FORENSIC_ANALYSIS.md`](../FORENSIC_ANALYSIS.md) · [`../PLAY_COMPONENTS_FORENSICS.md`](../PLAY_COMPONENTS_FORENSICS.md) · [`../DESIGN.md`](../DESIGN.md) · [`../tokens/raw-extracted-tokens.json`](../tokens/raw-extracted-tokens.json) (`334` Light & Dark CSS variables + `114` `/play` pieces).

This directory archives **20 ground-truth `@2x` / `@3x` Retina captures** (`01`–`20`) extracted live from [`https://andreas.vision/`](https://andreas.vision/) and [`https://andreas.vision/play`](https://andreas.vision/play) (`Play v17`) via headless Chromium (`1440×900 @ 2x` = `2880×1800` desktop; `390×844 @ 3x` = `1170×2532` mobile; plus `@2x` macro inspection of the split-quarter pixel-sky dock). Together they document every optical, spatial, and multi-density subsystem across **`@andreaskruszakin/cheval`**, **`@base-ui/react`**, **Three.js Rounded-Box SDF `GlWall`**, and **Everytake**.

---

## Quick Index (`01`–`20`)

### Part I · `/play` (`Play v17`) Infinite WebGL SDF Spatial Wall, `Mix/Sort` Dock, FLIP Lightbox & Mobile (`01`–`10`, `17`)

| # | Reference File | Retina Resolution | Primary Forensic Focus | Implemented Surface |
| :- | :--- | :--- | :--- | :--- |
| **01** | [`01-play-infinite-webgl-wall-mix-mode.png`](./01-play-infinite-webgl-wall-mix-mode.png) | `2880 × 1800` (`@2x`) | `/play` full `100svh` stage in `Mix` (`cloud`) mode: Three.js SDF `GlWall` (`320px` tiles, `28px` radius, `8%` GLSL inner border, `4%` parallax), split `SiteNav`, `22px`-snapped SOTD ribbon & `Mix \| Sky \| Sort` dock | [`inspiration-dashboard.html`](../inspiration-dashboard.html) · [`index.html`](../index.html) |
| **02** | [`02-play-tile-hover-eased-scrim-and-video.png`](./02-play-tile-hover-eased-scrim-and-video.png) | `2880 × 1800` (`@2x`) | `/play` hovering `"Loading"` (`Gridd`) tile: dual-slot ping-pong **13-stop perceptually eased `color-mix` scrim** (`16px/500 Geist #FFF`) + live WebGL `THREE.VideoTexture` | [`inspiration-dashboard.html`](../inspiration-dashboard.html) · [`index.html`](../index.html) |
| **03** | [`03-play-sort-mode-category-lanes.png`](./03-play-sort-mode-category-lanes.png) | `2880 × 1800` (`@2x`) | `/play` in `Sort` (`grid`) mode: `Animations · 23 pieces` & `Interface · 30 pieces` horizontal infinite lanes + **4-quadrant `scale(0.8)` split pixel-sky dock tile** | [`inspiration-dashboard.html`](../inspiration-dashboard.html) · [`PLAY_COMPONENTS_FORENSICS.md`](../PLAY_COMPONENTS_FORENSICS.md) |
| **04** | [`04-play-sort-mode-branding-photos-thanks.png`](./04-play-sort-mode-branding-photos-thanks.png) | `2880 × 1800` (`@2x`) | `/play` panned vertically in `Sort` mode: 13-stop scrim legibility over pure `#FFFFFF` UI (`"Details always matter"` `€4.9k – €9.8k`) above `Branding · 18 pieces` (`Mosaic`, `Grok Bot`) | [`inspiration-dashboard.html`](../inspiration-dashboard.html) · [`DESIGN.md`](../DESIGN.md) |
| **05** | [`05-play-flip-lightbox-dialog-experiment.png`](./05-play-flip-lightbox-dialog-experiment.png) | `2880 × 1800` (`@2x`) | `/play` **17-keyframe analytic `clip-path: inset(... round 28/R px)` FLIP Lightbox** open on `"Loading"` (`1.08` aspect `712.8×660px`) + `48×48px` `#F8F8F8` `×` aligned under `↗` (`x: 1292, y: 84`) | [`inspiration-dashboard.html`](../inspiration-dashboard.html) · [`PLAY_COMPONENTS_FORENSICS.md`](../PLAY_COMPONENTS_FORENSICS.md) |
| **06** | [`06-play-flip-lightbox-dialog-photo.png`](./06-play-flip-lightbox-dialog-photo.png) | `2880 × 1800` (`@2x`) | `/play` FLIP Lightbox open on portrait photography (`"A hike in Korea"`, `0.75` aspect → `495×660px` centered media frame, `28px` circular corners, `20px/600` caption) | [`inspiration-dashboard.html`](../inspiration-dashboard.html) · [`PLAY_COMPONENTS_FORENSICS.md`](../PLAY_COMPONENTS_FORENSICS.md) |
| **07** | [`07-play-layout-dock-closeup-split-sky-tile.png`](./07-play-layout-dock-closeup-split-sky-tile.png) | Macro (`@2x` Crop) | Close-up of `nav[aria-label="Layout"]` (`198×54px` `#F8F8F8` pill) in `Sort` mode showing the `42×42px` `7×7` pixel-sky tile split into four `scale(0.8)` quadrants (`320ms` overshoot spring) | [`index.html`](../index.html) · [`inspiration-dashboard.html`](../inspiration-dashboard.html) |
| **08** | [`08-play-keyboard-focus-ring-accessibility.png`](./08-play-keyboard-focus-ring-accessibility.png) | `2880 × 1800` (`@2x`) | `/play` keyboard `Tab` `:focus-visible` overlay (`button.piece`): concentric `3px solid #000000` outline at `4px` offset around `28px` tile + revealed scrim caption + safe-margin auto-pan | [`inspiration-dashboard.html`](../inspiration-dashboard.html) · [`DESIGN.md`](../DESIGN.md) |
| **09** | [`09-play-mobile-wall-390x844.png`](./09-play-mobile-wall-390x844.png) | `1170 × 2532` (`@3x`) | `/play` mobile `390×844` stage: `168×168px` tiles, `24px` gap, `28px` radius, compact `#F8F8F8` Cheval horse + asymmetric 2-dot toggle pill, `#000` `Book a call` + `↗`, and bottom dock | [`inspiration-dashboard.html`](../inspiration-dashboard.html) · [`inspiration-landing.html`](../inspiration-landing.html) |
| **10** | [`10-play-mobile-expandable-nav-drawer.png`](./10-play-mobile-expandable-nav-drawer.png) | `1170 × 2532` (`@3x`) | Mobile `#site-menu` drawer (`16px` radius `#F8F8F8`, `clip-path` unroll): four `64×64px` (`22%` squircle) 5-tone pixel-sky route canvases (`Work`, `About`, `Writing`, `Play`) + 5 `#E4E4E4` social pills | [`inspiration-landing.html`](../inspiration-landing.html) · [`inspiration-dashboard.html`](../inspiration-dashboard.html) |
| **17** | [`17-play-pink-visitor-ink-accent-theme.png`](./17-play-pink-visitor-ink-accent-theme.png) | `2880 × 1800` (`@2x`) | `/play` under `html[data-ink="pink"]` (`#FF44AA` / `#FF88CC`): repaints the bottom `Mix \| Sky \| Sort` dock's `42×42px` pixel-sky square in 5-tone dithered Pink while isolating UI tiles | [`index.html`](../index.html) · [`inspiration-dashboard.html`](../inspiration-dashboard.html) |

### Part II · Homepage 5-Tone `22px` Pixel Sky, Multi-Density Work Replicas, Perforated Stamps & Visitor Pass (`11`–`16`, `18`–`20`)

| # | Reference File | Retina Resolution | Primary Forensic Focus | Implemented Surface |
| :- | :--- | :--- | :--- | :--- |
| **11** | [`11-home-hero-pixel-sky-and-davinci-display.png`](./11-home-hero-pixel-sky-and-davinci-display.png) | `2880 × 1800` (`@2x`) | Homepage `/` Hero: **5-tone `22px` checkerboard-dithered pixel sky** parting around **`132px` `-0.04em` `TRJN DaVinci Italic` H1** (`"Designer who / ships with vision"`) & `20px/29px` `Geist` lead | [`inspiration-landing.html`](../inspiration-landing.html) · [`index.html`](../index.html) |
| **12** | [`12-home-work-everytake-studio-replica.png`](./12-home-work-everytake-studio-replica.png) | `2880 × 1800` (`@2x`) | Scrolled Hero-to-Work collapse: parting pixel sky condenses inline into **`"Design [Sky] Engineer / who ships growth"`** above live **Everytake** Studio & **Mosaic** 3D cards | [`inspiration-landing.html`](../inspiration-landing.html) · [`FORENSIC_ANALYSIS.md`](../FORENSIC_ANALYSIS.md) |
| **13** | [`13-home-work-cal-discover-and-schneider-dark.png`](./13-home-work-cal-discover-and-schneider-dark.png) | `2880 × 1800` (`@2x`) | Asymmetric `62% : 38%` Work Bento: live `[data-density="studio"]` **Everytake** & **Cal.com Discover** DOM replicas on left + 2-column interactive `/play` mini-wall (`8` micro-experiments) on right | [`inspiration-landing.html`](../inspiration-landing.html) · [`inspiration-dashboard.html`](../inspiration-dashboard.html) |
| **14** | [`14-home-taste-notes-postage-stamps.png`](./14-home-taste-notes-postage-stamps.png) | `2880 × 1800` (`@2x`) | Homepage **Taste notes**: 4 tilted `radial-gradient`-perforated postage stamps (`filter: drop-shadow`) with 5-tone pixel art in Pink `#15`, Orange `#14`, Blue `#13` & Green `#12` | [`inspiration-landing.html`](../inspiration-landing.html) · [`index.html`](../index.html) |
| **15** | [`15-home-community-and-interactive-footer.png`](./15-home-community-and-interactive-footer.png) | `2880 × 1800` (`@2x`) | Homepage Footer: `TRJN DaVinci` full-name signature, 5 social pills, `@number-flow` `30,309 visitors`, 3-city live sun/moon clocks (`Wrocław`, `Amsterdam`, `San Francisco`) & hatched `#00AAFF` Cheval monument | [`inspiration-landing.html`](../inspiration-landing.html) · [`FORENSIC_ANALYSIS.md`](../FORENSIC_ANALYSIS.md) |
| **16** | [`16-visitor-pass-ticket-and-ink-customizer.png`](./16-visitor-pass-ticket-and-ink-customizer.png) | `2880 × 1800` (`@2x`) | `/pass/128` **Perforated Visitor Pass No. 128** (`360×584px`) floating over 5-tone `22px` pixel sky: punched top/bottom/tear teeth, `320×320` 16×16 pixel sky, visit facts & `24×3` pixel barcode `D2PK-ZTAU` | [`index.html`](../index.html) · [`inspiration-landing.html`](../inspiration-landing.html) · [`inspiration-dashboard.html`](../inspiration-dashboard.html) |
| **18** | [`18-work-schneider-case-study-dark-vs-light.png`](./18-work-schneider-case-study-dark-vs-light.png) | `2880 × 1800` (`@2x`) | `/work/schneider` case study: sticky progress-rail TOC + `"Dark or light?"` decision card comparing **`[data-appearance="dark"]` EcoStruxure EMS operator UI** (`✓ I chose` in `#E0EFFD`) vs rejected light | [`inspiration-landing.html`](../inspiration-landing.html) · [`inspiration-dashboard.html`](../inspiration-dashboard.html) |
| **19** | [`19-about-story-values-and-editorial-layout.png`](./19-about-story-values-and-editorial-layout.png) | `2880 × 1800` (`@2x`) | `/about` editorial story: `"A builder with a feeling."`, inline product chips (`Cal.com`, `Everytake`, `Bonker`), `Testimonials \| Experience \| Tools` inchworm tabs, pixel-sky AI prompt & 3 bento photo cards | [`inspiration-landing.html`](../inspiration-landing.html) · [`DESIGN.md`](../DESIGN.md) |
| **20** | [`20-notes-sensibility-essay-and-stamp.png`](./20-notes-sensibility-essay-and-stamp.png) | `2880 × 1800` (`@2x`) | `/notes/sensibility-is-the-craft` essay: tilted `#15` Pink stamp badge, `60.32px` `TRJN DaVinci` H1, pastel `--pill-pink` (`culture`) & `--pill-green` (`career`) tags, `♥ 4` button & `"In short"` summary table | [`inspiration-landing.html`](../inspiration-landing.html) · [`index.html`](../index.html) |

---

## Part I · `/play` (`Play v17`) Infinite WebGL SDF Spatial Wall, `Mix/Sort` Dock, FLIP Lightbox & Mobile (`01`–`10`, `17`)

### 01 · `/play` Infinite 2D WebGL SDF Wall in `Mix` (`cloud`) Mode, Split `SiteNav` & `22px`-Snapped Ribbon

![01 — Andreas.vision /play Infinite 2D WebGL SDF Spatial Wall in Mix Mode with Split SiteNav and Bottom Layout Dock](./01-play-infinite-webgl-wall-mix-mode.png)

**Provenance:** `https://andreas.vision/play` (`Play v17`, `data-mode="cloud"`) · Viewport `1440 × 900 @ 2x` (`2880 × 1800`)  
**Extracted Optical Physics & Tokens:**
- **Zero-Scroll `100svh` Spatial Stage**: `documentHeight === viewportHeight === 900px` (`0` page scrollbar, `0` footer). All `114` pieces wrap infinitely across an `11 × 11` toroidal matrix (`320×320px` `--tile`, `52px` `gap`, `372px` step, `4092×4092px` period) smoothed by `0.12` frame lerp and `900ms` cubic-out velocity throw.
- **Three.js Rounded-Box SDF Shader (`GlWall`)**: `antialias: false` at `pixelRatio = 2`, computing analytical `28px` rounded corners (`1.0 - smoothstep(-edge, edge, d)`), `4%` (`±12.8px`) viewport-center window parallax, and a **`1px` `8%` ink inner hairline** (`mix(colour, ink, 0.08 * smoothstep(-1.0 - edge, -1.0 + edge, d))`) that keeps white cards (`€4.9k – €9.8k` calculator, `Cursor` JSON receipt, org-access graph) crisp against `#FFFFFF` paper.
- **Floating Chrome Trio**: Top-left `#F8F8F8` `364.3×48px` pill (5-part Cheval Horse + `Work | About | Writing | Play`), top-right `#000000` `"Book a call"` + kissing `48×48px` `↗` circle, right-edge `54×176px` `W. Site of the Day` ribbon snapped to `22px` cells (`top: 352px, left: 1386px`), and bottom-center `#F8F8F8` `198×54px` `Mix | [7×7 Sky] | Sort` dock.

---

### 02 · `/play` Hover State — Dual-Slot Ping-Pong 13-Stop Perceptually Eased Scrim & Live `VideoTexture`

![02 — /play Hovering "Loading" Tile with 13-Stop Perceptually Eased Scrim Caption and Live WebGL VideoTexture](./02-play-tile-hover-eased-scrim-and-video.png)

**Provenance:** `https://andreas.vision/play` (Hovering piece `#1` `"Loading"` / `Gridd`) · Viewport `1440 × 900 @ 2x` (`2880 × 1800`)  
**Extracted Optical Physics & Tokens:**
- **Zero-Mach-Band 13-Stop Eased Scrim (`.caption`)**: Spans `padding: 134.4px 22px 20px` (`calc(var(--tile) * 0.42)` top fade) using an exponential 13-stop `color-mix` alpha curve (`50% → 36.9% → 27.1% → 19.1% → 13.9% → 9.7% → 6.3% → 3.8% → 2.1% → 1.1% → 0.4% → 0.1% → 0%`), lifting `"Loading"` in `16px / 20.8px` `Geist Variable 500` `#FFFFFF`.
- **Dual-Slot Ping-Pong Cross-Dissolve & Live `VideoTexture`**: Alternates between two `.hover` DOM nodes (`slot = 1 - slot`, `120ms ease-out`) while `GlWall` swaps `uniforms.map` to an offscreen `<video muted loop playsInline>` `THREE.VideoTexture` once pointer velocity settles `< 2px`.

---

### 03 · `/play` `Sort` (`grid`) Mode — Horizontal Category Swimlanes & Split-Quarter Pixel-Sky Dock

![03 — /play in Sort Mode Displaying Animations (23 pieces) and Interface (30 pieces) Swimlanes and Split-Quarter Pixel-Sky Dock](./03-play-sort-mode-category-lanes.png)

**Provenance:** `https://andreas.vision/play` (`data-mode="grid"`, top lanes) · Viewport `1440 × 900 @ 2x` (`2880 × 1800`)  
**Extracted Optical Physics & Tokens:**
- **5 Infinite Horizontal & Vertical Wrapping Swimlanes (`rowStep = 428px`)**: Aligned to `left: var(--page-gutter)` (`88px`) with `56px`-tall `.kind` headers pairing `20px / 24px Geist 600` `#000000` category names (`Animations`, `Interface`) with `12px / 21px` `rgba(0,0,0,0.50)` `tabular-nums` counts (`23 pieces`, `30 pieces`).
- **Radial Center-Out Deal**: Switching `Mix → Sort` fades tiles out in `140ms ease-out` and deals visible lane tiles radially outward from viewport center (`100ms` delay + `30ms` per tile, `800ms` cubic-out) while splitting the bottom dock's `42×42px` pixel-sky icon into a `2×2` Bento grid (`Sort` `aria-pressed="true"` at `opacity: 1.0`, `Mix` at `0.4`).

---

### 04 · `/play` `Sort` Mode Vertical Pan — 13-Stop Scrim Over `#FFFFFF` UI & `Branding` Swimlane

![04 — /play Panned Vertically in Sort Mode Showing 13-Stop Scrim Over White UI Card and Branding (18 pieces) Swimlane](./04-play-sort-mode-branding-photos-thanks.png)

**Provenance:** `https://andreas.vision/play` (`data-mode="grid"`, panned down) · Viewport `1440 × 900 @ 2x` (`2880 × 1800`)  
**Extracted Optical Physics & Tokens:**
- **Ultimate Scrim Stress-Test (`"Details always matter"`)**: Hovering the pure `#FFFFFF` `€4.9k – €9.8k` Money/Carbon calculator card proves why the 13-stop eased scrim is superior to a 2-stop gradient — white `16px/500` caption text reads effortlessly at the bottom-left corner with zero harsh horizontal cutoff across the white UI above it.
- **Toroidal Category Wrapping**: Below `Interface · 30 pieces` (`"What's your dog like?"` `#3CE68A` mint slider card, `"Where Form Follows Function"`, isometric building), `Branding · 18 pieces` (`Mosaic` typographic sphere, `Grok Bot Amsterdam` mobile cards & meetup poster) wraps infinitely both left-to-right and top-to-bottom across `Photos · 36 pieces` and `Thank you · 7 pieces` (`114` total).

---

### 05 · `/play` 17-Keyframe Analytic `clip-path` FLIP Lightbox — Interactive Experiment (`"Loading"`)

![05 — /play 17-Keyframe Analytic clip-path FLIP Lightbox Open on Gridd "Loading" Experiment with Aligned 48x48 Close Button](./05-play-flip-lightbox-dialog-experiment.png)

**Provenance:** `https://andreas.vision/play` (`div[role="dialog"].e9rgf4e0` open on piece `#1`) · Viewport `1440 × 900 @ 2x` (`2880 × 1800`)  
**Extracted Optical Physics & Tokens:**
- **Distortion-Free Inverse-Radius FLIP (`ee()`)**: Expands from `320×320px` tile to `712.8×660px` (`1.08` aspect, `top: 144px`) over **`520ms cubic-bezier(0.23, 1, 0.32, 1)`** across 17 pre-computed WAAPI keyframes (`clip-path: inset(T/R px G px J px _/R px round 28/R px)`), keeping the `28px` corners mathematically circular throughout the aspect shift while `#FFFFFF` `.backdrop` fades in (`364ms`).
- **Coaxial `48×48px` Circular `×` Button (`x: 1292px, y: 84px`)**: Positioned at `top: calc(24px + 48px + 12px); right: calc(88px + 12px)` in `#F8F8F8` (`--palette-b10`) so its center (`x = 1316px`) aligns vertically to the pixel directly beneath `SiteNav`'s `48×48px` `#000000` `↗` circle!

---

### 06 · `/play` 17-Keyframe Analytic `clip-path` FLIP Lightbox — Portrait Photography (`"A hike in Korea"`)

![06 — /play FLIP Lightbox Modal Open on 0.75 Portrait Photo "A hike in Korea" with 28px Rounded Frame](./06-play-flip-lightbox-dialog-photo.png)

**Provenance:** `https://andreas.vision/play` (`div[role="dialog"].e9rgf4e0` open on piece `#0`) · Viewport `1440 × 900 @ 2x` (`2880 × 1800`)  
**Extracted Optical Physics & Tokens:**
- **Portrait Aspect Framing (`Oe(0.75, 1440×900)`)**: `height = 900 - 144 - 64 - 32 = 660px`, `width = 660 * 0.75 = 495px` centered at `(left: 472.5px, top: 144px)` with `[data-landed]` `inset 0 0 0 1px rgba(0,0,0,0.08)` hairline and `20px / 24px` (`-0.2px`) `Geist Variable 600` title `"A hike in Korea"` sliding up `16px` below the bottom-left corner (`300ms cubic-bezier(0.23, 1, 0.32, 1)`).
- **Interruptible Mid-Flight Reversal**: Pressing `Escape` or clicking `.backdrop` / `×` reverses in `340ms` (adjusting `playbackRate = 520 / 340` if interrupted mid-open) and restores focus to `button.piece[data-piece="0"]`.

---

### 07 · Macro Close-Up — `Mix | 7×7 Split-Quarter Pixel-Sky | Sort` Dock (`320ms` Overshoot Spring)

![07 — Macro @2x Close-Up of the 198x54px #F8F8F8 Layout Dock Showing the 42x42px 7x7 Pixel-Sky Tile Split Into Four scale(0.8) Quadrants](./07-play-layout-dock-closeup-split-sky-tile.png)

**Provenance:** `https://andreas.vision/play` (`nav[aria-label="Layout"][data-mode="grid"]` macro crop) · `@2x` Retina  
**Extracted Optical Physics & Tokens:**
- **Tactile Pixel-Art Morphing Affordance**: Inside the `198×54px` `#F8F8F8` (`--palette-b10`) pill (`padding: 6px 16px; gap: 18px; border-radius: 999px`), the `42×42px` seed-`12` `7×7` 5-tone pixel-sky square (`image-rendering: pixelated`) hides `.whole` (`60ms ease-out`) and scales its four `21×21px` `.quarter` quadrants (`.q0..q3`) to **`transform: scale(0.8)`** (`16.8×16.8px` each) over **`320ms cubic-bezier(0.34, 1.36, 0.64, 1)`** (`36%` spring overshoot), opening crisp `#F8F8F8` crosshairs that physically mirror the `Sort` swimlane layout!

---

### 08 · `/play` Keyboard `Tab` Accessibility — Concentric `3px` `:focus-visible` Ring & Safe-Margin Auto-Pan

![08 — /play Keyboard Tab :focus-visible Ring (3px solid #000 at 4px Offset) and Revealed Scrim Caption on "A hike in Korea"](./08-play-keyboard-focus-ring-accessibility.png)

**Provenance:** `https://andreas.vision/play` (`button.piece[data-piece="0"]:focus-visible`) · Viewport `1440 × 900 @ 2x` (`2880 × 1800`)  
**Extracted Optical Physics & Tokens:**
- **Accessible WebGL Canvas Pattern**: Because WebGL pixels cannot receive DOM focus natively, `Play v17` synchronizes 114 transparent `<button type="button" class="piece" aria-label="Open ...">` nodes over the stage. Tabbing onto a piece applies `opacity: 1; outline: 3px solid #000000; outline-offset: 4px; border-radius: 28px`, reveals its 13-stop `.caption`, and automatically pans `(tx, ty)` whenever the focused tile encroaches within `24px` of left/right edges or `96px` of top/bottom floating chrome.

---

### 09 · `/play` Mobile `390×844` Spatial Stage & Asymmetric 2-Dot Header Pill

![09 — /play Mobile 390x844 @3x Viewport Showing 168x168px Tiles, Compact Split Header with 2-Dot Toggle, and Safe-Area Bottom Dock](./09-play-mobile-wall-390x844.png)

**Provenance:** `https://andreas.vision/play` · Viewport `390 × 844 @ 3x` (`1170 × 2532`)  
**Extracted Optical Physics & Tokens:**
- **Mobile Tile Compression (`fe(390)`)**: Steps tiles down to **`168×168px`** (`24px` gap, `192px` step) while preserving the signature **`28px` corner radius** (creating a chunkier squircle ratio on handheld touchscreens) and hides the right-edge Awwwards ribbon.
- **Concentric Asymmetric 2-Dot Toggle (`8px 20px 20px 8px`)**: At `@container frame (max-width: 809.98px)`, the left `#F8F8F8` `SiteNav` pill contracts to `102.2×48px` (`padding: 0 4px 0 18px`), pairing the Cheval Horse with a `36×40px` toggle button whose `border-radius: 8px 20px 20px 8px` nests concentrically inside the right curve of the `24px`-radius pill.

---

### 10 · Mobile Expandable `#site-menu` Drawer — Four `64×64px` (`22%` Squircle) Pixel-Sky Route Canvases

![10 — Mobile #site-menu Expanded Drawer Featuring Four 64x64px 5-Tone Pixel-Sky Squircle Route Icons and 5 Tactile Social Pills](./10-play-mobile-expandable-nav-drawer.png)

**Provenance:** `https://andreas.vision/play` (`header.open > #site-menu.panel`) · Viewport `390 × 844 @ 3x` (`1170 × 2532`)  
**Extracted Optical Physics & Tokens:**
- **`clip-path` Unroll & Scrim (`500ms cubic-bezier(0.2, 0.715, 0.205, 0.99)`)**: Dims the spatial wall behind an `opacity: 0.18` `#000` `.scrim` and unrolls `#site-menu` (`left: 20px; right: 20px; padding: 14px; border-radius: 16px; background: #F8F8F8`) from `clip-path: inset(0 0 100% round 16px)` to `inset(0 round 16px)`.
- **Procedural `64×64px` Pixel-Sky Squircles**: Each `76px` route row renders a live `64×64px` (`border-radius: 22%`, `image-rendering: pixelated`) 5-tone pixel-sky `<canvas>` icon (**`Work`** window frame, **`About`** cloud silhouette, **`Writing`** editorial lines, **`Play`** `▶` triangle), staggered `1px` `rgba(0,0,0,0.15)` `scaleX(0→1)` dividers, and five `32px`-tall `10px`-radius `#E4E4E4` `.site-footer-pill` social chips (`LinkedIn`, `X`, `GitHub`, `Instagram`, `Email`).

---

## Part II · Homepage 5-Tone `22px` Pixel Sky, Multi-Density Work Replicas, Perforated Stamps & Visitor Pass (`11`–`20`)

### 11 · Homepage `/` Hero — Parting 5-Tone `22px` Checkerboard Pixel Sky & `132px` `TRJN DaVinci Italic` H1

![11 — Homepage Hero Featuring 5-Tone 22px Checkerboard-Dithered Blue Pixel Sky Parting Around 132px TRJN DaVinci Italic Headline](./11-home-hero-pixel-sky-and-davinci-display.png)

**Provenance:** `https://andreas.vision/` (Hero top) · Viewport `1440 × 900 @ 2x` (`2880 × 1800`)  
**Extracted Optical Physics & Tokens:**
- **5 Tones from 3 Colors on an Integer `22px` Grid**: Procedural `Path2D` canvas (`Math.round(col * 22 * dpr)`) generates `[#00AAFF, dither(#00AAFF, #77CCFF), #77CCFF, dither(#77CCFF, #FFFFFF), #FFFFFF]` via crisp `50%` `2×2` pixel checkerboards, parting organically around a central `#FFFFFF` clearing.
- **High-Contrast Renaissance Italic Display**: `"Designer who / ships with vision"` set in **`TRJN DaVinci Italic`** at **`132px`**, **`line-height: 1.12` (`147.84px`)**, **`letter-spacing: -0.04em` (`-5.28px`)**, `#000000` (`21:1` AAA), paired with `20px / 29px` (`1.45`) `Geist Variable 400` centered intro prose.

---

### 12 · Homepage `/` Scroll Collapse — Inline `"Design [Sky] Engineer"` Wordmark Above Everytake Stage

![12 — Scrolled Homepage Hero Collapsing Pixel Sky Inline Into "Design Sky Engineer who ships growth" Above Everytake Card](./12-home-work-everytake-studio-replica.png)

**Provenance:** `https://andreas.vision/` (Scrolled hero transition) · Viewport `1440 × 900 @ 2x` (`2880 × 1800`)  
**Extracted Optical Physics & Tokens:**
- **Spatial Sky-to-Glyph Choreography**: As `[data-stage="true"]` scrolls, the full-bleed parting sky retracts seamlessly into a crisp inline square pixel-sky glyph nestled between *Design* and *Engineer* (`"Design [Sky] Engineer / who ships growth"`), bridging directly into the 5-tone pixel-sky header framing the **Everytake** prototyping studio replica below.

---

### 13 · Homepage `/` Asymmetric `62% : 38%` Work Bento — Live `[data-density="studio"]` Everytake, Cal.com & Mini `/play` Wall

![13 — Homepage 2-Column Work Bento with Live Everytake Prototyping Studio, Cal.com Discover Replica, and 8-Tile Mini /play Wall](./13-home-work-cal-discover-and-schneider-dark.png)

**Provenance:** `https://andreas.vision/` (Work section) · Viewport `1440 × 900 @ 2x` (`2880 × 1800`)  
**Extracted Optical Physics & Tokens:**
- **Live Interactive DOM Replicas (Zero Flat PNG Mockups)**:
  - **Left Column (`~62%`)**: **Everytake** mounts a real `[data-density="studio"]` Cheval workspace (`13px Inter Variable`, `0.5px` `--shadow-card`, `Layers | Studio | Guide` inchworm tabs, `Files | Decisions` tree, `v11 / v12` canvas decision cards, `--pill-gray` `#EFEFEF / #424242` chips `Design tool · Design engineering · AI`, `"Product prototyping made 90% faster and more traceable for teamwork"`) above **Cal.com Discover** (`"Services in New York ▾"` interactive sentence search & category pills).
  - **Right Column (`~38%`)**: 2-column mini `/play` wall showcasing 8 live micro-experiments (`Sands of Time` CD-in-a-chip player, `Light Source` ambient dimmer, `Cloudy` dark command bar, org-access node graph, `Cursor` JSON receipt, `FRI JUN 27` voxel clock, tactile piano octave, vertical radial menu).

---

### 14 · Homepage `/` `Taste notes` — Four Tilted `radial-gradient` Perforated 5-Tone Postage Stamps

![14 — Homepage Taste Notes Section Featuring 4 Tilted Perforated Pixel-Art Postage Stamps (#15 Pink, #14 Orange, #13 Blue, #12 Green)](./14-home-taste-notes-postage-stamps.png)

**Provenance:** `https://andreas.vision/` (`Taste notes` section) · Viewport `1440 × 900 @ 2x` (`2880 × 1800`)  
**Extracted Optical Physics & Tokens:**
- **Alpha-Following Perforated Paper Craft**: Each tilted stamp punches outer edges and an internal horizontal tear row using `mask-image: radial-gradient(circle, transparent 3.5px, #000 4px)` (`12px` pitch) while a parent wrapper applies `filter: drop-shadow(...)` so crisp paper shadows contour every circular tooth.
- **4 Chromatic Ink Stamps**: **`#15`** *"You have to feel it"* (Pink `#FF44AA` pixel tuning fork), **`#14`** *"The desk"* (Orange `#FF9900` pixel tape dispenser), **`#13`** *"Decide in code"* (Blue `#00AAFF` pixel compass dividers), and **`#12`** *"Know what to ask"* (Green `#44CC88` pixel open book), paired with `TRJN DaVinci Italic` titles and `tabular-nums` issue numbers.

---

### 15 · Homepage `/` Footer — `TRJN DaVinci` Signature, `@number-flow` Counter, 3-City Clocks & Hatched Cheval Monument

![15 — Homepage Footer with TRJN DaVinci Full-Name Signature, 30,309 Visitors Counter, 3-City Live Clocks, and Diagonal-Hatched Cheval Horse](./15-home-community-and-interactive-footer.png)

**Provenance:** `https://andreas.vision/` (Footer) · Viewport `1440 × 900 @ 2x` (`2880 × 1800`)  
**Extracted Optical Physics & Tokens:**
- **Editorial Sign-Off & Telemetry**: Full legal name `"Andreas / Kruszakin-Liboska"` in `TRJN DaVinci Italic`, five `32px`-tall `10px`-radius `#E4E4E4` social pills (`active scale(0.97)`), rolling `@number-flow/react` `30,309 visitors` badge, and a 3-timezone `tabular-nums` clock matrix (`☀ Wrocław, PL 13:14 GMT+1`, bold active `☀ Amsterdam, NL 13:14 GMT+1`, `☾ San Francisco, US 04:14 GMT-8`) above a monumental diagonal-line-hatched `#00AAFF` (`--palette-blue`) Cheval horse silhouette.

---

### 16 · `/pass/128` — Perforated `Visitor Pass No. 128` Ticket Over Full-Bleed 5-Tone `22px` Pixel Sky

![16 — Perforated Visitor Pass No. 128 (360x584px) Over 5-Tone 22px Pixel Sky with 16x16 Sky Art and 24x3 Pixel Barcode D2PK-ZTAU](./16-visitor-pass-ticket-and-ink-customizer.png)

**Provenance:** `https://andreas.vision/pass/128` · Viewport `1440 × 900 @ 2x` (`2880 × 1800`)  
**Extracted Optical Physics & Tokens:**
- **True See-Through Punched Perforations (`360×584px`)**: Notice how the 5-tone `22px` blue pixel sky behind the ticket **visibly shines right through the top edge teeth, bottom edge teeth, and internal horizontal tear-line dots** — proving real CSS `radial-gradient` alpha masking paired with `filter: drop-shadow(0 0 0.5px rgba(0,0,0,0.28)) drop-shadow(0 12px 18px rgba(0,0,0,0.12))`!
- **Generative Pass Anatomy**: Top `Visitor pass · No. 128`, `320×320px` `16×16` 5-tone dithered sky `<canvas>`, `"Andreas Visitor"` (`22px/500 Geist`), `"Designer"`, `"The 128th person to pick up a pass here."`, and tear-off stub (`First visit: 20 December 2026`, `Visits: 4`, `Pass ID: [24×3 pixel-sky barcode] D2PK-ZTAU`). Supports `rotateY(180deg)` 3D flip to a 42-slot stamp album and `@2x` offscreen canvas PNG download.

---

### 17 · `/play` Under `html[data-ink="pink"]` — Pre-Paint Visitor Ink Re-Theming & `.keeps-blue` Isolation

![17 — /play With data-ink="pink" (#FF44AA / #FF88CC) Repainting the Bottom Layout Dock's 7x7 Pixel-Sky Tile in 5-Tone Pink](./17-play-pink-visitor-ink-accent-theme.png)

**Provenance:** `https://andreas.vision/play` (`document.documentElement.dataset.ink = "pink"`) · Viewport `1440 × 900 @ 2x` (`2880 × 1800`)  
**Extracted Optical Physics & Tokens:**
- **Surgical Accent Scoping**: Selecting the Pink Visitor Ink swatch (`--palette-blue: #FF44AA`, `--palette-blue-light: #FF88CC`, `--link-default: #A82D70`) immediately repaints the `42×42px` `7×7` pixel-sky tile inside `/play`'s bottom `Mix | Sky | Sort` dock in 5-tone dithered Pink (`[#FF44AA, dither, #FF88CC, dither, #FFFFFF]`), while every product UI piece on the wall (`Grok Bot` blue card, `€4.9k – €9.8k` purple slider, ceramic cylinders) retains its original artwork colors untouched.

---

### 18 · `/work/schneider` Case Study — Sticky Progress TOC & `"Dark or light?"` `[data-appearance="dark"]` Decision Card

![18 — Schneider Electric Case Study Showing Sticky Progress TOC and "Dark or light?" Decision Diff Comparing Dark Operator UI vs Light](./18-work-schneider-case-study-dark-vs-light.png)

**Provenance:** `https://andreas.vision/work/schneider` · Viewport `1440 × 900 @ 2x` (`2880 × 1800`)  
**Extracted Optical Physics & Tokens:**
- **Cheval `[data-appearance="dark"]` Operator Parity**: Demonstrates Cheval's dark token sheet (`#000000` `--palette-b0`, `#101010` `--palette-b10`, `#191919` `--surface-card`, `#00DD55` active green megawatt lines, `#FAFAFA` primary numerals) powering Schneider Electric's EcoStruxure EMS green-hydrogen Single-Line Diagram.
- **`"The decisions behind the screens"` Pattern**: Left sticky progress-rail TOC (`Overview` active black bar .. `Reflection`) + `#F8F8F8` comparison card contrasting **`✓ I chose: Dark`** (wrapped in `--pill-blue` `#E0EFFD` / `#0069B7` check badge) against **`× I turned down: Light on solid white`**, anchored by an honest `What it cost` engineering tradeoff line and top-right `48×48px` `#F8F8F8` `×` close circle (`x: 1292px, y: 84px`).

---

### 19 · `/about` — Calligraphic Story Lead, Inchworm Segmented Tabs, Pixel-Sky AI Prompt & Bento Cards

![19 — /about Page Featuring "A builder with a feeling.", Inline Product Badges, Testimonials/Experience/Tools Tabs, Pixel-Sky Ask Bar, and 3 Photo Cards](./19-about-story-values-and-editorial-layout.png)

**Provenance:** `https://andreas.vision/about` · Viewport `1440 × 900 @ 2x` (`2880 × 1800`)  
**Extracted Optical Physics & Tokens:**
- **Editorial Biography + Interactive Right Rail**: Left column pairs `TRJN DaVinci Italic` `"A builder with a feeling."` with `16px/24px Geist` biography, `#0069B7` underlined link, inline app icon chips (`Cal.com`, `Everytake`, `Bonker`), and `36×36px` `#F0F0F0` social icon buttons (`X`, `Email`, `LinkedIn`, `GitHub`, `CV`). Right column pairs `Testimonials | Experience | Tools` inchworm segmented tabs (`160ms`/`220ms` thumb stretch) with an `"Ask about my practice"` prompt bar stamped with a `28×28px` 5-tone pixel-sky avatar + quick-ask pills.
- **3 Tactile `#F8F8F8` Story Cards (`20px` radius)**: Portrait with tilted yellow sticky note (`TRJN DaVinci Italic`) & blue pixel-art dumbbell stamp, physical Awwwards SOTD + Digital Creative Talent Awards 2026 trophies, and community workshop photography.

---

### 20 · `/notes/sensibility-is-the-craft` — `60.32px` `TRJN DaVinci` Essay H1, Pastel `--pill-*` Tags & `"In short"` Table

![20 — Essay Page "/notes/sensibility-is-the-craft" with Tilted #15 Pink Stamp, 60.32px TRJN DaVinci Italic H1, Pastel Tag Pills, and "In short" Table](./20-notes-sensibility-essay-and-stamp.png)

**Provenance:** `https://andreas.vision/notes/sensibility-is-the-craft` · Viewport `1440 × 900 @ 2x` (`2880 × 1800`)  
**Extracted Optical Physics & Tokens:**
- **Long-Form Essay Typography & Semantic Pastel Pills**: Opens with a miniature tilted `#15` perforated Pink tuning-fork stamp above **`60.32px / 65.15px` (`1.08`, `-0.04em`) `TRJN DaVinci Italic` H1** (`"Sensibility is the craft"`), `20px / 29px` deck, metadata strip (`30 December 2026 · 4 min read`, `--pill-pink` `#FBE5F2 / #68234D` `culture`, `--pill-green` `#DAF6E3 / #104A2F` `career`, `#F8F8F8` `♥ 4` reaction button, `190 views`), and a clean 2-column **`"In short"`** executive summary table (`#646464` keys vs `#000000` `16px/24px` takeaways) above `24px/500` `Geist Variable` section H2s.

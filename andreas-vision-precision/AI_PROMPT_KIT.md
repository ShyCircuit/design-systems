# Andreas.vision Precision — AI Coding-Agent Prompt Kit (`AI_PROMPT_KIT.md`)

> **6 Copy-Pasteable, Forensic-Calibrated Prompt Templates** for **Antigravity, Cursor, Claude Code, Windsurf, GitHub Copilot, v0, and Google Stitch**.  
> Engineered directly from the live Playwright DOM/CSS, SSR Emotion, and WebGL bundle teardowns of [`https://andreas.vision/`](https://andreas.vision/) and [`https://andreas.vision/play`](https://andreas.vision/play) (`Play v17`) ([`FORENSIC_ANALYSIS.md`](./FORENSIC_ANALYSIS.md), [`PLAY_COMPONENTS_FORENSICS.md`](./PLAY_COMPONENTS_FORENSICS.md) & [`DESIGN.md`](./DESIGN.md)) to reproduce **Cheval's `0.5px` Retina hairlines, 5-tone `22px` checkerboard pixel skies, 11-subsystem `/play` spatial wall, 17-keyframe analytic `clip-path` FLIP lightbox, perforated Visitor Pass tickets, and multi-density `[data-density="studio"]` workspaces** with zero generic template drift.

## Quick Setup

1. Copy [`DESIGN.md`](./DESIGN.md), [`PLAY_COMPONENTS_FORENSICS.md`](./PLAY_COMPONENTS_FORENSICS.md), [`tokens/tokens.css`](./tokens/tokens.css), and [`tokens/cheval-baseui-preset.json`](./tokens/cheval-baseui-preset.json) (plus [`tokens/tailwind-v4-theme.css`](./tokens/tailwind-v4-theme.css) or [`tokens/tailwind.config.js`](./tokens/tailwind.config.js) if bridging into a Tailwind codebase) into your project.
2. Paste **Prompt 1 (Master Cheval Crispness System Prompt)** into `.cursorrules`, `CLAUDE.md`, `AGENTS.md`, or your workspace system instructions.
3. Run **Prompts 2–6** below for the exact surface you are building and replace `[BRACKETED_PLACEHOLDERS]` with your product or portfolio details.

---

## 1. Master Cheval Crispness System Prompt ("Adopt Cheval Tactile Editorial & 22px Pixel-Sky Spatial Precision")

> **Best for**: `.cursorrules`, `CLAUDE.md`, `AGENTS.md`, or persistent workspace instructions across any portfolio, spatial gallery, creative tool, or operator UI build.

```markdown
You are a Staff Design Engineer building interfaces strictly in the **Andreas.vision Precision ("Cheval Tactile Editorial & 22px Pixel-Sky Spatial Precision")** design system (`@andreaskruszakin/cheval` + `@base-ui/react`). Read `DESIGN.md` and `tokens/tokens.css` before writing any HTML, CSS, GLSL, or React code, and enforce all 8 Crispness Pillars without exception:

1. TRUE 1-DEVICE-PIXEL `@2x` RETINA `0.5px` SPREAD HAIRLINES (ZERO `1px solid` CARD BORDERS):
   - Never use heavy `1px solid #E5E7EB` CSS borders on cards, buttons, popovers, modals, or docks (`1px` CSS = `2` physical pixels on `@2x` Retina).
   - Frame surfaces exclusively with `0.5px` spread `box-shadow` rings mixed against `--palette-b100`:
     - Light (`:root`, `[data-appearance="light"]`): `--shadow-edge: 0 0 0 0.5px rgba(0,0,0,0.10)`, `--shadow-card: 0 0 0 0.5px rgba(0,0,0,0.08), 0 1px 1px -1px rgba(0,0,0,0.10), 0 1px 2px 0 rgba(0,0,0,0.05)`, `--shadow-float: 0 0 0 0.5px rgba(0,0,0,0.09), 0 1px 3px rgba(0,0,0,0.03), 0 8px 24px -6px rgba(0,0,0,0.06)`.
     - Dark (`[data-appearance="dark"]`): `--shadow-edge: 0 0 0 0.5px rgba(250,250,250,0.12)`, `--shadow-card: 0 0 0 0.5px rgba(250,250,250,0.10), 0 1px 2px 0 rgba(0,0,0,0.40)`, `--shadow-float: 0 0 0 0.5px rgba(250,250,250,0.14), 0 1px 3px rgba(0,0,0,0.24), 0 8px 24px -6px rgba(0,0,0,0.44)`.
   - Inside WebGL shaders, composite an analytical `8%` ink inner border (`mix(colour, ink, 0.08 * smoothstep(-1.0 - edge, -1.0 + edge, d))` where `edge = 0.5 / pixelRatio`) so white UI cards never bleed into `#FFFFFF` paper.

2. HIGH-CONTRAST CALLIGRAPHIC ITALIC DISPLAY + TIGHTENED `GEIST VARIABLE` + ZERO-CLS OVERRIDES:
   - Enforce `-webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; text-rendering: optimizeLegibility; font-feature-settings: "liga", "kern"`.
   - Set high-drama editorial headlines in **`TRJN DaVinci` (`400 italic`, fallback `Instrument Serif` / `Newsreader` italic + `DaVinci Georgia` `size-adjust: 94.3%`)** at **`-0.04em` tracking** and `text-wrap: balance`: `132px / 1.12` Hero H1 (`clamp(44px, 8.2cqi + 18px, 132px)`), `104.8px / 1.00` Subpage H1, `60.32px / 1.08` Case Study & Essay H1, and `32px / 1.05` Visitor Pass Modal H2.
   - Set all structural navigation (`16px / 20px`), long-form essays (`16px / 24px`), `/play` captions (`16px / 20.8px / 500`), Lightbox & Sort headers (`20px / 24px / 600`), and `tabular-nums` counters in **`Geist Variable`** (`Inter Variable` at `13px / 18px` inside `[data-density="studio"]`; `Google Sans Code` at `13px / 20px` inside `<pre>`).

3. INTEGER `22px` PIXEL-SKY QUANTIZATION & 5-TONE `50%` CHECKERBOARD DITHERING:
   - Snap all procedural pixel-sky `<canvas>` rectangles to integer device pixels (`x0 = Math.round(col * 22 * dpr)`, `w = Math.round((col + 1) * 22 * dpr) - x0`) with `image-rendering: pixelated` — zero sub-pixel seams, zero bilinear blur.
   - Generate **5 seamless atmospheric tones from 3 colors** (`deep`, `mid`, `pale = #FFFFFF`) using `50%` `(row + col) % 2 === 0` pixel checkerboards for tones `1` (`dither(deep, mid)`) and `3` (`dither(mid, pale)`).
   - Quantize fixed edge chrome (e.g., vertical badges/ribbons) to the `22px` grid using `CSS round(down, ..., 22px)`.

4. MULTI-APPEARANCE, MULTI-DENSITY & 5 PRE-PAINT VISITOR INKS (`html[data-ink]`):
   - Light paper shell: `--palette-b0: #FFFFFF`, `--palette-b10: #F8F8F8`, `--palette-b60: #646464` (`5.92:1` AA), `--palette-b100: #000000` (`21:1` AAA).
   - Dark operator parity (`[data-appearance="dark"]`): `--palette-b0: #000000`, `--palette-b10: #101010`, `--surface-card: #191919`, `--palette-b60: #A3A3A3`, `--palette-b100: #FAFAFA`.
   - Support all 5 `html[data-ink]` themes (`blue #00AAFF/#77CCFF`, `orange #FF9900/#FFBB66`, `pink #FF44AA/#FF88CC`, `green #44CC88/#88CCAA`, `purple #8800FF/#BB33FF`) while isolating embedded product replicas via `[data-ink] [data-screen], [data-ink] .keeps-blue { --palette-blue: var(--raw-blue); }`.

5. 13-STOP SCRIMS, ALPHA-FOLLOWING PERFORATIONS, DISTORTION-FREE `clip-path` FLIP & TACTILE PHYSICS:
   - Use `--scrim-13-stop` (13-stop exponential ease-out black scrim) on media tile captions — never 2-stop linear gradients.
   - Punch ticket & stamp perforations with `mask-image: radial-gradient(circle, transparent 3.5px, #000 4px)` (`12px` pitch) on an inner element and wrap the parent in `filter: drop-shadow(0 0 0.5px rgba(0,0,0,0.28)) drop-shadow(0 12px 18px rgba(0,0,0,0.12))`.
   - Execute aspect-changing tile-to-lightbox expansions via 17-keyframe analytic `clip-path: inset(... round 28/R px)` + `scale(R)` so `28px` corners never warp into ovals, and glide active chip overlays via `clip-path: inset(y R B L round 16px)`.
   - Use asymmetric hover timing (`90ms` in / `140ms` out), calibrated active scale compression (`0.99` buttons, `0.97` pills, `0.94` pixel-sky dock tile), container queries (`container: frame / inline-size`, `1199.98px` tablet, `809.98px` mobile, `--page-max: 1264px`), and silent tactile visual feedback (`0` Web Audio click oscillators). Verify `scrollWidth <= innerWidth` at `1440x900` and `390x844`.
```

---

## 2. Infinite 2D `/play` Spatial Gallery with `Mix/Sort` & 17-Step `clip-path` FLIP Lightbox Prompt

> **Best for**: Spatial design playgrounds, motion/UI/photo archives, interactive lab walls, and non-linear creative portfolios modeled on [`PLAY_COMPONENTS_FORENSICS.md`](./PLAY_COMPONENTS_FORENSICS.md) and [`inspiration-dashboard.html`](./inspiration-dashboard.html).

```markdown
Using `@DESIGN.md`, `@PLAY_COMPONENTS_FORENSICS.md`, and `@tokens/tokens.css`, build a locked-viewport **Infinite 2D Spatial Playground (`/play`)** for **[CREATOR_OR_STUDIO_NAME]** housing **[PIECE_COUNT]** curated pieces across 5 categories (`Animations`, `Interface`, `Branding`, `Photos`, `Thank you`).

Implement all 11 `/play` (`Play v17`) subsystems with exact mathematical fidelity:

1. ZERO-SCROLL `100svh` SPATIAL STAGE & 4-TIER RESPONSIVE TILE MATRIX:
   - Lock the route to `height: max(560px, 100svh); overflow: hidden; background: var(--palette-b0) (#FFFFFF)` with **zero footer and zero vertical page scrollbar**.
   - Responsive square `--tile`, `gap`, `--radius`, and `Sort` header `--band`:
     - `<= 480px`: `168px` tile, `24px` gap (`192px` step), `28px` radius, `40px` band
     - `481px – 810px`: `232px` tile, `36px` gap (`268px` step), `28px` radius, `48px` band
     - `811px – 1599px`: `320px` tile, `52px` gap (`372px` step), `28px` radius, `56px` band
     - `>= 1600px`: `400px` tile, `64px` gap (`464px` step), `28px` radius, `64px` band

2. INFINITE 2D TOROIDAL PANNING, `0.12` LERP & `900ms` CUBIC-OUT VELOCITY THROW:
   - Wrap coordinates seamlessly in 2D via `wrap(pos, period, margin) = ((((pos + margin) % period) + period) % period) - margin`.
   - Smooth target `(tx, ty)` each `requestAnimationFrame` with frame-rate-independent lerp `alpha = 1 - Math.pow(1 - 0.12, dt * 60)`.
   - Support pointer drag (`6px` Euclidean hysteresis before `[data-dragging]` `cursor: grabbing`), rolling `100ms` velocity sampling (`[40, 4000] px/s`) releasing into a **`900ms` `1 - (1 - t)^3` inertial throw** (`0.3 * v` travel), `0.8x` 2D trackpad/wheel panning, and `±120px` arrow-key panning.

3. ROUNDED-BOX SDF TILES (`28px` RADIUS), `8%` INK HAIRLINE, `4%` WINDOW PARALLAX & PING-PONG 13-STOP SCRIM:
   - Render tiles via a Three.js `OrthographicCamera` rounded-box SDF `ShaderMaterial` (`antialias: false`, `pixelRatio: min(dpr, 2)`, analytical `smoothstep` `28px` corners + `8%` ink `1px` inner border, with automatic `translate3d` GPU DOM fallback on WebGL loss).
   - Overscan tile artwork by `1.08x` (`inset: -4%`) and shift inner media by `-clamp((tileCenter - vpCenter) / vpCenter, -1, 1) * (0.04 * tile)` (`±12.8px` at `320px`) for physical window depth parallax while panning.
   - Mount **two ping-pong `.hover` caption slots** alternating `slot = 1 - slot` (`120ms ease-out` cross-dissolve) with `--scrim-13-stop` (`padding: calc(var(--tile) * 0.42) 22px 20px`, `16px / 500 Geist #FFFFFF`).
   - Mount semantic `<button class="piece" aria-label="Open ...">` overlays revealing a concentric `3px solid #000` (`4px` offset) `:focus-visible` ring and auto-panning `(tx, ty)` into safe margins (`24px` X, `96px` Y).

4. FLOATING `Mix | 7×7 SPLIT-QUARTER PIXEL-SKY | Sort` DOCK (`198×54px` `#F8F8F8` PILL):
   - Anchor `nav[aria-label="Layout"]` at `bottom: 28px; left: 50%; transform: translateX(-50%)`: `Mix` (`16px` word, `0.4 -> 1.0` opacity) | **`42×42px` procedural `7×7` 5-tone pixel-sky tile** (`hover scale(1.04)`, `active scale(0.94)`) | `Sort`.
   - Clicking **`Sort`** (`data-mode="grid"`) fades `.whole` out in `60ms` and splits the `42×42` pixel-sky square into **four `21×21px` `.quarter` quadrants compressing to `scale(0.8)` over `320ms cubic-bezier(0.34, 1.36, 0.64, 1)`** (`36%` overshoot spring!), while reorganizing the wall into 5 infinite horizontal category swimlanes with `.kind` headers (`20px/600` name + `12px` `50%` ink `tabular-nums` piece count) and radial center-out tile deal (`800ms` cubic-out, `30ms` stagger).

5. 17-KEYFRAME ANALYTIC `clip-path: inset(... round 28/R px)` + `scale` FLIP LIGHTBOX:
   - Clicking any tile computes its native-aspect target rect (`144px` top clearance, `64px` bottom clearance, max `1040px` wide) and runs a **17-keyframe WAAPI FLIP animation** (`520ms cubic-bezier(0.23, 1, 0.32, 1)` open; `340ms` mid-flight interruptible reverse close via `updatePlaybackRate(520/340); reverse()`) where corner radius divides by instantaneous scale `R` (`round ${28 / R}px`) for zero corner distortion.
   - Upgrade media in 3 stages (cached thumb -> high-res poster -> `[data-landed]` muted looping `<video>` or live interactive widget), slide up the `20px/600` title below left, and place the `48×48px` `#F8F8F8` circular `×` button at `top: 84px; right: calc(var(--page-gutter) + 12px)` directly beneath the top-right `SiteNav` `↗` circle!
```

---

## 3. Editorial Portfolio with 5-Tone `22px` Checkerboard Pixel-Sky & Calligraphic Serif Prompt

> **Best for**: Design-engineer portfolios, personal studio homepages, `/about` stories, and Taste-Note essay blogs modeled on [`FORENSIC_ANALYSIS.md`](./FORENSIC_ANALYSIS.md) and [`inspiration-landing.html`](./inspiration-landing.html).

```markdown
Using `@DESIGN.md` and `@tokens/tokens.css`, build a tactile light-paper editorial portfolio for **[DESIGNER_NAME]** (**[HEADLINE_STATEMENT]**, e.g. *"Designer who / ships with vision"*) inside Cheval's `container: frame / inline-size` paper-card stage (`--page-max: 1264px`, `88px` desktop gutters).

Implement every signature `andreas.vision` editorial craft detail:

1. FLOATING SPLIT `SiteNav`, `22px`-SNAPPED RIBBON & MOBILE PIXEL-SKY ROUTE DRAWER:
   - Fixed `84px` header (`padding: 24px var(--page-gutter) 0`):
     - **Left `#F8F8F8` `48px` pill**: Articulated **5-part galloping Cheval Horse SVG rig** (`26x22px`, `1500ms` multi-joint `@keyframes` on `.head`, `.leg`, `.hoof`, `.curl` on hover) + `Work | About | Writing | Play` links (`#646464` idle -> `#000000` current/hover in `100ms`).
     - **Right split CTA**: `#000000` `48px` `"Book a call"` pill + `8px` gap + kissing `48×48px` `#000000` circular `-45deg` dual-arrow relay (`@property --arrow-active` `600ms cubic-bezier(0.77, 0, 0.175, 1)` launching primary `↗` to `(150%, -150%)` while trailing `↗` enters from `(-150%, 150%)`).
     - **Mobile (`@container frame (max-width: 809.98px)`)**: `36×40px` asymmetric `8px 20px 20px 8px` 2-dot toggle unrolling `#site-menu` (`#F8F8F8`, `16px` radius, `clip-path: inset(0 round 16px)` `500ms`) with **four `64×64px` (`22%` squircle) procedural 5-tone pixel-sky route canvases**, staggered `scaleX` dividers, and 5 `#E4E4E4` `10px`-radius social pills.
   - Right-edge `54×176px` vertical recognition ribbon quantized to exact `22px` pixel boundaries via `top: round(down, 50% - 88px, 22px); left: round(down, 100% - 44px, 22px)`.

2. PARTING 5-TONE `22px` CHECKERBOARD PIXEL-SKY HERO -> INLINE `[Sky]` WORDMARK:
   - Full-bleed `<canvas>` (`image-rendering: pixelated`) rendering DPR-quantized `22px` cells across 5 tones (`[deep, dither(deep, mid), mid, dither(mid, #FFF), #FFF]`) parting around a central `#FFFFFF` cloud clearing — dynamically re-coloring across all 5 `html[data-ink]` accents (`blue`, `orange`, `pink`, `green`, `purple`).
   - Centered `132px` (`clamp(44px, 8.2cqi + 18px, 132px)`) `-0.04em` Calligraphic Italic H1 (`TRJN DaVinci` / `Instrument Serif` italic) + `20px / 29px` `Geist Variable` lead paragraph (`max-width: 580px`, `text-wrap: pretty`).
   - On scroll into Work, collapse the parting sky into an inline animated pixel-sky square badge inside `"Design [Sky] Engineer / who ships growth"`.
   - Enable the **Felt-Tip Absorbent Paper Highlighter** (`scaleY(0.75)` wavy marker ink overlay) when selecting prose on fine pointers.

3. ASYMMETRIC `62% : 38%` LIVE WORK BENTO & MINI `/play` PREVIEW WALL:
   - Left column (`~62%`): 3 live interactive product replicas framed in `0.5px` `--shadow-card` stages (protected with `.keeps-blue` / `[data-screen]`), each with `--pill-gray` capability chips (`#EFEFEF / #424242`), `24px/500` outcome headline, and `48×48px` `#000` `↗` launcher.
   - Right column (`~38%`): 2-column mini interactive `/play` wall (`28px`-radius tiles with live micro-widgets: CD-in-a-chip player, smart dimmer, JSON receipt, voxel clock, radial menu).

4. PERFORATED 5-TONE POSTAGE-STAMP `Taste notes` & MONUMENTAL HATCHED FOOTER:
   - **Taste notes**: 4 subtly tilted (`-2deg` to `+2deg`) postage-stamp essay cards punched with `radial-gradient(circle, transparent 3.5px, #000 4px)` outer teeth + internal tear row + parent `filter: drop-shadow(...)`, each with a bespoke 5-tone pixel-art stamp illustration in Pink `#FF44AA` (`#15`), Orange `#FF9900` (`#14`), Blue `#00AAFF` (`#13`), and Green `#44CC88` (`#12`), opening an essay reader with `60.32px` italic H1, pastel `--pill-*` tags, `♥` like pill, and 2-column `"In short"` summary table.
   - **Footer**: Calligraphic italic full-name signature, 5 `#E4E4E4` tactile social pills (`active scale(0.97)`), rolling `tabular-nums` visitor counter, 3-city live sun/moon clocks (`Wrocław`, `Amsterdam`, `San Francisco`), and a monumental diagonal-line-hatched `--palette-blue` Cheval emblem.
```

---

## 4. Perforated Generative Visitor Pass & Ticket Customizer Prompt

> **Best for**: Interactive conference/event tickets, returning-visitor loyalty passes, collectible digital artifacts, and pre-paint theme customizers modeled on [`FORENSIC_ANALYSIS.md §5.2`](./FORENSIC_ANALYSIS.md), Board [`16`](./inspiration/16-visitor-pass-ticket-and-ink-customizer.png), and [`PLAY_COMPONENTS_FORENSICS.md §Component 11`](./PLAY_COMPONENTS_FORENSICS.md).

```markdown
Using `@DESIGN.md` and `@tokens/tokens.css`, build a **Perforated Generative Visitor Pass, 3D Stamp-Book Flip & Site-Wide 5-Ink Customizer** (`Visitor pass · No. [PASS_NUMBER]`) complete with a persistent floating `48×48px` cube dock and `@2x` PNG export:

1. FLOATING `48×48px` `StudioCubePass` DOCK & PRE-PAINT `localStorage` INK ENGINE:
   - Apply `document.documentElement.dataset.ink` synchronously before first paint from `localStorage["pass:pass"]` across 5 Visitor Inks (`blue #00AAFF`, `orange #FF9900`, `pink #FF44AA`, `green #44CC88`, `purple #8800FF`), dynamically remapping `--palette-blue`, `--palette-blue-light`, `--link-default`, and all procedural pixel skies.
   - Dock a `48×48px` `#F8F8F8` circular button at `bottom: 24px; right: calc(var(--page-gutter) + 12px)` (`box-shadow: 0 0 0 0.5px rgba(0,0,0,0.10), 0 12px 32px -8px rgba(0,0,0,0.18)`) rendering the visitor's `20×20px` `5×5` pixel-sky `<canvas>`, a `4px` `--palette-blue` hover ticket-slot bar (`scaleX(0 -> 1)` in `100ms`), and a `#000000` `13px/500` `"Your visitor pass"` tooltip.

2. PERFORATED `360×584px` TICKET (`radial-gradient` TEETH + ALPHA-FOLLOWING `drop-shadow`) & 3D STAMP ALBUM FLIP:
   - Open over a full-viewport 5-tone `22px` pixel-sky backdrop so the sky visibly peeks through every punched ticket perforation!
   - Wrap the `360×584px` 3D card (`perspective: 1400px`) in `filter: drop-shadow(0 0 0.5px rgba(0,0,0,0.28)) drop-shadow(0 12px 18px rgba(0,0,0,0.12))` and mask the `#FFFFFF` ticket stock with top & bottom `radial-gradient(circle at 6px ..., transparent 3.5px, #000 4px)` teeth (`12px` pitch) plus a horizontal punched tear divider above the metadata stub.
   - **Front Face**:
     - Top header row (`14px/500`): `Visitor pass` left · `tabular-nums` `No. [PASS_NUMBER]` right.
     - `320×320px` procedural `16×16` 5-tone dithered pixel-sky `<canvas>` (`image-rendering: pixelated`) seeded deterministically from the visitor's pass seed.
     - Holder Name (`22px / 26px Geist 500`, `-0.01em`, auto-stepping to `18px` when `> 22` characters), Role subtitle (`15px #646464`), and edition line (`"The [PASS_NUMBER]th person to pick up a pass here."`).
     - Below the punched tear line (`14px/24px tabular-nums`): `First visit`, `Visits`, and `Pass ID` pairing a procedural **`24×3` pixel-sky barcode `<canvas>`** with an 8-character checksum (`XXXX-XXXX`).
   - **Back Face (`rotateY(180deg)` 3D WAAPI/CSS Flip)**:
     - 42-slot (`6×7`) collectible **Postage-Stamp Album** displaying earned 5-tone pixel-art stamps (`#12`..`#15`) in their signature inks alongside numbered empty recessed `.surface-hole` slots.

3. `344px` TACTILE CUSTOMIZER CARD & `@2x` OFFSCREEN PNG DOWNLOADER:
   - `0.5px` Retina-ringed `#FFFFFF` customizer panel (`box-shadow: 0 0 0 0.5px rgba(0,0,0,0.12), 0 12px 32px -8px rgba(0,0,0,0.18)`, `16px` radius):
     - `32px / 1.05` Calligraphic Italic header, `44px`-tall `#F6F6F6` `Name` input (`12px` radius).
     - **`clip-path`-Gliding `Here as` Role Chips** (`Designer | Founder | Engineer | Recruiter | Friend`): base `#F8F8F8` chip row overlaid by a `#000000`/`#FFFFFF` duplicate clipped with `clip-path: inset(y R B L round 16px)` (`220ms cubic-bezier(0.22, 1, 0.36, 1)`).
     - **5 Visitor Ink Radio Swatches** (`active scale(0.94)` with concentric ring) + spinning **`New sky`** reseed button + **`Flip pass`** toggle + **`Download PNG`** button that composites the perforated ticket, pixel sky, typography, and `24×3` barcode onto an offscreen `@2x` (`720×1168px`) `<canvas>` and triggers an instant PNG download!
```

---

## 5. Multi-Density `[data-density="studio"]` Dark/Light Operator Tool UI Prompt

> **Best for**: High-density creative tools, Figma/Everytake-grade prototyping inspectors, industrial SCADA/energy telemetry dashboards (`Schneider Electric`), and architectural case-study decision comparisons modeled on [`FORENSIC_ANALYSIS.md §3 & §5`](./FORENSIC_ANALYSIS.md) and Boards [`13`](./inspiration/13-home-work-cal-discover-and-schneider-dark.png) & [`18`](./inspiration/18-work-schneider-case-study-dark-vs-light.png).

```markdown
Using `@DESIGN.md` and `@tokens/tokens.css`, build a **Multi-Density Cheval Studio & Industrial Operator Workbench** for **[PRODUCT_NAME]** demonstrating how one Cheval token contract scales seamlessly between **`[data-density="studio"][data-appearance="light"]`** (creative tool UI) and **`[data-density="studio"][data-appearance="dark"]`** (mission-critical operator telemetry), plus `"Decisions behind the screens"` tradeoff cards:

1. DENSITY & APPEARANCE ARCHITECTURE (`[data-density="studio"]`):
   - Set Studio typography to `13px / 18px` `Inter Variable` (`-apple-system, BlinkMacSystemFont, "Inter Variable", sans-serif`) with `11px–12px` `tabular-nums` telemetry labels and compact Cheval control heights (`--control-xs: 24px`, `--control-sm: 28px`, `--control-md: 32px`, `--radius-control: 8px`).
   - Frame every panel, floating inspector, and segmented thumb with `0.5px` Retina hairlines (`--shadow-card` / `--shadow-float`) — zero heavy `1px` gray borders.

2. MODE A — CREATIVE PROTOTYPING STUDIO (`[data-appearance="light"]`, EVERYTAKE PATTERN):
   - `#F3F3F3` (`--sidebar-background`) left `240px` rail + `#F5F5F5` (`--surface-ground`) dot-grid canvas + `#FFFFFF` (`--surface-card`) right property inspector:
     - Top breadcrumb bar (`[Workspace] ▾ · [Active Prototype Branch] ▾`) + `#1F1F1F` (`--button-secondary-background`) `Share` & play controls.
     - **Inchworm Segmented Switchers** (`Layers | Studio | Guide` and `Files | Decisions`) where the active `#FFFFFF` (`--shadow-card`) thumb glides with `160ms` leading-edge / `220ms` trailing-edge liquid stretch.
     - Interactive version-branch decision graph (`v11 -> v12`) on canvas where clicking any node updates the right inspector's live CSS token scrubbers (`radius`, `stiffness`, `damping`, `0.5px` shadow alpha) and linked team review threads (`#000000` unread vs `#333333`/`#646464` resolved).

3. MODE B — DARK INDUSTRIAL OPERATOR TELEMETRY (`[data-appearance="dark"]`, SCHNEIDER EMS PATTERN):
   - Flip the workspace container cleanly to `[data-appearance="dark"]` (`--palette-b0: #000000`, `--palette-b10: #101010`, `--surface-ground: #0A0A0A`, `--surface-side: #111111`, `--surface-card: #191919`, `--palette-b100: #FAFAFA`, `--palette-b60: #A3A3A3`, `0.5px` `rgba(250,250,250,0.10..0.14)` hairlines):
     - Top telemetry summary ribbon (`tabular-nums` MW/kW KPI cards for `Grid Import`, `Solar Array`, `Wind`, `Electrolyzer Load`, `Battery SOC %`, and `Active Alarms`).
     - Interactive SVG **Single-Line Diagram (SLD)** on `#0A0A0A` connecting energy sources to loads with animated `#00DD55` (`--palette-green` dark) live power flow paths, `#66BBFF` (`--palette-blue` dark) active busbars, `#FFCC55` / `#FF9900` warning thresholds, and `#FF6655` fault Trip breakers with `#2E2E2E` micro-tooltips.

4. `"THE DECISIONS BEHIND THE SCREENS"` ARCHITECTURAL DIFF COMPONENT:
   - Below or beside the workbench, include Cheval's signature `#F8F8F8` (`16px` radius) engineering tradeoff card comparing two live states side by side:
     - Left (`~58%`, highlighted in `--pill-blue` `#E0EFFD` / `#10406B`): **`✓ I chose: [CHOSEN_APPROACH]`** + live preview & concise rationale.
     - Right (`~42%`, muted): **`× I turned down: [REJECTED_APPROACH]`** + muted preview & failure mode.
     - Bottom full-width ledger rule: **`What it cost`** followed by an honest `15px` engineering tradeoff statement.
```

---

## 6. Base UI (`@base-ui/react`) + `0.5px` Retina Hairline Component Kit Setup Prompt

> **Best for**: Bootstrapping a greenfield React 19 + Vite + `@base-ui/react` + Emotion (or CSS Modules) design system — or stripping bloated `1px` borders and stock `shadcn/Radix` styles out of an existing app to match `@andreaskruszakin/cheval`.

```markdown
Bootstrap or refactor this React 19 codebase into a clean **Cheval-Grade `@base-ui/react` + `0.5px` Retina Hairline Component Kit** (`0%` `shadcn/ui`, `0%` `@radix-ui/*`, `0%` `1px` gray card borders) using `@DESIGN.md`, `@tokens/tokens.css`, and `@tokens/cheval-baseui-preset.json`:

1. INSTALL HEADLESS PRIMITIVES & CONTAINER-QUERY SHELL:
   - Use `@base-ui/react` (`Button`, `Dialog`, `Popover`, `Tooltip`, `Tabs`, `Switch`, `Menu`, `Slider`, `RadioGroup`) styled via `@emotion/react` / CSS custom properties from `tokens/tokens.css` (leveraging `data-base-ui-focusable`, `data-checked` / `data-unchecked`, `data-popup-open`, and `data-side`).
   - Establish the root container-query frame (`container: frame / inline-size; --page-max: 1264px; --page-margin: clamp(20px, 6.1cqi, 88px); --page-gutter: max(var(--page-margin), (100cqi - var(--page-max)) / 2)`) and author responsive rules with `@container frame (max-width: 1199.98px)` and `@container frame (max-width: 809.98px)`.

2. BUILD THE 8 CORE CHEVAL PRIMITIVES WITH `0.5px` HAIRLINES & ASYMMETRIC PHYSICS:
   - **`ChevalButton`** (variants: `primary` `#EBEBEB` + `0.5px` `10%` ink shadow, `secondary` `#1F1F1F` inverted, `cta-split` `#000000` pill + `48×48` `-45deg` `--arrow-active` `600ms` dual-arrow swap, `danger` `#FFF0EF / #9E2A20`, `intelligence` `--button-purple` `rgba(136,0,255,0.10)`, and `glass` using dual-corner `--glass-shadow`; heights `24/28/32/36/44/48px`; `90ms` hover-in / `140ms` hover-out; `active scale(0.99)` or `0.97` on pills).
   - **`ChevalCard` & `ChevalPopover`**: `--surface-card` (`#FFFFFF` Light / `#191919` Dark) and `--popover-background-liquid` (`rgba(255,255,255,0.92)` / `rgba(28,28,28,0.92)` + `backdrop-filter: blur(16px)`), framed strictly by `--shadow-card` and `--shadow-float` (`220ms` `--popup-enter-duration` with Motion `menu` spring `{ stiffness: 500, damping: 30 }`).
   - **`ChevalGlidingChips` & `ChevalInchwormTabs`**: Duplicate-overlay `clip-path: inset(y R B L round 16px)` gliding selection chips (`220ms cubic-bezier(0.22, 1, 0.36, 1)`) + segmented tabs with `160ms` leading / `220ms` trailing edge stretch.
   - **`ChevalPillBadge`**: All 10 semantic pastel `--pill-*` triads (`blue`, `orange`, `pink`, `green`, `purple`, `teal`, `yellow`, `red`, `gray`, `brown`) with automatic Dark-mode token parity.
   - **`ChevalTooltip`**: High-contrast `#1A1A1A` (Light) / `#2E2E2E` (Dark) micro-tooltip (`13px / 18px`, `10px` radius, `#FFFFFF` label + `#A8A8A8` keyboard shortcut).
   - **`ChevalPixelSky`**: Reusable DPR-quantized `22px` (or `7×7` / `16×16`) 5-tone `50%` checkerboard `<canvas>` component automatically reactive to `html[data-ink="blue"|"orange"|"pink"|"green"|"purple"]`.
   - **`ChevalPerforatedTicket`**: Reusable `radial-gradient(circle, transparent 3.5px, #000 4px)` perforated card wrapper with alpha-following `filter: drop-shadow(...)`.
   - **Iconography Contract**: Support `14×14` dual-tone (`opacity: 0.6` secondary path) Cheval micro-icons alongside `24×24` `@hugeicons/react` (`strokeWidth={1.5}`), and pause all CSS animations under `html[data-window-inactive]`.
```

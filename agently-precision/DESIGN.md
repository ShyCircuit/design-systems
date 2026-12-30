# Agently Design System — "Hardware-Notch Obsidian & Theatrical Optical Precision"

> **Portable Design System & Crispness Engineering Specification (`DESIGN.md`)**  
> **System `02` (`agently-precision`)** · Grounded in live DOM, computed-style, and bundle forensics of [`https://agently.dev`](https://agently.dev) (see [`FORENSIC_ANALYSIS.md`](./FORENSIC_ANALYSIS.md) and [`tokens/raw-extracted-tokens.json`](./tokens/raw-extracted-tokens.json)).  
> Drop this file directly into any repository, Antigravity/Cursor/Claude Code workspace, or Google Stitch `upload_design_md` workflow alongside [`tokens/tokens.css`](./tokens/tokens.css).

---

## 1. Aesthetic Thesis & The Component Library Verdict

### 1.1 Aesthetic Thesis ("Hardware-Notch Obsidian & Theatrical Optical Precision")

**Agently Precision** rejects every cliché of generic dark-mode AI product design—no neon-purple primary buttons, no random floating gradient blobs, no `#FFFFFF`-on-`#000000` halation glare, and no boxy wireframe borders. Instead, it treats the viewport as a **calibrated hardware darkroom stage**:

1. **Physical Hardware-Notch Light Origin (`#000000` → Tungsten / Iridescent Cone)**: A fixed `300px × 38px` pure-black MacBook hardware notch (`--g-notch: #000000`) anchors `top: 0; left: 50%`, acting simultaneously as a live autonomous-agent notification origin and the single overhead physical lamp casting a warm tungsten (or voice-mode mint-to-rose) conic light beam onto the stage below.
2. **Warm Chalk on Neutral Charcoal (`#F5F5F4` on `#1A1A1A`)**: Surfaces step cleanly through neutral dark charcoals (`#111111` recessed wells → `#1A1A1A` ground canvas → `#202020` Bento cards → `#272727` / `#303030` elevated controls) paired with warm stone-chalk ink (`#F5F5F4`, **`15.1:1` AAA contrast**), eliminating OLED halation while preserving razor-sharp glyph edges.
3. **Monochrome Primary Action + Semantic Light Rationing**: Primary CTAs never use a saturated brand hue; they are warm ivory capsules (`--f-inv: #F5F5F4` with `--f-on-inv: #121212` ink, brightening to `#FFFFFF` on hover). Chromatic color is reserved strictly for **human-in-the-loop meaning, live stage light, and agent identity**: champagne-amber `#E8BA8A` (`--f-ask`) when an agent needs human approval, aurora `#2DFFAB` mint / `#7EC4FF` sky / `#FF7AB6` rose for live voice & mesh lighting, OKLab 4-radial squircles for app connectors, and distinct persona hues for multiplayer agent cursors.
4. **First-Class Multi-Look Calibration**: Beyond its signature **Graphite** dark foundation, the system natively supports **Harbor** (cool maritime slate), **Umber** (warm espresso dark), **Light** (warm alabaster paper `#ECECE9` / `#FAFAF8` / `#FFFFFF` with `#1D1D1C` ink), and **Bone** (`#EDE9E1`) via `:root[data-look="..."]` custom property re-binding.

---

### 1.2 Definitive Component Library & Stack Verdict (Why Agently Uses `0%` UI Kits)

When engineers see a dark-mode Next.js interface this crisp, they often assume `shadcn/ui`, `Radix UI`, `Tailwind`, `lucide-react`, `Framer Motion`, and `Mintlify` or `Fumadocs`. **Live bundle forensics prove `agently.dev` uses `0%` third-party UI component libraries across all flagship marketing, pricing, docs, and desktop-app surfaces:**

| Architectural Layer | What Generic AI Sites Use | What `agently-precision` Actually Uses & Why It Is Crisper |
| :--- | :--- | :--- |
| **Primitives & Disclosures** | `shadcn/ui` + `@radix-ui/*` (`data-slot`, `data-radix-*`, JS portal wrappers) | **Native HTML `<details>`/`<summary>`** (animated in pure CSS via `::details-content` + `interpolate-size: allow-keywords`) and **native `<dialog>`** modals—zero hydration flicker, zero wrapper `div` soup. |
| **Styling & Borders** | Utility `border border-zinc-800` (`1px solid` outer borders) | **Bespoke 2–3 letter semantic CSS namespaces** (`--f-*`, `--g-*`, `--sgm-*`, `--xg-*`) using **`box-shadow: inset 0 0 0 1px`** and **`0.5px` Retina subpixel rings** that never bleed outside rounded corners or shift box dimensions. |
| **Typography Weights** | Integer `font-weight: 400 / 600 / 700` | **Self-hosted Variable `Inter` (`100..900`)** tuned to **fractional non-integer weights (`420`, `450`, `510`, `590`, `640`)** with `font-optical-sizing: auto` (`opsz 14..32`) and `-webkit-font-smoothing: antialiased`. |
| **Iconography** | `lucide-react` runtime (`2px` uniform stroke at all sizes) | **Raw inlined `24×24` Lucide vector paths** optically scaled by context: `1.75px` marketing (`.ag-i`), `1.8px` dense desktop app (`svg.i`), `2.0px` mega-menu squircles, `2.2–2.4px` micro status ticks, and `1.4–1.6px` `12px` chevrons. |
| **Motion & Choreography** | `framer-motion` / `GSAP` JS spring loops on every node | **Houdini `@property`** (`<angle>`, `<percentage>`, `<number>`), CSS scroll-driven `animation-timeline: scroll(self inline)`, CSS `perspective: 1400px` 3D rooms, and `IntersectionObserver`-gated vanilla `requestAnimationFrame`. |
| **Documentation Shell** | Stock `Mintlify` / `Nextra` / `Fumadocs` themes | **Custom 9.5 KB 3-column CSS Grid (`272px · minmax(0,1fr) · 232px`)** with `64px` gutters, dual-corner Rose/Mint mesh banners, `60ch` (`1.75` leading) prose, and `#111111` inset-ring `<pre>` blocks. |

> **Bridging Into Tailwind or `shadcn/ui` Codebases:**  
> While pure semantic CSS + [`tokens/tokens.css`](./tokens/tokens.css) delivers the leanest DOM, this package includes drop-in adapters for team workflows:
> - **Tailwind CSS v3 / v4**: [`tokens/tailwind.config.js`](./tokens/tailwind.config.js) and [`tokens/tailwind-v4-theme.css`](./tokens/tailwind-v4-theme.css).
> - **Existing `shadcn/ui` Apps**: [`tokens/shadcn-bridge.css`](./tokens/shadcn-bridge.css) remaps `--background`, `--foreground`, `--card`, `--popover`, `--primary`, `--muted`, `--accent`, `--border`, `--ring`, and `--radius` onto Agently's exact `#1A1A1A` / `#F5F5F4` anti-halation surfaces, inset hairline rings, and concentric radii.

---

## 2. The 7-Pillar Optical Crispness Playbook

Every surface built in `agently-precision` **must** implement all seven optical engineering rules below. Skipping even two of these causes dark UI to regress into muddy, halated boilerplate.

### Pillar 1 — Fractional Variable `Inter` Weights & Optical Sizing
Light pixels on dark backgrounds radiate outward visually (**halation**), making `font-weight: 700` look bloated and `font-weight: 400` at `13px` look fragile. Load Variable `Inter` (`100..900`) and apply exact fractional weights:

```css
:root {
  --f-font: "Inter", "Inter Fallback", -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
  --font-mono: "Geist Mono", "Geist Mono Fallback", ui-monospace, SFMono-Regular, Menlo, monospace;

  --fw-regular: 400;    /* Body prose, long-form docs, timestamps */
  --fw-italic: 420;     /* Optical italic compensation (prevents thin italic wash-out) */
  --fw-chip: 450;       /* Subtle metadata tags & pill rolls */
  --fw-ui: 500;         /* Giant 64px–112px Display H1/H2/Numerals & marketing pill buttons */
  --fw-app-med: 510;    /* 13px–14px app buttons, sidebar items, segmented tabs, film captions */
  --fw-app-semi: 590;   /* App subheadings, avatar initials, KPI readouts (prevents counter fill-in) */
  --fw-strong: 600;     /* Bento 16px H3, FAQ 20px H3, compact 14px CTAs */
  --fw-hero-bold: 640;  /* Alternate upright/italic editorial lockups */
}

html {
  font-family: var(--f-font);
  font-optical-sizing: auto;
  font-synthesis: none;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
```

### Pillar 2 — Anti-Halation Warm Chalk (`#F5F5F4`) on Neutral Charcoal (`#1A1A1A`)
- **Never render `#FFFFFF` body/heading text on `#000000`.** `21:1` pure black/white causes astigmatic blur on OLED and Mini-LED screens.
- Reserve **`#000000` (`--g-notch`)** exclusively for the MacBook hardware notch so it fuses into the physical screen bezel.
- Anchor the page canvas at **`#1A1A1A` (`--f-ground`)**, drop *downward* to **`#111111` (`--f-frame`)** for recessed wells, macOS window bezels, code blocks, and the footer, and step *upward* in crisp `+6` to `+9` RGB increments: **`#202020` (`--f-card`)** → **`#272727` (`--f-raise`)** → **`#303030` (`--f-raise3`)**.
- Set primary ink to **`#F5F5F4` (`--f-tx`)** (`15.1:1` AAA contrast on `#1A1A1A`), reserving pure `#FFFFFF` (`--f-inv-hover`) strictly for primary button `:hover` states and text over saturated Rose/Mint mesh banners.

### Pillar 3 — Inset `1px` & Retina `0.5px` Alpha Hairline Rings (Zero Outer CSS `border`)
Standard `border: 1px solid #2C2C2C` sits *outside* the background fill path, creating jagged subpixel seams on `20px–28px` rounded corners and shifting element box math. Replace CSS `border` with **`inset` box-shadow rings**:

```css
:root {
  /* Canonical 5-step hairline alpha ramp (Graphite Dark) */
  --f-line0: rgba(255, 255, 255, 0.05);  /* Inner app .sheet & subtle row dividers */
  --nf-line: rgba(255, 255, 255, 0.07);  /* Ambient work-stream cards & mega-menu outer ring */
  --f-line:  rgba(255, 255, 255, 0.075); /* Standard Bento card, pricing card, <pre>, footer top */
  --f-sep:   rgba(255, 255, 255, 0.09);  /* Internal list/menu separators (inset 16px from edges) */
  --f-line2: rgba(255, 255, 255, 0.12);  /* Interactive pills, composer bar, floating windows */
  --g-nt-edge: rgba(255, 255, 255, 0.20);/* Hardware notch 1px bottom specular silhouette */

  --ring-card: inset 0 0 0 1px var(--f-line);
  --ring-strong: inset 0 0 0 1px var(--f-line2);
  /* Maps to an exact 1 physical pixel hairline on @2x Retina displays! */
  --ring-retinal-half: inset 0 0 0 0.5px rgba(255, 255, 255, 0.16);
}
```

### Pillar 4 — Strict Concentric Radius Math (`R_inner = R_outer - P`) & Recessed Wells
Whenever one rounded container frames another with padding `P`, calculate `R_inner = R_outer - P` so the corner arcs share a single geometric center:

| Component Pair | Outer Radius (`R_outer`) | Padding / Inset (`P`) | Inner Radius (`R_inner`) | Architectural Effect |
| :--- | :--- | :--- | :--- | :--- |
| **Bento Card → Recessed Stage Well** | `28px` (`--f-r-card`) | `32px` horizontal inset | `20px 20px 0 0` (`--f-r-win`) | `#111111` darkroom well sunk inside `#202020` card |
| **Frosted `Needs You` Tray → Row** | `22px` (`--f-r-tray`) | `6px` | `14px`–`16px` (`--f-r-row`) | Tactile iOS/macOS floating glass control cluster |
| **Mega-Menu Popover → Item Row** | `18px` (`--sgm-panel-r`) | `8px` | `12px` (`--f-r-s`) | Houses `10px` (`--sgm-tile-r`) `40×40` OKLab squircles |
| **BYOK Quota Menu → Model Option** | `12px` (`--f-r-s`) | `4px` | `8px` (`--sm-r-tile`) | Exact `12 - 4 = 8px` mathematical concentricity |
| **App Segmented Control → Tab** | `10px` (`--sgm-tile-r`) | `2px` | `8px` (`--sm-r-tile`) | Exact `10 - 2 = 8px` zero-pinch pill track |
| **Footer Newsletter Pill → Button** | `999px` (`44px` height) | `4px` | `999px` (`36px` height) | Uniform `4px` circular moat (`(44 - 36) / 2 = 4px`) |

### Pillar 5 — Overhead Notch Stage Lighting, `1px` Specular Window Rim & `0.055` Film Grain
1. **Conic Overhead Lamp**: Radiates downward from `50% calc(38px - 300px * 0.445)` directly behind the `#000000` notch in either **Tungsten Warm** (`rgb(236 220 200 / 0.203)` peak at `180deg`, `--gradient-tungsten-cone`) or **Voice Iridescent** (`#2DFFAB` mint → `#7EC4FF` cyan → `#FFF` core → `#FF7AB6` rose, `--gradient-voice-cone`).
2. **Anti-Banding `0.055` SVG Film Grain**: Dark conic/radial gradients band noticeably on 8-bit monitors unless dithered with an inline SVG `feTurbulence` (`type="fractalNoise" baseFrequency="0.9" numOctaves="2"`) overlay at `opacity: 0.055; mix-blend-mode: overlay; pointer-events: none`.
3. **Top-Edge Window Specular Rim (`--gradient-specular-rim`)**: The hero macOS window (`#111111`, `20px` radius) catches the overhead notch lamp along a `1px` top highlight:
   ```css
   --gradient-specular-rim: linear-gradient(
     90deg,
     rgba(255, 230, 200, 0) 0%,
     rgba(255, 232, 204, 0.40) 20%,
     rgba(255, 248, 240, 0.95) 50%,
     rgba(255, 232, 204, 0.40) 80%,
     rgba(255, 230, 200, 0) 100%
   );
   ```

### Pillar 6 — Alpha-Mask Edge Feathering (`mask-image`) Instead of Hard Box Crops
Visual stages never end in abrupt rectangular cutoffs:
- **Bento Recessed Wells**: Dissolve seamlessly into the `#202020` card floor via `mask-image: linear-gradient(180deg, #000 calc(100% - 110px), transparent)`.
- **Container-Query Horizontal Feathering**: Wide internal demo stages inside narrower Bento columns compute `--e: max(0px, 50% - 50cqw)` and feather both lateral edges via `mask-image: linear-gradient(90deg, transparent var(--e), #000 calc(var(--e) + 20px), #000 calc(100% - var(--e) - 20px), transparent calc(100% - var(--e)))`.
- **Borderless Sticky Glass Navbar**: Extends `18px` below its `64px` track (`backdrop-filter: blur(14px) saturate(1.15)`) and dissolves with `mask-image: linear-gradient(180deg, #000 calc(100% - 22px), transparent)`—zero hard bottom line.

### Pillar 7 — Size-Proportional Linear Negative Tracking & Universal `tabular-nums`
Letter-spacing tightens linearly with font size, while `font-variant-numeric: tabular-nums` locks every price, counter, timestamp, and quota readout:
- **`112px` Giant Price Numeral (`--f-t-num`)**: `letter-spacing: -0.05em` (`line-height: 1.0`, weight `500`)
- **`89.28px` Hero Display H1 (`--f-t-h1`)**: `letter-spacing: -0.045em` (`line-height: 1.05`, weight `500`, `text-wrap: balance`)
- **`48px–64px` Section H2 & Docs Banner H1 (`--f-t-h2`)**: `letter-spacing: -0.04em` (`line-height: 1.05`, weight `500`)
- **`20px–30px` Pull-Quotes, Card H3, FAQ H3**: `letter-spacing: -0.025em` (`line-height: 1.20–1.25`)
- **`13px–16px` UI Controls, Bento H3, Nav Pills**: `letter-spacing: -0.01em`
- **`14px` Dense Desktop App Canvas**: `letter-spacing: -0.003em` (`line-height: 20px`)
- **`16px–20px` Reading Prose & Leads**: `letter-spacing: 0em` (`line-height: 1.55` lead / `1.75` docs prose, `text-wrap: pretty`)

---

## 3. Complete Color, Typography & Multi-Look Token Reference

All tokens correspond directly to [`tokens/tokens.css`](./tokens/tokens.css) and [`tokens/design-tokens.json`](./tokens/design-tokens.json).

### 3.1 Primary Foundation Palette (`Graphite` Default — `:root`)

| Category | CSS Token | Value | Contrast / Approx | Architectural Role |
| :--- | :--- | :--- | :--- | :--- |
| **Hardware** | `--g-notch` | `#000000` | Pure OLED Black | Fixed MacBook hardware notch (`300×38px`) & mobile notch drawer |
| **Surface** | `--f-wall` | `#09090C` | Deepest Stage | Deep theater backdrop behind 3D memory & depth-of-field stages |
| **Surface** | `--xg-stage-top` | `#0B0B0C` | Upper Sky | Hero top origin (`0 → 48svh`) easing into `--f-ground` |
| **Surface** | `--g-hero` | `#0F0F10` | Obsidian Tile | External MCP badge well & brand specimen tile |
| **Surface** | `--f-frame` | `#111111` | Recessed Well | macOS window bezel, Bento `.sf-art` wells, `<pre>` code blocks, footer |
| **Surface** | `--f-ground` | `#1A1A1A` | `1.00:1` Base | Canonical page canvas & inner macOS app `.sheet` |
| **Surface** | `--nf-card` | `#19191B` | Work-Stream | Background autonomous company task cards |
| **Surface** | `--sgm-surface` | `#1C1C1C` | Popover | Desktop Mega-Menu floating container (`18px` radius) |
| **Surface** | `--f-card` | `#202020` | `1.12:1` Card | Primary Bento cards, Pro pricing card, floating notch drop-pill |
| **Surface** | `--f-raise` | `#272727` | `1.29:1` Raised | Nested BYOK quota menu, chat bubbles, dropdowns |
| **Surface** | `--f-raise3` | `#303030` | `1.56:1` Peak | Active segmented button, avatar chips, secondary CTA `:hover` |
| **Fill** | `--f-fill` | `rgba(255, 255, 255, 0.035)` | `~#222222` | Omnibar search (`⌘K`), newsletter pill input, subtle row hover |
| **Fill** | `--f-pane` | `rgba(255, 255, 255, 0.045)` | `~#313131` | Inner diff/preview sub-pane inside approval cards |
| **Fill** | `--f-fill2` | `rgba(255, 255, 255, 0.065)` | `~#292929` | Active docs sidebar item, FAQ `+/-` circle, app default button |
| **Fill** | `--f-sys` | `rgba(118, 118, 128, 0.24)` | `~#323235` | Apple-native system translucent secondary CTA (`Talk to us`) |
| **Fill** | `--f-shade` | `rgba(0, 0, 0, 0.45)` | Dark Glass | Modal backdrop scrim & hero platform announcement capsule |
| **Ink** | `--f-tx` | `#F5F5F4` | **`15.1:1` (AAA)** | Primary warm chalk ink for headlines, titles, active UI |
| **Ink** | `--f-tx-dim-hero`| `rgba(245, 245, 244, 0.60)` | `~#9E9E9D` | Hero H1 second line (`"Now you do too."`) two-tone contrast |
| **Ink** | `--f-tx2` | `#DADAD7` | **`11.8:1` (AAA)** | Secondary body prose, Bento descriptions, docs paragraphs |
| **Ink** | `--f-tx3` | `#9F9F9C` | **`6.3:1` (AA)** | Muted hero lead, inactive nav links, table headers, helper meta |
| **Ink** | `--f-tx4` | `#7C7C78` | `3.9:1` | Timestamps, `⌘K` kbd hints, input placeholders, footer group titles |
| **Inverted** | `--f-inv` | `#F5F5F4` | **`15.1:1`** | Monochrome primary CTA pill fill & founder Pull-Quote card surface |
| **Inverted** | `--f-inv-hover` | `#FFFFFF` | **`16.5:1`** | Peak white hover fill for primary CTAs |
| **Inverted** | `--f-on-inv` | `#121212` | **`16.5:1` vs `#F5F5F4`**| Deep obsidian ink on `--f-inv` primary CTAs & Pull-Quote card |
| **Inverted** | `--f-on-inv2` | `#6B6A66` | **`5.0:1` vs `#F5F5F4`** | Secondary role/company attribution on `--f-inv` Pull-Quote card |

### 3.2 Semantic Signals, Aurora Lighting & Agent Persona Tokens

| Token | Value | Semantic Role & Rationing Rule |
| :--- | :--- | :--- |
| `--f-ask` / `--f-ask-tint` | `#E8BA8A` / `rgba(232, 186, 138, 0.14)` | **Signature "Needs You" Champagne-Amber**: Human-in-the-loop approval count in notch, amber-lit triage cards, low-quota (`12%`) alerts. |
| `--sgm-mint` | `#2DFFAB` | **Aurora Electric Mint**: Notch dot 1, inline hero brain glyph, top-right dual-corner banner radial, voice lamp left spectrum. |
| `--sgm-sky` | `#7EC4FF` | **Aurora Sky Cyan**: Notch dot 2, voice lamp mid-spectrum, closing aurora center-right transition. |
| `--sgm-pink` | `#FF7AB6` | **Aurora Rose-Pink**: Notch dot 3, hero equalizer bar 3, bottom-left dual-corner banner radial, closing aurora left orb. |
| `--sgm-ember` | `#FF6A2B` | Live recording/activity indicator & Ember colorway accent. |
| `--g-sel` | `#2F6FEB` | High-visibility `2px` `:focus-visible` keyboard ring on dark chrome. |
| `--f-tint` / `--f-on-tint` | `#9CC3F0` / `#0F1218` | Harbor ice-blue tinted emphasis card (`Private by architecture`) & Harbor Look accent. |
| `--ok` | `#8FBF9F` | Desaturated sage green completion check & approved row confirmation. |
| `--f-lim-good` / `mid` / `bad` | `#6FCF97` / `#E9C46A` / `#F0715A` | Circular SVG BYOK subscription quota arcs (`>50%` healthy, `15–50%` moderate, `<15%` low). |
| `--danger` | `#D8886A` | Warm dark-adapted terracotta error/destructive signal. |
| `--f-me` | `#BAAB9C` | Warm sandstone default human teammate avatar surface (`#201C18` initials). |
| `--agent-prospector` | `#3E90E0` *(shade `#135490`)* | **Prospector & Deal desk** agent orb, multiplayer cursor arrow/pill, timeline lane. |
| `--agent-writer` | `#EA7FB4` *(shade `#9C4D75`)* | **Writer** agent orb, multiplayer cursor arrow/pill, draft attribution. |
| `--agent-ledger` | `#0EC6E1` *(shade `#048395`)* | **Ledger** finance/invoicing agent orb & cursor. |
| `--agent-analyst` | `#0FC1B2` *(shade `#0E7C73`)* | **Analyst** telemetry/renewal agent orb & cursor. |
| `--agent-inbox` | `#C765A3` *(shade `#7C3463`)* | **Inbox / Support** triage agent orb & cursor. |
| `--agent-claude` | `#D97757` | External **Claude MCP** agent badge & 3D memory conic active ring. |

### 3.3 First-Class Multi-Look Theme Matrix (`[data-look]`)

Switching `document.documentElement.dataset.look` re-themes the entire workspace cleanly without altering component CSS:

| Look Name | Selector | `--f-frame` (Bezel/Well) | `--f-ground` (Canvas/Sheet) | `--f-card` (Card) | `--f-raise` (Menu) | `--f-tx` (Primary Ink) | `--f-line` (1px Inset Ring) | `--f-ask` (Approval Signal) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Graphite** *(Default)* | `:root` / `[data-look="graphite"]` | `#111111` | `#1A1A1A` | `#202020` | `#272727` | `#F5F5F4` | `rgba(255, 255, 255, 0.075)` | `#E8BA8A` |
| **Harbor** *(Cool Slate)* | `[data-look="harbor"]` | `#0F1218` | `#161A21` | `#1C2129` | `#222832` | `#F2F5F9` | `rgba(220, 232, 255, 0.075)` | `#E8BA8A` *(accent `#9CC3F0`)* |
| **Umber** *(Warm Espresso)*| `[data-look="umber"]` | `#14110F` | `#1B1815` | `#211E1A` | `#282420` | `#F6F3EE` | `rgba(255, 244, 230, 0.075)` | `#E8BA8A` *(accent `#EADFCF`)* |
| **Light** *(Alabaster Paper)*| `[data-look="light"]` | `#ECECE9` | `#FAFAF8` | `#FFFFFF` | `#FFFFFF` | `#1D1D1C` | `rgba(24, 24, 23, 0.09)` | `#8A5420` *(inv `#1F1F1E`)* |
| **Bone** *(Editorial Warm)* | `[data-look="bone"]` | `#E2DDD3` | `#EDE9E1` | `#F6F3EE` | `#FFFFFF` | `#171614` | `rgba(23, 22, 20, 0.12)` | `#E8501C` *(inv `#171614`)* |

### 3.4 OKLab 4-Radial App Squircle Palettes (`40×40px`, `10px` Radius)

Never use flat solid circles for integration or app tiles. Composite 3 corner radials + 1 `155deg` base linear gradient interpolated in `oklab` with `inset 0 0 0 1px rgba(255, 255, 255, 0.16)`:

```css
.squircle-oklab {
  width: 40px;
  height: 40px;
  border-radius: var(--sgm-tile-r); /* 10px */
  background:
    radial-gradient(75% 75% at 92% 6%, var(--m2) 0%, color-mix(in oklab, var(--m2) 0%, transparent) 72%),
    radial-gradient(70% 55% at 45% 108%, var(--m4) 0%, color-mix(in oklab, var(--m4) 0%, transparent) 75%),
    radial-gradient(85% 85% at 104% 104%, var(--m3) 0%, color-mix(in oklab, var(--m3) 0%, transparent) 78%),
    linear-gradient(155deg, var(--m1) 0%, var(--m1) 28%, color-mix(in oklab, var(--m1), var(--m3)) 100%);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.16);
}
```

| Squircle Class | `--m1` (Base) | `--m2` (Top-Right Specular) | `--m3` (Bottom-Right Depth) | `--m4` (Bottom-Center Bounce) | Canonical App Examples |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `.t-mint` | `#22C98E` | `#BDF6DF` | `#0C8577` | `#36C5F0` | Google Drive, Shopify, Sheets |
| `.t-sky` | `#4BA3FF` | `#C2E4FF` | `#1B58C8` | `#2FD0EE` | Outlook, Google Calendar, Salesforce |
| `.t-pink` | `#FF6FAE` | `#FFCFE2` | `#E0356F` | `#FF9A6B` | Slack, Linear / Creative tools |
| `.t-ember` | `#FF8340` | `#FFD3A6` | `#E2402A` | `#FF5F6D` | Gmail, HubSpot |
| `.t-warm` | `#EBA86E` | `#FFE4C6` | `#B86A3E` | `#FFB566` | Claude MCP, Notes |
| `.t-gold` | `#E3B93A` | `#FFF0B3` | `#A9780C` | `#FFD24D` | Reminders, Treasury |
| `.t-slate` | `#6B7280` | `#CDD2DA` | `#262B33` | `#8D99AB` | Notion, GitHub, Terminal |

### 3.5 Optical Typography Scale & Layout Geometry Tokens

| Size Token | Desktop Value | Mobile (`≤760px`) | Weight | Line-Height | Tracking | Canonical Assignment |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `--f-t-num` | `112px` | `88px` | `500` | `1.00` | `-0.050em` | Pricing plan giant numerals (`$0`, `$24`, `$99` in `tabular-nums`) |
| `--f-t-h1` | `clamp(56px, 6.2vw, 96px)` (`89.28px` @ 1440) | `min(52px, (100vw - 32px) * 0.145)` | `500` | `1.05` | `-0.045em` | Hero Display H1 (`#F5F5F4` line 1 + `60%` chalk line 2) |
| `--f-t-h2` | `64px` (`56px` @ `≤1200px`) | `40px` | `500` | `1.05` | `-0.040em` | Section Display H2 (`"You only see what needs a person."`) |
| *(Docs H1)* | `48px` | `34px` | `500` | `1.05` | `-0.040em` | Dual-corner Rose/Mint mesh documentation banner H1 |
| `--f-t-quote`| `30px` | `22px` | `500` | `1.20` | `-0.025em` | Inverted `#F5F5F4` Pull-Quote `<blockquote>` (`#121212` ink) |
| `--f-t-sec` | `26px` | `22px` | `600` | `1.20` | `-0.025em` | Long-form documentation `<h2>` (`margin-top: 56px`) |
| `--f-t-title`| `24px` | `24px` | `600` | `1.25` | `-0.025em` | Pricing tier names & mobile drawer display links |
| `--f-t-lead` | `20px` | `18px` | `400` | `1.55` | `0em` | Hero lead (`#9F9F9C`), section subtitle (`#DADAD7`), FAQ `600` H3 |
| `--f-t-body` | `16px` | `16px` | `600` / `400` | `1.50` (`1.75` docs)| `-0.01em` / `0` | Bento card `16px/600` H3 + `16px/400` P; `48px` primary CTA text |
| `--f-t-ui` | `14px` | `14px` | `500` / `510` / `600` | `20px–22px` (`1.0` pill) | `-0.010em` | Navbar links, `36px` compact CTAs, dense desktop app base (`-0.003em`) |
| `--f-t-meta` | `13px` | `13px` | `500` / `510` | `18px` (`1.385`) | `-0.010em` | `32px` platform pill, `32px` app buttons, timestamps, footer H4 |
| `--f-t-micro`| `12px` (`10px` upper tag) | `12px` | `500` / `600` | `16px` / `10px` | `0` / `+0.06em`| Hero `GDPR · Encrypted · No AI training` bar & `LATEST` mega-menu tag |

- **Spacing Scale**: `--f-1: 4px`, `--f-2: 8px`, `--f-3: 12px`, `--f-4: 16px`, `--f-5: 20px`, `--f-6: 24px`, `--f-7: 32px`, `--f-8: 40px`, `--f-10: 64px`, `--f-11: 96px`, `--f-13: 200px`.
- **Containers & Breakpoints**: `--f-wrap: 1184px` (`width: min(1184px, 100% - 2 * var(--f-gut))` where `--f-gut` is `32px` desktop / `16px` at `≤760px`); nav collapse at `≤999px`; 12-col Bento single-column collapse at `≤960px`.
- **Component Heights**: `--g-bar-h: 64px` (navbar), `--g-nt-h: 38px` (notch), `--f-h-btn: 48px` (hero pill CTA), `--f-h-row: 44px` (touch row / footer input pill), `--f-h-btn-s: 36px` (compact pill CTA / rail tile), `--f-h-pill: 32px` (announcement capsule / app button / FAQ `+/-` circle), `--f-h-badge: 24px` (micro count badge / cursor pill).
- **Motion Curves**: `--f-ease: cubic-bezier(0.2, 0.8, 0.2, 1)`, `--xg-ease: cubic-bezier(0.16, 1, 0.3, 1)`, `--g-lower: cubic-bezier(0.32, 0.08, 0.2, 1)`.

---

## 4. A-to-Z Component Blueprints & Signature Motifs

### 4.1 MacBook Hardware Notch & Live Approval Drop-Pill
- **Notch Silhouette**: Fixed centered `#000000` bar (`width: 300px` desktop / `200px` mobile, `height: 38px`, `z-index: 90`) flanked by continuous SVG squircle ear fillets (`M0 0C11.84 0 16 4.16 16 16C16 25.92 24.36 32 38 32V0Z`) and a `1px` `rgba(255, 255, 255, 0.20)` (`--g-nt-edge`) bottom specular rim.
- **Notch Telemetry**: Left `64px` slot displays either the active connector glyph (`16×16` Gmail/Slack) or Linus's blinking eyes; right `64px` slot displays either the champagne-amber pending badge (`#E8BA8A` on `rgba(232, 186, 138, 0.14)`, `height: 20px`) or three `5×5px` aurora status dots (`#2DFFAB`, `#7EC4FF`, `#FF7AB6`).
- **Floating Drop-Pill**: Suspends `8px` below the notch (`top: 46px; height: 48px; padding: 0 6px 0 16px; border-radius: 999px; background: var(--f-card); box-shadow: var(--f-float)`), pairing `[App Icon] Linus · Send Rosa Bell the Larkspur quote` with a nested `36px` `#F5F5F4` `Approve` capsule button.

### 4.2 Borderless Progressive Glass Navbar & OKLab Mega-Menu
- **Split-Around-Notch Geometry**: `height: 64px`, `width: min(1184px, 100% - 64px)`, splitting left navigation (`Agently` mark + `About`, `Guides`, `Resources ▾`) and right navigation (`Integrations ▾`, `Pricing`, `Slack`, `#F5F5F4` ` Download` pill) cleanly around the `300px` center notch.
- **Mega-Menu Popover**: `background: var(--sgm-surface)` (`#1C1C1C`), `border-radius: 18px`, `padding: 8px`, `box-shadow: 0 0 0 1px rgba(255,255,255,0.07), 0 28px 56px -16px rgba(0,0,0,0.64)`. Houses a `2 × 5` grid of `12px`-radius rows (`40×40` OKLab squircle + `14px/500` `#F5F5F4` name + `12.5px` muted capability line) above a full-bleed `inset 0 1px 0 var(--f-line)` footer bar (`Agently works in 83 apps, plus any remote MCP server. All integrations →`).

### 4.3 Theatrical Stage Hero, Rolling Platform Pill & Inline Prose Glyphs
- **Rolling 3D Platform Pill**: `height: 32px`, `background: rgba(0,0,0,0.45)`, `box-shadow: var(--ring-strong)`, accompanied by a hand-drawn `1.6px`-stroke curved SVG arrow (`"Not on a Mac? →"`). Hovering vertically flips the inner track to `"Get notified →"`.
- **Two-Tone Display H1**: `clamp(56px, 6.2vw, 96px)`, weight `500`, `-0.045em` tracking, `line-height: 1.05`—Line 1 (`"Agents scale."`) in `#F5F5F4`, Line 2 (`"Now you do too."`) in `rgba(245, 245, 244, 0.60)`.
- **Inline Lead Glyph Tokens**: Embeds live semantic micro-badges directly inline with `20px` `#9F9F9C` prose: a `#2DFFAB` (`1.9px` stroke) brain icon before **`company`** (`#F5F5F4`, weight `500`) and a mini `#000000` notch badge with `#2DFFAB` / `#F5F5F4` / `#FF7AB6` equalizer bars before **`decisions`**.
- **Edge-Aligned CTA & Trust Cluster**: `max-content` grid aligning `GDPR`, `Encrypted`, and `No AI training` (`12px`, `#9F9F9C`) flush to the outer edges of the `48px` `#F5F5F4` primary pill (`Download for Mac`) and `rgba(118,118,128,0.24)` system translucent pill (`Talk to us`).

### 4.4 Specular-Rim macOS Desktop Window & 3-Column Triage Canvas
- **macOS Frame (`#111111`)**: `border-radius: 20px`, topped by the `1px` `--gradient-specular-rim` highlight and `0 50px 110px -30px #000` shadow. Contains a `40px` titlebar (`#FF5F57` / `#FEBC2E` / `#4A4A4F` traffic lights, `Brightfield ▾` switcher, `28px`-tall `Search or ask Linus ⌘K` omnibar), a `58px` left icon rail (`1.8px`-stroke `36×36` `10px`-radius buttons), and a recessed `#1A1A1A` inner `.sheet` (`border-radius: 12px`, `inset 0 0 0 1px var(--f-line0)`).
- **Executive Triage Columns**: Greeting header (`"Good afternoon, Maya. Board call at 3."` with `• 6 need you` in `#E8BA8A` amber, `• 3 working`, `31 handled today`) above 3 equal columns: **`Needs you`** (expandable amber-lit decision cards with one-click `Approve`), **`Working now`** (animated agent orbs + progress bars), and **`Handled`** (timestamped audit log opening a `16px`-radius slide-over detail drawer).

### 4.5 Depth-of-Field Work-Field Stage & Frosted `Needs You` Approval Tray
- **Blurred Autonomous Background + Sharp Human Foreground**: Surrounds a crystal-clear foreground tray with an out-of-focus dark matrix of autonomous background tasks (`Gmail`, `HubSpot`, `Sheets`, `Notion`, `Calendar`) traversed by named agent multiplayer cursors (`Prospector` `#3E90E0`, `Writer` `#EA7FB4`, `Deal desk` `#3E90E0`, `Ledger` `#0EC6E1`).
- **Frosted Approval Tray**: `width: min(440px, 100%)`, `padding: 6px`, `border-radius: 22px`, `background: rgba(22, 22, 24, 0.60)`, `backdrop-filter: blur(26px) saturate(1.4)`, `box-shadow: inset 0 0 0 1px rgba(255,255,255,0.09), inset 0 1px 0 rgba(255,255,255,0.18), 0 40px 90px -34px rgba(0,0,0,0.95)`. Inner `60px` rows use concentric `14px` radius and `30px`-tall `Approve` pills (`44px` expanded touch target).

### 4.6 12-Column (`7+5` / `5+7`) Recessed-Well Bento Grid, Dot-Matrix & BYOK Quota Gauges
- **Asymmetric Rhythm**: `grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 16px`, alternating `span 7` + `span 5` and `span 5` + `span 7` cards (`border-radius: 28px; background: var(--f-card); box-shadow: var(--ring-card)`).
- **Same-Size Typographic Hierarchy**: Top `.sf-copy` (`padding: 32px 32px 24px`) sets both `<h3>` and `<p>` at **`16px / 24px`**—separating heading from description purely via weight (`600` vs `400`), tracking (`-0.01em` vs `0`), and chalk vs silver ink (`#F5F5F4` vs `#DADAD7`)!
- **Generative UI Dot-Matrix Card**: Recessed `#111111` `20px 20px 0 0` stage showing quarterly KPIs (`31 renewals · $1.06M a year · 31 started` in `tabular-nums`) above vertical columns of crisp `10px` `#F5F5F4` / `#9F9F9C` circular dots.
- **BYOK Circular SVG Quota Gauges**: `#272727` `12px`-radius selector menu (`padding: 4px`) listing `Claude Max`, `ChatGPT Pro`, `Google AI Ultra`, `SuperGrok`, and `Cursor Pro` (`8px` row radius), each featuring a `26×26px` dual-circle SVG progress arc (`stroke-width: 2.1`, `#6FCF97` / `#E9C46A` / `#F0715A`) and `tabular-nums` `88% 5h · 62% week` telemetry above an `Ask Linus · [Opus 5.5 ▾]` pill composer.

### 4.7 Dual-Corner Rose-to-Mint Mesh Banners & CSS `subgrid` Giant-Numeral Pricing
- **Dual-Corner Mesh (`--gradient-dual-banner`)**: `#111111` `28px`-radius banner illuminated by a bottom-left `#FF7AB6` rose radial and top-right `#2DFFAB` emerald-mint radial. Used on both the `/pricing` cost-anchor header and `/docs` page banners.
- **Subgrid Pricing Alignment**: `grid-template-columns: minmax(0, 1fr) minmax(0, 2fr); gap: 16px` (`Free $0` on `#1A1A1A` with `1px` inset ring; `Pro` on `#202020` `--f-card`). Both plan cards declare `grid-row: span 5; grid-template-rows: subgrid` so tier titles, **`112px` `-0.05em` `tabular-nums` price numerals** (with `40px` `#9F9F9C` superscript `$`), cadence captions, `48px` pill CTAs, and feature checklists align horizontally across cards to the exact pixel.

### 4.8 Editorial Changelog, Inverted `#F5F5F4` Pull-Quote, Native `<details>` FAQ, 3-Col Docs & Footer
- **4-Column Top-Hairline Changelog**: Zero card boxes—4 columns (`gap: 40px`) each separated solely by `border-top: 1px solid var(--f-line2)` (`padding-top: 20px`).
- **Inverted Warm-Ivory Pull-Quote**: `background: var(--f-inv)` (`#F5F5F4`), `color: var(--f-on-inv)` (`#121212`), `border-radius: 28px`, `padding: 64px 64px 40px`, `30px/36px` (`-0.025em`, weight `500`) quote—delivering a dramatic full-width luminance inversion before the closing stage.
- **Split 2-Column Native `<details>` FAQ**: Left column pairs `64px` `Questions` H2 with 5 `40×40px` (`12px` radius, `#202020`) "Ask AI" launcher tiles (`ChatGPT`, `Claude`, `Perplexity`, `Gemini`, `Grok`); right column stacks `<details>` rows (`border-top: 1px solid var(--f-line)`) with `32×32px` `rgba(255,255,255,0.065)` circular `+`→`−` indicators.
- **3-Column Custom Documentation Shell**: `grid-template-columns: 272px minmax(0, 1fr) 232px; column-gap: 64px` (`≥1200px`), sticky left category tree (`12px`-radius active pill in `--f-fill2`), central `60ch` (`720px`, `16px / 1.75`) `#DADAD7` prose with `#111111` `12px`-radius inset-ring `<pre>` blocks, and `232px` right scroll-spy TOC (collapsing to a `52×52px` `16px`-radius floating TOC sheet button below `1200px`).
- **Aurora Closing Stage & Concentric Pill Footer**: Three `filter: blur(44px)` `#FF7AB6` / `#7EC4FF` / `#2DFFAB` orbs behind `Free on your Mac.`, leading into the `#111111` footer (`inset 0 1px 0 var(--f-line)`) with its `44px`-tall concentric newsletter pill (`padding: 0 4px 0 16px`, nesting a `36px` `#F5F5F4` `Subscribe` capsule).

---

## 5. Accessibility, Motion Physics & Anti-Patterns Checklist

### 5.1 Accessibility & Motion Guardrails
- **Keyboard Focus**: Enforce `:focus-visible { outline: none; box-shadow: 0 0 0 2px var(--g-sel); }` (`#2F6FEB`) on dark chrome and double-ring `0 0 0 2px var(--f-ground), 0 0 0 4px var(--f-tx2)` on inverted `#F5F5F4` pill buttons.
- **Touch Targets**: Expand compact `30px`–`32px` pills (`Approve`, app rail buttons) to `>= 44×44px` hit areas on coarse pointers (`@media (pointer: coarse)`).
- **Reduced Motion & Transparency**: `@media (prefers-reduced-motion: reduce)` freezes conic/orbital loops, cursor drift, and 3D camera transforms; `@media (prefers-reduced-transparency: reduce)` replaces `blur(26px)` glass trays with solid `linear-gradient(180deg, #313234, #28292B)` and `1px` `--f-line2` inset rings.

### 5.2 Explicit "Do / Don't" Checklist for Engineers & AI Coding Agents

| DO (Authentic `agently-precision` Optical Engineering) | DON'T (Generic Dark-Mode AI Slop & Boilerplate Drift) |
| :--- | :--- |
| **DO** pair warm stone-chalk `#F5F5F4` ink (`15.1:1` AAA) with `#1A1A1A` charcoal ground and `#111111` recessed wells. | **DON'T** slap pure `#FFFFFF` text onto pure `#000000` canvases (`21:1` halation glare) or `#09090B` blue-violet Zinc defaults. |
| **DO** reserve `#000000` strictly for the `300×38px` MacBook hardware notch (`--g-notch`) at `top: 0; left: 50%`. | **DON'T** scatter random purple/indigo glowing circles across the background without a coherent overhead light origin. |
| **DO** render all primary CTAs as monochrome `#F5F5F4` (`#121212` ink) pills and secondary CTAs in `rgba(118,118,128,0.24)`. | **DON'T** paint primary buttons electric purple, neon green, or saturated blue—chromatic color is strictly semantic! |
| **DO** ration champagne-amber `#E8BA8A` (`--f-ask`) exclusively for human-in-the-loop approvals and low-quota warnings. | **DON'T** use harsh `#FF0000` red or `#FFFF00` yellow traffic-cone badges on dark charcoal cards. |
| **DO** draw every card, code block, and pill edge with `box-shadow: inset 0 0 0 1px rgba(255,255,255,0.075..0.12)` (or `0.5px` Retina). | **DON'T** use outer `border: 1px solid #333` on `28px` rounded cards (causes subpixel corner bleed and box-sizing shifts). |
| **DO** tune Variable `Inter` to fractional weights (`510` for `13–14px` UI, `590` for subheads, `500` at `-0.045em` for `89px` H1). | **DON'T** render `72px–96px` headlines in heavy `font-weight: 700 / 800` with `0em` tracking. |
| **DO** enforce concentric nested radii (`R_inner = R_outer - P`: `22px -> 14px`, `12px -> 8px`, `10px -> 8px`, `44px -> 36px`). | **DON'T** nest a `12px`-radius button inside a `12px`-radius container with `8px` padding (pinched corners!). |
| **DO** feather Bento recessed `#111111` stages and sticky glass navbars smoothly using CSS `mask-image` gradients. | **DON'T** chop embedded UI stages with hard `1px` bottom borders or add macOS traffic lights to every small Bento card. |

# Forensic Design-Engineering & Tech Stack Analysis — `agently.dev` (`agently-precision`)

> **Forensic Target:** [`https://agently.dev`](https://agently.dev) (including `/pricing`, `/docs/welcome`, `/brand`, `/integrations`, `/changelog`, and embedded native macOS replica `/app-demo/index.html`)  
> **System Codename (`02`):** `agently-precision` — *Hardware-Notch Obsidian & Theatrical Optical Precision*  
> **Ground-Truth Token Export:** [`./tokens/raw-extracted-tokens.json`](./tokens/raw-extracted-tokens.json)  
> **Retina Reference Archive:** [`./inspiration/`](./inspiration/) (`01`–`08`, `@2x` desktop `2880×1800` & `@3x` mobile `1170×2532`)

---

## 1. Executive Summary & Definitive Component Library / Tech Stack Verdict

A common assumption when viewing modern dark-mode AI product sites is that they are assembled from `shadcn/ui`, `Radix UI`, `Lucide React`, `Tailwind v4`, `Framer Motion`, and a docs template like `Fumadocs`, `Nextra`, or `Mintlify`.

**Forensic Verdict: `agently.dev` uses ZERO third-party UI component libraries, ZERO headless primitive packages, ZERO JS animation libraries, and ZERO documentation templates.** Every marketing section, mega-menu, hardware notch, 3D perspective stage, pricing subgrid, 3-column documentation shell, and embedded macOS desktop replica is **100% custom-authored semantic HTML, vanilla CSS Custom Properties (`--f-*`, `--g-*`, `--sgm-*`, `--xg-*`), and vanilla React / DOM state machines** running on Next.js App Router.

### Concrete Stack Fingerprint Matrix

| Layer | Verdict | Concrete DOM / CSS / Bundle Evidence |
| :--- | :--- | :--- |
| **Application Framework** | **Next.js 15 App Router (RSC)** | `vary: rsc, next-router-state-tree, next-router-prefetch, next-router-segment-prefetch` HTTP headers; `/_next/static/chunks/main-app-f3336e172256d2ab.js`; App Router route chunk `/_next/static/chunks/app/site/n/z/page-234d6088989d1c98.js`; `<link rel="alternate" type="text/markdown" href="https://agently.dev/index.md">` LLM-friendly Markdown alternate. |
| **Hosting & Edge** | **Railway (`lax1`) + Cloudflare** | `server: cloudflare`, `cf-cache-status: DYNAMIC`, `x-railway-edge: lax1`, `x-hikari-trace: lax1.z1hw`. |
| **UI Component Library** | **100% Bespoke (`0%` shadcn/ui, `0%` Radix, `0%` Base UI, `0%` Headless UI, `0%` React Aria)** | Across all 346 KB of SSR HTML, 20 CSS stylesheets, and 16 JS chunks: **`0` occurrences** of `data-slot`, `data-radix-*`, `data-base-ui-*`, `class-variance-authority` (`cva`), `--background`/`--foreground`/`--card`/`--primary`/`--ring`/`--radius`, `[cmdk-root]`, `[data-sonner-toaster]`, `vaul`, or `embla`. Interactive disclosures use native HTML `<details>`/`<summary>` enhanced with modern CSS `::details-content` + `interpolate-size: allow-keywords`, and modals use native `<dialog class="cal-root">`. |
| **CSS Engine & Token Architecture** | **Bespoke Scoped Custom Properties (`:root:has(.sf)`) + 2–3 Letter Semantic Namespaces** | 16 modular CSS stylesheets (`9da6b8a8888de21c.css` = 42 KB core foundation `.sf` / `.sg`; `063c164c40fcb7b6.css` = 37 KB mega-menu `.sgm` & stage lamp `.xg-hero`; `ff52311fdc2149a0.css` = 27 KB depth-of-field `.nl` & 3D memory `.sm`; `24184245d58be5eb.css` = 27 KB 12-col bento `.sd` & FAQ `.se-faq`; `d676e3ac9a23dc25.css` = 11.7 KB pricing `.zpr`; `2fd2de8b9b9ec27d.css` = 9.5 KB 3-col docs `.zd`). *Note:* A single legacy global stylesheet (`447032679349293d.css`, 159 KB) contains compiled **Tailwind CSS v3** resets (`--tw-*`) and early `.jv-*` ("Jarvis" internal codename, cf. `/jarvis/orb-still.png`) invite/profile rules, which are explicitly overridden on flagship pages via `body:has(.sf), html:has(.sf) { background: var(--f-ground) }`. |
| **Font Loader** | **`next/font/google` Self-Hosted Variable WOFF2** | `<html lang="en" class="__variable_7c7bf3 __variable_a40b91">`; self-hosted variable `Inter` (`font-weight: 100 900`, normal `586e57b3d60ee73a-s.p.woff2` + display `32b04a225cda6443-s.p.woff2` + italic `31a001caa4a891ac-s.p.woff2`) and `Geist Mono` (`400`, `190cd984471a34c4-s.p.woff2`) with metric-calibrated local `Arial` `@font-face` fallbacks (`size-adjust: 107.12%` for Inter, `134.59%` for Geist Mono). |
| **Iconography** | **Inlined Raw `24×24` Lucide Paths (`.ag-i`, `svg.i`) + Custom `12×12` / `16×16` Micro-Strokes + `48×48` Animated Agent Characters** | Zero `lucide-react` JS runtime or `.lucide` classes. Instead, standard Lucide vector paths (`M20 6 9 17l-5-5`, `m6 9 6 6 6-6`, `M9.5 2A2.5 2.5...`) are inlined directly with custom optical stroke weights: `1.75` on `.ag-i` (`20×20`), `1.8` in desktop app `svg.i` (`16×16`), `2.0` in mega-menu squircles, `2.2–2.4` on compact status ticks (`.cx-ic`), and `1.4–1.6` on `12×12` / `16×16` micro-chevrons and hand-drawn callout arrows (`.zn-a`). |
| **Motion & Interactive Stage Engine** | **Native CSS `@property`, Scroll-Driven Animations, & Vanilla `requestAnimationFrame` (`0%` Framer Motion / `0%` GSAP)** | Typed Houdini CSS custom properties (`@property --zr`, `@property --glow`, `@property --mx-age`, `@property --mx-spin`, `@property --zp-a`), CSS 3D transforms (`perspective: 1400px` / `2400px`, `transform-style: preserve-3d`), `@supports (animation-timeline: scroll(self inline))` edge masks, and a 152 KB vanilla JS stage choreographer (`page-234d6088989d1c98.js` with 16 `IntersectionObserver`s, 5 `ResizeObserver`s, and 25 `requestAnimationFrame` loops) that pauses off-screen frames via `content-visibility: auto` and `:root[data-rest]`. |

---

## 2. The 7-Pillar "Crispiness" Engineering Formula

Why do the typography, borders, cards, and interactive surfaces on `agently.dev` look measurably sharper and more tactile than 99% of dark-mode web UIs? Live computed-style extraction reveals seven specific optical engineering decisions working together:

### Pillar 1 — Fractional Variable Font Weights (`400 / 420 / 500 / 510 / 590 / 600 / 640`) + Optical Sizing
On dark surfaces (`#1A1A1A`), light ink suffers from **halation** (white pixels visually bleed into dark neighbors, making standard `font-weight: 600` or `700` look bloated and blurry, while `400` at `13px–14px` can look spindly). Agently loads Variable `Inter` with `font-optical-sizing: auto` (`opsz 14..32` in `/app-demo/index.html`) and `-webkit-font-smoothing: antialiased`, then dials **exact non-integer variable weights**:
- **`510`** (instead of `500`) for `13px–14px` app controls, list titles, segmented tabs, pill captions (`.lf-cap`), and keyboard badges — adding +10 axis units of stem density so `13px` text stays crisp under antialiased grayscale rendering.
- **`590`** (instead of `600`) for subheadings, card titles, avatars, and metric readouts — preventing stroke merging in tight counters (`e`, `a`, `s`).
- **`500`** (`--f-w-head`) with aggressive negative tracking (`-0.045em` on H1, `-0.04em` on H2) for `64px–104px` display headlines — keeping giant letterforms razor-thin and architectural rather than heavy.
- **`640` upright + `420` italic** (`font-synthesis: none`) for alternate hero headline lockups.

### Pillar 2 — Warm Chalk-on-Charcoal Luminance Calibration (Zero Pure `#FFF` on `#000`)
Pure `#FFFFFF` text on pure `#000000` (`21:1` contrast) triggers severe astigmatic halation on Retina/OLED displays. Agently reserves pure `#000000` **exclusively for the physical MacBook hardware notch (`--g-notch: #000000`)** so the notch visually merges into a real MacBook bezel!
- **Page Canvas (`--f-ground`):** `#1A1A1A` (neutral dark charcoal, `L* ≈ 10`).
- **Recessed Window / Well (`--f-frame`):** `#111111` (creates depth *downward* into app frames and code wells).
- **Elevated Card (`--f-card`):** `#202020` → **`--f-raise`:** `#272727` → **`--f-raise3`:** `#303030` (clean `+6` to `+9` RGB steps per elevation tier).
- **Primary Ink (`--f-tx`):** `#F5F5F4` (warm stone chalk, `rgb(245, 245, 244)` — **`15.1:1` AAA contrast** on `#1A1A1A`, zero halation glare). Pure `#FFFFFF` (`--f-inv-hover`) appears *only* on `:hover` of inverted `#F5F5F4` primary buttons or over saturated gradient banners.

### Pillar 3 — Inset `1px` & Subpixel `0.5px` Alpha Hairline Rings (Almost Zero CSS `border`)
Across all 16 stylesheets, cards, pills, inputs, and windows almost **never** use `border: 1px solid ...`. Instead, they use **`box-shadow: inset 0 0 0 1px rgba(255, 255, 255, α)`**:
- **Why it looks crisper:** An `inset` box-shadow renders *inside* the `overflow: hidden` clipping boundary of a `border-radius: 28px` card, eliminating the classic subpixel background-bleed seam around rounded corners and blending naturally over background photography or gradients.
- **Calibrated 5-step hairline alpha ramp:**
  - `0.05` (`--f-line0`): Inner app sheet & subtle row dividers
  - `0.075` (`--f-line`): Standard Bento card, pricing card, and `<pre>` ring
  - `0.09` (`--f-sep`): Internal form & list dividers (drawn as `1px` / `0.5px` pseudo-elements inset `16px–20px` from card edges!)
  - `0.12` (`--f-line2`): High-contrast interactive pills (`.zs`, `.se-field`), composer bar, and floating windows
  - `0.20` (`--g-nt-edge`): Specular rim along the MacBook notch silhouette
- **Retina `0.5px` rings:** On translucent frosted-glass pills floating over video or dark stages (`.lf-cap`, `.md-pill`, `.md-win`, `.nz-pv`), Agently uses **`box-shadow: inset 0 0 0 0.5px rgba(255, 255, 255, 0.16)`**, mapping to an exact **1 physical pixel** hairline on `2x` Retina displays!

### Pillar 4 — Strict Concentric Radius Math & Recessed Stage Wells
Nested containers obey exact concentric geometry (`R_inner = R_outer - Padding`) so parallel curves never pinch at the corners:
- **Needs-You Frosted Tray (`.nl-tray`):** `border-radius: 22px` + `padding: 6px` → inner `.nl-row` `border-radius: 14px` (with `16px` drop-pulse slot).
- **BYOK Model Quota Menu (`.sd-menu`):** `border-radius: 12px` + `padding: 4px` → inner `.sd-opt` `border-radius: 8px` (`12 - 4 = 8`).
- **Segmented Switch (`.segs`):** `border-radius: 10px` + `padding: 2px` → inner `button` `border-radius: 8px` (`10 - 2 = 8`).
- **Bento Card Recessed Stage Well (`.sf-card` → `.sf-art`):** Outer card uses `28px` radius on `#202020` with `32px` (`--f-7`) padding around top copy, while the visual stage `.sf-art` sits recessed inside `#111111` (`--f-frame`) with `margin: 0 32px` and `border-radius: 20px 20px 0 0`.

### Pillar 5 — Physical Overhead Stage Lighting & Top-Edge Specular Highlights
Rather than random decorative radial blobs, `agently.dev` establishes a **single coherent physical light source**: the `300px × 38px` `#000000` MacBook notch anchored at `top: 0; left: 50%`.
- **The Notch Lamp (`.sg-lamp`):** Layers a wide `conic-gradient` cone (`.xg-cone`), a tight high-intensity core (`.xg-core`), radial slit & lip blooms (`.xg-slit`, `.xg-lip`), and a `0.055` opacity `feTurbulence` SVG film grain (`.xg-grain` with `baseFrequency='.9'`) to prevent 8-bit gradient banding on dark monitors!
- **Top-Edge Specular Rim (`.xg-rim`):** Directly beneath the lamp, the hero macOS window (`border-radius: 20px`) catches the overhead light along a `1px` top specular line (`linear-gradient(90deg, transparent, rgba(255,232,204,.4) 20%, rgba(255,248,240,.95) 50%, rgba(255,232,204,.4) 80%, transparent)`) paired with an upward warm bounce shadow (`0 -1px 0 0 rgba(255,240,222,.14), 0 50px 110px -30px #000`).

### Pillar 6 — Alpha-Mask Edge Feathering (`mask-image`) Instead of Hard Box Crops
Visual stages never terminate in abrupt rectangular borders:
- Bento inner wells fade seamlessly into the `#202020` card base via `mask-image: linear-gradient(180deg, #000 calc(100% - var(--sd-fade)), transparent)` (`--sd-fade: 110px` / `72px`).
- Wide `880px` demo stages inside narrower Bento columns compute dynamic horizontal feathering via CSS Container Queries: `--e: max(0px, 50% - 50cqw); mask-image: linear-gradient(90deg, transparent var(--e), #000 calc(var(--e) + 20px), #000 calc(100% - var(--e) - 20px), transparent calc(100% - var(--e)))`.
- Sticky navbar glass (`.sg-bar[data-glass]::before`) extends `18px` below the `64px` bar and dissolves with `mask-image: linear-gradient(180deg, #000 calc(100% - 22px), transparent)` — zero hard bottom border line!

### Pillar 7 — Size-Proportional Negative Tracking + Universal `tabular-nums`
Tracking tightens linearly as font size grows, while every live counter, price, quota percentage, and timestamp locks to `font-variant-numeric: tabular-nums`:
- `112px` Pricing Numeral: `-0.05em` (`-5.6px`)
- `89px–104px` Hero H1: `-0.045em` (`-4.02px` to `-4.68px`)
- `64px` Section H2: `-0.04em` (`-2.56px`)
- `20px–30px` Titles, Quotes & FAQ H3: `-0.025em` (`-0.5px` to `-0.75px`)
- `13px–16px` UI Controls, Nav & Bento H3: `-0.01em` (`-0.13px` to `-0.16px`)
- `14px` Dense Desktop App UI: `-0.003em`
- `16px–20px` Reading Prose & Leads: `normal` (`0em`) + `text-wrap: balance` on headings/leads and `text-wrap: pretty` on paragraphs.

---

## 3. Complete Color System & Multi-Theme Calibration

### 3.1 Primary Foundation Palette (`Graphite` Dark — Marketing & Default App)

| Token | Raw CSS Value | HEX / Resolved | Contrast (vs `#1A1A1A`) | Exact Architectural Role |
| :--- | :--- | :--- | :--- | :--- |
| `--g-notch` | `#000000` | `#000000` | — | Fixed MacBook hardware notch & mobile notch drawer (`data-menu="c"`) |
| `--f-wall` | `#09090C` | `#09090C` | — | Deepest theater backdrop behind demo stages |
| `--xg-stage-top` | `#0B0B0C` | `#0B0B0C` | — | Top `0 → 48svh` hero sky origin fading into `#1A1A1A` at `100svh` |
| `--g-hero` | `#0F0F10` | `#0F0F10` | — | Dark brand specimen tile & external agent badge background |
| `--f-frame` | `#111111` | `#111111` | — | macOS app bezel, Bento recessed `.sf-art` wells, `<pre>` code blocks, & `.se-foot` footer |
| `--f-ground` | `#1A1A1A` | `#1A1A1A` | `1.0:1` | Canonical page canvas & app inner `.sheet` canvas |
| `--nf-card` | `#19191B` | `#19191B` | — | Ambient company work-stream cards in Section 2 |
| `--sgm-surface` | `#1C1C1C` | `#1C1C1C` | — | Desktop Mega-Menu floating popover surface |
| `--f-card` | `#202020` | `#202020` | `1.12:1` | Primary Bento cards (`.sf-card`), Pro pricing card, & floating notch pills |
| `--f-raise` | `#272727` | `#272727` | `1.29:1` | Nested elevated panels, BYOK selector `.sd-menu`, chat bubbles, dropdowns |
| `--f-raise3` | `#303030` | `#303030` | `1.56:1` | Highest solid surface: active segmented button, avatar circles, secondary hover |
| `--f-fill` | `rgba(255,255,255,.035)` | `~#222222` | — | Subtle pill input background, omnibar search, table `<th>`, row hover |
| `--f-pane` | `rgba(255,255,255,.045)` | `~#313131` | — | Approval card inner preview pane (`.sf-ap-pv`, `.nz-pv`) |
| `--f-fill2` | `rgba(255,255,255,.065)` | `~#292929` | — | Active sidebar link, FAQ `+/-` circle, app icon badge, secondary chip |
| `--f-sys` | `rgba(118,118,128,.24)` | `~#323235` | — | Apple-native system translucent secondary CTA button (`.sf-btn.is-2`) |
| `--f-line0` | `rgba(255,255,255,.05)` | `~#262626` | — | Ultra-subtle inner sheet ring & list hairline |
| `--f-line` | `rgba(255,255,255,.075)` | `~#2C2C2C` | — | Canonical `1px` inset ring on Bento cards, code blocks, and footer |
| `--f-sep` | `rgba(255,255,255,.09)` | `~#303030` | — | Internal list, menu, and mail-field separator hairline |
| `--f-line2` | `rgba(255,255,255,.12)` | `~#383838` | — | Emphasized `1px` ring on hero pills, composer bar, floating windows, changelog columns |
| `--f-tx` | `#F5F5F4` | `#F5F5F4` | **`15.1:1` (AAA)** | Primary warm chalk ink for all headlines, strong labels, and active UI |
| `--f-tx2` | `#DADAD7` | `#DADAD7` | **`11.8:1` (AAA)** | Secondary ink for section subtitles, Bento body copy, and docs prose |
| `--f-tx3` | `#9F9F9C` | `#9F9F9C` | **`6.3:1` (AA)** | Muted ink for hero lead, inactive nav items, descriptions, and table headers |
| `--f-tx4` | `#7C7C78` | `#7C7C78` | **`3.9:1`** | Subtle ink for timestamps, placeholders, `⌘K` hints, and footer category headers |
| `--f-inv` | `#F5F5F4` | `#F5F5F4` | **`15.1:1`** | Inverted warm-ivory fill for Primary CTAs (`.sf-btn.is-1`) & Pull-Quote card (`.zv-quote`) |
| `--f-inv-hover` | `#FFFFFF` | `#FFFFFF` | **`16.5:1`** | Hover peak luminance for Primary CTAs |
| `--f-on-inv` | `#121212` | `#121212` | **`16.5:1` vs `#F5F5F4`** | Deep obsidian ink inside Primary CTAs & Pull-Quote card |
| `--f-on-inv2` | `#6B6A66` | `#6B6A66` | **`5.0:1` vs `#F5F5F4`** | Secondary role/company attribution on `#F5F5F4` Pull-Quote card |

### 3.2 Semantic, Luminous Aurora, & Agent Persona Accents

Agently intentionally **rejects a single saturated "brand purple/blue" button color**. All primary CTAs are monochrome warm ivory (`#F5F5F4` with `#121212` text), reserving chromatic color strictly for **meaning, live light, and agent identity**:

| Token / Group | HEX / Value | Semantic Meaning & Usage |
| :--- | :--- | :--- |
| **`--f-ask` (Needs-You Amber)** | `#E8BA8A` + `rgba(232,186,138,.14)` tint | **The human-in-the-loop signal.** Notch pending count badge, glowing lifted approval cards (`.nf-card.is-lit`), low-quota warning (`12% 5h`), and agent blush cheeks when waiting on human approval! |
| **`--sgm-mint` (Aurora Mint)** | `#2DFFAB` | Notch status dot 1, hero inline brain icon, subpage mesh banner top-right glow, newsletter success checkmark, voice-mode lamp left spectrum. |
| **`--sgm-sky` (Aurora Sky)** | `#7EC4FF` | Notch status dot 2, voice-mode lamp center-cyan spectrum, closing aurora glow transition. |
| **`--sgm-pink` (Aurora Rose)** | `#FF7AB6` | Notch status dot 3, hero equalizer bar 3, subpage mesh banner bottom-left glow, closing aurora left orb. |
| **`--sgm-ember` / `--h-acc`** | `#FF6A2B` | Live status indicator dot & ember colorway accent. |
| **`--g-sel` (Focus Blue)** | `#2F6FEB` | High-visibility `2px` `:focus-visible` keyboard ring on dark chrome. |
| **`--f-tint` (Harbor Ice Card)** | `#9CC3F0` (`#0F1218` / `#2A3747` ink) | High-contrast ice-blue emphasis card surface (`data-card="private"`) & Harbor Look accent. |
| **Quota & Health Semantics** | `#8FBF9F` (`--ok`), `#6FCF97` (`--f-lim-good`), `#E9C46A` (`--f-lim-mid`), `#F0715A` (`--f-lim-bad`), `#D8886A` (`--danger`) | Desaturated, dark-adapted pastel greens, golds, and terracottas for SVG quota arcs, completion checks, and error states. |
| **Agent Persona Cast** | **Prospector / Deal desk:** `#3E90E0` (`#135490` shade)<br>**Writer:** `#EA7FB4` (`#9C4D75` shade)<br>**Ledger:** `#0EC6E1` (`#048395` shade)<br>**Analyst:** `#0FC1B2` (`#0E7C73` shade)<br>**Inbox / Support:** `#C765A3` (`#7C3463` shade)<br>**Claude (MCP):** `#D97757` | Powers each agent's `48×48` animated SVG character, multiplayer cursor arrow & name pill (`.xgc-cur` / `.xgc-tag`), timeline lane, and 3D memory conic active ring! |

### 3.3 Built-In Multi-Theme Architecture (4 Native App "Looks" + 3 Hero Colorways)

Inside `/app-demo/index.html` (`Appearance` settings) and `9da6b8a8888de21c.css`, Agently ships **four complete first-class product themes ("Looks")** including a calibrated **Light Mode**:

| Theme ("Look") | Selector | Frame (`--frame`) | Sheet (`--sheet`) | Card (`--raise`) | Primary Ink (`--tx`) | Hairline (`--line`) | Accent / Ask |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Graphite** *(Default Dark)* | `:root` / `[data-c="graphite"]` | `#111111` | `#1A1A1A` | `#202020` | `#F5F5F4` | `rgba(255,255,255,.075)` | `#F5F5F4` / `#E8BA8A` |
| **2. Harbor** *(Cool Maritime Dark)* | `:root[data-look="harbor"]` | `#0F1218` | `#161A21` | `#1C2129` | `#F2F5F9` | `rgba(220,232,255,.075)` | `#9CC3F0` / `#E8BA8A` |
| **3. Umber** *(Warm Espresso Dark)* | `:root[data-look="umber"]` | `#14110F` | `#1B1815` | `#211E1A` | `#F6F3EE` | `rgba(255,244,230,.075)` | `#EADFCF` / `#E8BA8A` |
| **4. Light** *(Warm Alabaster Paper)* | `:root[data-look="light"]` | `#ECECE9` | `#FAFAF8` | `#FFFFFF` | `#1D1D1C` | `rgba(24,24,23,.09)` | `#252524` / `#8A5420` |
| *Hero Variant: Bone* | `.sg[data-c="bone"]` | — | `#EDE9E1` | — | `#171614` | `rgba(23,22,20,.12)` | `#E8501C` |
| *Hero Variant: Ember* | `.sg[data-c="ember"]` | — | `#F2541B` | — | `#140A05` | `rgba(20,10,5,.18)` | `#140A05` |

### 3.4 OKLab 4-Radial App Squircle Tile Gradients (`.sg-pp-ic.t-*`)

Mega-menu `40×40` (`border-radius: 10px`) app icon tiles avoid flat fills by compositing **three corner radial gradients + one `155deg` base linear gradient interpolated in `oklab` color space** with `inset 0 0 0 1px rgba(255,255,255,.16)`:
```css
background:
  radial-gradient(75% 75% at 92% 6%, var(--m2) 0, color-mix(in oklab, var(--m2) 0%, transparent) 72%),
  radial-gradient(70% 55% at 45% 108%, var(--m4) 0, color-mix(in oklab, var(--m4) 0%, transparent) 75%),
  radial-gradient(85% 85% at 104% 104%, var(--m3) 0, color-mix(in oklab, var(--m3) 0%, transparent) 78%),
  linear-gradient(155deg, var(--m1) 0, var(--m1) 28%, color-mix(in oklab, var(--m1), var(--m3)) 100%);
box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.16);
```
- **`.t-mint`:** `--m1:#22C98E; --m2:#BDF6DF; --m3:#0C8577; --m4:#36C5F0`
- **`.t-sky`:** `--m1:#4BA3FF; --m2:#C2E4FF; --m3:#1B58C8; --m4:#2FD0EE`
- **`.t-pink`:** `--m1:#FF6FAE; --m2:#FFCFE2; --m3:#E0356F; --m4:#FF9A6B`
- **`.t-ember`:** `--m1:#FF8340; --m2:#FFD3A6; --m3:#E2402A; --m4:#FF5F6D`
- **`.t-warm`:** `--m1:#EBA86E; --m2:#FFE4C6; --m3:#B86A3E; --m4:#FFB566`
- **`.t-gold`:** `--m1:#E3B93A; --m2:#FFF0B3; --m3:#A9780C; --m4:#FFD24D`
- **`.t-slate`:** `--m1:#6B7280; --m2:#CDD2DA; --m3:#262B33; --m4:#8D99AB`

---

## 4. Complete Typography Metrics Table (Live Computed @ `1440×900` & `390×844`)

| Role | Selector | Font Family | Desktop Size | Mobile (`≤760px`) | Weight | Line-Height | Tracking | Color | Special Rules |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Pricing Giant Numeral** | `.zpr .zpr-num` | `Inter` (Display) | **`112px`** | `88px` | `500` | `1.0` (`112px`) | `-0.05em` (`-5.6px`) | `#F5F5F4` | `tabular-nums`, `opsz: auto`; `$` sign `40px` superscript (`#9F9F9C`) |
| **Hero Display H1 (Line 1)** | `.xg-h1 .xg-ln:first-child` | `Inter` (Display) | **`89.28px`** (`clamp(56px,6.2vw,96px)`) | `min(52px, (100vw - 32px)*.145)` (`~51.9px`) | `500` | `1.05` (`93.74px`) | `-0.045em` (`-4.02px`) | `#F5F5F4` | `font-optical-sizing: auto`, `text-wrap: balance`, radial reveal mask |
| **Hero Display H1 (Line 2)** | `.xg-h1 .xg-ln + .xg-ln` | `Inter` (Display) | **`89.28px`** | `~51.9px` | `500` | `1.05` (`93.74px`) | `-0.045em` (`-4.02px`) | `rgba(245,245,244,0.6)` | 60% alpha chalk contrast (`color-mix(in srgb, var(--f-tx) 60%, transparent)`) |
| **Section Display H2** | `.sf-h2` | `Inter` (Display) | **`64px`** (`56px` @ `≤1200px`) | `40px` | `500` | `1.05` (`67.2px`) | `-0.04em` (`-2.56px`) | `#F5F5F4` | `font-optical-sizing: auto`, `text-wrap: balance` |
| **Docs Banner H1** | `.zd-banner .zp-h1` | `Inter` (Display) | **`48px`** | `34px` | `500` | `1.05` (`50.4px`) | `-0.04em` (`-1.92px`) | `#FFFFFF` | Sits over dual-corner Rose/Mint mesh banner |
| **Editorial Pull-Quote** | `.zv-quote blockquote` | `Inter` (Display) | **`30px`** | `22px` | `500` | `1.20` (`36px`) | `-0.025em` (`-0.75px`) | `#121212` | Max-width `720px` on `#F5F5F4` inverted card |
| **Docs / Prose Section H2** | `.zp-prose h2` | `Inter` (Display) | **`26px`** | `22px` | `600` | `1.20` (`31.2px`) | `-0.025em` (`-0.65px`) | `#F5F5F4` | `margin-top: 56px`, `scroll-margin-top: 84px` |
| **Standard Card / Plan H3** | `.zpr-name h2`, `.se-howto h3` | `Inter` | **`24px`** | `24px` | `600` | `1.25` (`30px`) | `-0.025em` (`-0.60px`) | `#F5F5F4` | Used on Pricing plan headers & mobile notch menu |
| **Section / Hero Lead** | `.xg-lead`, `.sf-sub` | `Inter` | **`20px`** | `18px` | `400` | `1.55` (`31px`) | `normal` (`0`) | `#9F9F9C` (Hero) / `#DADAD7` (Sec) | Max-width `640px` (Hero) / `560px` (Section); inline `.xg-w` highlights in `#F5F5F4` weight `500` |
| **FAQ Accordion H3** | `.se-faq summary h3` | `Inter` | **`20px`** | `16px` (Pricing FAQ) / `20px` | `600` | `1.25` (`25px`) | `-0.025em` (`-0.50px`) | `#F5F5F4` | Paired with `32×32` circular plus/minus button |
| **Film Dynamic Caption** | `.lf-cap` | `Inter` | **`19px`** | `14px` | **`510`** | `26px` (`1.37`) | `-0.01em` (`-0.19px`) | `#F5F4F1` | Word-by-word karaoke opacity (`0.38` → `1.0`) |
| **Bento Card H3 + Body** | `.sf-bento .sf-copy h3, p` | `Inter` | **`16px`** | `16px` | `600` (H3) / `400` (P) | `1.50` (`24px`) | `-0.01em` (H3) / `0` (P) | `#F5F5F4` / `#DADAD7` | Same `16px` size for H3 and P — hierarchy purely via weight (`600` vs `400`) & chalk vs silver ink! |
| **Docs Long-Form Prose** | `.zd .zp-prose` | `Inter` | **`16px`** | `16px` | `400` (`600` strong) | **`1.75`** (`28px`) | `normal` | `#DADAD7` | Measure `60ch` (`max-width: 720px`) |
| **Primary Pill Button (Lg)** | `.sf-btn` | `Inter` | **`16px`** | `16px` | `500` | `1.0` (`16px`) | `normal` | `#121212` / `#F5F5F4` | Height `48px`, `padding: 0 24px`, `border-radius: 999px` |
| **Navbar, Compact CTA & UI** | `.sg-bar`, `.sf-btn.is-s`, `.zd-it` | `Inter` | **`14px`** | `14px` | `500` / **`510`** / `600` | `1.5715` (`22px`) or `1.0` | `-0.01em` (`-0.14px`) | `#F5F5F4` / `#9F9F9C` | Height `36px` pills; `tabular-nums` in navbar |
| **Meta, Pill Roll & Footer H4** | `.zs`, `.sf-new`, `.se-foot h4` | `Inter` | **`13px`** | `13px` | `500` (`400` time) | `1.385` (`18px`) | `-0.01em` (`-0.13px`) | `#9F9F9C` / `#7C7C78` | Height `32px` announcement pill, `24px` count badge |
| **Code & MCP Config Blocks** | `.zp-prose pre`, `.code`, `Geist Mono` | `Inter` (Docs `<pre>`) / `Geist Mono` (`--font-mono`) | **`14px`** (`12.5px` app drawer `.code`) | `14px` | `400` | `1.5715` (`22px`) / `1.60` | `normal` | `#F5F5F4` / `#DADAD7` | Docs `<pre>` intentionally inherits `Inter` (`font-family: inherit`) on `#111111` with `inset 0 0 0 1px rgba(255,255,255,.075)`, while `Geist Mono` is preloaded for `--font-mono` tokens! |

---

## 5. Exhaustive A-to-Z Component Anatomy & CSS Recipes

### A. Fixed Glass Pill Navbar (`.sg-bar`)
- **Geometry:** `position: fixed; inset: 0 0 auto; height: 64px (--g-bar-h); z-index: 80`. Inner container `.sg-bar-in`: `width: min(1184px, 100% - 64px)`, split left (`Agently` lockup `height: 26px` + `About`, `Guides`, `Resources ▾`) and right (`Integrations ▾`, `Pricing`, `Slack`, ` Download`) around the centered `300px` hardware notch!
- **Borderless Progressive Frosted Glass:** When scrolled (`[data-glass]`), `::before` extends `18px` below the bar (`inset: 0 0 -18px`) with `backdrop-filter: blur(14px) saturate(1.15)`, a `78% → 70% → 0%` background gradient, and `mask-image: linear-gradient(180deg, #000 calc(100% - 22px), transparent)` so content dissolves softly underneath with zero hard bottom border.
- **Nav Links (`.sg-lk`) & Download CTA (`.sg-get`):** `height: 36px`, `padding: 0 9px` (links) / `0 16px 0 14px` (CTA), `border-radius: 999px`, `14px` weight `500` (`600` on CTA). Hovering a link fills `rgba(255,255,255,0.065)` (`--h-fill`).

### B. MacBook Hardware Notch & Live Activity Drop-Pill (`.sg-nt` + `.sg-drop`)
- **The Signature Centerpiece:** Anchored at `position: fixed; top: 0; left: 50%; width: 300px (200px mobile); height: 38px; background: #000000`.
- **Continuous Squircle Ear Fillets:** Uses dual inline SVG `mask-image` curves (`viewBox="0 0 38 32"`, `M0 0C11.84 0 16 4.16 16 16C16 25.92 24.36 32 38 32V0Z`) extending `calc(38px * -20 / 32)` (`-23.75px`) left and right, plus a `::after` shifted `bottom: -1px` in `rgba(255,255,255,0.20)` (`--g-nt-edge`) to draw a razor-sharp `1px` specular outline around the entire curved silhouette!
- **Notch Contents:** Left strip (`64px`) holds either the active app logo (`16×16` Gmail/HubSpot) or Linus's blinking eyes (`.sg-nt-face`); right strip (`64px`) holds either the champagne-amber pending count badge (`.sg-count`: `color: #E8BA8A; background: rgba(232,186,138,.14); height: 20px; border-radius: 999px`) or three `5×5px` aurora dots (`#2DFFAB`, `#7EC4FF`, `#FF7AB6`).
- **Floating Notch Drop-Pill (`.sg-drop > .sg-pill`):** Hangs at `top: 46px; left: 50%; translate: -50% 0; height: 48px; border-radius: 999px; background: #202020; box-shadow: var(--f-float); padding: 0 4px 0 16px`, containing `[App Icon] Linus · Send Rosa Bell the Larkspur quote` + nested `36px` ivory `[Approve]` button!

### C. Desktop Mega-Menu Popover & Mobile Notch Drawer (`.sg-pp` & `.sgm`)
- **Desktop Popover (`.sg-pp`):** `background: #1C1C1C; border-radius: 18px; padding: 8px; box-shadow: 0 0 0 1px rgba(255,255,255,.07), 0 8px 16px -8px rgba(0,0,0,.5), 0 28px 56px -16px rgba(0,0,0,.64)`.
  - **Integrations Grid (`.is-int`):** `2 × 5` column-flow grid (`repeat(2, 308px)`), each row (`padding: 10px; border-radius: 12px`) pairing a `40×40` (`10px` radius) OKLab 4-radial squircle icon with `14px/500` title (`#F5F5F4`) + `12.5px` subtitle (`rgba(255,255,255,.56)`), plus a full-bleed bottom footer strip (`background: rgba(255,255,255,.02); box-shadow: inset 0 1px 0 var(--f-line)`).
  - **Resources Grid:** Pairs a single `308px` list column with a `232px` featured changelog card (`.sg-pp-ft`) backed by a Rose-to-Mint `.zlt` mesh gradient and uppercase `10px` (`letter-spacing: .06em`) `LATEST` pill badge.
- **Mobile Responsive Menu Modes (`.sgm` at `≤999px`):** Supports 3 choreographed modes (`data-menu="a"` full-screen `clamp(26px, 8.4vw, 44px)` display links; `data-menu="b"` morphing corner pill; `data-menu="c"` **expanding directly out of the top MacBook notch** from `300×38px` to `min(520px, 100vw - 54px)`!). Hamburger icon uses two `18×1.5px` bars morphing via `translate: 0 ±4.25px; rotate: ±45deg` over `420ms cubic-bezier(.2,.8,.2,1)`.

### D. Hero Stage, Rolling Platform Pill & Hand-Drawn Annotations (`.xg-hero`, `.zs`, `.zn`)
- **Rolling Platform Announcement Pill (`.zs`):** `height: 32px; padding: 0 16px; border-radius: 999px; background: rgba(0,0,0,.45); box-shadow: inset 0 0 0 1px rgba(255,255,255,.12); font-size: 13px`. Displays `Coming soon to [Windows] · [Linux] · [iOS] · [Android] →` and on `:hover` rolls vertically in 3D (`translate: 0 -100%` out, `.zs-cta` `Get notified →` slides up from `translate: 0 100%`!).
- **Hand-Drawn Callout Annotations (`.zn`):** Organic `1.6px`-stroke curved SVG arrows (`Not on a Mac? ↷` beside the platform pill, and `Try it ⤵` pointing onto the live macOS window) that draw themselves via `stroke-dasharray: 1; stroke-dashoffset: 1 → 0` (`700ms var(--f-ease)`).
- **Inline Glyph Badges in Hero Lead:** `.xg-lead` embeds inline crisp tokens directly inside prose: a `#2DFFAB` (`1.9px` stroke) brain icon before **company**, and a `1.5em × 0.92em` mini `#000` notch badge (`.xg-nt`) containing three `#2DFFAB` / `#F5F5F4` / `#FF7AB6` equalizer bars before **decisions**!
- **Hero CTA Cluster & Trust Micro-Bar (`.xg-act`):** `max-content` grid wrapper ensuring the 3 trust items (`GDPR`, `Encrypted`, `No AI training` at `12px/16px`, `#9F9F9C`, `13×13px` `1.4px`-stroke icons) align flush to the exact outer left and right edges of the dual `48px`-tall pill buttons (`Download for Mac` + `Talk to us`)!

### E. Button System (`.sf-btn` Marketing & `.btn` Native Desktop App)
| Variant | Selector | Height & Padding | Radius | Typography | Surface & Border Recipe | Hover / Active State |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Marketing Primary (Lg)** | `.sf-btn.is-1` | `48px`, `0 24px` | `999px` | `16px`, `500`, `lh: 1` | `bg: #F5F5F4`, `color: #121212`, `border: 0` | `bg: #FFFFFF` (`150ms ease`) |
| **Marketing Secondary (Lg)** | `.sf-btn.is-2` | `48px`, `0 24px` | `999px` | `16px`, `500`, `lh: 1` | `bg: rgba(118,118,128,.24)`, `color: #F5F5F4` | `bg: #303030` (`--f-raise3`) |
| **Marketing Compact (Sm)** | `.sf-btn.is-s` | `36px`, `0 16px` | `999px` | `14px`, `600`, `-0.01em` | Same `.is-1` or `.is-2` fills | Same + `:disabled { opacity: .6 }` |
| **Approval Tray Compact** | `.nl-row .sf-btn` | `30px`, `0 12px` | `999px` | `13px`, `600`, `-0.01em` | `.is-1` (`#F5F5F4`) on top item, `.is-2` on queued | Touch hit target expanded via `::after` to `44px` |
| **App Primary Button** | `.btn.primary` | `32px`, `0 12px` | `8px` | `13px`, **`510`** | `bg: #F5F5F4`, `color: #121212` | `88%` mix hover; `:active { scale(.98) }` |
| **App Default Button** | `.btn` | `32px`, `0 12px` | `8px` | `13px`, **`510`** | `bg: rgba(255,255,255,.065)`, `inset 0 0 0 1px rgba(255,255,255,.075)` | `bg: rgba(255,255,255,.1)`, `line2` ring |
| **App Quiet / Danger** | `.btn.quiet` / `.danger` | `32px`, `0 12px` | `8px` | `13px`, **`510`** | `transparent` (`.danger` adds `1px --line2` inset ring) | `bg: rgba(255,255,255,.065)` |

### F. Live Embedded macOS App Window (`.xg-win .sf-win` & `/app-demo/index.html`)
- **Outer Frame:** `aspect-ratio: 1440 / 900`, `border-radius: 20px`, `background: #111111`, scaled smoothly via `transform: scale(0.8222); transform-origin: 0 0` inside `1184px` container (`1440 × 0.8222 = 1184px` — pixel-exact container fit!).
- **Internal macOS Chrome:**
  - `40px` top titlebar with `12×12px` traffic lights (`#FF5F57`, `#FEBC2E`, `#28C840` / `#4A4A4F`), workspace switcher (`Brightfield`), and centered `⌘K` omnibar (`height: 28px; border-radius: 8px; background: rgba(255,255,255,.035); inset 1px rgba(255,255,255,.075)`).
  - `58px` left icon rail (`36×36px` `10px`-radius icon buttons) + recessed inner `.sheet` (`margin: 0 8px 8px 0; border-radius: 12px; background: #1A1A1A; box-shadow: inset 0 0 0 1px rgba(255,255,255,.075), inset 0 1px 0 rgba(255,255,255,.04), 0 16px 48px rgba(0,0,0,.3)`).
  - Inside `Canvas`: 12-column widget dashboard featuring `Needs you (6)`, `Working now (3)` with text shimmer & progress bars, `Handled (31)`, `Today` multi-lane horizontal Gantt schedule (`8 am – 7 pm` with agent-colored time blocks), `Stripe Revenue ($84.2k +9%)` 12-bar spark chart, `Site health (92)` SVG ring gauge, and `Brightfield's Brain (2,418 things)` SVG Sankey flow!

### G. "Needs You" Depth-of-Field Stage, Multiplayer Cursors & Frosted Approval Tray (`.nl`)
- **5-Plane Optical Blur Field (`.nl-layer`):** Simulates hundreds of background company tasks at 5 depth planes (`is-deep`: `scale(.3)`, `14px` blur, `.26` opacity; `is-far`: `scale(.414)`, `9px` blur; `is-mid`: `scale(.594)`, `3.5px` blur; `is-near`: `scale(.811)`, `1px` blur; `is-fore`: `scale(1.277)`, `22px` blur). *GPU optimization:* Instead of expensive `filter: blur()` on dozens of DOM nodes, background cards render synthesized blurred text lines via soft `radial-gradient` skeleton bars (`.nf-gh::after`) and `-webkit-text-fill-color: transparent; text-shadow: 0 0 calc(var(--b)*2) currentColor`!
- **Named Agent Multiplayer Cursors (`.xgc-cur` + `.xgc-tag`):** Custom vector pointer arrow (`width: 36px` hero / `26px` bento, white `6px` rim, dark `10px` outer shadow stroke, agent-colored fill) paired with a `28px`-tall pill badge (`border-radius: 999px; background: var(--one); color: #121212; font: 600 14px/1 Inter`) showing **`Writer`** `Drafted Thursday's post` or **`Deal desk`** `Handed to you`!
- **Frosted Approval Tray (`.nl-tray`):** `width: 440px; padding: 6px; border-radius: 22px; background: rgba(22,22,24,.6); backdrop-filter: blur(26px) saturate(1.4)` (with solid `linear-gradient(180deg, #313234, #28292B)` fallback on low-power/app-drag contexts), dual inset highlight rings (`inset 0 0 0 1px rgba(255,255,255,.09), inset 0 1px 0 rgba(255,255,255,.18)`), `38px` header (`Needs you [3] · One press each`), `60px` approval rows (`36×36` `10px`-radius app tile + title/subtitle + `30px` `Approve` pill), and `40px` tabular footer (`4 working · 188 done on their own`).

### H. 3D Company Memory Timeline Graph & Conic Active Agent Ring (`.sm` / `.mx-panel`)
- **3D Architectural Room (`.mx-view`):** `perspective: 1400px`, `transform-style: preserve-3d`, rendering a `660×3000px` 3D grid floor (`repeating-linear-gradient(90deg, transparent 0 164px, rgba(255,255,255,.05) 164px 165px)`), side wall, tick marks, and an illuminated translucent `Now` glass plane (`inset 0 0 0 1px rgba(245,244,241,.16), inset 0 1.5px 0 rgba(245,244,241,.6)`) populated with miniature `8px`-radius source documents (`.mx-doc`) and floating `24px`-tall cited fact pills (`Champion · Dana Park`, `Price · $12,800 a year`).
- **Spinning Conic Border Ring on Active Agent (`.mx-row.is-use::before`):** Uses Houdini `@property --mx-spin` (`<angle>`) + `conic-gradient(from var(--mx-spin), transparent 0deg 140deg, color-mix(in srgb, var(--use) 30%, transparent) 230deg, var(--use) 330deg, transparent 1turn)` masked to a **`1.5px` hollow border ring** via `mask-composite: exclude` (`-webkit-mask-composite: xor`), rotating smoothly every `1.6s`!

### I. "Meet Linus" 16:9 Film Stage & Karaoke Frosted Caption Pill (`.lx` / `.lf`)
- **Headline Inline Avatar:** `Meet [3D glowing blinking Linus orb 1.08em] Linus.`
- **Film Frame (`.lf`):** `width: 100%; aspect-ratio: 16 / 9; border-radius: 28px; background: #111111; box-shadow: inset 0 0 0 1px rgba(255,255,255,.075); overflow: hidden`.
- **Frosted Dynamic Caption Pill (`.lf-cap`):** Floating at `bottom: 32px; left: 50%`, `border-radius: 999px`, `padding: 11px 20px 11px 12px`, `background: rgba(18,18,21,.68)`, `backdrop-filter: blur(20px) saturate(1.4)`, `box-shadow: inset 0 0 0 0.5px rgba(255,255,255,.16), 0 10px 30px rgba(0,0,0,.3)`. Words highlight sequentially from `opacity: 0.38` to `opacity: 1.0`.

### J. 12-Column Asymmetric Bento Grid & Interactive Sub-Widgets (`.sf-grid.sf-bento`)
- **Grid Structure:** `grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 16px (--f-4)` inside `1184px` wrapper. Alternates **`7 + 5`** and **`5 + 7`** asymmetric card spans (`style="--span:7"` / `"--span:5"`), collapsing to `6 + 6` at `961px–1200px` and `12` (single column) at `≤960px`.
- **Card Recipe (`.sf-card`):** `border-radius: 28px; background: #202020; box-shadow: inset 0 0 0 1px rgba(255,255,255,.075)`. Top `.sf-copy` (`padding: 32px 32px 24px`) puts a `16px/600` `#F5F5F4` `<h3>` directly above a `16px/400` `#DADAD7` `<p>` (`margin-top: 0` — seamless editorial flow!).
- **6 Signature Bento Widgets:**
  1. **`Generative UI` (`span 7`):** Live `880×560` notch stage over warm purple macOS wallpaper showing a dot-matrix quarterly renewal visualization (`31 renewals · $1.06M a year · 31 started`) dropping directly from the MacBook notch.
  2. **`Bring your own subscription` (`span 5`):** Interactive model plan menu (`.sd-menu`: `bg: #272727; radius: 12px; padding: 4px`) where each row (`36px` tall, `8px` radius) features a **`26×26px` dual-circle SVG quota gauge** (`.sd-gauge`, `stroke-width: 2.1`, `#6FCF97` green / `#E9C46A` amber / `#F0715A` low arc wrapping the provider's logo) + tabular `88% 5h · 62% week` readout + bottom composer pill (`Ask Linus` + `[Opus 5.5 ▾]` chip + circular `32px` send arrow).
  3. **`Rooms for your people and agents` (`span 5`):** Multi-party thread combining teammates, Agently agents, external `Claude` badge (`.sd-ext`), and a nested `#272727` `20px`-radius Slack message card with `APP` badge (`10px`, `.02em` tracking) and `#5DB8E6` `@Linus` mention highlight (`rgba(29,155,209,.16)`).
  4. **`Works on your Mac` (`span 7`):** Live macOS Numbers spreadsheet (`Q3 invoices`) where Linus's independent cursor inspects cells (`rgba(92,170,255,.09)` active row tint) and generates a vector document icon with folded corner (`#ECECEA` page / `#C8C8C4` fold).
  5. **`Works in your apps` (`span 7`):** Live notch workflow cycling through 20 app icons while dropping approval cards beneath the notch.
  6. **`Routines / Schedules` (`span 5`) & Tinted `Private` Variant:** Clean schedule list with `inset 0 1px 0 rgba(255,255,255,.09)` hairlines and spinning `12×12px` progress rings; plus support for the inverted Harbor-tint security card (`[data-card="private"]`: `background: #9CC3F0; color: #0F1218; box-shadow: none`).

### K. 4-Column Editorial Changelog & Inverted Warm-Ivory Pull-Quote (`.zv`)
- **4-Column Changelog Rail (`.zv-entries`):** `display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 40px (--f-8)` (2 cols at `≤1000px`, 1 col at `≤760px`). Zero card boxes — each entry is separated solely by a crisp **`border-top: 1px solid rgba(255,255,255,.12)`** (`padding-top: 20px`), `14px/600` `#F5F5F4` title, `14px/400` `#DADAD7` summary, and `13px` `#9F9F9C` date.
- **Inverted Warm-Ivory Pull-Quote Card (`.zv-quote`):** High-impact rhythmic contrast break: `background: #F5F5F4; color: #121212; border-radius: 28px; padding: 64px 64px 40px`, housing a `30px/36px` (`-0.025em`, weight `500`) balanced `<blockquote>` and `40×40px` circular founder portrait (`Omar Ghandour · Founder, Agently`).

### L. Luminous Aurora Closing CTA (`.zl`)
- Centered `padding: 200px 0` stage (`Free on your Mac.`) illuminated from behind by three `filter: blur(44px)` radial orbs (`#FF7AB6` rose-pink left, `rgba(196,238,240,.66)` ice-cyan center, `#2DFFAB → #7EC4FF` emerald-to-sky right) vertically feathered via `mask-image: linear-gradient(180deg, transparent 0, #000 30%, #000 70%, transparent)`.

### M. Split 2-Column FAQ Accordion & "Ask AI" Squircle Launcher Bar (`.se-faq`)
- **Layout:** `grid-template-columns: minmax(0, 1fr) minmax(0, 720px); column-gap: 64px`.
- **"Ask about Agently on" Launcher:** Left column pairs the `64px` `Questions` heading with 5 `40×40px` (`border-radius: 12px; background: #202020; inset 1px rgba(255,255,255,.075)`) deep-link buttons for **ChatGPT, Claude, Perplexity, Gemini, and Grok**!
- **Accordion Mechanics (`details.se-q`):** Rows divided by `border-top: 1px solid rgba(255,255,255,.075)`, `padding: 24px 0`. Right side uses a `32×32px` circular pill button (`.se-pm`: `background: rgba(255,255,255,.065)`) whose vertical SVG stroke smoothly collapses (`scale: 1 0` over `200ms cubic-bezier(.2,.8,.2,1)`) to morph `+` into `−`! On `/pricing`, `@supports selector(::details-content)` animates `block-size: 0 → auto` natively in pure CSS.

### N. Pricing Subgrid Cards & Dual-Corner Mesh Hero (`/pricing` `.zpr`)
- **Hero Mesh Banner (`.zpr-hero` / `.zlt`):** `border-radius: 28px; background: #111111` overlaid with two 7-stop smooth `color-mix` radial gradients (`62% 220% at 0% 100%` `#FF7AB6` rose-pink + `62% 220% at 100% 0%` `#2DFFAB` emerald-mint) and a translucent bottom comparison strip (`A human chief of staff runs about $9,000 a month.`).
- **CSS `subgrid` Plan Cards (`.zpr-plans`):** `grid-template-columns: minmax(0, 1fr) minmax(0, 2fr); gap: 16px` (`Free $0` 1/3 width on `#1A1A1A` canvas with `1px` inset ring; `Pro $99` 2/3 width on `#202020` `--f-card` with internal 2-column feature matrix). Both cards use `grid-row: span 5; grid-template-rows: subgrid` so plan title, `112px` price numeral, metadata rows, CTA button, and feature lists align horizontally to the exact pixel!

### O. 3-Column Custom Documentation Shell (`/docs/welcome` `.zd`)
- **Grid:** `grid-template-columns: 272px minmax(0, 1fr) 232px; column-gap: 64px` (`≥1200px`).
- **Left Sticky Navigation (`.zd-side`):** `position: sticky; top: 80px`, `13px` `#7C7C78` section labels, `32px`-min-height `12px`-radius links (`aria-current="page"` gets `background: rgba(255,255,255,.065); color: #F5F5F4; font-weight: 500`), plus `Soon` outline pill badges.
- **Center Prose & Scroll-Timeline Masks (`.zp-prose`):** Top `.zd-banner` (`220px` min-height, `28px` radius, `48px` H1), `16px / 1.75` prose (`60ch`), `#111111` `12px`-radius code blocks, `2-col` prev/next `.zd-pager` cards, and native CSS scroll-driven horizontal fade masks (`animation-timeline: scroll(self inline)`).
- **Right Sticky TOC (`.zd-toc`):** `232px` wide `On this page` rail (`15px` links), collapsing at `≤1199px` into a floating bottom-right `52×52px` (`16px` radius, `#232323`) FAB + frosted sheet popover.

### P. Precision Newsletter Input Pill, Footer & First-Party Cookie Toast (`.se-foot`)
- **Footer Surface:** `background: #111111 (--f-frame); box-shadow: inset 0 1px 0 rgba(255,255,255,.075); padding: 40px 0 24px`.
- **Top Newsletter Bar (`The Brief` `.se-brief`):** Horizontal flex split with a `400px` pill form (`.se-field`: `height: 44px; padding: 0 4px 0 16px; border-radius: 999px; background: rgba(255,255,255,.035); box-shadow: inset 0 0 0 1px rgba(255,255,255,.12)`) nesting a transparent `14px` `<input>` and a `36px` `#F5F5F4` `Subscribe` pill button (`44 - 36 = 8px` → `4px` uniform concentric inset!).
- **4-Column Sitemap & Legal Strip:** `minmax(0, 2fr) repeat(3, minmax(0, 1fr))` (`Agently` wordmark + tagline + `32×32px` `10px`-radius social icon tiles on left; `Product`, `Resources`, `Company` columns with `13px` `#7C7C78` headings and `14px` `#DADAD7` links on right), plus bottom legal bar (`13px` `#9F9F9C`).
- **Native Desktop App Controls (also documented from `/app-demo/index.html`):** Custom `36×20px` pill switches (`.sw` with elastic `20×16px → 24×16px` active press knob), `10px`-radius segmented tabs (`.segs`), `53-week × 7-day` OKLCH token-activity heatmap (`.act-grid`), `440px` floating right drawers (`border-radius: 16px`), bottom-center `40px` undo toasts, and the bottom-left GDPR Cookie consent card (`Essential only` / `Accept all` dual pill buttons).

---

## 6. High-Resolution Reference Screenshot Archive

All 8 Retina reference boards in [`./inspiration/`](./inspiration/) were captured live via headless Chromium (`1440×900 @ 2x` = `2880×1800` desktop; `390×844 @ 3x` = `1170×2532` mobile) after `document.fonts.ready`, stage boot completion, cookie banner dismissal, and visual verification:

1. [`./inspiration/01-hero-and-navigation.png`](./inspiration/01-hero-and-navigation.png) — Fixed pill navbar, MacBook hardware notch + overhead stage lamp, rolling platform pill, hand-drawn SVG annotations, `89.28px` Display H1, dual pill CTAs, and live embedded macOS `Brightfield` Canvas window.
2. [`./inspiration/02-mega-menu-and-app-workspace.png`](./inspiration/02-mega-menu-and-app-workspace.png) — Open 2-column `Integrations` Mega-Menu popover showcasing `#1C1C1C` surface, `18px` radius, and OKLab 4-radial glossy app squircles.
3. [`./inspiration/03-needs-you-focus-stage.png`](./inspiration/03-needs-you-focus-stage.png) — Section 2 ("You only see what needs a person.") 5-layer optical blur field, 4 named agent multiplayer cursors (`Prospector`, `Writer`, `Deal desk`, `Ledger`), and frosted `Needs you` approval tray.
4. [`./inspiration/04-company-memory-3d-graph.png`](./inspiration/04-company-memory-3d-graph.png) — Section 3 ("One memory of your whole company.") 3D perspective timeline room, sources rail, agents + MCP outside agents (`Claude` conic ring & cursor), and cited fact chips.
5. [`./inspiration/05-bento-capabilities-grid.png`](./inspiration/05-bento-capabilities-grid.png) — Section 5 ("What Agently does") 12-column asymmetric Bento grid (`Generative UI` dot-matrix renewal chart, `Bring your own subscription` SVG circular quota gauges & `Opus 5.5` composer, `Rooms`, `Works on your Mac`).
6. [`./inspiration/06-changelog-and-inverted-quote.png`](./inspiration/06-changelog-and-inverted-quote.png) — 4-column top-hairline `Changelog` rail and `#F5F5F4` inverted warm-ivory founder Pull-Quote card (`Omar Ghandour · Founder, Agently`).
7. [`./inspiration/07-aurora-cta-and-faq-accordion.png`](./inspiration/07-aurora-cta-and-faq-accordion.png) — Rose-Cyan-Mint Aurora `Free on your Mac` closing CTA and split 2-column `Questions` FAQ accordion with open disclosure & 5 AI launcher squircles.
8. [`./inspiration/08-mobile-responsive-hero.png`](./inspiration/08-mobile-responsive-hero.png) — `390×844 @ 3x` mobile viewport showcasing compact `200×38px` hardware notch (Linus eyes + 3 aurora dots), 2-bar menu trigger, `51.9px` balanced H1, and scaled app preview.

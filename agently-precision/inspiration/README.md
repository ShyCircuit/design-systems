# Agently ("Hardware-Notch Obsidian & Theatrical Optical Precision") — Forensic Reference Captures

> **Part of [`ShyCircuit/design-systems`](../../README.md) → [`agently-precision`](../README.md)**  
> Browse these 8 Retina reference captures interactively with filter pills, click-to-copy tokens, and a native `<dialog>` lightbox via [`../inspiration-gallery.html`](../inspiration-gallery.html), or inspect the complete DOM/CSS/bundle teardown in [`../FORENSIC_ANALYSIS.md`](../FORENSIC_ANALYSIS.md) and [`../DESIGN.md`](../DESIGN.md).

This directory archives **8 live Retina reference screenshots** captured directly from [`https://agently.dev`](https://agently.dev) via headless Chromium (`1440 × 900 @ 2x` = **`2880 × 1800`** desktop; `390 × 844 @ 3x` = **`1170 × 2532`** mobile) after `document.fonts.ready`, stage animation readiness, and cookie banner dismissal.

---

## Quick Index

| # | Reference File | Retina Resolution | Primary Forensic Focus | Implemented Showcase Surface |
| :- | :--- | :--- | :--- | :--- |
| **01** | [`01-hero-and-navigation.png`](./01-hero-and-navigation.png) | `2880 × 1800` (`@2x`) | `#000000` MacBook hardware notch, overhead conic stage lamp, two-tone `89.28px` H1 & specular-rim macOS window | [`inspiration-landing.html`](../inspiration-landing.html) · [`inspiration-dashboard.html`](../inspiration-dashboard.html) |
| **02** | [`02-mega-menu-and-app-workspace.png`](./02-mega-menu-and-app-workspace.png) | `2880 × 1800` (`@2x`) | `#1C1C1C` `18px`-radius `Integrations` Mega-Menu popover & OKLab 4-radial `40×40` app squircles | [`index.html`](../index.html) · [`inspiration-landing.html`](../inspiration-landing.html) |
| **03** | [`03-needs-you-focus-stage.png`](./03-needs-you-focus-stage.png) | `2880 × 1800` (`@2x`) | 5-plane optical blur work-field, multiplayer agent cursors & `blur(26px)` frosted `Needs you` approval tray | [`inspiration-landing.html`](../inspiration-landing.html) · [`index.html`](../index.html) |
| **04** | [`04-company-memory-3d-graph.png`](./04-company-memory-3d-graph.png) | `2880 × 1800` (`@2x`) | `perspective: 1400px` 3D memory timeline room, voice notch pill, cited facts & spinning conic MCP ring | [`inspiration-landing.html`](../inspiration-landing.html) · [`inspiration-dashboard.html`](../inspiration-dashboard.html) |
| **05** | [`05-bento-capabilities-grid.png`](./05-bento-capabilities-grid.png) | `2880 × 1800` (`@2x`) | 12-col (`7+5` / `5+7`) `#202020` Bento cards, `#111111` recessed wells, `$1.06M` dot-matrix & BYOK SVG quota arcs | [`index.html`](../index.html) · [`inspiration-landing.html`](../inspiration-landing.html) |
| **06** | [`06-changelog-and-inverted-quote.png`](./06-changelog-and-inverted-quote.png) | `2880 × 1800` (`@2x`) | 4-column top-hairline `Changelog` rail & inverted `#F5F5F4` (`#121212` ink) founder Pull-Quote card | [`inspiration-landing.html`](../inspiration-landing.html) |
| **07** | [`07-aurora-cta-and-faq-accordion.png`](./07-aurora-cta-and-faq-accordion.png) | `2880 × 1800` (`@2x`) | `blur(44px)` Rose-Cyan-Mint closing Aurora stage (`Free on your Mac.`) & split native `<details>` FAQ | [`inspiration-landing.html`](../inspiration-landing.html) · [`index.html`](../index.html) |
| **08** | [`08-mobile-responsive-hero.png`](./08-mobile-responsive-hero.png) | `1170 × 2532` (`@3x`) | `390×844` mobile adaptation: `200×38px` notch (orb + 3 aurora dots), 2-bar menu trigger & `51.9px` H1 | [`index.html`](../index.html) · [`inspiration-landing.html`](../inspiration-landing.html) |

---

## Annotated Retina Reference Archive & Forensic Extraction Notes

### 01 · Hardware-Notch Overhead Lamp, Two-Tone Hero & Specular-Rim macOS Canvas

![01 — Agently Hero, MacBook Hardware Notch, Overhead Conic Lamp, and Embedded Brightfield macOS Window](./01-hero-and-navigation.png)

**Provenance:** `https://agently.dev/` · Viewport `1440 × 900 @ 2x` (`2880 × 1800`)  
**Extracted Optical Physics & Tokens:**
- **Physical Hardware Notch (`--g-notch: #000000`)**: Centered `300px × 38px` bezel flanked by continuous SVG squircle ear fillets and a `1px` `rgba(255, 255, 255, 0.20)` (`--g-nt-edge`) bottom rim, displaying the Gmail connector left, champagne-amber `1` badge right (`--f-ask: #E8BA8A` on `rgba(232, 186, 138, 0.14)`), and the suspended `48px`-tall `#202020` drop-pill (`Linus · Send Rosa Bell the Larkspur quote [Approve]`).
- **Overhead Conic Stage Lamp & Anti-Banding Grain**: Warm tungsten cone (`--gradient-tungsten-cone`) radiating downward onto the stage, dithered with a `0.055` opacity `feTurbulence` SVG grain overlay.
- **Two-Tone Display H1 (`--f-t-h1`)**: Variable `Inter` at `89.28px`, weight `500`, `-0.045em` tracking, `1.05` line-height—Line 1 (`"Agents scale."`) in warm chalk `#F5F5F4` (`15.1:1` AAA) and Line 2 (`"Now you do too."`) in `60%` chalk fade (`--f-tx-dim-hero`).
- **Inline Lead Glyphs & Monochrome CTAs**: `20px` `#9F9F9C` lead copy with inline `#2DFFAB` brain glyph and mini `#000` aurora-equalizer notch badge, paired with `48px` `#F5F5F4` (`#121212` ink) primary pill + `rgba(118, 118, 128, 0.24)` (`--f-sys`) secondary pill and edge-aligned `GDPR · Encrypted · No AI training` micro-trust row.
- **Top-Specular macOS Window (`#111111` → `#1A1A1A`)**: `20px`-radius bezel catching the overhead lamp along a `1px` `--gradient-specular-rim` highlight, framing the `58px` icon rail, `Search or ask Linus ⌘K` omnibar, and 3-column `Brightfield` triage workspace (`Needs you 6` / `Working now 3` / `Handled 31`).

---

### 02 · `#1C1C1C` Integrations Mega-Menu & OKLab 4-Radial App Squircles

![02 — Open 2-Column Integrations Mega-Menu Popover with OKLab 4-Radial Glossy App Squircles](./02-mega-menu-and-app-workspace.png)

**Provenance:** `https://agently.dev/` (`Integrations ▾` active state) · Viewport `1440 × 900 @ 2x` (`2880 × 1800`)  
**Extracted Optical Physics & Tokens:**
- **Concentric Popover Geometry**: Outer `--sgm-surface` (`#1C1C1C`) container uses `18px` radius (`--sgm-panel-r`) with `8px` padding and `0 0 0 1px rgba(255,255,255,0.07), 0 28px 56px -16px rgba(0,0,0,0.64)` elevation, framing a `2 × 5` grid of `12px`-radius rows (`Gmail`, `Outlook`, `Google Calendar`, `Slack`, `Notion`, `Google Drive`, `HubSpot`, `Salesforce`, `GitHub`, `Shopify`).
- **OKLab 4-Radial App Squircles (`40×40px`, `10px` radius)**: Each app icon tile layers 3 corner `radial-gradient` blooms over a `155deg` base gradient interpolated in `oklab` color space (`t-ember`, `t-sky`, `t-pink`, `t-slate`, `t-mint`) sealed inside `inset 0 0 0 1px rgba(255, 255, 255, 0.16)`.
- **Full-Bleed Footer Bar**: `background: rgba(255, 255, 255, 0.02)` with `box-shadow: inset 0 1px 0 var(--f-line)` linking `All integrations →`.

---

### 03 · "You Only See What Needs a Person" Blur Field, Multiplayer Cursors & Frosted Tray

![03 — Section 2 Optical Depth-of-Field Work-Stream, Named Agent Cursors, and Frosted Needs-You Tray](./03-needs-you-focus-stage.png)

**Provenance:** `https://agently.dev/#needs-you` · Viewport `1440 × 900 @ 2x` (`2880 × 1800`)  
**Extracted Optical Physics & Tokens:**
- **5-Plane Optical Depth-of-Field**: Recessed `#19191B` (`--nf-card`) background cards represent dozens of autonomous tasks handled silently across `Sheets`, `Gmail`, `HubSpot`, `Calendar`, and `Notion`, optically blurred so human attention locks effortlessly onto the sharp foreground tray.
- **Named Agent Multiplayer Cursors**: Vector pointer arrows with white rims and `28px`-tall persona pills (`Prospector` `#3E90E0` *"Checking Harbour Physio"*, `Deal desk` `#3E90E0` *"Copperleaf needs you"*, `Writer` `#EA7FB4` *"Handed to you"*, `Ledger` `#0EC6E1` *"Matching payouts"*).
- **Concentric Frosted `Needs You` Tray (`22px → 14px`)**: `width: 440px`, `padding: 6px`, `border-radius: 22px`, `background: rgba(22, 22, 24, 0.60)`, `backdrop-filter: blur(26px) saturate(1.4)`, dual inset specular rings (`inset 0 0 0 1px rgba(255,255,255,0.09), inset 0 1px 0 rgba(255,255,255,0.18)`), amber-lit top decision card (`• Needs you` in `#E8BA8A`), and `30px`-tall `Approve` capsules.

---

### 04 · 3D Company Memory Timeline Room & Houdini Conic Active MCP Ring

![04 — Section 3 3D Perspective Company Memory Timeline Graph, Cited Facts, and Claude MCP Conic Ring](./04-company-memory-3d-graph.png)

**Provenance:** `https://agently.dev/#memory` · Viewport `1440 × 900 @ 2x` (`2880 × 1800`)  
**Extracted Optical Physics & Tokens:**
- **Live Voice Notch State**: Hardware notch transitions to microphone glyph + `0:01` `tabular-nums` timer, suspending a frosted `0.5px`-ring voice query capsule (`"What does Acme pay us? [■ End]"`).
- **CSS 3D Perspective Room (`perspective: 1400px`)**: `transform-style: preserve-3d` architectural timeline grid connecting left **Sources** (`Gmail`, `Slack`, `Notion`, `Google Drive`, `Calendar`, `HubSpot`, active `Stripe` pill) through floating cited fact chips (`• Price $12,800 a year`, `• Champion Dana Park`, `Stripe · Subscription updated`) to right **Agents** (`Deal desk`, `Ledger`) and **Outside agents** (`Claude`, `ChatGPT`, `Cursor` via MCP).
- **Spinning Hollow Conic Ring**: Active `Claude` (`#D97757`) row animates a `1.5px` hollow conic border ring using Houdini `@property --mx-spin` (`<angle>`) and `mask-composite: exclude`.

---

### 05 · 12-Column (`7+5` / `5+7`) Recessed-Well Bento Grid, Dot-Matrix & BYOK Quota Arcs

![05 — Asymmetric 12-Column Bento Capabilities Grid with Generative UI Dot-Matrix and BYOK Quota Gauges](./05-bento-capabilities-grid.png)

**Provenance:** `https://agently.dev/#capabilities` · Viewport `1440 × 900 @ 2x` (`2880 × 1800`)  
**Extracted Optical Physics & Tokens:**
- **Recessed Darkroom Well Architecture**: Outer `#202020` (`--f-card`) `28px`-radius cards (`box-shadow: inset 0 0 0 1px rgba(255,255,255,0.075)`) frame `#111111` (`--f-frame`) inner visual wells (`margin: 0 32px; border-radius: 20px 20px 0 0`) that dissolve smoothly into the card base via `mask-image: linear-gradient(180deg, #000 calc(100% - 110px), transparent)`.
- **Same-Size `16px` Editorial Copy**: Card `<h3>` (`16px`, weight `600`, `-0.01em`, `#F5F5F4`) sits directly above `<p>` (`16px`, weight `400`, `#DADAD7`) with zero extra size jump—hierarchy achieved purely through weight and chalk-vs-silver luminance.
- **Generative UI (`span 7`) & BYOK Subscription Gauges (`span 5`)**: Left stage displays an embedded macOS notch viewport rendering a dot-matrix renewal chart (`31 renewals · $1.06M a year · 31 started`); right stage houses a `#272727` (`--f-raise`) `12px`-radius menu (`4px` padding → `8px` options) with `26×26px` dual-circle SVG quota gauges (`Claude Max 88%`, `ChatGPT Pro 96%`, `Google AI Ultra 100%`, `SuperGrok 54%`, `Cursor Pro 12%` `#F0715A`/`#E8BA8A` warning) and an `Ask Linus · [Opus 5.5 ▾]` pill composer.

---

### 06 · 4-Column Top-Hairline Changelog & Inverted `#F5F5F4` Founder Pull-Quote

![06 — 4-Column Top-Hairline Changelog Rail and Inverted Warm-Ivory Founder Pull-Quote Card](./06-changelog-and-inverted-quote.png)

**Provenance:** `https://agently.dev/#changelog` · Viewport `1440 × 900 @ 2x` (`2880 × 1800`)  
**Extracted Optical Physics & Tokens:**
- **Zero-Box Editorial Changelog**: 4 equal columns (`gap: 40px`) defined solely by a razor-crisp `border-top: 1px solid rgba(255, 255, 255, 0.12)` (`--f-line2`), `14px/600` `#F5F5F4` titles, `14px/400` `#DADAD7` summaries, and `13px` `#9F9F9C` dates.
- **Full-Width Luminance Inversion (`--f-inv: #F5F5F4`)**: `28px`-radius warm-ivory Pull-Quote card (`padding: 64px 64px 40px`) setting a balanced `30px / 36px` (`-0.025em`, weight `500`) quote in `#121212` (`--f-on-inv`, `16.5:1` AAA contrast) with `40×40px` avatar attribution (`Omar Ghandour · Founder, Agently` in `#6B6A66`).

---

### 07 · Rose-Cyan-Mint Aurora Closing CTA & Split Native `<details>` FAQ

![07 — Luminous Rose-Cyan-Mint Aurora Closing Stage and Split 2-Column Native Details FAQ](./07-aurora-cta-and-faq-accordion.png)

**Provenance:** `https://agently.dev/#questions` · Viewport `1440 × 900 @ 2x` (`2880 × 1800`)  
**Extracted Optical Physics & Tokens:**
- **Iridescent Voice Notch & Closing Aurora (`blur(44px)`)**: Notch displays an active voice waveform spectrum while three `filter: blur(44px)` radial orbs (`#FF7AB6` rose left, `rgba(196,238,240,0.66)` cyan center, `#2DFFAB → #7EC4FF` emerald-sky right, vertically feathered via `mask-image`) illuminate `Free on your Mac.` (`64px`, `-0.04em`, `#FFFFFF`) and dual `48px` pill CTAs.
- **Native `<details>` FAQ Split**: `grid-template-columns: minmax(0, 1fr) minmax(0, 720px); column-gap: 64px`—left `64px` `Questions` H2; right native `<details>` disclosures divided by `1px` `rgba(255,255,255,0.075)` rules with `32×32px` `rgba(255,255,255,0.065)` circular `+`→`−` indicators.

---

### 08 · Mobile (`390 × 844 @ 3x`) Compact Hardware-Notch & Responsive Reflow

![08 — 390x844 @3x Mobile Responsive Hero with Compact 200x38px Notch and Scaled macOS Preview](./08-mobile-responsive-hero.png)

**Provenance:** `https://agently.dev/` · Mobile Viewport `390 × 844 @ 3x` (`1170 × 2532`)  
**Extracted Optical Physics & Tokens:**
- **Mobile Notch Triad (`≤760px`)**: Hardware notch narrows cleanly to `200px × 38px` (housing Linus's blinking orb left + `#2DFFAB` / `#7EC4FF` / `#FF7AB6` aurora dots right), flanked by the `Agently` glyph mark top-left and a `2`-bar (`18 × 1.5px`) morphing drawer trigger top-right.
- **Viewport-Calibrated Mobile Display H1**: Scales smoothly via `min(52px, calc((100vw - 32px) * 0.145))` (`~51.9px` at `390px`) with `-0.045em` tracking so both lines (`"Agents scale."` / `"Now you do too."`) never wrap awkwardly or overflow horizontally (`scrollWidth === innerWidth`).
- **Side-by-Side Pill CTAs & Recessed App Sheet**: Keeps `Download for Mac` (`#F5F5F4`) and `Talk to us` (`--f-sys`) side-by-side above the 3-column micro-trust strip and fluidly cropped `Brightfield` macOS Canvas preview.

# Agently Design System — "Hardware-Notch Obsidian & Brightfield Agentic CRM"

> **System `02` in [`ShyCircuit/design-systems`](../README.md)** · Forensic-extracted darkroom & multi-Look design system, **Brightfield Agentic CRM & 6-Lane Gantt architecture**, 7-pillar Retina crispness specification, W3C + Tailwind v3/v4 + `shadcn/ui` bridge token suite, 8-template AI coding-agent prompt kit, 4-page interactive HTML showcase, and **17** ground-truth Retina reference captures from [`agently.dev`](https://agently.dev) and `/app-demo/index.html`.

| Hardware-Notch Overhead Lamp & Specular Stage | Brightfield Executive CRM Canvas & `Today` Gantt |
| :---: | :---: |
| [![Agently Hero, Hardware Notch, and Brightfield macOS Canvas](./inspiration/01-hero-and-navigation.png)](./inspiration/README.md#01--hardware-notch-overhead-lamp-two-tone-hero--specular-rim-macos-canvas) | [![Brightfield Executive CRM Canvas, Single-Box Amber Triage, and 6-Lane Gantt](./inspiration/09-brightfield-crm-canvas-user-focus.jpg)](./inspiration/README.md#09--user-focus-board--brightfield-executive-crm-canvas--today-gantt-preview) |
| **CRM Knowledge Graph (`Brightfield's Brain` Sankey)** | **12-Col Recessed-Well Bento & BYOK Quota Arcs** |
| [![Brightfield's Brain CRM Entities and 3-Column SVG Knowledge Sankey](./inspiration/11-crm-brain-entities-view.png)](./inspiration/README.md#11--brightfields-brain--crm-entity-directory--3-column-animated-svg-sankey-flow) | [![Agently 12-Column Bento Grid and BYOK SVG Quota Gauges](./inspiration/05-bento-capabilities-grid.png)](./inspiration/README.md#05--12-column-75--57-recessed-well-bento-grid-dot-matrix--byok-quota-arcs) |

**[Stage & Stack Forensics (`./FORENSIC_ANALYSIS.md`) →](./FORENSIC_ANALYSIS.md)** · **[Brightfield CRM & Gantt Forensics (`./CRM_CANVAS_FORENSICS.md`) →](./CRM_CANVAS_FORENSICS.md)** · **[All 17 Reference Boards (`./inspiration/README.md`) →](./inspiration/README.md)** · **[Open Interactive Lab (`./index.html`) →](./index.html)**

---

## Stack Verdict, CRM Cleanliness Formula & Core Tokens

> **Why `agently.dev` & `Brightfield` CRM Look So Crisp (`0%` Third-Party UI Libraries):** Live DOM, Shadow-DOM, and bundle forensics across 7,793 lines of app source confirm **`0%` `shadcn/ui`, `0%` Radix UI, `0%` Framer Motion, and `0%` Nextra/Mintlify**. Optical sharpness comes from:
> 1. **Almost-Flush Micro-Stepped Charcoal (`#111111 → #1A1A1A → #202020`)** with **zero card drop-shadows** and `inset 0 0 0 1px rgba(255,255,255,0.075)` / `0.5px` Retina subpixel hairline rings.
> 2. **Single-Box Amber CRM Triage (`--crm-lead-ring`)**: Boxing *only* the #1 human-blocking decision (`rgba(232,186,138,0.34)`) while keeping queued rows completely flat, unboxed, and divider-free, and muting completed checkmarks to `#9F9F9C` so `#E8BA8A` amber alerts and `#8FBF9F` `+9%` deltas stand out effortlessly.
> 3. **Fractional Variable `Inter` Weights (`510` / `590` / `500` @ `-0.045em`) + `tabular-nums`** on anti-halation warm stone-chalk `#F5F5F4` (`15.1:1` AAA).
> 4. **Architectural `Today` 6-Lane Gantt Physics**: `2:14 pm` cutout-halo playhead, `135°` diagonal hatched future zone (`--gantt-future-hatch`), outside `.tm-beside` labels, and concentric nested radii (`R_inner = R_outer - P`).

| Swatch | Core Token | Value | Architectural Role |
| :---: | :--- | :--- | :--- |
| ![#1A1A1A](./assets/swatches/1a1a1a.svg) | `--f-ground` / `--crm-sheet` *(+ `#111111` `--f-frame`, `#202020` `--crm-panel`)* | `#1A1A1A` | Neutral charcoal ground & recessed CRM `.sheet` (`#000000` reserved strictly for `--g-notch`) |
| ![#F5F5F4](./assets/swatches/f5f5f4.svg) | `--f-tx` / `--f-inv` / `--crm-bar-peak` | `#F5F5F4` | Anti-halation warm chalk ink (`15.1:1` AAA), monochrome primary CTAs & peak revenue bar |
| ![#E8BA8A](./assets/swatches/e8ba8a.svg) | `--f-ask` *(+ `--crm-lead-ring` `rgba(232,186,138,0.34)`)* | `#E8BA8A` | **"Needs You"** champagne-amber human-approval signal, `.lead` CRM focus box & Gantt `.wait` |
| ![#2DFFAB](./assets/swatches/2dffab.svg) | `--sgm-mint` *(+ `#8FBF9F` `--ok`, `#7EC4FF` `--sgm-sky`)* | `#2DFFAB` | Luminous aurora mint (stage/banners) paired with calm sage `#8FBF9F` (`+9%` CRM delta) |
| ![#FF7AB6](./assets/swatches/ff7ab6.svg) | `--sgm-pink` *(+ `#EA7FB4` `--agent-writer`, `#3E90E0` `--agent-prospector`)* | `#FF7AB6` | Luminous aurora rose (banners/closing stage) & distinct geometric CRM agent persona hues |

---

## Folder Structure Inside `design-systems`

```text
design-systems/
└── agently-precision/
    ├── DESIGN.md                       # Authoritative 7-Pillar Crispness + Brightfield CRM & Gantt Specification
    ├── FORENSIC_ANALYSIS.md            # Live DOM, CSS bundle & computed-style teardown of agently.dev marketing/docs
    ├── CRM_CANVAS_FORENSICS.md         # 1:1 forensic blueprint of Brightfield CRM Canvas, 6-lane Gantt, Brain & Artifacts
    ├── AI_PROMPT_KIT.md                # 8 copy-paste prompts (Master, Landing, 4-Look App, Docs, Pricing, shadcn, CRM & Brain)
    ├── README.md                       # System overview, swatch reference & framework integration guide
    ├── tokens/
    │   ├── tokens.css                  # Canonical :root + [data-look] + --crm-* / --gantt-* CSS Custom Properties
    │   ├── design-tokens.json          # W3C DTCG JSON export ($value, $type, $description)
    │   ├── tailwind.config.js          # Drop-in Tailwind CSS v3 theme preset / config
    │   ├── tailwind-v4-theme.css       # Drop-in Tailwind CSS v4 @theme block & utilities
    │   ├── shadcn-bridge.css           # Drop-in bridge remapping shadcn/ui variables onto Agently & CRM tokens
    │   ├── raw-extracted-tokens.json   # Ground-truth live computed styles extracted from agently.dev
    │   └── crm-extracted-tokens.json   # Ground-truth computed boxes, grid spans & Gantt tokens from /app-demo
    ├── inspiration/
    │   ├── README.md                   # Annotated forensic gallery of all 17 Retina & CRM reference boards
    │   ├── 01-hero-and-navigation.png .. 08-mobile-responsive-hero.png
    │   ├── 09-brightfield-crm-canvas-user-focus.jpg
    │   └── 10-crm-canvas-gantt-full.png .. 17-crm-marketplace-sales-team-builder.png
    ├── index.html                      # 01 · Interactive 7-Pillar Crispness Lab + Section 07 Brightfield CRM Primitives
    ├── inspiration-landing.html        # 02 · Hardware-Notch Theatrical Stage & Live Hero Brightfield CRM Window
    ├── inspiration-dashboard.html      # 03 · 1:1 Brightfield CRM Canvas, 6-Lane Gantt, Brain Sankey, Browser & 4 Looks
    ├── inspiration-gallery.html        # 04 · Interactive Forensic & Reference Boards Lightbox Gallery (All 17 Captures)
    └── assets/
        ├── swatches/                   # 14x14 GitHub-compatible SVG color chips (1a1a1a, f5f5f4, e8ba8a, 2dffab, ff7ab6)
        ├── kit.css / kit.js            # Styles & live A/B crispness toggles + copyable CRM drawers for index.html
        ├── landing.css / landing.js    # Styles & notch approval queue / lamp mode / hero CRM window for inspiration-landing.html
        ├── dashboard.css / dashboard.js# Styles & 1:1 Brightfield CRM views / Gantt / 4-Look engine for inspiration-dashboard.html
        └── gallery.css / gallery.js    # Styles & CRM filter pills / <dialog> inspector for inspiration-gallery.html
```

---

## Quick Local Preview

Zero build step or external network dependencies required—all four interactive HTML surfaces render 100% offline with self-contained CSS tokens, raw inline SVGs, and all 17 local reference captures.

Run from the **`design-systems` monorepo root**:

```bash
# From /Users/syed/.gemini/antigravity/scratch/design-systems (or your cloned repo root):
python3 -m http.server 8080
```

Then open in your browser:
- **Monorepo Design Systems Registry**: `http://localhost:8080/index.html`
- **01 · Crispness & CRM Primitives Lab**: `http://localhost:8080/agently-precision/index.html`
- **02 · Hardware-Notch Theatrical Stage & Landing**: `http://localhost:8080/agently-precision/inspiration-landing.html`
- **03 · Brightfield CRM, 6-Lane Gantt & 4 Looks**: `http://localhost:8080/agently-precision/inspiration-dashboard.html`
- **04 · Forensic & Reference Boards (`17 Captures`)**: `http://localhost:8080/agently-precision/inspiration-gallery.html`

> Use the sticky top `.suite-switcher` bar on any page to jump across all four Agently surfaces, toggle live **Looks** (`Graphite` / `Harbor` / `Umber` / `Light`), or return to `← All Systems` (`../index.html`).

---

## Integrating Into Your Project

### Option 1: Vanilla HTML / Bespoke CSS Modules (Agently & Brightfield CRM Pattern)

Link `tokens/tokens.css` before your application stylesheet to inherit `:root` Graphite variables, `[data-look]` themes, `--crm-*` / `--gantt-*` tokens, and anti-halation defaults:

```html
<link rel="stylesheet" href="./tokens/tokens.css">
<link rel="stylesheet" href="./styles/app.css">
```

```css
/* 1. Flush #202020 Brightfield CRM Widget Panel (zero drop-shadow, 1px inset hairline) */
.crm-widget {
  background: var(--crm-panel);       /* #202020 on #1A1A1A --crm-sheet */
  border-radius: 16px;
  box-shadow: var(--crm-panel-ring);  /* inset 0 0 0 1px rgba(255,255,255,0.075), inset 0 1px 0 rgba(255,255,255,0.04) */
}

/* 2. Single-Box Amber Triage Row (.lead) vs Flat Unboxed Sibling Rows */
.crm-row {
  padding: 8px;
  border-radius: 10px;
  background: transparent;
}
.crm-row:hover {
  background: var(--crm-row-hover);   /* rgba(255, 255, 255, 0.035) */
}
.crm-row--lead {
  padding: 12px 8px;
  background: var(--crm-lead-bg);     /* rgba(255, 255, 255, 0.015) */
  box-shadow: var(--crm-lead-ring);   /* inset 0 0 0 1px rgba(232, 186, 138, 0.34) */
}

/* 3. Gantt 135-deg Diagonal Future Hatch & Cutout-Halo Playhead */
.gantt-future {
  background: var(--gantt-future-hatch);
}
.gantt-now-line {
  width: 2px;
  background: var(--f-tx);            /* #F5F5F4 */
  box-shadow: var(--gantt-now-halo);  /* 0 0 0 1px var(--f-card) */
}
```

### Option 2: Next.js + Tailwind CSS (v4 or v3)

1. Self-host Variable `Inter` and `Geist Mono` via `next/font/google` in `app/layout.tsx` so fractional weights (`510`, `590`) and `font-optical-sizing: auto` are active.
2. **Tailwind CSS v4**: Import `tokens.css` and `tailwind-v4-theme.css` inside `src/app/globals.css`:

```css
@import "tailwindcss";
@import "../styles/tokens/tokens.css";
@import "../styles/tokens/tailwind-v4-theme.css";
```

3. **Tailwind CSS v3**: Import `tokens.css` in `globals.css` and add `tokens/tailwind.config.js` to `presets` in your root `tailwind.config.js`:

```js
const agentlyTheme = require('./src/styles/tokens/tailwind.config.js');

/** @type {import('tailwindcss').Config} */
module.exports = {
  presets: [agentlyTheme],
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
};
```

### Option 3: Upgrading an Existing `shadcn/ui` Project (`shadcn-bridge.css`)

Import `tokens/tokens.css` + `tokens/shadcn-bridge.css` in `globals.css` and run **Prompt 6** (or **Prompt 7** for CRM dashboards) from [`AI_PROMPT_KIT.md`](./AI_PROMPT_KIT.md):

```css
@import "../styles/tokens/tokens.css";
@import "../styles/tokens/shadcn-bridge.css";
```

### Option 4: Multi-Look Theme Switching (`Graphite` / `Harbor` / `Umber` / `Light`)

```ts
export type AgentlyLook = 'graphite' | 'harbor' | 'umber' | 'light';

export function setAgentlyLook(look: AgentlyLook) {
  document.documentElement.dataset.look = look;
}
```

---

## Using With AI Coding Agents

1. Drop [`DESIGN.md`](./DESIGN.md) and [`tokens/tokens.css`](./tokens/tokens.css) into your project root.
2. Paste **Prompt 1 (Master Agently Crispness System Prompt)** from [`AI_PROMPT_KIT.md`](./AI_PROMPT_KIT.md) into `.cursorrules`, `CLAUDE.md`, or `AGENTS.md`.
3. Use **Prompts 2–8** (*Hardware-Notch Landing Page*, *4-Look Agent Workspace*, *3-Column Custom Docs*, *Subgrid Giant-Numeral Pricing*, *`shadcn/ui` Upgrade*, ***Brightfield Agentic CRM & 6-Lane Gantt***, or ***CRM Knowledge Sankey, Live Lead Browser & Scaled Quote Artifacts***) to generate pixel-faithful surfaces on the first pass.

# Agently Design System — "Hardware-Notch Obsidian & Theatrical Optical Precision"

> **System `02` in [`ShyCircuit/design-systems`](../README.md)** · Forensic-extracted darkroom & multi-Look design system, 7-pillar Retina crispness specification, W3C + Tailwind v3/v4 + `shadcn/ui` bridge token suite, 6-template AI coding-agent prompt kit, 4-page interactive HTML showcase, and 8 `@2x`/`@3x` Retina reference captures from [`agently.dev`](https://agently.dev).

| Hardware-Notch Overhead Lamp & Specular macOS Stage | 12-Col Recessed-Well Bento, Dot-Matrix & BYOK Quota Arcs |
| :---: | :---: |
| [![Agently Hero, Hardware Notch, and Brightfield macOS Canvas](./inspiration/01-hero-and-navigation.png)](./inspiration/README.md#01--hardware-notch-overhead-lamp-two-tone-hero--specular-rim-macos-canvas) | [![Agently 12-Column Bento Grid and BYOK SVG Quota Gauges](./inspiration/05-bento-capabilities-grid.png)](./inspiration/README.md#05--12-column-75--57-recessed-well-bento-grid-dot-matrix--byok-quota-arcs) |

**[Read Full Forensic Stack Teardown (`./FORENSIC_ANALYSIS.md`) →](./FORENSIC_ANALYSIS.md)** · **[Browse All 8 Retina Captures (`./inspiration/README.md`) →](./inspiration/README.md)** · **[Open Interactive Browser Lab (`./index.html`) →](./index.html)**

---

## Stack Verdict & Core Design Tokens

> **Why `agently.dev` Looks So Crisp (`0%` Third-Party UI Libraries):** Live DOM/CSS/bundle forensics confirm **`0%` `shadcn/ui`, `0%` Radix UI, `0%` Framer Motion, and `0%` Nextra/Mintlify**. Optical sharpness comes from **Variable `Inter` fractional weights (`510` / `590` / `500` @ `-0.045em`)**, **anti-halation warm chalk `#F5F5F4` on `#1A1A1A` charcoal**, **`inset 0 0 0 1px` & `0.5px` Retina subpixel hairline rings** (instead of outer CSS `border`), **concentric radii (`R_inner = R_outer - P`)**, **overhead `#000000` notch conic stage lighting + `0.055` SVG film grain**, and **`mask-image` edge feathering**.

| Swatch | Core Token | Value | Architectural Role |
| :---: | :--- | :--- | :--- |
| ![#1A1A1A](./assets/swatches/1a1a1a.svg) | `--f-ground` *(+ `#111111` `--f-frame`, `#202020` `--f-card`)* | `#1A1A1A` | Neutral dark charcoal ground canvas (`#000000` reserved strictly for `--g-notch`) |
| ![#F5F5F4](./assets/swatches/f5f5f4.svg) | `--f-tx` / `--f-inv` | `#F5F5F4` | Anti-halation warm stone-chalk ink (`15.1:1` AAA) & monochrome primary CTA / pull-quote fill |
| ![#E8BA8A](./assets/swatches/e8ba8a.svg) | `--f-ask` | `#E8BA8A` | Signature **"Needs You"** champagne-amber human-approval signal & low-quota alert |
| ![#2DFFAB](./assets/swatches/2dffab.svg) | `--sgm-mint` *(+ `#7EC4FF` `--sgm-sky`)* | `#2DFFAB` | Luminous aurora mint: notch status dot, inline hero brain glyph, voice lamp & banner glow |
| ![#FF7AB6](./assets/swatches/ff7ab6.svg) | `--sgm-pink` | `#FF7AB6` | Luminous aurora rose: dual-corner subpage mesh banner & `blur(44px)` closing stage orb |

---

## Folder Structure Inside `design-systems`

```text
design-systems/
└── agently-precision/
    ├── DESIGN.md                       # Authoritative 7-Pillar Crispness & Component Specification (LLM-ready)
    ├── FORENSIC_ANALYSIS.md            # Live DOM, CSS bundle & computed-style forensic teardown of agently.dev
    ├── AI_PROMPT_KIT.md                # 6 copy-paste prompts (Master, Notch Landing, 4-Look App, 3-Col Docs, Pricing, shadcn Upgrade)
    ├── README.md                       # System overview, swatch reference & framework integration guide
    ├── tokens/
    │   ├── tokens.css                  # Canonical :root + [data-look="harbor|umber|light|bone"] CSS Custom Properties
    │   ├── design-tokens.json          # W3C DTCG JSON export ($value, $type, $description)
    │   ├── tailwind.config.js          # Drop-in Tailwind CSS v3 theme preset / config
    │   ├── tailwind-v4-theme.css       # Drop-in Tailwind CSS v4 @theme block & utilities
    │   ├── shadcn-bridge.css           # Drop-in bridge remapping shadcn/ui variables onto Agently optical tokens
    │   └── raw-extracted-tokens.json   # Ground-truth live computed styles extracted from agently.dev
    ├── inspiration/
    │   ├── README.md                   # Annotated forensic gallery of all 8 @2x/@3x Retina reference PNGs
    │   ├── 01-hero-and-navigation.png
    │   ├── 02-mega-menu-and-app-workspace.png
    │   ├── 03-needs-you-focus-stage.png
    │   ├── 04-company-memory-3d-graph.png
    │   ├── 05-bento-capabilities-grid.png
    │   ├── 06-changelog-and-inverted-quote.png
    │   ├── 07-aurora-cta-and-faq-accordion.png
    │   └── 08-mobile-responsive-hero.png
    ├── index.html                      # 01 · Interactive 7-Pillar Crispness Deconstructor & Component Lab
    ├── inspiration-landing.html        # 02 · Flagship Hardware-Notch Theatrical Stage & Marketing Showcase
    ├── inspiration-dashboard.html      # 03 · Native macOS Triage Workspace, 4-Look Engine & 3-Col Docs Shell
    ├── inspiration-gallery.html        # 04 · Interactive Forensic & Retina Reference Boards Lightbox Gallery
    └── assets/
        ├── swatches/                   # 14x14 GitHub-compatible SVG color chips (1a1a1a, f5f5f4, e8ba8a, 2dffab, ff7ab6)
        ├── kit.css / kit.js            # Styles & live A/B crispness toggles for index.html
        ├── landing.css / landing.js    # Styles & notch approval queue / lamp mode / Bento gauges for inspiration-landing.html
        ├── dashboard.css / dashboard.js# Styles & 4-Look Appearance engine / ⌘K dialog / triage board for inspiration-dashboard.html
        └── gallery.css / gallery.js    # Styles & category filters / <dialog> inspector for inspiration-gallery.html
```

---

## Quick Local Preview

Zero build step or external network dependencies required—all four interactive HTML surfaces render 100% offline with self-contained CSS tokens, raw inline SVGs, and local Retina reference captures.

Run from the **`design-systems` monorepo root**:

```bash
# From /Users/syed/.gemini/antigravity/scratch/design-systems (or your cloned repo root):
python3 -m http.server 8080
```

Then open in your browser:
- **Monorepo Design Systems Registry**: `http://localhost:8080/index.html`
- **01 · Crispness Deconstructor & Component Lab**: `http://localhost:8080/agently-precision/index.html`
- **02 · Hardware-Notch Theatrical Stage & Landing**: `http://localhost:8080/agently-precision/inspiration-landing.html`
- **03 · Native macOS Workspace, 4 Looks & 3-Col Docs**: `http://localhost:8080/agently-precision/inspiration-dashboard.html`
- **04 · Forensic & Retina Reference Boards (`8 PNGs`)**: `http://localhost:8080/agently-precision/inspiration-gallery.html`

> Use the sticky top `.suite-switcher` bar on any page to jump across all four Agently surfaces, toggle live **Looks** (`Graphite` / `Harbor` / `Umber` / `Light`), or return to `← All Systems` (`../index.html`).

---

## Integrating Into Your Project

### Option 1: Vanilla HTML / Bespoke CSS Modules (Agently-Native Pattern)

Link `tokens/tokens.css` before your application stylesheet to inherit `:root` Graphite variables, `[data-look]` themes, fractional font weight helpers, and anti-halation defaults:

```html
<link rel="stylesheet" href="./tokens/tokens.css">
<link rel="stylesheet" href="./styles/app.css">
```

```css
/* Authentic 28px Bento Card with recessed #111111 darkroom well & inset 1px hairline ring */
.bento-card {
  background: var(--f-card);          /* #202020 */
  border-radius: var(--f-r-card);     /* 28px */
  box-shadow: var(--ring-card);       /* inset 0 0 0 1px rgba(255, 255, 255, 0.075) */
}

.bento-well {
  margin: 0 var(--f-7);               /* 0 32px */
  background: var(--f-frame);         /* #111111 */
  border-radius: var(--f-r-win) var(--f-r-win) 0 0; /* 20px 20px 0 0 */
  mask-image: linear-gradient(180deg, #000 calc(100% - 110px), transparent);
}

/* Monochrome Warm-Ivory Primary Pill CTA */
.btn-primary-pill {
  height: var(--f-h-btn);             /* 48px */
  padding: 0 24px;
  border-radius: var(--f-r-pill);     /* 999px */
  background: var(--f-inv);           /* #F5F5F4 */
  color: var(--f-on-inv);             /* #121212 */
  font-weight: var(--fw-ui);          /* 500 */
}

.btn-primary-pill:hover {
  background: var(--f-inv-hover);     /* #FFFFFF */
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

If your app already uses `shadcn/ui` primitives, import `tokens/tokens.css` + `tokens/shadcn-bridge.css` in `globals.css` and run **Prompt 6** from [`AI_PROMPT_KIT.md`](./AI_PROMPT_KIT.md) to remap `--background`, `--foreground`, `--card`, `--border`, `--ring`, and `--radius` onto Agently's `#1A1A1A` / `#F5F5F4` surfaces, `inset 0 0 0 1px` rings, and concentric radii:

```css
@import "../styles/tokens/tokens.css";
@import "../styles/tokens/shadcn-bridge.css";
```

### Option 4: Multi-Look Theme Switching (`Graphite` / `Harbor` / `Umber` / `Light`)

Toggle Agently's 4 built-in product Looks anywhere in React, Vue, Svelte, or vanilla JS with a single root attribute:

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
3. Use **Prompts 2–6** (*Hardware-Notch Landing Page*, *4-Look macOS Agent Workspace*, *3-Column Custom Docs Shell*, *Subgrid Giant-Numeral Pricing*, or *`shadcn/ui` Crispness Upgrade*) to generate razor-sharp interfaces on the first pass.

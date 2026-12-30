# Startive Design System — "Luminous Precision"

> **System `01` in [`syedashaabali/design-systems`](../README.md)** · Light-first SaaS & FinTech design system, W3C & Tailwind token suite, AI coding-agent prompt kit, 4-page interactive HTML showcase, and all 7 original Oripio / Startive inspiration boards.

| Official Style-Guide (`#2076FA` · `SF Pro Display` · `#010514`) | Full Landing Architecture & Finlo Flash Hero |
| :---: | :---: |
| [![Oripio Official Style-Guide](./inspiration/06-oripio-official-style-guide.jpg)](./inspiration/README.md#06--official-oripio-style-guide-monument) | [![Startive Full Landing Page Overview](./inspiration/01-full-landing-overview.jpg)](./inspiration/README.md#01--full-landing-page-architecture--scroll-rhythm) |

**[Browse All 7 Annotated Reference Boards (`./inspiration/README.md`) →](./inspiration/README.md)** · **[Open Interactive Browser Suite (`./index.html`) →](./index.html)**

---

## Core Design Tokens

| Core Token | Value | Role |
| :--- | :--- | :--- |
| `--color-brand-primary` | `#2076FA` | Royal Blue focal energy, primary glossy CTAs, spotlight feature cards, chart series |
| `--color-surface-white` | `#FFFFFF` | Primary marketing canvas & elevated floating mini-UI widgets |
| `--color-surface-ice` | `#F1F6FD` | Quiet feature cards, Bento workflow stages, expanded accordions, FAQ capsules |
| `--color-ink-primary` | `#010514` | Deep Obsidian display typography (`20.4:1` AAA), navbar anchor CTA, active sidebar & tab pills |
| `--color-success` | `#5FB85F` | Positive growth indicators (`+15% ↑`), completed statuses, plan checkmarks |
| `--color-danger` | `#F83129` | Negative variance pills (`-1.5% ↓`), alerts, validation errors |

---

## Folder Structure Inside `design-systems`

```text
design-systems/
└── startive-luminous-precision/
    ├── DESIGN.md                     # Authoritative Design System Specification (Cursor, Claude Code, Antigravity, Stitch)
    ├── AI_PROMPT_KIT.md              # 5 battle-tested prompt templates for AI coding assistants
    ├── README.md                     # System overview, reference preview & framework integration guide
    ├── tokens/
    │   ├── tokens.css                # Canonical CSS Custom Properties (:root palette, gradients, SF Pro scale, shadows, reset)
    │   ├── design-tokens.json        # W3C Design Tokens Community Group ($value, $type, $description) token export
    │   ├── tailwind.config.js        # Drop-in Tailwind CSS v3 theme preset / config
    │   └── tailwind-v4-theme.css     # Drop-in Tailwind CSS v4 @theme block
    ├── inspiration/
    │   ├── README.md                 # Visual gallery & token extraction notes for all 7 original reference boards
    │   ├── 01-full-landing-overview.jpg
    │   ├── 02-angled-collage-ux-problem.jpg
    │   ├── 03-desktop-mobile-responsive.jpg
    │   ├── 04-hardware-presentation.jpg
    │   ├── 05-bento-testimonials-faq-detail.jpg
    │   ├── 06-oripio-official-style-guide.jpg
    │   └── 07-editorial-closing-cta.jpg
    ├── index.html                    # 01 · Interactive Design System & UI Component Laboratory (click-to-copy swatches & HTML)
    ├── inspiration-landing.html      # 02 · Flagship Startive SaaS Marketing Landing Page Inspiration
    ├── inspiration-dashboard.html    # 03 · Full-Screen "Finlo Flash" SaaS App Shell & Multi-View Pattern Gallery
    ├── inspiration-gallery.html      # 04 · Interactive Browser Gallery & Lightbox for all 7 Original Inspiration Boards
    └── assets/
        ├── kit.css / kit.js          # Styles & interactive behaviors for index.html
        ├── landing.css / landing.js  # Styles & interactive charts/accordions/pricing/carousel for inspiration-landing.html
        └── dashboard.css / dashboard.js # Styles & interactive views/⌘K command palette/drawers for inspiration-dashboard.html
```

---

## Quick Local Preview

Zero build step or external dependencies required—all four interactive showcase pages render 100% offline with inline SVGs, local inspiration JPEGs, and vanilla CSS/JS.

Run from the **`design-systems` monorepo root** so the `"← All Systems"` switcher link and root registry hub work together seamlessly:

```bash
# From the monorepo root:
python3 -m http.server 8080
```

Then open in your browser:
- **Monorepo Design Systems Registry**: `http://localhost:8080/index.html`
- **01 · Design System & UI Kit Laboratory**: `http://localhost:8080/startive-luminous-precision/index.html`
- **02 · SaaS Marketing Landing Page Inspiration**: `http://localhost:8080/startive-luminous-precision/inspiration-landing.html`
- **03 · Finlo Flash App & Inner-Page UI Patterns**: `http://localhost:8080/startive-luminous-precision/inspiration-dashboard.html`
- **04 · Original Inspiration Boards Gallery (7 JPEGs)**: `http://localhost:8080/startive-luminous-precision/inspiration-gallery.html`

> Use the sticky top `.suite-switcher` bar on any page to jump across all four Startive surfaces or return to `← All Systems` (`../index.html`).

---

## Integrating Into Your Project

### Option 1: Vanilla HTML & CSS

Copy `tokens/tokens.css` (and `DESIGN.md`) into your project and link `tokens.css` before your application stylesheet:

```html
<link rel="stylesheet" href="./tokens/tokens.css">
<link rel="stylesheet" href="./styles/app.css">
```

Consume the semantic CSS variables directly:

```css
.hero-section {
  background: var(--gradient-hero-mesh);
}

.btn-primary {
  background: var(--gradient-cta-primary);
  color: var(--color-ink-on-brand);
  border-radius: var(--radius-sm);
  box-shadow: var(--shadow-cta-blue);
  transition: transform var(--duration-fast) var(--ease-spring);
}

.btn-primary:active {
  transform: scale(0.97);
}

.bento-stage {
  background: var(--color-surface-ice);
  border-radius: var(--radius-lg);
  padding: 24px;
}

.bento-widget {
  background: var(--color-surface-white);
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border-subtle);
  box-shadow: var(--shadow-card);
  font-variant-numeric: tabular-nums;
}
```

### Option 2: Next.js + Tailwind CSS (v4 or v3)

1. Copy `tokens/` and `DESIGN.md` into your Next.js repository (for example, `src/styles/tokens/` and `./DESIGN.md`).
2. **For Tailwind CSS v4**: Import `tokens.css` and `tailwind-v4-theme.css` inside `src/app/globals.css`:

```css
@import "tailwindcss";
@import "../styles/tokens/tokens.css";
@import "../styles/tokens/tailwind-v4-theme.css";
```

3. **For Tailwind CSS v3**: Import `tokens.css` in `src/app/globals.css` and load `tokens/tailwind.config.js` as a preset inside your root `tailwind.config.js`:

```js
const startiveTheme = require('./src/styles/tokens/tailwind.config.js');

/** @type {import('tailwindcss').Config} */
module.exports = {
  presets: [startiveTheme],
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
};
```

### Option 3: Vite + React / TypeScript

1. Copy `tokens/tokens.css` and `tokens/design-tokens.json` into `src/tokens/`.
2. Import the CSS custom properties once at the entry point (`src/main.tsx`):

```tsx
import './tokens/tokens.css';
import './index.css';
import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './App';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

3. For SVG charts, Canvas visualizations, or typed theme utilities, import W3C tokens directly from `tokens/design-tokens.json` or reference `var(--color-brand-primary)` in inline SVG attributes (`stroke="var(--color-brand-primary)"`).

---

## Using With AI Coding Agents

To generate new pages, dashboards, pricing tables, or onboarding flows that stay 100% faithful to Startive without drifting into generic dark-mode or Tailwind boilerplate:

1. Place [`DESIGN.md`](./DESIGN.md) and [`tokens/tokens.css`](./tokens/tokens.css) in your project root.
2. Open [`AI_PROMPT_KIT.md`](./AI_PROMPT_KIT.md) and paste **Prompt 1 (Master System Prompt)** into `.cursorrules`, `CLAUDE.md`, or `AGENTS.md`.
3. Select from **Prompts 2–5** (*Marketing Landing Page*, *SaaS Dashboard & App Shell*, *Pricing & FAQ*, or *Auth & Checkout*) to scaffold complete, responsive surfaces in one shot.

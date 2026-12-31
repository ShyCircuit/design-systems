# Better-Vault Design System — "Ultramarine Chromatic Editorial & OKLCH Panel Precision"

> **System `03` in [`ShyCircuit/design-systems`](../README.md)** · Forensic-extracted **Dual-World** design system, **3-Registry component architecture** (`Panel UI @panelui` on `@base-ui/react` + `shadcn/ui v4 base-nova` + `@kloq` calendar + `Hugeicons 1.5px` + `Fumadocs UI`), **Vault Home Frosted-Glass Tabbed Folders + 5-Scene Pixel Onboarding + All 14 Studio Tools**, 7-pillar Retina crispness specification, W3C + Tailwind v3/v4 + `components.json` token suite, **8-template** AI coding-agent prompt kit, 4-page interactive HTML showcase (including the **7-screen App & 14-Studio-Tools Dashboard**), and **28** ground-truth `@2x`/`@3x` Retina reference boards from [`better-vault.dev`](https://www.better-vault.dev/) (`v0.15.0`) and [`github.com/better-vault/better-vault`](https://github.com/better-vault/better-vault).

| Pixel-Art Night Hero, `Gabarito 800` & Paper-Plane Flight | Vault Home `4:3` Frosted-Glass Tabbed Folders (`Panel UI`) |
| :---: | :---: |
| [![Better-Vault Pixel-Art Night Sky Hero and Flying Paper Plane](./inspiration/01-hero-pixel-sky-and-flight.png)](./inspiration/README.md#01--pixel-art-night-sky-hero-7344px-gabarito-800-h1--live-heroflight--paper-plane) | [![Dark-Mode Vault Home with Borderless Frame Sidebar and 5 Frosted-Glass Tabbed Folders](./inspiration/15-vault-home-frosted-folders-dark.png)](./inspiration/README.md#15--vault-home-dark-mode--borderless---frame-sidebar-workpreview-miniatures--5-frosted-glass-tabbed-folders) |
| **Isometric 3D `Anatomy` CAD (`#0B0B0B` + Orthogonal Leaders)** | **Chromatic Pastel Bento & Bottom-Right Bleed UI Wells** |
| [![Studio Anatomy Isometric 3D CAD Wireframe and Take Apart Explode Dock](./inspiration/23-studio-anatomy-isometric-3d.png)](./inspiration/README.md#23--studio-tool-08-anatomy--0b0b0b-isometric-3d-cad-wireframe-orthogonal-leaders--take-apart-explode) | [![Better-Vault Chromatic Bento Grid: Cited PDF Popover, Wiki-Links, SVG Graph, and Audio Overview](./inspiration/03-bento-citations-wikilinks-and-graph.png)](./inspiration/README.md#03--asymmetric-chromatic-bento-i--cited-pdf-7-popover-wiki-links-svg-graph--podcast) |

**[Marketing & Docs Forensics (`./FORENSIC_ANALYSIS.md`) →](./FORENSIC_ANALYSIS.md)** · **[Product App & 14 Studio Tools Forensics (`./PRODUCT_APP_AND_STUDIO_FORENSICS.md`) →](./PRODUCT_APP_AND_STUDIO_FORENSICS.md)** · **[Design Specification (`./DESIGN.md`) →](./DESIGN.md)** · **[AI Prompt Kit (`./AI_PROMPT_KIT.md`) →](./AI_PROMPT_KIT.md)** · **[All 28 Retina Boards (`./inspiration/README.md`) →](./inspiration/README.md)** · **[Open Interactive Lab (`./index.html`) →](./index.html)**

---

## 3-Registry Stack Verdict, 7-Pillar Crispness Formula & Core Tokens

> **How `better-vault.dev` Achieves Dual-World Crispness (Cross-Verified Against Open-Source Repo):**
> 1. **Bifurcated 3-Registry UI Stack**: Marketing pages (`/`, `/pricing`, `/plugins`, `/download`, `/vs/*`) use **100% bespoke semantic HTML & CSS** (`0` Radix/Base UI nodes on `/`, native `<details>` menus/FAQs & `<input type="radio">` OS tabs). The local-first product app combines **`Panel UI` (`@panelui` — 26 components on `@base-ui/react` + `tailwind-variants`)**, **`shadcn/ui` v4 (`style: "base-nova"`, `iconLibrary: "hugeicons"` — 11 fallback primitives)**, and **`kloq` (`@kloq` calendar registry by Coss)** with `24×24` **`Hugeicons` (`1.5px` stroke)**. `/docs` runs **`Fumadocs UI 16.17.8`** mapped via `fumadocs-ui/css/shadcn.css` directly onto **Panel UI's zero-chroma perceptual OKLCH tokens**.
> 2. **Voice-Separated Editorial Contrast + Flat Pastel Pads**: Marketing prose stamps **`#17115C` Deep Bird Indigo (`15.8:1` AAA)** onto `#FDFDFD` warm paper, while embedded `#FFFFFF` UI wells switch to **`#111111` (`18.8:1` AAA)** and **bleed flush out the bottom-right corner (`21px 0 0 0` / `18px 0 0 0`)** inside flat pastel cards (`0%` gradients, `0%` outer borders).
> 3. **Sub-Unit `Gabarito 800` Display Leading (`0.90–0.96`) + Dual-Rail `60px` Overhang**: `Gabarito 800` headlines pair with `Geist` UI/prose and `Geist Mono` citations/MCP traces across synchronized `1200px` (`--page-inset`) and `1320px` (`--page-frame`) rails.
> 4. **Retina `1.5px` (`3px @2x`) `#CFCBFF` Hairlines, Indigo-Tinted `color-mix` Shadows, `image-rendering: pixelated` Twilight & `6px #150F66` `paint-order: stroke` SVG Graph Halos**.

| Swatch | Core Token | Value | Dual-World Architectural Role |
| :---: | :--- | :--- | :--- |
| ![#17115C](./assets/swatches/17115c.svg) | `--color-bird-indigo` *(+ `#150F66` `--color-night`)* | `#17115C` | **World A** Ultramarine editorial display/body ink (`15.8:1` AAA on `#FDFDFD`) & dark Indigo Bento/Pro ground |
| ![#2B3CFF](./assets/swatches/2b3cff.svg) | `--color-bird-blue` *(+ `#34D6FF` `--color-bird-cyan`)* | `#2B3CFF` | **World A** Electric Bird Blue brand CTAs, inline `[[wiki-links]]`, GitHub star pill, OS installer bar & credit meter |
| ![#E3E0FF](./assets/swatches/e3e0ff.svg) | `--color-lilac` / `--color-pad` *(+ `#CFCBFF` `1.5px`)* | `#E3E0FF` | **World A** Flat Lilac stage/Bento pad (`33px` `.note-stage`, `20px` Flashcard, `By Claude` chip, Pro art header) |
| ![#CFEBFF](./assets/swatches/cfebff.svg) | `--color-sky` *(+ `#E6F8FF` Ice, `#FFE1D6` Peach, `#CDF6FF` `<mark>`)* | `#CFEBFF` | **World A** Flat Sky Bento pad (`[PDF 7]` Cited Answers & Usage Bento; `#CDF6FF` highlights cited `<mark>` text) |
| ![#0A0A0A](./assets/swatches/0a0a0a.svg) | `--background` / `--frame` *(Dark `#0A0A0A` ↔ Light `#FFFFFF`)* | `oklch(0.145 0 0)` | **World B** Zero-chroma perceptual OKLCH workspace & Fumadocs canvas (`#101010` sidebar → `#111111` panel → `#171717` card) |

---

## Directory Architecture

```text
better-vault-precision/
├── FORENSIC_ANALYSIS.md                # Live Playwright DOM/CSS teardown of marketing site, Bento & Fumadocs chrome
├── PRODUCT_APP_AND_STUDIO_FORENSICS.md # Deep teardown of Vault Home frosted folders, 5-scene onboarding, All 14 Studio tools, Bots & BYOK
├── DESIGN.md                           # Authoritative Dual-World specification, 3-Registry verdict, 7-pillar playbook & A-to-Z blueprints
├── AI_PROMPT_KIT.md                    # 8 copy-pasteable prompts (System, Bento Landing, Panel UI, Fumadocs, Pricing, Setup, Vault Home, 14 Studio Tools)
├── README.md                           # System 03 quickstart, Dual-World token table & framework integration guide
├── tokens/
│   ├── tokens.css                      # Canonical World A (.marketing) + World B (OKLCH Dark/Light, 6 Folder Hues, 14 Studio Tools & 8 Accents)
│   ├── design-tokens.json              # W3C Design Tokens Community Group (DTCG) JSON export
│   ├── tailwind.config.js              # Tailwind CSS v3 preset
│   ├── tailwind-v4-theme.css           # Tailwind CSS v4 @theme block
│   ├── panelui-shadcn-preset.json      # Portable components.json mapping @panelui, shadcn v4 base-nova, Hugeicons & @kloq
│   ├── raw-extracted-tokens.json       # Ground-truth computed typography, OKLCH & HEX extraction from better-vault.dev
│   └── studio-app-extracted-tokens.json# Ground-truth tokens for Vault Home glass folders, 5-scene onboarding, All 14 Studio tools, Bots & 20 BYOK providers
├── inspiration/
│   ├── README.md                       # Annotated visual gallery & token breakdown of all 28 @2x/@3x Retina captures (01..28)
│   ├── 01-hero-pixel-sky-and-flight.png .. 14-mobile-hero-390x844.png
│   └── 15-vault-home-frosted-folders-dark.png .. 28-privacy-sticky-target-toc.png
├── index.html                          # 01 · Interactive Crispness Deconstructor, Dual-World Swatches, Panel UI & Section 05 Studio Primitives Lab
├── inspiration-landing.html            # 02 · Flagship Pixel-Sky Hero, 1320px 3-Pane Note Stage, 7-Widget Bento & 0px Footer
├── inspiration-dashboard.html          # 03 · 7-Screen App: Vault Home & 5-Scene Onboarding, All 14 Studio Tools, Canvas, @kloq, Bots, BYOK & Fumadocs
├── inspiration-gallery.html            # 04 · Interactive 28-Board Forensic & Retina Lightbox Gallery
└── assets/
    ├── swatches/                       # 14x14 GitHub-compatible SVG chips (17115c, 2b3cff, e3e0ff, cfebff, 0a0a0a)
    ├── kit.css / kit.js                # Styles, live 7-pillar A/B crispness toggles & copyable Studio/Vault drawers (index.html)
    ├── landing.css / landing.js        # Styles, <HeroFlight /> paper planes, note switcher & Bento widgets (inspiration-landing.html)
    ├── dashboard.css / dashboard.js    # Styles, 7-screen App, All 14 Studio tools, 40x25 pixel wipe & OKLCH engine (inspiration-dashboard.html)
    └── gallery.css / gallery.js        # Styles, 28-board category filters, token copy & <dialog> Retina lightbox (inspiration-gallery.html)
```

---

## Quick Local Preview

All four interactive HTML surfaces run **100% build-free** from static files with crisp CSS fallbacks, inline `1.5px` Hugeicons-style SVGs, pixelated Canvas/SVG twilight scenes, and all 14 local Retina PNGs.

Start a static server from the **`design-systems` monorepo root**:

```bash
# From /Users/syed/.gemini/antigravity/scratch/design-systems (or your cloned repo root):
python3 -m http.server 8080
```

Then open in your browser:
- **Monorepo Design Systems Hub**: `http://localhost:8080/index.html`
- **01 · Crispness & Panel UI Lab**: `http://localhost:8080/better-vault-precision/index.html`
- **02 · Pixel-Sky & Chromatic Bento Landing**: `http://localhost:8080/better-vault-precision/inspiration-landing.html`
- **03 · 7-Screen App, All 14 Studio Tools & Fumadocs**: `http://localhost:8080/better-vault-precision/inspiration-dashboard.html`
- **04 · Forensic & Retina Boards (`28 Captures`)**: `http://localhost:8080/better-vault-precision/inspiration-gallery.html`

> Use the sticky top `.suite-switcher` bar on any page to jump across all four Better-Vault surfaces, toggle **OKLCH Dark (`#0A0A0A`) / Light (`#FFFFFF`)** + **7 User Accents**, or return to `← All Systems` (`../index.html`).

---

## Integrating Into Your Project

### Option 1: Vanilla HTML & Bespoke Marketing CSS (World A Pattern)

Link [`tokens/tokens.css`](./tokens/tokens.css) before your page stylesheet to inherit `.marketing` chromatic variables, dual-rail `--page-inset` / `--page-frame` containers, sub-unit `Gabarito 800` `.site-display` helpers, and indigo-tinted popover shadows:

```html
<link rel="stylesheet" href="./tokens/tokens.css">
<link rel="stylesheet" href="./styles/marketing.css">
```

```css
/* 1. Overhanging 1320px Flat Chromatic Bento Card + Bottom-Right Bleed UI Well */
.bento-grid {
  padding-inline: var(--page-frame);          /* 1320px stage rail (60px overhang beyond 1200px prose) */
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: var(--bento-gap);                      /* 17px */
}
.bento-card {
  border-radius: var(--radius-bento);         /* 27px — 0 gradient, 0 border, 0 outer shadow */
  background: var(--color-sky);               /* #CFEBFF */
  color: var(--color-bird-indigo);            /* #17115C editorial voice */
  overflow: hidden;
}
.bento-ui {
  margin: 27px 0 0 36px;
  border-radius: var(--radius-bento-bleed);   /* 18px 0 0 0 — crops 3 of 4 seams */
  background: var(--color-white);
  color: var(--color-ink);                    /* #111111 embedded UI ink */
}

/* 2. Cited Passage Popover with Indigo-Tinted Shadow & #CDF6FF Highlight */
.demo-popover {
  border: 1px solid var(--color-line);        /* #E5E5E5 */
  border-radius: var(--radius-popover);       /* 19px */
  background: var(--color-white);
  box-shadow: var(--shadow-indigo-popover);   /* 0 18px 44px -22px color-mix(in srgb, #17115C 45%, transparent) */
}
.demo-popover mark {
  background: var(--color-bird-ice);          /* #CDF6FF */
  border-radius: var(--radius-mark);          /* 4px */
}
```

### Option 2: `Panel UI` (`@panelui`) + `shadcn/ui` v4 (`base-nova`) + `@kloq` + Tailwind CSS v4/v3 (World B App Pattern)

1. Copy [`tokens/panelui-shadcn-preset.json`](./tokens/panelui-shadcn-preset.json) to your project's `components.json` so the shadcn CLI resolves `@panelui` (`https://panelui.dev/r/web/{name}.json`), `shadcn` `base-nova` (`iconLibrary: "hugeicons"`), and `@kloq` (`https://coss.com/kloq/r/{name}.json`).
2. Self-host Variable `Geist`, `Geist Mono`, and `Gabarito` via `next/font/google` (or `@fontsource-variable/geist`).
3. **Tailwind CSS v4**: Import [`tokens/tokens.css`](./tokens/tokens.css) and [`tokens/tailwind-v4-theme.css`](./tokens/tailwind-v4-theme.css) in `src/styles/globals.css`:

```css
@import "tailwindcss";
@import "./tokens/tokens.css";
@import "./tokens/tailwind-v4-theme.css";
```

4. **Tailwind CSS v3**: Import `tokens/tokens.css` and register [`tokens/tailwind.config.js`](./tokens/tailwind.config.js) under `presets` in `tailwind.config.js`.

### Option 3: Unifying `Fumadocs UI` (`/docs`) with `Panel UI` Zero-Chroma OKLCH Tokens

Import `fumadocs-ui/css/shadcn.css` (instead of Fumadocs' stock `neutral.css`) right after `tokens/tokens.css` so `/docs` and your `Panel UI` app share identical `#0A0A0A` Dark and `#FFFFFF` Light surfaces:

```css
@import "tailwindcss";
@import "./tokens/tokens.css";
@import "fumadocs-ui/css/shadcn.css";
@import "fumadocs-ui/css/preset.css";
```

### Option 4: Dark / Light & 7 Perceptual OKLCH User Accents

```ts
export type VaultTheme = 'dark' | 'light';
export type VaultAccent = 'neutral' | 'blue' | 'violet' | 'teal' | 'green' | 'amber' | 'orange' | 'rose';

export function setVaultAppearance(theme: VaultTheme, accent: VaultAccent = 'neutral') {
  const root = document.documentElement;
  root.classList.toggle('dark', theme === 'dark');
  root.dataset.theme = theme;
  if (accent === 'neutral') delete root.dataset.accent;
  else root.dataset.accent = accent;
}
```

---

## Using With AI Coding Agents

1. Drop [`DESIGN.md`](./DESIGN.md), [`PRODUCT_APP_AND_STUDIO_FORENSICS.md`](./PRODUCT_APP_AND_STUDIO_FORENSICS.md), [`tokens/tokens.css`](./tokens/tokens.css), and [`tokens/panelui-shadcn-preset.json`](./tokens/panelui-shadcn-preset.json) into your repository.
2. Paste **Prompt 1 (Master Dual-World System Prompt)** from [`AI_PROMPT_KIT.md`](./AI_PROMPT_KIT.md) into `.cursorrules`, `CLAUDE.md`, or `AGENTS.md`.
3. Run **Prompts 2–8** (*Chromatic Bento & Pixel-Night Landing Page*, *Panel UI + Base UI OKLCH Knowledge/AI Studio App*, *Fumadocs Dual-Theme Documentation Shell*, *Chromatic Pricing & Plugin Directory Page*, *Panel UI + `shadcn base-nova` + `@kloq` + Hugeicons Setup*, ***Vault Home Frosted-Glass Folders, 5-Scene Pixel Onboarding & 20-Provider BYOK Sheet***, or ***All 14 Studio Tools — Quiz/Flashcards, Isometric 3D Anatomy CAD, RoughJS Whiteboard & Spatial Canvas***) to generate razor-sharp surfaces on the first pass.

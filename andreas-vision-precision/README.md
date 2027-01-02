# Andreas.vision Design System — "Cheval Tactile Editorial & 22px Pixel-Sky Spatial Precision"

> **System `04` in [`ShyCircuit/design-systems`](../README.md)** · Forensic-extracted **`@andreaskruszakin/cheval` + `@base-ui/react`** multi-density design system, **exhaustive 11-subsystem `/play` (`Play v17`) Three.js SDF spatial wall & 17-keyframe analytic `clip-path` FLIP specification**, 8-pillar `@2x` Retina crispness playbook (`0.5px` spread hairlines, 5-tone `22px` checkerboard pixel skies, 13-stop eased scrims, perforated `drop-shadow` tickets, Felt-Tip paper highlighter), `334`-variable Light/Dark + 5-Visitor-Ink token suite, **6-template** AI coding-agent prompt kit, 4-page interactive HTML showcase, and **20** ground-truth `@2x`/`@3x` Retina reference boards from [`andreas.vision`](https://andreas.vision/) and [`andreas.vision/play`](https://andreas.vision/play).

| `/play` Infinite 2D WebGL SDF Spatial Wall (`Mix` Mode) | `/play` `Sort` Category Swimlanes & Split-Quarter Sky Dock |
| :---: | :---: |
| [![Andreas.vision /play Infinite 2D WebGL SDF Wall in Mix Mode](./inspiration/01-play-infinite-webgl-wall-mix-mode.png)](./inspiration/README.md#01--play-infinite-2d-webgl-sdf-wall-in-mix-cloud-mode-split-sitenav--22px-snapped-ribbon) | [![Andreas.vision /play Sort Mode Category Swimlanes and Split-Quarter Pixel-Sky Dock](./inspiration/03-play-sort-mode-category-lanes.png)](./inspiration/README.md#03--play-sort-grid-mode--horizontal-category-swimlanes--split-quarter-pixel-sky-dock) |
| **5-Tone `22px` Checkerboard Pixel Sky & `132px` `TRJN DaVinci` H1** | **Perforated `Visitor Pass No. 128` Over `22px` Pixel Sky** |
| [![Andreas.vision Homepage 5-Tone 22px Pixel Sky and 132px Calligraphic Italic Display](./inspiration/11-home-hero-pixel-sky-and-davinci-display.png)](./inspiration/README.md#11--homepage--hero--parting-5-tone-22px-checkerboard-pixel-sky--132px-trjn-davinci-italic-h1) | [![Perforated Visitor Pass No. 128 with Punched Ticket Teeth and 24x3 Pixel Barcode](./inspiration/16-visitor-pass-ticket-and-ink-customizer.png)](./inspiration/README.md#16--pass128--perforated-visitor-pass-no-128-ticket-over-full-bleed-5-tone-22px-pixel-sky) |

**[Site-Wide Forensics (`./FORENSIC_ANALYSIS.md`) →](./FORENSIC_ANALYSIS.md)** · **[`/play` 11-Subsystem Forensics (`./PLAY_COMPONENTS_FORENSICS.md`) →](./PLAY_COMPONENTS_FORENSICS.md)** · **[Design Specification (`./DESIGN.md`) →](./DESIGN.md)** · **[AI Prompt Kit (`./AI_PROMPT_KIT.md`) →](./AI_PROMPT_KIT.md)** · **[All 20 Retina Boards (`./inspiration/README.md`) →](./inspiration/README.md)** · **[Open Cheval & Crispness Lab (`./index.html`) →](./index.html)**

---

## Cheval Stack Verdict, 8-Pillar Crispness Formula & Core Tokens

> **Why `andreas.vision` & `/play` Look Radically Crisper Than Standard UI Libraries:**
> 1. **Zero-Boilerplate Private Stack (`0%` `shadcn/ui`, `0%` `Radix UI`, `0%` `Tailwind CSS`)**: Powered by **`@andreaskruszakin/cheval`** (`[data-density="default" | "studio"]`, `[data-appearance="light" | "dark"]`, `334` CSS variables) atop **`@base-ui/react` (*Base UI*)**, **Emotion `@container frame` queries**, **Vite SSG + React 19 Compiler**, **Three.js Rounded-Box SDF `ShaderMaterial`**, **Motion springs**, and **WAAPI 17-keyframe analytic `clip-path` FLIP**.
> 2. **True 1-Device-Pixel `@2x` Retina `0.5px` Hairlines**: Replaces `1px solid` CSS borders (`2` physical pixels on Retina) with **`0 0 0 0.5px` spread `box-shadow` rings** (`8%–10%` ink Light / `10%–14%` Dark) and GLSL `0.08 * smoothstep(-1.0 - edge, -1.0 + edge, d)` inner tile borders.
> 3. **Calligraphic `TRJN DaVinci Italic` (`132px` `-0.04em`) vs. `Geist Variable` + `22px` 5-Tone Checkerboard Pixel Skies**: Pairs high-contrast Renaissance italic display serifs against DPR-quantized `22px` pixel skies generating **5 seamless sky tones from 3 base colors** via `50%` `2×2` pixel checkerboards — with fixed chrome quantized via `CSS round(down, ..., 22px)`.
> 4. **13-Stop Perceptually Eased Scrims, Alpha-Following Perforated Tickets (`radial-gradient` + `filter: drop-shadow`), Distortion-Free `round 28/R px` FLIP & Asymmetric `90ms / 140ms` Tactile Physics**.

| Swatch | Core Token | Value | Cheval & `/play` Architectural Role |
| :---: | :--- | :--- | :--- |
| ![#00AAFF](./assets/swatches/00aaff.svg) | `--palette-blue` / `--sky-deep` *(+ `#77CCFF` mid)* | `#00AAFF` | Default **Blue Visitor Ink**, 5-tone `22px` pixel-sky deep stop, `/play` `7×7` split-quarter dock tile & hatched Cheval monument |
| ![#000000](./assets/swatches/000000.svg) | `--palette-b100` *(Dark `--palette-b0: #000000`)* | `#000000` | Primary editorial & UI ink (`21:1` AAA on `#FFFFFF`), split `"Book a call"` + `48×48` `-45°` arrow-swap pills, `0.5px` `8%–10%` Retina hairlines |
| ![#F8F8F8](./assets/swatches/f8f8f8.svg) | `--palette-b10` *(+ `#FFFFFF` `--palette-b0` paper)* | `#F8F8F8` | Floating `SiteNav` Cheval Horse pill, `/play` `198×54px` `Mix \| Sky \| Sort` dock, `48×48` Lightbox `×` pill & `#site-menu` drawer |
| ![#FF44AA](./assets/swatches/ff44aa.svg) | `--palette-pink` / `html[data-ink="pink"]` | `#FF44AA` | **Pink Visitor Ink** (`#FF88CC` mid, `#A82D70` link), Taste Note Stamp `#15` (*Sensibility is the craft*) & `--pill-pink` (`#FBE5F2 / #68234D`) |
| ![#FF9900](./assets/swatches/ff9900.svg) | `--palette-orange` / `html[data-ink="orange"]` | `#FF9900` | **Orange Visitor Ink** (`#FFBB66` mid, `#8A5300` link; alongside Green `#44CC88` & Purple `#8800FF`), Stamp `#14` (*The desk*) & dark operator warnings |

---

## Directory Architecture

```text
andreas-vision-precision/
├── FORENSIC_ANALYSIS.md          # Full tech-stack proof, 8-pillar crispness teardown, 334 tokens & site-wide craft inventory
├── PLAY_COMPONENTS_FORENSICS.md  # Exhaustive 11-subsystem DOM, CSS, Three.js SDF GLSL shader, physics & 114-piece /play spec
├── DESIGN.md                     # Authoritative LLM-ready Cheval & /play specification, multi-density tokens & Do/Don't rules
├── AI_PROMPT_KIT.md              # 6 copy-pasteable prompts (System, /play Wall + FLIP, Editorial Sky, Visitor Pass, Studio UI, Base UI Kit)
├── README.md                     # System 04 quickstart, swatch summary & framework integration guide
├── tokens/
│   ├── tokens.css                # Canonical Cheval Light/Dark, [data-density="studio"], 5 [data-ink] themes, 10 --pill-* triads & 0.5px shadows
│   ├── design-tokens.json        # W3C Design Tokens Community Group (DTCG) JSON export
│   ├── tailwind.config.js        # Tailwind CSS v3 bridge preset (for integrating Cheval tokens into Tailwind repos)
│   ├── tailwind-v4-theme.css     # Tailwind CSS v4 @theme bridge
│   ├── cheval-baseui-preset.json # Portable manifest for @andreaskruszakin/cheval + @base-ui/react + Emotion @container + Motion springs
│   └── raw-extracted-tokens.json # Ground-truth 334 Light & Dark CSS variables, typography metrics, physics & all 114 /play pieces
├── inspiration/
│   ├── README.md                 # Annotated visual gallery & optical breakdown of all 20 @2x/@3x Retina captures (01..20)
│   ├── 01-play-infinite-webgl-wall-mix-mode.png .. 10-play-mobile-expandable-nav-drawer.png
│   └── 11-home-hero-pixel-sky-and-davinci-display.png .. 20-notes-sensibility-essay-and-stamp.png
├── index.html                    # 01 · Cheval & Crispness Lab (5-tone pixel sky, 8-pillar A/B toggles, 334 swatches, copyable specimens)
├── inspiration-landing.html      # 02 · Editorial & Pixel-Sky Stage (132px DaVinci hero, Everytake/Cal/Schneider replicas, Pass No. 128)
├── inspiration-dashboard.html    # 03 · /play Spatial Wall & Studio (View A: 1:1 toroidal wall, Mix/Sort & FLIP lightbox; View B: 6-widget sandbox)
├── inspiration-gallery.html      # 04 · Forensic & Retina Archive (20/20 Retina captures, category filters, token chips & <dialog> lightbox)
└── assets/
    ├── swatches/                 # 14x14 GitHub-compatible SVG chips (00aaff, 000000, f8f8f8, ff44aa, ff9900)
    ├── kit.css / kit.js          # Styles, live 8-pillar A/B crispness visualizers, Felt-Tip highlighter & drawers (index.html)
    ├── landing.css / landing.js  # Styles, 22px 5-tone pixel sky, galloping Cheval rig, Studio/Dark replicas & 3D Pass (inspiration-landing.html)
    ├── dashboard.css / dashboard.js # Styles, infinite 2D toroidal pan/throw engine, split-quarter dock & 17-step FLIP (inspiration-dashboard.html)
    └── gallery.css / gallery.js  # Styles, ResizeObserver zero-overlap sticky filter bar & 20-board Retina lightbox (inspiration-gallery.html)
```

---

## Quick Local Preview

All four interactive HTML showcases run **100% build-free and offline-capable** from static files with procedural 5-tone `22px` pixel-sky `<canvas>` engines, articulated 5-part Cheval Horse SVG rigs, toroidal 2D pan/throw physics, 17-keyframe analytic `clip-path` FLIP transitions, and all 20 local Retina PNGs.

Start a static server from the **`design-systems` monorepo root**:

```bash
# From /Users/syed/.gemini/antigravity/scratch/design-systems (or your cloned repo root):
python3 -m http.server 8080
```

Then open in your browser:
- **Monorepo Design Systems Hub**: `http://localhost:8080/index.html`
- **01 · Cheval & Crispness Lab**: `http://localhost:8080/andreas-vision-precision/index.html`
- **02 · Editorial & Pixel-Sky Stage**: `http://localhost:8080/andreas-vision-precision/inspiration-landing.html`
- **03 · `/play` Spatial Wall & Studio**: `http://localhost:8080/andreas-vision-precision/inspiration-dashboard.html`
- **04 · Forensic & Retina Archive (`20 Captures`)**: `http://localhost:8080/andreas-vision-precision/inspiration-gallery.html`

> Use the single-row top `.suite-switcher` bar on any page to jump across all four Andreas.vision surfaces, switch live across all **5 Visitor Inks** (`Blue`, `Orange`, `Pink`, `Green`, `Purple`), toggle **Cheval Light / Dark** appearance, or return to `← All Systems` (`../index.html`).

---

## Integrating Into Your Project

### Option 1: Native Cheval CSS Custom Properties & Container-Query Stage (`tokens/tokens.css`)

Link [`tokens/tokens.css`](./tokens/tokens.css) to inherit Cheval's `0.5px` Retina hairlines, Light & Dark `--palette-b0..b100` ramps, 5 `[data-ink]` accents, 10 `--pill-*` pastel triads, `--scrim-13-stop`, and `.perforated-ticket` masks:

```html
<link rel="stylesheet" href="./tokens/tokens.css">
<link rel="stylesheet" href="./styles/app.css">
```

```css
/* 1. Container-Query Paper-Card Stage Over 22px Pixel Sky */
.cheval-frame {
  container: frame / inline-size;
  --page-max: 1264px;
  --page-margin: clamp(20px, 6.1cqi, 88px);
  --page-gutter: max(var(--page-margin), (100cqi - var(--page-max)) / 2);
  background: var(--palette-b0);
  color: var(--palette-b100);
}

/* 2. True 1-Device-Pixel @2x Retina Card + Asymmetric 90ms/140ms Tactility */
.cheval-card {
  border-radius: var(--radius-card); /* 16px */
  background: var(--surface-card);   /* #FFFFFF Light / #191919 Dark */
  box-shadow: var(--shadow-card);    /* 0 0 0 0.5px 8% ink + subtle elevation */
  transition: box-shadow 140ms ease-out, transform 100ms ease-out;
}
.cheval-card:hover {
  box-shadow: var(--shadow-edge-hover);
  transition-duration: 90ms, 100ms;
}

/* 3. /play 28px Tile Caption with Zero-Mach-Band 13-Stop Eased Scrim */
.play-tile-caption {
  padding: calc(var(--play-tile-size, 320px) * 0.42) 22px 20px;
  background: var(--scrim-13-stop);
  font: 500 16px/1.3 var(--font-site);
  color: #FFFFFF;
}
```

### Option 2: React 19 + `@base-ui/react` + Emotion (Ground-Truth `andreas.vision` Stack)

1. Copy [`tokens/tokens.css`](./tokens/tokens.css) and [`tokens/cheval-baseui-preset.json`](./tokens/cheval-baseui-preset.json) into your Vite / React 19 workspace.
2. Install `@base-ui/react`, `@emotion/react`, `@emotion/styled`, `motion`, and `@hugeicons/react` (`0` `shadcn/ui`, `0` `@radix-ui/*` required).
3. Wrap embedded client UI previews in `data-screen` or `.keeps-blue` so visitor ink switching (`orange`, `pink`, `green`, `purple`) re-inks skies and links without mutating product mockups.

### Option 3: Bridging Cheval Tokens into Tailwind CSS v4 or v3

If your team uses Tailwind CSS alongside Cheval tokens:
- **Tailwind CSS v4**: Import [`tokens/tokens.css`](./tokens/tokens.css) and [`tokens/tailwind-v4-theme.css`](./tokens/tailwind-v4-theme.css) in `globals.css`.
- **Tailwind CSS v3**: Import [`tokens/tokens.css`](./tokens/tokens.css) and register [`tokens/tailwind.config.js`](./tokens/tailwind.config.js) under `presets` in `tailwind.config.js`.

### Option 4: Pre-First-Paint Visitor Ink & Multi-Density Switcher

```ts
export type VisitorInk = 'blue' | 'orange' | 'pink' | 'green' | 'purple';
export type ChevalAppearance = 'light' | 'dark';
export type ChevalDensity = 'default' | 'studio';

export function applyChevalState(
  ink: VisitorInk = 'blue',
  appearance: ChevalAppearance = 'light',
  density: ChevalDensity = 'default',
) {
  const root = document.documentElement;
  if (ink === 'blue') delete root.dataset.ink;
  else root.dataset.ink = ink;
  root.dataset.appearance = appearance;
  root.dataset.density = density;
}
```

---

## Using With AI Coding Agents

1. Drop [`DESIGN.md`](./DESIGN.md), [`PLAY_COMPONENTS_FORENSICS.md`](./PLAY_COMPONENTS_FORENSICS.md), [`tokens/tokens.css`](./tokens/tokens.css), and [`tokens/cheval-baseui-preset.json`](./tokens/cheval-baseui-preset.json) into your repository.
2. Paste **Prompt 1 (Master Cheval Crispness System Prompt)** from [`AI_PROMPT_KIT.md`](./AI_PROMPT_KIT.md) into `.cursorrules`, `CLAUDE.md`, or `AGENTS.md`.
3. Run **Prompts 2–6** (*Infinite 2D `/play` Spatial Gallery with `Mix/Sort` & 17-Step `clip-path` FLIP Lightbox*, *Editorial Portfolio with 5-Tone `22px` Checkerboard Pixel-Sky & Calligraphic Serif*, *Perforated Generative Visitor Pass & Ticket Customizer*, *Multi-Density `[data-density="studio"]` Dark/Light Operator Tool UI*, or *Base UI + `0.5px` Retina Hairline Component Kit*) to generate hardware-pixel-crisp interfaces on the first pass.

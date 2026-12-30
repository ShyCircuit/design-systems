# Design System Starter Blueprint (`_template`)

Use this blueprint whenever you add a new design system to [`syedashaabali/design-systems`](../README.md). Every system in this monorepo is **100% self-contained** inside its own `<system-slug>/` directory—carrying its canonical tokens, AI prompt kit, interactive HTML showcases, and original inspiration reference boards with zero build steps required.

---

## 1. Naming Convention

Choose a descriptive, kebab-case folder slug pairing the **product/brand name** with its **signature aesthetic thesis**:

- `startive-luminous-precision/` — Light-first atmospheric sky-blue SaaS & FinTech system
- `<brand>-<aesthetic-thesis>/` — e.g., `chronos-obsidian-editorial/`, `atelier-warm-swiss/`, `pulse-kinetic-glass/`

> **Important Git Rule:** Never run `git init` inside a `<system-slug>/` subfolder. All design systems are tracked directly by the root repository so every token file, HTML preview, and `.jpg`/`.png` inspiration board remains natively browsable on GitHub and GitHub Pages.

---

## 2. Standard Directory Contract

```text
<system-slug>/
├── DESIGN.md                     # Authoritative specification (philosophy, color ramps, typography, elevation, layout rules, anti-patterns)
├── AI_PROMPT_KIT.md              # Copy-paste system prompts & page-archetype prompts for Cursor, Claude Code, Antigravity & Stitch
├── README.md                     # System overview, visual preview thumbnails, token summary table & framework quickstart
├── tokens/
│   ├── tokens.css                # Canonical CSS Custom Properties (:root variables, semantic tokens, typography, motion)
│   ├── design-tokens.json        # W3C Design Tokens Community Group ($value, $type, $description) export
│   ├── tailwind.config.js        # Drop-in Tailwind CSS v3 preset
│   └── tailwind-v4-theme.css     # Drop-in Tailwind CSS v4 @theme mapping
├── inspiration/
│   ├── README.md                 # Annotated visual gallery of all source reference boards & extracted tokens
│   ├── 01-<board-slug>.jpg       # Numbered original inspiration screenshots / moodboards / style guides
│   └── ...
├── index.html                    # 01 · Interactive Design System & UI Component Laboratory
├── inspiration-landing.html      # 02 · Flagship Marketing / Editorial Showcase (optional or domain-adapted)
├── inspiration-dashboard.html    # 03 · Product Workspace / App Pattern Gallery (optional or domain-adapted)
├── inspiration-gallery.html      # 04 · Interactive Browser Gallery of Original Inspiration Boards
└── assets/
    ├── kit.css / kit.js          # Scoped styles & interactive clipboard/demo scripts
    └── ...
```

---

## 3. Step-by-Step Onboarding Checklist

### Step 1 — Create the System Folder

```bash
# From the monorepo root:
mkdir -p <system-slug>/{tokens,inspiration,assets}
```

### Step 2 — Archive Original Visual References (`inspiration/`)

1. Copy all original screenshots, style guides, and moodboards into `<system-slug>/inspiration/` using sequential two-digit prefixes (`01-...`, `02-...`).
2. Create `<system-slug>/inspiration/README.md` embedding every image (`![Board Title](./01-<board-slug>.jpg)`) alongside notes documenting which color primitives, typographic scales, surface elevations, and layout patterns were extracted from each board.

### Step 3 — Author Canonical Tokens (`tokens/`)

- [ ] **`tokens/tokens.css`**: Define all `:root` primitives and semantic aliases (colors, gradients, font stacks, optical tracking, fluid `clamp()` scale, spacing, radii, shadows, motion curves, and `@media (prefers-reduced-motion: reduce)` fallbacks).
- [ ] **`tokens/design-tokens.json`**: Mirror tokens in W3C DTCG format (`$value`, `$type`, `$description`).
- [ ] **`tokens/tailwind.config.js`** & **`tokens/tailwind-v4-theme.css`**: Provide ready-to-import Tailwind v3 and v4 mappings referencing your CSS custom properties.

### Step 4 — Document Philosophy & AI Guardrails

- [ ] **`DESIGN.md`**: Write an authoritative, LLM-ready design specification detailing aesthetic thesis, surface Z-depth rules, color token usage ratios, typography hierarchy, component anatomy, responsive breakpoints, and explicit **Do / Don't** anti-patterns.
- [ ] **`AI_PROMPT_KIT.md`**: Include a Master System Prompt (`.cursorrules` / `CLAUDE.md` / `AGENTS.md`) plus task-specific prompts (Landing Page, Product App Shell, Pricing/Checkout, Auth).

### Step 5 — Build Interactive HTML Previews & Cross-System Header

- [ ] Keep all HTML previews **100% self-contained and offline-capable** (vanilla CSS/JS + inline SVGs + local `inspiration/` images).
- [ ] Include a `"← All Systems"` link (`href="../index.html"`) in the top `.suite-switcher` bar of every HTML page so visitors can jump cleanly back to the monorepo registry hub.

### Step 6 — Register in the Root Hub

1. Add a new row to the **Design Systems Catalog** table in the root [`../README.md`](../README.md) with palette chips, typeface, preview image, and links to `DESIGN.md`, `AI_PROMPT_KIT.md`, `tokens/`, and `inspiration/`.
2. Add a new system card to the root interactive launcher [`../index.html`](../index.html) so it appears immediately at `http://localhost:8080/` and on GitHub Pages.
3. Verify zero broken links or 404s locally (`python3 -m http.server 8080`).

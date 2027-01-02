# Design Systems Monorepo (`ShyCircuit/design-systems`)

A curated, zero-build monorepo of **production-ready Design Systems**, forensic UI/CSS teardowns, portable `DESIGN.md` specifications, AI coding-agent prompt kits (`AI_PROMPT_KIT.md`), W3C & Tailwind CSS v3/v4 token exports, interactive HTML component laboratories, and archived Retina reference boards.

Every design system lives in its own **self-contained directory** (`./<system-slug>/`) so you can browse the entire collection via GitHub Pages or `python3 -m http.server 8080`, or drop a single system's `DESIGN.md` + `tokens/` straight into any Next.js, Vite, React, Tailwind, Cursor, Claude Code, Antigravity, or Google Stitch project.

---

## Design Systems Catalog

| # | Design System | Domain & Aesthetic | Core Palette | Primary Typeface | Artifacts & Live Surfaces |
| :- | :--- | :--- | :--- | :--- | :--- |
| **01** | **[Startive — Luminous Precision](./startive-luminous-precision/)** | Light-First SaaS, FinTech & Executive Analytics | ![#2076FA](./startive-luminous-precision/assets/swatches/2076fa.svg) `#2076FA`<br>![#010514](./startive-luminous-precision/assets/swatches/010514.svg) `#010514`<br>![#5FB85F](./startive-luminous-precision/assets/swatches/5fb85f.svg) `#5FB85F`<br>![#F83129](./startive-luminous-precision/assets/swatches/f83129.svg) `#F83129`<br>![#F1F6FD](./startive-luminous-precision/assets/swatches/f1f6fd.svg) `#F1F6FD` | `SF Pro Display` | [`DESIGN.md`](./startive-luminous-precision/DESIGN.md) · [`AI_PROMPT_KIT.md`](./startive-luminous-precision/AI_PROMPT_KIT.md)<br>[`tokens/`](./startive-luminous-precision/tokens/) · [`inspiration/ (7 Boards)`](./startive-luminous-precision/inspiration/README.md)<br>[`01 · UI Kit`](./startive-luminous-precision/index.html) · [`02 · Landing`](./startive-luminous-precision/inspiration-landing.html) · [`03 · App`](./startive-luminous-precision/inspiration-dashboard.html) · [`04 · Gallery`](./startive-luminous-precision/inspiration-gallery.html) |
| **02** | **[Agently — Optical Crispness & Brightfield CRM](./agently-precision/)** | Agentic CRM Executive Canvas, 6-Lane Gantt, Hardware-Notch Stage & 4-Look Desktop UI (`0% UI Libs · Bespoke CSS Modules`) | ![#1A1A1A](./agently-precision/assets/swatches/1a1a1a.svg) `#1A1A1A`<br>![#F5F5F4](./agently-precision/assets/swatches/f5f5f4.svg) `#F5F5F4`<br>![#E8BA8A](./agently-precision/assets/swatches/e8ba8a.svg) `#E8BA8A`<br>![#2DFFAB](./agently-precision/assets/swatches/2dffab.svg) `#2DFFAB`<br>![#FF7AB6](./agently-precision/assets/swatches/ff7ab6.svg) `#FF7AB6` | `Inter Variable + Geist Mono` | [`DESIGN.md`](./agently-precision/DESIGN.md) · [`CRM_CANVAS_FORENSICS.md`](./agently-precision/CRM_CANVAS_FORENSICS.md) · [`FORENSIC_ANALYSIS.md`](./agently-precision/FORENSIC_ANALYSIS.md) · [`AI_PROMPT_KIT.md`](./agently-precision/AI_PROMPT_KIT.md)<br>[`tokens/`](./agently-precision/tokens/) · [`inspiration/ (17 Captures)`](./agently-precision/inspiration/README.md)<br>[`01 · Crispness Lab`](./agently-precision/index.html) · [`02 · Stage & Landing`](./agently-precision/inspiration-landing.html) · [`03 · Brightfield CRM & 4 Looks`](./agently-precision/inspiration-dashboard.html) · [`04 · Forensic Gallery (17)`](./agently-precision/inspiration-gallery.html) |
| **03** | **[Better-Vault — Chromatic Editorial & OKLCH Panel Precision](./better-vault-precision/)** | Local-First AI Notebook, Frosted Vault Folders, All 14 Studio Tools, 5-Scene Pixel Onboarding & Dual-Theme Docs (`Panel UI (@base-ui) + shadcn v4 base-nova + kloq + Fumadocs + Bespoke CSS`) | ![#17115C](./better-vault-precision/assets/swatches/17115c.svg) `#17115C`<br>![#2B3CFF](./better-vault-precision/assets/swatches/2b3cff.svg) `#2B3CFF`<br>![#E3E0FF](./better-vault-precision/assets/swatches/e3e0ff.svg) `#E3E0FF`<br>![#CFEBFF](./better-vault-precision/assets/swatches/cfebff.svg) `#CFEBFF`<br>![#0A0A0A](./better-vault-precision/assets/swatches/0a0a0a.svg) `#0A0A0A` | `Gabarito 800 + Geist + Geist Mono` | [`PRODUCT_APP_AND_STUDIO_FORENSICS.md`](./better-vault-precision/PRODUCT_APP_AND_STUDIO_FORENSICS.md) · [`FORENSIC_ANALYSIS.md`](./better-vault-precision/FORENSIC_ANALYSIS.md) · [`DESIGN.md`](./better-vault-precision/DESIGN.md) · [`AI_PROMPT_KIT.md`](./better-vault-precision/AI_PROMPT_KIT.md)<br>[`tokens/`](./better-vault-precision/tokens/) · [`inspiration/ (28 Captures)`](./better-vault-precision/inspiration/README.md)<br>[`01 · Crispness & Panel UI Lab`](./better-vault-precision/index.html) · [`02 · Pixel-Sky & Bento Landing`](./better-vault-precision/inspiration-landing.html) · [`03 · Vault Studio, App & Docs`](./better-vault-precision/inspiration-dashboard.html) · [`04 · Forensic Gallery (28)`](./better-vault-precision/inspiration-gallery.html) |
| **04** | **[Andreas.vision — Cheval Tactile Editorial & /play Spatial Precision](./andreas-vision-precision/)** | 5-Tone `22px` Pixel Sky, Infinite 2D WebGL SDF `/play` Wall (`114` Pieces), 17-Keyframe FLIP Lightbox, Perforated Visitor Pass & Multi-Density Studio UI (`@andreaskruszakin/cheval + @base-ui/react + Three.js SDF + Emotion + Motion`) | ![#00AAFF](./andreas-vision-precision/assets/swatches/00aaff.svg) `#00AAFF`<br>![#000000](./andreas-vision-precision/assets/swatches/000000.svg) `#000000`<br>![#F8F8F8](./andreas-vision-precision/assets/swatches/f8f8f8.svg) `#F8F8F8`<br>![#FF44AA](./andreas-vision-precision/assets/swatches/ff44aa.svg) `#FF44AA`<br>![#FF9900](./andreas-vision-precision/assets/swatches/ff9900.svg) `#FF9900` | `TRJN DaVinci Italic + Geist Variable + Google Sans Code` | [`PLAY_COMPONENTS_FORENSICS.md`](./andreas-vision-precision/PLAY_COMPONENTS_FORENSICS.md) · [`FORENSIC_ANALYSIS.md`](./andreas-vision-precision/FORENSIC_ANALYSIS.md) · [`DESIGN.md`](./andreas-vision-precision/DESIGN.md) · [`AI_PROMPT_KIT.md`](./andreas-vision-precision/AI_PROMPT_KIT.md)<br>[`tokens/`](./andreas-vision-precision/tokens/) · [`inspiration/ (20 Boards)`](./andreas-vision-precision/inspiration/README.md)<br>[`01 · Cheval & Crispness Lab`](./andreas-vision-precision/index.html) · [`02 · Editorial & Pixel-Sky Stage`](./andreas-vision-precision/inspiration-landing.html) · [`03 · /play Spatial Wall & Studio`](./andreas-vision-precision/inspiration-dashboard.html) · [`04 · Forensic & Retina Archive (20)`](./andreas-vision-precision/inspiration-gallery.html) |
| **—** | **[Starter Blueprint (`_template`)](./_template/README.md)** | Reusable Scaffold for New Systems | Customizable | Customizable | [`_template/README.md`](./_template/README.md) |

---

### Featured System `01` — Startive ("Luminous Precision")

[![Startive — Luminous Precision Full Landing Page & Finlo Flash Workspace Overview](./startive-luminous-precision/inspiration/01-full-landing-overview.jpg)](./startive-luminous-precision/)

> **Visual DNA:** Atmospheric sky-blue light beams (`--gradient-hero-mesh`), pure `#FFFFFF` and cool ice (`#F1F6FD`) surface layering, translucent frosted-glass product bezels (`blur(18px) saturate(160%)`), razor-sharp `#010514` obsidian anchors (`20.4:1` AAA contrast), disciplined `#2076FA` Royal Blue focal rationing, and `SF Pro Display` optical typography with tabular financial numerals.  
> **Includes all 7 original reference screenshots:** [`./startive-luminous-precision/inspiration/README.md`](./startive-luminous-precision/inspiration/README.md)

---

### Featured System `02` — Agently ("Optical Crispness & Brightfield CRM")

| Brightfield Agentic CRM Canvas & 6-Lane Gantt (`09`) | MacBook Notch Conic Lamp & Theatrical Hero (`01`) |
| :---: | :---: |
| [![Agently Brightfield CRM Executive Canvas and Gantt Schedule](./agently-precision/inspiration/09-brightfield-crm-canvas-user-focus.jpg)](./agently-precision/inspiration-dashboard.html) | [![Agently Hardware-Notch Conic Lamp Stage Overview](./agently-precision/inspiration/01-hero-and-navigation.png)](./agently-precision/inspiration-landing.html) |

> **Visual & CRM Forensic DNA (`0%` shadcn/ui · `0%` Radix · `100%` Bespoke CSS Modules):** Almost-flush charcoal elevation (`#111111` bezel → `#1A1A1A` `12px` sheet → zero-shadow `#202020` `16px` panels with `inset 0 0 0 1px rgba(255,255,255,0.075)`), **single-box champagne-amber triage focus** (`ONLY` row 1 boxed in `rgba(232,186,138,0.34)` while queued items stay completely flat & unboxed with expressive SVG agent silhouettes + `14×14px` corner app badges), **6-lane `Today` CRM Gantt schedule** (`2:14 pm` cutout-halo playhead, `135°` diagonal future hatch, outside `.tm-beside` labels), 3-col SVG Brain Sankey, `16:10` live-scaled quote/CSV artifacts, fractional Variable `Inter` (`400/510/590`), and 4 desktop Looks (`Graphite`, `Harbor`, `Umber`, `Light`).  
> **Includes dual forensic teardowns & all 17 Retina captures:** [`./agently-precision/CRM_CANVAS_FORENSICS.md`](./agently-precision/CRM_CANVAS_FORENSICS.md) · [`./agently-precision/FORENSIC_ANALYSIS.md`](./agently-precision/FORENSIC_ANALYSIS.md) · [`./agently-precision/inspiration/README.md`](./agently-precision/inspiration/README.md)

---

### Featured System `03` — Better-Vault ("Chromatic Editorial & OKLCH Panel Precision")

| Vault Home 20-Point Frosted-Glass Folders (`15`) | Pixel-Art Night Hero & Paper-Plane Flight (`01`) |
| :---: | :---: |
| [![Better-Vault Vault Home Frosted-Glass Folders and OKLCH Panel UI](./better-vault-precision/inspiration/15-vault-home-frosted-folders-dark.png)](./better-vault-precision/inspiration-dashboard.html) | [![Better-Vault Pixel-Art Night Sky Hero and Paper-Plane Flight](./better-vault-precision/inspiration/01-hero-pixel-sky-and-flight.png)](./better-vault-precision/inspiration-landing.html) |

> **Visual, 14-Studio-Tool & 3-Registry Forensic DNA (`Panel UI (@base-ui/react)` · `shadcn v4 base-nova` · `kloq` · `Fumadocs 16.17.8` · `Bespoke Marketing CSS`):** Voice-separated Dual-World architecture pairing **World A** (`#17115C` Ultramarine editorial ink at `15.8:1` AAA on `#FDFDFD` paper, sub-unit `0.90–1.03` leading in `Gabarito 800`, flat zero-gradient pastel pads `#E3E0FF` / `#CFEBFF` / `#FFE1D6` with bottom-right bleed UI wells, `1.5px` `#CFCBFF` Retina outlines, and `image-rendering: pixelated` `#150F66` night stages) with **World B** (`--frame` vs `16px` `.page-panel` OKLCH Dark `#0A0A0A`/`#111111` & Light `#F6F6F6`/`#FFFFFF`, **20-point `clip-path` frosted-glass folders** with `420ms` spring-lifting sheets, **5-scene `40×25` pixel-wipe onboarding**, **all 14 Studio tools** including `.theme-light` Storybook `Quiz` `#E3E0FF` & `36px` 3D `Flashcards` `#CFEBFF` pads, `#0B0B0B`/`#F2F2EF` isometric 3D `Anatomy` CAD, OKLCH `roughjs` + `Excalifont` `Whiteboard`, `pele` diagrams, `.canvas`, **17-shade recolored Bots + `@kloq` Calendar**, and **20-provider BYOK with `Ollama Ready`**).  
> **Includes dual forensic teardowns & all 28 `@2x`/`@3x` Retina captures:** [`./better-vault-precision/PRODUCT_APP_AND_STUDIO_FORENSICS.md`](./better-vault-precision/PRODUCT_APP_AND_STUDIO_FORENSICS.md) · [`./better-vault-precision/FORENSIC_ANALYSIS.md`](./better-vault-precision/FORENSIC_ANALYSIS.md) · [`./better-vault-precision/DESIGN.md`](./better-vault-precision/DESIGN.md) · [`./better-vault-precision/tokens/panelui-shadcn-preset.json`](./better-vault-precision/tokens/panelui-shadcn-preset.json) · [`./better-vault-precision/inspiration/README.md`](./better-vault-precision/inspiration/README.md)

---

### Featured System `04` — Andreas.vision ("Cheval Tactile Editorial & `/play` Spatial Precision")

| `/play` Infinite 2D WebGL SDF Wall & `Mix / Sort` Dock (`01`) | 5-Tone `22px` Checkerboard Pixel-Sky & `132px` DaVinci Hero (`11`) |
| :---: | :---: |
| [![Andreas.vision /play Infinite 2D WebGL SDF Wall in Mix Mode](./andreas-vision-precision/inspiration/01-play-infinite-webgl-wall-mix-mode.png)](./andreas-vision-precision/inspiration-dashboard.html) | [![Andreas.vision 5-Tone 22px Pixel-Sky Hero and TRJN DaVinci Display](./andreas-vision-precision/inspiration/11-home-hero-pixel-sky-and-davinci-display.png)](./andreas-vision-precision/inspiration-landing.html) |

> **Visual, Cheval & `/play` (`Play v17`) Forensic DNA (`@andreaskruszakin/cheval` · `@base-ui/react` · `Three.js SDF GlWall` · `Emotion @container` · `Motion Springs` · `0%` shadcn / Tailwind):** Hardware-pixel-aware optical engineering pairing **true 1-device-pixel `@2x` Retina `0.5px` spread `box-shadow` hairlines** (`--shadow-edge`, `--shadow-card`, `--shadow-float` + GLSL `smoothstep` `8%` ink inner borders) with **`132px` (`-0.04em`) `TRJN DaVinci Italic`** calligraphic display + **`Geist Variable`** (`16px/24px` prose, `tabular-nums`), **5-tone `22px` integer checkerboard-dithered pixel skies** (`CSS round(down, ..., 22px)` chrome snapping + **5 pre-paint `html[data-ink]` Visitor Inks**: `Blue #00AAFF`, `Orange #FF9900`, `Pink #FF44AA`, `Green #44CC88`, `Purple #8800FF`), **334 Light & Dark variables** powering `[data-density="studio"]` (**Everytake**) and `[data-appearance="dark"]` (**Schneider Electric**), **Perforated `Visitor Pass No. 128`** (`radial-gradient` teeth + alpha-following `filter: drop-shadow()`), and the **11-subsystem `/play` Infinite Spatial Wall** (`114` pieces, `0.12` lerp + `900ms` cubic-out velocity throw, `4%` window parallax, 13-stop perceptually eased scrims, `Mix | 7×7 Split-Quarter Pixel-Sky | Sort` `320ms cubic-bezier(0.34, 1.36, 0.64, 1)` dock, and **17-keyframe analytic `clip-path: inset(... round 28/R px)` FLIP Lightbox**).  
> **Includes dual forensic teardowns & all 20 `@2x`/`@3x` Retina captures:** [`./andreas-vision-precision/PLAY_COMPONENTS_FORENSICS.md`](./andreas-vision-precision/PLAY_COMPONENTS_FORENSICS.md) · [`./andreas-vision-precision/FORENSIC_ANALYSIS.md`](./andreas-vision-precision/FORENSIC_ANALYSIS.md) · [`./andreas-vision-precision/DESIGN.md`](./andreas-vision-precision/DESIGN.md) · [`./andreas-vision-precision/tokens/cheval-baseui-preset.json`](./andreas-vision-precision/tokens/cheval-baseui-preset.json) · [`./andreas-vision-precision/inspiration/README.md`](./andreas-vision-precision/inspiration/README.md)

---

## Repository Architecture & Convention

Each design system follows a strict, predictable folder contract so humans and AI coding agents always know where tokens, rules, prompts, and visual references live:

```text
design-systems/
├── README.md                                   # Master Design Systems Catalog & usage guide
├── index.html                                  # Interactive Design Systems Registry & Browser Launcher
├── .gitignore                                  # OS & editor ignore rules
├── _template/
│   └── README.md                               # Checklist & folder contract for adding future design systems
├── startive-luminous-precision/                # 01 · Startive ("Luminous Precision")
│   ├── DESIGN.md                               # Authoritative specification (philosophy, tokens, hierarchy, anti-patterns)
│   ├── AI_PROMPT_KIT.md                        # Copy-paste system & page prompts for AI coding assistants
│   ├── README.md                               # System quickstart & framework integration guide
│   ├── tokens/                                 # tokens.css, design-tokens.json, tailwind.config.js, tailwind-v4-theme.css
│   ├── inspiration/                            # 01..07-*.jpg original boards + annotated README.md
│   ├── index.html                              # 01 · Interactive UI Kit & Token Laboratory
│   ├── inspiration-landing.html                # 02 · Flagship SaaS Marketing Landing Showcase
│   ├── inspiration-dashboard.html              # 03 · Finlo Flash App Shell & Multi-View Patterns
│   ├── inspiration-gallery.html                # 04 · Interactive Browser Gallery of All 7 Original Boards
│   └── assets/                                 # Self-contained vanilla CSS, JS & SVG palette swatches
├── agently-precision/                          # 02 · Agently ("Optical Crispness & Brightfield CRM")
│   ├── CRM_CANVAS_FORENSICS.md                 # Pixel-level Brightfield CRM, 6-lane Gantt, Brain Sankey & Artifacts blueprint
│   ├── FORENSIC_ANALYSIS.md                    # Live DOM/CSS/bundle forensic teardown & 7-pillar crispness formula
│   ├── DESIGN.md                               # Authoritative specification & A-to-Z component + CRM blueprints
│   ├── AI_PROMPT_KIT.md                        # 8 copy-paste prompts (including Brightfield CRM & Gantt generators)
│   ├── README.md                               # System quickstart, 4-Look theme guide & integration instructions
│   ├── tokens/
│   │   ├── tokens.css                          # Canonical :root, [data-look] & --crm-* / --gantt-* custom properties
│   │   ├── design-tokens.json                  # W3C DTCG JSON export
│   │   ├── tailwind.config.js                  # Tailwind CSS v3 preset
│   │   ├── tailwind-v4-theme.css               # Tailwind CSS v4 @theme block
│   │   ├── shadcn-bridge.css                   # Optional drop-in bridge mapping Agently crispness onto shadcn variables
│   │   ├── crm-extracted-tokens.json           # Ground-truth Brightfield CRM & Gantt DOM/Shadow-DOM extraction
│   │   └── raw-extracted-tokens.json           # Ground-truth marketing stage DOM/stylesheet extraction
│   ├── inspiration/
│   │   ├── README.md                           # Annotated gallery of all 17 Retina captures (01..08 Stage + 09..17 CRM)
│   │   ├── 01-hero-and-navigation.png .. 08-mobile-responsive-hero.png
│   │   ├── 09-brightfield-crm-canvas-user-focus.jpg
│   │   └── 10-crm-canvas-gantt-full.png .. 17-crm-marketplace-sales-team-builder.png
│   ├── index.html                              # 01 · Interactive 7-Pillar Crispness Lab & Brightfield CRM Primitives
│   ├── inspiration-landing.html                # 02 · Agently Hardware-Notch Stage & Embedded 1:1 Brightfield CRM Hero
│   ├── inspiration-dashboard.html              # 03 · 1:1 Brightfield CRM Canvas, 6-Lane Gantt, Brain, Browser & 4 Looks
│   ├── inspiration-gallery.html                # 04 · Interactive Browser Gallery of All 17 Forensic & CRM Captures
│   └── assets/                                 # Self-contained vanilla CSS, JS & SVG palette swatches
├── better-vault-precision/                     # 03 · Better-Vault ("Chromatic Editorial & OKLCH Panel Precision")
│   ├── PRODUCT_APP_AND_STUDIO_FORENSICS.md     # Vault Home folders, 5-scene pixel onboarding, all 14 Studio tools, Bots & BYOK
│   ├── FORENSIC_ANALYSIS.md                    # Live Playwright + OSS marketing/docs teardown & 3-registry verdict
│   ├── DESIGN.md                               # Dual-World crispness specification & A-to-Z component + Studio blueprints
│   ├── AI_PROMPT_KIT.md                        # 8 copy-paste prompts (Dual-World, Bento, Vault Home, All 14 Studio Tools)
│   ├── README.md                               # System quickstart, Dual-World guide & registry integration
│   ├── tokens/
│   │   ├── tokens.css                          # Canonical World A (.marketing), World B OKLCH, Vault folders & 14 Studio tokens
│   │   ├── design-tokens.json                  # W3C DTCG JSON export
│   │   ├── tailwind.config.js                  # Tailwind CSS v3 preset
│   │   ├── tailwind-v4-theme.css               # Tailwind CSS v4 @theme block
│   │   ├── panelui-shadcn-preset.json          # Portable components.json (@panelui, shadcn base-nova, @kloq, Hugeicons)
│   │   ├── studio-app-extracted-tokens.json    # Ground-truth Vault Home, 5-scene onboarding & 14-Studio-tool extraction
│   │   └── raw-extracted-tokens.json           # Ground-truth marketing stage & Fumadocs computed-style extraction
│   ├── inspiration/
│   │   ├── README.md                           # Annotated gallery of all 28 @2x/@3x Retina captures (01..14 Site + 15..28 App)
│   │   └── 01-hero-pixel-sky-and-flight.png .. 28-privacy-sticky-target-toc.png
│   ├── index.html                              # 01 · Interactive Crispness, Frosted Folders & 14-Studio Component Lab
│   ├── inspiration-landing.html                # 02 · Pixel-Sky Night Hero, 3-Pane Vault Stage & Chromatic Bento
│   ├── inspiration-dashboard.html              # 03 · 7-Screen Vault Home, All 14 Studio Tools, Bots, BYOK & Fumadocs
│   ├── inspiration-gallery.html                # 04 · Interactive Browser Gallery of All 28 Forensic & Retina Captures
│   └── assets/                                 # Self-contained vanilla CSS, JS & SVG palette swatches
└── andreas-vision-precision/                   # 04 · Andreas.vision ("Cheval Tactile Editorial & /play Spatial Precision")
    ├── PLAY_COMPONENTS_FORENSICS.md            # Exhaustive 11-subsystem, GLSL SDF, FLIP & 114-piece /play (Play v17) blueprint
    ├── FORENSIC_ANALYSIS.md                    # Live bundle/Emotion/Base UI teardown & 8-pillar crispness formula
    ├── DESIGN.md                               # Authoritative Cheval multi-density, 5-Ink pixel-sky & /play specification
    ├── AI_PROMPT_KIT.md                        # 6 copy-paste prompts (Cheval Crispness, /play Wall & FLIP, Pixel Sky, Visitor Pass)
    ├── README.md                               # System quickstart, 5-Visitor-Ink guide & framework integration
    ├── tokens/
    │   ├── tokens.css                          # Canonical Cheval Light/Dark (334 vars), 5 [data-ink] themes, 0.5px & /play tokens
    │   ├── design-tokens.json                  # W3C DTCG JSON export
    │   ├── tailwind.config.js                  # Tailwind CSS v3 preset
    │   ├── tailwind-v4-theme.css               # Tailwind CSS v4 @theme block
    │   ├── cheval-baseui-preset.json           # Portable Cheval + @base-ui/react + Emotion @container + Motion springs manifest
    │   └── raw-extracted-tokens.json           # Ground-truth 334 Light/Dark CSS variables, 5 Visitor Inks & physics extraction
    ├── inspiration/
    │   ├── README.md                           # Annotated gallery of all 20 @2x/@3x Retina captures (01..10 /play + 11..20 Site)
    │   └── 01-play-infinite-webgl-wall-mix-mode.png .. 20-notes-sensibility-essay-and-stamp.png
    ├── index.html                              # 01 · Interactive Cheval Crispness, 5-Ink Pixel-Sky & /play Component Lab
    ├── inspiration-landing.html                # 02 · 5-Tone 22px Pixel-Sky Hero, Everytake/Cal/Schneider Stage & Pass No. 128
    ├── inspiration-dashboard.html              # 03 · 1:1 /play Infinite Spatial Wall (Mix/Sort, FLIP Lightbox) & Piece Sandbox
    ├── inspiration-gallery.html                # 04 · Interactive Browser Archive of All 20 Forensic & Retina Captures
    └── assets/                                 # Self-contained vanilla CSS, JS & SVG palette swatches
```

---

## Running Locally & Deploying via GitHub Pages

No Node.js build step, bundler, or external runtime dependency is needed—every interactive preview and the root registry launcher run natively as static HTML/CSS/JS.

### Local Preview Server

```bash
git clone https://github.com/ShyCircuit/design-systems.git
cd design-systems
python3 -m http.server 8080
```

Open **`http://localhost:8080/`** to launch the **Design Systems Registry**, click live color chips to copy HEX tokens, preview the original reference boards across Startive, Agently, Better-Vault, and Andreas.vision, and launch into any system's Component Lab, Landing Showcase, `/play` / CRM / Studio Workspace, or Inspiration Gallery.

### GitHub Pages Deployment

1. Open **Settings → Pages** in `ShyCircuit/design-systems`.
2. Under **Build and deployment**, select **Deploy from a branch** → Branch: **`main`**, Folder: **`/ (root)`**.
3. Save—GitHub Pages will serve the root [`index.html`](./index.html) Design Systems Registry directly at `https://shycircuit.github.io/design-systems/`.

---

## Using Any System With AI Coding Agents

Every system ships an LLM-ready `DESIGN.md` and `AI_PROMPT_KIT.md` designed to eliminate generic AI UI drift:

1. Copy `<system-slug>/DESIGN.md` and `<system-slug>/tokens/` into your application repository.
2. Paste **Prompt 1 (Master System Prompt)** from `<system-slug>/AI_PROMPT_KIT.md` into `.cursorrules`, `CLAUDE.md`, `AGENTS.md`, or your Antigravity workspace instructions.
3. Use the specialized page prompts (Marketing Homepage, Brightfield Agentic CRM & 6-Lane Gantt Dashboard, CRM Knowledge Sankey & Scaled Artifacts, 3-Column Documentation Shell, Subgrid Pricing, or `shadcn/ui` Crispness Upgrade) to generate production UI faithful to the exact token architecture.

---

## Adding a New Design System

Ready to archive and codify system `05`, `06`, and beyond? Follow the starter guide in **[`./_template/README.md`](./_template/README.md)**:

1. Create a new kebab-case directory (`./<brand>-<aesthetic-slug>/`)—**never** initialize a nested `.git` inside a system subfolder.
2. Archive original reference screenshots in `./<system-slug>/inspiration/` with an annotated `README.md`.
3. Add `DESIGN.md`, `AI_PROMPT_KIT.md`, `tokens/`, and interactive HTML previews (including a `"← All Systems"` link to `../index.html` in the top switcher bar).
4. Register the new system in the **Catalog Table** above and add a gallery card in [`./index.html`](./index.html).

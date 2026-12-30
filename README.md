# Design Systems Monorepo (`ShyCircuit/design-systems`)

A curated, zero-build monorepo of **production-ready Design Systems**, forensic UI/CSS teardowns, portable `DESIGN.md` specifications, AI coding-agent prompt kits (`AI_PROMPT_KIT.md`), W3C & Tailwind CSS v3/v4 token exports, interactive HTML component laboratories, and archived Retina reference boards.

Every design system lives in its own **self-contained directory** (`./<system-slug>/`) so you can browse the entire collection via GitHub Pages or `python3 -m http.server 8080`, or drop a single system's `DESIGN.md` + `tokens/` straight into any Next.js, Vite, React, Tailwind, Cursor, Claude Code, Antigravity, or Google Stitch project.

---

## Design Systems Catalog

| # | Design System | Domain & Aesthetic | Core Palette | Primary Typeface | Artifacts & Live Surfaces |
| :- | :--- | :--- | :--- | :--- | :--- |
| **01** | **[Startive — Luminous Precision](./startive-luminous-precision/)** | Light-First SaaS, FinTech & Executive Analytics | ![#2076FA](./startive-luminous-precision/assets/swatches/2076fa.svg) `#2076FA`<br>![#010514](./startive-luminous-precision/assets/swatches/010514.svg) `#010514`<br>![#5FB85F](./startive-luminous-precision/assets/swatches/5fb85f.svg) `#5FB85F`<br>![#F83129](./startive-luminous-precision/assets/swatches/f83129.svg) `#F83129`<br>![#F1F6FD](./startive-luminous-precision/assets/swatches/f1f6fd.svg) `#F1F6FD` | `SF Pro Display` | [`DESIGN.md`](./startive-luminous-precision/DESIGN.md) · [`AI_PROMPT_KIT.md`](./startive-luminous-precision/AI_PROMPT_KIT.md)<br>[`tokens/`](./startive-luminous-precision/tokens/) · [`inspiration/ (7 Boards)`](./startive-luminous-precision/inspiration/README.md)<br>[`01 · UI Kit`](./startive-luminous-precision/index.html) · [`02 · Landing`](./startive-luminous-precision/inspiration-landing.html) · [`03 · App`](./startive-luminous-precision/inspiration-dashboard.html) · [`04 · Gallery`](./startive-luminous-precision/inspiration-gallery.html) |
| **02** | **[Agently — Optical Crispness & Notch Stage](./agently-precision/)** | Dark-First AI Agent OS, Hardware-Notch Stage & 4-Look Desktop UI (`0% UI Libs · Bespoke CSS Modules`) | ![#1A1A1A](./agently-precision/assets/swatches/1a1a1a.svg) `#1A1A1A`<br>![#F5F5F4](./agently-precision/assets/swatches/f5f5f4.svg) `#F5F5F4`<br>![#E8BA8A](./agently-precision/assets/swatches/e8ba8a.svg) `#E8BA8A`<br>![#2DFFAB](./agently-precision/assets/swatches/2dffab.svg) `#2DFFAB`<br>![#FF7AB6](./agently-precision/assets/swatches/ff7ab6.svg) `#FF7AB6` | `Inter Variable + Geist Mono` | [`DESIGN.md`](./agently-precision/DESIGN.md) · [`FORENSIC_ANALYSIS.md`](./agently-precision/FORENSIC_ANALYSIS.md) · [`AI_PROMPT_KIT.md`](./agently-precision/AI_PROMPT_KIT.md)<br>[`tokens/`](./agently-precision/tokens/) · [`inspiration/ (8 Boards)`](./agently-precision/inspiration/README.md)<br>[`01 · Crispness Lab`](./agently-precision/index.html) · [`02 · Stage & Landing`](./agently-precision/inspiration-landing.html) · [`03 · App & 4 Looks`](./agently-precision/inspiration-dashboard.html) · [`04 · Forensic Gallery`](./agently-precision/inspiration-gallery.html) |
| **—** | **[Starter Blueprint (`_template`)](./_template/README.md)** | Reusable Scaffold for New Systems | Customizable | Customizable | [`_template/README.md`](./_template/README.md) |

---

### Featured System `01` — Startive ("Luminous Precision")

[![Startive — Luminous Precision Full Landing Page & Finlo Flash Workspace Overview](./startive-luminous-precision/inspiration/01-full-landing-overview.jpg)](./startive-luminous-precision/)

> **Visual DNA:** Atmospheric sky-blue light beams (`--gradient-hero-mesh`), pure `#FFFFFF` and cool ice (`#F1F6FD`) surface layering, translucent frosted-glass product bezels (`blur(18px) saturate(160%)`), razor-sharp `#010514` obsidian anchors (`20.4:1` AAA contrast), disciplined `#2076FA` Royal Blue focal rationing, and `SF Pro Display` optical typography with tabular financial numerals.  
> **Includes all 7 original reference screenshots:** [`./startive-luminous-precision/inspiration/README.md`](./startive-luminous-precision/inspiration/README.md)

---

### Featured System `02` — Agently ("Optical Crispness & Notch Stage")

[![Agently — Optical Crispness & Hardware-Notch Stage Overview](./agently-precision/inspiration/01-hero-and-navigation.png)](./agently-precision/)

> **Visual & Forensic DNA (`0%` shadcn/ui · `0%` Radix · `100%` Bespoke CSS Modules):** Anti-halation warm chalk `#F5F5F4` (`15.1:1` AAA) on `#1A1A1A` charcoal, subpixel `inset 0 0 0 1px` & Retina `0.5px` alpha hairline rings (zero blurry CSS border seams), strict concentric radius math (`28px` `#202020` Bento cards → `20px` `#111111` recessed wells; `22px` frosted tray → `14px` rows), physical `#000000` MacBook hardware-notch conic stage lighting + `0.055` SVG film grain, fractional Variable `Inter` weights (`400/500/510/590/600`) with linear negative tracking (`-0.05em` → `-0.01em`), champagne-amber `#E8BA8A` human-approval signals, OKLab 4-radial app squircles, and 4 built-in desktop Looks (`Graphite`, `Harbor`, `Umber`, `Light`).  
> **Includes full live DOM/CSS forensic teardown & 8 Retina captures:** [`./agently-precision/FORENSIC_ANALYSIS.md`](./agently-precision/FORENSIC_ANALYSIS.md) · [`./agently-precision/inspiration/README.md`](./agently-precision/inspiration/README.md)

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
└── agently-precision/                          # 02 · Agently ("Optical Crispness & Notch Stage")
    ├── FORENSIC_ANALYSIS.md                    # Live DOM/CSS/bundle forensic teardown & 7-pillar crispness formula
    ├── DESIGN.md                               # Authoritative specification & A-to-Z component blueprints
    ├── AI_PROMPT_KIT.md                        # 6 copy-paste prompts (including shadcn/ui -> Agently crispness upgrade)
    ├── README.md                               # System quickstart, 4-Look theme guide & integration instructions
    ├── tokens/
    │   ├── tokens.css                          # Canonical :root & [data-look] custom properties (Graphite/Harbor/Umber/Light)
    │   ├── design-tokens.json                  # W3C DTCG JSON export
    │   ├── tailwind.config.js                  # Tailwind CSS v3 preset
    │   ├── tailwind-v4-theme.css               # Tailwind CSS v4 @theme block
    │   ├── shadcn-bridge.css                   # Optional drop-in bridge mapping Agently crispness onto shadcn variables
    │   └── raw-extracted-tokens.json           # Ground-truth live DOM/stylesheet forensic extraction
    ├── inspiration/
    │   ├── README.md                           # Annotated gallery of all 8 @2x/@3x Retina captures
    │   ├── 01-hero-and-navigation.png
    │   ├── 02-mega-menu-and-app-workspace.png
    │   ├── 03-needs-you-focus-stage.png
    │   ├── 04-company-memory-3d-graph.png
    │   ├── 05-bento-capabilities-grid.png
    │   ├── 06-changelog-and-inverted-quote.png
    │   ├── 07-aurora-cta-and-faq-accordion.png
    │   └── 08-mobile-responsive-hero.png
    ├── index.html                              # 01 · Interactive 7-Pillar Crispness Deconstructor & Component Lab
    ├── inspiration-landing.html                # 02 · Agently Hardware-Notch Theatrical Stage & Marketing Showcase
    ├── inspiration-dashboard.html              # 03 · Native macOS Workspace, 4-Look Studio & 3-Col Docs Shell
    ├── inspiration-gallery.html                # 04 · Interactive Browser Gallery of All 8 Forensic Retina Captures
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

Open **`http://localhost:8080/`** to launch the **Design Systems Registry**, click live color chips to copy HEX tokens, preview the original reference boards across both Startive and Agently, and launch into any system's Component Lab, Landing Showcase, App Workspace, or Inspiration Gallery.

### GitHub Pages Deployment

1. Open **Settings → Pages** in `ShyCircuit/design-systems`.
2. Under **Build and deployment**, select **Deploy from a branch** → Branch: **`main`**, Folder: **`/ (root)`**.
3. Save—GitHub Pages will serve the root [`index.html`](./index.html) Design Systems Registry directly at `https://shycircuit.github.io/design-systems/`.

---

## Using Any System With AI Coding Agents

Every system ships an LLM-ready `DESIGN.md` and `AI_PROMPT_KIT.md` designed to eliminate generic AI UI drift:

1. Copy `<system-slug>/DESIGN.md` and `<system-slug>/tokens/` into your application repository.
2. Paste **Prompt 1 (Master System Prompt)** from `<system-slug>/AI_PROMPT_KIT.md` into `.cursorrules`, `CLAUDE.md`, `AGENTS.md`, or your Antigravity workspace instructions.
3. Use the specialized page prompts (Marketing Homepage, Desktop/SaaS App Workspace, 3-Column Documentation Shell, Subgrid Pricing, or `shadcn/ui` Crispness Upgrade) to generate production UI faithful to the exact token architecture.

---

## Adding a New Design System

Ready to archive and codify system `03`, `04`, and beyond? Follow the starter guide in **[`./_template/README.md`](./_template/README.md)**:

1. Create a new kebab-case directory (`./<brand>-<aesthetic-slug>/`)—**never** initialize a nested `.git` inside a system subfolder.
2. Archive original reference screenshots in `./<system-slug>/inspiration/` with an annotated `README.md`.
3. Add `DESIGN.md`, `AI_PROMPT_KIT.md`, `tokens/`, and interactive HTML previews (including a `"← All Systems"` link to `../index.html` in the top switcher bar).
4. Register the new system in the **Catalog Table** above and add a gallery card in [`./index.html`](./index.html).

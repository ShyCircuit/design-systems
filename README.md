# Design Systems Monorepo (`syedashaabali/design-systems`)

A curated, zero-build monorepo of **production-ready Design Systems**, portable `DESIGN.md` specifications, AI coding-agent prompt kits (`AI_PROMPT_KIT.md`), W3C & Tailwind CSS v3/v4 token exports, interactive HTML component laboratories, and archived visual reference boards.

Every design system lives in its own **self-contained directory** (`./<system-slug>/`) so you can browse the entire collection via GitHub Pages or `python3 -m http.server 8080`, or drop a single system's `DESIGN.md` + `tokens/` straight into any Next.js, Vite, React, Tailwind, Cursor, Claude Code, Antigravity, or Google Stitch project.

---

## Design Systems Catalog

| # | Design System | Domain & Aesthetic | Core Palette | Primary Typeface | Artifacts & Live Surfaces |
| :- | :--- | :--- | :--- | :--- | :--- |
| **01** | **[Startive — Luminous Precision](./startive-luminous-precision/)** | Light-First SaaS, FinTech & Executive Analytics | ![#2076FA](./startive-luminous-precision/assets/swatches/2076fa.svg) `#2076FA`<br>![#010514](./startive-luminous-precision/assets/swatches/010514.svg) `#010514`<br>![#5FB85F](./startive-luminous-precision/assets/swatches/5fb85f.svg) `#5FB85F`<br>![#F83129](./startive-luminous-precision/assets/swatches/f83129.svg) `#F83129`<br>![#F1F6FD](./startive-luminous-precision/assets/swatches/f1f6fd.svg) `#F1F6FD` | `SF Pro Display` | [`DESIGN.md`](./startive-luminous-precision/DESIGN.md) · [`AI_PROMPT_KIT.md`](./startive-luminous-precision/AI_PROMPT_KIT.md)<br>[`tokens/`](./startive-luminous-precision/tokens/) · [`inspiration/ (7 Boards)`](./startive-luminous-precision/inspiration/README.md)<br>[`01 · UI Kit`](./startive-luminous-precision/index.html) · [`02 · Landing`](./startive-luminous-precision/inspiration-landing.html) · [`03 · App`](./startive-luminous-precision/inspiration-dashboard.html) · [`04 · Gallery`](./startive-luminous-precision/inspiration-gallery.html) |
| **—** | **[Starter Blueprint (`_template`)](./_template/README.md)** | Reusable Scaffold for New Systems | Customizable | Customizable | [`_template/README.md`](./_template/README.md) |

### Featured System `01` — Startive ("Luminous Precision")

[![Startive — Luminous Precision Full Landing Page & Finlo Flash Workspace Overview](./startive-luminous-precision/inspiration/01-full-landing-overview.jpg)](./startive-luminous-precision/)

> **Visual DNA:** Atmospheric sky-blue light beams (`--gradient-hero-mesh`), pure `#FFFFFF` and cool ice (`#F1F6FD`) surface layering, translucent frosted-glass product bezels (`blur(18px) saturate(160%)`), razor-sharp `#010514` obsidian anchors (`20.4:1` AAA contrast), disciplined `#2076FA` Royal Blue focal rationing, and `SF Pro Display` optical typography with tabular financial numerals.  
> **Includes all 7 original reference screenshots:** [`./startive-luminous-precision/inspiration/README.md`](./startive-luminous-precision/inspiration/README.md)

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
└── startive-luminous-precision/                # 01 · Startive ("Luminous Precision")
    ├── DESIGN.md                               # Authoritative specification (philosophy, tokens, hierarchy, anti-patterns)
    ├── AI_PROMPT_KIT.md                        # Copy-paste system & page prompts for AI coding assistants
    ├── README.md                               # System quickstart & framework integration guide
    ├── tokens/
    │   ├── tokens.css                          # Canonical CSS Custom Properties (:root variables)
    │   ├── design-tokens.json                  # W3C DTCG JSON export ($value, $type, $description)
    │   ├── tailwind.config.js                  # Tailwind CSS v3 preset
    │   └── tailwind-v4-theme.css               # Tailwind CSS v4 @theme block
    ├── inspiration/
    │   ├── README.md                           # Annotated gallery of all 7 original reference screenshots
    │   ├── 01-full-landing-overview.jpg
    │   ├── 02-angled-collage-ux-problem.jpg
    │   ├── 03-desktop-mobile-responsive.jpg
    │   ├── 04-hardware-presentation.jpg
    │   ├── 05-bento-testimonials-faq-detail.jpg
    │   ├── 06-oripio-official-style-guide.jpg
    │   └── 07-editorial-closing-cta.jpg
    ├── index.html                              # 01 · Interactive UI Kit & Token Laboratory
    ├── inspiration-landing.html                # 02 · Flagship SaaS Marketing Landing Showcase
    ├── inspiration-dashboard.html              # 03 · Finlo Flash App Shell & Multi-View Patterns
    ├── inspiration-gallery.html                # 04 · Interactive Browser Gallery of All 7 Original Boards
    └── assets/                                 # Self-contained vanilla CSS & JS for interactive showcases
```

---

## Running Locally & Deploying via GitHub Pages

No Node.js build step, bundler, or external runtime dependency is needed—every interactive preview and the root registry launcher run natively as static HTML/CSS/JS.

### Local Preview Server

```bash
git clone https://github.com/syedashaabali/design-systems.git
cd design-systems
python3 -m http.server 8080
```

Open **`http://localhost:8080/`** to launch the **Design Systems Registry**, click live color chips to copy HEX tokens, preview the original reference boards, and launch into any system's UI Kit, Landing Showcase, App Workspace, or Inspiration Gallery.

### GitHub Pages Deployment

1. Open **Settings → Pages** in `syedashaabali/design-systems`.
2. Under **Build and deployment**, select **Deploy from a branch** → Branch: **`main`**, Folder: **`/ (root)`**.
3. Save—GitHub Pages will serve the root [`index.html`](./index.html) Design Systems Registry directly at `https://syedashaabali.github.io/design-systems/`.

---

## Using Any System With AI Coding Agents

Every system ships an LLM-ready `DESIGN.md` and `AI_PROMPT_KIT.md` designed to eliminate generic AI UI drift:

1. Copy `<system-slug>/DESIGN.md` and `<system-slug>/tokens/` into your application repository.
2. Paste **Prompt 1 (Master System Prompt)** from `<system-slug>/AI_PROMPT_KIT.md` into `.cursorrules`, `CLAUDE.md`, `AGENTS.md`, or your Antigravity workspace instructions.
3. Use the specialized page prompts (Marketing Homepage, SaaS Dashboard, Pricing & FAQ, Auth & Onboarding) to generate production UI faithful to the exact token architecture.

---

## Adding a New Design System

Ready to archive and codify system `02`, `03`, and beyond? Follow the starter guide in **[`./_template/README.md`](./_template/README.md)**:

1. Create a new kebab-case directory (`./<brand>-<aesthetic-slug>/`)—**never** initialize a nested `.git` inside a system subfolder.
2. Archive original reference screenshots in `./<system-slug>/inspiration/` with an annotated `README.md`.
3. Add `DESIGN.md`, `AI_PROMPT_KIT.md`, `tokens/`, and interactive HTML previews (including a `"← All Systems"` link to `../index.html` in the top switcher bar).
4. Register the new system in the **Catalog Table** above and add a gallery card in [`./index.html`](./index.html).

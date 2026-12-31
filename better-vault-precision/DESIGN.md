# Better-Vault Design System — "Ultramarine Chromatic Editorial & Achromatic OKLCH Panel Precision"

> **System `03` (`better-vault-precision`) — Authoritative Design System & Optical Crispness Specification**  
> **Forensic Source:** [`https://www.better-vault.dev/`](https://www.better-vault.dev/) (`v0.15.0`) cross-verified against [`github.com/better-vault/better-vault`](https://github.com/better-vault/better-vault) (`MIT`)  
> **Companion Artifacts:** [`./FORENSIC_ANALYSIS.md`](./FORENSIC_ANALYSIS.md) · [`./AI_PROMPT_KIT.md`](./AI_PROMPT_KIT.md) · [`./tokens/tokens.css`](./tokens/tokens.css) · [`./tokens/panelui-shadcn-preset.json`](./tokens/panelui-shadcn-preset.json) · [`./inspiration/README.md`](./inspiration/README.md)  
> **Interactive Surfaces:** [`./index.html`](./index.html) (`01 · Lab`) · [`./inspiration-landing.html`](./inspiration-landing.html) (`02 · Landing`) · [`./inspiration-dashboard.html`](./inspiration-dashboard.html) (`03 · Studio, App & Docs`) · [`./inspiration-gallery.html`](./inspiration-gallery.html) (`04 · Retina Boards`)

---

## 1. Dual-World Aesthetic Thesis & The 3-Registry Component Library Verdict

### 1.1 Dual-World Aesthetic Thesis ("Ultramarine Chromatic Editorial & Achromatic OKLCH Panel Precision")

Most AI and knowledge tools commit one of two design mistakes: either they paint their workspace with decorative marketing gradients that fatigue long-form reading, or they ship a sterile monochrome marketing page that feels indistinguishable from boilerplate UI templates.

**Better-Vault (`better-vault-precision`)** solves this by splitting its architecture into **two deliberately distinct, harmonically linked visual worlds**:

1. **World A — Marketing Storytelling (`.marketing`, pinned to `color-scheme: light`)**:
   - **Warm Cotton Paper & Ultramarine Editorial Ink**: Instead of harsh `#000000` on `#FFFFFF` (`21:1` halation glare), editorial pages rest on `#FDFDFD` (`--color-ground`) stamped with **Deep Bird Indigo `#17115C`** (`--color-bird-indigo`, `15.8:1` AAA contrast) set in compact, high-impact **`Gabarito 800`** at sub-unit leading (`0.90–1.03`).
   - **Flat Chromatic Pastel Pads + Voice-Separated White UI Wells**: Feature Bento cards (`27px` radius), Pricing tiers (`30px`), and overhanging `1320px` stages (`33px`) use **five pure, flat pastel grounds** (`#E3E0FF` Lilac, `#CFEBFF` Sky, `#E6F8FF` Ice, `#FFE1D6` Peach, `#CDF6FF` Bird-Ice) with **`0%` background gradients and `0%` outer borders**. Whenever an embedded product replica appears inside a pad, it sits in a crisp `#FFFFFF` well that **bleeds flush out the bottom-right corner** (`border-radius: 21px 0 0 0` or `18px 0 0 0`) and switches its text ink to neutral **`#111111`** (`--color-ink`, `18.8:1` AAA) — letting the eye distinguish *marketing editorial voice* (`#17115C`) from *live product UI* (`#111111`) instantaneously.
   - **Pixel-Art Twilight Stages & Rigged Mascot Storytelling**: The Hero and Footer open onto `#150F66` / `#0E0A47` dithered pixel-art night landscapes (`image-rendering: pixelated`) populated by `Nib` (the blue-cyan vault crow) and helper bots (`Juniper`, `Scholar`, `Podcaster`), where flying paper sheets carry `Geist Mono` memory states (`reading → linking → remembered`) directly into the local vault.

2. **World B — Product App & Documentation (`Panel UI` Workspace & `Fumadocs` `/docs`, Dark & Light Modes)**:
   - **Zero-Chroma Perceptual OKLCH Chrome**: Once inside the product app or `/docs`, expressive pastel pads give way to **100% achromatic (`chroma = 0`) perceptual OKLCH steps** (`oklch(0.145 0 0)` `#0A0A0A` → `#101010` → `#111111` → `#171717` → `#262626` in Dark mode; `oklch(1 0 0)` `#FFFFFF` → `#FAFAFA` → `#F6F6F6` → `#F5F5F5` → `#E5E5E5` in Light mode).
   - **Content-First Quietude with Optional OKLCH Accents**: Because every structural surface, border (`oklch(1 0 0 / 10%)` Dark / `#E5E5E5` Light), and default primary CTA (`#E5E5E5` Dark / `#171717` Light) has zero hue bias, user artifacts — cited PDF passages, Studio flashcards, dual-host audio waveforms, force-directed knowledge graphs, Shiki code blocks, and 7 optional user `[data-accent]` themes (`blue`, `violet`, `teal`, `green`, `amber`, `orange`, `rose`) — command effortless optical focus.

---

### 1.2 The Definitive 3-Registry Component Library & Stack Verdict

Cross-verifying live Playwright DOM/CSS measurements on `https://www.better-vault.dev/` against the open-source codebase (`AGENTS.md`, `components.json`, `site/`, `components/panelui/`, `components/ui/`, `components/kloq/`) yields an exact architectural breakdown across all three product surfaces:

| Surface | UI Component Strategy | Concrete DOM, Registry & Package Fingerprint |
| :--- | :--- | :--- |
| **1. Marketing Pages** (`/`, `/pricing`, `/plugins`, `/download`, `/vs/*`, `/privacy`) | **100% Bespoke Semantic HTML & Hand-Authored CSS** (`site.css`, `landing.css`, `pages.css`, `marketing-tokens.css` — 1,327 lines) | **`0` `data-slot`**, **`0` `data-radix-*`**, and **`0` `data-base-ui-*`** nodes on `/`. Interactive patterns run on zero-JS native HTML/CSS: `<details class="site-nav-menu">` mobile nav, `<details>` inside `.site-faq`, hidden `<input type="radio" name="footer-system">` OS installer tabs, and CSS `:has(:target)` sticky legal TOCs. *(Only `site/components/panelui/button.tsx` is vendored from Panel UI).* |
| **2. Product App — Primary Registry** (`components/panelui/`) | **`Panel UI` (`@panelui`: `https://panelui.dev/r/web/{name}.json`)** | **26 vendored components** (`button`, `button-group`, `canvas`, `card`, `command`, `dialog`, `input`, `label`, `menu`, `message`, `model-picker`, `prompt`, `rolling-number`, `select`, `sheet`, `soundwave`, `spinner`, `switch`, `tabs`, `textarea`, `toolbar`, `tooltip`, `usage`) built on **`@base-ui/react` `^1.9.0`** + **`tailwind-variants` `^3.3.1`**. |
| **3. Product App — Fallback Registry** (`components/ui/`) | **`shadcn/ui` v4 (`shadcn@^4.23.0`)** configured with **`"style": "base-nova"`**, **`"baseColor": "neutral"`**, **`"iconLibrary": "hugeicons"`** | **11 fallback primitives** (`scroll-area`, `sonner`, `hover-card`, `slider`, `checkbox`, `separator`, `skeleton`, `toggle`, `toggle-group`, `tooltip`, `button`) used strictly where `@panelui` has no equivalent. *(Rare UI was explicitly removed per `AGENTS.md`).* |
| **4. Product App — Calendar Registry** (`components/kloq/`) | **`kloq` (`@kloq`: `https://coss.com/kloq/r/{name}.json` by Coss)** | Vendored calendar & schedule primitives in `components/kloq/` with icons re-wired to **Hugeicons** and surface tokens mapped onto `tokens.css` via `src/styles/calendar.css`. |
| **5. Documentation Portal** (`/docs/**`) | **`Fumadocs UI` `16.17.8`** (`fumadocs-ui/layouts/notebook`, `fumadocs-core@16.17.8`, `fumadocs-mdx@15.4.10`) | Imports **`@import "fumadocs-ui/css/shadcn.css"`** (never stock `neutral.css`) so every `--color-fd-*` variable inherits **Panel UI's perceptual OKLCH `tokens.css`** across Dark (`#0A0A0A`) and Light (`#FFFFFF`) modes. Uses internal Radix UI collapsibles/dialogs and **Shiki** syntax highlighting. |
| **6. Iconography & Canvas Engines** (All Surfaces) | **`Hugeicons` (`@hugeicons/react` `1.1.10`, `24×24`, `stroke-width: 1.5`)** + **`Pele`**, **`Anatomy`**, **`roughjs`**, **`d3-force`** | Crisp `1.5px`-stroke `24×24` Hugeicons across marketing widgets, custom `/docs` anchor headings (`DocsH2`–`DocsH4`), `@panelui`, `shadcn base-nova`, and `@kloq`. *(Fumadocs' built-in search/theme buttons render internal `2px` Lucide icons).* |

#### Canonical `components.json` 3-Registry Contract (`tokens/panelui-shadcn-preset.json`)

```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "base-nova",
  "rsc": false,
  "tsx": true,
  "tailwind": {
    "config": "",
    "css": "src/styles/globals.css",
    "baseColor": "neutral",
    "cssVariables": true
  },
  "iconLibrary": "hugeicons",
  "aliases": {
    "components": "@/components",
    "ui": "@/components/ui",
    "panelui": "@/components/panelui",
    "kloq": "@/components/kloq",
    "lib": "@/lib",
    "utils": "@/lib/utils"
  },
  "registries": {
    "@panelui": "https://panelui.dev/r/web/{name}.json",
    "@kloq": "https://coss.com/kloq/r/{name}.json"
  }
}
```

---

## 2. The 7-Pillar Optical Crispness Playbook

Every surface in `better-vault-precision` obeys **seven exact optical engineering laws** verified via live `getComputedStyle()` extraction at `1440×900 @2x` and `390×844 @3x`:

### Pillar 1 — Voice-Separated Editorial Contrast (`#17115C` on `#FDFDFD` vs. `#111111` Embedded UI Ink) & Zero-Chroma OKLCH Chrome
- **Eliminate `#000`/`#FFF` Halation on Marketing Pages**: Set the marketing canvas to warm cotton paper **`#FDFDFD`** (`--color-ground`) and stamp all editorial headings and prose in **Deep Bird Indigo `#17115C`** (`--color-bird-indigo`, **`15.8:1` AAA**).
- **Separate Editorial Voice from Product UI Ink**: Inside embedded `#FFFFFF` product windows (`.note-window`, `.bento-ui`, `.demo-popover`), switch primary text to neutral **`#111111`** (`--color-ink`, **`18.8:1` AAA**) and metadata to **`#666666`** (`--color-site-muted`, **`5.65:1` AA**). Users subconsciously parse `#17115C` as "storyteller" and `#111111` as "live software."
- **Zero-Chroma OKLCH Workspace Steps**: In `/docs` and the `Panel UI` app, enforce `chroma = 0` across every neutral step (`oklch(0.145 0 0)` `#0A0A0A` canvas → `oklch(0.175 0 0)` `#101010` sidebar → `oklch(0.178 0 0)` `#111111` panel → `oklch(0.205 0 0)` `#171717` card/popover → `oklch(0.269 0 0)` `#262626` active row/code in Dark mode; `#FFFFFF` → `#FAFAFA` → `#F6F6F6` → `#F5F5F5` → `#E5E5E5` in Light mode).

### Pillar 2 — Sub-Unit Tight Display Leading (`0.90–1.03`) in `Gabarito 800` Paired with `Geist` & `Geist Mono`
Under global `-webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; font-optical-sizing: auto`:
- **`Gabarito` (`weight: 800`, `-0.02em` to `-0.03em` tracking, `text-wrap: balance`)**: Powers `.site-display` headlines with **sub-unit (`< 1.0`) line-heights** (`0.95` on `73.44px` Hero H1; `0.93` on `67.68px` Subpage H1 and `64.8px` Pricing H1; `0.90` on `53px` `$4.99` Plan numerals; `1.00` on `38.5px–47.5px` Section H2s; `1.03` on `27px` Bento H3s). Gabarito's compact extenders allow sub-1.0 leading without descender collisions, locking multi-line headlines into dense typographic posters.
- **`Geist` (`400 / 500 / 600 / 700`)**: Powers all interactive UI, embedded Vault/Studio demos, and `/docs` prose — tightening to `-0.04em` on `59px` credit counters (`0.90` line-height), `-0.025em` on `29.5px` embedded note titles (`1.10`), `-0.02em` on `23px` flashcards (`1.20`), and opening to `1.50–1.75` for effortless reading at `16px–18px`.
- **`Geist Mono` (`400 / 500 / 600`)**: Reserved strictly for machine truth: `[PDF 7]` citation chips, MCP agent logs (`claude write_note "Release checklist"`), tabular GitHub star counts (`172`), byte counts (`148 MB`), `0px` OS installer tabs, `0.15.0 · MIT` status strips, and `13px` Shiki `/docs` code blocks.

### Pillar 3 — Flat Chromatic Pastel Pads (`0%` Gradients, `0%` Outer Card Borders) + Bottom-Right Bleed UI Wells
- **Zero Decorative Gradients or Card Outlines**: Every Bento card (`27px`), Pricing card (`30px`), and Stage card (`33px`) sits directly on `#FDFDFD` with **no outer `border`, no outer `box-shadow`, and zero CSS gradient fills**. Figure-ground contrast comes solely from crisp flat chromatic fills (`#E3E0FF` Lilac, `#CFEBFF` Sky, `#E6F8FF` Ice, `#FFE1D6` Peach, `#17115C` Deep Bird Indigo).
- **Bottom-Right Bleed Wells (`21px 0 0 0` & `18px 0 0 0`)**: Embedded product wells (`.note-window` with `inset: 108px 0 0 252px; border-radius: 21px 0 0 0` and `.bento-ui` with `margin: 27px 0 0 36px; border-radius: 18px 0 0 0`) **round only their top-left corner** and bleed flush into the parent card's right and bottom `overflow: hidden` boundary — cropping **3 of 4 border seams** so the UI feels like a boundless live canvas rather than a cramped box inside a box.

```css
.bento-card {
  border-radius: var(--radius-bento); /* 27px */
  background: var(--color-sky);       /* Flat chromatic pad — 0 gradient, 0 border, 0 shadow */
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.bento-ui {
  margin: 27px 0 0 36px;
  border-radius: var(--radius-bento-bleed); /* 18px 0 0 0 — only top-left rounded! */
  background: var(--color-white);
  color: var(--color-ink);                  /* #111111 product UI ink */
  flex: 1;
}
```

### Pillar 4 — Surgical `1px` & `1.5px` (`3px @2x` Retina) Hairlines + Indigo-Tinted `color-mix` Shadows
- **`1px` Same-Luminance Hairlines (`#E5E5E5` / `oklch(1 0 0 / 10%)`)**: Borders appear *only* where two adjacent surfaces share the same lightness (white `.demo-popover` over white `.bento-ui`, `.memory-grid li` on `#FDFDFD`, `.note-activity` divider, `/docs` cards and `#nd-sidebar`).
- **`1.5px` Retina-Aligned Interactive Outlines (`#CFCBFF` & `#6A66E0`)**: Interactive outline pills (`/download` architecture pills, `/plugins` search & sort inputs, `inset 0 0 0 1.5px #6A66E0` footer GitHub star button, SVG graph edges) use **`1.5px`**, which maps to an exact, un-blurred **`3 physical pixels` on `@2x` Retina screens**.
- **Indigo-Tinted Elevation Shadows**: Floating popovers inside marketing UI wells never cast muddy gray/black shadows; they cast `0 18px 44px -22px color-mix(in srgb, #17115C 45%, transparent)` (`--shadow-indigo-popover`) and `0 8px 20px -10px color-mix(in srgb, #17115C 45%, transparent)` (`--shadow-indigo-toolbar`), locking shadow hue to the `#17115C` ultramarine ink.

### Pillar 5 — Dual-Rail `60px` Bilateral Stage Overhang & Strict Concentric Radii
- **Synchronized Dual Viewport Rails**:
  - `--page-inset: max(86px, calc((100vw - 1200px) / 2))` → **`1200px`** prose, section headings, comparison tables, pricing cards, and FAQ rail (`120px` side margin at `1440px`).
  - `--page-frame: max(18px, calc((100vw - 1320px) / 2))` → **`1320px`** framed stage & Bento rail (`60px` side margin at `1440px`).
  - Every major stage (`.note-stage`, `.landing-bento`, `.landing-privacy`, `.marketing-hero`, `.compare-answer`) overhangs the prose column by **exactly `60px` on both sides**, creating architectural rhythm without arbitrary widths.
- **Concentric Nested Radii (`R_inner = R_outer - Padding`)**:
  - `.note-stage` (`33px`) → `.note-window` (`21px 0 0 0`)
  - `.demo-approval` (`19px` outer, `7px–14px` pad) → `Allow` pill (`12px` inner)
  - `.demo-link-results` (`19px` outer, `8px` pad) → active autocomplete option (`13px` inner)
  - `/docs` `<Screenshot />` frame (`14px` `rounded-xl`, `4px` `p-1`) → inner WebP (`10px` `rounded-lg`, `14 - 4 = 10`)
  - `.hero-github` (`14px` outer, `8px` right pad) → `.hero-stars` badge (`9px` inner)
  - `.demo-toolbar` (`12px` outer, `5px` pad) → `26×26px` tool icon buttons (`8px` inner)
  - **Intentional `0px` Pixel-Grid Exception**: Inside `.site-footer`, all OS radio tabs, filename bars, download CTAs, and status badges drop to **`border-radius: 0px`** (`--radius-pixel`) so interactive controls snap cleanly into the pixel-art horizon grid.

### Pillar 6 — Nearest-Neighbor Pixel-Art Twilight (`image-rendering: pixelated`) + Quantized `steps()` & CSS `animation-timeline: view()`
- **Zero Bilinear Blur**: Pixel-art night skies (`scene-hero.webp` `480×280`, `scene-footer-sky.webp` `2172×724`, moon, clouds, cottage, paper planes) enforce `image-rendering: pixelated` (`.pixelated`) so Bayer dither matrices and 1-pixel star clusters stay razor-sharp at `@2x` and `@3x` DPR.
- **Quantized `steps()` & Zero-JS Scroll Timelines**: Zero Framer Motion and zero GSAP. Pixel motion uses discrete `steps()` (`steps(400)` wind parallax, `steps(1)` 2-frame page-flap & moon halo, `steps(4)` star twinkle, `steps(8)`/`steps(14)`/`steps(12)` paper-plane arc), while scroll reveals (`[data-scroll-motion="rise" | "grow" | "slide" | "wipe"]` and the `.footer-scene` curtain rise) run on native CSS `animation-timeline: view()` gated behind `@media (prefers-reduced-motion: no-preference)`.

### Pillar 7 — SVG `paint-order: stroke` Graph Label Halos & Single-Context WebGL2 `textureGrad` Rigging
- **Boxless SVG Graph Labels (`paint-order: stroke`)**: Knowledge-graph `<text>` labels (`14px/500 Geist`, `#FFFFFF`) declare `paint-order: stroke; stroke: var(--color-night); stroke-width: 6px; stroke-linejoin: round`. The `6px` `#150F66` outer stroke carves a clean optical halo through intersecting `1.5px` `#6A66E0` edges without ugly rectangular pill backgrounds.
- **Zero-Blur Character Rigging (`live-art.ts`)**: Character illustrations (`Nib` & bots) sample a single `@2x` WebP still inside one shared WebGL2 context (`Math.min(devicePixelRatio, 2)`) using 6 fixed-point inverse-warp iterations and **`textureGrad(still, t, dFdx(uv), dFdy(uv))`** to eliminate mipmap boundary artifacts while compositing eye blinks and lip-synced podcast mouths.

---

## 3. Complete Dual-World Token Reference (`tokens/tokens.css`)

### 3.1 World A — Marketing Chromatic Editorial & Pixel-Night Tokens (`.marketing`)

| CSS Custom Property | Value | RGB | Contrast / Note | Canonical Architectural Role |
| :--- | :--- | :--- | :--- | :--- |
| `--color-ground` | `#FDFDFD` | `253, 253, 253` | `1.00:1` base | Marketing page warm cotton-paper canvas (`.site-page`) |
| `--color-white` | `#FFFFFF` | `255, 255, 255` | Pure white | Bottom-right bleed UI wells (`.note-window`, `.bento-ui`), `.demo-popover`, `.memory-grid li`, white CTAs |
| `--color-surface` | `#F7F7F7` | `247, 247, 247` | Soft neutral well | `.note-sidebar`, `.demo-question` bubble, idle `.demo-studio` tool pills, `.plugin-cover` |
| `--color-line` | `#E5E5E5` | `229, 229, 229` | `1px` hairline | White-on-white dividers, table top rules, FAQ `<details>`, citations, popovers |
| `--color-pad` / `--color-lilac` | `#E3E0FF` | `227, 224, 255` | Flat pastel pad | `.note-stage`, Lilac Bento cards (`Link anything`, `Ten ways`), `.demo-flashcard`, `.note-author`, `/download` hero, Pro plan art header |
| `--color-pad-deep` | `#CFCBFF` | `207, 203, 255` | `1.5px` (`3px @2x`) | Outline control borders (`/download` pills, `/plugins` inputs), secondary ink on `#17115C` cards, secondary graph nodes |
| `--color-sky` | `#CFEBFF` | `207, 235, 255` | Flat pastel pad | Sky Bento pad (`Answers with the passage attached`, `/pricing` Usage Bento, `/plugins` hero) |
| `--color-ice` | `#E6F8FF` | `230, 248, 255` | Flat pastel pad | Ice Bento pad (`Think out loud` Whiteboard), `Free $0` PlanCard, `/download` perks, `.site-button-white:hover` |
| `--color-bird-ice` | `#CDF6FF` | `205, 246, 255` | High-vis ice cyan | Cited passage `<mark>` highlight (`4px` radius), `/vs/*` `The short answer` banner, pixel stars, `.footer-status` brand chip |
| `--color-peach` | `#FFE1D6` | `255, 225, 214` | Flat pastel pad | Peach Bento pad (`Listen to your sources` Audio Overview), `Max $9.99` PlanCard |
| `--color-bird-indigo` | `#17115C` | `23, 17, 92` | **`15.8:1` AAA** vs `#FDFDFD` | Primary marketing display & body ink, AND dark indigo card ground (`Graph`, `MCP Agents`, `Pro $4.99`, `Privacy`, `.hero-github`) |
| `--color-night` | `#150F66` | `21, 15, 102` | **`15.9:1` AAA** vs `#FFFFFF` | Pixel-art night sky (`.landing-hero`, `.site-footer`) & recessed terminal/graph well inside `#17115C` cards |
| `--color-night-deep` | `#0E0A47` | `14, 10, 71` | **`17.8:1` AAA** vs `#FFFFFF` | Bottom `.footer-status` strip & `.hero-github:hover` |
| `--color-ink` | `#111111` | `17, 17, 17` | **`18.8:1` AAA** vs `#FFFFFF` | Primary UI ink inside `#FFFFFF` product wells & active dark pills (`[PDF 7]`, active Studio pill, `Allow` pill, `.plan-toggle`) |
| `--color-site-muted` | `#666666` | `102, 102, 102` | **`5.65:1` AA** vs `#FDFDFD` | Muted lead copy, timestamps, competitor table column, `Geist Mono` MCP hints |
| `--color-bird-blue` | `#2B3CFF` | `43, 60, 255` | **`6.3:1` AA** vs `#FFFFFF` | Electric ultramarine brand CTA (`.site-button`), active nav underline, inline wiki-links, GitHub star chip, active OS tab & file bar, credit meter |
| `--color-bird-azure` | `#2F8BFF` | `47, 139, 255` | Focus ring | `2px solid` `:focus-visible` keyboard outline (`outline-offset: 3px`) |
| `--color-bird-cyan` | `#34D6FF` | `52, 214, 255` | **`10.3:1` AAA** vs `#150F66` | Luminous cyan on dark indigo/night: primary graph nodes (`r=9`), MCP quoted args, privacy values, pixel vault window |
| `--color-night-label` | `#B9B4FF` | `185, 180, 255` | **`8.8:1` AAA** vs `#150F66` | `Geist Mono` footer sitemap headers, idle OS tabs, status metadata |
| `--color-night-line` | `#6A66E0` | `106, 102, 224` | `1.5px` (`3px @2x`) | SVG knowledge-graph edges, `inset 0 0 0 1.5px` footer GitHub button border, `.plan-dash` |
| `--color-site-success` | `#0E9F6E` | `14, 159, 110` | Semantic emerald | Positive status indicators on light editorial grounds |
| `--color-host-green` | `#0B8A5F` | `11, 138, 95` | Podcast Host 1 | `Maya` SVG waveform bars (`#0C7B56` speaker label via `88%` mix with `#111111`) |
| `--color-host-violet` | `#6D3FE0` | `109, 63, 224` | Podcast Host 2 | Co-host SVG waveform bars |
| `--color-lamp` | `#FFC23D` | `255, 194, 61` | Warm gold | Vault key & pixel cottage lamp accent |

---

### 3.2 World B — Panel UI & Fumadocs Zero-Chroma Perceptual OKLCH Tokens (`:root` Light & `.dark` / `[data-theme="dark"]`)

| Semantic Token | Dark Mode (`oklch`) | Dark HEX | Light Mode (`oklch`) | Light HEX | Role in `Panel UI` App & `Fumadocs` `/docs` |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `--background` | `oklch(0.145 0 0)` | `#0A0A0A` | `oklch(1 0 0)` | `#FFFFFF` | Root `/docs` canvas (`--color-fd-background`) & default app ground |
| `--frame` | `oklch(0.145 0 0)` | `#0A0A0A` | `oklch(0.973 0 0)` | `#F6F6F6` | App outer window frame & borderless left Vault navigation rail |
| `--sidebar` | `oklch(0.175 0 0)` | `#101010` | `oklch(0.985 0 0)` | `#FAFAFA` | Fumadocs `268px` `#nd-sidebar` rail |
| `--panel` | `oklch(0.178 0 0)` | `#111111` | `oklch(1 0 0)` | `#FFFFFF` | Main `16px`-radius (`--radius-panel`) `page-panel` workspace surface |
| `--card` / `--popover` | `oklch(0.205 0 0)` | `#171717` | `oklch(1 0 0)` | `#FFFFFF` | `<Screenshot />` outer frame, Shiki `<pre>` blocks, menus, dialogs, sheets |
| `--panel-line` | `oklch(0.218 0 0)` | `#1A1A1A` | `oklch(0.946 0 0)` | `#EDEDED` | `1px solid` perimeter hairline around `page-panel` |
| `--secondary` / `--muted` / `--accent` | `oklch(0.269 0 0)` | `#262626` | `oklch(0.97 0 0)` | `#F5F5F5` | Active `#nd-sidebar` row, `5px`-radius inline `<code>` chip, subtle hover fill |
| `--border` / `--sidebar-border` | `oklch(1 0 0 / 10%)` | `rgba(255,255,255,0.10)` | `oklch(0.922 0 0)` | `#E5E5E5` | Universal `1px` structural hairline across Panels, `@kloq` grid, and Docs |
| `--input` | `oklch(1 0 0 / 15%)` | `rgba(255,255,255,0.15)` | `oklch(0.922 0 0)` | `#E5E5E5` | `⌘K` search pill, outline buttons (`dark:bg-input/30`), text inputs |
| `--ring` | `oklch(0.556 0 0)` | `#737373` | `oklch(0.708 0 0)` | `#A1A1A1` | `3px` (`ring-ring/40`) focus ring on `@panelui` & `@base-ui/react` controls |
| `--foreground` | `oklch(0.985 0 0)` | `#FAFAFA` | `oklch(0.145 0 0)` | `#0A0A0A` | Primary headings, prose, active navigation items |
| `--muted-foreground` | `oklch(0.708 0 0)` | `#A1A1A1` | `oklch(0.556 0 0)` | `#737373` | `18px` Docs lead paragraph, `12px` sidebar section headers, captions |
| `--primary` | `oklch(0.922 0 0)` | `#E5E5E5` | `oklch(0.205 0 0)` | `#171717` | Default monochrome Panel UI Primary CTA fill |
| `--primary-foreground` | `oklch(0.205 0 0)` | `#171717` | `oklch(0.985 0 0)` | `#FAFAFA` | Primary CTA label ink |
| `--info` | `oklch(0.623 0.214 259.815)` | `#2B7FFF` | `oklch(0.623 0.214 259.815)` | `#2B7FFF` | Informational callouts, `New` Studio badges |
| `--success` | `oklch(0.696 0.17 162.48)` | `#00BC7D` | `oklch(0.696 0.17 162.48)` | `#00BC7D` | Connected MCP status, completed indexing |
| `--warning` | `oklch(0.769 0.188 70.08)` | `#FE9A00` | `oklch(0.769 0.188 70.08)` | `#FE9A00` | Quota / permission caution notices |
| `--destructive` | `oklch(0.704 0.191 22.216)` | `#FF6467` | `oklch(0.577 0.245 27.325)` | `#E7000B` | Destructive actions & error states |

#### Frosted Glass Vault Folder Tokens & 7 Perceptual OKLCH User Accents (`[data-accent]`)

- **Frosted Vault Folder Pocket (`--vault-*`)**:
  - **Dark**: `--vault-sheet: oklch(0.97 0 0)` (`#F5F5F5`), `--vault-back: oklch(1 0 0 / 0.06)`, `--vault-front-from: oklch(0.56 0 0 / 0.72)`, `--vault-front-to: oklch(0.29 0 0 / 0.86)`.
  - **Light**: `--vault-sheet: oklch(1 0 0)` (`#FFFFFF`), `--vault-back: oklch(0.145 0 0 / 0.10)`, `--vault-front-from: oklch(0.8 0 0 / 0.74)`, `--vault-front-to: oklch(0.62 0 0 / 0.86)`.
- **7 Optional User Accent Overrides (`[data-accent="<name>"]` overriding `--primary` & `--ring`)**:
  - `blue`: Light `oklch(0.546 0.215 262.9)` / Dark `oklch(0.707 0.165 254.6)`
  - `violet`: Light `oklch(0.541 0.247 293)` / Dark `oklch(0.702 0.183 293.5)`
  - `teal`: Light `oklch(0.511 0.096 186.4)` / Dark `oklch(0.777 0.134 181.9)`
  - `green`: Light `oklch(0.527 0.137 150.1)` / Dark `oklch(0.792 0.191 151.7)`
  - `amber`: Light `oklch(0.555 0.146 49)` / Dark `oklch(0.828 0.171 81.5)`
  - `orange`: Light `oklch(0.577 0.2 41.1)` / Dark `oklch(0.75 0.183 55.9)`
  - `rose`: Light `oklch(0.586 0.222 17.6)` / Dark `oklch(0.712 0.194 13.4)`

---

### 3.3 Quad-Font Stack & Computed Typography Scale

```css
:root {
  --font-display: "Gabarito", "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
  --font-sans: "Geist", "Inter", -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
  --font-mono: "Geist Mono", "SF Mono", ui-monospace, Menlo, Consolas, monospace;
  --font-pixel: "Pixelify Sans", "Geist Mono", ui-monospace, monospace;
}
```

| Scale Token | Formula / Desktop (`1440px`) | Mobile (`390px`) | Family & Weight | Line-Height | Tracking | Canonical Usage |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| *(Compare H1)* | `clamp(46px, 5.2vw, 76px)` (`74.88px`) | `43.68px` | `Gabarito 800` | `0.96` | `-0.02em` | `/vs/open-notebook` `.compare-hero h1` (`#17115C`) |
| `--text-hero-h1` | `clamp(44px, 5.1vw, 73.44px)` (`73.44px`) | `43.68px` | `Gabarito 800` | **`0.95`** | `-0.02em` | Homepage `.hero-title` (`#FFFFFF`, `text-wrap: balance`) |
| `--text-subpage-h1` | `clamp(42px, 4.7vw, 67.68px)` (`67.68px`) | `42.00px` | `Gabarito 800` | **`0.93`** | `-0.02em` | `/plugins`, `/download` (`64px`), `/pricing` (`64.8px`) H1s |
| `--text-usage-num` | `clamp(44px, 4.5vw, 59px)` (`59.00px`) | `50.00px` | `Geist 700` | **`0.90`** | `-0.04em` | `/pricing` `.plan-usage > b` credit counter (`#111111`) |
| `--text-price-num` | `clamp(48px, 4.5vw, 53px)` (`53.00px`) | `58.50px` | `Gabarito 800` | **`0.90`** | `-0.03em` | `.plan-price b` (`$0`, `$4.99`, `$9.99`) |
| `--text-section-h2` | `clamp(34px, 3.3vw, 47.5px)` (`47.5px`) | `32px–38px` | `Gabarito 800` | **`1.00`** | `-0.02em` | Section Display H2s (`47.5px` Memory, `45px` Privacy, `38.5px` MCP) |
| `--text-note-h2` | `clamp(24px, 2.1vw, 29.5px)` (`29.50px`) | `24.00px` | `Geist 600` | `1.10` | `-0.025em` | Embedded `.note-example h2` (`Shipping on Fridays`, `#111111`) |
| `--text-docs-h1` | `28px` | `28px` | `Geist 600` | `1.50` | `normal` | Fumadocs `/docs` `article h1` (`#FAFAFA` / `#0A0A0A`) |
| `--text-bento-h3` | `27px` | `27.5px` | `Gabarito 800` | **`1.03`** | `-0.02em` | `.bento-copy h3` inside `27px`-radius Bento cards |
| `--text-docs-h2` | `24px` | `24px` | `Geist 600` | `1.333` | `normal` | Fumadocs `article h2` (`DocsH2` with hover link anchor) |
| *(Flashcard / Audio)* | `23px` / `22.5px` | `20px` / `19px` | `Geist 600` (`400` audio) | `1.20–1.25` | `-0.02em` | `.demo-flashcard p`, `.demo-links h4`, `.demo-audio p` |
| `--text-lead` | `18px` | `18px` | `Geist 400` | `1.50–1.56` | `normal` | Hero description, section intros, `/docs` opening paragraph |
| `--text-vault-body` | `17px` (`17.5px` `.demo-answer`) | `17px–18px` | `Geist 400` | `1.50–1.60` | `-0.005em` chat | Embedded Vault note prose, chat questions & cited answers |
| `--text-body` | `16px` | `16px` | `Geist 400` (`600` CTA) | `1.50` (`1.75` Docs) | `normal` | Standard prose, Bento descriptions, `.site-button-large` |
| `--text-nav` | `14px` (`13.5px` `.site-button`) | `14px` | `Geist 500` | `1.43–1.50` | `normal` | `.site-nav`, `#nd-sidebar a`, compact header CTA |
| `--text-code` | `13px` (`15px` MCP / `14px` badges) | `13px–14px` | `Geist Mono 400–600` | `1.43` (`2.0` MCP) | `normal` | Shiki `<pre>`, `#262626` inline `<code>`, `[PDF 7]`, OS tabs |
| `--text-micro` | `12.5px` (`12px` Docs group title) | `12.5px` | `Geist Mono 500` | `1.25` | `normal` | Paper-plane flight flag, MCP tool hints (`read_note`), DMG byte counts |

---

### 3.4 Dual-Rail Layout, Architectural Radii & Shadows

```css
:root {
  /* Dual-Rail Container Math (60px bilateral overhang at >= 1356px) */
  --page-inset: max(86px, calc((100vw - 1200px) / 2)); /* 1200px prose rail */
  --page-frame: max(18px, calc((100vw - 1320px) / 2)); /* 1320px stage & Bento rail */
  --bento-gap: 17px;

  /* Architectural & Concentric Radii */
  --radius: 0.625rem;               /* 10px Panel UI base */
  --radius-stage: 33px;             /* .note-stage, .marketing-hero, .landing-privacy, home bottom curtain */
  --radius-plan: 30px;              /* /pricing 3-tier PlanCards */
  --radius-bento: 27px;             /* .bento-card */
  --radius-note-bleed: 21px 0 0 0;  /* .note-window bottom-right bleed */
  --radius-flashcard: 20px;         /* .demo-flashcard */
  --radius-popover: 19px;           /* .demo-popover, .demo-approval, plugin screenshots */
  --radius-bento-bleed: 18px 0 0 0; /* .bento-ui bottom-right bleed */
  --radius-panel: 16px;             /* Panel UI app page-panel */
  --radius-btn-lg: 14px;            /* .site-button-large, .hero-github, .memory-grid li, Studio pills, Docs <Screenshot> */
  --radius-toolbar: 12px;           /* .demo-toolbar, /download pills, /plugins inputs, MCP Allow button */
  --radius-lg: 10px;                /* .site-button, .note-sidebar active tab, #nd-sidebar links, Docs <Screenshot> img */
  --radius-badge: 9px;              /* .hero-stars, .note-author */
  --radius-md: 8px;                 /* .demo-citation [PDF 7], 26x26 whiteboard tool icons */
  --radius-sm: 6px;                 /* Compact Panel UI chips */
  --radius-mark: 4px;               /* #CDF6FF <mark> inside cited passages */
  --radius-pixel: 0px;              /* Intentional sharp corners on Pixel Night Footer tabs & buttons */

  /* Optical Elevation & Specular Shadows */
  --shadow-indigo-popover: 0 18px 44px -22px color-mix(in srgb, #17115C 45%, transparent);
  --shadow-indigo-toolbar: 0 8px 20px -10px color-mix(in srgb, #17115C 45%, transparent);
  --shadow-note-tab: 0 1px 3px color-mix(in srgb, #111111 10%, transparent);
  --shadow-panel-btn: 0 1px 2px 0 rgb(0 0 0 / 0.05), inset 0 1px 0 rgb(255 255 255 / 0.12);
  --shadow-panel-menu: 0 0 0 1px var(--border), 0 12px 32px -8px oklch(0 0 0 / 0.35);
}
```

- **Responsive Breakpoint Contract**:
  - `<= 1100px` (Tablet): `--page-inset` drops to `40px`, `--page-frame` to `20px`, `--bento-gap` to `16px`, Bento reflows to `6 + 6` columns, `.note-window` spans full stage width below perched bots.
  - `<= 760px` (Compact Nav): Header collapses desktop links into zero-JS `<details class="site-nav-menu">` (`44×44px` trigger, `17px`-radius `#FFFFFF` popover with `1px solid #E5E5E5` and `0 12px 28px color-mix(in srgb, #150F66 16%, transparent)`).
  - `<= 640px` (Mobile): `--page-inset: 20px`, `--page-frame: 12px`, `--bento-gap: 12px`, single-column Bento (`32px` radius), left-aligned `43.68px` Hero H1 with stacked full-width `46px` CTAs, and horizontal `scroll-snap-type: x mandatory` plugin cards.

---

## 4. A-to-Z Component Blueprints

### 4.1 Adaptive Header, Pixel-Art Night Hero & `<HeroFlight />` Paper-Plane Stage
- **Adaptive `.site-nav` (`70px` height)**: Padding `16px calc(var(--page-frame) + 26px)`. On subpages, renders in flow over `#FDFDFD` with `#17115C` text, `34×34px` Nib mark, active underline `box-shadow: 0 2px #2B3CFF`, `.tabular-nums` GitHub stars (`16px` Hugeicons `Github01Icon` + `172`), and `#2B3CFF` `10px`-radius `Get started` pill (`min-height: 38px`). On `[data-home]`, switches to `position: absolute; inset: 0 0 auto; color: #FFFFFF`, inverts the Nib mark, and flips `Get started` to `#FFFFFF` fill / `#17115C` ink.
- **Pixel Twilight Stage (`.landing-hero`)**: `height: clamp(600px, 100svh, 980px); background: #150F66`, rendering `image-rendering: pixelated` dithered twilight sky (`#0E0A47 → #150F66 → #2B3CFF`), pixel moon, twinkling `#CDF6FF` pixel stars, pine silhouettes, and domed observatory vault with glowing `#CDF6FF` / `#34D6FF` 4-pane window and perched raven silhouette.
- **Interactive `<HeroFlight />` Paper-Plane Trajectory**: Clicking anywhere on the hero (`cursor: crosshair`) launches a `30×20px` pixelated 2-frame flapping paper plane along a `4.1s` quantized `steps()` parabolic arc into the vault roof, topped by a `#FFFFFF` / `#17115C` `12.5px Geist Mono` flag transitioning **`reading` (0–39%) → `linking` (39–69%) → `remembered` (69–100%)**.
- **Hero Typography & Concentric CTA Pair**: `Gabarito 800` `73.44px / 0.95` (`-0.02em`) `#FFFFFF` H1 (`A shared brain / for you and your agents`), `18px/1.50` lead, `46px`-tall `14px`-radius white primary CTA (`Download for macOS`, `:hover` `#E6F8FF`) + `#17115C` `.hero-github` (`:hover` `#0E0A47`, `padding-inline: 19px 8px`) housing a concentric `9px`-radius `29px`-tall `#2B3CFF` `14px/600 Geist Mono` star counter (`172`), above `15px` `Open-source NotebookLM alternative`.

### 4.2 Overhanging `1320px` 3-Pane Vault Note Stage & Shared Memory Diagram
- **`.note-stage` (`1320 × 504px` at `1440px`)**: `margin: 18px var(--page-frame) 0; border-radius: 33px; background: #E3E0FF; position: relative; overflow: hidden`. Left column showcases `230px`-wide `Nib`; top-right perches 3 swaying helper bots (`Juniper` green beanie, `Scholar` blue mortarboard, `Narrator` purple headphones; `89px` tall, staggered `3.4s` gentle sway).
- **Bottom-Right Bleed `.note-window` (`inset: 108px 0 0 252px`)**: `border-radius: 21px 0 0 0; background: #FFFFFF; color: #111111; display: grid; grid-template-columns: 204px minmax(0, 1fr) 224px`:
  1. **Left Rail (`.note-sidebar`)**: `#F7F7F7`, `padding: 26px 14px`, `13.5px/500 #666666` `Notes` label, active row `Shipping on Fridays` (`background: #FFFFFF; border-radius: 10px; font-weight: 600; box-shadow: var(--shadow-note-tab)`).
  2. **Center Note Editor (`.note-example`)**: `padding: 30px 33px`, `26px`-tall `9px`-radius `#E3E0FF` `#17115C` provenance pill (`By Claude`), `29.5px/1.10` (`-0.025em`) `Geist 600` title, and `17px/1.60` prose with `#2B3CFF` weight `500` inline wiki-links (`November outage`, `the database`, `Release checklist`).
  3. **Right Provenance Rail (`.note-activity`)**: `border-inline-start: 1px solid #E5E5E5; padding: 30px 20px; font-size: 15px`, `Today in this vault` multi-agent audit list (`Claude Code`, `Juniper`, `Codex`, `You`).
- **3-Column Shared Memory Diagram (`.landing-memory`)**: Inside `1200px` `--page-inset`, `grid-template-columns: 256px minmax(0, 1fr) 256px; gap: 21px`. Left (`You put in`) and Right (`Agents use`) stack `46px`-tall `14px`-radius `#FFFFFF` `1px solid #E5E5E5` cards (`15px Geist` + `17px` `1.5px`-stroke Hugeicons on left; agent names + right-aligned `12.5px Geist Mono #666666` MCP tool names `read_note`, `search_vault`, `write_note`, `run_skill` on right) flanking central `Nib` sheltering bots.

### 4.3 Cited PDF Passage Popover (`UiAnswer` — Sky `#CFEBFF`, `span 7`)
- Outer `.bento-card[data-tone="sky"]` (`#CFEBFF`, `27px` radius, `484px` height) with `27px/1.03 Gabarito 800` `#17115C` title (`Answers with the passage attached`) and `.bento-ui` (`18px 0 0 0` bleed).
- User prompt `.demo-question` (`border-radius: 19px 19px 7px 19px; background: #F7F7F7; padding: 9px 17px; font-size: 17px`, right-aligned).
- Grounded `17.5px/1.50` (`-0.005em`) `#111111` answer embedding inline `.demo-citation` buttons (`height: 21px; padding: 0 9px; border: 1px solid #E5E5E5; border-radius: 8px; font: 500 14px Geist Mono` + `15px` `Pdf01Icon`; active `[7]` inverts to `background: #111111; color: #FFFFFF; border-color: #111111`).
- Floating `.demo-popover.demo-passage` (`max-width: 331px; padding: 17px 19px; border: 1px solid #E5E5E5; border-radius: 19px; background: #FFFFFF; box-shadow: var(--shadow-indigo-popover)`) displaying `7 Chapter 9, page 14` (`14px/600`) above `15px/1.45` source text where `<mark>` is highlighted in **`#CDF6FF`** (`--color-bird-ice`, `border-radius: 4px; padding-inline: 3px`).

### 4.4 Obsidian-Style `[[Wiki-Link]]` Autocomplete Menu (`UiLinks` — Lilac `#E3E0FF`, `span 5`)
- Inside `#E3E0FF` Bento card (`484px` height) → `#FFFFFF` `18px 0 0 0` `.bento-ui`: `22.5px/600` (`-0.02em`) heading `Cellular respiration` and `17px` prose ending in live `#2B3CFF` trigger `[[Kre]]`.
- Floating `252px`-wide `.demo-popover.demo-link-results` (`padding: 8px; border: 1px solid #E5E5E5; border-radius: 19px; box-shadow: var(--shadow-indigo-popover)`): active first item (`Krebs cycle · Biology`) uses concentric `border-radius: 13px; background: #E3E0FF; padding: 8px 14px` with `#17115C` bold match prefix, above unboxed sibling options (`Hans Krebs · People`, `The Krebs paper, 1937`).

### 4.5 SVG Knowledge Graph with `paint-order: stroke` Halos (`UiGraph` — Indigo `#17115C`, `span 5`, `524px`)
- Outer `#17115C` card (`#FFFFFF` H3, `#CFCBFF` subtitle) framing a `#150F66` inner graph well (`viewBox="0 0 440 420"`).
- Edges: `stroke: #6A66E0; stroke-width: 1.5`.
- Nodes: `#FFFFFF` central hub (`r="15"`, `Cellular respiration`), 6 `#34D6FF` primary neighbors (`r="9"`, `Glycolysis`, `Krebs cycle`, etc.), and 12 `#CFCBFF` secondary leaves (`r="6"`).
- Labels: `font: 500 14px var(--font-sans); fill: #FFFFFF; paint-order: stroke; stroke: #150F66; stroke-width: 6px; stroke-linejoin: round`.

### 4.6 Dual-Host Audio Overview & 71-Bar SVG Soundwave (`UiAudio` — Peach `#FFE1D6`, `span 7`, `524px`)
- `#FFE1D6` Peach pad with top studio illustration (green & violet headphone hosts + `Nib` at microphones) above `#FFFFFF` `18px 0 0 0` `.bento-ui` (`padding: 27px 33px`).
- Speaker header `Maya` (`16px/600 #0C7B56`), `22.5px/1.22` (`-0.015em`) `#111111` active spoken clause transitioning into `#666666` upcoming clause, `46×46px` `18px`-radius `#111111` play/pause squircle, and a `560×48` SVG soundwave of 71 vertical rounded bars (`stroke-width="4" stroke-linecap="round"`) alternating `#0B8A5F` (`--color-host-green`) and `#6D3FE0` (`--color-host-violet`) host turns (`opacity: 1` played, `0.3` unplayed).

### 4.7 10-Tool Studio Pill Switcher, `20px` Flashcard & Concentric Whiteboard Toolbar (`span 7` + `span 5`)
- **`UiStudio` (Lilac `#E3E0FF`, `span 7`)**: Inside `#FFFFFF` `.bento-ui`, a wrapping flex `<nav>` of **10 Studio tool pills** (`min-height: 38px; padding-inline: 13px 15px; border-radius: 14px; background: #F7F7F7; color: #111111; font: 500 16px Geist` + `21px` `1.5px`-stroke Hugeicons for `Flashcards`, `Audio`, `Slides`, `Quiz`, `Mind map`, `Report`, `Table`, `Infographic`, `Anatomy`, `Whiteboard`; active pill flips to `background: #111111; color: #FFFFFF`). Below sits `.demo-flashcard` (`margin-top: 18px; padding: 24px 26px; border-radius: 20px; background: #E3E0FF; color: #17115C`) setting a `23px/1.20` (`-0.02em`, `600`) study prompt above a `15px` `Flip` / `3 of 12` footer.
- **`UiWhiteboard` (Ice `#E6F8FF`, `span 5`, bare pad)**: Full-bleed `#E6F8FF` easel scene anchored at the bottom by `.demo-toolbar` (`padding: 5px; gap: 3px; border: 1px solid #E5E5E5; border-radius: 12px; background: #FFFFFF; box-shadow: var(--shadow-indigo-toolbar)`) containing six concentric `26×26px` `8px`-radius tool buttons (active Square in `#111111` / `#FFFFFF`).

### 4.8 MCP Agent Terminal & Human-in-the-Loop Approval Card (`.bento-agents`, `span 12`)
- Full `1320px`-wide `#17115C` card (`border-radius: 27px; min-height: 360px`), split `minmax(0, 1fr) minmax(0, 547px)`. Left copy sets `38.5px/1.00 Gabarito 800` `#FFFFFF` `Agents that remember yesterday` + `#CFCBFF` lead.
- Right column docks a `#150F66` (`18px 0 0 0` bleed) MCP terminal topped by perched `Juniper` & `Scholar` bots:
  - Trace lines (`15px / 30px Geist Mono`): `#CFCBFF` actor column (`claude`, `vault`), `#FFFFFF` MCP tool call (`search_notes`, `read_note`, `write_note`), and `#34D6FF` quoted note titles (`"Shipping on Fridays"`, `"Release checklist"`).
  - Bottom `.demo-approval` (`border-radius: 19px; padding: 14px 14px 14px 17px; background: #FFFFFF; color: #111111; display: flex; align-items: center; justify-content: space-between`): `16px/600` `Change Release checklist?` + `14px #666666` `Claude Code wants to add 3 lines`, paired with a concentric `12px`-radius `36px`-tall `#111111` (`#FFFFFF` ink) **`Allow`** button.

### 4.9 Chromatic Pricing Cards, Credit Usage Bento, Plugin Directory & Borderless Top-Rule Tables
- **3-Tier Chromatic `.plan-grid` (`1200px` `--page-inset`, `3` cols, `17px` gap, `border-radius: 30px`)**:
  - **Free (`#E6F8FF` Ice, `#17115C` ink)**: `$0 forever`, `#FFFFFF` `46px` `14px`-radius `Download` button.
  - **Pro (`#17115C` Indigo body + `168px` `#E3E0FF` Lilac top art chamber, `#FFFFFF` ink)**: `$4.99 a month`, `#FFFFFF` (`#17115C` ink) `Get Pro` button.
  - **Max (`#FFE1D6` Peach, `#17115C` ink)**: `$9.99 a month`, `#2B3CFF` (`#FFFFFF` ink) `Get Max` button.
  - All prices use `53px / 0.90` (`-0.03em`) `Gabarito 800`; feature list items divide via `1px solid color-mix(in srgb, currentColor 16%, transparent)`.
- **Credit Usage Bento (`7fr : 5fr`)**: Sky `#CFEBFF` card with `#FFFFFF` bleed well displaying `59px / 0.90` (`-0.04em`) `Geist 700` credit numeral, `12px`-tall `7px`-radius `#2B3CFF` progress meter, and `43×26px` `#111111` cap switch; paired with `#17115C` privacy ledger card (`#34D6FF` right-aligned local guarantees).
- **`/plugins` Live Filter Bar & `1200:630` Cards**: `aria-pressed="true"` filter pill (`#17115C` bg, `#FFFFFF` label, `#CFCBFF` `Geist Mono` count; idle `:hover` `#E3E0FF`), `1.5px solid #CFCBFF` `12px`-radius `/` search & sort inputs (`min-height: 35px`), 2-column `1200:630` screenshot cards (`18px 0 0 0` or `19px` radius, `0 0 0 1px #E5E5E5`) with `#2B3CFF` `Shield01Icon` sandbox disclosures (`Needs no access`, `Uses your AI model`), and Creator Mode MCP permission toggle (`35×21px` `#CFCBFF` default-off switch).
- **Borderless Top-Rule Tables & FAQs (`.compare-table`, `.site-faq`)**: Zero vertical borders, zero zebra fills. Every row or `<details>` item uses `border-top: 1px solid #E5E5E5`; competitor text recedes in `#666666` beside `#17115C` primary answers.

### 4.10 Panel UI (`@panelui` + `@base-ui/react`) 3-Pane Studio App & Frosted Vault Folders
- **Frameless Panel Shell**: Outer `--frame` (`#0A0A0A` Dark / `#F6F6F6` Light) houses the borderless Vault rail and wraps the active workspace inside `page-panel` (`background: var(--panel)` `#111111` Dark / `#FFFFFF` Light; `border: 1px solid var(--panel-line)` `#1A1A1A` / `#EDEDED`; `border-radius: 16px`).
- **Top 3-Zone App Bar**: Left `@panelui` `ButtonGroup` (`Settings` + `Create`, `History`); center Notebook dropdown (`How cells make energy ▾`); right segmented `Chat · Sources 3 · Studio` tabs (`10px` track → `8px` active pill).
- **12-Tool `Studio` Sheet + Cited Chat + `@panelui` `Prompt`**: Docked `Studio` card (`16px` radius, `1px solid var(--border)`) renders a 2-column grid of 12 tools (`Audio Overview`, `Reports`, `Flashcards`, `Quiz`, `Mind map`, `Data table`, `Anatomy New`, `Slide deck`, `Infographic`, `Whiteboard New`, `Canvas New`, `Notes New`) beside cited `[1]` `[2]` `[3]` AI responses and the floating bottom `@panelui` `prompt` composer with BYOK `model-picker` (`Claude / OpenAI / Gemini / Ollama`) and live `soundwave` voice bars.
- **Specular `@panelui` Button Physics**: Primary and outline buttons apply `box-shadow: var(--shadow-panel-btn)` (`0 1px 2px 0 rgb(0 0 0 / 0.05), inset 0 1px 0 rgb(255 255 255 / 0.12)`) and `3px` `ring-ring/40` focus rings.
- **Frosted Glass Vault Folders (`.vault-frame`)**: Tactile tilted paper sheet (`--vault-sheet`, `border-radius: 9% / 12%`) tucked behind a `backdrop-filter: blur(12px)` tinted glass folder pocket (`--vault-front-from → --vault-front-to`), lifting `translateY(-7%)` with spring `cubic-bezier(0.34, 1.56, 0.64, 1)` on `:hover`.

### 4.11 `@kloq` Calendar Registry (`components/kloq/` + `Hugeicons 1.5px`)
- Re-wires Coss's `@kloq` calendar primitives onto Panel UI's zero-chroma OKLCH tokens (`--background`, `--card`, `--border`, `--muted`, `--foreground`) and `1.5px`-stroke `Hugeicons`.
- Powers spaced-repetition flashcard review schedules, daily vault journal timelines, and scheduled autonomous bot runs (`Juniper · Morning arXiv digest`, `Claude Code · Weekly release notes sync`) using crisp `1px solid var(--border)` day cells, `tabular-nums` date chips, and accent-tinted event pills (`border-radius: 6px`).

### 4.12 Dual-Theme Fumadocs Notebook Shell (`/docs/**`)
- **Top Sticky `#nd-subnav` (`56px`)**: `backdrop-filter: blur(12px)` over `80%`-alpha `--background` (`#0A0A0A` Dark / `#FFFFFF` Light), `1px solid var(--border)` bottom rule, left Nib logo, centered `⌘K` search omnibar (`--input` border), top-level links, tabular GitHub stars, and Sun/Moon pill toggle.
- **3-Column Body**:
  - **Left `#nd-sidebar` (`268px`)**: `background: var(--sidebar)` (`#101010` Dark / `#FAFAFA` Light), `border-inline-end: 1px solid var(--sidebar-border)`, `12px/500 var(--muted-foreground)` section headers, `14px` `10px`-radius nav links (`[data-active="true"]` filled with `var(--secondary)` `#262626` Dark / `#F5F5F5` Light and `var(--foreground)` ink).
  - **Center MDX `<article>` (`max-w-[860px]`)**: `28px/1.50 Geist 600` H1, `18px var(--muted-foreground)` lead, `Copy Markdown` + `Open ▾` LLM action buttons, `24px/1.333` `DocsH2` headings with hover-reveal `1.5px` Hugeicons `Link01Icon` copy button, numbered `<Steps>`, `13px/1.43 Geist Mono` Shiki `<pre>` blocks (`bg-card border rounded-xl`) + `#262626`/`#F5F5F5` `5px`-radius inline `<code>`, and **concentric `14px → 10px` dual-theme `<Screenshot />` frames** (`rounded-xl border bg-card p-1` → `rounded-lg` `1600×1000` light/dark WebP pair).
  - **Right `#nd-toc`**: Sticky `On this page` scroll-spy rail (`13px–14px`, active `1.5px` left indicator).

### 4.13 7-Layer Pixel Night Diorama Footer & Pure-CSS `0px` OS Radio Installer (`.site-footer`)
- **Curtain Reveal**: On `/`, `.site-page[data-home]` rounds its bottom corners to `0 0 33px 33px` (`#FDFDFD`) overlapping the `#150F66` night sky while the `3:1` `.footer-scene` rises `64px` on scroll (`image-rendering: pixelated` sky, 3 `steps(400)` cloud bands, hills, 2-frame moon halo, twinkling `#CDF6FF` pixel stars, glowing `#34D6FF` vault window, and 4 flying paper sheets shrinking into the doorway).
- **Zero-JS `0px` Radio Installer (`.footer-downloads`)**: Four visually hidden `<input type="radio" name="footer-system">` (`macOS`, `Windows`, `Linux`, `From source`) toggle sharp **`border-radius: 0px`** `14px Geist Mono` tabs (active tab `#2B3CFF` bg / `#FFFFFF` ink; idle `#B9B4FF`), a `46px`-tall `#2B3CFF` `15px Geist Mono` release bar (`better-vault-0.15.0-mac-arm64.dmg · 148 MB`), and two `40px` `0px`-radius action buttons (`Download` in `#FFFFFF`/`#17115C` + `Star us on GitHub 172` with `box-shadow: inset 0 0 0 1.5px #6A66E0`).
- **5-Column Sitemap & `#0E0A47` Status Bar**: `1.7fr repeat(4, 1fr)` sitemap (`13.5px Geist Mono #B9B4FF` headers, `14px/2.0 #E3E0FF` links) above a `33px`-tall `#0E0A47` `13.5px Geist Mono` strip anchored by a flush `0px`-radius `#CDF6FF` / `#17115C` `better-vault` brand chip, `0.15.0`, `MIT`, and copyright.

---

## 5. Accessibility, Motion Guardrails & Explicit Do / Don't Checklist

### 5.1 Accessibility & Reduced-Motion Contract
- **Contrast Minimums**: `#17115C` on `#FDFDFD` (`15.8:1` AAA), `#111111` on `#FFFFFF` (`18.8:1` AAA), `#FAFAFA` on `#0A0A0A` (`19.8:1` AAA), `#34D6FF` on `#150F66` (`10.3:1` AAA), `#666666` on `#FDFDFD` (`5.65:1` AA).
- **Keyboard Focus**: Marketing controls use `outline: 2px solid var(--color-bird-azure); outline-offset: 3px` on `:focus-visible`; Panel UI & Docs controls use `3px` `ring-ring/40` (`oklch(0.556 0 0 / 0.4)`).
- **`prefers-reduced-motion: reduce`**: Swap animated pixel WebPs for static PNGs, disable `animation-timeline: view()` transforms and `<HeroFlight />` flights, pause bot sway, and unwrap `.logo-marquee` into a static flex-wrapped grid.

### 5.2 Explicit "Do / Don't" Anti-Patterns for Engineers & AI Agents

| ✅ DO (`better-vault-precision` Authentic) | ❌ DON'T (Generic AI Drift / Anti-Pattern) |
| :--- | :--- |
| **DO** pair `#FDFDFD` warm paper with `#17115C` Ultramarine editorial ink (`Gabarito 800`), then switch to `#111111` (`Geist`) inside embedded `#FFFFFF` product wells. | **DON'T** dump `#000000` headlines onto `#FFFFFF` across marketing pages, or leak `#17115C` / pastel pads into the zero-chroma OKLCH workspace app. |
| **DO** keep all 5 Bento pastel pads (`#E3E0FF`, `#CFEBFF`, `#E6F8FF`, `#FFE1D6`, `#17115C`) **100% flat** with `0` outer border and `0` outer drop-shadow. | **DON'T** add linear/radial mesh gradients, glassmorphism borders, or fuzzy gray drop-shadows around Bento or Pricing cards. |
| **DO** bleed embedded UI wells flush out the bottom-right corner (`border-radius: 21px 0 0 0` or `18px 0 0 0`) inside `overflow: hidden` parent cards. | **DON'T** center 4-sided bordered white boxes inside pastel Bento cards with equal margins on all four edges. |
| **DO** tighten `Gabarito 800` display headlines to **sub-unit line-height (`0.90–0.96`)** with `-0.02em` to `-0.03em` tracking and `text-wrap: balance`. | **DON'T** set display headlines in `Inter 600` or default `1.25–1.40` line-height, which destroys Better-Vault's poster-grade editorial density. |
| **DO** overhang framed stages and Bento grids (`1320px` `--page-frame`) by **`60px` left and right** outside the `1200px` (`--page-inset`) prose column. | **DON'T** lock every section on the marketing page to a uniform `1200px` or `1280px` container width. |
| **DO** use `1.5px` (`#CFCBFF` / `#6A66E0` = exact `3px @2x`) on interactive outline pills/graph edges, and tint popover shadows with `#17115C` (`color-mix(in srgb, #17115C 45%, transparent)`). | **DON'T** use muddy `rgba(0,0,0,0.25)` shadows on floating passage/wiki-link popovers or blurry `1px` light-lavender borders on interactive pills. |
| **DO** enforce `image-rendering: pixelated` + `steps()` on twilight pixel scenes and **`border-radius: 0px`** on `.site-footer` OS tabs, file bars, and CTAs. | **DON'T** let browsers bilinear-blur pixel art, ease pixel sprite loops linearly, or put `9999px` rounded pills inside the pixel-art night footer. |
| **DO** build app & docs surfaces on **zero-chroma perceptual OKLCH** (`@panelui` on `@base-ui/react` + `shadcn base-nova` + `@kloq` + `Hugeicons 1.5px` + `Fumadocs shadcn.css`). | **DON'T** mix zinc/slate blue-tinted grays into Dark mode (`#0A0A0A`–`#262626` must stay `chroma = 0`), or use `2px` Lucide icons inside custom Panel UI / Vault views. |

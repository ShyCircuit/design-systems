# Better-Vault Precision — AI Coding-Agent Prompt Kit (`AI_PROMPT_KIT.md`)

> **8 Copy-Pasteable, Forensic-Calibrated Prompt Templates** for **Antigravity, Cursor, Claude Code, Windsurf, GitHub Copilot, v0, and Google Stitch**.  
> Engineered directly from the live Playwright DOM/CSS & open-source teardowns of [`https://www.better-vault.dev/`](https://www.better-vault.dev/) (`v0.15.0`) and [`github.com/better-vault/better-vault`](https://github.com/better-vault/better-vault) ([`FORENSIC_ANALYSIS.md`](./FORENSIC_ANALYSIS.md), [`PRODUCT_APP_AND_STUDIO_FORENSICS.md`](./PRODUCT_APP_AND_STUDIO_FORENSICS.md) & [`DESIGN.md`](./DESIGN.md)) to reproduce Better-Vault's Dual-World crispness, Frosted Vault Folders, 5-Scene Pixel Onboarding, and All 14 Studio Tools with zero generic AI template drift.

## Quick Setup

1. Copy [`DESIGN.md`](./DESIGN.md), [`tokens/tokens.css`](./tokens/tokens.css), and [`tokens/panelui-shadcn-preset.json`](./tokens/panelui-shadcn-preset.json) (plus [`tokens/tailwind-v4-theme.css`](./tokens/tailwind-v4-theme.css) or [`tokens/tailwind.config.js`](./tokens/tailwind.config.js) if using Tailwind) into your project.
2. Paste **Prompt 1 (Master Dual-World System Prompt)** into `.cursorrules`, `CLAUDE.md`, `AGENTS.md`, or your persistent workspace instructions.
3. Select **Prompts 2–8** below for the exact surface you are building and replace `[BRACKETED_PLACEHOLDERS]` with your product details.

---

## 1. Master Dual-World System Prompt ("Adopt Better-Vault Chromatic Editorial & OKLCH Panel Precision")

> **Best for**: `.cursorrules`, `CLAUDE.md`, `AGENTS.md`, or global workspace rules across any marketing, product app, or documentation build.

```markdown
You are a Staff Design Engineer building interfaces strictly in the **Better-Vault Precision ("Ultramarine Chromatic Editorial & Achromatic OKLCH Panel Precision")** design system. Read `DESIGN.md` and `tokens/tokens.css` before writing any HTML, CSS, or React/Next.js code, and enforce all 7 Optical Crispness Pillars without exception:

1. STRICT DUAL-WORLD BOUNDARY (WORLD A vs. WORLD B):
   - **World A — Marketing Storytelling (`.marketing`, `color-scheme: light`)**: Use warm cotton paper `#FDFDFD` (`var(--color-ground)`), Deep Bird Indigo `#17115C` (`var(--color-bird-indigo)`, 15.8:1 AAA) editorial ink, Electric Bird Blue `#2B3CFF` (`var(--color-bird-blue)`) brand CTAs/wiki-links, 5 flat chromatic pastel pads (`#E3E0FF` Lilac, `#CFEBFF` Sky, `#E6F8FF` Ice, `#FFE1D6` Peach, `#CDF6FF` Bird-Ice), and `#150F66` / `#0E0A47` pixel-art twilight Hero/Footer stages. Build marketing pages with 100% lean semantic HTML & CSS (native `<details>` menus/FAQs, `<input type="radio">` OS tabs, CSS `animation-timeline: view()` — zero Radix/Base UI bloat on marketing pages).
   - **World B — Product Workspace & Technical Docs (`Panel UI` App + `Fumadocs` `/docs`, Dark & Light Modes)**: Never leak `#17115C` or pastel Bento pads into the app shell. Use 100% zero-chroma (`chroma = 0`) perceptual OKLCH steps: Dark `#0A0A0A` (`oklch(0.145 0 0)` `--background`/`--frame`) -> `#101010` (`--sidebar`) -> `#111111` (`--panel`) -> `#171717` (`--card`/`--popover`) -> `#1A1A1A` (`--panel-line`) -> `#262626` (`--secondary`/`--muted`) with `oklch(1 0 0 / 10%)` `1px` borders and `#FAFAFA` ink; Light `#FFFFFF` -> `#FAFAFA` -> `#F6F6F6` -> `#F5F5F5` -> `#EDEDED` -> `#E5E5E5` with `#0A0A0A` ink, plus optional `[data-accent="blue"|"violet"|"teal"|"green"|"amber"|"orange"|"rose"]` user accent overrides.

2. VOICE-SEPARATED INK & FLAT PASTEL PADS + BOTTOM-RIGHT BLEED WELLS:
   - Never use CSS gradients, outer `1px` borders, or outer drop-shadows on `.bento-card` (`27px` radius), `.plan-card` (`30px`), or `.note-stage` (`33px`).
   - Whenever an embedded product window sits inside a pastel pad, give it a `#FFFFFF` background, switch its text ink to neutral `#111111` (`var(--color-ink)`, `#666666` muted) so product UI ink separates visually from `#17115C` editorial ink, and **round ONLY the top-left corner** (`border-radius: 21px 0 0 0` on `.note-window`, `18px 0 0 0` on `.bento-ui`), bleeding flush to the parent card's right and bottom `overflow: hidden` edges!

3. QUAD-FONT OPTICAL HIERARCHY & SUB-UNIT DISPLAY LEADING:
   - Enforce `-webkit-font-smoothing: antialiased; font-optical-sizing: auto`.
   - **`Gabarito` (`800` display, `700` subheads)**: Set `.site-display` headlines at sub-unit line-heights (`0.95` on `73.44px` Hero H1; `0.93` on `67.68px` Subpage H1; `0.90` on `53px` `-0.03em` Plan numerals; `1.00` on `38.5px–47.5px` Section H2s; `1.03` on `27px` Bento H3s) with `-0.02em` tracking and `text-wrap: balance`.
   - **`Geist` (`400–700`)**: Use for all UI controls, embedded Vault notes (`29.5px/1.10` `-0.025em` H2, `17px/1.60` prose), flashcards (`23px/1.20` `-0.02em`), usage counters (`59px/0.90` `-0.04em`), and `/docs` prose (`28px` H1, `24px` H2, `16px/1.75` body).
   - **`Geist Mono` (`400–600`)**: Reserve strictly for `[PDF 7]` citations, MCP logs, tabular GitHub star counts, byte sizes, OS radio tabs, and `13px` Shiki code blocks (`Pixelify Sans` for pixel vault signage).

4. DUAL-RAIL `60px` OVERHANG, SURGICAL `1.5px` RETINA HAIRLINES & CONCENTRIC RADII:
   - Align marketing prose/tables/FAQs to `--page-inset: max(86px, calc((100vw - 1200px) / 2))` (`1200px`) and overhang major stages/Bento grids to `--page-frame: max(18px, calc((100vw - 1320px) / 2))` (`1320px` = exact `60px` bilateral overhang).
   - Use `1px solid #E5E5E5` (`var(--color-line)`) only on white-on-white seams; use `1.5px solid #CFCBFF` (`var(--color-pad-deep)`, exact `3px @2x` Retina) on interactive outline pills/inputs and `1.5px` `#6A66E0` on dark graph edges/footer buttons.
   - Cast indigo-tinted elevation shadows on floating marketing popovers (`0 18px 44px -22px color-mix(in srgb, #17115C 45%, transparent)`).
   - Maintain strict concentric inner radii (`33px -> 21px`, `19px -> 13px/12px`, `14px -> 10px/9px`, `12px -> 8px`), dropping intentionally to **`0px` sharp corners** on `.site-footer` OS installer controls to lock into the `image-rendering: pixelated` night diorama.
   - Render all icons as `24x24` `Hugeicons` at crisp `stroke-width="1.5"`. Verify `scrollWidth <= innerWidth` at `1440px` and `390px`.
```

---

## 2. Chromatic Bento & Pixel-Night Landing Page Prompt

> **Best for**: Flagship open-source AI, local-first knowledge base, developer tool, or agent memory landing pages modeled on [`inspiration-landing.html`](./inspiration-landing.html).

```markdown
Using `@DESIGN.md` and `@tokens/tokens.css`, build a flagship marketing landing page for **[PRODUCT_NAME]** (**[ONE_LINE_TAGLINE]**, featuring mascot **[MASCOT_NAME]** and local MCP agents **[AGENT_1]**, **[AGENT_2]**, and **[AGENT_3]**).

Implement Better-Vault's exact World A choreography, dual-rail geometry (`1200px` `--page-inset` inside `1320px` `--page-frame`), and interactive demos:

1. ADAPTIVE HEADER & DITHERED `#150F66` PIXEL-NIGHT HERO (`<HeroFlight />`):
   - Absolute transparent white navbar (`70px` height, `14px/500 Geist`, brand mark left, `Docs / Pricing / Roadmap / Download / Plugins`, `.tabular-nums` GitHub star count + `10px`-radius `#FFFFFF` `#17115C` `Get started` pill right; zero-JS `<details>` mobile menu at `<=760px`).
   - `clamp(600px, 100svh, 980px)` `#150F66` pixel-art twilight sky (`image-rendering: pixelated` Bayer-dithered `#0E0A47 -> #150F66 -> #2B3CFF` sky, pixel moon, twinkling `#CDF6FF` stars, pine silhouettes, and domed vault cottage with glowing `#CDF6FF` 4-pane window).
   - Interactive click-to-launch pixel paper-plane flight (`4.1s` `steps()` arc into the vault roof) carrying a `#FFFFFF` / `#17115C` `12.5px Geist Mono` flag cycling `reading -> linking -> remembered`.
   - `Gabarito 800` `73.44px / 0.95` (`-0.02em`) `#FFFFFF` 2-line H1, `18px` lead, `46px`-tall `14px`-radius white primary CTA (`Download for macOS`) + `#17115C` GitHub pill with concentric `9px`-radius `#2B3CFF` `Geist Mono` star badge, above `15px` category tagline.

2. OVERHANGING `1320px` LILAC `.note-stage` (`33px` RADIUS, `#E3E0FF`) & 3-PANE VAULT NOTE WORKSPACE:
   - Left `[MASCOT_NAME]` character + top-right 3 out-of-phase swaying helper bots (`3.4s ease-in-out`).
   - Bottom-right bleeding (`border-radius: 21px 0 0 0`) `#FFFFFF` 3-pane `.note-window` (`#111111` ink):
     - Left `204px` `#F7F7F7` `Notes` rail (clicking any of 5 notes dynamically updates the center editor, provenance chip, & right activity log; active row `#FFFFFF`, `10px` radius, `var(--shadow-note-tab)`).
     - Center Markdown note (`#E3E0FF` `9px`-radius `By Claude` chip, `29.5px/1.10` `-0.025em` `Geist 600` heading, `17px/1.60` prose with clickable `#2B3CFF` wiki-links).
     - Right `224px` `1px solid #E5E5E5` `Today in this vault` multi-agent provenance rail.

3. `1200px` SHARED MEMORY 3-COLUMN DIAGRAM:
   - `47.5px / 1.00 Gabarito 800` `#17115C` H2 + `256px | 1fr | 256px` grid: `You put in` (`46px` `14px`-radius `#FFFFFF` `1px solid #E5E5E5` source cards with `1.5px` Hugeicons) -> central mascot illustration -> `Agents use` (agent cards with right-aligned `12.5px Geist Mono #666666` MCP tool names `read_note`, `search_vault`, `write_note`, `run_skill`).

4. 12-COLUMN (`17px` GAP) FLAT CHROMATIC BENTO GRID (`27px` RADIUS, `0` GRADIENTS, `0` BORDERS, `18px 0 0 0` BLEED WELLS):
   - **Row 1 (`7 + 5`, `484px`)**:
     - Sky `#CFEBFF`: Cited Q&A Chat with clickable `[PDF 7]` / `[PDF 4]` `8px`-radius `Geist Mono` badges (active `#111111`) switching an indigo-shadowed `19px` `.demo-popover` containing a `#CDF6FF` `4px`-radius `<mark>` passage highlight.
     - Lilac `#E3E0FF`: Live `[[Wiki-Link]]` editor with `19px` autocomplete popover (`13px` `#E3E0FF` active option).
   - **Row 2 (`5 + 7`, `524px`)**:
     - Indigo `#17115C` / `#150F66`: Interactive SVG Knowledge Graph (`#FFFFFF` `r=15` hub, `#34D6FF` `r=9` primary, `#CFCBFF` `r=6` secondary, `#6A66E0` `1.5px` edges, and `6px #150F66` `paint-order: stroke` text halos).
     - Peach `#FFE1D6`: Dual-Host Audio Overview studio + `#FFFFFF` player well (`46x46px` `18px`-radius `#111111` play/pause squircle + 71-bar `#0B8A5F` green / `#6D3FE0` violet SVG soundwave + cited transcript).
   - **Row 3 (`7 + 5`, `484px`)**:
     - Lilac `#E3E0FF`: 10-pill Studio tool switcher (`14px` `#F7F7F7` pills -> `#111111` active) + flippable `20px`-radius `#E3E0FF` Study Flashcard (`23px/1.20` `-0.02em`, `Flip · 3 of 12`).
     - Ice `#E6F8FF`: Full-pad Whiteboard illustration + floating concentric `12px -> 8px` `#FFFFFF` tool palette (`var(--shadow-indigo-toolbar)`).
   - **Row 4 (`span 12`, `#17115C` outer / `#150F66` `18px 0 0 0` terminal)**:
     - `38.5px` `Agents that remember yesterday` + `15px/30px Geist Mono` MCP trace (`#34D6FF` quoted note titles) + `19px` `#FFFFFF` human-in-the-loop approval card (`Change Release checklist?` + concentric `12px` `#111111` `Allow` pill).

5. SPLIT `#17115C` / `#E3E0FF` PRIVACY VAULT, TOP-RULE `<details>` FAQ & `0px` PIXEL-NIGHT FOOTER:
   - `1320px` `33px`-radius split Local-First Privacy card, borderless top-rule (`1px solid #E5E5E5`) `<details>` FAQ, `#FDFDFD` `0 0 33px 33px` bottom curtain over the `#150F66` pixel-art night diorama, pure-CSS `<input type="radio">` **`0px`-corner** OS installer tabs (`macOS | Windows | Linux | From source`) + `#2B3CFF` filename bar, 5-column sitemap, and `#0E0A47` status strip with `#CDF6FF` brand badge.
```

---

## 3. Panel UI + Base UI OKLCH Knowledge & AI Studio App Prompt

> **Best for**: Local-first AI notebooks, RAG research studios, Obsidian-style PKM workspaces, and MCP agent control centers modeled on [`inspiration-dashboard.html`](./inspiration-dashboard.html).

```markdown
Using `@DESIGN.md`, `@tokens/tokens.css`, and `@tokens/panelui-shadcn-preset.json`, build an ultra-crisp multi-view Knowledge & AI Research Studio workspace for **[APP_NAME]** adhering strictly to **World B (Zero-Chroma Perceptual OKLCH `Panel UI` Precision)**.

Enforce these exact `Panel UI` (`@panelui` on `@base-ui/react`) + `shadcn base-nova` + `@kloq` + `Hugeicons (1.5px)` rules across both **Dark (`#0A0A0A`)** and **Light (`#FFFFFF`)** modes plus all **7 `[data-accent]` OKLCH user accents**:

1. FRAMELESS `page-panel` SHELL & `<dialog>` `⌘K` COMMAND PALETTE:
   - Outer `--frame` (`#0A0A0A` Dark / `#F6F6F6` Light) wrapping a borderless left Vault navigation rail (with Frosted Glass Vault Folder tiles `.vault-frame` whose tilted `--vault-sheet` paper lifts `translateY(-7%)` on hover!) and the active `16px`-radius `page-panel` (`background: var(--panel)` `#111111` Dark / `#FFFFFF` Light; `border: 1px solid var(--panel-line)` `#1A1A1A` / `#EDEDED`).
   - Top 3-zone workspace header: `@panelui` `ButtonGroup` (`Settings` + `Create`, `History`), center Notebook switcher (`[ACTIVE_NOTEBOOK_TITLE] ▾`), right segmented tabs (`Chat | Sources [N] | Studio`), Dark/Light + 7-Accent theme picker, and native `<dialog>` `⌘K` Command Palette.
   - Apply `--shadow-panel-btn` (`0 1px 2px 0 rgb(0 0 0 / 0.05), inset 0 1px 0 rgb(255 255 255 / 0.12)`) to specular primary/outline buttons and `1.5px` stroke width to all `24x24` Hugeicons.

2. VIEW 1 — 12-TOOL `STUDIO` SHEET, CITED AI CHAT & `@panelui` `PROMPT` COMPOSER:
   - Docked left `Studio` panel (`16px` radius, `1px solid var(--border)`): 2-column grid of 12 generative study tools (`Audio Overview`, `Reports`, `Flashcards`, `Quiz`, `Mind map`, `Data table`, `Anatomy New`, `Slide deck`, `Infographic`, `Whiteboard New`, `Canvas New`, `Notes New`) — clicking any tool renders an interactive live artifact preview (flippable Flashcard deck, Dual-Host Soundwave player, SVG Mind Map, or Data Table).
   - Main Cited Chat & Source Inspector: user prompt bubbles, AI responses with clickable `[1]`, `[2]`, `[3]` `Geist Mono` citation chips opening the highlighted source PDF passage drawer, and floating bottom `@panelui` `prompt` composer with BYOK `model-picker` (`Claude / OpenAI / Gemini / Ollama Local`) and `soundwave` voice toggle.

3. VIEW 2 — MARKDOWN VAULT NOTES, FORCE GRAPH & `@kloq` SCHEDULE CALENDAR:
   - Linked Markdown note editor supporting live `[[wiki-link]]` chips and backlinks (`29.5px/1.10` `-0.025em` `Geist 600` title, `17px/1.60` prose) beside a right split pane toggling between an interactive **Force-Directed Vault Graph** and a **`@kloq` Spaced-Repetition & Bot Automation Schedule Calendar** (`1px solid var(--border)` OKLCH day grid, `tabular-nums`, `1.5px` Hugeicons, scheduled agent runs).

4. VIEW 3 — LOCAL MCP SERVER, HUMAN-APPROVAL QUEUE & SANDBOXED PLUGINS:
   - Live `stdio://` MCP server telemetry, connected agent audit log (`Claude Code`, `Cursor`, `Codex`), interactive `write_note` / `install_plugin` human-approval queue with diff preview & `Allow` / `Deny` actions, and sandboxed Plugin gallery with Creator Mode default-off permission switches.
```

---

## 4. Fumadocs Dual-Theme Documentation Shell Prompt

> **Best for**: Developer documentation portals, MCP integration guides, and open-source handbooks unified with a zero-chroma OKLCH product app.

```markdown
Using `@DESIGN.md` and `@tokens/tokens.css`, build a dual-theme (`Dark #0A0A0A` & `Light #FFFFFF`) technical documentation portal for **[DOCS_PRODUCT_NAME]** modeled on Better-Vault's **`Fumadocs UI 16.17.8` (`fumadocs-ui/layouts/notebook`) + `Panel UI` OKLCH token bridge**:

1. ZERO-CHROMA OKLCH TOKEN BRIDGE (`shadcn.css` -> `tokens.css`):
   - Map every documentation surface directly to Panel UI's zero-chroma OKLCH tokens:
     - Dark: `#0A0A0A` `--background`, `#101010` `#nd-sidebar`, `#171717` `--card`, `#262626` active nav & inline `<code>`, `rgba(255,255,255,0.10)` `1px` `--border`, `#FAFAFA` `--foreground`, `#A1A1A1` `--muted-foreground`.
     - Light: `#FFFFFF` `--background`/`--card`, `#FAFAFA` `#nd-sidebar`, `#F5F5F5` active nav & inline `<code>`, `#E5E5E5` `1px` `--border`, `#0A0A0A` `--foreground`, `#737373` `--muted-foreground`.

2. STICKY `56px` `blur(12px)` TOP `#nd-subnav` & 3-COLUMN NOTEBOOK LAYOUT:
   - Top bar (`height: 56px; background: color-mix(in oklab, var(--background) 80%, transparent); backdrop-filter: blur(12px); border-bottom: 1px solid var(--border)`): brand mark left, centered `⌘K` search omnibar (`border: 1px solid var(--input)` leading to `<dialog>` search modal), top nav links, `.tabular-nums` GitHub stars, and instant Sun/Moon theme switcher pill.
   - **Left `#nd-sidebar` (`268px`, sticky)**: `12px/500 var(--muted-foreground)` group headings (`Get started`, `Using [PRODUCT]`, `Studio & MCP`) and `14px` `10px`-radius links (`[data-active="true"]` styled with `background: var(--secondary); color: var(--foreground); font-weight: 500`).
   - **Right `#nd-toc` (`220px`, sticky)**: `On this page` scroll-spy rail tracking `h2`/`h3` sections via `IntersectionObserver` (collapsing cleanly below `1180px`).

3. MDX ARTICLE, LLM `Copy Markdown` TOOLBAR, `<Steps>`, SHIKI CODE & CONCENTRIC `<Screenshot />`:
   - Center `<article>` (`max-width: 860px`): `28px/1.50 Geist 600` H1, `18px/1.55 var(--muted-foreground)` lead paragraph, and a compact action row with working **`Copy Markdown`** + **`Open ▾`** (`Open in Claude / ChatGPT / Raw .md`) outline buttons.
   - `24px/1.333 Geist 600` `<h2>` headings (`scroll-margin-top: 7rem`) with hover-reveal `1.5px` Hugeicons `Link01Icon` anchor-copy button; `16px/1.75` prose with crisp underlined links; numbered `<Steps>` timeline; `13px/1.43 Geist Mono` Shiki code blocks (`background: var(--card); border: 1px solid var(--border); border-radius: 12px`) with one-click copy button; `#262626` / `#F5F5F5` `5px`-radius inline `<code>` pills.
   - **Concentric Dual-Theme `<Screenshot />` (`14px -> 10px`)**: `border-radius: 14px; border: 1px solid var(--border); background: var(--card); padding: 4px` framing an inner `10px`-radius `16:10` product workspace preview that automatically switches between Dark and Light themes whenever the Docs theme toggles!
```

---

## 5. Chromatic Pricing, Credit Usage & Plugin Directory Page Prompt

> **Best for**: Open-core / BYOK pricing pages, AI credit calculators, cross-platform download matrices, and sandboxed plugin marketplaces.

```markdown
Using `@DESIGN.md` and `@tokens/tokens.css`, build a Chromatic Editorial Pricing & Plugin Directory experience for **[PRODUCT_NAME]** on `#FDFDFD` warm paper with `#17115C` Ultramarine display typography:

1. CENTERED `64.8px` PRICING INTRO & 3-TIER CHROMATIC `.plan-grid` (`30px` RADIUS, `0` BORDERS):
   - `Gabarito 800` `clamp(48px, 4.5vw, 64.8px)` (`line-height: 0.93`, `-0.02em`, `text-wrap: balance`) `#17115C` H1 (`"Free with your keys. A plan when you'd rather not."`) + `18px #666666` lead.
   - 3-column `1200px` grid (`gap: 17px`), each card `border-radius: 30px`, zero outer border, zero gradient, custom mascot header illustration, `22.5px Gabarito 800` tier name, **`53px / 0.90` (`-0.03em`) `Gabarito 800` price numeral**, full-width `46px` `14px`-radius CTA, and `1px solid color-mix(in srgb, currentColor 16%, transparent)` top-ruled feature rows:
     - **Free (`#E6F8FF` Ice, `#17115C` ink)**: `$0 forever` (BYOK / local models), `#FFFFFF` `Download` CTA.
     - **Pro (`#17115C` Deep Bird Indigo body + `168px` `#E3E0FF` Lilac top art chamber, `#FFFFFF` ink)**: `$[PRO_PRICE] a month`, `#FFFFFF` (`#17115C` ink) `Get Pro` CTA.
     - **Max (`#FFE1D6` Peach, `#17115C` ink)**: `$[MAX_PRICE] a month`, `#2B3CFF` (`#FFFFFF` ink) `Get Max` CTA.

2. `7fr : 5fr` INTERACTIVE CREDIT USAGE BENTO & PRIVACY LEDGER:
   - Left Sky `#CFEBFF` card (`27px` radius) with `18px 0 0 0` `#FFFFFF` bleed well: interactive usage slider/estimator updating a **`59px / 0.90` (`-0.04em`) `Geist 700` `#111111` credit counter**, `12px`-tall `7px`-radius `#2B3CFF` progress bar, and `43x26px` `#111111` spend-cap switch.
   - Right Indigo `#17115C` card: `What stays with you` 2-column `<dl>` ledger (`#CFCBFF` keys, `#34D6FF` right-aligned local guarantees).

3. LIVE FILTERABLE `/plugins` DIRECTORY & CREATOR MODE SANDBOX CARD:
   - Interactive `aria-pressed` filter pills (`All`, `Studio tools`, `Mods`, `Themes` — active `#17115C` bg / `#FFFFFF` label / `#CFCBFF` `Geist Mono` count; idle `:hover` `#E3E0FF`) + `/` keyboard-shortcut search input & sort select (`border: 1.5px solid #CFCBFF; border-radius: 12px; min-height: 35px`).
   - 2-column `1200:630` plugin showcase cards (`1px solid #E5E5E5` preview frame, `21px Gabarito 700` title, category tag, and `#2B3CFF` `1.5px` Hugeicons `Shield01Icon` permission badge: `Needs no access` or `Uses your AI model`).
   - Borderless top-rule (`1px solid #E5E5E5`) feature comparison table (competitor column muted `#666666`) + native `<details>` FAQ.
```

---

## 6. Panel UI (`@panelui`) + `shadcn/ui` v4 (`base-nova`) + `@kloq` + Hugeicons Setup Prompt

> **Best for**: Bootstrapping a new React 19 / Next.js 16 / Vite 8 + Tailwind CSS v4 codebase — or refactoring a stock `shadcn/ui` project — to Better-Vault's exact 3-Registry OKLCH architecture.

```markdown
Configure or refactor this React + Tailwind CSS v4 repository to match Better-Vault's exact **3-Registry Zero-Chroma OKLCH Component Architecture** (`@panelui` + `shadcn/ui v4 base-nova` + `@kloq` + `Hugeicons`):

1. CONFIGURE `components.json` WITH ALL 3 REGISTRIES:
   - Set `"style": "base-nova"`, `"baseColor": "neutral"`, `"cssVariables": true`, and `"iconLibrary": "hugeicons"`.
   - Register `"@panelui": "https://panelui.dev/r/web/{name}.json"` (`@/components/panelui`) and `"@kloq": "https://coss.com/kloq/r/{name}.json"` (`@/components/kloq`), keeping `@/components/ui` strictly as a fallback for primitives not provided by `@panelui` (`scroll-area`, `sonner`, `hover-card`, `slider`, `toggle-group`).
   - Install `@base-ui/react@^1.9.0`, `tailwind-variants@^3.3.1`, `@hugeicons/react@^1.1.10`, and `@hugeicons/core-free-icons@^4.3.5`.

2. REPLACE ZINC/SLATE TOKENS WITH ZERO-CHROMA PERCEPTUAL OKLCH (`tokens.css`):
   - Remove any blue-tinted `slate`/`zinc` grays. Define `:root` (Light) and `.dark` (Dark) with `chroma = 0` across every structural surface:
     - Dark (`.dark`): `--background: oklch(0.145 0 0)` (`#0A0A0A`), `--frame: oklch(0.145 0 0)`, `--sidebar: oklch(0.175 0 0)` (`#101010`), `--panel: oklch(0.178 0 0)` (`#111111`), `--card: oklch(0.205 0 0)` (`#171717`), `--popover: oklch(0.205 0 0)`, `--panel-line: oklch(0.218 0 0)` (`#1A1A1A`), `--secondary`/`--muted`/`--accent`: `oklch(0.269 0 0)` (`#262626`), `--border`/`--sidebar-border`: `oklch(1 0 0 / 10%)`, `--input: oklch(1 0 0 / 15%)`, `--ring: oklch(0.556 0 0)`, `--foreground: oklch(0.985 0 0)` (`#FAFAFA`), `--muted-foreground: oklch(0.708 0 0)` (`#A1A1A1`), `--primary: oklch(0.922 0 0)` (`#E5E5E5`), `--primary-foreground: oklch(0.205 0 0)` (`#171717`).
     - Light (`:root`): `--background`/`--panel`/`--card`/`--popover`: `oklch(1 0 0)` (`#FFFFFF`), `--sidebar: oklch(0.985 0 0)` (`#FAFAFA`), `--frame: oklch(0.973 0 0)` (`#F6F6F6`), `--secondary`/`--muted`/`--accent`: `oklch(0.97 0 0)` (`#F5F5F5`), `--panel-line: oklch(0.946 0 0)` (`#EDEDED`), `--border`/`--input`: `oklch(0.922 0 0)` (`#E5E5E5`), `--ring: oklch(0.708 0 0)`, `--foreground: oklch(0.145 0 0)` (`#0A0A0A`), `--muted-foreground: oklch(0.556 0 0)` (`#737373`), `--primary: oklch(0.205 0 0)` (`#171717`), `--primary-foreground: oklch(0.985 0 0)` (`#FAFAFA`).
   - Add `[data-accent="blue"|"violet"|"teal"|"green"|"amber"|"orange"|"rose"]` perceptual OKLCH overrides for `--primary` and `--ring`.

3. ENFORCE PANEL UI GEOMETRY, SPECULAR CONTROLS & HUGEICONS `1.5px` STROKES:
   - Base radius `--radius: 0.625rem` (`10px`), workspace container `.page-panel` (`border-radius: 16px; background: var(--panel); border: 1px solid var(--panel-line)` inside `background: var(--frame)`).
   - Give primary/outline `@panelui` buttons top specular rim highlights (`box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05), inset 0 1px 0 rgb(255 255 255 / 0.12)`) and `focus-visible:ring-3 focus-visible:ring-ring/40`.
   - Standardize all icons across `@panelui`, `@/components/ui`, and `@kloq` on `Hugeicons` (`24x24`, `strokeWidth={1.5}`), and load Variable `Geist` + `Geist Mono` with `-webkit-font-smoothing: antialiased`.
   - If the repo also hosts `Fumadocs UI`, import `@import "fumadocs-ui/css/shadcn.css"` after `tokens.css` so `/docs` shares the exact same zero-chroma OKLCH surfaces in Dark and Light modes.
```

---

## 7. Vault Home Frosted-Glass Folder Grid, 5-Scene Pixel Onboarding & 20-Provider BYOK Sheet Prompt

> **Best for**: Local-first desktop/web home screens, tactile notebook/project browsers, theatrical pixel-art onboarding modals, and zero-server BYOK AI provider panels modeled on [`PRODUCT_APP_AND_STUDIO_FORENSICS.md §A, §B, §F`](./PRODUCT_APP_AND_STUDIO_FORENSICS.md) and [`inspiration-dashboard.html`](./inspiration-dashboard.html).

```markdown
Using `@DESIGN.md`, `@PRODUCT_APP_AND_STUDIO_FORENSICS.md`, and `@tokens/tokens.css`, build the **Vault Home, 5-Scene Pixel Onboarding & 20-Provider BYOK Settings** experience for **[APP_NAME]** across both Dark (`#0A0A0A`) and Light (`#FFFFFF`) OKLCH modes + all 8 `html[data-accent]` presets:

1. FINDER-INSPIRED FRAME-VS-PANEL SHELL (`--frame` vs `.page-panel`):
   - Render the outer shell on `var(--frame)` (`#0A0A0A` Dark / `#F6F6F6` Light) with a borderless `256px` (`w-64`, collapsible to `60px` icon rail) `VaultSidebar`: wordmark + fold button, `Search ⌘K` (`bg-foreground/[0.045]`), `Library` (`Recent`, `All notebooks`, `Notes`, `Skills`, `Calendar`, `Bots`, `Automations` — `34px` rows, `10px` radius, active row `bg-foreground text-background`), `Vaults` (`My vault`, `Work`, `+ New vault`), and bottom `Settings · Saved on this device` trigger.
   - Float the main workspace inside a `16px`-radius `.page-panel` (`background: var(--panel)` `#111111` Dark / `#FFFFFF` Light; `border: 1px solid var(--panel-line)` `#1A1A1A` / `#EDEDED`; `margin: 8px 8px 8px 0`), with `< >` history buttons, editable `[VAULT_NAME]` header, Grid/List + sort controls, `+ New notebook` (`N` shortcut), and a bottom `44px` drag-target breadcrumb bar.

2. `PICK UP WHERE YOU LEFT OFF` MINIATURES & `4:3` FROSTED-GLASS TABBED FOLDERS:
   - Top 3-column grid of `22px`-radius (`bg-card ring-1 ring-border`) recent cards rendering live `16:9` `<WorkPreview />` miniatures (isometric 3D Anatomy figure, cited Chat turn, Note mini-graph).
   - Main folder grid (`repeat(auto-fill, minmax(11rem, 1fr))`): each `.vault-frame` (`aspect-ratio: 4 / 3`, `border-radius: 11% / 14.7%`, `box-shadow: 0 10px 30px -12px oklch(0 0 0 / 0.55)`) layers:
     1. `--vault-back` backplate (`oklch(0.145 0 0 / 0.10)` Light / `oklch(1 0 0 / 0.06)` Dark).
     2. 1–3 tilted `.vault-sheet` white paper cards (`-2.5deg` `0ms`, `1deg` `45ms`, `2.5deg` `90ms`, `border-radius: 9% / 12%`) that spring-lift `translateY(-7%) rotate(calc(var(--turn) * 1.4))` over `420ms cubic-bezier(0.34, 1.56, 0.64, 1)` on `:hover`!
     3. Front **20-point `clip-path` tabbed frosted pocket** (`top: 16%`, `polygon(0% 100%, 0% 15%, 0.4% 8%, 1.8% 3%, 4% 0.6%, 6.5% 0%, 31% 0%, 34.5% 1.2%, 37.5% 5.5%, 41% 14.5%, 43.8% 20.5%, 47% 23.2%, 50.5% 24%, 93.5% 24%, 96% 24.7%, 98.2% 27%, 99.6% 31.5%, 100% 38%, 100% 100%)`), `backdrop-filter: blur(9px) saturate(1.5)`, top white/18 specular sheen, OKLCH radial pigment mix (`62%/78%` Light vs `74%/84%` Dark across 6 hues: Green, Blue, Amber, Coral-Rose, Violet, Ink), and bare bottom-left SVG source-format marks (`PDF`, `M↓`, `W`, `YouTube`, `<>`).

3. 5-SCENE PIXEL ONBOARDING MODAL (`40x25` CELL-BY-CELL CANVAS PIXEL WIPE):
   - Full-viewport `#0E0A47` (`--night`) `12:7` `container-type: inline-size` `image-rendering: pixelated` modal progressing across `1. Evening -> 2. Wooden Vault Door -> 3. 3-Light Model Cards -> 4. Library Dropzone -> 5. Dawn`.
   - Transition between steps using an HTML5 `<canvas>` **`40 x 25` cell-by-cell pixel wipe** (`1150ms` radiating from `[0.9 * cols, 0.88 * rows]`) — zero blurry opacity cross-fades!
   - Include the live-editable **`5.4cqw` `Pixelify Sans` `#4A2F06` wooden door lintel sign**, 3-column model cards flipping the selected option to `.theme-light` (`#FFFFFF` / `#17115C`) with key-prefix auto-detection (`sk-ant-`, `sk-`, `AIza`), four `26x26px` `6px` `#34D6FF` `steps(4)` pulsing dropzone L-brackets, and `14x14px` `#FFC23D` square progress pips.

4. 20-PROVIDER BYOK SETTINGS SHEET & LOOPBACK `127.0.0.1` MCP PANEL:
   - Slide-over `AI providers` sheet with live search, `In use: Ollama · Ready` (`#00BC7D` status dot) + `LM Studio`, `ChatGPT` / `OpenCode` bridges, and 14 Cloud BYOK rows (`OpenAI`, `Anthropic`, `Google Gemini`, `DeepSeek`, `OpenRouter`, `Kimi`, `Mistral`, `xAI`, etc.) where pasting a key auto-enables the provider locally, alongside the Desktop `127.0.0.1:<port>/mcp` panel (`Read-only` lock + 7 granular write switches + 4 client config generators).
```

---

## 8. All 14 Studio Tools — Storybook Quiz/Flashcards, Isometric 3D Anatomy CAD, RoughJS Whiteboard & Spatial Canvas Prompt

> **Best for**: Building generative study studios, interactive STEM explainers, 3D isometric CAD diagrams, theme-adaptive hand-drawn whiteboards, and spatial canvases modeled on [`PRODUCT_APP_AND_STUDIO_FORENSICS.md §D`](./PRODUCT_APP_AND_STUDIO_FORENSICS.md).

```markdown
Using `@DESIGN.md`, `@PRODUCT_APP_AND_STUDIO_FORENSICS.md`, and `@tokens/tokens.css`, build the **14-Tool Generative Studio Suite & Cited Chat Composer** for **[NOTEBOOK_TITLE]** inside a zero-chroma OKLCH `.page-panel` supporting both Dark (`#0A0A0A`) and Light (`#FFFFFF`) themes:

1. 2-COLUMN `StudioSheet` LAUNCHER & UPGRADED CITED CHAT COMPOSER:
   - Left `2-column` grid of `56px`-tall (`rounded-2xl bg-muted/70`) tool tiles covering all **14 Studio tools** (`Audio Overview`, `Report`, `Flashcards`, `Quiz`, `Mind map`, `Data table`, `Source compare New`, `Anatomy New`, `Slide deck`, `Infographic`, `Artifacts New`, `Whiteboard New`, `Canvas New`, `Notes New`), badging `New` in `bg-info/15 text-info` (`#2B7FFF`).
   - Floating `max-w-3xl` Panel `Prompt` with bidirectional `#2B7FFF` (`--info`) `[1][2][3]` citation ↔ reference highlights, borderless `18px` `bg-foreground/7` leaning-sheet (`-rotate-5`) cards, **`ComposerModelPicker`** (`⌥S` favorite, `⌥1..9` hotkeys, 8 `Effort` levels `Default..Max`), and **`16x16px` SVG Context `Usage` Ring** (`<70%` `#2B7FFF`, `70–90%` `#FE9A00`, `>=90%` `#FF6467` + `RollingNumber` breakdown).

2. STORYBOOK GROUND-LOCKED LEARNING TOOLS (`Quiz` `#E3E0FF` & `Flashcards` `#CFEBFF`):
   - Even when the app is in Dark Mode, lock learning stages to `.theme-light` pastel grounds with `#17115C` (`--on-pad`) ink:
     - **`Quiz` (`#E3E0FF` Lavender Pad)**: Segmented `8px` progress bar, left reactive mascot pose (`think` -> `yes` / `puzzled` -> `cheer`), `44px` question H3, **`2 x 2` `26px`-radius `#FFFFFF` option cards** (`44x44px` `#E3E0FF` `A..D` badges; correct inverts to `#17115C` + `#00BC7D` tick; wrong blushes `#FFE1D6` Peach), and expandable `Show a hint` drawer.
     - **`Flashcards` (`#CFEBFF` Sky Pad)**: Hopping mascot peeking over an `aspect-[16/9]` **`36px`-radius `[perspective:1800px]` `rotateX(180deg)` 3D flip deck** (`#FFFFFF` `40px` prompt front -> `#17115C` `28px` cited answer back) + dual `76px` `Still learning` / `I knew it` tally cards.

3. EXPLODABLE ISOMETRIC 3D `Anatomy` CAD STAGE (`#0B0B0B` DARK / `#F2F2EF` LIGHT):
   - Technical isometric 3D SVG assembly (`0.6px` `vector-effect: non-scaling-stroke`, shaded CAD faces `#181818..#0F0F0F` Dark / `#F4F4F1..#DCDCD9` Light) where hovering/clicking a part blends `24%` `--info` (`#2B7FFF`) in `oklab` (`1.2px` `--info` stroke) and routes **collision-avoiding orthogonal elbow leader lines (`RISE=30, RUN=18`)** to outer margin pills.
   - Bottom `64px` tour dock (`< 1 / N >`, `6s` auto-play bar, and **`[Take apart]` (`E` hotkey) explode toggle** smoothly separating 3D parts along explode vectors!) + right `24.5rem` `How it works | Parts` inspector + 1-click **`Annotate`** handoff to `Whiteboard`.

4. THEME-ADAPTIVE `Whiteboard` (`roughjs` + `Excalifont`), `Source Compare`, `Pele` `Mind Map` & OBSIDIAN `Canvas`:
   - **`Whiteboard`**: Dotted canvas rendering cross-hatched `roughjs` shapes and `Excalifont` handwritten labels bound to **7 semantic OKLCH `BoardColor` tokens** (`ink`, `grey`, `red`, `green`, `blue`, `amber`, `violet` mixed `18%/30%` with `--background` so sketches automatically invert between Dark and Light!), floating draggable `PanelToolbar`, and bottom `AskAiBar` with Whisper voice.
   - **`Source Compare`**: Sticky `Topic` column + 2–4 cited source columns + semantic Verdict `<Badge>` column (`Agree` `success`, `Differ` `warning`, `Conflict` `destructive`, `Only one` `secondary`).
   - **`Mind Map`, `Audio Overview`, `Slide Deck` & Spatial `Canvas`**: `Tree | Diagram` `Pele` Mermaid switcher, 120-bar dual-host gradient `Soundwave`, `cqw`-scaled `16:9` slides, and edge-faded dot Obsidian `.canvas` with cubic-Bezier node connectors.
```

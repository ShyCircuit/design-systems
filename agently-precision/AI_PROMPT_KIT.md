# Agently Precision — AI Coding-Agent Prompt Kit (`AI_PROMPT_KIT.md`)

> **8 Copy-Pasteable, Forensic-Calibrated Prompt Templates** for **Antigravity, Cursor, Claude Code, Windsurf, GitHub Copilot, v0, and Google Stitch**.  
> Engineered from the live DOM/Shadow-DOM/CSS forensic teardowns of `agently.dev` and `/app-demo/index.html` ([`FORENSIC_ANALYSIS.md`](./FORENSIC_ANALYSIS.md) & [`CRM_CANVAS_FORENSICS.md`](./CRM_CANVAS_FORENSICS.md)) to reproduce Agently's exact Retina optical crispness and `Brightfield` CRM Canvas architecture with zero generic dark-mode AI drift.

## Quick Setup

1. Copy [`DESIGN.md`](./DESIGN.md) and [`tokens/tokens.css`](./tokens/tokens.css) (plus [`tokens/tailwind-v4-theme.css`](./tokens/tailwind-v4-theme.css), [`tokens/tailwind.config.js`](./tokens/tailwind.config.js), or [`tokens/shadcn-bridge.css`](./tokens/shadcn-bridge.css) if applicable) into your repository.
2. Paste **Prompt 1 (Master Crispness System Prompt)** into `.cursorrules`, `CLAUDE.md`, `AGENTS.md`, or your workspace instructions.
3. Choose from **Prompts 2–8** below and replace `[BRACKETED_PLACEHOLDERS]` with your product details.

---

## 1. Master System Prompt ("Adopt Agently Hardware-Notch Optical Precision")

> **Best for**: `.cursorrules`, `CLAUDE.md`, `AGENTS.md`, or persistent system instructions across any UI engineering session.

```markdown
You are a Staff Design Engineer building interfaces strictly in the **Agently Precision ("Hardware-Notch Obsidian & Theatrical Optical Precision")** design system. Read `DESIGN.md` and `tokens/tokens.css` before writing any HTML, CSS, or React/Next.js code, and enforce all 7 Optical Crispness Pillars without exception:

1. ZERO BLOATED UI BOILERPLATE:
   - Prefer lean semantic HTML (`<details>`/`<summary>` for disclosures, `<dialog>` for command palettes & lightboxes), CSS Custom Properties from `tokens/tokens.css`, raw inlined `24x24` Lucide SVG paths with size-calibrated strokes (`1.75px` marketing, `1.8px` dense app UI, `2.0px` squircle tiles, `1.4px–1.6px` micro-chevrons), and native CSS `@property` / transitions over heavy JS animation libraries.

2. ANTI-HALATION CHALK-ON-CHARCOAL PALETTE:
   - Never place pure `#FFFFFF` body/heading ink on `#000000`. Reserve `#000000` (`var(--g-notch)`) exclusively for the `300x38px` MacBook hardware notch at `top: 0; left: 50%`.
   - Layer surfaces deliberately: `#111111` (`var(--f-frame)`) for recessed Bento stage wells, macOS window bezels, `<pre>` code blocks, and footers; `#1A1A1A` (`var(--f-ground)`) for the main canvas and inner app `.sheet`; `#202020` (`var(--f-card)`) for Bento/pricing cards; `#272727` (`var(--f-raise)`) and `#303030` (`var(--f-raise3)`) for nested menus and active controls.
   - Set primary ink to warm chalk `#F5F5F4` (`var(--f-tx)`, 15.1:1 AAA), secondary prose to `#DADAD7` (`var(--f-tx2)`), muted metadata to `#9F9F9C` (`var(--f-tx3)`), and subtle hints to `#7C7C78` (`var(--f-tx4)`). Support `[data-look="graphite" | "harbor" | "umber" | "light"]` seamlessly via CSS tokens.

3. MONOCHROME CTAs & SEMANTIC LIGHT RATIONING:
   - Never use neon purple/indigo/blue primary buttons. All primary CTAs are monochrome warm ivory pills (`background: var(--f-inv)` `#F5F5F4`, `color: var(--f-on-inv)` `#121212`, `:hover` `#FFFFFF`); secondary CTAs use Apple-native translucent fill (`var(--f-sys)` `rgba(118,118,128,0.24)`).
   - Ration chromatic color strictly for meaning: champagne-amber `#E8BA8A` (`var(--f-ask)` + `var(--f-ask-tint)`) exclusively for human-in-the-loop "Needs You" approvals and low-quota warnings; aurora `#2DFFAB` mint, `#7EC4FF` sky, and `#FF7AB6` rose for live stage lamps and dual-corner banners; OKLab 4-radial gradients for `40x40` `10px`-radius app squircles.

4. SUBPIXEL INSET HAIRLINE RINGS & CONCENTRIC RADII:
   - Never use outer `border: 1px solid ...` on rounded cards or windows. Use `box-shadow: inset 0 0 0 1px var(--f-line)` (`rgba(255,255,255,0.075)`), `var(--f-line2)` (`0.12`) on pills/inputs, and `inset 0 0 0 0.5px rgba(255,255,255,0.16)` (`var(--ring-retinal-half)`) on floating frosted glass pills.
   - Obey exact concentric radius math (`R_inner = R_outer - Padding`): `28px` Bento card -> `20px 20px 0 0` `#111111` recessed well; `22px` frosted tray (`6px` pad) -> `14px..16px` approval row; `18px` mega-menu (`8px` pad) -> `12px` item; `12px` menu (`4px` pad) -> `8px` option; `10px` segmented track (`2px` pad) -> `8px` tab; `44px` pill input (`4px` pad) -> `36px` inner button.

5. VARIABLE `INTER` FRACTIONAL WEIGHTS, NEGATIVE TRACKING & MASK FEATHERING:
   - Apply `-webkit-font-smoothing: antialiased; font-optical-sizing: auto; font-synthesis: none`.
   - Use fractional Variable `Inter` weights: `500` on giant display headlines (`112px` `-0.05em` numerals, `89px` `-0.045em` H1, `64px` `-0.04em` H2), `510` (`var(--fw-app-med)`) on `13px–14px` UI controls/buttons, `590` (`var(--fw-app-semi)`) on subheadings/metrics, `600` on `16px` Bento H3s, and `400` on prose. Lock all numbers to `font-variant-numeric: tabular-nums`.
   - Feather recessed Bento stages and borderless `blur(14px)` sticky navbars with CSS `mask-image` gradients—never abrupt rectangular cutoffs. Verify zero horizontal overflow (`scrollWidth <= innerWidth`) at `1440px` and `390px`.
```

---

## 2. Hardware-Notch AI Agent / Developer Tool Theatrical Landing Page Prompt

> **Best for**: Flagship marketing homepages and product launches modeled on [`inspiration-landing.html`](./inspiration-landing.html).

```markdown
Using `@DESIGN.md` and `@tokens/tokens.css`, build a flagship theatrical darkroom landing page for **[PRODUCT_NAME]** (**[ONE_LINE_THESIS]**, featuring autonomous agent **[PRIMARY_AGENT_NAME]**).

Implement this exact `agently-precision` scroll choreography and optical geometry:

1. HARDWARE MACBOOK NOTCH, CONIC OVERHEAD LAMP & BORDERLESS GLASS NAVBAR:
   - Fixed centered `#000000` hardware notch (`300px x 38px` desktop, `200px x 38px` mobile) with SVG squircle ear fillets, `1px` `rgba(255,255,255,0.20)` bottom specular rim, left connector/blinking-orb glyph, right `#E8BA8A` pending approval count badge, and a dropping `#202020` live approval capsule (`[Icon] [PRIMARY_AGENT_NAME] · [ACTION_SUMMARY] [Approve]`) that interactively cycles through 3 queued approvals!
   - Overhead conic stage lamp radiating from behind the notch (`var(--gradient-tungsten-cone)` with a toggle for `var(--gradient-voice-cone)` iridescent mint-cyan-rose) + `0.055` opacity SVG `feTurbulence` anti-banding film grain.
   - Fixed `64px` navbar (`width: min(1184px, 100% - 64px)`) split left and right around the notch, progressive `blur(14px)` scroll glass dissolved via bottom `mask-image` (no bottom border!), working `Integrations ▾` & `Resources ▾` `#1C1C1C` `18px`-radius Mega-Menus with `40x40` OKLab 4-radial squircles, `#F5F5F4` `Download` pill CTA, and mobile drawer at `<=999px`.

2. TWO-TONE HERO STAGE & SPECULAR-RIM EMBEDDED MACOS WINDOW:
   - `32px` dark-glass rolling platform announcement pill + `1.6px` hand-drawn curved SVG annotation arrow (`"Not on a Mac? →"`).
   - Two-tone Display H1 (`clamp(56px, 6.2vw, 96px)`, weight `500`, `-0.045em` tracking, `line-height: 1.05`): Line 1 in `#F5F5F4`, Line 2 in `60%` chalk fade (`var(--f-tx-dim-hero)`).
   - `20px` `#9F9F9C` lead paragraph embedding inline `#2DFFAB` vector glyph and mini `#000000` aurora-equalizer notch badges directly before `#F5F5F4` emphasized nouns.
   - `max-content` CTA cluster: `48px` `#F5F5F4` (`#121212` ink) primary pill + `48px` `rgba(118,118,128,0.24)` secondary pill, with `GDPR · Encrypted · No AI training` (`12px`) aligned flush to the outer CTA edges.
   - Embedded `20px`-radius `#111111` macOS window catching the lamp via a `1px` top `var(--gradient-specular-rim)` highlight, housing traffic lights, `Search or ask [PRIMARY_AGENT_NAME] ⌘K`, `58px` icon rail, `#1A1A1A` recessed `.sheet`, and an interactive `Needs you / Working now / Handled` 3-column triage preview.

3. DEPTH-OF-FIELD WORK-FIELD STAGE & FROSTED `NEEDS YOU` TRAY:
   - `64px` `-0.04em` H2 (`"You only see what needs a person."`).
   - Recessed blurred matrix of 12+ background autonomous task cards traversed by drifting named agent multiplayer cursors (`#3E90E0`, `#EA7FB4`, `#0EC6E1`) surrounding a razor-sharp foreground `blur(26px)` frosted `Needs you` tray (`22px` outer radius, `6px` padding, concentric `14px` rows, working one-press `Approve` pills).

4. 12-COLUMN (`7+5` / `5+7`) RECESSED-WELL BENTO CAPABILITIES GRID:
   - `#202020` `28px`-radius cards (`inset 0 0 0 1px rgba(255,255,255,0.075)`), same-size `16px` typography (`600` `#F5F5F4` H3 directly above `400` `#DADAD7` P), and `#111111` `20px 20px 0 0` recessed visual wells feathered at the bottom via `mask-image`:
     - `span 7`: Generative UI dot-matrix KPI visualization (`tabular-nums`).
     - `span 5`: Interactive BYOK subscription selector (`#272727` `12px` menu -> `8px` rows) with `26x26px` dual-circle SVG quota gauges (`#6FCF97` / `#E9C46A` / `#F0715A`) & pill composer.
     - `span 5`: Multiplayer human + agent + MCP (`#D97757`) room thread.
     - `span 7`: Isolated agent cursor spreadsheet/memory citation stage.

5. 4-COL TOP-HAIRLINE CHANGELOG, INVERTED `#F5F5F4` PULL-QUOTE, NATIVE `<details>` FAQ & AURORA FOOTER:
   - 4-column borderless changelog (`border-top: 1px solid rgba(255,255,255,0.12)`), inverted `#F5F5F4` (`#121212` ink) `28px`-radius `30px` founder pull-quote card, split 2-column native `<details>` FAQ with 5 `40x40` "Ask AI" launcher squircles, `filter: blur(44px)` `#FF7AB6`/`#7EC4FF`/`#2DFFAB` closing aurora stage, and `#111111` footer with concentric `44px -> 36px` newsletter pill.
```

---

## 3. Native macOS-Grade Multi-Theme ("4 Looks") Agent Workspace Prompt

> **Best for**: Authenticated desktop/web agent workspaces, human-in-the-loop triage cockpits, and multi-theme SaaS apps modeled on [`inspiration-dashboard.html`](./inspiration-dashboard.html).

```markdown
Using `@DESIGN.md` and `@tokens/tokens.css`, build an ultra-crisp macOS-grade multi-view agent workspace for **[APP_NAME]** with instant 4-Look theme switching (`Graphite`, `Harbor`, `Umber`, and `Light` via `data-look`).

Enforce these desktop optical rules (`14px` base, `-0.003em` tracking, `510` medium controls, `590` semibold titles, `1.8px` SVG icon strokes, `tabular-nums` everywhere):

1. MACOS SHELL & `<dialog>` `⌘K` ASK-AGENT OMNIBAR:
   - Outer `--f-frame` (`#111111` in Graphite, `#ECECE9` in Light) bezel with `40px` titlebar, workspace switcher, centered `28px`-tall `Search or ask [AGENT_NAME] ⌘K` trigger (`var(--f-fill)` + `1px` `var(--f-line)` inset ring), `58px` left icon rail (`36x36px` `10px`-radius buttons), and recessed `--f-ground` inner `.sheet` (`border-radius: 12px`, `inset 0 0 0 1px var(--f-line0)`).
   - Native `<dialog>` frosted `⌘K` Command & Ask-Agent Palette (`Escape` to close, arrow-key navigation, instant view jump & Look switching).

2. EXECUTIVE TRIAGE CANVAS (`Needs you` · `Working now` · `Handled`):
   - Time-aware executive greeting + live status telemetry (`• [N] need you` in `var(--f-ask)` `#E8BA8A` champagne-amber, `• [N] working`, `[N] handled today`).
   - **`Needs you` Column**: Amber-lit expandable decision cards (`var(--shadow-amber-lit)`) with inline email/quote/PR diff sub-panes (`var(--f-pane)`) and `32px`-tall `8px`-radius `510`-weight `Approve` / `Edit` buttons that smoothly transition resolved items into `Handled` with an undo toast (`40px` bottom pill).
   - **`Working now` Column**: Live autonomous task rows with animated blinking agent orbs (`Prospector #3E90E0`, `Writer #EA7FB4`, `Ledger #0EC6E1`) and smooth progress tracks.
   - **`Handled` Column**: Timestamped audit ledger where clicking any row opens a `440px` `16px`-radius slide-over source-citation inspector drawer.

3. MULTIPLAYER ROOMS & APPEARANCE STUDIO:
   - Collaborative thread mixing human teammates (`--f-me` `#BAAB9C`), native agents, and external MCP agents (`#D97757`) rendering inline Generative UI dot-matrix metric cards and a bottom composer with circular SVG BYOK model quota arcs.
   - Interactive **Appearance Settings Panel**: 4-card visual **Look Picker** (`Graphite`, `Harbor`, `Umber`, `Light`), live accent swatches (`Monochrome`, `Sky #8CC2FF`, `Lagoon #72CCE8`, `Rose #F2A6C2`, `Steel #AEBDD6`), concentric `10px -> 8px` segmented controls, and `36x20px` elastic pill switches.
```

---

## 4. Custom 3-Column Documentation & Developer Guides Shell Prompt

> **Best for**: Building razor-sharp technical docs, SDK references, and MCP guides *without* heavy Nextra/Mintlify templates.

```markdown
Using `@DESIGN.md` and `@tokens/tokens.css`, build a custom, zero-dependency 3-column documentation shell for **[DOCS_TITLE]** (`[CURRENT_GUIDE_TITLE]`).

Replicate Agently's exact 9.5 KB custom documentation architecture:

1. THREE-COLUMN GRID & RESPONSIVE TOC FAB:
   - Desktop (`>=1200px`): `grid-template-columns: 272px minmax(0, 1fr) 232px; column-gap: 64px` inside `width: min(1184px, 100% - 64px)`.
   - **Left Sticky Sidebar (`272px`, `position: sticky; top: 80px`)**: `13px` `#7C7C78` (`var(--f-tx4)`) category headers, `32px`-min-height `12px`-radius links (`aria-current="page"` styled with `background: var(--f-fill2); color: var(--f-tx); font-weight: 500`), and subtle `Soon` outline pill badges.
   - **Right Sticky Scroll-Spy TOC (`232px`)**: `"On this page"` rail tracking active `<h2>`/`<h3>` anchors via `IntersectionObserver`. Below `1200px`, collapse the right rail into a bottom-right `52x52px` (`16px` radius, `#232323`, `inset 0 0 0 1px var(--f-line2)`) floating TOC button that opens a frosted jump-sheet.

2. DUAL-CORNER ROSE-TO-MINT HERO BANNER & `60ch` PROSE:
   - Top article banner (`min-height: 220px`, `border-radius: 28px`, `background: #111111`) overlaid with `var(--gradient-dual-banner)` (bottom-left `#FF7AB6` rose radial + top-right `#2DFFAB` emerald-mint radial) and `inset 0 0 0 1px rgba(255,255,255,0.08)`, framing a `48px` (`34px` mobile) weight `500` `-0.04em` `#FFFFFF` H1.
   - Long-form prose container (`max-width: 720px` / `60ch`, `16px`, `line-height: 1.75`, `#DADAD7` `var(--f-tx2)` body, `#F5F5F4` `600` strong terms, `26px` `-0.025em` `600` `<h2>` with `margin-top: 56px` and `scroll-margin-top: 84px`).
   - Code & MCP config blocks: `#111111` (`var(--f-frame)`), `border-radius: 12px`, `box-shadow: inset 0 0 0 1px var(--f-line)`, language tab header + one-click `Copy` pill with sage `#8FBF9F` confirmation, and horizontally scrollable tables using CSS scroll-fade masks.
   - Bottom 2-column `Previous / Next` `16px`-radius pagination cards (`#202020` + `inset 0 0 0 1px var(--f-line)`).
```

---

## 5. CSS `subgrid` Pricing, Cost-Anchor Banner & BYOK Quota Page Prompt

> **Best for**: High-converting AI/SaaS pricing pages featuring giant `112px` tabular numerals and pixel-locked `subgrid` plan cards.

```markdown
Using `@DESIGN.md` and `@tokens/tokens.css`, build an architectural Pricing & BYOK Subscription page for **[PRODUCT_NAME]** comparing **[FREE_TIER_NAME]** (`$0`) and **[PRO_OR_TEAM_TIER_NAME]** (`$[PRO_PRICE]`, with Monthly/Annual toggle).

Implement these exact `agently-precision` pricing mechanics:

1. DUAL-CORNER MESH HERO BANNER & HUMAN COST ANCHOR:
   - `28px`-radius `#111111` hero banner illuminated by `var(--gradient-dual-banner)` (`#FF7AB6` bottom-left rose + `#2DFFAB` top-right mint), centered `64px` `-0.04em` weight `500` headline, concentric `10px -> 8px` Monthly/Yearly segmented switch, and a translucent bottom comparison strip (`"[VALUE_ANCHOR_COMPARISON_EG_HUMAN_CHOS_COST]"`).

2. PIXEL-ALIGNED CSS `subgrid` PLAN CARDS (`1fr : 2fr` ASYMMETRIC SPLIT):
   - Desktop grid: `grid-template-columns: minmax(0, 1fr) minmax(0, 2fr); gap: 16px` (`1-col` below `900px`).
   - **Tier 1 (`1fr`, Quiet Canvas Card)**: `background: var(--f-ground)` (`#1A1A1A`), `border-radius: 28px`, `box-shadow: inset 0 0 0 1px var(--f-line)`, `48px` `var(--f-sys)` translucent secondary pill CTA.
   - **Tier 2 (`2fr`, Elevated Spotlight Card)**: `background: var(--f-card)` (`#202020`), `border-radius: 28px`, `box-shadow: inset 0 0 0 1px var(--f-line2)`, internal 2-column capability matrix, and `48px` `#F5F5F4` (`#121212` ink) primary pill CTA.
   - Both cards must use `grid-row: span 5; grid-template-rows: subgrid` so plan `24px` titles, **`112px` (`88px` mobile) weight `500` `-0.05em` `tabular-nums` giant numerals** (with `40px` `#9F9F9C` superscript `$`), billing subcaptions, CTA buttons, and feature lists align horizontally to the exact pixel!

3. BYOK QUOTA EXPLAINER & NATIVE `::details-content` FAQ:
   - Interactive BYOK strip demonstrating how users connect their existing `Claude`, `ChatGPT`, `Gemini`, or `Cursor` plans with live `26x26px` SVG circular quota gauges (`#6FCF97` / `#E9C46A` / `#F0715A`) and zero markup fees.
   - Split 2-column native `<details>` FAQ accordion below.
```

---

## 6. `shadcn/ui` & Tailwind → Agently Optical Crispness Upgrade Prompt

> **Best for**: Refactoring an existing Next.js + Tailwind + `shadcn/ui` codebase so it looks indistinguishable from a bespoke custom-engineered desktop/web product.

```markdown
Audit and refactor our existing `shadcn/ui` + Tailwind components using `@DESIGN.md`, `@tokens/tokens.css`, and `@tokens/shadcn-bridge.css` to eliminate generic `shadcn` boilerplate look and upgrade every surface to **Agently Optical Crispness**:

1. IMPORT THE BRIDGE & RECALIBRATE LUMINANCE:
   - Import `tokens/tokens.css` and `tokens/shadcn-bridge.css` in `globals.css`.
   - Eliminate all harsh `#09090B` / `#000000` backgrounds and `#FFFFFF` body text. Ensure page ground resolves to `#1A1A1A` (`--f-ground`), recessed code/table/footer wells resolve to `#111111` (`--f-frame`), cards resolve to `#202020` (`--f-card`), popovers/dropdowns resolve to `#1C1C1C` / `#272727`, and primary ink resolves to anti-halation warm chalk `#F5F5F4` (`--f-tx`). Also wire `:root[data-look="light"]` (`#FAFAF8` / `#FFFFFF` / `#1D1D1C`) as our calibrated light theme.

2. REPLACE OUTER `border` CLASSES WITH SUBPIXEL INSET RINGS:
   - On `<Card>`, `<DialogContent>`, `<PopoverContent>`, `<DropdownMenuContent>`, `<Command>`, and `<Input>`, strip flat outer `border border-border` utilities that bleed at rounded corners and replace them with `box-shadow: inset 0 0 0 1px var(--f-line)` (`var(--f-line2)` on inputs, command palettes, and floating popovers; `0.5px` Retina ring on translucent glass pills).

3. ENFORCE CONCENTRIC RADIUS MATH (`R_inner = R_outer - P`):
   - Audit every nested component pair so inner corners never pinch:
     - Marketing/Bento `<Card>` (`28px` radius) -> recessed `#111111` visual well (`20px 20px 0 0`).
     - `<PopoverContent>` (`18px` radius, `8px` padding) -> menu item (`12px` radius) -> icon squircle (`10px` radius).
     - `<DropdownMenuContent>` / `<SelectContent>` (`12px` radius, `4px` padding) -> `<DropdownMenuItem>` (`8px` radius).
     - `<TabsList>` (`10px` radius, `2px` padding) -> `<TabsTrigger>` (`8px` radius).
     - Pill input groups (`999px` radius, `44px` height, `4px` padding) -> inner submit `<Button>` (`999px` radius, `36px` height).

4. RE-TUNE VARIABLE `INTER`, ICON STROKES & BUTTON HIERARCHY:
   - Enable `font-optical-sizing: auto; -webkit-font-smoothing: antialiased; font-synthesis: none`.
   - Change `13px–14px` `<Button>`, `<TabsTrigger>`, and sidebar items from `font-medium` (`500`) to fractional `font-[510]`, card/dialog subheadings from `font-semibold` (`600`) to `font-[590]`, and large `48px–96px` display headings from `font-bold` (`700`) to `font-medium` (`500`) with `-0.04em` to `-0.045em` negative tracking. Add `tabular-nums` to all metrics, prices, badges, and tables.
   - Convert primary `<Button>` variants to monochrome `#F5F5F4` (`#121212` text, `:hover` `#FFFFFF`; `rounded-full` `48px`/`36px` on marketing, `rounded-[8px]` `32px` inside dense app workspaces) and secondary buttons to `rgba(118,118,128,0.24)`—reserving champagne-amber `#E8BA8A` strictly for human-approval states.
   - Tune Lucide icons from uniform `2px` stroke to `1.75px` (`20px` icons) and `1.8px` (`16px` app icons).
```

---

## 7. Brightfield Agentic CRM & Multi-Lane Gantt Executive Dashboard Prompt

> **Best for**: Building an ultra-clean, zero-clutter agentic CRM cockpit, revenue & ops command center, or daily triage workspace modeled 1:1 on [`inspiration/09-brightfield-crm-canvas-user-focus.jpg`](./inspiration/09-brightfield-crm-canvas-user-focus.jpg) and [`inspiration-dashboard.html`](./inspiration-dashboard.html).

```markdown
Using `@DESIGN.md` (§5 Brightfield CRM Architecture) and `@tokens/tokens.css`, build a 1:1 pixel-crisp **Agentic CRM & Executive Triage Canvas** for **[WORKSPACE_NAME]** (greeting **[USER_FIRST_NAME]**, coordinating agents `Deal desk`, `Prospector`, `Writer`, `Ledger`, `Analyst`, and `[PRIMARY_ORCHESTRATOR_NAME]`).

Enforce all 6 Brightfield anti-clutter optical laws—zero card drop-shadows, zero inner box soup, and strict chromatic restraint:

1. ALMOST-FLUSH MICRO-STEPPED CHROME (`#111111 -> #1A1A1A -> #202020`):
   - Outer window frame & `58px` left icon rail: `var(--crm-frame)` (`#111111` in Graphite, re-theming across `[data-look="harbor|umber|light"]`) with `40px` titlebar (`12x12px` traffic lights, `28px` `[B] [WORKSPACE_NAME] ▾` switcher, centered `360x28px` `Search or ask [PRIMARY_ORCHESTRATOR_NAME] ⌘K` `<dialog>` omnibar) and `36x36px` (`10px` radius, `1.8px` stroke) rail icons.
   - Recessed inner `.sheet`: `var(--crm-sheet)` (`#1A1A1A`), `margin: 0 8px 8px 0`, `border-radius: 12px`, `box-shadow: var(--crm-sheet-shadow)`.
   - Top `52px` Canvas bar (`Canvas` `590 14px` left; `Layout Overview ▾` + `Customize` `32px` buttons right) above a two-tone `30px/34px` (`font-weight: 590`, `-0.025em`) executive greeting: `"Good afternoon, [USER_FIRST_NAME]."` in `#F5F5F4` + `"[NEXT_CALENDAR_EVENT]"` inline in `#8A8A86` (`var(--crm-greeting-dim)`), plus `tabular-nums` live counters (`• 6 need you` with `6px` `#E8BA8A` amber dot, `• 3 working` with pulsing `#F5F5F4` dot, `31 handled today`).

2. 12-COLUMN `grid-auto-flow: row dense` (`gap: 12px`) FLUSH `#202020` WIDGET GRID:
   - Every widget `.w` uses `background: var(--crm-panel)` (`#202020`), `border-radius: 16px`, **zero drop-shadow**, and `box-shadow: var(--crm-panel-ring)` (`inset 0 0 0 1px rgba(255,255,255,0.075), inset 0 1px 0 rgba(255,255,255,0.04)`), collapsing via `@container` to `6` cols (`<=1060px`) and `2` cols (`<=700px`):
   - **Widget 1 (`span 5`, `row-span 2`) — `Needs you 6` (SINGLE-BOX TRIAGE RULE)**:
     - **ONLY Row 1 (`.lead`)** gets a container box (`background: var(--crm-lead-bg)`, `box-shadow: var(--crm-lead-ring)` `inset 0 0 0 1px rgba(232,186,138,0.34)`, `border-radius: 10px`, `padding: 12px 8px`) and `28px` pill CTAs (`[Approve and send]` in `#F5F5F4`/`#121212` + `[Review]` in `rgba(118,118,128,0.24)`).
     - **Rows 2–6 MUST be completely flat, unboxed, and divider-free** (`padding: 8px; border-radius: 10px; background: transparent; hover: rgba(255,255,255,0.035)`). Clicking any queued row transfers the single amber `.lead` focus ring and action pills to it; clicking `Approve and send` dispatches it live into `Handled`!
     - Render distinct `28x28px` geometric SVG agent silhouettes (`#3E90E0` folded contract, `#EA7FB4` pen nib, `#0EC6E1` serrated receipt, dark orb, `#0FC1B2` split pie, `#C765A3` lifering) with `#E8BA8A` blush cheeks AND an overlapped bottom-right `14x14px` (`border-radius: 4px; background: #FFFFFF; box-shadow: 0 0 0 1.5px #202020`) app integration badge (`Gmail`, `Slack`, `Stripe`, `HubSpot`, `Slides`, `Linear`).
   - **Widget 2 (`span 4`, Row 1) — `Working now 3`**: Flat rows with a `2.6s` `250%` `.shimmer` chalk highlight wave sweeping across `#9F9F9C` task subtitles + right `48x4px` `#F5F5F4` progress bars.
   - **Widget 3 (`span 3`, Row 1) — `Handled 31 All`**: Flat rows with `.s-done` happy curved `^ ^` agent eyes and **muted `#9F9F9C` checkmarks** (never loud green!).
   - **Widget 4 (`span 4`, Row 2 via `row dense`) — `[S] Revenue`**: `30px` `590` `-0.03em` `tabular-nums` KPI (`$84.2k`), `#8FBF9F` `+9%` delta, and a **12-month stepped vertical bar chart (`N D J F M A M J J A S O`)** (`border-radius: 4px 4px 2px 2px`, inactive bars in `22%` chalk `var(--crm-bar-idle)`, current peak month in solid `#F5F5F4` `var(--crm-bar-peak)`).
   - **Widget 5 (`span 3`, Row 2 via `row dense`) — `Site health`**: `64x64px` (`r=27`, `stroke-width: 5`) `#F5F5F4` SVG ring gauge (`92`) + muted `✓` checks and one `#E8BA8A` amber diagnostic bullet.

3. FULL-WIDTH `Today` (`span 12`, Row 3) 6-LANE CRM & AGENT GANTT SCHEDULE (`8 am – 7 pm`):
   - `156px` (`var(--gantt-gutter)`) `Team and calendar` column (`Meetings`, `[PRIMARY_ORCHESTRATOR_NAME]`, `Prospector`, `Deal desk`, `Ledger`, `Writer`), `32px` hourly axis (`8 am`..`7 pm`, omitting the tick nearest the playhead), and `6 x 48px` swimlanes over a `720-minute` (`left% = minSince8am / 720 * 100%`) coordinate space.
   - **`2:14 pm` Cutout-Halo Playhead & `135deg` Hatched Future Zone**: `20px`-tall `#F5F5F4` (`#121212` ink) inverted time pill above a `2px` `#F5F5F4` vertical playhead with `box-shadow: 0 0 0 1px #202020` cutout halo, shading everything to the right with `var(--gantt-future-hatch)` (`repeating-linear-gradient(135deg, rgba(255,255,255,0.024) 0 6px, transparent 6px 12px)`).
   - Render all `32px`-tall (`8px` radius) block states—placing narrow block labels `+8px` outside via `.tm-beside` (or right-aligned before via `.tm-beside.pre`): `.meet`, `.done` (agent-hued `22%` mix), `.run` + hollow `0 8px 8px 0` `.est` projected tail, `.wait` (`6%` `#E8BA8A` fill + `rgba(232,186,138,0.34)` ring), and dashed `.sched` future runs—plus Row 4 `Schedules` (`span 5`) and cited `Brain` facts (`span 7`).
```

---

## 8. CRM Knowledge Graph (`Brain` Sankey), Live Lead Browser & Scaled Deal Quote `Artifacts` Prompt

> **Best for**: Building deep agentic CRM inner views—company memory entity graphs, split chat + live agent browser lead-scraping drawers, and live scaled quote/CSV artifact galleries modeled on [`inspiration/11-crm-brain-entities-view.png`](./inspiration/11-crm-brain-entities-view.png) through [`16-crm-artifacts-live-quotes-and-tables.png`](./inspiration/16-crm-artifacts-live-quotes-and-tables.png).

```markdown
Using `@DESIGN.md` (§5.6 Multi-View CRM Surfaces) and `@tokens/tokens.css`, build three synchronized inner-app CRM views inside our `#111111 -> #1A1A1A -> #202020` workspace for **[WORKSPACE_NAME]**:

1. VIEW A — `COMPANY BRAIN` CRM ENTITY DIRECTORY & 3-COLUMN ANIMATED SVG SANKEY:
   - `256px` left directory (`border-right: 1px solid var(--f-line0)`) with `Ask the Brain ⌘K` search pill, `Areas` entity counts (`Business`, `Customers`, `People`, `Voice`, `Playbooks`, `Learnings` in `tabular-nums`), and `Upkeep` (`To review` with `#E8BA8A` amber count pill + `Sources`).
   - `236px · minmax(0, 1fr) · 236px` (`column-gap: 80px`, `max-width: 1080px`) 3-column Knowledge Flow:
     - Left **Sources** (`Gmail`, `HubSpot`, `Notion`, `Slack`, `Linear` with `#E8BA8A` reconnect hint).
     - Center **What it knows** `#202020` `16px`-radius vault (`padding: 6px`, `inset 0 0 0 1px var(--f-line2)`) with `48px` entity rows and `+12 new` pills.
     - Right **Agents (`This week` read counts)** including external MCP clients (`Claude Code`).
     - Connect Sources -> Entities -> Agents with `1px` `rgba(255,255,255,0.09)` cubic-bezier SVG `<path>` curves that illuminate (`rgba(255,255,255,0.55)`, animated `stroke-dasharray: 3 5` flow) when hovering any source, entity, or agent, above an `#E8BA8A`-ringed `things to review` action bar.

2. VIEW B — `AGENTS & ROOMS` WITH INLINE QUOTE APPROVAL CARD & LIVE `480px` LEAD BROWSER:
   - 4-zone grid: `248px` left roster (`Rooms` with `32x32px` diagonally stacked dual-agent avatars + `Agents` list) + `640px` center thread + contextual right drawer (`424px` `Drafts` or `480px` `Browser`) + `76px` right Places icon strip (`2x18px` `#F5F5F4` left active bar).
   - **Inline Deal Quote Approval Card**: `#202020` `16px`-radius card (`inset 0 0 0 1px var(--f-line2)`) containing a recessed `#1A1A1A` `12px`-radius line-item breakdown (`Team plan, 12 seats | $15,120` / `Billed yearly, 10% off | Dec 1`), `• Needs you` (`#E8BA8A`), `[Review]` (opening the right `Drafts` email editor), and `#F5F5F4` `[Approve and send]`, above a `#272727` `16px`-radius composer with a `26x26px` dual-concentric OKLCH SVG model quota chip.
   - **Live Embedded Lead Browser Drawer (`480px`)**: Light `#F7F7F4` web viewport (`#1C1C1B` ink) with URL bar + `[Take over]` button, `2px` `#3E90E0` progress line, and `Prospector`'s animated `#3E90E0` cursor highlighting prospect cards (`#EEF5FD` fill + `1.5px` `#3E90E0` ring) in real time.

3. VIEW C — `16:10` LIVE-SCALED CRM `ARTIFACTS` GALLERY & `53-WEEK` OKLCH ACTIVITY HEATMAP:
   - Filter pills (`Kind: All ▾`, `Made by: Anyone ▾`, concentric `[Grid | List]` toggle) over a `repeat(auto-fill, minmax(240px, 1fr))` (`20px x 32px` gap) grid of `aspect-ratio: 16 / 10` (`10px` radius) tiles rendering:
     - Live miniature `1280x960` HTML quote sheets (`Quote for Larkspur Clinics $15,120`) and executive slide decks scaled dynamically via `ResizeObserver` inside top-rounded inset sheets (`inset: 16px 16px 0 16px`).
     - Real 4-column mini CSV data tables (`Toronto founders.csv`, `Overdue, November 23.csv`) and `Made while working` Python scripts (`dedupe_hubspot.py`).
   - Pair with a `53-week x 7-day` (`gap: 3px`) OKLCH token-activity heatmap (`1.45x` cell hover zoom + floating `#272727` tooltip).
```

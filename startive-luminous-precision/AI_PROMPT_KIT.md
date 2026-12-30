# Startive AI Coding-Agent Prompt Kit (`AI_PROMPT_KIT.md`)

Copy-pasteable, production-tested prompt templates engineered for **Antigravity, Cursor, Claude Code, Windsurf, GitHub Copilot, v0, and Google Stitch**.

## How to Use This Kit

1. Copy [`DESIGN.md`](./DESIGN.md) and [`tokens/tokens.css`](./tokens/tokens.css) (plus [`tokens/tailwind.config.js`](./tokens/tailwind.config.js) or [`tokens/tailwind-v4-theme.css`](./tokens/tailwind-v4-theme.css) if using Tailwind) into your target repository.
2. Tag `@DESIGN.md` and `@tokens/tokens.css` in your AI assistant's context window (or paste **Prompt 1** into `.cursorrules` / `CLAUDE.md` / `AGENTS.md`).
3. Paste any of the specialized surface prompts (**Prompts 2–5**) below and replace the bracketed `[PLACEHOLDERS]` with your product details.

---

## 1. Master System Prompt ("Adopt the Startive Luminous Precision Design System")

> **Best for**: `.cursorrules`, `CLAUDE.md`, `AGENTS.md`, or the opening system message of any multi-file UI build session.

```markdown
You are a Principal Design Engineer building interfaces strictly in the **Startive ("Luminous Precision") Design System**. Before writing any HTML, CSS, Tailwind, or React/Next.js code, read `DESIGN.md` and `tokens/tokens.css` and treat every token and rule as mandatory law:

1. AESTHETIC & SURFACE ARCHITECTURE:
   - Light-first, airy architectural SaaS aesthetic. Never drift into dark-mode neon, purple/indigo Tailwind defaults (`indigo-600`), or heavy wireframe borders.
   - Base surfaces alternate between pure white (`var(--color-surface-white)` / `#FFFFFF`) for marketing canvases and elevated mini-UI widgets, cool ice (`var(--color-surface-ice)` / `#F1F6FD`) for recessed Bento stages and quiet feature cards, and soft app canvas (`var(--color-surface-canvas)` / `#F6F9FC`) for dense SaaS workspaces.
   - Hero entry stages open with `var(--gradient-hero-mesh)` (soft upper-left and upper-right sky-blue radial light beams fading seamlessly into `#FFFFFF`).

2. STRICT FOCAL COLOR BUDGET:
   - Royal Brand Blue (`var(--color-brand-primary)` / `#2076FA`) is rationed for maximum conversion focus: primary glossy CTA (`var(--gradient-cta-primary)` + `var(--shadow-cta-blue)`), 1-of-4 active spotlight cards (`var(--gradient-feature-active)`), primary chart strokes/active columns, `"New"` badges, and `:focus-visible` rings.
   - Deep Obsidian (`var(--color-ink-primary)` / `#010514`) anchors primary headlines, the floating navbar CTA pill, active sidebar navigation pills, and active segmented tabs.
   - Semantic indicators use `var(--color-success)` (`#5FB85F` / `var(--color-success-bg)`) for positive growth and `var(--color-danger)` (`#F83129` / `var(--color-danger-bg)`) for negative deltas or alerts.

3. SF PRO DISPLAY OPTICAL TYPOGRAPHY & TABULAR NUMERALS:
   - Use `var(--font-sans)` (`SF Pro Display` stack) with `-webkit-font-smoothing: antialiased`.
   - Enforce the inverse leading & optical tracking curve: Display XL (`clamp(2.75rem, 5.2vw, 4.25rem)`, `line-height: 1.06`, `letter-spacing: -0.035em`), Section Heading LG (`clamp(1.75rem, 2.8vw, 2.375rem)`, `line-height: 1.16`, `letter-spacing: -0.025em`), Body (`0.9375rem–1.0625rem`, `line-height: 1.58–1.60`).
   - Apply `.tabular-nums` (`font-variant-numeric: tabular-nums lining-nums`) on EVERY currency value, KPI metric, percentage badge, table column, pricing figure, and chart axis.

4. MATERIALS, FROSTED GLASS & BLUE-TINTED ELEVATION:
   - Never use muddy pure-black shadows (`rgba(0,0,0,0.25)`). Always use Startive's sapphire-navy tinted elevation tokens (`var(--shadow-card)`, `var(--shadow-card-hover)`, `var(--shadow-hero-frame)`, `var(--shadow-floating-pill)`, `var(--shadow-cta-blue)`).
   - Wrap embedded hero product previews and floating modals in concentric frosted-glass bezels (`background: var(--color-surface-glass-bezel)`, `backdrop-filter: var(--blur-glass)`, `border: 1px solid var(--color-border-glass)`, outer `32px` radius framing inner `20px` radius with `12px` padding).

5. MOTION, ACCESSIBILITY & RESPONSIVENESS:
   - Use `var(--ease-spring)` (`cubic-bezier(0.22, 1, 0.36, 1)`), subtle `:hover` lift (`translateY(-2px)`), tactile `:active` press (`scale(0.97)`), and full `@media (prefers-reduced-motion: reduce)` + `@media (prefers-reduced-transparency: reduce)` support.
   - Guarantee WCAG AA contrast, `:focus-visible` `2px solid var(--color-brand-primary)` rings, `>= 44px` touch targets, and zero horizontal overflow (`scrollWidth <= innerWidth`) from `390px` mobile up to `1440px+` desktop.
```

---

## 2. SaaS Marketing / Product Launch Landing Page Prompt

> **Best for**: Building a complete, conversion-engineered homepage or product launch page modeled on [`inspiration-landing.html`](./inspiration-landing.html).

```markdown
Using `@DESIGN.md` and `@tokens/tokens.css`, build a flagship, responsive SaaS marketing landing page for **[PRODUCT_NAME]** (**[ONE_LINE_VALUE_PROPOSITION]**, targeting **[TARGET_AUDIENCE]**).

Follow the exact Startive section cadence, component geometry, and visual hierarchy:

1. ATMOSPHERIC HERO STAGE (`var(--gradient-hero-mesh)`):
   - **Floating Pill Navbar**: Detached `#FFFFFF` capsule (`var(--radius-pill)`, `var(--shadow-floating-pill)`, `1px solid var(--color-border-subtle)`) with `[PRODUCT_NAME]` wordmark left, 5 centered nav links (`Features`, `Workflow`, `Customers`, `Pricing`, `FAQ`), `#010514` obsidian `Get Started` button right, and a working mobile drawer menu at `< 768px`.
   - **Announcement Launch Capsule**: White outer pill housing a `#2076FA` `"New"` pill badge + `"[LAUNCH_ANNOUNCEMENT_TEXT]"`.
   - **Display XL Headline**: Centered 2-line `SF Pro Display` headline (`var(--text-display-xl)`, `line-height: 1.06`, `letter-spacing: -0.035em`) using `var(--gradient-headline-fade)` on the top line and solid `#010514` on the punchline, followed by centered `max-width: 540px` muted subcopy (`var(--color-ink-muted)`).
   - **Dual CTA Row**: Luminous glossy blue primary CTA (`var(--gradient-cta-primary)`, `var(--shadow-cta-blue)`) + crisp `#FFFFFF` secondary CTA (`1px solid var(--color-border-subtle)`).
   - **Frosted-Glass Embedded Interactive Product Centerpiece**: Outer `32px` frosted glass bezel (`var(--color-surface-glass-bezel)`, `backdrop-filter: var(--blur-glass)`, `1px solid var(--color-border-glass)`, `var(--shadow-hero-frame)`) framing a live, interactive `20px`-radius mini application preview with sidebar, `tabular-nums` KPI cards, smooth `#2076FA` SVG cubic spline chart with floating callout pill, segmented breakdown bar, and working `Income / Expense / Savings` (or domain-equivalent) interactive bar chart tabs.

2. MONOCHROME SOCIAL PROOF STRIP:
   - Centered `"Trusted by [CUSTOMER_COUNT]+ teams around the world"` caption above 6 crisp inline SVG monochrome brand wordmarks (`opacity: 0.65`, `1.0` on hover).

3. 4-COLUMN "1-OF-4 SPOTLIGHT" FEATURE RHYTHM SECTION:
   - 2-column split header (`Why choose us` ice eyebrow pill + Heading LG left; supporting paragraph right).
   - 4 equal `20px`-radius cards (`repeat(4, minmax(0, 1fr))` desktop, `2-col` tablet, `1-col` mobile): Cards 1, 3, and 4 use calm `var(--color-surface-ice)` (`#F1F6FD`) with `44px` `#FFFFFF` circular icon badges; Card 2 is the active spotlight card using `var(--gradient-feature-active)` (`#2076FA -> #4D94FF -> #82B5FF`) with white typography and a `#FFFFFF` badge housing a `#2076FA` icon.

4. ASYMMETRIC 3+2 BENTO WORKFLOW GRID:
   - Centered eyebrow pill + Heading LG.
   - 6-column CSS grid where Row 1 has 3 cards (`span 2` each) and Row 2 has 2 wider analytical cards (`span 3` each). Each card places a floating, interactive `#FFFFFF` mini-UI widget (`var(--shadow-card)`, `14px` radius) inside a `#F1F6FD` `20px`-radius stage, with title and description stacked cleanly below the stage.

5. TWO 50/50 INTERACTIVE STORYTELLING SPLITS:
   - Row A: Left 3-item interactive accordion (expanded item morphs into a `#F1F6FD` card with `#2076FA` title/icon) that dynamically updates the right-hand stack of floating `#FFFFFF` activity/transaction rows.
   - Row B: Reversed visual-left / copy-right split with layered floating KPI receipt cards and checkmarked value bullets.

6. TESTIMONIAL CAROUSEL, FAQ CAPSULES & EDITORIAL CLOSING BANNER:
   - Executive testimonial card with `★★★★★` (`#F59E0B`), avatar chip, and signature `40px` square carousel nav buttons (`<` `#FFFFFF` bordered square + `>` `var(--gradient-cta-primary)` blue glossy square).
   - Centered smooth FAQ accordion using `#F1F6FD` rounded capsules (`max-width: 780px`).
   - Closing atmospheric banner featuring stacked italic + upright bold editorial typography (*`Solve`* **`Well`** / *`Grow`* **`Fast`** — or tailored brand verbs), glossy primary CTA + `#FFFFFF` icon-badge pill (`+` inside `#010514` circle), and clean multi-column footer.

Use pure inline SVGs for all icons, logos, avatars, and charts (zero external broken image URLs), and verify zero horizontal overflow at `1440px` and `390px`.
```

---

## 3. Financial / Analytics SaaS Dashboard & App Shell Prompt

> **Best for**: Building an authenticated SaaS web app, fintech portal, analytics cockpit, or multi-view admin shell modeled on [`inspiration-dashboard.html`](./inspiration-dashboard.html).

```markdown
Using `@DESIGN.md` and `@tokens/tokens.css`, build a production-grade SaaS application workspace for **[APP_NAME]** covering **[PRIMARY_WORKFLOW_EG_TREASURY_ANALYTICS_OR_BILLING]**.

Implement these exact Startive application shell, data visualization, and interaction patterns:

1. APP SHELL & NAVIGATION (`var(--color-surface-canvas)` `#F6F9FC` workspace + `#FFFFFF` cards):
   - **Left Sidebar (`248px` desktop, responsive off-canvas drawer `< 1024px`)**: `#FFFFFF` surface with `1px solid var(--color-border-subtle)` right border, brand emblem + collapse button, `Search` trigger pill with `⌘K` badge, uppercase section headers (`MAIN MENU`, `FEATURES`, `GENERAL` in `11px` `+0.06em` tracking), solid `#010514` obsidian active route pill with white text/icon, quiet `#334155` inactive links, and an `8px` `#2076FA` live status indicator dot.
   - **Top Workspace Bar**: Personalized greeting (`Welcome back, [USER_NAME]`), segmented timeframe filter (`This Month / Quarter / Full Year`), notification popover button, user profile chip, and a luminous glossy blue primary action button (`+ [PRIMARY_ACTION]`, `var(--gradient-cta-primary)`, `var(--shadow-cta-blue)`).
   - **Frosted-Glass `⌘K` Command Palette Modal**: Opens via `⌘K` / `Ctrl+K` or clicking Search, closes on `Escape` or backdrop click, uses `var(--color-surface-glass)` + `backdrop-filter: var(--blur-glass)` + `1px solid var(--color-border-glass)` + `var(--shadow-hero-frame)`, with instant keyboard-navigable action filtering.

2. EXECUTIVE KPI & CHART GRID (`tabular-nums` mandatory on all figures):
   - **Spline Area Chart Card**: Large `SF Pro Display` semibold KPI total (`var(--text-heading-md)`), `#010514` or `#5FB85F` positive delta pill (`+15% ↑`), smooth `#2076FA` cubic-bezier SVG curve with vertical sky-blue area gradient (`rgba(32,118,250,0.20) -> 0`), horizontal faint `#EDF2F9` gridlines, interactive hover scrub guide, white-ringed active node, and floating `#FFFFFF` tooltip pill.
   - **Segmented Breakdown Card**: KPI total + negative/alert coral badge (`-1.5% ↓` in `var(--color-danger)` on `var(--color-danger-bg)`), 3-item dot-matrix legend, and a `26px`-tall horizontal stacked bar split across `#2076FA` (primary), `#8AB9FF` (secondary), and `#E6ECF5` (tertiary) rounded segments.
   - **Interactive Multi-Series Column Chart Card**: Segmented pill tabs (`#010514` active tab pill) that smoothly morph 12 monthly vertical bars (`var(--ease-spring)`), keeping inactive columns in calm `#ECEFF4` while highlighting the active focal column in `var(--gradient-cta-primary)` with a floating white value callout above it.
   - **Upcoming Scheduled Items / Action List Card**: Clean avatar/brand-icon rows with date captions, `tabular-nums` amounts, status pills (`Scheduled`, `Auto-pay`), and a `+ Add` button triggering a smooth right-hand slide-over detail sheet.

3. FILTERABLE DATA TABLE & DETAIL DRAWER:
   - Status filter pills (`All`, `Completed` `#5FB85F`, `Scheduled` `#2076FA`, `Failed` `#F83129`), live search filter, bulk-selection action bar, right-aligned `tabular-nums` currency columns, and row-click slide-over inspector drawer.
```

---

## 4. Pricing, Comparison & FAQ Conversion Page Prompt

> **Best for**: Standalone SaaS pricing pages, upgrade modals, and plan comparison matrices.

```markdown
Using `@DESIGN.md` and `@tokens/tokens.css`, build a high-converting SaaS Pricing, Plan Comparison & FAQ page for **[PRODUCT_NAME]** with 3 tiers: **[TIER_1_NAME]** (`$[PRICE_1]/mo`), **[TIER_2_SPOTLIGHT_NAME]** (`$[PRICE_2]/mo` — most popular), and **[TIER_3_ENTERPRISE_NAME]** (`$[PRICE_3_OR_CUSTOM]`).

Enforce these Startive conversion rules:

1. HERO & BILLING CADENCE TOGGLE:
   - Atmospheric `var(--gradient-hero-mesh)` top wash with Floating Pill Navbar, `Transparent Pricing` ice eyebrow pill, centered Display XL headline, and subcopy.
   - Interactive **Monthly / Yearly** segmented pill switch (`background: var(--color-surface-ice)`, active option in solid `#010514` obsidian pill) paired with a `"Save 20%"` semantic green/blue badge. Switching billing cadence must smoothly update every tier price using `.tabular-nums` with zero width jitter.

2. 3-TIER SPOTLIGHT PRICING GRID (`max-width: 1200px`, `gap: 24px`):
   - **Tier 1 & Tier 3 (Quiet Frame Cards)**: `#FFFFFF` surface on `#F1F6FD` / `#FFFFFF` with `1px solid var(--color-border-subtle)`, `24px` radius (`var(--radius-xl)`), `--shadow-card`, `#010514` price lockup, `#5FB85F` checkmark feature bullets, and crisp `#FFFFFF` bordered or `#010514` obsidian CTA button.
   - **Tier 2 (Recommended Spotlight Tier)**: Elevated focal card featuring a `#2076FA` `"Most Popular"` capsule badge, `1.5px solid var(--color-brand-primary)` border (or subtle `var(--gradient-feature-active)` top header banner), `var(--shadow-card-hover)` blue-tinted elevation, and the full-width **Luminous Glossy Primary CTA** (`var(--gradient-cta-primary)` + `var(--shadow-cta-blue)`).

3. STICKY FEATURE COMPARISON TABLE:
   - Clean 4-column comparison matrix grouped by capability categories (`Core Financial Ops`, `Automation & AI`, `Security & Governance`).
   - Sticky glass header on scroll (`var(--color-surface-glass)` + `backdrop-filter: var(--blur-glass)`), subtle `1px solid var(--color-border-subtle)` horizontal dividers (zero heavy vertical grid cages!), `#5FB85F` check icons, `#94A3B8` dashes for unavailable items, and mobile horizontal-scroll or card-collapse layout below `768px`.

4. ENTERPRISE TRUST BANNER, FAQ CAPSULES & CLOSING CTA:
   - Bento-style SOC2 / GDPR / SLA reassurance strip in `#F1F6FD` ice cards with floating `#FFFFFF` security badges.
   - Interactive `Frequently asked questions` accordion (`max-width: 780px`, `#F1F6FD` capsules morphing to `#FFFFFF` + `var(--color-border-brand)` when expanded).
   - Closing editorial `*Start* **Smart** / *Scale* **Fast**` CTA banner.
```

---

## 5. Auth, Onboarding & Checkout Flow Prompt

> **Best for**: Sign-in / Sign-up screens, multi-step workspace creation wizards, and SaaS subscription checkout flows.

```markdown
Using `@DESIGN.md` and `@tokens/tokens.css`, build a frictionless, high-trust **[AUTH_OR_CHECKOUT_FLOW_NAME]** for **[PRODUCT_NAME]** (covering Sign In, Create Workspace, 3-Step Onboarding Setup, or Plan Checkout).

Apply Startive's "Luminous Precision" form and trust architecture:

1. SPLIT-SCREEN OR CENTERED FROSTED-GLASS STAGE:
   - Desktop (`>= 1024px`): 50/50 split where the **Left Pane** holds the focused `#FFFFFF` form column (`max-width: 420px` centered) with brand logo and subtle step progress pills, and the **Right Pane** is an atmospheric `var(--gradient-hero-mesh)` showcase framed in `24px` radius containing a frosted-glass bezel (`var(--color-surface-glass-bezel)`, `backdrop-filter: var(--blur-glass)`, `1px solid var(--color-border-glass)`) with live floating `#FFFFFF` social-proof KPI widgets (`$342,323.44` volume processed, `+21%` efficiency delta, and executive quote).
   - Mobile (`< 1024px`): Single-column airy `#FFFFFF` / `--gradient-hero-mesh` top wash with the form card elevated cleanly inside a `24px`-radius container—zero horizontal scroll.

2. FORM CONTROLS, SSO & MICRO-STATES:
   - **SSO Quick Actions**: Crisp `#FFFFFF` secondary buttons (`1px solid var(--color-border-subtle)`, `--shadow-xs`, `height: 46px`, inline SVG Google/Apple/SSO marks) above a subtle `or continue with work email` hairline divider.
   - **Auth Mode Switcher**: Segmented pill toggle (`Password` vs `Magic Link`) using `#F1F6FD` track and `#010514` active pill.
   - **Inputs**: `height: 46px`, `font-size: 15px–16px` (prevents iOS Safari auto-zoom!), `border-radius: var(--radius-sm)` (`10px`), `background: #FFFFFF`, `border: 1px solid var(--color-border-default)` (`#D5E0F0`), transitioning on `:focus` to `border-color: var(--color-brand-primary)` + `box-shadow: 0 0 0 3px rgba(32, 118, 250, 0.14)`.
   - **Inline Semantic Validation**: Instant field validation using `var(--color-danger)` (`#F83129`) + `var(--color-danger-bg)` alert hint for errors, and `var(--color-success)` (`#5FB85F`) check confirmation for valid workspace slugs or promo codes.
   - **Primary Submit CTA**: Full-width luminous glossy sky-blue button (`var(--gradient-cta-primary)`, `var(--shadow-cta-blue)`), tactile `scale(0.97)` press state, and smooth inline spinner loading state.

3. MULTI-STEP ONBOARDING / CHECKOUT SUMMARY WIDGET:
   - Include a live `#F1F6FD` ice summary card containing an embedded `#FFFFFF` mini-receipt widget with `tabular-nums` line items, billing toggle, and instant confirmation feedback state.
```

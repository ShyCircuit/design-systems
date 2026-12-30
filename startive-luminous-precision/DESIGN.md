# Startive Design System — "Luminous Precision"

> **Portable Design System Specification (`DESIGN.md`)**  
> Drop this file directly into any project root, AI coding workspace (Antigravity, Cursor, Claude Code, Windsurf), Figma specification, or Google Stitch `upload_design_md` workflow alongside [`tokens/tokens.css`](./tokens/tokens.css).

---

## 1. Aesthetic Thesis & Design Philosophy ("Luminous Precision")

**Startive** (*Luminous Precision*) is a light-first SaaS and financial product design language engineered to project **executive clarity, effortless velocity, and quiet technical authority**. Rather than relying on heavy dark-mode neon tropes, aggressive drop shadows, or dense wireframe borders, Startive uses **light, air, and optical contrast** as structural materials:

- **Atmospheric Sky-Blue Light Beams**: Entry surfaces open with diagonal and radial sky-blue light washes (`--gradient-hero-mesh`) that dissolve seamlessly into pure `#FFFFFF` canvas space—evoking natural daylight entering an architectural glass atrium.
- **Cool Ice & Pure White Surface Layering**: Content breathes across alternating pure white (`#FFFFFF`) canvases and whisper-soft cool ice containers (`#F1F6FD`), eliminating the need for heavy grid lines.
- **Frosted Translucent Glass Bezels**: Embedded product previews and floating overlays sit inside tactile frosted-glass frames (`rgba(255, 255, 255, 0.52)` with `backdrop-filter: blur(18px) saturate(160%)` and a crisp `1px solid rgba(255, 255, 255, 0.85)` specular rim).
- **Deep Obsidian Anchors (`#010514`)**: High-contrast midnight-obsidian typography, active navigation pills, and top-level anchor CTAs ground the airy palette with razor-sharp legibility (`20.4:1` contrast against white).
- **Royal Blue Focal Energy (`#2076FA`)**: Vibrant royal blue is rationed with strict discipline—reserved exclusively for the primary conversion CTA, the single spotlight card in a 4-card rhythm strip, active chart data series, and live interactive focus states.

### Core UX Problems Solved

Most SaaS marketing sites and financial workspaces fail to convert or retain users due to five systemic design failures. Startive resolves each by architectural rule:

| Common SaaS UX Failure | The Startive "Luminous Precision" Solution |
| :--- | :--- |
| **1. Overwhelming interface & poor visual hierarchy** | Enforces a **single-focal-accent budget per viewport**: one glossy `#2076FA` primary CTA in the hero, one spotlight card in a 4-column row, and one highlighted active column in bar charts—while inactive siblings recede into `#F1F6FD` ice or `#ECEFF4` mist. |
| **2. Lack of clear product storytelling** | Replaces static stock illustrations with **embedded, interactive micro-UIs** (`Finlo Flash` hero dashboard, Bento floating KPI widgets, and live transaction rows) so prospects experience product value directly inside the narrative. |
| **3. Disconnected UI structure without flow** | Alternates structural cadence deliberately across scroll depth: **Centered Optical Axis Hero → Monochrome Social Proof → 4-Column Feature Rhythm → Asymmetric 3+2 Bento Grid → 50/50 Interactive Split Storytelling → Conversion Closure**. |
| **4. Weak call-to-action positioning** | Pairs a persistent `#010514` obsidian anchor CTA in the floating pill navbar with a luminous sky-to-royal blue glossy primary CTA (`--gradient-cta-primary` + `--shadow-cta-blue`) positioned directly along the user's primary vertical reading line. |
| **5. Non-responsive or inconsistent layout** | Built on a disciplined `1200px` 12-column desktop container that collapses predictably to tablet (`2-col`) and mobile (`390px` `1-col` stack) without horizontal overflow, clipped charts, or cramped touch targets. |

---

## 2. Color Architecture & Exact Token Reference

All color tokens map 1:1 to `:root` custom properties in [`tokens/tokens.css`](./tokens/tokens.css) and W3C DTCG definitions in [`tokens/design-tokens.json`](./tokens/design-tokens.json).

### 2.1 Official Oripio / Startive Core Primitives

| Role | Token | Value | Usage Rule |
| :--- | :--- | :--- | :--- |
| **Royal Brand Blue** | `--color-brand-primary` | `#2076FA` | Primary CTAs, active spotlight cards, primary chart strokes, focus rings, `"New"` badges. |
| **Pure White Surface** | `--color-surface-white` | `#FFFFFF` | Main page canvas, floating pill navbar, elevated mini-UI widgets inside ice Bento stages. |
| **Deep Obsidian Ink** | `--color-ink-primary` | `#010514` | Primary display/heading ink, navbar anchor CTA fill, active sidebar pill, active segmented tab. |
| **Semantic Positive** | `--color-success` | `#5FB85F` | Positive growth indicators (`+15% ↑`), completed transaction states, plan comparison checkmarks. |
| **Semantic Alert** | `--color-danger` | `#F83129` | Negative variance pills (`-1.5% ↓`), overdue/failed payment badges, destructive form validation. |

### 2.2 Brand Blue Palette & 50–900 Scale

| CSS Custom Property | Value | Semantic / Ramp Purpose |
| :--- | :--- | :--- |
| `--color-brand-primary` | `#2076FA` | Canonical Startive Royal Blue (`500` anchor) |
| `--color-brand-primary-hover` | `#1763DB` | Hover state for solid blue buttons and links |
| `--color-brand-primary-active` | `#1050B8` | Pressed/active state and high-contrast small-text link tone |
| `--color-brand-sky` | `#5FA0FF` | Top specular stop of glossy blue buttons & secondary chart series |
| `--color-brand-glow` | `#8AB9FF` | Ambient gradient bloom & secondary stacked-bar segment |
| `--color-brand-tint` | `#EAF2FF` | Soft brand badge fill, selected row highlight, active accordion icon well |
| `--color-brand-tint-subtle` | `#F3F7FD` | Whisper-blue hover wash on neutral list items |
| `--color-brand-50` | `#EFF6FF` | Lightest sky tint |
| `--color-brand-100` | `#DBEAFE` | Soft sky pill background |
| `--color-brand-200` | `#BFDBFE` | Subtle brand border / chart area upper fill |
| `--color-brand-300` | `#93C5FD` | Soft data visualization accent |
| `--color-brand-400` | `#5FA0FF` | Sky blue highlight |
| `--color-brand-500` | `#2076FA` | Core Brand Primary |
| `--color-brand-600` | `#1763DB` | Brand Hover & AA accessible link text on ice surfaces |
| `--color-brand-700` | `#124FB3` | Deep royal pressed state |
| `--color-brand-800` | `#0F3E8C` | Dark sapphire accent |
| `--color-brand-900` | `#0B2B63` | Deepest midnight-blue tint |

### 2.3 Surfaces, Glass, Ink & Borders

| Category | CSS Custom Property | Value | Usage Guidance |
| :--- | :--- | :--- | :--- |
| **Surface** | `--color-surface-white` | `#FFFFFF` | Primary marketing canvas & elevated floating UI cards |
| **Surface** | `--color-surface-canvas` | `#F6F9FC` | Inner SaaS application shell background (`Finlo Flash` workspace) |
| **Surface** | `--color-surface-ice` | `#F1F6FD` | Quiet 1-of-4 feature cards, Bento outer stages, expanded accordion row, FAQ capsules |
| **Surface** | `--color-surface-muted` | `#ECEFF4` | Inactive bar chart columns, segmented control tracks, skeleton placeholders |
| **Glass** | `--color-surface-glass` | `rgba(255, 255, 255, 0.72)` | Sticky translucent headers, command palette modal surface, floating tooltips |
| **Glass** | `--color-surface-glass-bezel` | `rgba(255, 255, 255, 0.52)` | Outer translucent bezel framing the hero embedded dashboard |
| **Ink** | `--color-ink-primary` | `#010514` | Display headlines, card titles, KPI numbers (`20.4:1` on `#FFFFFF`) |
| **Ink** | `--color-ink-secondary` | `#334155` | Navigation links, table cells, accordion titles (`10.3:1` on `#FFFFFF`) |
| **Ink** | `--color-ink-muted` | `#64748B` | Supporting body paragraphs, card descriptions (`4.8:1` AA on `#FFFFFF`) |
| **Ink** | `--color-ink-subtle` | `#94A3B8` | Chart axis ticks, input placeholders, `MAIN MENU` section eyebrows (pair with icons/14px+ bold or use `--color-ink-muted` for critical copy) |
| **Ink** | `--color-ink-on-brand` | `#FFFFFF` | Text & icons placed atop `--color-brand-primary`, `--gradient-feature-active`, or `#010514` |
| **Border** | `--color-border-subtle` | `#E6ECF5` | Default `1px` card hairline, white button outline, table row divider |
| **Border** | `--color-border-default` | `#D5E0F0` | Form input resting border, hover card border, secondary control outline |
| **Border** | `--color-border-brand` | `rgba(32, 118, 250, 0.24)` | Highlighted pricing card ring, active input halo, brand callout border |
| **Border** | `--color-border-glass` | `rgba(255, 255, 255, 0.85)` | Crisp `1px` outer specular rim on frosted-glass bezels |

### 2.4 Semantic Status Tokens

| Status | Foreground Token | Background Token | Usage |
| :--- | :--- | :--- | :--- |
| **Positive / Growth** | `--color-success: #5FB85F` | `--color-success-bg: rgba(95, 184, 95, 0.14)` | Growth delta badges (`+15% ↑`, `+12.9%`), paid/completed tags, checkmarks |
| **Danger / Alert** | `--color-danger: #F83129` | `--color-danger-bg: rgba(248, 49, 41, 0.12)` | Spending spike / negative delta pills (`-1.5% ↓`), failed charges, error states |
| **Warning / Pending** | `--color-warning: #F59E0B` | `--color-warning-bg: rgba(245, 158, 11, 0.14)` | `★★★★★` testimonial review stars, scheduled/pending invoice alerts |

### 2.5 Surface Layering Architecture (Z-Depth Stack)

Never stack two identical grey surfaces on top of each other, and never rely on thick dark borders to separate regions. Follow this 4-tier luminance stack:

1. **Tier 0 — Base Canvas (`--color-surface-white: #FFFFFF` or `--color-surface-canvas: #F6F9FC`)**: Marketing sections sit on pure `#FFFFFF`; dense SaaS application views sit on `#F6F9FC` so `#FFFFFF` data cards pop naturally without heavy shadows.
2. **Tier 1 — Recessed Ice Stage (`--color-surface-ice: #F1F6FD`)**: Bento containers, quiet feature cards, and split-storytelling showcase frames use `#F1F6FD` with `border: 1px solid rgba(230, 236, 245, 0.7)` (or borderless against `#FFFFFF`).
3. **Tier 2 — Elevated Pure-White Widget (`--color-surface-white: #FFFFFF` + `--shadow-card`)**: Mini-UI product cards, KPI callouts, circular `44px` icon badges, and transaction rows float *inside* `#F1F6FD` stages using pure `#FFFFFF` and blue-tinted ambient elevation.
4. **Tier 3 — Focal Anchor (`#010514` Obsidian or `--gradient-feature-active` `#2076FA`)**: Maximum optical weight reserved for the active spotlight card, active sidebar navigation pill, or primary conversion trigger.

### 2.6 Exact CSS Recipes for Atmospheric & Signature Gradients

```css
:root {
  /* 1. Hero Sky-Mesh Atmospheric Backdrop:
     Dual upper corner sky-blue light beams dissolving smoothly into pure #FFFFFF */
  --gradient-hero-mesh:
    radial-gradient(120% 80% at 15% 15%, rgba(168, 206, 255, 0.55) 0%, rgba(255, 255, 255, 0) 55%),
    radial-gradient(100% 80% at 85% 20%, rgba(154, 198, 255, 0.50) 0%, rgba(255, 255, 255, 0) 55%),
    linear-gradient(180deg, #E8F1FF 0%, #F5F9FF 52%, #FFFFFF 100%);

  /* 2. Active Spotlight Feature Card & Virtual Corporate Card Surface:
     Diagonal royal-to-sky gradient with luminous lower-right energy */
  --gradient-feature-active:
    linear-gradient(165deg, #2076FA 0%, #4D94FF 58%, #82B5FF 100%);

  /* 3. Primary Luminous Glossy CTA Button:
     Top-lit sky highlight descending into rich #2076FA royal blue */
  --gradient-cta-primary:
    linear-gradient(180deg, #6EA8FF 0%, #2076FA 100%);

  /* 4. Dual-Tone Edge-Faded Hero Display Headline:
     Soft silver-slate outer edges (#6E7787) anchoring into crisp #010514 obsidian center */
  --gradient-headline-fade:
    linear-gradient(90deg, #6E7787 0%, #010514 22%, #010514 78%, #6E7787 100%);
}
```

---

## 3. Typography System (`SF Pro Display`)

Startive follows Apple's optical typography discipline: large display headlines tighten letter-spacing and line-height into cohesive architectural lockups, while small UI labels open up tracking and leading for effortless scanability.

### 3.1 Font Families & Rendering

```css
:root {
  --font-sans: -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text",
               "Inter", "Plus Jakarta Sans", system-ui, sans-serif;
  --font-mono: "SF Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
}

body {
  font-family: var(--font-sans);
  color: var(--color-ink-primary);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility;
}
```

### 3.2 Optical Type Scale, Tracking & Inverse Leading Curve

Notice the **inverse leading curve**: as font size increases from `12px` caption to `68px` hero display, line-height tightens from `1.5`–`1.6` down to `1.06`, and tracking shifts from `+0.01em` down to `-0.035em`.

| Role | Size Token | Fluid / Exact Value | Desktop Px | Weight | Line-Height | Tracking | Typical Element |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Display XL** | `--text-display-xl` | `clamp(2.75rem, 5.2vw, 4.25rem)` | `68px` | `500`–`600` | `1.06` | `-0.035em` | Hero H1 (`"Streamline your financial operations"`) |
| **Display LG** | `--text-display-lg` | `clamp(2.25rem, 4vw, 3.25rem)` | `52px` | `500`–`600` | `1.10` | `-0.030em` | Closing editorial banner (`"Solve Well / Grow Fast"`), major hero H1 |
| **Heading LG** | `--text-heading-lg` | `clamp(1.75rem, 2.8vw, 2.375rem)` | `38px` | `600` | `1.16` | `-0.025em` | Section H2 (`"Everything you need to get things done"`) |
| **Heading MD** | `--text-heading-md` | `clamp(1.25rem, 1.8vw, 1.5rem)` | `24px` | `600` | `1.25` | `-0.018em` | Dashboard primary KPI totals (`$342,323.44`, `$20,520.32`), pricing tier price |
| **Heading SM** | `--text-heading-sm` | `1.125rem` | `18px` | `600` | `1.32` | `-0.012em` | Feature card & Bento card titles (`"Smart task management"`) |
| **Body LG** | `--text-body-lg` | `1.0625rem` | `17px` | `400` | `1.60` | `-0.005em` | Hero subcopy & section lead paragraphs (`max-width: 56ch`) |
| **Body** | `--text-body` | `0.9375rem` | `15px` | `400`–`500` | `1.58` | `0em` | Card descriptions, navbar links, standard inputs & buttons |
| **Body SM** | `--text-body-sm` | `0.8125rem` | `13px` | `500` | `1.45` | `+0.004em` | Dashboard sidebar items, table cells, badge pills, filter dropdowns |
| **Caption** | `--text-caption` | `0.75rem` | `12px` | `500`–`600` | `1.40` | `+0.010em` | Chart axis labels, timestamps (`June 28, 2026`), delta tags (`+15% ↑`) |
| **Eyebrow Upper** | `--text-caption` | `0.6875rem`–`0.75rem` | `11–12px` | `600` | `1.20` | `+0.060em` | Sidebar group headers (`MAIN MENU`, `FEATURES`, `GENERAL`) |

### 3.3 Signature Typographic Treatments

#### A. Dual-Tone Edge-Faded Hero Headline
In the Startive hero, the outer horizontal edges of the first line (`"Streamline your financial"`) gently soften to cool silver-slate (`#6E7787`) while the central core and second line (`"operations"`) anchor in solid `#010514` obsidian. This creates subtle optical curvature that draws the eye inward toward the primary CTA:

```css
.headline-edge-fade {
  background: var(--gradient-headline-fade);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
```
> **Rule**: Use `.headline-edge-fade` **at most once per page** (on the primary hero Display XL headline). Section H2s must remain solid `--color-ink-primary` (`#010514`).

#### B. Editorial Italic + Upright Bold Contrast (`Solve Well / Grow Fast`)
For high-impact closing banners and brand statements, pair **Regular/Light Italic** action verbs with **Semibold Upright** adverbs on stacked tight-leading lines (`line-height: 1.05`, `letter-spacing: -0.03em`):
- Line 1: *`Solve`* (`font-style: italic; font-weight: 400;`) + **`Well`** (`font-style: normal; font-weight: 600;`)
- Line 2: *`Grow`* (`font-style: italic; font-weight: 400;`) + **`Fast`** (`font-style: normal; font-weight: 600;`)

#### C. Financial Metrics & Mandatory `tabular-nums`
Every currency figure, percentage delta, table column, chart tooltip, countdown, and billing toggle price **must** apply proportional-safe tabular numerals so columns align vertically and live transitions (`Income → Expense → Savings`, `Monthly → Yearly`) never cause horizontal layout jitter:

```css
.tabular-nums {
  font-variant-numeric: tabular-nums lining-nums;
  font-feature-settings: "tnum" 1, "lnum" 1;
}
```

---

## 4. Layout, Grid & Responsive Breakpoints

### 4.1 Container & Breakpoint Architecture

- **Reference Desktop Viewport**: `1440px` wide canvas with generous airy outer margins.
- **Max Content Container**: `--container-max: 1200px` (`margin-inline: auto`, `padding-inline: 24px` on desktop/tablet, `padding-inline: 16px` on mobile `< 640px`).
- **Hero Embedded Bezel Width**: Up to `1040px`–`1120px` centered inside the hero container so the sky-blue mesh remains visible around both outer flanks.

| Breakpoint Tier | Media Query (Mobile-First / Desktop-Adapt) | Container Gutter | Column Behavior | Section Vertical Padding |
| :--- | :--- | :--- | :--- | :--- |
| **Mobile** | `< 640px` (`390px` reference) | `16px`–`20px` | `1fr` single-column stack | `64px` (`4rem`) |
| **Tablet** | `640px – 1023px` (`768px` reference) | `24px` | `2` columns for cards; stacked 50/50 splits | `80px` (`5rem`) |
| **Desktop** | `>= 1024px` (`1200px–1440px` reference) | `24px` | `12-col` master grid (`4-col` strip, `3+2` Bento, `50/50` split) | `96px – 112px` (`6rem–7rem`) |

### 4.2 Canonical Section Grid Blueprints

1. **12-Column Master Grid**: `display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 24px;`. Always include `min-width: 0` on grid/flex children containing SVG charts or truncated text to guarantee zero horizontal overflow.
2. **4-Column Feature Rhythm Strip**:
   - Desktop (`>= 1024px`): `grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 20px;`
   - Tablet (`640px–1023px`): `grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px;`
   - Mobile (`< 640px`): `grid-template-columns: 1fr; gap: 16px;`
   - Top header above the 4 cards uses a **2-column split header**: eyebrow pill + 2-line Heading LG on the left (`span 7`), supporting body paragraph bottom-aligned on the right (`span 5`).
3. **Asymmetric 3+2 Bento Financial Workflow Grid**:
   - Implemented cleanly on a **6-column desktop grid** (`grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 24px;`):
     - **Top Row (3 cards)**: Each card spans `grid-column: span 2;` (33.3% width) — compact single-purpose mini-UIs (*Team Payments*, *Expense Packages*, *Income Bar Spark*).
     - **Bottom Row (2 wider cards)**: Each card spans `grid-column: span 3;` (50% width) — richer analytical compositions (*Layered Total Profit Funnel*, *Multi-point Revenue Growth Trend Chart*).
   - Tablet: `2`-column grid (final wide card spans full width). Mobile: `1fr` vertical stack.
4. **Split 50/50 Interactive Storytelling Rows**:
   - Desktop: `grid-template-columns: minmax(0, 5.5fr) minmax(0, 6.5fr); gap: 56px; align-items: center;`. Alternate text-left/visual-right (*Easily manage your transactions*) with visual-left/text-right (*Take control of your sales funnel*) on consecutive sections to create visual zig-zag cadence without fatigue.

### 4.3 Mobile (`390px`) Responsive Rules
- **Navbar**: Condenses into a single compact white pill (`height: 52px`, `padding: 6px 8px 6px 14px`) with a `☰` hamburger button on the left, centered `Startive` wordmark, and compact `#010514` `Get Started` pill CTA on the right.
- **Hero CTAs**: Remain side-by-side (`display: flex; justify-content: center; gap: 12px; flex-wrap: wrap;`) at `390px` so both primary and secondary actions stay visible above the fold.
- **Embedded Hero Dashboard**: Scales fluidly inside its frosted glass bezel (or hides secondary sidebar labels / stacks internal KPI cards cleanly) with `max-width: 100%; overflow: hidden;`—**never** forcing `document.documentElement.scrollWidth > window.innerWidth`.
- **Trusted Logo Strip**: Transitions to a clean single-row horizontal flex strip with `overflow-x: auto` (hidden scrollbar) or CSS marquee fade mask.

---

## 5. Materials, Frosted Glass & Blue-Tinted Elevation

### 5.1 The Blue-Tinted Shadow Rule (Zero Muddy Black Shadows)

Natural daylight casts cool sky-tinted ambient shadows. Startive **never** uses flat grey/black `rgba(0, 0, 0, 0.25)` drop shadows. Every elevation tier blends a wide, low-opacity **sapphire-navy ambient plume** (`rgba(15, 45, 110, ...)` or `rgba(32, 118, 250, ...)`) with a tight `1px–6px` **obsidian contact shadow** (`rgba(1, 5, 20, 0.03–0.06)`):

| Elevation Token | Exact CSS Value | Target Component |
| :--- | :--- | :--- |
| `--shadow-xs` | `0 1px 2px rgba(1, 5, 20, 0.04)` | Secondary white buttons, subtle pills, table filter chips |
| `--shadow-card` | `0 8px 28px -6px rgba(15, 45, 110, 0.06), 0 2px 6px -1px rgba(1, 5, 20, 0.03)` | Elevated `#FFFFFF` mini-UI widgets inside Bento cards, dashboard cards |
| `--shadow-card-hover` | `0 18px 42px -10px rgba(32, 118, 250, 0.14), 0 4px 12px -2px rgba(1, 5, 20, 0.05)` | Active `#2076FA` spotlight feature card, hovered interactive cards |
| `--shadow-cta-blue` | `0 10px 24px -6px rgba(32, 118, 250, 0.45), inset 0 1px 1px rgba(255, 255, 255, 0.55)` | Glossy sky-blue primary CTA & active `>` carousel button |
| `--shadow-hero-frame` | `0 32px 80px -16px rgba(23, 78, 178, 0.18), 0 8px 24px -6px rgba(1, 5, 20, 0.06)` | Hero frosted-glass embedded product bezel & modal dialogs |
| `--shadow-floating-pill` | `0 10px 30px -8px rgba(15, 45, 110, 0.08), 0 1px 3px rgba(1, 5, 20, 0.04)` | Floating pill navbar, `+ Follow` icon-badge pill, floating chart tooltips |

### 5.2 Concentric Border Radius Scale

| Radius Token | Value | Component Assignment |
| :--- | :--- | :--- |
| `--radius-xs` | `6px` | Keyboard shortcut kbd (`⌘K`), mini bar-chart column caps, checkboxes |
| `--radius-sm` | `10px` | Standard buttons, inputs, sidebar active `#010514` nav pill, square `<`/`>` carousel buttons |
| `--radius-md` | `14px` | Embedded mini-UI cards, expanded accordion cards, FAQ capsules, dropdown menus |
| `--radius-lg` | `20px` | 4-column feature cards, Bento `#F1F6FD` outer stage cards, inner dashboard app shell |
| `--radius-xl` | `24px` | Split-storytelling visual showcase containers, pricing cards, command palette modal |
| `--radius-2xl` | `32px` | Outer frosted-glass hero dashboard bezel, closing editorial CTA banner |
| `--radius-pill` | `9999px` | Floating navbar capsule, `"New"` launch pill, eyebrow badges, delta badges, `+ Follow` CTA |

> **Concentric Nesting Formula**: Whenever one rounded container wraps another, maintain optical concentricity via `R_outer = R_inner + padding`. Example: Hero frosted bezel (`--radius-2xl: 32px`) with `12px` padding frames an inner `Finlo Flash` shell of `--radius-lg: 20px` (`32 - 12 = 20`).

### 5.3 Frosted Glass Hero Product Bezel Recipe

```css
.hero-glass-bezel {
  padding: 12px;
  border-radius: var(--radius-2xl); /* 32px */
  background: var(--color-surface-glass-bezel); /* rgba(255, 255, 255, 0.52) */
  backdrop-filter: var(--blur-glass); /* blur(18px) saturate(160%) */
  -webkit-backdrop-filter: var(--blur-glass);
  border: 1px solid var(--color-border-glass); /* rgba(255, 255, 255, 0.85) */
  box-shadow: var(--shadow-hero-frame);
}

.hero-glass-bezel__inner {
  border-radius: var(--radius-lg); /* 20px concentric */
  background: var(--color-surface-white);
  border: 1px solid var(--color-border-subtle);
  overflow: hidden;
}
```

---

## 6. Component Blueprints & Signature Motifs

### 6.1 Floating Pill Navbar
- **Geometry**: Detached floating capsule (`max-width: 1120px`, `margin: 20px auto 0`, `padding: 8px 10px 8px 24px`, `border-radius: var(--radius-pill)`).
- **Material**: `background: var(--color-surface-white)` (or `rgba(255, 255, 255, 0.88)` with `backdrop-filter: var(--blur-glass)` on sticky scroll), `border: 1px solid var(--color-border-subtle)`, `box-shadow: var(--shadow-floating-pill)`.
- **Tri-Zone Layout**:
  1. Left: `Startive` bold geometric wordmark (`--color-ink-primary`, `font-weight: 700`, `letter-spacing: -0.02em`).
  2. Center: `5` clean horizontal text links (`Home`, `About Us`, `Features`, `Pricing`, `FAQ`) in `--color-ink-secondary` (`14px`–`15px`, `font-weight: 500`), shifting to `--color-ink-primary` or `--color-brand-primary` on hover.
  3. Right: High-contrast **Obsidian Anchor CTA** (`background: var(--color-ink-primary)` `#010514`, `color: #FFFFFF`, `padding: 10px 20px`, `border-radius: var(--radius-sm)` or `--radius-pill`).

### 6.2 Hero Announcement Pill & Section Eyebrow Capsules
- **Hero Launch Capsule**: Outer `#FFFFFF` pill (`padding: 5px 16px 5px 6px`, `border: 1px solid var(--color-border-subtle)`, `border-radius: var(--radius-pill)`, `box-shadow: var(--shadow-xs)`). Houses a left royal-blue pill (`background: var(--color-brand-primary)`, `color: #FFFFFF`, `font-size: 12px`, `font-weight: 600`, `padding: 3px 10px`, `border-radius: var(--radius-pill)`) reading `New`, followed by `Announcing our latest product launch` (`13px`, `font-weight: 500`, `--color-ink-primary`).
- **Section Eyebrow Pill** (`Why choose us`, `Some of features`, `Asked Question`): Compact soft-ice capsule (`background: var(--color-surface-ice)`, `border: 1px solid var(--color-border-subtle)`, `color: var(--color-ink-secondary)`, `padding: 6px 14px`, `border-radius: var(--radius-pill)`, `font-size: 12px`, `font-weight: 500`, `margin-bottom: 14px`).

### 6.3 Button Hierarchy (5 Canonical Variants)

| Variant | Surface / Fill | Text & Icon | Border & Shadow | Radius & Padding | When to Use |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Luminous Glossy Primary** | `var(--gradient-cta-primary)` (`#6EA8FF → #2076FA`) | `#FFFFFF` (`500`–`600`) | `1px solid rgba(32, 118, 250, 0.5)`, `var(--shadow-cta-blue)` | `10px` (`--radius-sm`), `12px 24px` | Primary hero conversion CTA (`Get Started`), modal submit, `Pay $138.00` |
| **2. Crisp White Secondary** | `var(--color-surface-white)` (`#FFFFFF`) | `var(--color-ink-primary)` (`#010514`) | `1px solid var(--color-border-subtle)`, `var(--shadow-xs)` | `10px` (`--radius-sm`), `12px 24px` | Secondary hero CTA (`Learn more`), cancel/export buttons |
| **3. Obsidian Anchor CTA** | `var(--color-ink-primary)` (`#010514`) | `#FFFFFF` (`500`–`600`) | None, subtle `0 6px 16px rgba(1,5,20,0.16)` | `10px` or `9999px`, `10px 20px` | Navbar `Get Started` button, active sidebar item, active segmented tab |
| **4. Editorial Icon-Badge Pill** | `#FFFFFF` capsule + left `36px` `#010514` circle | `#010514` label + `#FFFFFF` `+` icon | `1px solid var(--color-border-subtle)`, `var(--shadow-floating-pill)` | `9999px` (`--radius-pill`), `7px 22px 7px 8px` | Closing editorial banner (`+ Follow`), community/social CTA |
| **5. Square Carousel Pair (`<` / `>`)** | Prev: `#FFFFFF`; Next: `var(--gradient-cta-primary)` | Prev: `#010514`; Next: `#FFFFFF` | Prev: `1px solid #E6ECF5`; Next: `var(--shadow-cta-blue)` | `10px` (`--radius-sm`), `40px × 40px` | Testimonial slider controls & paginated chart steppers |

### 6.4 The 1-of-4 Spotlight Feature Card Pattern
- **Dimensions**: 4 equal vertical cards (`min-height: 240px`–`260px`, `padding: 24px`, `border-radius: var(--radius-lg)` `20px`, `display: flex; flex-direction: column; justify-content: space-between;`).
- **3 Quiet Ice Cards** (Positions 1, 3, 4):
  - Surface: `background: var(--color-surface-ice)` (`#F1F6FD`), `border: 1px solid transparent` (transitions to `var(--color-border-default)` on hover).
  - Top-Left Icon Badge: `44px × 44px` circle (`background: #FFFFFF`, `box-shadow: var(--shadow-xs)`), `20px` stroke icon in `#010514`.
  - Copy: Bottom-aligned title (`18px`, `font-weight: 600`, `#010514`) + 2-line description (`14px`, `#64748B`).
- **1 Active Spotlight Card** (Position 2 — `"Across All Devices"`):
  - Surface: `background: var(--gradient-feature-active)` (`165deg: #2076FA → #4D94FF → #82B5FF`), `box-shadow: var(--shadow-card-hover)`. Optional soft radial white highlight (`radial-gradient(circle at 85% 90%, rgba(255,255,255,0.28), transparent 55%)`).
  - Top-Left Icon Badge: `44px × 44px` pure `#FFFFFF` circle containing a `#2076FA` royal-blue icon.
  - Copy: Crisp `#FFFFFF` title + `rgba(255, 255, 255, 0.86)` body copy.
- **Guardrail**: Never render all 4 cards blue; the contrast between 3 quiet `#F1F6FD` cards and 1 luminous `#2076FA` card *is* the visual hook.

### 6.5 Embedded Mini-UI Bento Cards
Each Bento cell separates **product stage** from **editorial caption**:
1. **Visual Stage**: Rounded `--color-surface-ice` (`#F1F6FD`) box (`border-radius: var(--radius-lg)` `20px`, `padding: 24px`, `min-height: 210px`, `position: relative; overflow: hidden;`) containing a realistic, interactive `#FFFFFF` micro-widget (`border-radius: var(--radius-md)` `14px`, `padding: 16px`, `box-shadow: var(--shadow-card)`, `border: 1px solid var(--color-border-subtle)`).
2. **Stacked Ghost Card Depth Motif**: For focal Bento cards (*Total profit `$18,560.00`*), render a second `#FFFFFF` ghost card behind and slightly below the primary card (`transform: translateY(12px) scale(0.93); opacity: 0.65; filter: blur(0.3px);`) with a circular `32px` `↗` action button at top-right.
3. **Caption Block**: Placed cleanly *below* the `#F1F6FD` stage (`margin-top: 16px`): `--text-heading-sm` (`18px` `#010514` semibold) + `--text-body-sm` (`14px` `#64748B`).

### 6.6 Financial Data Visualization Language

Startive charts look airy, clinical, and uncluttered—never crowded with dark grid cages or rainbow palettes:

1. **Smooth Spline Area Charts (`Earning Overview`, `Revenue Trend`)**:
   - **Curve**: Smooth SVG cubic bezier path (`stroke: var(--color-brand-primary)` `#2076FA`, `stroke-width: 2.25px`, `fill: none`, `stroke-linecap: round`).
   - **Area Fill**: Vertical SVG `<linearGradient>` from `rgba(32, 118, 250, 0.20)` at `0%` to `rgba(32, 118, 250, 0.0)` at `100%`.
   - **Gridlines**: Horizontal-only dashed or ultra-faint `1px` lines (`stroke: #EDF2F9`), max 4–5 Y-axis steps (`0, 2K, 4K, 6K, 8K, 10K` in `11px` `--color-ink-subtle` `tabular-nums`).
   - **Active Point & Floating Callout Pill**: Vertical dashed guide (`stroke: #93C5FD; stroke-dasharray: 3 3`), `5px` `#2076FA` circle with `3px` `#FFFFFF` stroke + drop shadow, topped by a floating `#FFFFFF` pill (`May 2025 : $8,689.20`, `border-radius: 8px`, `box-shadow: var(--shadow-floating-pill)`).
2. **Segmented Horizontal Stacked Bar (`Spending Breakdown`)**:
   - Single `24px`–`28px` tall horizontal bar split into proportional rounded-corner segments (`gap: 3px`, `border-radius: 6px`):
     - Segment 1 (Primary category, e.g., `House Rent $2,000.00`): `--color-brand-primary` (`#2076FA`)
     - Segment 2 (Secondary category, e.g., `Food $1,500.00`): `--color-brand-glow` (`#8AB9FF`)
     - Segment 3 (Tertiary/Remainder, e.g., `Others $800.00`): `--color-surface-ice` (`#F1F6FD`) or `#E6ECF5`
   - Top 3-column dot legend displaying colored `8px` dot + category label + `tabular-nums` currency value below.
3. **Vertical Column Bar Chart with Single Spotlight Column (`Cash Flow`)**:
   - Paired with segmented pill tabs (`Income` active `#010514` pill, `Expense` quiet, `Savings` quiet).
   - Inactive monthly columns use `--color-surface-muted` (`#ECEFF4`, `border-radius: 8px 8px 4px 4px`).
   - The active/selected month (`August 2025: $8,689.20`) lights up in `var(--gradient-cta-primary)` (`#6EA8FF → #2076FA`) with a floating white tooltip badge above the column cap.
4. **Metric Delta Badges**:
   - **High-Contrast Positive Pill** (KPI header): `background: #010514; color: #FFFFFF;` or semantic green `background: var(--color-success-bg); color: #247A24;` (paired with `--color-success` `#5FB85F` icon/indicator) reading `+15% ↑`.
   - **Negative Variance Pill**: `background: var(--color-danger-bg)` (`rgba(248, 49, 41, 0.12)`), `color: #D9231B` / `var(--color-danger)` (`#F83129`) reading `-1.5% ↓`.
   - **Soft Brand Growth Pill** (Bento mini-cards): `background: var(--color-brand-tint)` (`#EAF2FF`), `color: var(--color-brand-primary)` (`#2076FA`) reading `↗ 21%` or `↑ 12.9%`.

### 6.7 Interactive Split Accordions & FAQ Capsules
- **Split Storytelling Accordion** (*Easily manage your transactions*):
  - Collapsed items: Clean minimal row (`padding: 14px 18px`, `16px` `#010514` medium title, leading `18px` outline icon, trailing `⌄` chevron, `1px solid var(--color-border-subtle)` bottom divider or soft hover wash).
  - Expanded item (*Custom Expenses Report*): Morphs into a soft `--color-surface-ice` (`#F1F6FD`) rounded card (`border-radius: var(--radius-md)` `14px`, `padding: 18px 20px`), shifting the leading icon and title to `--color-brand-primary` (`#2076FA`), revealing 2 lines of `--color-ink-muted` body copy, and synchronizing the right-hand transaction card stack.
- **FAQ Capsules** (*Frequently asked questions*):
  - Centered narrow column (`max-width: 780px`), stacked rounded capsules (`gap: 12px`), `background: var(--color-surface-ice)` (`#F1F6FD`), `border: 1px solid transparent` (shifting to `var(--color-border-brand)` + `#FFFFFF` surface when open), `border-radius: var(--radius-md)` (`14px`), `padding: 18px 22px`.

### 6.8 SaaS App Shell & Command Palette (`Finlo Flash` Workspace)
- **Sidebar (`248px` fixed desktop, slide-over drawer `< 1024px`)**: White surface (`#FFFFFF`), `1px solid var(--color-border-subtle)` right border, `Search` input pill with `⌘ K` kbd chip, uppercase section labels (`MAIN MENU`, `FEATURES`, `GENERAL`), `#010514` solid obsidian active nav item, quiet `#334155` inactive items, and `8px` `#2076FA` status dot on live analytics routes.
- **Frosted Command Palette (`⌘K`)**: Centered modal (`max-width: 560px`, `border-radius: var(--radius-xl)` `24px`, `background: var(--color-surface-glass)`, `backdrop-filter: var(--blur-glass)`, `border: 1px solid var(--color-border-glass)`, `box-shadow: var(--shadow-hero-frame)`) over a subtle `rgba(1, 5, 20, 0.24)` dimmed backdrop.

---

## 7. Fluid Motion, Accessibility & Anti-Patterns

### 7.1 Motion Physics & Micro-Interactions

Startive uses responsive, physically grounded Apple-style spring curves—fast initial velocity with zero rubbery overshoot:

```css
:root {
  --ease-spring: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-out-quick: cubic-bezier(0.16, 1, 0.3, 1);
  --duration-fast: 140ms;
  --duration-normal: 260ms;
  --duration-slow: 420ms;
}
```

- **Tactile Pointer-Down Press**: Every interactive button, segmented tab, and clickable pill responds immediately on `:active` with `transform: scale(0.97)` over `--duration-fast` (`140ms`).
- **Card Hover Elevation**: Interactive cards lift subtly (`transform: translateY(-2px)`) over `--duration-normal` (`260ms`) using `--ease-spring`, transitioning from `--shadow-card` to `--shadow-card-hover`.
- **Chart & Tab Morphing**: Switching `Income / Expense / Savings` or `Monthly / Yearly` interpolates bar heights (`transition: height var(--duration-slow) var(--ease-spring)`) and cross-fades KPI figures cleanly without page reflow.

### 7.2 Accessibility Guardrails (`WCAG 2.1 AA`)

1. **Contrast Ratios**:
   - `--color-ink-primary` (`#010514`) on `#FFFFFF` = **20.4:1** (AAA) and on `#F1F6FD` = **18.9:1** (AAA).
   - `--color-ink-secondary` (`#334155`) on `#FFFFFF` = **10.3:1** (AAA).
   - `--color-ink-muted` (`#64748B`) on `#FFFFFF` = **4.8:1** (AA for normal body text). Never use `--color-ink-subtle` (`#94A3B8`) for essential body sentences; restrict `#94A3B8` to decorative placeholders, non-critical axis hints, or pair with icons/controls.
   - White text on `--color-brand-primary` (`#2076FA`) = **4.1:1** (passes large/semibold UI controls; glossy `--gradient-cta-primary` pairs `font-weight: 600` + subtle dark bottom gradient anchoring `#2076FA`/`#1763DB` for crisp optical contrast). For inline blue text links on white/ice backgrounds, use `--color-brand-primary-hover` (`#1763DB`, **5.3:1** AA) or `--color-brand-700` (`#124FB3`, **7.3:1** AAA).
   - Semantic status badges: When rendering small `12px` text inside `--color-success-bg`, use `#5FB85F` for the leading dot/arrow icon and `#1F7A1F` (or `#010514` dark pill fill as seen in `Finlo Flash`'s `+15% ↑` badge!) so text contrast exceeds **4.5:1**.
2. **Keyboard Navigation & Focus Rings**:
   - Never suppress focus outlines without replacement. All interactive elements enforce `:focus-visible { outline: 2px solid var(--color-brand-primary); outline-offset: 2px; }`.
   - Modals, drawers, and the `⌘K` Command Palette must trap focus while open, close on `Escape`, and restore focus to their trigger button.
3. **Reduced Motion & Reduced Transparency**:
   - `@media (prefers-reduced-motion: reduce)`: Collapse spring translations/scales and replace animated scroll/chart entrances with instant state updates or gentle `120ms` opacity fades.
   - `@media (prefers-reduced-transparency: reduce)`: Replace `--color-surface-glass` and `--color-surface-glass-bezel` translucent backgrounds with solid `#FFFFFF` / `#F6F9FC` and `1px solid var(--color-border-default)` (`#D5E0F0`).

### 7.3 Explicit "Do / Don't" Checklist for Engineers & AI Coding Agents

| DO (Authentic Startive "Luminous Precision") | DON'T (Generic SaaS / AI Drift Anti-Patterns) |
| :--- | :--- |
| **DO** open hero surfaces with airy sky-blue beams (`--gradient-hero-mesh`) fading seamlessly into `#FFFFFF`. | **DON'T** default to dark-mode `#09090B` cyber backgrounds, neon purple/cyan orbs, or heavy dot-grid wallpapers. |
| **DO** anchor high-priority nav actions and active sidebar/tab states in solid `#010514` obsidian pills. | **DON'T** make every button on the screen `#2076FA` blue—competing blue buttons destroy conversion hierarchy. |
| **DO** highlight **1 card out of 4** with `--gradient-feature-active` while keeping the other 3 in calm `#F1F6FD` ice. | **DON'T** color each feature card a different rainbow hue (purple, green, orange, pink) or outline every card in thick borders. |
| **DO** tint all drop shadows with cool sapphire-navy (`rgba(15, 45, 110, 0.06–0.18)`). | **DON'T** use muddy neutral black `0 10px 30px rgba(0, 0, 0, 0.25)` shadows on light surfaces. |
| **DO** frame embedded hero product previews inside a `12px` frosted glass bezel (`blur(18px)` + `1px solid rgba(255,255,255,0.85)`). | **DON'T** slap raw browser window chrome (red/yellow/green macOS traffic dots on a dark grey bar) onto hero previews. |
| **DO** enforce `font-variant-numeric: tabular-nums` on every currency figure, percentage, table cell, and chart axis. | **DON'T** allow proportional digits to shift card widths when toggling Monthly/Yearly pricing or Income/Expense tabs. |
| **DO** keep form inputs at `>= 15px–16px` font size on mobile (`390px`) with `44px` minimum touch targets. | **DON'T** render `12px` mobile inputs (which trigger unwanted iOS Safari viewport zoom) or allow horizontal page scroll. |

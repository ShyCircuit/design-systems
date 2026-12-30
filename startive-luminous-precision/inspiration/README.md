# Startive ("Luminous Precision") — Original Reference & Inspiration Boards

> **Part of [`syedashaabali/design-systems`](../../README.md) → [`startive-luminous-precision`](../README.md)**  
> Browse these 7 boards interactively in the browser via [`../inspiration-gallery.html`](../inspiration-gallery.html), or inspect every extracted token in [`../DESIGN.md`](../DESIGN.md) and [`../tokens/tokens.css`](../tokens/tokens.css).

This directory archives the **7 original Startive / Oripio design boards** from which every color primitive, atmospheric gradient, frosted-glass bezel recipe, SF Pro Display typographic scale, Bento stage hierarchy, and responsive rule in **Startive — Luminous Precision** was extracted.

---

## Quick Index

| # | Reference File | Resolution | Primary Focus | Implemented Surface |
| :- | :--- | :--- | :--- | :--- |
| **01** | [`01-full-landing-overview.jpg`](./01-full-landing-overview.jpg) | `2000 × 1525` | Full landing page scroll cadence, sky-mesh hero, 4-card rhythm & 3+2 Bento grid | [`inspiration-landing.html`](../inspiration-landing.html) |
| **02** | [`02-angled-collage-ux-problem.jpg`](./02-angled-collage-ux-problem.jpg) | `2000 × 1367` | SaaS UX problem thesis, single-focal-accent hierarchy & 50/50 split storytelling | [`DESIGN.md §1`](../DESIGN.md) · [`inspiration-landing.html`](../inspiration-landing.html) |
| **03** | [`03-desktop-mobile-responsive.jpg`](./03-desktop-mobile-responsive.jpg) | `2000 × 1520` | Side-by-side desktop (`1200px`) vs mobile (`390px`) responsive reflow & pill navbar | [`inspiration-landing.html`](../inspiration-landing.html) · [`inspiration-dashboard.html`](../inspiration-dashboard.html) |
| **04** | [`04-hardware-presentation.jpg`](./04-hardware-presentation.jpg) | `2000 × 1557` | High-contrast optical clarity on Retina hardware & frosted-glass hero bezel framing | [`index.html`](../index.html) · [`inspiration-landing.html`](../inspiration-landing.html) |
| **05** | [`05-bento-testimonials-faq-detail.jpg`](./05-bento-testimonials-faq-detail.jpg) | `1946 × 1694` | Close-up Finlo Flash KPIs, Bento sales funnel charts, executive quote & capsule FAQ | [`inspiration-landing.html`](../inspiration-landing.html) · [`inspiration-dashboard.html`](../inspiration-dashboard.html) |
| **06** | [`06-oripio-official-style-guide.jpg`](./06-oripio-official-style-guide.jpg) | `1934 × 1476` | Canonical Oripio Style-Guide (`#2076FA`, `#FFFFFF`, `#5FB85F`, `#F83129`, `#010514`, `SF Pro Display`) | [`tokens/tokens.css`](../tokens/tokens.css) · [`index.html`](../index.html) |
| **07** | [`07-editorial-closing-cta.jpg`](./07-editorial-closing-cta.jpg) | `2000 × 827` | *"Solve Well / Grow Fast"* italic-bold editorial contrast & tilted frosted showcase banner | [`index.html`](../index.html) · [`inspiration-landing.html`](../inspiration-landing.html) |

---

## Visual Gallery & Token Extraction Notes

### 01 · Full Landing Page Architecture & Scroll Rhythm

![01 — Startive Full SaaS Landing Page Overview](./01-full-landing-overview.jpg)

**Extracted Tokens & Architectural Patterns:**
- **Atmospheric Hero Sky-Mesh (`--gradient-hero-mesh`)**: Dual upper-corner radial sky-blue washes (`rgba(168, 206, 255, 0.55)` and `rgba(154, 198, 255, 0.50)`) dissolving smoothly into pure `#FFFFFF` canvas space.
- **Floating Pill Navbar**: Pure `#FFFFFF` rounded capsule (`--radius-pill`, `--shadow-floating-pill`) anchored by a high-contrast `#010514` obsidian `"Get Started"` CTA button on the right.
- **4-Column Feature Rhythm (*"Everything you need to get things done"*)**: Strictly rations `--color-brand-primary` (`#2076FA` → `--gradient-feature-active`) to **1 active spotlight card** (*"Across All Devices"*) while the other 3 sibling cards rest quietly on `--color-surface-ice` (`#F1F6FD`) with `44px` elevated `#FFFFFF` icon badges.
- **Asymmetric 3+2 Bento Workflow Grid (*"We revolutionize your financial workflow"*)**: Top row of 3 operational mini-UI stages (team payouts, expense splits, income bar telemetry) paired with a bottom row of 2 wide analytical stages (`$18,56.00` total profit trend and `$14,509` gross revenue area curve), layering elevated `#FFFFFF` widgets inside `#F1F6FD` ice containers.

---

### 02 · Angled Section Collage & Core SaaS UX Problem Thesis

![02 — Angled Section Collage and SaaS UX Problem Breakdown](./02-angled-collage-ux-problem.jpg)

**Extracted Tokens & Architectural Patterns:**
- **5 Systemic SaaS UX Problems Addressed in [`DESIGN.md`](../DESIGN.md)**:
  1. *Overwhelming interface & poor visual hierarchy* → Solved by enforcing a **single-focal-accent budget** per viewport (`#2076FA` reserved strictly for the primary CTA, one spotlight card, and one active chart series).
  2. *Lack of clear product storytelling* → Solved by embedding live, interactive **Finlo Flash** micro-UIs instead of decorative stock graphics.
  3. *Disconnected UI structure without flow* → Solved by alternating centered optical-axis sections with asymmetric Bento grids and 50/50 split narratives.
  4. *Weak call-to-action positioning* → Solved by pairing the persistent `#010514` navbar anchor with the glossy `--gradient-cta-primary` (`#6EA8FF → #2076FA`) hero CTA.
  5. *Non-responsive or inconsistent layout* → Solved by a fluid 12-column `1200px` grid that collapses cleanly without horizontal overflow.
- **50/50 Interactive Accordion Split (*"Easily manage your transactions"*)**: Left column expands the active accordion item (`Custom Expenses Report`) on a `--color-surface-ice` (`#F1F6FD`) card with `--color-brand-primary` icon emphasis, synchronized with the live member payout stack (`Albert Asher`, `Alext Isman`, `Musyaf Sebrina`, `Harrison`) on the right.

---

### 03 · Desktop & Mobile Responsive Adaptation

![03 — Desktop and Mobile Responsive Layout Comparison](./03-desktop-mobile-responsive.jpg)

**Extracted Tokens & Architectural Patterns:**
- **Mobile Navigation Triad (`390px` Viewport)**: Collapses desktop inline links into a balanced 3-part floating pill bar: left hamburger drawer trigger (`20px`), centered **Startive** brand wordmark, and compact right `#010514` `"Get Started"` pill CTA.
- **Fluid Display Typography (`--text-display-xl`)**: Scales smoothly via `clamp(2.75rem, 5.2vw, 4.25rem)` with `--leading-display: 1.06` and `--tracking-display-xl: -0.035em` so 2–3 line hero headlines keep optical tension at every viewport width.
- **1-Column Feature & Bento Reflow**: Preserves generous `24px` card padding, `44px` icon wells, and full chart legibility when collapsing from `4-col` desktop to `2-col` tablet and `1-col` mobile stacks.

---

### 04 · Hardware Presentation & Optical Contrast Validation

![04 — Startive Hero Displayed on Space-Black Laptop Hardware](./04-hardware-presentation.jpg)

**Extracted Tokens & Architectural Patterns:**
- **Frosted Translucent Bezel (`--color-surface-glass-bezel`)**: `rgba(255, 255, 255, 0.52)` paired with `backdrop-filter: blur(18px) saturate(160%)`, a `1px solid rgba(255, 255, 255, 0.85)` specular outer rim (`--color-border-glass`), and blue-tinted ambient elevation (`--shadow-hero-frame: 0 32px 80px -16px rgba(23, 78, 178, 0.18)`).
- **Dual-Tone Headline Gradient (`--gradient-headline-fade`)**: Subtle horizontal edge-softening (`#6E7787 → #010514 → #6E7787`) on the upper headline line while anchoring the focal keyword (*"operations"*) in solid `#010514` (`20.4:1` AAA contrast).
- **Glossy Primary Button Physics**: `--gradient-cta-primary` (`linear-gradient(180deg, #6EA8FF 0%, #2076FA 100%)`) with top inner highlight `inset 0 1px 1px rgba(255, 255, 255, 0.55)` and luminous ambient shadow `0 10px 24px -6px rgba(32, 118, 250, 0.45)`.

---

### 05 · Finlo Flash Dashboard KPIs, Bento Telemetry, Testimonials & FAQ

![05 — Finlo Flash Workspace Detail, Bento Funnel Cards, Testimonials and FAQ](./05-bento-testimonials-faq-detail.jpg)

**Extracted Tokens & Architectural Patterns:**
- **Finlo Flash App Shell (`--color-surface-canvas: #F6F9FC`)**: Left navigation sidebar featuring a solid `#010514` active `"Dashboard"` pill, `⌘K` search field, and crisp `#FFFFFF` KPI cards (`$20,520.32` Earning Overview, `$20,520.32` Spending Overview, `$342,323.44` Cash Flow bar chart with active August `#2076FA` column and floating `$8,689.20` tooltip, plus `Upcoming Bill & Payment` rows).
- **Tabular Financial Numerals**: Enforces `font-variant-numeric: tabular-nums` across all currency figures, percentages, and chart tooltips so live filtering never causes horizontal jitter.
- **Semantic Variance Pills**: Positive growth badges (`+15% ↑`, `+12.9%`) on `--color-success-bg` (`rgba(95, 184, 95, 0.14)`) with `#5FB85F` / `#257A25` ink; spending delta alerts (`+1.5% ↓`) on `--color-danger-bg` (`rgba(248, 49, 41, 0.12)`) with `#F83129` / `#C81E17` ink.
- **Executive Testimonial & Capsule FAQ**: Minimalist centered quote attribution (`Alexander Tukara · CEO at Startive Agency`) with `40px` square prev/next controls (`#ECEFF4` inactive / `#2076FA` active) and 2-column split FAQ using `#F1F6FD` rounded accordion capsules.

---

### 06 · Official Oripio Style-Guide Monument

![06 — Official Oripio Style-Guide Color and Typography Board](./06-oripio-official-style-guide.jpg)

**Extracted Canonical Foundation Tokens ([`tokens/tokens.css`](../tokens/tokens.css) & [`tokens/design-tokens.json`](../tokens/design-tokens.json)):**
- **`#2076FA` (`--color-brand-primary`)**: Royal Brand Blue — primary conversion energy, active spotlight gradients, primary data visualization strokes, and focus rings.
- **`#FFFFFF` (`--color-surface-white`)**: Pure White Canvas — main marketing backdrop, floating navbar pill, and elevated inner Bento widgets.
- **`SF Pro Display` (`--font-sans`)**: Primary optical display & UI typeface stack (`-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Inter", system-ui, sans-serif`) showcased over the signature `#2076FA → #FFFFFF` atmospheric blend (`--gradient-styleguide-blend`).
- **`#5FB85F` (`--color-success`)**: Semantic Growth Green — positive financial deltas, completed settlements, and pricing feature checkmarks.
- **`#F83129` (`--color-danger`)**: Semantic Alert Coral-Red — negative variance badges, overdue indicators, and validation errors.
- **`#010514` (`--color-ink-primary` / `--color-surface-obsidian`)**: Deep Midnight Obsidian — `20.4:1` contrast display ink, active navigation pills, and anchor CTAs.

---

### 07 · Editorial Closing Banner (*"Solve Well / Grow Fast"*)

![07 — Solve Well Grow Fast Editorial Closing CTA Banner](./07-editorial-closing-cta.jpg)

**Extracted Tokens & Architectural Patterns:**
- **Editorial Italic-Bold Display Pairing**: Alternates light/regular italic (`Solve`, `Grow`) with high-impact bold roman (`Well`, `Fast`) set in `#010514` at tight `-0.035em` tracking for an unmistakable closing signature.
- **Luminous Ice-Sky Banner Wash (`--gradient-footer-banner`)**: Soft diagonal `#EEF4FC → #F7FAFF → #E8F1FF` container (`--radius-2xl: 32px`) with radial upper-right sky glow (`rgba(154, 198, 255, 0.45)`).
- **Tactile Pill Follow / Action Button**: Pure `#FFFFFF` capsule button housing a circular `28px` `#010514` obsidian `+` icon badge paired with a tilted (`rotate(-11deg)`) floating frosted-glass hero preview bleeding off the lower-right frame edge.

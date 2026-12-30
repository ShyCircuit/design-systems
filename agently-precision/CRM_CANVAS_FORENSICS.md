# Forensic Design-Engineering & CSS Blueprint — Agently `Brightfield` CRM & Executive Canvas (`/app-demo/index.html`)

> **Forensic Target:** [`https://agently.dev/app-demo/index.html`](https://agently.dev/app-demo/index.html) & `.xg-win` Hero Stage on [`https://agently.dev/`](https://agently.dev/)  
> **User Reference Focus:** [`./inspiration/09-brightfield-crm-canvas-user-focus.jpg`](./inspiration/09-brightfield-crm-canvas-user-focus.jpg)  
> **Ground-Truth CRM Token Export:** [`./tokens/crm-extracted-tokens.json`](./tokens/crm-extracted-tokens.json)  
> **Retina `@2x` Capture Suite:** [`./inspiration/10-crm-canvas-gantt-full.png`](./inspiration/10-crm-canvas-gantt-full.png) through [`./inspiration/17-crm-marketplace-sales-team-builder.png`](./inspiration/17-crm-marketplace-sales-team-builder.png)

---

## 1. Why the `Brightfield` CRM Canvas Looks Ultra-Clean (The 6 Architectural Secrets)

When inspecting [`09-brightfield-crm-canvas-user-focus.jpg`](./inspiration/09-brightfield-crm-canvas-user-focus.jpg), the `Brightfield` Executive CRM Canvas avoids every visual cliché that makes dark-mode dashboards look heavy, noisy, or bloated. Live DOM + Shadow-DOM + computed-style forensics across all 7,793 lines of `/app-demo/` source code (`index.html` + `pages/canvas.css` + `pages/brain.css` + `pages/artifacts.css` + `pages/market.css`) reveal the **six exact design-engineering rules** responsible for this look:

1. **Micro-Stepped Neutral Charcoal Elevation (`#111111 → #1A1A1A → #202020`) — Almost Flush Panels:**
   - Outer macOS bezel & left rail (`--frame`): **`#111111`** (`rgb(17, 17, 17)`)
   - Recessed inner workspace `.sheet` (`--sheet`): **`#1A1A1A`** (`rgb(26, 26, 26)`)
   - Widget cards `.w` (`--raise`): **`#202020`** (`rgb(32, 32, 32)`) — only **`+6` RGB units** lighter than `#1A1A1A`!
   - Zero drop-shadows on cards! Every widget sits nearly flush on `#1A1A1A`, separated exclusively by a razor-crisp **`1px` inset hairline** (`box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.075), inset 0 1px 0 rgba(255, 255, 255, 0.04)`).
2. **"Single-Box" Triage Focus (`Needs you 6`) — Zero Inner Card Bloat:**
   - Inside `Needs you`, **ONLY the top active decision** (`.li.lead` — *"Send Rosa Bell the Larkspur quote"*) receives a container box (`background: rgba(255, 255, 255, 0.015)`, `box-shadow: inset 0 0 0 1px rgba(232, 186, 138, 0.34)`, `border-radius: 10px`, `padding: 12px 8px`) and pill CTAs (`[Approve and send]` + `[Review]`).
   - Rows 2 through 6 (`Writer`, `Ledger`, `Linus`, `Analyst`, `Support`), plus all rows in `Working now (3)`, `Handled (31)`, and `Schedules (4)`, have **zero borders, zero row-divider lines, and zero background fills** (`background: transparent`, `padding: 8px`, `border-radius: 10px`, hovering subtly to `rgba(255, 255, 255, 0.035)`).
3. **Strict Chromatic Restraint (Monochrome Chalk + Only Two Semantic Signal Hues):**
   - 95% of the canvas is warm chalk `#F5F5F4` (`--tx`), silver `#CFCFCC` (`--tx2`), stone `#9F9F9C` (`--tx3`), and muted `#8A8A86` (`--tx4`).
   - Even **completed checkmarks** in `Handled (31)` and `Site health` are rendered in **muted stone `#9F9F9C` (`--tx3`)** rather than loud green—so finished work visually recedes!
   - Saturated color appears **only** on:
     1. **Human-blocking `"Needs you"` signals (`--ask: #E8BA8A` champagne-amber)**: the `• 6 need you` status dot, the `1px` `rgba(232, 186, 138, 0.34)` lead focus ring, `• 2 images missing alt text`, Gantt `.wait` blocks (`Larkspur quote`, `Acme and Globex`, `Weekly update`), and the cute `#E8BA8A` blush cheeks on waiting agent icons!
     2. **Positive financial delta (`--ok: #8FBF9F` sage green)**: `+9%` on `October revenue`.
     3. **28×28 / 24×24 Agent Persona Icons & Gantt Swimlane Tints**: `#3E90E0` (`Prospector` & `Deal desk`), `#EA7FB4` (`Writer`), `#0EC6E1` (`Ledger`), `#0FC1B2` (`Analyst`), `#C765A3` (`Inbox` & `Support`).
4. **Fractional Optical `Inter` Variable Weights (`400 / 510 / 590`) + Universal `tabular-nums`:**
   - Loaded via `Inter:opsz,wght@14..32,400;14..32,510;14..32,590` with `font-optical-sizing: auto`, `font-feature-settings: 'cv11', 'ss01', 'ss03'`, and `-webkit-font-smoothing: antialiased`.
   - `510` gives `13px–14px` row titles and buttons crisp stem density without halation; `590` anchors headers (`14px`) and hero metrics (`30px` greeting, `$84.2k`, `2,418`, `92`).
5. **12-Column `grid-auto-flow: row dense` Asymmetric Packing (`5 + 4 + 3` → `12` → `5 + 7`):**
   - `Needs you` spans `5` columns × `2` rows (`545.5px × 436.5px`), while CSS `grid-auto-flow: row dense` automatically packs `Working now` (`span 4`) + `Handled` (`span 3`) into Row 1 right, and `Revenue` (`span 4`) + `Site health` (`span 3`) into Row 2 right—forming an interlocking 5-panel executive triage cockpit above the full-width `span 12` `Today` Gantt timeline!
6. **Architectural Gantt Timeline Physics (`2:14 pm` Playhead Halo + `135°` Hatched Future Zone + Outside `.tm-beside` Labels):**
   - Narrow timeline blocks never cram or truncate unreadable text inside tiny bars: short events (`Standup`, `Morning brief`, `Lead list refresh`) render a clean `32px`-tall pill block and place their 2-line title/subtitle **outside** (`+8px` right via `.tm-beside`, or right-aligned *before* the block via `.tm-beside.pre` on `Northwind call`).
   - Everything right of the `2:14 pm` (`51.944%`) `2px` `#F5F5F4` playhead is shaded with a `135deg` `6px / 12px` `repeating-linear-gradient` diagonal hatch, visually separating past/active work from dashed-border scheduled future runs.

---

## 2. Outer Hero Stage Wrapper (`.xg-obj > .xg-win`) vs Standalone App (`/app-demo/index.html`)

On `https://agently.dev/`, the live CRM app runs inside an `<iframe>` mounted at `1440 × 900` native CSS pixels and optically scaled to `1184 × 740` (`scale(0.82222)`) beneath the MacBook hardware-notch tungsten stage lamp:

```css
/* Hero stage wrapper on https://agently.dev/ (_next/static/css/063c164c40fcb7b6.css) */
.xg-obj {
  position: relative;
  z-index: 2;
  width: min(1184px, 100% - 64px); /* computed: 1184px × 740px at 1440×900 */
  overflow: hidden;
  border-radius: 20px 20px 0 0;    /* --f-r-win: 20px */
}

.xg-win .sf-win {
  background: #111111;
  border-radius: 20px;
  /* 1px 10% outer ring + 1px warm upward lamp bounce + deep 110px theater shadow */
  box-shadow:
    0 0 0 1px rgba(255, 255, 255, 0.10),
    0 -1px 0 0 rgba(255, 240, 222, 0.14),
    0 50px 110px -30px #000000;
}

/* 1px top-edge tungsten specular highlight catching the overhead notch lamp */
.xg-rim {
  position: absolute;
  left: 0; right: 0; top: 0;
  height: 1px;
  z-index: 4;
  background: linear-gradient(
    90deg,
    rgba(255, 230, 200, 0),
    rgba(255, 232, 204, 0.40) 20%,
    rgba(255, 248, 240, 0.95) 50%,
    rgba(255, 232, 204, 0.40) 80%,
    rgba(255, 230, 200, 0)
  );
  box-shadow: 0 0 12px 0.5px rgba(255, 236, 212, 0.16);
}

/* Soft warm radial wash across top 260px of window glass */
.xg-wash {
  position: absolute;
  left: 0; right: 0; top: 0;
  height: 260px;
  z-index: 3;
  border-radius: 20px 20px 0 0;
  background: radial-gradient(
    64% 100% at 50% 0,
    rgba(255, 236, 214, 0.13),
    rgba(255, 236, 214, 0.045) 46%,
    rgba(255, 236, 214, 0) 80%
  );
}
```

> **Scroll-Passthrough & Synchronization Architecture:** At rest (`:root[data-rest]`), `/app-demo/index.html` pauses all CSS animations (`animation-play-state: paused !important`) and forwards wheel events to `parent.scrollBy(...)` so scrolling over the hero iframe scrolls the marketing page smoothly. Clicking anywhere inside wakes `engaged = true`, unlocking native scrolling inside `.board` and threads. Clicking **`Approve and send`** on the Larkspur quote dispatches `parent.postMessage({ agently: 'approve', id: 'larkspur' }, location.origin)`, synchronizing approval state between the hero notch pill and the embedded CRM Canvas!

---

## 3. Window & Chrome Geometry (`#design.win`, Titlebar, Omnibar, Left Rail & `.sheet`)

![10 — Full Unclipped Brightfield CRM Canvas & 6-Lane Today Gantt Schedule](./inspiration/10-crm-canvas-gantt-full.png)

### 3.1 Exact Structural Grid & Measurements (`1440 × 900 @ 2x`)

| Element | Selector | Computed Box (`1440×900`) | Background | Radius | Hairline / Shadow | Typography |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **App Window Root** | `.win#design` | `1440 × 900` (`rows: 40px 860px`) | `#111111` (`--frame`) | `0px` (`20px` in `.sf-win`) | `none` | `400 14px/20px Inter`, `-0.003em` |
| **macOS Titlebar** | `.win > .top` | `1440 × 40` (`padding: 0 16px`, `gap: 16px`) | `transparent` on `#111111` | `0px` | `none` | Flex row, `align-items: center` |
| **Traffic Lights** | `.lights i` (×3) | `12 × 12` each (`gap: 8px`, `x=16, y=14`) | `#FF5F57`, `#FEBC2E`, `#28C840` | `50%` | `inset 0 0 0 0.5px rgba(0,0,0,.2)` | — |
| **Workspace Pill** | `.top .ws` | `125.7 × 28` (`margin-left: 12px`, `padding: 0 8px 0 4px`) | `transparent` (hover `--fill2`) | `8px` | `none` | `510 13px/20px Inter`, `#F5F5F4` |
| **Workspace `B` Tile** | `.top .ws .b` | `20 × 20` (`x=100, y=10`) | `#F5F5F4` (`--tile-b`) | `6px` | `none` | `590 11px/1 Inter`, `#121212` |
| **Centered Omnibar** | `.top .omni` | `360 × 28` (`left: 50%; top: 6px; translateX(-50%)`) | `rgba(255,255,255,.035)` | `8px` | `inset 0 0 0 1px rgba(255,255,255,.075)` | `400 13px/20px Inter`, `#9F9F9C` |
| **Omnibar `⌘K` Key** | `.omni .kbd` | `29.75 × 20` (`padding: 0 6px`) | `rgba(255,255,255,.065)` | `6px` | `inset 0 -1px 0 rgba(255,255,255,.075)` | `510 11px/1 Inter`, `#9F9F9C`, `tabular-nums` |
| **Body Shell** | `.win > .body` | `1440 × 860` (`cols: 58px 1382px`) | `transparent` | `0px` | `none` | CSS Grid |
| **Left Icon Rail** | `nav.rail` | `58 × 860` (`padding: 4px 0 12px`, `gap: 4px`) | `transparent` on `#111111` | `0px` | `none` | Flex column, centered |
| **Rail Nav Icon (×7)** | `.rail i[data-go]` | `36 × 36` (`18×18` SVG, `stroke-width: 1.8`) | Inactive `none`; Active `--fill2` | `10px` | Active: `inset 0 1px 0 rgba(255,255,255,.04)` | Inactive `#9F9F9C`; Active `#F5F5F4` |
| **User `M` Avatar** | `.rail .me` | `28 × 28` (`margin-top: 6px`, `y=860`) | `#BAAB9C` (`--me`) | `50%` | `none` | `590 12px/28px Inter`, `#201C18` |
| **Recessed App Sheet** | `.sheet` | `1374 × 852` (`margin: 0 8px 8px 0`) | `#1A1A1A` (`--sheet`) | `12px` | `inset 0 0 0 1px var(--line), var(--hi), 0 16px 48px rgba(0,0,0,.3)` |Clips inner page (`overflow: hidden`) |

### 3.2 Verbatim Window Chrome CSS Recipe

```css
.win { display: grid; grid-template-rows: 40px minmax(0, 1fr); height: 100%; background: var(--frame); }
.top { position: relative; display: flex; align-items: center; gap: 16px; padding-inline: 16px; }
.lights { display: flex; gap: 8px; }
.lights i { width: 12px; height: 12px; border-radius: 50%; background: #FF5F57; box-shadow: inset 0 0 0 .5px rgba(0,0,0,.2); }
.lights i:nth-child(2) { background: #FEBC2E; }
.lights i:nth-child(3) { background: #28C840; }

.ws { display: inline-flex; align-items: center; gap: 8px; height: 28px; padding: 0 8px 0 4px; border-radius: 8px; margin-left: 12px; font-weight: 510; font-size: 13px; color: var(--tx); }
.ws:hover { background: var(--fill2); }
.ws .b { width: 20px; height: 20px; border-radius: 6px; background: var(--tile-b); color: var(--on-tile-b); display: grid; place-items: center; font: 590 11px/1 var(--sans); }
.ws svg { color: var(--tx3); }

.omni {
  position: absolute; left: 50%; top: 6px; transform: translateX(-50%);
  width: min(360px, 40vw); height: 28px;
  display: flex; align-items: center; gap: 8px; padding: 0 6px 0 10px;
  border-radius: 8px; background: var(--fill); box-shadow: inset 0 0 0 1px var(--line);
  color: var(--tx3); font-size: 13px;
}
.kbd {
  display: inline-grid; place-items: center; min-width: 20px; height: 20px; padding: 0 6px;
  border-radius: 6px; font: 510 11px/1 var(--sans); font-variant-numeric: tabular-nums;
  color: var(--tx3); background: var(--fill2); box-shadow: inset 0 -1px 0 var(--line);
}

.body { display: grid; grid-template-columns: 58px minmax(0, 1fr); min-height: 0; }
.rail { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 4px 0 12px; }
.rail i { width: 36px; height: 36px; border-radius: 10px; display: grid; place-items: center; color: var(--tx3); cursor: pointer; transition: background .15s var(--ease), color .15s var(--ease); }
.rail i:hover { background: var(--fill2); color: var(--tx); }
.rail i.on { background: var(--fill2); color: var(--tx); box-shadow: var(--hi); }
.rail .me { width: 28px; height: 28px; margin-top: 6px; border-radius: 50%; background: var(--me); color: var(--on-me); font: 590 12px/28px var(--sans); text-align: center; }

.sheet {
  margin: 0 8px 8px 0; min-height: 0; border-radius: 12px;
  background: var(--sheet);
  box-shadow: inset 0 0 0 1px var(--line), var(--hi), 0 16px 48px rgba(0, 0, 0, .3);
  overflow: hidden;
}
```

> **Web Platform Adaptation (`body[data-platform="web"]`):** When running as a browser web app rather than a native macOS window, `.top` is hidden (`display: none`), `.sheet` gains `margin-top: 8px`, `.rail` shifts to `padding-top: 20px`, and `#rail-ws` (`32×32px` rounded-`8px` white `B` tile at the top of the rail) appears and toggles the floating `#wsmenu` Workspace Switcher (`248px` wide, `border-radius: 12px`, `background: var(--raise2)`, `box-shadow: var(--float)`).

---

## 4. Canvas Top Bar, Executive Greeting & Live Status Strip

Inside `#pg-canvas` (Shadow Root with `pages/canvas.css`), `.main` stacks `header.head` (`52px`, non-scrolling) over `.board` (`flex: 1; overflow: auto; container: board / inline-size; padding: 4px 24px 32px`):

1. **Canvas Top Header (`header.head`, `1374 × 52px`):**
   - `padding: 0 12px 0 20px; display: flex; align-items: center; gap: 8px;`
   - Left crumb (`.crumb b`): `"Canvas"` — `font: 590 14px/21px var(--sans); letter-spacing: -0.01em; color: #F5F5F4`.
   - Right tools (`.tools`, `margin-left: auto; display: flex; align-items: center; gap: 2px`):
     - **Layout Preset Pill (`button.tpl`)**: `height: 32px; padding: 0 10px; gap: 8px; border-radius: 8px; font-size: 13px; color: var(--tx2)` (`#CFCFCC`). Prefix `<small>Layout</small>` is `#8A8A86` (`--tx4`), value `"Overview"` is `#CFCFCC`, trailing chevron is `14×14px` `#8A8A86`. Hover: `background: var(--fill2); color: var(--tx)`.
     - **Customize Button (`header.head .btn`)**: `height: 32px; padding: 0 12px; gap: 6px; border-radius: 8px; font: 510 13px/1 var(--sans); color: #F5F5F4; background: var(--fill2); box-shadow: inset 0 0 0 1px var(--line)`, leading `15×15px` `sliders` SVG icon.
2. **Two-Tone Executive Greeting (`.greet`, `padding: 16px 0 24px`):**
   - `<h1>Good afternoon, Maya. <span>Board call at 3.</span></h1>`
   - Exact typography: **`font-size: 30px; line-height: 34px; font-weight: 590; letter-spacing: -0.025em (-0.75px)`**.
   - Primary greeting (`"Good afternoon, Maya."`): **`#F5F5F4`** (`--tx`).
   - Dimmed calendar reminder (`<span>Board call at 3.</span>`): **`#8A8A86`** (`--tx4`) — same size and weight, creating effortless executive hierarchy through luminance alone!
3. **Live Triage Status Strip (`.greet p`, `margin-top: 8px; gap: 4px 16px`):**
   - Base prose: `400 14px/21px var(--sans)`, `#9F9F9C` (`--tx3`).
   - Counts (`<b>6</b>`, `<b>3</b>`, `<b>31</b>`): `510 14px/1 var(--sans)`, `font-variant-numeric: tabular-nums`, `#F5F5F4` (`--tx`).
   - **`• 6 need you`**: `6×6px` `.dot.ask` (`background: #E8BA8A`, `border-radius: 50%`), `gap: 6px`.
   - **`• 3 working`**: `6×6px` `.dot.live` (`background: #F5F5F4`) with continuous radar pulse `@keyframes ping { 0% { box-shadow: 0 0 0 0 rgba(244,243,240,.45); } 80%, 100% { box-shadow: 0 0 0 6px rgba(244,243,240,0); } }` (`1.8s var(--ease) infinite`).
   - **`31 handled today`**: No dot; quiet summary anchor.

---

## 5. Exact 12-Column Asymmetric CRM Widget Grid & All 8 Widget Recipes

### 5.1 Grid Geometry & Responsive Container Query Reflow

```css
.board { container: board / inline-size; padding: 4px 24px 32px; }

.grid {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr)); /* 12 × 99.5px cols at 1440px */
  grid-auto-flow: row dense;                         /* Packs Row 2 right beside tall Needs You! */
  gap: 12px;
  align-items: stretch;
}
.grid > .w { grid-column: span var(--c); grid-row: span var(--r); }

@container board (max-width: 1060px) {
  .grid { grid-template-columns: repeat(6, minmax(0, 1fr)); }
  .grid > .w { grid-column: span var(--mc); grid-row: span var(--mr); }
}
@container board (max-width: 700px) {
  .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .grid > .w { grid-column: span var(--nc); grid-row: auto; }
  .greet h1 { font-size: 24px; }
}

/* Canonical Flush-Charcoal CRM Widget Card */
.w {
  min-width: 0; min-height: 0;
  display: flex; flex-direction: column;
  border-radius: 16px;
  overflow: hidden;
  position: relative;
  background: var(--raise); /* #202020 on #1A1A1A sheet */
  box-shadow: inset 0 0 0 1px var(--line), var(--hi); /* 1px rgba(255,255,255,.075) + top 1px .04 */
}
.w-hd { height: 48px; flex: none; display: flex; align-items: center; gap: 8px; padding: 0 8px 0 16px; }
.w-hd h3 { font-size: 14px; font-weight: 590; letter-spacing: -.006em; display: flex; align-items: center; gap: 8px; }
.w-hd .m { font: 400 12px/1 var(--sans); font-variant-numeric: tabular-nums; color: var(--tx4); }
.w-hd .act { margin-left: auto; height: 28px; padding: 0 8px; border-radius: 8px; font-size: 13px; font-weight: 510; color: var(--tx3); }
.w-hd .act:hover { color: var(--tx); background: var(--fill2); }
.w-bd { flex: 1; min-height: 0; padding: 0 8px 8px; display: flex; flex-direction: column; }
```

| DOM Order | Widget (`data-k` / Title) | CSS Grid Variables | Visual Slot (`>1060px`) | Computed Box (`1440px`) |
| :-: | :--- | :--- | :--- | :--- |
| **1** | **`Needs you 6`** (`data-k="needs"`) | `--c:5; --r:2; --mc:3; --mr:2; --nc:2` | Cols `1–5`, Rows `1–2` (Left 2-row tall) | `545.5 × 436.5 px` |
| **2** | **`Working now 3`** (`data-k="working"`) | `--c:4; --r:1; --mc:3; --mr:1; --nc:1` | Cols `6–9`, Row `1` | `434.0 × 215.0 px` |
| **3** | **`Handled 31 All`** (`data-k="handled"`) | `--c:3; --r:1; --mc:3; --mr:1; --nc:1` | Cols `10–12`, Row `1` | `322.5 × 215.0 px` |
| **4** | **`Today · Day ▾`** *(DOM #4, placed Row 3!)* | `--c:12; --r:1; --mc:6; --mr:1; --nc:2` | Cols `1–12`, Row `3` (Full-width Gantt) | `1326.0 × 376.0 px` |
| **5** | **`[S] Revenue`** *(Backfilled into Row 2!)* | `--c:4; --r:1; --mc:3; --mr:1; --nc:1` | Cols `6–9`, Row `2` (`row dense`!) | `434.0 × 209.5 px` |
| **6** | **`Site health`** *(Backfilled into Row 2!)* | `--c:3; --r:1; --mc:3; --mr:1; --nc:1` | Cols `10–12`, Row `2` (`row dense`!) | `322.5 × 209.5 px` |
| **7** | **`Schedules 4`** (`data-k="schedules"`) | `--c:5; --r:1; --mc:3; --mr:1; --nc:2` | Cols `1–5`, Row `4` (Below fold at `900px`) | `545.5 × 268.0 px` |
| **8** | **`Brain (2,418)`** | `--c:7; --r:1; --mc:3; --mr:1; --nc:1` | Cols `6–12`, Row `4` (Below fold at `900px`) | `768.5 × 268.0 px` |

*(Note: Notice why `Today` is 4th in DOM order! Because `Today` needs `span 12` and Row 2 only has `7` columns free beside `Needs you`, CSS Grid places `Today` on Row 3, and `grid-auto-flow: row dense` pulls DOM items #5 (`Revenue`, `span 4`) and #6 (`Site health`, `span 3`) up into Row 2! On `≤1060px` 6-column tablets, `Today` drops cleanly below the 2×2 top block.)*

---

### 5.2 Widget 1: `Needs you (6)` — Focused Lead Card vs Flat Unboxed List & Overlapped App Badges

```css
/* Shared 3-column list row across Needs you, Working now, Handled, and Schedules */
.li {
  display: grid;
  grid-template-columns: 28px minmax(0, 1fr) auto;
  gap: 12px;
  align-items: center;
  min-height: 48px;
  padding: 8px;
  border-radius: 10px;
  transition: background .15s var(--ease);
}
.li:hover { background: var(--fill); } /* rgba(255,255,255,.035) */
.li .tx { min-width: 0; font-size: 14px; line-height: 20px; }
.li .tx b { font-weight: 510; }
.li .tx small { display: block; font-size: 12px; line-height: 16px; margin-top: 1px; color: var(--tx3); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.li .tx .one { display: block; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.li time, .li .r { font: 400 12px/1 var(--sans); font-variant-numeric: tabular-nums; color: var(--tx4); }

/* ONLY the active first row gets the champagne-amber 1px inset ring + action pills */
.li.lead {
  align-items: start;
  padding: 12px 8px;
  margin-bottom: 4px;
  background: var(--fill0);                    /* rgba(255, 255, 255, 0.015) */
  box-shadow: inset 0 0 0 1px var(--ask-line); /* rgba(232, 186, 138, 0.34) */
}
.li.lead .acts { display: flex; gap: 8px; margin-top: 12px; }
.li.lead .acts .btn { height: 28px; padding: 0 12px; border-radius: 999px; font-size: 13px; font-weight: 590; }
.li.lead .acts .btn.primary { background: var(--inv); color: var(--on-inv); box-shadow: none; } /* #F5F5F4 / #121212 */
.li.lead .acts .btn:not(.primary) { background: var(--sysfill); color: var(--tx); box-shadow: none; } /* rgba(118,118,128,.24) */
.li.lead .acts .btn:not(.primary):hover { background: var(--sysfill2); } /* rgba(118,118,128,.34) */

/* 28×28 Agent Character + 14×14 Bottom-Right App Integration Badge */
.nv-av { position: relative; width: 28px; height: 28px; display: grid; place-items: center; }
.nv-badge {
  position: absolute; right: -3px; bottom: -3px;
  width: 14px; height: 14px;
  display: grid; place-items: center;
  border-radius: 4px;
  background: #FFFFFF;
  box-shadow: 0 0 0 1.5px var(--raise); /* 1.5px #202020 cutout border separating badge from character! */
}
.nv-badge img.lg { width: 10px; height: 10px; }
```

#### Complete `Needs you (6)` Row & SVG Character Inventory (`viewBox="0 0 48 48"`)

Every waiting character in `.s-ask` state has **two `#141416` oval eyes** (`rx="2.438" ry="3.392"`, `#F7F5FF` on Linus) plus **two warm champagne-amber blush cheeks** (`<ellipse rx="3.5" ry="2.2" fill="#E8BA8A" stroke="rgba(10,10,12,.4)" stroke-width=".8"/>`) directly beneath the eyes:

| Row | Title & Metadata | Age | Agent Character (`28×28`, `0 0 48 48`) | `14×14` App Badge (`#FFF` tile) | Click Behavior |
| :-: | :--- | :-: | :--- | :--- | :--- |
| **1 (`.lead`)** | **Send Rosa Bell the Larkspur quote** · `Deal desk · Larkspur Clinics · $15,120 a year` | `2h` | **Deal desk (`contract`)**: `#3E90E0` folded page (`M12 5h17l10 10v26...`), `rgba(10,10,12,.24)` corner ear & wavy signature line | **Gmail** (`#4285F4/#34A853/#FBBC04/#EA4335`) | `Approve and send` mutates row in-place to `"Sent to Rosa Bell · just now"` & decrements `6 → 5`; `Review` opens Agents view |
| **2** | `Approve the weekly update` · `Writer · goes to #customers at 4` | `3h` | **Writer (`nib`)**: `#EA7FB4` fountain pen nib (`M24 3c7.5 6 14 13.5 14 22...`) with `rgba(10,10,12,.24)` slit & breather hole | **Slack** (`#36C5F0/#2EB67D/#ECB22E/#E01E5A`) | Navigates to `Agents` (`Writer` approval card) |
| **3** | `Two invoices are 30 days late` · `Ledger · Acme and Globex · $6,050` | `5h` | **Ledger (`receipt`)**: `#0EC6E1` serrated-bottom invoice (`M11 4h26...l-3-3-3 3...`) with 2 line rules | **Stripe** (`#3A3A38` squircle + `#FFF` `S`) | Navigates to `Agents` (`Ledger` reminders card) |
| **4** | `Northwind’s security review` · `Linus · found last year’s answers` | `1d` | **Linus (`jv-face`)**: `28×28` dark iridescent `orb.png` sphere + `#F7F5FF` eyes (`scale(1.12)`) & `#E8BA8A` cheeks | **HubSpot** (`#FF7A59` sprocket glyph) | Navigates to `Agents` (`Linus`) |
| **5** | `Fix slide 4 before the board call` · `Analyst · it still shows September` | `1d` | **Analyst (`pie`)**: `#0FC1B2` 270° pie body + `#9BE9DE` detached top-right slice (`M27.5 22.5V5.5a17 17 0 0 1 17 17z`) | **Google Slides** (`#F4B400` page + `#F8D775` ear + white slide rect) | Navigates to `Agents` |
| **6** | `Three customer bugs are open` · `Support · two came from Fresh Thyme` | `2d` | **Support (`lifering`)**: `#C765A3` donut ring (`r=18 / r=7`) with `#E0A7C8` diagonal straps | **Linear** (`#9F9F9C` diagonal sliced circle) | Navigates to `Agents` |

---

### 5.3 Widget 2: `Working now (3)` — Text Shimmer Wave & `48 × 4px` Progress Pill

Why did `"to Friday"`, `"12 of 20"`, and `"14 of 31"` look bright chalk-white inside muted gray text in the user's screenshot? Because every active status subtitle is wrapped in `<span class="shimmer">`, which sweeps a narrow `#F5F5F4` highlight band (`40% → 50% → 60%`) across `#9F9F9C` muted text every `2.6s`!

```css
.shimmer {
  background: linear-gradient(
    90deg,
    var(--tx3) 0%,
    var(--tx3) 40%,
    var(--tx) 50%,
    var(--tx3) 60%,
    var(--tx3) 100%
  );
  background-size: 250% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: shimmer 2.6s linear infinite;
}
@keyframes shimmer {
  from { background-position: 100% 0; }
  to   { background-position: -150% 0; }
}

/* Right-aligned 48×4px progress bar */
.bar {
  width: 48px;
  height: 4px;
  border-radius: 999px;
  background: var(--fill3); /* rgba(255, 255, 255, 0.10) */
  overflow: hidden;
  flex: none;
}
.bar i {
  display: block;
  height: 100%;
  border-radius: 999px;
  background: var(--tx); /* #F5F5F4 */
}
```

- **Live Eye Clock (`s-live` mood):** Unlike static `.s-ask` characters, `.s-live` characters omit blush cheeks and shift their eyes `+1.6px` right (`cx="21.1" / "30.1"`), governed by a global JS eye clock (`index.html` lines 2953–2961) that toggles `data-blink` every **`4.6s`** (`scaleY(0.12)` for `370ms`) and `data-look` every **`3.0s`** (`translateX(-3px)` over `600ms cubic-bezier(.4,0,.2,1)`) across all Shadow Roots simultaneously—zero idle GPU repaints between blinks!
- **Rows:**
  1. **Linus** (`510 14px` `#F5F5F4`) · `Moving Jordan’s call to Friday` · `.bar i { width: 80% }` (`38.4px`)
  2. **Prospector** (`#3E90E0` `magnifier` with `#135490` handle) · `Toronto founders · 12 of 20` · `.bar i { width: 60% }` (`28.8px`)
  3. **Inbox** (`#C765A3` `letter` inside `#7C3463` tray) · `Sorting new email · 14 of 31` · `.bar i { width: 45% }` (`21.6px`)

---

### 5.4 Widget 3: `Handled (31)` — Happy Curved Eyes (`s-done`) & Muted Checkmarks

- **Header:** `Handled` (`590 14px`) + `31` (`400 12px --tx4`) + right-aligned `All` action button (`510 13px --tx3`).
- **`s-done` Character Mood:** Finished agents replace their oval pupils with **upward happy arcs**: `<path d="M16.9 18.7q2.6-4 5.2 0M25.9 18.7q2.6-4 5.2 0" fill="none" stroke="#141416" stroke-width="2.2" stroke-linecap="round"/>` (`stroke="#F7F5FF"` on Linus).
- **Right Checkmark (`.li .ok`):** `15×15px` Lucide check (`M20 6 9 17l-5-5`, `stroke-width: 1.8`) styled with `color: var(--tx3)` (`#9F9F9C` — *overriding an earlier `var(--ok)` rule at line 424 of `canvas.css` so completed rows stay tranquil and monochrome!*).
- **Rows:**
  1. `Chased 3 overdue invoices` · `Ledger · 9:10 am` · `✓`
  2. `Board call brief, in Files` · `Linus · 1:12 pm` · `✓`
  3. `Sorted 48 emails, drafted 6` · `Inbox · 11:30 am` · `✓`

---

### 5.5 Widget 4: `[S] Revenue ($84.2k)` — CRM Telemetry & 12-Month Stepped Bar Chart

```css
.w-hd h3 img.lg { width: 16px; height: 16px; } /* Stripe #3A3A38 rounded square 'S' badge */
.fig { padding: 2px 8px 0; }
.fig .n { font: 590 30px/1 var(--sans); letter-spacing: -.03em; font-variant-numeric: tabular-nums; color: var(--tx); }
.fig .l { margin-top: 6px; font-size: 13px; color: var(--tx3); display: flex; gap: 8px; align-items: center; }
.up { color: var(--ok); font: 510 12px/1 var(--sans); } /* #8FBF9F '+9%' */

.cols {
  flex: 1; min-height: 96px; max-height: 160px; margin-top: auto;
  display: flex; align-items: flex-end; gap: 4px; padding: 14px 8px 0;
}
.cols span {
  flex: 1; height: 100%;
  display: grid; grid-template-columns: minmax(0, 1fr); grid-template-rows: minmax(0, 1fr) auto;
  justify-items: center; align-items: end; gap: 6px;
}
.cols i {
  width: 100%; /* computed: 29.83px wide at 1440px */
  border-radius: 4px 4px 2px 2px;
  background: color-mix(in srgb, var(--tx) 22%, transparent); /* ~rgba(245,245,244,.22) */
  transition: background .15s var(--ease);
}
.cols span:hover i { background: color-mix(in srgb, var(--tx) 40%, transparent); }
.cols span.last i { background: var(--tx); } /* #F5F5F4 bright chalk October bar */
.cols em { font: 400 11px/1 var(--sans); color: var(--tx4); font-style: normal; }
```

- **Exact 12-Month Data (`N D J F M A M J J A S O`):** `$52.1k` (`61.88%`), `$55k` (`65.32%`), `$57.8k` (`68.65%`), `$58.9k` (`69.95%`), `$61.2k` (`72.68%`), `$63k` (`74.82%`), `$66.4k` (`78.86%`), `$69.1k` (`82.07%`), `$71.5k` (`84.92%`), `$74k` (`87.89%`), `$77.2k` (`91.69%`), **`$84.2k` (`100%`, `.last` `#F5F5F4`)**. Notice the subtle `4px 4px 2px 2px` asymmetric top/bottom corner radius on every bar!

---

### 5.6 Widget 5: `Site health (92)` — SVG Ring Gauge & Status Checklist

```css
.health { display: flex; align-items: center; gap: 16px; padding: 4px 8px 8px; }
.ring { width: 64px; height: 64px; position: relative; flex: none; }
.ring svg { width: 100%; height: 100%; transform: rotate(-90deg); }
.ring circle { fill: none; stroke-width: 5; }
.ring .bg { stroke: var(--fill3); }                  /* rgba(255, 255, 255, 0.10) */
.ring .fg { stroke: var(--tx); stroke-linecap: round; } /* #F5F5F4, r=27 -> C=169.646, dasharray=169.6, dashoffset=13.6 */
.ring b { position: absolute; inset: 0; display: grid; place-items: center; font: 590 20px/1 var(--sans); letter-spacing: -.02em; }

.checks { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 8px; font-size: 13px; color: var(--tx2); }
.checks div { display: flex; align-items: center; gap: 8px; }
.checks svg { width: 14px; height: 14px; color: var(--tx3); } /* #9F9F9C muted check */
.checks .warn { color: var(--ask); }                          /* #E8BA8A amber warning text */
```

---

### 5.7 Widget 6: `Today` Full-Width Multi-Lane CRM & Agent Gantt Schedule (`8 am – 7 pm`)

This `span 12` (`1326 × 376px`) card is the signature operational centerpiece of the `Brightfield` CRM Canvas. Every pixel is governed by pure percentage math over a **12-hour (`720-minute`, `8:00 am → 8:00 pm`) coordinate space**:

$$\text{left\%} = \frac{\text{minutesSince8am}}{720} \times 100\%, \qquad 1\text{ hour} = 8.3333\% \approx 96.17\text{px at } 1440\text{px}$$

#### Exact Gantt CSS Architecture (`pages/canvas.css` lines 971–1028)

```css
.tm { --gutter: 156px; position: relative; display: flex; flex-direction: column; border-radius: 10px; overflow: hidden; }
.tm-axis, .tm-lane { display: grid; grid-template-columns: var(--gutter) minmax(0, 1fr); }

/* 32px Top Time Axis */
.tm-axis { height: 32px; border-bottom: 1px solid var(--line0); } /* 1px rgba(255,255,255,.05) */
.tm-corner { display: flex; align-items: center; padding: 0 16px 0 8px; font-size: 12px; color: var(--tx4); }
.tm-track { position: relative; }
.tm-tick {
  position: absolute; top: 0; bottom: 0; display: flex; align-items: center;
  transform: translateX(-50%);
  font: 510 11px/1 var(--sans); font-variant-numeric: tabular-nums; color: var(--tx4);
}

/* 6 × 48px Swimlanes (288px total lane height) */
.tm-lanes { position: relative; }
.tm-lane { height: 48px; border-bottom: 1px solid var(--fill); } /* 1px rgba(255,255,255,.035) */
.tm-lane:last-child { border-bottom: 0; }
.tm-lane.cal { background: var(--fill0); } /* subtle rgba(255,255,255,.015) tint on Meetings row */
.tm-who { display: flex; align-items: center; gap: 10px; padding: 0 16px 0 8px; font-size: 13px; font-weight: 510; color: var(--tx); }
.tm-lane .tm-track { border-left: 1px solid var(--line0); }
.tm-gl { position: absolute; top: 0; bottom: 0; width: 1px; background: var(--fill); } /* hourly vertical hairlines */

/* 135° Diagonal Hatched Future-Time Zone (to the right of 2:14 pm = 51.9444%) */
.tm-future {
  position: absolute; top: 0; bottom: 0; right: 0; pointer-events: none;
  background: repeating-linear-gradient(135deg, var(--fill0) 0 6px, transparent 6px 12px);
}

/* Inverted '2:14 pm' Playhead Pill + 2px White Playhead Line with 1px #202020 Cutout Halo */
.tm-tag {
  position: absolute; top: 6px; transform: translateX(-50%);
  height: 20px; padding: 0 6px; border-radius: 6px;
  display: flex; align-items: center;
  font: 590 11px/1 var(--sans); font-variant-numeric: tabular-nums;
  color: var(--on-inv); background: var(--inv); z-index: 3; /* #121212 on #F5F5F4 */
}
.tm-now {
  position: absolute; top: 0; bottom: 0;
  width: 2px; margin-left: -1px;
  background: var(--tx);               /* #F5F5F4 */
  box-shadow: 0 0 0 1px var(--raise);  /* 1px #202020 halo slices cleanly across blocks! */
  pointer-events: none; z-index: 2;
}

/* 32px Event Blocks & 8 Basic + Agent-Hued Variants */
.tm-blk {
  position: absolute; top: 50%; height: 32px; transform: translateY(-50%);
  border-radius: 8px; padding: 0 6px; display: flex; align-items: center; min-width: 6px;
}
.tm-bt { font-size: 12px; line-height: 16px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.tm-bm { font: 400 11px/14px var(--sans); font-variant-numeric: tabular-nums; color: var(--tx4); }

.tm-blk.meet  { color: var(--tx);  background: var(--fill2); box-shadow: inset 0 0 0 1px var(--line); }
.tm-blk.done  { color: var(--tx2); background: var(--raise2); box-shadow: inset 0 0 0 1px var(--line); }
.tm-blk.run   { color: var(--tx);  background: color-mix(in srgb, var(--tx) 14%, transparent); box-shadow: inset 0 0 0 1px var(--line2); }
.tm-blk.est   { background: none;  box-shadow: inset 0 0 0 1px var(--line); border-radius: 0 8px 8px 0; }
.tm-blk.wait  { color: var(--tx);  background: color-mix(in srgb, var(--ask) 6%, transparent); box-shadow: inset 0 0 0 1px var(--ask-line); }
.tm-blk.wait .tm-bm { color: var(--ask); } /* #E8BA8A 'Waiting on you · 2h' */
.tm-blk.sched { color: var(--tx3); background: none; border: 1px dashed var(--line2); }

/* Agent-Hued Overrides when host has [data-hue="on"] */
:host([data-hue="on"]) .tm-lane.hued .tm-blk.done  { color: var(--tx); background: color-mix(in srgb, var(--h) 22%, var(--raise)); box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--h) 36%, transparent); }
:host([data-hue="on"]) .tm-lane.hued .tm-blk.run   { background: color-mix(in srgb, var(--h) 28%, transparent); box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--h) 70%, transparent); }
:host([data-hue="on"]) .tm-lane.hued .tm-blk.est   { box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--h) 34%, transparent); }
:host([data-hue="on"]) .tm-lane.hued .tm-blk.sched { border-color: color-mix(in srgb, var(--h) 60%, transparent); }
```

#### Complete 6-Swimlane Gantt Block Inventory

*(Note: At `1440 × 900`, the viewport bottom clips gracefully halfway through Lane 4 `Deal desk` — matching [`09-brightfield-crm-canvas-user-focus.jpg`](./inspiration/09-brightfield-crm-canvas-user-focus.jpg) pixel-for-pixel! Scrolling `.board` or expanding to `1440 × 1352` reveals Lanes 5–6 plus Widgets 7–8 as shown in [`10-crm-canvas-gantt-full.png`](./inspiration/10-crm-canvas-gantt-full.png).)*

| Swimlane (`--h` hue) | Left Identity (`24×24`) | Past / Completed Blocks | Active / Waiting at `2:14 pm` (`51.94%`) | Future Hatched Zone (`> 2:14 pm`) |
| :--- | :--- | :--- | :--- | :--- |
| **1. Meetings** (`cal`, `transparent`) | Google Calendar `31` logo | `9:30–9:45` `.meet` (`Standup` beside); `12:45–1:45` `.meet` (`Northwind call · Brief ready` right-aligned *before* block via `.pre`!) | — | `3:00–4:00` `.meet` (`Board call · Brief ready` inside block) |
| **2. Linus** (`transparent`) | `24×24` blinking `orb.png` | `8:00–8:20` `.done` (`Morning brief · Sent to you` beside); `12:00–1:12` `.done` (`Board call brief · In Files` inside) | `1:20–2:14` `.run` + `2:14–2:30` `.est` hollow right cap (`Moving Jordan's call · Telling Jordan` beside) | `5:45–6:00` `.sched` dashed gray (`Evening wrap · Every day` beside) |
| **3. Prospector** (`#3E90E0` blue) | `24×24` blue `magnifier` | `9:00–9:40` `.done` blue (`Lead list refresh · +8 leads` beside) | `1:40–2:14` `.run` bright blue + `2:14–2:50` `.est` hollow blue cap (`20 Toronto founders · 12 of 20` beside) | `5:00–5:30` `.sched` dashed blue (`Follow up on replies · Every day` beside) |
| **4. Deal desk** (`#3E90E0` blue) | `24×24` blue `contract` (`s-ask`) | `10:00–10:35` `.done` blue (`Northwind quote · Sent` beside) | `12:14–2:14` **`.wait` amber** (`Larkspur quote · Waiting on you · 2h` inside, `#E8BA8A` ring & subtext) | — |
| **5. Ledger** (`#0EC6E1` cyan) | `24×24` cyan `receipt` (`s-ask`) | `8:00–9:10` `.done` cyan (`Chased 3 invoices · A week late` inside) | `9:14–2:14` **`.wait` amber** (`Acme and Globex · Waiting on you · 5h` inside) | `6:00–6:30` `.sched` dashed cyan (`Daily close · Weekdays` beside) |
| **6. Writer** (`#EA7FB4` rose) | `24×24` rose `nib` (`s-ask`) | `9:40–11:00` `.done` rose (`Customer notes · 3 drafted` inside) | `11:14–2:14` **`.wait` amber** (`Weekly update · Waiting on you · 3h` inside) | `4:00–4:20` `.sched` dashed rose (`Post to #customers · After you approve` beside) |

---

### 5.8 Widgets 7 & 8 (Below Fold at `900px`): `Schedules (4)` & `Brain (2,418)`

- **`Schedules (4)` (`span 5`, `545.5 × 268px`):** Uses the exact same flat `.li` list recipe with `.s-calm` agent faces and right-aligned tabular metadata (`Tomorrow`, `Mon`, `Mon`, `6 pm`):
  1. `Morning brief` · `Linus · every day at 8 am` · `Tomorrow`
  2. `Weekly lead list` · `Prospector · Mondays at 9 am` · `Mon`
  3. `Renewals coming up` · `Deal desk · Mondays at 9 am` · `Mon`
  4. `Daily close` · `Ledger · weekdays at 6 pm` · `6 pm`
- **`Brain` (`span 7`, `768.5 × 268px`):** Header displays `16×16` dual-hemisphere Brain icon + `Open` action link. Body displays `.fig .n` **`2,418`** (`590 30px/1 Inter`, `-0.03em`), `.fig .l` `things known · 31 new this week`, and two cited CRM fact rows (`.fact`: `grid-template-columns: 16px minmax(0,1fr); gap: 10px; padding: 8px; font-size: 13px; line-height: 1.5; color: var(--tx2)`):
  - `[Gmail]` **Sara Lindqvist signs** for Fresh Thyme; Jordan only reviews.
  - `[Stripe]` **Acme pays 31 days late** on average, every quarter.

---

## 6. Complete Walkthrough of Every Interactive View & Drawer in `/app-demo/index.html`

### 6.1 `Brightfield’s Brain` — CRM Entities & Animated Sankey Flow (`[data-go="brain"]`)

![11 — Brightfield's Brain CRM Entities & Knowledge Flow View](./inspiration/11-crm-brain-entities-view.png)

- **2-Column Shell (`.bx`):** `grid-template-columns: 256px minmax(0, 1fr)` inside `#1A1A1A` `.sheet`.
- **Left Entity Directory (`.bn`, `border-right: 1px solid var(--line0)`):**
  - Top `Ask the Brain ⌘K` search pill (`.bn-ask`: `height: 32px; border-radius: 8px; background: var(--fill); color: var(--tx3)`).
  - `Overview` active row (`height: 34px; border-radius: 8px; background: var(--fill2); color: var(--tx)`).
  - **`Areas` CRM Entity Counts:** `Business` (`37`), `Customers` (`412`), `People` (`186`), `Voice` (`24`), `Playbooks` (`8`), `Learnings` (`34`).
  - **`Upkeep`:** `To review` (champagne-amber pill `.count.ask`: **`9`** in `#E8BA8A` on `rgba(232,186,138,.12)`) and `Sources` (`10`).
- **3-Column SVG Knowledge Sankey (`.fl`):** `grid-template-columns: 236px minmax(0, 1fr) 236px; column-gap: 80px` (`max-width: 1080px; padding: 40px 40px 72px`):
  - **Left (`Sources · All 10 ›`)**: `Gmail` (*Read live*), `HubSpot` (*186 contacts, 41 deals*), `Notion` (*412 pages*), `Slack` (*6 channels*), `Folders on this Mac` (*86 files*), `brightfield.co` (*38 pages*), `Linear` (*Sign in again* in `#E8BA8A` `--ask`), `+ Add a source`.
  - **Center (`What it knows · 2,418`)**: `.fl-brain` container (`padding: 6px; border-radius: 16px; background: #202020; box-shadow: inset 0 0 0 1px var(--line2)`) with `48px`-tall `.fl-a` entity rows, `+3 new` / `+12 new` pill badges (`height: 20px; border-radius: 999px; background: var(--fill2)`), and `1px` `rgba(255,255,255,.09)` cubic Bézier `<path>` connectors that light up (`stroke: rgba(255,255,255,.55); stroke-dasharray: 3 5; animation: fl-flow 1.2s linear infinite`) on hover.
  - **Right (`Agents · This week`)**: `Linus` (*242 reads*), `Prospector` (*410 reads*), `Deal desk` (*312 reads*), `Writer` (*180 reads*), `Ledger` (*96 reads*), `Claude Code` (*Over MCP · 58 reads*), `+ Connect another AI`.
  - **Bottom Amber Review Bar (`.fl-rv`)**: `border-radius: 12px; background: #202020; box-shadow: inset 0 0 0 1px rgba(232,186,138,.34), var(--hi)` with `6px` `#E8BA8A` dot and `[Review]` button.

---

### 6.2 `Agents & Rooms` — Live Lead Browser, Deal Desk Quote Card & Drafts Drawer (`[data-go="agents"]`)

````carousel
![12 — Agents Roster, Prospector Lead Thread, and Live Embedded Lead-Scraping Browser](./inspiration/12-crm-agents-roster-view.png)
<!-- slide -->
![13 — Deal Desk Quote Approval Card ($15,120/yr) & Right-Hand Drafts Review Drawer](./inspiration/13-crm-inbox-review-drawer.png)
<!-- slide -->
![15 — Multi-Agent + Human 'Sales' Room Thread & Members Panel](./inspiration/15-crm-sales-room-collaboration.png)
````

- **4-Zone Multi-Pane Grid (`#agents` Shadow Root):** `grid-template-columns: 248px minmax(0, 1fr) auto` where `auto` expands `.ap-host` into `[424px / 480px .ap-pn drawer] + [76px .ap-strip places rail]`.
- **Zone 1 — Left Roster (`.list`, `248px`, `border-right: 1px solid var(--line0)`):**
  - Top **`Linus` Hero Card (`.jcard`)**: `padding: 14px 12px 12px; border-radius: 12px; background: #202020; box-shadow: inset 0 0 0 1px var(--line0)`, `40×40` live blinking orb, `Linus` (`590 14px`), and live `.k-shimmer` status (`Moving Jordan’s call to Friday`).
  - **`Rooms` Section (`+` New room):** `Board prep` (`now` · *Analyst is fixing slide 4*), `Sales` (`1h` · *5 in the room*), `Month-end close` (`1d` · *3 in the room*). Each room avatar (`.rstk`, `32×32px`) stacks two `66%` (`21.1px`) agent faces diagonally!
  - **`Agents` Section (`+` Hire an agent `⌘N`, opens `.hs` `600px` modal):** `Prospector` (`now`), `Deal desk` (`• 2h` amber dot), `Writer` (`• 3h` amber dot), `Ledger` (`• 5h` amber dot), `Inbox` (`now`).
- **Zone 2 — Center Chat & Inline CRM Approval Card (`.main`):**
  - Centered `640px` max-width column (`.col`), user bubbles right (`.me-say`: `background: #303030; border-radius: 18px`), agent bubbles left (`.say`: `background: #272727; border-radius: 18px`), collapsible step trace (`6 steps · the price list, Larkspur’s emails and the Brain ›`).
  - **Inline CRM Approval Card (`.card`, e.g. `Deal desk` → `Send Rosa Bell the Larkspur quote`):**
    - Outer card: `border-radius: 16px; background: #202020; box-shadow: inset 0 0 0 1px var(--line2)`.
    - Header: Title (`590 15px/20px`) + subtitle (`Gmail · Larkspur Clinics · $15,120 a year`, `13px --tx3`) + right `• Needs you` status (`#E8BA8A`).
    - Recessed line-item well (`.bd`): `margin: 0 18px; padding: 4px 14px; border-radius: 12px; background: #1A1A1A` (`--sheet`) with `1px solid var(--line0)` divider between `Team plan, 12 seats ($1,260 a month | $15,120)` and `Billed yearly, 10% off (Inside your 15% rule | Dec 1)`.
    - Footer (`.ans`): Left quiet `Review` button (opens right-hand `Drafts` drawer!) + right `#F5F5F4` primary pill `Approve and send`.
  - **Bottom Composer (`.cmp`) & Dual-Arc BYOK Quota Chip (`.mchip`)**: `min-height: 48px; border-radius: 16px; background: #272727; box-shadow: inset 0 0 0 1px var(--line)`. Houses the `26×26px` dual concentric SVG quota gauge (`Opus ▾` / `Sonnet ▾` — outer `r=11.5` weekly ring + inner `r=8` 5-hour ring colored dynamically in OKLCH from `#6FCF97` → `#E9C46A` → `#F0715A`), hovering `.gpop` (`288px` quota breakdown popover) and clicking `.menu` (`304px` model/Mac-vs-Cloud selector).
- **Zone 3 & 4 — Contextual `Places` Drawer (`.ap-pn`, `424px` / `480px` for Browser) + `76px` Strip (`.ap-strip`):**
  - 12 tab destinations grouped by `20×1px` hairlines: **`Agent`** (face profile & rules) | **`Browser`** (live `480px` `#F7F7F4` web view watching Prospector scan `tailspindata.com/team` with animated `#3E90E0` cursor & `#EEF5FD` lead highlight!), **`Computer`**, **`Files`**, **`Drafts`** (amber count badge `.ap-n`, `#202020` `.dr` email/Slack draft cards + `[Send it]` / `[One by one]`), **`Side chat`** | **`Schedules`**, **`Memory`**, **`Skills`**, **`Apps`** | **`Usage`**, **`Agent settings`**.
  - Active strip button renders a crisp **`2px × 18px` `#F5F5F4` vertical indicator bar** (`::before`) along the left divider border!

---

### 6.3 `Artifacts`, `Marketplace`, `Appearance` 4-Look Presets & `Profile` 53-Week Activity

````carousel
![16 — Artifacts 16:10 Live Scaled CRM Quotes, Slide Decks, CSV Tables & Working Python Scripts](./inspiration/16-crm-artifacts-live-quotes-and-tables.png)
<!-- slide -->
![17 — Marketplace Sales Team Suggestion & Ready-Made Agent Teams](./inspiration/17-crm-marketplace-sales-team-builder.png)
<!-- slide -->
![14 — Appearance 4-Look Presets (Graphite, Harbor, Umber, Light) & Brightfield Workspace Switcher](./inspiration/14-crm-layout-customize-presets.png)
````

1. **`Artifacts` (`[data-go="artifacts"]`, `pages/artifacts.css`):**
   - Filter bar (`Kind: All ▾`, `Made by: Anyone ▾` `99px` chips + `[Grid | List]` segmented switch + `⋯` `Show working files` menu).
   - 4-column responsive tile grid (`repeat(auto-fill, minmax(240px, 1fr)); column-gap: 20px; row-gap: 32px`).
   - Every `.ar-pv` frame (`aspect-ratio: 16 / 10; border-radius: 10px; border: 1px solid var(--line); background: var(--fill)`) renders a real **live miniature**:
     - **Live Pages (`.ar-live`)**: Full `1280 × 960px` HTML documents (`Quote for Larkspur Clinics Q-1048`, `November board update` slide deck, `Revenue, last 12 months` chart) scaled dynamically via `ResizeObserver` (`transform: scale(var(--k))` where `--k = width / 1280 ≈ 0.17`) inside an inset top-rounded sheet (`inset: 16px 16px 0 16px; border-radius: 8px 8px 0 0`)!
     - **CSV Tables (`.ar-tbl`)**: Real 4-column mini CSS grids (`Toronto founders.csv`, `Overdue, November 23.csv`, `Renewals before January.csv`) with `--fill2` header cells.
     - **Working Code (`.ar-code`)**: `dedupe_hubspot.py` tagged with a `Made while working` top-left pill and `python` bottom-right tag.
2. **`Marketplace` (`[data-go="market"]`, `pages/market.css`):**
   - Top search bar + category chips with right-edge `mask-image` fade + `Linus suggests` banner (*"Turn Prospector and Deal desk into a sales team"*, `padding: 24px; border-radius: 16px; background: #202020`) + 3-column horizontal snap carousel of multi-agent teams (`Content studio`, `Faceless studio`, `Finance team`, `Sales team`) and 3-column grid of 16 agents.
3. **`Settings` (`[data-go="profile"]`, 16 sub-pages + 27 slide-over `.drawer` dialogs):**
   - `248px` left settings nav + `680px` centered settings column + sticky scroll-spy `.jump` pill bar.
   - **`Appearance` (`#appearance`)**: Live switches the entire app across **4 Looks** (`Graphite` `#111111/#1A1A1A`, `Harbor` `#0F1218/#161A21`, `Umber` `#14110F/#1B1815`, `Light` `#ECECE9/#FAFAF8`), **5 Accents** (`Look's own`, `Sky #8CC2FF`, `Lagoon #72CCE8`, `Rose #F2A6C2`, `Steel #AEBDD6`), **5 Dock Icons**, **Agent colours** (`Their own` vs `Tinted`), and **4 Text sizes** (`90%`, `100%`, `110%`, `125%`).
   - **`Profile` Activity Telemetry (`#profile` → `#s-activity`)**: 4 KPI cards (`51M Tokens` with 12-bar sparkline, `2M Peak day`, `12 days Streak`, `4,115 Messages`), a **53-week × 7-day OKLCH token heatmap** (`grid-template-columns: 26px repeat(53, minmax(7px, 1fr)); gap: 3px`) with keyboard arrow navigation and floating `#272727` tooltip, plus `How you work` and `Who does the work` agent attribution bars.
   - **Slide-Over Drawers (`.drawer`)**: `width: min(440px, calc(100vw - 24px))`, `top/right/bottom: 12px`, `border-radius: 16px`, `background: #202020`, `box-shadow: var(--float)`, `animation: slide .26s var(--spring)` over `rgba(0,0,0,.45)` `.scrim`.

---

## 7. Copy-Paste Minimal Reproduction Checklist (To Nail This Exact CRM Look)

To build any new CRM screen, pipeline board, or executive dashboard that looks **indistinguishable** from `Brightfield`:

1. **Never put cards directly on `#000000` or use heavy drop-shadows:** Set outer window frame to `#111111`, main inner `.sheet` to `#1A1A1A` (`12px` radius), and widget panels to `#202020` (`16px` radius) with `box-shadow: inset 0 0 0 1px rgba(255,255,255,0.075), inset 0 1px 0 rgba(255,255,255,0.04)`.
2. **Box only the #1 human-blocking decision:** Give the top actionable item `background: rgba(255,255,255,0.015)` + `box-shadow: inset 0 0 0 1px rgba(232,186,138,0.34)` + `28px` pill CTAs (`#F5F5F4` primary, `rgba(118,118,128,0.24)` secondary). Leave every other list item completely unboxed (`padding: 8px; border-radius: 10px; background: transparent`) with zero horizontal divider lines.
3. **Use `Inter` optical weights `400`, `510`, and `590` with `tabular-nums`:** `30px / 590 / -0.025em` for greeting & hero KPIs (`#F5F5F4` primary + `#8A8A86` inline secondary sentence), `14px / 590 / -0.006em` for widget titles, `14px / 510` for active item titles, `14px / 400` for flat item titles, and `12px / 400` `#9F9F9C` for single-line metadata.
4. **Mute completed states; illuminate only blocking exceptions:** Color finished checkmarks `#9F9F9C` (`--tx3`), reserve `#E8BA8A` champagne-amber strictly for items waiting on a human, and reserve `#8FBF9F` sage green for positive financial deltas.

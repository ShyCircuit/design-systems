# Exhaustive Component-by-Component Forensic Teardown — `https://andreas.vision/play` (`Play v17`)

> **Target Route:** [`https://andreas.vision/play`](https://andreas.vision/play) (`meta.title = "Play v17"`, section ID `play-live-v17`)
> **Source Bundles Dissected:** `play-v17-l0QLRjR4.js` (`1,799` lines formatted), `glWall-_mMS6LBY.js` (`345` lines formatted), `chrome-BM4NYnxB.js` (`SiteNav`, `ChevalHorse`, `ArrowSwap`, `AwwwardsRibbon`, `Sky`, `ClipVideo`, `149`-item `B()` experiment registry), `pass-CXq16VZ2.js` + `StudioCubePass-MpQsqspi.js` (Global Visitor Pass Dock & Ticket Modal), and `play_style_0..6.css` (`111,103` chars of SSR Emotion CSS).
> **Sub-Route Architecture Note:** `/play` has **zero `/play/<slug>` URL sub-routes** (confirmed via `sitemap.xml` and `site-CD-PfkOp.js` router `un`). Instead, clicking any of the **114 curated pieces** opens an in-place **17-keyframe analytic `clip-path` + `scale` FLIP Lightbox Dialog (`ye`)** directly over the infinite 2D WebGL canvas without leaving `/play`.

---

## 1. Complete `/play` Page DOM & Component Hierarchy

At runtime (after React 19 `hydrateRoot` removes the pre-hydration `<div data-crawler>` SEO list), `https://andreas.vision/play` renders ** zero footer and zero vertical page scrollbar** (`documentHeight === viewportHeight === 900px` at `1440×900`). The entire viewport is a locked `100svh` spatial canvas layered with **11 distinct interactive components & subsystems**:

```text
div#root
└── div[data-appearance="light"].css-1tfitv5.eaerzwr1              [1. Frame & Container-Query Shell]
    ├── canvas.site-sky (lazy, mounted during [data-moving])       [1b. Route-Transition Pixel Sky]
    ├── div.site-card[data-site-card="0"]                          [1c. Paper-Stock Route Card]
    │   └── div[data-stage="true"][tabindex="-1"].css-1dpka1y      [1d. Stage Focus & Scroll Host]
    │       └── div
    │           ├── div.css-ifpzt.e17fjwe0 (height: max(560px, 100svh))
    │           │   └── section[aria-labelledby="play-live-v17"][data-mode="cloud"|"grid"].e1hdsk160.e13bari70
    │           │       ├── h1#play-live-v17.title ("Play", sr-only)
    │           │       ├── div.stage[role="group"][tabindex="0"]  [2. Infinite 2D Toroidal Pan/Throw Stage]
    │           │       │   ├── canvas.gl[data-wall="true"]        [3. Three.js Custom SDF Shader Wall (GlWall)]
    │           │       │   │   (or button.work[data-tile]×N)      [3b. GPU DOM Fallback Wall (Ue) on WebGL fail]
    │           │       │   ├── div.hover × 2 > span.caption       [4. Dual-Slot Ping-Pong 13-Stop Scrim Caption]
    │           │       │   ├── button.piece[data-piece] × 114     [5. Keyboard Focus-Ring & Auto-Pan Overlay]
    │           │       │   └── span.kind[data-kind] × 5..N        [6. "Sort" Mode Category Lane Headers]
    │           │       ├── div.bar (display: contents)
    │           │       │   └── nav[aria-label="Layout"][data-mode="cloud"|"grid"].filled.nav-font.e1uyiae0
    │           │       │       ├── button.word ("Mix")            [7. Floating Layout Mode Switcher Dock]
    │           │       │       ├── button.tile (.whole + .q0..q3) [7b. 7×7 Pixel-Sky Split-Quarter Bento Tile]
    │           │       │       └── button.word ("Sort")
    │           │       └── div[role="dialog"][aria-modal="true"].e9rgf4e0 (conditional on tile click)
    │           │           ├── div.backdrop                       [8. 17-Keyframe Analytic FLIP Lightbox Modal]
    │           │           ├── div.media (img + img.full + video)
    │           │           ├── div.words > h2
    │           │           └── button.close (48×48 circular ×)
    │           └── div.site-nav.css-1u5ceck.ernrtxc0              [9. Floating Split Top Navigation Chrome]
    │               ├── div.scrim
    │               ├── header.mark-only.round.split.live.placed.swap-arrow.eahqtqc0
    │               │   ├── div.left
    │               │   │   ├── div.pill
    │               │   │   │   ├── a.home > svg.e115rfsu0         [9a. Articulated 5-Part Cheval Horse Rig]
    │               │   │   │   ├── nav.links (Work|About|Writing|Play)
    │               │   │   │   ├── a.bar-action.e9ntuj70 ("Book a call" Cheval Button fallback)
    │               │   │   │   └── button.toggle (2-dot icon)     [9b. Compact/Mobile Asymmetric Toggle]
    │               │   │   └── div#site-menu.panel                [9c. Expandable Nav Drawer + Pixel-Sky Thumbs]
    │               │   │       ├── ul.rows > li × 4 (canvas thumb + title + note + hr)
    │               │   │       └── ul.socials > li × 5 (.site-footer-pill)
    │               │   └── a.right.cta                            [9d. Split Magnetic CTA + 45° Arrow-Swap Pill]
    │               │       ├── span.cta-pill ("Book a call")
    │               │       └── span.cta-pill.round > span.arrow-swap (.arrow + .arrow.trail)
    │               └── a.css-1bmewyi.erblife0                     [10. 22px-Grid-Snapped Awwwards SOTD Ribbon]
    └── span.e17puj600 + div.ehnts720 (conditional returning pass) [11. Visitor Pass Cube Dock & Perforated Modal]
```

---

## 2. Exhaustive Component-by-Component Specification

### Component 01 — Viewport Container-Query Frame & Paper-Card Stage (`eaerzwr1` / `site-card` / `e17fjwe0`)
- **Purpose:** Establishes the `container: frame / inline-size` coordinate context, holds the visitor's `--sky-deep` / `--sky-mid` accent tokens, and locks `/play` to a zero-scroll full-bleed `100svh` (`min: 560px`) spatial surface.
- **Exact Computed Dimensions (`1440×900`):** `1440px × 900px` (`position: relative; overflow: hidden; height: 100dvh`).
- **Exact CSS Specification:**
  ```css
  .eaerzwr1 {
    --sky-deep: var(--palette-blue);       /* #00AAFF default, or visitor data-ink */
    --sky-mid: var(--palette-blue-light);  /* #77CCFF default */
    --sky-pale: var(--palette-b0);         /* #FFFFFF */
    container: frame / inline-size;
    position: relative;
    overflow: hidden;
    height: 100dvh;
    background: var(--sky-deep);
  }
  .eaerzwr1 > .site-card {
    position: absolute;
    inset: 0;
    display: flex;
    contain: layout paint;
    background: var(--palette-b0); /* #FFFFFF */
  }
  .e17fjwe0 {
    position: relative;
    height: max(560px, 100svh);
    overflow: hidden;
  }
  ```

---

### Component 02 — Infinite 2D Toroidal Pan, Glide & Throw Stage (`section.e13bari70 > div.stage`)
- **Purpose:** Manages 2D infinite wrapping spatial coordinates (`Mix` 2D cloud matrix vs `Sort` horizontal category lanes), pointer drag, velocity-sampled inertial throw, trackpad/wheel 2D panning, and arrow-key navigation.
- **Responsive Grid Breakpoint Function (`fe(width)` in `play.js`):**

  | Stage Width | `--tile` (Square) | `gap` | Step (`tile + gap`) | `--radius` | `--band` (`Sort` Header Height) |
  | :--- | :--- | :--- | :--- | :--- | :--- |
  | `<= 480px` (Mobile) | **`168px`** | **`24px`** | `192px` | **`28px`** | **`40px`** (`rowStep = 232px`) |
  | `481px – 810px` (Tablet) | **`232px`** | **`36px`** | `268px` | **`28px`** | **`48px`** (`rowStep = 316px`) |
  | `811px – 1599px` (Desktop `1440px`) | **`320px`** | **`52px`** | `372px` | **`28px`** | **`56px`** (`rowStep = 428px`) |
  | `>= 1600px` (XL Desktop) | **`400px`** | **`64px`** | `464px` | **`28px`** | **`64px`** (`rowStep = 528px`) |

- **Toroidal Modulo Wrapping Math (`kt`):**
  `wrap(pos, period, margin) = ((((pos + margin) % period) + period) % period) - margin`
  - **`Mix` (`cloud`) Mode (`ge`):** Tiles arrange into an `S × x` 2D grid (`S = max(ceil(sqrt(114)), ceil((W + step)/step)) = 11` columns × `11` rows = `121` cells at `1440×900`, `periodX = 4092px`, `periodY = 4092px`), initially centered so piece `0` sits at `x = (1440 - 320)/2 = 560px`, `y = (900 - 320)/2 = 290px`.
  - **`Sort` (`grid`) Mode (`me`):** 5 horizontal infinite-wrapping category bands (`y = z * 428px`, initial offset `x = 88px` `--page-gutter`, `y = 96px` desktop / `72px` mobile). Each row repeats its category's pieces horizontally (`periodX = rowPieces.length * 372px`), while all 5 categories wrap infinitely vertically (`periodY = 5 * 428px = 2140px`)!
- **Exact Motion & Input Physics Constants:**
  - **Frame Spring-Lerp Smoothing (`Qe = 0.12`):** `alpha = 1 - Math.pow(1 - 0.12, dt * 60)`; `x += (tx - x) * alpha` until `|tx - x| <= 0.05px`.
  - **Wheel / Trackpad 2D Pan (`ie = 0.8`):** `tx -= deltaX * (deltaMode === 1 ? 16 : 1) * 0.8`, `ty -= deltaY * 0.8` (`passive: false`).
  - **Drag Hysteresis & Velocity Throw:** `6px` Euclidean drag threshold (`Math.hypot(dx, dy) > 6`) sets `[data-dragging=""]` (`cursor: grabbing`). Rolling `100ms` pointer sample queue computes release velocity `(vx, vy)` clamped to `[40px/s, 4000px/s]`. Release triggers a **`900ms` cubic ease-out inertial throw** (`P = 1 - (1 - t)^3`, total travel `dx = vx * 900 / 3000 = 0.3 * vx`).
  - **Keyboard Arrow Navigation:** `ArrowLeft / Right / Up / Down` steps `tx` or `ty` by **`±120px`** smoothly via the `0.12` frame lerp.
  - **Stage `:focus-visible` Ring:** `outline: 2px solid #000000; outline-offset: -8px; border-radius: 12px`.

---

### Component 03 — Three.js Custom Rounded-Box SDF Shader Wall (`canvas.gl[data-wall="true"]` / `GlWall`) + DOM Fallback (`Ue`)
- **Purpose:** Renders all visible `320×320px` (`28px` radius) media tiles on a single `<canvas>` at 60–120fps with zero DOM layout thrashing, hardware mipmap filtering, 4% spatial window parallax, radial staggered deal entrance, shader-drawn `1px` `8%` ink hairline borders, and live hover `<video>` textures.
- **Renderer Setup (`glWall-_mMS6LBY.js`):**
  - `THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: "high-performance" })` — `antialias: false` because anti-aliasing is computed **analytically per fragment** in GLSL!
  - `pixelRatio = Math.min(window.devicePixelRatio, 2)` (`2.0` on Retina); `THREE.OrthographicCamera(0, width, 0, -height, -1, 1)`; pooled `1×1` `PlaneGeometry` meshes scaled to `(side, side, 1)`.
- **Exact GLSL Fragment Shader (`W` in `glWall.js`):**
  ```glsl
  uniform sampler2D map;
  uniform float seen;     // 0 -> 1 cubic-out over 300ms when ImageBitmap lands
  uniform float opacity;  // 0 -> 1 cubic-out over 800ms during radial deal entrance
  uniform float side;     // 320.0 (desktop), 232.0 (tablet), 168.0 (mobile), 400.0 (XL)
  uniform float corner;   // 28.0 (--radius)
  uniform float pixel;    // 1.0 / pixelRatio (0.5 on @2x Retina)
  uniform vec2 slide;     // 4% viewport-center parallax shift (sx, sy in [-12.8px, +12.8px])
  uniform vec2 crop;      // object-fit: cover aspect crop (min(1, 1/aspect), min(1, aspect))
  uniform vec3 fill;      // --palette-b10 (#F8F8F8 -> vec3(0.9725)) placeholder fill
  uniform vec3 ink;       // --ink (#000000 -> vec3(0.0))
  varying vec2 vUv;

  void main() {
    vec2 p = (vUv - 0.5) * side;
    vec2 q = abs(p) - side * 0.5 + corner;
    float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - corner;
    float edge = pixel * 0.5;
    vec2 down = vec2(p.x - slide.x, -p.y - slide.y) / (side * 1.08);
    vec2 uv = vec2(down.x, -down.y) * crop + 0.5;
    vec3 colour = mix(fill, texture2D(map, uv).rgb, seen);
    colour = mix(colour, ink, 0.08 * smoothstep(-1.0 - edge, -1.0 + edge, d));
    gl_FragColor = vec4(colour, opacity * (1.0 - smoothstep(-edge, edge, d)));
  }
  ```
- **4 Engineering Breakthroughs Inside This Shader:**
  1. **Sub-Pixel SDF Corner Anti-Aliasing:** `1.0 - smoothstep(-edge, edge, d)` with `edge = 0.25` CSS px (`0.5` device px at `@2x`) produces razor-sharp `28px` rounded corners sharper than CSS `overflow: hidden`.
  2. **Shader-Drawn `1px` `8%` Ink Inner Hairline:** `mix(colour, ink, 0.08 * smoothstep(-1.0 - edge, -1.0 + edge, d))` composites an exact `1px` `rgba(0,0,0,0.08)` inset ring inside the rounded SDF boundary in a single draw pass.
  3. **4% Spatial Window Parallax (`Yt = 0.04`):** Each tile's texture is overscanned by `1.08×` (`1 + 0.04 * 2`) and shifted by `sx = -clamp((tileCenterX - vpCenterX) / vpCenterX, -1, 1) * (0.04 * side)` (`±12.8px` on `320px` tiles), making every tile behave like a physical recessed window with depth parallax as you pan!
  4. **Radial Center-Out Deal & Texture Streaming:** Up to `6` concurrent `ImageBitmapLoader` requests (`resizeWidth/Height: min(640, ceil(320 * 1.08 * 2))`, trilinear mipmaps `generateMipmaps: true`) prioritized radially from viewport center + `2×` lookahead in pan direction. Mode switches (`Mix` ↔ `Sort`) fade out in `140ms ease-out` and deal visible tiles radially from center (`100ms` initial delay + `30ms` per tile, `800ms` cubic-out `1 - (1 - t)^3`).
- **Rounded-Corner Euclidean Pointer Hit-Testing (`Rt`):** Hover and click hit-testing checks `Math.hypot(max(0, |px - cx| - tile/2 + 28), max(0, |py - cy| - tile/2 + 28)) <= 28` so clicking outside the `28px` rounded corner arc does NOT falsely trigger the tile!
- **Hover Live Video Texture (`hover(piece)`):** When pointer rests on a video experiment tile (and motion settles `< 2px`), `GlWall` mounts an offscreen `<video muted loop playsInline preload="auto">` wrapped in `THREE.VideoTexture` (`LinearFilter`) and swaps `uniforms.map` seamlessly once `"playing"` fires.
- **Resilient DOM Fallback (`Ue` / `espcrlf0`):** If WebGL fails or fires `webglcontextlost`, `sn` seamlessly switches to `Ue` — rendering GPU-translated `<button class="work">` tiles (`border-radius: 28px`, `.work::after { box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ink) 8%, transparent) }`, `.pic { inset: calc(var(--tile) * -0.04) }` parallax inner wrapper).

---

### Component 04 — Dual-Slot Ping-Pong 13-Stop Eased Scrim Caption (`.hover[data-on] > .caption`)
- **Purpose:** Displays the hovered experiment's title over the WebGL canvas with smooth cross-dissolves when moving rapidly from tile A to tile B.
- **DOM & Ping-Pong Architecture:** Two identical `<div class="hover" aria-hidden="true"><span class="caption"></span></div>` slots (`j.current[0]` and `j.current[1]`). Hovering a new tile removes `data-on` from the old slot (letting it fade out over `120ms ease-out`) while toggling `slot = 1 - slot`, snapping the new slot via `translate3d(x, y, 0)`, writing `textContent`, and setting `data-on=""`!
- **Exact Computed CSS (`1440×900`):**
  - `.hover`: `width: 320px; height: 320px; border-radius: 28px; overflow: hidden; pointer-events: none; position: absolute; top: 0; left: 0`.
  - `.caption`:
    - **Dimensions & Padding:** `position: absolute; inset: auto 0 0; width: 320px; height: 175.2px; padding: calc(var(--tile) * 0.42) 22px 20px` (`134.4px 22px 20px` desktop; `calc(var(--tile) * 0.42) 16px 14px` tablet `<=1199.98px`; `display: none` mobile `<=809.98px`).
    - **13-Stop Perceptually Eased Scrim:** `linear-gradient(to top, rgba(0,0,0,0.50) 0%, rgba(0,0,0,0.369) 19%, rgba(0,0,0,0.271) 34%, rgba(0,0,0,0.191) 47%, rgba(0,0,0,0.139) 56.5%, rgba(0,0,0,0.097) 65%, rgba(0,0,0,0.063) 73%, rgba(0,0,0,0.038) 80.2%, rgba(0,0,0,0.021) 86.1%, rgba(0,0,0,0.011) 91%, rgba(0,0,0,0.004) 95.2%, rgba(0,0,0,0.001) 98.2%, rgba(0,0,0,0) 100%)`.
    - **Typography:** `Geist Variable`, `16px` (`14px` tablet), `font-weight: 500`, `line-height: 1.3` (`20.8px`), `color: #FFFFFF`, `white-space: nowrap; overflow: hidden; text-overflow: ellipsis`.
    - **Transition:** `opacity 120ms ease-out` (`0` → `1` on `[data-on]`).

---

### Component 05 — Keyboard-Accessible Focus Ring & Auto-Pan Overlay (`button.piece` × 114)
- **Purpose:** Gives full screen-reader and keyboard `Tab` / `Enter` / `Space` accessibility to all 114 pieces rendered inside the WebGL `<canvas>`.
- **Exact Computed CSS & Behavior:**
  - `114` `<button type="button" class="piece" data-piece="0..113" data-category="..." aria-label="Open <title>"><span class="caption"><title></span></button>` elements (`opacity: 0; pointer-events: none; width: 320px; height: 320px; border-radius: 28px`).
  - On `:focus-visible`:
    - `opacity: 1; outline: 3px solid var(--ink) (#000000); outline-offset: 4px;` (forming a crisp concentric rounded focus ring around the WebGL tile!) and `.piece:focus-visible .caption { opacity: 1 }`.
    - **Auto-Pan Into Safe Viewport (`H()`):** If the focused tile lies within `24px` of left/right viewport edges or `96px` of top/bottom viewport edges (clearing both `SiteNav` and the bottom `Layout` dock!), the wall automatically lerps `tx, ty` to bring the tile cleanly into view!

---

### Component 06 — `Sort` Mode Category Lane Headers (`span.kind[data-kind]`)
- **Purpose:** Labels each horizontal infinite-wrapping category lane when `/play` is switched from `Mix` (`cloud`) to `Sort` (`grid`).
- **The 5 Category Lanes:**
  1. `data-kind="animation"` — **`Animations`** · `23 pieces`
  2. `data-kind="interface"` — **`Interface`** · `30 pieces`
  3. `data-kind="branding"` — **`Branding`** · `18 pieces`
  4. `data-kind="photo"` — **`Photos`** · `36 pieces`
  5. `data-kind="thanks"` — **`Thank you`** · `7 pieces`
- **Exact Computed CSS (`1440×900`):**
  - `.kind`: `position: absolute; top: 0; left: var(--page-gutter) (88px); height: var(--band) (56px desktop / 48px tablet / 40px mobile); display: flex; align-items: center; gap: 10px; pointer-events: none; will-change: transform;` (fades in over `400ms ease-out` after a `200ms` delay on mode switch).
  - `.kind .name`: `Geist Variable`, `20px` (`17px` tablet, `15px` mobile), `font-weight: 600`, `line-height: 1.2` (`24px`), `color: #000000`.
  - `.kind .count`: `Geist Variable`, `12px`, `font-weight: 400`, `line-height: 21px`, `color: color-mix(in srgb, var(--ink) 50%, transparent)` (`rgba(0, 0, 0, 0.5)`), `font-variant-numeric: tabular-nums`.

---

### Component 07 — Floating Bottom Layout Mode Switcher Dock & 7×7 Pixel-Sky Split-Quarter Tile (`nav.e1uyiae0`)
- **Purpose:** Switches `/play` between **`Mix`** (`data-mode="cloud"`) and **`Sort`** (`data-mode="grid"`), anchored at bottom-center with a signature tactile pixel-art morphing tile in the middle.
- **DOM Hierarchy:**
  ```html
  <nav class="filled nav-font css-1ghm90y e1uyiae0" data-mode="cloud" aria-label="Layout">
    <button type="button" class="word" aria-pressed="true">Mix</button>
    <button type="button" class="tile" aria-label="Sort the work by kind">
      <span class="whole"><img src="data:image/png;base64,..." alt="" /></span>
      <span class="quarter q0"><img ... /></span>
      <span class="quarter q1"><img ... /></span>
      <span class="quarter q2"><img ... /></span>
      <span class="quarter q3"><img ... /></span>
    </button>
    <button type="button" class="word" aria-pressed="false">Sort</button>
  </nav>
  ```
- **Exact Computed Dimensions & CSS (`1440×900`):**
  - **Pill Container (`nav.filled.nav-font`):** `width: 198px; height: 54px; position: absolute; left: 50%; bottom: 28px (20px mobile); transform: translateX(-50%); z-index: 40; display: flex; align-items: center; gap: 18px (14px mobile); padding: 6px 16px; border-radius: 999px; background: var(--palette-b10) (#F8F8F8); box-shadow: none;` *(Note: non-`.filled` variant uses `background: #FFF; box-shadow: 0 0 0 1px rgba(0,0,0,0.06)`).*
  - **Word Buttons (`.word`):** `min-width: 44px; height: 41px; padding: 10px 2px; font-family: "Geist Variable"; font-size: 16px; font-weight: 400; color: #000000; opacity: 0.4 (inactive) → 1.0 (hover or aria-pressed="true"); transition: opacity 100ms ease-out`.
  - **Procedural 7×7 Pixel-Sky Split-Quarter Tile (`button.tile`):**
    - Generates a `168×168px` (`7 × 24`) offscreen 2D canvas painted with seed `12` on a `7×7` pixel grid (`Fe()` calling `Me(ctx, Se(7, 12), 7, Ee(...))`) using `--sky-deep`, `--sky-mid`, `--sky-pale` (automatically inheriting the visitor's `data-ink` color!).
    - **Dimensions & Press Physics:** `width: 42px; height: 42px; image-rendering: pixelated; transition: transform 100ms ease-out;` → `:hover { transform: scale(1.04) }`, `:active { transform: scale(0.94) }`.
    - **Whole-to-Bento-Grid Split Physics:**
      - Four `.quarter` spans (`21×21px` each: `.q0` top-left, `.q1` top-right with `img { left: -100% }`, `.q2` bottom-left with `img { top: -100% }`, `.q3` bottom-right with `img { left: -100%; top: -100% }`) sit behind `.whole`.
      - **`Mix` → `Sort` (`[data-mode="grid"]`):** `.whole` fades to `opacity: 0` in **`60ms ease-out`**, and all 4 `.quarter` quadrants spring-shrink to **`transform: scale(0.8)`** (`16.8×16.8px` each, opening crisp `#F8F8F8` gutters between the 4 pixel-sky squares!) over **`320ms cubic-bezier(0.34, 1.36, 0.64, 1)`** (`36%` overshoot spring!).
      - **`Sort` → `Mix` (`[data-mode="cloud"]`):** The 4 quadrants spring back to `scale(1)` over `320ms cubic-bezier(0.34, 1.36, 0.64, 1)`, and `.whole` crossfades back to `opacity: 1` (`80ms ease-out` after a `220ms` delay) to seal any sub-pixel seam!

---

### Component 08 — 17-Keyframe Analytic `clip-path` + `scale` FLIP Lightbox Modal (`ye` / `div.e9rgf4e0`)
- **Purpose:** Expands any clicked `/play` tile from its exact `320×320` cropped square position on the wall into a centered, native-aspect-ratio high-res image or looping video player, and reverses cleanly back into the wall on close.
- **Target Aspect-Ratio Framing Math (`Oe(aspect, room)`):**
  - Top clearance: `144px` desktop (`128px` `<=810px`), bottom caption clearance: `64px` (`56px` mobile), padding: `32px` (`16px` mobile), max width: `min(room.width - 176, 1040, (room.height - 240) * aspect)`.
  - Examples at `1440×900`: Portrait `0.75` photo → **`495px × 660px`** at `(left: 472.5px, top: 144px)`; `1.08` canvas animation → **`712.8px × 660px`**; `1.78` 16:9 video → **`1040px × 584.3px`**.
- **17-Keyframe Distortion-Free FLIP Trajectory (`ee(tile, pic, target)`):**
  - Samples `17` keyframes (`M = 0..16`, `A = M / 16`) interpolating scale `R` from `max(pic.w, pic.h) / min(target.w, target.h)` to `1.0`, translation `(D, j)` from the tile's parallax-shifted image center to `(target.left, target.top)`, and inverse-scaled `clipPath`:
    `inset(${T / R}px ${G}px ${J}px ${_ / R}px round ${28 / R}px)`
  - **Open Timing:** `.media` animates over **`520ms cubic-bezier(0.23, 1, 0.32, 1)`**; `.backdrop` (`background: var(--palette-b0) #FFFFFF`) fades `0 → 1` over **`364ms ease-out`** (`520 * 0.7`).
  - **Close & Mid-Flight Interrupt Physics:** Clicking `.backdrop`, clicking `.close`, or pressing `Escape` reverses the 17 keyframes over **`340ms cubic-bezier(0.23, 1, 0.32, 1)`**. If closed *while still opening*, it calls `grow.updatePlaybackRate(520 / 340); grow.reverse(); fade.reverse()` for zero-jump mid-air reversal, then synchronously restores focus to the originating `button.piece`!
- **Exact Sub-Element Computed Styles (`[data-landed]`):**
  - `.media`: `clip-path: inset(0px round 28px); background: #F8F8F8`.
  - `.media::after`: `border-radius: 28px; box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ink) 8%, transparent) (rgba(0,0,0,0.08)); opacity: 0 → 1 (200ms ease-out on [data-landed])`.
  - **3-Stage Media Upgrade:** Immediate cached wall thumbnail `<img>` → `.full` high-res poster (`opacity: 0 → 1`, `300ms ease-out` on `[data-loaded]`) → `<video autoplay loop muted playsinline>` (`ue`) mounted once `[data-landed]` fires so video decoding never drops a frame during the 520ms FLIP zoom!
  - `.words` (`top: target.top + target.height + 16px`): slides up from `opacity: 0; translateY(8px)` → `opacity: 1; transform: none` over `300ms cubic-bezier(0.23, 1, 0.32, 1)` (`80ms` on close).
  - `.words h2`: `Geist Variable`, `20px` (`18px` mobile), `font-weight: 600`, `line-height: 1.2` (`24px`), `letter-spacing: -0.2px`, `color: #000000`, `text-wrap: balance`.
  - `button.close`: `position: absolute; top: calc(24px + 48px + 12px) (84px desktop); right: calc(88px + 12px) (100px → x: 1292px); width: 48px; height: 48px; border-radius: 999px; background: #F8F8F8; color: #000000` housing `20×20` `Close` SVG (`:hover > svg { transform: scale(1.1) }`, `:active > svg { transform: scale(0.9) }`, `100ms ease-out`).

---

### Component 09 — Floating Split Top Navigation Chrome (`SiteNav` / `ernrtxc0` + `eahqtqc0`)
Mounted directly on `/play` with `current="Play"` (`header.mark-only.round.split.live.placed.swap-arrow`):
- **Header Frame:** `position: fixed; inset: 0 0 auto; z-index: 100; height: 84px; padding: 24px 88px 0 (20px 68px tablet, 12px 20px mobile); display: flex; align-items: center; justify-content: space-between; font-size: 16px; line-height: 20px`. Auto-hides with `opacity: 0; filter: blur(6px); transform: translateY(-12px)` (`150ms ease-out`) when `.away` is active.
- **9a. Left Navigation Pill (`.left .pill`):**
  - `height: 48px; width: 364.3px (desktop); padding: 0 28px 0 18px; border-radius: 9999px; background: #F8F8F8; display: flex; align-items: center`.
  - **Articulated 5-Part Cheval Horse Rig (`a.home > svg.e115rfsu0`):** `26.19px × 22px` (`viewBox="0 0 25 21"`). Uses `<mask id="horse-*-body">` + 4 `<clipPath>` regions and 2 joint `<circle>` pivots (`cx="4.6" cy="14.6" r="1.6"` shoulder, `cx="3.24" cy="17.51" r="1.78"` fetlock) to animate 4 independent body segments over `--horse: 1500ms` when `.play` triggers:
    - `.head` (`origin: 7.2px 6px`): `0° → -1° → 4° → 3.5° → 0° → -0.8° → 0°`
    - `.leg` (`origin: 4.6px 14.6px`): `0° → -4° → +64° → +60° → -3° → 0°`
    - `.hoof` (`origin: 3.24px 17.51px`): `0° → -88° → -84° → 0°`
    - `.curl` tail (`origin: 19.84px 11.85px`): `0° → -20° → +7° → -3° → +1° → 0°`
  - **Route Links (`nav.links`, `margin-left: 51px`, `gap: 25px`):** `Work`, `About`, `Writing`, `Play`. Inactive links render in `--palette-b60` (`#646464`), transitioning in `100ms ease-out` to `--ink` (`#000000`) on `:hover` or `[aria-current="page"]` (`Play`).
- **9b & 9c. Mobile/Compact 2-Dot Toggle (`button.toggle`) & Expandable Pixel-Sky Drawer (`#site-menu.panel`):**
  - Visible at `@container frame (max-width: 809.98px)`. Left pill becomes `102.2px × 48px` (`padding: 0 4px 0 18px`), housing the Cheval Horse + `button.toggle` (`36px × 40px`, asymmetric concentric radius `border-radius: 8px 20px 20px 8px` fitting snugly inside the right end of the `24px`-radius pill, with two `3×3px` `rx="1"` vertical dots!).
  - Toggling sets `header.open` and `.scrim.open` (`background: #000; opacity: 0.18`, `500ms`) and unrolls `#site-menu.panel` (`position: absolute; top: calc(100% + 8px); left: 20px; right: 20px; padding: 14px; border-radius: 16px; background: #F8F8F8`) from `opacity: 0; scale(0.98); clip-path: inset(0 0 100% round 16px)` to `inset(0 round 16px)` over **`500ms cubic-bezier(0.2, 0.715, 0.205, 0.99)`** (`260ms` close).
  - **4 Route Rows (`ul.rows`):** Each row (`height: 76px`, `gap: 15px`) renders a **`64×64px` (`border-radius: 22%` Apple-style squircle) live `<canvas>` pixel-art icon** drawn in 5-tone pixel sky (browser card for `Work`, cloud silhouette for `About`, text lines for `Writing`, play triangle `▶` for `Play`), `16px / 400` title, hover-revealed `13px` muted subtitle note, and staggered `1px` `rgba(0,0,0,0.15)` `<hr>` dividers that wipe `scaleX(0 → 1)` from left (`1000ms` duration, `200ms + i * 100ms` delay).
  - **5 Tactile Social Pills (`ul.socials > .site-footer-pill`):** `LinkedIn`, `X`, `GitHub`, `Instagram`, `Email` — `height: 32px; padding: 0 12px; gap: 8px; border-radius: 10px; background: #E4E4E4 (hover #CACACA); font-size: 14px; font-weight: 500; color: #000` with `16×16px` `#646464` SVG marks and `:active { transform: scale(0.97) }`.
- **9d. Right Split CTA & 45° Arrow-Swap Relay (`a.right.cta`):**
  - Container: `padding: 0 12px 0 22px; height: 60px; display: inline-flex; align-items: center; gap: 8px`.
  - **Text Pill (`.cta-pill:not(.round)`):** `"Book a call"` — `height: 48px; width: 130.8px; padding: 0 24px (0 18px mobile); border-radius: 9999px; background: #000000; color: #FFFFFF; font-size: 16px; font-weight: 500`.
  - **Round Arrow Pill (`.cta-pill.round`):** `width: 48px; height: 48px; border-radius: 9999px; background: #000000; color: #FFFFFF`.
  - **Dual-SVG Diagonal Relay (`.arrow-swap`):** Houses two `20×20px` right-arrow SVGs rotated `-45deg` (`↗`). Hovering `a.cta` animates CSS custom property `--arrow-active: 0 → 1` over **`600ms cubic-bezier(0.77, 0, 0.175, 1)`**: `.arrow` launches out to `translate(150%, -150%)` while `.arrow.trail` flies in from `translate(-150%, 150%)` to `(0, 0)`, accompanied by subtle `scale(1.015)` pill expansion (`scale(0.97)` on press, `--palette-blue` background on `:focus-visible`).

---

### Component 10 — `22px`-Pixel-Grid-Snapped Awwwards SOTD Ribbon (`a.erblife0`)
- **Purpose:** Links to Andreas's Awwwards Site of the Day feature without ever misaligning against the site's `22px` pixel-art grid.
- **Exact Computed CSS (`1440×900`):**
  - `--cell: 22px; --cols: 2; --rows: 8; --mark: 53px;`
  - `position: fixed; z-index: 98; right: 0; top: round(down, 50% - 88px, 22px) (352px); left: round(down, 100% - 44px, 22px) (1386px); width: 54px; height: 176px; display: grid; place-items: center; background: #FFFFFF; color: #000000;` (hidden `<=809.98px`; slides offscreen `translate: 100% 0` when `.held`).

---

### Component 11 — Global Visitor Pass Cube Dock & Perforated Ticket Customizer (`StudioCubePass` + `PassOverlay`)
- **Mount Condition on `/play`:** Mounted by the root `rm` router shell (`site.js` L18038) across all routes — including `/play` — once a returning visitor reaches visit #3 (`pass:visits.count >= 3`) or has a printed pass (`pass:pass.printed === true`).
- **Floating Bottom-Right Cube Dock (`span.e17puj600 > button.dock`):**
  - `position: fixed; z-index: 100; right: calc(var(--page-gutter) + 12px) (100px → x: 1292px); bottom: 24px (20px tablet, 12px + safe-area mobile); width: 48px; height: 48px; border-radius: 999px; background: #F8F8F8;`
  - **Shadow Stack:** `0 0 0 0.5px rgba(0, 0, 0, 0.10), 0 12px 32px -8px rgba(0, 0, 0, 0.18)`.
  - **Inner 5×5 Pixel-Sky Cube (`.cube`):** `20×20px` pixelated `<canvas>` rendering the visitor's personal 5×5 sky + `.slot` (`height: 4px; background: var(--pass-deep)` horizontal ticket-slot bar that scales `scaleX(0 → 1)` in `100ms` on hover!) + left-floating `#000000` tooltip `"Your visitor pass"` (`13px / 500`, `10px` radius, `400ms` hover delay).
- **Perforated Ticket & Customizer Dialog (`div.ehnts720`):** Clicking the dock triggers a macOS Genie-effect expansion into the `360×584px` radial-mask-perforated ticket + `344px` customizer card (`box-shadow: 0 0 0 0.5px rgba(0,0,0,0.12), 0 12px 32px -8px rgba(0,0,0,0.18)`), where changing the 5 `Ink` swatches (`blue | orange | pink | green | purple`) immediately repaints `/play`'s Layout Switcher pixel-sky tile!

---

## 3. Complete Inventory of All 114 Active Pieces on `https://andreas.vision/play`

Every single active piece rendered in `Play v17` (`_e` after filtering `149` registry items through `Ne` and `De`), ordered by their exact `0..113` toroidal sequence index:

### 3.1 `Animations` (`23` pieces)
`#1` **Loading** (`loading-grid`, Canvas, `1.08`) · `#5` **(e)motion is everything** (`emotion`, Type in motion, `1.27`) · `#9` **A ceramic collection** (`ceramics`, 3D, `1.64`) · `#13` **Flowers, for you** (`flowers`, 3D, `1.64`) · `#17` **Logo animation** (`curious-logo`, Brand, `1.67`) · `#21` **Bauhaus lamp** (`bauhaus-lamp`, 3D, `1.59`) · `#25` **Meow meow** (`meow`, ASCII, `1.75`) · `#29` **Cubetastic** (`cubetastic`, 3D, `1.68`) · `#33` **Signal to noise** (`signal-to-noise`, Canvas, `1.68`) · `#37` **What does it mean to be a designer?** (`designer`, Hatching, `1.66`) · `#41` **A LEGO builder, after @Designownow_** (`lego-builder`, 3D, `1.68`) · `#45` **Preorder yours today** (`preorder`, 3D, `1.68`) · `#49` **Celebrating new models from OpenAI** (`openai-models`, Shader, `1.68`) · `#53` **Happy 4th of July** (`july-4`, Motion, `1.68`) · `#57` **The new paradigm** (`new-paradigm`, Motion, `1.68`) · `#61` **A voxel clock in heerich.js** (`voxel-clock`, 3D, `1.68`) · `#65` **The Frontier** (`frontier`, Motion, `1.68`) · `#68` **Playing with Anthropic's new animation** (`anthropic-anim`, Motion, `1.68`) · `#80` **Prompt me harder** (`prompt-harder`, Type in motion, `1.68`) · `#83` **Fluid type** (`fluid-type`, Type in motion, `1.68`) · `#87` **After the toilet paper at my co-working space** (`toilet-paper`, 3D, `1.68`) · `#90` **Composer 2.5** (`composer-25`, Shader, `1.68`) · `#92` **What did I type?** (`what-did-i-type`, Type in motion, `1.68`) · *(Note: `#94` **Obsessed, thanks to @kelly_thepotato** [Pixel] & `#65/#68` share the 23-piece `animation` lane).*

### 3.2 `Interface` (`30` pieces)
`#2` **What's your dog like?** (`dog-quiz`, `1.58`) · `#10` **Details always matter** (`price-range`, `1.69`) · `#14` **If it ain't smooth, it ain't right** (`form-follows-function`, `1.92`) · `#18` **A Monday cook day with @davidpukhaa** (`cook-day`, `1.71`) · `#22` **Cards for a dog walking client** (`dog-cards`) · `#26` **Details matter** (`details-matter`) · `#30` **I miss old macOS** (`old-macos`, `1.75`) · `#34` **A hero section exploration** (`hero-exploration`) · `#38` **A smart home light** (`smart-light`, `1.68`) · `#42` **Cards from a client project** (`client-cards`) · `#46` **A graph for org-wide access** (`graph-ui`, `1.53`) · `#50` **A fluid CD player** (`fluid-cd`) · `#54` **If Jean Jullien was a website** (`jean-jullien`) · `#58` **The first tool I shipped** (`first-tool`) · `#62` **@samgrosss's page, animated** (`samgross`) · `#81` **What if every PR was an elevator stop?** (`pr-elevator`) · `#84` **A web exploration for a client** (`web-exploration`) · `#86` **Flowr** (`flowr`) · `#88` **A reveal page** (`reveal-page`) · `#91` **A funky carousel** (`funky-carousel`) · `#95` **Quadmark, a Framer component** (`quadmark`) · `#97` **A community page for Mobbin** (`mobbin-community`) · `#99` **A radial menu** (`radial-menu`) · `#101` **Idea Forest, a forest for your ideas** (`idea-forest`) · `#103` **What if Cursor had traffic lights?** (`cursor-traffic-lights`) · `#105` **Not every website has to be animation heavy** (`calm-website`) · `#107` **Waveform UI** (`waveform-ui`) · `#109` **npm i vibes** (`npm-i-vibes`) · `#111` **Cursor's JSON menu, for real** (`cursor-json-menu`) · `#113` **A CD player for Spotify songs** (`spotify-cd-player`).

### 3.3 `Branding` (`18` pieces)
`#3` **Mosaic brand** (`mosaic-brand`, `1.35`) · `#6` **Cooking for Grok Bot Amsterdam** · `#15` **AI infra that disappears into speed** · `#19` **A Grok Bot meetup poster** · `#23` **Neos brand characters** · `#27` **A sleek identity for Neos** · `#31` **A logo for a client** · `#35` **Illustrations for a client** · `#39` **Brand guidelines for a finance AI** · `#43` **A rejected concept for a client** · `#47` **Logomark explorations for a client** · `#51` **404, dog not found** · `#55` **Frost Flower, an AI brand** · `#59` **HueKit** · `#63` **Visuals for a Mobbin night** · `#66` **NYC Pooch** · `#69` **An unused brand for a client** · `#72` **Nougat, a creative community** / **You are invited** / **A Tunisian food pop-up**.

### 3.4 `Photos` (`36` pieces)
Curated `0.75` and `1.33` photography series from Seoul, Berlin, Amsterdam, The Hague, and San Francisco:
- **Korea & Seoul Series:** `A hike in Korea` (`×4`: `#0, #4, #7, #11`), `Korean cafes` (`×4`), `Typefaces of Seoul`, `Grok Bot Meetup Seoul`
- **Europe & Design Community Series:** `Hatch Conference with Mobbin` (`#79, #82, #85`), `I'm 24` (`#89`)
- **San Francisco Lock-In Series:** `San Francisco, day eight` (`#93`), `San Francisco, day seven` (`#96`), `San Francisco, day two` (`#98, #100`), `San Francisco, day one` (`#102, #104`), `The SF lock-in begins` (`#106, #108`), `Coffee in SF` (`#110`), `Modern art` (`#112`).

### 3.5 `Thank you` (`7` pieces)
Milestone celebration pieces (`category: "thanks"`): `#8` **Thanks for 1,400** and milestone follower/community thank-you animations & cards (`Thanks for 1,200`, `Thanks for 1,000`, `Thanks for 900`, `Thanks for 800`, `Thanks for 700`, `Thanks for 600`).

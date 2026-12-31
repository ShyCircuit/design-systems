# Better-Vault Product App, Studio Tools & System Forensics (`v0.15.0`)

**Companion Document to:** `FORENSIC_ANALYSIS.md` (Marketing Site, Landing Bento & Docs Chrome)  
**Production Target:** `https://www.better-vault.dev/` (`/docs/**`, `/privacy`, `/terms`, `/notebooklm-alternative`, `/local-notebooklm`)  
**Open-Source Ground Truth:** `https://github.com/better-vault/better-vault` (`v0.15.0` App Router + Desktop Electron/SQLite + Browser IndexedDB/Dexie)  
**Extracted Token Schema:** `tokens/studio-app-extracted-tokens.json`  
**Retina `@2x` Reference Archive:** `inspiration/15-*.png` through `inspiration/28-*.png` (preserving `01`–`14`)

---

## Executive Architecture Verdict: How the Product App Differs from the Marketing Shell

While `better-vault.dev`'s marketing landing page pairs an editorial `#FFFFFF` / `#17115C` (`--on-pad`) light canvas with a storybook pixel-art hero sky, the **actual Better-Vault product application** is engineered around an extraordinarily disciplined, dual-theme **Panel UI** system (`src/components/panelui/*` built atop `@base-ui/react`, Tailwind CSS v4 `@theme inline`, and `@hugeicons/core-free-icons` at `1.75px–2px` stroke width):

1. **Finder-Inspired Frame-and-Panel Depth (`--frame` vs `--panel`):** Instead of harsh 1px full-height sidebar dividers, the app root sits on `bg-frame` (`#F6F6F6` Light / `#0A0A0A` Dark). The `VaultSidebar` floats borderlessly directly on `--frame`, while the active workspace sits inside `.page-panel` (`bg-panel` `#FFFFFF` Light / `#111111` Dark, framed by `1px solid var(--panel-line)` `#EDEDED` / `#1A1A1A` and `16px` `md:rounded-2xl` outer corners with `8px` top/right/bottom margin).
2. **Zero-Hex Semantic Discipline + Deliberate Storybook Grounds:** Every app control uses semantic OKLCH variables (`--background`, `--card`, `--muted`, `--info`, `--chart-1..5`) so Dark Mode, Light Mode, and all 8 `html[data-accent]` presets restyle the entire app automatically—**except** for playful learning & narrative stages (**Onboarding**, **Quiz**, **Flashcards**, **Audio Overview**, **Subscription Header**, and **Calendar EmptyWeek**), which intentionally lock `.theme-light` pastel grounds (`--pad: #E3E0FF`, `--sky: #CFEBFF`, `--peach: #FFE1D6`, `--on-pad: #17115C`) or pixel-night (`--night: #0E0A47`) across both themes.
3. **14 Registered Studio Tools (Not Just 12):** Inspection of `src/studio/tools.ts` and `src/studio/client.ts` reveals **14 first-party Studio tools**—11 AI/grounded generators (`audio-overview`, `report`, `flashcards`, `quiz`, `mind-map`, `data-table`, `compare`, `anatomy`, `slide-deck`, `infographic`, `artifact`), 2 instant local visual workspaces (`whiteboard`, `canvas`), and 1 scoped Obsidian-compatible `notes` launcher—plus extensible `studio-tool` user plugins running inside an opaque-origin `sandbox="allow-scripts"` iframe (`/plugin-host.html`).

---

## Section A — 5-Scene Pixel Onboarding Flow ("One Night in Five Pixel Scenes")

**Source Files:** `src/components/onboarding/{onboarding,name-step,model-step,source-step,ready-step}.tsx`, `src/components/pixel/use-pixel-wipe.ts`, `src/styles/globals.css`

When a vault opens for the first time, `<Onboarding />` mounts a full-viewport theatrical modal (`fixed inset-0 z-40 overflow-hidden bg-night text-white`, `#0E0A47`) that progresses from dusk to dawn across five `12:7` pixel-art backdrops (`width: max(100vw, 171.43dvh); container-type: inline-size`):

| Step | ID | Animated Backdrop | Reduced-Motion Fallback | Interactive UI Overlay |
| :--- | :--- | :--- | :--- | :--- |
| **1** | `welcome` | `/art/scenes/evening.webp` | `/art/scenes/evening-still.webp` | Bottom-left display title + bottom-right `Get started` CTA |
| **2** | `name` | `/art/scenes/door.webp` | `/art/scenes/door-still.webp` | Live editable wooden door lintel sign (`.onboarding-sign`) + clickable avatar portrait frame (`.onboarding-frame`) |
| **3** | `model` | `/art/scenes/lights.webp` | `/art/scenes/lights-still.webp` | 3-column radiogroup (`Better Vault AI`, `Your own key`, `Local model`) flipping active card into `.theme-light` |
| **4** | `source` | `/art/scenes/library.webp` | `/art/scenes/library-still.webp` | Centered `--night` dropzone framed by 4 pulsing `#34D6FF` pixel L-brackets + 1-click starter source pill |
| **5** | `ready` | `/art/scenes/dawn.webp` | `/art/scenes/dawn-still.webp` | Right-docked `.onboarding-window.theme-light` previewing the user's first cited answer & passage card |

### Crispness & Micro-Craft Mechanics in Onboarding
* **Cell-by-Cell Canvas Pixel Wipe (`usePixelWipe`):** Scene transitions never cross-fade with blurry opacity. Instead, an overlay `<canvas class="[image-rendering:pixelated] text-night">` divides the viewport into a **`40 × 25` pixel grid** and runs a `1150ms` wipe where each cell's delay is distance-weighted from `(0.9 × cols, 0.88 × rows)`—radiating organically out of the bottom-right `Next` button, swapping the WebP scene at the midpoint while covered in `#0E0A47`, then uncovering the next scene cell by cell.
* **Container-Query Wooden Door Sign (`NameStep.Sign`):** Positioned in scene coordinates (`top: 52.9%; left: 36%; width: 28%; height: 10.6%`), the `<input>` uses `font: 400 5.4cqw / 1 var(--font-pixel)` (`Pixelify Sans`), `color: var(--sign-ink)` (`#4A2F06`), placeholder `color-mix(in srgb, #4A2F06 45%, transparent)`, and `caret-color: var(--bird)` (`#2B3CFF`). Below left, `.onboarding-frame` (`top: 69.7%; left: 29.4%; width: 6.7%; height: 11.4%`) lets the user upload a custom avatar right inside the pixel doorframe.
* **Three-Light Model Cards (`ModelStep`):** Rendered in `max-w-[78rem] lg:grid-cols-3 gap-4`. Unselected cards sit recessed in the night (`rounded-[1.625rem] bg-night/80 text-white ring-2 ring-night-line/35 ring-inset`, `#7C8CFF` at 35%). Clicking a card flips it to **`theme-light bg-card text-on-pad`** (`#FFFFFF` ground, `#17115C` ink) and reveals inline controls:
  1. *Better Vault AI:* Google OAuth / Email sign-in + `Pro / Max` checkout pills.
  2. *Your own key:* Auto-detecting `providerOfKey()` password field (recognizes `sk-ant-`, `sk-`, `AIza`, `gsk_`, `xai-`, `sk-or-`, etc. on paste).
  3. *Local model:* `connectLocal()` button probing `Ollama` (`127.0.0.1:11434`) and `LM Studio` (`127.0.0.1:1234`) in browser/desktop.
* **Stepped Pixel Corner Brackets (`SourceStep`):** `.onboarding-drop` (`width: min(34.75rem, 86%); background: var(--night)`) places four `26×26px` `6px`-thick `#34D6FF` (`--bird-cyan`) corner L-brackets animated with `onboarding-corner 2.4s steps(4) infinite` (pulsing outward to `scale(1.5)` in quantized 4-step pixel frames).
* **Progress Pips & Dawn Window (`ReadyStep`):** `.onboarding-foot` pairs `14×14px` (`size-3.5`) square pixel progress pips (`bg-lamp` `#FFC23D` for current/completed steps vs `bg-night-line/45` upcoming) with a `64px`-tall (`h-16`) `rounded-[1.25rem]` white CTA (`focus-visible` `0 0 0 4px #34D6FF`). On `ready`, `.onboarding-window` docks flush right (`left: 46%; top: 11%; bottom: 15%; border-radius: 2rem 0 0 2rem`).

---

## Section B — Vault Home & Frosted-Glass Folder Physics

**Source Files:** `src/components/home/{notebook-home,vault-sidebar,vault-tiles}.tsx`, `src/lib/notebooks/colors.ts`, `src/styles/tokens.css`  
**Reference Captures:** `15-vault-home-frosted-folders-dark.png`, `16-vault-home-frosted-folders-light.png`

### 1. App Chrome (`VaultSidebar` + `.page-panel`)
* **`VaultSidebar` (`vault-sidebar.tsx`):** `w-64` (`256px`) expanded, collapsing via top-right panel toggle into a `w-15` (`60px`–`80px`) macOS-style icon rail with tooltips. Top row houses wordmark + fold button, followed by a `⌘K` `Search` trigger (`rounded-lg bg-foreground/[0.045]`).
  * **Library Section (7 core views):** `Recent`, `All notebooks`, `Notes`, `Skills`, `Calendar`, `Bots`, `Automations` (`h-8.5` = `34px`, `rounded-lg` = `10px`; active item uses high-contrast `aria-[current=page]:bg-foreground text-background`). Pinned quick-access items appear directly below with lightning/pin icons.
  * **Vaults Section:** Multi-vault switcher (`My vault`, `Work`, `+ New vault`), expanding active vault's pinned notebooks at `ps-9.25`, anchored at bottom by the user's `Avatar` + `Settings` (`Saved on this device` subtitle).
* **Main `.page-panel`:** Top header features browser-like `<` `>` history navigation circles, editable Vault/Folder title (`My vault`), view/sort controls (Grid vs List, New Folder icon, `...` menu), and a primary `+ New notebook` pill button (`N` shortcut; `I` imports files). Bottom `h-11` breadcrumb path bar doubles as a drag-and-drop move target for moving items up a parent folder.

### 2. "Pick Up Where You Left Off" Miniature Row
* `3-column` responsive grid (`grid-cols-1 sm:grid-cols-3 gap-3`) of `rounded-[1.375rem]` (`22px`) `bg-card ring-1 ring-border` cards. Each card renders a live `<WorkPreview />` miniature (`aspect-[16/9]` rounded inner stage previewing the actual isometric Anatomy cube, last Chat turn, or mini Note graph) above title + `{Kind}, {relativeTime}` metadata.

### 3. Frosted-Glass Folder Geometry & OKLCH Physics (`vault-tiles.tsx`)
The signature folder tiles (`grid-cols-[repeat(auto-fill,minmax(11rem,1fr))] gap-x-4 gap-y-3`) combine three physical layers inside `.vault-frame` (`aspect-[4/3]`, `border-radius: 11% / 14.7%`, `bg-(--vault-back)`, `ring-1 ring-foreground/8`, `box-shadow: 0 10px 30px -12px oklch(0 0 0 / 0.55)`):

1. **Backplate (`--vault-back`):** `oklch(0.145 0 0 / 0.10)` in Light Mode, `oklch(1 0 0 / 0.06)` in Dark Mode.
2. **1 to 3 Tilted Paper Sheets (`.vault-sheet`):** White paper cards (`--vault-sheet: oklch(1 0 0)` Light with `1px` `oklch(0 0 0 / 0.14)` hairline edge so white sheets stay crisp against `#FFFFFF`; `oklch(0.97 0 0)` Dark with `0` edge) with `border-radius: 9% / 12%` and subtle ruled ink lines (`--vault-sheet-ink`). For 3+ sources, sheets sit at:
   * Sheet 1: `left: 8%; width: 48%; top: 11%; --turn: -2.5deg; --delay: 0ms`
   * Sheet 2: `left: 27%; width: 48%; top: 9%; --turn: 1deg; --delay: 45ms`
   * Sheet 3: `left: 45%; width: 47%; top: 12%; --turn: 2.5deg; --delay: 90ms`
   * **Spring Hover Fan:** On `.vault-tile:hover`, every sheet springs upward (`translateY(-7%) rotate(calc(var(--turn) * 1.4))`) using `transition: transform 420ms cubic-bezier(0.34, 1.56, 0.64, 1) var(--delay)`.
3. **20-Point Clipped Frosted Pocket (`top: 16%`):**
   * **Exact Tabbed Polygon:** `clip-path: polygon(0% 100%, 0% 15%, 0.4% 8%, 1.8% 3%, 4% 0.6%, 6.5% 0%, 31% 0%, 34.5% 1.2%, 37.5% 5.5%, 41% 14.5%, 43.8% 20.5%, 47% 23.2%, 50.5% 24%, 93.5% 24%, 96% 24.7%, 98.2% 27%, 99.6% 31.5%, 100% 38%, 100% 100%)`—carving smooth S-curve tab shoulders without needing an SVG `<clipPath>`.
   * **Backdrop Glass & Tint Formula:** `backdrop-filter: blur(9px) saturate(1.5)` plus a top specular sheen (`bg-linear-to-b from-white/18 via-white/4 to-transparent`). Tinted notebooks mix one of 6 semantic palette tokens (`--chart-2` blue, `--chart-3` green, `--chart-4` amber, `--chart-5` violet, `--destructive` red, `--chart-1` ink) inside:
     ```css
     background: radial-gradient(
       125% 110% at 15% 5%,
       color-mix(in oklch, <tint> var(--vault-glass), oklch(0.95 0 0) 10%) 0%,
       color-mix(in oklch, <tint> var(--vault-glass-deep), oklch(0.16 0 0) 12%) 100%
     );
     ```
     Light Mode mixes less pigment (`--vault-glass: 62%; --vault-glass-deep: 78%`) than Dark Mode (`74% / 84%`) so folders read as airy translucent glass on white rather than opaque plastic.
   * **Format Badges:** Bottom-left displays up to 3 bare brand/format marks (`/formats/{pdf,microsoft-word,microsoft-excel,microsoft-powerpoint,markdown,html5,youtube,json}.svg` or Hugeicons fallback); bottom-right shows a `text-white/55` notebook glyph. Loose files (`FileArt`) render a centered `58% × 105%` dog-eared paper sheet (`polygon(0 0, 78% 0, 100% 17%, 100% 100%, 0 100%)`).

---

## Section C — Notebook Workspace, Sources Ingestion & Cited Chat

**Source Files:** `src/components/workspace/top-bar.tsx`, `src/components/sources/{source-row,add-source-dialog}.tsx`, `src/components/chat/{prompt-bar,composer-model-picker,citation,card-art}.tsx`, `src/components/panelui/{prompt,model-picker,usage}.tsx`  
**Reference Captures:** `17-sources-tab-and-formats.png`, `18-chat-prompt-model-picker-and-usage.png`

### 1. 3-Zone Workspace `TopBar` (`data-window-bar`)
* **Left Zone:** Panel `ButtonGroup` (`outline`, `sm`) grouping `Settings` (gear) + `+ Create` (opens Studio Sheet), followed on the Chat tab by a standalone `History` pill (chat thread switcher).
* **Center Zone:** `NotebookMenu` (`max-w-[24rem]` dropdown with colored notebook icon, inline rename, pin, color picker, and delete).
* **Right Zone:** Panel `Tabs.List` switching `Chat`, `Sources` (with `<Tabs.Badge>` live active-source count, e.g., `3`), and `Studio`.

### 2. Sources Tab & 17-Format Ingestion (`sources/*`)
* **17 Native Formats:** `text`, `markdown`, `pdf`, `web`, `youtube`, `csv`, `tsv`, `json`, `xml`, `yaml`, `html`, `code`, `log`, `docx`, `xlsx`, `pptx`, `epub` (parsed locally via `pdfjs-dist`, `mammoth`, `xlsx`, `@mozilla/readability`, and YouTube transcript extraction).
* **Source List & Toolbar:** Search bar + `Select all` toggle + `+ Add sources` primary CTA. Each `SourceRow` (`rounded-2xl px-3 py-2.5 hover:bg-muted`) contains a selection `Checkbox` (scoping what Chat and Studio read!), a `36×36px` (`size-9 rounded-xl bg-muted`) format badge, title + `{Format} · {wordCount} words` subtitle, and action menu (inspect extracted passages, rename, delete).
* **`AddSourceDialog` (`size="lg"`):** 4-way Panel `Segmented` control:
  1. **`File`:** Dashed `rounded-3xl border-2 border-dashed` dropzone that warms to `border-info bg-info/5` (`#2B7FFF`) on dragover, accompanied by `NibEmpty pose="read"`.
  2. **`Cloud`:** Appears dynamically when Google Drive, OneDrive, S3, or R2 is connected in Settings → Storage.
  3. **`URL`:** Auto-recognizes YouTube links (`extractYouTubeId`) and morphs an inline `YoutubeIcon` + `YouTube` pill addon inside the input.
  4. **`Pasted text`:** Title + raw text/Markdown textarea.

### 3. Cited Chat, Leaning Sheet Cards, `ModelPicker` & Context `Usage` Ring
* **Bidirectional Inline `<Citation />` (`citation.tsx`):** Superscript-aligned monospace badge (`-top-[0.45em] inline-flex h-[1.35em] min-w-[1.35em] rounded-[0.4em] bg-muted px-[0.35em] font-mono text-[0.68em] font-semibold tabular-nums text-muted-foreground`). Hovering the chip—**or hovering its matching source card in the `References` shelf (`useLitSource`)**—lights both up in `bg-info text-info-foreground` (`#2B7FFF`) and opens a `w-72 rounded-2xl` `HoverCard` quoting the exact grounded passage.
* **Borderless Leaning-Sheet Chat Cards (`card-art.tsx`):** Reference drawers, generated Studio output cards, and tool-call cards share `cardSurface = "rounded-[1.125rem] bg-foreground/7 hover:bg-foreground/11"` (zero border!). On the left sits a miniature `aspect-[5/6] w-11 -rotate-5` `.vault-sheet` (`MarkedLines` with one line highlighted in `24% --info`) that straightens to `-translate-y-1.25 -rotate-2` on hover, and animates line-writing (`card-line 1.6s ease-in-out infinite`) while `data-state="doing"`.
* **Floating Panel `Prompt` Composer (`prompt-bar.tsx`):** Centered `max-w-3xl` rounded composer stack:
  * **Top Shelf:** `Prompt.Banner` (errors/status) + `SuggestionShelf` (follow-up starter chips).
  * **Input Core:** Auto-growing `Prompt.Textarea` (`Ask about your sources…`).
  * **Bottom Rail:** `+` `Prompt.Menu` (attach files, invoke `/skills` submenu) · `Sources | Web` `Segmented` grounding toggle (when Tavily/Brave/Perplexity/Exa web search is configured or cloud search is enabled) · **`ComposerModelPicker`** (`variant="rail"`):
    * Opens a searchable popover with a vertical provider-filter rail (★ Favorites + active provider icons), `⌥S` favorite star toggle, `⌥1..9` instant model hotkeys, **`ModelPicker.Effort`** (`Default`, `None`, `Minimal`, `Low`, `Medium`, `High`, `XHigh`, `Max` thinking budget), and **`Usage`** (`16×16px` SVG context-window ring: `<70%` `--info` `#2B7FFF`, `70–90%` `--warning` `#FE9A00`, `≥90%` `--destructive` `#FF6467`, expanding a `15rem` `RollingNumber` input/output/reasoning token breakdown!).
  * **Morphing `Prompt.Submit`:** Transitions smoothly between a circular Up-Arrow send button, a spinning-ring Stop button during streaming, and a 5-bar live WebAudio Whisper voice-dictation waveform when empty + mic-enabled.

---

## Section D — Studio Sheet & Exhaustive Teardown of All 14 Studio Tools

**Source Files:** `src/studio/{tools,definitions,client}.ts`, `src/components/studio/{studio-sheet,tool-tile,output-viewer}.tsx`, `src/studio/tools/**`  
**Reference Captures:** `09-docs-dark-studio-grid.png`, `10-docs-light-studio-grid.png`, `19` through `25`

### Studio Launcher Sheet & Shared `OutputViewer` Shell
* **`StudioSheet` (`studio-sheet.tsx`):** Slides over from the left (`w-[min(26rem,calc(100vw-1.5rem))]`) showing a **2-column grid (`grid-cols-2 gap-2`)** of `h-14 rounded-2xl bg-muted/70 px-3.5` `ToolTile` buttons (`hover:bg-muted active:scale-[0.98]`), followed by any installed `studio-tool` user plugins (badged `Plugin` in `bg-chart-5/15 text-chart-5`) and the notebook's generated `OutputList`.
* **Tile Badges:** `isNew` tools display a `rounded-md bg-info/15 px-1.5 py-0.5 text-[0.6875rem] font-medium text-info` `New` pill; tools requiring an unconfigured image key (`infographic`) show a muted `Key01Icon`; clicking the top-right sliders icon opens the tool's Zod-validated options dialog before generating.
* **Cross-Tool `Annotate` & Cloud Export (`output-viewer.tsx`):** Every visual Studio viewer (`mind-map`, `anatomy`, `infographic`) exposes a 1-click **`Annotate`** button that rasterizes the current figure to PNG and opens it directly inside a fresh **`Whiteboard`** output (`origin: { outputId, toolId }`) for hand-drawn markup! `DownloadMenu` exports locally **and** pushes directly to connected Google Drive / OneDrive / S3 / R2 buckets.

### Complete 14-Tool Engineering Matrix

#### 1. `audio-overview` — Dual-Host Cited Podcast Studio (`19-studio-audio-overview-player.png`)
* **Tile:** `AudioWave01Icon` (`text-chart-3` `#10B981` / `#34D399`) · **Layout:** `immersive + bleed + fill + contained` · **Exports:** `.mp3`, `.md`
* **Options:** `length` (`short`, `default`, `long`), custom `focus` prompt, and per-host ElevenLabs voice pickers (`Maya` & `Theo` defaults).
* **DOM & CSS Anatomy (`viewer.tsx`, `hosts.css`):**
  * **Top Split (`lg:grid-cols-[minmax(20rem,3fr)_4fr]`):**
    * **Left Animated Stage:** `rounded-[1.75rem] bg-pad text-on-pad dark:bg-night-edge dark:text-ice` (`#E3E0FF` Light / `#150F66` Dark) depicting Nib perched between two microphone-equipped robot/podcaster hosts (`Host A`: `--host-top: var(--success)`, `--host-shade: var(--chart-3)`; `Host B`: `--host-top: var(--bird)`, `--host-shade: var(--chart-5)`; `--host-tongue: var(--peach)`). A WebAudio `AnalyserNode` computes live RMS energy on `requestAnimationFrame` to drive `--mouth-open` (`0..1` scaleY) and randomized eye-blink timers on whichever host owns the current turn, with live equalizer dot pills (`Maya ·······`, `Theo ·······`) below.
    * **Right Interactive Transcript:** Auto-scrolls the active turn into center view, highlighting it at `text-xl lg:text-2xl font-medium` inside `bg-chart-3/10` (Host A) or `bg-chart-5/10` (Host B) while clickable `[n]` `<Citation />` badges verify every spoken claim.
  * **Bottom Transport Bar:** `OfflineAudioContext` pre-decodes the MP3 buffer into a **120-bar SVG `Soundwave`** whose played bars color-shift from `--chart-3` to `--chart-5` by speaker turn, paired with a `1px` turn-segmentation track, `-15s` / `56px` (`size-14`) circular Play-Pause / `+15s`, `1× → 1.25× → 1.5× → 1.75× → 2×` speed pill, and download trigger.

#### 2. `report` — Long-Form Grounded Document & Reading Rail
* **Tile:** `News01Icon` (`text-chart-2` `#3B82F6` / `#60A5FA`) · **Dialog:** `wide` · **Exports:** `.docx` (RTL-aware Word builder), `.md`
* **Options:** 6 templates (`briefing`, `study-guide`, `blog-post`, `faq`, `timeline`, `custom`) + `length` (`short`, `standard`, `long`) + custom instructions.
* **DOM & CSS Anatomy:** Sticky left `18.75rem` (`300px`) `ReportContents` outline with a `220 WPM` estimated reading-time pill beside a crisp editorial paper card (`rounded-3xl bg-card ring-1 ring-border px-6 py-8 sm:px-14 sm:py-14`). Inside, `.markdown-document` constrains measure to `max-w-[43.75rem]` (`700px`) at `18px / 1.7` body prose, `22.9px` lead paragraph (`first-of-type`), `32px` tight H2s, `border-s-4 border-chart-2/60` pull-quotes, `rounded-3xl` bordered tables, and inline `[n]` citations.

#### 3. `flashcards` — `#CFEBFF` Sky-Ground 3D Flip Deck (`21-studio-flashcards-sky-pad.png`)
* **Tile:** `Cards01Icon` (`text-chart-4` `#F59E0B` / `#FBBF24`) · **Layout:** `ground: "sky"` · **Exports:** `.docx`, `.csv` (Anki two-column import)
* **Options:** `count` (`fewer` ~10, `standard` ~20, `more` ~35) + `difficulty` (`easy`, `medium`, `hard`).
* **DOM & CSS Anatomy:** Forces `.theme-light` across the entire Studio tab (`rounded-3xl bg-sky text-on-pad`, `#CFEBFF` ground / `#17115C` ink).
  * **Top Segmented Progress Bar (`h-2`):** Individual pill segments per card colored `bg-bird` (`#2B3CFF` active), `bg-success` (`#00BC7D` knew), `bg-chart-4` (`#F59E0B` still learning), or `bg-card` (`#FFFFFF` unseen).
  * **3D Card Stack & Peeking Nib:** Two depth-scaled backing cards (`scale-[0.92]` & `scale-[0.96]`) sit behind the active `[perspective:1800px]` `aspect-[16/9]` `rounded-[2.25rem]` (`36px`) stage while Nib peeks over the top rim (`-mb-7`, hopping `-translate-y-3` on every flip!). Pressing `Space` or clicking rotates `rotate-x-180` (`500ms`) from the `#FFFFFF` front (`40px` `font-semibold` prompt) to the inverted **`bg-on-pad` (`#17115C`)** white-text answer back (`28px` + cited source chips).
  * **Tally Controls:** Dual `h-19` (`76px`) `rounded-3xl bg-card` buttons (`Still learning` with amber counter vs `I knew it` with emerald check counter) + bottom `Shuffle`, `Start over`, `1 / N`, and `← / →` keyboard hints.

#### 4. `quiz` — `#E3E0FF` Lavender-Pad Assessment with Reactive Nib (`20-studio-quiz-interactive-pad.png`)
* **Tile:** `HelpSquareIcon` (`text-chart-3`) · **Layout:** `ground: "pad"` · **Exports:** `.docx`, `.md`
* **Options:** `count` (`fewer` 5, `standard` 10, `more` 20) + `difficulty` (`easy`, `medium`, `hard`).
* **DOM & CSS Anatomy:** Full-tab `.theme-light rounded-3xl bg-pad text-on-pad` (`#E3E0FF` ground / `#17115C` ink) below a segmented `h-2` progress bar.
  * **2-Column Stage (`lg:grid-cols-[minmax(15rem,24rem)_1fr]`):** Left column features large illustrated Nib shifting pose in real time (`think` while choosing → `yes` on correct → `puzzled` on wrong → `cheer` on final score summary). Right column displays `Question X of N`, a `44px` (`text-[2.75rem] font-semibold tracking-tight`) question H3, and a **`2 × 2` grid** of `min-h-31` (`124px`) `rounded-[1.625rem]` (`26px`) `bg-card` option cards with `44×44px` (`size-11 rounded-2xl bg-pad`) `A / B / C / D` badges (`1–4` or `A–D` hotkeys).
  * **Validation States:** Answering locks the grid: the correct card inverts to **`bg-on-pad text-white`** (`#17115C`) with a `bg-success` (`#00BC7D`) check badge; an incorrect pick blushes **`bg-peach`** (`#FFE1D6`) with a `bg-chart-4` cross; unchosen distractors dim to `opacity-55`. Below, a `min-h-32 rounded-[1.625rem] bg-card` drawer reveals on-demand hints (`Show a hint`) or the cited explanation alongside a `bg-bird text-white` (`#2B3CFF`) `Next` button.

#### 5. `mind-map` — Interactive Concept Tree & 12-Kind `Pele` Diagram Engine (`22-studio-mind-map-and-diagrams.png`)
* **Tile:** `HierarchySquare02Icon` (`text-chart-5` `#8B5CF6` / `#A78BFA`) · **Layout:** `immersive + bleed + fill` · **Exports:** `.png`, `.svg`, `.mmd` (Mermaid source)
* **Options:** **12 diagram types** (`mindmap`, `flowchart`, `timeline`, `sequence`, `state`, `class`, `er`, `quadrant`, `journey`, `ishikawa` fishbone, `kanban`, `gantt`) + `detail` (`concise`, `standard`, `detailed`).
* **DOM & CSS Anatomy:** Bleeds edge-to-edge over a radial-faded dot pattern. A floating top-center `rounded-2xl bg-background/95 backdrop-blur ring-1 ring-border` `Segmented` bar switches between:
  1. **`Tree` (`MindMapTree`):** Collapsible horizontal Bezier node tree where depth-1 branches auto-assign distinct `--chart-2..5` OKLCH tints; clicking any leaf node offers **"Click a topic to ask about it in the chat"**.
  2. **`Diagram` (`pele@1.9.0`):** Renders deterministic SVG diagrams bound directly to Panel tokens (`--pele-bg: var(--background)`, `--pele-fg: var(--foreground)`, `--pele-surface: var(--card)`, `--pele-accent: var(--info)`), complete with bottom-right `Annotate` + `+/−/Fit` zoom controls.

#### 6. `data-table` — Auto-Typed Table / Cards / Chart & Slide-Over Row Inspector
* **Tile:** `GridTableIcon` (`text-chart-2`) · **Layout:** `contained: true` · **Exports:** `.xlsx`, `.csv`
* **DOM & CSS Anatomy:** `rounded-3xl bg-card ring-1 ring-border` workspace with a top toolbar (`Table | Cards | Chart` `Segmented` view switcher, live filter input, `Copy Markdown`).
  * **4 Inferred Column Renderers:**
    * `number`: Right-aligned `tabular-nums` over an inline proportional fill bar (`bg-bird/15 dark:bg-bird-cyan/20` track with `bg-bird dark:bg-bird-cyan` bar).
    * `check`: `24×24px` `rounded-lg bg-success text-white` checkmark vs `bg-muted` dash.
    * `tag`: Deterministic pastel pills cycling `bg-pad`, `bg-sky`, `bg-peach`, `bg-ice` (`text-on-pad` `#17115C`).
    * `text`: Grounded Markdown with clickable `[n]` `<Citation />` chips.
  * **Sticky Footer & `RowPanel`:** `tfoot` computes live column summaries (total rows, numeric sums, `yes` counts, unique tags). Clicking any row opens a `25rem` slide-over inspector showing full cell prose + **"Ask in chat"**.

#### 7. `compare` — Multi-Source Verdict Matrix (`isNew: true`)
* **Tile:** `ArrowDataTransferHorizontalIcon` (`text-chart-4`, badged `New`) · **Layout:** `contained: true` · **Exports:** `.csv`, `.md`
* **Guardrail & Anatomy:** Requires 2–4 selected sources. Renders an executive cited synthesis above a horizontally scrollable comparison matrix where the `w-44` **Topic** column sticks left (`sticky start-0 bg-card`), each selected source gets a dedicated cited column, and the trailing **Verdict** column renders semantic Panel `<Badge>` verdicts: `Agree` (`success`), `Differ` (`warning`), `Conflict` (`destructive`), or `Only one` (`secondary`).

#### 8. `anatomy` — Explodable Isometric 3D CAD Figure (`23-studio-anatomy-isometric-3d.png`, `isNew: true`)
* **Tile:** `CubeIcon` (`text-chart-3`, badged `New`) · **Layout:** `fill: true` · **Exports:** `3x .png`, `.svg`
* **Procedural 3D-to-SVG Engine (`anatomy.css`, `stage.tsx`):** The LLM emits a structured assembly of 3D primitives (`box`, `cylinder`, `sphere`, `cone`, `ring`, `tube`, `spring`, `plate`) with part IDs, causal steps, and explode vectors, which Better-Vault projects into crisp isometric SVG with `0.6px` `vector-effect: non-scaling-stroke` technical linework:
  * **Light CAD Palette:** `--anatomy-page: #F2F2EF`, shaded faces `#F4F4F1` / `#ECECE9` / `#E4E4E1` / `#DCDCD9`, stroke `#1C1C1A`, accents `#E5484D` / `#30A46C` / `#3E63DD`.
  * **Dark CAD Palette:** `--anatomy-page: #0B0B0B`, shaded faces `#181818` / `#141414` / `#111111` / `#0F0F0F`, stroke `#E6E6E3`, accents `#FF6B6B` / `#6BE0A0` / `#6B9BFF`.
  * **Oklab Part Highlight & Orthogonal Leader Callouts:** Pointing at or selecting a part blends its faces with `--info` (`#2B7FFF`) in `oklab` (`24%` top, `12%` sides, `1.2px` `--info` stroke) and routes collision-avoiding orthogonal elbow lines (`.anatomy-leader`, `RISE=30, RUN=18`) to outer margin `.anatomy-tag` pills (`bg-info text-info-foreground` when active).
  * **6s Tour Dock & `24.5rem` Inspector:** Bottom `h-16` control bar steps through states (`← / →`, `6s` `.anatomy-tour` progress bar, Play/Pause) alongside **`Take apart` / `Put together`** (`E` hotkey smoothly interpolating part explode offsets!), paired with a right `24.5rem` `How it works | Parts` `Tabs` inspector.

#### 9. `slide-deck` — Container-Query `16:9` Deck & Fullscreen Presenter (`24-studio-slide-deck-presenter.png`)
* **Tile:** `Presentation01Icon` (`text-chart-4`) · **Layout:** `fill + measured` · **Exports:** Native `.pptx` (`pptxgenjs` resolved through `withLightScope`), Vector Print `.pdf` (`@page deck { size: 13.333in 7.5in; margin: 0 }`)
* **9 `cqw`-Scaled Slide Layouts (`slide.tsx`):** Rendered inside an `aspect-video [container-type:size]` stage so thumbnails, editor stage, fullscreen presenter, and PDF print share identical proportions:
  * `title` & `closing` (inverted `bg-primary text-primary-foreground` with `bg-info` bar & `5.2cqw` H1), `section` (`bg-muted` with `01` mono index), `bullets`, `two-column`, `comparison`, `stats` (`5cqw` `--chart-2..5` hero figures), `quote`, and `timeline`.
* **Workspace Chrome:** Left `w-44` vertical thumbnail rail (`ring-2 ring-info` active), collapsible bottom speaker-notes drawer (`N` hotkey, complete with `[n]` citations), and `Present` button (`F` hotkey launching Fullscreen API presenter).

#### 10. `infographic` — Spelling-Verified Visual Poster + Cited Brief
* **Tile:** `ChartBarBigIcon` (`text-chart-5`, `Key01Icon` when image provider unconfigured) · **Layout:** `fill + measured` · **Exports:** `.png`
* **Two-Pass Grounded Pipeline:** First extracts a cited `Brief` (verified statistics, headings, and layout plan) via the chat LLM, then synthesizes high-res poster art via OpenAI GPT Image or Gemini Image across `landscape / portrait / square` and 7 styles (`auto`, `editorial`, `blueprint`, `chalkboard`, `minimal`, `bold-poster`, `retro`).
* **Viewer:** Pan-zoom Panel `<Canvas>` (`Annotate` button top-right, `+/−/Fit` bottom-right) paired with a `22rem` `Brief | Details` `Tabs` sidebar so every number in the poster can be audited against source citations `[n]` and the underlying image prompt can be copied.

#### 11. `artifact` — Opaque-Origin Sandboxed Interactive Mini-Apps (`isNew: true`)
* **Tile:** `WebDesign01Icon` (`text-chart-3`, badged `New`) · **Layout:** `fill: true` · **Exports:** Standalone `.html`
* **Options:** `kind` (`explainer`, `simulator`, `practice`, `custom`) + custom prompt.
* **Security & Theme Continuity:** Mounts generated HTML/CSS/SVG/JS inside `<SandboxFrame />` (`/plugin-host.html`, `sandbox="allow-scripts"` **without** `allow-same-origin` and with `connect-src 'none'` CSP so generated code cannot touch IndexedDB, API keys, or the network). On load and on theme toggle, the host posts `:root` CSS custom properties (`--background`, `--foreground`, `--card`, `--info`, `--chart-1..5`, `--font-sans`) into the iframe so every AI-built simulator natively matches Dark/Light mode, with a bottom strip of clickable `[n] Source Title` grounding pills.

#### 12. `whiteboard` — `roughjs` + `Excalifont` Infinite Sketch Board + `AskAiBar` (`25-studio-whiteboard-hand-drawn-light.png`, `isNew: true`)
* **Tile:** `WhiteboardIcon` (`text-chart-1`, badged `New`) · **Mode:** Instant `local` blank board + AI & Whisper voice · **Exports:** `2x .png`, `.svg`, theme-following `.json`
* **Theme-Adaptive Color Engine (`whiteboard/palette.ts`):** Board elements never store hardcoded hex codes; they store 7 semantic `BoardColor` names (`ink` → `--foreground`, `grey` → `--muted-foreground`, `red` → `--destructive`, `green` → `--success`, `blue` → `--info`, `amber` → `--warning`, `violet` → `--chart-5`) with fills computed via `color-mix(in oklch, var(<token>) 18% | 30%, var(--background))`—meaning every sketch automatically inverts cleanly between Light and Dark mode!
* **Tooling & `AskAiBar`:**
  * Bottom draggable pill `<PanelToolbar tone="info">` (`6-dot` drag handle · `Q` tool-lock + `Hand / Select` · `Rectangle / Diamond / Ellipse / Arrow / Line` · `Freedraw (perfect-freehand) / Text (Excalifont + Aref Ruqaa) / Image / Eraser`), bottom-left zoom/undo pill (`- 100% + Fit Undo Redo`), and left `w-60` `PropertiesPanel` (stroke/fill swatches, `hachure / cross-hatch / solid`, width `1/2/4`, `solid/dashed/dotted`, sloppiness `0/1/2`, `sharp/round`, arrowheads, font `hand/normal/code`, `16/20/28/36px`, opacity, z-order).
  * **`<AskAiBar />` (`w-[min(30rem,calc(100%-2rem))]`):** Prompt bar (`text-chart-5` sparkles + on-device Whisper mic waveform) where asking AI to sketch or extend a diagram animates elements onto the board stroke-by-stroke accompanied by `<DrawingNib />`!

#### 13. `canvas` — Obsidian JSON Canvas (`.canvas`) Spatial Board (`isNew: true`)
* **Tile:** `DashboardSquare02Icon` (`text-chart-5`, badged `New`) · **Mode:** Instant `local` spatial board · **Exports:** `.canvas` (JSON Canvas 1.0)
* **DOM & CSS Anatomy:** Built on Panel `<Canvas>` with `<Canvas.Pattern variant="dots" fade="edges" />` (`radial-gradient` edge vignette). Supports 4 standard JSON Canvas node types—`text` (double-click inline Markdown editor), `file` (live vault `.md` note preview card), `link` (external URL card), and `group` (dashed `rounded-2xl border-2` labeled spatial frames)—across 6 semantic color presets (`1` `--destructive`, `2` `--warning`, `3` `--chart-4`, `4` `--success`, `5` `--info`, `6` `--chart-5` at `10%` fill), connected by cubic-Bezier SVG edges (`edgePath`) dragged from 4 hover crosshair handles with `bg-background/90` haloed edge labels.

#### 14. `notes` — Scoped Obsidian Vault Editor & `d3-force` Knowledge Graph (`isNew: true`)
* **Tile:** `Note01Icon` (`text-chart-2`, badged `New`) · **Mode:** Opens `NotesWorkspace` filtered to the current notebook (also accessible Vault-wide from `VaultSidebar → Notes`).
* **3-Pane Obsidian-Compatible Architecture (`notes-workspace.tsx`, `editor/theme.ts`, `graph-canvas.tsx`):**
  1. **Left `NoteList` (`w-56 xl:w-[17rem]`):** Folder tree, tag filter pills, search, and note list over plain `.md` files with YAML frontmatter.
  2. **Center CodeMirror 6 Live-Preview Editor (`notesTheme`):** Top `h-[3.75rem]` `NoteTabs` + `Read | Edit | Graph` `Segmented` switcher (`⌘O` opens `NoteSwitcher` quick-open). Prose renders at `15px / 1.7` (`max-w-[46rem]`) where Markdown syntax hides until the cursor enters the line; `[[wikilinks]]` glow in `--bird` (`#2B3CFF` Light) / `--bird-cyan` (`#34D6FF` Dark) with dashed underlines for unresolved notes; `#tags` render as `rounded-md` pills; Obsidian `[!NOTE]` callouts get `border-s-3`; Markdown tables expose a floating `.cm-md-table-menu`.
  3. **Right `NoteDetails` (`17rem xl:20rem`):** Linked **Backlinks**, **Unlinked mentions** (1-click linkable!), heading **Outline**, and a live local **Mini-graph**.
  4. **Dual-Look `d3-force` Graph (`graph-style.ts`, `graph-look-picker.tsx`):**
     * **`Classic`:** Force-directed network (`charge: -620`, `linkDistance: 140px`) with `--night-line` (`#7C8CFF`) edges and degree-scaled nodes.
     * **`Constellation`:** Dendrogram `radialLayout` + force relaxation featuring `--chart-4` (`#F59E0B` / `#FBBF24`) star nodes, curved `--muted-foreground` filaments, hub rings, and `10px` uppercase Geist Mono labels (extensible via `graph-style` plugins!).

---

## Section E — Bots, `@kloq` Calendar & Natural-Language Automations

**Source Files:** `src/components/bot/{bot-view,approval-card,look-picker,character/parts}.tsx`, `src/lib/bot/look.ts`, `src/components/calendar/calendar-view.tsx`, `src/components/kloq/styles/{kloq,tokens}.css`, `src/styles/calendar.css`, `src/components/automations/{automations-view,automation-dialog}.tsx`  
**Reference Captures:** `03-tab-bots-preview.png`, `26-bots-roster-and-kloq-schedule.png`

### 1. Bots Roster, Modular 2D-Canvas Robot Rig & Human-in-the-Loop Approvals
* **Dual-Card Split (`bot-view.tsx`):** Renders **two sibling `.page-panel` cards** side by side (`md:w-70` `BotRoster` on the left + `flex-1` `BotThread` on the right):
  * `BotRoster` showcases featured bots as large square upper tiles (`Juniper`, `Atlas`) above compact rows (`Pip`, `Basil`, `Vio`) with role subtitles (`Study planner`, `Links notes`, `Draws steps`) and a `New bot` button.
* **400×400 Recolored Robot Character (`lib/bot/look.ts`, `character/parts.ts`):** Every bot is rendered on an HTML5 `<canvas>` layering `plain.webp` + a 17-shade pixel-recolored `paint.webp` across **12 color ramps** (`green/chart-3`, `blue/chart-2`, `violet/chart-5`, `amber/chart-4`, `red/destructive`, `ink/chart-1`, `teal`, `indigo`, `rose`, `orange`, `lime`, `slate`), **4 reactive body poses** (`idle` breathing/blinking + pointer-tracking eyes, `thinking` hand-to-chin, `waiting` waving for user approval, `happy` cheering), and **`16 × 12 × 9` dress-up accessories** (`16 headItems`, `12 faceItems`, `9 neckItems` picked inside `LookPicker`).
* **Stepped Paper-Fan Progress & `<ApprovalCard />` (`approval-card.tsx`):**
  * While a bot reads notebooks or delegates to another bot (`Asked Atlas`), `.steps-fan` animates 3 miniature overlapping sheets (`steps-hop 1.2s`).
  * Any **write** action (creating/editing a note, adding a calendar study block, running a Studio tool) pauses the bot in `waiting` pose and renders an inline **`<ApprovalCard />`** (or multi-checkbox `<ApprovalGroup />` for batch edits) showing `Needs your OK`, target title/time, an **eye preview button** to inspect the exact diff/text before approving, and `Do it` (or specific verb `Save note` / `Add event`) vs `Not now`. Bottom prompt rail displays the bot's explicit permission scope pill (`Notebooks, Notes (write), Calendar (write), Skills…`).

### 2. Coss `@kloq` Calendar Integration (`calendar-view.tsx`, `calendar.css`)
* Embeds the full Coss **`@kloq`** week / day / month / year / agenda scheduling surface (`commandPalette={false}`, `designMode={false}`), persisted locally in the `calendar` table alongside external read-only `.ics` feed subscriptions.
* **Zero-Clash Token Bridge (`[data-kloq-root]`):** `src/styles/calendar.css` remaps `@kloq` variables directly onto Panel tokens (`--kloq-background: var(--panel)`, `--kloq-foreground: var(--foreground)`, `--kloq-border: var(--border)`, `--kloq-draft: var(--primary)`, `--kloq-now: var(--brand)` `#EF4444` current-time line, `--ease-snap: cubic-bezier(0.2, 0.8, 0.2, 1)`). When a week is clear, a floating bottom-right `.theme-light bg-pad text-on-pad` (`#E3E0FF`) `EmptyWeek` card shows Nib sleeping peacefully.

### 3. Natural-Language Automations (`automations-view.tsx`)
* Single centered `.page-panel` (`max-w-[47.5rem]` = `760px`, `A` hotkey).
* **Draft-by-Prompt Composer:** Users type plain English (e.g., *"Every Friday at 5pm make a quiz from Biology 201"*) into a Panel `Prompt` with notebook scope picker and a `Shield01Icon` **`Ask first`** safety switch; `/api/automations/draft` compiles it into one of 3 structured triggers (`schedule`, `new source added`, or `daysBefore` a calendar exam/event) wired to a Studio tool or Bot action.
* **Active Ledger & Templates:** Lists active (`bg-success` dot) vs paused (hollow ring) automations with `Trigger → Output` breadcrumbs and `--info` `Waiting` approval badges, above a filterable (`All | Study | Reading | Notes`) 3-column template gallery.

---

## Section F — Settings Sheet, 20 BYOK Providers, Loopback MCP, Plugins & Subscription

**Source Files:** `src/components/settings/{settings-sheet,appearance-panel,providers-panel,mcp-panel,storage-panel,subscription-panel}.tsx`, `src/lib/ai/catalog.ts`, `src/components/plugins/{plugin-frame,plugin-card}.tsx`  
**Reference Captures:** `07-bento-studio-and-mcp.png`, `27-settings-byok-providers-and-ollama.png`

### 1. Push-Stack `SettingsSheet` & Appearance Customization
* Built on Panel `Sheet` with `Sheet.Next` drill-down panels across **12 sections**: `Account`, `Subscription`, `Appearance`, `AI providers`, `Studio`, `Storage`, `Calendar`, `MCP`, `Plugins`, `Language`, `Data`, `About`.
* **`AppearancePanel`:** `System | Light | Dark` `Segmented` control · **8 circular `[data-accent]` swatches** (`default`, `blue`, `violet`, `teal`, `green`, `amber`, `orange`, `rose`—applied synchronously on `<html>` before paint) · custom `.woff2` / `.ttf` interface & reading font uploaders · `GraphLookPicker` (`Classic` vs `Constellation`) · interactive pointer-tracking `AnswerAvatarField` (choose Nib or custom answer avatar).

### 2. 20 AI Providers & Zero-Server BYOK Architecture (`providers-panel.tsx`, `lib/ai/catalog.ts`)
* **Complete 20-Provider Catalog:**
  * **Local Servers (2):** `ollama` (with live status dot `Ready` & custom `contextChars` window setting), `lmstudio`.
  * **Desktop Subscription Bridges (2):** `chatgpt` (`ChatGPTCard` OAuth bridge to use an existing ChatGPT Plus/Pro plan on Desktop), `opencode` (`OpenCodeCheck` local binary bridge).
  * **Cloud BYOK Chat/Image Providers (14):** `openai`, `anthropic`, `google` (Gemini), `deepseek`, `openrouter`, `kimi`, `mistral`, `xai` (Grok), `groq`, `vercel` (AI Gateway), `together`, `fireworks`, `perplexity`, `cohere`.
  * **Speech & Managed Cloud (2):** `elevenlabs` (Audio Overview TTS), `bettervault` (Better Vault AI managed credits).
* **Micro-Craft:** Pasting an API key into a provider's password input (`pose="key"` Nib illustration explaining keys stay in browser IndexedDB / desktop keychain) **auto-enables** the provider, fetches its live model list, tags capabilities (vision, reasoning, image generation), and lets users pick default reasoning `Effort`.

### 3. Cloud Storage, Desktop Loopback MCP Server & Opaque-Origin Plugin Sandbox
* **`StoragePanel` (`storage-panel.tsx`):** Centered OAuth connection cards for **Google Drive** and **OneDrive** alongside credential-tested **Amazon S3** and **Cloudflare R2** buckets (powering Cloud source import and direct Studio export).
* **Loopback HTTP MCP Server (`mcp-panel.tsx`):** Runs on Desktop at `http://127.0.0.1:<port>/mcp` protected by a masked Bearer token (eye reveal, copy, regenerate). Features a master **`Read-only`** safety toggle plus **7 granular write switches** (`Notebooks`, `Sources`, `Notes`, `Skills`, `Calendar`, `Automations`, `Plugins`) and a Beta **`Vault script`** switch, a **4-tab config snippet generator** (`Claude Code`, `Cursor`, `Codex`, `Claude Desktop`), and a live MCP tool-call audit feed.
* **Plugins & Creator Mode (`plugin-frame.tsx`, `plugin-card.tsx`, `/docs/creator-mode`):**
  * Store cards (`rounded-3xl bg-card ring-1 ring-border`) feature a `1200:630` cover image fading smoothly into the card surface above a `ring-4 ring-card` overlapping creator avatar.
  * Every plugin UI (`studio-tool`, `panel`, `graph-style`, `theme`) executes inside `/plugin-host.html` (`sandbox="allow-scripts"`, **opaque origin**, zero-network CSP) communicating strictly over a permission-checked `postMessage` (`bv:call`) RPC bridge. Newly scaffolded **Creator Mode** plugins load disabled by default until explicitly enabled by the user.

### 4. Subscription & Credits Panel (`subscription-panel.tsx`)
* Top bleed header (`rounded-t-[28px] bg-pad theme-light text-on-pad`, `#E3E0FF` / `#17115C`) pairs `pose="bottle"` Nib with a `48px` tabular-nums remaining-credits readout. Below sit a `Pro` (`$4.99/mo` · `1,250` credits · `20 GB`) vs `Max` (`$9.99/mo` · `3,500` credits · `50 GB`) `Segmented` switcher, `bg-bird dark:bg-bird-cyan` credit & storage `Meter` bars, an optional Skills/Plugins sync toggle (notebooks, notes, and BYOK keys never sync to Better-Vault servers), and Dodo Payments monthly overage caps (`$5 / $10 / $20`).

---

## Section G — Remaining `/docs/**`, Legal `:has(:target)` TOC & Comparison Subpages

**Reference Capture:** `28-privacy-sticky-target-toc.png`

1. **26 Dual-Theme Docs Figures (`/docs/**`):** Every screenshot across `/docs/notebooks`, `/docs/sources`, `/docs/chat`, `/docs/notes`, `/docs/bots`, `/docs/automations`, `/docs/mcp`, `/docs/creator-mode`, `/docs/providers`, `/docs/storage`, `/docs/self-hosting`, `/docs/roadmap`, and `/docs/studio/*` uses `<ThemedImage>` pairing `*-light.webp` and `*-dark.webp` captures framed in `1px` `ring-border` `rounded-2xl` containers so documentation illustrations never clash with the active theme.
2. **Pure-CSS `:has(:target)` Legal Ledger (`/privacy`, `/terms` — `legal-page.tsx`, `pages.css`):**
   * Opens with a `360px` min-height `#E3E0FF` (`--pad`) `33px`-radius `LegalHero` (`max-width: 1380px`), followed by a `194px : 1fr` summary ledger (`Without an account, nothing.`) and a 2-column body with a `sticky top-[30px]` `.legal-contents` table of contents.
   * **Zero-JS Active TOC Trick:** By default, `.legal-contents a:first-child` (`Who we are`) is styled active (`font-weight: 600; color: #17115C`). As soon as the user clicks any anchor `#id` in the document, `.legal-body:has(.legal-text :target) .legal-contents a:first-child { color: inherit; font-weight: inherit; }` automatically deactivates the first link in pure CSS! (Verified live in `28-privacy-sticky-target-toc.png` on `/privacy#what-we-collect`.)
3. **Comparison Landers (`/notebooklm-alternative`, `/local-notebooklm`, `/vs/open-notebook`):** Share `<ComparePage />` (`74.88px` `-0.03em` H1, `#CDF6FF` `33px`-radius *"The short answer"* summary card, fixed-column feature comparison matrix, `#17115C` vs `#F7F7F7` *"When to choose"* decision cards, 3-step migration `<ol>`, and 2-column FAQ).

---

## Section H — Complete `@2x` Retina Screenshot Index (`15`–`28`)

All 14 newly archived `@2x` Retina (`2880×1800` pixel) boards in `inspiration/` (complementing `01`–`14`):

| File | Route & Theme | Verified Surface & Engineering Detail Captured |
| :--- | :--- | :--- |
| `15-vault-home-frosted-folders-dark.png` | `/docs/notebooks` (Dark) | `VaultSidebar` (`--frame` `#0A0A0A`), `.page-panel` (`#111111`), 3 miniature `WorkPreview` cards, 5 OKLCH frosted-glass folders with paper sheets & SVG format marks |
| `16-vault-home-frosted-folders-light.png` | `/docs/notebooks` (Light) | Light `--frame` (`#F6F6F6`) + `#FFFFFF` `.page-panel`, `62%/78%` translucent glass folders & `0.14` sheet hairlines |
| `17-sources-tab-and-formats.png` | `/docs/sources` (Dark) | Notebook `Sources` tab, selection checkboxes, word counts, format badges & `+ Add sources` |
| `18-chat-prompt-model-picker-and-usage.png` | `/docs/chat` (Dark) | Cited Chat `[2][3]` chips, open `ComposerModelPicker` (`llama3.2:3b` Ollama, `⌥1`), `Default` Effort & `0%` Context Usage ring |
| `19-studio-audio-overview-player.png` | `/docs/studio/audio-overview` (Dark) | `#150F66` dual-host animated podcast stage (`Maya` & `Theo` + Nib), highlighted cited transcript & 120-bar gradient `Soundwave` |
| `20-studio-quiz-interactive-pad.png` | `/docs/studio/quiz` (Dark) | `.theme-light` `#E3E0FF` Quiz pad, `think`-pose Nib, `44px` H3, `2×2` `A–D` `26px`-radius option cards & `Show a hint` drawer |
| `21-studio-flashcards-sky-pad.png` | `/docs/studio/flashcards` (Dark) | `.theme-light` `#CFEBFF` Sky pad, peeking Nib, stacked `36px`-radius 3D flip card & `Still learning / I knew it` counters |
| `22-studio-mind-map-and-diagrams.png` | `/docs/studio/mind-map` (Dark) | Full-bleed dot canvas, `Tree | Diagram` segmented pill, multi-hue OKLCH mind-map branches & `Annotate` zoom dock |
| `23-studio-anatomy-isometric-3d.png` | `/docs/studio/anatomy` (Dark) | `#0B0B0B` isometric 3D CAD `Spring scale` with orthogonal leader callouts, `Take apart` (`E`) dock & `How it works / Parts 9` |
| `24-studio-slide-deck-presenter.png` | `/docs/studio/slide-deck` (Dark) | Left 5-slide thumbnail rail (`ring-2 ring-info`), `16:9` `cqw` stage (`How cells make energy`), `Notes` (`N`) & `Present` (`F`) |
| `25-studio-whiteboard-hand-drawn-light.png` | `/docs/studio/whiteboard` (Light) | `roughjs` + `Excalifont` sketch (`Glycolysis → Krebs cycle → ATP synthase`), OKLCH hachure fills & floating `PanelToolbar` |
| `26-bots-roster-and-kloq-schedule.png` | `/docs/bots` (Dark) | Dual `.page-panel` `Bots` roster (`Juniper`, `Atlas`, `Pip`, `Basil`, `Vio`), `Asked Atlas` handoff & `Needs your OK` `ApprovalCard` |
| `27-settings-byok-providers-and-ollama.png` | `/docs/providers` (Dark) | `AI providers` sheet (`Ollama Ready` green status dot + `OpenAI`, `Anthropic`, `Google Gemini`, `OpenCode`, `DeepSeek`, `OpenRouter`, `Kimi`, `Mistral`, `xAI`) |
| `28-privacy-sticky-target-toc.png` | `/privacy#what-we-collect` (Light) | Live verification of sticky `.legal-contents` TOC with pure-CSS `.legal-body:has(.legal-text :target)` deactivation on `Who we are` |

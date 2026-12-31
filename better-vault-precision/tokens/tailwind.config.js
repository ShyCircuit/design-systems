/**
 * Better-Vault Design System (System 03 · better-vault-precision)
 * Complete Dual-World + Product App + All 14 Studio Tools Tailwind Config
 *
 * Bridges:
 *   - World A: Marketing Chromatic Editorial, Pixel-Night & Storybook Ground Locks
 *   - World B: Panel UI (@panelui), shadcn v4 (base-nova), @kloq, Fumadocs OKLCH,
 *              6 Semantic Frosted Vault Folders, 5-Scene Onboarding, Bots & 14 Studio Tools
 *
 * Prerequisite: import "./tokens/tokens.css" in your root stylesheet.
 */

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class", '[data-theme="dark"]'],
  content: [
    "./*.html",
    "./assets/**/*.js",
    "./src/**/*.{ts,tsx,js,jsx,mdx}",
    "./site/**/*.{ts,tsx,js,jsx,mdx}",
    "./components/**/*.{ts,tsx,js,jsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)"],
        sans: ["var(--font-sans)"],
        mono: ["var(--font-mono)"],
        pixel: ["var(--font-pixel)"],
        hand: ["var(--font-hand)"],
      },
      fontSize: {
        "compare-h1": [
          "var(--text-compare-h1)",
          { lineHeight: "0.96", letterSpacing: "-0.02em", fontWeight: "800" },
        ],
        "hero-h1": [
          "var(--text-hero-h1)",
          { lineHeight: "0.95", letterSpacing: "-0.02em", fontWeight: "800" },
        ],
        "subpage-h1": [
          "var(--text-subpage-h1)",
          { lineHeight: "0.93", letterSpacing: "-0.02em", fontWeight: "800" },
        ],
        "pricing-h1": [
          "var(--text-pricing-h1)",
          { lineHeight: "0.93", letterSpacing: "-0.02em", fontWeight: "800" },
        ],
        "plugins-h2": [
          "var(--text-plugins-h2)",
          { lineHeight: "0.95", letterSpacing: "-0.02em", fontWeight: "800" },
        ],
        "usage-num": [
          "var(--text-usage-num)",
          { lineHeight: "0.90", letterSpacing: "-0.04em", fontWeight: "700" },
        ],
        "price-num": [
          "var(--text-price-num)",
          { lineHeight: "0.90", letterSpacing: "-0.03em", fontWeight: "800" },
        ],
        "section-h2": [
          "var(--text-section-h2)",
          { lineHeight: "1.00", letterSpacing: "-0.02em", fontWeight: "800" },
        ],
        "quiz-q": [
          "var(--text-quiz-q)",
          { lineHeight: "1.08", letterSpacing: "-0.02em", fontWeight: "600" },
        ],
        "flashcard-front": [
          "var(--text-flashcard-front)",
          { lineHeight: "1.12", letterSpacing: "-0.02em", fontWeight: "600" },
        ],
        "note-h2": [
          "var(--text-note-h2)",
          { lineHeight: "1.10", letterSpacing: "-0.025em", fontWeight: "600" },
        ],
        "docs-h1": ["var(--text-docs-h1)", { lineHeight: "1.50", fontWeight: "600" }],
        "bento-h3": [
          "var(--text-bento-h3)",
          { lineHeight: "1.03", letterSpacing: "-0.02em", fontWeight: "800" },
        ],
        "docs-h2": ["var(--text-docs-h2)", { lineHeight: "1.333", fontWeight: "600" }],
        flashcard: [
          "var(--text-flashcard)",
          { lineHeight: "1.22", letterSpacing: "-0.02em", fontWeight: "600" },
        ],
        "subhead-h3": ["var(--text-subhead-h3)", { lineHeight: "1.05", fontWeight: "800" }],
        lead: ["var(--text-lead)", { lineHeight: "1.50", fontWeight: "400" }],
        "vault-body": ["var(--text-vault-body)", { lineHeight: "1.60", fontWeight: "400" }],
        body: ["var(--text-body)", { lineHeight: "1.50", fontWeight: "400" }],
        nav: ["var(--text-nav)", { lineHeight: "1.43", fontWeight: "500" }],
        code: ["var(--text-code)", { lineHeight: "1.43", fontWeight: "400" }],
        micro: ["var(--text-micro)", { lineHeight: "1.40", fontWeight: "500" }],
      },
      colors: {
        /* World B — Panel UI, shadcn base-nova & Fumadocs Zero-Chroma OKLCH */
        background: "var(--background)",
        foreground: "var(--foreground)",
        frame: "var(--frame)",
        panel: {
          DEFAULT: "var(--panel)",
          line: "var(--panel-line)",
        },
        sidebar: {
          DEFAULT: "var(--sidebar)",
          foreground: "var(--sidebar-foreground)",
          primary: "var(--sidebar-primary)",
          "primary-foreground": "var(--sidebar-primary-foreground)",
          accent: "var(--sidebar-accent)",
          "accent-foreground": "var(--sidebar-accent-foreground)",
          border: "var(--sidebar-border)",
          ring: "var(--sidebar-ring)",
        },
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        popover: {
          DEFAULT: "var(--popover)",
          foreground: "var(--popover-foreground)",
        },
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
        },
        border: "var(--border)",
        input: "var(--input)",
        ring: "var(--ring)",
        destructive: {
          DEFAULT: "var(--destructive)",
          foreground: "var(--destructive-foreground)",
        },
        info: {
          DEFAULT: "var(--info)",
          foreground: "var(--info-foreground)",
        },
        success: {
          DEFAULT: "var(--success)",
          foreground: "var(--success-foreground)",
        },
        warning: {
          DEFAULT: "var(--warning)",
          foreground: "var(--warning-foreground)",
        },
        chart: {
          1: "var(--chart-1)",
          2: "var(--chart-2)",
          3: "var(--chart-3)",
          4: "var(--chart-4)",
          5: "var(--chart-5)",
        },

        /* Storybook Ground Locks (App & Studio) */
        pad: {
          DEFAULT: "var(--pad)",
          deep: "var(--pad-deep)",
        },
        "on-pad": "var(--on-pad)",
        sky: "var(--sky)",
        ice: "var(--ice)",
        peach: "var(--peach)",
        bird: {
          DEFAULT: "var(--bird)",
          cyan: "var(--bird-cyan)",
        },

        /* Frosted-Glass Vault Folders + 6 Semantic Hues */
        vault: {
          sheet: "var(--vault-sheet)",
          "sheet-ink": "var(--vault-sheet-ink)",
          "sheet-edge": "var(--vault-sheet-edge)",
          back: "var(--vault-back)",
          "front-from": "var(--vault-front-from)",
          "front-to": "var(--vault-front-to)",
          green: "var(--vault-green-tint)",
          blue: "var(--vault-blue-tint)",
          amber: "var(--vault-amber-tint)",
          rose: "var(--vault-rose-tint)",
          violet: "var(--vault-violet-tint)",
          neutral: "var(--vault-neutral-tint)",
        },

        /* All 14 Studio Tools, Onboarding & Bot Customizer */
        anatomy: {
          bg: "var(--anatomy-bg)",
          "bg-dark": "var(--anatomy-bg-dark)",
          "bg-light": "var(--anatomy-bg-light)",
          page: "var(--anatomy-page)",
          top: "var(--anatomy-top)",
          lit: "var(--anatomy-lit)",
          left: "var(--anatomy-left)",
          right: "var(--anatomy-right)",
          wire: "var(--anatomy-wire)",
          stroke: "var(--anatomy-stroke)",
          red: "var(--anatomy-red)",
          green: "var(--anatomy-green)",
          blue: "var(--anatomy-blue)",
          highlight: "var(--anatomy-highlight)",
        },
        wb: {
          dot: "var(--wb-grid-dot)",
          ink: "var(--wb-ink-stroke)",
          grey: "var(--wb-grey-stroke)",
          red: "var(--wb-red-stroke)",
          green: "var(--wb-green-stroke)",
          blue: "var(--wb-blue-stroke)",
          amber: "var(--wb-amber-stroke)",
          violet: "var(--wb-violet-stroke)",
        },
        compare: {
          agree: "var(--compare-agree)",
          differ: "var(--compare-differ)",
          conflict: "var(--compare-conflict)",
          "only-one": "var(--compare-only-one)",
        },
        usage: {
          ok: "var(--usage-ok)",
          warn: "var(--usage-warn)",
          crit: "var(--usage-crit)",
          track: "var(--usage-track)",
        },
        onboarding: {
          night: "var(--onboarding-night)",
          "sign-ink": "var(--onboarding-sign-ink)",
          caret: "var(--onboarding-caret)",
          bracket: "var(--onboarding-bracket)",
          "pip-active": "var(--onboarding-pip-active)",
          "pip-idle": "var(--onboarding-pip-idle)",
        },
        bot: {
          green: "var(--bot-ramp-green)",
          blue: "var(--bot-ramp-blue)",
          violet: "var(--bot-ramp-violet)",
          amber: "var(--bot-ramp-amber)",
          red: "var(--bot-ramp-red)",
          ink: "var(--bot-ramp-ink)",
          teal: "var(--bot-ramp-teal)",
          indigo: "var(--bot-ramp-indigo)",
          rose: "var(--bot-ramp-rose)",
          orange: "var(--bot-ramp-orange)",
          lime: "var(--bot-ramp-lime)",
          slate: "var(--bot-ramp-slate)",
        },

        /* World A — Marketing Chromatic Editorial & Pixel-Night Palette */
        bv: {
          ground: "var(--color-ground)",
          white: "var(--color-white)",
          surface: "var(--color-surface)",
          pad: "var(--color-pad)",
          lilac: "var(--color-lilac)",
          "pad-deep": "var(--color-pad-deep)",
          sky: "var(--color-sky)",
          ice: "var(--color-ice)",
          "bird-ice": "var(--color-bird-ice)",
          peach: "var(--color-peach)",
          "bird-indigo": "var(--color-bird-indigo)",
          night: "var(--color-night)",
          "night-deep": "var(--color-night-deep)",
          ink: "var(--color-ink)",
          muted: "var(--color-site-muted)",
          line: "var(--color-line)",
          "bird-blue": "var(--color-bird-blue)",
          "bird-azure": "var(--color-bird-azure)",
          "bird-cyan": "var(--color-bird-cyan)",
          "night-label": "var(--color-night-label)",
          "night-line": "var(--color-night-line)",
          success: "var(--color-site-success)",
          "host-green": "var(--color-host-green)",
          "host-violet": "var(--color-host-violet)",
          lamp: "var(--color-lamp)",
          "sign-ink": "var(--color-sign-ink)",
        },
      },
      borderRadius: {
        "flashcard-stage": "var(--radius-flashcard-stage)",
        stage: "var(--radius-stage)",
        plan: "var(--radius-plan)",
        bento: "var(--radius-bento)",
        "quiz-option": "var(--radius-quiz-option)",
        "4xl": "var(--radius-4xl)",
        "recent-card": "var(--radius-recent-card)",
        "3xl": "var(--radius-3xl)",
        flashcard: "var(--radius-flashcard)",
        "onboarding-cta": "var(--radius-onboarding-cta)",
        popover: "var(--radius-popover)",
        "chat-ref": "var(--radius-chat-ref)",
        "2xl": "var(--radius-2xl)",
        panel: "var(--radius-panel)",
        xl: "var(--radius-xl)",
        "btn-lg": "var(--radius-btn-lg)",
        toolbar: "var(--radius-toolbar)",
        lg: "var(--radius-lg)",
        badge: "var(--radius-badge)",
        md: "var(--radius-md)",
        sm: "var(--radius-sm)",
        code: "var(--radius-code)",
        mark: "var(--radius-mark)",
        pixel: "var(--radius-pixel)",
      },
      boxShadow: {
        "indigo-popover": "var(--shadow-indigo-popover)",
        "indigo-toolbar": "var(--shadow-indigo-toolbar)",
        "mobile-nav": "var(--shadow-mobile-nav)",
        "note-tab": "var(--shadow-note-tab)",
        "panel-btn": "var(--shadow-panel-btn)",
        "panel-menu": "var(--shadow-panel-menu)",
        "vault-folder": "var(--vault-folder-shadow)",
      },
      spacing: {
        "page-inset": "var(--page-inset)",
        "page-frame": "var(--page-frame)",
        "bento-gap": "var(--bento-gap)",
        "vault-sidebar": "var(--vault-sidebar-w)",
        "docs-sidebar": "var(--docs-sidebar-w)",
      },
      maxWidth: {
        "prose-rail": "1200px",
        "stage-rail": "1320px",
        "docs-article": "860px",
        suite: "86rem",
      },
      transitionTimingFunction: {
        "vault-spring": "var(--ease-vault-spring)",
        crisp: "var(--ease-crisp)",
        snap: "var(--ease-snap)",
      },
      transitionDuration: {
        "vault-spring": "var(--duration-vault-spring)",
      },
    },
  },
  plugins: [],
};

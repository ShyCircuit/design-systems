/**
 * Agently Design System ("agently-precision") — Tailwind CSS v3 Configuration & Preset
 * Aesthetic: "Hardware-Notch Obsidian & Theatrical Optical Precision"
 *
 * Works both as a root `tailwind.config.js` and as a `presets: [agentlyTheme]` import.
 * Colors reference CSS custom properties where multi-Look switching (`data-look`) is supported,
 * with static hex tokens provided alongside for build-time opacity utilities.
 *
 * @type {import('tailwindcss').Config}
 */
module.exports = {
  darkMode: ['class', '[data-look="graphite"]', '[data-look="harbor"]', '[data-look="umber"]'],
  content: [
    './*.html',
    './src/**/*.{html,js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        agently: {
          notch: '#000000',
          wall: 'var(--f-wall, #09090C)',
          'stage-top': 'var(--xg-stage-top, #0B0B0C)',
          hero: 'var(--g-hero, #0F0F10)',
          frame: 'var(--f-frame, #111111)',
          ground: 'var(--f-ground, #1A1A1A)',
          'work-card': 'var(--nf-card, #19191B)',
          megamenu: 'var(--sgm-surface, #1C1C1C)',
          card: 'var(--f-card, #202020)',
          raise: 'var(--f-raise, #272727)',
          raise2: 'var(--f-raise2, #2B2B2B)',
          raise3: 'var(--f-raise3, #303030)',
        },
        chalk: {
          DEFAULT: 'var(--f-tx, #F5F5F4)',
          primary: 'var(--f-tx, #F5F5F4)',
          dim: 'var(--f-tx-dim-hero, rgba(245, 245, 244, 0.60))',
          secondary: 'var(--f-tx2, #DADAD7)',
          muted: 'var(--f-tx3, #9F9F9C)',
          subtle: 'var(--f-tx4, #7C7C78)',
          inv: 'var(--f-inv, #F5F5F4)',
          'inv-hover': 'var(--f-inv-hover, #FFFFFF)',
          'on-inv': 'var(--f-on-inv, #121212)',
          'on-inv2': 'var(--f-on-inv2, #6B6A66)',
        },
        hairline: {
          0: 'var(--f-line0, rgba(255, 255, 255, 0.05))',
          nf: 'var(--nf-line, rgba(255, 255, 255, 0.07))',
          DEFAULT: 'var(--f-line, rgba(255, 255, 255, 0.075))',
          sep: 'var(--f-sep, rgba(255, 255, 255, 0.09))',
          strong: 'var(--f-line2, rgba(255, 255, 255, 0.12))',
          notch: 'var(--g-nt-edge, rgba(255, 255, 255, 0.20))',
        },
        signal: {
          ask: '#E8BA8A',
          'ask-tint': 'rgba(232, 186, 138, 0.14)',
          mint: '#2DFFAB',
          sky: '#7EC4FF',
          pink: '#FF7AB6',
          ember: '#FF6A2B',
          focus: '#2F6FEB',
          harbor: '#9CC3F0',
          ok: '#8FBF9F',
          'quota-good': '#6FCF97',
          'quota-mid': '#E9C46A',
          'quota-bad': '#F0715A',
          danger: '#D8886A',
        },
        agent: {
          prospector: '#3E90E0',
          'prospector-shade': '#135490',
          writer: '#EA7FB4',
          'writer-shade': '#9C4D75',
          ledger: '#0EC6E1',
          'ledger-shade': '#048395',
          analyst: '#0FC1B2',
          'analyst-shade': '#0E7C73',
          inbox: '#C765A3',
          'inbox-shade': '#7C3463',
          claude: '#D97757',
        },
        crm: {
          frame: 'var(--crm-frame, #111111)',
          sheet: 'var(--crm-sheet, #1A1A1A)',
          panel: 'var(--crm-panel, #202020)',
          'lead-bg': 'var(--crm-lead-bg, rgba(255, 255, 255, 0.015))',
          'row-hover': 'var(--crm-row-hover, rgba(255, 255, 255, 0.035))',
          'greeting-dim': 'var(--crm-greeting-dim, #8A8A86)',
          'bar-idle': 'var(--crm-bar-idle, rgba(245, 245, 244, 0.22))',
          'bar-peak': 'var(--crm-bar-peak, #F5F5F4)',
          'gauge-track': 'var(--crm-gauge-track, rgba(255, 255, 255, 0.10))',
          'browser-canvas': '#F7F7F4',
          'browser-lead': '#EEF5FD',
        },
      },

      fontFamily: {
        sans: [
          '"Inter"',
          '"Inter Variable"',
          '"Inter Fallback"',
          '-apple-system',
          'BlinkMacSystemFont',
          'system-ui',
          'sans-serif',
        ],
        display: [
          '"Inter"',
          '"Inter Variable"',
          '"Inter Fallback"',
          '-apple-system',
          'BlinkMacSystemFont',
          'system-ui',
          'sans-serif',
        ],
        mono: [
          '"Geist Mono"',
          '"Geist Mono Fallback"',
          '"SF Mono"',
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'Monaco',
          'Consolas',
          'monospace',
        ],
      },

      fontWeight: {
        regular: '400',
        italic: '420',
        chip: '450',
        ui: '500',
        'app-med': '510',
        'app-semi': '590',
        strong: '600',
        'hero-bold': '640',
      },

      fontSize: {
        num: [
          'clamp(5.5rem, 7.8vw, 7rem)',
          { lineHeight: '1', letterSpacing: '-0.05em', fontWeight: '500' },
        ],
        'hero-h1': [
          'clamp(3.25rem, 6.2vw, 5.58rem)',
          { lineHeight: '1.05', letterSpacing: '-0.045em', fontWeight: '500' },
        ],
        'section-h2': [
          'clamp(2.5rem, 4.5vw, 4rem)',
          { lineHeight: '1.05', letterSpacing: '-0.04em', fontWeight: '500' },
        ],
        'docs-banner': [
          'clamp(2.125rem, 3.4vw, 3rem)',
          { lineHeight: '1.05', letterSpacing: '-0.04em', fontWeight: '500' },
        ],
        quote: [
          'clamp(1.375rem, 2.1vw, 1.875rem)',
          { lineHeight: '1.2', letterSpacing: '-0.025em', fontWeight: '500' },
        ],
        'prose-h2': [
          'clamp(1.375rem, 1.8vw, 1.625rem)',
          { lineHeight: '1.2', letterSpacing: '-0.025em', fontWeight: '600' },
        ],
        title: [
          '1.5rem',
          { lineHeight: '1.25', letterSpacing: '-0.025em', fontWeight: '600' },
        ],
        lead: [
          'clamp(1.125rem, 1.4vw, 1.25rem)',
          { lineHeight: '1.55', letterSpacing: '0em', fontWeight: '400' },
        ],
        'bento-body': [
          '1rem',
          { lineHeight: '1.5', letterSpacing: '-0.01em', fontWeight: '400' },
        ],
        'docs-prose': [
          '1rem',
          { lineHeight: '1.75', letterSpacing: '0em', fontWeight: '400' },
        ],
        ui: [
          '0.875rem',
          { lineHeight: '1.5715', letterSpacing: '-0.01em', fontWeight: '500' },
        ],
        'app-ui': [
          '0.875rem',
          { lineHeight: '1.4285', letterSpacing: '-0.003em', fontWeight: '510' },
        ],
        meta: [
          '0.8125rem',
          { lineHeight: '1.385', letterSpacing: '-0.01em', fontWeight: '500' },
        ],
        micro: [
          '0.75rem',
          { lineHeight: '1.333', letterSpacing: '0em', fontWeight: '500' },
        ],
        tag: [
          '0.625rem',
          { lineHeight: '1', letterSpacing: '0.06em', fontWeight: '600' },
        ],
      },

      borderRadius: {
        card: '28px',
        tray: '22px',
        win: '20px',
        panel: '18px',
        drawer: '16px',
        'crm-panel': '16px',
        row: '14px',
        s: '12px',
        'crm-sheet': '12px',
        tile: '10px',
        'crm-lead': '10px',
        'artifact-frame': '10px',
        compact: '8px',
        'gantt-block': '8px',
        kbd: '6px',
        pill: '999px',
      },

      boxShadow: {
        'ring-0': 'inset 0 0 0 1px var(--f-line0, rgba(255, 255, 255, 0.05))',
        'ring-card': 'inset 0 0 0 1px var(--f-line, rgba(255, 255, 255, 0.075))',
        'ring-sep': 'inset 0 1px 0 var(--f-sep, rgba(255, 255, 255, 0.09))',
        'ring-strong': 'inset 0 0 0 1px var(--f-line2, rgba(255, 255, 255, 0.12))',
        'ring-retinal': 'inset 0 0 0 0.5px rgba(255, 255, 255, 0.16)',
        'ring-squircle': 'inset 0 0 0 1px rgba(255, 255, 255, 0.16)',
        'crm-panel':
          'var(--crm-panel-ring, inset 0 0 0 1px rgba(255, 255, 255, 0.075), inset 0 1px 0 rgba(255, 255, 255, 0.04))',
        'crm-sheet':
          'var(--crm-sheet-shadow, inset 0 0 0 1px rgba(255, 255, 255, 0.075), inset 0 1px 0 rgba(255, 255, 255, 0.04), 0 16px 48px rgba(0, 0, 0, 0.30))',
        'crm-lead':
          'var(--crm-lead-ring, inset 0 0 0 1px rgba(232, 186, 138, 0.34))',
        'gantt-now-halo':
          'var(--gantt-now-halo, 0 0 0 1px #202020)',
        float:
          '0 0 0 1px rgba(255, 255, 255, 0.12), 0 24px 64px -16px rgba(0, 0, 0, 0.70), 0 8px 20px -8px rgba(0, 0, 0, 0.50)',
        megamenu:
          '0 0 0 1px rgba(255, 255, 255, 0.07), 0 8px 16px -8px rgba(0, 0, 0, 0.50), 0 28px 56px -16px rgba(0, 0, 0, 0.64)',
        'mac-window':
          '0 0 0 1px rgba(255, 255, 255, 0.10), 0 -1px 0 0 rgba(255, 240, 222, 0.14), 0 50px 110px -30px #000000',
        'approval-tray':
          'inset 0 0 0 1px rgba(255, 255, 255, 0.09), inset 0 1px 0 rgba(255, 255, 255, 0.18), 0 -24px 80px -20px rgba(240, 250, 248, 0.22), 0 40px 90px -34px rgba(0, 0, 0, 0.95)',
        'amber-lit':
          'inset 0 0 0 1px rgba(232, 186, 138, 0.55), 0 0 48px -8px rgba(232, 186, 138, 0.34)',
      },

      backgroundImage: {
        'specular-rim':
          'linear-gradient(90deg, rgb(255 230 200 / 0) 0%, rgb(255 232 204 / 0.40) 20%, rgb(255 248 240 / 0.95) 50%, rgb(255 232 204 / 0.40) 80%, rgb(255 230 200 / 0) 100%)',
        'tungsten-cone':
          'conic-gradient(from 0deg at 50% -95px, rgb(236 220 200 / 0) 136deg, rgb(236 220 200 / 0.065) 146deg, rgb(246 238 228 / 0.138) 162deg, rgb(252 250 247 / 0.205) 180deg, rgb(246 238 228 / 0.138) 198deg, rgb(236 220 200 / 0.065) 214deg, rgb(236 220 200 / 0) 224deg)',
        'voice-cone':
          'conic-gradient(from 0deg at 50% -95px, rgb(45 255 171 / 0) 136deg, rgb(45 255 171 / 0.068) 143deg, rgb(70 236 200 / 0.108) 152deg, rgb(110 220 236 / 0.148) 162deg, rgb(214 244 248 / 0.188) 172deg, rgb(255 252 250 / 0.215) 180deg, rgb(255 226 236 / 0.188) 188deg, rgb(255 150 196 / 0.135) 198deg, rgb(255 122 182 / 0.075) 210deg, rgb(255 122 182 / 0) 224deg)',
        'dual-banner':
          'radial-gradient(62% 220% at 0% 100%, rgba(255, 122, 182, 0.42) 0%, rgba(255, 122, 182, 0.16) 44%, rgba(255, 122, 182, 0) 78%), radial-gradient(62% 220% at 100% 0%, rgba(45, 255, 171, 0.36) 0%, rgba(45, 255, 171, 0.14) 42%, rgba(45, 255, 171, 0) 76%), #111111',
        'linus-orb':
          'radial-gradient(85% 85% at 24% 20%, #5CE1FF 0%, #4F7BFF 36%, #A45CFF 68%, #FF5FA8 100%)',
        'gantt-future-hatch':
          'var(--gantt-future-hatch, repeating-linear-gradient(135deg, rgba(255, 255, 255, 0.024) 0 6px, transparent 6px 12px))',
      },

      backdropBlur: {
        nav: '14px',
        caption: '20px',
        tray: '26px',
        aurora: '44px',
      },

      maxWidth: {
        wrap: '1184px',
        measure: '720px',
        'measure-s': '560px',
        frame: '1440px',
      },

      transitionTimingFunction: {
        stage: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
        hero: 'cubic-bezier(0.16, 1, 0.3, 1)',
        notch: 'cubic-bezier(0.32, 0.08, 0.2, 1)',
        knob: 'cubic-bezier(0.32, 0.72, 0, 1)',
      },

      transitionDuration: {
        micro: '150ms',
        arrive: '420ms',
        notch: '560ms',
      },
    },
  },
  plugins: [],
};

/**
 * Startive Design System ("Luminous Precision") — Tailwind CSS v3 Configuration
 * Drop into any Next.js, Vite, Astro, or PostCSS project using Tailwind CSS v3.
 *
 * @type {import('tailwindcss').Config}
 */
module.exports = {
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
        brand: {
          DEFAULT: '#2076FA',
          primary: '#2076FA',
          hover: '#1763DB',
          active: '#1050B8',
          sky: '#5FA0FF',
          glow: '#8AB9FF',
          tint: '#EAF2FF',
          'tint-subtle': '#F3F7FD',
          50: '#EFF6FF',
          100: '#DBEAFE',
          200: '#BFDBFE',
          300: '#93C5FD',
          400: '#5FA0FF',
          500: '#2076FA',
          600: '#1763DB',
          700: '#124FB3',
          800: '#0F3E8C',
          900: '#0B2B63',
          950: '#061A3E',
        },
        surface: {
          white: '#FFFFFF',
          elevated: '#FFFFFF',
          canvas: '#F6F9FC',
          ice: '#F1F6FD',
          'ice-hover': '#E7F0FC',
          muted: '#ECEFF4',
          obsidian: '#010514',
          glass: 'rgba(255, 255, 255, 0.72)',
          'glass-bezel': 'rgba(255, 255, 255, 0.52)',
        },
        ink: {
          DEFAULT: '#010514',
          primary: '#010514',
          secondary: '#334155',
          muted: '#64748B',
          subtle: '#94A3B8',
          faint: '#CBD5E1',
          'on-brand': '#FFFFFF',
          inverse: '#FFFFFF',
          brand: '#2076FA',
        },
        obsidian: '#010514',
        line: {
          subtle: '#E6ECF5',
          DEFAULT: '#D5E0F0',
          default: '#D5E0F0',
          strong: '#BBD0EA',
          brand: 'rgba(32, 118, 250, 0.24)',
          glass: 'rgba(255, 255, 255, 0.85)',
        },
        success: {
          DEFAULT: '#5FB85F',
          bg: 'rgba(95, 184, 95, 0.14)',
          ink: '#257A25',
          border: 'rgba(95, 184, 95, 0.28)',
        },
        danger: {
          DEFAULT: '#F83129',
          bg: 'rgba(248, 49, 41, 0.12)',
          ink: '#C81E17',
          border: 'rgba(248, 49, 41, 0.25)',
        },
        warning: {
          DEFAULT: '#F59E0B',
          bg: 'rgba(245, 158, 11, 0.14)',
          ink: '#B45309',
          border: 'rgba(245, 158, 11, 0.28)',
        },
        info: {
          DEFAULT: '#2076FA',
          bg: 'rgba(32, 118, 250, 0.12)',
          ink: '#124FB3',
          border: 'rgba(32, 118, 250, 0.24)',
        },
      },

      borderColor: {
        subtle: '#E6ECF5',
        DEFAULT: '#D5E0F0',
        default: '#D5E0F0',
        strong: '#BBD0EA',
        brand: 'rgba(32, 118, 250, 0.24)',
        glass: 'rgba(255, 255, 255, 0.85)',
      },

      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          '"SF Pro Display"',
          '"SF Pro Text"',
          '"Inter"',
          '"Plus Jakarta Sans"',
          'system-ui',
          'sans-serif',
        ],
        display: [
          '-apple-system',
          'BlinkMacSystemFont',
          '"SF Pro Display"',
          '"Inter"',
          'system-ui',
          'sans-serif',
        ],
        mono: [
          '"SF Mono"',
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'Monaco',
          'Consolas',
          'monospace',
        ],
      },

      fontSize: {
        'display-xl': [
          'clamp(2.75rem, 5.2vw, 4.25rem)',
          { lineHeight: '1.06', letterSpacing: '-0.035em', fontWeight: '600' },
        ],
        'display-lg': [
          'clamp(2.25rem, 4vw, 3.25rem)',
          { lineHeight: '1.08', letterSpacing: '-0.03em', fontWeight: '600' },
        ],
        'heading-lg': [
          'clamp(1.75rem, 2.8vw, 2.375rem)',
          { lineHeight: '1.15', letterSpacing: '-0.025em', fontWeight: '600' },
        ],
        'heading-md': [
          'clamp(1.25rem, 1.8vw, 1.5rem)',
          { lineHeight: '1.25', letterSpacing: '-0.018em', fontWeight: '600' },
        ],
        'heading-sm': [
          '1.125rem',
          { lineHeight: '1.3', letterSpacing: '-0.012em', fontWeight: '600' },
        ],
        'body-lg': [
          '1.0625rem',
          { lineHeight: '1.6', letterSpacing: '-0.005em', fontWeight: '400' },
        ],
        body: [
          '0.9375rem',
          { lineHeight: '1.6', letterSpacing: '-0.004em', fontWeight: '400' },
        ],
        'body-sm': [
          '0.8125rem',
          { lineHeight: '1.5', letterSpacing: '0em', fontWeight: '400' },
        ],
        caption: [
          '0.75rem',
          { lineHeight: '1.35', letterSpacing: '0.01em', fontWeight: '500' },
        ],
        micro: [
          '0.6875rem',
          { lineHeight: '1.25', letterSpacing: '0.015em', fontWeight: '500' },
        ],
      },

      borderRadius: {
        none: '0px',
        xs: '6px',
        sm: '10px',
        md: '14px',
        lg: '20px',
        xl: '24px',
        '2xl': '32px',
        '3xl': '40px',
        pill: '9999px',
        full: '9999px',
      },

      boxShadow: {
        xs: '0 1px 2px rgba(1, 5, 20, 0.04)',
        sm: '0 2px 8px -2px rgba(15, 45, 110, 0.06), 0 1px 3px rgba(1, 5, 20, 0.03)',
        card: '0 8px 28px -6px rgba(15, 45, 110, 0.06), 0 2px 6px -1px rgba(1, 5, 20, 0.03)',
        md: '0 8px 28px -6px rgba(15, 45, 110, 0.06), 0 2px 6px -1px rgba(1, 5, 20, 0.03)',
        'card-hover': '0 18px 42px -10px rgba(32, 118, 250, 0.14), 0 4px 12px -2px rgba(1, 5, 20, 0.05)',
        lg: '0 18px 42px -10px rgba(32, 118, 250, 0.14), 0 4px 12px -2px rgba(1, 5, 20, 0.05)',
        xl: '0 24px 56px -12px rgba(23, 78, 178, 0.16), 0 6px 18px -4px rgba(1, 5, 20, 0.05)',
        'cta-blue': '0 10px 24px -6px rgba(32, 118, 250, 0.45), inset 0 1px 1px rgba(255, 255, 255, 0.55)',
        'cta-blue-hover': '0 14px 30px -6px rgba(32, 118, 250, 0.55), inset 0 1px 1px rgba(255, 255, 255, 0.65)',
        'cta-obsidian': '0 10px 24px -6px rgba(1, 5, 20, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.14)',
        'hero-frame': '0 32px 80px -16px rgba(23, 78, 178, 0.18), 0 8px 24px -6px rgba(1, 5, 20, 0.06)',
        '2xl': '0 32px 80px -16px rgba(23, 78, 178, 0.18), 0 8px 24px -6px rgba(1, 5, 20, 0.06)',
        'floating-pill': '0 10px 30px -8px rgba(15, 45, 110, 0.08), 0 1px 3px rgba(1, 5, 20, 0.04)',
        modal: '0 36px 90px -16px rgba(15, 45, 110, 0.24), 0 12px 28px -8px rgba(1, 5, 20, 0.08)',
        focus: '0 0 0 3px rgba(32, 118, 250, 0.22)',
      },

      backgroundImage: {
        'hero-mesh':
          'radial-gradient(120% 80% at 15% 15%, rgba(168, 206, 255, 0.55) 0%, rgba(255, 255, 255, 0) 55%), radial-gradient(100% 80% at 85% 20%, rgba(154, 198, 255, 0.50) 0%, rgba(255, 255, 255, 0) 55%), linear-gradient(180deg, #E8F1FF 0%, #F5F9FF 52%, #FFFFFF 100%)',
        'feature-active':
          'linear-gradient(165deg, #2076FA 0%, #4D94FF 58%, #82B5FF 100%)',
        'cta-primary':
          'linear-gradient(180deg, #6EA8FF 0%, #2076FA 100%)',
        'cta-primary-hover':
          'linear-gradient(180deg, #5899FF 0%, #1763DB 100%)',
        'headline-fade':
          'linear-gradient(90deg, #6E7787 0%, #010514 22%, #010514 78%, #6E7787 100%)',
        'styleguide-blend':
          'linear-gradient(115deg, #2076FA 0%, #5599FF 40%, rgba(255, 255, 255, 0.94) 74%, #FFFFFF 100%)',
        'surface-sheen':
          'linear-gradient(180deg, rgba(255, 255, 255, 0.92) 0%, rgba(241, 246, 253, 0.65) 100%)',
        'chart-area':
          'linear-gradient(180deg, rgba(32, 118, 250, 0.24) 0%, rgba(32, 118, 250, 0) 100%)',
        'chart-bar-active':
          'linear-gradient(180deg, #2076FA 0%, #76AEFF 100%)',
        'footer-banner':
          'radial-gradient(90% 90% at 80% 20%, rgba(154, 198, 255, 0.45) 0%, rgba(255, 255, 255, 0) 60%), linear-gradient(135deg, #EEF4FC 0%, #F7FAFF 55%, #E8F1FF 100%)',
      },

      backdropBlur: {
        glass: '18px',
        'glass-heavy': '24px',
      },

      transitionTimingFunction: {
        spring: 'cubic-bezier(0.22, 1, 0.36, 1)',
        'out-quick': 'cubic-bezier(0.16, 1, 0.3, 1)',
        standard: 'cubic-bezier(0.2, 0, 0, 1)',
      },

      transitionDuration: {
        instant: '90ms',
        fast: '140ms',
        normal: '260ms',
        slow: '420ms',
      },

      maxWidth: {
        container: '1200px',
        'container-wide': '1320px',
        'container-narrow': '840px',
      },

      zIndex: {
        behind: '-1',
        base: '0',
        raised: '10',
        dropdown: '100',
        sticky: '200',
        topbar: '300',
        navbar: '400',
        drawer: '500',
        overlay: '600',
        modal: '700',
        popover: '800',
        toast: '900',
        tooltip: '1000',
      },
    },
  },
  plugins: [],
};

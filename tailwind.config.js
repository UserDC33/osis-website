/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // shadcn/ui tokens mapped to the site palette (dark mode via --c-* channels)
        border: 'rgb(var(--c-charcoal) / 0.15)',
        input: 'rgb(var(--c-charcoal) / 0.2)',
        ring: 'rgb(var(--c-osis) / 1)',
        background: 'rgb(var(--c-paper) / 1)',
        foreground: 'rgb(var(--c-charcoal) / 1)',
        primary: { DEFAULT: 'rgb(var(--c-osis) / 1)', foreground: 'rgb(36 36 36 / 1)' },
        secondary: { DEFAULT: 'rgb(var(--c-cream) / 1)', foreground: 'rgb(36 36 36 / 1)' },
        destructive: { DEFAULT: 'rgb(220 38 38 / 1)', foreground: 'rgb(255 253 245 / 1)' },
        muted: { DEFAULT: 'rgb(var(--c-sky) / 1)', foreground: 'rgb(var(--c-charcoal) / 0.6)' },
        accent: { DEFAULT: 'rgb(var(--c-sky) / 1)', foreground: 'rgb(var(--c-charcoal) / 1)' },
        popover: { DEFAULT: 'rgb(var(--c-paper) / 1)', foreground: 'rgb(var(--c-charcoal) / 1)' },
        card: { DEFAULT: 'rgb(var(--c-cream) / 1)', foreground: 'rgb(var(--c-charcoal) / 1)' },
        // Playful Editorial palette — channels live in index.css so both themes work
        cream: 'rgb(var(--c-cream) / <alpha-value>)',
        sky: 'rgb(var(--c-sky) / <alpha-value>)',
        osis: 'rgb(var(--c-osis) / <alpha-value>)',
        pink: 'rgb(var(--c-pink) / <alpha-value>)',
        yellow: 'rgb(var(--c-yellow) / <alpha-value>)',
        charcoal: 'rgb(var(--c-charcoal) / <alpha-value>)',
        // Semantic aliases
        paper: 'rgb(var(--c-paper) / <alpha-value>)',
        ink: 'rgb(var(--c-charcoal) / <alpha-value>)',
        orange: 'rgb(var(--c-osis) / <alpha-value>)',
        blush: 'rgb(var(--c-pink) / <alpha-value>)',
        butter: 'rgb(var(--c-yellow) / <alpha-value>)',
      },
      fontFamily: {
        // 4 Font Families: Archivo Black (display), Space Grotesk (sub-display/UI), DM Sans (body), Playfair Display (serif accent)
        display: ['Archivo Black', 'Space Grotesk', 'system-ui', 'sans-serif'],
        grotesk: ['Space Grotesk', 'DM Sans', 'system-ui', 'sans-serif'],
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
      fontSize: {
        // Clamp-based responsive scale
        hero: ['clamp(3rem, 9vw, 8.5rem)', { lineHeight: '0.92', letterSpacing: '-0.03em' }],
        'hero-sm': ['clamp(2.5rem, 7vw, 5.5rem)', { lineHeight: '0.95', letterSpacing: '-0.02em' }],
        section: ['clamp(2.25rem, 5vw, 4.5rem)', { lineHeight: '1.0', letterSpacing: '-0.02em' }],
        'section-sm': ['clamp(1.75rem, 3.5vw, 3rem)', { lineHeight: '1.05', letterSpacing: '-0.015em' }],
        card: ['clamp(1.25rem, 2.5vw, 1.75rem)', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        lead: ['clamp(1.125rem, 1.5vw, 1.375rem)', { lineHeight: '1.6' }],
        base: ['1rem', { lineHeight: '1.625' }],
        eyebrow: ['0.75rem', { lineHeight: '1.3', letterSpacing: '0.16em' }],
        micro: ['0.625rem', { lineHeight: '1.4', letterSpacing: '0.18em' }],
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
        26: '6.5rem',
        30: '7.5rem',
        128: '32rem',
      },
      borderRadius: {
        xs: '2px',
        'sticker': '9999px',      // pill buttons
        'card': '1.75rem',        // 28px - card sticker
        'card-sm': '1.25rem',     // 20px - small cards
        'frame': '1.5rem',        // 24px - media frames
      },
      boxShadow: {
        'hard': '4px 4px 0 0 #242424',
        'hard-lg': '6px 6px 0 0 #242424',
        'hard-sm': '2px 2px 0 0 #242424',
        'hard-orange': '4px 4px 0 0 #F4A51C',
        'hard-pink': '4px 4px 0 0 #F6C8D4',
        'hard-yellow': '4px 4px 0 0 #F5E7A2',
        'lift': '0 12px 24px -8px rgba(36,36,36,0.25)',
        'lift-lg': '0 20px 40px -12px rgba(36,36,36,0.3)',
      },
      animation: {
        marquee: 'marquee 24s linear infinite',
        'marquee-fast': 'marquee 18s linear infinite',
        'marquee-slow': 'marquee 32s linear infinite',
        float: 'float 7s ease-in-out infinite',
        'float-slow': 'float 10s ease-in-out infinite',
        'float-fast': 'float 5s ease-in-out infinite',
        'page-in': 'pageIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) both',
        'fade-in': 'fadeIn 0.4s ease-out both',
        'slide-up': 'slideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) both',
        'sticker-pop': 'stickerPop 0.3s cubic-bezier(0.16, 1, 0.3, 1) both',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '25%': { transform: 'translateY(-12px) rotate(2deg)' },
          '50%': { transform: 'translateY(0) rotate(0deg)' },
          '75%': { transform: 'translateY(8px) rotate(-1deg)' },
        },
        pageIn: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        stickerPop: {
          '0%': { transform: 'scale(0.8) rotate(-10deg)', opacity: '0' },
          '100%': { transform: 'scale(1) rotate(0deg)', opacity: '1' },
        },
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
      backgroundImage: {
        'grid-pattern': 'linear-gradient(rgba(36,36,36,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(36,36,36,0.04) 1px, transparent 1px)',
        'grid-pattern-dark': 'linear-gradient(rgba(255,253,245,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,253,245,0.06) 1px, transparent 1px)',
        'dot-pattern': 'radial-gradient(rgba(36,36,36,0.06) 1px, transparent 1px)',
        'hatch-pattern': 'repeating-linear-gradient(135deg, rgba(36,36,36,0.07) 0 1px, transparent 1px 11px)',
      },
      backgroundSize: {
        'grid': '40px 40px',
        'dot': '24px 24px',
      },
    },
  },
  plugins: [],
}

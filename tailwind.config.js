/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#FBF7EF',
        cream: '#FFFDF5',
        aqua: '#CFEAEC',
        osis: '#E98A22',
        blush: '#EFC9D2',
        butter: '#F0DDA6',
        ink: '#1F1E1B',
      },
      fontFamily: {
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'DM Sans', 'sans-serif'],
        grotesk: ['Space Grotesk', 'DM Sans', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
      fontSize: {
        hero: ['clamp(2.6rem, 7.4vw, 6.5rem)', { lineHeight: '0.92', letterSpacing: '-0.045em' }],
        section: ['clamp(1.75rem, 3.6vw, 3.1rem)', { lineHeight: '1.02', letterSpacing: '-0.03em' }],
        lead: ['clamp(1.05rem, 1.4vw, 1.3rem)', { lineHeight: '1.55' }],
        card: ['clamp(1.15rem, 1.6vw, 1.5rem)', { lineHeight: '1.2', letterSpacing: '-0.015em' }],
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
        128: '32rem',
      },
      borderRadius: {
        xs: '2px',
      },
      animation: {
        marquee: 'marquee 38s linear infinite',
        'page-in': 'pageIn 0.45s cubic-bezier(0.16, 1, 0.3, 1) both',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        pageIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
}

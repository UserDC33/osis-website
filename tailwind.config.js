/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FFFDF5',
        aqua: '#C9EEF0',
        osis: '#F4A51C',
        blush: '#F6C8D4',
        butter: '#F5E7A2',
        ink: '#242424',
      },
      fontFamily: {
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
        display: ['Archivo Black', 'DM Sans', 'sans-serif'],
        grotesk: ['Space Grotesk', 'DM Sans', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
      fontSize: {
        hero: ['clamp(2.9rem, 8.6vw, 8.25rem)', { lineHeight: '0.88', letterSpacing: '-0.035em' }],
        section: ['clamp(2rem, 5vw, 4.4rem)', { lineHeight: '0.94', letterSpacing: '-0.025em' }],
        card: ['clamp(1.15rem, 1.6vw, 1.6rem)', { lineHeight: '1.12', letterSpacing: '-0.01em' }],
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
        128: '32rem',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.75rem',
      },
      boxShadow: {
        hard: '6px 6px 0 0 #242424',
        'hard-sm': '3px 3px 0 0 #242424',
        'hard-lg': '10px 10px 0 0 #242424',
        'hard-cream': '6px 6px 0 0 #FFFDF5',
      },
      animation: {
        marquee: 'marquee 32s linear infinite',
        float: 'float 7s ease-in-out infinite',
        'float-slow': 'float 11s ease-in-out infinite',
        wiggle: 'wiggle 5s ease-in-out infinite',
        'spin-slow': 'spin 24s linear infinite',
        'page-in': 'pageIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) both',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0) rotate(var(--tilt, 0deg))' },
          '50%': { transform: 'translateY(-14px) rotate(var(--tilt, 0deg))' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        pageIn: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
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

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Midnight Obsidian + Editorial Cream Theme
        bg: {
          DEFAULT: '#0A0D14',
          surface: '#111520',
          elevated: '#171C2A',
          card: '#131722',
          cream: '#F4EFEA',
          creamCard: '#FFFFFF',
        },
        // Border system
        border: {
          subtle: '#1F2636',
          warm: '#2B3347',
          accent: 'rgba(249, 115, 22, 0.35)',
        },
        // Burnt Tangerine / Orange accent system
        orange: {
          50: '#FFF7ED',
          100: '#FFEDD5',
          200: '#FED7AA',
          300: '#FDBA74',
          400: '#FB923C',
          500: '#F97316',
          600: '#EA580C',
          700: '#C2410C',
          800: '#9A3412',
          900: '#7C2D12',
        },
        // Gold accent
        gold: {
          light: '#F3D08A',
          DEFAULT: '#D4A853',
          dark: '#B88A3A',
        },
        // Text system
        text: {
          primary: '#F4F4F6',
          secondary: '#A3ACBF',
          muted: '#6E7891',
          accent: '#F97316',
          ink: '#151821',
          inkMuted: '#575E6E',
        },
        // Semantic
        success: '#4ADE80',
        warning: '#FCD34D',
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
        heading: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        hand: ['Caveat', 'cursive'],
      },
      fontSize: {
        'display-xl': ['clamp(3rem, 5vw, 5rem)', { lineHeight: '1.0', letterSpacing: '-0.03em' }],
        'display-lg': ['clamp(2.4rem, 4vw, 4rem)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'display-md': ['clamp(1.8rem, 3vw, 2.8rem)', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'section-title': ['clamp(1.6rem, 2.5vw, 2.2rem)', { lineHeight: '1.15', letterSpacing: '-0.01em' }],
        'card-title': ['1.2rem', { lineHeight: '1.3', letterSpacing: '-0.01em' }],
        'body-lg': ['1.05rem', { lineHeight: '1.7' }],
        'body-md': ['0.95rem', { lineHeight: '1.65' }],
        'body-sm': ['0.875rem', { lineHeight: '1.6' }],
        'label': ['0.75rem', { lineHeight: '1.4', letterSpacing: '0.08em' }],
        'mono-sm': ['0.78rem', { lineHeight: '1.5' }],
        'mono-xs': ['0.72rem', { lineHeight: '1.4' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
        '34': '8.5rem',
        '38': '9.5rem',
      },
      borderRadius: {
        'xl2': '1rem',
        'xl3': '1.25rem',
        'xl4': '1.5rem',
      },
      boxShadow: {
        'card': '0 4px 24px rgba(0,0,0,0.4)',
        'card-hover': '0 12px 40px rgba(0,0,0,0.6)',
        'orange-glow': '0 0 30px rgba(232,98,42,0.15)',
        'orange-sm': '0 0 12px rgba(232,98,42,0.1)',
      },
      backgroundImage: {
        'orange-gradient': 'linear-gradient(135deg, #E8622A, #D4A853)',
        'warm-surface': 'linear-gradient(135deg, #1E1A16, #141210)',
        'subtle-grain': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E\")",
      },
      animation: {
        'fade-up': 'fadeUp 0.5s ease-out forwards',
        'fade-in': 'fadeIn 0.4s ease-out forwards',
        'pulse-dot': 'pulseDot 2s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        pulseDot: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(74, 222, 128, 0.4)' },
          '50%': { boxShadow: '0 0 0 6px rgba(74, 222, 128, 0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [],
}

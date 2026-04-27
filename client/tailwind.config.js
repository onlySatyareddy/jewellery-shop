/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./*.jsx",
    "./*.js",
    "./components/**/*.{js,jsx}",
    "./context/**/*.{js,jsx}",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Luxury Gold Palette
        gold: {
          50: '#FDF9F0',
          100: '#FAF3E0',
          200: '#F5E6C8',
          300: '#EDD5A0',
          400: '#D4AF37',  // Primary gold
          500: '#B8941F',
          600: '#9A7B1A',
          700: '#7C6215',
          800: '#5E4A10',
          900: '#3F310B',
        },
        // Premium Dark Palette
        luxury: {
          black: '#0B0B0C',      // Deep black background
          dark: '#121214',       // Card backgrounds
          darker: '#0A0A0B',     // Darker sections
          surface: '#1A1A1E',    // Elevated surfaces
          elevated: '#25252B',   // Higher elevation
        },
        // Legacy compatibility
        ivory: '#F5E6C8',
        onyx: {
          700: '#121214',
          800: '#0B0B0C',
          900: '#1A1A1E',
        },
      },
      fontFamily: {
        display: ['Playfair Display', 'Cinzel', 'serif'],
        sans: ['Inter', 'Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      fontSize: {
        // Luxury typography scale
        'hero': ['72px', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'hero-mobile': ['48px', { lineHeight: '1.1', letterSpacing: '-0.01em' }],
        'section': ['40px', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        'section-mobile': ['32px', { lineHeight: '1.2' }],
        'subsection': ['24px', { lineHeight: '1.3' }],
        'body-lg': ['18px', { lineHeight: '1.6' }],
        'body': ['16px', { lineHeight: '1.6' }],
        'label': ['13px', { lineHeight: '1.4', letterSpacing: '0.1em' }],
        'caption': ['12px', { lineHeight: '1.4' }],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'luxury-glow': 'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(212, 175, 55, 0.15), transparent)',
        'gold-shimmer': 'linear-gradient(135deg, #D4AF37 0%, #F5E6C8 50%, #D4AF37 100%)',
        'dark-depth': 'linear-gradient(180deg, #0B0B0C 0%, #121214 50%, #0B0B0C 100%)',
      },
      boxShadow: {
        'gold': '0 0 40px rgba(212, 175, 55, 0.15)',
        'gold-lg': '0 0 60px rgba(212, 175, 55, 0.2)',
        'luxury': '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
        'glass': '0 8px 32px rgba(0, 0, 0, 0.3)',
      },
      animation: {
        'spin-slow': 'spin 20s linear infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'shimmer': 'shimmer 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 4s ease-in-out infinite',
      },
      keyframes: {
        shimmer: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(212, 175, 55, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(212, 175, 55, 0.5)' },
        },
      },
      backdropBlur: {
        'xs': '2px',
      },
    },
  },
  plugins: [],
}

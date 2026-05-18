/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Terminal-green palette
        terminal: {
          50:  '#f0fbe8',
          100: '#d8f5c0',
          200: '#b0eb80',
          300: '#7fdb40',
          400: '#5ee527',   // ← the accent (#5ee527)
          500: '#46c218',
          600: '#339e0e',
          700: '#246b08',   // ← light-mode accent (AA-compliant)
          800: '#1d5707',
          900: '#123804',
          950: '#0d1410',   // ← bg-primary dark
        },
        // Dot-grid tint (driven by CSS var at runtime; this is a fallback reference)
        grid: {
          dot:  'rgba(94, 229, 39, 0.22)',
          line: 'rgba(94, 229, 39, 0.08)',
        },
      },
      fontFamily: {
        display: ['"Tektur"', 'system-ui', 'sans-serif'],
        mono:    ['"SUSE Mono"', 'monospace'],
        sans:    ['"SUSE Mono"', 'monospace'],
      },
      animation: {
        'breathe':      'breathe 6s ease-in-out infinite',
        'grid-pulse':   'gridPulse 8s ease-in-out infinite',
        'fade-in':      'fadeIn 0.4s ease-out forwards',
        'slide-in':     'slideIn 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'glow-pulse':   'glowPulse 3s ease-in-out infinite',
      },
      keyframes: {
        breathe: {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%':      { opacity: '1',   transform: 'scale(1.005)' },
        },
        gridPulse: {
          '0%, 100%': { opacity: '0.4' },
          '50%':      { opacity: '0.8' },
        },
        fadeIn: {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          from: { opacity: '0', transform: 'translateX(-12px)' },
          to:   { opacity: '1', transform: 'translateX(0)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 8px rgba(94, 229, 39, 0.2)' },
          '50%':      { boxShadow: '0 0 20px rgba(94, 229, 39, 0.6)' },
        },
      },
      backgroundImage: {
        'dot-grid': `radial-gradient(circle, rgba(94,229,39,0.35) 1px, transparent 1px)`,
        'dot-grid-sm': `radial-gradient(circle, rgba(94,229,39,0.2) 1px, transparent 1px)`,
      },
      backgroundSize: {
        'dot-24': '24px 24px',
        'dot-16': '16px 16px',
      },
    },
  },
  plugins: [],
}

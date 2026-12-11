/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './projects/*/src/**/*.{ts,html}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Manrope', 'sans-serif'],
        display: ['Playfair Display', 'serif'],
      },
      colors: {
        background: 'oklch(0.985 0.012 83)',
        foreground: 'oklch(0.23 0.022 50)',
        card: {
          DEFAULT: 'oklch(0.995 0.006 80)',
          foreground: 'oklch(0.23 0.022 50)',
        },
        popover: {
          DEFAULT: 'oklch(0.995 0.006 80)',
          foreground: 'oklch(0.23 0.022 50)',
        },
        primary: {
          DEFAULT: 'oklch(0.32 0.135 20)',
          foreground: 'oklch(0.97 0.018 82)',
        },
        secondary: {
          DEFAULT: 'oklch(0.91 0.045 80)',
          foreground: 'oklch(0.32 0.135 20)',
        },
        muted: {
          DEFAULT: 'oklch(0.945 0.018 78)',
          foreground: 'oklch(0.49 0.02 56)',
        },
        accent: {
          DEFAULT: 'oklch(0.86 0.035 78)',
          foreground: 'oklch(0.32 0.135 20)',
        },
        destructive: {
          DEFAULT: 'oklch(0.577 0.245 27.325)',
          foreground: 'oklch(0.984 0.003 247.858)',
        },
        border: 'oklch(0.86 0.024 75)',
        input: 'oklch(0.86 0.024 75)',
        ring: 'oklch(0.32 0.135 20)',
        xyraa: {
          burgundy: '#5F0819',
          cream: '#FAF7F2',
          gold: '#C4973A',
          warm: '#E8D5B0',
        },
      },
      borderRadius: {
        sm: 'calc(0.5rem - 4px)',
        md: 'calc(0.5rem - 2px)',
        lg: '0.5rem',
        xl: 'calc(0.5rem + 4px)',
        '2xl': 'calc(0.5rem + 8px)',
        '3xl': 'calc(0.5rem + 12px)',
        '4xl': 'calc(0.5rem + 16px)',
      },
    },
  },
  plugins: [],
};

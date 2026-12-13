/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        display: ['"Playfair Display"', 'Georgia', '"Times New Roman"', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        slate: {
          50: 'rgb(var(--slate-50-rgb) / <alpha-value>)',
          100: 'rgb(var(--slate-100-rgb) / <alpha-value>)',
          200: 'rgb(var(--slate-200-rgb) / <alpha-value>)',
          300: 'rgb(var(--slate-300-rgb) / <alpha-value>)',
          400: 'rgb(var(--slate-400-rgb) / <alpha-value>)',
          500: 'rgb(var(--slate-500-rgb) / <alpha-value>)',
          600: 'rgb(var(--slate-600-rgb) / <alpha-value>)',
          700: 'rgb(var(--slate-700-rgb) / <alpha-value>)',
          800: 'rgb(var(--slate-800-rgb) / <alpha-value>)',
          900: 'rgb(var(--slate-900-rgb) / <alpha-value>)',
          950: 'rgb(var(--slate-950-rgb) / <alpha-value>)',
        },
        sky: {
          50: 'rgb(var(--sky-50-rgb) / <alpha-value>)',
          100: 'rgb(var(--sky-100-rgb) / <alpha-value>)',
          400: 'rgb(var(--sky-400-rgb) / <alpha-value>)',
          500: 'rgb(var(--sky-500-rgb) / <alpha-value>)',
          600: 'rgb(var(--sky-600-rgb) / <alpha-value>)',
        },
        indigo: {
          400: 'rgb(var(--indigo-400-rgb) / <alpha-value>)',
          500: 'rgb(var(--indigo-500-rgb) / <alpha-value>)',
          600: 'rgb(var(--indigo-600-rgb) / <alpha-value>)',
        },
      },
    },
  },
  plugins: [],
};

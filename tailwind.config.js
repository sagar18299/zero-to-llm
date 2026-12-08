/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#0056D2',
        'on-primary': '#FFFFFF',
        'primary-container': '#EEF4FF',
        'on-primary-container': '#00419E',
        secondary: '#0E7A45',
        'on-secondary': '#FFFFFF',
        'secondary-container': '#E6F4ED',
        'on-secondary-container': '#0B6136',
        'emerald-complete': '#0E8A4E',
        'amber-note': '#FFFBEB',
        'amber-ink': '#92400E',
        'amber-border': '#FDE68A',
        surface: '#F5F7FA',
        'surface-container-lowest': '#FFFFFF',
        'surface-container-low': '#F0F4F8',
        'surface-container': '#E5EAF0',
        'surface-container-high': '#DCE3EC',
        'on-surface': '#0D0D0D',
        'on-surface-variant': '#27303A',
        outline: '#475569',
        'outline-variant': '#D9E1E8',
      },
      fontFamily: {
        sans: ['"Source Sans 3"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"Source Code Pro"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
};

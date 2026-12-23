/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: 'var(--brand-primary)',
          'primary-mid': 'var(--brand-primary-mid)',
          'primary-dark': 'var(--brand-primary-dark)',
          'primary-soft': 'var(--brand-primary-soft)',
          surface: 'var(--brand-surface)',
          'surface-alt': 'var(--brand-surface-alt)',
          charcoal: 'var(--brand-charcoal)',
          'charcoal-soft': 'var(--brand-charcoal-soft)',
          muted: 'var(--brand-muted)',
          accent: 'var(--brand-accent)',
          'accent-hover': 'var(--brand-accent-hover)',
          'accent-soft': 'var(--brand-accent-soft)',
          border: 'var(--brand-border)',
        },
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'Cambria', 'Times New Roman', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        editorial: '0 20px 50px -24px rgba(22, 58, 44, 0.16)',
        card: '0 10px 30px -18px rgba(27, 30, 28, 0.18)',
        elevated: '0 24px 60px -20px rgba(22, 58, 44, 0.25)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
};

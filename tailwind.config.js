/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'nav-bg': '#fafafa',
        'nav-dark': '#171713',
        'nav-cream': '#f4f1ea',
        'nav-sand': '#cec3b4',
        'nav-muted': '#655e53',
        'nav-warm': '#817767',
        'nav-gold': '#987000',
        'nav-gold-light': '#e8b015',
        'nav-card': '#efe8df',
        'nav-card-inner': '#efe7df',
        'nav-border': '#4a4a4a',
        'nav-gray': '#999',
        'nav-near-black': '#0b0b0b',
        'nav-mid-gray': '#696969',
      },
      fontFamily: {
        'sans': ['"Instrument Sans"', 'sans-serif'],
        'serif': ['"Instrument Serif"', 'serif'],
        'instrument-sans': ['"Instrument Sans"', 'sans-serif'],
        'instrument-serif': ['"Instrument Serif"', 'serif'],
        'manrope': ['"Manrope"', 'sans-serif'],
      },
      borderRadius: {
        'pill': '64px',
        'card': '16px',
        'banner': '32px',
        'btn': '56px',
        'input': '4px',
      },
      spacing: {
        'section-pad': '128px',
      },
    },
  },
  plugins: [],
}

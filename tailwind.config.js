/** @type {import('tailwindcss').Config} */
// Identité « Majorelle et cacao » : bleu Majorelle pour l'accent,
// cacao et sable repris de la photo de profil.
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        cream: '#F6F3EE',        // papier, fond clair
        sand: '#E7DCCD',         // surfaces claires
        mint: '#E7DCCD',         // ancien nom, conservé pour les composants existants
        accent: '#2D3FD3',       // bleu Majorelle
        caramel: '#94633F',
        'caramel-light': '#D3A47C',
        dark: '#2A1914',         // cacao, encre
        parchment: '#EFE7DC',    // texte en mode sombre
        'dark-bg': '#16100D',
        'dark-card': '#211814',
        'dark-surface': '#2C211C',
        'dark-accent': '#8E9BFF',
        'dark-mint': '#D3A47C',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque Variable"', 'system-ui', 'sans-serif'],
        heading: ['"Bricolage Grotesque Variable"', 'system-ui', 'sans-serif'],
        body: ['"Bricolage Grotesque Variable"', 'system-ui', 'sans-serif'],
        arabic: ['"Reem Kufi"', '"Noto Kufi Arabic"', 'serif'],
      },
    },
  },
  plugins: [],
};

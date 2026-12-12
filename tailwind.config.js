/** @type {import('tailwindcss').Config} */
// Identité « Doux et élégant » : rose poudré, lavande, encre prune.
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        cream: '#FBF6F4',        // fond, blanc rosé
        sand: '#F4E7EC',         // surfaces rose très pâle
        mint: '#F4E7EC',         // ancien nom, conservé pour les composants existants
        rose: '#EBC3CF',         // rose poudré (décor)
        lavande: '#DCD3F3',      // lavande (décor)
        accent: '#A8456A',       // rose profond (liens, boutons)
        caramel: '#6B5CA5',      // prune lavande (accent secondaire)
        'caramel-light': '#C3B6F0',
        dark: '#2E2433',         // encre prune
        parchment: '#F3ECEF',    // texte en mode sombre
        'dark-bg': '#1C1620',
        'dark-card': '#261E2B',
        'dark-surface': '#33283A',
        'dark-accent': '#F2A7BF',
        'dark-mint': '#C3B6F0',
      },
      fontFamily: {
        display: ['"Fraunces Variable"', 'Georgia', 'serif'],
        heading: ['"Fraunces Variable"', 'Georgia', 'serif'],
        body: ['"Figtree Variable"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        doux: '0 1px 2px rgba(46,36,51,0.04), 0 12px 32px -12px rgba(168,69,106,0.18)',
      },
    },
  },
  plugins: [],
};

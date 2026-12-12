import { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { navLinks, personalInfo } from '../data';

export default function Navbar({ isDark, toggleTheme }) {
  const [ouvert, setOuvert] = useState(false);
  const [defile, setDefile] = useState(false);
  const [actif, setActif] = useState('hero');

  useEffect(() => {
    const surDefilement = () => {
      setDefile(window.scrollY > 20);
      const ids = navLinks.map((l) => l.href.slice(1));
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el && el.getBoundingClientRect().top <= 160) {
          setActif(ids[i]);
          break;
        }
      }
    };
    surDefilement();
    window.addEventListener('scroll', surDefilement, { passive: true });
    return () => window.removeEventListener('scroll', surDefilement);
  }, []);

  const liens = navLinks.filter((l) => l.href !== '#hero');

  const boutonTheme = (
    <button
      type="button"
      onClick={toggleTheme}
      className="p-2.5 rounded-full text-dark/75 dark:text-parchment/75 hover:bg-dark/5 dark:hover:bg-parchment/10 transition-colors"
      aria-label={isDark ? 'Passer en mode clair' : 'Passer en mode sombre'}
    >
      {isDark ? <Sun size={19} /> : <Moon size={19} />}
    </button>
  );

  return (
    <nav
      aria-label="Navigation principale"
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        defile || ouvert
          ? 'bg-cream/90 dark:bg-dark-bg/90 backdrop-blur-md border-b border-dark/10 dark:border-parchment/10'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 md:h-[72px] flex items-center justify-between">
        <a href="#hero" className="font-display font-bold text-lg tracking-[-0.02em] text-dark dark:text-parchment" onClick={() => setOuvert(false)}>
          {personalInfo.name}
        </a>

        <div className="hidden lg:flex items-center gap-1">
          {liens.map((l) => {
            const estActif = actif === l.href.slice(1);
            return (
              <a
                key={l.href}
                href={l.href}
                aria-current={estActif ? 'true' : undefined}
                className={`px-3 py-2 text-[15px] font-medium transition-colors ${
                  estActif
                    ? 'text-accent dark:text-dark-accent'
                    : 'text-dark/70 dark:text-parchment/65 hover:text-dark dark:hover:text-parchment'
                }`}
              >
                {l.label}
              </a>
            );
          })}
          <span className="ml-2">{boutonTheme}</span>
        </div>

        <div className="flex lg:hidden items-center gap-1">
          {boutonTheme}
          <button
            type="button"
            onClick={() => setOuvert((o) => !o)}
            className="p-2.5 rounded-full text-dark dark:text-parchment hover:bg-dark/5 dark:hover:bg-parchment/10"
            aria-label={ouvert ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={ouvert}
            aria-controls="menu-mobile"
          >
            {ouvert ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {ouvert && (
        <div id="menu-mobile" className="lg:hidden border-t border-dark/10 dark:border-parchment/10 px-5 pb-5 pt-2">
          {liens.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOuvert(false)}
              className={`block py-3 font-display text-2xl font-semibold tracking-[-0.02em] ${
                actif === l.href.slice(1) ? 'text-accent dark:text-dark-accent' : 'text-dark dark:text-parchment'
              }`}
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}

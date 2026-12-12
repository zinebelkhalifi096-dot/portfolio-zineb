import { personalInfo } from '../data';

export default function Footer() {
  return (
    <footer role="contentinfo">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 pb-10 flex flex-wrap items-center justify-between gap-4 text-sm text-dark/60 dark:text-parchment/55">
        <p>
          © {new Date().getFullYear()} <span className="font-display italic text-base text-dark dark:text-parchment">{personalInfo.name}</span>
        </p>
        <a href="#hero" className="px-4 py-2 rounded-full hover:bg-white dark:hover:bg-dark-card hover:text-accent dark:hover:text-dark-accent transition-colors">
          Retour en haut
        </a>
      </div>
    </footer>
  );
}

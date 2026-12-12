import { personalInfo } from '../data';

export default function Footer() {
  return (
    <footer className="bg-dark dark:bg-dark-card text-parchment/60 border-t border-parchment/10" role="contentinfo">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 flex flex-wrap items-center justify-between gap-4 text-sm">
        <p>
          © {new Date().getFullYear()} {personalInfo.name}
          <span lang="ar" dir="rtl" className="font-arabic ml-3 text-caramel-light">{personalInfo.nameArabic}</span>
        </p>
        <a href="#hero" className="hover:text-dark-accent">Retour en haut</a>
      </div>
    </footer>
  );
}

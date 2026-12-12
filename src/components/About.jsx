import { aboutText, keyFigures, projects } from '../data';
import Section from './Section';

export default function About() {
  // Le nombre de projets suit automatiquement la liste des projets.
  const chiffres = keyFigures.map((f) =>
    f.number === 'projets' ? { ...f, number: String(projects.length) } : f
  );

  return (
    <Section id="about" title="À propos">
      <p className="font-display text-[clamp(1.3rem,2.3vw,1.8rem)] leading-[1.45] tracking-[-0.012em] text-dark dark:text-parchment max-w-[44ch]">
        {aboutText}
      </p>

      <dl className="mt-14 grid grid-cols-3 gap-6 max-w-xl">
        {chiffres.map((f) => (
          <div key={f.label} className="border-t-2 border-accent dark:border-dark-accent pt-4">
            <dt className="sr-only">{f.label}</dt>
            <dd className="font-display font-bold text-[clamp(2.4rem,5vw,3.5rem)] leading-none tracking-[-0.04em] text-accent dark:text-dark-accent">
              {f.number}
            </dd>
            <dd className="mt-2 text-sm text-dark/70 dark:text-parchment/65" aria-hidden="true">
              {f.label}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

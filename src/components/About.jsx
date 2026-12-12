import { aboutText, keyFigures, projects } from '../data';
import Section from './Section';

export default function About() {
  // Le nombre de projets suit automatiquement la liste des projets.
  const chiffres = keyFigures.map((f) =>
    f.number === 'projets' ? { ...f, number: String(projects.length) } : f
  );

  return (
    <Section id="about" title="À propos">
      <div className="grid md:grid-cols-[1.6fr_1fr] gap-6">
        <div className="rounded-[28px] bg-white dark:bg-dark-card p-8 md:p-10 shadow-doux">
          <p className="font-display font-light text-[clamp(1.3rem,2.2vw,1.65rem)] leading-[1.55] text-dark dark:text-parchment">
            {aboutText}
          </p>
        </div>
        <dl className="grid grid-cols-3 md:grid-cols-1 gap-4">
          {chiffres.map((f, i) => (
            <div
              key={f.label}
              className={`rounded-[24px] p-5 md:p-6 flex flex-col justify-center ${
                i % 2 === 0 ? 'bg-sand dark:bg-dark-surface' : 'bg-lavande/70 dark:bg-[#2F2845]'
              }`}
            >
              <dt className="order-2 mt-1 text-sm text-dark/70 dark:text-parchment/65">{f.label}</dt>
              <dd className="order-1 font-display font-light text-[clamp(2.2rem,4.5vw,3rem)] leading-none text-accent dark:text-dark-accent">
                {f.number}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}

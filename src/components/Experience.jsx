import { experiences } from '../data';
import Section from './Section';

export default function Experience() {
  return (
    <Section id="experience" title="Expérience" intro="Mes stages, du plus récent au plus ancien.">
      <ol className="space-y-6">
        {experiences.map((exp) => (
          <li key={exp.title + exp.company} className="rounded-[28px] bg-white dark:bg-dark-card p-7 md:p-9 shadow-doux">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
              <h3 className="font-display text-2xl md:text-[1.9rem] text-dark dark:text-parchment">{exp.title}</h3>
              <p className="text-sm font-medium text-dark/60 dark:text-parchment/60">
                {exp.period} · {exp.duration}
              </p>
            </div>
            <p className="mt-1.5 font-medium text-accent dark:text-dark-accent">
              {exp.company}, {exp.location}
            </p>
            <ul className="mt-5 space-y-2.5 max-w-[65ch]">
              {exp.description.map((d) => (
                <li key={d} className="relative pl-6 leading-relaxed text-dark/80 dark:text-parchment/75">
                  <span aria-hidden="true" className="absolute left-0 top-[0.55em] w-2.5 h-2.5 rounded-full bg-rose dark:bg-[#5A3446]" />
                  {d}
                </li>
              ))}
            </ul>
            {exp.tags?.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-2">
                {exp.tags.map((t) => (
                  <li key={t} className="px-3 py-1 rounded-full bg-sand dark:bg-dark-surface text-sm text-dark/80 dark:text-parchment/80">{t}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </Section>
  );
}

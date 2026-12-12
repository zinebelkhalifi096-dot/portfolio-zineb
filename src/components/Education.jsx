import { education } from '../data';
import Section from './Section';

export default function Education() {
  return (
    <Section id="education" title="Formation">
      <ul className="space-y-6">
        {education.map((ed) => (
          <li key={ed.degree} className="rounded-[28px] bg-white dark:bg-dark-card p-7 md:p-9 shadow-doux">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
              <h3 className="font-display text-2xl md:text-[1.9rem] leading-tight text-dark dark:text-parchment max-w-[32ch]">
                {ed.degree}
              </h3>
              <p className="text-sm font-medium text-dark/60 dark:text-parchment/60">{ed.period}</p>
            </div>
            <p className="mt-1.5 font-medium text-accent dark:text-dark-accent">{ed.school}</p>
            {ed.description && (
              <p className="mt-4 leading-relaxed text-dark/80 dark:text-parchment/75 max-w-[65ch]">{ed.description}</p>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}

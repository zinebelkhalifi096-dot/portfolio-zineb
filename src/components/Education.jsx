import { education } from '../data';
import Section from './Section';

export default function Education() {
  return (
    <Section id="education" title="Formation">
      <ul className="space-y-12">
        {education.map((ed) => (
          <li key={ed.degree} className="grid sm:grid-cols-[150px_1fr] gap-3 sm:gap-8">
            <p className="text-sm font-semibold text-dark dark:text-parchment sm:pt-2">{ed.period}</p>
            <div>
              <h3 className="font-display font-bold text-2xl md:text-[1.75rem] tracking-[-0.025em] leading-tight text-dark dark:text-parchment max-w-[30ch]">
                {ed.degree}
              </h3>
              <p className="mt-1 font-medium text-accent dark:text-dark-accent">{ed.school}</p>
              {ed.description && (
                <p className="mt-4 leading-relaxed text-dark/80 dark:text-parchment/75 max-w-[62ch]">
                  {ed.description}
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

import { experiences } from '../data';
import Section from './Section';

export default function Experience() {
  return (
    <Section id="experience" title="Expérience" intro="Mes stages, du plus récent au plus ancien.">
      <ol className="space-y-16">
        {experiences.map((exp) => (
          <li key={exp.title + exp.company} className="grid sm:grid-cols-[150px_1fr] gap-3 sm:gap-8">
            <div className="text-sm sm:pt-2">
              <p className="font-semibold text-dark dark:text-parchment">{exp.period}</p>
              <p className="text-dark/60 dark:text-parchment/55">{exp.duration}</p>
            </div>
            <div>
              <h3 className="font-display font-bold text-2xl md:text-[1.75rem] tracking-[-0.025em] text-dark dark:text-parchment">
                {exp.title}
              </h3>
              <p className="mt-1 font-medium text-accent dark:text-dark-accent">
                {exp.company}, {exp.location}
              </p>
              <ul className="mt-5 space-y-2.5 max-w-[62ch]">
                {exp.description.map((d) => (
                  <li key={d} className="relative pl-5 leading-relaxed text-dark/80 dark:text-parchment/75">
                    <span aria-hidden="true" className="absolute left-0 top-[0.7em] w-2.5 h-[2px] bg-caramel dark:bg-caramel-light" />
                    {d}
                  </li>
                ))}
              </ul>
              {exp.tags?.length > 0 && (
                <p className="mt-5 text-sm text-dark/60 dark:text-parchment/55">
                  {exp.tags.join(', ')}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

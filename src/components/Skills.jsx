import { skillCategories } from '../data';
import Section from './Section';

export default function Skills() {
  return (
    <Section
      id="skills"
      title="Compétences"
      intro="Les langages, frameworks et outils que j'ai utilisés en stage et en projet."
    >
      <dl className="border-t border-dark/15 dark:border-parchment/15">
        {skillCategories.map((cat) => {
          const langues = cat.title === 'Langues';
          return (
            <div
              key={cat.title}
              className="grid sm:grid-cols-[210px_1fr] gap-3 sm:gap-8 py-6 border-b border-dark/15 dark:border-parchment/15"
            >
              <dt className="font-display font-semibold text-lg text-dark dark:text-parchment">
                {cat.title}
              </dt>
              <dd>
                <ul className="flex flex-wrap gap-2">
                  {cat.skills.map((s) =>
                    langues ? (
                      <li key={s.name} className="px-3 py-1.5 rounded-md bg-sand/70 dark:bg-dark-surface text-[15px] text-dark dark:text-parchment">
                        {s.name}
                        <span className="text-dark/60 dark:text-parchment/55"> ({s.level.toLowerCase()})</span>
                      </li>
                    ) : (
                      <li key={s} className="px-3 py-1.5 rounded-md bg-sand/70 dark:bg-dark-surface text-[15px] text-dark dark:text-parchment">
                        {s}
                      </li>
                    )
                  )}
                </ul>
              </dd>
            </div>
          );
        })}
      </dl>
    </Section>
  );
}

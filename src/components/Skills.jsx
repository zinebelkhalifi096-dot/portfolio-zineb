import { skillCategories } from '../data';
import Section from './Section';

export default function Skills() {
  return (
    <Section
      id="skills"
      title="Compétences"
      intro="Les langages, frameworks et outils que j'ai utilisés en stage et en projet."
    >
      <div className="grid sm:grid-cols-2 gap-5">
        {skillCategories.map((cat) => {
          const langues = cat.title === 'Langues';
          return (
            <div key={cat.title} className="rounded-[24px] bg-white dark:bg-dark-card p-6 md:p-7 shadow-doux">
              <h3 className="font-display text-xl text-dark dark:text-parchment">{cat.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {cat.skills.map((s) =>
                  langues ? (
                    <li key={s.name} className="px-3.5 py-1.5 rounded-full bg-lavande/60 dark:bg-[#2F2845] text-[15px] text-dark dark:text-parchment">
                      {s.name}
                      <span className="text-dark/60 dark:text-parchment/60"> · {s.level.toLowerCase()}</span>
                    </li>
                  ) : (
                    <li key={s} className="px-3.5 py-1.5 rounded-full bg-sand dark:bg-dark-surface text-[15px] text-dark dark:text-parchment">
                      {s}
                    </li>
                  )
                )}
              </ul>
            </div>
          );
        })}
      </div>
    </Section>
  );
}

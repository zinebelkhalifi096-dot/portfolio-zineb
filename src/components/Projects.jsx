import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink, FolderGit2 } from 'lucide-react';
import { projects, projectCategories } from '../data';
import ProjectModal from './ProjectModal';
import Section from './Section';

const dansCategorie = (p, cat) =>
  cat === 'Tous' || p.category === cat || p.secondaryCategory === cat;

export default function Projects() {
  const [filtre, setFiltre] = useState('Tous');
  const [ouvert, setOuvert] = useState(null);

  const liste = projects.filter((p) => dansCategorie(p, filtre));

  return (
    <Section
      id="projects"
      title="Projets"
      intro="Stages, projets d'école et projets personnels. Cliquez sur un projet pour voir ses captures d'écran."
    >
      {/* Filtres */}
      <div role="group" aria-label="Filtrer les projets" className="flex flex-wrap gap-2 mb-10">
        {projectCategories.map((cat) => {
          const actif = filtre === cat;
          const n = projects.filter((p) => dansCategorie(p, cat)).length;
          return (
            <button
              key={cat}
              type="button"
              aria-pressed={actif}
              onClick={() => setFiltre(cat)}
              className={`px-5 py-2 rounded-full text-[15px] font-medium transition-colors ${
                actif
                  ? 'bg-accent text-white shadow-doux'
                  : 'bg-white dark:bg-dark-card text-dark/70 dark:text-parchment/70 hover:text-accent dark:hover:text-dark-accent'
              }`}
            >
              {cat}
              <span className="ml-1.5 text-sm opacity-70">{n}</span>
            </button>
          );
        })}
      </div>

      {/* Liste */}
      <motion.div layout className="grid sm:grid-cols-2 gap-6">
        <AnimatePresence mode="popLayout" initial={false}>
          {liste.map((p) => {
            const couverture = p.images?.[0];
            const nb = p.images?.length || 0;
            const resume = p.shortDescription || p.summary || '';
            const categories = [p.category, p.secondaryCategory].filter(Boolean).join(' et ');
            const lienCode = p.github?.trim();
            const lienDemo = p.demo?.trim();

            return (
              <motion.article
                key={p.title}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="min-w-0 rounded-[28px] bg-white dark:bg-dark-card p-4 pb-6 shadow-doux flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setOuvert(p)}
                  aria-label={`Voir les détails du projet ${p.title}`}
                  className="group block w-full text-left"
                >
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] bg-sand dark:bg-dark-surface">
                    {couverture ? (
                      <img
                        src={couverture.src}
                        alt={couverture.alt || p.title}
                        loading="lazy"
                        className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <FolderGit2 size={40} className="text-dark/30 dark:text-parchment/30" aria-hidden="true" />
                      </div>
                    )}
                  </div>

                  <div className="px-3 mt-5 flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-[1.6rem] leading-tight text-dark dark:text-parchment group-hover:text-accent dark:group-hover:text-dark-accent transition-colors">
                      {p.title}
                    </h3>
                    <span className="shrink-0 px-3 py-1 rounded-full bg-lavande/60 dark:bg-[#2F2845] text-xs font-medium text-caramel dark:text-caramel-light">{categories}</span>
                  </div>
                  {p.badge && (
                    <p className="px-3 mt-1 text-sm font-medium text-accent dark:text-dark-accent">{p.badge}</p>
                  )}
                  <p className="px-3 mt-2 leading-relaxed text-dark/75 dark:text-parchment/70 line-clamp-3">{resume}</p>
                  {p.tags?.length > 0 && (
                    <p className="px-3 mt-3 text-sm text-dark/55 dark:text-parchment/50">{p.tags.slice(0, 6).join(', ')}</p>
                  )}
                </button>

                <div className="px-3 mt-auto pt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold">
                  <button
                    type="button"
                    onClick={() => setOuvert(p)}
                    className="px-4 py-2 rounded-full bg-sand dark:bg-dark-surface text-accent dark:text-dark-accent hover:bg-rose/60 dark:hover:bg-[#5A3446] transition-colors"
                  >
                    {nb > 0 ? `Voir les ${nb} captures` : 'Voir le projet'}
                  </button>
                  {lienCode && (
                    <a href={lienCode} target="_blank" rel="noopener noreferrer" aria-label={`Code source de ${p.title}`} className="inline-flex items-center gap-1.5 text-dark/70 dark:text-parchment/65 hover:text-accent dark:hover:text-dark-accent">
                      <Github size={15} aria-hidden="true" /> Code
                    </a>
                  )}
                  {lienDemo && (
                    <a href={lienDemo} target="_blank" rel="noopener noreferrer" aria-label={`Démo en ligne de ${p.title}`} className="inline-flex items-center gap-1.5 text-dark/70 dark:text-parchment/65 hover:text-accent dark:hover:text-dark-accent">
                      <ExternalLink size={15} aria-hidden="true" /> Démo
                    </a>
                  )}
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {ouvert && <ProjectModal project={ouvert} onClose={() => setOuvert(null)} />}
      </AnimatePresence>
    </Section>
  );
}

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
      <div role="group" aria-label="Filtrer les projets" className="flex flex-wrap gap-x-7 gap-y-2 mb-12 border-b border-dark/15 dark:border-parchment/15">
        {projectCategories.map((cat) => {
          const actif = filtre === cat;
          const n = projects.filter((p) => dansCategorie(p, cat)).length;
          return (
            <button
              key={cat}
              type="button"
              aria-pressed={actif}
              onClick={() => setFiltre(cat)}
              className={`-mb-px pb-3 pt-1 border-b-2 text-[15px] font-medium transition-colors ${
                actif
                  ? 'border-accent text-accent dark:border-dark-accent dark:text-dark-accent'
                  : 'border-transparent text-dark/60 dark:text-parchment/55 hover:text-dark dark:hover:text-parchment'
              }`}
            >
              {cat}
              <span className="ml-1.5 text-sm opacity-70">{n}</span>
            </button>
          );
        })}
      </div>

      {/* Liste */}
      <motion.div layout className="grid sm:grid-cols-2 gap-x-10 gap-y-16">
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
                className="min-w-0"
              >
                <button
                  type="button"
                  onClick={() => setOuvert(p)}
                  aria-label={`Voir les détails du projet ${p.title}`}
                  className="group block w-full text-left"
                >
                  <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-sand dark:bg-dark-surface ring-1 ring-dark/10 dark:ring-parchment/10">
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

                  <div className="mt-5 flex items-baseline justify-between gap-4">
                    <h3 className="font-display font-bold text-2xl tracking-[-0.025em] text-dark dark:text-parchment group-hover:text-accent dark:group-hover:text-dark-accent transition-colors">
                      {p.title}
                    </h3>
                    <span className="shrink-0 text-sm text-dark/55 dark:text-parchment/50">{categories}</span>
                  </div>
                  {p.badge && (
                    <p className="mt-1 text-sm font-medium text-caramel dark:text-caramel-light">{p.badge}</p>
                  )}
                  <p className="mt-2 leading-relaxed text-dark/75 dark:text-parchment/70 line-clamp-3">{resume}</p>
                  {p.tags?.length > 0 && (
                    <p className="mt-3 text-sm text-dark/55 dark:text-parchment/50">{p.tags.slice(0, 6).join(', ')}</p>
                  )}
                </button>

                <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold">
                  <button
                    type="button"
                    onClick={() => setOuvert(p)}
                    className="text-accent dark:text-dark-accent underline decoration-2 underline-offset-4 decoration-accent/30 hover:decoration-accent dark:decoration-dark-accent/40"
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

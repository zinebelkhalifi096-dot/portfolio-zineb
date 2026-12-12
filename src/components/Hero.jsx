import { motion, useReducedMotion } from 'framer-motion';
import { Download, Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '../data';

const EASE = [0.22, 1, 0.36, 1];

export default function Hero() {
  const reduce = useReducedMotion();
  // Une seule séquence d'arrivée, douce : la photo puis le texte.
  const apparition = (delay) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, delay, ease: EASE },
        };

  return (
    <section id="hero" aria-label="Présentation" className="pt-32 md:pt-40 pb-16 md:pb-24">
      <div className="max-w-3xl mx-auto px-5 sm:px-8 text-center">
        <motion.div {...apparition(0)} className="relative mx-auto w-52 h-52 sm:w-60 sm:h-60">
          <div aria-hidden="true" className="halo absolute -inset-10 sm:-inset-12 rounded-full" />
          <img
            src={personalInfo.profilePhoto}
            alt={`Portrait de ${personalInfo.name}`}
            width="640"
            height="640"
            className="relative w-full h-full rounded-full object-cover bg-white ring-[6px] ring-white dark:ring-dark-card shadow-doux"
          />
        </motion.div>

        <motion.p
          {...apparition(0.15)}
          className="mt-14 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 dark:bg-dark-card text-sm font-medium text-dark/75 dark:text-parchment/75 shadow-doux"
        >
          <span aria-hidden="true" className="w-2 h-2 rounded-full bg-emerald-500" />
          {personalInfo.stageInfo}
        </motion.p>

        <motion.h1
          {...apparition(0.25)}
          className="mt-6 font-display font-light text-[clamp(3rem,8.5vw,5.5rem)] leading-[1] tracking-[-0.025em] text-dark dark:text-parchment"
        >
          {personalInfo.name}
        </motion.h1>

        <motion.p
          {...apparition(0.35)}
          className="mt-6 mx-auto max-w-xl text-lg md:text-xl leading-relaxed text-dark/70 dark:text-parchment/70"
        >
          {personalInfo.intro}
        </motion.p>

        <motion.div {...apparition(0.45)} className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#projects"
            className="inline-flex items-center px-7 py-3.5 rounded-full bg-accent text-white font-semibold shadow-doux hover:bg-[#8E3558] transition-colors"
          >
            Voir mes projets
          </a>
          <a
            href={personalInfo.cvPath}
            download
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white dark:bg-dark-card text-dark dark:text-parchment font-semibold shadow-doux hover:text-accent dark:hover:text-dark-accent transition-colors"
          >
            <Download size={18} aria-hidden="true" />
            Télécharger mon CV
          </a>
        </motion.div>

        <motion.div {...apparition(0.55)} className="mt-8 flex justify-center gap-2">
          {[
            { href: personalInfo.github, label: 'GitHub', Icon: Github, ext: true },
            { href: personalInfo.linkedin, label: 'LinkedIn', Icon: Linkedin, ext: true },
            { href: `mailto:${personalInfo.email}`, label: 'E-mail', Icon: Mail },
          ].map(({ href, label, Icon, ext }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="p-3 rounded-full text-dark/60 dark:text-parchment/60 hover:text-accent dark:hover:text-dark-accent hover:bg-white dark:hover:bg-dark-card transition-colors"
            >
              <Icon size={20} />
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

import { motion, useReducedMotion } from 'framer-motion';
import { Download, Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '../data';

const EASE = [0.22, 1, 0.36, 1];

export default function Hero() {
  const reduce = useReducedMotion();
  // Une seule séquence d'arrivée : le texte monte, l'arche se dresse, la photo apparaît.
  const rise = (delay) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 28 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease: EASE },
        };

  const [prenom, ...reste] = personalInfo.name.split(' ');

  return (
    <section id="hero" aria-label="Présentation" className="relative pt-28 md:pt-36 pb-0 overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 grid md:grid-cols-[1.2fr_1fr] gap-10 md:gap-6 items-end">
        {/* Texte */}
        <div className="pb-2 md:pb-24">
          <motion.p
            {...rise(0.05)}
            className="flex items-center gap-2.5 text-sm font-medium text-dark/70 dark:text-parchment/70 mb-8"
          >
            <span className="relative flex w-2.5 h-2.5" aria-hidden="true">
              <span className="absolute inset-0 rounded-full bg-emerald-500 opacity-60 animate-ping" />
              <span className="relative w-2.5 h-2.5 rounded-full bg-emerald-500" />
            </span>
            {personalInfo.stageInfo}
          </motion.p>

          <motion.h1
            {...rise(0.12)}
            className="font-display font-extrabold text-dark dark:text-parchment leading-[0.86] tracking-[-0.045em] text-[clamp(3.6rem,10.5vw,8.75rem)]"
            style={{ fontVariationSettings: '"wdth" 88' }}
          >
            {prenom}{' '}
            <br />
            {reste.join(' ')}
          </motion.h1>

          <motion.p
            {...rise(0.2)}
            lang="ar"
            dir="rtl"
            className="inline-block mt-5 font-arabic font-medium text-caramel dark:text-caramel-light text-[clamp(1.9rem,3.8vw,2.9rem)] leading-none"
          >
            {personalInfo.nameArabic}
          </motion.p>

          <motion.p
            {...rise(0.28)}
            className="mt-8 max-w-[34rem] text-lg md:text-xl leading-relaxed text-dark/80 dark:text-parchment/80"
          >
            {personalInfo.intro}
          </motion.p>

          <motion.div {...rise(0.36)} className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center px-6 py-3.5 rounded-full bg-accent text-white font-semibold hover:bg-[#2232B5] transition-colors"
            >
              Voir mes projets
            </a>
            <a
              href={personalInfo.cvPath}
              download
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border-2 border-dark/80 dark:border-parchment/70 text-dark dark:text-parchment font-semibold hover:bg-dark hover:text-cream dark:hover:bg-parchment dark:hover:text-dark-bg transition-colors"
            >
              <Download size={18} aria-hidden="true" />
              Télécharger mon CV
            </a>
            <div className="flex items-center gap-1 ml-1">
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="p-3 rounded-full text-dark/70 dark:text-parchment/70 hover:text-accent dark:hover:text-dark-accent transition-colors">
                <Github size={20} />
              </a>
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="p-3 rounded-full text-dark/70 dark:text-parchment/70 hover:text-accent dark:hover:text-dark-accent transition-colors">
                <Linkedin size={20} />
              </a>
              <a href={`mailto:${personalInfo.email}`} aria-label="E-mail" className="p-3 rounded-full text-dark/70 dark:text-parchment/70 hover:text-accent dark:hover:text-dark-accent transition-colors">
                <Mail size={20} />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Photo devant une arche bleu Majorelle */}
        <div className="relative mx-auto w-[min(82vw,400px)] md:w-full md:max-w-[440px] aspect-[3/4]">
          <motion.div
            aria-hidden="true"
            className="arche absolute inset-x-[4%] bottom-0 top-[13%] bg-accent origin-bottom"
            initial={reduce ? false : { scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 1, delay: 0.15, ease: EASE }}
          >
            <div className="arche absolute inset-[14px] bottom-0 border-2 border-b-0 border-white/35" />
          </motion.div>
          <motion.img
            src={personalInfo.portraitPhoto}
            alt={`Portrait de ${personalInfo.name}`}
            width="840"
            height="1120"
            className="absolute inset-0 w-full h-full object-contain object-bottom"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.55, ease: EASE }}
          />
        </div>
      </div>
    </section>
  );
}

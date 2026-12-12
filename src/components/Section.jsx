// Gabarit commun : titre dans une colonne à gauche (fixé pendant le défilement
// sur grand écran), contenu à droite.
export default function Section({ id, title, intro, children, className = '' }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titre`}
      className={`py-20 md:py-28 border-t border-dark/10 dark:border-parchment/10 ${className}`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 grid md:grid-cols-[230px_1fr] gap-8 md:gap-14">
        <div className="md:sticky md:top-28 self-start">
          <h2
            id={`${id}-titre`}
            className="font-display font-bold text-[2rem] md:text-[2.6rem] leading-none tracking-[-0.035em] text-dark dark:text-parchment"
          >
            {title}
          </h2>
          {intro && (
            <p className="mt-4 text-[15px] leading-relaxed text-dark/65 dark:text-parchment/60 max-w-[30ch]">
              {intro}
            </p>
          )}
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

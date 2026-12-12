// Gabarit commun : titre en serif douce, courte introduction, puis le contenu.
export default function Section({ id, title, intro, children, className = '' }) {
  return (
    <section id={id} aria-labelledby={`${id}-titre`} className={`py-20 md:py-28 ${className}`}>
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <header className="mb-12 md:mb-14 max-w-2xl">
          <h2
            id={`${id}-titre`}
            className="font-display font-light text-[2.4rem] md:text-[3.1rem] leading-[1.05] tracking-[-0.02em] text-dark dark:text-parchment"
          >
            {title}
          </h2>
          {intro && (
            <p className="mt-4 text-[17px] leading-relaxed text-dark/65 dark:text-parchment/65">{intro}</p>
          )}
        </header>
        {children}
      </div>
    </section>
  );
}

import { useState } from 'react';
import { Github, Linkedin } from 'lucide-react';
import { personalInfo } from '../data';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [prepare, setPrepare] = useState(false);

  const changer = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  // Le message est préparé dans la messagerie de la personne (lien mailto).
  const envoyer = (e) => {
    e.preventDefault();
    const sujet = encodeURIComponent(`Message de ${form.name}`);
    const corps = encodeURIComponent(`Nom : ${form.name}\nE-mail : ${form.email}\n\n${form.message}`);
    window.location.href = `mailto:${personalInfo.email}?subject=${sujet}&body=${corps}`;
    setPrepare(true);
  };

  const champ =
    'w-full px-4 py-3 rounded-lg bg-white/[0.06] border border-parchment/20 text-parchment placeholder:text-parchment/35 transition-colors';

  return (
    <section
      id="contact"
      aria-labelledby="contact-titre"
      className="bg-dark dark:bg-dark-card text-parchment py-20 md:py-28"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-[1.15fr_1fr] gap-14 lg:gap-16">
        <div>
          <h2 id="contact-titre" className="font-display font-bold text-[2rem] md:text-[2.6rem] leading-none tracking-[-0.035em]">
            Contact
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-parchment/75 max-w-[38ch]">
            Je cherche un stage de fin d'études à partir de février 2027. Écrivez-moi pour en parler.
          </p>

          <a
            href={`mailto:${personalInfo.email}`}
            className="mt-10 inline-block font-display font-bold text-[clamp(1.35rem,3.4vw,2.4rem)] tracking-[-0.03em] text-dark-accent underline decoration-2 underline-offset-[10px] decoration-dark-accent/40 hover:decoration-dark-accent break-all sm:break-normal"
          >
            {personalInfo.email}
          </a>

          <dl className="mt-10 grid sm:grid-cols-2 gap-6 text-[15px]">
            <div>
              <dt className="text-parchment/55">Téléphone</dt>
              <dd className="mt-1">
                <a href={`tel:${personalInfo.phone.replace(/[\s-]/g, '')}`} className="hover:text-dark-accent">
                  {personalInfo.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-parchment/55">Ville</dt>
              <dd className="mt-1">{personalInfo.location}</dd>
            </div>
          </dl>

          <div className="mt-10 flex flex-wrap gap-6 text-[15px] font-semibold">
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-dark-accent">
              <Github size={18} aria-hidden="true" /> GitHub
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-dark-accent">
              <Linkedin size={18} aria-hidden="true" /> LinkedIn
            </a>
          </div>
        </div>

        <form onSubmit={envoyer} className="space-y-5">
          <div>
            <label htmlFor="contact-name" className="block text-sm font-medium text-parchment/75 mb-2">Nom</label>
            <input id="contact-name" name="name" type="text" required autoComplete="name" value={form.name} onChange={changer} className={champ} />
          </div>
          <div>
            <label htmlFor="contact-email" className="block text-sm font-medium text-parchment/75 mb-2">E-mail</label>
            <input id="contact-email" name="email" type="email" required autoComplete="email" value={form.email} onChange={changer} className={champ} />
          </div>
          <div>
            <label htmlFor="contact-message" className="block text-sm font-medium text-parchment/75 mb-2">Message</label>
            <textarea id="contact-message" name="message" rows={5} required value={form.message} onChange={changer} className={`${champ} resize-y`} />
          </div>
          <button
            type="submit"
            className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-accent text-white font-semibold hover:bg-[#3B4EE6] transition-colors"
          >
            Écrire le message dans ma messagerie
          </button>
          <p aria-live="polite" className="text-sm text-parchment/70 min-h-[1.25rem]">
            {prepare && 'Votre messagerie s’est ouverte avec le message prêt à envoyer.'}
          </p>
        </form>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { Github, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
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
    'w-full px-4 py-3 rounded-2xl bg-cream dark:bg-dark-bg border border-dark/10 dark:border-parchment/15 text-dark dark:text-parchment transition-colors';

  return (
    <section id="contact" aria-labelledby="contact-titre" className="py-20 md:py-28">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="rounded-[36px] p-7 sm:p-10 md:p-14 bg-gradient-to-br from-rose/70 via-sand to-lavande/80 dark:from-[#3A2533] dark:via-dark-card dark:to-[#2A2440]">
          <div className="grid lg:grid-cols-[1fr_1.05fr] gap-10 lg:gap-14">
            <div>
              <h2 id="contact-titre" className="font-display font-light text-[2.4rem] md:text-[3.1rem] leading-[1.05] tracking-[-0.02em] text-dark dark:text-parchment">
                Contact
              </h2>
              <p className="mt-4 text-[17px] leading-relaxed text-dark/75 dark:text-parchment/75 max-w-[36ch]">
                Je cherche un stage de fin d'études à partir de février 2027. Écrivez-moi pour en parler.
              </p>

              <ul className="mt-9 space-y-4 text-[15px]">
                <li>
                  <a href={`mailto:${personalInfo.email}`} className="inline-flex items-center gap-3 font-semibold text-accent dark:text-dark-accent hover:underline underline-offset-4 break-all">
                    <span className="p-2.5 rounded-full bg-white/80 dark:bg-dark-bg/60"><Mail size={17} aria-hidden="true" /></span>
                    {personalInfo.email}
                  </a>
                </li>
                <li>
                  <a href={`tel:${personalInfo.phone.replace(/[\s-]/g, '')}`} className="inline-flex items-center gap-3 text-dark dark:text-parchment hover:text-accent dark:hover:text-dark-accent">
                    <span className="p-2.5 rounded-full bg-white/80 dark:bg-dark-bg/60"><Phone size={17} aria-hidden="true" /></span>
                    {personalInfo.phone}
                  </a>
                </li>
                <li className="inline-flex items-center gap-3 text-dark dark:text-parchment">
                  <span className="p-2.5 rounded-full bg-white/80 dark:bg-dark-bg/60"><MapPin size={17} aria-hidden="true" /></span>
                  {personalInfo.location}
                </li>
              </ul>

              <div className="mt-8 flex flex-wrap gap-3 text-[15px] font-semibold">
                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 dark:bg-dark-bg/60 text-dark dark:text-parchment hover:text-accent dark:hover:text-dark-accent">
                  <Github size={17} aria-hidden="true" /> GitHub
                </a>
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 dark:bg-dark-bg/60 text-dark dark:text-parchment hover:text-accent dark:hover:text-dark-accent">
                  <Linkedin size={17} aria-hidden="true" /> LinkedIn
                </a>
              </div>
            </div>

            <form onSubmit={envoyer} className="rounded-[28px] bg-white dark:bg-dark-card p-6 sm:p-8 shadow-doux space-y-5">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-dark/75 dark:text-parchment/75 mb-2">Nom</label>
                <input id="contact-name" name="name" type="text" required autoComplete="name" value={form.name} onChange={changer} className={champ} />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-dark/75 dark:text-parchment/75 mb-2">E-mail</label>
                <input id="contact-email" name="email" type="email" required autoComplete="email" value={form.email} onChange={changer} className={champ} />
              </div>
              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-dark/75 dark:text-parchment/75 mb-2">Message</label>
                <textarea id="contact-message" name="message" rows={5} required value={form.message} onChange={changer} className={`${champ} resize-y`} />
              </div>
              <button type="submit" className="w-full px-7 py-3.5 rounded-full bg-accent text-white font-semibold hover:bg-[#8E3558] transition-colors">
                Écrire le message dans ma messagerie
              </button>
              <p aria-live="polite" className="text-sm text-dark/70 dark:text-parchment/70 min-h-[1.25rem] text-center">
                {prepare && 'Votre messagerie s’est ouverte avec le message prêt à envoyer.'}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

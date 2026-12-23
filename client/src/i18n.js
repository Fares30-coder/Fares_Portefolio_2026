import { createContext, useContext } from 'react';

// Textes de l'interface. Le contenu (expériences, projets…) est intégré au build depuis :
// server/data/profile.json (fr) et server/data/profile.en.json (en).
export const STRINGS = {
  fr: {
    meta: {
      title: 'Fares Haouari — Développeur Full-Stack',
      description: 'Fares Haouari, développeur Full-Stack React / Node.js / Flutter à Lille. Disponible en freelance, ouvert à un CDI.',
    },
    nav: {
      projects: 'Projets',
      services: 'Freelance',
      skills: 'Compétences',
      parcours: 'Parcours',
      outside: 'Hors écran',
      contact: 'Me contacter',
    },
    menu: 'Menu',
    hero: { projects: 'Voir mes projets', cv: 'Télécharger le CV' },
    now: 'En ce moment →',
    projects: {
      title: 'Ce que je construis',
      kicker: '// projets perso, du code à la mise en ligne',
      more: 'Aussi',
      preview: 'Aperçu du projet',
      demo: 'Voir le site →',
      store: "Voir sur l'App Store →",
      code: 'Code →',
    },
    services: {
      title: 'Ce que je peux faire pour vous',
      lead: "Besoin d'un développeur pour un projet ponctuel ? Je prends des missions au forfait ou en régie, à Lille et à distance.",
      cta: 'Parler de votre projet',
    },
    skills: { title: 'Compétences' },
    parcours: { title: 'Parcours' },
    outside: { kicker: 'Hors écran' },
    contact: {
      kicker: '// un projet, une mission, un CDI ?',
      title: 'Parlons-en.',
      name: 'Nom',
      email: 'E-mail',
      message: 'Message',
      send: 'Envoyer le message',
      sending: 'Envoi…',
      sent: 'Merci, votre message a bien été envoyé !',
      error: 'Une erreur est survenue.',
      unreachable: 'Serveur injoignable, réessayez plus tard.',
    },
    footer: 'Fait à Lille avec React.',
  },
  en: {
    meta: {
      title: 'Fares Haouari — Full Stack Developer',
      description: 'Fares Haouari, Full Stack Developer (React / Node.js / Flutter) based in Lille, France. Available for freelance, open to full-time roles.',
    },
    nav: {
      projects: 'Projects',
      services: 'Freelance',
      skills: 'Skills',
      parcours: 'Background',
      outside: 'Off screen',
      contact: 'Get in touch',
    },
    menu: 'Menu',
    hero: { projects: 'See my projects', cv: 'Download my résumé' },
    now: 'Right now →',
    projects: {
      title: 'What I build',
      kicker: '// side projects, from code to launch',
      more: 'Also',
      preview: 'Preview of the project',
      demo: 'Visit the site →',
      store: 'View on the App Store →',
      code: 'Code →',
    },
    services: {
      title: 'What I can do for you',
      lead: 'Need a developer for a one-off project? I take on fixed-price or time-and-materials contracts, in Lille and remotely.',
      cta: 'Tell me about your project',
    },
    skills: { title: 'Skills' },
    parcours: { title: 'Background' },
    outside: { kicker: 'Off screen' },
    contact: {
      kicker: '// a project, a contract, a full-time role?',
      title: "Let's talk.",
      name: 'Name',
      email: 'Email',
      message: 'Message',
      send: 'Send message',
      sending: 'Sending…',
      sent: 'Thank you, your message has been sent!',
      error: 'Something went wrong.',
      unreachable: 'Server unreachable, please try again later.',
    },
    footer: 'Built in Lille with React.',
  },
};

export const LANGS = Object.keys(STRINGS);

// Langue au chargement : ?lang= dans l'URL, sinon le dernier choix du visiteur, sinon le français.
export function initialLang() {
  const fromUrl = new URLSearchParams(window.location.search).get('lang');
  if (LANGS.includes(fromUrl)) return fromUrl;
  try {
    const saved = localStorage.getItem('lang');
    if (LANGS.includes(saved)) return saved;
  } catch {
    // stockage indisponible (navigation privée stricte)
  }
  return 'fr';
}

// Reporte la langue dans l'URL (lien partageable), le stockage local et les balises de la page.
export function applyLang(lang) {
  const url = new URL(window.location.href);
  if (lang === 'fr') url.searchParams.delete('lang');
  else url.searchParams.set('lang', lang);
  window.history.replaceState(null, '', url);
  try {
    localStorage.setItem('lang', lang);
  } catch {
    // ignoré
  }
  const { meta } = STRINGS[lang];
  document.documentElement.lang = lang;
  document.title = meta.title;
  document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
}

export const LangContext = createContext({ lang: 'fr', t: STRINGS.fr, setLang: () => {} });
export const useLang = () => useContext(LangContext);

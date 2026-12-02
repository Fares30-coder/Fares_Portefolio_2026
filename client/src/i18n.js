import { createContext, useContext } from 'react';

// Textes de l'interface. Le contenu (expériences, projets…) vient de l'API :
// server/data/profile.json (fr) et server/data/profile.en.json (en).
export const STRINGS = {
  fr: {
    meta: {
      title: 'Fares Haouari — Développeur Full-Stack',
      description: 'Fares Haouari, développeur Full-Stack React / Node.js / Flutter à Lille. Disponible en freelance, ouvert à un CDI.',
    },
    nav: {
      about: 'À propos',
      services: 'Freelance',
      skills: 'Compétences',
      experience: 'Expériences',
      projects: 'Projets',
      education: 'Formation',
      contact: 'Contact',
    },
    menu: 'Menu',
    hero: { contact: 'Me contacter', cv: 'Télécharger mon CV' },
    about: { interests: "Centres d'intérêt" },
    services: {
      lead: "Besoin d'un développeur pour un projet ponctuel ? Je prends des missions au forfait ou en régie, à Lille et à distance.",
      cta: 'Parler de votre projet',
    },
    projects: { preview: 'Aperçu du projet', demo: 'Démo →', code: 'Code →' },
    contact: {
      lead: 'Une mission freelance ou un poste à pourvoir ? Écrivez-moi via ce formulaire ou directement à',
      name: 'Nom',
      email: 'E-mail',
      phone: 'ou par téléphone au',
      message: 'Message',
      send: 'Envoyer',
      sending: 'Envoi…',
      sent: 'Merci, votre message a bien été envoyé !',
      error: 'Une erreur est survenue.',
      unreachable: 'Serveur injoignable, réessayez plus tard.',
    },
    boot: {
      steps: [
        '> Connexion au serveur…',
        '> Le serveur sort de veille, encore quelques secondes ☕',
        '> Chargement des projets et des expériences…',
        '> Presque prêt, merci de votre patience !',
      ],
      failed: '> Le serveur ne répond pas pour le moment.',
      retry: 'Réessayer',
    },
  },
  en: {
    meta: {
      title: 'Fares Haouari — Full Stack Developer',
      description: 'Fares Haouari, Full Stack Developer (React / Node.js / Flutter) based in Lille, France. Available for freelance, open to full-time roles.',
    },
    nav: {
      about: 'About',
      services: 'Freelance',
      skills: 'Skills',
      experience: 'Experience',
      projects: 'Projects',
      education: 'Education',
      contact: 'Contact',
    },
    menu: 'Menu',
    hero: { contact: 'Get in touch', cv: 'Download my résumé' },
    about: { interests: 'Interests' },
    services: {
      lead: 'Need a developer for a one-off project? I take on fixed-price or time-and-materials contracts, in Lille and remotely.',
      cta: 'Tell me about your project',
    },
    projects: { preview: 'Preview of the project', demo: 'Demo →', code: 'Code →' },
    contact: {
      lead: 'A freelance project or an open position? Write to me using this form or directly at',
      name: 'Name',
      email: 'Email',
      phone: 'or by phone at',
      message: 'Message',
      send: 'Send',
      sending: 'Sending…',
      sent: 'Thank you, your message has been sent!',
      error: 'Something went wrong.',
      unreachable: 'Server unreachable, please try again later.',
    },
    boot: {
      steps: [
        '> Connecting to the server…',
        '> The server is waking up, just a few more seconds ☕',
        '> Loading projects and experience…',
        '> Almost ready, thanks for your patience!',
      ],
      failed: '> The server is not responding right now.',
      retry: 'Try again',
    },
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

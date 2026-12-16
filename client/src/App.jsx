import { useEffect, useMemo, useState } from 'react';
import { wakeApi } from './api.js';
import { LangContext, STRINGS, applyLang, initialLang } from './i18n.js';
// Le contenu est intégré au build : le site s'affiche tout de suite, sans attendre l'API Render.
import profileFr from '../../server/data/profile.json';
import profileEn from '../../server/data/profile.en.json';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Now from './components/Now.jsx';
import Parcours from './components/Parcours.jsx';
import Outside from './components/Outside.jsx';
import Services from './components/Services.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Contact from './components/Contact.jsx';

export default function App() {
  const [lang, setLang] = useState(initialLang);
  const profile = lang === 'en' ? profileEn : profileFr;

  useEffect(() => { applyLang(lang); }, [lang]);
  // Réveille l'API en arrière-plan pour que le formulaire de contact réponde vite.
  useEffect(() => { wakeApi(); }, []);

  const ctx = useMemo(() => ({ lang, t: STRINGS[lang], setLang }), [lang]);

  return (
    <LangContext.Provider value={ctx}>
      <Navbar name={profile.name} />
      <main>
        <Hero profile={profile} />
        <Now items={profile.now} />
        <Projects projects={profile.projects} />
        <Services services={profile.services} />
        <Skills skills={profile.skills} />
        <Parcours experiences={profile.experiences} education={profile.education} />
        <Outside outside={profile.outside} interests={profile.interests} />
        <Contact email={profile.email} phone={profile.phone} links={profile.links} />
      </main>
      <footer className="wrap">
        <div className="footer">
          <span>© {new Date().getFullYear()} {profile.name} · {profile.location}</span>
          <span>{STRINGS[lang].footer}</span>
        </div>
      </footer>
    </LangContext.Provider>
  );
}

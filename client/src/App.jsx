import { useEffect, useMemo, useState } from 'react';
import { wakeApi } from './api.js';
import { LangContext, STRINGS, applyLang, initialLang } from './i18n.js';
// Le contenu est intégré au build : le site s'affiche tout de suite, sans attendre l'API Render.
import profileFr from '../../server/data/profile.json';
import profileEn from '../../server/data/profile.en.json';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Services from './components/Services.jsx';
import Skills from './components/Skills.jsx';
import Experience from './components/Experience.jsx';
import Projects from './components/Projects.jsx';
import Education from './components/Education.jsx';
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
        <About paragraphs={profile.about} interests={profile.interests} />
        <Services services={profile.services} />
        <Skills skills={profile.skills} />
        <Experience experiences={profile.experiences} />
        <Projects projects={profile.projects} />
        <Education education={profile.education} />
        <Contact email={profile.email} phone={profile.phone} links={profile.links} />
      </main>
      <footer className="footer">© {new Date().getFullYear()} {profile.name}</footer>
    </LangContext.Provider>
  );
}

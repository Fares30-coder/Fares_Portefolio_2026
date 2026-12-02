import { useCallback, useEffect, useMemo, useState } from 'react';
import { fetchProfile } from './api.js';
import { LangContext, STRINGS, applyLang, initialLang } from './i18n.js';
import BootScreen from './components/BootScreen.jsx';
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
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  // Au changement de langue, l'ancien contenu reste affiché jusqu'à l'arrivée du nouveau.
  useEffect(() => {
    let cancelled = false;
    setError(false);
    applyLang(lang);
    fetchProfile({ lang })
      .then((p) => !cancelled && setProfile(p))
      .catch(() => !cancelled && setError(true));
    return () => { cancelled = true; };
  }, [lang, attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);
  const ctx = useMemo(() => ({ lang, t: STRINGS[lang], setLang }), [lang]);

  return (
    <LangContext.Provider value={ctx}>
      {profile ? (
        <>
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
        </>
      ) : (
        <BootScreen key={`${attempt}-${error}`} failed={error} onRetry={retry} />
      )}
    </LangContext.Provider>
  );
}

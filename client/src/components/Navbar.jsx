import { useState } from 'react';
import { useLang } from '../i18n.js';
import { BritishFlag, FrenchFlag } from './Flags.jsx';

const FLAGS = [
  { lang: 'fr', label: 'Français', Flag: FrenchFlag },
  { lang: 'en', label: 'English', Flag: BritishFlag },
];

const SECTIONS = ['projects', 'services', 'skills', 'parcours', 'outside'];

export default function Navbar({ name }) {
  const [open, setOpen] = useState(false);
  const { lang, t, setLang } = useLang();
  const initials = name.split(' ').map((w) => w[0]).join('');

  return (
    <header className="navbar">
      <div className="wrap navbar-inner">
        <a href="#top" className="logo">
          <span className="logo-mark">{initials}</span>
          {name}
        </a>
        <div className="nav-right">
          <div className="lang-switch" role="group" aria-label="Langue / Language">
            {FLAGS.map(({ lang: code, label, Flag }) => (
              <button
                key={code}
                className={code === lang ? 'flag active' : 'flag'}
                lang={code}
                aria-label={label}
                aria-pressed={code === lang}
                title={label}
                onClick={() => setLang(code)}
              >
                <Flag />
              </button>
            ))}
          </div>
          <button className="burger" aria-label={t.menu} aria-expanded={open} onClick={() => setOpen(!open)}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
          </button>
        </div>
        <nav className={open ? 'nav open' : 'nav'}>
          {SECTIONS.map((id) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{t.nav[id]}</a>
          ))}
          <a href="#contact" className="nav-cta" onClick={() => setOpen(false)}>{t.nav.contact}</a>
        </nav>
      </div>
    </header>
  );
}

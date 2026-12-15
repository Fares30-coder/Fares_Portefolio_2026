import { useLang } from '../i18n.js';

export default function Hero({ profile }) {
  const { t } = useLang();
  const { headline } = profile;
  return (
    <section id="top" className="hero wrap">
      <div className="hero-meta">
        <span className="pill"><span className="dot" aria-hidden="true" />{profile.availability}</span>
        <span className="muted">{profile.location}</span>
      </div>
      <h1 className="display">
        {headline.before} <em>{headline.highlight}</em>{headline.after}
      </h1>
      <div className="hero-bottom">
        <p className="hero-intro">{profile.intro}</p>
        <div className="actions">
          <a className="btn primary" href="#projects">
            {t.hero.projects}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </a>
          <a className="btn" href={profile.links.cv} download>{t.hero.cv}</a>
        </div>
      </div>
    </section>
  );
}

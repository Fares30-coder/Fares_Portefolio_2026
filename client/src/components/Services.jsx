import { useLang } from '../i18n.js';
import Section from './Section.jsx';

export default function Services({ services = [] }) {
  const { t } = useLang();
  if (services.length === 0) return null;

  return (
    <Section id="services" title={t.nav.services}>
      <p className="lead">{t.services.lead}</p>
      <div className="grid">
        {services.map((s, i) => (
          <article key={s.title} className="card service">
            <span className="service-index">{String(i + 1).padStart(2, '0')}</span>
            <h3>{s.title}</h3>
            <p>{s.description}</p>
          </article>
        ))}
      </div>
      <div className="hero-actions">
        <a className="btn primary" href="#contact">{t.services.cta}</a>
      </div>
    </Section>
  );
}

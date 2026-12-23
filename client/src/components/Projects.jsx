import { useLang } from '../i18n.js';
import Section from './Section.jsx';

function Links({ project }) {
  const { t } = useLang();
  if (!project.repo && !project.demo) return null;
  return (
    <div className="project-links">
      {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">{project.demo.includes('apps.apple.com') ? t.projects.store : t.projects.demo}</a>}
      {project.repo && <a href={project.repo} target="_blank" rel="noreferrer">{t.projects.code}</a>}
    </div>
  );
}

// Les projets avec une capture (champ "image") sont mis en avant ; les autres vont dans « Aussi ».
export default function Projects({ projects }) {
  const { t } = useLang();
  const featured = projects.filter((p) => p.image);
  const others = projects.filter((p) => !p.image);

  return (
    <Section id="projects" title={t.projects.title} kicker={t.projects.kicker}>
      {featured.map((p, i) => (
        <article key={p.name} className={i % 2 ? 'feature reverse' : 'feature'}>
          <img src={p.image} alt={`${t.projects.preview} ${p.name}`} loading="lazy" />
          <div className="feature-body">
            <span className="kicker">{String(i + 1).padStart(2, '0')} · {p.context}</span>
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            {p.highlights?.length > 0 && (
              <ul className="bullets">
                {p.highlights.map((h) => <li key={h}>{h}</li>)}
              </ul>
            )}
            <ul className="tags">
              {p.stack.map((s) => <li key={s}>{s}</li>)}
            </ul>
            <Links project={p} />
          </div>
        </article>
      ))}
      {others.length > 0 && (
        <div className="also">
          <span className="kicker">{t.projects.more}</span>
          <ul>
            {others.map((p) => (
              <li key={p.name}>
                <strong>{p.name}</strong> — {p.description}{' '}
                <span className="muted">({p.context})</span>
                <Links project={p} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </Section>
  );
}

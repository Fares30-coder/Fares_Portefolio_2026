import { useLang } from '../i18n.js';
import Section from './Section.jsx';

// Expériences puis formations, sur une même frise.
export default function Parcours({ experiences = [], education = [] }) {
  const { t } = useLang();
  return (
    <Section id="parcours" title={t.parcours.title}>
      <ol className="parcours">
        {experiences.map((exp) => (
          <li key={`${exp.company}-${exp.period}`}>
            <span className="period">{exp.period}</span>
            <div>
              <h3>{exp.company}</h3>
              <span className="muted">{exp.role}</span>
            </div>
            <div>
              <ul className="bullets">
                {exp.description.map((d) => <li key={d}>{d}</li>)}
              </ul>
              {exp.stack?.length > 0 && (
                <ul className="tags">
                  {exp.stack.map((s) => <li key={s}>{s}</li>)}
                </ul>
              )}
            </div>
          </li>
        ))}
        {education.map((e) => (
          <li key={`${e.school}-${e.degree}`}>
            <span className="period">{e.period}</span>
            <div>
              <h3>{e.school}</h3>
            </div>
            <p>{e.degree}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

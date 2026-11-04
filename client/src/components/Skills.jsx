import { useLang } from '../i18n.js';
import Section from './Section.jsx';

export default function Skills({ skills }) {
  const { t } = useLang();
  return (
    <Section id="skills" title={t.nav.skills}>
      <div className="grid">
        {skills.map((group) => (
          <div key={group.category} className="card">
            <h3>{group.category}</h3>
            <ul className="tags">
              {group.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

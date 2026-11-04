import { useLang } from '../i18n.js';
import Section from './Section.jsx';

export default function About({ paragraphs, interests = [] }) {
  const { t } = useLang();
  return (
    <Section id="about" title={t.nav.about}>
      {paragraphs.map((p, i) => <p key={i} className="lead">{p}</p>)}
      {interests.length > 0 && (
        <>
          <h3 className="subtitle">{t.about.interests}</h3>
          <ul className="tags">
            {interests.map((i) => <li key={i}>{i}</li>)}
          </ul>
        </>
      )}
    </Section>
  );
}

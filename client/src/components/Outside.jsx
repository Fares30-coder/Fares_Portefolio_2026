import { useLang } from '../i18n.js';

// « Hors écran » : le sport et le reste, pour donner un visage au portfolio.
export default function Outside({ outside, interests = [] }) {
  const { t } = useLang();
  if (!outside) return null;
  return (
    <section id="outside" className="section wrap">
      <div className="outside">
        <div>
          <span className="kicker">{t.outside.kicker}</span>
          <h2 className="outside-title">
            {outside.before} <em>{outside.highlight}</em>{outside.after}
          </h2>
        </div>
        <div className="outside-body">
          <p>{outside.text}</p>
          <ul className="tags outline">
            {interests.map((i) => <li key={i}>{i}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}

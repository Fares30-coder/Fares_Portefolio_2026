import { useLang } from '../i18n.js';

// Bandeau « En ce moment », couleur ceinture bleue.
export default function Now({ items = [] }) {
  const { t } = useLang();
  if (items.length === 0) return null;
  return (
    <div className="now">
      <div className="wrap now-inner">
        <strong>{t.now}</strong>
        {items.map((item) => <span key={item}>{item}</span>)}
      </div>
    </div>
  );
}

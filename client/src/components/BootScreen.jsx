import { useEffect, useState } from 'react';
import { useLang } from '../i18n.js';

// Écran d'attente façon terminal, affiché pendant que l'API se réveille.
// Moments d'apparition des lignes (ms) ; les textes sont dans i18n.js (boot.steps).
const STEP_TIMES = [600, 4000, 15000, 35000];

export default function BootScreen({ failed = false, onRetry }) {
  const { t } = useLang();
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const start = Date.now();
    const id = setInterval(() => setElapsed(Date.now() - start), 250);
    return () => clearInterval(id);
  }, []);

  const steps = [
    { at: 0, text: '$ npm start' },
    ...STEP_TIMES.map((at, i) => ({ at, text: t.boot.steps[i] })),
  ];
  const lines = steps.filter((s) => elapsed >= s.at);
  // Barre de progression « optimiste » : rapide au début, puis ralentit sans jamais atteindre 100 %
  const progress = Math.round(95 * (1 - Math.exp(-elapsed / 20000)));

  return (
    <div className="boot" role="status" aria-live="polite">
      <div className="boot-window">
        <div className="boot-bar">
          <span className="cover-dots"><i /><i /><i /></span>
          <span className="boot-title">fares-haouari — portfolio</span>
        </div>
        <pre className="boot-body">
          {lines.map((l) => <span key={l.at} className="boot-line">{l.text}{'\n'}</span>)}
          {failed
            ? <span className="boot-error">{`${t.boot.failed}\n`}</span>
            : <span className="boot-cursor" aria-hidden="true">▍</span>}
        </pre>
        {failed ? (
          <button className="btn primary boot-retry" onClick={onRetry}>{t.boot.retry}</button>
        ) : (
          <div className="boot-progress" aria-hidden="true">
            <span style={{ width: `${progress}%` }} />
          </div>
        )}
      </div>
    </div>
  );
}

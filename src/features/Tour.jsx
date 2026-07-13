import { useEffect, useLayoutEffect, useState } from 'react';
import Icon from '../components/Icon.jsx';
import { useApp } from '../state/AppContext.jsx';

const STEPS = [
  {
    target: null, title: 'Welcome to FlowScore',
    body: 'Cash-flow-native credit intelligence for MSME lenders. This 60-second tour shows how an underwriter goes from queue to signed memo. You can restart it anytime from the sidebar.',
  },
  {
    target: '[data-tour="kpis"]', title: 'Your morning at a glance',
    body: '142 applications arrived today; 108 were auto-decisioned straight-through. Only files that genuinely need judgement reach a human.',
  },
  {
    target: '[data-tour="queue-table"]', title: 'The referral queue',
    body: 'Search, sort and filter live. SLA timers count down in real time — click the highlighted Sharma Textiles row to run the AI analysis end-to-end.',
  },
  {
    target: '[data-tour="palette"]', title: 'Command palette',
    body: 'Press Ctrl+K anywhere to jump to a screen, open an application, or toggle dark mode. Keyboard shortcuts: 1/2/3 for screens, / for search, ? for help.',
  },
  {
    target: '[data-tour="theme"]', title: 'Dark mode',
    body: 'The whole platform — charts included — re-themes instantly. Try it after the tour.',
  },
  {
    target: '[data-tour="assistant"]', title: 'AI copilot',
    body: 'Ask why a file scored what it did. Every answer is grounded in the SHAP attribution retained for RBI audit. That\'s it — click the demo case to begin!',
  },
];

export default function Tour() {
  const { tourStep, setTourStep, screen } = useApp();
  const [rect, setRect] = useState(null);
  const active = tourStep >= 0 && tourStep < STEPS.length && screen === 'queue';

  useLayoutEffect(() => {
    if (!active) return;
    const step = STEPS[tourStep];
    if (!step.target) { setRect(null); return; }
    const el = document.querySelector(step.target);
    if (!el) { setRect(null); return; }
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    const update = () => {
      const r = el.getBoundingClientRect();
      setRect({ top: r.top - 8, left: r.left - 8, width: r.width + 16, height: r.height + 16 });
    };
    const t = setTimeout(update, 350);
    update();
    window.addEventListener('resize', update);
    return () => { clearTimeout(t); window.removeEventListener('resize', update); };
  }, [tourStep, active]);

  useEffect(() => {
    if (!active) return;
    const onKey = (e) => { if (e.key === 'Escape') finish(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  if (!active) return null;

  const step = STEPS[tourStep];
  const finish = () => { localStorage.setItem('fs-tour-done', '1'); setTourStep(-1); };

  // Card placement: below the spotlight, else centered
  const cardStyle = rect
    ? {
        top: Math.min(window.innerHeight - 240, rect.top + rect.height + 14),
        left: Math.max(16, Math.min(window.innerWidth - 340, rect.left + rect.width / 2 - 160)),
      }
    : { top: '50%', left: '50%', transform: 'translate(-50%, -50%)' };

  return (
    <>
      {rect ? (
        <div className="tour-spotlight" style={rect} />
      ) : (
        <div className="overlay" style={{ zIndex: 210, background: 'rgba(10,17,30,0.55)' }} />
      )}
      <div className="tour-card" style={cardStyle}>
        <div className="tour-step">Step {tourStep + 1} of {STEPS.length}</div>
        <div style={{ fontWeight: 750, fontSize: 15.5, margin: '6px 0 4px' }}>{step.title}</div>
        <div style={{ fontSize: 13, color: 'var(--ink-2)', lineHeight: 1.6 }}>{step.body}</div>
        <div style={{ display: 'flex', alignItems: 'center', marginTop: 16, gap: 8 }}>
          <div style={{ display: 'flex', gap: 5, marginRight: 'auto' }}>
            {STEPS.map((_, i) => (
              <span key={i} style={{
                width: i === tourStep ? 16 : 6, height: 6, borderRadius: 4,
                background: i === tourStep ? 'var(--amber)' : 'var(--surface-press)',
                transition: 'all 250ms ease',
              }} />
            ))}
          </div>
          <button className="btn btn-ghost btn-sm" onClick={finish}>Skip</button>
          <button
            className="btn btn-amber btn-sm"
            onClick={() => (tourStep === STEPS.length - 1 ? finish() : setTourStep(tourStep + 1))}
          >
            {tourStep === STEPS.length - 1 ? 'Start underwriting' : 'Next'} <Icon name="chevronR" size={13} />
          </button>
        </div>
      </div>
    </>
  );
}

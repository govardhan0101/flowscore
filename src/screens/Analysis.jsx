import { useEffect, useRef, useState } from 'react';
import Icon from '../components/Icon.jsx';
import { Topbar } from '../components/Layout.jsx';
import { hero, pipelineStages, terminalScript } from '../data/demo.js';
import { useApp } from '../state/AppContext.jsx';

const TOTAL = pipelineStages.reduce((a, s) => a + s.dur, 0); // ≈ 15s

export default function Analysis() {
  const { activeApp, navigate, toast, setAnalysisDone, addAudit } = useApp();
  const app = activeApp || hero;
  const [elapsed, setElapsed] = useState(0);
  const [finished, setFinished] = useState(false);
  const termRef = useRef(null);
  const toastedRef = useRef(new Set());
  const startRef = useRef(null);
  const rafRef = useRef(null);

  // Drive the clock with rAF for smoothness; jitter is baked into stage durations
  useEffect(() => {
    startRef.current = performance.now();
    const loop = (now) => {
      const t = (now - startRef.current) / 1000;
      setElapsed(Math.min(t, TOTAL));
      if (t < TOTAL + 0.4) rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    addAudit(`AI analysis started for ${app.id} (${app.name})`, 'blue');
    return () => cancelAnimationFrame(rafRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Stage boundaries
  let acc = 0;
  const bounds = pipelineStages.map((s) => { acc += s.dur; return acc; });
  const currentIdx = bounds.findIndex((b) => elapsed < b);
  const activeIdx = currentIdx === -1 ? pipelineStages.length : currentIdx;

  // Per-stage toast
  useEffect(() => {
    const doneIdx = bounds.findIndex((b) => elapsed < b);
    const completed = doneIdx === -1 ? pipelineStages.length : doneIdx;
    for (let i = 0; i < completed; i++) {
      const s = pipelineStages[i];
      if (!toastedRef.current.has(s.key)) {
        toastedRef.current.add(s.key);
        const msgs = {
          consent: ['Consent verified', 'ReBIT-compliant AA artefact · 24-month scope'],
          retrieval: ['Data retrieved', '6,438 bank txns · 72 GST returns · bureau file'],
          bank: ['Statements parsed', '98.2% classification confidence across 24 months'],
          gst: ['GST analysed', '96.1% GSTR-3B ↔ bank reconciliation'],
          bureau: ['Bureau assessed', 'Entity NTC · guarantor CIBIL 761'],
          cashflow: ['Cash flow modelled', 'DSCR 1.62 on ₹1.94L/mo free cash'],
          fraud: ['Fraud checks clear', 'Composite 0.03 — no tamper or circular flow'],
          shap: ['Explainability ready', '7 driver groups · audit artefact persisted'],
          decision: ['Decision computed', 'FlowScore 742 · refer-approve with conditions'],
        };
        const [t1, t2] = msgs[s.key] || [s.name, 'Complete'];
        toast(t1, t2, 'ai', 3000);
      }
    }
    if (completed === pipelineStages.length && !finished) {
      setFinished(true);
      setAnalysisDone(true);
      addAudit(`FlowScore 742 computed · SHAP artefact AUD-2941-0712 retained`, 'green');
      setTimeout(() => navigate('dashboard'), 1400);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [elapsed]);

  // Terminal lines visible so far
  const lines = terminalScript.filter((l) => l.at <= elapsed);
  useEffect(() => {
    if (termRef.current) termRef.current.scrollTop = termRef.current.scrollHeight;
  }, [lines.length]);

  const pct = Math.min(100, (elapsed / TOTAL) * 100);

  const skip = () => {
    startRef.current = performance.now() - TOTAL * 1000;
  };

  return (
    <>
      <Topbar
        title={`AI Analysis — ${app.name}`}
        sub={`${app.id} · ${app.product || 'Working Capital'} · requested ₹${app.amountL || 22} L`}
        back
        onBack={() => navigate('queue')}
      />

      <div className="pipeline-wrap">
        <div className="pipeline-hero fade-up">
          <h2>{finished ? 'Analysis complete' : 'Reading the business, not the balance sheet…'}</h2>
          <p>
            {finished
              ? 'FlowScore 742 · routing to your review dashboard'
              : '24 months of bank, GST and bureau data → explainable credit decision'}
          </p>
        </div>

        <div className="card card-pad fade-up" style={{ animationDelay: '80ms', marginBottom: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10 }}>
            <span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--ink-2)' }}>
              Stage {Math.min(activeIdx + 1, 9)} of 9
            </span>
            <span className="num" style={{ fontFamily: 'var(--mono)', fontSize: 12.5, color: 'var(--ink-2)' }}>
              {elapsed.toFixed(1)}s / ~{TOTAL.toFixed(0)}s
            </span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${pct}%` }} />
          </div>
        </div>

        <div className="dash-grid">
          <div className="col-6">
            <div className="stage-list">
              {pipelineStages.map((s, i) => {
                const done = i < activeIdx;
                const active = i === activeIdx;
                const stageStart = bounds[i] - s.dur;
                const stageElapsed = Math.max(0, Math.min(elapsed - stageStart, s.dur));
                return (
                  <div key={s.key} className={`stage ${active ? 'active' : ''} ${done ? 'done' : ''}`}>
                    <div className="stage-icon">
                      {done ? <Icon name="check" size={17} /> : <Icon name={s.icon} size={17} />}
                    </div>
                    <div>
                      <div className="stage-name">{s.name}</div>
                      <div className="stage-desc">{s.desc}</div>
                    </div>
                    <div className="stage-time num">
                      {done ? `${s.dur.toFixed(1)}s ✓` : active ? `${stageElapsed.toFixed(1)}s` : '—'}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="col-6">
            <div className="terminal" ref={termRef}>
              <div className="t-head">
                <span className="t-dot" style={{ background: '#f16a5d' }} />
                <span className="t-dot" style={{ background: '#f5bf4f' }} />
                <span className="t-dot" style={{ background: '#5fc454' }} />
                <span style={{ marginLeft: 8, fontSize: 11, color: '#4c6288' }}>flowscore-engine — live events</span>
              </div>
              {lines.map((l, i) => (
                <div key={i} className="term-line">
                  <span className="t-time">[{l.at.toFixed(1).padStart(4, '0')}s]</span>{' '}
                  <span className={l.type === 'plain' ? '' : `t-${l.type}`}>
                    {l.type === 'ok' ? '✓ ' : l.type === 'warn' ? '⚠ ' : l.type === 'info' ? '→ ' : '  '}
                    {l.text}
                  </span>
                </div>
              ))}
              {!finished && <span className="caret" />}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 22, gap: 10 }}>
          {finished ? (
            <button className="btn btn-primary" onClick={() => navigate('dashboard')}>
              View decision dashboard <Icon name="chevronR" size={15} />
            </button>
          ) : (
            <button className="btn btn-ghost btn-sm" onClick={skip}>
              Skip animation <kbd style={{ marginLeft: 2 }}>presenter</kbd>
            </button>
          )}
        </div>
      </div>
    </>
  );
}

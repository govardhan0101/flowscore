import { useEffect, useState } from 'react';
import Icon from '../components/Icon.jsx';
import { Topbar } from '../components/Layout.jsx';
import { AnimatedNumber, ScoreRing, Skeleton } from '../components/ui.jsx';
import {
  CashflowLines, PeerPercentile, RadarCompare, RiskGauge, ShapWaterfall, TurnoverBar,
} from '../charts/Charts.jsx';
import { hero } from '../data/demo.js';
import { useApp } from '../state/AppContext.jsx';

const SEV = {
  critical: { color: 'var(--status-critical)', label: 'Critical' },
  serious: { color: 'var(--status-serious)', label: 'Serious' },
  warn: { color: 'var(--status-warn)', label: 'Watch' },
  low: { color: 'var(--ink-3)', label: 'Context' },
};

/* Card with click-to-explain popover ("Explain this score") */
function Explainable({ mkey, className = '', style, children }) {
  const [open, setOpen] = useState(false);
  const m = hero.metrics[mkey];
  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    window.addEventListener('click', close);
    return () => window.removeEventListener('click', close);
  }, [open]);
  return (
    <div
      className={`card explainable ${className}`}
      style={{ ...style }}
      onClick={(e) => { e.stopPropagation(); setOpen((o) => !o); }}
      title="Click to explain"
    >
      {children}
      <div className="explain-hint"><Icon name="question" size={12} /></div>
      {open && m && (
        <div className="explain-pop" style={{ top: 42, right: 10 }} onClick={(e) => e.stopPropagation()}>
          <h5><Icon name="sparkle" size={13} style={{ color: 'var(--amber)' }} /> {m.title}</h5>
          <div style={{ color: 'var(--ink-2)' }}>{m.body}</div>
          <div style={{ marginTop: 8, fontSize: 11, color: 'var(--ink-3)', display: 'flex', alignItems: 'center', gap: 5 }}>
            <Icon name="shield" size={11} /> SHAP-grounded · retained for RBI audit
          </div>
        </div>
      )}
    </div>
  );
}

function Metric({ mkey, label, value, decimals = 0, prefix = '', suffix = '', hint, tone }) {
  return (
    <Explainable mkey={mkey} className="kpi hoverable" style={{ padding: '14px 16px' }}>
      <div className="kpi-label">{label}</div>
      <div className="kpi-value" style={{ fontSize: 23, color: tone }}>
        <AnimatedNumber value={value} decimals={decimals} prefix={prefix} suffix={suffix} />
      </div>
      <div className="kpi-delta flat">{hint}</div>
    </Explainable>
  );
}

function Flag({ f, defaultOpen }) {
  const [open, setOpen] = useState(!!defaultOpen);
  const sev = SEV[f.sev];
  return (
    <div className={`flag ${open ? 'open' : ''}`}>
      <button className="flag-head" onClick={() => setOpen((o) => !o)}>
        <span className="flag-sev" style={{ background: sev.color }} />
        <span style={{ fontWeight: 600, fontSize: 13 }}>{f.title}</span>
        <span className="pill pill-gray num" style={{ marginLeft: 6, flex: 'none' }}>{f.impact}</span>
        <span className="flag-chevron"><Icon name="chevron" size={15} /></span>
      </button>
      {open && <div className="flag-body">{f.body}</div>}
    </div>
  );
}

export default function Dashboard() {
  const { navigate, theme, audit, analysisDone } = useApp();
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setReady(true), analysisDone ? 350 : 650);
    return () => clearTimeout(t);
  }, [analysisDone]);

  const h = hero;

  return (
    <>
      <Topbar
        title={`Decision Dashboard — ${h.name}`}
        sub={`${h.id} · ${h.sector} · ${h.city} · ${h.vintage} vintage`}
        back
        onBack={() => navigate('queue')}
      />

      <div className="dash-grid stagger">
        {/* Hero: score ring */}
        <Explainable mkey="flowScore" className="col-4 card-pad hoverable" style={{ display: 'grid', placeItems: 'center', textAlign: 'center' }}>
          <div className="card-title" style={{ justifyContent: 'center', marginBottom: 6 }}>
            <Icon name="gauge" size={15} style={{ color: 'var(--amber)' }} /> FlowScore
          </div>
          <ScoreRing score={h.flowScore} label="out of 1000" />
          <div style={{ marginTop: 10 }}>
            <span className="pill pill-green">{h.band}</span>
          </div>
          <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 8 }}>
            Stronger than <b className="num">{h.peerPercentile}%</b> of peer cohort
          </div>
        </Explainable>

        {/* Verdict + metric tiles */}
        <div className="col-8" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="card card-pad" style={{
            display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap',
            background: 'linear-gradient(120deg, var(--green-soft), var(--surface) 55%)',
          }}>
            <div style={{
              width: 52, height: 52, borderRadius: 15, display: 'grid', placeItems: 'center', flex: 'none',
              background: 'var(--green-soft)', color: 'var(--s2)',
            }}>
              <Icon name="check" size={25} sw={2.6} />
            </div>
            <div style={{ flex: 1, minWidth: 220 }}>
              <div style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--s2)' }}>
                Engine recommendation
              </div>
              <div style={{ fontSize: 19, fontWeight: 750, letterSpacing: '-0.01em' }}>{h.recommendation}</div>
              <div style={{ fontSize: 12.5, color: 'var(--ink-2)', marginTop: 2 }}>
                ₹{h.approvedL} L of ₹{h.requestL} L requested · {h.tenureM} months · personal guarantee + supplier-diversification covenant
              </div>
            </div>
            <button className="btn btn-primary" onClick={() => navigate('memo')} data-tour="memo-btn">
              <Icon name="doc" size={15} /> Generate credit memo
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 14 }}>
            <Metric mkey="pd" label="Prob. of Default" value={h.pd} decimals={1} suffix="%" hint="cohort median 6.1%" tone="var(--s2)" />
            <Metric mkey="dscr" label="DSCR" value={h.dscr} decimals={2} suffix="×" hint="policy floor 1.25×" />
            <Metric mkey="el" label="Expected Loss" value={h.expectedLossL} decimals={2} prefix="₹" suffix=" L" hint="LGD 65% · EAD ₹17.1L" />
            <Metric mkey="rate" label="Recommended Rate" value={h.rate} decimals={1} suffix="%" hint="vs 18–24% informal" tone="var(--amber)" />
          </div>
        </div>

        {/* Charts */}
        <Explainable mkey="turnover" className="col-7 card-pad hoverable">
          <div className="card-header">
            <div className="card-title"><Icon name="trend" size={15} /> Monthly turnover — GST-verified</div>
            <span className="pill pill-gray num">FY26 ₹4.6 Cr · +19% YoY</span>
          </div>
          <div className="chart-box">
            {ready ? <TurnoverBar key={theme} months={h.months} values={h.turnover} /> : <Skeleton h="100%" />}
          </div>
        </Explainable>

        <Explainable mkey="gauge" className="col-5 card-pad hoverable">
          <div className="card-header">
            <div className="card-title"><Icon name="gauge" size={15} /> Risk position</div>
            <span className="pill pill-green">clears approve line</span>
          </div>
          <div className="chart-box" style={{ height: 190, marginTop: 20 }}>
            {ready ? <RiskGauge key={theme} score={h.flowScore} /> : <Skeleton h="100%" />}
          </div>
          <div className="legend-row" style={{ justifyContent: 'center' }}>
            <span className="legend-key"><span className="legend-swatch" style={{ background: 'var(--s4)' }} />Decline &lt;540</span>
            <span className="legend-key"><span className="legend-swatch" style={{ background: 'var(--s3)' }} />Review 540–699</span>
            <span className="legend-key"><span className="legend-swatch" style={{ background: 'var(--s2)' }} />Approve 700+</span>
          </div>
        </Explainable>

        <Explainable mkey="cashflow" className="col-7 card-pad hoverable">
          <div className="card-header">
            <div className="card-title"><Icon name="wave" size={15} /> Cash inflow vs outflow</div>
            <span className="pill pill-gray">23 / 24 months net-positive</span>
          </div>
          <div className="chart-box">
            {ready ? <CashflowLines key={theme} months={h.months} inflow={h.inflow} outflow={h.outflow} /> : <Skeleton h="100%" />}
          </div>
          <div className="legend-row">
            <span className="legend-key"><span className="legend-swatch" style={{ background: 'var(--s2)' }} />Inflow</span>
            <span className="legend-key"><span className="legend-swatch" style={{ background: 'var(--s3)' }} />Outflow</span>
          </div>
        </Explainable>

        <Explainable mkey="radar" className="col-5 card-pad hoverable">
          <div className="card-header">
            <div className="card-title"><Icon name="radar" size={15} /> vs peer cohort</div>
          </div>
          <div className="chart-box">
            {ready ? <RadarCompare key={theme} axes={h.radar.axes} applicant={h.radar.applicant} peer={h.radar.peerMedian} /> : <Skeleton h="100%" />}
          </div>
          <div className="legend-row">
            <span className="legend-key"><span className="legend-swatch" style={{ background: 'var(--s1)' }} />Sharma Textiles</span>
            <span className="legend-key"><span className="legend-swatch" style={{ background: 'var(--chart-tick)' }} />Peer median</span>
          </div>
        </Explainable>

        <Explainable mkey="shap" className="col-7 card-pad hoverable" >
          <div className="card-header">
            <div className="card-title"><Icon name="layers" size={15} /> Why 742 — SHAP driver decomposition</div>
            <span className="pill pill-gray">audit id AUD-2941-0712</span>
          </div>
          <div className="chart-box tall">
            {ready ? <ShapWaterfall key={theme} drivers={h.shap} base={h.shapBase} final={h.flowScore} /> : <Skeleton h="100%" />}
          </div>
          <div className="legend-row">
            <span className="legend-key"><span className="legend-swatch" style={{ background: 'var(--s2)' }} />Adds to score</span>
            <span className="legend-key"><span className="legend-swatch" style={{ background: 'var(--s4)' }} />Reduces score</span>
            <span className="legend-key"><span className="legend-swatch" style={{ background: 'var(--chart-tick)' }} />Cohort base 684</span>
          </div>
        </Explainable>

        <Explainable mkey="percentile" className="col-5 card-pad hoverable">
          <div className="card-header">
            <div className="card-title"><Icon name="users" size={15} /> Peer percentile</div>
            <span className="pill pill-medium num">P{h.peerPercentile}</span>
          </div>
          <div className="chart-box tall">
            {ready ? <PeerPercentile key={theme} percentile={h.peerPercentile} score={h.flowScore} /> : <Skeleton h="100%" />}
          </div>
          <div style={{ fontSize: 11.5, color: 'var(--ink-3)', marginTop: 6 }}>{h.cohort}</div>
        </Explainable>

        {/* Risk flags */}
        <div className="card col-7 card-pad" data-tour="flags">
          <div className="card-header">
            <div className="card-title"><Icon name="alert" size={15} style={{ color: 'var(--status-serious)' }} /> Risk flags with narrative context</div>
            <span className="pill pill-gray">{h.riskFlags.length} open</span>
          </div>
          {h.riskFlags.map((f, i) => <Flag key={f.title} f={f} defaultOpen={i === 0} />)}
        </div>

        {/* Audit timeline */}
        <div className="card col-5 card-pad">
          <div className="card-header">
            <div className="card-title"><Icon name="clock" size={15} /> Audit timeline</div>
            <span className="pill pill-gray">immutable</span>
          </div>
          <div className="timeline">
            {audit.map((a, i) => (
              <div key={i} className={`tl-item ${a.tone}`} style={{ animationDelay: `${i * 60}ms` }}>
                <div className="tl-time">{a.time}</div>
                <div className="tl-text">{a.text}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', margin: '26px 0 8px' }}>
        <button className="btn btn-primary" style={{ padding: '12px 26px', fontSize: 14.5 }} onClick={() => navigate('memo')}>
          Proceed to credit memo <Icon name="chevronR" size={16} />
        </button>
      </div>
    </>
  );
}

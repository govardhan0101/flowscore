import { useEffect, useState } from 'react';
import Icon from '../components/Icon.jsx';
import { Topbar } from '../components/Layout.jsx';
import { AnimatedNumber, Skeleton } from '../components/ui.jsx';
import { DisbursalBars, NpaTrendLine, SectorBars } from '../charts/Charts.jsx';
import { portfolio } from '../data/demo.js';
import { useApp } from '../state/AppContext.jsx';

export default function Portfolio() {
  const { theme } = useApp();
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 500);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <Topbar title="Portfolio" sub="MSME book · continuous AA-monitored · Jul 2026" />

      <div className="kpi-grid stagger">
        {portfolio.kpis.map((k) => (
          <div key={k.label} className="card kpi hoverable">
            <div className="kpi-label"><Icon name={k.icon} size={14} style={{ color: 'var(--amber)' }} />{k.label}</div>
            <div className="kpi-value">
              <AnimatedNumber value={k.value} decimals={k.decimals || 0} prefix={k.prefix || ''} suffix={k.suffix || ''} />
            </div>
            <div className={`kpi-delta ${k.dir}`}>{k.dir === 'up' ? '▲' : k.dir === 'down' ? '▼' : '•'} {k.delta}</div>
          </div>
        ))}
      </div>

      <div className="dash-grid stagger">
        <div className="card col-7 card-pad hoverable">
          <div className="card-header">
            <div className="card-title"><Icon name="bank" size={15} /> Monthly disbursals (₹ Cr)</div>
            <span className="pill pill-gray">Jul is month-to-date</span>
          </div>
          <div className="chart-box">
            {ready ? <DisbursalBars key={theme} months={portfolio.months} values={portfolio.disbursedCr} /> : <Skeleton h="100%" />}
          </div>
        </div>

        <div className="card col-5 card-pad hoverable">
          <div className="card-header">
            <div className="card-title"><Icon name="shield" size={15} /> Gross NPA trend</div>
            <span className="pill pill-green">−0.5 pp in 6 months</span>
          </div>
          <div className="chart-box">
            {ready ? <NpaTrendLine key={theme} months={portfolio.months} values={portfolio.npaTrend} /> : <Skeleton h="100%" />}
          </div>
        </div>

        <div className="card col-7 card-pad hoverable">
          <div className="card-header">
            <div className="card-title"><Icon name="pie" size={15} /> Sector mix (% of AUM)</div>
          </div>
          <div className="chart-box tall">
            {ready ? <SectorBars key={theme} sectors={portfolio.sectors} /> : <Skeleton h="100%" />}
          </div>
        </div>

        <div className="card col-5 card-pad">
          <div className="card-header">
            <div className="card-title"><Icon name="gauge" size={15} /> Performance by FlowScore band</div>
          </div>
          <table className="data" style={{ fontSize: 12.5 }}>
            <thead>
              <tr><th style={{ cursor: 'default' }}>Band</th><th style={{ cursor: 'default' }}>Share</th><th style={{ cursor: 'default' }}>NPA</th></tr>
            </thead>
            <tbody>
              {portfolio.bands.map((b) => (
                <tr key={b.band} style={{ cursor: 'default' }}>
                  <td style={{ fontWeight: 600 }}>{b.band}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ width: 90, height: 6, borderRadius: 4, background: 'var(--surface-press)', overflow: 'hidden' }}>
                        <div style={{ width: `${b.share * 2.4}%`, height: '100%', borderRadius: 4, background: 'var(--s1)' }} />
                      </div>
                      <span className="num">{b.share}%</span>
                    </div>
                  </td>
                  <td className="num" style={{ color: b.npa < 2 ? 'var(--s2)' : b.npa < 4 ? 'var(--status-warn)' : 'var(--status-critical)', fontWeight: 650 }}>
                    {b.npa}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{ fontSize: 11.5, color: 'var(--ink-3)', marginTop: 12, lineHeight: 1.55 }}>
            Validation of the core thesis: cash-flow-graded thin-file borrowers (B+ band) run at 1.2% NPA — well inside risk appetite.
          </div>
        </div>
      </div>
    </>
  );
}

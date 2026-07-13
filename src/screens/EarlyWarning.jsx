import { useState } from 'react';
import Icon from '../components/Icon.jsx';
import { Topbar } from '../components/Layout.jsx';
import { AnimatedNumber, EmptyState } from '../components/ui.jsx';
import { earlyWarning, avatarColor, initials, fmtL } from '../data/demo.js';
import { useApp } from '../state/AppContext.jsx';

const SEV_META = {
  critical: { label: 'Critical', pill: 'pill-high' },
  serious: { label: 'Serious', pill: 'pill-medium' },
  warn: { label: 'Watch', pill: 'pill-low' },
};

export default function EarlyWarning() {
  const { toast, addAudit } = useApp();
  const [sevFilter, setSevFilter] = useState('All');
  const [resolved, setResolved] = useState([]);

  const rows = earlyWarning.watchlist
    .filter((w) => !resolved.includes(w.id))
    .filter((w) => sevFilter === 'All' || w.sev === sevFilter.toLowerCase());

  const act = (w, action) => {
    if (action === 'review') {
      toast(`Review task created — ${w.name}`, `Assigned to you · signal: ${w.signal}`, 'info');
      addAudit(`EWS review task opened for ${w.id} (${w.name})`, 'amber');
    } else {
      setResolved((r) => [...r, w.id]);
      toast(`${w.name} marked as monitored`, 'Signal acknowledged — thresholds will re-alert on further drift.', 'success');
      addAudit(`EWS signal acknowledged for ${w.id}`, 'blue');
    }
  };

  return (
    <>
      <Topbar title="Early Warning" sub="Continuous portfolio monitoring · consent-based AA re-fetch" />

      <div className="kpi-grid stagger">
        {earlyWarning.kpis.map((k) => (
          <div key={k.label} className="card kpi hoverable">
            <div className="kpi-label"><Icon name={k.icon} size={14} style={{ color: 'var(--amber)' }} />{k.label}</div>
            <div className="kpi-value">
              <AnimatedNumber value={k.value} suffix={k.suffix || ''} />
            </div>
            <div className={`kpi-delta ${k.dir}`}>{k.dir === 'up' ? '▲' : k.dir === 'down' ? '▼' : '•'} {k.delta}</div>
          </div>
        ))}
      </div>

      <div className="card fade-up" style={{ animationDelay: '160ms' }}>
        <div style={{ display: 'flex', gap: 8, padding: '16px 16px 12px', flexWrap: 'wrap' }}>
          {['All', 'Critical', 'Serious', 'Warn'].map((f) => (
            <button key={f} className={`chip ${sevFilter === f ? 'active' : ''}`} onClick={() => setSevFilter(f)}>
              {f === 'Warn' ? 'Watch' : f}
            </button>
          ))}
        </div>

        {rows.length === 0 ? (
          <EmptyState
            icon="shield"
            title="Nothing burning here"
            sub="No accounts match this severity — every flagged signal has been acknowledged or cured."
            action={<button className="btn btn-ghost btn-sm" onClick={() => { setSevFilter('All'); setResolved([]); }}>Reset view</button>}
          />
        ) : (
          <div className="table-wrap">
            <table className="data">
              <thead>
                <tr>
                  <th style={{ cursor: 'default' }}>Account</th>
                  <th style={{ cursor: 'default' }}>Exposure</th>
                  <th style={{ cursor: 'default' }}>Score drift</th>
                  <th style={{ cursor: 'default' }}>Signal</th>
                  <th style={{ cursor: 'default' }}>Severity</th>
                  <th style={{ cursor: 'default' }}></th>
                </tr>
              </thead>
              <tbody>
                {rows.map((w) => (
                  <tr key={w.id} style={{ cursor: 'default' }}>
                    <td>
                      <div className="applicant-cell">
                        <div className="applicant-avatar" style={{ background: avatarColor(w.name) }}>{initials(w.name)}</div>
                        <div>
                          <div className="applicant-name">{w.name}</div>
                          <div className="applicant-meta num">{w.id} · {w.city} · flagged {w.since} ago</div>
                        </div>
                      </div>
                    </td>
                    <td className="num" style={{ fontWeight: 650 }}>{fmtL(w.exposureL)}</td>
                    <td>
                      <span className="num" style={{ fontWeight: 650 }}>{w.score}</span>
                      <span className="num" style={{ color: 'var(--status-critical)', fontWeight: 650, marginLeft: 6 }}>▼{Math.abs(w.drift)}</span>
                    </td>
                    <td style={{ whiteSpace: 'normal', maxWidth: 300, color: 'var(--ink-2)', fontSize: 12.5 }}>{w.signal}</td>
                    <td><span className={`pill ${SEV_META[w.sev].pill}`}>{SEV_META[w.sev].label}</span></td>
                    <td>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button className="btn btn-ghost btn-sm" onClick={() => act(w, 'review')}>Review</button>
                        <button className="btn btn-ghost btn-sm" onClick={() => act(w, 'ack')} title="Acknowledge signal">
                          <Icon name="check" size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}

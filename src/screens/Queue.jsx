import { useEffect, useMemo, useState } from 'react';
import Icon from '../components/Icon.jsx';
import { Topbar } from '../components/Layout.jsx';
import { AnimatedNumber, EmptyState, Skeleton } from '../components/ui.jsx';
import { applications, avatarColor, fmtL, initials, queueKpis } from '../data/demo.js';
import { useApp } from '../state/AppContext.jsx';

const STATUS_PILL = {
  'Refer to Analyst': 'pill-medium',
  'In Review': 'pill-low',
  'New': 'pill-gray',
  'Auto-Approved': 'pill-green',
  'Auto-Declined': 'pill-high',
  'Approved': 'pill-green',
  'Rejected': 'pill-high',
};

const FILTERS = ['All', 'Needs review', 'High priority', 'Auto-decisioned'];

function SlaCell({ min }) {
  const [start] = useState(() => Date.now());
  const [now, setNow] = useState(start);
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  if (min == null) return <span style={{ color: 'var(--ink-3)' }}>—</span>;
  const elapsed = Math.floor((now - start) / 1000);
  const totalSec = Math.max(0, min * 60 - elapsed);
  const m = Math.floor(totalSec / 60);
  const s = String(totalSec % 60).padStart(2, '0');
  const cls = min <= 30 ? 'sla-danger' : min <= 120 ? 'sla-warn' : 'sla-ok';
  return (
    <span className={`sla ${cls}`}>
      <Icon name="clock" size={13} />
      {m}m {s}s
    </span>
  );
}

export default function Queue() {
  const { openApplication, statuses, toast } = useApp();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All');
  const [sort, setSort] = useState({ key: 'priority', dir: 1 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 650);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const onSlash = (e) => {
      if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) {
        e.preventDefault();
        document.getElementById('queue-search')?.focus();
      }
    };
    window.addEventListener('keydown', onSlash);
    return () => window.removeEventListener('keydown', onSlash);
  }, []);

  const rows = useMemo(() => {
    const prioRank = { High: 0, Medium: 1, Low: 2 };
    let out = applications.map((a) => ({ ...a, status: statuses[a.id] || a.status }));
    if (query) {
      const q = query.toLowerCase();
      out = out.filter((a) => [a.name, a.city, a.sector, a.id, a.product].join(' ').toLowerCase().includes(q));
    }
    if (filter === 'Needs review') out = out.filter((a) => ['Refer to Analyst', 'In Review', 'New'].includes(a.status));
    if (filter === 'High priority') out = out.filter((a) => a.priority === 'High');
    if (filter === 'Auto-decisioned') out = out.filter((a) => a.status.startsWith('Auto'));
    out.sort((a, b) => {
      const dir = sort.dir;
      switch (sort.key) {
        case 'priority': return (prioRank[a.priority] - prioRank[b.priority]) * dir || (a.slaMin ?? 9e9) - (b.slaMin ?? 9e9);
        case 'amount': return (a.amountL - b.amountL) * dir;
        case 'sla': return ((a.slaMin ?? 9e9) - (b.slaMin ?? 9e9)) * dir;
        case 'name': return a.name.localeCompare(b.name) * dir;
        default: return 0;
      }
    });
    return out;
  }, [query, filter, sort, statuses]);

  const th = (key, label) => (
    <th onClick={() => setSort((s) => ({ key, dir: s.key === key ? -s.dir : 1 }))}>
      {label}
      {sort.key === key && <span style={{ marginLeft: 4 }}>{sort.dir === 1 ? '↑' : '↓'}</span>}
    </th>
  );

  return (
    <>
      <Topbar
        title="Application Queue"
        sub={`${new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })} · MSME working capital & term loans`}
      />

      <div className="kpi-grid stagger" data-tour="kpis">
        {queueKpis.map((k) => (
          <div key={k.label} className="card kpi hoverable">
            <div className="kpi-label"><Icon name={k.icon} size={14} style={{ color: 'var(--amber)' }} />{k.label}</div>
            <div className="kpi-value">
              {loading ? <Skeleton w={80} h={28} /> : (
                <AnimatedNumber value={k.value} decimals={k.decimals || 0} prefix={k.prefix || ''} suffix={k.suffix || ''} />
              )}
            </div>
            <div className={`kpi-delta ${k.dir}`}>
              {k.dir === 'up' ? '▲' : k.dir === 'down' ? '▼' : '•'} {k.delta}
            </div>
          </div>
        ))}
      </div>

      <div className="card fade-up" style={{ animationDelay: '180ms' }} data-tour="queue-table">
        <div style={{ display: 'flex', gap: 12, padding: '16px 16px 12px', flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ position: 'relative', flex: '1 1 240px', maxWidth: 340 }}>
            <Icon name="search" size={15} style={{ position: 'absolute', left: 12, top: 11, color: 'var(--ink-3)' }} />
            <input
              id="queue-search"
              className="input"
              style={{ paddingLeft: 36 }}
              placeholder="Search borrower, city, sector…  ( / )"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {FILTERS.map((f) => (
              <button key={f} className={`chip ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
                {f}
              </button>
            ))}
          </div>
          <button
            className="btn btn-ghost btn-sm"
            style={{ marginLeft: 'auto' }}
            onClick={() => toast('Queue refreshed', 'Synced with LOS — no new referrals since 12:41 IST.', 'success', 2800)}
          >
            <Icon name="download" size={14} /> Sync LOS
          </button>
        </div>

        <div className="table-wrap">
          {loading ? (
            <div style={{ padding: 16, display: 'grid', gap: 12 }}>
              {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} h={44} />)}
            </div>
          ) : rows.length === 0 ? (
            <EmptyState
              icon="search"
              title="No applications match"
              sub={`Nothing in the queue matches “${query || filter}”. Try clearing the search or switching filters.`}
              action={<button className="btn btn-ghost btn-sm" onClick={() => { setQuery(''); setFilter('All'); }}>Clear filters</button>}
            />
          ) : (
            <table className="data">
              <thead>
                <tr>
                  {th('name', 'Borrower')}
                  <th>Product</th>
                  {th('amount', 'Amount')}
                  {th('priority', 'Priority')}
                  <th>Status</th>
                  {th('sla', 'SLA')}
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {rows.map((a) => {
                  const clickable = !a.status.startsWith('Auto');
                  return (
                    <tr
                      key={a.id}
                      onClick={() => clickable
                        ? openApplication(a)
                        : toast('Already decisioned', `${a.name} was ${a.status.toLowerCase()} straight-through (score ${a.preScore}).`, 'info', 3200)}
                      style={a.hero ? { background: 'var(--amber-soft)' } : undefined}
                      title={clickable ? 'Open application' : undefined}
                    >
                      <td>
                        <div className="applicant-cell">
                          <div className="applicant-avatar" style={{ background: avatarColor(a.name) }}>{initials(a.name)}</div>
                          <div>
                            <div className="applicant-name">{a.name} {a.hero && <span className="pill pill-medium" style={{ marginLeft: 6 }}>demo case</span>}</div>
                            <div className="applicant-meta num">{a.id} · {a.sector} · {a.city}</div>
                          </div>
                        </div>
                      </td>
                      <td><span style={{ color: 'var(--ink-2)' }}>{a.product}</span><div className="applicant-meta">{a.tenureM} mo</div></td>
                      <td className="num" style={{ fontWeight: 650 }}>{fmtL(a.amountL)}</td>
                      <td><span className={`pill pill-${a.priority.toLowerCase()}`}>{a.priority}</span></td>
                      <td><span className={`pill ${STATUS_PILL[a.status] || 'pill-gray'}`}>{a.status}</span></td>
                      <td><SlaCell min={a.slaMin} /></td>
                      <td style={{ color: 'var(--ink-3)' }}>{clickable && <Icon name="chevronR" size={15} />}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </>
  );
}

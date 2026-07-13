import { useEffect, useMemo, useRef, useState } from 'react';
import Icon from '../components/Icon.jsx';
import { applications } from '../data/demo.js';
import { useApp } from '../state/AppContext.jsx';

export default function CommandPalette() {
  const { panel, setPanel, navigate, openApplication, toggleTheme, toast, setTourStep } = useApp();
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const inputRef = useRef(null);
  const open = panel === 'palette';

  useEffect(() => {
    if (open) { setQ(''); setSel(0); setTimeout(() => inputRef.current?.focus(), 40); }
  }, [open]);

  const items = useMemo(() => {
    const nav = [
      { group: 'Navigate', icon: 'inbox', label: 'Application Queue', desc: '14 awaiting review', run: () => navigate('queue'), kbd: '1' },
      { group: 'Navigate', icon: 'pie', label: 'Portfolio', desc: '₹1,240 Cr AUM', run: () => navigate('portfolio'), kbd: '2' },
      { group: 'Navigate', icon: 'eye', label: 'Early Warning', desc: '38 on watchlist', run: () => navigate('warning'), kbd: '3' },
    ];
    const actions = [
      { group: 'Actions', icon: 'moon', label: 'Toggle dark mode', desc: 'Switch theme', run: toggleTheme, kbd: 'D' },
      { group: 'Actions', icon: 'question', label: 'Restart product tour', desc: 'Guided walkthrough', run: () => { localStorage.removeItem('fs-tour-done'); setTourStep(0); } },
      { group: 'Actions', icon: 'download', label: 'Sync with LOS', desc: 'Pull new referrals', run: () => toast('Queue refreshed', 'Synced with LOS — no new referrals.', 'success', 2600) },
    ];
    const apps = applications
      .filter((a) => !a.status.startsWith('Auto'))
      .map((a) => ({
        group: 'Applications', icon: 'doc',
        label: a.name, desc: `${a.id} · ${a.city} · ₹${a.amountL}L ${a.product}`,
        run: () => openApplication(a),
      }));
    const all = [...nav, ...actions, ...apps];
    if (!q) return all;
    const needle = q.toLowerCase();
    return all.filter((i) => (i.label + ' ' + i.desc).toLowerCase().includes(needle));
  }, [q, navigate, openApplication, toggleTheme, toast, setTourStep]);

  useEffect(() => { setSel(0); }, [q]);

  if (!open) return null;

  const runItem = (item) => { setPanel(null); item.run(); };

  const onKey = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(s + 1, items.length - 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
    if (e.key === 'Enter' && items[sel]) runItem(items[sel]);
    if (e.key === 'Escape') setPanel(null);
  };

  let lastGroup = null;

  return (
    <div className="palette" onMouseDown={(e) => e.target === e.currentTarget && setPanel(null)}>
      <div className="palette-box">
        <div className="palette-input">
          <Icon name="search" size={17} style={{ color: 'var(--ink-3)' }} />
          <input
            ref={inputRef} placeholder="Search applications, screens, actions…"
            value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={onKey}
          />
          <kbd>esc</kbd>
        </div>
        <div className="palette-list">
          {items.length === 0 && (
            <div style={{ padding: '28px 16px', textAlign: 'center', color: 'var(--ink-3)', fontSize: 13 }}>
              No matches for “{q}” — try a borrower name or “dark”.
            </div>
          )}
          {items.map((item, i) => {
            const header = item.group !== lastGroup ? <div className="palette-section" key={item.group}>{item.group}</div> : null;
            lastGroup = item.group;
            return (
              <div key={item.label + i}>
                {header}
                <button
                  className={`palette-item ${i === sel ? 'sel' : ''}`}
                  onMouseEnter={() => setSel(i)}
                  onClick={() => runItem(item)}
                >
                  <Icon name={item.icon} size={16} style={{ color: 'var(--ink-3)' }} />
                  <span style={{ fontWeight: 550 }}>{item.label}</span>
                  <span className="desc">{item.desc}</span>
                  {item.kbd && <kbd>{item.kbd}</kbd>}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

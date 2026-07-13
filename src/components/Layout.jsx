import Icon from './Icon.jsx';
import { useApp } from '../state/AppContext.jsx';

const NAV = [
  { section: 'Underwriting' },
  { key: 'queue', label: 'Application Queue', icon: 'inbox', badge: 14, kbd: '1' },
  { section: 'Portfolio' },
  { key: 'portfolio', label: 'Portfolio', icon: 'pie', kbd: '2' },
  { key: 'warning', label: 'Early Warning', icon: 'eye', kbd: '3' },
];

export function Sidebar() {
  const { screen, navigate, sidebarOpen, setSidebarOpen, setTourStep } = useApp();
  return (
    <>
      {sidebarOpen && (
        <div className="overlay" style={{ zIndex: 35, background: 'rgba(10,17,30,0.4)' }} onClick={() => setSidebarOpen(false)} />
      )}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`} data-tour="sidebar">
        <div className="brand">
          <div className="brand-mark"><Icon name="logo" size={20} sw={2.4} style={{ color: 'var(--amber)' }} /></div>
          <div>
            <div className="brand-name">FlowScore</div>
            <div className="brand-sub">Credit Intelligence</div>
          </div>
        </div>

        {NAV.map((item, i) =>
          item.section ? (
            <div key={i} className="nav-section">{item.section}</div>
          ) : (
            <button
              key={item.key}
              className={`nav-item ${screen === item.key || (item.key === 'queue' && ['analysis', 'dashboard', 'memo'].includes(screen)) ? 'active' : ''}`}
              onClick={() => navigate(item.key)}
            >
              <Icon name={item.icon} size={17} />
              {item.label}
              {item.badge ? <span className="nav-badge num">{item.badge}</span> : <kbd className="kbd-hint">{item.kbd}</kbd>}
            </button>
          )
        )}

        <div className="nav-section">Workspace</div>
        <button className="nav-item" onClick={() => { localStorage.removeItem('fs-tour-done'); setTourStep(0); }}>
          <Icon name="question" size={17} />
          Product tour
        </button>

        <div className="sidebar-footer">
          <button className="user-chip">
            <div className="avatar">AV</div>
            <div>
              <div className="user-name">Ananya Venkatesh</div>
              <div className="user-role">Senior Credit Analyst</div>
            </div>
          </button>
          <div style={{ padding: '10px 10px 0', fontSize: 10.5, color: '#5f7396', lineHeight: 1.5 }}>
            Apex Capital NBFC · Model v2.4.1
            <br />RBI DLG-compliant · SOC 2
          </div>
        </div>
      </aside>
    </>
  );
}

export function Topbar({ title, sub, back, onBack }) {
  const { theme, toggleTheme, setPanel, notifications, setSidebarOpen } = useApp();
  const unread = notifications.filter((n) => n.unread).length;
  return (
    <div className="topbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, minWidth: 0 }}>
        <button className="icon-btn mobile-menu" onClick={() => setSidebarOpen(true)} aria-label="Menu">
          <Icon name="menu" size={17} />
        </button>
        {back && (
          <button className="icon-btn" onClick={onBack} aria-label="Back">
            <Icon name="back" size={17} />
          </button>
        )}
        <div style={{ minWidth: 0 }}>
          <div className="page-title">{title}</div>
          {sub && <div className="page-sub">{sub}</div>}
        </div>
      </div>
      <div className="topbar-actions">
        <button className="search-trigger" onClick={() => setPanel('palette')} data-tour="palette">
          <Icon name="search" size={15} />
          <span className="st-label">Search or jump to…</span>
          <kbd>Ctrl K</kbd>
        </button>
        <button className="icon-btn" onClick={() => setPanel('notifications')} aria-label="Notifications" data-tour="notifications">
          <Icon name="bell" size={17} />
          {unread > 0 && <span className="dot" />}
        </button>
        <button className="icon-btn" onClick={toggleTheme} aria-label="Toggle theme" data-tour="theme">
          <Icon name={theme === 'light' ? 'moon' : 'sun'} size={17} />
        </button>
      </div>
    </div>
  );
}

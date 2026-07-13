import Icon from '../components/Icon.jsx';
import { EmptyState } from '../components/ui.jsx';
import { useApp } from '../state/AppContext.jsx';

export default function NotificationDrawer() {
  const { panel, setPanel, notifications, setNotifications } = useApp();
  if (panel !== 'notifications') return null;

  const markAll = () => setNotifications((ns) => ns.map((n) => ({ ...n, unread: false })));
  const clearAll = () => setNotifications([]);

  return (
    <>
      <div className="overlay" style={{ background: 'rgba(10,17,30,0.25)', backdropFilter: 'none' }} onClick={() => setPanel(null)} />
      <div className="drawer">
        <div className="drawer-head">
          <div style={{ fontWeight: 700, fontSize: 15 }}>Notifications</div>
          <div style={{ display: 'flex', gap: 6 }}>
            {notifications.length > 0 && (
              <>
                <button className="btn btn-ghost btn-sm" onClick={markAll}>Mark read</button>
                <button className="btn btn-ghost btn-sm" onClick={clearAll}>Clear</button>
              </>
            )}
            <button className="icon-btn" style={{ width: 30, height: 30 }} onClick={() => setPanel(null)} aria-label="Close">
              <Icon name="x" size={14} />
            </button>
          </div>
        </div>
        <div style={{ overflowY: 'auto', flex: 1 }}>
          {notifications.length === 0 ? (
            <EmptyState icon="bell" title="All caught up" sub="No notifications — the engine will nudge you when something needs a human." />
          ) : (
            notifications.map((n) => (
              <div key={n.id} className={`notif ${n.unread ? 'unread' : ''}`}>
                <div style={{
                  width: 34, height: 34, borderRadius: 10, flex: 'none', display: 'grid', placeItems: 'center',
                  background: 'var(--surface-press)', color: 'var(--ink-2)',
                }}>
                  <Icon name={n.icon} size={15} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: 13 }}>{n.title}</div>
                  <div style={{ fontSize: 12.5, color: 'var(--ink-2)' }}>{n.body}</div>
                  <div className="notif-time">{n.time}</div>
                </div>
                {n.unread && <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--amber)', marginLeft: 'auto', flex: 'none', marginTop: 6 }} />}
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}

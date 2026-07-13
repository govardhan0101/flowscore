import { useEffect } from 'react';
import { Modal } from '../components/ui.jsx';
import { useApp } from '../state/AppContext.jsx';

const ROWS = [
  ['Ctrl K', 'Command palette'],
  ['1 / 2 / 3', 'Queue · Portfolio · Early Warning'],
  ['/', 'Focus queue search'],
  ['D', 'Toggle dark mode'],
  ['?', 'This help'],
  ['Esc', 'Close any panel'],
];

/* Global keyboard shortcuts + help modal */
export default function Shortcuts() {
  const { panel, setPanel, navigate, toggleTheme } = useApp();

  useEffect(() => {
    const onKey = (e) => {
      const typing = ['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName);
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPanel((p) => (p === 'palette' ? null : 'palette'));
        return;
      }
      if (typing || e.ctrlKey || e.metaKey || e.altKey) return;
      switch (e.key) {
        case '1': navigate('queue'); break;
        case '2': navigate('portfolio'); break;
        case '3': navigate('warning'); break;
        case 'd': case 'D': toggleTheme(); break;
        case '?': setPanel((p) => (p === 'shortcuts' ? null : 'shortcuts')); break;
        case 'Escape': setPanel(null); break;
        default: break;
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [navigate, setPanel, toggleTheme]);

  return (
    <Modal open={panel === 'shortcuts'} onClose={() => setPanel(null)} icon="command" title="Keyboard shortcuts">
      <div style={{ display: 'grid', gap: 9, marginTop: 8 }}>
        {ROWS.map(([k, label]) => (
          <div key={k} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>{label}</span>
            <kbd>{k}</kbd>
          </div>
        ))}
      </div>
    </Modal>
  );
}

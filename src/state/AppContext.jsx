import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { applications, seedAudit, seedNotifications } from '../data/demo.js';

const Ctx = createContext(null);

let toastSeq = 100;

export function AppProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem('fs-theme') || 'light');
  const [screen, setScreen] = useState('queue');
  const [activeAppId, setActiveAppId] = useState(null);
  const [statuses, setStatuses] = useState({}); // id -> status override
  const [analysisDone, setAnalysisDone] = useState(false);
  const [decision, setDecision] = useState(null); // 'approved' | 'rejected'
  const [toasts, setToasts] = useState([]);
  const [notifications, setNotifications] = useState(seedNotifications);
  const [audit, setAudit] = useState(seedAudit);
  const [panel, setPanel] = useState(null); // 'notifications' | 'assistant' | 'palette' | 'shortcuts'
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [tourStep, setTourStep] = useState(() =>
    localStorage.getItem('fs-tour-done') ? -1 : 0
  );
  const timersRef = useRef({});

  const toggleTheme = useCallback(() => {
    setTheme((t) => {
      const next = t === 'light' ? 'dark' : 'light';
      localStorage.setItem('fs-theme', next);
      return next;
    });
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((ts) => ts.map((t) => (t.id === id ? { ...t, leaving: true } : t)));
    setTimeout(() => setToasts((ts) => ts.filter((t) => t.id !== id)), 240);
  }, []);

  const toast = useCallback((title, body, tone = 'info', ttl = 4200) => {
    const id = ++toastSeq;
    setToasts((ts) => [...ts.slice(-3), { id, title, body, tone }]);
    timersRef.current[id] = setTimeout(() => dismissToast(id), ttl);
    return id;
  }, [dismissToast]);

  const addAudit = useCallback((text, tone = 'blue') => {
    const time = new Date().toLocaleTimeString('en-IN', { hour12: false });
    setAudit((a) => [...a, { time, text, tone }]);
  }, []);

  const notify = useCallback((title, body, icon = 'bell') => {
    setNotifications((ns) => [{ id: Date.now(), icon, title, body, time: 'Just now', unread: true }, ...ns]);
  }, []);

  const navigate = useCallback((s) => {
    setScreen(s);
    setSidebarOpen(false);
    setPanel(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openApplication = useCallback((app) => {
    setActiveAppId(app.id);
    setAnalysisDone(false);
    setDecision(null);
    navigate('analysis');
  }, [navigate]);

  const value = useMemo(() => ({
    theme, toggleTheme,
    screen, navigate,
    activeApp: applications.find((a) => a.id === activeAppId) || null,
    openApplication,
    statuses, setStatuses,
    analysisDone, setAnalysisDone,
    decision, setDecision,
    toasts, toast, dismissToast,
    notifications, setNotifications, notify,
    audit, addAudit,
    panel, setPanel,
    sidebarOpen, setSidebarOpen,
    tourStep, setTourStep,
  }), [theme, toggleTheme, screen, navigate, activeAppId, openApplication, statuses,
    analysisDone, decision, toasts, toast, dismissToast, notifications, notify,
    audit, addAudit, panel, sidebarOpen, tourStep]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useApp = () => useContext(Ctx);

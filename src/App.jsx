import { useEffect } from 'react';
import { AppProvider, useApp } from './state/AppContext.jsx';
import { Sidebar } from './components/Layout.jsx';
import { ToastStack } from './components/ui.jsx';
import Queue from './screens/Queue.jsx';
import Analysis from './screens/Analysis.jsx';
import Dashboard from './screens/Dashboard.jsx';
import Memo from './screens/Memo.jsx';
import Portfolio from './screens/Portfolio.jsx';
import EarlyWarning from './screens/EarlyWarning.jsx';
import NotificationDrawer from './features/Notifications.jsx';
import CommandPalette from './features/CommandPalette.jsx';
import Assistant from './features/Assistant.jsx';
import Tour from './features/Tour.jsx';
import Shortcuts from './features/Shortcuts.jsx';

const SCREENS = {
  queue: Queue,
  analysis: Analysis,
  dashboard: Dashboard,
  memo: Memo,
  portfolio: Portfolio,
  warning: EarlyWarning,
};

function Shell() {
  const { theme, screen } = useApp();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const Screen = SCREENS[screen] || Queue;

  return (
    <div className="shell">
      <Sidebar />
      <main className="main">
        <Screen key={screen} />
      </main>
      <ToastStack />
      <NotificationDrawer />
      <CommandPalette />
      <Assistant />
      <Shortcuts />
      <Tour />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Shell />
    </AppProvider>
  );
}

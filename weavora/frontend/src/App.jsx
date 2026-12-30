import { useEffect, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import AuthPage from './pages/AuthPage.jsx';
import HomePage from './pages/HomePage.jsx';
import WorkspacesPage from './pages/WorkspacesPage.jsx';
import { fetchHealth } from './services/api.js';

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [health, setHealth] = useState(null);

  useEffect(() => {
    fetchHealth()
      .then((data) => setHealth(data))
      .catch(() => setHealth({ status: 'offline' }));
  }, []);

  return (
    <div className="app-shell">
      <Navbar activeTab={activeTab} onSelectTab={setActiveTab} health={health} />
      <main className="app-main">
        {activeTab === 'overview' && <HomePage health={health} onNavigate={setActiveTab} />}
        {activeTab === 'workspaces' && <WorkspacesPage />}
        {activeTab === 'auth' && <AuthPage />}
      </main>
      <footer className="app-footer">
        Weavora · Preserving Culture, Craft &amp; Living Heritage
      </footer>
    </div>
  );
}

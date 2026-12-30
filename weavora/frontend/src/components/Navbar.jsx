import { DashboardIcon, LayersIcon, ShieldIcon, WeavoraLogo } from './Icons.jsx';

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: DashboardIcon },
  { id: 'workspaces', label: 'Workspaces', icon: LayersIcon },
  { id: 'auth', label: 'Sign In', icon: ShieldIcon },
];

export default function Navbar({ activeTab, onSelectTab, health }) {
  const isOnline = health?.status === 'ok';

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="brand-group" onClick={() => onSelectTab('overview')} role="button" tabIndex={0}>
          <WeavoraLogo size={32} />
          <span className="brand-name">Weavora</span>
          <span className="brand-tag">Phase 2 UI</span>
        </div>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                className={`nav-tab ${activeTab === item.id ? 'active' : ''}`}
                onClick={() => onSelectTab(item.id)}
              >
                <Icon />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="nav-actions">
          <span className={`status-pill ${isOnline ? 'online' : 'offline'}`}>
            <span className="status-dot" />
            {isOnline ? `API Online (${health.database})` : 'API Offline'}
          </span>
        </div>
      </div>
    </header>
  );
}

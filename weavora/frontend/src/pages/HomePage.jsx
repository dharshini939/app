import {
  ArrowRightIcon,
  DatabaseIcon,
  LayersIcon,
  ServerIcon,
  SmartphoneIcon,
  SparklesIcon,
} from '../components/Icons.jsx';

const ARCHITECTURE_LAYERS = [
  {
    title: 'Frontend Web',
    badge: 'React + Vite',
    description: 'Responsive web workspace with unified design tokens, SVG icons, and live API telemetry.',
    icon: LayersIcon,
    tone: '',
  },
  {
    title: 'Backend API',
    badge: 'Node + Express',
    description: 'Modular REST controllers, auth endpoints, CORS middleware, and structured error handling.',
    icon: ServerIcon,
    tone: 'teal',
  },
  {
    title: 'Database Layer',
    badge: 'SQLite / Postgres',
    description: 'Relational schema covering users, sessions, workspaces, and audit logs with seed data.',
    icon: DatabaseIcon,
    tone: 'green',
  },
  {
    title: 'Mobile & Desktop',
    badge: 'Flutter M3',
    description: 'Cross-platform Material 3 client synchronized with Weavora palette, typography, and routes.',
    icon: SmartphoneIcon,
    tone: 'amber',
  },
];

export default function HomePage({ health, onNavigate }) {
  const apiState = health?.status === 'ok' ? 'Connected' : 'Standby';

  return (
    <div>
      <section className="hero-card">
        <div>
          <span className="hero-eyebrow">
            <SparklesIcon />
            Weavora Platform · Phase 2 UI/UX
          </span>
          <h1 className="hero-title">Design-first full-stack workspace, unified across every screen.</h1>
          <p className="hero-subtitle">
            Consistent Indigo & Cyan visual language, clear typography, and modular layouts connecting your
            web client, API service, relational database, and Flutter app.
          </p>
        </div>

        <div className="hero-actions">
          <button type="button" className="btn btn-hero-light" onClick={() => onNavigate('workspaces')}>
            <span>Explore Workspaces</span>
            <ArrowRightIcon />
          </button>
          <button type="button" className="btn btn-hero-ghost" onClick={() => onNavigate('auth')}>
            Sign In
          </button>
        </div>
      </section>

      <section className="metrics-grid" aria-label="Platform summary">
        <div className="metric-card">
          <div className="metric-label">Architecture Layers</div>
          <div className="metric-value">4 / 4</div>
          <div className="metric-hint">Frontend · Backend · DB · App</div>
        </div>
        <div className="metric-card">
          <div className="metric-label">Backend Gateway</div>
          <div className="metric-value">{apiState}</div>
          <div className="metric-hint">{health?.database ? `Engine: ${health.database}` : 'Port 5000 ready'}</div>
        </div>
        <div className="metric-card">
          <div className="metric-label">Schema Tables</div>
          <div className="metric-value">4 Tables</div>
          <div className="metric-hint">Users · Sessions · Workspaces · Logs</div>
        </div>
        <div className="metric-card">
          <div className="metric-label">Design System</div>
          <div className="metric-value">M3 + Web</div>
          <div className="metric-hint">Synchronized tokens & icons</div>
        </div>
      </section>

      <div className="section-header">
        <div>
          <h2 className="section-title">System Architecture</h2>
          <p className="section-subtitle">Each layer shares consistent naming, configuration, and visual standards.</p>
        </div>
      </div>

      <section className="card-grid">
        {ARCHITECTURE_LAYERS.map((layer) => {
          const Icon = layer.icon;
          return (
            <article key={layer.title} className="card">
              <div className={`card-icon ${layer.tone}`}>
                <Icon />
              </div>
              <div className="card-title-row">
                <h3>{layer.title}</h3>
                <span className="tag-pill">{layer.badge}</span>
              </div>
              <p>{layer.description}</p>
            </article>
          );
        })}
      </section>
    </div>
  );
}

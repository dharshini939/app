import { useEffect, useState } from 'react';
import { fetchHealth } from '../services/api.js';

const LAYERS = [
  { title: 'Frontend', description: 'React + Vite client inside weavora/frontend/' },
  { title: 'Backend', description: 'Node.js + Express REST API inside weavora/backend/' },
  { title: 'Database', description: 'SQL schema, migrations, and seeds in weavora/database/' },
  { title: 'Application', description: 'Flutter mobile/desktop app inside weavora/application/' },
];

export default function HomePage() {
  const [backendStatus, setBackendStatus] = useState('checking...');

  useEffect(() => {
    fetchHealth()
      .then((data) => setBackendStatus(`Backend: ${data.status} (${data.database})`))
      .catch(() => setBackendStatus('Backend: offline (start server on port 5000)'));
  }, []);

  return (
    <section>
      <h1>Weavora Workspace</h1>
      <p>Phase 1 modular project structure is initialized and ready for feature development.</p>
      <span className="status-badge">{backendStatus}</span>

      <div className="card-grid">
        {LAYERS.map((layer) => (
          <article key={layer.title} className="card">
            <h2>{layer.title}</h2>
            <p>{layer.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

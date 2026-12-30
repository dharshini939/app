import { useState } from 'react';
import { LayersIcon, PlusIcon, SearchIcon } from '../components/Icons.jsx';

const INITIAL_WORKSPACES = [
  {
    id: 1,
    name: 'Weavora Core',
    slug: 'weavora-core',
    status: 'Active',
    description: 'Primary full-stack workspace for shared API services and schema migrations.',
  },
  {
    id: 2,
    name: 'Design System',
    slug: 'design-system',
    status: 'UI Kit',
    description: 'Brand palette, typography scale, SVG iconography, and Material 3 theme tokens.',
  },
  {
    id: 3,
    name: 'Mobile Client',
    slug: 'mobile-client',
    status: 'Flutter',
    description: 'Cross-platform Flutter screens consuming /api/health and /api/auth endpoints.',
  },
];

export default function WorkspacesPage() {
  const [workspaces, setWorkspaces] = useState(INITIAL_WORKSPACES);
  const [query, setQuery] = useState('');
  const [newName, setNewName] = useState('');

  const filtered = workspaces.filter(
    (item) =>
      item.name.toLowerCase().includes(query.toLowerCase()) ||
      item.description.toLowerCase().includes(query.toLowerCase())
  );

  function handleAddWorkspace(event) {
    event.preventDefault();
    const trimmed = newName.trim();
    if (!trimmed) return;

    const slug = trimmed.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    setWorkspaces((prev) => [
      {
        id: Date.now(),
        name: trimmed,
        slug: slug || 'workspace',
        status: 'Draft',
        description: 'Newly initialized Weavora workspace ready for Phase 3 feature wiring.',
      },
      ...prev,
    ]);
    setNewName('');
  }

  return (
    <div>
      <div className="section-header" style={{ marginTop: 0 }}>
        <div>
          <h1 className="section-title" style={{ fontSize: '1.5rem' }}>Workspaces</h1>
          <p className="section-subtitle">Manage modular project spaces across the Weavora platform.</p>
        </div>
      </div>

      <div className="toolbar">
        <div className="input-wrap">
          <span className="input-icon">
            <SearchIcon />
          </span>
          <input
            type="search"
            className="text-input with-icon"
            placeholder="Filter workspaces by name or description..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <form onSubmit={handleAddWorkspace} style={{ display: 'flex', gap: '0.5rem' }}>
          <input
            type="text"
            className="text-input"
            placeholder="New workspace name"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
          />
          <button type="submit" className="btn btn-primary">
            <PlusIcon />
            <span>Create</span>
          </button>
        </form>
      </div>

      <section className="card-grid">
        {filtered.map((item) => (
          <article key={item.id} className="card">
            <div className="card-icon">
              <LayersIcon />
            </div>
            <div className="card-title-row">
              <h3>{item.name}</h3>
              <span className="tag-pill">{item.status}</span>
            </div>
            <p>{item.description}</p>
            <p style={{ marginTop: '0.75rem', fontSize: '0.78rem', color: '#4f46e5', fontWeight: 600 }}>
              /{item.slug}
            </p>
          </article>
        ))}
      </section>
    </div>
  );
}

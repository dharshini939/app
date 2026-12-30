import { useEffect, useState } from 'react';
import { CompassIcon, PlusIcon, SearchIcon } from '../components/Icons.jsx';
import { INDIAN_HERITAGE_STORIES } from '../data/indianHeritageData.js';
import { fetchHeritageEntries } from '../services/api.js';

const FILTER_OPTIONS = ['All', 'Crafts', 'Sites', 'Folk Arts', 'Traditions', 'Culinary'];

export default function ExplorePage({ initialCategory = 'All' }) {
  const [collections, setCollections] = useState(INDIAN_HERITAGE_STORIES);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [expandedId, setExpandedId] = useState(INDIAN_HERITAGE_STORIES[0].id);
  const [query, setQuery] = useState('');
  const [newTitle, setNewTitle] = useState('');

  useEffect(() => {
    setSelectedCategory(initialCategory || 'All');
  }, [initialCategory]);

  useEffect(() => {
    fetchHeritageEntries()
      .then((res) => {
        if (Array.isArray(res?.entries) && res.entries.length > 0) {
          setCollections(res.entries);
        }
      })
      .catch(() => {});
  }, []);

  const filtered = collections.filter((item) => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const q = query.toLowerCase();
    const matchesQuery =
      item.title.toLowerCase().includes(q) ||
      item.region.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q) ||
      (item.culturalImportance || '').toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  function handleCreate(event) {
    event.preventDefault();
    const trimmed = newTitle.trim();
    if (!trimmed) return;

    const created = {
      id: `story-${Date.now()}`,
      title: trimmed,
      category: selectedCategory === 'All' ? 'Traditions' : selectedCategory,
      region: 'Community Submission, India',
      eraOrOrigin: 'Living Regional Heritage',
      readTime: '3 min read',
      summary: 'Community-contributed Indian cultural tradition documented in the Weavora archive.',
      traditionsAndPractices: 'Preserved through local artisans, community festivals, and oral history.',
      culturalImportance: 'Strengthens regional identity and passes living heritage to future generations.',
    };
    setCollections((prev) => [created, ...prev]);
    setExpandedId(created.id);
    setNewTitle('');
  }

  return (
    <div>
      <div className="section-header" style={{ marginTop: 0 }}>
        <div>
          <h1 className="section-title" style={{ fontSize: '1.5rem' }}>Explore Indian Culture &amp; Heritage</h1>
          <p className="section-subtitle">
            Discover regional crafts, monuments, classical &amp; folk arts, festivals, and their cultural importance.
          </p>
        </div>
      </div>

      <div className="chip-row" role="tablist" aria-label="Filter by category">
        {FILTER_OPTIONS.map((category) => (
          <button
            key={category}
            type="button"
            className={`filter-chip ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="toolbar">
        <div className="input-wrap">
          <span className="input-icon">
            <SearchIcon />
          </span>
          <input
            type="search"
            className="text-input with-icon"
            placeholder="Search by craft, monument, festival, or region..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <form onSubmit={handleCreate} style={{ display: 'flex', gap: '0.5rem' }}>
          <input
            type="text"
            className="text-input"
            placeholder="Add Indian heritage story title"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
          />
          <button type="submit" className="btn btn-primary">
            <PlusIcon />
            <span>Add</span>
          </button>
        </form>
      </div>

      {filtered.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
          <h3>No matching heritage stories found</h3>
          <p style={{ marginTop: '0.4rem' }}>Try clearing your search or selecting another category.</p>
        </div>
      ) : (
        <section className="card-grid">
          {filtered.map((item) => {
            const isExpanded = expandedId === item.id;
            return (
              <article key={item.id} className="card heritage-story-card">
                <div className="card-icon">
                  <CompassIcon />
                </div>
                <div className="card-title-row">
                  <h3>{item.title}</h3>
                  <span className="tag-pill">{item.category}</span>
                </div>
                <p>{item.summary}</p>

                <div className="heritage-meta-row">
                  <span>Region: {item.region}</span>
                  {item.eraOrOrigin && <small>{item.eraOrOrigin}</small>}
                </div>

                {isExpanded && (
                  <div className="heritage-detail-box">
                    <div>
                      <strong>Traditions &amp; Practices</strong>
                      <p>{item.traditionsAndPractices}</p>
                    </div>
                    <div>
                      <strong>Cultural Importance</strong>
                      <p>{item.culturalImportance}</p>
                    </div>
                  </div>
                )}

                <button
                  type="button"
                  className="btn btn-secondary"
                  style={{ marginTop: '0.85rem', width: '100%' }}
                  onClick={() => setExpandedId(isExpanded ? null : item.id)}
                >
                  {isExpanded ? 'Hide Cultural Details' : 'Read Traditions & Importance'}
                </button>
              </article>
            );
          })}
        </section>
      )}
    </div>
  );
}

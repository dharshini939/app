import { useEffect, useState } from 'react';
import { CompassIcon, PlusIcon, SearchIcon } from '../components/Icons.jsx';

const INITIAL_COLLECTIONS = [
  {
    id: 1,
    name: 'Kanchipuram Silk Weaving',
    category: 'Crafts',
    region: 'Tamil Nadu',
    description: 'Pure mulberry silk and zari weaving traditions preserved across artisan guilds.',
  },
  {
    id: 2,
    name: 'Stepwells & Stone Heritage',
    category: 'Sites',
    region: 'Western India',
    description: 'Architectural water sanctuaries showcasing intricate geometric stone craftsmanship.',
  },
  {
    id: 3,
    name: 'Harvest Folk Rhythms',
    category: 'Folk Arts',
    region: 'Rural Communities',
    description: 'Seasonal songs, percussion ensembles, and communal dances passed down orally.',
  },
  {
    id: 4,
    name: 'Heirloom Millet Kitchens',
    category: 'Culinary',
    region: 'Deccan & South',
    description: 'Indigenous grains, earthen cookware, and traditional festive community recipes.',
  },
];

const FILTER_OPTIONS = ['All', 'Crafts', 'Sites', 'Folk Arts', 'Culinary'];

export default function ExplorePage({ initialCategory = 'All' }) {
  const [collections, setCollections] = useState(INITIAL_COLLECTIONS);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [query, setQuery] = useState('');
  const [newTitle, setNewTitle] = useState('');

  useEffect(() => {
    setSelectedCategory(initialCategory || 'All');
  }, [initialCategory]);

  const filtered = collections.filter((item) => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesQuery =
      item.name.toLowerCase().includes(query.toLowerCase()) ||
      item.region.toLowerCase().includes(query.toLowerCase()) ||
      item.description.toLowerCase().includes(query.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  function handleCreate(event) {
    event.preventDefault();
    const trimmed = newTitle.trim();
    if (!trimmed) return;

    setCollections((prev) => [
      {
        id: Date.now(),
        name: trimmed,
        category: selectedCategory === 'All' ? 'Crafts' : selectedCategory,
        region: 'Community Submission',
        description: 'New cultural heritage story documented in the Weavora archive.',
      },
      ...prev,
    ]);
    setNewTitle('');
  }

  return (
    <div>
      <div className="section-header" style={{ marginTop: 0 }}>
        <div>
          <h1 className="section-title" style={{ fontSize: '1.5rem' }}>Explore Heritage</h1>
          <p className="section-subtitle">
            Discover regional stories, traditional crafts, landmarks, and community submissions.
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
            placeholder="Search by craft, region, or tradition..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <form onSubmit={handleCreate} style={{ display: 'flex', gap: '0.5rem' }}>
          <input
            type="text"
            className="text-input"
            placeholder="Add heritage story title"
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
          <h3>No matching stories found</h3>
          <p style={{ marginTop: '0.4rem' }}>Try clearing your search or choosing another category.</p>
        </div>
      ) : (
        <section className="card-grid">
          {filtered.map((item) => (
            <article key={item.id} className="card">
              <div className="card-icon">
                <CompassIcon />
              </div>
              <div className="card-title-row">
                <h3>{item.name}</h3>
                <span className="tag-pill">{item.category}</span>
              </div>
              <p>{item.description}</p>
              <p style={{ marginTop: '0.75rem', fontSize: '0.78rem', color: '#4f46e5', fontWeight: 600 }}>
                Region: {item.region}
              </p>
            </article>
          ))}
        </section>
      )}
    </div>
  );
}

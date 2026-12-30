import { useEffect, useState } from 'react';
import {
  CraftIcon,
  LandmarkIcon,
  LayersIcon,
  SearchIcon,
  SparklesIcon,
} from '../components/Icons.jsx';
import { ARTS_CRAFTS_DATA, ARTS_DISCIPLINES } from '../data/artsCraftsData.js';
import { fetchArtsCrafts } from '../services/api.js';

const DISCIPLINE_ICON_MAP = {
  Pottery: { icon: LandmarkIcon, tone: 'amber' },
  Weaving: { icon: LayersIcon, tone: '' },
  Painting: { icon: CraftIcon, tone: 'teal' },
  Handicrafts: { icon: SparklesIcon, tone: 'green' },
  'Metal & Stone': { icon: LandmarkIcon, tone: '' },
};

export default function ArtsCraftsPage() {
  const [items, setItems] = useState(ARTS_CRAFTS_DATA);
  const [selectedDiscipline, setSelectedDiscipline] = useState('All');
  const [query, setQuery] = useState('');

  useEffect(() => {
    fetchArtsCrafts()
      .then((res) => {
        if (Array.isArray(res?.items) && res.items.length > 0) {
          setItems(res.items);
        }
      })
      .catch(() => {});
  }, []);

  const filtered = items.filter((item) => {
    const matchesDiscipline = selectedDiscipline === 'All' || item.discipline === selectedDiscipline;
    const q = query.toLowerCase();
    const matchesQuery =
      item.title.toLowerCase().includes(q) ||
      item.region.toLowerCase().includes(q) ||
      item.materials.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.technique.toLowerCase().includes(q) ||
      item.culturalHeritage.toLowerCase().includes(q);
    return matchesDiscipline && matchesQuery;
  });

  return (
    <div>
      <section className="hero-card">
        <div>
          <span className="hero-eyebrow">
            <CraftIcon />
            Phase 15 · Traditional Arts &amp; Crafts
          </span>
          <h1 className="hero-title">Pottery, Handicrafts, Painting, Weaving &amp; Living Craftsmanship.</h1>
          <p className="hero-subtitle">
            Explore India’s artisan mastery—from hand-thrown terracotta and quartz blue pottery to pit-loom silk
            weaving, folk painting, lacquerware toys, and lost-wax bronze casting.
          </p>
        </div>
      </section>

      <section className="metrics-grid" aria-label="Arts and crafts overview">
        <div className="metric-card">
          <div className="metric-label">Craft Disciplines</div>
          <div className="metric-value">5 Forms</div>
          <div className="metric-hint">Pottery · Weaving · Painting · Crafts · Metal</div>
        </div>
        <div className="metric-card">
          <div className="metric-label">Materials</div>
          <div className="metric-value">Natural &amp; Local</div>
          <div className="metric-hint">Clay · Mulberry Silk · Lac · Bamboo</div>
        </div>
        <div className="metric-card">
          <div className="metric-label">Artisan Legacy</div>
          <div className="metric-value">GI Protected</div>
          <div className="metric-hint">Hereditary guilds &amp; collectives</div>
        </div>
      </section>

      <div className="section-header">
        <div>
          <h2 className="section-title">Explore Traditional Art Forms</h2>
          <p className="section-subtitle">
            Filter by craft discipline or search by region, material, or technique.
          </p>
        </div>
      </div>

      <div className="chip-row" role="tablist" aria-label="Filter arts and crafts by discipline">
        {ARTS_DISCIPLINES.map((discipline) => (
          <button
            key={discipline}
            type="button"
            className={`filter-chip ${selectedDiscipline === discipline ? 'active' : ''}`}
            onClick={() => setSelectedDiscipline(discipline)}
          >
            {discipline}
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
            placeholder="Search pottery, weaving, Madhubani, Channapatna, Dokra..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
          <h3>No matching art forms found</h3>
          <p style={{ marginTop: '0.4rem' }}>Try another search term or select All disciplines.</p>
        </div>
      ) : (
        <section className="card-grid">
          {filtered.map((item) => {
            const meta = DISCIPLINE_ICON_MAP[item.discipline] || { icon: CraftIcon, tone: '' };
            const Icon = meta.icon;
            return (
              <article key={item.id} className="card">
                <div className={`card-icon ${meta.tone}`}>
                  <Icon />
                </div>
                <div className="card-title-row">
                  <h3>{item.title}</h3>
                  <span className="tag-pill">{item.discipline}</span>
                </div>
                <p>{item.description}</p>

                <div className="heritage-detail-box">
                  <div>
                    <strong>Materials &amp; Tools</strong>
                    <p>{item.materials}</p>
                  </div>
                  <div>
                    <strong>Craft Technique</strong>
                    <p>{item.technique}</p>
                  </div>
                  <div>
                    <strong>Cultural Heritage</strong>
                    <p>{item.culturalHeritage}</p>
                  </div>
                </div>

                <div className="heritage-meta-row">
                  <span>Region: {item.region}</span>
                </div>
              </article>
            );
          })}
        </section>
      )}
    </div>
  );
}

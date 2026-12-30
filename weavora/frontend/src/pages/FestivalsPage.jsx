import { useEffect, useState } from 'react';
import {
  FestivalsIcon,
  LandmarkIcon,
  SearchIcon,
  SparklesIcon,
} from '../components/Icons.jsx';
import { FESTIVAL_SEASONS, TRADITIONAL_FESTIVALS_DATA } from '../data/festivalsData.js';
import { fetchFestivals } from '../services/api.js';

export default function FestivalsPage() {
  const [festivals, setFestivals] = useState(TRADITIONAL_FESTIVALS_DATA);
  const [selectedSeason, setSelectedSeason] = useState('All');
  const [query, setQuery] = useState('');

  useEffect(() => {
    fetchFestivals()
      .then((res) => {
        if (Array.isArray(res?.festivals) && res.festivals.length > 0) {
          setFestivals(res.festivals);
        }
      })
      .catch(() => {});
  }, []);

  const filtered = festivals.filter((item) => {
    const matchesSeason = selectedSeason === 'All' || item.season === selectedSeason;
    const q = query.toLowerCase();
    const matchesQuery =
      item.name.toLowerCase().includes(q) ||
      item.region.toLowerCase().includes(q) ||
      item.celebration.toLowerCase().includes(q) ||
      item.customs.toLowerCase().includes(q) ||
      item.historicalSignificance.toLowerCase().includes(q);
    return matchesSeason && matchesQuery;
  });

  return (
    <div>
      <section className="hero-card">
        <div>
          <span className="hero-eyebrow">
            <FestivalsIcon />
            Phase 13 · Traditional Festivals
          </span>
          <h1 className="hero-title">Traditional Festivals, Celebrations, Customs &amp; History.</h1>
          <p className="hero-subtitle">
            Discover how India celebrates harvest cycles, lights, spring renewal, and regional milestones—preserving
            living customs and centuries of historical significance.
          </p>
        </div>
      </section>

      <section className="metrics-grid" aria-label="Festival highlights">
        <div className="metric-card">
          <div className="metric-label">Festival Seasons</div>
          <div className="metric-value">4 Cycles</div>
          <div className="metric-hint">Harvest · Autumn · Spring · Regional</div>
        </div>
        <div className="metric-card">
          <div className="metric-label">Cultural Customs</div>
          <div className="metric-value">Living Rituals</div>
          <div className="metric-hint">Kolam · Diyas · Pookkalam · Golu</div>
        </div>
        <div className="metric-card">
          <div className="metric-label">Historical Roots</div>
          <div className="metric-value">Ancient Texts</div>
          <div className="metric-hint">Sangam · Sanskrit · Regional Lore</div>
        </div>
      </section>

      <div className="section-header">
        <div>
          <h2 className="section-title">Explore Traditional Festivals</h2>
          <p className="section-subtitle">
            Filter by season or search by festival name, customs, or historical background.
          </p>
        </div>
      </div>

      <div className="chip-row" role="tablist" aria-label="Filter festivals by season">
        {FESTIVAL_SEASONS.map((season) => (
          <button
            key={season}
            type="button"
            className={`filter-chip ${selectedSeason === season ? 'active' : ''}`}
            onClick={() => setSelectedSeason(season)}
          >
            {season}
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
            placeholder="Search Pongal, Diwali, Onam, Navratri, Holi, Bihu..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
          <h3>No matching festivals found</h3>
          <p style={{ marginTop: '0.4rem' }}>Try another search term or select All seasons.</p>
        </div>
      ) : (
        <section className="card-grid">
          {filtered.map((item) => (
            <article key={item.id} className="card">
              <div className="card-icon amber">
                {item.season === 'Harvest' ? <SparklesIcon /> : <FestivalsIcon />}
              </div>
              <div className="card-title-row">
                <h3>{item.name}</h3>
                <span className="tag-pill">{item.season}</span>
              </div>
              <p>{item.celebration}</p>

              <div className="heritage-detail-box">
                <div>
                  <strong>Celebration &amp; Customs</strong>
                  <p>{item.customs}</p>
                </div>
                <div>
                  <strong>Historical Significance</strong>
                  <p>{item.historicalSignificance}</p>
                </div>
              </div>

              <div className="heritage-meta-row">
                <span>Region: {item.region}</span>
                {item.timing && <small>Observed: {item.timing}</small>}
              </div>
            </article>
          ))}
        </section>
      )}
    </div>
  );
}

import { useEffect, useState } from 'react';
import {
  GlobeIcon,
  LandmarkIcon,
  SearchIcon,
  SparklesIcon,
} from '../components/Icons.jsx';
import { HISTORICAL_PLACES_DATA, PLACE_TYPES } from '../data/historicalPlacesData.js';
import { fetchHistoricalPlaces } from '../services/api.js';

export default function HistoricalPlacesPage() {
  const [places, setPlaces] = useState(HISTORICAL_PLACES_DATA);
  const [selectedType, setSelectedType] = useState('All');
  const [query, setQuery] = useState('');

  useEffect(() => {
    fetchHistoricalPlaces()
      .then((res) => {
        if (Array.isArray(res?.places) && res.places.length > 0) {
          setPlaces(res.places);
        }
      })
      .catch(() => {});
  }, []);

  const filtered = places.filter((item) => {
    const matchesType = selectedType === 'All' || item.placeType === selectedType;
    const q = query.toLowerCase();
    const matchesQuery =
      item.name.toLowerCase().includes(q) ||
      item.location.toLowerCase().includes(q) ||
      item.eraBuilt.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.architecturalHighlights.toLowerCase().includes(q) ||
      item.culturalSignificance.toLowerCase().includes(q);
    return matchesType && matchesQuery;
  });

  return (
    <div>
      <section className="hero-card">
        <div>
          <span className="hero-eyebrow">
            <LandmarkIcon />
            Phase 16 · Historical Places
          </span>
          <h1 className="hero-title">Historical Monuments, Heritage Buildings, Temples &amp; Cultural Sites.</h1>
          <p className="hero-subtitle">
            Journey through India’s architectural marvels—from granite Chola temples and Vijayanagara stone chariots
            to subterranean stepwells, rock-cut sanctuaries, and sustainable timber mansions.
          </p>
        </div>
      </section>

      <section className="metrics-grid" aria-label="Historical places highlights">
        <div className="metric-card">
          <div className="metric-label">Site Categories</div>
          <div className="metric-value">4 Types</div>
          <div className="metric-hint">Temples · Monuments · Buildings · Sites</div>
        </div>
        <div className="metric-card">
          <div className="metric-label">UNESCO Heritage</div>
          <div className="metric-value">5 Featured</div>
          <div className="metric-hint">Thanjavur · Hampi · Patan · Konark · Ellora</div>
        </div>
        <div className="metric-card">
          <div className="metric-label">Timeline</div>
          <div className="metric-value">2,200+ Yrs</div>
          <div className="metric-hint">Rock-cut caves to Chola granite &amp; palaces</div>
        </div>
      </section>

      <div className="section-header">
        <div>
          <h2 className="section-title">Explore Historical Locations</h2>
          <p className="section-subtitle">
            Filter by monument type or search by place, dynasty, or architectural detail.
          </p>
        </div>
      </div>

      <div className="chip-row" role="tablist" aria-label="Filter historical places by type">
        {PLACE_TYPES.map((placeType) => (
          <button
            key={placeType}
            type="button"
            className={`filter-chip ${selectedType === placeType ? 'active' : ''}`}
            onClick={() => setSelectedType(placeType)}
          >
            {placeType}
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
            placeholder="Search Thanjavur, Hampi, Rani ki Vav, Konark, Ajanta..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
          <h3>No matching historical places found</h3>
          <p style={{ marginTop: '0.4rem' }}>Try another search term or select All site types.</p>
        </div>
      ) : (
        <section className="card-grid">
          {filtered.map((place) => (
            <article key={place.id} className="card">
              <div className="card-icon amber">
                {place.placeType === 'Cultural Locations' ? <GlobeIcon /> : <LandmarkIcon />}
              </div>
              <div className="card-title-row">
                <h3>{place.name}</h3>
                <span className="tag-pill">{place.placeType}</span>
              </div>
              <p>{place.description}</p>

              <div className="heritage-detail-box">
                <div>
                  <strong>Architectural Highlights</strong>
                  <p>{place.architecturalHighlights}</p>
                </div>
                <div>
                  <strong>Cultural Significance</strong>
                  <p>{place.culturalSignificance}</p>
                </div>
              </div>

              <div className="heritage-meta-row">
                <span>Location: {place.location}</span>
                <small>
                  {place.eraBuilt}
                  {place.unesco ? ' · UNESCO World Heritage' : ''}
                </small>
              </div>
            </article>
          ))}
        </section>
      )}
    </div>
  );
}

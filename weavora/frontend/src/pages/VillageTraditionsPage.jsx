import { useEffect, useState } from 'react';
import {
  HeartHandshakeIcon,
  LandmarkIcon,
  LayersIcon,
  SearchIcon,
  SparklesIcon,
  VillageIcon,
} from '../components/Icons.jsx';
import {
  VILLAGE_OCCUPATIONS_HIGHLIGHTS,
  VILLAGE_PILLARS,
  VILLAGE_TRADITIONS_DATA,
} from '../data/villageTraditionsData.js';
import { fetchVillageTraditions } from '../services/api.js';

const PILLAR_ICON_MAP = {
  'Rural Lifestyle': { icon: VillageIcon, tone: 'green' },
  'Village Traditions': { icon: SparklesIcon, tone: 'amber' },
  'Traditional Occupations': { icon: LayersIcon, tone: '' },
  'Cultural Practices': { icon: HeartHandshakeIcon, tone: 'teal' },
};

export default function VillageTraditionsPage() {
  const [entries, setEntries] = useState(VILLAGE_TRADITIONS_DATA);
  const [selectedPillar, setSelectedPillar] = useState('All');
  const [query, setQuery] = useState('');

  useEffect(() => {
    fetchVillageTraditions()
      .then((res) => {
        if (Array.isArray(res?.entries) && res.entries.length > 0) {
          setEntries(res.entries);
        }
      })
      .catch(() => {});
  }, []);

  const filtered = entries.filter((item) => {
    const matchesPillar = selectedPillar === 'All' || item.pillar === selectedPillar;
    const q = query.toLowerCase();
    const matchesQuery =
      item.title.toLowerCase().includes(q) ||
      item.region.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q) ||
      item.practices.toLowerCase().includes(q) ||
      item.communitySignificance.toLowerCase().includes(q);
    return matchesPillar && matchesQuery;
  });

  return (
    <div>
      <section className="hero-card">
        <div>
          <span className="hero-eyebrow">
            <VillageIcon />
            Phase 12 · Village Traditions
          </span>
          <h1 className="hero-title">Rural Lifestyle, Village Traditions &amp; Traditional Occupations.</h1>
          <p className="hero-subtitle">
            Explore the everyday wisdom of Indian villages—from dawn courtyard routines and temple fairs to hereditary
            potters, weavers, agrarian stewardship, and cooperative community practices.
          </p>
        </div>
      </section>

      <div className="section-header">
        <div>
          <h2 className="section-title">Traditional Village Occupations</h2>
          <p className="section-subtitle">
            Skilled rural livelihoods sustaining circular, eco-friendly village economies.
          </p>
        </div>
      </div>

      <section className="card-grid">
        {VILLAGE_OCCUPATIONS_HIGHLIGHTS.map((item) => (
          <article key={item.title} className="card">
            <div className="card-icon amber">
              <LandmarkIcon />
            </div>
            <div className="card-title-row">
              <h3>{item.title}</h3>
              <span className="tag-pill">{item.craft}</span>
            </div>
            <p>{item.description}</p>
          </article>
        ))}
      </section>

      <div className="section-header">
        <div>
          <h2 className="section-title">Village Lifestyle, Traditions &amp; Cultural Practices</h2>
          <p className="section-subtitle">
            Filter by pillar or search practices, occupations, and regions.
          </p>
        </div>
      </div>

      <div className="chip-row" role="tablist" aria-label="Filter village traditions">
        {VILLAGE_PILLARS.map((pillar) => (
          <button
            key={pillar}
            type="button"
            className={`filter-chip ${selectedPillar === pillar ? 'active' : ''}`}
            onClick={() => setSelectedPillar(pillar)}
          >
            {pillar}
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
            placeholder="Search rural lifestyle, potters, fairs, kudimaramathu..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
          <h3>No matching village traditions found</h3>
          <p style={{ marginTop: '0.4rem' }}>Try another search term or select All.</p>
        </div>
      ) : (
        <section className="card-grid">
          {filtered.map((item) => {
            const meta = PILLAR_ICON_MAP[item.pillar] || { icon: VillageIcon, tone: '' };
            const Icon = meta.icon;
            return (
              <article key={item.id} className="card">
                <div className={`card-icon ${meta.tone}`}>
                  <Icon />
                </div>
                <div className="card-title-row">
                  <h3>{item.title}</h3>
                  <span className="tag-pill">{item.pillar}</span>
                </div>
                <p>{item.summary}</p>
                <div className="heritage-detail-box">
                  <div>
                    <strong>Daily &amp; Cultural Practices</strong>
                    <p>{item.practices}</p>
                  </div>
                  <div>
                    <strong>Community Significance</strong>
                    <p>{item.communitySignificance}</p>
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

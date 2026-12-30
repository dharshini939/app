import {
  ArrowRightIcon,
  CompassIcon,
  GlobeIcon,
  HeartHandshakeIcon,
  HeritageWeaveMotif,
  LandmarkIcon,
  LayersIcon,
  MusicIcon,
  SparklesIcon,
} from '../components/Icons.jsx';
import {
  INDIAN_CULTURAL_IMPORTANCE,
  INDIAN_HERITAGE_CATEGORIES,
  INDIAN_TRADITIONS_HIGHLIGHTS,
} from '../data/indianHeritageData.js';

const CATEGORY_ICON_MAP = {
  Crafts: { icon: LayersIcon, tone: '' },
  Sites: { icon: LandmarkIcon, tone: 'amber' },
  'Folk Arts': { icon: MusicIcon, tone: 'teal' },
  Traditions: { icon: SparklesIcon, tone: '' },
  Culinary: { icon: CompassIcon, tone: 'green' },
};

const IMPORTANCE_ICONS = [LandmarkIcon, GlobeIcon, CompassIcon, HeartHandshakeIcon];
const IMPORTANCE_TONES = ['', 'teal', 'green', 'amber'];

export default function HomePage({ health, onNavigate, onSelectCategory }) {
  const apiState = health?.status === 'ok' ? 'Connected' : 'Standby';

  return (
    <div>
      <section className="hero-card hero-editorial">
        <div className="hero-copy">
          <span className="hero-eyebrow">
            <SparklesIcon />
            Indian Culture &amp; Living Heritage
          </span>
          <h1 className="hero-title">Weaving India’s timeless culture, traditions, and heritage into tomorrow.</h1>
          <p className="hero-subtitle">
            <strong>Weavora</strong> is a living digital archive celebrating India’s diverse heritage—from GI-tagged
            handlooms, Chola temples, and stepwells to classical ragas, harvest festivals, and Ayurvedic culinary
            wisdom passed across generations.
          </p>

          <div className="hero-actions" style={{ marginTop: '1.35rem' }}>
            <button type="button" className="btn btn-hero-light" onClick={() => onNavigate('explore')}>
              <span>Explore Indian Heritage</span>
              <ArrowRightIcon />
            </button>
            <button type="button" className="btn btn-hero-ghost" onClick={() => onNavigate('dashboard')}>
              Open Dashboard
            </button>
          </div>
        </div>

        <div className="hero-visual">
          <HeritageWeaveMotif />
          <div className="hero-visual-caption">
            <span>Unity in Diversity · Vasudhaiva Kutumbakam</span>
            <small>Handlooms · Monuments · Classical Arts · Traditions</small>
          </div>
        </div>
      </section>

      <section className="metrics-grid" aria-label="Indian heritage overview">
        <div className="metric-card">
          <div className="metric-label">Heritage Continuity</div>
          <div className="metric-value">5,000+ Yrs</div>
          <div className="metric-hint">Living traditions &amp; lineages</div>
        </div>
        <div className="metric-card">
          <div className="metric-label">States &amp; Regions</div>
          <div className="metric-value">28 States</div>
          <div className="metric-hint">Diverse languages, crafts &amp; festivals</div>
        </div>
        <div className="metric-card">
          <div className="metric-label">Cultural Pillars</div>
          <div className="metric-value">{INDIAN_HERITAGE_CATEGORIES.length} Core</div>
          <div className="metric-hint">Crafts · Sites · Arts · Traditions · Food</div>
        </div>
        <div className="metric-card">
          <div className="metric-label">Archive Service</div>
          <div className="metric-value">{apiState}</div>
          <div className="metric-hint">{health?.database ? `Storage: ${health.database}` : 'Ready for sync'}</div>
        </div>
      </section>

      {/* Cultural Importance */}
      <div className="section-header">
        <div>
          <h2 className="section-title">Why Indian Culture &amp; Heritage Matter</h2>
          <p className="section-subtitle">
            The cultural importance of preserving India’s knowledge systems, craftsmanship, and shared values.
          </p>
        </div>
      </div>

      <section className="card-grid">
        {INDIAN_CULTURAL_IMPORTANCE.map((item, idx) => {
          const Icon = IMPORTANCE_ICONS[idx % IMPORTANCE_ICONS.length];
          const tone = IMPORTANCE_TONES[idx % IMPORTANCE_TONES.length];
          return (
            <article key={item.id} className="card">
              <div className={`card-icon ${tone}`}>
                <Icon />
              </div>
              <div className="card-title-row">
                <h3>{item.title}</h3>
              </div>
              <p>{item.summary}</p>
            </article>
          );
        })}
      </section>

      {/* Living Indian Traditions */}
      <div className="section-header">
        <div>
          <h2 className="section-title">Living Indian Traditions &amp; Values</h2>
          <p className="section-subtitle">
            Everyday practices that blend gratitude, community warmth, artistry, and ecological balance.
          </p>
        </div>
      </div>

      <section className="card-grid">
        {INDIAN_TRADITIONS_HIGHLIGHTS.map((tradition) => (
          <article key={tradition.title} className="card">
            <div className="card-title-row">
              <h3>{tradition.title}</h3>
              <span className="tag-pill">{tradition.tag}</span>
            </div>
            <p>{tradition.description}</p>
          </article>
        ))}
      </section>

      {/* Discovery Pillars */}
      <div className="section-header">
        <div>
          <h2 className="section-title">Explore by Heritage Pillar</h2>
          <p className="section-subtitle">
            Select any pillar to read historical origins, traditions, and cultural significance.
          </p>
        </div>
      </div>

      <section className="card-grid">
        {INDIAN_HERITAGE_CATEGORIES.map((pillar) => {
          const meta = CATEGORY_ICON_MAP[pillar.id] || { icon: LayersIcon, tone: '' };
          const Icon = meta.icon;
          return (
            <article
              key={pillar.id}
              className="card"
              style={{ cursor: 'pointer' }}
              onClick={() => onSelectCategory(pillar.id)}
            >
              <div className={`card-icon ${meta.tone}`}>
                <Icon />
              </div>
              <div className="card-title-row">
                <h3>{pillar.title}</h3>
                <span className="tag-pill">{pillar.count} stories</span>
              </div>
              <p>{pillar.summary}</p>
            </article>
          );
        })}
      </section>

      <section className="cta-banner">
        <div>
          <h2>Explore India’s living villages &amp; heritage.</h2>
          <p>
            Discover rural lifestyles, traditional village occupations, heritage categories, or share a community story.
          </p>
        </div>
        <div className="hero-actions">
          <button type="button" className="btn btn-primary" onClick={() => onNavigate('festivals')}>
            <span>Traditional Festivals</span>
            <ArrowRightIcon />
          </button>
          <button type="button" className="btn btn-secondary" onClick={() => onNavigate('village')}>
            Village Traditions
          </button>
        </div>
      </section>
    </div>
  );
}

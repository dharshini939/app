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

const HERITAGE_PURPOSE = [
  {
    title: 'Preserve Living Memory',
    description:
      'Safeguard regional weaving patterns, oral folklore, ancestral techniques, and historical records so timeless traditions remain accessible.',
    icon: LandmarkIcon,
    tone: '',
  },
  {
    title: 'Empower Local Artisans',
    description:
      'Connect master weavers, craftspeople, and cultural stewards with a global audience that values authenticity and provenance.',
    icon: HeartHandshakeIcon,
    tone: 'amber',
  },
  {
    title: 'Bridge Generations',
    description:
      'Translate rich cultural stories into modern, interactive web and mobile experiences that inspire curiosity in younger generations.',
    icon: GlobeIcon,
    tone: 'teal',
  },
];

const HERITAGE_PILLARS = [
  {
    id: 'Crafts',
    title: 'Handloom & Traditional Crafts',
    badge: 'Artisans',
    description:
      'Regional textiles, natural dyeing, pottery, brasswork, and centuries-old loom techniques passed down through family lineages.',
    icon: LayersIcon,
    tone: '',
  },
  {
    id: 'Sites',
    title: 'Monuments & Sacred Sites',
    badge: 'Architecture',
    description:
      'Historical temples, stepwells, stone carvings, and architectural marvels documented with cultural context and preservation notes.',
    icon: LandmarkIcon,
    tone: 'amber',
  },
  {
    id: 'Folk Arts',
    title: 'Festivals, Music & Folk Arts',
    badge: 'Traditions',
    description:
      'Seasonal celebrations, classical rhythms, regional theatre, and folk dances that bring communities together across regions.',
    icon: MusicIcon,
    tone: 'teal',
  },
  {
    id: 'Culinary',
    title: 'Culinary & Community Roots',
    badge: 'Heritage',
    description:
      'Heirloom recipes, indigenous ingredients, harvest customs, and shared stories from neighborhood kitchens and cultural festivals.',
    icon: CompassIcon,
    tone: 'green',
  },
];

export default function HomePage({ health, onNavigate, onSelectCategory }) {
  const apiState = health?.status === 'ok' ? 'Connected' : 'Standby';

  return (
    <div>
      <section className="hero-card hero-editorial">
        <div className="hero-copy">
          <span className="hero-eyebrow">
            <SparklesIcon />
            Culture &amp; Heritage Platform
          </span>
          <h1 className="hero-title">Weaving living heritage into a connected digital future.</h1>
          <p className="hero-subtitle">
            <strong>Weavora</strong> celebrates the threads of culture, craft, and history that bind communities
            together. From handloom artisans and architectural landmarks to folk arts and ancestral stories, Weavora
            preserves our shared heritage for generations to come.
          </p>

          <div className="hero-actions" style={{ marginTop: '1.35rem' }}>
            <button type="button" className="btn btn-hero-light" onClick={() => onNavigate('explore')}>
              <span>Explore Heritage</span>
              <ArrowRightIcon />
            </button>
            <button type="button" className="btn btn-hero-ghost" onClick={() => onNavigate('categories')}>
              Browse Categories
            </button>
          </div>
        </div>

        <div className="hero-visual">
          <HeritageWeaveMotif />
          <div className="hero-visual-caption">
            <span>Every thread holds a story</span>
            <small>Crafts · Landmarks · Folklore · Community</small>
          </div>
        </div>
      </section>

      <section className="metrics-grid" aria-label="Cultural heritage highlights">
        <div className="metric-card">
          <div className="metric-label">Heritage Pillars</div>
          <div className="metric-value">4 Core</div>
          <div className="metric-hint">Crafts · Sites · Arts · Roots</div>
        </div>
        <div className="metric-card">
          <div className="metric-label">Cultural Purpose</div>
          <div className="metric-value">Living Archive</div>
          <div className="metric-hint">Open preservation &amp; storytelling</div>
        </div>
        <div className="metric-card">
          <div className="metric-label">Community Access</div>
          <div className="metric-value">Web + Mobile</div>
          <div className="metric-hint">Synchronized Weavora experience</div>
        </div>
        <div className="metric-card">
          <div className="metric-label">Archive Service</div>
          <div className="metric-value">{apiState}</div>
          <div className="metric-hint">{health?.database ? `Storage: ${health.database}` : 'Ready for sync'}</div>
        </div>
      </section>

      <div className="section-header">
        <div>
          <h2 className="section-title">Our Culture &amp; Heritage Purpose</h2>
          <p className="section-subtitle">
            Why Weavora exists: honoring the craftsmanship, memory, and identity of diverse communities.
          </p>
        </div>
      </div>

      <section className="card-grid">
        {HERITAGE_PURPOSE.map((item) => {
          const Icon = item.icon;
          return (
            <article key={item.title} className="card">
              <div className={`card-icon ${item.tone}`}>
                <Icon />
              </div>
              <div className="card-title-row">
                <h3>{item.title}</h3>
              </div>
              <p>{item.description}</p>
            </article>
          );
        })}
      </section>

      <div className="section-header">
        <div>
          <h2 className="section-title">Pillars of Cultural Discovery</h2>
          <p className="section-subtitle">
            Select any pillar to explore curated stories and traditions.
          </p>
        </div>
      </div>

      <section className="card-grid">
        {HERITAGE_PILLARS.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <article
              key={pillar.title}
              className="card"
              style={{ cursor: 'pointer' }}
              onClick={() => onSelectCategory(pillar.id)}
            >
              <div className={`card-icon ${pillar.tone}`}>
                <Icon />
              </div>
              <div className="card-title-row">
                <h3>{pillar.title}</h3>
                <span className="tag-pill">{pillar.badge}</span>
              </div>
              <p>{pillar.description}</p>
            </article>
          );
        })}
      </section>

      <section className="cta-banner">
        <div>
          <h2>Help keep living traditions vibrant.</h2>
          <p>
            Explore curated heritage collections, view your curator profile, or learn more about Weavora.
          </p>
        </div>
        <div className="hero-actions">
          <button type="button" className="btn btn-primary" onClick={() => onNavigate('explore')}>
            <span>Explore Archive</span>
            <ArrowRightIcon />
          </button>
          <button type="button" className="btn btn-secondary" onClick={() => onNavigate('about')}>
            About Weavora
          </button>
        </div>
      </section>
    </div>
  );
}

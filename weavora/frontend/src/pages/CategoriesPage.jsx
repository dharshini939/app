import {
  ArrowRightIcon,
  CompassIcon,
  HeartHandshakeIcon,
  LandmarkIcon,
  LayersIcon,
  MusicIcon,
} from '../components/Icons.jsx';

const CATEGORIES = [
  {
    id: 'Crafts',
    title: 'Handloom & Textiles',
    count: '18 Stories',
    description: 'Woven sarees, ikat, natural indigo dyeing, embroidery, and loom lineages.',
    icon: LayersIcon,
    tone: '',
  },
  {
    id: 'Sites',
    title: 'Monuments & Sacred Sites',
    count: '12 Landmarks',
    description: 'Temples, forts, stepwells, and architectural heritage sites across regions.',
    icon: LandmarkIcon,
    tone: 'amber',
  },
  {
    id: 'Folk Arts',
    title: 'Festivals, Music & Folk Arts',
    count: '15 Traditions',
    description: 'Classical instruments, folk dances, puppetry, and seasonal celebrations.',
    icon: MusicIcon,
    tone: 'teal',
  },
  {
    id: 'Culinary',
    title: 'Culinary & Community Roots',
    count: '10 Recipes',
    description: 'Heirloom grains, regional spice blends, and shared harvest meals.',
    icon: CompassIcon,
    tone: 'green',
  },
  {
    id: 'Crafts',
    title: 'Pottery, Wood & Metalwork',
    count: '9 Lineages',
    description: 'Terracotta craft, bronze casting, bamboo weaving, and woodcarving.',
    icon: HeartHandshakeIcon,
    tone: 'amber',
  },
];

export default function CategoriesPage({ onSelectCategory }) {
  return (
    <div>
      <div className="section-header" style={{ marginTop: 0 }}>
        <div>
          <h1 className="section-title" style={{ fontSize: '1.5rem' }}>Heritage Categories</h1>
          <p className="section-subtitle">
            Browse living cultural archives organized by craft, tradition, and regional roots.
          </p>
        </div>
      </div>

      <section className="card-grid">
        {CATEGORIES.map((category) => {
          const Icon = category.icon;
          return (
            <article key={category.title} className="card category-card">
              <div className={`card-icon ${category.tone}`}>
                <Icon />
              </div>
              <div className="card-title-row">
                <h3>{category.title}</h3>
                <span className="tag-pill">{category.count}</span>
              </div>
              <p>{category.description}</p>
              <button
                type="button"
                className="btn btn-secondary"
                style={{ marginTop: '1rem', width: '100%' }}
                onClick={() => onSelectCategory(category.id)}
              >
                <span>View in Explore</span>
                <ArrowRightIcon />
              </button>
            </article>
          );
        })}
      </section>
    </div>
  );
}

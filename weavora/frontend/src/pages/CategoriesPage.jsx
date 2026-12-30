import {
  ArrowRightIcon,
  CompassIcon,
  LandmarkIcon,
  LayersIcon,
  MusicIcon,
  SparklesIcon,
} from '../components/Icons.jsx';
import { INDIAN_HERITAGE_CATEGORIES } from '../data/indianHeritageData.js';

const CATEGORY_META = {
  Crafts: { icon: LayersIcon, tone: '' },
  Sites: { icon: LandmarkIcon, tone: 'amber' },
  'Folk Arts': { icon: MusicIcon, tone: 'teal' },
  Traditions: { icon: SparklesIcon, tone: '' },
  Culinary: { icon: CompassIcon, tone: 'green' },
};

export default function CategoriesPage({ onSelectCategory }) {
  return (
    <div>
      <div className="section-header" style={{ marginTop: 0 }}>
        <div>
          <h1 className="section-title" style={{ fontSize: '1.5rem' }}>Indian Heritage Categories</h1>
          <p className="section-subtitle">
            Browse living Indian cultural archives organized by craft, monument, performing art, festival, and cuisine.
          </p>
        </div>
      </div>

      <section className="card-grid">
        {INDIAN_HERITAGE_CATEGORIES.map((category) => {
          const meta = CATEGORY_META[category.id] || { icon: LayersIcon, tone: '' };
          const Icon = meta.icon;
          return (
            <article key={category.id} className="card category-card">
              <div className={`card-icon ${meta.tone}`}>
                <Icon />
              </div>
              <div className="card-title-row">
                <h3>{category.title}</h3>
                <span className="tag-pill">{category.count} stories</span>
              </div>
              <p>{category.summary}</p>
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

import { useEffect, useState } from 'react';
import {
  ArrowRightIcon,
  CompassIcon,
  GridIcon,
  InfoIcon,
  LandmarkIcon,
  LayersIcon,
  MusicIcon,
  SparklesIcon,
  UserIcon,
} from '../components/Icons.jsx';
import {
  INDIAN_CULTURAL_IMPORTANCE,
  INDIAN_HERITAGE_CATEGORIES,
  INDIAN_HERITAGE_STORIES,
} from '../data/indianHeritageData.js';
import { fetchDashboard } from '../services/api.js';

const FALLBACK_DASHBOARD = {
  stats: {
    totalStories: 69,
    totalCategories: INDIAN_HERITAGE_CATEGORIES.length,
    regionsDocumented: 28,
    activeSessions: 0,
  },
  categories: INDIAN_HERITAGE_CATEGORIES,
  featuredContent: INDIAN_HERITAGE_STORIES,
  culturalImportance: INDIAN_CULTURAL_IMPORTANCE,
};

const CATEGORY_ICON_MAP = {
  Crafts: { icon: LayersIcon, tone: '' },
  Sites: { icon: LandmarkIcon, tone: 'amber' },
  'Folk Arts': { icon: MusicIcon, tone: 'teal' },
  Traditions: { icon: SparklesIcon, tone: '' },
  Culinary: { icon: CompassIcon, tone: 'green' },
};

export default function DashboardPage({
  currentUser,
  onNavigate,
  onSelectCategory,
}) {
  const [dashboardData, setDashboardData] = useState(FALLBACK_DASHBOARD);
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    fetchDashboard()
      .then((res) => {
        if (res && res.categories && res.featuredContent) {
          setDashboardData(res);
        }
      })
      .catch(() => {});
  }, [currentUser]);

  const activeUser = currentUser || dashboardData.user;
  const stats = dashboardData.stats || FALLBACK_DASHBOARD.stats;
  const categories = dashboardData.categories || FALLBACK_DASHBOARD.categories;
  const importance = dashboardData.culturalImportance || FALLBACK_DASHBOARD.culturalImportance;
  const contentList = (dashboardData.featuredContent || FALLBACK_DASHBOARD.featuredContent).filter(
    (item) => selectedCategory === 'All' || item.category === selectedCategory
  );

  return (
    <div>
      <section className="card dashboard-user-card">
        <div className="dashboard-user-main">
          <div className="profile-avatar profile-initials">
            {activeUser ? activeUser.fullName.slice(0, 2).toUpperCase() : 'W'}
          </div>
          <div>
            <span className="tag-pill" style={{ marginBottom: '0.4rem', display: 'inline-block' }}>
              {activeUser ? 'Signed-In Curator' : 'Guest Preview'}
            </span>
            <h1 className="section-title" style={{ fontSize: '1.45rem' }}>
              {activeUser ? `Welcome back, ${activeUser.fullName}` : 'Weavora Cultural Dashboard'}
            </h1>
            <p className="section-subtitle">
              {activeUser
                ? `@${activeUser.username || 'member'} · ${activeUser.region || 'India'} · Focus: ${activeUser.interest || 'Handloom & Crafts'}`
                : 'Sign in or register to personalize your Indian culture & heritage archive.'}
            </p>
          </div>
        </div>

        <div className="hero-actions">
          {activeUser ? (
            <>
              <button type="button" className="btn btn-primary" onClick={() => onNavigate('profile')}>
                <UserIcon />
                <span>Manage Profile</span>
              </button>
              <button type="button" className="btn btn-secondary" onClick={() => onNavigate('explore')}>
                <span>Explore Stories</span>
                <ArrowRightIcon />
              </button>
            </>
          ) : (
            <>
              <button type="button" className="btn btn-primary" onClick={() => onNavigate('profile')}>
                <span>Sign In</span>
              </button>
              <button type="button" className="btn btn-secondary" onClick={() => onNavigate('register')}>
                <span>Create Account</span>
              </button>
            </>
          )}
        </div>
      </section>

      <section className="metrics-grid" aria-label="Dashboard statistics">
        <div className="metric-card">
          <div className="metric-label">Archive Stories</div>
          <div className="metric-value">{stats.totalStories}</div>
          <div className="metric-hint">Curated Indian heritage entries</div>
        </div>
        <div className="metric-card">
          <div className="metric-label">Categories</div>
          <div className="metric-value">{stats.totalCategories}</div>
          <div className="metric-hint">Crafts · Sites · Arts · Traditions · Food</div>
        </div>
        <div className="metric-card">
          <div className="metric-label">States Represented</div>
          <div className="metric-value">{stats.regionsDocumented}</div>
          <div className="metric-hint">Pan-Indian living traditions</div>
        </div>
        <div className="metric-card">
          <div className="metric-label">Active Sessions</div>
          <div className="metric-value">{activeUser ? Math.max(1, stats.activeSessions || 1) : 0}</div>
          <div className="metric-hint">{activeUser ? 'Authenticated JWT' : 'Sign in to track'}</div>
        </div>
      </section>

      <div className="section-header">
        <div>
          <h2 className="section-title">Quick Navigation</h2>
          <p className="section-subtitle">Jump directly to key sections across Weavora.</p>
        </div>
      </div>

      <section className="quick-nav-grid">
        <button type="button" className="card quick-nav-tile" onClick={() => onNavigate('explore')}>
          <div className="card-icon">
            <CompassIcon />
          </div>
          <h3>Explore Heritage</h3>
          <p>Read origins, traditions &amp; importance</p>
        </button>

        <button type="button" className="card quick-nav-tile" onClick={() => onNavigate('village')}>
          <div className="card-icon green">
            <LayersIcon />
          </div>
          <h3>Village Traditions</h3>
          <p>Rural lifestyle, occupations &amp; customs</p>
        </button>

        <button type="button" className="card quick-nav-tile" onClick={() => onNavigate('festivals')}>
          <div className="card-icon amber">
            <SparklesIcon />
          </div>
          <h3>Traditional Festivals</h3>
          <p>Celebrations, customs &amp; history</p>
        </button>

        <button type="button" className="card quick-nav-tile" onClick={() => onNavigate('food')}>
          <div className="card-icon green">
            <CompassIcon />
          </div>
          <h3>Traditional Food</h3>
          <p>Regional dishes, recipes &amp; culture</p>
        </button>

        <button type="button" className="card quick-nav-tile" onClick={() => onNavigate('arts')}>
          <div className="card-icon">
            <LandmarkIcon />
          </div>
          <h3>Arts &amp; Crafts</h3>
          <p>Pottery, painting, weaving &amp; crafts</p>
        </button>

        <button type="button" className="card quick-nav-tile" onClick={() => onNavigate('places')}>
          <div className="card-icon amber">
            <LandmarkIcon />
          </div>
          <h3>Historical Places</h3>
          <p>Temples, monuments &amp; heritage sites</p>
        </button>

        <button type="button" className="card quick-nav-tile" onClick={() => onNavigate('categories')}>
          <div className="card-icon amber">
            <GridIcon />
          </div>
          <h3>All Categories</h3>
          <p>Browse crafts, monuments, and folk arts</p>
        </button>

        <button type="button" className="card quick-nav-tile" onClick={() => onNavigate('profile')}>
          <div className="card-icon teal">
            <UserIcon />
          </div>
          <h3>{activeUser ? 'Account & Sessions' : 'Sign In / Profile'}</h3>
          <p>{activeUser ? 'Edit bio, region & active devices' : 'Access your curator workspace'}</p>
        </button>

        <button type="button" className="card quick-nav-tile" onClick={() => onNavigate('about')}>
          <div className="card-icon green">
            <InfoIcon />
          </div>
          <h3>About Weavora</h3>
          <p>Indian culture &amp; heritage mission</p>
        </button>
      </section>

      <div className="section-header">
        <div>
          <h2 className="section-title">Heritage Categories</h2>
          <p className="section-subtitle">Select any category to open filtered stories in Explore.</p>
        </div>
        <button type="button" className="btn btn-secondary" onClick={() => onNavigate('categories')}>
          View All
        </button>
      </div>

      <section className="card-grid">
        {categories.map((cat) => {
          const meta = CATEGORY_ICON_MAP[cat.id] || { icon: LayersIcon, tone: '' };
          const Icon = meta.icon;
          return (
            <article
              key={cat.id}
              className="card"
              style={{ cursor: 'pointer' }}
              onClick={() => onSelectCategory(cat.id)}
            >
              <div className={`card-icon ${meta.tone}`}>
                <Icon />
              </div>
              <div className="card-title-row">
                <h3>{cat.title}</h3>
                <span className="tag-pill">{cat.count} stories</span>
              </div>
              <p>{cat.summary}</p>
            </article>
          );
        })}
      </section>

      <div className="section-header">
        <div>
          <h2 className="section-title">Featured Indian Culture &amp; Traditions</h2>
          <p className="section-subtitle">Curated highlights detailing traditions and cultural significance.</p>
        </div>
        <div className="chip-row" style={{ marginBottom: 0 }}>
          {['All', 'Crafts', 'Sites', 'Folk Arts', 'Traditions', 'Culinary'].map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-chip ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <section className="card-grid">
        {contentList.map((item) => (
          <article key={item.id} className="card">
            <div className="card-title-row">
              <h3>{item.title}</h3>
              <span className="tag-pill">{item.category}</span>
            </div>
            <p>{item.summary}</p>
            {item.culturalImportance && (
              <p style={{ marginTop: '0.55rem', fontSize: '0.82rem', color: '#334155' }}>
                <strong>Importance:</strong> {item.culturalImportance}
              </p>
            )}
            <div className="dashboard-content-meta">
              <span>{item.region}</span>
              <span>{item.readTime}</span>
            </div>
          </article>
        ))}
      </section>

      <div className="section-header">
        <div>
          <h2 className="section-title">Cultural Importance Highlights</h2>
          <p className="section-subtitle">Why preserving India’s living traditions matters for future generations.</p>
        </div>
      </div>

      <section className="card-grid">
        {importance.map((item) => (
          <article key={item.id} className="card">
            <h3>{item.title}</h3>
            <p style={{ marginTop: '0.35rem' }}>{item.summary}</p>
          </article>
        ))}
      </section>
    </div>
  );
}

import { useEffect, useState } from 'react';
import {
  ArrowRightIcon,
  CompassIcon,
  GridIcon,
  InfoIcon,
  LandmarkIcon,
  LayersIcon,
  MusicIcon,
  UserIcon,
} from '../components/Icons.jsx';
import { fetchDashboard } from '../services/api.js';

const FALLBACK_DASHBOARD = {
  stats: {
    totalStories: 55,
    totalCategories: 4,
    regionsDocumented: 14,
    activeSessions: 0,
  },
  categories: [
    {
      id: 'Crafts',
      title: 'Handloom & Textiles',
      count: 18,
      summary: 'Woven sarees, ikat, natural indigo dyeing, embroidery, and loom lineages.',
    },
    {
      id: 'Sites',
      title: 'Monuments & Sacred Sites',
      count: 12,
      summary: 'Temples, forts, stepwells, and architectural heritage sites across regions.',
    },
    {
      id: 'Folk Arts',
      title: 'Festivals, Music & Folk Arts',
      count: 15,
      summary: 'Classical instruments, folk dances, puppetry, and seasonal celebrations.',
    },
    {
      id: 'Culinary',
      title: 'Culinary & Community Roots',
      count: 10,
      summary: 'Heirloom grains, regional spice blends, and shared harvest meals.',
    },
  ],
  featuredContent: [
    {
      id: 'kanchipuram-silk',
      title: 'Kanchipuram Silk Weaving',
      category: 'Crafts',
      region: 'Tamil Nadu',
      readTime: '5 min read',
      summary: 'Pure mulberry silk and zari weaving traditions preserved across artisan guilds.',
    },
    {
      id: 'stepwells-heritage',
      title: 'Stepwells & Stone Heritage',
      category: 'Sites',
      region: 'Western India',
      readTime: '6 min read',
      summary: 'Architectural water sanctuaries showcasing intricate geometric stone craftsmanship.',
    },
    {
      id: 'harvest-folk-rhythms',
      title: 'Harvest Folk Rhythms',
      category: 'Folk Arts',
      region: 'Rural Communities',
      readTime: '4 min read',
      summary: 'Seasonal songs, percussion ensembles, and communal dances passed down orally.',
    },
    {
      id: 'heirloom-millet-kitchens',
      title: 'Heirloom Millet Kitchens',
      category: 'Culinary',
      region: 'Deccan & South',
      readTime: '4 min read',
      summary: 'Indigenous grains, earthen cookware, and traditional festive community recipes.',
    },
  ],
};

const CATEGORY_ICON_MAP = {
  Crafts: { icon: LayersIcon, tone: '' },
  Sites: { icon: LandmarkIcon, tone: 'amber' },
  'Folk Arts': { icon: MusicIcon, tone: 'teal' },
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
  const contentList = (dashboardData.featuredContent || FALLBACK_DASHBOARD.featuredContent).filter(
    (item) => selectedCategory === 'All' || item.category === selectedCategory
  );

  return (
    <div>
      {/* User Overview Header */}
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
              {activeUser ? `Welcome back, ${activeUser.fullName}` : 'Weavora User Dashboard'}
            </h1>
            <p className="section-subtitle">
              {activeUser
                ? `@${activeUser.username || 'member'} · ${activeUser.region || 'Global Heritage'} · Focus: ${activeUser.interest || 'Handloom & Crafts'}`
                : 'Sign in or register to personalize your cultural archive, saved collections, and curator profile.'}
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

      {/* Metrics Summary */}
      <section className="metrics-grid" aria-label="Dashboard statistics">
        <div className="metric-card">
          <div className="metric-label">Archive Stories</div>
          <div className="metric-value">{stats.totalStories}</div>
          <div className="metric-hint">Curated cultural entries</div>
        </div>
        <div className="metric-card">
          <div className="metric-label">Categories</div>
          <div className="metric-value">{stats.totalCategories}</div>
          <div className="metric-hint">Crafts · Sites · Arts · Culinary</div>
        </div>
        <div className="metric-card">
          <div className="metric-label">Regions Covered</div>
          <div className="metric-value">{stats.regionsDocumented}</div>
          <div className="metric-hint">Across living communities</div>
        </div>
        <div className="metric-card">
          <div className="metric-label">Active Sessions</div>
          <div className="metric-value">{activeUser ? Math.max(1, stats.activeSessions || 1) : 0}</div>
          <div className="metric-hint">{activeUser ? 'Authenticated JWT' : 'Sign in to track'}</div>
        </div>
      </section>

      {/* Useful Navigation Options */}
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
          <h3>Explore Content</h3>
          <p>Search stories &amp; submit heritage entries</p>
        </button>

        <button type="button" className="card quick-nav-tile" onClick={() => onNavigate('categories')}>
          <div className="card-icon amber">
            <GridIcon />
          </div>
          <h3>All Categories</h3>
          <p>Browse crafts, landmarks, and folk arts</p>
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
          <p>Our culture &amp; heritage mission</p>
        </button>
      </section>

      {/* Categories Overview */}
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

      {/* Application Content Feed */}
      <div className="section-header">
        <div>
          <h2 className="section-title">Featured Application Content</h2>
          <p className="section-subtitle">Curated cultural highlights ready to read and explore.</p>
        </div>
        <div className="chip-row" style={{ marginBottom: 0 }}>
          {['All', 'Crafts', 'Sites', 'Folk Arts', 'Culinary'].map((cat) => (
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
            <div className="dashboard-content-meta">
              <span>{item.region}</span>
              <span>{item.readTime}</span>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}

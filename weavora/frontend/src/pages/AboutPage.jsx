import { GlobeIcon, HeartHandshakeIcon, LandmarkIcon, WeavoraLogo } from '../components/Icons.jsx';

export default function AboutPage() {
  return (
    <div>
      <section className="card about-hero">
        <div className="about-brand-row">
          <WeavoraLogo size={52} />
          <div>
            <h1 className="section-title" style={{ fontSize: '1.6rem' }}>About Weavora</h1>
            <p className="section-subtitle">
              Weaving living culture, crafts, and heritage into tomorrow.
            </p>
          </div>
        </div>
        <p style={{ marginTop: '1rem', color: '#334155', maxWidth: '72ch' }}>
          Weavora is built as a dedicated digital sanctuary for regional culture and heritage. Our goal is to connect
          communities, artisans, historians, and curious learners through accessible storytelling across web and mobile.
        </p>
      </section>

      <div className="section-header">
        <div>
          <h2 className="section-title">What Guides Us</h2>
          <p className="section-subtitle">Core principles behind the Weavora platform.</p>
        </div>
      </div>

      <section className="card-grid">
        <article className="card">
          <div className="card-icon">
            <LandmarkIcon />
          </div>
          <h3>Authentic Preservation</h3>
          <p>Respectful documentation of regional craft lineages, historic monuments, and oral traditions.</p>
        </article>
        <article className="card">
          <div className="card-icon amber">
            <HeartHandshakeIcon />
          </div>
          <h3>Artisan Visibility</h3>
          <p>Highlighting the craftspeople and communities keeping heritage arts alive every day.</p>
        </article>
        <article className="card">
          <div className="card-icon teal">
            <GlobeIcon />
          </div>
          <h3>Open Accessibility</h3>
          <p>Unified React web app, Node.js API, SQL archive, and Flutter client for seamless access.</p>
        </article>
      </section>
    </div>
  );
}

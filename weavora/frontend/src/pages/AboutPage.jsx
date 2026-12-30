import { GlobeIcon, HeartHandshakeIcon, LandmarkIcon, SparklesIcon, WeavoraLogo } from '../components/Icons.jsx';
import { INDIAN_CULTURAL_IMPORTANCE } from '../data/indianHeritageData.js';

export default function AboutPage() {
  return (
    <div>
      <section className="card about-hero">
        <div className="about-brand-row">
          <WeavoraLogo size={52} />
          <div>
            <h1 className="section-title" style={{ fontSize: '1.6rem' }}>About Weavora</h1>
            <p className="section-subtitle">
              Preserving Indian Culture, Heritage, Living Traditions &amp; Artisan Stories.
            </p>
          </div>
        </div>
        <p style={{ marginTop: '1rem', color: '#334155', maxWidth: '75ch' }}>
          India’s cultural heritage spans millennia of architecture, classical music and dance, handloom textiles,
          regional languages, ecological water wisdom, and celebratory traditions. Weavora provides an accessible,
          modern platform to document these traditions, honor rural artisans, and help every generation understand why
          cultural preservation matters today.
        </p>
      </section>

      <div className="section-header">
        <div>
          <h2 className="section-title">Cultural Importance &amp; Guiding Principles</h2>
          <p className="section-subtitle">Why preserving India’s diverse traditions enriches the future.</p>
        </div>
      </div>

      <section className="card-grid">
        {INDIAN_CULTURAL_IMPORTANCE.map((item, index) => {
          const icons = [LandmarkIcon, GlobeIcon, SparklesIcon, HeartHandshakeIcon];
          const tones = ['', 'teal', 'green', 'amber'];
          const Icon = icons[index % icons.length];
          return (
            <article key={item.id} className="card">
              <div className={`card-icon ${tones[index % tones.length]}`}>
                <Icon />
              </div>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
            </article>
          );
        })}
      </section>
    </div>
  );
}

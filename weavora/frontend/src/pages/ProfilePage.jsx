import { useState } from 'react';
import { LayersIcon, UserIcon, WeavoraLogo } from '../components/Icons.jsx';
import { loginUser } from '../services/api.js';

export default function ProfilePage({ currentUser, onAuthSuccess, onSignOut, onGoToRegister }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setFeedback(null);
    setSubmitting(true);

    try {
      const res = await loginUser({ email, password });
      onAuthSuccess(res.user);
      setFeedback({ type: 'success', text: `Signed in as ${res.user.email}.` });
    } catch (error) {
      setFeedback({ type: 'error', text: error.message });
    } finally {
      setSubmitting(false);
    }
  }

  if (currentUser) {
    return (
      <div className="profile-shell">
        <div className="card profile-banner">
          <div className="profile-avatar">
            <UserIcon />
          </div>
          <div style={{ flex: 1 }}>
            <h2>{currentUser.fullName}</h2>
            <p>
              {currentUser.username ? `@${currentUser.username} · ` : ''}
              {currentUser.email}
            </p>
            <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', marginTop: '0.45rem' }}>
              <span className="tag-pill">Role: {currentUser.role || 'Member'}</span>
              {currentUser.region && <span className="tag-pill">{currentUser.region}</span>}
              {currentUser.interest && <span className="tag-pill">{currentUser.interest}</span>}
            </div>
          </div>
          <button type="button" className="btn btn-secondary" onClick={onSignOut}>
            Sign Out
          </button>
        </div>

        <div className="card-grid" style={{ marginTop: '1.25rem' }}>
          <article className="card">
            <div className="card-icon">
              <LayersIcon />
            </div>
            <h3>Saved Collections</h3>
            <p>Organize favorite artisan crafts, landmarks, and regional heritage entries.</p>
          </article>
          <article className="card">
            <div className="card-icon teal">
              <UserIcon />
            </div>
            <h3>Community Contributions</h3>
            <p>Document local traditions and share verified stories with the Weavora archive.</p>
          </article>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-header">
          <WeavoraLogo size={44} />
          <h2>Sign In to Weavora</h2>
          <p>Access your saved cultural stories, collections, and submissions.</p>
        </div>

        {feedback && <div className={`alert ${feedback.type}`}>{feedback.text}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-field">
            <label className="form-label" htmlFor="profile-email">Email Address</label>
            <input
              id="profile-email"
              type="email"
              className="text-input"
              placeholder="curator@weavora.local"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor="profile-password">Password</label>
            <input
              id="profile-password"
              type="password"
              className="text-input"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={submitting}>
            {submitting ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        <div style={{ marginTop: '0.85rem', display: 'grid', gap: '0.5rem' }}>
          <button type="button" className="btn btn-secondary" onClick={onGoToRegister}>
            New to Weavora? Create Account
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() =>
              onAuthSuccess({
                id: 0,
                fullName: 'Demo Curator',
                username: 'demo_curator',
                email: 'demo@weavora.local',
                region: 'Chennai, Tamil Nadu',
                interest: 'Handloom & Crafts',
                role: 'Community Curator',
              })
            }
          >
            Preview Demo Profile
          </button>
        </div>
      </div>
    </div>
  );
}

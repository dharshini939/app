import { useState } from 'react';
import { LayersIcon, UserIcon, WeavoraLogo } from '../components/Icons.jsx';
import { loginUser, registerUser } from '../services/api.js';

export default function ProfilePage({ currentUser, onAuthSuccess, onSignOut }) {
  const [mode, setMode] = useState('login');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setFeedback(null);
    setSubmitting(true);

    try {
      if (mode === 'register') {
        const res = await registerUser({ fullName, email, password });
        onAuthSuccess(res.user);
        setFeedback({ type: 'success', text: `Welcome to Weavora, ${res.user.fullName}.` });
      } else {
        const res = await loginUser({ email, password });
        onAuthSuccess(res.user);
        setFeedback({ type: 'success', text: `Signed in as ${res.user.email}.` });
      }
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
            <p>{currentUser.email}</p>
            <span className="tag-pill" style={{ marginTop: '0.4rem', display: 'inline-block' }}>
              Role: {currentUser.role || 'Cultural Curator'}
            </span>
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
          <h2>{mode === 'login' ? 'Your Weavora Profile' : 'Create Curator Account'}</h2>
          <p>Sign in to manage saved cultural stories, collections, and submissions.</p>
        </div>

        {feedback && <div className={`alert ${feedback.type}`}>{feedback.text}</div>}

        <form onSubmit={handleSubmit}>
          {mode === 'register' && (
            <div className="form-field">
              <label className="form-label" htmlFor="profile-name">Full Name</label>
              <input
                id="profile-name"
                type="text"
                className="text-input"
                placeholder="Ananya Krishnan"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </div>
          )}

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
            {submitting ? 'Please wait...' : mode === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <div style={{ marginTop: '0.85rem', display: 'grid', gap: '0.5rem' }}>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              setMode(mode === 'login' ? 'register' : 'login');
              setFeedback(null);
            }}
          >
            {mode === 'login' ? 'Need an account? Register' : 'Already have an account? Sign In'}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() =>
              onAuthSuccess({
                id: 0,
                fullName: 'Demo Curator',
                email: 'demo@weavora.local',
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

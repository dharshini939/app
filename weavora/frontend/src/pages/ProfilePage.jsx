import { useEffect, useState } from 'react';
import {
  ArrowRightIcon,
  LayersIcon,
  LogoutIcon,
  ShieldIcon,
  UserIcon,
  WeavoraLogo,
} from '../components/Icons.jsx';
import {
  fetchSessions,
  getSessionMeta,
  loginUser,
  logoutUser,
  updateProfile,
} from '../services/api.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const USERNAME_PATTERN = /^[a-zA-Z0-9_]{3,30}$/;
const HERITAGE_INTERESTS = [
  'Handloom & Crafts',
  'Monuments & Sacred Sites',
  'Festivals & Folk Arts',
  'Culinary & Indigenous Roots',
];

function getInitials(name) {
  const parts = String(name || 'W')
    .trim()
    .split(/\s+/)
    .slice(0, 2);
  return parts.map((p) => p[0]?.toUpperCase() || '').join('') || 'W';
}

export default function ProfilePage({
  currentUser,
  logoutNotice,
  onClearNotice,
  onAuthSuccess,
  onSignOut,
  onSignOutAll,
  onGoToRegister,
}) {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const [isEditing, setIsEditing] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileForm, setProfileForm] = useState({
    fullName: '',
    username: '',
    phone: '',
    region: '',
    interest: HERITAGE_INTERESTS[0],
    bio: '',
  });

  const [sessions, setSessions] = useState([]);
  const [loadingSessions, setLoadingSessions] = useState(false);
  const [endingSession, setEndingSession] = useState(false);

  useEffect(() => {
    if (!currentUser) {
      setSessions([]);
      setIsEditing(false);
      return;
    }

    setProfileForm({
      fullName: currentUser.fullName || '',
      username: currentUser.username || '',
      phone: currentUser.phone || '',
      region: currentUser.region || '',
      interest: currentUser.interest || HERITAGE_INTERESTS[0],
      bio: currentUser.bio || '',
    });

    setLoadingSessions(true);
    fetchSessions()
      .then((res) => setSessions(res.sessions || []))
      .catch(() => setSessions([]))
      .finally(() => setLoadingSessions(false));
  }, [currentUser]);

  function validateLoginInputs() {
    const trimmedId = identifier.trim();
    if (!trimmedId) {
      return 'Please enter your email address or username.';
    }
    if (trimmedId.includes('@') && !EMAIL_PATTERN.test(trimmedId)) {
      return 'Please enter a valid email address.';
    }
    if (!trimmedId.includes('@') && !USERNAME_PATTERN.test(trimmedId)) {
      return 'Username must be 3–30 characters (letters, numbers, or underscores).';
    }
    if (!password || password.length < 8) {
      return 'Password must be at least 8 characters long.';
    }
    return null;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setFeedback(null);
    onClearNotice?.();

    const validationError = validateLoginInputs();
    if (validationError) {
      setFeedback({ type: 'error', text: validationError });
      return;
    }

    setSubmitting(true);
    try {
      const res = await loginUser({
        identifier: identifier.trim(),
        password,
        rememberMe,
      });
      onAuthSuccess(res.user);
      setPassword('');
      setFeedback({ type: 'success', text: `Signed in as ${res.user.email}.` });
    } catch (error) {
      const remaining = error.payload?.remainingAttempts;
      const suffix =
        typeof remaining === 'number' && remaining > 0
          ? ` (${remaining} attempt${remaining === 1 ? '' : 's'} left before temporary lock)`
          : '';
      setFeedback({ type: 'error', text: `${error.message}${suffix}` });
    } finally {
      setSubmitting(false);
    }
  }

  async function handleSaveProfile(event) {
    event.preventDefault();
    setFeedback(null);

    if (profileForm.fullName.trim().length < 2) {
      setFeedback({ type: 'error', text: 'Full name must be at least 2 characters.' });
      return;
    }
    if (!USERNAME_PATTERN.test(profileForm.username.trim())) {
      setFeedback({
        type: 'error',
        text: 'Username must be 3–30 characters (letters, numbers, or underscores).',
      });
      return;
    }
    if (!profileForm.region.trim()) {
      setFeedback({ type: 'error', text: 'City or region cannot be empty.' });
      return;
    }

    setSavingProfile(true);
    try {
      const res = await updateProfile({
        fullName: profileForm.fullName.trim(),
        username: profileForm.username.trim(),
        phone: profileForm.phone.trim(),
        region: profileForm.region.trim(),
        interest: profileForm.interest,
        bio: profileForm.bio.trim(),
      });
      onAuthSuccess(res.user);
      setIsEditing(false);
      setFeedback({ type: 'success', text: res.message || 'Account information updated.' });
    } catch (error) {
      setFeedback({ type: 'error', text: error.message });
    } finally {
      setSavingProfile(false);
    }
  }

  async function handleEndSingleSession(sessionId) {
    setEndingSession(true);
    try {
      await logoutUser(sessionId);
      setSessions((prev) => prev.filter((item) => item.sessionId !== sessionId));
      setFeedback({ type: 'success', text: 'Selected device session has been ended.' });
    } catch (error) {
      setFeedback({ type: 'error', text: error.message });
    } finally {
      setEndingSession(false);
    }
  }

  if (currentUser) {
    const sessionMeta = getSessionMeta();

    return (
      <div className="profile-shell">
        {feedback && <div className={`alert ${feedback.type}`}>{feedback.text}</div>}

        <div className="card profile-banner">
          <div className="profile-avatar profile-initials">
            {getInitials(currentUser.fullName)}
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
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                setFeedback(null);
                setIsEditing((prev) => !prev);
              }}
            >
              {isEditing ? 'Cancel Edit' : 'Edit Profile'}
            </button>
            <button type="button" className="btn btn-secondary" onClick={onSignOut}>
              <LogoutIcon />
              <span>Logout</span>
            </button>
            <button type="button" className="btn btn-danger-outline" onClick={onSignOutAll}>
              Logout All
            </button>
          </div>
        </div>

        {/* Account Information View / Edit */}
        <section className="card" style={{ marginTop: '1.25rem' }}>
          <div className="card-title-row" style={{ marginBottom: '0.9rem' }}>
            <h3>Account Information</h3>
            <span className="tag-pill">{isEditing ? 'Editing' : 'Verified Details'}</span>
          </div>

          {isEditing ? (
            <form onSubmit={handleSaveProfile} noValidate>
              <div className="form-grid-2">
                <div className="form-field">
                  <label className="form-label" htmlFor="edit-fullname">Full Name *</label>
                  <input
                    id="edit-fullname"
                    type="text"
                    className="text-input"
                    value={profileForm.fullName}
                    onChange={(e) => setProfileForm((p) => ({ ...p, fullName: e.target.value }))}
                    required
                  />
                </div>
                <div className="form-field">
                  <label className="form-label" htmlFor="edit-username">Username *</label>
                  <input
                    id="edit-username"
                    type="text"
                    className="text-input"
                    value={profileForm.username}
                    onChange={(e) => setProfileForm((p) => ({ ...p, username: e.target.value }))}
                    required
                  />
                </div>
              </div>

              <div className="form-grid-2">
                <div className="form-field">
                  <label className="form-label" htmlFor="edit-email">Email Address (Read-only)</label>
                  <input
                    id="edit-email"
                    type="email"
                    className="text-input"
                    value={currentUser.email}
                    disabled
                  />
                </div>
                <div className="form-field">
                  <label className="form-label" htmlFor="edit-phone">Phone Number</label>
                  <input
                    id="edit-phone"
                    type="tel"
                    className="text-input"
                    placeholder="+91 98765 43210"
                    value={profileForm.phone}
                    onChange={(e) => setProfileForm((p) => ({ ...p, phone: e.target.value }))}
                  />
                </div>
              </div>

              <div className="form-grid-2">
                <div className="form-field">
                  <label className="form-label" htmlFor="edit-region">City / Region *</label>
                  <input
                    id="edit-region"
                    type="text"
                    className="text-input"
                    value={profileForm.region}
                    onChange={(e) => setProfileForm((p) => ({ ...p, region: e.target.value }))}
                    required
                  />
                </div>
                <div className="form-field">
                  <label className="form-label" htmlFor="edit-interest">Heritage Interest</label>
                  <select
                    id="edit-interest"
                    className="text-input"
                    value={profileForm.interest}
                    onChange={(e) => setProfileForm((p) => ({ ...p, interest: e.target.value }))}
                  >
                    {HERITAGE_INTERESTS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="edit-bio">Cultural Bio (max 400 chars)</label>
                <textarea
                  id="edit-bio"
                  rows={3}
                  maxLength={400}
                  className="text-input"
                  placeholder="Share your interest in crafts, monuments, folk arts, or regional traditions..."
                  value={profileForm.bio}
                  onChange={(e) => setProfileForm((p) => ({ ...p, bio: e.target.value }))}
                />
              </div>

              <div style={{ display: 'flex', gap: '0.65rem', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    setIsEditing(false);
                    setFeedback(null);
                  }}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" disabled={savingProfile}>
                  {savingProfile ? 'Saving Changes...' : 'Save Changes'}
                </button>
              </div>
            </form>
          ) : (
            <dl className="profile-details-grid">
              <div className="detail-item">
                <dt>Full Name</dt>
                <dd>{currentUser.fullName}</dd>
              </div>
              <div className="detail-item">
                <dt>Username</dt>
                <dd>@{currentUser.username || 'not-set'}</dd>
              </div>
              <div className="detail-item">
                <dt>Email Address</dt>
                <dd>{currentUser.email}</dd>
              </div>
              <div className="detail-item">
                <dt>Phone Number</dt>
                <dd>{currentUser.phone || 'Not provided'}</dd>
              </div>
              <div className="detail-item">
                <dt>City / Region</dt>
                <dd>{currentUser.region || 'Not provided'}</dd>
              </div>
              <div className="detail-item">
                <dt>Heritage Interest</dt>
                <dd>{currentUser.interest || 'Handloom & Crafts'}</dd>
              </div>
              <div className="detail-item detail-span-2">
                <dt>Cultural Bio</dt>
                <dd>{currentUser.bio || 'No bio added yet. Click "Edit Profile" to tell your story.'}</dd>
              </div>
            </dl>
          )}
        </section>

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
              <ShieldIcon />
            </div>
            <h3>Session Security</h3>
            <p>
              {sessionMeta?.expiresAt
                ? `Active JWT session expires on ${new Date(sessionMeta.expiresAt).toLocaleString()}.`
                : 'Your authenticated Weavora session is active and protected.'}
            </p>
          </article>
        </div>

        <section className="card" style={{ marginTop: '1.25rem' }}>
          <div className="card-title-row" style={{ marginBottom: '0.75rem' }}>
            <h3>Active Sessions</h3>
            <span className="tag-pill">
              {loadingSessions ? 'Refreshing...' : `${sessions.length} active`}
            </span>
          </div>

          {sessions.length === 0 ? (
            <p style={{ fontSize: '0.88rem', color: '#64748b' }}>
              {loadingSessions
                ? 'Loading active sessions...'
                : 'Session details are active on this client.'}
            </p>
          ) : (
            <div className="session-list">
              {sessions.map((session) => (
                <div key={session.sessionId} className="session-item">
                  <div>
                    <div className="session-title">
                      <span>{session.userAgent || 'Weavora Client'}</span>
                      {session.isCurrent && <span className="tag-pill current-session-pill">Current</span>}
                    </div>
                    <p className="session-meta">
                      Signed in: {new Date(session.createdAt).toLocaleString()} · Expires:{' '}
                      {new Date(session.expiresAt).toLocaleDateString()}
                    </p>
                  </div>
                  {session.isCurrent ? (
                    <button type="button" className="btn btn-secondary" onClick={onSignOut}>
                      Logout
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-danger-outline"
                      disabled={endingSession}
                      onClick={() => handleEndSingleSession(session.sessionId)}
                    >
                      End Session
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    );
  }

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-header">
          <WeavoraLogo size={44} />
          <h2>Sign In to Weavora</h2>
          <p>Authenticate with your email or username to access your curator profile.</p>
        </div>

        {logoutNotice && <div className="alert success">{logoutNotice}</div>}
        {feedback && <div className={`alert ${feedback.type}`}>{feedback.text}</div>}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-field">
            <label className="form-label" htmlFor="login-identifier">Email or Username *</label>
            <input
              id="login-identifier"
              type="text"
              className="text-input"
              placeholder="curator@weavora.local or ananya_crafts"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              autoComplete="username"
              required
            />
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor="login-password">Password *</label>
            <div className="password-input-row">
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                className="text-input"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                className="btn btn-secondary toggle-pw-btn"
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          <label className="checkbox-row">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
            />
            <span>Keep me signed in on this device</span>
          </label>

          <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={submitting}>
            <span>{submitting ? 'Authenticating...' : 'Sign In'}</span>
            <ArrowRightIcon />
          </button>
        </form>

        <div style={{ marginTop: '0.85rem', display: 'grid', gap: '0.5rem' }}>
          <button type="button" className="btn btn-secondary" onClick={onGoToRegister}>
            New to Weavora? Create Account
          </button>
        </div>
      </div>
    </div>
  );
}

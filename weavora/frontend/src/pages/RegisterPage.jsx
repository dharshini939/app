import { useState } from 'react';
import { ArrowRightIcon, HeartHandshakeIcon, LandmarkIcon, SparklesIcon, WeavoraLogo } from '../components/Icons.jsx';
import { registerUser } from '../services/api.js';

const HERITAGE_INTERESTS = [
  'Handloom & Crafts',
  'Monuments & Sacred Sites',
  'Festivals & Folk Arts',
  'Culinary & Indigenous Roots',
];

function getPasswordStrength(password) {
  if (!password) return { label: '', level: 0 };
  let score = 0;
  if (password.length >= 8) score += 1;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1;
  if (/[0-9]/.test(password) || /[^a-zA-Z0-9]/.test(password)) score += 1;

  if (score <= 1) return { label: 'Weak', level: 1 };
  if (score === 2) return { label: 'Fair', level: 2 };
  return { label: 'Strong', level: 3 };
}

export default function RegisterPage({ onRegisterSuccess, onGoToSignIn }) {
  const [form, setForm] = useState({
    fullName: '',
    username: '',
    email: '',
    phone: '',
    region: '',
    interest: HERITAGE_INTERESTS[0],
    password: '',
    confirmPassword: '',
    acceptedTerms: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const strength = getPasswordStrength(form.password);

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function validateForm() {
    if (form.fullName.trim().length < 2) return 'Please enter your full name.';
    if (!/^[a-zA-Z0-9_]{3,30}$/.test(form.username.trim())) {
      return 'Username must be 3–30 characters (letters, numbers, or underscores).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      return 'Please enter a valid email address.';
    }
    if (!form.region.trim()) return 'Please enter your city or region.';
    if (form.password.length < 8) return 'Password must be at least 8 characters long.';
    if (form.password !== form.confirmPassword) return 'Passwords do not match.';
    if (!form.acceptedTerms) return 'Please agree to the Weavora community guidelines.';
    return null;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setFeedback(null);

    const validationError = validateForm();
    if (validationError) {
      setFeedback({ type: 'error', text: validationError });
      return;
    }

    setSubmitting(true);
    try {
      const response = await registerUser({
        fullName: form.fullName.trim(),
        username: form.username.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        region: form.region.trim(),
        interest: form.interest,
        password: form.password,
        confirmPassword: form.confirmPassword,
      });
      onRegisterSuccess(response.user);
    } catch (error) {
      setFeedback({ type: 'error', text: error.message });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="register-layout">
      <aside className="register-aside">
        <span className="hero-eyebrow">
          <SparklesIcon />
          Join Weavora
        </span>
        <h2>Create your cultural curator account.</h2>
        <p>
          Become part of a growing community documenting regional crafts, sacred monuments, folk arts, and ancestral
          stories.
        </p>

        <ul className="register-benefits">
          <li>
            <LandmarkIcon />
            <span>Preserve local landmarks, weaving patterns, and oral histories</span>
          </li>
          <li>
            <HeartHandshakeIcon />
            <span>Connect directly with artisan guilds and regional storytellers</span>
          </li>
        </ul>
      </aside>

      <div className="auth-card register-card">
        <div className="auth-header" style={{ textAlign: 'left', marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
            <WeavoraLogo size={38} />
            <div>
              <h1 style={{ fontSize: '1.35rem', fontWeight: 800 }}>Create Account</h1>
              <p style={{ marginTop: 0 }}>Fill in your required details to register with Weavora.</p>
            </div>
          </div>
        </div>

        {feedback && <div className={`alert ${feedback.type}`}>{feedback.text}</div>}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-grid-2">
            <div className="form-field">
              <label className="form-label" htmlFor="reg-fullname">Full Name *</label>
              <input
                id="reg-fullname"
                type="text"
                className="text-input"
                placeholder="Ananya Krishnan"
                value={form.fullName}
                onChange={(e) => updateField('fullName', e.target.value)}
                required
              />
            </div>

            <div className="form-field">
              <label className="form-label" htmlFor="reg-username">Username *</label>
              <input
                id="reg-username"
                type="text"
                className="text-input"
                placeholder="ananya_crafts"
                value={form.username}
                onChange={(e) => updateField('username', e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-grid-2">
            <div className="form-field">
              <label className="form-label" htmlFor="reg-email">Email Address *</label>
              <input
                id="reg-email"
                type="email"
                className="text-input"
                placeholder="ananya@weavora.local"
                value={form.email}
                onChange={(e) => updateField('email', e.target.value)}
                required
              />
            </div>

            <div className="form-field">
              <label className="form-label" htmlFor="reg-phone">Phone Number</label>
              <input
                id="reg-phone"
                type="tel"
                className="text-input"
                placeholder="+91 98765 43210"
                value={form.phone}
                onChange={(e) => updateField('phone', e.target.value)}
              />
            </div>
          </div>

          <div className="form-grid-2">
            <div className="form-field">
              <label className="form-label" htmlFor="reg-region">City / Region *</label>
              <input
                id="reg-region"
                type="text"
                className="text-input"
                placeholder="Kanchipuram, Tamil Nadu"
                value={form.region}
                onChange={(e) => updateField('region', e.target.value)}
                required
              />
            </div>

            <div className="form-field">
              <label className="form-label" htmlFor="reg-interest">Heritage Interest *</label>
              <select
                id="reg-interest"
                className="text-input"
                value={form.interest}
                onChange={(e) => updateField('interest', e.target.value)}
              >
                {HERITAGE_INTERESTS.map((interest) => (
                  <option key={interest} value={interest}>
                    {interest}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-grid-2">
            <div className="form-field">
              <label className="form-label" htmlFor="reg-password">Password * (min 8 chars)</label>
              <div className="password-input-row">
                <input
                  id="reg-password"
                  type={showPassword ? 'text' : 'password'}
                  className="text-input"
                  placeholder="Create password"
                  value={form.password}
                  onChange={(e) => updateField('password', e.target.value)}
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
              {form.password && (
                <div className="strength-row">
                  <span className={`strength-bar level-${strength.level}`} />
                  <small>Strength: {strength.label}</small>
                </div>
              )}
            </div>

            <div className="form-field">
              <label className="form-label" htmlFor="reg-confirm">Confirm Password *</label>
              <input
                id="reg-confirm"
                type={showPassword ? 'text' : 'password'}
                className="text-input"
                placeholder="Re-enter password"
                value={form.confirmPassword}
                onChange={(e) => updateField('confirmPassword', e.target.value)}
                required
              />
            </div>
          </div>

          <label className="checkbox-row">
            <input
              type="checkbox"
              checked={form.acceptedTerms}
              onChange={(e) => updateField('acceptedTerms', e.target.checked)}
            />
            <span>I agree to respect cultural attribution and Weavora community guidelines.</span>
          </label>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }} disabled={submitting}>
            <span>{submitting ? 'Creating Account...' : 'Create Weavora Account'}</span>
            <ArrowRightIcon />
          </button>
        </form>

        <div className="auth-switch-row">
          <span>Already registered?</span>
          <button type="button" className="footer-link-btn" onClick={onGoToSignIn}>
            Sign In to your account
          </button>
        </div>
      </div>
    </section>
  );
}

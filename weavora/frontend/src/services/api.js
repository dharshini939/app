const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const TOKEN_KEY = 'weavora_auth_token';
const SESSION_META_KEY = 'weavora_session_meta';

export function getStoredToken() {
  if (typeof window === 'undefined') return null;
  return window.localStorage.getItem(TOKEN_KEY) || window.sessionStorage.getItem(TOKEN_KEY);
}

export function getSessionMeta() {
  if (typeof window === 'undefined') return null;
  const raw =
    window.localStorage.getItem(SESSION_META_KEY) ||
    window.sessionStorage.getItem(SESSION_META_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function storeSession({ token, sessionId, expiresAt }, rememberMe = false) {
  if (typeof window === 'undefined' || !token) return;
  clearStoredToken();
  const storage = rememberMe ? window.localStorage : window.sessionStorage;
  storage.setItem(TOKEN_KEY, token);
  storage.setItem(
    SESSION_META_KEY,
    JSON.stringify({ sessionId: sessionId || null, expiresAt: expiresAt || null })
  );
}

export function clearStoredToken() {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(TOKEN_KEY);
  window.localStorage.removeItem(SESSION_META_KEY);
  window.sessionStorage.removeItem(TOKEN_KEY);
  window.sessionStorage.removeItem(SESSION_META_KEY);
}

async function request(path, options = {}) {
  const token = getStoredToken();
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
    ...options,
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    if (response.status === 401 && path !== '/auth/login') {
      clearStoredToken();
    }
    const err = new Error(payload.message || `Request failed with status ${response.status}`);
    err.status = response.status;
    err.payload = payload;
    throw err;
  }
  return payload;
}

export function fetchHealth() {
  return request('/health');
}

export function fetchDashboard() {
  return request('/dashboard');
}

export function fetchHeritageEntries(category = 'All', query = '') {
  const params = new URLSearchParams();
  if (category && category !== 'All') params.set('category', category);
  if (query.trim()) params.set('q', query.trim());
  const qs = params.toString();
  return request(`/heritage${qs ? `?${qs}` : ''}`);
}

export function fetchVillageTraditions(pillar = 'All', query = '') {
  const params = new URLSearchParams();
  if (pillar && pillar !== 'All') params.set('pillar', pillar);
  if (query.trim()) params.set('q', query.trim());
  const qs = params.toString();
  return request(`/village-traditions${qs ? `?${qs}` : ''}`);
}

export function fetchFestivals(season = 'All', query = '') {
  const params = new URLSearchParams();
  if (season && season !== 'All') params.set('season', season);
  if (query.trim()) params.set('q', query.trim());
  const qs = params.toString();
  return request(`/festivals${qs ? `?${qs}` : ''}`);
}

export function fetchTraditionalFoods(region = 'All', query = '') {
  const params = new URLSearchParams();
  if (region && region !== 'All') params.set('region', region);
  if (query.trim()) params.set('q', query.trim());
  const qs = params.toString();
  return request(`/foods${qs ? `?${qs}` : ''}`);
}

export function fetchArtsCrafts(discipline = 'All', query = '') {
  const params = new URLSearchParams();
  if (discipline && discipline !== 'All') params.set('discipline', discipline);
  if (query.trim()) params.set('q', query.trim());
  const qs = params.toString();
  return request(`/arts-crafts${qs ? `?${qs}` : ''}`);
}

export function fetchHistoricalPlaces(placeType = 'All', query = '') {
  const params = new URLSearchParams();
  if (placeType && placeType !== 'All') params.set('type', placeType);
  if (query.trim()) params.set('q', query.trim());
  const qs = params.toString();
  return request(`/historical-places${qs ? `?${qs}` : ''}`);
}

export async function loginUser({ identifier, email, password, rememberMe = false }) {
  const res = await request('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ identifier: identifier || email, password, rememberMe }),
  });
  storeSession(res, rememberMe);
  return res;
}

export async function registerUser(details) {
  const res = await request('/auth/register', {
    method: 'POST',
    body: JSON.stringify(details),
  });
  storeSession(res, true);
  return res;
}

export function fetchCurrentUser() {
  return request('/auth/me');
}

export function fetchProfile() {
  return request('/profile');
}

export function updateProfile(details) {
  return request('/profile', {
    method: 'PUT',
    body: JSON.stringify(details),
  });
}

export function fetchSessions() {
  return request('/auth/sessions');
}

export async function logoutUser(sessionId = null) {
  try {
    if (getStoredToken()) {
      return await request('/auth/logout', {
        method: 'POST',
        body: JSON.stringify(sessionId ? { sessionId } : {}),
      });
    }
    return { message: 'Signed out locally.' };
  } finally {
    if (!sessionId) {
      clearStoredToken();
    }
  }
}

export async function logoutAllSessions() {
  try {
    if (getStoredToken()) {
      return await request('/auth/logout-all', { method: 'POST' });
    }
    return { message: 'Signed out locally.', revokedCount: 0 };
  } finally {
    clearStoredToken();
  }
}

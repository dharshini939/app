const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const TOKEN_KEY = 'weavora_auth_token';

export function getStoredToken() {
  if (typeof window === 'undefined') return null;
  return window.localStorage.getItem(TOKEN_KEY) || window.sessionStorage.getItem(TOKEN_KEY);
}

export function storeToken(token, rememberMe = false) {
  if (typeof window === 'undefined' || !token) return;
  clearStoredToken();
  const storage = rememberMe ? window.localStorage : window.sessionStorage;
  storage.setItem(TOKEN_KEY, token);
}

export function clearStoredToken() {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(TOKEN_KEY);
  window.sessionStorage.removeItem(TOKEN_KEY);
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
    const err = new Error(payload.message || `Request failed with status ${response.status}`);
    err.status = response.status;
    err.payload = payload;
    throw err;
  }
  return payload;
}

/**
 * Fetches backend health state for connectivity verification.
 */
export function fetchHealth() {
  return request('/health');
}

/**
 * Authenticates an existing Weavora account via email or username.
 */
export async function loginUser({ identifier, email, password, rememberMe = false }) {
  const res = await request('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ identifier: identifier || email, password, rememberMe }),
  });
  if (res.token) {
    storeToken(res.token, rememberMe);
  }
  return res;
}

/**
 * Registers a new Weavora account and persists its session token.
 */
export async function registerUser(details) {
  const res = await request('/auth/register', {
    method: 'POST',
    body: JSON.stringify(details),
  });
  if (res.token) {
    storeToken(res.token, true);
  }
  return res;
}

/**
 * Fetches the currently authenticated user profile from /auth/me.
 */
export function fetchCurrentUser() {
  return request('/auth/me');
}

/**
 * Signs out on the backend and clears stored tokens locally.
 */
export async function logoutUser() {
  try {
    if (getStoredToken()) {
      await request('/auth/logout', { method: 'POST' });
    }
  } finally {
    clearStoredToken();
  }
}

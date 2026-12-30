const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload.message || `Request failed with status ${response.status}`);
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
 * Authenticates an existing Weavora account.
 */
export function loginUser(credentials) {
  return request('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  });
}

/**
 * Registers a new Weavora account.
 */
export function registerUser(details) {
  return request('/auth/register', {
    method: 'POST',
    body: JSON.stringify(details),
  });
}

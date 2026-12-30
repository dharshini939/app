import crypto from 'node:crypto';

const DEFAULT_SECRET = process.env.JWT_SECRET || 'weavora-dev-secret';
const MAX_FAILED_ATTEMPTS = 5;
const LOCK_DURATION_MS = 15 * 60 * 1000;

const failedLoginAttempts = new Map();
const revokedTokens = new Map();
const activeSessions = new Map();

function toBase64Url(input) {
  return Buffer.from(input)
    .toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

function fromBase64Url(input) {
  const padded = input.replace(/-/g, '+').replace(/_/g, '/');
  const padLength = (4 - (padded.length % 4)) % 4;
  return Buffer.from(padded + '='.repeat(padLength), 'base64').toString('utf8');
}

export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password, storedHash) {
  const [salt, keyHex] = String(storedHash || '').split(':');
  if (!salt || !keyHex) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const keyBuf = Buffer.from(keyHex, 'hex');
  if (derived.length !== keyBuf.length) return false;
  return crypto.timingSafeEqual(derived, keyBuf);
}

/**
 * Signs an HMAC-SHA256 JWT token and registers an active server session.
 */
export function signToken(
  payload,
  { expiresInSeconds = 60 * 60 * 24, secret = DEFAULT_SECRET, userAgent = 'Web/App Client', rememberMe = false } = {}
) {
  const now = Math.floor(Date.now() / 1000);
  const jti = crypto.randomUUID();
  const header = { alg: 'HS256', typ: 'JWT' };
  const body = {
    ...payload,
    jti,
    iat: now,
    exp: now + expiresInSeconds,
  };

  const encodedHeader = toBase64Url(JSON.stringify(header));
  const encodedBody = toBase64Url(JSON.stringify(body));
  const signingInput = `${encodedHeader}.${encodedBody}`;
  const signature = crypto
    .createHmac('sha256', secret)
    .update(signingInput)
    .digest('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');

  const expiresAt = new Date(body.exp * 1000).toISOString();
  if (payload?.sub !== undefined) {
    const nowIso = new Date().toISOString();
    activeSessions.set(jti, {
      jti,
      userId: payload.sub,
      userAgent: String(userAgent || 'Web/App Client').slice(0, 140),
      rememberMe: Boolean(rememberMe),
      createdAt: nowIso,
      lastActiveAt: nowIso,
      expiresAt,
      expSeconds: body.exp,
    });
  }

  return {
    sessionId: jti,
    token: `${signingInput}.${signature}`,
    expiresInSeconds,
    expiresAt,
  };
}

/**
 * Verifies JWT signature, expiration, and active session / revocation status.
 */
export function verifyToken(token, { secret = DEFAULT_SECRET } = {}) {
  if (!token || typeof token !== 'string') {
    throw new Error('Authentication token is missing.');
  }

  const parts = token.split('.');
  if (parts.length !== 3) {
    throw new Error('Malformed authentication token.');
  }

  const [encodedHeader, encodedBody, providedSig] = parts;
  const signingInput = `${encodedHeader}.${encodedBody}`;
  const expectedSig = crypto
    .createHmac('sha256', secret)
    .update(signingInput)
    .digest('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');

  const providedBuf = Buffer.from(providedSig);
  const expectedBuf = Buffer.from(expectedSig);
  if (providedBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(providedBuf, expectedBuf)) {
    throw new Error('Invalid token signature.');
  }

  let header;
  let payload;
  try {
    header = JSON.parse(fromBase64Url(encodedHeader));
    payload = JSON.parse(fromBase64Url(encodedBody));
  } catch {
    throw new Error('Invalid token payload.');
  }

  if (header.alg !== 'HS256') {
    throw new Error('Unsupported token algorithm.');
  }

  const now = Math.floor(Date.now() / 1000);
  if (!payload.exp || payload.exp <= now) {
    if (payload.jti) activeSessions.delete(payload.jti);
    throw new Error('Authentication token has expired.');
  }

  if (payload.jti && revokedTokens.has(payload.jti)) {
    throw new Error('Session has been signed out.');
  }

  if (payload.jti && activeSessions.has(payload.jti)) {
    const session = activeSessions.get(payload.jti);
    session.lastActiveAt = new Date().toISOString();
  }

  return payload;
}

export function revokeToken(jti, expSeconds) {
  if (!jti) return false;
  activeSessions.delete(jti);
  revokedTokens.set(jti, expSeconds || Math.floor(Date.now() / 1000) + 86400);
  return true;
}

export function listUserSessions(userId, currentJti = null) {
  const now = Math.floor(Date.now() / 1000);
  const list = [];
  for (const [jti, session] of activeSessions.entries()) {
    if (session.expSeconds <= now) {
      activeSessions.delete(jti);
      continue;
    }
    if (session.userId === userId) {
      list.push({
        sessionId: session.jti,
        userAgent: session.userAgent,
        rememberMe: session.rememberMe,
        createdAt: session.createdAt,
        lastActiveAt: session.lastActiveAt,
        expiresAt: session.expiresAt,
        isCurrent: session.jti === currentJti,
      });
    }
  }
  return list;
}

export function revokeUserSession(userId, targetJti) {
  const session = activeSessions.get(targetJti);
  if (!session || session.userId !== userId) {
    return false;
  }
  return revokeToken(targetJti, session.expSeconds);
}

export function revokeAllUserSessions(userId) {
  let count = 0;
  for (const [jti, session] of activeSessions.entries()) {
    if (session.userId === userId) {
      revokeToken(jti, session.expSeconds);
      count += 1;
    }
  }
  return count;
}

export function checkLoginLock(key) {
  const normalized = String(key || '').trim().toLowerCase();
  const entry = failedLoginAttempts.get(normalized);
  if (!entry || !entry.lockedUntil) {
    return { locked: false, retryAfterSeconds: 0 };
  }

  const remainingMs = entry.lockedUntil - Date.now();
  if (remainingMs <= 0) {
    failedLoginAttempts.delete(normalized);
    return { locked: false, retryAfterSeconds: 0 };
  }

  return {
    locked: true,
    retryAfterSeconds: Math.ceil(remainingMs / 1000),
  };
}

export function recordFailedLogin(key) {
  const normalized = String(key || '').trim().toLowerCase();
  const current = failedLoginAttempts.get(normalized) || { count: 0, lockedUntil: 0 };
  const nextCount = current.count + 1;
  const lockedUntil = nextCount >= MAX_FAILED_ATTEMPTS ? Date.now() + LOCK_DURATION_MS : 0;

  failedLoginAttempts.set(normalized, { count: nextCount, lockedUntil });
  return {
    attempts: nextCount,
    remainingAttempts: Math.max(0, MAX_FAILED_ATTEMPTS - nextCount),
    locked: lockedUntil > 0,
  };
}

export function clearLoginFailures(key) {
  const normalized = String(key || '').trim().toLowerCase();
  failedLoginAttempts.delete(normalized);
}

export function resetSecurityState() {
  failedLoginAttempts.clear();
  revokedTokens.clear();
  activeSessions.clear();
}

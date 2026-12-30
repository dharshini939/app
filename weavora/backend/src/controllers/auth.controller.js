import { UserModel } from '../models/user.model.js';
import {
  checkLoginLock,
  clearLoginFailures,
  hashPassword,
  listUserSessions,
  recordFailedLogin,
  revokeAllUserSessions,
  revokeToken,
  revokeUserSession,
  signToken,
  verifyPassword,
} from '../utils/auth.security.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const USERNAME_PATTERN = /^[a-zA-Z0-9_]{3,30}$/;

function sanitizeUser(user) {
  return {
    id: user.id,
    fullName: user.fullName,
    username: user.username,
    email: user.email,
    phone: user.phone,
    region: user.region,
    interest: user.interest,
    bio: user.bio || '',
    role: user.role,
    lastLoginAt: user.lastLoginAt,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
}

/**
 * Registers a new Weavora user with validated required details.
 */
export function register(req, res) {
  const {
    fullName,
    username,
    email,
    phone,
    region,
    interest,
    password,
    confirmPassword,
  } = req.body || {};

  if (!fullName || !String(fullName).trim()) {
    return res.status(400).json({ message: 'Full name is required.' });
  }
  if (!username || !USERNAME_PATTERN.test(String(username).trim())) {
    return res.status(400).json({
      message: 'Username must be 3–30 characters using letters, numbers, or underscores.',
    });
  }
  if (!email || !EMAIL_PATTERN.test(String(email).trim())) {
    return res.status(400).json({ message: 'A valid email address is required.' });
  }
  if (!password || String(password).length < 8) {
    return res.status(400).json({ message: 'Password must be at least 8 characters long.' });
  }
  if (confirmPassword !== undefined && password !== confirmPassword) {
    return res.status(400).json({ message: 'Passwords do not match.' });
  }

  if (UserModel.findByEmail(email)) {
    return res.status(409).json({ message: 'An account with this email already exists.' });
  }
  if (UserModel.findByUsername(username)) {
    return res.status(409).json({ message: 'This username is already taken.' });
  }

  const user = UserModel.create({
    fullName,
    username,
    email,
    phone,
    region,
    interest,
    passwordHash: hashPassword(String(password)),
  });

  const session = signToken(
    {
      sub: user.id,
      email: user.email,
      username: user.username,
      role: user.role,
    },
    { userAgent: req.headers?.['user-agent'], rememberMe: true }
  );

  return res.status(201).json({
    message: 'Account registered successfully.',
    user: sanitizeUser(user),
    token: session.token,
    sessionId: session.sessionId,
    expiresAt: session.expiresAt,
  });
}

/**
 * Authenticates an existing Weavora user via email or username with brute-force protection.
 */
export function login(req, res) {
  const { identifier, email, password, rememberMe = false } = req.body || {};
  const loginId = String(identifier || email || '').trim();

  if (!loginId || !password) {
    return res.status(400).json({
      message: 'Email or username and password are required.',
    });
  }

  if (loginId.includes('@') && !EMAIL_PATTERN.test(loginId)) {
    return res.status(400).json({ message: 'Please enter a valid email address.' });
  }

  if (!loginId.includes('@') && !USERNAME_PATTERN.test(loginId)) {
    return res.status(400).json({ message: 'Please enter a valid username or email address.' });
  }

  if (String(password).length < 8) {
    return res.status(400).json({ message: 'Password must be at least 8 characters.' });
  }

  const lockState = checkLoginLock(loginId);
  if (lockState.locked) {
    return res.status(429).json({
      message: `Too many failed login attempts. Try again in ${lockState.retryAfterSeconds} seconds.`,
      retryAfterSeconds: lockState.retryAfterSeconds,
    });
  }

  const user = UserModel.findByIdentifier(loginId);
  if (!user || !verifyPassword(String(password), user.passwordHash)) {
    const status = recordFailedLogin(loginId);
    if (status.locked) {
      return res.status(429).json({
        message: 'Too many failed login attempts. Account sign-in temporarily locked for 15 minutes.',
        retryAfterSeconds: 900,
      });
    }
    return res.status(401).json({
      message: 'Invalid email/username or password.',
      remainingAttempts: status.remainingAttempts,
    });
  }

  if (!user.isActive) {
    return res.status(403).json({ message: 'This account has been deactivated.' });
  }

  clearLoginFailures(loginId);
  UserModel.updateLastLogin(user.id);

  const ttlSeconds = rememberMe ? 60 * 60 * 24 * 30 : 60 * 60 * 24;
  const session = signToken(
    {
      sub: user.id,
      email: user.email,
      username: user.username,
      role: user.role,
    },
    {
      expiresInSeconds: ttlSeconds,
      userAgent: req.headers?.['user-agent'],
      rememberMe: Boolean(rememberMe),
    }
  );

  return res.json({
    message: 'Signed in successfully.',
    user: sanitizeUser(user),
    token: session.token,
    sessionId: session.sessionId,
    expiresAt: session.expiresAt,
    expiresInSeconds: session.expiresInSeconds,
  });
}

/**
 * Returns the authenticated user's profile from a verified JWT session.
 */
export function getCurrentUser(req, res) {
  const user = UserModel.findById(req.user?.sub);
  if (!user) {
    return res.status(404).json({ message: 'Authenticated user no longer exists.' });
  }
  return res.json({
    user: sanitizeUser(user),
    sessionId: req.authPayload?.jti || null,
  });
}

/**
 * Lists all active, non-expired sessions for the authenticated user.
 */
export function getSessions(req, res) {
  const sessions = listUserSessions(req.user?.sub, req.authPayload?.jti);
  return res.json({ sessions });
}

/**
 * Ends the caller's current session or a targeted session owned by the caller.
 */
export function logout(req, res) {
  const targetSessionId = req.body?.sessionId;
  const userId = req.user?.sub;

  if (targetSessionId && targetSessionId !== req.authPayload?.jti) {
    const revoked = revokeUserSession(userId, targetSessionId);
    if (!revoked) {
      return res.status(404).json({ message: 'Session not found or already ended.' });
    }
    return res.json({
      message: 'Selected session ended successfully.',
      endedCurrentSession: false,
      sessionId: targetSessionId,
    });
  }

  if (req.authPayload?.jti) {
    revokeToken(req.authPayload.jti, req.authPayload.exp);
  }
  return res.json({
    message: 'Signed out successfully.',
    endedCurrentSession: true,
    sessionId: req.authPayload?.jti || null,
  });
}

/**
 * Ends all active sessions across every device for the authenticated user.
 */
export function logoutAll(req, res) {
  const userId = req.user?.sub;
  const revokedCount = revokeAllUserSessions(userId);
  if (req.authPayload?.jti) {
    revokeToken(req.authPayload.jti, req.authPayload.exp);
  }
  return res.json({
    message: 'Signed out from all active sessions.',
    revokedCount,
  });
}

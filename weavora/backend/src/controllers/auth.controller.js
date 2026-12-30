import crypto from 'node:crypto';
import { UserModel } from '../models/user.model.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const USERNAME_PATTERN = /^[a-zA-Z0-9_]{3,30}$/;

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPassword(password, storedHash) {
  const [salt, keyHex] = String(storedHash || '').split(':');
  if (!salt || !keyHex) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const keyBuf = Buffer.from(keyHex, 'hex');
  if (derived.length !== keyBuf.length) return false;
  return crypto.timingSafeEqual(derived, keyBuf);
}

function sanitizeUser(user) {
  return {
    id: user.id,
    fullName: user.fullName,
    username: user.username,
    email: user.email,
    phone: user.phone,
    region: user.region,
    interest: user.interest,
    role: user.role,
    createdAt: user.createdAt,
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

  return res.status(201).json({
    message: 'Account registered successfully.',
    user: sanitizeUser(user),
    token: `weavora-token-${user.id}`,
  });
}

/**
 * Authenticates an existing Weavora user.
 */
export function login(req, res) {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required.' });
  }

  const user = UserModel.findByEmail(email);
  if (!user || !verifyPassword(String(password), user.passwordHash)) {
    return res.status(401).json({ message: 'Invalid email or password.' });
  }

  return res.json({
    user: sanitizeUser(user),
    token: `weavora-token-${user.id}`,
  });
}

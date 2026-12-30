import crypto from 'node:crypto';
import { UserModel } from '../models/user.model.js';

function hashPassword(password) {
  return crypto.createHash('sha256').update(password).digest('hex');
}

/**
 * Registers a new Weavora user (Phase 1 starter handler).
 */
export function register(req, res) {
  const { fullName, email, password } = req.body || {};
  if (!fullName || !email || !password) {
    return res.status(400).json({ message: 'fullName, email, and password are required.' });
  }

  if (UserModel.findByEmail(email)) {
    return res.status(409).json({ message: 'An account with this email already exists.' });
  }

  const user = UserModel.create({
    fullName,
    email,
    passwordHash: hashPassword(password),
  });

  return res.status(201).json({
    user: {
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
    },
  });
}

/**
 * Authenticates an existing Weavora user (Phase 1 starter handler).
 */
export function login(req, res) {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ message: 'email and password are required.' });
  }

  const user = UserModel.findByEmail(email);
  if (!user || user.passwordHash !== hashPassword(password)) {
    return res.status(401).json({ message: 'Invalid email or password.' });
  }

  return res.json({
    user: {
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
    },
    token: `dev-token-${user.id}`,
  });
}

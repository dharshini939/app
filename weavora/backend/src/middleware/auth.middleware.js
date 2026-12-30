import { verifyToken } from '../utils/auth.security.js';

/**
 * Verifies bearer JWT token and attaches authenticated claims to req.user.
 */
export function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Authorization token is required.' });
  }

  const token = header.slice('Bearer '.length).trim();
  try {
    const payload = verifyToken(token);
    req.authToken = token;
    req.authPayload = payload;
    req.user = payload;
    return next();
  } catch (error) {
    return res.status(401).json({ message: error.message || 'Invalid or expired token.' });
  }
}

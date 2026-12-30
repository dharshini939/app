/**
 * Verifies bearer authorization header for protected Phase 1 endpoints.
 */
export function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Authorization token is required.' });
  }
  req.authToken = header.slice('Bearer '.length);
  return next();
}

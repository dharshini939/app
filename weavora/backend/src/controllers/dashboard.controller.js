import {
  FEATURED_CONTENT,
  HERITAGE_CATEGORIES,
  INDIAN_CULTURAL_IMPORTANCE,
} from '../data/heritage.data.js';
import { UserModel } from '../models/user.model.js';
import { listUserSessions } from '../utils/auth.security.js';

/**
 * Returns aggregated dashboard data: user summary, categories, featured content, and cultural importance.
 */
export function getDashboard(req, res) {
  const user = req.user?.sub ? UserModel.findById(req.user.sub) : null;
  const activeSessions = user ? listUserSessions(user.id, req.authPayload?.jti) : [];

  const sanitizedUser = user
    ? {
        id: user.id,
        fullName: user.fullName,
        username: user.username,
        email: user.email,
        region: user.region || '',
        interest: user.interest || 'Handloom & Crafts',
        bio: user.bio || '',
        role: user.role,
        lastLoginAt: user.lastLoginAt,
      }
    : null;

  const totalStories = HERITAGE_CATEGORIES.reduce((sum, item) => sum + item.count, 0);

  return res.json({
    user: sanitizedUser,
    stats: {
      totalStories,
      totalCategories: HERITAGE_CATEGORIES.length,
      regionsDocumented: 28,
      activeSessions: activeSessions.length,
    },
    categories: HERITAGE_CATEGORIES,
    featuredContent: FEATURED_CONTENT,
    culturalImportance: INDIAN_CULTURAL_IMPORTANCE,
    quickActions: [
      { id: 'explore', label: 'Explore Heritage', description: 'Browse all regional stories' },
      { id: 'categories', label: 'Categories', description: 'Filter by craft, site, or art' },
      { id: 'profile', label: user ? 'Manage Profile' : 'Sign In', description: 'View and update account details' },
      { id: 'about', label: 'About Weavora', description: 'Learn about our cultural mission' },
    ],
  });
}

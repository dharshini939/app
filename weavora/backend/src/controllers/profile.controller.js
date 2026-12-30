import { UserModel } from '../models/user.model.js';

const USERNAME_PATTERN = /^[a-zA-Z0-9_]{3,30}$/;
const PHONE_PATTERN = /^[+\d\s()-]{0,24}$/;

function sanitizeProfile(user) {
  return {
    id: user.id,
    fullName: user.fullName,
    username: user.username,
    email: user.email,
    phone: user.phone || '',
    region: user.region || '',
    interest: user.interest || 'Handloom & Crafts',
    bio: user.bio || '',
    role: user.role,
    lastLoginAt: user.lastLoginAt,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
}

/**
 * Returns the signed-in user's full account profile.
 */
export function getProfile(req, res) {
  const user = UserModel.findById(req.user?.sub);
  if (!user) {
    return res.status(404).json({ message: 'User profile not found.' });
  }
  return res.json({ user: sanitizeProfile(user) });
}

/**
 * Validates and updates editable account details for the signed-in user.
 */
export function updateProfile(req, res) {
  const userId = req.user?.sub;
  const existing = UserModel.findById(userId);
  if (!existing) {
    return res.status(404).json({ message: 'User profile not found.' });
  }

  const { fullName, username, phone, region, interest, bio } = req.body || {};

  if (fullName !== undefined && String(fullName).trim().length < 2) {
    return res.status(400).json({ message: 'Full name must be at least 2 characters.' });
  }

  if (username !== undefined) {
    const trimmedUsername = String(username).trim();
    if (!USERNAME_PATTERN.test(trimmedUsername)) {
      return res.status(400).json({
        message: 'Username must be 3–30 characters using letters, numbers, or underscores.',
      });
    }
    const owner = UserModel.findByUsername(trimmedUsername);
    if (owner && owner.id !== existing.id) {
      return res.status(409).json({ message: 'This username is already taken.' });
    }
  }

  if (phone !== undefined && !PHONE_PATTERN.test(String(phone).trim())) {
    return res.status(400).json({ message: 'Please enter a valid phone number.' });
  }

  if (region !== undefined && !String(region).trim()) {
    return res.status(400).json({ message: 'City or region cannot be empty.' });
  }

  if (bio !== undefined && String(bio).trim().length > 400) {
    return res.status(400).json({ message: 'Bio must be 400 characters or fewer.' });
  }

  const updated = UserModel.updateProfile(existing.id, {
    fullName,
    username,
    phone,
    region,
    interest,
    bio,
  });

  return res.json({
    message: 'Profile updated successfully.',
    user: sanitizeProfile(updated),
  });
}

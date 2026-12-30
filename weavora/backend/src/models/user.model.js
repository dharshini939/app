/**
 * In-memory user store aligned with database/schema.sql (Phase 6–9).
 */
const users = [];

export const UserModel = {
  findByEmail(email) {
    const normalized = String(email || '').trim().toLowerCase();
    return users.find((user) => user.email === normalized) || null;
  },

  findByUsername(username) {
    const normalized = String(username || '').trim().toLowerCase();
    return users.find((user) => user.username === normalized) || null;
  },

  findByIdentifier(identifier) {
    const normalized = String(identifier || '').trim().toLowerCase();
    return (
      users.find(
        (user) => user.email === normalized || user.username === normalized
      ) || null
    );
  },

  findById(id) {
    return users.find((user) => user.id === id) || null;
  },

  create({
    fullName,
    username,
    email,
    phone = '',
    region = '',
    interest = 'Handloom & Crafts',
    bio = '',
    passwordHash,
    role = 'member',
  }) {
    const now = new Date().toISOString();
    const newUser = {
      id: users.length + 1,
      fullName: String(fullName).trim(),
      username: String(username).trim().toLowerCase(),
      email: String(email).trim().toLowerCase(),
      phone: String(phone || '').trim(),
      region: String(region || '').trim(),
      interest: String(interest || 'Handloom & Crafts').trim(),
      bio: String(bio || '').trim(),
      passwordHash,
      role,
      isActive: true,
      lastLoginAt: null,
      createdAt: now,
      updatedAt: now,
    };
    users.push(newUser);
    return newUser;
  },

  updateProfile(id, { fullName, username, phone, region, interest, bio }) {
    const user = this.findById(id);
    if (!user) return null;

    if (fullName !== undefined) user.fullName = String(fullName).trim();
    if (username !== undefined) user.username = String(username).trim().toLowerCase();
    if (phone !== undefined) user.phone = String(phone).trim();
    if (region !== undefined) user.region = String(region).trim();
    if (interest !== undefined) user.interest = String(interest).trim();
    if (bio !== undefined) user.bio = String(bio).trim();
    user.updatedAt = new Date().toISOString();
    return user;
  },

  updateLastLogin(id) {
    const user = this.findById(id);
    if (user) {
      user.lastLoginAt = new Date().toISOString();
    }
    return user;
  },

  clear() {
    users.length = 0;
  },
};

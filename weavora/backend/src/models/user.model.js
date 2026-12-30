/**
 * In-memory user store aligned with database/schema.sql (Phase 6 & 7).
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
    interest = 'Crafts',
    passwordHash,
    role = 'member',
  }) {
    const newUser = {
      id: users.length + 1,
      fullName: String(fullName).trim(),
      username: String(username).trim().toLowerCase(),
      email: String(email).trim().toLowerCase(),
      phone: String(phone || '').trim(),
      region: String(region || '').trim(),
      interest: String(interest || 'Crafts').trim(),
      passwordHash,
      role,
      isActive: true,
      lastLoginAt: null,
      createdAt: new Date().toISOString(),
    };
    users.push(newUser);
    return newUser;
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

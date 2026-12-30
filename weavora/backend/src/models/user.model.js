/**
 * In-memory Phase 1 user store placeholder aligned with database/schema.sql.
 */
const users = [];

export const UserModel = {
  findByEmail(email) {
    return users.find((user) => user.email === email) || null;
  },

  findById(id) {
    return users.find((user) => user.id === id) || null;
  },

  create({ fullName, email, passwordHash, role = 'member' }) {
    const newUser = {
      id: users.length + 1,
      fullName,
      email,
      passwordHash,
      role,
      isActive: true,
      createdAt: new Date().toISOString(),
    };
    users.push(newUser);
    return newUser;
  },
};

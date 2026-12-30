-- Seed 001: Sample development data for Weavora

INSERT OR IGNORE INTO users (id, full_name, email, password_hash, role, is_active)
VALUES
  (1, 'Weavora Admin', 'admin@weavora.local', '$2b$10$placeholderhashadmin000000000000000000000000000000', 'admin', 1),
  (2, 'Demo Member', 'demo@weavora.local', '$2b$10$placeholderhashmember00000000000000000000000000000', 'member', 1);

INSERT OR IGNORE INTO workspaces (id, owner_id, name, slug, description)
VALUES
  (1, 1, 'Weavora Core', 'weavora-core', 'Default starter workspace for Phase 1 development.');

-- Migration 002: Extend users table with registration profile details

ALTER TABLE users ADD COLUMN username VARCHAR(60);
ALTER TABLE users ADD COLUMN phone VARCHAR(30);
ALTER TABLE users ADD COLUMN region VARCHAR(120);
ALTER TABLE users ADD COLUMN interest VARCHAR(80);

CREATE UNIQUE INDEX IF NOT EXISTS idx_users_username ON users (username);

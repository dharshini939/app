-- Migration 005: Create village_traditions table for rural lifestyle, occupations & practices

CREATE TABLE IF NOT EXISTS village_traditions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug VARCHAR(120) NOT NULL UNIQUE,
  title VARCHAR(180) NOT NULL,
  pillar VARCHAR(64) NOT NULL,
  region VARCHAR(120) NOT NULL,
  summary TEXT NOT NULL,
  practices TEXT NOT NULL,
  community_significance TEXT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_village_pillar ON village_traditions (pillar);

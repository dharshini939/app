-- Migration 008: Create traditional_arts_crafts table for pottery, handicrafts, painting & weaving

CREATE TABLE IF NOT EXISTS traditional_arts_crafts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug VARCHAR(120) NOT NULL UNIQUE,
  title VARCHAR(180) NOT NULL,
  discipline VARCHAR(64) NOT NULL,
  region VARCHAR(120) NOT NULL,
  materials_tools TEXT NOT NULL,
  description TEXT NOT NULL,
  craft_technique TEXT NOT NULL,
  cultural_heritage TEXT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_arts_discipline ON traditional_arts_crafts (discipline);

-- Migration 006: Create traditional_festivals table for festivals, celebrations, customs & historical significance

CREATE TABLE IF NOT EXISTS traditional_festivals (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug VARCHAR(120) NOT NULL UNIQUE,
  name VARCHAR(180) NOT NULL,
  season VARCHAR(64) NOT NULL,
  region VARCHAR(120) NOT NULL,
  celebration TEXT NOT NULL,
  customs TEXT NOT NULL,
  historical_significance TEXT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_festivals_season ON traditional_festivals (season);

-- Migration 009: Create historical_places table for monuments, heritage buildings, temples & cultural locations

CREATE TABLE IF NOT EXISTS historical_places (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug VARCHAR(120) NOT NULL UNIQUE,
  name VARCHAR(180) NOT NULL,
  place_type VARCHAR(64) NOT NULL,
  location VARCHAR(120) NOT NULL,
  era_built VARCHAR(120) NOT NULL,
  description TEXT NOT NULL,
  architectural_highlights TEXT NOT NULL,
  cultural_significance TEXT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_places_type ON historical_places (place_type);

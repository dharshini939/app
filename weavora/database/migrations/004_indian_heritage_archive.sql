-- Migration 004: Create heritage_entries table for Indian culture & heritage archive

CREATE TABLE IF NOT EXISTS heritage_entries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug VARCHAR(120) NOT NULL UNIQUE,
  title VARCHAR(180) NOT NULL,
  category VARCHAR(64) NOT NULL,
  region VARCHAR(120) NOT NULL,
  era_origin VARCHAR(120) NOT NULL,
  summary TEXT NOT NULL,
  traditions_practices TEXT NOT NULL,
  cultural_importance TEXT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_heritage_category ON heritage_entries (category);

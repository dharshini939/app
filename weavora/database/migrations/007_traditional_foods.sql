-- Migration 007: Create traditional_foods table for regional dishes, recipes, and food culture

CREATE TABLE IF NOT EXISTS traditional_foods (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug VARCHAR(120) NOT NULL UNIQUE,
  dish_name VARCHAR(180) NOT NULL,
  region VARCHAR(120) NOT NULL,
  category VARCHAR(64) NOT NULL,
  description TEXT NOT NULL,
  ingredients TEXT NOT NULL,
  recipe_steps TEXT NOT NULL,
  food_culture TEXT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_foods_region ON traditional_foods (region);

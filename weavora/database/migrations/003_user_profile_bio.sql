-- Migration 003: Add bio column for user profile management

ALTER TABLE users ADD COLUMN bio TEXT;

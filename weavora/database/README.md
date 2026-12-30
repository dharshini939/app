# Weavora Database

Contains the core relational schema, versioned migrations, and seed scripts for Weavora.

## Files

- `schema.sql` — Canonical Phase 1 schema (`users`, `sessions`, `workspaces`, `audit_logs`).
- `migrations/001_initial_schema.sql` — Initial migration creating the Phase 1 tables and indexes.
- `seeds/001_seed_data.sql` — Sample starter records for local development.

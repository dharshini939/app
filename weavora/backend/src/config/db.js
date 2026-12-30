import { env } from './env.js';

/**
 * Database connection descriptor for Phase 1.
 * Supports SQLite for local development and PostgreSQL for production.
 */
export function getDatabaseConfig() {
  return {
    client: env.dbClient,
    connection:
      env.dbClient === 'postgresql'
        ? { connectionString: env.databaseUrl }
        : { filename: env.sqlitePath },
  };
}

import dotenv from 'dotenv';

dotenv.config();

/**
 * Centralized runtime configuration for the Weavora backend service.
 */
export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT) || 5000,
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  dbClient: process.env.DB_CLIENT || 'sqlite',
  sqlitePath: process.env.SQLITE_PATH || '../database/weavora.sqlite',
  databaseUrl: process.env.DATABASE_URL || '',
  jwtSecret: process.env.JWT_SECRET || 'weavora-dev-secret',
};

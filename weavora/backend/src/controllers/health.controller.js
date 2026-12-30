import { getDatabaseConfig } from '../config/db.js';
import { env } from '../config/env.js';

/**
 * Returns service status and configured database mode.
 */
export function getHealthStatus(_req, res) {
  const dbConfig = getDatabaseConfig();
  res.json({
    status: 'ok',
    service: 'weavora-backend',
    environment: env.nodeEnv,
    database: dbConfig.client,
    timestamp: new Date().toISOString(),
  });
}

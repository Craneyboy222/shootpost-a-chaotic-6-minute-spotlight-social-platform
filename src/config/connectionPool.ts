/* Connection pool configuration */
export const CONNECTION_POOL_CONFIG = {
  maxConnections: 20,
  idleTimeoutMillis: 30000, // 30 seconds
  connectionTimeoutMillis: 2000, // 2 seconds
  ssl: {
    rejectUnauthorized: true,
    ca: process.env.DB_CA_CERT
  }
};
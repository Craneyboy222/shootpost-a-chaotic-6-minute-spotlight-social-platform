/* Database configuration */
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgres://user:password@localhost:5432/mydb',
  ssl: process.env.APP_ENV === 'production' ? { rejectUnauthorized: false } : false,
});

export default pool;
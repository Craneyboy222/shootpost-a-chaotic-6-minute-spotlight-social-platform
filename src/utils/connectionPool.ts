import { Pool } from 'pg';

const pool = new Pool({
  max: 20, // maximum number of clients in the pool
  connectionTimeoutMillis: 2000, // wait 2 seconds to connect
  idleTimeoutMillis: 30000 // close idle clients after 30 seconds
});

pool.on('error', (err) => {
  console.error('Unexpected error on idle client', err);
  process.exit(-1);
});

export default pool;
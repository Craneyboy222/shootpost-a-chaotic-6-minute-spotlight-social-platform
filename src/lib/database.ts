import { Pool } from 'pg';
import { DatabaseConfig } from '../config';

const pool = new Pool(DatabaseConfig);

export const query = async (text: string, params?: any[]): Promise<any> => {
  const client = await pool.connect();
  try {
    const res = await client.query(text, params);
    return res;
  } catch (error) {
    console.error('Database query error:', error);
    throw error;
  } finally {
    client.release();
  }
};

export default pool;
import { Pool } from 'pg';
import { DatabaseConfig } from '../config';

class DatabaseService {
  private pool: Pool;

  constructor() {
    this.pool = new Pool(DatabaseConfig);
  }

  public async query(text: string, params?: any[]): Promise<any> {
    const client = await this.pool.connect();
    try {
      const res = await client.query(text, params);
      return res;
    } catch (error) {
      console.error('Database query error:', error);
      throw error;
    } finally {
      client.release();
    }
  }

  public async close(): Promise<void> {
    await this.pool.end();
  }
}

export default new DatabaseService();
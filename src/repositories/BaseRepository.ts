import { Pool, QueryResult } from 'pg';

class BaseRepository {
  protected pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  protected async query(sql: string, params: any[]): Promise<QueryResult> {
    try {
      return await this.pool.query(sql, params);
    } catch (error) {
      console.error('Database query error:', error);
      throw error;
    }
  }
}

export default BaseRepository;
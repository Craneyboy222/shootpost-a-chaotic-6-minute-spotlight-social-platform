import { Pool } from 'pg';
import { DatabaseConfig } from '../config';

class ConnectionPoolService {
  private pool: Pool;

  constructor() {
    this.pool = new Pool(DatabaseConfig);
  }

  public getPool(): Pool {
    return this.pool;
  }

  public async closePool(): Promise<void> {
    await this.pool.end();
  }
}

export default new ConnectionPoolService();
import { query } from '../lib/database';
import migrations from '../lib/migrations';

class MigrationService {
  public async migrate(): Promise<void> {
    try {
      for (const migration of migrations) {
        await query(migration);
      }
      console.log('Migrations completed successfully.');
    } catch (error) {
      console.error('Migration error:', error);
      throw error;
    }
  }
}

export default new MigrationService();
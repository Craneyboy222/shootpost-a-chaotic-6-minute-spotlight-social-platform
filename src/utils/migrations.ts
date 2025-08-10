import { query } from './database';
import { logError } from './logger';

export const runMigration = async (migrationScript: string) => {
  try {
    await query(migrationScript);
    console.log('Migration executed successfully');
  } catch (err) {
    logError('Migration error', err);
    throw err;
  }
};
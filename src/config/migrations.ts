/* Migration configuration */
import path from 'path';

export const migrationConfig = {
  directory: path.join(__dirname, '../migrations'),
  tableName: 'knex_migrations',
};
import { exec } from 'child_process';
import { logError } from './logger';

export const backupDatabase = async () => {
  const command = 'pg_dump -U ' + process.env.DB_USER + ' -h ' + process.env.DB_HOST + ' -F c -b -v -f backup_file.dump ' + process.env.DB_NAME;
  exec(command, (error, stdout, stderr) => {
    if (error) {
      logError('Backup error', error);
      throw error;
    }
    console.log('Backup successful', stdout);
  });
};
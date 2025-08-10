import schedule from 'node-schedule';
import { exec } from 'child_process';

class BackupService {
  private static instance: BackupService;

  private constructor() {
    this.scheduleBackups();
  }

  public static getInstance(): BackupService {
    if (!BackupService.instance) {
      BackupService.instance = new BackupService();
    }
    return BackupService.instance;
  }

  private scheduleBackups() {
    schedule.scheduleJob('0 2 * * *', () => {
      this.performBackup();
    });
  }

  private performBackup() {
    exec('pg_dump mydatabase > backup.sql', (error, stdout, stderr) => {
      if (error) {
        console.error(`Backup error: ${error.message}`);
      } else {
        console.log('Backup completed successfully');
      }
    });
  }
}

export default BackupService.getInstance();
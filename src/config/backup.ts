/* Backup configuration */
export const BACKUP_CONFIG = {
  frequency: 'daily', // Options: 'hourly', 'daily', 'weekly'
  retentionPeriod: 30, // in days
  storageLocation: 's3://myapp-backups',
  encryption: true,
  notificationEmail: 'admin@myapp.com'
};
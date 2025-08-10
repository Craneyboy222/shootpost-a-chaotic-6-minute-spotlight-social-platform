import fs from 'fs';
import path from 'path';

const auditLogPath = path.join(__dirname, '../../logs/audit.log');

export const logAuditEvent = (event: string) => {
  const logEntry = `${new Date().toISOString()} - ${event}\n`;
  fs.appendFile(auditLogPath, logEntry, (err) => {
    if (err) {
      console.error('Failed to write to audit log', err);
    }
  });
};
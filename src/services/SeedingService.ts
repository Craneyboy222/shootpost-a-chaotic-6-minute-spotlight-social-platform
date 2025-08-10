import { query } from '../lib/database';

class SeedingService {
  public async seed(): Promise<void> {
    try {
      // Example seed data
      const users = `INSERT INTO users (username) VALUES ('testuser1'), ('testuser2');`;
      await query(users);
      console.log('Seeding completed successfully.');
    } catch (error) {
      console.error('Seeding error:', error);
      throw error;
    }
  }
}

export default new SeedingService();
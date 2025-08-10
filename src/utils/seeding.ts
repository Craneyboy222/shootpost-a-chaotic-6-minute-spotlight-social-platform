import { query } from './database';
import { logError } from './logger';

export const seedDatabase = async (seedData: string) => {
  try {
    await query(seedData);
    console.log('Database seeded successfully');
  } catch (err) {
    logError('Seeding error', err);
    throw err;
  }
};
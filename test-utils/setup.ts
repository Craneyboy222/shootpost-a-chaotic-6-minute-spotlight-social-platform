import { Client } from 'pg';

beforeAll(async () => {
  const client = new Client({ connectionString: process.env.DATABASE_URL });
  await client.connect();
  await client.query('TRUNCATE TABLE users, posts, comments, friends RESTART IDENTITY CASCADE');
  await client.end();
});
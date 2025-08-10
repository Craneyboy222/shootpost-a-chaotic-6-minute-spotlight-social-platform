import { Client } from 'pg';

export async function createUser(username: string): Promise<number> {
  const client = new Client({ connectionString: process.env.DATABASE_URL });
  await client.connect();
  const result = await client.query('INSERT INTO users (username) VALUES ($1) RETURNING id', [username]);
  await client.end();
  return result.rows[0].id;
}

export async function createPost(userId: number, content: string): Promise<number> {
  const client = new Client({ connectionString: process.env.DATABASE_URL });
  await client.connect();
  const result = await client.query('INSERT INTO posts (user_id, content) VALUES ($1, $2) RETURNING id', [userId, content]);
  await client.end();
  return result.rows[0].id;
}
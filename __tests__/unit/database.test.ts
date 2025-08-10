import { Client } from 'pg';

describe('Database Unit Tests', () => {
  let client: Client;

  beforeAll(async () => {
    client = new Client({ connectionString: process.env.DATABASE_URL });
    await client.connect();
  });

  afterAll(async () => {
    await client.end();
  });

  test('should create a new user', async () => {
    const result = await client.query("INSERT INTO users (username) VALUES ('testUser') RETURNING id");
    expect(result.rows[0].id).toBeDefined();
  });

  test('should not allow duplicate usernames', async () => {
    await client.query("INSERT INTO users (username) VALUES ('uniqueUser')");
    await expect(client.query("INSERT INTO users (username) VALUES ('uniqueUser')")).rejects.toThrow();
  });

  test('should create a post with a valid user', async () => {
    const userResult = await client.query("INSERT INTO users (username) VALUES ('postUser') RETURNING id");
    const userId = userResult.rows[0].id;
    const postResult = await client.query("INSERT INTO posts (user_id, content) VALUES ($1, 'Test Content') RETURNING id", [userId]);
    expect(postResult.rows[0].id).toBeDefined();
  });

  test('should prevent post creation with invalid user', async () => {
    await expect(client.query("INSERT INTO posts (user_id, content) VALUES (999, 'Invalid User Content')")).rejects.toThrow();
  });
});
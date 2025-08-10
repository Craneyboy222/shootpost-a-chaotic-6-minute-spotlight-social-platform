import request from 'supertest';
import app from '../src/app';

describe('API Integration Tests', () => {
  test('GET /posts should retrieve the current spotlight post', async () => {
    const response = await request(app).get('/posts');
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('id');
  });

  test('POST /users/:id/decorate should add decoration to user profile', async () => {
    const userId = 1; // Assume user with ID 1 exists
    const response = await request(app)
      .post(`/users/${userId}/decorate`)
      .send({ decoration: 'New Banner' });
    expect(response.status).toBe(200);
    expect(response.body.profileDecoration).toBe('New Banner');
  });

  test('GET /search?q=query should return search results', async () => {
    const query = 'test';
    const response = await request(app).get(`/search?q=${query}`);
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });
});
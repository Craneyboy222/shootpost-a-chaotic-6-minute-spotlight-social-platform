import request from 'supertest';
import app from '../app';

describe('API Unit Tests', () => {
  test('GET /posts should retrieve spotlight post', async () => {
    const response = await request(app).get('/posts');
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('spotlight_end');
  });

  test('POST /users/:id/decorate should update user decoration', async () => {
    const response = await request(app).post('/users/1/decorate').send({ decoration: '{}' });
    expect(response.status).toBe(200);
    expect(response.body.decoration).toBe('{}');
  });
});
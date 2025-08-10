import request from 'supertest';
import app from '../app';

describe('User Integration Tests', () => {
  test('should create and retrieve user', async () => {
    const createUserResponse = await request(app)
      .post('/users')
      .send({ username: 'integrationUser', decoration: '{}' });
    expect(createUserResponse.status).toBe(201);

    const userId = createUserResponse.body.id;
    const getUserResponse = await request(app).get(`/users/${userId}`);
    expect(getUserResponse.status).toBe(200);
    expect(getUserResponse.body.username).toBe('integrationUser');
  });
});
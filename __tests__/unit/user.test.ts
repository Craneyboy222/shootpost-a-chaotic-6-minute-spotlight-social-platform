import { createUser, getUserById } from '../services/user';

describe('User Service Unit Tests', () => {
  test('should create a new user', () => {
    const userData = { username: 'newuser', decoration: '{}' };
    const user = createUser(userData);
    expect(user).toHaveProperty('id');
    expect(user.username).toBe('newuser');
  });

  test('should retrieve user by ID', () => {
    const userId = 1;
    const user = getUserById(userId);
    expect(user).toBeDefined();
    expect(user.id).toBe(userId);
  });
});
import { Pool } from 'pg';

class UserRepository {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async getUserById(id: number) {
    try {
      const result = await this.pool.query('SELECT * FROM users WHERE id = $1', [id]);
      return result.rows[0];
    } catch (error) {
      console.error('Error fetching user by ID:', error);
      throw error;
    }
  }

  async createUser(username: string, profileDecoration: string) {
    try {
      const result = await this.pool.query(
        'INSERT INTO users (username, profile_decoration) VALUES ($1, $2) RETURNING *',
        [username, profileDecoration]
      );
      return result.rows[0];
    } catch (error) {
      console.error('Error creating user:', error);
      throw error;
    }
  }

  async updateUserDecoration(id: number, decoration: string) {
    try {
      const result = await this.pool.query(
        'UPDATE users SET profile_decoration = $1 WHERE id = $2 RETURNING *',
        [decoration, id]
      );
      return result.rows[0];
    } catch (error) {
      console.error('Error updating user decoration:', error);
      throw error;
    }
  }
}

export default UserRepository;
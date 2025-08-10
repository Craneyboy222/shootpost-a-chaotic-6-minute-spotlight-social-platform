import { db } from '../database';
import { logger } from '../logger';

export class ReviewService {
  public async addReview(userId: number, productId: number, content: string) {
    try {
      const result = await db.query('INSERT INTO reviews (user_id, product_id, content) VALUES ($1, $2, $3) RETURNING *', [userId, productId, content]);
      return result.rows[0];
    } catch (error) {
      logger.error('Error adding review:', error);
      throw new Error('Unable to add review');
    }
  }
}
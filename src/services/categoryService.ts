import { db } from '../database';
import { logger } from '../logger';

export class CategoryService {
  public async createCategory(name: string) {
    try {
      const result = await db.query('INSERT INTO categories (name) VALUES ($1) RETURNING *', [name]);
      return result.rows[0];
    } catch (error) {
      logger.error('Error creating category:', error);
      throw new Error('Unable to create category');
    }
  }

  public async getCategoryById(categoryId: number) {
    try {
      const category = await db.query('SELECT * FROM categories WHERE id = $1', [categoryId]);
      return category.rows[0];
    } catch (error) {
      logger.error('Error fetching category by ID:', error);
      throw new Error('Unable to fetch category');
    }
  }
}
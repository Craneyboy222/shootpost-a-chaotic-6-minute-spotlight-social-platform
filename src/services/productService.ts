import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import Joi from 'joi';
import { logError } from '../utils/logger';
import { verifyToken } from '../middleware/auth';

const pool = new Pool();

// Validation Schemas
const postSchema = Joi.object({
  user_id: Joi.number().integer().required(),
  content: Joi.string().max(500).required()
});

const commentSchema = Joi.object({
  post_id: Joi.number().integer().required(),
  user_id: Joi.number().integer().required(),
  content: Joi.string().max(300).required()
});

// Service for handling posts
export class ProductService {
  public static async getSpotlightPost(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await pool.query('SELECT * FROM posts WHERE spotlight_end >= NOW() ORDER BY spotlight_end ASC LIMIT 1');
      if (result.rows.length === 0) {
        return res.status(404).json({ message: 'No spotlight post available' });
      }
      res.json(result.rows[0]);
    } catch (error) {
      logError('Error fetching spotlight post', error);
      next(error);
    }
  }

  public static async createPost(req: Request, res: Response, next: NextFunction) {
    try {
      await verifyToken(req, res, async () => {
        const { error } = postSchema.validate(req.body);
        if (error) {
          return res.status(400).json({ error: error.details[0].message });
        }
        const { user_id, content } = req.body;
        const spotlightEnd = new Date(Date.now() + 6 * 60000); // current time + 6 minutes
        const result = await pool.query(
          'INSERT INTO posts (user_id, content, spotlight_end) VALUES ($1, $2, $3) RETURNING *',
          [user_id, content, spotlightEnd]
        );
        res.status(201).json(result.rows[0]);
      });
    } catch (error) {
      logError('Error creating post', error);
      next(error);
    }
  }

  public static async addComment(req: Request, res: Response, next: NextFunction) {
    try {
      await verifyToken(req, res, async () => {
        const { error } = commentSchema.validate(req.body);
        if (error) {
          return res.status(400).json({ error: error.details[0].message });
        }
        const { post_id, user_id, content } = req.body;
        const result = await pool.query(
          'INSERT INTO comments (post_id, user_id, content) VALUES ($1, $2, $3) RETURNING *',
          [post_id, user_id, content]
        );
        res.status(201).json(result.rows[0]);
      });
    } catch (error) {
      logError('Error adding comment', error);
      next(error);
    }
  }

  public static async exploreContent(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await pool.query('SELECT * FROM posts ORDER BY RANDOM() LIMIT 10');
      res.json(result.rows);
    } catch (error) {
      logError('Error exploring content', error);
      next(error);
    }
  }
}

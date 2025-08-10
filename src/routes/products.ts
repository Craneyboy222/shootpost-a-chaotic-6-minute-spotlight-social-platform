import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { authenticate, authorize } from '../middleware/auth';
import { getLogger } from '../utils/logger';
import { createPost, getSpotlightPost, addComment, exploreContent, searchContent } from '../controllers/productController';

const router = express.Router();
const logger = getLogger('productRoutes');

// Middleware for request validation results
const validate = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Route to retrieve current spotlight post
router.get('/posts',
  authenticate,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const post = await getSpotlightPost();
      res.json(post);
    } catch (err) {
      logger.error('Failed to retrieve spotlight post', err);
      next(err);
    }
  }
);

// Route to create a new post
router.post('/posts',
  authenticate,
  authorize('createPost'),
  body('content').isString().withMessage('Content must be a string'),
  validate,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user.id;
      const { content } = req.body;
      const post = await createPost(userId, content);
      res.status(201).json(post);
    } catch (err) {
      logger.error('Failed to create post', err);
      next(err);
    }
  }
);

// Route to add a comment to a post
router.post('/posts/:id/comments',
  authenticate,
  param('id').isInt().withMessage('Post ID must be an integer'),
  body('content').isString().withMessage('Comment content must be a string'),
  validate,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user.id;
      const postId = parseInt(req.params.id, 10);
      const { content } = req.body;
      const comment = await addComment(userId, postId, content);
      res.status(201).json(comment);
    } catch (err) {
      logger.error('Failed to add comment', err);
      next(err);
    }
  }
);

// Route to explore content randomly
router.get('/explore',
  authenticate,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const content = await exploreContent();
      res.json(content);
    } catch (err) {
      logger.error('Failed to explore content', err);
      next(err);
    }
  }
);

// Route to search for content
router.get('/search',
  authenticate,
  body('q').isString().withMessage('Search query must be a string'),
  validate,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const query = req.query.q as string;
      const results = await searchContent(query);
      res.json(results);
    } catch (err) {
      logger.error('Failed to search content', err);
      next(err);
    }
  }
);

export default router;

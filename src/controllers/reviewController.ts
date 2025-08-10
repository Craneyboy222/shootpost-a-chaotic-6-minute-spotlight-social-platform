import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';
import { Review } from '../models/Review';
import { logger } from '../utils/logger';

export const addReview = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { productId, content, rating } = req.body;
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const review = new Review({ product: productId, user: req.userId, content, rating });
    await review.save();
    res.status(201).json(review);
  } catch (error) {
    logger.error(error);
    next(error);
  }
};

export const getReviewsForProduct = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const productId = req.params.productId;
    const reviews = await Review.find({ product: productId }).populate('user');
    res.json(reviews);
  } catch (error) {
    logger.error(error);
    next(error);
  }
};
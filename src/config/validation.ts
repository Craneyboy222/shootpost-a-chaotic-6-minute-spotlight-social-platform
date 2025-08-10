/* Validation rules */
import { body, param, query } from 'express-validator';

export const postValidationRules = [
  body('content').isString().isLength({ min: 1, max: 10000 }).withMessage('Post content must be between 1 and 10000 characters.'),
];

export const commentValidationRules = [
  body('content').isString().isLength({ min: 1, max: 500 }).withMessage('Comment must be between 1 and 500 characters.'),
];

export const userIdValidationRules = [
  param('id').isInt().withMessage('User ID must be an integer.'),
];

export const searchValidationRules = [
  query('q').isString().isLength({ min: 1 }).withMessage('Search query cannot be empty.'),
];
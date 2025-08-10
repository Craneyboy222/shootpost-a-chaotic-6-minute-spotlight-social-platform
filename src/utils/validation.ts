import { body, param, query, validationResult } from 'express-validator';

export const validateUserCreation = [
  body('username').isString().isLength({ min: 3, max: 50 }),
  body('profileDecoration').optional().isString()
];

export const validatePostCreation = [
  body('content').isString().isLength({ min: 1 })
];

export const validateCommentCreation = [
  body('content').isString().isLength({ min: 1 })
];

export const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};
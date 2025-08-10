import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { authenticateUser, authorizeUser } from '../middleware/auth';
import { getUserById, updateUserDecoration } from '../services/userService';
import { logger } from '../utils/logger';

const router = express.Router();

// Middleware to handle validation errors
const handleValidationErrors = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// @route   GET /users/:id
// @desc    Retrieve user profile
// @access  Private
router.get(
  '/:id',
  authenticateUser,
  param('id').isInt().withMessage('User ID must be an integer'),
  handleValidationErrors,
  async (req: Request, res: Response) => {
    try {
      const userId = parseInt(req.params.id, 10);
      const user = await getUserById(userId);
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }
      res.json(user);
    } catch (error) {
      logger.error('Error retrieving user profile', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
);

// @route   POST /users/:id/decorate
// @desc    Add decoration to user profile
// @access  Private
router.post(
  '/:id/decorate',
  authenticateUser,
  authorizeUser,
  [
    param('id').isInt().withMessage('User ID must be an integer'),
    body('decoration').isString().withMessage('Decoration must be a string'),
  ],
  handleValidationErrors,
  async (req: Request, res: Response) => {
    try {
      const userId = parseInt(req.params.id, 10);
      const { decoration } = req.body;
      const updatedUser = await updateUserDecoration(userId, decoration);
      if (!updatedUser) {
        return res.status(404).json({ message: 'User not found' });
      }
      res.json(updatedUser);
    } catch (error) {
      logger.error('Error updating user decoration', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
);

export default router;

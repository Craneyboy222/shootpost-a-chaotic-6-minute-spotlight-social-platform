import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { authenticate, authorize } from '../middleware/auth';
import { createOrder, getOrder, updateOrder, deleteOrder } from '../services/orderService';
import { Order } from '../models/Order';

const router = express.Router();

// Error handling middleware
const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
};

// Validation middleware
const validate = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// POST /orders - Create a new order
router.post(
  '/',
  authenticate,
  authorize('create', 'Order'),
  body('productId').isInt(),
  body('quantity').isInt({ min: 1 }),
  validate,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { productId, quantity } = req.body;
      const order: Order = await createOrder(req.user.id, productId, quantity);
      res.status(201).json(order);
    } catch (err) {
      next(err);
    }
  }
);

// GET /orders/:id - Retrieve an order
router.get(
  '/:id',
  authenticate,
  authorize('read', 'Order'),
  param('id').isInt(),
  validate,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const orderId = parseInt(req.params.id, 10);
      const order: Order | null = await getOrder(orderId);
      if (!order) {
        return res.status(404).json({ error: 'Order not found' });
      }
      res.json(order);
    } catch (err) {
      next(err);
    }
  }
);

// PUT /orders/:id - Update an existing order
router.put(
  '/:id',
  authenticate,
  authorize('update', 'Order'),
  param('id').isInt(),
  body('quantity').optional().isInt({ min: 1 }),
  validate,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const orderId = parseInt(req.params.id, 10);
      const updatedOrder: Order | null = await updateOrder(orderId, req.body);
      if (!updatedOrder) {
        return res.status(404).json({ error: 'Order not found' });
      }
      res.json(updatedOrder);
    } catch (err) {
      next(err);
    }
  }
);

// DELETE /orders/:id - Delete an order
router.delete(
  '/:id',
  authenticate,
  authorize('delete', 'Order'),
  param('id').isInt(),
  validate,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const orderId = parseInt(req.params.id, 10);
      const success = await deleteOrder(orderId);
      if (!success) {
        return res.status(404).json({ error: 'Order not found' });
      }
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  }
);

// Apply error handler
router.use(errorHandler);

export default router;

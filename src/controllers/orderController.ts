import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';
import { Order } from '../models/Order';
import { logger } from '../utils/logger';

export const createOrder = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { products, total } = req.body;
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const order = new Order({ products, total, user: req.userId });
    await order.save();
    res.status(201).json(order);
  } catch (error) {
    logger.error(error);
    next(error);
  }
};

export const getOrder = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const orderId = req.params.id;
    const order = await Order.findById(orderId).populate('products');
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.json(order);
  } catch (error) {
    logger.error(error);
    next(error);
  }
};
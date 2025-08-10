import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import { body, param, validationResult } from 'express-validator';
import jwt from 'jsonwebtoken';
import { Logger } from 'winston';

interface Order {
  id: number;
  userId: number;
  status: string;
  createdAt: Date;
  updatedAt: Date;
}

const pool = new Pool(); // Configure with environment variables

const logger: Logger = createLogger({
  level: 'info',
  format: format.combine(
    format.timestamp(),
    format.json()
  ),
  transports: [
    new transports.Console(),
    new transports.File({ filename: 'order-service.log' })
  ]
});

const authenticate = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(403).json({ error: 'No credentials sent!' });

  const token = authHeader.split(' ')[1];
  jwt.verify(token, process.env.JWT_SECRET!, (err, user) => {
    if (err) return res.status(403).json({ error: 'Invalid token' });
    req.user = user;
    next();
  });
};

const validateOrder = [
  body('status').isIn(['pending', 'completed', 'cancelled']),
  param('id').isInt()
];

const getOrders = async (req: Request, res: Response) => {
  try {
    const { rows } = await pool.query('SELECT * FROM orders WHERE user_id = $1', [req.user.id]);
    res.json(rows);
  } catch (error) {
    logger.error('Error fetching orders', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

const createOrder = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { rows } = await pool.query(
      'INSERT INTO orders (user_id, status, created_at, updated_at) VALUES ($1, $2, NOW(), NOW()) RETURNING *',
      [req.user.id, req.body.status]
    );
    res.status(201).json(rows[0]);
  } catch (error) {
    logger.error('Error creating order', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

const updateOrder = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { rows } = await pool.query(
      'UPDATE orders SET status = $1, updated_at = NOW() WHERE id = $2 AND user_id = $3 RETURNING *',
      [req.body.status, req.params.id, req.user.id]
    );
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json(rows[0]);
  } catch (error) {
    logger.error('Error updating order', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

export { authenticate, getOrders, createOrder, updateOrder, validateOrder };
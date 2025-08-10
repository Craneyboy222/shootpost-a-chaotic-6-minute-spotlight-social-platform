import express, { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { body, validationResult } from 'express-validator';
import { Pool } from 'pg';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const router = express.Router();
const pool = new Pool(); // Configure with environment variables

const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';
const TOKEN_EXPIRY = '1h';

// Middleware for handling errors
const errorHandler = (err: any, req: Request, res: Response, next: Function) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
};

// User registration
router.post(
  '/register',
  [
    body('username').isString().isLength({ min: 4, max: 50 }),
    body('password').isString().isLength({ min: 6 })
  ],
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { username, password } = req.body;

    try {
      const hashedPassword = await bcrypt.hash(password, 10);
      const result = await pool.query(
        'INSERT INTO users (username, profile_decoration) VALUES ($1, $2) RETURNING id',
        [username, '']
      );

      const userId = result.rows[0].id;
      const token = jwt.sign({ id: userId, username }, JWT_SECRET, { expiresIn: TOKEN_EXPIRY });

      res.status(201).json({ token });
    } catch (error) {
      if (error.code === '23505') { // Unique violation
        return res.status(409).json({ error: 'Username already exists' });
      }
      next(error);
    }
  }
);

// User login
router.post(
  '/login',
  [
    body('username').isString(),
    body('password').isString()
  ],
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { username, password } = req.body;

    try {
      const result = await pool.query('SELECT id, password FROM users WHERE username = $1', [username]);

      if (result.rows.length === 0) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      const user = result.rows[0];

      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      const token = jwt.sign({ id: user.id, username }, JWT_SECRET, { expiresIn: TOKEN_EXPIRY });

      res.json({ token });
    } catch (error) {
      next(error);
    }
  }
);

// Middleware for token verification
const authenticateToken = (req: Request, res: Response, next: Function) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.sendStatus(401);

  jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

// Protected route example
router.get('/profile', authenticateToken, async (req: Request, res: Response) => {
  try {
    const result = await pool.query('SELECT id, username, profile_decoration FROM users WHERE id = $1', [req.user.id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    const user = result.rows[0];
    res.json({ user });
  } catch (error) {
    res.status(500).json({ error: 'Error retrieving user profile' });
  }
});

router.use(errorHandler);

export default router;

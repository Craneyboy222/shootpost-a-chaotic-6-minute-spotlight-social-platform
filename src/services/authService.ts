import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import { checkSchema, validationResult } from 'express-validator';
import { v4 as uuidv4 } from 'uuid';

const pool = new Pool();

interface User {
  id: number;
  username: string;
  password: string;
}

const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';
const JWT_EXPIRATION = '1h';

// Middleware to validate requests
export const validate = (schemas: any) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    await Promise.all(schemas.map((schema: any) => schema.run(req)));
    const errors = validationResult(req);
    if (errors.isEmpty()) {
      return next();
    }
    res.status(400).json({ errors: errors.array() });
  };
};

// User registration
export const register = async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const result = await pool.query(
      'INSERT INTO users (username, password) VALUES ($1, $2) RETURNING id, username',
      [username, hashedPassword]
    );
    const user: User = result.rows[0];
    const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: JWT_EXPIRATION });
    res.status(201).json({ token, user: { id: user.id, username: user.username } });
  } catch (error) {
    console.error('Error during registration:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// User login
export const login = async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body;
    const result = await pool.query('SELECT * FROM users WHERE username = $1', [username]);
    const user: User = result.rows[0];
    if (user && await bcrypt.compare(password, user.password)) {
      const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: JWT_EXPIRATION });
      res.json({ token, user: { id: user.id, username: user.username } });
    } else {
      res.status(401).json({ message: 'Invalid credentials' });
    }
  } catch (error) {
    console.error('Error during login:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Token middleware
export const authenticateToken = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'No token provided' });
  jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
    if (err) return res.status(403).json({ message: 'Token is not valid' });
    req.user = user;
    next();
  });
};

// Validation schemas
export const registerValidation = checkSchema({
  username: {
    isString: true,
    notEmpty: true,
    errorMessage: 'Username is required'
  },
  password: {
    isString: true,
    isLength: {
      options: { min: 6 },
      errorMessage: 'Password must be at least 6 characters'
    },
    errorMessage: 'Password is required'
  }
});

export const loginValidation = checkSchema({
  username: {
    isString: true,
    notEmpty: true,
    errorMessage: 'Username is required'
  },
  password: {
    isString: true,
    notEmpty: true,
    errorMessage: 'Password is required'
  }
});
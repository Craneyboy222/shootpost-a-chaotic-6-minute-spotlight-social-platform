/* Environment variables */
import dotenv from 'dotenv';
dotenv.config();

export const APP_ENV = process.env.APP_ENV || 'development';
export const PORT = process.env.PORT || 3000;
export const DATABASE_URL = process.env.DATABASE_URL || 'postgres://user:password@localhost:5432/mydb';
export const JWT_SECRET = process.env.JWT_SECRET || 'supersecretkey';
export const LOG_LEVEL = process.env.LOG_LEVEL || 'info';
export const API_RATE_LIMIT = parseInt(process.env.API_RATE_LIMIT || '1000', 10);
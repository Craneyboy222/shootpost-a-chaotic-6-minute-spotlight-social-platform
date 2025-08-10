/* Configuration */

import dotenv from 'dotenv';
dotenv.config();

interface Config {
  port: number;
  databaseUrl: string;
  apiKey: string;
}

export const config: Config = {
  port: Number(process.env.PORT) || 3000,
  databaseUrl: process.env.DATABASE_URL || 'postgres://user:password@localhost:5432/mydb',
  apiKey: process.env.API_KEY || 'default-api-key',
};
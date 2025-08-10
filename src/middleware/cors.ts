import cors from 'cors';

export const corsOptions = {
  origin: process.env.ALLOWED_ORIGINS?.split(',') || '*',
  optionsSuccessStatus: 200
};

export const corsMiddleware = cors(corsOptions);
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { json } from 'body-parser';
import postRoutes from './routes/posts';
import userRoutes from './routes/users';

const app = express();

app.use(helmet());
app.use(cors());
app.use(json());

app.use('/api/posts', postRoutes);
app.use('/api/users', userRoutes);

export default app;
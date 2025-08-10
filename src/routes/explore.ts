import express from 'express';
import { explore } from '../controllers/exploreController';

const router = express.Router();

router.get('/', explore);

export default router;
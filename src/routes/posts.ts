import express from 'express';
import { getSpotlightPost, createPost } from '../controllers/postController';
import { validatePostContent } from '../middlewares/validation';

const router = express.Router();

router.get('/', getSpotlightPost);
router.post('/', validatePostContent, createPost);

export default router;
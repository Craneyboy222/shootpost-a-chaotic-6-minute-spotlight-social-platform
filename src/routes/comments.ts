import express from 'express';
import { addCommentToPost } from '../controllers/commentController';
import { validateCommentContent } from '../middlewares/validation';

const router = express.Router();

router.post('/:postId', validateCommentContent, addCommentToPost);

export default router;
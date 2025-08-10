import express from 'express';
import usersRoutes from './users';
import postsRoutes from './posts';
import commentsRoutes from './comments';
import searchRoutes from './search';
import exploreRoutes from './explore';

const router = express.Router();

router.use('/users', usersRoutes);
router.use('/posts', postsRoutes);
router.use('/comments', commentsRoutes);
router.use('/search', searchRoutes);
router.use('/explore', exploreRoutes);

export default router;
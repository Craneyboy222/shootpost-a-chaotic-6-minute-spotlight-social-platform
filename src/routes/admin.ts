import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import jwt from 'jsonwebtoken';
import { getUsers, deleteUser, updateUserRole, getPostStats } from '../services/adminService';
import { isAdmin } from '../middlewares/authMiddleware';
import { logger } from '../middlewares/logger';

const router = express.Router();

// Middleware for admin authentication
const adminAuth = (req: Request, res: Response, next: NextFunction) => {
    const token = req.headers['authorization'];
    if (!token) return res.status(401).json({ error: 'Unauthorized' });

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET!);
        if (payload.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });

        req.user = payload;
        next();
    } catch (error) {
        return res.status(401).json({ error: 'Invalid token' });
    }
};

// Error handling middleware
const handleError = (err: any, req: Request, res: Response, next: NextFunction) => {
    logger.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
};

// Validate request data
const validate = (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    next();
};

// Route to get all users
router.get('/users', adminAuth, async (req: Request, res: Response) => {
    try {
        const users = await getUsers();
        res.json(users);
    } catch (error) {
        handleError(error, req, res, next);
    }
});

// Route to delete a user
router.delete('/users/:id', adminAuth, [
    param('id').isInt().withMessage('User ID must be an integer')
], validate, async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        await deleteUser(parseInt(id));
        res.json({ message: 'User deleted successfully' });
    } catch (error) {
        handleError(error, req, res, next);
    }
});

// Route to update a user's role
router.put('/users/:id/role', adminAuth, [
    param('id').isInt().withMessage('User ID must be an integer'),
    body('role').isIn(['user', 'admin']).withMessage('Role must be either user or admin')
], validate, async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { role } = req.body;
        await updateUserRole(parseInt(id), role);
        res.json({ message: 'User role updated successfully' });
    } catch (error) {
        handleError(error, req, res, next);
    }
});

// Route to get post statistics
router.get('/posts/stats', adminAuth, async (req: Request, res: Response) => {
    try {
        const stats = await getPostStats();
        res.json(stats);
    } catch (error) {
        handleError(error, req, res, next);
    }
});

export default router;

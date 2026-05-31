import express from 'express';
import postsController from '../controller/posts.js';
import authMiddleware from '../middleware/auth.js';

const router = express.Router();

router.post('/', authMiddleware, postsController.createPost);

router.put('/:id', authMiddleware, postsController.updatePost);

export default router;
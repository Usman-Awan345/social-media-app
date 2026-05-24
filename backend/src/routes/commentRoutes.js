// Comment routes.
import express from 'express';
import { createComment, getComments, deleteComment } from '../controllers/commentController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/:postId', protect, createComment);
router.get('/:postId', protect, getComments);
router.delete('/:commentId', protect, deleteComment);

export default router;